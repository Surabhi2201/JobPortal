import { Job } from "../models/job.model.js";
import { Company } from "../models/company.model.js";
import { Application } from "../models/application.model.js";
import { User } from "../models/user.model.js";

const parseRequirements = (requirements) => {
    if (Array.isArray(requirements)) {
        return requirements.map((r) => String(r).trim()).filter(Boolean);
    }
    return String(requirements || "")
        .split(",")
        .map((r) => r.trim())
        .filter(Boolean);
};

export const postJob = async (req, res) => {
    try {
        const {
            title,
            description,
            requirements,
            salary,
            location,
            jobType,
            experience,
            position,
            companyId
        } = req.body;
        const userId = req.id;

        if (
            !title ||
            !description ||
            !requirements ||
            salary === undefined || salary === "" ||
            !location ||
            !jobType ||
            experience === undefined || experience === "" ||
            position === undefined || position === "" ||
            !companyId
        ) {
            return res.status(400).json({
                message: "All job fields are required.",
                success: false
            });
        }

        const company = await Company.findById(companyId);
        if (!company) {
            return res.status(404).json({
                message: "Selected company not found.",
                success: false
            });
        }

        const job = await Job.create({
            title: title.trim(),
            description: description.trim(),
            requirements: parseRequirements(requirements),
            salary: Number(salary),
            location: location.trim(),
            jobType: jobType.trim(),
            experienceLevel: Number(experience),
            position: Number(position),
            company: companyId,
            created_by: userId
        });

        const populatedJob = await Job.findById(job._id).populate("company");

        return res.status(201).json({
            message: "New job created successfully.",
            job: populatedJob,
            success: true
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Failed to create job.",
            success: false
        });
    }
};

export const getAllJobs = async (req, res) => {
    try {
        const {
            keyword = "",
            location = "",
            jobType = "",
            minSalary,
            maxSalary,
            minExperience,
            maxExperience,
            sort = "newest"
        } = req.query;

        const andConditions = [];

        if (keyword.trim()) {
            const regex = { $regex: keyword.trim(), $options: "i" };
            andConditions.push({
                $or: [
                    { title: regex },
                    { description: regex },
                    { location: regex },
                    { requirements: regex }
                ]
            });
        }

        if (location.trim()) {
            andConditions.push({
                location: { $regex: location.trim(), $options: "i" }
            });
        }

        if (jobType.trim()) {
            andConditions.push({
                jobType: { $regex: `^${jobType.trim()}$`, $options: "i" }
            });
        }

        if (minSalary !== undefined && minSalary !== "") {
            andConditions.push({ salary: { $gte: Number(minSalary) } });
        }
        if (maxSalary !== undefined && maxSalary !== "") {
            andConditions.push({ salary: { $lte: Number(maxSalary) } });
        }

        if (minExperience !== undefined && minExperience !== "") {
            andConditions.push({ experienceLevel: { $gte: Number(minExperience) } });
        }
        if (maxExperience !== undefined && maxExperience !== "") {
            andConditions.push({ experienceLevel: { $lte: Number(maxExperience) } });
        }

        const query = andConditions.length > 0 ? { $and: andConditions } : {};

        let sortOption = { createdAt: -1 };
        if (sort === "salary_desc") sortOption = { salary: -1, createdAt: -1 };
        else if (sort === "salary_asc") sortOption = { salary: 1, createdAt: -1 };

        let jobs = await Job.find(query)
            .populate({ path: "company" })
            .sort(sortOption);

        if (sort === "applicants_desc") {
            jobs = jobs.sort(
                (a, b) => (b.applications?.length || 0) - (a.applications?.length || 0)
            );
        }

        return res.status(200).json({
            jobs,
            total: jobs.length,
            success: true
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Failed to fetch jobs.",
            success: false
        });
    }
};

export const getJobById = async (req, res) => {
    try {
        const jobId = req.params.id;
        const job = await Job.findById(jobId)
            .populate({ path: "company" })
            .populate({ path: "applications" })
            .populate({ path: "created_by", select: "fullname email" });

        if (!job) {
            return res.status(404).json({
                message: "Job not found.",
                success: false
            });
        }

        return res.status(200).json({ job, success: true });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Failed to fetch job details.",
            success: false
        });
    }
};

export const getAdminJobs = async (req, res) => {
    try {
        const adminId = req.id;
        const jobs = await Job.find({ created_by: adminId })
            .populate({ path: "company" })
            .populate({ path: "applications", select: "status createdAt" })
            .sort({ createdAt: -1 });

        return res.status(200).json({
            jobs,
            success: true
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Failed to fetch recruiter jobs.",
            success: false
        });
    }
};

export const updateJob = async (req, res) => {
    try {
        const jobId = req.params.id;
        const job = await Job.findById(jobId);

        if (!job) {
            return res.status(404).json({
                message: "Job not found.",
                success: false
            });
        }

        if (job.created_by.toString() !== req.id) {
            return res.status(403).json({
                message: "You are not authorized to edit this job.",
                success: false
            });
        }

        const {
            title,
            description,
            requirements,
            salary,
            location,
            jobType,
            experience,
            position,
            companyId
        } = req.body;

        if (title) job.title = title.trim();
        if (description) job.description = description.trim();
        if (requirements !== undefined) job.requirements = parseRequirements(requirements);
        if (salary !== undefined && salary !== "") job.salary = Number(salary);
        if (location) job.location = location.trim();
        if (jobType) job.jobType = jobType.trim();
        if (experience !== undefined && experience !== "") job.experienceLevel = Number(experience);
        if (position !== undefined && position !== "") job.position = Number(position);
        if (companyId) job.company = companyId;

        await job.save();
        const updatedJob = await Job.findById(job._id).populate("company");

        return res.status(200).json({
            message: "Job updated successfully.",
            job: updatedJob,
            success: true
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Failed to update job.",
            success: false
        });
    }
};

export const deleteJob = async (req, res) => {
    try {
        const jobId = req.params.id;
        const job = await Job.findById(jobId);

        if (!job) {
            return res.status(404).json({
                message: "Job not found.",
                success: false
            });
        }

        if (job.created_by.toString() !== req.id) {
            return res.status(403).json({
                message: "You are not authorized to delete this job.",
                success: false
            });
        }

        await Application.deleteMany({ job: job._id });
        await User.updateMany(
            { savedJobs: job._id },
            { $pull: { savedJobs: job._id } }
        );
        await Job.findByIdAndDelete(job._id);

        return res.status(200).json({
            message: "Job deleted successfully.",
            success: true
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Failed to delete job.",
            success: false
        });
    }
};

export const getRecruiterStats = async (req, res) => {
    try {
        const adminId = req.id;
        const [jobs, companies] = await Promise.all([
            Job.find({ created_by: adminId })
                .populate("company", "name logo location")
                .sort({ createdAt: -1 }),
            Company.find({ userId: adminId }).select("_id name")
        ]);

        const jobIds = jobs.map((j) => j._id);
        const applications = await Application.find({ job: { $in: jobIds } })
            .populate("applicant", "fullname email profile")
            .populate({
                path: "job",
                select: "title company",
                populate: { path: "company", select: "name" }
            })
            .sort({ createdAt: -1 });

        const statusCounts = { pending: 0, accepted: 0, rejected: 0 };
        for (const app of applications) {
            if (statusCounts[app.status] !== undefined) {
                statusCounts[app.status] += 1;
            }
        }

        const jobsByType = {};
        for (const j of jobs) {
            const type = j.jobType || "Other";
            jobsByType[type] = (jobsByType[type] || 0) + 1;
        }

        const topJobs = [...jobs]
            .sort((a, b) => (b.applications?.length || 0) - (a.applications?.length || 0))
            .slice(0, 5)
            .map((j) => ({
                _id: j._id,
                title: j.title,
                companyName: j.company?.name || "Unknown",
                applicantsCount: j.applications?.length || 0,
                salary: j.salary,
                jobType: j.jobType,
                createdAt: j.createdAt
            }));

        return res.status(200).json({
            stats: {
                totalJobs: jobs.length,
                totalCompanies: companies.length,
                totalApplications: applications.length,
                statusCounts,
                jobsByType,
                topJobs,
                recentApplications: applications.slice(0, 6)
            },
            success: true
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Failed to fetch recruiter analytics.",
            success: false
        });
    }
};
