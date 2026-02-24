const mongoose = require('mongoose');

const adSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      minlength: 10,
      maxlength: 50,
      required: true,
    },
    content: {
      type: String,
      minlength: 20,
      maxlength: 1000,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: false,
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      required: true,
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


const AdModels = mongoose.model('ads', adSchema);


module.exports = {adSchema, Ad: AdModels};