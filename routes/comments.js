const { Router } = require("express");
const comments = Router();

comments.get("/", (req, res) => {
  res.send({ data: "Here is your data" });
});

comments.post("/", (req, res) => {
  res.send({ data: "User created" });
});

comments.put("/", (req, res) => {
  res.send({ data: "User updated" });
});

comments.delete("/", (req, res) => {
  res.send({ data: "User deleted" });
});

module.exports = comments;
