<div align="center">

# 🍽️ Food-gram

**Reels for food. Scroll short videos of real dishes from local kitchens.**

![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express_5-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)

[Features](#-features) • [Tech stack](#-tech-stack) • [Getting started](#-getting-started) • [API](#-api-reference) • [Roadmap](#-roadmap) • [Contributing](#-contributing)

</div>

---

## 📖 About

Food-gram is a short-video food discovery app. **Customers** scroll a full-screen feed of food videos, like Instagram Reels. **Food partners** (restaurants and home kitchens) sign up, upload videos of their dishes and manage their kitchen.

> 🚀 **Part of Open Source Sprint 2026.** New contributors are welcome! Start with an issue labeled [`good first issue`](https://github.com/sam-naan/Food-gram/labels/good%20first%20issue) or [`medium`](https://github.com/sam-naan/Food-gram/labels/medium), and read [CONTRIBUTING.md](CONTRIBUTING.md).

## ✨ Features

**Working now**
- 🔐 Sign up, log in and log out for **customers** and **food partners** (separate accounts)
- 🍪 Login with JWT tokens stored in a cookie; passwords hashed with bcrypt
- 🎬 Food partners can upload a food video (name, description, video), stored on ImageKit
- 📱 Home feed of full-screen videos that auto-play as you scroll
- 🧑‍🍳 "Manage My Kitchen" page design for food partners (uses sample data for now)

**Coming next** (see the [roadmap](#-roadmap))
- ❤️ Likes and saves, 🔍 search, ♾️ infinite scroll, 🧪 tests and more

## 🛠️ Tech stack

| Layer | Tools |
|---|---|
| Frontend | React 19, Vite 7, React Router 7, Axios |
| Backend | Node.js, Express 5, Mongoose 9 |
| Database | MongoDB (local or MongoDB Atlas) |
| Auth | JSON Web Tokens (cookie), bcryptjs |
| Media | ImageKit (video hosting), Multer (file upload) |

## 📁 Project structure

```
Food-gram/
├── backend/
│   ├── server.js               # Starts the server and connects to MongoDB
│   ├── .env.example            # Copy to .env and fill in your values
│   └── src/
│       ├── app.js              # Express app, CORS, routes
│       ├── controllers/        # auth.controller.js, food.controller.js
│       ├── db/db.js            # MongoDB connection
│       ├── middlewares/        # Checks the login cookie for users and partners
│       ├── models/             # user, foodpartner, food
│       ├── routes/             # /api/auth and /api/food
│       └── services/           # ImageKit upload
├── frontend/
│   └── src/
│       ├── pages/
│       │   ├── auth/           # User and partner login / register
│       │   ├── general/        # Home video feed
│       │   └── food-partner/   # Manage Kitchen page
│       ├── routes/AppRoutes.jsx
│       └── styles/
└── videos/                     # Sample food videos for testing uploads
```

## 🚀 Getting started

### Prerequisites
- [Node.js](https://nodejs.org/) 18 or newer
- A MongoDB database: install it locally or create a free cluster on [MongoDB Atlas](https://www.mongodb.com/atlas)
- A free [ImageKit](https://imagekit.io/) account (for video uploads)

### 1. Clone the repo
```bash
git clone https://github.com/sam-naan/Food-gram.git
cd Food-gram
```

### 2. Start the backend
```bash
cd backend
npm install
cp .env.example .env
```
Open `backend/.env` and fill in your values:

| Variable | What it is |
|---|---|
| `PORT` | Keep it `3000`; the frontend calls `http://localhost:3000` |
| `MONGO_URI` | Your MongoDB connection string |
| `JWT_SECRET` | Any long random string |
| `IMAGEKIT_PUBLIC_KEY` | From ImageKit dashboard → Developer options |
| `IMAGEKIT_PRIVATE_KEY` | From ImageKit dashboard → Developer options |
| `IMAGEKIT_URL_ENDPOINT` | From ImageKit dashboard, like `https://ik.imagekit.io/your_id` |

Then run:
```bash
npm run dev
```
You should see `Server is running on port 3000` and `Connected to MongoDB`.

### 3. Start the frontend
In a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Open **http://localhost:5173**. The backend only accepts requests from this address.

### 4. Try it out
| Page | URL |
|---|---|
| Customer sign up | http://localhost:5173/user/register |
| Customer login | http://localhost:5173/user/login |
| Video feed (customers only) | http://localhost:5173/home |
| Partner sign up | http://localhost:5173/food-partner/register |
| Partner login | http://localhost:5173/food-partner/login |
| Manage Kitchen (partners) | http://localhost:5173/create-food |

> 💡 The feed is empty until a food partner uploads a video. You can run `npm run seed` inside `backend/` to load sample clips from `videos/` (and demo accounts) without needing an ImageKit account, or upload via an API tool like Postman.

## 🔌 API reference

Base URL: `http://localhost:3000`

### Auth: `/api/auth`
| Method | Endpoint | Body | Description |
|---|---|---|---|
| POST | `/user/register` | `fullname, username, email, password` | Create a customer account |
| POST | `/user/login` | `email, password` | Log in as a customer (sets `token` cookie) |
| POST | `/user/logout` | | Log out a customer |
| POST | `/food-partner/register` | `restaurant_name, owner_name, email, phone_no, address, password` | Create a food partner account |
| POST | `/food-partner/login` | `email, password` | Log in as a food partner (sets `token` cookie) |
| POST | `/food-partner/logout` | | Log out a food partner |

### Food: `/api/food`
| Method | Endpoint | Who | Description |
|---|---|---|---|
| POST | `/` | Food partner | Upload a food video. `multipart/form-data` with `video` (file), `name`, `description` |
| GET | `/` | Customer | Get all food videos for the feed |

## 🗺️ Roadmap

- [ ] Like and save buttons on videos ([#1](https://github.com/sam-naan/Food-gram/issues/1))
- [ ] Search and filters ([#2](https://github.com/sam-naan/Food-gram/issues/2))
- [ ] Infinite scroll on the feed ([#3](https://github.com/sam-naan/Food-gram/issues/3))
- [ ] Check settings when the backend starts ([#4](https://github.com/sam-naan/Food-gram/issues/4))
- [ ] Loading spinner on the feed ([#5](https://github.com/sam-naan/Food-gram/issues/5))
- [ ] Screenshots in this README ([#6](https://github.com/sam-naan/Food-gram/issues/6))
- [ ] Form validation on login and sign up ([#7](https://github.com/sam-naan/Food-gram/issues/7))
- [ ] Backend tests ([#8](https://github.com/sam-naan/Food-gram/issues/8))
- [ ] Upload form on the Manage Kitchen page, connected to real data
- [ ] Food partner profile page, comments and a logout button
- [ ] Move `http://localhost:3000` into a frontend setting so the app can be deployed

## 🤝 Contributing

Contributions of all sizes are welcome, from fixing a typo to building a feature.

1. Pick an [open issue](https://github.com/sam-naan/Food-gram/issues) and comment to get assigned.
2. Fork the repo and create a branch: `git checkout -b feat/your-feature`.
3. Make your change and test it locally.
4. Open a pull request with a short description (and a screenshot for UI changes).

Full guide: [CONTRIBUTING.md](CONTRIBUTING.md). Please never commit `.env` files or API keys.

## 📄 License

Released under the [MIT License](LICENSE).

## 👤 Maintainer

**sam-naan** on GitHub: [@sam-naan](https://github.com/sam-naan)

<div align="center">

⭐ If you like Food-gram, give it a star!

</div>
