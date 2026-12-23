const express = require("express");
const app = express();
const mongoose = require("mongoose")
const noteModel = require("./models/notes.model")
var cors = require('cors')

// 1. Middleware (Zaroori hai taaki Postman se JSON data aa sake)
//  req.body ke andar ise se ata h data
app.use(express.json());

// cross origin -cors

app.use(cors())

const notes = [];



// 2. POST method - Naya note create karne ke liye
app.post("/notes", async (req, res) => {

  const {title,description}= req.body
  const note = await noteModel.create({
    title,description
  })
  // notes.push(req.body);
  res.status(201).json({
    message: "Note created successfully",
  });
});

// 3. GET method - Saare notes dekhne ke liye
app.get("/notes",async (req, res) => {
 const notes= await noteModel.find()

  res.status(200).json({
    notes: notes,
    message:"notes fetched successfully",
  });
});

// 4. PATCH method - Note update karne ke liye
app.patch("/notes/:id", async(req, res) => {
  
  const id = req.params.id;

  const description = req.body
  notes[id].description = req.body.description;

 await noteModel.findByIdAndUpdate(id,{description})

  res.status(200).json({
    message: "Note updated successfully",
  });
});

// 5. DELETE method - Note delete karne ke liye
app.delete("/notes/:id", async(req, res) => {
  const id = req.params.id
  console.log(id);

  await noteModel.findByIdAndDelete(id)
  delete notes[id];

  res.status(200).json({
    message: "Note deleted successfully",
  });
});

module.exports = app;