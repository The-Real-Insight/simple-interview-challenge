const express = require("express");
const app = express();

app.use(express.json());

const users = [];

app.post("/users", (req, res) => {
  const user = {
    id: users.length + 1,
    name: req.body.name
  };
  console.log("Adding user: ", user);
  users.push(user);
  res.status(201).json(user);
});

app.get("/users/:id", (req, res) => {
  const user = users.find(u => u.id === req.params.id);
  console.log("Getting user: ", user);
  res.status(200).json(user);
});

app.listen(3005);