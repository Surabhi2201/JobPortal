import React, { useEffect, useState } from "react";
import Navbar from "./shared/Navbar";
import Footer from "./shared/Footer";
import Job from "./Job";
import { useDispatch, useSelector } from "react-redux";
import { setSearchedQuery } from "@/redux/jobSlice";
import useGetAllJobs from "@/hooks/useGetAllJobs";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Search, X } from "lucide-react";

const Browse = () => {
    const dispatch = useDispatch();
    const { allJobs, searchedQuery } = useSelector((store) => store.job);
    const [searchText, setSearchText] = useState(searchedQuery || "");
    const { loading } = useGetAllJobs(searchedQuery);

    useEffect(() => {
        return () => {
            dispatch(setSearchedQuery(""));
        };
    }, [dispatch]);

    const handleSearch = (e) => {
        e.preventDefault();
        dispatch(setSearchedQuery(searchText.trim()));
    };

    const handleClear = () => {
        setSearchText("");
        dispatch(setSearchedQuery(""));
    };

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Navbar />
            <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-border">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                            Directory
                        </p>
                        <h1 className="font-serif text-3xl sm:text-4xl font-semibold mt-1">
                            Browse Listings ({allJobs?.length || 0})
                        </h1>
                    </div>

                    <form
                        onSubmit={handleSearch}
                        className="flex items-center gap-2 w-full md:w-96"
                    >
                        <div className="relative flex-1">
                            <Search className="h-4 w-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                            <Input
                                value={searchText}
                                onChange={(e) => setSearchText(e.target.value)}
                                placeholder="Search title, skill, location..."
                                className="pl-9 pr-8 rounded-full bg-card"
                            />
                            {searchText && (
                                <button
                                    type="button"
                                    onClick={handleClear}
                                    aria-label="Clear search"
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                >
                                    <X className="h-3.5 w-3.5" />
                                </button>
                            )}
                        </div>
                        <Button type="submit" className="rounded-full px-5">
                            Search
                        </Button>
                    </form>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">
                        {[1, 2, 3, 4, 5, 6].map((n) => (
                            <div
                                key={n}
                                className="h-60 rounded-2xl border border-border bg-card/60 animate-pulse"
                            />
                        ))}
                    </div>
                ) : !allJobs || allJobs.length === 0 ? (
                    <div className="mt-12 rounded-2xl border border-dashed border-border bg-card/50 py-16 px-6 text-center">
                        <h3 className="font-serif text-xl font-semibold">
                            No roles match &ldquo;{searchedQuery}&rdquo;
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1">
                            Try clearing your query to inspect all available openings.
                        </p>
                        {searchedQuery && (
                            <Button onClick={handleClear} variant="outline" className="mt-4 rounded-full">
                                Show all jobs
                            </Button>
                        )}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">
                        {allJobs.map((job) => (
                            <Job key={job._id} job={job} />
                        ))}
                    </div>
                )}
            </main>
            <Footer />
        </div>
    );
};

export default Browse;
