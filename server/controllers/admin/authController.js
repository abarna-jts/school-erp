import { ValidationError } from "../../errors/ApiError.js";
import AuthModel from "../../models/admin/AuthModel.js"
import { generateToken } from "../../utils/generateToken.js";
import bcrypt from "bcryptjs";
import { setAdminCookie } from "../../utils/setAdminCookie.js";

class AdminAuthController {
    static async Login(req, res) {
        try {
            const { email, password } = req.body;

            if (!email || !password) {
                throw new ValidationError('All fields are required');
            }

            const result = await AuthModel.checkLogin(email);

            if (!result || result.length === 0) {
                throw new ValidationError('User not found');
            }
            const user = result[0];
            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) {
                throw new ValidationError('Incorrect password');
            }
            const token = generateToken({
                id: user.id,
                email: user.email,
                role: user.role,
            });
            setAdminCookie(res, token);

            res.status(200).json({
                message: `Welcome ${user.role}  Dashboard!`,
                token,
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                },
            });

        } catch (err) {
            console.error("Login Error:", err);
            const status = err.statusCode || 400;
            res.status(status).json({ message: err.message || 'Something went wrong' });
        }
    }
    static async Register(req, res) {
        try {

            const { name, email, password } = req.body;

            if (!name || !email || !password) {
                throw new ValidationError("All fields are required")
            }
            const existingUser = await AuthModel.checkLogin(email);

            if (existingUser && existingUser.length > 0) {
                return res.status(409).json({ message: 'User already exists' });
            }
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);
            await AuthModel.insertUser({
                name,
                email,
                password: hashedPassword,
                role: 'superadmin'
            });

            res.status(200).json({
                message: 'User registered successfully',
            });

        } catch (err) {
            console.error("Register Error:", err);
            res.status(500).json({ message: 'Internal server error' });
        }
    }
}
export default AdminAuthController;