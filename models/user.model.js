const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    login: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    avatar: {
      type: String,
      required: true,
      default: "",
    },
    phone: {
      type: String,
      required: false,
    },
  },
  {
    toJSON: {
      transform: (doc, ret) => {
        delete ret.__v;
        return ret;
      },
    },
  }
);

const userModels = mongoose.model('users', userSchema);


module.exports = {userSchema, User: userModels};