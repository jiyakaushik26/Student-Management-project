const express = require("express");

const app = express();

require("./config/db");

app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));

app.use(express.static("public"));

const studentRoute = require("./routes/studentroute");

app.use("/", studentRoute);

app.listen(3000, () => {
    console.log("Server running");
});