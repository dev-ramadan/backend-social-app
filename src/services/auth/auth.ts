import { Request, Response } from "express";
import User from "../../db/modules/User";
import { IUser } from "../../interfaces/user";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import resMsg from "../../utils/globaleMessage";

export const registerServices = async (data: IUser) => {
    const { name, email, password } = data
    const user = await User.create({
        name,
        email,
        password: await bcrypt.hash(password, 10)
    });
    return user
}




export const loginServices = async (data: IUser) => {
    const { email, password } = data
    const user = await User.findOne({ email });
    if (!user)
        throw new Error("invalid email or password")
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
        throw new Error("invalid email or password")
    const token = jwt.sign({ _id: user.id, name: user.name, email: user.email },
        `${process.env.JWT_SECRET}`,
        { expiresIn: "1d" }
    );
    return token

}