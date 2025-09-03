const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const mongoose = require("mongoose"); // require package

const app = express();
// GET /
app.get("/", async (req, res) => {
  res.send("hello, friend!");
});
// server.js

// GET /
app.get("/", async (req, res) => {
  res.render("index.ejs");
});


// server.js

console.log(process.env)

mongoose.connect(process.env.MONGODB_URI);
// log connection status to terminal on start
mongoose.connection.on("connected", () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});


app.listen(3000, () => {
  console.log("Listening on port 3000");
});


















app.listen(3000, () => {
  console.log('Listening on port 3000');
});
