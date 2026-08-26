import express from "express"

const app = express()

const PORT = 3000

app.use(express.json())

app.get('/', (req, res) => {
    res.json({
        "message": "app is working"
    })
})

app.listen(PORT, () => {
    console.log(`app is running on port ${PORT}`)
})