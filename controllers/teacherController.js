const { getFirestore } = require("firebase-admin/firestore")
const db = getFirestore()

const Teacher = require("../model/Teacher")

module.exports.createTeacher = async (req, res) => {
    try {
        const { name, email, subject } = req.body || {}
        if(!name || !email || !subject) {
            return res.status(400).json({
                message: "Missing required fields",
                status: "error"
            })
        }

        const teacher = new Teacher(name, email, subject)
        const teacherRef = db.collection("teachers").doc()
        await teacherRef.set(teacher.toFirestore())

        res.status(201).json({
            message: "Teacher created successfully",
            status: "success",
            data: {
                id: teacherRef.id,
                ...teacher.toFirestore()
            }
        })

    }catch(err){
        res.status(500).json({
            message: "Error creating teacher",
            status: "error",
            error: err.message
        })

    }
}

module.exports.getAllTeachers = async (req, res) => {
    try {
        const teachersSnapshot = await db.collection("teachers").get()
        const teachers = teachersSnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }))

        res.status(200).json({
            message: "Teachers retrieved successfully",
            status: "success",
            data: teachers
        })

    } catch(err){
        res.status(500).json({
            message: "Error retrieving teachers",
            status: "error",
            error: err.message
        })
    }
}