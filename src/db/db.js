const mongoose = require("mongoose");

async function connectDB() {
  //   try {
  await mongoose.connect(
    "mongodb+srv://yt:5fwBxMoHQg7ggZpQ@yt-complete-backend.0utpb5v.mongodb.net/Helley",
  );
  console.log("Connected to DB");
  //   } catch (error) {
//   console.log(error);
  //   }
}

module.exports = connectDB;
