import React, { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
import Footer from "../shared/Footer";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import CompaniesTable from "./CompaniesTable";
import { useNavigate } from "react-router-dom";
import useGetAllCompanies from "@/hooks/useGetAllCompanies";
import { useDispatch } from "react-redux";
import { setSearchCompanyByText } from "@/redux/companySlice";
import { PlusCircle, Search } from "lucide-react";

const Companies = () => {
    const { refetch } = useGetAllCompanies();
    const [input, setInput] = useState("");
    const navigate = useNavigate();
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(setSearchCompanyByText(input));
    }, [input, dispatch]);

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Navbar />
            <main className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-border">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                            Organizations
                        </p>
                        <h1 className="font-serif text-3xl sm:text-4xl font-semibold mt-1">
                            Your Companies
                        </h1>
                    </div>
                    <Button
                        onClick={() => navigate("/admin/companies/create")}
                        className="rounded-full gap-1.5 self-start sm:self-auto"
                    >
                        <PlusCircle className="h-4 w-4" />
                        New Company
                    </Button>
                </div>

                <div className="relative max-w-sm">
                    <Search className="h-4 w-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <Input
                        className="pl-10 rounded-full bg-card"
                        placeholder="Filter companies by name..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                    />
                </div>

                <CompaniesTable onDeleted={refetch} />
            </main>
            <Footer />
        </div>
    );
};

export default Companies;
