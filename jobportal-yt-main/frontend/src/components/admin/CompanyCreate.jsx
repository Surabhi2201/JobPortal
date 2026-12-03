import React, { useState } from "react";
import Navbar from "../shared/Navbar";
import Footer from "../shared/Footer";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { COMPANY_API_END_POINT } from "@/utils/constant";
import { toast } from "sonner";
import { useDispatch } from "react-redux";
import { setSingleCompany } from "@/redux/companySlice";
import { ArrowLeft, Loader2 } from "lucide-react";

const CompanyCreate = () => {
    const navigate = useNavigate();
    const [companyName, setCompanyName] = useState("");
    const [loading, setLoading] = useState(false);
    const dispatch = useDispatch();

    const registerNewCompany = async (e) => {
        e.preventDefault();
        if (!companyName.trim()) {
            toast.error("Please enter a company name.");
            return;
        }

        try {
            setLoading(true);
            const res = await axios.post(
                `${COMPANY_API_END_POINT}/register`,
                { companyName: companyName.trim() },
                {
                    headers: { "Content-Type": "application/json" },
                    withCredentials: true,
                }
            );
            if (res?.data?.success) {
                dispatch(setSingleCompany(res.data.company));
                toast.success(res.data.message);
                const companyId = res?.data?.company?._id;
                navigate(`/admin/companies/${companyId}`);
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || "Failed to register company.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Navbar />
            <main className="flex-1 mx-auto w-full max-w-2xl px-4 sm:px-6 lg:px-8 py-12">
                <button
                    type="button"
                    onClick={() => navigate("/admin/companies")}
                    className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-6"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to companies
                </button>

                <div className="rounded-3xl border border-border bg-card p-6 sm:p-8">
                    <h1 className="font-serif text-3xl font-semibold">
                        Register a Company
                    </h1>
                    <p className="text-sm text-muted-foreground mt-1.5">
                        Start with your organization&apos;s name. You can add its logo,
                        description, and website next.
                    </p>

                    <form onSubmit={registerNewCompany} className="mt-7 space-y-5">
                        <div className="space-y-2">
                            <Label htmlFor="company-name">Company Name</Label>
                            <Input
                                id="company-name"
                                type="text"
                                className="rounded-xl h-11"
                                placeholder="e.g. Atelier Labs, Acme Studio"
                                value={companyName}
                                onChange={(e) => setCompanyName(e.target.value)}
                                required
                            />
                        </div>

                        <div className="flex items-center gap-3 pt-2">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => navigate("/admin/companies")}
                                className="rounded-full"
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                disabled={loading}
                                className="rounded-full px-6"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Creating...
                                    </>
                                ) : (
                                    "Continue"
                                )}
                            </Button>
                        </div>
                    </form>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default CompanyCreate;
