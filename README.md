# Maasai Mara University Course Management System



## Features

- Student and admin login
- Register account
- Secure password hashing with bcrypt
- JWT authentication
- Role-based permissions
- Admin dashboard
- Student dashboard
- Departments
- Lecturers model
- Courses/units from Year 1 to Year 4
- Semester 1 and Semester 2 organization
- Admin add, edit, delete units
- Upload course description as text
- Student unit registration
- View registered courses
- Print course registration
- Search courses
- Pagination-ready REST API
- Error handling middleware
- Dark responsive university portal UI

## Tech Stack

- Frontend: HTML5, CSS3, JavaScript
- Styling: Tailwind CSS CDN + custom CSS
- Backend: Node.js, Express.js
- Database: MongoDB
- Authentication: JWT
- Development: Visual Studio Code

## Project Structure

```txt
course-management-system/
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── seed.js
│   └── server.js
├── public/
│   ├── css/
│   ├── js/
│   └── pages/
├── package.json
├── .env.example
└── README.md
```

## Step 1: Project Initialization

Open the folder in VS Code, then run:

```bash
npm install
```

## Step 2: MongoDB Setup

Install MongoDB locally or use MongoDB Atlas.

Create a `.env` file from `.env.example`:

```bash
cp .env.example .env
```

Example `.env`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/mmu_course_management
JWT_SECRET=my_super_secret_key
```

## Step 3: Seed Demo Data

```bash
npm run seed
```

Demo accounts:

```txt
Admin: admin@mmu.ac.ke / admin123
Student: student@mmu.ac.ke / student123
Lecturer: lecturer@mmu.ac.ke / lecturer123
```

## Step 4: Run the System

```bash
npm run dev
```

Open:

```txt
http://localhost:5000
```

## REST API Endpoints

### Auth

```txt
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/me
```

### Departments

```txt
GET    /api/departments
POST   /api/departments
PUT    /api/departments/:id
DELETE /api/departments/:id
```

### Courses

```txt
GET    /api/courses?search=&year=&semester=&page=1&limit=20
POST   /api/courses
PUT    /api/courses/:id
DELETE /api/courses/:id
```

### Registrations

```txt
POST /api/registrations
GET  /api/registrations/mine
GET  /api/registrations
```
to access this code git clone :https://github.com/kelvinyegon/Maasai-Mara-University-Course-Management-System.git


