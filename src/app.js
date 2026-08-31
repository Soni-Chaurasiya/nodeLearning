// server ko create krna
const express = require("express");
const noteModel = require("./models/node.model");
const app = express();

app.use(express.json()); // for getting dat from postman/ fronted

// for files  --- use multer
// npm i multer
// const multer = require("multer");
// const upload = multer({storage: multer.memoryStorage()})

const notes = [];

app.post("/post", async (req, res) => {
  const data = req.body;
  await noteModel.create({
    title: data.title,
    description: data.description,
  });

  res.status(200).json({
    message: "Note created",
  });
});

app.get("/post", async (req, res) => {
  const notes = await noteModel.find();

  res.status(200).json({
    message: "Notes fetched successfully...",
    notes: notes,
  });
});

app.delete("/post/:id", async (req, res) => {
  const id = req.params.id;
  await noteModel.findByIdAndDelete({
    _id: id,
  });

  res.status(200).json({
    message: "data deleted successfully...",
  });
});

app.patch("/post/:id", async (req, res) => {
  const id = req.params.id;
  const desc = req.body.description;

  await noteModel.findByIdAndUpdate(
    {
      _id: id,
    },
    {
      description: desc,
    },
  );

  res.status(200).json({
    message: "Post updated successfully...",
  });
});

// app.post("/post", (req, res) => {
//   const title = req.body.title;
//   const description = req.body.description;

//   notes.push({ title, description });
//   console.log(title, " ", description);

//   res.status(201).json({
//     message: "post created successfully...",
//   });
// });

// app.get("/post", (req, res) => {
//   res.status(200).json({
//     message: "posts fetched successfully",
//     notes: notes,
//   });
// });

// app.delete("/post/:index", (req, res)=> {
//     const index = req.params.index;
//     delete notes[index];

//     res.status(200).json({
//         message:"post deleted succefully..."
//     })
// })

// app.patch("/post/:index", (req, res)=> {
//     const index = req.params.index;
//     const desc = req.body.description;

//     notes[index].description = desc;

//     res.status(200).json({
//         message: "uppated successfully..."
//     })
// })



module.exports = app;

//  npx nodemon server.js
