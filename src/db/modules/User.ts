import mongoose from "mongoose";
import { IUser } from "../../interfaces/user";

const Schema = mongoose.Schema;

const userSchema = new Schema<IUser>({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    avatar: { type: String },
    age: { type: Number } 
}, { timestamps: true });

export default mongoose.model("User", userSchema);
