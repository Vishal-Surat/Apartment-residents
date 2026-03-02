# Valet Trash Services Platform

A comprehensive full-stack solution for managing valet trash services, featuring a robust Node.js backend and a premium React-based admin dashboard.

## 📁 Project Structure
- **`/backend`**: Node.js & Express.js API with MySQL and Sequelize ORM.
- **`/frontend`**: React.js SPA built with Vite and modern CSS.

---

## 🚀 Getting Started

### 1. Prerequisites
- **Node.js**: v16+ 
- **MySQL**: Installed and running
- **Git**

### 2. Backend Setup
```bash
cd backend
npm install
```
1. Create a MySQL database named `valet_trash_db`.
2. Configure environment variables in `backend/.env`:
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=valet_trash_db
   JWT_SECRET=supersecretkey123
   ```
3. Seed the initial admin user:
   ```bash
   node seed.js
   ```
4. Start the server:
   ```bash
   npm run dev
   ```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) to view the dashboard.

---

## 🔑 Admin Credentials
- **Email**: `admin@example.com`
- **Password**: `admin123`

---

## ✨ Features
- **Admin Dashboard**: Real-time service analytics and overview.
- **Order Management**: Create, update, filter, and paginate through customer orders.
- **Secure Auth**: JWT-based authentication with protected API endpoints.
- **Premium UI**: Modern dark-themed design with glassmorphism and smooth animations.

## 🛠️ Tech Stack
- **Backend**: Node.js, Express, MySQL, Sequelize, JWT, Bcrypt.
- **Frontend**: React, Vite, Framer Motion, Lucide Icons, Axios.
