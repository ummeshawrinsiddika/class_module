 const dns = require("dns")
dns.setDefaultResultOrder("ipv4first")

const mongoose = require("mongoose")
const db_url = process.env.DB_URL

const dbConnect = function dbConnect(){
    mongoose.connect(db_url).then(()=>{
        console.log("server is connected")
    }).catch((error)=>{
        console.log(`server is not connected, ${error}`)
    })
}

module.exports = dbConnect
 

  