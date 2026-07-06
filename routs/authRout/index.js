const express = require("express")
const router = express.Router()
const loginrout = require ("./loginrout")
const registrationrout =require ("./registrationrout")


router.use("/dashbord" ,loginrout)
router.use("/auth" , registrationrout)


 

module.exports = router