import React from "react";
import Navbar from "./shared/Navbar";
import Footer from "./shared/Footer";
import Job from "./Job";
import useGetSavedJobs from "@/hooks/useGetSavedJobs";
import { useSelector } from "react-redux";
import { Bookmark } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "./ui/button";

const SavedJobs = () => {
    const { loading } = useGetSavedJobs();
    const { savedJobs } = useSelector((store) => store.job);

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Navbar />
            <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
                <div className="pb-6 border-b border-border flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                            Bookmarks
                        </p>
                        <h1 className="font-serif text-3xl sm:text-4xl font-semibold mt-1">
                            Saved Roles ({savedJobs?.length || 0})
                        </h1>
                    </div>
                    <Link to="/jobs">
                        <Button variant="outline" className="rounded-full">
                            Explore More Roles
                        </Button>
                    </Link>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">
                        {[1, 2, 3].map((n) => (
                            <div
                                key={n}
                                className="h-60 rounded-2xl border border-border bg-card/60 animate-pulse"
                            />
                        ))}
                    </div>
                ) : !savedJobs || savedJobs.length === 0 ? (
                    <div className="mt-12 rounded-2xl border border-dashed border-border bg-card/50 py-16 px-6 text-center">
                        <div className="mx-auto h-12 w-12 rounded-full bg-secondary flex items-center justify-center mb-3">
                            <Bookmark className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <h3 className="font-serif text-xl font-semibold">
                            No saved jobs yet
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1 max-w-md mx-auto">
                            Tap the bookmark icon on any role to keep a shortlist of
                            opportunities you want to revisit.
                        </p>
                        <Link to="/jobs">
                            <Button className="mt-5 rounded-full">Browse Open Roles</Button>
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">
                        {savedJobs.map((job) => (
                            <Job key={job._id} job={job} />
                        ))}
                    </div>
                )}
            </main>
            <Footer />
        </div>
    );
};

export default SavedJobs;
