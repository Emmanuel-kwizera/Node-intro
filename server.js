const express = require("express")

const app = express()

const { initializeApp, cert } = require("firebase-admin/app")
const serviceAccount = require("./firebase-keys.json")


initializeApp({
    credential: cert(serviceAccount)
})


const PORT = 3000

const cors = require("cors")
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.get("/", (req, res) => {
    res.status(200).json({
        message: "Hello from My Frist Server",
        status: "success"
    })
})

app.get("/about", (req, res) => {
    res.status(200).json({
        message: "This is my first server built with Node.js and Express.js",
        status: "success"
    })
})

const studentRoutes = require("./routes/studentRoutes")
const teacherRoutes = require("./routes/teacherRoutes")

app.use("/student", studentRoutes)
app.use("/teacher", teacherRoutes)

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})