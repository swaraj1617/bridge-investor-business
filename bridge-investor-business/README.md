# Bridge Between Investor And Business People - MERN Version

This repository contains a starter MERN implementation for the project originally defined to use Firebase.
It includes:
- Node/Express backend with MongoDB, JWT auth, role fields.
- React frontend with registration/login and role-specific dashboard capabilities.
- Winston logging in backend.

## Quick start

1. Backend
   - cd backend
   - copy .env.example to .env and set MONGO_URI and JWT_SECRET
   - npm install
   - npm run dev

2. Frontend
   - cd frontend
   - npm install
   - npm start

## Notes
- This is a modular starter. Add extra validations, file uploads, email verification, and production configuration as needed.
- Logging is in `backend.log`.
