const express = require('express');
const router = express.Router();

const { execFile } = require('child_process');
const { promisify } = require('util');
const path = require('path');

const runPython = promisify(execFile);

const aiModelPath = path.join(
  __dirname,
  '../../ai-model'
);
const Complaint = require('../models/Complaint');
const authMiddleware = require('../middleware/authMiddleware');
const upload = require('../middleware/upload');


// Submit a new complaint with optional image
router.post('/submit', upload.single('image'), async (req, res) => {
  try {
    const {
      name,
      trainNumber,
      coach,
      category,
      description
    } = req.body;

    if (!name || !trainNumber || !coach || !category || !description) {
      return res.status(400).json({
        success: false,
        message: 'Please fill all required fields.'
      });
    }

   // Call Python Machine Learning Model
const { stdout } = await runPython(
  'python',
  [
    path.join(aiModelPath, 'predict.py'),
    description
  ],
  {
    cwd: aiModelPath,
    windowsHide: true,
    timeout: 15000
  }
);

const aiResult = JSON.parse(stdout.trim());

console.log('AI Prediction:', aiResult);

    const complaint = await Complaint.create({
      ticketId: 'YM' + Date.now(),
      name,
      trainNumber,
      coach,

      category: aiResult.category === 'Other'
        ? category
        : aiResult.category,

      description,

      image: req.file
        ? `/uploads/${req.file.filename}`
        : '',

     priority: aiResult.priority,
department: aiResult.department,

categoryConfidence: aiResult.category_confidence,
priorityConfidence: aiResult.priority_confidence,
departmentConfidence: aiResult.department_confidence
    });

    res.status(201).json({
      success: true,
      message: 'Complaint submitted successfully!',
      complaint
    });

  } catch (error) {
    console.error('COMPLAINT ERROR:', error);

    res.status(500).json({
      success: false,
      message: 'Failed to submit complaint.',
      debug: error.message
    });
  }
});


// Get all complaints (Admin only)
router.get('/', authMiddleware, async (req, res) => {
  try {
    const complaints = await Complaint.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      complaints
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: 'Failed to fetch complaints.'
    });
  }
});


// Track complaint using ticket ID
router.get('/:ticketId', async (req, res) => {
  try {
    const complaint = await Complaint.findOne({
      ticketId: req.params.ticketId
    });

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: 'Complaint not found.'
      });
    }

    res.json({
      success: true,
      complaint
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: 'Failed to track complaint.'
    });
  }
});


// Update complaint status (Admin only)
router.patch('/:ticketId/status', authMiddleware, async (req, res) => {
  try {
    const { status } = req.body;

    if (!['Pending', 'In Progress', 'Resolved'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid complaint status.'
      });
    }

    const complaint = await Complaint.findOneAndUpdate(
      { ticketId: req.params.ticketId },
      { status },
      { new: true, runValidators: true }
    );

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: 'Complaint not found.'
      });
    }

    res.json({
      success: true,
      message: 'Complaint status updated successfully!',
      complaint
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: 'Failed to update complaint status.'
    });
  }
});


module.exports = router;