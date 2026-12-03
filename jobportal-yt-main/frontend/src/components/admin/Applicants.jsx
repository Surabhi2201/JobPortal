import React, { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
import Footer from "../shared/Footer";
import ApplicantsTable from "./ApplicantsTable";
import axios from "axios";
import { APPLICATION_API_END_POINT } from "@/utils/constant";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setAllApplicants } from "@/redux/applicationSlice";
import { ArrowLeft } from "lucide-react";

const Applicants = () => {
    const params = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { applicants } = useSelector((store) => store.application);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAllApplicants = async () => {
            try {
                setLoading(true);
                const res = await axios.get(
                    `${APPLICATION_API_END_POINT}/${params.id}/applicants`,
                    { withCredentials: true }
                );
                dispatch(setAllApplicants(res.data.job));
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        };
        fetchAllApplicants();
    }, [params.id, dispatch]);

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Navbar />
            <main className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
                <button
                    type="button"
                    onClick={() => navigate("/admin/jobs")}
                    className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to jobs
                </button>

                <div className="pb-5 border-b border-border">
                    <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                        Candidate Review
                    </p>
                    <h1 className="font-serif text-3xl font-semibold mt-1">
                        {applicants?.title || "Role Applicants"} ({applicants?.applications?.length || 0})
                    </h1>
                    {applicants?.company?.name && (
                        <p className="text-sm text-muted-foreground mt-0.5">
                            {applicants.company.name} · {applicants.location}
                        </p>
                    )}
                </div>

                {loading ? (
                    <div className="h-64 rounded-2xl border border-border bg-card/60 animate-pulse" />
                ) : (
                    <ApplicantsTable />
                )}
            </main>
            <Footer />
        </div>
    );
};

export default Applicants;
