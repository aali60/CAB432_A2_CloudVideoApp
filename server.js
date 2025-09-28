require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const AWS = require('aws-sdk');
const multer = require('multer');
const multerS3 = require('multer-s3');
const { signUpUser, confirmUser, loginUser } = require('./auth_service'); // auth.js file you already have

const app = express();
app.use(bodyParser.json());

// AWS configuration
AWS.config.update({
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    sessionToken: process.env.AWS_SESSION_TOKEN,
    region: process.env.AWS_REGION
});

const s3 = new AWS.S3();

const upload = multer({
    storage: multerS3({
        s3: s3,
        bucket: process.env.S3_BUCKET,
        acl: 'private',
        metadata: function (req, file, cb) {
            cb(null, { fieldName: file.fieldname });
        },
        key: function (req, file, cb) {
            cb(null, Date.now().toString() + '-' + file.originalname);
        }
    })
});

// ===== AUTH ROUTES =====

// Sign up
app.post('/signup', async (req, res) => {
    const { username, password, email } = req.body;
    try {
        const data = await signUpUser(username, password, email);
        res.json({ message: "Signup successful", data });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Confirm signup
app.post('/confirm', async (req, res) => {
    const { username } = req.body;
    try {
        const data = await confirmUser(username);
        res.json({ message: "User confirmed successfully", data });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Login
app.post('/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        const data = await loginUser(username, password);
        res.json({ message: "Login successful", data });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// ===== UPLOAD ROUTE =====
app.post('/upload', upload.single('video'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: "No file uploaded" });
    }

    res.json({
        message: "✅ Video uploaded successfully",
        file: req.file
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`✅ Server listening on port ${PORT}`);
});
