# JobPortal. — Curated Careers & Talent Platform

A full-stack **MERN (MongoDB, Express.js, React, Node.js)** job portal redesigned with a **Warm Minimalist Editorial** interface, light/dark themes, persistent job bookmarking, cover-note applications, and a recruiter hiring analytics dashboard.

---

## Live Deployment

| Service | Platform | Live URL |
| :--- | :--- | :--- |
| **Frontend Web App** | Vercel | [https://job-portal-lac-theta.vercel.app](https://job-portal-lac-theta.vercel.app) |
| **Backend API** | Render | [https://jobportal-g7kc.onrender.com](https://jobportal-g7kc.onrender.com) |
| **API Health Check** | Render | [https://jobportal-g7kc.onrender.com/api/v1/health](https://jobportal-g7kc.onrender.com/api/v1/health) |

> **Note:** The backend runs on Render's free tier and spins down after 15 minutes of inactivity, so the first request after idle time may take ~30–50 seconds while the server wakes up.

---

## Key Features

### For Candidates
- **Curated Job Discovery (`/jobs` & `/browse`)**: Search by keyword, filter by location, work type (`Full Time`, `Part Time`, `Remote`, `Internship`, `Contract`), compensation range, and experience level, sort results, and navigate with pagination.
- **Saved / Bookmarked Jobs (`/saved`)**: Bookmark or unbookmark roles from any job card or detail page, persisted in MongoDB.
- **Enhanced Apply Flow (`/description/:id`)**: Submit applications with an optional **Cover Note**, track application progress via a visual status timeline, and **withdraw pending applications** anytime.
- **Candidate Profile (`/profile`)**: Manage bio, skills, and PDF resume uploads (Cloudinary), and filter applied roles by status (`All`, `Pending`, `Accepted`, `Rejected`).

### For Recruiters
- **Hiring Analytics Dashboard (`/admin/dashboard`)**: View KPI cards (Active Jobs, Companies, Total Applicants, Acceptance Rate), visual application pipeline bars, openings by work type, top-performing roles, and recent applications.
- **Company Management (`/admin/companies`)**: Register, search, edit (with optional logo upload), and delete companies.
- **Job Management (`/admin/jobs`)**: Create, edit (`/admin/jobs/:id/edit`), and delete job listings with automatic cleanup of linked applications and bookmarks.
- **Applicant Review (`/admin/jobs/:id/applicants`)**: Search applicants by name or email, filter by status, inspect cover notes and resumes, and update statuses (`pending`, `accepted`, `rejected`).

### UI & Platform
- **Warm Minimalist Editorial Design**: Fraunces display serif paired with Plus Jakarta Sans, warm ivory/charcoal/terracotta light mode, warm espresso dark mode toggle, and a mobile-responsive navigation drawer.
- **Production-Ready Deployment**: Configurable CORS, `/api/v1/health` check, environment-driven API URLs, Vercel SPA rewrite rules, and optional single-service static serving (`SERVE_FRONTEND=true`).

---

## Screenshots

| Home (Light Mode) | Home (Dark Mode) |
| :---: | :---: |
| ![Home Light](jobportal-yt-main/screenshots/home-light.png) | ![Home Dark](jobportal-yt-main/screenshots/home-dark.png) |

| Explore Jobs & Advanced Filters | Saved / Bookmarked Jobs |
| :---: | :---: |
| ![Explore Jobs](jobportal-yt-main/screenshots/explore-jobs.png) | ![Saved Jobs](jobportal-yt-main/screenshots/saved-jobs.png) |

| Candidate Profile & Applications | Sign In |
| :---: | :---: |
| ![Candidate Profile](jobportal-yt-main/screenshots/candidate-profile.png) | ![Sign In](jobportal-yt-main/screenshots/sign-in.png) |

| Create Account | Recruiter Hiring Analytics |
| :---: | :---: |
| ![Create Account](jobportal-yt-main/screenshots/create-account.png) | ![Recruiter Dashboard](jobportal-yt-main/screenshots/recruiter-dashboard.png) |

| Applicants Review | Mobile Responsive View |
| :---: | :---: |
| ![Applicants Review](jobportal-yt-main/screenshots/applicants.png) | ![Mobile View](jobportal-yt-main/screenshots/mobile-view.png) |

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 18, Vite, Tailwind CSS, Radix UI, Redux Toolkit, `redux-persist`, React Router, `next-themes`, Lucide Icons, Sonner, Axios |
| **Backend** | Node.js, Express.js, Mongoose, JWT (`jsonwebtoken`), `bcryptjs`, `cookie-parser`, CORS |
| **Database & Media** | MongoDB Atlas, Multer, DataURI, Cloudinary |

---

## Project Structure

```text
JobPortal/
├── README.md
└── jobportal-yt-main/
    ├── screenshots/            # Application UI screenshots
    ├── backend/
    │   ├── controllers/        # Auth, saved jobs, companies, jobs, analytics, applications
    │   ├── middlewares/        # JWT auth, recruiter role guard, Multer upload
    │   ├── models/             # User, Company, Job, Application schemas
    │   ├── routes/             # /api/v1/user, /company, /job, /application
    │   ├── utils/              # MongoDB connection, Cloudinary, DataURI
    │   ├── seed.js             # Idempotent demo data seeder
    │   ├── index.js            # Express app, CORS, healthcheck, optional SPA serving
    │   └── .env.example
    └── frontend/
        ├── src/
        │   ├── components/     # Candidate UI, Auth, Shared layout, Recruiter admin suite
        │   ├── hooks/          # Custom data-fetching & bookmark hooks
        │   ├── lib/            # Formatters & status badge styles
        │   ├── redux/          # Auth, Job, Company, Application slices
        │   └── utils/          # Environment-aware API endpoints
        ├── vercel.json         # SPA route rewrites for Vercel
        └── .env.example
```

---

## Local Development Setup

### 1. Clone the repository
```bash
git clone https://github.com/Surabhi2201/JobPortal.git
cd JobPortal/jobportal-yt-main
```

### 2. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
```
Fill in `backend/.env`:
```env
PORT=8000
NODE_ENV=development
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/jobportal
SECRET_KEY=your_long_random_secret_key
CLOUD_NAME=your_cloudinary_cloud_name
API_KEY=your_cloudinary_api_key
API_SECRET=your_cloudinary_api_secret
CLIENT_URL=http://localhost:5173
```

*(Optional)* Seed demo companies, jobs, and test accounts:
```bash
npm run seed
```

Start the backend server:
```bash
npm run dev
```

### 3. Frontend Setup
Open a new terminal:
```bash
cd jobportal-yt-main/frontend
npm install
cp .env.example .env
npm run dev
```
Open **`http://localhost:5173`** in your browser.

---

## Demo Accounts (after `npm run seed`)

| Role | Email | Password |
| :--- | :--- | :--- |
| **Candidate** | `candidate@jobportal.demo` | `Demo@1234` |
| **Recruiter** | `recruiter@jobportal.demo` | `Demo@1234` |

---

## Live Hosting Guide

### Option A: Single-Service Deployment on Render (Recommended)
Deploy both frontend and backend together on one Render Web Service (same domain, no cross-site cookie issues):
1. Root Directory: `jobportal-yt-main`
2. Build Command: `cd frontend && npm install --include=dev && npm run build && cd ../backend && npm install`
3. Start Command: `cd backend && npm start`
4. Environment Variables on Render:
   - `NODE_ENV=production`
   - `SERVE_FRONTEND=true`
   - `COOKIE_SAME_SITE=lax`
   - `CLIENT_URL=https://<your-service>.onrender.com`
   - `MONGO_URI`, `SECRET_KEY`, `CLOUD_NAME`, `API_KEY`, `API_SECRET`

### Option B: Vercel (Frontend) + Render (Backend)
1. **Backend on Render** (Root Directory: `jobportal-yt-main/backend`):
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Env Vars: `NODE_ENV=production`, `SERVE_FRONTEND=false`, `COOKIE_SAME_SITE=none`, `CLIENT_URL=https://<your-app>.vercel.app`, plus `MONGO_URI`, `SECRET_KEY`, `CLOUD_NAME`, `API_KEY`, `API_SECRET`
2. **Frontend on Vercel** (Root Directory: `jobportal-yt-main/frontend`):
   - Framework Preset: `Vite`
   - Env Var: `VITE_API_BASE_URL=https://<your-backend>.onrender.com`
