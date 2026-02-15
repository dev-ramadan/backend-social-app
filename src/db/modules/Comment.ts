import mongoose from "mongoose";
import { IComment } from "../../interfaces/comment";
const Schema = mongoose.Schema
const commentSchema = new Schema<IComment>({
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", },
    post: { type: mongoose.Schema.Types.ObjectId, ref: "Post", },
    text: {
        type: String,
        createdAt: { type: Date, default: Date.now }
        , required: true
    },
    replies: [{
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        text: { type: String, required: true },
        createdAt: { type: Date, default: Date.now }
    }],
}, { timestamps: true });

export default mongoose.model<IComment>("Comment", commentSchema);
