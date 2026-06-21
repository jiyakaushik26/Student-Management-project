const express = require("express");

const route = express.Router();

const studentControl = require("../controller/studentcontroller");

route.get("/", studentControl.home);

route.post("/createdata", studentControl.addStudent);

route.get("/getdata", studentControl.viewStudents);

route.get("/edit/:id", studentControl.editStudent);

route.post("/update/:id", studentControl.updateStudent);

route.get("/delete/:id", studentControl.deleteStudent);

route.get("/search", studentControl.searchStudent);

module.exports = route;