const AWS = require('aws-sdk');
const tableName = process.env.DYNAMODB_TABLE_NAME;
const region = process.env.AWS_REGION || 'us-east-1';
AWS.config.update({ region });

const dynamodb = new AWS.DynamoDB.DocumentClient();

module.exports.putMetadata = async (metadata) => {
  if (!tableName) throw new Error('DYNAMODB_TABLE_NAME not set');
  const params = {
    TableName: tableName,
    Item: metadata
  };
  return dynamodb.put(params).promise();
};

module.exports.listMetadata = async () => {
  if (!tableName) throw new Error('DYNAMODB_TABLE_NAME not set');
  const params = {
    TableName: tableName,
    Limit: 50
  };
  const res = await dynamodb.scan(params).promise();
  return res.Items || [];
};
