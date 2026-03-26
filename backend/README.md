# Backend API

Production-ready Express.js CRUD API using MongoDB Atlas and Mongoose.

## Overview

This backend provides a clean and structured REST API for managing items. It uses:

- Express.js for the HTTP server
- MongoDB for the database
- Mongoose for schema modeling and database access
- dotenv for environment-based configuration
- nodemon for local development

## Folder Structure

```text
backend/
├── .env.example
├── package.json
├── package-lock.json
├── README.md
└── src/
    ├── app.js
    ├── server.js
    ├── config/
    │   └── db.js
    ├── controllers/
    │   └── itemController.js
    ├── middleware/
    │   └── errorMiddleware.js
    ├── models/
    │   └── Item.js
    └── routes/
        └── itemRoutes.js
```

## Requirements

Before running the project, make sure you have:

- Node.js 18+ recommended
- npm
- A valid MongoDB connection string
- Git installed if you want to push to GitHub

## Environment Variables

Create a `backend/.env` file locally by copying `backend/.env.example`.

Example:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/crud_app
NODE_ENV=development
```

### Important GitHub Safety Note

Do **not** commit `backend/.env` to GitHub.  
Only commit `backend/.env.example`.

## Install Dependencies

From the `backend` folder:

```bash
npm install
```

## Run the Application

### Development

```bash
npm run dev
```

### Production

```bash
npm start
```

The API runs by default at:

```text
http://localhost:5000
```

## API Endpoints

### Health Route

- `GET /` - Returns API status

### Item Routes

Base path: `/api/items`

- `POST /api/items` - Create item
- `GET /api/items` - Get all items
- `GET /api/items/:id` - Get one item by ID
- `PUT /api/items/:id` - Update item by ID
- `DELETE /api/items/:id` - Delete item by ID

## Example Request Body

```json
{
  "title": "Finish backend setup",
  "description": "Prepare project for GitHub and production",
  "completed": false
}
```

## Example Success Response

```json
{
  "message": "Item created successfully",
  "data": {
    "_id": "66123456789abcdef012345",
    "title": "Finish backend setup",
    "description": "Prepare project for GitHub and production",
    "completed": false,
    "createdAt": "2026-03-26T10:00:00.000Z",
    "updatedAt": "2026-03-26T10:00:00.000Z"
  }
}
```

## Production Readiness Notes

This project includes:

- structured separation of app, config, controllers, routes, models, and middleware
- centralized error middleware
- environment-based configuration
- `.gitignore` coverage for secrets and generated files
- consistent JSON response formatting
- MongoDB Atlas compatibility

## Recommended Git Commands

From the project root:

```bash
git init
git add .
git commit -m "Initial backend CRUD setup"
```

## Push to GitHub

After creating a GitHub repository, run:

```bash
git remote add origin <your-github-repo-url>
git branch -M main
git push -u origin main
```
