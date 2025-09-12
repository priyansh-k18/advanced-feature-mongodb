import mongoose from "mongoose";

const authorSchema = new mongoose.Schema({
     name : String,
     bio : String
});

export const Author = new mongoose.model("Author",authorSchema);