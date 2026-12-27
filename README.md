
# APPLYLOG — Internship Tracker

APPLYLOG is a personal internship tracking web application built to manage internship applications in one place.

It allows users to record applications, track their current status, monitor deadlines, and organize opportunities through a simple dashboard.

## Features

- Add and delete internship applications
- Track application statuses:
  - Applied
  - Interview
  - Offer
  - Rejected
- Dashboard statistics
- Search applications by company or role
- Filter applications by status
- Light and dark themes
- Store application data permanently using PostgreSQL
- Form validation for required fields and URLs

## Tech Stack

**Frontend**
- HTML5
- CSS3
- JavaScript
- Fetch API

**Backend**
- Node.js
- Express.js
- REST API

**Database**
- PostgreSQL

**Tools**
- Visual Studio Code
- Postman
- pgAdmin 4

## Project Structure

```text
IT/
│
├── frontend/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       ├── api.js
│       └── dashboard.js
│
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   └── internshipController.js
│   ├── routes/
│   │   └── internshipRoutes.js
│   ├── .env.example
│   └── server.js
│   └── package.json
│
├── database/
│   └── schema.sql
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the backend folder:

```env
DB_HOST=localhost
DB_PORT=7777
DB_USER=postgres
DB_PASSWORD=your_postgres_password
DB_NAME=applylog
```

### 4. Create the database

Create a PostgreSQL database named `applylog`.

Run the SQL commands from `database/schema.sql` to create the internships table.

### 5. Start the backend

From the backend directory:

```bash
node server.js
```

The backend will run at:

```text
http://localhost:3000
```

### 6. Start the frontend

Open `frontend/index.html` using the VS Code Live Server extension.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/internships | Get all applications |
| POST | /api/internships | Add an application |
| PUT | /api/internships/:id | Update an application |
| DELETE | /api/internships/:id | Delete an application |

## Learning Outcomes

This project helped me understand:

- Frontend and backend integration
- REST API development
- CRUD operations
- SQL and PostgreSQL
- Asynchronous JavaScript
- Fetch API
- Express.js routing and controllers
- Database connectivity using Node.js

## Author

Ishan Singh
