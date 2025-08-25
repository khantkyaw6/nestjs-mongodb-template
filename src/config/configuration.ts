export default () => ({
  port: parseInt(process.env.PORT ?? '3000', 10),
  database: {
    url: process.env.MONGO_URL,
  },
  aws_s3: {
    access_key_id: process.env.AWS_S3_ACCESS_KEY_ID,
    secret_key: process.env.AWS_S3_SECRET_KEY,
    region: process.env.AWS_S3_REGION,
    bucket_name: process.env.AWS_S3_BUCKET_NAME,
  },
});
