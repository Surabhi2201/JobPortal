import { Application } from "../models/application.model.js";
import { Job } from "../models/job.model.js";

export const applyJob = async (req, res) => {
    try {
        const userId = req.id;
        const jobId = req.params.id;
        const coverNote = req.body?.coverNote ? String(req.body.coverNote).trim() : "";

        if (!jobId) {
            return res.status(400).json({
                message: "Job id is required.",
                success: false
            });
        }

        const existingApplication = await Application.findOne({ job: jobId, applicant: userId });
        if (existingApplication) {
            return res.status(400).json({
                message: "You have already applied for this job.",
                success: false
            });
        }

        const job = await Job.findById(jobId);
        if (!job) {
            return res.status(404).json({
                message: "Job not found.",
                success: false
            });
        }

        const newApplication = await Application.create({
            job: jobId,
            applicant: userId,
            coverNote,
            status: "pending",
            statusHistory: [{ status: "pending", updatedAt: new Date() }]
        });

        job.applications.push(newApplication._id);
        await job.save();

        return res.status(201).json({
            message: "Application submitted successfully.",
            application: newApplication,
            success: true
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Failed to submit application.",
            success: false
        });
    }
};

export const getAppliedJobs = async (req, res) => {
    try {
        const userId = req.id;
        const application = await Application.find({ applicant: userId })
            .sort({ createdAt: -1 })
            .populate({
                path: 'job',
                populate: {
                    path: 'company',
                }
            });

        return res.status(200).json({
            application,
            success: true
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Failed to fetch applied jobs.",
            success: false
        });
    }
};

export const withdrawApplication = async (req, res) => {
    try {
        const applicationId = req.params.id;
        const application = await Application.findById(applicationId);

        if (!application) {
            return res.status(404).json({
                message: "Application not found.",
                success: false
            });
        }

        if (application.applicant.toString() !== req.id) {
            return res.status(403).json({
                message: "You are not authorized to withdraw this application.",
                success: false
            });
        }

        if (application.status !== "pending") {
            return res.status(400).json({
                message: "Only pending applications can be withdrawn.",
                success: false
            });
        }

        await Job.findByIdAndUpdate(application.job, {
            $pull: { applications: application._id }
        });

        await Application.findByIdAndDelete(application._id);

        return res.status(200).json({
            message: "Application withdrawn successfully.",
            success: true
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Failed to withdraw application.",
            success: false
        });
    }
};

export const getApplicants = async (req, res) => {
    try {
        const jobId = req.params.id;
        const job = await Job.findById(jobId)
            .populate({ path: 'company' })
            .populate({
                path: 'applications',
                options: { sort: { createdAt: -1 } },
                populate: {
                    path: 'applicant',
                    select: '-password'
                }
            });

        if (!job) {
            return res.status(404).json({
                message: 'Job not found.',
                success: false
            });
        }

        return res.status(200).json({
            job,
            success: true
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Failed to fetch applicants.",
            success: false
        });
    }
};

export const updateStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const applicationId = req.params.id;

        if (!status) {
            return res.status(400).json({
                message: 'Status is required.',
                success: false
            });
        }

        const normalized = status.toLowerCase();
        if (!['pending', 'accepted', 'rejected'].includes(normalized)) {
            return res.status(400).json({
                message: 'Invalid status value.',
                success: false
            });
        }

        const application = await Application.findById(applicationId).populate("job");
        if (!application) {
            return res.status(404).json({
                message: "Application not found.",
                success: false
            });
        }

        if (application.job && application.job.created_by.toString() !== req.id) {
            return res.status(403).json({
                message: "You are not authorized to update this application.",
                success: false
            });
        }

        application.status = normalized;
        if (!Array.isArray(application.statusHistory) || application.statusHistory.length === 0) {
            application.statusHistory = [
                { status: "pending", updatedAt: application.createdAt || new Date() }
            ];
        }
        application.statusHistory.push({ status: normalized, updatedAt: new Date() });
        await application.save();

        return res.status(200).json({
            message: "Status updated successfully.",
            application,
            success: true
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Failed to update application status.",
            success: false
        });
    }
};
