import Post from "../../db/modules/Post";
import Comment from "../../db/modules/Comment";
import { IPost } from "../../interfaces/post";
import cloudinery from "../../utils/cloudinery";

/**
 * ========================================
 * Get All Posts with Comments
 * ========================================
 */
const getPosts = async () => {
  const posts = await Post.find()
    .populate("user", "name avatar")
    .populate("likes", "name avatar")
    .sort({createdAt: -1})

  // Get All Post Comments
  const postsWithComments = await Promise.all(
    posts.map(async (post) => {
      const comments = await Comment.find({ post: post._id })
        .populate("user", "name avatar")
        .populate("replies.user", "name avatar");

      return {
        ...post.toObject(),
        comments,
        likesCount: post.likes.length,
      };
    })
  );

  return postsWithComments;
};

/**
 * ========================================
 * Get Post By Id (with Comments)
 * ========================================
 */
const getPostById = async (postId: string) => {
  const post = await Post.findById(postId)
    .populate("user", "name avatar")
    .populate("likes", "name avatar");

  if (!post) throw new Error("Post Not Found");

  const comments = await Comment.find({ post: post._id })
    .populate("user", "name avatar")
    .populate("replies.user", "name avatar");

  return {
    ...post.toObject(),
    comments,
    likesCount: post.likes.length,
  };
};

/**
 * ========================================
 * Add Post
 * ========================================
 */
const addPost = async (userId: string, data: IPost) => {
  const { text, image } = data;
  let postImage = null;
  if(image){
    const result = await cloudinery.uploader.upload(image,{
      folder:"posts"
    });
    postImage = result.secure_url
  }
  const post = new Post({
    user: userId,
    text,
    image:postImage
  });

  await post.save();
  await post.populate("user", "name avatar");

  return post;
};

/**
 * ========================================
 * Update Post
 * ========================================
 */
const editPost = async (postId: string, data: IPost) => {
  const post = await Post.findByIdAndUpdate(postId, data, { new: true });

  if (!post) throw new Error("Post Not Found");

  await post.populate("user", "name avatar");

  return post;
};

/**
 * ========================================
 * Delete Post
 * ========================================
 */
const deletePost = async (postId: string,userId:any) => {
  const post = await Post.findByIdAndDelete(postId);

  if (!post) throw new Error("Post Not Found");
  if(post.user !== userId) throw new Error("dont have control");
    
  // Delete All Post Comments
  await Comment.deleteMany({ post: post._id });

  return post;
};



export {
  getPosts,
  getPostById,
  addPost,
  editPost,
  deletePost,
};
