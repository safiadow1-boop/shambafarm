#  ShambaFarm – Farming Assistant for Kenyan Smallholders

ShambaFarm is a full-stack farming assistant designed to help Kenyan smallholder farmers access useful agricultural information and manage their farming activities.

Built without AI services using React, Tailwind CSS, Node.js, Express.js and MongoDB.

##  Technologies Used

**Frontend**
- React
- Tailwind CSS

**Backend**
- Node.js
- Express.js
- REST API

**Database & Security**
- MongoDB
- JWT Authentication
- bcrypt Password Hashing

## ✨ Features

- Farmer registration and login
- Farmer dashboard
- Saved farming check history
- Weekly activity chart
- Symptom Checker
- Farm Q&A
- Crop Guides
- Contact form
- Guest access to farming tools

### Supported Crops

- Maize
- Tomatoes
- Potatoes
- Beans
- Kale

##  Live Demo

**Frontend:** [Visit ShambaFarm](https://shambafarm-2.onrender.com)

**Backend:** [ShambaFarm API](https://shambafarm-86sd.onrender.com)

## ⚙️ Local Installation

Requirements:
- Node.js 18+
- MongoDB

### 1. Clone the repository

```bash
git clone https://github.com/safiadow1-boop/shambafarm.git
cd shambafarm
```

### 2. Install dependencies

```bash
npm run install:all
```

### 3. Configure environment variables

```bash
cp backend/.env.example backend/.env
```

Configure `MONGODB_URI` and `JWT_SECRET` in your environment file.

### 4. Start the backend

```bash
npm run dev:backend
```

Backend: `http://localhost:5000`

### 5. Start the frontend

Open another terminal:

```bash
npm run dev:frontend
```

Frontend: `http://localhost:5173`

## 📡 API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Server and database status |
| POST | `/api/auth/register` | Register farmer |
| POST | `/api/auth/login` | Farmer login |
| GET | `/api/auth/me` | Current user |
| GET | `/api/crops` | Crop guides |
| GET | `/api/diseases?crop=maize` | Crop problems |
| POST | `/api/diagnose` | Symptom checking |
| GET | `/api/checks` | Saved checks |
| DELETE | `/api/checks` | Delete saved checks |
| GET | `/api/faq?q=water` | Search Q&A |
| POST | `/api/contact` | Save contact message |

##  Security

- Passwords hashed using bcrypt.
- JWT authentication.
- Login and registration rate limiting.
- Environment variables for sensitive configuration.

## Deployment

The application supports deployment on Node.js hosting platforms such as Render and Railway.

Build command:

```bash
npm run install:all && npm run build
```

Start command:

```bash
npm start
```

Required environment variables:

- `MONGODB_URI`
- `JWT_SECRET`
- `NODE_ENV=production`

##  Developer

**Safi Abdikadir**

[GitHub Profile](https://github.com/safiadow1-boop)
