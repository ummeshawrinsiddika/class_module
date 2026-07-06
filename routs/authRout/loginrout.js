const express = require("express")
const router = express.Router()


const loginrout = router.get("/login",(req,res)=>{
    res.send("longin hbe")
})

module.exports = loginrout
