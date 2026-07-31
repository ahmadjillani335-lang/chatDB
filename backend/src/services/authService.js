import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import pool from "../config/db.js";

export async function loginUser({ email, password }) {

    if (!email || !password) {
        return {
            success: false,
            status: 400,
            message: "Email and password are required."
        };
    }

    const result = await pool.query(
        `
        SELECT *
        FROM users
        WHERE email = $1
        `,
        [email]
    );

    if (result.rows.length === 0) {
        return {
            success: false,
            status: 401,
            message: "Invalid email or password."
        };
    }

    const user = result.rows[0];

    const isMatch = await bcrypt.compare(
        password,
        user.password_hash
    );

    if (!isMatch) {
        return {
            success: false,
            status: 401,
            message: "Invalid email or password."
        };
    }

    const token = jwt.sign(
        {
            id: user.id,
            role: user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "1d"
        }
    );

    return {
        success: true,
        status: 200,
        message: "Login successful.",
        token,
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
        }
    };
}