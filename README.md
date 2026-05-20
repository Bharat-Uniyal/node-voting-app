# 🗳️ Secure Voting API

A RESTful voting application where users authenticate via **Aadhaar card number**, cast a single vote, and view live vote counts. Built with **Node.js, Express, MongoDB**, and **JWT-based authentication** with Admin and Voter roles.

---

## 🚀 Features

- 🔐 **Aadhaar-based Authentication** — Unique identity verification using Aadhaar card number
- 🛡️ **JWT Auth** — Secure token-based authentication with expiry
- 👤 **Role-Based Access Control** — Separate Admin and Voter roles
- 🗳️ **One Vote Per User** — Enforced at both DB and application level
- 📊 **Live Vote Count** — Candidates sorted by votes in real-time
- 🔒 **Admin Controls** — Only admin can manage candidates, admin cannot vote
- 🔑 **Password Management** — Users can securely update their password

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Runtime | Node.js |
| Framework | Express.js v5 |
| Database | MongoDB + Mongoose |
| Authentication | JSON Web Tokens (JWT) |
| Password Hashing | bcrypt |
| Environment Config | dotenv |

---

## 📁 Project Structure

```
voting-app/
├── models/
│   ├── user.js           # User schema (Aadhaar, role, isVoted)
│   └── candidate.js      # Candidate schema (votes[], voteCount)
├── routes/
│   ├── userRoutes.js     # Auth & profile routes
│   └── candidateRoutes.js # Candidate & voting routes
├── jwt.js                # JWT middleware & token generator
├── db.js                 # MongoDB connection
├── server.js             # Entry point
└── .env                  # Environment variables
```

---

## 📡 API Endpoints

### 🔐 User Authentication
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/user/signup` | None | Register a new user |
| POST | `/user/login` | None | Login with Aadhaar + password |

### 👤 User Profile
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/user/profile` | JWT | Get user profile |
| PUT | `/user/profile/password` | JWT | Change password |

### 🗳️ Voting
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/candidate/vote/:candidateId` | JWT | Cast a vote |
| GET | `/candidate/vote/count` | None | Get live vote counts |
| GET | `/candidate/candidates/list` | None | List all candidates |

### 🛠️ Admin — Candidate Management
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/candidate/` | JWT + Admin | Add a new candidate |
| PUT | `/candidate/:candidateId` | JWT + Admin | Update candidate |
| DELETE | `/candidate/:candidateId` | JWT + Admin | Delete candidate |

---

## ⚙️ Getting Started

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/voting-app.git
cd voting-app

# Install dependencies
npm install
```

### Environment Variables

Create a `.env` file in the root directory:

```env
PORT=3000
DB_local=mongodb://localhost:27017/votingapp
JWT_SECRET=your_jwt_secret_key
```

### Run the App

```bash
# Development
npx nodemon server.js

# Production
npm start
```

---

## 🔒 Security Highlights

- Passwords hashed using **bcrypt** before storage
- JWT secrets stored in environment variables
- Aadhaar uniqueness enforced at database level (`unique: true`)
- Admin role verified on every candidate management request
- `isVoted` flag prevents double voting

---
