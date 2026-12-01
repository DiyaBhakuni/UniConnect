# UniConnect — Integrated Campus Information System

A multi-module university management system covering timetable scheduling, faculty information, and campus bus tracking.

---

## Modules Overview

| Module | Description | URL |
|--------|-------------|-----|
| CampusFlow | Main landing page | http://localhost:3000 |
| Timetabling Frontend | Schedule generation UI | http://localhost:3001 |
| Timetabling Backend | REST API (JWT auth) | http://localhost:8080 |
| Bus & Faculty Frontend | Bus scheduler + Faculty info UI | http://localhost:5173 |
| Bus & Faculty Backend | REST API (HTTP Basic auth) | http://localhost:8081 |

---

## Prerequisites

Make sure the following are installed before running:

- **Java 17+** — [Download](https://adoptium.net/)
- **Maven 3.6+** — [Download](https://maven.apache.org/download.cgi)
- **Node.js 18+** — [Download](https://nodejs.org/)
- **Python 3** — usually pre-installed on macOS/Linux

Verify with:
```bash
java -version
mvn -version
node -v
python3 --version
```

---

## Running the Project

### Module 1 — CampusFlow (Main Page)

```bash
cd CampusFlow
python3 -m http.server 3000
```

Open: http://localhost:3000

---

### Module 2 — University Timetabling

**Backend** (run in a separate terminal):
```bash
cd university-timetabling-main/university-timetabling
mvn spring-boot:run
```
Starts on **port 8080**. First run downloads dependencies (~2 min).

**Frontend** (run in another terminal):
```bash
cd university-timetabling-main/university-timetabling-frontend-new
npm install       # only needed first time
npm start
```
Opens automatically at http://localhost:3001

**Login credentials:**
```
Username: admin
Password: admin123
```

---

### Module 3 & 4 — Bus Scheduler & Faculty Information

Both modules share one backend and one frontend.

**Backend** (run in a separate terminal):
```bash
cd "UniConnect-Bus-Faculty (1)/UniConnect-Bus-Faculty/backend"
mvn spring-boot:run
```
Starts on **port 8081**.

**Frontend** (run in another terminal):
```bash
cd "UniConnect-Bus-Faculty (1)/UniConnect-Bus-Faculty/frontend"
npm install       # only needed first time
npm run dev
```
Opens at http://localhost:5173

**Login credentials (HTTP Basic Auth — handled automatically by the app):**
```
Username: admin
Password: change-me-before-deploying
```

---

## Quick Start (All Modules Together)

Open **5 terminals** and run one command in each:

```bash
# Terminal 1 — CampusFlow
cd CampusFlow && python3 -m http.server 3000

# Terminal 2 — Timetabling Backend
cd university-timetabling-main/university-timetabling && mvn spring-boot:run

# Terminal 3 — Timetabling Frontend
cd university-timetabling-main/university-timetabling-frontend-new && npm install && npm start

# Terminal 4 — Bus & Faculty Backend
cd "UniConnect-Bus-Faculty (1)/UniConnect-Bus-Faculty/backend" && mvn spring-boot:run

# Terminal 5 — Bus & Faculty Frontend
cd "UniConnect-Bus-Faculty (1)/UniConnect-Bus-Faculty/frontend" && npm install && npm run dev
```

---

## Important Notes

- **H2 Database**: Both backends use an embedded H2 file database — no separate database setup needed. Data is stored in a local `data/` folder automatically.
- **Port conflict on restart**: If a backend fails to start with `Address already in use`, kill the old process first:
  ```bash
  kill -9 $(lsof -ti:8080)   # for timetabling backend
  kill -9 $(lsof -ti:8081)   # for bus & faculty backend
  ```
- **First run is slow**: Maven downloads dependencies on first run. Subsequent runs are fast.
- **npm install**: Only needed the first time. Skip it on subsequent runs.

---

## Project Structure

```
UniConnect/
├── CampusFlow/                          # Module 1 — Main landing page (HTML/JS)
├── university-timetabling-main/
│   ├── university-timetabling/          # Module 2 — Backend (Spring Boot, port 8080)
│   └── university-timetabling-frontend-new/  # Module 2 — Frontend (React, port 3001)
└── UniConnect-Bus-Faculty (1)/
    └── UniConnect-Bus-Faculty/
        ├── backend/                     # Module 3 & 4 — Backend (Spring Boot, port 8081)
        └── frontend/                    # Module 3 & 4 — Frontend (React/Vite, port 5173)
```
