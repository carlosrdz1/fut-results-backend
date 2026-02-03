# 🏆 FUT-Results Backend API

A REST API for managing football match predictions and leagues. Users can join leagues, predict match results, and compete on leaderboards based on their prediction accuracy.

---

## 🎯 Features

- ✅ User authentication (register/login with JWT)
- ✅ Admin and regular user roles
- ✅ League management
- ✅ Matchday and match creation
- ✅ User predictions system
- ✅ Automatic point calculation
- ✅ Real-time leaderboards

---

## 🛠️ Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** PostgreSQL (hosted on Supabase)
- **Authentication:** JWT (JSON Web Tokens)
- **Password Encryption:** bcrypt

---

## 📋 Prerequisites

Before running this project, make sure you have:

- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Supabase account** (free) - [Sign up here](https://supabase.com)
- **Git** (optional, for cloning)

---

## 🚀 Getting Started

### 1. Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/fut-results-backend.git
cd fut-results-backend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Set Up Environment Variables

1. Copy the `.env.example` file to `.env`:
```bash
   # Windows
   copy .env.example .env
   
   # Mac/Linux
   cp .env.example .env
```

2. Open `.env` and fill in your values:
```
   PORT=3000
   DATABASE_URL=your_supabase_connection_string
   JWT_SECRET=your_secret_key_here
```

**How to get DATABASE_URL from Supabase:**
- Go to your Supabase project
- Click Settings → Database
- Scroll to "Connection string"
- Select "URI" format
- Copy the string and replace `[YOUR-PASSWORD]` with your actual database password

**How to create JWT_SECRET:**
- Create any random string (at least 20 characters)
- Example: `MyApp2024Secret!XyZ123`

### 4. Initialize Database

Run this command to create all the tables:
```bash
npm run init-db
```

You should see:
```
✅ Database tables created successfully!
```

### 5. Start the Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

You should see:
```
🚀 FUT-Results API running on http://localhost:3000
```

### 6. Test the API

Open your browser and go to:
```
http://localhost:3000
```

You should see a welcome message!

---

## 📖 API Documentation

Full API documentation is available in [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)

### Quick Reference:

**Base URL (Local):** `http://localhost:3000/api`  
**Base URL (Production):** `https://fut-results-api.onrender.com/api`

### Main Endpoints:

| Endpoint | Method | Description | Auth Required |
|----------|--------|-------------|---------------|
| `/auth/register` | POST | Register new user | No |
| `/auth/login` | POST | Login user | No |
| `/leagues` | GET | Get all leagues | Yes |
| `/leagues` | POST | Create league | Yes (Admin) |
| `/matchdays` | POST | Create matchday | Yes (Admin) |
| `/matches` | POST | Create match | Yes (Admin) |
| `/matches/:id/result` | PUT | Update match result | Yes (Admin) |
| `/predictions` | POST | Make prediction | Yes |
| `/leagues/:id/leaderboard` | GET | Get leaderboard | Yes |

---

## 🔐 Authentication

This API uses **JWT (JSON Web Tokens)** for authentication.

### How to authenticate requests:

1. **Register or login** to get a token
2. **Include the token** in the `Authorization` header:
```
   Authorization: Bearer YOUR_TOKEN_HERE
```

### Example (using fetch):
```javascript
fetch('http://localhost:3000/api/leagues', {
  headers: {
    'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    'Content-Type': 'application/json'
  }
})
```

---

## 🗂️ Project Structure
```
fut-results-backend/
├── src/
│   ├── config/
│   │   └── database.js          # Database connection
│   ├── controllers/
│   │   ├── authController.js     # Register/login logic
│   │   ├── leagueController.js   # League management
│   │   ├── matchdayController.js # Matchday management
│   │   ├── matchController.js    # Match management
│   │   └── predictionController.js # Prediction logic
│   ├── middleware/
│   │   └── auth.js               # Authentication middleware
│   ├── migrations/
│   │   ├── schema.sql            # Database schema
│   │   └── initDatabase.js       # Database initialization
│   ├── routes/
│   │   ├── authRoutes.js         # Auth endpoints
│   │   ├── leagueRoutes.js       # League endpoints
│   │   ├── matchdayRoutes.js     # Matchday endpoints
│   │   ├── matchRoutes.js        # Match endpoints
│   │   └── predictionRoutes.js   # Prediction endpoints
│   └── server.js                 # Main server file
├── .env                          # Environment variables (DO NOT COMMIT!)
├── .env.example                  # Environment variables template
├── .gitignore                    # Git ignore file
├── package.json                  # Dependencies
└── README.md                     # This file
```

---

## 🎮 Typical Workflow

### As an Admin:

1. Register as admin (`is_admin: true`)
2. Login to get token
3. Create a league
4. Create 17 matchdays for the league
5. Create matches for each matchday
6. Register regular users
7. Add users to the league
8. After matches finish, update results
9. View leaderboard

### As a Regular User:

1. Register as regular user
2. Login to get token
3. Join a league (admin adds you)
4. Make predictions for upcoming matches
5. View your points on the leaderboard

---

## 🧪 Testing

You can test the API using:

- **Thunder Client** (VS Code extension)
- **Postman** (Desktop app)
- **cURL** (Command line)
- **Your React frontend**

### Example Test with cURL:
```bash
# Register
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","password":"test123","is_admin":false}'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","password":"test123"}'
```

---

## 🌐 Deployment

This backend is deployed on **Render** (free tier).

**Production URL:** `https://fut-results-api.onrender.com`

### For Frontend Developers:

Use the production URL in your React app:
```javascript
const API_URL = 'https://fut-results-api.onrender.com/api';

// Example: Login
fetch(`${API_URL}/auth/login`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ username: 'user', password: 'pass' })
})
```

---

## 🤝 Contributing

This project is developed by a team of 2 developers:
- **Backend Developer:** [Your Name]
- **Frontend Developer:** [Friend's Name]

---

## 📝 Database Schema

The database consists of 6 main tables:

- **users** - Stores user accounts (username, password, admin status)
- **leagues** - Stores football leagues
- **league_users** - Links users to leagues (many-to-many relationship)
- **matchdays** - Stores matchdays (17 per league)
- **matches** - Stores individual matches (2+ per matchday)
- **predictions** - Stores user predictions for matches

See `src/migrations/schema.sql` for the complete schema.

---

## ❓ Troubleshooting

### "Cannot find module" errors
```bash
npm install
```

### "Port 3000 already in use"
Change the PORT in your `.env` file or kill the process using port 3000.

### Database connection errors
- Verify your `DATABASE_URL` in `.env`
- Check Supabase project is active
- Ensure your password is correct

### "Access denied. No token provided"
- Make sure you're including the `Authorization` header
- Format: `Bearer YOUR_TOKEN`
- Ensure there's a space after "Bearer"

---

## 📧 Contact

For questions or issues, contact:
- Backend Developer: carlosrdz1@gmail.com

---

## 📄 License

This project is for educational purposes.

---

**Built with ❤️ using Node.js, Express, and PostgreSQL**
```

---