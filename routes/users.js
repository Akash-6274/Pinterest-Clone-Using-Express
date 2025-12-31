const mongoose = require('mongoose');
const plm = require('passport-local-mongoose'); //  require it directly

mongoose.connect('mongodb://localhost:27017/pinterset')

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    trim: true
  },
  // Remove password field — plm will manage it
  posts: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Post'
  }],
  dp: {
    type: String,
    default: ''
  },
  email: {
    type: String,
    lowercase: true,
    trim: true
  },
  fullName: {
    type: String,
    required: true,
    trim: true
  }
}, {
  timestamps: true
});

userSchema.plugin(plm); // Correct usage

const User = mongoose.model('User', userSchema);
module.exports = User;
