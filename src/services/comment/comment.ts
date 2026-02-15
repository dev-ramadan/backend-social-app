import Comment from "../../db/modules/Comment";
import { IComment } from "../../interfaces/comment";

// ** Get All Comments
const getComments = async (postId: any) => {
  const comments = await Comment.find({ post: postId })
    .populate("user", "name avatar")
    .populate("replies.user", "name avatar");
  return comments;
};

// ** Add Comment
const addComment = async (usrId: string, postId: string, data: IComment) => {
  const { text } = data;
  const comment = await new Comment({ user: usrId, post: postId, text }).save();
  await comment.populate("user", "name avatar");
  return comment;
};

// ** Add Reply To Comment
const addReply = async (usrId: string, commentId: string, data: IComment) => {
  const { text } = data;

  const comment = await Comment.findById(commentId);
  if (!comment) throw new Error("Comment Not Found");

  comment.replies.push({
    user: usrId,
    text
  });

  await comment.save();

  await comment.populate("replies.user", "name avatar");

  return comment;
};



// ** Update Comment 
const editComment = async (commentId: string, data: IComment) => {
  const comment = await Comment.findByIdAndUpdate(commentId, data, { new: true });
  if (!comment) throw new Error("Comment Not Found");
  return comment;
};

// ** Delete Comment
const deleteComment = async (commentId: string) => {
  const comment = await Comment.findByIdAndDelete(commentId);
  if (!comment) throw new Error("Comment Not Found");
  return comment;
};

export { getComments, addComment, editComment, deleteComment ,addReply};
