import React from "react";
import { Badge } from "./ui/badge";
import { Bookmark, MapPin, ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import CompanyLogo from "./shared/CompanyLogo";
import { daysAgoLabel, formatSalary } from "@/lib/formatters";
import useSaveJob from "@/hooks/useSaveJob";
import { cn } from "@/lib/utils";

const LatestJobCards = ({ job }) => {
    const navigate = useNavigate();
    const { isJobSaved, toggleSave } = useSaveJob();
    const saved = isJobSaved(job?._id);

    return (
        <article
            onClick={() => navigate(`/description/${job._id}`)}
            className="group relative flex flex-col justify-between rounded-2xl border border-border bg-card p-5 cursor-pointer hover:border-primary/45 hover:shadow-md transition-all"
        >
            <div>
                <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                        <CompanyLogo
                            src={job?.company?.logo}
                            name={job?.company?.name}
                            size="md"
                        />
                        <div className="min-w-0">
                            <p className="font-medium text-sm text-foreground truncate">
                                {job?.company?.name || "Partner Company"}
                            </p>
                            <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5 truncate">
                                <MapPin className="h-3 w-3 shrink-0" />
                                {job?.location || "Remote"}
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={(e) => toggleSave(job._id, e)}
                        aria-label={saved ? "Remove bookmark" : "Save job"}
                        className={cn(
                            "rounded-full p-2 border transition-colors shrink-0",
                            saved
                                ? "border-primary/30 bg-primary/10 text-primary"
                                : "border-border bg-background text-muted-foreground hover:text-foreground"
                        )}
                    >
                        <Bookmark className={cn("h-4 w-4", saved && "fill-current")} />
                    </button>
                </div>

                <div className="mt-4">
                    <h3 className="font-serif text-lg font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
                        {job?.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                        {job?.description}
                    </p>
                </div>
            </div>

            <div className="mt-5 pt-4 border-t border-border/70 flex items-center justify-between gap-2 flex-wrap">
                <div className="flex flex-wrap items-center gap-1.5">
                    <Badge variant="secondary" className="font-medium text-xs rounded-full">
                        {job?.jobType}
                    </Badge>
                    <Badge
                        variant="outline"
                        className="font-medium text-xs rounded-full text-primary border-primary/25 bg-primary/5"
                    >
                        {formatSalary(job?.salary)}
                    </Badge>
                    <Badge variant="outline" className="font-normal text-xs rounded-full">
                        {job?.position} {Number(job?.position) === 1 ? "opening" : "openings"}
                    </Badge>
                </div>

                <span className="text-xs text-muted-foreground inline-flex items-center gap-1">
                    {daysAgoLabel(job?.createdAt)}
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-primary" />
                </span>
            </div>
        </article>
    );
};

export default LatestJobCards;
