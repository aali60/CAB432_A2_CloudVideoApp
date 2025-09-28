require('dotenv').config();
const express = require('express');
const AWS = require('aws-sdk');
const multer = require('multer');
const multerS3 = require('multer-s3');

const router = express.Router();

AWS.config.update({
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    sessionToken: process.env.AWS_SESSION_TOKEN,
    region: process.env.AWS_REGION
});

const s3 = new AWS.S3();
const dynamoDB = new AWS.DynamoDB.DocumentClient();

// Multer config for S3
const upload = multer({
    storage: multerS3({
        s3: s3,
        bucket: process.env.S3_BUCKET,
        acl: 'private',
        key: (req, file, cb) => {
            cb(null, `${Date.now()}-${file.originalname}`);
        }
    })
});

router.post('/', upload.single('video'), async (req, res) => {
    const videoId = Date.now().toString();
    const metadata = {
        videoId: videoId,
        fileName: req.file.key,
        uploadTime: new Date().toISOString()
    };

    const params = {
        TableName: process.env.DYNAMO_TABLE,
        Item: metadata
    };

    try {
        await dynamoDB.put(params).promise();
        res.status(200).json({ message: "Video uploaded successfully", metadata });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Error storing video metadata" });
    }
});

module.exports = router;
