import React, { useState } from "react";
import Navbar from "../shared/Navbar";
import Footer from "../shared/Footer";
import axios from "axios";
import { JOB_API_END_POINT } from "@/utils/constant";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import useGetAllCompanies from "@/hooks/useGetAllCompanies";
import JobForm from "./JobForm";
import { ArrowLeft } from "lucide-react";

const PostJob = () => {
    useGetAllCompanies();
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const submitHandler = async (input) => {
        if (!input.companyId) {
            toast.error("Please select a company.");
            return;
        }

        try {
            setLoading(true);
            const res = await axios.post(`${JOB_API_END_POINT}/post`, input, {
                headers: { "Content-Type": "application/json" },
                withCredentials: true,
            });
            if (res.data.success) {
                toast.success(res.data.message);
                navigate("/admin/jobs");
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || "Failed to publish job.");
        } finally {
            setLoading(false);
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
                        <h1 className="font-serif text-3xl font-semibold">
                            Publish a New Role
                        </h1>
                        <p className="text-sm text-muted-foreground mt-1">
                            Provide clear details to attract qualified candidates
                        </p>
                    </div>

                    <JobForm
                        onSubmit={submitHandler}
                        loading={loading}
                        submitLabel="Publish Role"
                        onCancel={() => navigate("/admin/jobs")}
                    />
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default PostJob;
