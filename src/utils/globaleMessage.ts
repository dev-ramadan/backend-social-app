import { Response } from "express";

const resMsg = (res:Response,status:number,msg:string,data:any) => {
    return res.status(status)
    .json({
        success:true,
        message:msg,
        data
    })
};
export default resMsg