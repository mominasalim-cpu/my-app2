const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("<h1>Hello, this is my second app!</h1>");
});

app.listen(3001, () => {
  console.log("Server is running at http://localhost:3001");
});