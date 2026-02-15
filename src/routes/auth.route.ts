import { Router } from "express";
import asyncHandler from "../utils/asyncHandler";
import { login, register } from "../controller/auth.controller";

const authRoute = Router();
authRoute.post("/auth/login",asyncHandler(login))
authRoute.post("/auth/register",asyncHandler(register))
export default authRoute