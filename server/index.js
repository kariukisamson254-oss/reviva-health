// ==========================================
// REVIVA HEALTH - BACKEND SERVER
// ==========================================


// ==========================================
// IMPORT DEPENDENCIES
// ==========================================

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const dotenv = require("dotenv");
const { rateLimit } = require("express-rate-limit");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


// ==========================================
// LOAD ENVIRONMENT VARIABLES
// ==========================================

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
    throw new Error(
        "JWT_SECRET is missing from the environment variables."
    );
}


// ==========================================
// DATABASE CONNECTION
// ==========================================

const pool = require("./db");


// ==========================================
// INITIALISE EXPRESS
// ==========================================

const app = express();

const PORT = process.env.PORT || 5000;


// ==========================================
// SECURITY MIDDLEWARE
// ==========================================

app.use(helmet());

app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173"
}));

app.use(express.json({
    limit: "10kb"
}));


// ==========================================
// API RATE LIMITING
// ==========================================

const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many requests. Please try again later."
    }
});

app.use("/api", apiLimiter);


// ==========================================
// LOGIN RATE LIMITER
// ==========================================

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many login attempts. Please try again later."
    }
});


// ==========================================
// JWT AUTHENTICATION MIDDLEWARE
// ==========================================

function authenticateToken(req, res, next) {

    const authHeader = req.headers.authorization;

    const token = authHeader && authHeader.startsWith("Bearer ")
        ? authHeader.split(" ")[1]
        : null;

    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Authentication required."
        });
    }

    try {

        const decoded = jwt.verify(token, JWT_SECRET, {
            issuer: "reviva-health",
            audience: "reviva-health-admin"
        });

        req.user = {
            id: decoded.sub,
            role: decoded.role
        };

        next();

    } catch (error) {

        return res.status(401).json({
            success: false,
            message: "Invalid or expired authentication token."
        });

    }
}


// ==========================================
// ADMINISTRATOR ACCESS CONTROL
// ==========================================

function requireAdmin(req, res, next) {

    if (!req.user || req.user.role !== "admin") {

        return res.status(403).json({
            success: false,
            message: "Administrator access required."
        });

    }

    next();
}


// ==========================================
// HOME ROUTE
// ==========================================

app.get("/", (req, res) => {

    res.json({
        message: "REVIVA HEALTH Backend is running successfully!"
    });

});


// ==========================================
// SERVER HEALTH CHECK
// ==========================================

app.get("/api/health", (req, res) => {

    res.json({
        status: "Online",
        application: "REVIVA HEALTH",
        timestamp: new Date().toISOString()
    });

});


// ==========================================
// DATABASE CONNECTION TEST
// ==========================================

app.get("/api/db-test", async (req, res) => {

    try {

        const result = await pool.query(
            `SELECT
                NOW() AS current_time,
                current_database() AS database_name`
        );

        res.json({
            status: "Database connected successfully!",
            database: result.rows[0].database_name,
            server_time: result.rows[0].current_time
        });

    } catch (error) {

        console.error(
            "Database connection failed:",
            error.message
        );

        res.status(500).json({
            status: "Database connection failed"
        });

    }

});


// ==========================================
// ADMIN LOGIN ENDPOINT
// ==========================================

app.post("/api/auth/login", loginLimiter, async (req, res) => {

    try {

        const { email, password } = req.body || {};

        // 1. VALIDATE INPUT

        if (
            typeof email !== "string" ||
            typeof password !== "string" ||
            !email.trim() ||
            !password
        ) {

            return res.status(400).json({
                success: false,
                message: "Email and password are required."
            });

        }

        const normalizedEmail = email.trim().toLowerCase();


        // 2. FIND ADMINISTRATOR ACCOUNT

        const result = await pool.query(

            `SELECT
                id,
                full_name,
                email,
                password_hash,
                role,
                is_active
            FROM public.staff_users
            WHERE email = $1
            LIMIT 1`,

            [normalizedEmail]

        );

        if (result.rowCount === 0) {

            return res.status(401).json({
                success: false,
                message: "Invalid email or password."
            });

        }

        const user = result.rows[0];


        // 3. CHECK ACCOUNT STATUS

        if (!user.is_active) {

            return res.status(403).json({
                success: false,
                message: "This account has been disabled."
            });

        }


        // 4. VERIFY PASSWORD

        const passwordMatch = await bcrypt.compare(
            password,
            user.password_hash
        );

        if (!passwordMatch) {

            return res.status(401).json({
                success: false,
                message: "Invalid email or password."
            });

        }


        // 5. GENERATE AUTHENTICATION TOKEN

        const token = jwt.sign(

            {
                role: user.role
            },

            JWT_SECRET,

            {
                subject: String(user.id),
                expiresIn: process.env.JWT_EXPIRES_IN || "15m",
                issuer: "reviva-health",
                audience: "reviva-health-admin"
            }

        );


        // 6. UPDATE LAST LOGIN

        await pool.query(

            `UPDATE public.staff_users
             SET last_login = CURRENT_TIMESTAMP
             WHERE id = $1`,

            [user.id]

        );


        // 7. PREVENT RESPONSE CACHING

        res.set("Cache-Control", "no-store");


        // 8. SEND SUCCESS RESPONSE

        return res.status(200).json({

            success: true,

            message: "Login successful.",

            token,

            user: {
                id: user.id,
                fullName: user.full_name,
                email: user.email,
                role: user.role
            }

        });

    } catch (error) {

        console.error("Login error:", error.message);

        return res.status(500).json({
            success: false,
            message: "An unexpected error occurred during login."
        });

    }

});


// ==========================================
// PROTECTED ADMINISTRATOR TEST ROUTE
// ==========================================

app.get(
    "/api/admin/test",
    authenticateToken,
    requireAdmin,
    (req, res) => {

        res.set("Cache-Control", "no-store");

        res.json({

            success: true,

            message: "Administrator authentication verified.",

            user: req.user

        });

    }
);


// ==========================================
// CREATE APPOINTMENT
// ==========================================

app.post("/api/appointments", async (req, res) => {

    try {

        const {
            fullName,
            email,
            phone,
            service,
            date,
            time,
            notes
        } = req.body || {};


        // 1. REQUIRED FIELD VALIDATION

        if (
            !fullName ||
            !email ||
            !phone ||
            !service ||
            !date ||
            !time
        ) {

            return res.status(400).json({
                success: false,
                message: "Please complete all required fields."
            });

        }


        // 2. NAME VALIDATION

        if (
            typeof fullName !== "string" ||
            fullName.trim().length < 2 ||
            fullName.trim().length > 150
        ) {

            return res.status(400).json({
                success: false,
                message: "Please enter a valid full name."
            });

        }


        // 3. EMAIL VALIDATION

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (
            typeof email !== "string" ||
            email.length > 255 ||
            !emailRegex.test(email.trim())
        ) {

            return res.status(400).json({
                success: false,
                message: "Please enter a valid email address."
            });

        }


        // 4. PHONE VALIDATION

        if (
            typeof phone !== "string" ||
            phone.trim().length < 7 ||
            phone.trim().length > 30
        ) {

            return res.status(400).json({
                success: false,
                message: "Please enter a valid phone number."
            });

        }


        // 5. SERVICE VALIDATION

        const allowedServices = [
            "Physiotherapy",
            "Orthopaedic Rehabilitation",
            "Neurological Rehabilitation",
            "Sports Injury Rehabilitation",
            "Post-Surgical Rehabilitation",
            "Home-Based Rehabilitation"
        ];

        if (!allowedServices.includes(service)) {

            return res.status(400).json({
                success: false,
                message: "Please select a valid rehabilitation service."
            });

        }


        // 6. DATE VALIDATION

        const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

        const parsedDate = new Date(`${date}T00:00:00.000Z`);

        if (
            typeof date !== "string" ||
            !dateRegex.test(date) ||
            Number.isNaN(parsedDate.getTime()) ||
            parsedDate.toISOString().slice(0, 10) !== date
        ) {

            return res.status(400).json({
                success: false,
                message: "Please enter a valid appointment date."
            });

        }

        const today = new Date().toISOString().slice(0, 10);

        if (date < today) {

            return res.status(400).json({
                success: false,
                message: "Appointment date cannot be in the past."
            });

        }


        // 7. TIME VALIDATION

        const timeRegex = /^(08|09|10|11|12|14|15|16):00$/;

        if (
            typeof time !== "string" ||
            !timeRegex.test(time)
        ) {

            return res.status(400).json({
                success: false,
                message: "Please select a valid appointment time."
            });

        }


        // 8. NOTES VALIDATION

        if (
            notes !== undefined &&
            (
                typeof notes !== "string" ||
                notes.length > 1000
            )
        ) {

            return res.status(400).json({
                success: false,
                message: "Additional notes must not exceed 1000 characters."
            });

        }


        // 9. INSERT APPOINTMENT INTO POSTGRESQL

        const query = `

            INSERT INTO public.appointments (

                full_name,
                email,
                phone,
                service,
                appointment_date,
                appointment_time,
                notes

            )

            VALUES ($1, $2, $3, $4, $5, $6, $7)

            RETURNING id, status, created_at;

        `;


        const values = [

            fullName.trim(),
            email.trim().toLowerCase(),
            phone.trim(),
            service,
            date,
            time,
            notes ? notes.trim() : null

        ];


        const result = await pool.query(query, values);


        // 10. SUCCESS RESPONSE

        res.status(201).json({

            success: true,

            message: "Appointment request submitted successfully.",

            appointment: {
                id: result.rows[0].id,
                status: result.rows[0].status,
                createdAt: result.rows[0].created_at
            }

        });


    } catch (error) {

        console.error(
            "Appointment submission error:",
            error.message
        );

        res.status(500).json({
            success: false,
            message: "Unable to process your appointment request."
        });

    }

});


// ==========================================
// START SERVER
// ==========================================

app.listen(PORT, () => {

    console.log(
        `REVIVA HEALTH server running on port ${PORT}`
    );

});