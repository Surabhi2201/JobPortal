import express from "express";
import isAuthenticated, { requireRecruiter } from "../middlewares/isAuthenticated.js";
import {
    applyJob,
    getApplicants,
    getAppliedJobs,
    updateStatus,
    withdrawApplication
} from "../controllers/application.controller.js";

const router = express.Router();

router.route("/apply/:id").get(isAuthenticated, applyJob).post(isAuthenticated, applyJob);
router.route("/get").get(isAuthenticated, getAppliedJobs);
router.route("/withdraw/:id").delete(isAuthenticated, withdrawApplication);
router.route("/:id/applicants").get(isAuthenticated, requireRecruiter, getApplicants);
router.route("/status/:id/update").post(isAuthenticated, requireRecruiter, updateStatus);

export default router;
