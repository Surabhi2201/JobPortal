import express from "express";
import isAuthenticated, { requireRecruiter } from "../middlewares/isAuthenticated.js";
import {
    deleteJob,
    getAdminJobs,
    getAllJobs,
    getJobById,
    getRecruiterStats,
    postJob,
    updateJob
} from "../controllers/job.controller.js";

const router = express.Router();

// Public job discovery endpoints
router.route("/get").get(getAllJobs);
router.route("/get/:id").get(getJobById);

// Recruiter-only endpoints
router.route("/post").post(isAuthenticated, requireRecruiter, postJob);
router.route("/getadminjobs").get(isAuthenticated, requireRecruiter, getAdminJobs);
router.route("/admin/stats").get(isAuthenticated, requireRecruiter, getRecruiterStats);
router.route("/update/:id").put(isAuthenticated, requireRecruiter, updateJob);
router.route("/delete/:id").delete(isAuthenticated, requireRecruiter, deleteJob);

export default router;
