require("dotenv").config();

const { default: mongoose } = require("mongoose");
const MONGO_URL = process.env.MONGO_URL;
console.log(MONGO_URL);
async function connectToDB() {
  try {
    await mongoose.connect(MONGO_URL);
    console.log("Connected to mongo");
  } catch (error) {
    console.log("error: ", error);
  }
}
module.exports = connectToDB;
