# AI-Based Smart Complaint Management System

A production-ready MERN stack case-study project for **B.Tech 4th Semester AI Driven Full Stack Development (AI308B)**. The system lets users/admins register civic complaints, track progress, update statuses, and use AI to detect priority, recommend departments, summarize complaints, generate user responses, and categorize issues.

## Features

- JWT signup/login/logout with bcrypt password hashing
- Protected React routes with Context API session storage
- Complaint registration with frontend and backend validation
- MongoDB Atlas persistence using Mongoose schemas
- Complaint CRUD: create, view all, view single, update status, delete
- Search complaints by location and filter by category/status/priority
- Dashboard statistics, pagination, loading states, status badges, and confirmation modal
- AI analysis through OpenRouter API with deterministic fallback rules
- Responsive React + Vite + Tailwind CSS interface
- MVC Express architecture with controllers, routes, middleware, services, validation, and global errors
- Render deployment support with `render.yaml`
- Postman collection and sample complaint data

## Tech Stack

**Frontend:** React.js, Vite, Tailwind CSS, React Router DOM, Axios, React Hot Toast, Lucide React  
**Backend:** Node.js, Express.js, MongoDB Atlas, Mongoose, JWT, bcryptjs, express-validator  
**AI:** OpenRouter API using OpenAI-compatible chat completions  
**Deployment:** Render Web Service + Render Static Site

## Folder Structure

```text
client/
  src/
    components/
    context/
    hooks/
    pages/
    services/
    utils/
server/
  src/
    config/
    controllers/
    middleware/
    models/
    routes/
    services/
    utils/
```

## Installation

```bash
npm run install:all
```

Or install separately:

```bash
cd server
npm install
npm run dev
```

```bash
cd client
npm install
npm run dev
```

Frontend runs on `http://localhost:5173` and backend runs on `http://localhost:5000`.

## Environment Variables

Create `server/.env` from `server/.env.example`:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=your-mongodb-atlas-uri
JWT_SECRET=your-long-random-secret
JWT_EXPIRES_IN=7d
MONGO_TIMEOUT_MS=10000
CLIENT_URL=http://localhost:5173
OPENROUTER_API_KEY=your-openrouter-api-key
OPENROUTER_MODEL=openai/gpt-4o-mini
```

Create `client/.env` from `client/.env.example`:

```env
VITE_API_URL=http://localhost:5000/api
```

Local `.env` files are already ignored by Git.

## MongoDB Atlas Setup

1. Create a MongoDB Atlas account and cluster.
2. Create a database user with username/password.
3. Add your IP address or `0.0.0.0/0` for deployment access.
4. Copy the connection string.
5. Set `MONGO_URI` in `server/.env` and Render environment variables.
6. Use a database path such as `/smart-complaints` in the URI.

## AI API Setup

1. Create an OpenRouter account.
2. Generate an API key.
3. Add it as `OPENROUTER_API_KEY`.
4. Keep `OPENROUTER_MODEL=openai/gpt-4o-mini` or change it to another OpenRouter model.

If the AI API is unavailable, the backend still returns a rule-based analysis so complaint registration remains functional.

## API Documentation

Base URL: `http://localhost:5000/api`

### Auth

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/auth/signup` | Create user/admin account |
| POST | `/auth/login` | Login and receive JWT |

Signup body:

```json
{
  "name": "Admin User",
  "email": "admin@example.com",
  "password": "password123",
  "role": "admin"
}
```

### Complaints

All complaint routes require `Authorization: Bearer <token>`.

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/complaints` | Add complaint and run AI analysis |
| GET | `/complaints` | Get paginated complaints |
| GET | `/complaints/:id` | Get single complaint |
| PUT | `/complaints/:id` | Update complaint/status |
| DELETE | `/complaints/:id` | Delete complaint |
| GET | `/complaints/search?location=Ghaziabad` | Search by location |

Complaint body:

```json
{
  "name": "Rahul Kumar",
  "email": "rahul@gmail.com",
  "title": "Water Leakage Issue",
  "description": "Water pipeline damaged near market area.",
  "category": "Water Supply",
  "location": "Ghaziabad",
  "status": "Pending"
}
```

### AI

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/ai/analyze` | Detect urgency, suggest department, summarize, respond |

## Validation Test Cases

- Missing title field returns `400` validation error.
- Invalid email returns a clean validation message.
- Invalid password returns `401 Invalid email or password`.
- Accessing protected routes without token returns `401 Access denied`.

## Postman Testing

Import `server/postman_collection.json` into Postman.

1. Run `Signup`.
2. Run `Login`.
3. Copy the returned `token` into the collection variable.
4. Run `Add Complaint`.
5. Copy returned complaint `_id` into `complaintId`.
6. Test get, update, search, AI analyze, and delete requests.

Sample data is available in `server/sample-data.json`.

## Render Deployment

### Backend on Render

1. Push the project to GitHub.
2. Create a Render Web Service.
3. Set root directory to `server`.
4. Build command: `npm install`
5. Start command: `npm start`
6. Add environment variables:
   - `NODE_ENV=production`
   - `MONGO_URI`
   - `JWT_SECRET`
   - `JWT_EXPIRES_IN=7d`
   - `CLIENT_URL=https://your-frontend-url.onrender.com`
   - `OPENROUTER_API_KEY`
   - `OPENROUTER_MODEL=openai/gpt-4o-mini`

### Frontend on Render

1. Create a Render Static Site.
2. Set root directory to `client`.
3. Build command: `npm install && npm run build`
4. Publish directory: `dist`
5. Add `VITE_API_URL=https://your-backend-url.onrender.com/api`

You can also use the included `render.yaml` blueprint and then fill secret values in the Render dashboard.

## Screenshots

Add final screenshots here after deployment:

- Login Page: `screenshots/login.png`
- Dashboard: `screenshots/dashboard.png`
- Complaint Registration: `screenshots/complaint-form.png`
- Complaint List: `screenshots/complaint-list.png`
- AI Analysis Cards: `screenshots/ai-analysis.png`

## Live URLs

- Frontend: add deployed Render static site URL here
- Backend API: add deployed Render web service URL here

## GitHub Repository

Add your GitHub repository URL here after pushing the project.
