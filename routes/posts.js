const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  postText: {
    type: String,
    required: true,
    trim: true
  },
  image: {
    type: String,
    required: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true // Ensures a user is linked to the post
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  likes: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User', // Storing likes as references to the User model
      default: []
    }
  ]
}, {
  timestamps: true // Automatically adds `createdAt` and `updatedAt`
});

const Post = mongoose.model('Post', postSchema);

module.exports = Post;
