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

module.exports.getAllStudents = async (req, res) => {
    try {
        const studentsSnapshot = await db.collection("students").get()
        const students = studentsSnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }))

        res.status(200).json({
            message: "Students retrieved successfully",
            status: "success",
            data: students
        })
    } catch(e){
        res.status(500).json({
            message: "Error fetching students",
            status: "error",
            error: e.message
        })
    }
}

module.exports.updateStudent = async (req, res) => {
    try{
        const { id } = req.params
        const { name, age, grade, active } = req.body || {}
        if(!id || !name || !age || !grade) {
            return res.status(400).json({
                message: "Missing required fields",
                status: "error"
            })
        }
        const studentRef = db.collection("students").doc(id)
        await studentRef.update({ name, age, grade, active })

        res.status(200).json({
            message: "Student updated successfully",
            status: "success",
            data: {
                id,
                name,
                age,
                grade,
                active
            }
        })

    }catch(e){
        res.status(500).json({
            message: "Error updating student",
            status: "error",
            error: e.message
        })
    }
}

module.exports.deleteStudent = async (req, res) => {
    try {
        const { id } = req.params
        const studentRef = db.collection("students").doc(id)
        await studentRef.delete()

        res.status(200).json({
            message: "Student deleted successfully",
            status: "success"
        })
    } catch(e) {
        res.status(500).json({
            message: "Error deleting student",
            status: "error",
            error: e.message
        })
    }
}
