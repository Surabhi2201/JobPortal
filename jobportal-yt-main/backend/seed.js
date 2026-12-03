import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import connectDB from "./utils/db.js";
import { User } from "./models/user.model.js";
import { Company } from "./models/company.model.js";
import { Job } from "./models/job.model.js";
import { Application } from "./models/application.model.js";

dotenv.config({});

const COMPANIES_DATA = [
    {
        name: "Atelier Labs",
        description:
            "Design-led software studio crafting developer tools and collaborative web applications.",
        website: "https://atelierlabs.example.com",
        location: "Bengaluru",
    },
    {
        name: "Kora Cloud",
        description:
            "Cloud infrastructure and observability platform built for fast-moving engineering teams.",
        website: "https://koracloud.example.com",
        location: "Remote",
    },
    {
        name: "Northstar Fintech",
        description:
            "Modern treasury, payments, and automated accounting infrastructure for growing businesses.",
        website: "https://northstar.example.com",
        location: "Mumbai",
    },
    {
        name: "Verdant Health",
        description:
            "Patient-first digital clinic and preventive care analytics platform.",
        website: "https://verdanthealth.example.com",
        location: "Delhi NCR",
    },
    {
        name: "Craftly Studio",
        description:
            "Independent AI & creative tooling team building workflows for modern product makers.",
        website: "https://craftly.example.com",
        location: "Hyderabad",
    },
];

const JOBS_DATA = [
    {
        title: "Senior Frontend Engineer",
        companyName: "Atelier Labs",
        description:
            "Own our flagship web editor and design system in React and TypeScript. You will partner closely with product designers to ship fluid, accessible interfaces.",
        requirements: ["React", "TypeScript", "Tailwind CSS", "Accessibility", "State Management"],
        salary: 24,
        experienceLevel: 4,
        location: "Bengaluru",
        jobType: "Full Time",
        position: 2,
    },
    {
        title: "Backend Engineer (Node.js)",
        companyName: "Kora Cloud",
        description:
            "Design resilient APIs, ingestion pipelines, and distributed job workers powering real-time telemetry for thousands of engineering teams.",
        requirements: ["Node.js", "Express", "MongoDB", "Redis", "REST APIs"],
        salary: 20,
        experienceLevel: 3,
        location: "Remote",
        jobType: "Remote",
        position: 3,
    },
    {
        title: "Full Stack Developer",
        companyName: "Northstar Fintech",
        description:
            "Build end-to-end financial dashboards, reconciliation workflows, and high-trust payment APIs across React and Node.js.",
        requirements: ["React", "Node.js", "PostgreSQL", "MongoDB", "Security"],
        salary: 18,
        experienceLevel: 2,
        location: "Mumbai",
        jobType: "Full Time",
        position: 2,
    },
    {
        title: "UI/UX Product Designer",
        companyName: "Atelier Labs",
        description:
            "Shape user journeys from early wireframes to polished interactive prototypes. Maintain our editorial component library and conduct user interviews.",
        requirements: ["Figma", "Design Systems", "Prototyping", "User Research"],
        salary: 16,
        experienceLevel: 2,
        location: "Bengaluru",
        jobType: "Full Time",
        position: 1,
    },
    {
        title: "Frontend Developer Intern",
        companyName: "Craftly Studio",
        description:
            "Join our core product squad for a 6-month paid internship building interactive UI components and responsive workflows in React.",
        requirements: ["HTML", "CSS", "JavaScript", "React", "Git"],
        salary: 5,
        experienceLevel: 0,
        location: "Hyderabad",
        jobType: "Internship",
        position: 4,
    },
    {
        title: "Data Science & Analytics Engineer",
        companyName: "Verdant Health",
        description:
            "Turn clinical outcomes data into actionable insights, build predictive risk cohorts, and partner with clinicians to improve patient care.",
        requirements: ["Python", "SQL", "Pandas", "Machine Learning", "Data Visualization"],
        salary: 22,
        experienceLevel: 3,
        location: "Delhi NCR",
        jobType: "Full Time",
        position: 2,
    },
    {
        title: "DevOps & Site Reliability Engineer",
        companyName: "Kora Cloud",
        description:
            "Automate Kubernetes deployments, improve CI/CD pipelines, and uphold 99.95% uptime across multi-region cloud environments.",
        requirements: ["AWS", "Docker", "Kubernetes", "Terraform", "CI/CD"],
        salary: 28,
        experienceLevel: 5,
        location: "Remote",
        jobType: "Remote",
        position: 1,
    },
    {
        title: "Applied AI & ML Engineer",
        companyName: "Craftly Studio",
        description:
            "Build LLM evaluation harnesses, semantic search pipelines, and low-latency inference services for creative professionals.",
        requirements: ["Python", "PyTorch", "LLMs", "Vector Search", "FastAPI"],
        salary: 34,
        experienceLevel: 4,
        location: "Hyderabad",
        jobType: "Full Time",
        position: 2,
    },
    {
        title: "Mobile Developer (React Native)",
        companyName: "Verdant Health",
        description:
            "Craft our iOS and Android patient companion app with offline-first appointment tracking and clean health reminders.",
        requirements: ["React Native", "TypeScript", "iOS", "Android", "REST APIs"],
        salary: 14,
        experienceLevel: 2,
        location: "Pune",
        jobType: "Full Time",
        position: 2,
    },
    {
        title: "Technical Writer (Part Time)",
        companyName: "Kora Cloud",
        description:
            "Author clear API guides, migration tutorials, and architecture walkthroughs for developers adopting Kora Cloud.",
        requirements: ["Technical Writing", "Markdown", "REST APIs", "Developer Docs"],
        salary: 8,
        experienceLevel: 1,
        location: "Remote",
        jobType: "Part Time",
        position: 1,
    },
    {
        title: "Junior Software Engineer",
        companyName: "Northstar Fintech",
        description:
            "Great entry-level role for recent graduates eager to ship production features in React and Express with mentorship from senior engineers.",
        requirements: ["JavaScript", "React", "Node.js", "MongoDB"],
        salary: 9,
        experienceLevel: 0,
        location: "Mumbai",
        jobType: "Full Time",
        position: 3,
    },
    {
        title: "Design Systems Contractor",
        companyName: "Craftly Studio",
        description:
            "3-month contract to audit accessibility, unify typography tokens, and document reusable UI primitives.",
        requirements: ["React", "Tailwind CSS", "Radix UI", "WCAG"],
        salary: 15,
        experienceLevel: 3,
        location: "Remote",
        jobType: "Contract",
        position: 1,
    },
];

const seed = async () => {
    try {
        await connectDB();

        const hashedPassword = await bcrypt.hash("Demo@1234", 10);

        let recruiter = await User.findOne({ email: "recruiter@jobportal.demo" });
        if (!recruiter) {
            recruiter = await User.create({
                fullname: "Riya Mehta",
                email: "recruiter@jobportal.demo",
                phoneNumber: 9876543210,
                password: hashedPassword,
                role: "recruiter",
                profile: {
                    bio: "Talent Lead hiring across engineering, design, and product.",
                },
            });
            console.log("Created demo recruiter: recruiter@jobportal.demo");
        }

        let candidate = await User.findOne({ email: "candidate@jobportal.demo" });
        if (!candidate) {
            candidate = await User.create({
                fullname: "Aarav Sharma",
                email: "candidate@jobportal.demo",
                phoneNumber: 9123456780,
                password: hashedPassword,
                role: "student",
                profile: {
                    bio: "Full Stack Developer focused on React, Node.js, and thoughtful UI.",
                    skills: ["React", "Node.js", "MongoDB", "Tailwind CSS", "TypeScript"],
                },
            });
            console.log("Created demo candidate: candidate@jobportal.demo");
        }

        const companyMap = {};
        for (const item of COMPANIES_DATA) {
            let company = await Company.findOne({ name: item.name });
            if (!company) {
                company = await Company.create({
                    ...item,
                    userId: recruiter._id,
                });
                console.log(`Created company: ${company.name}`);
            }
            companyMap[item.name] = company;
        }

        const createdJobs = [];
        for (const item of JOBS_DATA) {
            const company = companyMap[item.companyName];
            let job = await Job.findOne({ title: item.title, company: company._id });
            if (!job) {
                job = await Job.create({
                    title: item.title,
                    description: item.description,
                    requirements: item.requirements,
                    salary: item.salary,
                    experienceLevel: item.experienceLevel,
                    location: item.location,
                    jobType: item.jobType,
                    position: item.position,
                    company: company._id,
                    created_by: recruiter._id,
                });
                console.log(`Created job: ${job.title}`);
            }
            createdJobs.push(job);
        }

        // Seed sample saved bookmarks and applications for the demo candidate
        if (createdJobs.length >= 4) {
            const toSave = [createdJobs[1]._id, createdJobs[3]._id, createdJobs[7]._id];
            for (const jId of toSave) {
                if (!candidate.savedJobs.some((id) => id.toString() === jId.toString())) {
                    candidate.savedJobs.push(jId);
                }
            }
            await candidate.save();

            const sampleApps = [
                {
                    job: createdJobs[0],
                    status: "accepted",
                    coverNote:
                        "I've led design-system work in React and Tailwind CSS for 3+ years and would love to help scale Atelier Labs' editor.",
                },
                {
                    job: createdJobs[2],
                    status: "pending",
                    coverNote:
                        "Built end-to-end MERN payment dashboards and excited about Northstar Fintech's mission.",
                },
            ];

            for (const sample of sampleApps) {
                const exists = await Application.findOne({
                    job: sample.job._id,
                    applicant: candidate._id,
                });
                if (!exists) {
                    const app = await Application.create({
                        job: sample.job._id,
                        applicant: candidate._id,
                        coverNote: sample.coverNote,
                        status: sample.status,
                        statusHistory: [
                            { status: "pending", updatedAt: new Date(Date.now() - 86400000) },
                            ...(sample.status !== "pending"
                                ? [{ status: sample.status, updatedAt: new Date() }]
                                : []),
                        ],
                    });
                    sample.job.applications.push(app._id);
                    await sample.job.save();
                }
            }
        }

        console.log("Demo data seeded successfully!");
    } catch (error) {
        console.error("Seed failed:", error);
        process.exitCode = 1;
    } finally {
        await mongoose.connection.close();
    }
};

seed();
