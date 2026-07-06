const dotenv = require("dotenv")
dotenv.config()
const express = require("express")
const app = express()
 const router = require("./routs/index")
const PORT = process.env.PORT
const dbConnect = require("./config/dbConnection")
 


app.use(express.json())
 app.use(router)


 app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`)
})