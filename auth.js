const jwt = require("jsonwebtoken");
const JWT_SECRET = "secret"

function auth(req, res, next) {
    const token = req.headers.authorization;
    const decodedData = jwt.verify(token, JWT_SECRET);

    if(decodedData) {
        req.userId = decodedData.id;
        next();

    } else {
        res.status(403).json({
            message: "Invalid Token !"
        })
    }
}

module.exports = {
    auth,
    JWT_SECRET
}