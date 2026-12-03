import React, { useMemo, useState } from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "../ui/table";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "../ui/dialog";
import {
    ExternalLink,
    MessageSquareText,
    MoreHorizontal,
    Search,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import axios from "axios";
import { APPLICATION_API_END_POINT } from "@/utils/constant";
import { setAllApplicants } from "@/redux/applicationSlice";
import { formatDate, STATUS_STYLES } from "@/lib/formatters";
import { cn } from "@/lib/utils";

const STATUS_OPTIONS = ["accepted", "rejected", "pending"];
const FILTER_TABS = ["all", "pending", "accepted", "rejected"];

const ApplicantsTable = () => {
    const { applicants } = useSelector((store) => store.application);
    const dispatch = useDispatch();

    const [searchText, setSearchText] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [noteDialog, setNoteDialog] = useState(null);

    const filteredApps = useMemo(() => {
        const list = applicants?.applications || [];
        return list.filter((item) => {
            if (statusFilter !== "all" && item.status !== statusFilter) return false;
            if (searchText.trim()) {
                const kw = searchText.toLowerCase();
                const name = item?.applicant?.fullname?.toLowerCase() || "";
                const email = item?.applicant?.email?.toLowerCase() || "";
                if (!name.includes(kw) && !email.includes(kw)) return false;
            }
            return true;
        });
    }, [applicants, searchText, statusFilter]);

    const statusHandler = async (status, applicationId) => {
        try {
            const res = await axios.post(
                `${APPLICATION_API_END_POINT}/status/${applicationId}/update`,
                { status },
                { withCredentials: true }
            );
            if (res.data.success) {
                const updatedApplications = (applicants?.applications || []).map(
                    (item) =>
                        item._id === applicationId ? { ...item, status } : item
                );
                dispatch(
                    setAllApplicants({
                        ...applicants,
                        applications: updatedApplications,
                    })
                );
                toast.success(res.data.message);
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || "Failed to update status.");
        }
    };

    return (
        <div className="space-y-4">
            {/* Search + Status Filter Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="relative max-w-xs w-full">
                    <Search className="h-4 w-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <Input
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                        placeholder="Search by candidate name or email..."
                        className="pl-10 rounded-full bg-card"
                    />
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                    {FILTER_TABS.map((tab) => (
                        <button
                            key={tab}
                            type="button"
                            onClick={() => setStatusFilter(tab)}
                            className={cn(
                                "px-3.5 py-1.5 rounded-full text-xs font-medium capitalize border transition-colors",
                                statusFilter === tab
                                    ? "border-primary bg-primary text-primary-foreground"
                                    : "border-border bg-card text-muted-foreground hover:text-foreground"
                            )}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </div>

            {filteredApps.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-border bg-card/50 p-12 text-center">
                    <p className="text-sm text-muted-foreground">
                        No applicants match your current filter.
                    </p>
                </div>
            ) : (
                <div className="rounded-2xl border border-border bg-card overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableRow className="bg-secondary/40">
                                <TableHead>Candidate</TableHead>
                                <TableHead>Contact</TableHead>
                                <TableHead>Resume</TableHead>
                                <TableHead>Cover Note</TableHead>
                                <TableHead>Applied</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Decision</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredApps.map((item) => (
                                <TableRow key={item._id}>
                                    <TableCell>
                                        <div>
                                            <p className="font-medium">
                                                {item?.applicant?.fullname}
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                {item?.applicant?.email}
                                            </p>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-sm text-muted-foreground">
                                        {item?.applicant?.phoneNumber || "—"}
                                    </TableCell>
                                    <TableCell>
                                        {item?.applicant?.profile?.resume ? (
                                            <a
                                                className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                                                href={item.applicant.profile.resume}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                {item.applicant.profile.resumeOriginalName ||
                                                    "View PDF"}
                                                <ExternalLink className="h-3 w-3" />
                                            </a>
                                        ) : (
                                            <span className="text-xs text-muted-foreground">
                                                None
                                            </span>
                                        )}
                                    </TableCell>
                                    <TableCell>
                                        {item?.coverNote ? (
                                            <button
                                                type="button"
                                                onClick={() => setNoteDialog(item)}
                                                className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
                                            >
                                                <MessageSquareText className="h-3.5 w-3.5" />
                                                Read note
                                            </button>
                                        ) : (
                                            <span className="text-xs text-muted-foreground">
                                                —
                                            </span>
                                        )}
                                    </TableCell>
                                    <TableCell className="text-sm text-muted-foreground">
                                        {formatDate(item?.createdAt)}
                                    </TableCell>
                                    <TableCell>
                                        <Badge
                                            variant="outline"
                                            className={cn(
                                                "capitalize rounded-full",
                                                STATUS_STYLES[item.status] ||
                                                    STATUS_STYLES.pending
                                            )}
                                        >
                                            {item.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Popover>
                                            <PopoverTrigger asChild>
                                                <button
                                                    type="button"
                                                    aria-label="Update candidate status"
                                                    className="p-2 rounded-full hover:bg-secondary transition-colors"
                                                >
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </button>
                                            </PopoverTrigger>
                                            <PopoverContent
                                                align="end"
                                                className="w-40 p-1.5 rounded-xl"
                                            >
                                                {STATUS_OPTIONS.map((status) => (
                                                    <button
                                                        key={status}
                                                        type="button"
                                                        onClick={() =>
                                                            statusHandler(status, item._id)
                                                        }
                                                        className={cn(
                                                            "w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium capitalize hover:bg-secondary transition-colors",
                                                            item.status === status &&
                                                                "bg-secondary font-semibold"
                                                        )}
                                                    >
                                                        Mark {status}
                                                    </button>
                                                ))}
                                            </PopoverContent>
                                        </Popover>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            )}

            {/* Cover Note Dialog */}
            <Dialog open={Boolean(noteDialog)} onOpenChange={() => setNoteDialog(null)}>
                <DialogContent className="sm:max-w-md rounded-2xl">
                    <DialogHeader>
                        <DialogTitle className="font-serif text-xl">
                            Cover Note from {noteDialog?.applicant?.fullname}
                        </DialogTitle>
                    </DialogHeader>
                    <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line mt-2">
                        {noteDialog?.coverNote}
                    </p>
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default ApplicantsTable;
