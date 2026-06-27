# AI Driver Daily Debrief Summary Generator

## Project Goal

Create a professional AI-powered web application where drivers or supervisors enter daily trip information.
The AI should generate a structured Daily Debrief Report including:

* Executive Summary
* Trip Overview
* Delays
* Delivery Status
* Issues Faced
* Actions Taken
* Risk Assessment
* Recommendations
* Key Insights
* Next-Day Follow-up

The application must look modern, responsive, and professional.

## Tech Stack

**Frontend**

* React 19
* Vite
* Tailwind CSS
* React Router
* Axios
* React Hook Form
* React Icons
* Chart.js
* React Hot Toast

**Backend**

* Node.js
* Express.js

**AI**

* Google Gemini API

**Database**

* MongoDB

**Authentication**

* JWT

**Password Hashing**

* bcrypt

**File Export**

* PDF
* TXT

**Deployment Ready**

* Frontend → Vercel
* Backend → Render
* Database → MongoDB Atlas

## Installation

### Environment Variables

Create a `.env` file in both `frontend` and `backend` directories based on the `.env.example` files provided.

### MongoDB Setup

1. Create a MongoDB Atlas account.
2. Create a new cluster.
3. Get your connection string and add it to the backend `.env` file.

### Gemini API Setup

1. Create a Google Cloud Project.
2. Enable the Gemini API.
3. Create an API key and add it to the backend `.env` file.

### Run Backend

```bash
cd backend
npm install
npm start
```

The backend will run on `http://localhost:5000`.

### Run Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend will run on `http://localhost:5000`.

## Deployment Steps

### Frontend (Vercel)

1. Create a Vercel account.
2. Connect your Git repository.
3. Configure the project to deploy the `frontend` directory.

### Backend (Render)

1. Create a Render account.
2. Connect your Git repository.
3. Create a new Web Service.
4. Configure the build command and start command.

## API Routes

* `POST /api/auth/register`
* `POST /api/auth/login`
* `POST /api/report/generate`
* `GET /api/report/history`
* `GET /api/report/:id`
* `DELETE /api/report/:id`
* `POST /api/report/rating`
* `GET /api/admin/analytics`
