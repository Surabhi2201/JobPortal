import React, { useState } from "react";
import Navbar from "./shared/Navbar";
import Footer from "./shared/Footer";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { Bookmark, Contact, ExternalLink, FileText, Mail, Pen } from "lucide-react";
import { Badge } from "./ui/badge";
import AppliedJobTable from "./AppliedJobTable";
import UpdateProfileDialog from "./UpdateProfileDialog";
import { useSelector } from "react-redux";
import useGetAppliedJobs from "@/hooks/useGetAppliedJobs";
import { getInitials } from "@/lib/formatters";
import { Link } from "react-router-dom";

const Profile = () => {
    useGetAppliedJobs();
    const [open, setOpen] = useState(false);
    const { user } = useSelector((store) => store.auth);
    const { allAppliedJobs } = useSelector((store) => store.job);

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Navbar />
            <main className="flex-1 mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
                {/* Profile Card */}
                <section className="rounded-3xl border border-border bg-card p-6 sm:p-8">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div className="flex items-center gap-4">
                            <Avatar className="h-20 w-20 border border-border">
                                <AvatarImage
                                    src={user?.profile?.profilePhoto}
                                    alt={user?.fullname}
                                />
                                <AvatarFallback className="bg-primary/15 text-primary text-xl font-serif font-semibold">
                                    {getInitials(user?.fullname)}
                                </AvatarFallback>
                            </Avatar>
                            <div>
                                <h1 className="font-serif text-2xl sm:text-3xl font-semibold">
                                    {user?.fullname}
                                </h1>
                                <p className="text-sm text-muted-foreground mt-1">
                                    {user?.profile?.bio || "Add a short bio to introduce yourself"}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-2 self-start">
                            <Link to="/saved">
                                <Button variant="outline" size="sm" className="rounded-full gap-1.5">
                                    <Bookmark className="h-3.5 w-3.5" />
                                    Saved ({user?.savedJobs?.length || 0})
                                </Button>
                            </Link>
                            <Button
                                onClick={() => setOpen(true)}
                                size="sm"
                                className="rounded-full gap-1.5"
                            >
                                <Pen className="h-3.5 w-3.5" />
                                Edit Profile
                            </Button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 pt-6 border-t border-border/70 text-sm">
                        <div className="flex items-center gap-2.5 text-muted-foreground">
                            <Mail className="h-4 w-4 text-primary shrink-0" />
                            <span className="truncate">{user?.email}</span>
                        </div>
                        <div className="flex items-center gap-2.5 text-muted-foreground">
                            <Contact className="h-4 w-4 text-primary shrink-0" />
                            <span>{user?.phoneNumber}</span>
                        </div>
                        <div className="flex items-center gap-2.5">
                            <FileText className="h-4 w-4 text-primary shrink-0" />
                            {user?.profile?.resume ? (
                                <a
                                    target="_blank"
                                    rel="noreferrer"
                                    href={user.profile.resume}
                                    className="text-primary font-medium hover:underline inline-flex items-center gap-1 truncate"
                                >
                                    {user.profile.resumeOriginalName || "View Resume"}
                                    <ExternalLink className="h-3 w-3 shrink-0" />
                                </a>
                            ) : (
                                <span className="text-muted-foreground">No resume uploaded</span>
                            )}
                        </div>
                    </div>

                    <div className="mt-6">
                        <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2.5">
                            Skills
                        </h2>
                        <div className="flex flex-wrap gap-2">
                            {user?.profile?.skills?.length > 0 ? (
                                user.profile.skills.map((item, idx) => (
                                    <Badge
                                        key={idx}
                                        variant="secondary"
                                        className="rounded-full px-3 py-1 font-medium"
                                    >
                                        {item}
                                    </Badge>
                                ))
                            ) : (
                                <span className="text-sm text-muted-foreground">
                                    No skills listed yet — click Edit Profile to add yours.
                                </span>
                            )}
                        </div>
                    </div>
                </section>

                {/* Applications Card */}
                <section className="rounded-3xl border border-border bg-card p-6 sm:p-8">
                    <div className="flex items-center justify-between mb-5">
                        <div>
                            <h2 className="font-serif text-2xl font-semibold">
                                Applied Roles ({allAppliedJobs?.length || 0})
                            </h2>
                            <p className="text-sm text-muted-foreground mt-0.5">
                                Track decisions and manage pending applications
                            </p>
                        </div>
                    </div>
                    <AppliedJobTable />
                </section>
            </main>

            <UpdateProfileDialog open={open} setOpen={setOpen} />
            <Footer />
        </div>
    );
};

export default Profile;
