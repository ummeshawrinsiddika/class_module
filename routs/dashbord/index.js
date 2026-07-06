 const express = require("express");
const router = express.Router();

const addstudent = require("./addstudent");
const deletestudent = require("./deletestudent");

router.use(addstudent);
router.use(deletestudent);

module.exports = router;