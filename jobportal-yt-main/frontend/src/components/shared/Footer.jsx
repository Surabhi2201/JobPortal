import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import BrandMark from "./BrandMark";

const Footer = () => {
    return (
        <footer className="border-t border-border bg-card/60 mt-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                    <div className="md:col-span-5 space-y-3">
                        <Link to="/" className="inline-flex items-center gap-2.5">
                            <BrandMark className="h-7 w-7" />
                            <span className="font-serif text-2xl font-bold tracking-tight">
                                JobPortal<span className="text-primary">.</span>
                            </span>
                        </Link>
                        <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
                            A curated career platform connecting thoughtful builders, designers,
                            and engineers with companies doing meaningful work.
                        </p>
                    </div>

                    <div className="md:col-span-3 space-y-3">
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                            For Candidates
                        </h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link to="/jobs" className="hover:text-primary transition-colors">
                                    Explore Open Roles
                                </Link>
                            </li>
                            <li>
                                <Link to="/browse" className="hover:text-primary transition-colors">
                                    Browse All Listings
                                </Link>
                            </li>
                            <li>
                                <Link to="/saved" className="hover:text-primary transition-colors">
                                    Saved Bookmarks
                                </Link>
                            </li>
                            <li>
                                <Link to="/profile" className="hover:text-primary transition-colors">
                                    Candidate Profile
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div className="md:col-span-4 space-y-3">
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                            For Hiring Teams
                        </h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link
                                    to="/signup"
                                    className="inline-flex items-center gap-1 hover:text-primary transition-colors"
                                >
                                    Create a Recruiter Account
                                    <ArrowUpRight className="h-3.5 w-3.5" />
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/admin/dashboard"
                                    className="hover:text-primary transition-colors"
                                >
                                    Recruiter Analytics
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/admin/companies"
                                    className="hover:text-primary transition-colors"
                                >
                                    Manage Companies
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/admin/jobs/create"
                                    className="hover:text-primary transition-colors"
                                >
                                    Post a Position
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
                    <p>© {new Date().getFullYear()} JobPortal. Crafted with care.</p>
                    <p>Built on the MERN Stack</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
