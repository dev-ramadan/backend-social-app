import express from "express";
import connection from "./db/connection";
import authRoute from "./routes/auth.route";
import errorHandler from "./utils/globaleError";
import postRoute from "./routes/post.route";
import userRoute from "./routes/user.route";
import commentRoute from "./routes/comment.route";
import likeRoute from "./routes/like.route";

const root = async (app:any) => {
    app.use(express.json());
    await connection();

    app.use(authRoute)
    app.use(postRoute)
    app.use(userRoute)
    app.use(commentRoute)
    app.use(likeRoute)
    app.use(errorHandler)
}
export default root

