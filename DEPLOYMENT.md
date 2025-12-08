Deploying SparkEmploy (frontend + backend)

Overview
- Frontend: Vite React app in `frontend/` (produces `dist` on build).
- Backend: Node/Express app in `backend/` (starts with `node server.js`).
- We'll use GitHub for source control and Render for hosting both services (static site + web service).

Prerequisites
- GitHub account with a repo that contains this project.
- Render account connected to your GitHub.
- MongoDB URI (use MongoDB Atlas) and other secrets (JWT secret, email creds, etc.).

Steps (Render)

1) Push your repo to GitHub
- Ensure your `.gitignore` excludes `.env`.
- Commit and push all project files to a GitHub repository.

2) Deploy the backend (Render Web Service)
- In Render, create a new Web Service and connect your GitHub repo.
- Select the `backend` directory as the root.
- Build command: `npm ci`
- Start command: `npm start` (server.js reads `process.env.PORT`)
- Environment variables (add in Render dashboard):
  - `MONGODB_URI` - Your MongoDB connection string
  - `JWT_SECRET` - Secret for signing tokens
  - `CLIENT_URL` - your frontend URL (e.g., https://your-frontend.onrender.com)
  - Any email or third-party service credentials
- Enable Auto Deploy from the main branch.

3) Deploy the frontend (Render Static Site)
- In Render, create a new Static Site and connect your GitHub repo.
- Select the `frontend` directory as the root.
- Build command: `npm ci && npm run build`
- Publish directory: `dist`
- Environment variables (set in Render):
  - `VITE_API_BASE_URL` = your backend base (e.g., https://your-backend.onrender.com)
- Enable Auto Deploy.

4) CORS
- The backend already reads `process.env.CLIENT_URL` for CORS. Ensure `CLIENT_URL` matches the frontend URL.

Alternative: GitHub Pages for frontend + Render backend
- Build the frontend locally or via GitHub Actions and publish `frontend/dist` to `gh-pages` branch.
- Set `VITE_API_BASE_URL` in the GitHub Action or hardcode via a runtime replacement.

Local testing
- Frontend: `cd frontend && npm ci && npm run dev`
- Backend: `cd backend && npm ci && npm start`
- Set `VITE_API_BASE_URL` locally by creating `.env` in `frontend/` with:
  VITE_API_BASE_URL=http://localhost:5000

Notes & security
- Never commit `.env` or secrets to GitHub. Use Render/Platform environment settings.
- Use HTTPS in production and ensure your backend rejects requests without valid JWTs where appropriate.

If you'd like, I can:
- Create a GitHub Action to build & publish the frontend to GitHub Pages.
- Generate a sample `render.yaml` to use Render's Infrastructure as Code (optional).
- Walk you through connecting the repo to Render and setting environment variables step-by-step.
