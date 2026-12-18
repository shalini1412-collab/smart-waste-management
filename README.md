# Smart Waste Management System
Residents report uncollected garbage; admins track each report until it is collected.

## Features
- Register, login and logout (JWT, bcrypt)
- Users: create and view own reports; edit/delete while Reported
- Admins: view all, filter, count by status, update status, delete

## Technologies
MongoDB Atlas, Express, React (Vite), Node.js

## Setup
1. cd server, npm install, copy .env.example to .env and fill it in
2. npm run admin, then npm start
3. cd client, npm install, copy .env.example to .env, then npm run dev

## Environment variables
Server: PORT, MONGO_URI, JWT_SECRET, CLIENT_URL, ADMIN_EMAIL, ADMIN_PASSWORD
Client: VITE_API_URL

## API endpoints
- POST /api/register (public)
- POST /api/login (public)
- POST /api/reports (user)
- GET /api/reports (user: own, admin: all)
- PUT /api/reports/:id (owner, while Reported)
- PATCH /api/reports/:id/status (admin)
- DELETE /api/reports/:id (admin, or owner while Reported)

## Test logins (demo accounts only)
- User: user@test.com / User@123
- Admin: admin@test.com / Admin@123

## Live link
App: https://smart-waste-client.onrender.com
API: https://smart-waste-management-ygbz.onrender.com
Note: the free server may take about a minute to wake up.

## AI prompts used
1. "My project is 2 can you help me doing it, I need to follow all the guidelines."
   Change/check: Ran the app, tested user and admin flows, upgraded bcrypt to version 6.
2. "npm run admin shows bad auth : authentication failed"
   Change/check: Created a separate database user and fixed a duplicated MONGO_URI= in .env.
3. "In patch it is saying please log in even though I put the reported id."
   Change/check: Added the admin Bearer token and retested in Postman.
