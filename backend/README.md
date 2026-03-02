# Valet Trash Services Platform - Backend APIs

This is the backend service for the Valet Trash Services platform, built with Node.js, Express, and MySQL using Sequelize ORM.

## Tech Stack
- **Node.js**: Runtime environment
- **Express.js**: Web framework
- **MySQL**: Database
- **Sequelize**: ORM for database management
- **JWT**: Authentication
- **Bcryptjs**: Password hashing

## Project Structure
```
backend/
├── src/
│   ├── config/      # Database configuration
│   ├── controllers/ # Request handlers
│   ├── middleware/  # Auth and error handling filters
│   ├── models/      # Sequelize database models
│   ├── routes/      # API route definitions
│   ├── app.js       # Express app setup
│   └── server.js    # Entry point
├── postman_collection.json # API testing collection
├── .env             # Environment variables
└── seed.js          # Admin user seeding script
```

## Setup Instructions

### 1. Database Setup
- Ensure MySQL is installed and running on your machine.
- Create a database named `valet_trash_db`.
- Update the `.env` file with your MySQL credentials (`DB_USER`, `DB_PASSWORD`).

### 2. Install Dependencies
```bash
cd backend
npm install
```

### 3. Seed Admin Data
Run the following command to create an initial admin user:
```bash
node seed.js
```
**Default Credentials:**
- **Email:** `admin@example.com`
- **Password:** `admin123`

### 4. Run the Server
For development (with nodemon):
```bash
npm run dev
```
For production:
```bash
npm start
```

## API Endpoints

### Auth
- `POST /api/auth/login` - Admin Login

### Orders (Protected - Require JWT)
- `POST /api/orders` - Create new service order
- `GET /api/orders` - Fetch all orders (Pagination/Filtering)
- `PATCH /api/orders/:id` - Update order status/remarks
- `GET /api/orders/summary` - Dashboard statistics

## Testing with Postman
1. Import `postman_collection.json` into Postman.
2. Login using the Admin credentials to get a JWT token.
3. Update the `token` variable in the Postman collection to use the JWT token for subsequent requests.
