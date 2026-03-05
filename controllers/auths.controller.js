const {User} = require('../models/user.model');
const bcrypt = require('bcryptjs');
const fs = require('fs');
const path = require('path');
const Session = require('../models/session.model.js');
const getImageFileType = require('../utils/getImageFileType');

exports.register = async (req, res) => {
  try {
    const {login, password} = req.body;
    const fileType = req.file ? await getImageFileType(req.file) : 'unknown';

    const removeUploadedFile = () => {
      if (req.file) {
        const filePath = path.join(__dirname, '../public/uploads', req.file.filename);
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
        }
      }
    };

    if (login && typeof login === 'string' && password && typeof password === 'string' && req.file && ['image/png', 'image/jpeg', 'image/gif'].includes(fileType)) {

      const userWithLogin = await User.findOne({login});
      if (userWithLogin) {
        return res.status(409).send({message: 'User with this login already exists'});
      }

      const user = await User.create({login, password: await bcrypt.hash(password, 10), avatar: req.file.filename});
      res.status(201).send({message: 'User created ' + user.login});
    } else {
      res.status(400).send({message: 'Bad request'});
    }

  } catch (err) {
    if (req.file) {
      const filePath = path.join(__dirname, '../public/uploads', req.file.filename);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    res.status(500).send({message: err.message});
  }

}

exports.login = async (req, res) => {
  try {
    const {login, password} = req.body;
    if (login && typeof login === 'string' && password && typeof password === 'string') {
      const user = await User.findOne({login});
      if (!user) {
        res.status(400).send({message: 'Invalid login or password'});
      } else {
        if (bcrypt.compareSync(password, user.password)) {
          req.session.login = user.login;
          req.session.id = user._id;
          res.status(200).send({
            login: user.login,
          });
        } else {
          res.status(400).send({message: 'Invalid login or password'});
        }
      }
    } else {
      res.status(400).send({message: 'Bad request'});
    }

  } catch (err) {
    res.status(500).send({message: err.message});
  }
}

exports.getUser = async (req, res) => {
  const user = await User.findOne({blogin: req.session.login});

  res.status(200).send({
    login: user.login,
  });
}

exports.logout = async (req, res) => {
  try {
    if (process.env.NODE_ENV !== "production") {
      await Session.deleteMany({});
    } else {
      req.session.destroy();
    }

    res.clearCookie("connect.sid");

    res.status(200).json({message: 'Logged out successfully'});

  } catch (err) {
    res.status(500).json({message: 'Logout failed'});
  }
};

// exports.logout = async (req, res) => {
//   if (process.env.NODE_ENV !== "production") {
//     await Session.deleteMany({});
//   } else {
//     delete req.session.user
//   }
// }

