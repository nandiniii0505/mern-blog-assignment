# MERN Stack Blog Application (Inkwell)

A full-stack blog application built with **MongoDB, Express.js, React.js (Vite), Node.js, Mongoose, TanStack Query, Axios, and React Router** for a B.Tech 5th Semester Web Application Projects assignment.

## Project Structure

```text
mern-blog-assignment/
├── backend/
│   ├── src/
│   │   ├── config/db.js             # Mongoose MongoDB connection helper
│   │   ├── controllers/postController.js # CRUD handlers & request validation
│   │   ├── middleware/errorHandler.js    # Centralized error & 404 handlers
│   │   ├── models/Post.js           # Mongoose Blog Post schema with timestamps
│   │   ├── routes/postRoutes.js     # /api/posts route definitions
│   │   ├── app.js                   # Express app setup (CORS, JSON, routes)
│   │   └── server.js                # Entry point connecting DB and starting server
│   ├── tests/posts.test.js          # Backend API & schema validation tests
│   ├── .env.example                 # Backend environment variable template
│   ├── eslint.config.js             # ESLint configuration
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/client.js            # Configured Axios instance & error parser
│   │   ├── api/posts.js             # TanStack Query keys & API request functions
│   │   ├── components/              # Navbar, Footer, PostCard, PostForm, ConfirmModal, etc.
│   │   ├── pages/                   # HomePage, PostDetailPage, CreatePostPage, EditPostPage
│   │   ├── styles/global.css        # Responsive editorial CSS design system
│   │   ├── utils/formatDate.js      # Date formatting & read-time utilities
│   │   ├── __tests__/App.test.jsx   # React Testing Library UI tests
│   │   ├── App.jsx                  # React Router route configuration
│   │   └── main.jsx                 # App root with QueryClientProvider & BrowserRouter
│   ├── .env.example                 # Frontend environment variable template
│   ├── eslint.config.js             # ESLint configuration
│   ├── vite.config.js               # Vite & Vitest configuration
│   └── package.json
└── README.md
```

## REST API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Service and MongoDB connection health check |
| `GET` | `/api/posts` | Fetch all blog posts (newest first) |
| `GET` | `/api/posts/:id` | Fetch a single blog post by ID |
| `POST` | `/api/posts` | Create a new blog post |
| `PUT` | `/api/posts/:id` | Update an existing blog post |
| `DELETE` | `/api/posts/:id` | Delete a blog post |

## Running on macOS (MacBook M1)

> **macOS Tip:** macOS AirPlay Receiver uses port `5000` by default. This project uses port `5001` for the backend to avoid port conflicts.

### 1. Start MongoDB

If you installed MongoDB Community via Homebrew:

```bash
brew services start mongodb-community
```

### 2. Configure Environment Variables

Create the `.env` files from the provided templates:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

### 3. Install Dependencies (if not already installed)

```bash
cd backend && npm install
cd ../frontend && npm install
```

### 4. Start the Backend Server (Terminal 1)

```bash
cd backend
npm run dev
```

The API will run at `http://localhost:5001`.

### 5. Start the Frontend Server (Terminal 2)

```bash
cd frontend
npm run dev
```

Open `http://localhost:5173` in your browser.

## Linting & Testing

```bash
# Backend
cd backend
npm run lint
npm test

# Frontend
cd frontend
npm run lint
npm test
npm run build
```

## Docker & Docker Compose (Apple Silicon / M1 Ready)

All Dockerfiles and Compose services use official multi-arch images (`node:22-alpine`, `nginx:1.27-alpine`, `mongo:8.0`) supporting `linux/arm64` natively.

### Option A: Full Containerized Stack (Frontend + Backend + MongoDB Volume)

```bash
docker compose up --build
```

- Frontend (Nginx): `http://localhost:3000`
- Backend API: `http://localhost:5001/api/health`
- MongoDB persistence volume: `mongodb_data`

### Option B: Containerized Frontend + Backend with MongoDB Atlas

Uses `backend/.env` (`MONGODB_URI`) without starting a local MongoDB container:

```bash
docker compose -f docker-compose.atlas.yml up --build
```

Stop containers cleanly:

```bash
docker compose down
```

