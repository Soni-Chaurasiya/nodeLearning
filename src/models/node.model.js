const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema({
  title: String,
  description: String,
//   image: String
});

const noteModel = mongoose.model("note", noteSchema);

module.exports = noteModel;



// if you want to attach some in postman, so add this in form-data and 