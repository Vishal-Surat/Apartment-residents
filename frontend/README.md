# Valet Trash Services Platform - Frontend

This is the admin dashboard for the Valet Trash Services platform, built with React, Vite, and modern CSS.

## Features
- **Modern UI**: Dark/Glassmorphism aesthetic with responsive layout.
- **Admin Authentication**: JWT-based login integration.
- **Dashboard Summary**: Real-time business statistics.
- **Order Management**: List, filter, and paginate through service requests.
- **Status Control**: Quick actions to complete or cancel orders.

## Tech Stack
- **React**: UI library
- **Vite**: Build tool
- **React Router**: Navigation
- **Lucide React**: Icons
- **Axios**: API requests
- **Framer Motion**: Animations

## Setup Instructions

### 1. Install Dependencies
```bash
cd frontend
npm install
```

### 2. Configure Environment
Update `frontend/.env` if your backend is running on a different port:
```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Run for Development
```bash
npm run dev
```
The app will be available at `http://localhost:5173`.
