import React from "react";
import LatestJobCards from "./LatestJobCards";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import { ArrowRight, Briefcase } from "lucide-react";

const LatestJobs = ({ loading = false }) => {
    const { allJobs } = useSelector((store) => store.job);

    return (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                        Fresh Listings
                    </p>
                    <h2 className="font-serif text-2xl sm:text-4xl font-semibold mt-1">
                        Latest &amp; Top Openings
                    </h2>
                </div>
                <Link to="/jobs">
                    <Button variant="outline" className="rounded-full gap-2">
                        See all {allJobs?.length || 0} roles
                        <ArrowRight className="h-4 w-4" />
                    </Button>
                </Link>
            </div>

            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                        <div
                            key={n}
                            className="h-56 rounded-2xl border border-border bg-card/60 animate-pulse p-5"
                        />
                    ))}
                </div>
            ) : !allJobs || allJobs.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-border bg-card/50 py-16 px-6 text-center">
                    <div className="mx-auto h-12 w-12 rounded-full bg-secondary flex items-center justify-center mb-3">
                        <Briefcase className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <h3 className="font-serif text-xl font-semibold">No openings posted yet</h3>
                    <p className="text-sm text-muted-foreground mt-1 max-w-md mx-auto">
                        Check back soon or create a recruiter account to publish the first
                        opportunity.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {allJobs.slice(0, 6).map((job) => (
                        <LatestJobCards key={job._id} job={job} />
                    ))}
                </div>
            )}
        </section>
    );
};

export default LatestJobs;
