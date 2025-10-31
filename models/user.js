const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  imagePath: { type: String }, // Path for storing the uploaded image
});

const User = mongoose.model('User', userSchema);

module.exports = User;
