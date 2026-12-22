require("dotenv").config();

const bcrypt = require("bcryptjs");
const readline = require("readline");
const pool = require("./db");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function ask(question) {
    return new Promise((resolve) => {
        rl.question(question, resolve);
    });
}

async function resetPassword() {
    try {
        console.log("\nREVIVA HEALTH - ADMIN PASSWORD RESET\n");

        const email = (await ask("Administrator email: "))
            .trim()
            .toLowerCase();

        const password = await ask("Enter your new password: ");

        if (password.length < 12 || password.length > 72) {
            throw new Error(
                "Password must contain between 12 and 72 characters."
            );
        }

        const result = await pool.query(
            `SELECT id, email
             FROM public.staff_users
             WHERE email = $1 AND role = 'admin'
             LIMIT 1`,
            [email]
        );

        if (result.rowCount === 0) {
            throw new Error("Administrator account not found.");
        }

        const passwordHash = await bcrypt.hash(password, 12);

        await pool.query(
            `UPDATE public.staff_users
             SET password_hash = $1,
                 updated_at = CURRENT_TIMESTAMP
             WHERE id = $2`,
            [passwordHash, result.rows[0].id]
        );

        console.log("\nAdministrator password reset successfully!");
        console.log("Administrator:", result.rows[0].email);

    } catch (error) {
        console.error("\nPassword reset failed:", error.message);
    } finally {
        rl.close();
        await pool.end();
    }
}

resetPassword();