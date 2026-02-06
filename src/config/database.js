const mongoose = require("mongoose")

function connectToDB(){
    mongoose.connect("mongodb+srv://Nitt:CmD0vB5jsqTLvS3L@cluster0.koiwzii.mongodb.net/day-8")
    .then(()=>{
        console.log("database is connected")
    })
}

module.exports = connectToDB
