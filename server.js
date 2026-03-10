const express = require("express")

const app = express()

const projectRoutes = require("./routes/projectRoutes")

app.use(express.json())

app.use("/api", projectRoutes)

const PORT = 3000

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})