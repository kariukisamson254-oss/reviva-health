// ==========================================
// REVIVA HEALTH - INITIAL ADMIN CREATION
// ==========================================

require("dotenv").config();

const bcrypt = require("bcryptjs");
const readline = require("readline");

const pool = require("./db");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


// ==========================================
// SECURE PASSWORD INPUT
// ==========================================

function ask(question) {

    return new Promise((resolve) => {

        rl.question(question, resolve);

    });

}


// ==========================================
// CREATE ADMINISTRATOR
// ==========================================

async function createAdmin() {

    try {

        console.log("\nREVIVA HEALTH ADMIN SETUP\n");

        const fullName = (await ask("Administrator full name: ")).trim();

        const email = (await ask("Administrator email: "))
            .trim()
            .toLowerCase();

        const password = await ask("Create administrator password: ");

        if (fullName.length < 2 || fullName.length > 150) {
            throw new Error("Please enter a valid full name.");
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            throw new Error("Please enter a valid email address.");
        }

        if (password.length < 12 || password.length > 72) {
            throw new Error("Password must contain between 12 and 72 characters.");
        }

        const existingAdmin = await pool.query(
            "SELECT id FROM public.staff_users WHERE role = 'admin' LIMIT 1"
        );

        if (existingAdmin.rowCount > 0) {
            throw new Error("An administrator already exists. Setup stopped.");
        }

        const passwordHash = await bcrypt.hash(password, 12);

        await pool.query(

            `INSERT INTO public.staff_users (
                full_name,
                email,
                password_hash,
                role
            )
            VALUES ($1, $2, $3, 'admin')`,

            [fullName, email, passwordHash]

        );

        console.log("\nAdministrator created successfully!");

        console.log("Email:", email);

        console.log("Role: admin");

    } catch (error) {

        console.error("\nAdministrator setup failed:", error.message);

    } finally {

        rl.close();

        await pool.end();

    }

}


createAdmin();