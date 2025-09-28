Assignment 2 - Cloud Services Exercises - Response to Criteria
================================================

Overview
------------------------------------------------

- **Name:** Amira Ali
- **Student number:** n12076180
- **Partner name (if applicable):** 
- **Application name:** CloudVideoApp
- **Two line description:** A cloud-based video management application where users can upload videos, store metadata, and access them securely. Authentication is handled with Cognito, and data persistence uses S3 and DynamoDB.
- **EC2 instance name or ID:** i-xxxxxxxxxxxxxxxx

------------------------------------------------

### Core - First data persistence service

- **AWS service name:** S3
- **What data is being stored?:** Raw video files
- **Why is this service suited to this data?:** S3 provides scalable object storage for large binary data and integrates with pre-signed URLs for secure client access.
- **Why are the other services used not suitable for this data?:** DynamoDB and RDS are not optimized for storing large binary media efficiently. EFS/EBS are block/file stores for attached compute and are less suitable for direct web client uploads.
- **Bucket/instance/table name:** cab432-a2-videos-n12076180
- **Video timestamp:** 
- **Relevant files:**
    - backend/s3_service.js
    - frontend/index.html

### Core - Second data persistence service

- **AWS service name:** DynamoDB
- **What data is being stored?:** Video metadata (id, filename, uploader, uploadedAt, description)
- **Why is this service suited to this data?:** DynamoDB offers fast key-value access and scales transparently which is suitable for metadata lookups by video id or uploader.
- **Why are the other services used not suitable for this data?:** S3 is not queryable by metadata, and RDS may add unnecessary complexity for simple key-value access patterns.
- **Bucket/instance/table name:** VideoMetadata-n12076180
- **Video timestamp:** 
- **Relevant files:**
    - backend/dynamodb_service.js
    - frontend/index.html

### Third data service

- **AWS service name:** ElastiCache (optional)
- **What data is being stored?:** Cached recent video metadata for low-latency reads
- **Why is this service suited to this data?:** Redis provides in-memory caching with low latency for frequently accessed items.
- **Why are the other services used not suitable for this data?:** DynamoDB is persistent but has higher latency and cost for repeated hot reads compared to a cache.
- **Bucket/instance/table name:** redis-cache-n12076180
- **Video timestamp:** 
- **Relevant files:**
    - backend/cache_service.js (if used)

### S3 Pre-signed URLs

- **S3 Bucket names:** cab432-a2-videos-n12076180
- **Video timestamp:** 
- **Relevant files:**
    - backend/s3_service.js
    - frontend/index.html

### In-memory cache

- **ElastiCache instance name:** redis-cache-n12076180
- **What data is being cached?:** Recently uploaded video metadata and frequently viewed lists.
- **Why is this data likely to be accessed frequently?:** Newly uploaded or popular videos are likely to be viewed multiple times shortly after upload.
- **Video timestamp:** 
- **Relevant files:**
    - backend/cache_service.js

### Core - Statelessness

- **What data is stored within your application that is not stored in cloud data services?:** Temporary buffered upload chunks (in memory) during direct-to-S3 upload and ephemeral JWT tokens held in client memory.
- **Why is this data not considered persistent state?:** Buffered data is transient and can be re-uploaded; JWTs expire and are not required to persist server-side.
- **How does your application ensure data consistency if the app suddenly stops?:** Finalized uploads write metadata to DynamoDB after successful S3 PUT. The client will retry failed uploads using new pre-signed URLs. The server does not store permanent state locally.
- **Relevant files:**
    - backend/upload_handler.js
    - backend/dynamodb_service.js

### Graceful handling of persistent connections

- **Type of persistent connection and use:** (Optional) WebSockets / Server-sent events for progress updates.
- **Method for handling lost connections:** The client will detect disconnect, display status to user, and attempt to re-establish with exponential backoff. Uploads are resumable by re-requesting a fresh pre-signed URL if required.
- **Relevant files:**
    - frontend/socket.js (if used)

### Core - Authentication with Cognito

- **User pool name:** CAB432-VideoApp-n12076180
- **How are authentication tokens handled by the client?:** JWTs returned on login are stored in client memory and attached to API requests in the Authorization header `Bearer <token>`.
- **Video timestamp:** 
- **Relevant files:**
    - backend/auth_service.js
    - frontend/index.html

### Cognito multi-factor authentication

- **What factors are used for authentication:** (Optional) Password + email or SMS OTP.
- **Video timestamp:** 
- **Relevant files:**
    - backend/auth_service.js

### Cognito federated identities

- **Identity providers used:** (Optional) Google
- **Video timestamp:** 
- **Relevant files:**
    - backend/auth_service.js

### Cognito groups

- **How are groups used to set permissions?:** 'Admin' group members can delete videos; regular users can upload and view their own videos only.
- **Video timestamp:** 
- **Relevant files:**
    - backend/auth_middleware.js

### Core - DNS with Route53

- **Subdomain**:  videoapp.cab432.com
- **Video timestamp:** 

### Parameter store

- **Parameter names:** n12076180/s3_bucket_name, n12076180/dynamodb_table_name
- **Video timestamp:** 
- **Relevant files:**
    - backend/config_service.js

### Secrets manager

- **Secrets names:** n12076180-youtube-api-key
- **Video timestamp:** 
- **Relevant files:**
    - backend/external_api.js

### Infrastructure as code

- **Technology used:** Terraform (data sources for S3/DynamoDB to avoid create permissions)
- **Services deployed:** None are created; data sources reference existing S3 and DynamoDB resources.
- **Video timestamp:** 
- **Relevant files:**
    - infra/main.tf
    - infra/variables.tf

### Other (with prior approval only)

- **Description:**
- **Video timestamp:**
- **Relevant files:**
    -

### Other (with prior permission only)

- **Description:**
- **Video timestamp:**
- **Relevant files:**
    -
