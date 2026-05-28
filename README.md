# MatrixConvert 🔷

> A universal file conversion platform with a cyberpunk Matrix aesthetic.

![MatrixConvert Banner](docs/banner.png)

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite + TailwindCSS + Framer Motion |
| Backend | Node.js + Express |
| Database | SQLite via Prisma ORM |
| Auth | JWT + bcrypt |
| State | Zustand |
| File Handling | Multer |
| PDF | pdf-lib |
| Images | sharp |
| Office Docs | mammoth, xlsx |
| WebSocket | ws |

## Quick Start

### Prerequisites
- Node.js 18+
- npm 9+

### 1. Clone & Install

```bash
# Install server dependencies
cd server && npm install

# Install client dependencies
cd ../client && npm install

# Generate Prisma client
cd ../server && npx prisma generate && npx prisma migrate dev --name init

# Seed the database
node prisma/seed.js
```

### 2. Configure Environment

```bash
# Copy env templates
cp server/.env.example server/.env
cp client/.env.example client/.env
```

### 3. Run Development Servers

```bash
# Terminal 1 — Backend
cd server && npm run dev

# Terminal 2 — Frontend
cd client && npm run dev
```

App runs at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:3001
- WebSocket: ws://localhost:3001

### 4. Docker (Production)

```bash
docker-compose up --build
```

## Features

- Universal file format conversion (Documents, Images, Audio, Video)
- Real-time conversion progress via WebSocket
- Drag-and-drop file upload with queue management
- Batch conversion support
- PDF tools: merge, split, watermark, encrypt, extract images
- Image tools: resize, compress, convert, watermark
- QR code generator
- OCR image-to-text
- Conversion history & analytics
- Admin monitoring panel
- JWT authentication
- Rate limiting & security headers

## API Documentation

See [docs/API.md](docs/API.md) for full API reference.

## Project Structure

```
MatrixConvert/
├── client/          # React + Vite frontend
├── server/          # Node.js + Express backend
├── prisma/          # Prisma schema & migrations
├── uploads/         # Uploaded files (gitignored)
├── converted/       # Converted output files (gitignored)
├── workers/         # Worker thread scripts
├── shared/          # Shared types & utilities
└── docs/            # Documentation
```

## Default Admin

```
Email: admin@matrixconvert.io
Password: Admin@MatrixConvert1
```

> Change the admin password immediately after first login!

## License

MIT
