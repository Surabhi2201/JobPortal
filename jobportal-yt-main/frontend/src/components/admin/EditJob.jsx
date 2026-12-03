import React, { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
import Footer from "../shared/Footer";
import axios from "axios";
import { JOB_API_END_POINT } from "@/utils/constant";
import { toast } from "sonner";
import { useNavigate, useParams } from "react-router-dom";
import useGetAllCompanies from "@/hooks/useGetAllCompanies";
import JobForm from "./JobForm";
import { ArrowLeft } from "lucide-react";

const EditJob = () => {
    useGetAllCompanies();
    const { id } = useParams();
    const navigate = useNavigate();

    const [jobData, setJobData] = useState(null);
    const [fetching, setFetching] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        const fetchJob = async () => {
            try {
                setFetching(true);
                const res = await axios.get(`${JOB_API_END_POINT}/get/${id}`, {
                    withCredentials: true,
                });
                if (res.data.success) {
                    setJobData(res.data.job);
                }
            } catch (error) {
                toast.error("Could not load job details.");
            } finally {
                setFetching(false);
            }
        };
        fetchJob();
    }, [id]);

    const submitHandler = async (input) => {
        try {
            setSaving(true);
            const res = await axios.put(`${JOB_API_END_POINT}/update/${id}`, input, {
                headers: { "Content-Type": "application/json" },
                withCredentials: true,
            });
            if (res.data.success) {
                toast.success(res.data.message);
                navigate("/admin/jobs");
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || "Failed to update job.");
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Navbar />
            <main className="flex-1 mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8 py-10">
                <button
                    type="button"
                    onClick={() => navigate("/admin/jobs")}
                    className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-6"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to jobs
                </button>

                <div className="rounded-3xl border border-border bg-card p-6 sm:p-8">
                    <div className="pb-6 mb-6 border-b border-border">
                        <h1 className="font-serif text-3xl font-semibold">Edit Role</h1>
                        <p className="text-sm text-muted-foreground mt-1">
                            Update role details, compensation, or requirements
                        </p>
                    </div>

                    {fetching ? (
                        <div className="h-72 rounded-2xl bg-secondary/40 animate-pulse" />
                    ) : (
                        <JobForm
                            initialValues={jobData}
                            onSubmit={submitHandler}
                            loading={saving}
                            submitLabel="Save Changes"
                            onCancel={() => navigate("/admin/jobs")}
                        />
                    )}
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default EditJob;
