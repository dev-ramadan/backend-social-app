import { Router } from "express";
import { auth } from "../middleware/auth";
import asyncHandler from "../utils/asyncHandler";
import { add, getAll, remove, reply, update } from "../controller/comment.controller";

const commentRoute = Router();
commentRoute.get("/comment/:id",asyncHandler(getAll))
commentRoute.post("/comment/:id",auth,asyncHandler(add))
commentRoute.put("/comment/:id",auth,asyncHandler(update))
commentRoute.delete("/comment/:id",auth,asyncHandler(remove))
commentRoute.post("/reply/comment/:id",auth,asyncHandler(reply))


export default commentRoute
