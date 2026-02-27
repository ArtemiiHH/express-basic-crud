const express = require("express");
const app = express();
const PORT = 3000;

app.get("/users", (req, res) => {
  res.send({ data: "Here is your data" });
});

app.post("/users", (req, res) => {
  res.send({ data: "User created" });
});

app.put("/users", (req, res) => {
  res.send({ data: "User updated" });
});

app.delete("/users", (req, res) => {
  res.send({ data: "User deleted" });
});

app.listen(PORT, () => {
  console.log("Server running");
});
