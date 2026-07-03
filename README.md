# Netflix Clone

A production-ready full-stack Netflix-inspired streaming platform built with React, TypeScript, Express, Supabase, and Redis. The application features secure authentication, multiple user profiles, personalized watchlists, continue watching, movie search, and a modern responsive interface.

> **Disclaimer:** This project is built for educational and portfolio purposes only. It is inspired by Netflix and is not affiliated with or endorsed by Netflix, Inc.

---

## Features

- Secure Authentication (Supabase Auth)
- JWT-based Protected Routes
- Multiple User Profiles
- Hero Banner
- Trending Movies
- Popular & Top Rated Movies
- Genre-based Movie Rows
- Search with Debouncing
- Movie Details Modal
- Watchlist Management
- Continue Watching
- Responsive Video Player
- Redis Caching
- Server-side OMDb Proxy
- Rate Limiting
- Helmet Security
- Zod Request Validation
- Responsive UI
- Dark Theme
- Smooth Animations

---

## Overview

![alt text](docs/image-4.png)
---
![alt text](docs/image-5.png)
---
![alt text](docs/image.png)
---
![alt text](docs/image-1.png)
---
![alt text](docs/image-2.png)
---
![alt text](docs/image-3.png)

---

## Tech Stack

### Frontend

- React 19
- TypeScript
- Vite
- Tailwind CSS v4
- React Router v7
- TanStack Query
- Zustand
- Framer Motion
- Axios

### Backend

- Node.js
- Express 5
- TypeScript
- Redis (ioredis)
- Zod
- Helmet
- Morgan

### Database & Services

- Supabase PostgreSQL
- Supabase Authentication
- Redis
- OMDb API

---

## Project Structure

```text
Netflix-Clone/
│
├── client/
│   ├── public/
│   ├── src/
│   ├── .env.example
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
│
├── server/
│   ├── src/
│   ├── .env.example
│   ├── package.json
│   └── tsconfig.json
│
├── demo.png
├── .gitignore
├── README.md
└── LICENSE
```

---

## Prerequisites

- Node.js 20+
- npm
- Git
- Supabase Account
- OMDb API Key
- Redis (Optional)

---

## Installation

### Clone Repository

```bash
git clone https://github.com/samoff04/Netflix-Clone.git

cd Netflix-Clone
```

### Install Dependencies

#### Backend

```bash
cd server

npm install
```

#### Frontend

```bash
cd ../client

npm install
```

---

## Running the Application

### Start Backend

```bash
cd server

npm run dev
```

Backend:

```
http://localhost:5000
```

---

### Start Frontend

```bash
cd client

npm run dev
```

Frontend:

```
http://localhost:5173
```

---

## Security

- JWT Authentication
- Protected Routes
- Helmet Security Headers
- Rate Limiting
- Zod Validation
- Secure Environment Variables
- CORS Configuration

---

## Future Improvements

- AI Recommendations
- Watch Party
- User Reviews
- Subscription Plans
- Admin Dashboard
- Multi-language Support
- Offline Downloads

---

## License

This project is licensed under the MIT License.

---

## Author

Samarth Varshney