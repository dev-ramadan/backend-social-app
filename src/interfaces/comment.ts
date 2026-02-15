import mongoose, { Document } from "mongoose";

export interface IComment extends Document {
  user: mongoose.Types.ObjectId;
  post: mongoose.Types.ObjectId;
  text: string;
  replies: any
  likes: mongoose.Types.ObjectId[];
}