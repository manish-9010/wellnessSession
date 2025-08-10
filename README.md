## Secure Wellness Session Platform
A MERN stack application for creating, saving, and publishing wellness sessions (like yoga, meditation).
Includes user authentication, draft saving, and auto-save features.


## Features

  1. User registration & login (JWT-based authentication)

  2. View public wellness sessions

  3. Create & edit your own sessions

  4. Save drafts & publish sessions

  5. Auto-save after 5 seconds of inactivity


## Tech Stack

Frontend: React.js, Axios, React Router

Backend: Node.js, Express.js

Database: MongoDB (Mongoose)

Auth: JWT + bcrypt



## Setup Instructions

1. Backend Setup

cd backend
npm install

Create a .env file in backend:

MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key

Start backend server:

npm start

Backend will run on http://localhost:8080

2. Frontend Setup

cd ../frontend
npm install
npm start

## API Routes

Auth

Method	Endpoint	Description

POST	/api/auth/register	Register a new user
POST	/api/auth/login	Login & get JWT token


Sessions

Method	Endpoint	Description

GET	/api/sessions	Get all public sessions
GET	/api/sessions/my-sessions	Get logged-in user's sessions
GET	/api/sessions/my-sessions/:id	Get one session by ID
POST	/api/sessions/my-sessions/save-draft	Save or update a draft session
POST	/api/sessions/my-sessions/publish	Publish a session

## Pages

Login / Register – User authentication

Dashboard – View all public sessions

My Sessions – View your drafts & published sessions

Session Editor – Create or edit a session with auto-save