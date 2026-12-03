import React, { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
import Footer from "../shared/Footer";
import axios from "axios";
import { JOB_API_END_POINT } from "@/utils/constant";
import { Link } from "react-router-dom";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import {
    Briefcase,
    Building2,
    CheckCircle2,
    PlusCircle,
    Users,
    ArrowRight,
} from "lucide-react";
import { formatDate, formatSalary, STATUS_STYLES } from "@/lib/formatters";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const RecruiterDashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                setLoading(true);
                const res = await axios.get(`${JOB_API_END_POINT}/admin/stats`, {
                    withCredentials: true,
                });
                if (res.data.success) {
                    setStats(res.data.stats);
                }
            } catch (error) {
                console.log(error);
                toast.error("Could not load recruiter analytics.");
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    const totalApps = stats?.totalApplications || 0;
    const accepted = stats?.statusCounts?.accepted || 0;
    const pending = stats?.statusCounts?.pending || 0;
    const rejected = stats?.statusCounts?.rejected || 0;
    const acceptanceRate =
        totalApps > 0 ? Math.round((accepted / totalApps) * 100) : 0;

    const pct = (count) => (totalApps > 0 ? Math.round((count / totalApps) * 100) : 0);

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Navbar />
            <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-border">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                            Recruiter Workspace
                        </p>
                        <h1 className="font-serif text-3xl sm:text-4xl font-semibold mt-1">
                            Hiring Analytics
                        </h1>
                    </div>
                    <div className="flex items-center gap-2.5 flex-wrap">
                        <Link to="/admin/companies/create">
                            <Button variant="outline" className="rounded-full gap-1.5">
                                <Building2 className="h-4 w-4" />
                                Add Company
                            </Button>
                        </Link>
                        <Link to="/admin/jobs/create">
                            <Button className="rounded-full gap-1.5">
                                <PlusCircle className="h-4 w-4" />
                                Post New Job
                            </Button>
                        </Link>
                    </div>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {[1, 2, 3, 4].map((n) => (
                            <div
                                key={n}
                                className="h-32 rounded-2xl border border-border bg-card/60 animate-pulse"
                            />
                        ))}
                    </div>
                ) : (
                    <>
                        {/* KPI Cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            <div className="rounded-2xl border border-border bg-card p-5">
                                <div className="flex items-center justify-between text-muted-foreground">
                                    <span className="text-xs font-semibold uppercase tracking-wider">
                                        Active Jobs
                                    </span>
                                    <Briefcase className="h-4 w-4 text-primary" />
                                </div>
                                <p className="font-serif text-3xl font-semibold mt-3">
                                    {stats?.totalJobs || 0}
                                </p>
                                <Link
                                    to="/admin/jobs"
                                    className="text-xs text-primary hover:underline inline-block mt-2"
                                >
                                    Manage listings →
                                </Link>
                            </div>

                            <div className="rounded-2xl border border-border bg-card p-5">
                                <div className="flex items-center justify-between text-muted-foreground">
                                    <span className="text-xs font-semibold uppercase tracking-wider">
                                        Companies
                                    </span>
                                    <Building2 className="h-4 w-4 text-primary" />
                                </div>
                                <p className="font-serif text-3xl font-semibold mt-3">
                                    {stats?.totalCompanies || 0}
                                </p>
                                <Link
                                    to="/admin/companies"
                                    className="text-xs text-primary hover:underline inline-block mt-2"
                                >
                                    Manage companies →
                                </Link>
                            </div>

                            <div className="rounded-2xl border border-border bg-card p-5">
                                <div className="flex items-center justify-between text-muted-foreground">
                                    <span className="text-xs font-semibold uppercase tracking-wider">
                                        Total Applicants
                                    </span>
                                    <Users className="h-4 w-4 text-primary" />
                                </div>
                                <p className="font-serif text-3xl font-semibold mt-3">
                                    {totalApps}
                                </p>
                                <p className="text-xs text-muted-foreground mt-2">
                                    {pending} awaiting review
                                </p>
                            </div>

                            <div className="rounded-2xl border border-border bg-card p-5">
                                <div className="flex items-center justify-between text-muted-foreground">
                                    <span className="text-xs font-semibold uppercase tracking-wider">
                                        Acceptance Rate
                                    </span>
                                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                                </div>
                                <p className="font-serif text-3xl font-semibold mt-3">
                                    {acceptanceRate}%
                                </p>
                                <p className="text-xs text-muted-foreground mt-2">
                                    {accepted} candidates accepted
                                </p>
                            </div>
                        </div>

                        {/* Pipeline + Top Jobs */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                            {/* Pipeline */}
                            <section className="lg:col-span-5 rounded-3xl border border-border bg-card p-6 space-y-5">
                                <div>
                                    <h2 className="font-serif text-xl font-semibold">
                                        Application Pipeline
                                    </h2>
                                    <p className="text-xs text-muted-foreground mt-0.5">
                                        Breakdown across all your posted roles
                                    </p>
                                </div>

                                <div className="space-y-4">
                                    {[
                                        {
                                            label: "Pending Review",
                                            count: pending,
                                            bar: "bg-amber-500",
                                        },
                                        {
                                            label: "Accepted",
                                            count: accepted,
                                            bar: "bg-emerald-600",
                                        },
                                        {
                                            label: "Rejected",
                                            count: rejected,
                                            bar: "bg-rose-500",
                                        },
                                    ].map((item) => (
                                        <div key={item.label} className="space-y-1.5">
                                            <div className="flex items-center justify-between text-sm">
                                                <span className="font-medium">{item.label}</span>
                                                <span className="text-muted-foreground">
                                                    {item.count} ({pct(item.count)}%)
                                                </span>
                                            </div>
                                            <div className="h-2.5 w-full rounded-full bg-secondary overflow-hidden">
                                                <div
                                                    className={cn("h-full rounded-full", item.bar)}
                                                    style={{ width: `${pct(item.count)}%` }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {stats?.jobsByType &&
                                    Object.keys(stats.jobsByType).length > 0 && (
                                        <div className="pt-4 border-t border-border/70">
                                            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2.5">
                                                Openings by Work Type
                                            </p>
                                            <div className="flex flex-wrap gap-2">
                                                {Object.entries(stats.jobsByType).map(
                                                    ([type, count]) => (
                                                        <Badge
                                                            key={type}
                                                            variant="secondary"
                                                            className="rounded-full"
                                                        >
                                                            {type}: {count}
                                                        </Badge>
                                                    )
                                                )}
                                            </div>
                                        </div>
                                    )}
                            </section>

                            {/* Top Roles */}
                            <section className="lg:col-span-7 rounded-3xl border border-border bg-card p-6 space-y-4">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h2 className="font-serif text-xl font-semibold">
                                            Top Roles by Applicants
                                        </h2>
                                        <p className="text-xs text-muted-foreground mt-0.5">
                                            Click any role to review its candidate queue
                                        </p>
                                    </div>
                                    <Link to="/admin/jobs">
                                        <Button variant="ghost" size="sm" className="rounded-full">
                                            All jobs →
                                        </Button>
                                    </Link>
                                </div>

                                {!stats?.topJobs || stats.topJobs.length === 0 ? (
                                    <div className="rounded-2xl border border-dashed border-border p-8 text-center">
                                        <p className="text-sm text-muted-foreground">
                                            No jobs posted yet. Create your first opening to see
                                            performance metrics.
                                        </p>
                                        <Link to="/admin/jobs/create">
                                            <Button size="sm" className="mt-3 rounded-full">
                                                Post a Job
                                            </Button>
                                        </Link>
                                    </div>
                                ) : (
                                    <div className="divide-y divide-border/70">
                                        {stats.topJobs.map((job) => (
                                            <Link
                                                key={job._id}
                                                to={`/admin/jobs/${job._id}/applicants`}
                                                className="flex items-center justify-between py-3.5 hover:bg-secondary/40 -mx-2 px-2 rounded-xl transition-colors group"
                                            >
                                                <div className="min-w-0">
                                                    <p className="font-medium text-sm group-hover:text-primary transition-colors truncate">
                                                        {job.title}
                                                    </p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {job.companyName} · {job.jobType} ·{" "}
                                                        {formatSalary(job.salary)}
                                                    </p>
                                                </div>
                                                <div className="flex items-center gap-3 shrink-0">
                                                    <Badge variant="outline" className="rounded-full">
                                                        {job.applicantsCount} applicants
                                                    </Badge>
                                                    <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                                                </div>
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </section>
                        </div>

                        {/* Recent Applications */}
                        <section className="rounded-3xl border border-border bg-card p-6 space-y-4">
                            <div>
                                <h2 className="font-serif text-xl font-semibold">
                                    Recent Applications
                                </h2>
                                <p className="text-xs text-muted-foreground mt-0.5">
                                    Latest candidates who applied across your openings
                                </p>
                            </div>

                            {!stats?.recentApplications ||
                            stats.recentApplications.length === 0 ? (
                                <p className="text-sm text-muted-foreground py-6 text-center">
                                    No applications received yet.
                                </p>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                    {stats.recentApplications.map((app) => (
                                        <Link
                                            key={app._id}
                                            to={`/admin/jobs/${app?.job?._id}/applicants`}
                                            className="rounded-2xl border border-border bg-background p-4 hover:border-primary/40 transition-colors space-y-2.5"
                                        >
                                            <div className="flex items-start justify-between gap-2">
                                                <div className="min-w-0">
                                                    <p className="font-semibold text-sm truncate">
                                                        {app?.applicant?.fullname || "Candidate"}
                                                    </p>
                                                    <p className="text-xs text-muted-foreground truncate">
                                                        {app?.job?.title} ·{" "}
                                                        {app?.job?.company?.name}
                                                    </p>
                                                </div>
                                                <Badge
                                                    variant="outline"
                                                    className={cn(
                                                        "capitalize rounded-full shrink-0",
                                                        STATUS_STYLES[app.status] ||
                                                            STATUS_STYLES.pending
                                                    )}
                                                >
                                                    {app.status}
                                                </Badge>
                                            </div>
                                            {app.coverNote && (
                                                <p className="text-xs text-muted-foreground italic line-clamp-2">
                                                    &ldquo;{app.coverNote}&rdquo;
                                                </p>
                                            )}
                                            <p className="text-[11px] text-muted-foreground">
                                                Applied {formatDate(app.createdAt)}
                                            </p>
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </section>
                    </>
                )}
            </main>
            <Footer />
        </div>
    );
};

export default RecruiterDashboard;
