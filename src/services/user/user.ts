import User from "../../db/modules/User"
import { IUser } from "../../interfaces/user";

// ** Get All users
const getUsers = async () => {
    const users = await User.find()
    .select("name email age avatar")
    return users
};

// ** Get user By Id
const getUserById = async (userId:string) => {
    const user = await User.findById(userId)
    .select("name email age avatar")
    ;
    if(!user)
       throw new Error("user Not Found");
    return user
};


// ** Update user 
const editUser = async (userId:string,data:IUser) => {
    const user = await User.findByIdAndUpdate(userId,{...data});
    if(!user)
       throw new Error("user Not Found");
};

// ** delete user
const deleteUser = async (userId:string) => {
    const user = await User.findByIdAndDelete(userId);
    if(!user)
       throw new Error("Post Not Found");
};

export {getUsers,getUserById,editUser,deleteUser}