import { Router } from "express";
import { auth } from "../middleware/auth";
import asyncHandler from "../utils/asyncHandler";
import { getAll, getById, remove, update } from "../controller/user.controller";

const userRoute = Router();
userRoute.get('/users',auth,asyncHandler(getAll))

userRoute.get('/users/:id',auth,asyncHandler(getById))

userRoute.put('/users/:id',auth,asyncHandler(update))

userRoute.delete('/users/:id',auth,asyncHandler(remove))

export default userRoute
