import { Router } from "express";
import { auth } from "../middleware/auth";
import asyncHandler from "../utils/asyncHandler";
import { add, getAll, getById, remove, update } from "../controller/post.Controller";

const postRoute = Router();
postRoute.get("/posts",asyncHandler(getAll))
postRoute.get("/posts/:id",auth,asyncHandler(getById))
postRoute.post("/posts",auth,asyncHandler(add))
postRoute.put("/posts/:id",auth,asyncHandler(update))
postRoute.delete("/posts/:id",auth,asyncHandler(remove))

export default postRoute
