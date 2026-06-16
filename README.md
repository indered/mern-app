# MERN App

Production-ready MERN monorepo with Express, MongoDB, React, and Tailwind CSS.

## Architecture

```
mern-app/
├── packages/
│   ├── server/       Express API + Bull workers (port 3000)
│   ├── client/       React + Vite + Tailwind (port 3001)
│   └── shared/       TypeScript types and utilities
└── package.json      Root workspace config
```

## Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)
- Redis (for job queue)

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

Copy `.env.example` to `.env` and update if needed:

```bash
cp .env.example .env
```

### 3. Start services (in separate terminals)

**Terminal 1: MongoDB**
```bash
# If using Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest

# Or use local MongoDB if installed
mongod
```

**Terminal 2: Redis**
```bash
# If using Docker
docker run -d -p 6379:6379 --name redis redis:latest

# Or use local Redis if installed
redis-server
```

**Terminal 3: Server**
```bash
npm run dev:server
```

**Terminal 4: Client**
```bash
npm run dev:client
```

Open [http://localhost:3001](http://localhost:3001) in your browser.

## npm Scripts

### Root level
- `npm run dev` - Start all services
- `npm run build` - Build all packages
- `npm run test` - Test all packages
- `npm run lint` - Lint all packages

### Server (from root or `packages/server`)
- `npm run dev:server` - Start with hot reload
- `npm run build:server` - Build TypeScript
- `npm run start` - Run compiled server
- `npm run lint` - Lint TypeScript

### Client (from root or `packages/client`)
- `npm run dev:client` - Start Vite dev server
- `npm run build:client` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Lint TypeScript

## API Endpoints

### Health
- `GET /api/health` - Server health check

### Jobs
- `POST /api/jobs/email` - Queue an email job
  ```json
  {
    "to": "user@example.com",
    "subject": "Test",
    "body": "Content"
  }
  ```
- `GET /api/jobs/:jobId` - Get job status

## Job Queue

The app uses Bull + Redis for background jobs. Two queues are available:

- **email**: Send emails
- **tasks**: Generic task processing

Jobs are processed by workers in `packages/server/src/workers/`.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| API | Express.js + TypeScript |
| Database | MongoDB + Mongoose |
| Jobs | Bull + Redis |
| Frontend | React 18 + Vite |
| Styling | Tailwind CSS |
| Types | TypeScript throughout |

## Deployment

### Frontend (Vercel)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy from packages/client
cd packages/client
vercel
```

### Backend (Railway/Fly)
Ensure your host has:
- Node.js 18+
- MongoDB connection string
- Redis connection string

Deploy using your platform's CLI or git integration.

## Development Notes

- **Monorepo**: Use `npm run` commands from root with `-w packages/package-name` to run in a specific package
- **Shared types**: Update `packages/shared/src/index.ts` and rebuild for both server and client to consume
- **Environment**: Create `.env.local` for local overrides (ignored by git)
- **Hot reload**: Server uses ts-node for dev, client uses Vite

## Troubleshooting

**MongoDB connection fails**: Check `MONGODB_URI` in `.env` and that MongoDB is running
**Redis connection fails**: Check `REDIS_URL` in `.env` and that Redis is running
**Port conflicts**: Change `PORT=3000` in `.env` or modify vite config for client port
**Module not found**: Run `npm install` from root to install all workspace dependencies

## Next Steps

- Add authentication (JWT or sessions)
- Create additional API routes
- Build out React components
- Set up testing (Jest, Vitest)
- Configure CI/CD pipeline
- Add database migrations
