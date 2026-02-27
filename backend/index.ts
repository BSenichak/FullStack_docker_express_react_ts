import express from "express"
import db from "./db"
import cors from "cors"

const app = express()

app.use(cors({
    origin: "http://localhost:5173",
}))

app.get("/", async (req, res) => {
    let result = await db.query("SELECT * FROM user")
    let data = result[0]
    res.json(data)
})

app.listen(3000)