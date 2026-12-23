const mongoose = require("mongoose")

const connectToDb =()=>{
mongoose.connect("mongodb+srv://erdeep64930_db_user:gSJp2xPtHzShA2OS@cluster0.obfwfw2.mongodb.net/notes")
.then(()=>{
  console.log("connected to dB")
})
}

module.exports=connectToDb