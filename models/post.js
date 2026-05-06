// models/Post.js
const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  author: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'user', // Matches the name in mongoose.model("User", ...)
    required: true 
  },
  content: { type: String, },
  image: { type: String }, 
  likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'user' }],
  comments: [{
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'user' },
    userName: String, // Cached name for faster rendering
    text: String,
    createdAt: { type: Date, default: Date.now }
  }]
}, { timestamps: true });

module.exports = mongoose.model('post', postSchema);
