const express = require("express")
const teacherController = require("../controllers/teacherController")
const router = express.Router()

router.post("/create", teacherController.createTeacher)
router.get("/all", teacherController.getAllTeachers)

module.exports = router