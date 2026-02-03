# FUT-Results API Documentation

Base URL: `http://localhost:3000/api`

## Authentication Endpoints

### Register User
- **POST** `/auth/register`
- **Body:**
```json
{
  "username": "johndoe",
  "password": "password123",
  "is_admin": false
}
```

### Login User
- **POST** `/auth/login`
- **Body:**
```json
{
  "username": "johndoe",
  "password": "password123"
}
```
- **Response:** Returns a JWT token to use in other requests

---

## League Endpoints

**Note:** All league endpoints require authentication. Include token in header:
```
Authorization: Bearer YOUR_TOKEN_HERE
```

### Get All Leagues
- **GET** `/leagues`

### Get Single League
- **GET** `/leagues/:id`

### Create League (Admin Only)
- **POST** `/leagues`
- **Body:**
```json
{
  "name": "Premier League 2024",
  "description": "English Premier League predictions"
}
```

### Add User to League (Admin Only)
- **POST** `/leagues/add-user`
- **Body:**
```json
{
  "league_id": 1,
  "user_id": 2
}
```

### Get Leaderboard
- **GET** `/leagues/:league_id/leaderboard`

---

## Matchday Endpoints

### Get Matchdays by League
- **GET** `/matchdays/league/:league_id`

### Get Single Matchday
- **GET** `/matchdays/:id`

### Create Matchday (Admin Only)
- **POST** `/matchdays`
- **Body:**
```json
{
  "league_id": 1,
  "matchday_number": 1,
  "name": "Matchday 1"
}
```

---

## Match Endpoints

### Get Matches by Matchday
- **GET** `/matches/matchday/:matchday_id`

### Create Match (Admin Only)
- **POST** `/matches`
- **Body:**
```json
{
  "matchday_id": 1,
  "team_home": "Manchester United",
  "team_away": "Liverpool",
  "match_date": "2024-08-15T15:00:00Z"
}
```

### Update Match Result (Admin Only)
- **PUT** `/matches/:id/result`
- **Body:**
```json
{
  "result_home": 2,
  "result_away": 1
}
```

---

## Prediction Endpoints

### Create/Update Prediction
- **POST** `/predictions`
- **Body:**
```json
{
  "match_id": 1,
  "predicted_home": 3,
  "predicted_away": 1
}
```

### Get User's Predictions for Matchday
- **GET** `/predictions/matchday/:matchday_id`

### Get All Predictions for Match (Admin Only)
- **GET** `/predictions/match/:match_id`

---

## Workflow Example

1. **Admin registers** and logs in
2. **Admin creates a league**
3. **Admin creates 17 matchdays** for the league
4. **Admin creates matches** for each matchday
5. **Admin creates regular users** and adds them to the league
6. **Users log in** and make predictions for matches
7. **After matches finish, admin updates results**
8. **System automatically calculates points**
9. **Everyone can view the leaderboard**