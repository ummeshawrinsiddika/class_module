const express = require("express")
const router = express.Router()


const registrationrout = router.get("/login",(req,res)=>{
    res.send("longin hbe")
})

module.exports = registrationrout 
