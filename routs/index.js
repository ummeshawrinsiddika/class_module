 const express = require("express");
const router = express.Router();

const baseurl = process.env.BASE_URL;
const authRoute = require("./authRout");
const dashboard = require("./dashbord");

router.use(`${baseurl}/auth`, authRoute);
router.use(`${baseurl}/dashboard`, dashboard);

module.exports = router;