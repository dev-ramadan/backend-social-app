import {  Request, Response } from "express";
import { addPost, deletePost, editPost, getPostById, getPosts } from "../services/post/post";
import resMsg from "../utils/globaleMessage";

const getAll = async (req: Request, res: Response) => {
    const posts = await getPosts();
    resMsg(res, 200, "Get Posts Success", posts)
}

const getById = async (req: Request, res: Response) => {
    const postId = req.params.id
    const post = await getPostById(String(postId));
    resMsg(res, 200, "Get Post Success", post)
}

const add = async (req: any, res: Response) => {
    const userId = req.user?._id!;
    const post = await addPost(String(userId), req.body)
    resMsg(res, 200, "Create Post Success", post)
}

const update = async (req: Request, res: Response) => {
    const postId = req.params.id
    await editPost(String(postId), req.body)

    resMsg(res, 201, "Update Post Success", null)
}

const remove = async (req: any, res: Response) => {
    const postId = req.params.id
    await deletePost(String(postId),req.user)
    resMsg(res, 201, "delete Post Success", null)
}

export { getAll, getById, add, update, remove }