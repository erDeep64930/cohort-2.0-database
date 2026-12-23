const express = require("express");
const app = express();
const mongoose = require("mongoose")

// 1. Middleware (Zaroori hai taaki Postman se JSON data aa sake)
app.use(express.json());

const notes = [];

const connectToDb =()=>{
mongoose.connect("mongodb+srv://erdeep64930_db_user:gSJp2xPtHzShA2OS@cluster0.obfwfw2.mongodb.net/notes")
.then(()=>{
  console.log("connected to dB")
})
}

connectToDb()

// 2. POST method - Naya note create karne ke liye
app.post("/notes", (req, res) => {
  notes.push(req.body);
  res.status(201).json({
    message: "Note created successfully",
  });
});

// 3. GET method - Saare notes dekhne ke liye
app.get("/notes", (req, res) => {
  res.status(200).json({
    notes: notes,
  });
});

// 4. PATCH method - Note update karne ke liye
app.patch("/notes/:index", (req, res) => {
  const index = req.params.index;
  notes[index].description = req.body.description;

  res.status(200).json({
    message: "Note updated successfully",
  });
});

// 5. DELETE method - Note delete karne ke liye
app.delete("/notes/:index", (req, res) => {
  const index = req.params.index;
  delete notes[index];

  res.status(200).json({
    message: "Note deleted successfully",
  });
});

module.exports = app;