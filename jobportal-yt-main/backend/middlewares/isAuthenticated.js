import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";

const isAuthenticated = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        const bearerToken = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : null;
        const token = req.cookies?.token || bearerToken;

        if (!token) {
            return res.status(401).json({
                message: "User not authenticated",
                success: false,
            });
        }

        const decode = jwt.verify(token, process.env.SECRET_KEY);
        if (!decode) {
            return res.status(401).json({
                message: "Invalid token",
                success: false
            });
        }

        req.id = decode.userId;
        next();
    } catch (error) {
        return res.status(401).json({
            message: "Session expired or invalid token",
            success: false
        });
    }
};

export const requireRecruiter = async (req, res, next) => {
    try {
        const user = await User.findById(req.id).select("role");
        if (!user || user.role !== "recruiter") {
            return res.status(403).json({
                message: "Recruiter access required",
                success: false
            });
        }
        next();
    } catch (error) {
        return res.status(500).json({
            message: "Authorization check failed",
            success: false
        });
    }
};

export default isAuthenticated;
