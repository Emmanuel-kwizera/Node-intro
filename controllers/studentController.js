const { getFirestore } = require("firebase-admin/firestore")
const db = getFirestore()

const Student = require("../model/Student")

module.exports.createStudent = async (req, res) => {
    try {
        const { name, age, grade, active } = req.body || {}
        if(!name || !age || !grade) {
            return res.status(400).json({
                message: "Missing required fields",
                status: "error"
            })
        }
        const student = new Student(name, age, grade, active)
        const studentRef = db.collection("students").doc()
        await studentRef.set(student.toFirestore())
        
        res.status(201).json({
            message: "Student created successfully",
            status: "success",
            data: {
                id: studentRef.id,
                ...student.toFirestore()
            }
        })

    } catch(err){
        res.status(500).json({
            message: "Error creating student",
            status: "error",
            error: err.message
        })
    }
}
