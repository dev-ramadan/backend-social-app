import { Request, Response } from "express";
import { toggleLikePost } from "../services/likeSystem/like";
import resMsg from "../utils/globaleMessage";

export const likeSystem = async (req: any, res: Response) => {
    const like = await toggleLikePost(req.params.id,req.user._id);
    resMsg(res,200,"success",like)
}