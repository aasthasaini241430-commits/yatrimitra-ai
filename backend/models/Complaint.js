const mongoose = require('mongoose');

const complaintSchema = new mongoose.Schema({
  ticketId: {
    type: String,
    required: true,
    unique: true
  },

  name: {
    type: String,
    required: true
  },

  trainNumber: {
    type: String,
    required: true
  },

  coach: {
    type: String,
    required: true
  },

  category: {
    type: String,
    required: true
  },

  description: {
    type: String,
    required: true
  },

  image: {
    type: String,
    default: ''
  },

  priority: {
    type: String,
    enum: ['Low', 'Medium', 'High', 'Critical'],
    default: 'Low'
  },

  department: {
    type: String,
    default: 'General'
  },

  // AI Confidence Scores
  categoryConfidence: {
    type: Number,
    default: 0
  },

  priorityConfidence: {
    type: Number,
    default: 0
  },

  departmentConfidence: {
    type: Number,
    default: 0
  },

  status: {
    type: String,
    enum: ['Pending', 'In Progress', 'Resolved'],
    default: 'Pending'
  },

  createdAt: {
    type: Date,
    default: Date.now
  }

});

const Complaint = mongoose.model('Complaint', complaintSchema);

module.exports = Complaint;