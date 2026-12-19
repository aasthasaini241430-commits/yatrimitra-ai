const express = require('express');
const multer = require('multer');
const Tesseract = require('tesseract.js');

const router = express.Router();

const storage = multer.memoryStorage();

const upload = multer({
    storage: storage,
    limits: {
        fileSize: 5 * 1024 * 1024
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith('image/')) {
            cb(null, true);
        } else {
            cb(new Error('Only image files are allowed'));
        }
    }
});

router.post('/extract-text', upload.single('image'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'Please upload an image'
            });
        }

        const result = await Tesseract.recognize(
            req.file.buffer,
            'eng'
        );

        res.json({
            success: true,
            extractedText: result.data.text.trim(),
            message: 'Text extracted successfully'
        });

    } catch (error) {
        console.error('OCR Error:', error);

        res.status(500).json({
            success: false,
            message: 'OCR text extraction failed'
        });
    }
});

module.exports = router;