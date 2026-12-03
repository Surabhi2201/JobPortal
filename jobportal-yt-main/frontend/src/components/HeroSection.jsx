import React, { useState } from "react";
import { Button } from "./ui/button";
import { ArrowRight, Search, Sparkles } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { setSearchedQuery } from "@/redux/jobSlice";
import { useNavigate } from "react-router-dom";

const POPULAR_SEARCHES = [
    "Frontend Developer",
    "Backend Engineer",
    "Product Designer",
    "Full Stack",
    "Data Analyst",
];

const HeroSection = () => {
    const [query, setQuery] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { allJobs } = useSelector((store) => store.job);

    const searchJobHandler = (customQuery) => {
        const value = typeof customQuery === "string" ? customQuery : query;
        dispatch(setSearchedQuery(value.trim()));
        navigate("/jobs");
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        searchJobHandler();
    };

    return (
        <section className="relative overflow-hidden border-b border-border/60">
            {/* Subtle warm radial glow */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
            />

            <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pt-14 pb-16 sm:pt-20 sm:pb-24 text-center">
                <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium text-muted-foreground shadow-sm mb-6">
                    <Sparkles className="h-3.5 w-3.5 text-primary" />
                    <span>Curated opportunities for builders &amp; teams</span>
                </div>

                <h1 className="font-serif text-4xl sm:text-6xl lg:text-[4rem] font-semibold tracking-tight leading-[1.08] text-foreground">
                    Find work that{" "}
                    <span className="italic font-medium text-primary">shapes</span>{" "}
                    your craft.
                </h1>

                <p className="mt-5 mx-auto max-w-2xl text-base sm:text-lg text-muted-foreground leading-relaxed">
                    Discover transparent roles across engineering, design, and product.
                    Save opportunities you love, apply with a personal note, and track
                    every step in one calm workspace.
                </p>

                {/* Search Form */}
                <form
                    onSubmit={handleSubmit}
                    className="mt-9 mx-auto max-w-2xl flex flex-col sm:flex-row items-stretch sm:items-center gap-2 rounded-2xl sm:rounded-full border border-border bg-card p-2 shadow-sm focus-within:ring-2 focus-within:ring-primary/30 transition-shadow"
                >
                    <div className="flex flex-1 items-center gap-3 px-3">
                        <Search className="h-4 w-4 text-muted-foreground shrink-0" />
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search by role, skill, or location..."
                            className="w-full bg-transparent py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                        />
                    </div>
                    <Button
                        type="submit"
                        className="rounded-xl sm:rounded-full px-6 py-2.5 gap-2 shrink-0"
                    >
                        Explore Roles
                        <ArrowRight className="h-4 w-4" />
                    </Button>
                </form>

                {/* Quick search chips */}
                <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs">
                    <span className="text-muted-foreground mr-1">Popular:</span>
                    {POPULAR_SEARCHES.map((term) => (
                        <button
                            key={term}
                            type="button"
                            onClick={() => searchJobHandler(term)}
                            className="rounded-full border border-border bg-card/80 px-3 py-1 text-muted-foreground hover:border-primary/40 hover:text-primary transition-colors"
                        >
                            {term}
                        </button>
                    ))}
                </div>

                {/* Editorial stats strip */}
                <div className="mt-12 grid grid-cols-3 gap-4 max-w-xl mx-auto pt-8 border-t border-border/70">
                    <div>
                        <p className="font-serif text-2xl sm:text-3xl font-semibold text-foreground">
                            {allJobs?.length || 0}+
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">Active Openings</p>
                    </div>
                    <div>
                        <p className="font-serif text-2xl sm:text-3xl font-semibold text-foreground">
                            Direct
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">Recruiter Review</p>
                    </div>
                    <div>
                        <p className="font-serif text-2xl sm:text-3xl font-semibold text-foreground">
                            1-Click
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">Status Tracking</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
