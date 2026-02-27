const express = require("express");
const app = express();
const PORT = 3000;

const userRoute = require("./routes/user.js");
const commentsRoute = require("./routes/comments.js");

app.use("/user", userRoute);
app.use("/comments", commentsRoute);

app.listen(PORT, () => {
  console.log("Server running");
});
