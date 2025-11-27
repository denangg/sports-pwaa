const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const TaskSchema = new Schema({
  title: String,
  description: String,
  dueDate: Date,
  completed: { type: Boolean, default: false },
  owner: { type: Schema.Types.ObjectId, ref: 'User' },

  // ⭐ ADD THIS
  date: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Task', TaskSchema);
