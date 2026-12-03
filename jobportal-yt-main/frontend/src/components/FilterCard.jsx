import React from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

const LOCATION_OPTIONS = [
    "All",
    "Remote",
    "Delhi NCR",
    "Bangalore",
    "Hyderabad",
    "Pune",
    "Mumbai",
];

const JOB_TYPE_OPTIONS = [
    "All",
    "Full Time",
    "Part Time",
    "Remote",
    "Internship",
    "Contract",
];

const SALARY_RANGES = [
    { label: "Any Salary", value: "all" },
    { label: "0 – 6 LPA", value: "0-6" },
    { label: "6 – 15 LPA", value: "6-15" },
    { label: "15 – 30 LPA", value: "15-30" },
    { label: "30+ LPA", value: "30+" },
];

const EXPERIENCE_RANGES = [
    { label: "Any Experience", value: "all" },
    { label: "Fresher (0 yrs)", value: "0" },
    { label: "1 – 3 years", value: "1-3" },
    { label: "3 – 5 years", value: "3-5" },
    { label: "5+ years", value: "5+" },
];

const FilterCard = ({ filters, onChange, onReset }) => {
    const updateField = (key, value) => {
        onChange({ ...filters, [key]: value });
    };

    const hasActiveFilters =
        filters.keyword ||
        filters.location !== "All" ||
        filters.jobType !== "All" ||
        filters.salary !== "all" ||
        filters.experience !== "all";

    return (
        <aside className="rounded-2xl border border-border bg-card p-5 space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="font-serif text-lg font-semibold">Refine Search</h2>
                {hasActiveFilters && (
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={onReset}
                        className="h-8 px-2.5 text-xs text-primary hover:text-primary gap-1"
                    >
                        <RotateCcw className="h-3 w-3" />
                        Reset
                    </Button>
                )}
            </div>

            {/* Keyword */}
            <div className="space-y-2">
                <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Role or Skill
                </Label>
                <Input
                    type="text"
                    value={filters.keyword}
                    onChange={(e) => updateField("keyword", e.target.value)}
                    placeholder="e.g. React, Product, Python..."
                    className="rounded-xl bg-background"
                />
            </div>

            {/* Location */}
            <div className="space-y-2.5">
                <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Location
                </Label>
                <div className="flex flex-wrap gap-1.5">
                    {LOCATION_OPTIONS.map((loc) => (
                        <button
                            key={loc}
                            type="button"
                            onClick={() => updateField("location", loc)}
                            className={cn(
                                "px-3 py-1 rounded-full text-xs font-medium border transition-colors",
                                filters.location === loc
                                    ? "border-primary bg-primary text-primary-foreground"
                                    : "border-border bg-background text-muted-foreground hover:text-foreground"
                            )}
                        >
                            {loc}
                        </button>
                    ))}
                </div>
            </div>

            {/* Job Type */}
            <div className="space-y-2.5">
                <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Work Type
                </Label>
                <div className="flex flex-wrap gap-1.5">
                    {JOB_TYPE_OPTIONS.map((type) => (
                        <button
                            key={type}
                            type="button"
                            onClick={() => updateField("jobType", type)}
                            className={cn(
                                "px-3 py-1 rounded-full text-xs font-medium border transition-colors",
                                filters.jobType === type
                                    ? "border-primary bg-primary text-primary-foreground"
                                    : "border-border bg-background text-muted-foreground hover:text-foreground"
                            )}
                        >
                            {type}
                        </button>
                    ))}
                </div>
            </div>

            {/* Salary Range */}
            <div className="space-y-2">
                <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Compensation
                </Label>
                <div className="space-y-1.5">
                    {SALARY_RANGES.map((range) => (
                        <label
                            key={range.value}
                            className="flex items-center gap-2.5 text-sm cursor-pointer py-1"
                        >
                            <input
                                type="radio"
                                name="salary-filter"
                                checked={filters.salary === range.value}
                                onChange={() => updateField("salary", range.value)}
                                className="accent-[#C85A32] h-4 w-4"
                            />
                            <span
                                className={cn(
                                    filters.salary === range.value
                                        ? "font-medium text-foreground"
                                        : "text-muted-foreground"
                                )}
                            >
                                {range.label}
                            </span>
                        </label>
                    ))}
                </div>
            </div>

            {/* Experience Level */}
            <div className="space-y-2">
                <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Experience
                </Label>
                <div className="space-y-1.5">
                    {EXPERIENCE_RANGES.map((exp) => (
                        <label
                            key={exp.value}
                            className="flex items-center gap-2.5 text-sm cursor-pointer py-1"
                        >
                            <input
                                type="radio"
                                name="exp-filter"
                                checked={filters.experience === exp.value}
                                onChange={() => updateField("experience", exp.value)}
                                className="accent-[#C85A32] h-4 w-4"
                            />
                            <span
                                className={cn(
                                    filters.experience === exp.value
                                        ? "font-medium text-foreground"
                                        : "text-muted-foreground"
                                )}
                            >
                                {exp.label}
                            </span>
                        </label>
                    ))}
                </div>
            </div>
        </aside>
    );
};

export default FilterCard;
