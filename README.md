# Reviva Health

**A Full-Stack Rehabilitation and Physiotherapy Services Platform Prototype**

Reviva Health is a web-based software development project exploring how technology can improve access to rehabilitation services and support healthcare administration.

The project is designed around a proposed rehabilitation and physiotherapy services organisation in Nairobi, Kenya.

It combines a responsive React frontend, an Express.js REST API and a PostgreSQL database to demonstrate practical full-stack development.

> **Project status:** Active Development — Demonstration Prototype.

---

## 1. Project Overview

Reviva Health aims to establish a digital foundation for rehabilitation service delivery and healthcare administration.

The current prototype focuses on:

- A responsive public-facing website.
- Rehabilitation service information.
- Online appointment requests.
- Backend API development.
- PostgreSQL database integration.
- Staff authentication.
- Protected administrative API access.

The long-term vision is to develop a configurable rehabilitation management platform capable of supporting multiple healthcare facilities.

## 2. Screenshots

Explore the current Reviva Health prototype.

### Homepage

![Reviva Health Homepage](screenshots/homepage.png)

### About Reviva

![About Reviva](screenshots/about.png)

### Rehabilitation Services

![Rehabilitation Services](screenshots/services.png)

### Appointment Booking

![Appointment Booking](screenshots/appointment-booking.png)

## 3. Project Objectives

The project is being developed to:

1. Improve accessibility to rehabilitation services.
2. Simplify the appointment request process.
3. Establish a foundation for secure staff access.
4. Demonstrate practical full-stack software development.
5. Explore how digital systems can support healthcare administration.
6. Develop a maintainable foundation for future healthcare management functionality.

## 4. Features Implemented

### Public Website

- Responsive landing page.
- Navigation with mobile menu support.
- Rehabilitation service information.
- About and organisational information sections.
- Contact and appointment call-to-action sections.

### Rehabilitation Services

The public website currently presents eight service categories:

1. Sports Rehabilitation.
2. Home Physiotherapy.
3. Hospital Rehabilitation.
4. Neurological Rehabilitation.
5. Corporate Wellness.
6. Medical Transportation.
7. Medical Consultancy.
8. Specialised Rehabilitation.

### Appointment Requests

- Online appointment request form.
- Patient contact information collection.
- Service selection.
- Preferred appointment date and time.
- Optional additional notes.
- Server-side input validation.
- PostgreSQL appointment storage.
- Pending appointment status.
- Appointment reference returned after successful submission.

**Important:** An appointment request is not a confirmed appointment. Requests remain pending until an authorised internal confirmation process takes place.

### Authentication and Administration Foundation

- Staff login API endpoint.
- Password hash verification using bcrypt.
- JWT-based authentication.
- Protected administrative API endpoint.
- Administrator role checking.
- Login rate limiting.

The current implementation provides an authentication foundation, not a complete administration dashboard.

## 5. Technology Stack

| Component | Technology |
|---|---|
| Frontend | React |
| Build Tool | Vite |
| Routing | React Router |
| Icons | Lucide React |
| Backend Runtime | Node.js |
| Backend Framework | Express.js |
| Database | PostgreSQL |
| Database Driver | node-postgres (pg) |
| Authentication | JSON Web Tokens |
| Password Hashing | bcryptjs |
| Security Headers | Helmet |
| Rate Limiting | express-rate-limit |
| API Communication | REST |
| Version Control | Git and GitHub |

## 6. System Architecture

The prototype follows a three-layer frontend, backend and database architecture.

```text
                 USER
                   |
                   v
            REACT FRONTEND
                (Vite)
                   |
                   v
             EXPRESS REST API
                   |
          +--------+--------+
          |                 |
          v                 v
    AUTHENTICATION     APPOINTMENTS
          |                 |
          +--------+--------+
                   |
                   v
              POSTGRESQL
               DATABASE
```

### Frontend

The React application provides the user interface, handles navigation and communicates with the backend API.

### Backend

The Express application handles API requests, validates submitted information, authenticates staff and processes database operations.

### Database

PostgreSQL stores application information, including appointment requests and staff account information.

## 7. API Endpoints

The current backend exposes the following endpoints:

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Backend status |
| GET | `/api/health` | API health check |
| GET | `/api/db-test` | Database connectivity test |
| POST | `/api/auth/login` | Staff authentication |
| GET | `/api/admin/test` | Protected administrator test |
| POST | `/api/appointments` | Submit appointment request |

### Appointment Request Example

**Request:** `POST /api/appointments`

```json
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "phone": "0712345678",
  "service": "Physiotherapy",
  "date": "2027-01-15",
  "time": "09:00",
  "notes": "Appointment request"
}
```

The API validates submitted information before storing the appointment request in PostgreSQL.

## 8. Security Considerations

Security measures currently implemented include:

- Password hashing with bcryptjs.
- JWT-based authentication.
- Protected administrative routes.
- Request rate limiting.
- HTTP security headers through Helmet.
- Request body size restrictions.
- Server-side input validation.
- Parameterised database queries.
- Environment-based configuration for sensitive backend settings.

These are foundational security measures. Further security testing, access-control development and regulatory review are necessary before production deployment or handling real patient information.

## 9. Installation and Setup

### Prerequisites

Install the following:

- Node.js
- npm
- PostgreSQL
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/kariukisamson254-oss/reviva-health.git
```

Navigate into the project:

```bash
cd reviva-health
```

### Step 2: Install Frontend Dependencies

From the project root:

```bash
npm install
```

### Step 3: Configure the Backend

Navigate into the server directory:

```bash
cd server
```

Install backend dependencies:

```bash
npm install
```

Create a `.env` file inside the `server` directory.

Add the following configuration:

```env
PORT=5000
CLIENT_URL=http://localhost:5173

JWT_SECRET=your_secure_secret
JWT_EXPIRES_IN=15m

DB_HOST=localhost
DB_PORT=5432
DB_NAME=reviva_health
DB_USER=your_database_username
DB_PASSWORD=your_database_password
```

Replace the example database credentials with your own.

Generate a strong, randomly generated JWT secret.

**Security:** Never commit real credentials or `.env` files to GitHub.

The PostgreSQL database and required tables must be created before starting the backend. Database schema setup must be completed separately.

### Step 4: Start the Backend

From inside the `server` directory:

```bash
node index.js
```

The backend runs on:

```text
http://localhost:5000
```

### Step 5: Start the Frontend

Open another terminal and navigate to the project root:

```bash
cd reviva-health
```

Start the frontend development server:

```bash
npm run dev
```

Open the local development address displayed in your terminal, normally:

```text
http://localhost:5173
```

## 10. Development Commands

Run these commands from the project root.

| Command | Purpose |
|---|---|
| `npm run dev` | Start frontend development server |
| `npm run build` | Build production frontend assets |
| `npm run lint` | Run ESLint checks |
| `npm run preview` | Preview the production build |

## 11. Development Roadmap

The following features represent planned development, not completed functionality.

### Phase 1 — Foundation

- [x] Public website prototype.
- [x] Appointment request interface.
- [x] Backend API.
- [x] PostgreSQL integration.
- [x] Staff authentication foundation.
- [x] Protected administrator API test.

### Phase 2 — Management Features

- [ ] Administration dashboard.
- [ ] Patient management.
- [ ] Staff management.
- [ ] Clinician assignment.
- [ ] Appointment confirmation and scheduling.
- [ ] Patient records and treatment history.
- [ ] Role-based access management.

### Phase 3 — Healthcare Operations

- [ ] Clinical progress tracking.
- [ ] Rehabilitation outcome measures.
- [ ] Home exercise programmes.
- [ ] Patient notifications.
- [ ] Invoices and payment management.
- [ ] Inventory management.

### Phase 4 — Platform Expansion

- [ ] Multi-facility support.
- [ ] Facility-specific branding and configuration.
- [ ] Advanced reporting and analytics.
- [ ] Insurance workflow support.
- [ ] Mobile application integration.

## 12. Project Structure

```text
reviva-health/
|
|-- public/
|
|-- screenshots/
|
|-- src/
|   |-- assets/
|   |
|   |-- pages/
|   |   |-- Booking.jsx
|   |   |-- Booking.css
|   |
|   |-- App.jsx
|   |-- App.css
|   |-- index.css
|   |-- main.jsx
|
|-- server/
|   |-- index.js
|   |-- db.js
|   |-- create-admin.js
|   |-- package.json
|
|-- index.html
|-- package.json
|-- package-lock.json
|-- vite.config.js
|-- eslint.config.js
|-- vercel.json
|-- README.md
```

## 13. Project Vision

Reviva Health is being developed with the long-term vision of supporting rehabilitation service providers through an integrated digital platform.

The proposed direction is to move beyond a conventional healthcare website towards a configurable system that can support different rehabilitation facilities, their staff, patients and operational workflows.

Future development will prioritise:

- Usability and accessibility.
- Secure information management.
- Maintainable software architecture.
- Configurable facility operations.
- Responsible handling of healthcare information.
- Scalability and future integration.

## 14. Project Disclaimer

This repository contains a software development demonstration prototype.

It is not a certified clinical system and should not be used to manage real patient care or sensitive medical records without appropriate clinical validation, security testing, regulatory review and operational approval.

## Developer

**Samson Chege**

GitHub: [kariukisamson254-oss](https://github.com/kariukisamson254-oss)

Project Repository: [Reviva Health](https://github.com/kariukisamson254-oss/reviva-health)