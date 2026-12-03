import React, { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
import Footer from "../shared/Footer";
import { Button } from "../ui/button";
import { ArrowLeft, Loader2, Upload } from "lucide-react";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import axios from "axios";
import { COMPANY_API_END_POINT } from "@/utils/constant";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { useSelector } from "react-redux";
import useGetCompanyById from "@/hooks/useGetCompanyById";
import CompanyLogo from "../shared/CompanyLogo";

const CompanySetup = () => {
    const params = useParams();
    useGetCompanyById(params.id);
    const { singleCompany } = useSelector((store) => store.company);

    const [input, setInput] = useState({
        name: "",
        description: "",
        website: "",
        location: "",
        file: null,
    });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        if (singleCompany) {
            setInput({
                name: singleCompany.name || "",
                description: singleCompany.description || "",
                website: singleCompany.website || "",
                location: singleCompany.location || "",
                file: null,
            });
        }
    }, [singleCompany]);

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    };

    const changeFileHandler = (e) => {
        const file = e.target.files?.[0] || null;
        setInput({ ...input, file });
    };

    const submitHandler = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("name", input.name);
        formData.append("description", input.description);
        formData.append("website", input.website);
        formData.append("location", input.location);
        if (input.file) {
            formData.append("file", input.file);
        }

        try {
            setLoading(true);
            const res = await axios.put(
                `${COMPANY_API_END_POINT}/update/${params.id}`,
                formData,
                {
                    headers: { "Content-Type": "multipart/form-data" },
                    withCredentials: true,
                }
            );
            if (res.data.success) {
                toast.success(res.data.message);
                navigate("/admin/companies");
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || "Failed to update company.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Navbar />
            <main className="flex-1 mx-auto w-full max-w-2xl px-4 sm:px-6 lg:px-8 py-10">
                <button
                    type="button"
                    onClick={() => navigate("/admin/companies")}
                    className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-6"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to companies
                </button>

                <div className="rounded-3xl border border-border bg-card p-6 sm:p-8">
                    <div className="flex items-center gap-4 pb-6 border-b border-border">
                        <CompanyLogo
                            src={singleCompany?.logo}
                            name={input.name || singleCompany?.name}
                            size="lg"
                        />
                        <div>
                            <h1 className="font-serif text-2xl sm:text-3xl font-semibold">
                                Company Profile
                            </h1>
                            <p className="text-sm text-muted-foreground mt-0.5">
                                Update details shown on your job listings
                            </p>
                        </div>
                    </div>

                    <form onSubmit={submitHandler} className="mt-6 space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <Label htmlFor="co-name">Company Name</Label>
                                <Input
                                    id="co-name"
                                    type="text"
                                    name="name"
                                    value={input.name}
                                    onChange={changeEventHandler}
                                    className="rounded-xl"
                                    required
                                />
                            </div>
                            <div className="space-y-1.5">
                                <Label htmlFor="co-location">Headquarters / Location</Label>
                                <Input
                                    id="co-location"
                                    type="text"
                                    name="location"
                                    value={input.location}
                                    onChange={changeEventHandler}
                                    placeholder="e.g. Bengaluru, India"
                                    className="rounded-xl"
                                />
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <Label htmlFor="co-website">Website</Label>
                            <Input
                                id="co-website"
                                type="text"
                                name="website"
                                value={input.website}
                                onChange={changeEventHandler}
                                placeholder="https://company.com"
                                className="rounded-xl"
                            />
                        </div>

                        <div className="space-y-1.5">
                            <Label htmlFor="co-desc">Description</Label>
                            <textarea
                                id="co-desc"
                                rows={4}
                                name="description"
                                value={input.description}
                                onChange={changeEventHandler}
                                placeholder="Tell candidates about your team, culture, and mission..."
                                className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                            />
                        </div>

                        <div className="space-y-1.5">
                            <Label htmlFor="co-logo">
                                Company Logo{" "}
                                <span className="text-muted-foreground font-normal">
                                    (optional)
                                </span>
                            </Label>
                            <label
                                htmlFor="co-logo"
                                className="flex items-center gap-2.5 rounded-xl border border-dashed border-border bg-background px-4 py-2.5 text-sm text-muted-foreground hover:border-primary/40 cursor-pointer transition-colors"
                            >
                                <Upload className="h-4 w-4 text-primary shrink-0" />
                                <span className="truncate">
                                    {input.file
                                        ? input.file.name
                                        : "Upload a new logo (PNG, JPG)"}
                                </span>
                                <input
                                    id="co-logo"
                                    type="file"
                                    accept="image/*"
                                    onChange={changeFileHandler}
                                    className="hidden"
                                />
                            </label>
                        </div>

                        <div className="pt-3 flex items-center gap-3">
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
                                        Updating...
                                    </>
                                ) : (
                                    "Save Changes"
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

export default CompanySetup;
