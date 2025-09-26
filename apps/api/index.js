import express from "express"
import { findall } from "./controller.js"
const app = express()
const port = 3100
app.use(express.json())
app.listen(port ,()=>{
  console.log(`Server running on http://localhost:${port}`)
})

app.get('/usuarios',findall)