# 🍳 CulinaryConnect

A full-stack social recipe platform — React + Spring Boot + MySQL.

---

## 🚀 Quick Start (3 Steps)

### Step 1 — Set Up Database
```bash
mysql -u root -p < schema.sql
```

Or in MySQL client:
```sql
source /path/to/culinaryconnect/schema.sql
```

**Default seed accounts:**

| Role  | Email                         | Password  |
|-------|-------------------------------|-----------|
| Admin | admin@culinaryconnect.com     | admin123  |
| Chef  | mario@culinaryconnect.com     | chef123   |

---

### Step 2 — Start Backend
```bash
cd backend
mvn clean install -DskipTests
mvn spring-boot:run
```

Backend runs on: **http://localhost:8080**

> ⚠️ Edit `src/main/resources/application.properties` to set your MySQL password:
> ```properties
> spring.datasource.password=YOUR_MYSQL_PASSWORD
> ```

---

### Step 3 — Start Frontend
```bash
cd frontend
npm install
npm start
```

Frontend runs on: **http://localhost:3000**

---

## 📋 Prerequisites

| Tool    | Version  | Download |
|---------|----------|----------|
| Java    | 17+      | https://adoptium.net |
| Maven   | 3.8+     | https://maven.apache.org |
| Node.js | 18+      | https://nodejs.org |
| MySQL   | 8+       | https://dev.mysql.com |

---

## 🗂️ Project Structure

```
culinaryconnect/
├── schema.sql              ← Run this first!
├── README.md
├── backend/                ← Spring Boot application
│   ├── pom.xml
│   └── src/main/java/com/culinaryconnect/
│       ├── CulinaryConnectApplication.java
│       ├── config/         ← Security, CORS, global handlers
│       ├── controller/     ← REST API endpoints
│       ├── dto/            ← Request/Response objects
│       ├── entity/         ← JPA database entities
│       ├── repository/     ← Spring Data repositories
│       ├── security/       ← JWT utils and filters
│       └── service/        ← Business logic
└── frontend/               ← React application
    ├── package.json
    └── src/
        ├── App.js          ← Routes
        ├── index.js
        ├── context/        ← Auth state management
        ├── services/       ← Axios API calls
        ├── components/     ← Reusable UI components
        └── pages/          ← Page components
```

---

## 🔑 API Endpoints

### Auth (public)
| Method | Endpoint              | Description     |
|--------|-----------------------|-----------------|
| POST   | /api/auth/register    | Register user   |
| POST   | /api/auth/login       | Login + get JWT |
| POST   | /api/auth/logout      | Logout          |

### Recipes (public GET, auth required for POST/PUT/DELETE)
| Method | Endpoint                  | Description        |
|--------|---------------------------|--------------------|
| GET    | /api/recipes              | All recipes        |
| GET    | /api/recipes/{id}         | Recipe by ID       |
| POST   | /api/recipes              | Create (CHEF only) |
| PUT    | /api/recipes/{id}         | Update own recipe  |
| DELETE | /api/recipes/{id}         | Delete own recipe  |
| POST   | /api/recipes/{id}/like    | Toggle like        |
| POST   | /api/recipes/{id}/bookmark | Toggle bookmark   |
| GET    | /api/recipes/bookmarks    | My bookmarks       |
| GET    | /api/recipes/chef/{id}    | Chef's recipes     |

### Users (auth required)
| Method | Endpoint       | Description       |
|--------|----------------|-------------------|
| GET    | /api/users/me  | Current user info |
| GET    | /api/users     | All users (ADMIN) |
| DELETE | /api/users/{id}| Delete (ADMIN)    |

### Admin (ADMIN only)
| Method | Endpoint                | Description      |
|--------|-------------------------|------------------|
| GET    | /api/admin/stats        | Platform stats   |
| GET    | /api/admin/users        | All users        |
| DELETE | /api/admin/users/{id}   | Delete user      |
| DELETE | /api/admin/recipes/{id} | Delete recipe    |

### Other
| Method | Endpoint           | Description         |
|--------|--------------------|---------------------|
| GET    | /api/leaderboard   | Chef rankings       |
| POST   | /api/ai/chat       | AI cooking assistant|

---

## 👥 User Roles

### 🍽️ FOODIE
- View all recipes
- Like & bookmark recipes
- AI chatbot access

### 👨‍🍳 CHEF
- Everything a Foodie can do
- Create, edit, delete own recipes
- Appear on leaderboard

### 🛡️ ADMIN
- Everything a Chef can do
- View all users
- Delete any user or recipe
- Admin dashboard with statistics

---

## 🤖 AI Chatbot

The floating 👨‍🍳 button in the bottom right opens the AI Chef assistant.

**Without API key:** Returns helpful hardcoded cooking tips.

**With Anthropic API key:** Set in `application.properties`:
```properties
app.anthropic.api-key=sk-ant-...
```

---

## ⚙️ Configuration

Edit `backend/src/main/resources/application.properties`:

```properties
# Database - CHANGE THIS
spring.datasource.password=your_mysql_password

# JWT Secret (keep this secret in production)
app.jwt.secret=culinaryconnect_super_secret_key_at_least_256_bits_long_xyzabc123456

# CORS - update if frontend runs on different port
app.cors.allowed-origins=http://localhost:3000

# AI (optional)
app.anthropic.api-key=YOUR_API_KEY_HERE
```

---

## 🧪 Test the Application

1. **Register** → Go to `/register`, create a Chef account
2. **Login** → Go to `/login`, sign in
3. **Post Recipe** → Click "+ Post Recipe" in navbar
4. **View Recipes** → Browse at `/recipes`
5. **Like/Bookmark** → Click ❤️ or 📑 on any recipe card
6. **Leaderboard** → Visit `/leaderboard` to see chef rankings
7. **Logout** → Click username → "Sign Out" → redirected to login
8. **Admin** → Login as `admin@culinaryconnect.com` / `admin123` → visit `/admin`

---

## 🔧 Common Issues

**MySQL connection failed:**
- Ensure MySQL is running: `mysql -u root -p`
- Check password in `application.properties`
- The URL includes `createDatabaseIfNotExist=true` so the DB is auto-created

**Port already in use:**
- Backend: Change `server.port=8081` in `application.properties`
- Frontend: React will prompt to use a different port automatically

**CORS error:**
- Ensure backend is running on port 8080
- Ensure `app.cors.allowed-origins=http://localhost:3000` matches your frontend URL

**JWT expired:**
- Token lasts 24 hours by default
- Logout and log back in

---

Made with ❤️ for food lovers 🍳


---

## 🔑 Login Credentials Fix

**Why passwords work:** The app uses `DataInitializer.java` which runs automatically when the backend starts. It creates seed users using Spring's `BCryptPasswordEncoder` directly — so the hashes are **100% guaranteed correct**.

You will see these lines in your terminal when the backend starts:

```
✅ Admin user created:  admin@culinaryconnect.com  / admin123
✅ Chef user created:   mario@culinaryconnect.com  / chef123
✅ Foodie user created: foodie@culinaryconnect.com / foodie123
🍳 CulinaryConnect data initialization complete!
```

**Default accounts ready to use:**

| Role   | Email                         | Password   |
|--------|-------------------------------|------------|
| Admin  | admin@culinaryconnect.com     | admin123   |
| Chef   | mario@culinaryconnect.com     | chef123    |
| Foodie | foodie@culinaryconnect.com    | foodie123  |

> ⚠️ **Never use hardcoded BCrypt hashes in SQL files** — they break because BCrypt includes a random salt. Always generate them programmatically.
