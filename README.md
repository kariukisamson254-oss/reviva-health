# Reviva Health

**A rehabilitation and physiotherapy services platform prototype.**

Reviva Health is a web-based platform prototype designed to support a proposed rehabilitation and physiotherapy services organisation in Nairobi, Kenya.

The project explores how technology can improve access to rehabilitation services through an online presence, appointment requests, secure authentication and database integration.

> **Project status:** Active development — Demonstration Prototype.

---

## 1. Project Overview

Reviva Health aims to provide a digital foundation for rehabilitation service delivery and healthcare administration.

The current prototype focuses on:

- A responsive public-facing website.
- Rehabilitation service information.
- Online appointment requests.
- PostgreSQL database integration.
- Staff authentication.
- Protected administrative API access.

The long-term vision is to develop the platform into a configurable rehabilitation management system capable of supporting multiple healthcare facilities.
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
## 2. Project Objectives

The project is being developed to:

1. Improve accessibility to rehabilitation services.
2. Simplify the appointment request process.
3. Provide a foundation for secure staff access.
4. Demonstrate practical full-stack development.
5. Establish a scalable foundation for future healthcare management features.

## 3. Features Implemented

### Public Website
- Responsive landing page.
- Navigation with mobile menu support.
- Rehabilitation service information.
- About and organisational information sections.
- Contact and appointment call-to-action sections.

### Rehabilitation Services

The public website currently presents eight service categories:

1. Sports Rehabilitation
2. Home Physiotherapy
3. Hospital Rehabilitation
4. Neurological Rehabilitation
5. Corporate Wellness
6. Medical Transportation
7. Medical Consultancy
8. Specialised Rehabilitation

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

**Important:** Submitting a request does not automatically confirm an appointment. Confirmation requires an internal process.

### Authentication and Administration Foundation
- Staff login endpoint.
- Password hash verification using bcrypt.
- JWT-based authentication.
- Protected administrative API endpoint.
- Role checking for administrator access.
- Login rate limiting.

The current implementation provides an authentication foundation, not a complete administration dashboard.

## 4. Technology Stack

| Component | Technology |
|---|---|
| Frontend | React |
| Build Tool | Vite |
| Routing | React Router |
| Icons | Lucide React |
| Backend | Node.js |
| Backend Framework | Express.js |
| Database | PostgreSQL |
| Database Driver | node-postgres (`pg`) |
| Authentication | JSON Web Tokens |
| Password Hashing | bcryptjs |
| Security Headers | Helmet |
| Rate Limiting | express-rate-limit |
| API Communication | REST |

## 5. System Architecture

The prototype follows a frontend-backend-database architecture.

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
        +-------+-------+
        |               |
        v               v
  AUTHENTICATION   APPOINTMENTS
        |               |
        +-------+-------+
                |
                v
          POSTGRESQL
            DATABASE
```

### Frontend
The React application provides the user interface and communicates with the backend API.

### Backend
The Express application handles requests, validates input, authenticates staff and processes database operations.

### Database
PostgreSQL stores application data, including appointment requests and staff account information.

## 6. API Endpoints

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

The API validates the submitted information before saving the appointment.

## 7. Security Considerations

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

These are foundational security measures. Further security testing and improvements are required before production deployment or use with real patient information.

## 8. Installation and Setup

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

Configure the required environment variables:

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

Use your own database credentials and a strong randomly generated JWT secret. Never commit real credentials to GitHub.

The PostgreSQL database and required tables must be created before running the backend.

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

Start the development server:

```bash
npm run dev
```

Open the local development address displayed in your terminal, normally:

```text
http://localhost:5173
```

## 9. Development Commands

Run these commands from the project root.

| Command | Purpose |
|---|---|
| `npm run dev` | Start frontend development server |
| `npm run build` | Build production frontend assets |
| `npm run lint` | Run ESLint checks |
| `npm run preview` | Preview the production build |

## 10. Current Development Roadmap

The following features represent planned development, not completed functionality.

### Phase 1 — Foundation
- [x] Public website prototype
- [x] Appointment request interface
- [x] Backend API
- [x] PostgreSQL integration
- [x] Staff authentication foundation
- [x] Protected administrator API test

### Phase 2 — Management Features
- [ ] Administration dashboard
- [ ] Patient management
- [ ] Staff management
- [ ] Clinician assignment
- [ ] Appointment confirmation and scheduling
- [ ] Patient records and treatment history
- [ ] Role-based access management

### Phase 3 — Healthcare Operations
- [ ] Clinical progress tracking
- [ ] Rehabilitation outcome measures
- [ ] Home exercise programmes
- [ ] Patient notifications
- [ ] Invoices and payment management
- [ ] Inventory management

### Phase 4 — Platform Expansion
- [ ] Multi-facility support
- [ ] Facility-specific branding and configuration
- [ ] Advanced reporting and analytics
- [ ] Insurance workflow support
- [ ] Mobile application integration

## 11. Project Structure

```text
reviva-health/
│
├── public/
│
├── src/
│   ├── assets/
│   ├── pages/
│   │   ├── Booking.jsx
│   │   └── Booking.css
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── server/
│   ├── index.js
│   ├── db.js
│   ├── create-admin.js
│   └── package.json
│
├── index.html
├── package.json
├── vite.config.js
├── eslint.config.js
├── vercel.json
└── README.md
```

## 12. Project Vision

Reviva Health is being developed with a long-term vision of supporting rehabilitation service providers through an integrated digital platform.

The proposed direction is to move beyond a conventional healthcare website towards a configurable system that can support different rehabilitation facilities, their staff, patients and operational workflows.

Development will prioritise usability, security, maintainability and responsible handling of healthcare information.

## 13. Disclaimer

This repository contains a software development demonstration prototype.

It is not a certified clinical system and should not be used to manage real patient care or sensitive medical records without appropriate clinical validation, security testing, regulatory review and operational approval.

---

## Developer

**Samson Chege**

GitHub: [kariukisamson254-oss](https://github.com/kariukisamson254-oss)

Project Repository: [Reviva Health](https://github.com/kariukisamson254-oss/reviva-health)