require('dotenv').config();
const AWS = require('aws-sdk');
const crypto = require('crypto');

AWS.config.update({ region: process.env.AWS_REGION });

function calculateSecretHash(username) {
    return crypto.createHmac('SHA256', process.env.COGNITO_CLIENT_SECRET)
        .update(username + process.env.COGNITO_CLIENT_ID)
        .digest('base64');
}

const cognito = new AWS.CognitoIdentityServiceProvider();

async function signUpUser(username, password, email) {
    const params = {
        ClientId: process.env.COGNITO_CLIENT_ID,
        Username: username,
        Password: password,
        UserAttributes: [
            { Name: 'email', Value: email }
        ],
        SecretHash: calculateSecretHash(username)
    };

    return cognito.signUp(params).promise();
}

async function confirmUser(username) {
    const params = {
        UserPoolId: process.env.COGNITO_USER_POOL_ID,
        Username: username
    };
    return cognito.adminConfirmSignUp(params).promise();
}

async function loginUser(username, password) {
    const params = {
        AuthFlow: "USER_PASSWORD_AUTH",
        ClientId: process.env.COGNITO_CLIENT_ID,
        AuthParameters: {
            USERNAME: username,
            PASSWORD: password,
            SECRET_HASH: calculateSecretHash(username)
        }
    };
    return cognito.initiateAuth(params).promise();
}

module.exports = { signUpUser, confirmUser, loginUser };
