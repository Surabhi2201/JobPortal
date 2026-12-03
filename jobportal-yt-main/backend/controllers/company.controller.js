import { Company } from "../models/company.model.js";
import { Job } from "../models/job.model.js";
import { Application } from "../models/application.model.js";
import { User } from "../models/user.model.js";
import getDataUri from "../utils/datauri.js";
import cloudinary from "../utils/cloudinary.js";

export const registerCompany = async (req, res) => {
    try {
        const { companyName } = req.body;
        const trimmedName = companyName?.trim();
        if (!trimmedName) {
            return res.status(400).json({
                message: "Company name is required.",
                success: false
            });
        }

        const existing = await Company.findOne({ name: trimmedName });
        if (existing) {
            return res.status(400).json({
                message: "A company with this name already exists.",
                success: false
            });
        }

        const company = await Company.create({
            name: trimmedName,
            userId: req.id
        });

        return res.status(201).json({
            message: "Company registered successfully.",
            company,
            success: true
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Failed to register company.",
            success: false
        });
    }
};

export const getCompany = async (req, res) => {
    try {
        const userId = req.id;
        const companies = await Company.find({ userId }).sort({ createdAt: -1 });
        return res.status(200).json({
            companies,
            success: true
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Failed to fetch companies.",
            success: false
        });
    }
};

export const getCompanyById = async (req, res) => {
    try {
        const companyId = req.params.id;
        const company = await Company.findById(companyId);
        if (!company) {
            return res.status(404).json({
                message: "Company not found.",
                success: false
            });
        }
        return res.status(200).json({
            company,
            success: true
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Failed to fetch company.",
            success: false
        });
    }
};

export const updateCompany = async (req, res) => {
    try {
        const { name, description, website, location } = req.body;
        const company = await Company.findById(req.params.id);

        if (!company) {
            return res.status(404).json({
                message: "Company not found.",
                success: false
            });
        }

        if (company.userId.toString() !== req.id) {
            return res.status(403).json({
                message: "You are not authorized to update this company.",
                success: false
            });
        }

        if (name) company.name = name.trim();
        if (description !== undefined) company.description = description;
        if (website !== undefined) company.website = website;
        if (location !== undefined) company.location = location;

        if (req.file) {
            const fileUri = getDataUri(req.file);
            const cloudResponse = await cloudinary.uploader.upload(fileUri.content);
            company.logo = cloudResponse.secure_url;
        }

        await company.save();

        return res.status(200).json({
            message: "Company information updated.",
            company,
            success: true
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Failed to update company.",
            success: false
        });
    }
};

export const deleteCompany = async (req, res) => {
    try {
        const company = await Company.findById(req.params.id);
        if (!company) {
            return res.status(404).json({
                message: "Company not found.",
                success: false
            });
        }

        if (company.userId.toString() !== req.id) {
            return res.status(403).json({
                message: "You are not authorized to delete this company.",
                success: false
            });
        }

        const companyJobs = await Job.find({ company: company._id }).select("_id");
        const jobIds = companyJobs.map((j) => j._id);

        if (jobIds.length > 0) {
            await Application.deleteMany({ job: { $in: jobIds } });
            await User.updateMany(
                { savedJobs: { $in: jobIds } },
                { $pull: { savedJobs: { $in: jobIds } } }
            );
            await Job.deleteMany({ _id: { $in: jobIds } });
        }

        await Company.findByIdAndDelete(company._id);

        return res.status(200).json({
            message: "Company and associated jobs deleted successfully.",
            success: true
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Failed to delete company.",
            success: false
        });
    }
};
