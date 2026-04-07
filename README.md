# 🔐 JWT Authentication + URL Shortener (MERN)

A full-stack **MERN application** that combines **secure JWT-based authentication** with a **production-style URL shortener system**.

Users can:

- register and log in securely
- shorten long URLs
- track click counts
- view their personal URL history
- copy and reuse previously generated short links

This project is built using **React, Node.js, Express, MongoDB, Axios, bcrypt, JWT, and Tailwind CSS**.

---

## 🚀 Features

- 🔐 JWT Authentication with HTTP-only cookies
- 🔑 Password hashing using bcrypt
- 👤 User registration and login
- 🛡️ Protected backend routes with middleware
- ✂️ URL shortening using NanoID
- 🔗 Redirect support for shortened URLs
- 📊 Click tracking analytics
- 📜 User-specific URL history dashboard
- 📋 Copy-to-clipboard support
- ⚡ Axios API integration
- 🎨 Modern responsive UI with Tailwind CSS
- 🚀 MERN stack architecture

---

## 🛠️ Tech Stack

### Frontend

- React.js
- React Router DOM
- Axios
- Tailwind CSS

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt
- NanoID
- Cookie Parser
- Express Rate Limit

---

## 📁 Project Structure

```bash
client/
│── src/
│   ├── components/
│   ├── pages/
│   ├── store/
│   └── App.jsx

server/
│── controllers/
│── models/
│── routes/
│── middlewares/
│── utils/
│── server.js
```

---

## ⚙️ Installation

### 1️⃣ Clone Repository

```bash
git clone https://github.com/your-username/jwt-auth-url-shortener.git
cd jwt-auth-url-shortener
```

### 2️⃣ Install Dependencies

#### Client

```bash
cd client
npm install
```

#### Server

```bash
cd server
npm install
```

---

### 3️⃣ Setup Environment Variables

Create `.env` inside `server/`

```env
PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:3000
```

---

### 4️⃣ Run Project

#### Start Backend

```bash
cd server
npm start
```

#### Start Frontend

```bash
cd client
npm run dev
```

---

## 🔗 API Endpoints

### Auth Routes

```bash
POST /api/auth/register
POST /api/auth/login
POST /api/auth/logout
GET /api/auth/user
```

### URL Routes

```bash
POST /api/url/shorten
GET /api/url/my-urls
GET /u/:shortCode
```

---

## 👩‍💻 Author

**Vaishnavi Mali**

Built with ❤️ using MERN Stack
