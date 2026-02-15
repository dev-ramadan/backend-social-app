import { Request, Response } from "express"
import { loginServices, registerServices } from "../services/auth/auth"
import resMsg from "../utils/globaleMessage";

export const login = async (req:Request,res:Response) => {
    const user = await loginServices(req.body);
    resMsg(res,200,"login success",user)
};


export const register = async (req:Request,res:Response) => {
    const user = await registerServices(req.body);
    resMsg(res,200,"register success",user)
};