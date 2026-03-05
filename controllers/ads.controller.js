const {Ad} = require('../models/ad.model');
const {User} = require("../models/user.model");
const fs = require('fs');
const path = require('path');
const getImageFileType = require('../utils/getImageFileType');
const bcrypt = require("bcryptjs");


exports.getAll = async (req, res) => {
  try {
    const data = await Ad.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({message: err});
  }
};


exports.getById = async (req, res) => {

  try {
    const dep = await Ad.findById(req.params.id);
    if (!dep) res.status(404).json({message: 'Not found'});
    else res.json(dep);
  } catch (err) {
    res.status(500).json({message: err});
  }

};

exports.create = async (req, res) => {
  try {
    const { title, content, price, location } = req.body;
    const parsedPrice = Number(price);

    const fileType = req.file ? await getImageFileType(req.file) : 'unknown';

    const removeUploadedFile = () => {
      if (req.file) {
        const filePath = path.join(__dirname, '../public/uploads', req.file.filename);
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
        }
      }
    };

    if (
      title && typeof title === 'string' &&
      content && typeof content === 'string' &&
      location && typeof location === 'string' &&
      !isNaN(parsedPrice) &&
      req.file &&
      ['image/png', 'image/jpeg', 'image/gif'].includes(fileType)
    ) {
      const user = await User.findOne({ login: req.session?.user?.login ?? '' });

      if (!user) {
        res.status(401).json({ message: 'Ads: you are not logged in' });
        return;
      }

      const ad = await Ad.create({
        title,
        content,
        price: parsedPrice,
        location,
        image: req.file.filename,
        author: user._id,
      });

      res.status(201).json(ad);
    } else {
      removeUploadedFile();
      res.status(400).json({ message: 'Bad request' });
    }

  } catch (err) {
    if (req.file) {
      const filePath = path.join(__dirname, '../public/uploads', req.file.filename);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    res.status(500).json({ message: err.message });
  }
};

exports.update = async (req, res) => {
  const {title, content, price, location} = req.body;
  const fileType = req.file ? await getImageFileType(req.file) : null;

  try {
    const ad = await Ad.findById(req.params.id);

    if (!ad) {
      if (req.file) {
        const newFilePath = path.join(__dirname, '../public/uploads', req.file.filename);
        if (fs.existsSync(newFilePath)) fs.unlinkSync(newFilePath);
      }
      return res.status(404).json({message: 'Not found...'});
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
        return res.status(400).json({message: 'Invalid file type'});
      }

      ad.image = req.file.filename;
    }

    await ad.save();

    if (req.file && oldImage) {
      const oldFilePath = path.join(__dirname, '../public/uploads', oldImage);
      if (fs.existsSync(oldFilePath)) fs.unlinkSync(oldFilePath);
    }

    res.json({message: 'OK'});

  } catch (err) {

    if (req.file) {
      const newFilePath = path.join(__dirname, '../public/uploads', req.file.filename);
      if (fs.existsSync(newFilePath)) fs.unlinkSync(newFilePath);
    }

    res.status(500).json({message: err.message});
  }
};

exports.delete = async (req, res) => {

  try {
    const ad = await Ad.findById(req.params.id);
    if (ad) {
      await Ad.deleteOne({_id: req.params.id});
      res.json(ad);
    } else res.status(404).json({message: 'Not found...'});
  } catch (err) {
    res.status(500).json({message: err});
  }

};

exports.search = async (req, res) => {
  try {
    const phrase = req.params.phrase;

    const ads = await Ad.find({
      title: { $regex: phrase, $options: 'i' }
    });

    res.json(ads);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

