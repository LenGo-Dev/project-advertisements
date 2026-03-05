const Session = require('../models/Session.model');
const authMiddleware = async (req, res, next) => {
console.log('User session',req.session)
  if (process.env.NODE_ENV !== "production") {
    try {
      // find last session record in db
      const sessionRecord = await Session.findOne({});

      // if session is not found
      // return 401 status and message
      if (!sessionRecord)
        return res.status(401).send({ message: 'You are not authorized' });

      const sessionData = JSON.parse(sessionRecord.session);

      req.session.user = {
        login: sessionData.login,
      };

      next();
    }
    catch (err) {
      return res.status(401).send({ message: 'You are not authorized' });
    }

  }
  else {
    if (req.session.user) {
      next();
    } else {
      res.status(401).send({ message: 'You are not authorized' });
    }
  }
}

module.exports = authMiddleware;

