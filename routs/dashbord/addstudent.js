 const express = require("express");
const router = express.Router();

router.get("/add", (req, res) => {
    res.send("student add hbe");
});

module.exports = router;