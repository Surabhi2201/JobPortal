import { User } from "../models/user.model.js";
import { Job } from "../models/job.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import getDataUri from "../utils/datauri.js";
import cloudinary from "../utils/cloudinary.js";

const isProduction = () => process.env.NODE_ENV === "production";

const getCookieOptions = () => {
    const prod = isProduction();
    const sameSite = prod ? (process.env.COOKIE_SAME_SITE || "none") : "lax";
    return {
        maxAge: 24 * 60 * 60 * 1000,
        httpOnly: true,
        sameSite,
        secure: prod,
    };
};

const formatUser = (user) => ({
    _id: user._id,
    fullname: user.fullname,
    email: user.email,
    phoneNumber: user.phoneNumber,
    role: user.role,
    profile: user.profile,
    savedJobs: (user.savedJobs || []).map((id) => id.toString()),
});

export const register = async (req, res) => {
    try {
        const { fullname, email, phoneNumber, password, role } = req.body;

        if (!fullname || !email || !phoneNumber || !password || !role) {
            return res.status(400).json({
                message: "All required fields must be filled.",
                success: false
            });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                message: "User already exists with this email.",
                success: false,
            });
        }

        let profilePhotoUrl = "";
        if (req.file) {
            const fileUri = getDataUri(req.file);
            const cloudResponse = await cloudinary.uploader.upload(fileUri.content);
            profilePhotoUrl = cloudResponse.secure_url;
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await User.create({
            fullname,
            email,
            phoneNumber,
            password: hashedPassword,
            role,
            profile: {
                profilePhoto: profilePhotoUrl,
            }
        });

        return res.status(201).json({
            message: "Account created successfully.",
            success: true
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Failed to register user.",
            success: false
        });
    }
};

export const login = async (req, res) => {
    try {
        const { email, password, role } = req.body;

        if (!email || !password || !role) {
            return res.status(400).json({
                message: "Email, password, and role are required.",
                success: false
            });
        }

        let user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({
                message: "Incorrect email or password.",
                success: false,
            });
        }

        const isPasswordMatch = await bcrypt.compare(password, user.password);
        if (!isPasswordMatch) {
            return res.status(400).json({
                message: "Incorrect email or password.",
                success: false,
            });
        }

        if (role !== user.role) {
            return res.status(400).json({
                message: "Account doesn't exist with selected role.",
                success: false
            });
        }

        const tokenData = { userId: user._id };
        const token = jwt.sign(tokenData, process.env.SECRET_KEY, { expiresIn: '1d' });

        const formattedUser = formatUser(user);

        return res
            .status(200)
            .cookie("token", token, getCookieOptions())
            .json({
                message: `Welcome back, ${formattedUser.fullname}`,
                user: formattedUser,
                success: true
            });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Login failed.",
            success: false
        });
    }
};

export const logout = async (req, res) => {
    try {
        const cookieOptions = getCookieOptions();
        return res
            .status(200)
            .cookie("token", "", { ...cookieOptions, maxAge: 0 })
            .json({
                message: "Logged out successfully.",
                success: true
            });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Logout failed.",
            success: false
        });
    }
};

export const getMe = async (req, res) => {
    try {
        const user = await User.findById(req.id);
        if (!user) {
            return res.status(404).json({
                message: "User not found.",
                success: false
            });
        }
        return res.status(200).json({
            user: formatUser(user),
            success: true
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Failed to fetch profile.",
            success: false
        });
    }
};

export const updateProfile = async (req, res) => {
    try {
        const { fullname, email, phoneNumber, bio, skills } = req.body;
        const file = req.file;

        const userId = req.id;
        let user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                message: "User not found.",
                success: false
            });
        }

        if (fullname) user.fullname = fullname;
        if (email) user.email = email;
        if (phoneNumber) user.phoneNumber = phoneNumber;
        if (bio !== undefined) user.profile.bio = bio;

        if (skills !== undefined) {
            const parsed = Array.isArray(skills)
                ? skills
                : String(skills).split(",").map((s) => s.trim()).filter(Boolean);
            user.profile.skills = parsed;
        }

        if (file) {
            const fileUri = getDataUri(file);
            const cloudResponse = await cloudinary.uploader.upload(fileUri.content, {
                resource_type: "auto",
            });
            user.profile.resume = cloudResponse.secure_url;
            user.profile.resumeOriginalName = file.originalname;
        }

        await user.save();

        return res.status(200).json({
            message: "Profile updated successfully.",
            user: formatUser(user),
            success: true
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Failed to update profile.",
            success: false
        });
    }
};

export const getSavedJobs = async (req, res) => {
    try {
        const user = await User.findById(req.id).populate({
            path: "savedJobs",
            populate: { path: "company" },
            options: { sort: { createdAt: -1 } }
        });

        if (!user) {
            return res.status(404).json({
                message: "User not found.",
                success: false
            });
        }

        const savedJobs = (user.savedJobs || []).filter(Boolean);
        return res.status(200).json({
            savedJobs,
            success: true
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Failed to fetch saved jobs.",
            success: false
        });
    }
};

export const toggleSaveJob = async (req, res) => {
    try {
        const { jobId } = req.params;
        const job = await Job.findById(jobId);
        if (!job) {
            return res.status(404).json({
                message: "Job not found.",
                success: false
            });
        }

        const user = await User.findById(req.id);
        if (!user) {
            return res.status(404).json({
                message: "User not found.",
                success: false
            });
        }

        const existingIndex = user.savedJobs.findIndex(
            (id) => id.toString() === jobId
        );

        let isSaved = false;
        if (existingIndex >= 0) {
            user.savedJobs.splice(existingIndex, 1);
            isSaved = false;
        } else {
            user.savedJobs.push(jobId);
            isSaved = true;
        }

        await user.save();

        return res.status(200).json({
            message: isSaved ? "Job saved to bookmarks." : "Removed from saved jobs.",
            isSaved,
            savedJobs: user.savedJobs.map((id) => id.toString()),
            success: true
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Failed to update saved job.",
            success: false
        });
    }
};
