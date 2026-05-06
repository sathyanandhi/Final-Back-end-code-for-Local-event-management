const express = require("express");
const postrouter = express.Router();
const multer = require("multer");
const path = require("path");
const {
  createPost,
  getAllPosts,
  updatePost,
  deletePost,
  toggleLike,
  addComment,updateComment,deleteComment
} = require("../controllers/postcontroller");

// Importing your authentication middleware
const { protect } = require("../middleware/auth");

// Public Routes (Anyone can see the community feed)
postrouter.get("/all", getAllPosts);
// 1. Define storage location and filename
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // Make sure this folder exists!
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

// 2. Initialize Multer with your 10MB limit
const upload = multer({ 
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB
});

// 3. Apply to the create route
postrouter.post("/create", protect, upload.single("image"), createPost);
// Protected Routes (Login required)
postrouter.put("/update/:postId/:userId", protect, updatePost);
postrouter.delete("/delete/:postId/:userId", deletePost);
postrouter.put("/like/:postId", protect, toggleLike);
postrouter.post("/comment/:postId", protect, addComment);
postrouter.put("/comment/update/:postId/:commentId", protect, updateComment);
postrouter.delete("/comment/delete/:postId/:commentId", protect, deleteComment);

module.exports = postrouter;
