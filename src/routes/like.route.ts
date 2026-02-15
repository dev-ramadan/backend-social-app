import { Router } from "express";
import asyncHandler from "../utils/asyncHandler";
import { auth } from "../middleware/auth";
import { likeSystem } from "../controller/like.controller";

 const likeRoute = Router();
likeRoute.post("/post/like/:id",auth,asyncHandler(likeSystem))
export default likeRoute