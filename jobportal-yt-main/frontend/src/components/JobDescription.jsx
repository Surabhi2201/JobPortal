import React, { useEffect, useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "./ui/dialog";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { APPLICATION_API_END_POINT, JOB_API_END_POINT } from "@/utils/constant";
import { setSingleJob } from "@/redux/jobSlice";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import Navbar from "./shared/Navbar";
import Footer from "./shared/Footer";
import CompanyLogo from "./shared/CompanyLogo";
import {
    ArrowLeft,
    Bookmark,
    Briefcase,
    Calendar,
    CheckCircle2,
    Clock,
    ExternalLink,
    FileText,
    Globe,
    Loader2,
    MapPin,
    Send,
    Users,
    XCircle,
} from "lucide-react";
import { formatDate, formatSalary, STATUS_STYLES } from "@/lib/formatters";
import useSaveJob from "@/hooks/useSaveJob";
import { cn } from "@/lib/utils";

const JobDescription = () => {
    const { singleJob } = useSelector((store) => store.job);
    const { user } = useSelector((store) => store.auth);
    const params = useParams();
    const jobId = params.id;
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { isJobSaved, toggleSave } = useSaveJob();
    const saved = isJobSaved(jobId);

    const [loading, setLoading] = useState(true);
    const [applyModalOpen, setApplyModalOpen] = useState(false);
    const [coverNote, setCoverNote] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [withdrawing, setWithdrawing] = useState(false);

    const userApplication = singleJob?.applications?.find(
        (app) => app.applicant === user?._id || app.applicant?._id === user?._id
    );
    const isApplied = Boolean(userApplication);

    const fetchSingleJob = async () => {
        try {
            setLoading(true);
            const res = await axios.get(`${JOB_API_END_POINT}/get/${jobId}`, {
                withCredentials: true,
            });
            if (res.data.success) {
                dispatch(setSingleJob(res.data.job));
            }
        } catch (error) {
            console.log(error);
            toast.error("Could not load job details.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSingleJob();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [jobId]);

    const handleOpenApply = () => {
        if (!user) {
            toast.info("Please sign in as a candidate to apply.");
            navigate("/login");
            return;
        }
        if (user.role === "recruiter") {
            toast.error("Recruiter accounts cannot apply to jobs.");
            return;
        }
        setApplyModalOpen(true);
    };

    const applyJobHandler = async (e) => {
        e.preventDefault();
        try {
            setSubmitting(true);
            const res = await axios.post(
                `${APPLICATION_API_END_POINT}/apply/${jobId}`,
                { coverNote },
                { withCredentials: true }
            );
            if (res.data.success) {
                const updatedSingleJob = {
                    ...singleJob,
                    applications: [...(singleJob.applications || []), res.data.application],
                };
                dispatch(setSingleJob(updatedSingleJob));
                setApplyModalOpen(false);
                setCoverNote("");
                toast.success(res.data.message);
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || "Failed to apply.");
        } finally {
            setSubmitting(false);
        }
    };

    const withdrawHandler = async () => {
        if (!userApplication?._id) return;
        try {
            setWithdrawing(true);
            const res = await axios.delete(
                `${APPLICATION_API_END_POINT}/withdraw/${userApplication._id}`,
                { withCredentials: true }
            );
            if (res.data.success) {
                const updatedSingleJob = {
                    ...singleJob,
                    applications: (singleJob.applications || []).filter(
                        (a) => a._id !== userApplication._id
                    ),
                };
                dispatch(setSingleJob(updatedSingleJob));
                toast.success(res.data.message);
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || "Could not withdraw application.");
        } finally {
            setWithdrawing(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Navbar />
            <main className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
                <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to roles
                </button>

                {loading ? (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        <div className="lg:col-span-8 h-96 rounded-3xl border border-border bg-card/60 animate-pulse" />
                        <div className="lg:col-span-4 h-72 rounded-3xl border border-border bg-card/60 animate-pulse" />
                    </div>
                ) : !singleJob ? (
                    <div className="rounded-2xl border border-border bg-card p-12 text-center">
                        <h2 className="font-serif text-2xl font-semibold">Job not found</h2>
                        <Link to="/jobs">
                            <Button className="mt-4 rounded-full">Browse open roles</Button>
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        {/* Left Column */}
                        <div className="lg:col-span-8 space-y-6">
                            <div className="rounded-3xl border border-border bg-card p-6 sm:p-8">
                                <div className="flex items-start justify-between gap-4 flex-wrap">
                                    <div className="flex items-center gap-4">
                                        <CompanyLogo
                                            src={singleJob?.company?.logo}
                                            name={singleJob?.company?.name}
                                            size="lg"
                                        />
                                        <div>
                                            <p className="text-sm font-medium text-primary">
                                                {singleJob?.company?.name || "Partner Company"}
                                            </p>
                                            <h1 className="font-serif text-2xl sm:text-3xl font-semibold mt-0.5">
                                                {singleJob?.title}
                                            </h1>
                                            <p className="text-sm text-muted-foreground flex items-center gap-1.5 mt-1">
                                                <MapPin className="h-3.5 w-3.5" />
                                                {singleJob?.location}
                                            </p>
                                        </div>
                                    </div>

                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="icon"
                                        onClick={() => toggleSave(jobId)}
                                        aria-label={saved ? "Remove bookmark" : "Save job"}
                                        className={cn(
                                            "rounded-full",
                                            saved && "border-primary/40 bg-primary/10 text-primary"
                                        )}
                                    >
                                        <Bookmark
                                            className={cn("h-4 w-4", saved && "fill-current")}
                                        />
                                    </Button>
                                </div>

                                <div className="flex flex-wrap gap-2 mt-6 pt-6 border-t border-border/70">
                                    <Badge variant="secondary" className="rounded-full px-3 py-1">
                                        {singleJob?.jobType}
                                    </Badge>
                                    <Badge
                                        variant="outline"
                                        className="rounded-full px-3 py-1 text-primary border-primary/25 bg-primary/5"
                                    >
                                        {formatSalary(singleJob?.salary)}
                                    </Badge>
                                    <Badge variant="outline" className="rounded-full px-3 py-1">
                                        {singleJob?.experienceLevel === 0
                                            ? "Fresher Friendly"
                                            : `${singleJob?.experienceLevel}+ yrs experience`}
                                    </Badge>
                                    <Badge variant="outline" className="rounded-full px-3 py-1">
                                        {singleJob?.position} openings
                                    </Badge>
                                </div>

                                {/* Description */}
                                <div className="mt-7 space-y-3">
                                    <h2 className="font-serif text-xl font-semibold">
                                        About the Role
                                    </h2>
                                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed whitespace-pre-line">
                                        {singleJob?.description}
                                    </p>
                                </div>

                                {/* Requirements */}
                                {singleJob?.requirements?.length > 0 && (
                                    <div className="mt-7 space-y-3">
                                        <h2 className="font-serif text-xl font-semibold">
                                            Skills &amp; Requirements
                                        </h2>
                                        <div className="flex flex-wrap gap-2">
                                            {singleJob.requirements.map((req, idx) => (
                                                <span
                                                    key={idx}
                                                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/50 px-3.5 py-1.5 text-xs font-medium"
                                                >
                                                    <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                                                    {req}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Company Spotlight */}
                            {singleJob?.company && (
                                <div className="rounded-3xl border border-border bg-card p-6 sm:p-8">
                                    <div className="flex items-start justify-between gap-4 flex-wrap">
                                        <div className="flex items-center gap-3">
                                            <CompanyLogo
                                                src={singleJob.company.logo}
                                                name={singleJob.company.name}
                                                size="md"
                                            />
                                            <div>
                                                <h2 className="font-serif text-xl font-semibold">
                                                    About {singleJob.company.name}
                                                </h2>
                                                {singleJob.company.location && (
                                                    <p className="text-xs text-muted-foreground">
                                                        HQ: {singleJob.company.location}
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        {singleJob.company.website && (
                                            <a
                                                href={
                                                    singleJob.company.website.startsWith("http")
                                                        ? singleJob.company.website
                                                        : `https://${singleJob.company.website}`
                                                }
                                                target="_blank"
                                                rel="noreferrer"
                                                className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
                                            >
                                                <Globe className="h-3.5 w-3.5" />
                                                Visit Website
                                                <ExternalLink className="h-3 w-3" />
                                            </a>
                                        )}
                                    </div>
                                    <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                                        {singleJob.company.description ||
                                            "A forward-looking team hiring directly through JobPortal."}
                                    </p>
                                </div>
                            )}
                        </div>

                        {/* Right Sticky Action Card */}
                        <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
                            <div className="rounded-3xl border border-border bg-card p-6 space-y-5">
                                <h3 className="font-serif text-lg font-semibold">Role Summary</h3>

                                <div className="space-y-3 text-sm">
                                    <div className="flex items-center justify-between py-2 border-b border-border/60">
                                        <span className="text-muted-foreground flex items-center gap-2">
                                            <Briefcase className="h-4 w-4" />
                                            Experience
                                        </span>
                                        <span className="font-medium">
                                            {singleJob?.experienceLevel === 0
                                                ? "Fresher"
                                                : `${singleJob?.experienceLevel} yrs`}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between py-2 border-b border-border/60">
                                        <span className="text-muted-foreground flex items-center gap-2">
                                            <Users className="h-4 w-4" />
                                            Applicants
                                        </span>
                                        <span className="font-medium">
                                            {singleJob?.applications?.length || 0} applied
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between py-2 border-b border-border/60">
                                        <span className="text-muted-foreground flex items-center gap-2">
                                            <Calendar className="h-4 w-4" />
                                            Posted On
                                        </span>
                                        <span className="font-medium">
                                            {formatDate(singleJob?.createdAt)}
                                        </span>
                                    </div>
                                </div>

                                {!isApplied ? (
                                    <div className="space-y-2.5 pt-2">
                                        <Button
                                            onClick={handleOpenApply}
                                            className="w-full rounded-full h-11 gap-2"
                                        >
                                            <Send className="h-4 w-4" />
                                            Apply for this Role
                                        </Button>
                                        <Button
                                            type="button"
                                            variant="outline"
                                            onClick={() => toggleSave(jobId)}
                                            className="w-full rounded-full gap-2"
                                        >
                                            <Bookmark
                                                className={cn(
                                                    "h-4 w-4",
                                                    saved && "fill-current text-primary"
                                                )}
                                            />
                                            {saved ? "Saved in Bookmarks" : "Save for Later"}
                                        </Button>
                                    </div>
                                ) : (
                                    <div className="space-y-4 pt-2">
                                        <div className="rounded-2xl border border-border bg-secondary/40 p-4 space-y-3">
                                            <div className="flex items-center justify-between">
                                                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                                    Application Status
                                                </span>
                                                <Badge
                                                    variant="outline"
                                                    className={cn(
                                                        "capitalize rounded-full",
                                                        STATUS_STYLES[userApplication?.status] ||
                                                            STATUS_STYLES.pending
                                                    )}
                                                >
                                                    {userApplication?.status || "pending"}
                                                </Badge>
                                            </div>

                                            {/* Status Timeline */}
                                            <div className="space-y-2 text-xs">
                                                <div className="flex items-center gap-2 text-foreground">
                                                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                                                    <span>Submitted on {formatDate(userApplication?.createdAt)}</span>
                                                </div>
                                                <div className="flex items-center gap-2 text-muted-foreground">
                                                    <Clock className="h-3.5 w-3.5 text-amber-600" />
                                                    <span>Recruiter review</span>
                                                </div>
                                                {userApplication?.status === "accepted" && (
                                                    <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300 font-medium">
                                                        <CheckCircle2 className="h-3.5 w-3.5" />
                                                        <span>Application accepted!</span>
                                                    </div>
                                                )}
                                                {userApplication?.status === "rejected" && (
                                                    <div className="flex items-center gap-2 text-rose-600 font-medium">
                                                        <XCircle className="h-3.5 w-3.5" />
                                                        <span>Not selected this round</span>
                                                    </div>
                                                )}
                                            </div>

                                            {userApplication?.coverNote && (
                                                <div className="pt-2 border-t border-border/60">
                                                    <p className="text-[11px] uppercase tracking-wider text-muted-foreground mb-1">
                                                        Your Cover Note
                                                    </p>
                                                    <p className="text-xs text-foreground italic">
                                                        &ldquo;{userApplication.coverNote}&rdquo;
                                                    </p>
                                                </div>
                                            )}
                                        </div>

                                        {userApplication?.status === "pending" && (
                                            <Button
                                                type="button"
                                                variant="outline"
                                                disabled={withdrawing}
                                                onClick={withdrawHandler}
                                                className="w-full rounded-full text-destructive border-destructive/30 hover:bg-destructive/10"
                                            >
                                                {withdrawing ? (
                                                    <>
                                                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                                        Withdrawing...
                                                    </>
                                                ) : (
                                                    "Withdraw Application"
                                                )}
                                            </Button>
                                        )}
                                    </div>
                                )}
                            </div>
                        </aside>
                    </div>
                )}
            </main>

            {/* Enhanced Apply Modal with Cover Note */}
            <Dialog open={applyModalOpen} onOpenChange={setApplyModalOpen}>
                <DialogContent className="sm:max-w-lg rounded-2xl">
                    <DialogHeader>
                        <DialogTitle className="font-serif text-2xl">
                            Apply to {singleJob?.title}
                        </DialogTitle>
                        <DialogDescription>
                            at {singleJob?.company?.name} · {singleJob?.location}
                        </DialogDescription>
                    </DialogHeader>

                    <form onSubmit={applyJobHandler} className="space-y-4 mt-2">
                        <div className="rounded-xl border border-border bg-secondary/40 p-3.5 flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2.5 min-w-0">
                                <FileText className="h-4 w-4 text-primary shrink-0" />
                                <div className="min-w-0">
                                    <p className="text-xs font-medium text-foreground">
                                        {user?.profile?.resume
                                            ? user?.profile?.resumeOriginalName || "Resume attached"
                                            : "No resume uploaded yet"}
                                    </p>
                                    <p className="text-[11px] text-muted-foreground">
                                        {user?.profile?.resume
                                            ? "Will be shared with the recruiter"
                                            : "You can add a PDF resume in your Profile anytime"}
                                    </p>
                                </div>
                            </div>
                            <Link
                                to="/profile"
                                className="text-xs font-medium text-primary hover:underline shrink-0"
                            >
                                {user?.profile?.resume ? "Update" : "Add"}
                            </Link>
                        </div>

                        <div className="space-y-2">
                            <label
                                htmlFor="cover-note"
                                className="text-sm font-medium text-foreground block"
                            >
                                Cover Note <span className="text-muted-foreground font-normal">(optional)</span>
                            </label>
                            <textarea
                                id="cover-note"
                                rows={4}
                                value={coverNote}
                                onChange={(e) => setCoverNote(e.target.value)}
                                placeholder="Share briefly why you're excited about this role or highlight a relevant project..."
                                className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                            />
                        </div>

                        <DialogFooter className="gap-2">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setApplyModalOpen(false)}
                                className="rounded-full"
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                disabled={submitting}
                                className="rounded-full gap-2"
                            >
                                {submitting ? (
                                    <>
                                        <Loader2 className="h-4 w-4 animate-spin" />
                                        Submitting...
                                    </>
                                ) : (
                                    <>
                                        <Send className="h-4 w-4" />
                                        Submit Application
                                    </>
                                )}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            <Footer />
        </div>
    );
};

export default JobDescription;
