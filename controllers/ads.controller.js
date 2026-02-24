const {Ad} = require('../models/ad.model');
const {User} = require("../models/user.model");
const fs = require('fs');
const path = require('path');
const getImageFileType = require('../utils/getImageFileType');



exports.getAll = async (req, res) => {
  try {
    res.json(await Ad.find());
  }
  catch(err) {
    res.status(500).json({ message: err });
  }
};


exports.getById = async (req, res) => {

  try {
    const dep = await Ad.findById(req.params.id);
    if(!dep) res.status(404).json({ message: 'Not found' });
    else res.json(dep);
  }
  catch(err) {
    res.status(500).json({ message: err });
  }

};

exports.create = async (req, res) => {
  const { title, content, price, location, author_id } = req.body;
  const fileType = req.file ? await getImageFileType(req.file) : null;

  const removeUploadedFile = () => {
    if (req.file) {
      const filePath = path.join(__dirname, '../public/uploads', req.file.filename);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }
  };

  try {

    if (!req.file) {
      return res.status(400).json({ message: 'Image is required' });
    }

    if (!['image/png', 'image/jpeg', 'image/gif'].includes(fileType)) {
      removeUploadedFile();
      return res.status(400).json({ message: 'Invalid file type' });
    }

    const user = await User.findById(author_id);
    if (!user) {
      removeUploadedFile();
      return res.status(404).json({ message: 'User not found' });
    }

    const newAd = new Ad({
      title,
      content,
      price,
      location,
      image: req.file.filename,
      author: author_id
    });

    await newAd.save();

    res.status(201).json({ message: 'OK' });

  } catch (err) {

    removeUploadedFile();

    res.status(500).json({ message: err.message });
  }
};
exports.update = async (req, res) => {
  const { title, content, price, location } = req.body;
  const fileType = req.file ? await getImageFileType(req.file) : null;

  try {
    const ad = await Ad.findById(req.params.id).populate('user');

    if (!ad) {
      if (req.file) {
        const newFilePath = path.join(__dirname, '../public/uploads', req.file.filename);
        if (fs.existsSync(newFilePath)) fs.unlinkSync(newFilePath);
      }
      return res.status(404).json({ message: 'Not found...' });
    }

    const oldImage = ad.image;
    ad.title = title;
    ad.content = content;
    ad.price = price;
    ad.location = location;

    if (req.file) {

      if (!['image/png', 'image/jpeg', 'image/gif'].includes(fileType)) {
        const newFilePath = path.join(__dirname, '../public/uploads', req.file.filename);
        if (fs.existsSync(newFilePath)) fs.unlinkSync(newFilePath);
        return res.status(400).json({ message: 'Invalid file type' });
      }

      ad.image = req.file.filename;
    }

    await ad.save();

    if (req.file && oldImage) {
      const oldFilePath = path.join(__dirname, '../public/uploads', oldImage);
      if (fs.existsSync(oldFilePath)) fs.unlinkSync(oldFilePath);
    }

    res.json({ message: 'OK' });

  } catch (err) {

    if (req.file) {
      const newFilePath = path.join(__dirname, '../public/uploads', req.file.filename);
      if (fs.existsSync(newFilePath)) fs.unlinkSync(newFilePath);
    }

    res.status(500).json({ message: err.message });
  }
};

exports.delete = async (req, res) => {

  try {
    const ad = await Ad.findById(req.params.id);
    if(ad) {
      await Ad.deleteOne({ _id: req.params.id });
      res.json(ad);
    }
    else res.status(404).json({ message: 'Not found...' });
  }
  catch(err) {
    res.status(500).json({ message: err });
  }

};

