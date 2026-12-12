const mongoose = require('mongoose');
const { Schema } = mongoose;

const Crop = mongoose.model('Crop', new Schema({
  slug: { type: String, unique: true }, name: String, swahili: String, emoji: String, color: String,
  summary: String, conditions: String, soil: String, planting: String, watering: String, pests: [String], harvest: String,
}));
const Disease = mongoose.model('Disease', new Schema({
  slug: { type: String, unique: true }, name: String, type: String, crops: [String],
  symptoms: [String], causes: [String], prevention: [String], nextSteps: [String],
}));
const Faq = mongoose.model('Faq', new Schema({ order: Number, category: String, q: String, a: String }));
const Message = mongoose.model('Message', new Schema({ name: String, email: String, message: String }, { timestamps: true }));
const User = mongoose.model('User', new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true },
}, { timestamps: true }));
const Check = mongoose.model('Check', new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', index: true },
  crop: String, problem: String, matched: Number,
}, { timestamps: true }));

module.exports = { Crop, Disease, Faq, Message, User, Check };
