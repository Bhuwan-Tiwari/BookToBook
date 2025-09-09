const express = require("express");
const bodyParser = require("body-parser");
const connect = require("./config/database");
const apiRouter = require("./router");

const app = express();

app.use(bodyParser.json());

app.use("/api", apiRouter);

connect();

app.listen(3000, () => {
  console.log(" server started at PORT 3000");
});
