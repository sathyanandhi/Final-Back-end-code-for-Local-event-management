// const Post = require("../models/post");


// // Create a new post
// const createPost = async (req, res) => {
//   try {
//     const { author, content, image } = req.body;

//     // Validation: Ensure there is at least text or an image
//     if (!content && !image) {
//       return res.status(400).json({ message: "Post must have content or an image" });
//     }

//     const savedPost = await Post.create({
//       author,
//       content,
//       image // This will be the Cloudinary URL string
//     });

//     // Optional: Populate author details before sending back to UI
//     const populatedPost = await savedPost.populate("author", "participantname");

//     res.status(201).json(populatedPost);
//   } catch (error) {
//     res.status(500).json({ message: "Error creating post", error: error.message });
//   }
// };


// // Fetch all posts with author details
// const getAllPosts = async (req, res) => {
//   try {
//     const posts = await Post.find()
//       .populate("author", "participantname") // Populates name from participant model
//       .sort({ createdAt: -1 }); // Newest posts first
//     res.status(200).json(posts);
//   } catch (error) {
//     res.status(500).json({ message: "Error fetching posts", error: error.message });
//   }
// };

// // Update a post (Checks if the user is the owner)
// const updatePost = async (req, res) => {
//   try {
//     const { postId, userId } = req.params;
//     const { content, image } = req.body;

//     const post = await Post.findById(postId);
//     if (!post) return res.status(404).json({ message: "Post not found" });

//     // Ownership check
//     if (post.author.toString() !== userId) {
//       return res.status(403).json({ message: "Unauthorized to edit this post" });
//     }

//     const updatedPost = await Post.findByIdAndUpdate(
//       postId,
//       { content, image },
//       { new: true }
//     );

//     res.status(200).json(updatedPost);
//   } catch (error) {
//     res.status(500).json({ message: "Error updating post", error: error.message });
//   }
// };

// // Delete a post (Checks if the user is the owner)
// const deletePost = async (req, res) => {
//   try {
//     const { postId, userId } = req.params;

//     const post = await Post.findById(postId);
//     if (!post) return res.status(404).json({ message: "Post not found" });

//     // Ownership check
//     if (post.author.toString() !== userId) {
//       return res.status(403).json({ message: "Unauthorized to delete this post" });
//     }

//     await post.deleteOne();
//     res.status(200).json({ message: "Post deleted successfully" });
//   } catch (error) {
//     res.status(500).json({ message: "Error deleting post", error: error.message });
//   }
// };

// // Like or Unlike a post
// const toggleLike = async (req, res) => {
//   try {
//     const { postId } = req.params;
//     const { userId } = req.body;

//     const post = await Post.findById(postId);
//     if (!post) return res.status(404).json({ message: "Post not found" });

//     const isLiked = post.likes.includes(userId);
//     const updateOperation = isLiked 
//       ? { $pull: { likes: userId } } 
//       : { $push: { likes: userId } };

//     const updatedPost = await Post.findByIdAndUpdate(postId, updateOperation, { new: true });
//     res.status(200).json({ message: isLiked ? "Unliked" : "Liked", likesCount: updatedPost.likes.length });
//   } catch (error) {
//     res.status(500).json({ message: "Error toggling like", error: error.message });
//   }
// };

// // Add a comment
// const addComment = async (req, res) => {
//   try {
//     const { postId } = req.params;
//     const { userId, text } = req.body;

//     const post = await Post.findByIdAndUpdate(
//       postId,
//       { $push: { comments: { user: userId, text } } },
//       { new: true }
//     ).populate("comments.user", "participantname");

//     res.status(200).json(post);
//   } catch (error) {
//     res.status(500).json({ message: "Error adding comment", error: error.message });
//   }
// };
// // Update a specific comment
// // Update a specific comment
// const updateComment = async (req, res) => {
//   try {
//     const { postId, commentId } = req.params;
//     const { userId, text } = req.body;
//     const post = await Post.findById(postId);
//     const comment = post.comments.id(commentId);
    
//     if (comment.user.toString() !== userId) return res.status(403).json("Unauthorized");
    
//     comment.text = text;
//     await post.save();
//     res.status(200).json(post);
//   } catch (err) { res.status(500).json(err); }
// };

// // Delete a specific comment
// const deleteComment = async (req, res) => {
//   try {
//     const { postId, commentId } = req.params;
//     // Remove the comment from the array
//     await Post.findByIdAndUpdate(postId, {
//       $pull: { comments: { _id: commentId } }
//     });
//     res.status(200).json({ message: "Comment deleted" });
//   } catch (err) { res.status(500).json(err); }
// };


// // Common Export
// module.exports = {
//   createPost,
//   getAllPosts,
//   updatePost,
//   deletePost,
//   toggleLike,
//   addComment,updateComment,deleteComment
// };

const Post = require("../models/post");
const asyncHandler = require("express-async-handler");

// @desc    Create a new community post
const createPost = asyncHandler(async (req, res) => {
  // Ensure these are coming from req.body
  const { author, content } = req.body; 
  const imagePath = req.file ? `/uploads/${req.file.filename}` : "";

  // Validation: Allow post if it has content OR an image
  if (!content && !imagePath) {
    res.status(400);
    throw new Error("Post must have text or an image");
  }

  const savedPost = await Post.create({ 
    author, 
    content: content || "", // Provide a fallback if content is empty but image exists
    image: imagePath 
  });

  const populatedPost = await Post.findById(savedPost._id).populate("author", "name");
  res.status(201).json(populatedPost);
});

// @desc    Fetch all posts
const getAllPosts = asyncHandler(async (req, res) => {
  const posts = await Post.find()
    .populate("author", "name")
    .populate("comments.user", "name")
    .sort({ createdAt: -1 });
  res.status(200).json(posts);
});

// @desc    Update post content
const updatePost = asyncHandler(async (req, res) => {
  const { postId, userId } = req.params;
  const { content } = req.body;
  const post = await Post.findById(postId);
  if (!post) { res.status(404); throw new Error("Post not found"); }
  if (post.author.toString() !== userId) {
    res.status(403); throw new Error("Not authorized");
  }
  post.content = content || post.content;
  const updatedPost = await post.save();
  res.status(200).json(updatedPost);
});

// @desc    Delete post
const deletePost = asyncHandler(async (req, res) => {
  const { postId, userId } = req.params;
  
  const post = await Post.findById(postId);
  if (!post) {
    res.status(404);
    throw new Error("Post not found");
  }

  // ALLOW ADMIN BYPASS:
  // If the userId is "admin", we skip the ownership check.
  const isAdminRequest = userId === "admin";

  if (!isAdminRequest && post.author.toString() !== userId) {
    res.status(403);
    throw new Error("Not authorized to delete this post");
  }

  await post.deleteOne();
  res.status(200).json({ message: "Post removed by admin" });
});





// @desc    Toggle Like
const toggleLike = asyncHandler(async (req, res) => {
  const { postId } = req.params;
  const { userId } = req.body;
  const post = await Post.findById(postId);
  if (!post) { res.status(404); throw new Error("Post not found"); }
  const isLiked = post.likes.includes(userId);
  const update = isLiked ? { $pull: { likes: userId } } : { $push: { likes: userId } };
  await Post.findByIdAndUpdate(postId, update);
  res.status(200).json({ message: isLiked ? "Unliked" : "Liked" });
});

// @desc    Add a comment
const addComment = asyncHandler(async (req, res) => {
  const { postId } = req.params;
  const { userId, text } = req.body;
  const post = await Post.findById(postId);
  if (!post) { res.status(404); throw new Error("Post not found"); }
  post.comments.push({ user: userId, text, userName: req.user?.name || "User" });
  await post.save();
  res.status(201).json(post);
});

// @desc    Update a comment
const updateComment = asyncHandler(async (req, res) => {
  const { postId, commentId } = req.params;
  const { userId, text } = req.body; // Ensure 'text' matches what you send from frontend

  const post = await Post.findById(postId);
  if (!post) return res.status(404).json({ message: "Post not found" });

  const comment = post.comments.id(commentId);
  if (!comment) return res.status(404).json({ message: "Comment not found" });

  // Ownership Check: Compare IDs as strings
  if (comment.user.toString() !== userId.toString()) {
    return res.status(403).json({ message: "Unauthorized to edit this comment" });
  }

  comment.text = text; // Update the field
  await post.save();   // Save the parent document
  
  res.status(200).json(post);
});



// @desc    Delete a comment
const deleteComment = asyncHandler(async (req, res) => {
  const { postId, commentId } = req.params;
  const post = await Post.findById(postId);
  if (!post) { res.status(404); throw new Error("Post not found"); }
  post.comments.pull({ _id: commentId });
  await post.save();
  res.status(200).json({ message: "Comment deleted" });
});

// CRITICAL: Export all functions so postroute.js can find them
module.exports = {
  createPost,
  getAllPosts,
  updatePost,
  deletePost,
  toggleLike,
  addComment,
  updateComment,
  deleteComment
};
