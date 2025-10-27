const AWS = require('aws-sdk');
const { Readable } = require('stream');





// AWS S3 config (ensure .env has these keys)
const s3 = new AWS.S3({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  region: process.env.AWS_REGION, // e.g., "ap-south-1"
});



const BUCKET_NAME = 'ec200lte';
const FILE_KEY = 'data'; // or .csv

async function fetchTankDataFromS3() {
  try {
    const params = {
      Bucket: BUCKET_NAME,
      Key: FILE_KEY,
    };

    const data = await s3.getObject(params).promise();
    const content = data.Body.toString();
    console.log('✅ Raw S3 content:\n', content); // log raw string

    const parsed = JSON.parse(content);
    console.log('✅ Parsed JSON:', parsed);       // log parsed array/object
    return parsed;
  } catch (error) {
    console.error('❌ Error reading from S3:', error.message);
    return [];
  }
}



module.exports = { fetchTankDataFromS3 };
