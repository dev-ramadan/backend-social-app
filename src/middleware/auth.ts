import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken"
export const auth = (req: Request | any, res: Response, next: NextFunction) => {
    try {
        const getToken = req.headers.authorization;
        const token = getToken?.split(" ")[1] as string
        if (!token)
            next(new Error("you dont have premation"));
        const decode = jwt.verify(token, `${process.env.JWT_SECRET}`)
        req.user = decode
        next()
    } catch (err:any) {
        next(new Error(err.message))
    }
}