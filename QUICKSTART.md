# Quick Start Guide

Get the app running in 5 minutes.

## Step 1: Start Docker services (1 command)

```bash
docker-compose up -d
```

This starts MongoDB and Redis in the background.

## Step 2: Install dependencies

```bash
npm install
```

## Step 3: Create .env file

```bash
cp .env.example .env
```

No changes needed if you're using the Docker services above.

## Step 4: Start the dev servers (in separate terminals)

**Terminal A: Backend**
```bash
npm run dev:server
```

You'll see: `Server running on port 3000`

**Terminal B: Frontend**
```bash
npm run dev:client
```

You'll see: `VITE v4.x.x  ready in XXX ms`

## Step 5: Open the app

Navigate to [http://localhost:3001](http://localhost:3001)

You should see a welcome page with a working "Create Email Job" button.

## What's running?

- **Frontend**: React app at http://localhost:3001
- **API**: Express server at http://localhost:3000
- **Database**: MongoDB at mongodb://localhost:27017
- **Cache**: Redis at redis://localhost:6379
- **Workers**: Processing jobs logged in the terminal

## Try it out

1. Click "Create Email Job" button on the frontend
2. Watch the backend terminal see the job get queued and processed
3. Check the job status in the UI

## Stop everything

```bash
# Stop Docker services
docker-compose down

# Kill the dev servers (Ctrl+C in each terminal)
```

## Next: Add your first feature

- Backend: Add a new route in `packages/server/src/routes/index.ts`
- Frontend: Add a new component in `packages/client/src/`
- Types: Update `packages/shared/src/index.ts` for end-to-end typing

All changes hot-reload automatically.
