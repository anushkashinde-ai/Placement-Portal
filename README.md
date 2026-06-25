<<<<<<< HEAD
# PlaceHub - Online Placement Portal

PlaceHub is a full-stack online placement portal built using the MERN stack (MongoDB, Express.js, React.js, Node.js). It supports three roles: Students, Recruiters, and Admins.

## Features

### 👨‍🎓 Student Features
- Profile management with resume upload (PDF)
- Job search and filtering (location, type, salary)
- Application tracking and status updates
- Smart Resume Match score for every job
- Real-time notifications for status changes

### 🏢 Recruiter Features
- Job posting and management (CRUD)
- Applicant tracking (Shortlist, Reject, Hire)
- Resume viewing and candidate management
- Interview scheduling with date and links
- Recruiter dashboard with analytics

### 🛠 Admin Features
- Approval system for recruiter accounts
- User and job management
- Platform-wide analytics and activity monitoring
- Visual data representation using Chart.js

### 🧠 Smart Features
- **Resume Matcher**: Automatically calculates a match score based on skills.
- **Job Recommendations**: Suggests jobs based on student skills.
- **Real-time Notifications**: Powered by Socket.io.

## Tech Stack
- **Frontend**: React.js, Tailwind CSS, Lucide React, Axios, Chart.js
- **Backend**: Node.js, Express.js, JWT, Bcrypt, Multer, Cloudinary, Socket.io
- **Database**: MongoDB with Mongoose

## Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB installed or Atlas account
- Cloudinary account (for file uploads)

### 1. Backend Setup
1. Navigate to the `backend` folder: `cd backend`
2. Install dependencies: `npm install`
3. Create a `.env` file based on the provided template and add your credentials:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_uri
   JWT_SECRET=your_jwt_secret
   CLOUDINARY_CLOUD_NAME=your_name
   CLOUDINARY_API_KEY=your_key
   CLOUDINARY_API_SECRET=your_secret
   ```
4. Start the server: `npm run dev`

### 2. Frontend Setup
1. Navigate to the `frontend` folder: `cd frontend`
2. Install dependencies: `npm install`
3. Create a `.env` file:
   ```env
   VITE_API_URL=http://localhost:5000/api
   VITE_SOCKET_URL=http://localhost:5000
   ```
4. Start the development server: `npm run dev`

## Folder Structure
- `backend/`: Express server, models, routes, and controllers.
- `frontend/`: React application with Vite, components, and pages.

## License
MIT
=======
# Placement-Portal
MERN Stack Placement Portal
>>>>>>> 699a7e77b2bf32eaa8f93d6780df028b1339251a
