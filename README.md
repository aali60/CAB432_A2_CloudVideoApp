# CAB432 Assignment 2 - CloudVideoApp
This project is a minimal, fully-documented implementation to satisfy CAB432 A2 requirements.
It is designed so you can **run locally** and demonstrate the required features against your course AWS resources.

## Contents
- `backend/` - Node.js Express backend
- `frontend/` - Simple HTML frontend to demo uploads and login
- `infra/` - Terraform files (useful references; **do not** attempt to create S3/DynamoDB if your account lacks permissions)
- `A2_response_to_criteria.md` - Filled response document (edit timestamps)
- `video_script.txt` - Short script to follow for an 8-min demo
- `run_local.sh` - Script to run the app locally (Linux/macOS)
- `run_local.ps1` - PowerShell script for Windows

## Prerequisites
- Node.js 18+ and npm
- AWS CLI configured (optional if you want to interact with AWS resources)
- Environment variables set (see below)

## Environment variables (create a .env file in `backend/` or export them)
Required:
- AWS_REGION (e.g. us-east-1)
- S3_BUCKET_NAME (provided by course)
- DYNAMODB_TABLE_NAME (provided by course)
- COGNITO_USER_POOL_ID (provided by course)
- COGNITO_CLIENT_ID (provided by course)

Optional:
- REDIS_HOST and REDIS_PORT (if you set up ElastiCache; otherwise caching is a no-op)

## Run locally
```bash
cd backend
npm install
# create .env with the variables above
npm start
# open frontend/index.html in your browser (or serve it with a simple static server)
```

## What to record in the video
Follow `video_script.txt`. Fill in timestamps in `A2_response_to_criteria.md` after recording.

## Notes about AWS permissions
This project **does not attempt to create** S3 buckets or DynamoDB tables. It expects existing resources (as used in the CAB432 environment). Terraform files in `infra/` use data sources to reference existing resources.
