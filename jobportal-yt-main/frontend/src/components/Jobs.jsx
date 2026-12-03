import React, { useEffect, useMemo, useState } from "react";
import Navbar from "./shared/Navbar";
import Footer from "./shared/Footer";
import FilterCard from "./FilterCard";
import Job from "./Job";
import useGetAllJobs from "@/hooks/useGetAllJobs";
import { useDispatch, useSelector } from "react-redux";
import { setSearchedQuery } from "@/redux/jobSlice";
import { Button } from "./ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "./ui/select";
import {
    Briefcase,
    ChevronLeft,
    ChevronRight,
    SlidersHorizontal,
    X,
} from "lucide-react";

const PAGE_SIZE = 9;

const INITIAL_FILTERS = {
    keyword: "",
    location: "All",
    jobType: "All",
    salary: "all",
    experience: "all",
};

const Jobs = () => {
    const { loading } = useGetAllJobs();
    const { allJobs, searchedQuery } = useSelector((store) => store.job);
    const dispatch = useDispatch();

    const [filters, setFilters] = useState({
        ...INITIAL_FILTERS,
        keyword: searchedQuery || "",
    });
    const [sortBy, setSortBy] = useState("newest");
    const [page, setPage] = useState(1);
    const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

    useEffect(() => {
        if (searchedQuery) {
            setFilters((prev) => ({ ...prev, keyword: searchedQuery }));
        }
    }, [searchedQuery]);

    const handleFiltersChange = (nextFilters) => {
        setFilters(nextFilters);
        setPage(1);
    };

    const handleResetFilters = () => {
        setFilters(INITIAL_FILTERS);
        dispatch(setSearchedQuery(""));
        setPage(1);
    };

    const filteredJobs = useMemo(() => {
        const kw = filters.keyword.trim().toLowerCase();

        const list = (allJobs || []).filter((job) => {
            if (kw) {
                const haystack = [
                    job.title,
                    job.description,
                    job.location,
                    job.company?.name,
                    ...(job.requirements || []),
                ]
                    .filter(Boolean)
                    .join(" ")
                    .toLowerCase();
                if (!haystack.includes(kw)) return false;
            }

            if (filters.location !== "All") {
                const jobLoc = (job.location || "").toLowerCase();
                if (!jobLoc.includes(filters.location.toLowerCase())) return false;
            }

            if (filters.jobType !== "All") {
                const jt = (job.jobType || "").toLowerCase();
                if (!jt.includes(filters.jobType.toLowerCase())) return false;
            }

            if (filters.salary !== "all") {
                const sal = Number(job.salary || 0);
                if (filters.salary === "0-6" && !(sal >= 0 && sal <= 6)) return false;
                if (filters.salary === "6-15" && !(sal > 6 && sal <= 15)) return false;
                if (filters.salary === "15-30" && !(sal > 15 && sal <= 30)) return false;
                if (filters.salary === "30+" && !(sal > 30)) return false;
            }

            if (filters.experience !== "all") {
                const exp = Number(job.experienceLevel ?? 0);
                if (filters.experience === "0" && exp !== 0) return false;
                if (filters.experience === "1-3" && !(exp >= 1 && exp <= 3)) return false;
                if (filters.experience === "3-5" && !(exp > 3 && exp <= 5)) return false;
                if (filters.experience === "5+" && !(exp > 5)) return false;
            }

            return true;
        });

        const sorted = [...list];
        if (sortBy === "salary_desc") {
            sorted.sort((a, b) => Number(b.salary || 0) - Number(a.salary || 0));
        } else if (sortBy === "salary_asc") {
            sorted.sort((a, b) => Number(a.salary || 0) - Number(b.salary || 0));
        } else if (sortBy === "applicants_desc") {
            sorted.sort(
                (a, b) => (b.applications?.length || 0) - (a.applications?.length || 0)
            );
        } else {
            sorted.sort(
                (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
            );
        }

        return sorted;
    }, [allJobs, filters, sortBy]);

    const totalPages = Math.max(1, Math.ceil(filteredJobs.length / PAGE_SIZE));
    const currentPage = Math.min(page, totalPages);
    const paginatedJobs = filteredJobs.slice(
        (currentPage - 1) * PAGE_SIZE,
        currentPage * PAGE_SIZE
    );

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Navbar />
            <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
                {/* Page Header */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-border">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                            Opportunities
                        </p>
                        <h1 className="font-serif text-3xl sm:text-4xl font-semibold mt-1">
                            Explore Open Roles
                        </h1>
                    </div>

                    <div className="flex items-center gap-3">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => setMobileFiltersOpen((prev) => !prev)}
                            className="lg:hidden rounded-full gap-2"
                        >
                            <SlidersHorizontal className="h-4 w-4" />
                            Filters
                        </Button>

                        <Select
                            value={sortBy}
                            onValueChange={(val) => {
                                setSortBy(val);
                                setPage(1);
                            }}
                        >
                            <SelectTrigger className="w-[180px] rounded-full bg-card">
                                <SelectValue placeholder="Sort by" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="newest">Newest First</SelectItem>
                                <SelectItem value="salary_desc">Salary: High to Low</SelectItem>
                                <SelectItem value="salary_asc">Salary: Low to High</SelectItem>
                                <SelectItem value="applicants_desc">Most Applied</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                {/* Mobile Filter Drawer */}
                {mobileFiltersOpen && (
                    <div className="lg:hidden mt-5">
                        <div className="flex justify-end mb-2">
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setMobileFiltersOpen(false)}
                                className="gap-1"
                            >
                                <X className="h-4 w-4" />
                                Close filters
                            </Button>
                        </div>
                        <FilterCard
                            filters={filters}
                            onChange={handleFiltersChange}
                            onReset={handleResetFilters}
                        />
                    </div>
                )}

                <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Desktop Sidebar */}
                    <div className="hidden lg:block lg:col-span-3 sticky top-24">
                        <FilterCard
                            filters={filters}
                            onChange={handleFiltersChange}
                            onReset={handleResetFilters}
                        />
                    </div>

                    {/* Results Grid */}
                    <div className="lg:col-span-9">
                        <div className="flex items-center justify-between mb-4 text-sm text-muted-foreground">
                            <span>
                                Showing <strong className="text-foreground">{filteredJobs.length}</strong>{" "}
                                {filteredJobs.length === 1 ? "position" : "positions"}
                            </span>
                            {totalPages > 1 && (
                                <span>
                                    Page {currentPage} of {totalPages}
                                </span>
                            )}
                        </div>

                        {loading ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                                {[1, 2, 3, 4, 5, 6].map((n) => (
                                    <div
                                        key={n}
                                        className="h-64 rounded-2xl border border-border bg-card/60 animate-pulse"
                                    />
                                ))}
                            </div>
                        ) : paginatedJobs.length === 0 ? (
                            <div className="rounded-2xl border border-dashed border-border bg-card/50 py-16 px-6 text-center">
                                <div className="mx-auto h-12 w-12 rounded-full bg-secondary flex items-center justify-center mb-3">
                                    <Briefcase className="h-5 w-5 text-muted-foreground" />
                                </div>
                                <h3 className="font-serif text-xl font-semibold">
                                    No matching roles found
                                </h3>
                                <p className="text-sm text-muted-foreground mt-1 max-w-md mx-auto">
                                    Try broadening your salary range, location, or keyword search.
                                </p>
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={handleResetFilters}
                                    className="mt-5 rounded-full"
                                >
                                    Clear all filters
                                </Button>
                            </div>
                        ) : (
                            <>
                                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                                    {paginatedJobs.map((job) => (
                                        <Job key={job._id} job={job} />
                                    ))}
                                </div>

                                {totalPages > 1 && (
                                    <div className="mt-10 flex items-center justify-center gap-2">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            disabled={currentPage === 1}
                                            onClick={() => setPage((p) => Math.max(1, p - 1))}
                                            className="rounded-full gap-1"
                                        >
                                            <ChevronLeft className="h-4 w-4" />
                                            Prev
                                        </Button>

                                        {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
                                            (pageNum) => (
                                                <Button
                                                    key={pageNum}
                                                    size="sm"
                                                    variant={
                                                        pageNum === currentPage ? "default" : "outline"
                                                    }
                                                    onClick={() => setPage(pageNum)}
                                                    className="rounded-full w-9 h-9 p-0"
                                                >
                                                    {pageNum}
                                                </Button>
                                            )
                                        )}

                                        <Button
                                            variant="outline"
                                            size="sm"
                                            disabled={currentPage === totalPages}
                                            onClick={() =>
                                                setPage((p) => Math.min(totalPages, p + 1))
                                            }
                                            className="rounded-full gap-1"
                                        >
                                            Next
                                            <ChevronRight className="h-4 w-4" />
                                        </Button>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default Jobs;
