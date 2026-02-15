import mongoose from "mongoose";
export interface IPost extends Document {
  user: mongoose.Types.ObjectId;
  image: string;
  text?: string;
  likes: mongoose.Types.ObjectId[];
}