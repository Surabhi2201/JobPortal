import React, { useEffect, useState } from "react";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useSelector } from "react-redux";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "../ui/select";
import { Loader2 } from "lucide-react";
import { Link } from "react-router-dom";

const JOB_TYPES = ["Full Time", "Part Time", "Remote", "Internship", "Contract"];

const JobForm = ({
    initialValues,
    onSubmit,
    loading,
    submitLabel = "Publish Role",
    onCancel,
}) => {
    const { companies } = useSelector((store) => store.company);

    const [input, setInput] = useState({
        title: "",
        description: "",
        requirements: "",
        salary: "",
        location: "",
        jobType: "Full Time",
        experience: "",
        position: "",
        companyId: "",
    });

    useEffect(() => {
        if (initialValues) {
            setInput({
                title: initialValues.title || "",
                description: initialValues.description || "",
                requirements: Array.isArray(initialValues.requirements)
                    ? initialValues.requirements.join(", ")
                    : initialValues.requirements || "",
                salary: initialValues.salary ?? "",
                location: initialValues.location || "",
                jobType: initialValues.jobType || "Full Time",
                experience: initialValues.experienceLevel ?? initialValues.experience ?? "",
                position: initialValues.position ?? "",
                companyId:
                    initialValues.company?._id || initialValues.companyId || "",
            });
        }
    }, [initialValues]);

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(input);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            {(!companies || companies.length === 0) && (
                <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-800 dark:text-amber-200 flex items-center justify-between gap-2 flex-wrap">
                    <span>
                        Please register a company first before publishing a job listing.
                    </span>
                    <Link
                        to="/admin/companies/create"
                        className="font-semibold underline"
                    >
                        Register Company →
                    </Link>
                </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                    <Label htmlFor="job-title">Role Title</Label>
                    <Input
                        id="job-title"
                        type="text"
                        name="title"
                        value={input.title}
                        onChange={changeEventHandler}
                        placeholder="e.g. Senior Frontend Engineer"
                        className="rounded-xl"
                        required
                    />
                </div>

                <div className="space-y-1.5">
                    <Label>Company</Label>
                    <Select
                        value={input.companyId}
                        onValueChange={(value) => setInput({ ...input, companyId: value })}
                    >
                        <SelectTrigger className="rounded-xl">
                            <SelectValue placeholder="Select a company" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectGroup>
                                {(companies || []).map((company) => (
                                    <SelectItem key={company._id} value={company._id}>
                                        {company.name}
                                    </SelectItem>
                                ))}
                            </SelectGroup>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <div className="space-y-1.5">
                <Label htmlFor="job-desc">Role Description</Label>
                <textarea
                    id="job-desc"
                    rows={4}
                    name="description"
                    value={input.description}
                    onChange={changeEventHandler}
                    placeholder="Describe responsibilities, team context, and impact..."
                    className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    required
                />
            </div>

            <div className="space-y-1.5">
                <Label htmlFor="job-req">
                    Requirements{" "}
                    <span className="text-muted-foreground font-normal">
                        (comma-separated)
                    </span>
                </Label>
                <Input
                    id="job-req"
                    type="text"
                    name="requirements"
                    value={input.requirements}
                    onChange={changeEventHandler}
                    placeholder="React, TypeScript, REST APIs, Tailwind CSS"
                    className="rounded-xl"
                    required
                />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                    <Label htmlFor="job-salary">Annual Compensation (LPA)</Label>
                    <Input
                        id="job-salary"
                        type="number"
                        min="0"
                        name="salary"
                        value={input.salary}
                        onChange={changeEventHandler}
                        placeholder="e.g. 14"
                        className="rounded-xl"
                        required
                    />
                </div>

                <div className="space-y-1.5">
                    <Label htmlFor="job-location">Location</Label>
                    <Input
                        id="job-location"
                        type="text"
                        name="location"
                        value={input.location}
                        onChange={changeEventHandler}
                        placeholder="e.g. Remote, Bangalore"
                        className="rounded-xl"
                        required
                    />
                </div>

                <div className="space-y-1.5">
                    <Label>Work Type</Label>
                    <Select
                        value={input.jobType}
                        onValueChange={(value) => setInput({ ...input, jobType: value })}
                    >
                        <SelectTrigger className="rounded-xl">
                            <SelectValue placeholder="Select work type" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectGroup>
                                {JOB_TYPES.map((type) => (
                                    <SelectItem key={type} value={type}>
                                        {type}
                                    </SelectItem>
                                ))}
                            </SelectGroup>
                        </SelectContent>
                    </Select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                        <Label htmlFor="job-exp">Experience (yrs)</Label>
                        <Input
                            id="job-exp"
                            type="number"
                            min="0"
                            name="experience"
                            value={input.experience}
                            onChange={changeEventHandler}
                            placeholder="0"
                            className="rounded-xl"
                            required
                        />
                    </div>

                    <div className="space-y-1.5">
                        <Label htmlFor="job-pos">Openings</Label>
                        <Input
                            id="job-pos"
                            type="number"
                            min="1"
                            name="position"
                            value={input.position}
                            onChange={changeEventHandler}
                            placeholder="1"
                            className="rounded-xl"
                            required
                        />
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-3 pt-3">
                <Button
                    type="button"
                    variant="outline"
                    onClick={onCancel}
                    className="rounded-full"
                >
                    Cancel
                </Button>
                <Button
                    type="submit"
                    disabled={loading || !companies || companies.length === 0}
                    className="rounded-full px-7"
                >
                    {loading ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Saving...
                        </>
                    ) : (
                        submitLabel
                    )}
                </Button>
            </div>
        </form>
    );
};

export default JobForm;
