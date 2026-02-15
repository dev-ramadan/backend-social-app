import { Request, Response } from "express";
import resMsg from "../utils/globaleMessage";
import { addComment, addReply, deleteComment, editComment, getComments } from "../services/comment/comment";

const getAll = async (req: Request, res: Response) => {
    const comment = await getComments(String(req.params.id));
    resMsg(res, 200, "Get comment Success", comment)
}


const add = async (req: any, res: Response) => {
    const userId = req.user?._id!;
    const comment = await addComment(String(userId), String(req.params.id), req.body)
    resMsg(res, 200, "Create comment Success", comment)
}

const reply = async (req: any, res: Response) => {
    const userId = req.user?._id!;
    const reply = await addReply(String(userId), String(req.params.id), req.body)
    resMsg(res, 200, "Create Reply Success", reply)
}

const update = async (req: Request, res: Response) => {
    const commentId = req.params.id
    await editComment(String(commentId), req.body)

    resMsg(res, 201, "Update comment Success", null)
}

const remove = async (req: Request, res: Response) => {
    const commentId = req.params.id
    await deleteComment(String(commentId))
    resMsg(res, 201, "delete comment Success", null)
}

export { getAll, add, update, remove ,reply}