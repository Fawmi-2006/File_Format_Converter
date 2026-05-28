# API Documentation

Base URL: `http://localhost:3001/api`

## Authentication

### POST /auth/register
Register a new user.

**Body:**
```json
{ "username": "string", "email": "string", "password": "string" }
```

### POST /auth/login
Login and receive tokens.

**Body:**
```json
{ "email": "string", "password": "string" }
```

**Response:**
```json
{ "accessToken": "string", "refreshToken": "string", "user": { ... } }
```

### POST /auth/refresh
Refresh access token.

**Body:** `{ "refreshToken": "string" }`

### POST /auth/logout
Invalidate refresh token.

---

## Conversions

All conversion endpoints require `Authorization: Bearer <token>` header.

### POST /conversions/upload
Upload a file for conversion.

**Form Data:**
- `file`: The file to convert
- `targetFormat`: Target format (e.g., `pdf`, `png`, `mp3`)
- `options`: JSON string of conversion options

### GET /conversions
List all conversions for the current user.

**Query Params:**
- `page` (default: 1)
- `limit` (default: 20)
- `status`: `pending | processing | completed | failed`

### GET /conversions/:id
Get a specific conversion.

### GET /conversions/:id/download
Download the converted file.

### DELETE /conversions/:id
Delete a conversion.

### POST /conversions/batch
Submit batch conversion job.

---

## Users

### GET /users/profile
Get current user profile.

### PUT /users/profile
Update profile (username, avatar).

### PUT /users/password
Change password.

### GET /users/stats
Get user conversion statistics.

---

## Admin (requires admin role)

### GET /admin/users
List all users.

### GET /admin/stats
Global platform statistics.

### DELETE /admin/users/:id
Delete a user.

### GET /admin/logs
Activity logs.

---

## Health

### GET /health
Server health check.

**Response:** `{ "status": "ok", "timestamp": "..." }`
