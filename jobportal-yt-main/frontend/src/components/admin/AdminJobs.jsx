import React, { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
import Footer from "../shared/Footer";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import AdminJobsTable from "./AdminJobsTable";
import useGetAllAdminJobs from "@/hooks/useGetAllAdminJobs";
import { setSearchJobByText } from "@/redux/jobSlice";
import { PlusCircle, Search } from "lucide-react";

const AdminJobs = () => {
    const { refetch } = useGetAllAdminJobs();
    const [input, setInput] = useState("");
    const navigate = useNavigate();
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(setSearchJobByText(input));
    }, [input, dispatch]);

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Navbar />
            <main className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-border">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                            Listings
                        </p>
                        <h1 className="font-serif text-3xl sm:text-4xl font-semibold mt-1">
                            Manage Posted Jobs
                        </h1>
                    </div>
                    <Button
                        onClick={() => navigate("/admin/jobs/create")}
                        className="rounded-full gap-1.5 self-start sm:self-auto"
                    >
                        <PlusCircle className="h-4 w-4" />
                        Post New Job
                    </Button>
                </div>

                <div className="relative max-w-sm">
                    <Search className="h-4 w-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <Input
                        className="pl-10 rounded-full bg-card"
                        placeholder="Filter by role title or company..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                    />
                </div>

                <AdminJobsTable onDeleted={refetch} />
            </main>
            <Footer />
        </div>
    );
};

export default AdminJobs;
