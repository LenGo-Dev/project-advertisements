const mongoose = require('mongoose');
const sessionSchema = new mongoose.Schema({
  expires: { type: Date, required: true },
  session: { type: String, required: true },
});
console.log(mongoose.models.AppSession);
module.exports = mongoose.models.AppSession ||
  mongoose.model('AppSession', sessionSchema, 'sessions');

// module.exports = mongoose.model('Session', sessionSchema);