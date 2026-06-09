# Portfolio_shaheaalam

A production-ready full-stack portfolio website with an integrated Express backend and React frontend, featuring admin controls for managing projects, skills, resume, and more.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The application will run on:
- Frontend: `http://localhost:5173` (or `5174`)
- Backend: `http://localhost:5000`

## 📁 Project Structure (Monorepo)

```text
packages/
├── frontend/               # React SPA frontend (Vite + TailwindCSS)
│   ├── src/pages/          # Route components (Index, Admin, NotFound)
│   ├── src/components/     # UI and Section components
│   └── src/data/           # Static data (portfolio details)
│
├── backend/                # Express API backend
│   ├── server/data/        # Data persistence (JSON files)
│   ├── src/index.ts        # Server setup and routes
│   └── src/routes/         # API endpoints (admin)
│
└── shared/                 # Shared types and utilities
```

## 🎯 Main Features

- **Home Page**: Displays your portfolio, hero section, skills, experience, projects, and contact info.
- **Admin Dashboard (`/admin`)**: Password-protected area to manage your portfolio:
  - Update profile photo and resume.
  - Add, edit, and delete projects.
  - Manage skills and statistics.

## 🚢 Production Deployment

### Frontend (Netlify)
1. Create a new site from GitHub on Netlify.
2. Build Settings:
   - **Base directory:** `packages/frontend`
   - **Build command:** `npm run build`
   - **Publish directory:** `packages/frontend/dist`
3. Add Environment Variable:
   - `VITE_API_URL` = (Your Render backend URL, e.g., `https://your-backend.onrender.com/api`)

### Backend (Render)
1. Create a new "Web Service" on Render.
2. Build Settings:
   - **Root Directory:** `packages/backend`
   - **Environment:** `Node`
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`
3. Add Environment Variables (from your `.env`):
   - `CLOUDINARY_CLOUD_NAME`
   - `CLOUDINARY_API_KEY`
   - `CLOUDINARY_API_SECRET`

## 📦 Tech Stack

- **Frontend**: React 18, Vite, TypeScript, TailwindCSS, Radix UI, Lucide React
- **Backend**: Node.js, Express.js
- **Cloud**: Cloudinary (Image Hosting)

---

**Happy coding!** 🎉