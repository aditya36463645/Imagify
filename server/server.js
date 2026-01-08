import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './config/dbConnection.js'
import userRouter from './routes/userRoutes.js'
import imageRouter from './routes/imageRoutes.js'

const port = process.env.PORT || 4000
const app = express()

await connectDB();
app.use(express.json())
app.use(cors())

app.use('/api/user',userRouter)
app.use('/api/image',imageRouter)

app.get('/',(req,res)=>{
    res.send("Api working")
})
app.listen(port,()=>{
    console.log(`Server is running at http://localhost:${port}`)
})