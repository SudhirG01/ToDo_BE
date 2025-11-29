const express = require("express");
const mongoose = require("mongoose")
const jwt = require("jsonwebtoken");
const { UserModel, TodoModel } = require("./db");
const { JWT_SECRET, auth } = require("./auth");

mongoose.connect("mongodb+srv://Sudhir:CriHNH3PtI5LPjQz@cluster0.9l7j8.mongodb.net/Todos_DB");

const app = express();
app.use(express.json());

app.post("/signup", async function(req, res) {
    const name =  req.body.name;
    const email = req.body.email;
    const password = req.body.password;

    await UserModel.create({
        name: name,
        email: email,
        password: password
    })

    res.json({
        message: "You have successfully signed up !!"
    })
});

app.post("/signin", async function(req, res) {
    const email = req.body.email;
    const password = req.body.password;

    const user = await UserModel.findOne({
        email: email,
        password: password
    });

    if(user) {
        const token = jwt.sign({
            id: user._id
        }, JWT_SECRET)

        res.json({
            token: token
        })

    } else {
        res.status(403).json({
            message: "Incorrect Credentials !"
        })
    }
});

app.post("/todo", auth, async function(req, res) {
    const userId = req.userId;
    const title = req.body.title;
    const done = req.body.done;

    await TodoModel.create({
        userId: userId,
        title: title,
        done: done
    })

    res.json({
        message: "Todo created successfully !"
    })
});

app.get("/todos", auth, async function(req, res) {
    const userId = req.userId;
    const todos = await TodoModel.find({
        userId: userId
    })

    res.json({
        todos: todos
    })
});

app.listen(3000);