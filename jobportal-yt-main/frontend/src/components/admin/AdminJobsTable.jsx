import React, { useMemo, useState } from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "../ui/table";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Edit2, Eye, Loader2, Trash2, Users } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import CompanyLogo from "../shared/CompanyLogo";
import { formatDate, formatSalary } from "@/lib/formatters";
import axios from "axios";
import { JOB_API_END_POINT } from "@/utils/constant";
import { setAllAdminJobs } from "@/redux/jobSlice";
import { toast } from "sonner";

const AdminJobsTable = ({ onDeleted }) => {
    const { allAdminJobs, searchJobByText } = useSelector((store) => store.job);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [deletingId, setDeletingId] = useState(null);

    const filterJobs = useMemo(() => {
        const list = allAdminJobs || [];
        if (!searchJobByText) return list;
        const kw = searchJobByText.toLowerCase();
        return list.filter(
            (job) =>
                job?.title?.toLowerCase().includes(kw) ||
                job?.company?.name?.toLowerCase().includes(kw)
        );
    }, [allAdminJobs, searchJobByText]);

    const handleDelete = async (job) => {
        const confirmed = window.confirm(
            `Delete "${job.title}"? All applications for this role will also be removed.`
        );
        if (!confirmed) return;

        try {
            setDeletingId(job._id);
            const res = await axios.delete(`${JOB_API_END_POINT}/delete/${job._id}`, {
                withCredentials: true,
            });
            if (res.data.success) {
                dispatch(
                    setAllAdminJobs(
                        (allAdminJobs || []).filter((item) => item._id !== job._id)
                    )
                );
                toast.success(res.data.message);
                if (onDeleted) onDeleted();
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || "Failed to delete job.");
        } finally {
            setDeletingId(null);
        }
    };

    if (filterJobs.length === 0) {
        return (
            <div className="rounded-2xl border border-dashed border-border bg-card/50 p-12 text-center">
                <p className="text-sm text-muted-foreground">
                    No job listings found yet. Post your first opening to start receiving
                    applications.
                </p>
                <Button
                    onClick={() => navigate("/admin/jobs/create")}
                    variant="outline"
                    className="mt-4 rounded-full"
                >
                    Post a Job
                </Button>
            </div>
        );
    }

    return (
        <>
            <div className="hidden md:block rounded-2xl border border-border bg-card overflow-hidden">
                <Table>
                    <TableHeader>
                        <TableRow className="bg-secondary/40">
                            <TableHead>Role &amp; Company</TableHead>
                            <TableHead>Type &amp; Salary</TableHead>
                            <TableHead>Applicants</TableHead>
                            <TableHead>Posted</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filterJobs.map((job) => (
                            <TableRow key={job._id}>
                                <TableCell>
                                    <div className="flex items-center gap-3">
                                        <CompanyLogo
                                            src={job?.company?.logo}
                                            name={job?.company?.name}
                                            size="sm"
                                        />
                                        <div>
                                            <p className="font-medium">{job.title}</p>
                                            <p className="text-xs text-muted-foreground">
                                                {job?.company?.name} · {job.location}
                                            </p>
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-1.5">
                                        <Badge variant="secondary" className="rounded-full text-xs">
                                            {job.jobType}
                                        </Badge>
                                        <span className="text-xs text-muted-foreground">
                                            {formatSalary(job.salary)}
                                        </span>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() =>
                                            navigate(`/admin/jobs/${job._id}/applicants`)
                                        }
                                        className="rounded-full h-7 px-3 text-xs gap-1.5"
                                    >
                                        <Users className="h-3 w-3 text-primary" />
                                        {job?.applications?.length || 0} applicants
                                    </Button>
                                </TableCell>
                                <TableCell className="text-sm text-muted-foreground">
                                    {formatDate(job.createdAt)}
                                </TableCell>
                                <TableCell className="text-right">
                                    <div className="inline-flex items-center gap-1">
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() =>
                                                navigate(`/admin/jobs/${job._id}/applicants`)
                                            }
                                            className="rounded-full gap-1"
                                        >
                                            <Eye className="h-3.5 w-3.5" />
                                            Applicants
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() =>
                                                navigate(`/admin/jobs/${job._id}/edit`)
                                            }
                                            className="rounded-full gap-1"
                                        >
                                            <Edit2 className="h-3.5 w-3.5" />
                                            Edit
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            disabled={deletingId === job._id}
                                            onClick={() => handleDelete(job)}
                                            className="rounded-full text-destructive hover:text-destructive hover:bg-destructive/10"
                                        >
                                            {deletingId === job._id ? (
                                                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                            ) : (
                                                <Trash2 className="h-3.5 w-3.5" />
                                            )}
                                        </Button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>

            {/* Mobile Cards */}
            <div className="grid grid-cols-1 gap-3 md:hidden">
                {filterJobs.map((job) => (
                    <div
                        key={job._id}
                        className="rounded-2xl border border-border bg-card p-4 space-y-3"
                    >
                        <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-3 min-w-0">
                                <CompanyLogo
                                    src={job?.company?.logo}
                                    name={job?.company?.name}
                                    size="sm"
                                />
                                <div className="min-w-0">
                                    <p className="font-semibold text-sm truncate">{job.title}</p>
                                    <p className="text-xs text-muted-foreground truncate">
                                        {job?.company?.name} · {formatSalary(job.salary)}
                                    </p>
                                </div>
                            </div>
                            <Badge variant="secondary" className="rounded-full text-xs shrink-0">
                                {job?.applications?.length || 0} applied
                            </Badge>
                        </div>
                        <div className="flex items-center justify-between pt-2 border-t border-border/60 gap-2">
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() =>
                                    navigate(`/admin/jobs/${job._id}/applicants`)
                                }
                                className="rounded-full text-xs h-8 flex-1"
                            >
                                View Applicants
                            </Button>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => navigate(`/admin/jobs/${job._id}/edit`)}
                                className="rounded-full text-xs h-8 px-3"
                            >
                                Edit
                            </Button>
                            <Button
                                variant="ghost"
                                size="sm"
                                disabled={deletingId === job._id}
                                onClick={() => handleDelete(job)}
                                className="rounded-full text-destructive h-8 px-2"
                            >
                                <Trash2 className="h-3.5 w-3.5" />
                            </Button>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
};

export default AdminJobsTable;
