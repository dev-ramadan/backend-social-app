import { Request, Response } from "express";
import resMsg from "../utils/globaleMessage";
import { deleteUser, editUser, getUserById, getUsers } from "../services/user/user";

const getAll = async (req: Request, res: Response) => {
    const posts = await getUsers();
    resMsg(res, 200, "Get Users Success", posts)
}

const getById = async (req: Request, res: Response) => {
    const postId = req.params.id
    const post = await getUserById(String(postId));
    resMsg(res, 200, "Get User Success", post)
}

const update = async (req: Request, res: Response) => {
    const postId = req.params.id
    await editUser(String(postId), req.body)

    resMsg(res, 201, "Update Profile Success", null)
}

const remove = async (req: Request, res: Response) => {
    const postId = req.params.id
    await deleteUser(String(postId))
    resMsg(res, 201, "delete User Success", null)
}

export { getAll, getById, update, remove }