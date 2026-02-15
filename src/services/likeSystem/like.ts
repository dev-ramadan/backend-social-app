import Post from "../../db/modules/Post";

/**
 * ========================================
 * Toggle Like / Unlike Post
 * ========================================
 */
export const toggleLikePost = async (postId: string, userId: string) => {
  const post = await Post.findById(postId);

  if (!post) throw new Error("Post Not Found");

  const alreadyLiked = post.likes.includes(userId as any);

  if (alreadyLiked) {
    post.likes = post.likes.filter((id) => id.toString() !== userId);
  } else {
    post.likes.push(userId as any);
  }

  await post.save();

  return {
    likesCount: post.likes.length,
    isLiked: !alreadyLiked,
  };
};