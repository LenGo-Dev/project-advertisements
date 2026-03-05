const express = require('express');
const cors = require('cors');
const path = require('path');
const mongoose = require('mongoose');
const session = require('express-session');
const { MongoStore } = require('connect-mongo');
require('dotenv').config();

const authRoutes = require("./routes/auth.routes");
const adsRoutes = require("./routes/ads.routes");

const mongoUrl = 'mongodb://admin:supersecret@localhost:27017/advertisementsDB?authSource=admin';

const bootstrap = async () => {
  mongoose.connection.on('open', () => console.log('MongoDB connected'));
  mongoose.connection.on('error', (err) => console.log('MongoDB connection is failed', err));

  await mongoose.connect(mongoUrl);

  const app = express();

  app.set("trust proxy", 1);

  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({extended: false}));

  app.use(session({
    secret: process.env.SESSION_SECRET,
    store: MongoStore.create(mongoose.connection),
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false }
  }));

  app.use(express.static(path.join(__dirname, '/client/build')));
  app.use(express.static(path.join(__dirname, '/public')));

  app.use('/auth', authRoutes);
  app.use('/api/ads', adsRoutes);

  app.use((req, res) => {
    res.status(404).send({message: 'Not found...'});
  })

  app.listen(8000, () => {
    console.log('Server is running on port: 8000');
  });
};

bootstrap();
