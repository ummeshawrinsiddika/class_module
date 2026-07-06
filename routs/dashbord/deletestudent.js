const express = require("express")
const router = express.Router()


const deletestudent = router.get("/delete",(req,res)=>{
    res.send("student delete hbe")
})

module.exports = deletestudent