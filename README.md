# 🍽️ Food-gram

Food-gram is a short-video food discovery app (think Reels for meals). Customers scroll through food videos, and food partners (restaurants / home kitchens) upload videos and manage their kitchen and meals.

> **Open Source Sprint 2026** — contributors welcome! See [CONTRIBUTING.md](CONTRIBUTING.md) and the issues labeled [`good first issue`](../../labels/good%20first%20issue) (easy) and [`medium`](../../labels/medium).

## Features
- User and food-partner registration & login (JWT + cookies)
- Home feed of video reels
- Partner "Manage Kitchen" page: meals and profile editing
- Video upload via ImageKit

## Tech stack
| Layer | Tools |
|---|---|
| Frontend | React 19, Vite, React Router |
| Backend | Node.js, Express 5, Mongoose (MongoDB) |
| Media | ImageKit, Multer |

## Getting started

```bash
git clone https://github.com/sam-naan/food-gram.git
cd food-gram
```

**Backend**
```bash
cd backend
npm install
cp .env.example .env   # fill in MONGODB_URI, JWT_SECRET, IMAGEKIT_* keys
npm run dev
```

**Frontend**
```bash
cd frontend
npm install
npm run dev
```

## Project structure
```
backend/src/{controllers,models,routes,middlewares,services,db}
frontend/src/{pages,routes,styles}
```

## Contributing
Read [CONTRIBUTING.md](CONTRIBUTING.md). Comment on an issue to get assigned before starting.

## License
[MIT](LICENSE)
