require("dotenv").config();
const crypto = require("crypto");

function calculateSecretHash(username) {
    const clientId = process.env.COGNITO_CLIENT_ID;
    const clientSecret = process.env.COGNITO_CLIENT_SECRET;

    return crypto
        .createHmac("SHA256", clientSecret)
        .update(username + clientId)
        .digest("base64");
}

const username = "amiratest";
console.log(calculateSecretHash(username));
