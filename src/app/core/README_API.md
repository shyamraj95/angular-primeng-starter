Presign API expectations (example):

POST /api/files/presign
Request: { fileName: string, contentType: string }
Response examples:
- Single PUT URL:
  { "url": "https://bucket.s3.amazonaws.com/...", "method": "PUT" }

- Form upload (S3 form):
  { "url": "https://bucket.s3.amazonaws.com/", "form": { "key":"...", "policy":"...", "x-amz-signature":"..." }, "action": "https://bucket.s3.amazonaws.com/" }

Chunked upload init:
POST /api/files/init-chunk
Request: { fileName, totalChunks }
Response: { chunkUrls: ["...","..."], finalizeUrl: "/api/files/finalize" }
