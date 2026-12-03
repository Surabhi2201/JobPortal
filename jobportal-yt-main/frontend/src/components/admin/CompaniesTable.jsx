import React, { useMemo, useState } from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "../ui/table";
import { Button } from "../ui/button";
import { Edit2, ExternalLink, Loader2, MapPin, Trash2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import CompanyLogo from "../shared/CompanyLogo";
import { formatDate } from "@/lib/formatters";
import axios from "axios";
import { COMPANY_API_END_POINT } from "@/utils/constant";
import { setCompanies } from "@/redux/companySlice";
import { toast } from "sonner";

const CompaniesTable = ({ onDeleted }) => {
    const { companies, searchCompanyByText } = useSelector((store) => store.company);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [deletingId, setDeletingId] = useState(null);

    const filterCompany = useMemo(() => {
        const list = companies || [];
        if (!searchCompanyByText) return list;
        return list.filter((company) =>
            company?.name?.toLowerCase().includes(searchCompanyByText.toLowerCase())
        );
    }, [companies, searchCompanyByText]);

    const handleDelete = async (company) => {
        const confirmed = window.confirm(
            `Delete "${company.name}"? This will also delete any jobs and applications linked to this company.`
        );
        if (!confirmed) return;

        try {
            setDeletingId(company._id);
            const res = await axios.delete(
                `${COMPANY_API_END_POINT}/delete/${company._id}`,
                { withCredentials: true }
            );
            if (res.data.success) {
                dispatch(
                    setCompanies((companies || []).filter((c) => c._id !== company._id))
                );
                toast.success(res.data.message);
                if (onDeleted) onDeleted();
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || "Failed to delete company.");
        } finally {
            setDeletingId(null);
        }
    };

    if (filterCompany.length === 0) {
        return (
            <div className="rounded-2xl border border-dashed border-border bg-card/50 p-12 text-center">
                <p className="text-sm text-muted-foreground">
                    No companies found. Register your first company to start posting roles.
                </p>
                <Button
                    onClick={() => navigate("/admin/companies/create")}
                    variant="outline"
                    className="mt-4 rounded-full"
                >
                    Register a Company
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
                            <TableHead>Company</TableHead>
                            <TableHead>Location</TableHead>
                            <TableHead>Website</TableHead>
                            <TableHead>Created</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filterCompany.map((company) => (
                            <TableRow key={company._id}>
                                <TableCell>
                                    <div className="flex items-center gap-3">
                                        <CompanyLogo
                                            src={company.logo}
                                            name={company.name}
                                            size="sm"
                                        />
                                        <span className="font-medium">{company.name}</span>
                                    </div>
                                </TableCell>
                                <TableCell className="text-sm text-muted-foreground">
                                    {company.location || "—"}
                                </TableCell>
                                <TableCell className="text-sm">
                                    {company.website ? (
                                        <a
                                            href={
                                                company.website.startsWith("http")
                                                    ? company.website
                                                    : `https://${company.website}`
                                            }
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center gap-1 text-primary hover:underline"
                                        >
                                            Visit
                                            <ExternalLink className="h-3 w-3" />
                                        </a>
                                    ) : (
                                        <span className="text-muted-foreground">—</span>
                                    )}
                                </TableCell>
                                <TableCell className="text-sm text-muted-foreground">
                                    {formatDate(company.createdAt)}
                                </TableCell>
                                <TableCell className="text-right">
                                    <div className="inline-flex items-center gap-1">
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() =>
                                                navigate(`/admin/companies/${company._id}`)
                                            }
                                            className="rounded-full gap-1.5"
                                        >
                                            <Edit2 className="h-3.5 w-3.5" />
                                            Edit
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            disabled={deletingId === company._id}
                                            onClick={() => handleDelete(company)}
                                            className="rounded-full text-destructive hover:text-destructive hover:bg-destructive/10"
                                        >
                                            {deletingId === company._id ? (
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
                {filterCompany.map((company) => (
                    <div
                        key={company._id}
                        className="rounded-2xl border border-border bg-card p-4 space-y-3"
                    >
                        <div className="flex items-center gap-3">
                            <CompanyLogo src={company.logo} name={company.name} size="md" />
                            <div className="min-w-0 flex-1">
                                <p className="font-semibold truncate">{company.name}</p>
                                <p className="text-xs text-muted-foreground flex items-center gap-1">
                                    <MapPin className="h-3 w-3" />
                                    {company.location || "No location set"}
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center justify-between pt-2 border-t border-border/60">
                            <span className="text-xs text-muted-foreground">
                                {formatDate(company.createdAt)}
                            </span>
                            <div className="flex items-center gap-1">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => navigate(`/admin/companies/${company._id}`)}
                                    className="rounded-full h-8 px-3 text-xs"
                                >
                                    Edit
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    disabled={deletingId === company._id}
                                    onClick={() => handleDelete(company)}
                                    className="rounded-full h-8 px-2 text-destructive"
                                >
                                    <Trash2 className="h-3.5 w-3.5" />
                                </Button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
};

export default CompaniesTable;
