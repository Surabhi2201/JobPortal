import React, { useEffect } from "react";
import Navbar from "./shared/Navbar";
import HeroSection from "./HeroSection";
import CategoryCarousel from "./CategoryCarousel";
import LatestJobs from "./LatestJobs";
import Footer from "./shared/Footer";
import useGetAllJobs from "@/hooks/useGetAllJobs";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import { ArrowRight, Building2, CheckCircle2, UserCheck } from "lucide-react";

const Home = () => {
    const { loading } = useGetAllJobs();
    const { user } = useSelector((store) => store.auth);
    const navigate = useNavigate();

    useEffect(() => {
        if (user?.role === "recruiter") {
            navigate("/admin/dashboard");
        }
    }, [user, navigate]);

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Navbar />
            <main className="flex-1">
                <HeroSection />
                <CategoryCarousel />
                <LatestJobs loading={loading} />

                {/* Editorial Dual CTA Section */}
                <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="rounded-3xl border border-border bg-card p-8 flex flex-col justify-between">
                            <div>
                                <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-5">
                                    <UserCheck className="h-5 w-5" />
                                </div>
                                <h3 className="font-serif text-2xl font-semibold">
                                    Looking for your next role?
                                </h3>
                                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                                    Build your candidate profile once, attach your resume,
                                    bookmark roles, and track application decisions in real time.
                                </p>
                                <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                                    <li className="flex items-center gap-2">
                                        <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                                        Filter by salary, experience, and work mode
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                                        Add an optional cover note when you apply
                                    </li>
                                </ul>
                            </div>
                            <div className="mt-7">
                                <Link to={user ? "/jobs" : "/signup"}>
                                    <Button className="rounded-full gap-2">
                                        {user ? "Browse Open Roles" : "Create Candidate Profile"}
                                        <ArrowRight className="h-4 w-4" />
                                    </Button>
                                </Link>
                            </div>
                        </div>

                        <div className="rounded-3xl border border-border bg-secondary/50 p-8 flex flex-col justify-between">
                            <div>
                                <div className="h-10 w-10 rounded-xl bg-foreground text-background flex items-center justify-center mb-5">
                                    <Building2 className="h-5 w-5" />
                                </div>
                                <h3 className="font-serif text-2xl font-semibold">
                                    Hiring thoughtful talent?
                                </h3>
                                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                                    Set up your company profile, publish detailed openings, review
                                    resumes &amp; cover notes, and monitor your hiring pipeline.
                                </p>
                                <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                                    <li className="flex items-center gap-2">
                                        <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                                        Recruiter analytics &amp; pipeline insights
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                                        Instant applicant status management
                                    </li>
                                </ul>
                            </div>
                            <div className="mt-7">
                                <Link to="/signup">
                                    <Button variant="outline" className="rounded-full gap-2 bg-card">
                                        Start Hiring
                                        <ArrowRight className="h-4 w-4" />
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default Home;
