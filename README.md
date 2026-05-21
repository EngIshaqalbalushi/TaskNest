# Todo App

Full-stack Todo application with a React frontend and Java Spring Boot backend, featuring PDF export.

## Tech Stack

**Frontend:** React 18, Vite, framer-motion, jsPDF, axios, react-hot-toast, react-icons

**Backend:** Spring Boot 3.2, JPA / H2, OpenPDF, Jakarta Validation

## Project Structure

```
backend/                    # Spring Boot REST API
├── Dockerfile
├── pom.xml
└── src/main/java/com/todo/
    ├── TodoApplication.java
    ├── model/Todo.java
    ├── repository/TodoRepository.java
    ├── controller/TodoController.java
    └── service/PdfExportService.java

frontend/                   # React SPA
├── Dockerfile
├── nginx.conf
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── api/todoApi.js
    └── components/
        ├── TodoApp.jsx
        ├── Header.jsx
        ├── TodoForm.jsx
        ├── TodoList.jsx
        └── TodoItem.jsx

docker-compose.yml          # Container orchestration
```

## Prerequisites

- **Node.js 18+** — [Download](https://nodejs.org/)
- **Java 17+** — [Download Temurin 17 LTS](https://adoptium.net/)
- **Maven** — [Download](https://maven.apache.org/download.cgi) (or use the Maven Wrapper below)
- **Docker** (optional) — [Docker Desktop](https://www.docker.com/products/docker-desktop/)

Verify installations:

```bash
node --version
java -version
mvn -version
docker --version    # optional
```

## How to Run

### 1. Backend (Spring Boot)

Option A — with Maven installed:

```bash
cd backend
mvn spring-boot:run
```

Option B — with Maven Wrapper (auto-downloads Maven):

```bash
cd backend
mvnw spring-boot:run
```

The backend starts on `http://localhost:8080`.  
H2 database console: `http://localhost:8080/h2-console` (JDBC URL: `jdbc:h2:file:./data/todos`)

### 2. Frontend (React + Vite)

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend starts on `http://localhost:5173`.  
API calls are automatically proxied to the backend via Vite.

### 3. Open the App

Visit **http://localhost:5173** in your browser. Make sure the backend is running first.

---

### Docker (alternative — runs both services)

```bash
docker-compose up --build
```

The frontend is served at **http://localhost** (port 80), backend at **http://localhost:8080**.  
Docker is the easiest way to run everything with a single command.

## API Endpoints

| Method | Endpoint                | Description        |
|--------|-------------------------|--------------------|
| GET    | `/api/todos`            | List all todos     |
| POST   | `/api/todos`            | Create a todo      |
| GET    | `/api/todos/{id}`       | Get a todo         |
| PUT    | `/api/todos/{id}`       | Update a todo      |
| PATCH  | `/api/todos/{id}/toggle`| Toggle completion  |
| DELETE | `/api/todos/{id}`       | Delete a todo      |
| GET    | `/api/todos/export/pdf` | Download PDF       |

## Features

- **CRUD** — Create, read, update, delete todos with title and description
- **Toggle** — Mark todos as complete / pending with optimistic UI
- **Animations** — Smooth spring-based animations on all interactions
- **Progress bar** — Live completion tracking
- **PDF export** — Downloads a styled PDF table with summary stats (server-generated via OpenPDF; falls back to client-side jsPDF)
- **Dark theme** — Modern indigo dark UI
- **Responsive** — Works on mobile and desktop
