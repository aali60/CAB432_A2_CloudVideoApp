provider "aws" {
  region = var.aws_region
}

# Reference existing S3 bucket (do NOT attempt to create a bucket)
data "aws_s3_bucket" "video_bucket" {
  bucket = var.s3_bucket_name
}

# Reference existing DynamoDB table
data "aws_dynamodb_table" "video_table" {
  name = var.dynamodb_table_name
}

output "s3_bucket_arn" {
  value = data.aws_s3_bucket.video_bucket.arn
}

output "dynamodb_table_arn" {
  value = data.aws_dynamodb_table.video_table.arn
}
