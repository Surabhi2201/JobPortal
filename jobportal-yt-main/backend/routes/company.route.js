import express from "express";
import isAuthenticated, { requireRecruiter } from "../middlewares/isAuthenticated.js";
import {
    deleteCompany,
    getCompany,
    getCompanyById,
    registerCompany,
    updateCompany
} from "../controllers/company.controller.js";
import { singleUpload } from "../middlewares/mutler.js";

const router = express.Router();

router.route("/register").post(isAuthenticated, requireRecruiter, registerCompany);
router.route("/get").get(isAuthenticated, requireRecruiter, getCompany);
router.route("/get/:id").get(isAuthenticated, getCompanyById);
router.route("/update/:id").put(isAuthenticated, requireRecruiter, singleUpload, updateCompany);
router.route("/delete/:id").delete(isAuthenticated, requireRecruiter, deleteCompany);

export default router;
