import React, { useMemo, useState } from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "./ui/table";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import axios from "axios";
import { APPLICATION_API_END_POINT } from "@/utils/constant";
import { setAllAppliedJobs } from "@/redux/jobSlice";
import { toast } from "sonner";
import CompanyLogo from "./shared/CompanyLogo";
import { formatDate, STATUS_STYLES } from "@/lib/formatters";
import { cn } from "@/lib/utils";
import { Loader2, MessageSquareText, Trash2 } from "lucide-react";

const STATUS_TABS = ["all", "pending", "accepted", "rejected"];

const AppliedJobTable = () => {
    const { allAppliedJobs } = useSelector((store) => store.job);
    const dispatch = useDispatch();
    const [statusFilter, setStatusFilter] = useState("all");
    const [withdrawingId, setWithdrawingId] = useState(null);

    const filteredApps = useMemo(() => {
        const list = allAppliedJobs || [];
        if (statusFilter === "all") return list;
        return list.filter((item) => item.status === statusFilter);
    }, [allAppliedJobs, statusFilter]);

    const handleWithdraw = async (applicationId) => {
        try {
            setWithdrawingId(applicationId);
            const res = await axios.delete(
                `${APPLICATION_API_END_POINT}/withdraw/${applicationId}`,
                { withCredentials: true }
            );
            if (res.data.success) {
                dispatch(
                    setAllAppliedJobs(
                        (allAppliedJobs || []).filter((item) => item._id !== applicationId)
                    )
                );
                toast.success(res.data.message);
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || "Failed to withdraw application.");
        } finally {
            setWithdrawingId(null);
        }
    };

    return (
        <div className="space-y-4">
            {/* Status Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
                {STATUS_TABS.map((tab) => (
                    <button
                        key={tab}
                        type="button"
                        onClick={() => setStatusFilter(tab)}
                        className={cn(
                            "px-3.5 py-1.5 rounded-full text-xs font-medium capitalize border transition-colors",
                            statusFilter === tab
                                ? "border-primary bg-primary text-primary-foreground"
                                : "border-border bg-background text-muted-foreground hover:text-foreground"
                        )}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {filteredApps.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-border p-10 text-center">
                    <p className="text-sm text-muted-foreground">
                        {statusFilter === "all"
                            ? "You haven't applied to any roles yet."
                            : `No ${statusFilter} applications.`}
                    </p>
                    {statusFilter === "all" && (
                        <Link to="/jobs">
                            <Button variant="outline" size="sm" className="mt-3 rounded-full">
                                Explore Open Roles
                            </Button>
                        </Link>
                    )}
                </div>
            ) : (
                <>
                    {/* Desktop Table */}
                    <div className="hidden md:block rounded-2xl border border-border overflow-hidden">
                        <Table>
                            <TableHeader>
                                <TableRow className="bg-secondary/40">
                                    <TableHead>Role &amp; Company</TableHead>
                                    <TableHead>Applied Date</TableHead>
                                    <TableHead>Cover Note</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Action</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredApps.map((app) => (
                                    <TableRow key={app._id}>
                                        <TableCell>
                                            <Link
                                                to={`/description/${app?.job?._id}`}
                                                className="flex items-center gap-3 group"
                                            >
                                                <CompanyLogo
                                                    src={app?.job?.company?.logo}
                                                    name={app?.job?.company?.name}
                                                    size="sm"
                                                />
                                                <div>
                                                    <p className="font-medium group-hover:text-primary transition-colors">
                                                        {app?.job?.title || "Role unavailable"}
                                                    </p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {app?.job?.company?.name || "Company"}
                                                    </p>
                                                </div>
                                            </Link>
                                        </TableCell>
                                        <TableCell className="text-sm text-muted-foreground">
                                            {formatDate(app?.createdAt)}
                                        </TableCell>
                                        <TableCell className="max-w-[220px]">
                                            {app?.coverNote ? (
                                                <span
                                                    title={app.coverNote}
                                                    className="inline-flex items-center gap-1.5 text-xs text-muted-foreground truncate max-w-full"
                                                >
                                                    <MessageSquareText className="h-3.5 w-3.5 shrink-0 text-primary" />
                                                    <span className="truncate">{app.coverNote}</span>
                                                </span>
                                            ) : (
                                                <span className="text-xs text-muted-foreground/60">
                                                    —
                                                </span>
                                            )}
                                        </TableCell>
                                        <TableCell>
                                            <Badge
                                                variant="outline"
                                                className={cn(
                                                    "capitalize rounded-full",
                                                    STATUS_STYLES[app.status] || STATUS_STYLES.pending
                                                )}
                                            >
                                                {app.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            {app.status === "pending" ? (
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    size="sm"
                                                    disabled={withdrawingId === app._id}
                                                    onClick={() => handleWithdraw(app._id)}
                                                    className="text-destructive hover:text-destructive hover:bg-destructive/10 rounded-full gap-1"
                                                >
                                                    {withdrawingId === app._id ? (
                                                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                                    ) : (
                                                        <Trash2 className="h-3.5 w-3.5" />
                                                    )}
                                                    Withdraw
                                                </Button>
                                            ) : (
                                                <Link to={`/description/${app?.job?._id}`}>
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        className="rounded-full"
                                                    >
                                                        View
                                                    </Button>
                                                </Link>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>

                    {/* Mobile Cards */}
                    <div className="grid grid-cols-1 gap-3 md:hidden">
                        {filteredApps.map((app) => (
                            <div
                                key={app._id}
                                className="rounded-2xl border border-border bg-background p-4 space-y-3"
                            >
                                <div className="flex items-start justify-between gap-2">
                                    <Link
                                        to={`/description/${app?.job?._id}`}
                                        className="flex items-center gap-3 min-w-0"
                                    >
                                        <CompanyLogo
                                            src={app?.job?.company?.logo}
                                            name={app?.job?.company?.name}
                                            size="sm"
                                        />
                                        <div className="min-w-0">
                                            <p className="font-medium text-sm truncate">
                                                {app?.job?.title}
                                            </p>
                                            <p className="text-xs text-muted-foreground truncate">
                                                {app?.job?.company?.name}
                                            </p>
                                        </div>
                                    </Link>
                                    <Badge
                                        variant="outline"
                                        className={cn(
                                            "capitalize rounded-full shrink-0",
                                            STATUS_STYLES[app.status] || STATUS_STYLES.pending
                                        )}
                                    >
                                        {app.status}
                                    </Badge>
                                </div>

                                <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t border-border/60">
                                    <span>Applied {formatDate(app?.createdAt)}</span>
                                    {app.status === "pending" && (
                                        <button
                                            type="button"
                                            disabled={withdrawingId === app._id}
                                            onClick={() => handleWithdraw(app._id)}
                                            className="text-destructive font-medium"
                                        >
                                            {withdrawingId === app._id
                                                ? "Withdrawing..."
                                                : "Withdraw"}
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};

export default AppliedJobTable;
