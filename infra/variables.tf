variable "aws_region" {
  type = string
  default = "us-east-1"
}

variable "s3_bucket_name" {
  type = string
  default = "cab432-a2-videos-n12076180"
}

variable "dynamodb_table_name" {
  type = string
  default = "VideoMetadata-n12076180"
}
