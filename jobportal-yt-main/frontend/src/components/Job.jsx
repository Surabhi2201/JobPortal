import React from "react";
import { Button } from "./ui/button";
import { Bookmark, Briefcase, Clock, MapPin } from "lucide-react";
import { Badge } from "./ui/badge";
import { useNavigate } from "react-router-dom";
import CompanyLogo from "./shared/CompanyLogo";
import { daysAgoLabel, formatSalary } from "@/lib/formatters";
import useSaveJob from "@/hooks/useSaveJob";
import { cn } from "@/lib/utils";

const Job = ({ job }) => {
    const navigate = useNavigate();
    const { isJobSaved, toggleSave, savingId } = useSaveJob();
    const saved = isJobSaved(job?._id);

    return (
        <article
            onClick={() => navigate(`/description/${job?._id}`)}
            className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-5 cursor-pointer hover:border-primary/45 hover:shadow-md transition-all"
        >
            <div>
                <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground mb-3">
                    <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {daysAgoLabel(job?.createdAt)}
                    </span>
                    <button
                        type="button"
                        disabled={savingId === job?._id}
                        onClick={(e) => toggleSave(job?._id, e)}
                        aria-label={saved ? "Remove from saved jobs" : "Save job"}
                        className={cn(
                            "rounded-full p-1.5 border transition-colors",
                            saved
                                ? "border-primary/30 bg-primary/10 text-primary"
                                : "border-border bg-background text-muted-foreground hover:text-foreground"
                        )}
                    >
                        <Bookmark className={cn("h-4 w-4", saved && "fill-current")} />
                    </button>
                </div>

                <div className="flex items-center gap-3">
                    <CompanyLogo
                        src={job?.company?.logo}
                        name={job?.company?.name}
                        size="md"
                    />
                    <div className="min-w-0">
                        <h3 className="font-medium text-sm text-foreground truncate">
                            {job?.company?.name || "Partner Company"}
                        </h3>
                        <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5 truncate">
                            <MapPin className="h-3 w-3 shrink-0" />
                            {job?.location || "Remote"}
                        </p>
                    </div>
                </div>

                <div className="mt-4">
                    <h2 className="font-serif text-lg font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
                        {job?.title}
                    </h2>
                    <p className="text-sm text-muted-foreground mt-1.5 line-clamp-2 leading-relaxed">
                        {job?.description}
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 mt-4">
                    <Badge variant="secondary" className="rounded-full text-xs font-medium">
                        {job?.jobType}
                    </Badge>
                    <Badge
                        variant="outline"
                        className="rounded-full text-xs font-medium text-primary border-primary/25 bg-primary/5"
                    >
                        {formatSalary(job?.salary)}
                    </Badge>
                    <Badge variant="outline" className="rounded-full text-xs font-normal">
                        <Briefcase className="h-3 w-3 mr-1" />
                        {job?.experienceLevel === 0
                            ? "Fresher"
                            : `${job?.experienceLevel}+ yrs`}
                    </Badge>
                </div>
            </div>

            <div className="flex items-center gap-2 mt-5 pt-4 border-t border-border/70">
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/description/${job?._id}`);
                    }}
                    className="flex-1 rounded-full"
                >
                    View Details
                </Button>
                <Button
                    type="button"
                    size="sm"
                    variant={saved ? "secondary" : "default"}
                    onClick={(e) => toggleSave(job?._id, e)}
                    className="rounded-full px-4"
                >
                    {saved ? "Saved" : "Save"}
                </Button>
            </div>
        </article>
    );
};

export default Job;
