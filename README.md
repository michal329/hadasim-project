# HADASIM - מערכת ניהול טיול שנתי

Full-stack web app for managing a school trip. Teachers log in and can see student locations on a live map, register new students/teachers, and get alerted when a student is more than 3 km away.

The UI is fully in Hebrew with RTL layout.

---

## Tech Stack

**Frontend:** React, Leaflet (react-leaflet), Axios  
**Backend:** Node.js + Express, MSSQL, dotenv

---

## Screenshots

### Login
Teachers log in using their 9-digit ID number.

![Login Page](assets/1%20(1).png)

---

### Dashboard
After login the teacher sees their name and class in the header, and 5 navigation cards.

![Dashboard](assets/1%20(2).png)

---

### Registration
Register a new student or teacher. Both forms validate the ID field (must be exactly 9 digits) and prevent duplicate entries.

![Registration](assets/1%20(3).png)

---

### My Class
Shows the list of students assigned to the logged-in teacher's class.

![My Class](assets/1%20(4).png)

---

### Search by ID
Search for any student or teacher by their national ID.

![Search](assets/1%20(5).png)

---

### All Lists
Load and browse all registered students and teachers in two side-by-side tables.

![Lists](assets/1%20(6).png)

---

### Live Map
Real-time map showing all student locations. Blue pins are students within 3 km, red pins are students who have strayed further.

![Map](assets/1%20(7).png)

---

### Distance Alert
Below the map, a distance alert card shows how many students are too far, and the table highlights them in red with their exact distance.

![Distance Alert](assets/1%20(8).png)

---

## Project Structure

```
HADASIM-PROJECT/
├── assets/                            # Screenshots
├── client/
│   └── src/
│       ├── App.js
│       ├── App.css
│       ├── App.test.js
│       └── components/
│           ├── Dashboard.jsx
│           ├── LoginPage.jsx
│           ├── MapView.jsx
│           ├── RegisterSection.jsx
│           ├── SearchSection.jsx
│           ├── ListsSection.jsx
│           └── MyClass.jsx
│
└── server/
    ├── index.js
    ├── simulator.js
    ├── db/
    │   └── db.js
    ├── middleware/
    │   ├── validateUserBody.js
    │   ├── validateLocationBody.js
    │   └── errorHandler.js
    ├── routes/
    ├── controllers/
    ├── services/
    └── repositories/
```

---

## Setup

### Prerequisites
- Node.js v14+
- SQL Server (local or remote instance)
- npm

### Install Dependencies

**Server:**
```bash
cd server
npm install
```

This installs: `express`, `mssql`, `dotenv`, `cors`, `axios`

**Client:**
```bash
cd client
npm install
```

This installs: `react`, `react-dom`, `react-leaflet`, `leaflet`, `axios`, and testing libraries (`@testing-library/react`, `@testing-library/jest-dom`)

**Root (simulator only):**
```bash
npm install
```

### Environment

Create a `.env` file inside the `server/` folder:

```env
DB_SERVER=localhost\SQLEXPRESS
DB_PORT=1433
DB_DATABASE=HADASIM
DB_USER=sa
DB_PASSWORD=YourPassword
PORT=3000
```

> `DB_SERVER` supports both named instances (`localhost\SQLEXPRESS`) and plain IP addresses (`127.0.0.1`).  
> To verify the connection works before starting the server, run `node testConection.js` from the `server/` folder.

### Client Proxy

Make sure `client/package.json` includes:
```json
"proxy": "http://localhost:3000"
```

This lets the React dev server forward `/api/...` requests to the Express server.

### Database

```sql
CREATE DATABASE HADASIM;
USE HADASIM;

CREATE TABLE Users (
    national_id CHAR(9) PRIMARY KEY,
    first_name  NVARCHAR(100),
    last_name   NVARCHAR(100),
    class       NVARCHAR(50),
    role        NVARCHAR(10)   -- 'student' or 'teacher'
);

CREATE TABLE Locations (
    id          INT IDENTITY(1,1) PRIMARY KEY,
    national_id CHAR(9),
    latitude    DECIMAL(10, 7),
    longitude   DECIMAL(10, 7),
    recorded_at DATETIME2
);
```

---

## Running

```bash
# Terminal 1 - server
cd server
npm start
# Expected: ✅ Server running on port 3000

# Terminal 2 - client
cd client
npm start
# Opens http://localhost:3001 in your browser

# Optional - location simulator (sends GPS pings every 10s)
cd server
node simulator.js
```

---

## API

### Students
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/students` | All students |
| GET | `/api/students/:id` | Student by ID |
| GET | `/api/students/class/:className` | Students by class |
| POST | `/api/students` | Register student |

### Teachers
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/teachers` | All teachers |
| GET | `/api/teachers/:id` | Teacher by ID |
| GET | `/api/teachers/:id/students` | Teacher's class students |
| POST | `/api/teachers` | Register teacher |

### Locations
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/locations` | Save a GPS ping |
| GET | `/api/locations` | Latest student locations |
| GET | `/api/locations/far/:teacherId` | Students >3 km from teacher |

**POST /api/locations body:**
```json
{
  "ID": "123456789",
  "Coordinates": {
    "Latitude":  { "Degrees": "31", "Minutes": "46", "Seconds": "5.88" },
    "Longitude": { "Degrees": "35", "Minutes": "12", "Seconds": "49.32" }
  },
  "Time": "2026-04-29T10:30:00Z"
}
```

---

## Tests

```bash
cd client
npm test
```

Runs 4 tests covering: login page render, failed login error message, successful login shows dashboard, and nav items are all present.

---

## Troubleshooting

**DB connection fails** — run `node testConection.js` in the server folder and double-check your `.env` values.

**Port already in use** — change `PORT` in `.env`, or find the process with `netstat -ano | findstr :3000` (Windows).

**Map not showing** — check that Leaflet CSS is loaded and there are no CORS errors in the browser console.

**Client can't reach the server** — make sure `"proxy": "http://localhost:3000"` is in `client/package.json` and the server is actually running.