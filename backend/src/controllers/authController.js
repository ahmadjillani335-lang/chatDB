import { loginUser } from "../services/authService.js";

export async function login(req, res) {
    try {
        const result = await loginUser(req.body);

        return res.status(result.status).json(result);
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
}