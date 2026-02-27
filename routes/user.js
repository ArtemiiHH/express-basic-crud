const express = require("express");
const { use } = require("react");
const { Router } = express();
const user = Router();

user.get("/", (req, res) => {
  res.send({ data: "Here is your data" });
});

user.post("/", (req, res) => {
  res.send({ data: "User created" });
});

user.put("/", (req, res) => {
  res.send({ data: "User updated" });
});

user.delete("/", (req, res) => {
  res.send({ data: "User deleted" });
});

module.exports = user;
