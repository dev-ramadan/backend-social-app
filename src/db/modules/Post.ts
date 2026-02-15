import mongoose from "mongoose";
import { IPost } from "../../interfaces/post";

const postSchema = new mongoose.Schema<IPost>({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  image: String,
  text: String,
  likes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }]
}, { timestamps: true });

export default mongoose.model<IPost>("Post", postSchema);
