const Student = require("../models/studentmodel");

const studentControl = {

    home: (req, res) => {
        res.render("home");
    },

    viewStudents: async (req, res) => {
        const allstudent = await Student.find();
        res.render("students", { allstudent });
    },

    addStudent: async (req, res) => {

        req.body.ip = req.ip;

        await Student.create(req.body);

        res.redirect("/getdata");
    },

    editStudent: async (req, res) => {

        const id = req.params.id;

        const student = await Student.findById(id);

        res.render("edit", { student });
    },

    updateStudent: async (req, res) => {

        const id = req.params.id;

        await Student.findByIdAndUpdate(id, req.body);

        res.redirect("/getdata");
    },

    deleteStudent: async (req, res) => {

        const id = req.params.id;

        await Student.findByIdAndDelete(id);

        res.redirect("/getdata");
    },

    searchStudent: async (req, res) => {

        const name = req.query.name;

        const allstudent = await Student.find({
            name: { $regex: name, $options: "i" }
        });

        res.render("students", { allstudent });
    }
};

module.exports = studentControl;