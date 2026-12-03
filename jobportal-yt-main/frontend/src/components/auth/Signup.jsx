import React, { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { USER_API_END_POINT } from "@/utils/constant";
import { toast } from "sonner";
import { useDispatch, useSelector } from "react-redux";
import { setLoading } from "@/redux/authSlice";
import { CheckCircle2, Eye, EyeOff, Loader2, Upload } from "lucide-react";
import { cn } from "@/lib/utils";

const Signup = () => {
    const [input, setInput] = useState({
        fullname: "",
        email: "",
        phoneNumber: "",
        password: "",
        role: "student",
        file: null,
    });
    const [showPassword, setShowPassword] = useState(false);
    const { loading, user } = useSelector((store) => store.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    };

    const changeFileHandler = (e) => {
        setInput({ ...input, file: e.target.files?.[0] || null });
    };

    const submitHandler = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("fullname", input.fullname);
        formData.append("email", input.email);
        formData.append("phoneNumber", input.phoneNumber);
        formData.append("password", input.password);
        formData.append("role", input.role);
        if (input.file) {
            formData.append("file", input.file);
        }

        try {
            dispatch(setLoading(true));
            const res = await axios.post(`${USER_API_END_POINT}/register`, formData, {
                headers: { "Content-Type": "multipart/form-data" },
                withCredentials: true,
            });
            if (res.data.success) {
                toast.success(res.data.message);
                navigate("/login");
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || "Failed to create account.");
        } finally {
            dispatch(setLoading(false));
        }
    };

    useEffect(() => {
        if (user) {
            navigate(user.role === "recruiter" ? "/admin/dashboard" : "/");
        }
    }, [user, navigate]);

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Navbar />
            <main className="flex-1 mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 py-10 flex items-center">
                <div className="w-full grid grid-cols-1 lg:grid-cols-12 rounded-3xl border border-border bg-card overflow-hidden shadow-sm">
                    {/* Left Editorial Panel */}
                    <div className="hidden lg:flex lg:col-span-5 flex-col justify-between bg-secondary/70 p-10 border-r border-border">
                        <div>
                            <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                                Join JobPortal
                            </span>
                            <h2 className="font-serif text-3xl font-semibold mt-3 leading-snug">
                                Crafted for candidates and hiring teams alike.
                            </h2>
                            <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                                <li className="flex items-start gap-2.5">
                                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                                    <span>Save opportunities and apply with a tailored note</span>
                                </li>
                                <li className="flex items-start gap-2.5">
                                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                                    <span>Manage companies, openings, and applicants easily</span>
                                </li>
                                <li className="flex items-start gap-2.5">
                                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                                    <span>Real-time application status tracking</span>
                                </li>
                            </ul>
                        </div>

                        <p className="text-xs text-muted-foreground pt-8 border-t border-border/80">
                            Already registered? Sign in anytime with your email and role.
                        </p>
                    </div>

                    {/* Right Form Panel */}
                    <div className="lg:col-span-7 p-6 sm:p-10">
                        <div className="mb-6">
                            <h1 className="font-serif text-3xl font-semibold">
                                Create your account
                            </h1>
                            <p className="text-sm text-muted-foreground mt-1">
                                Get started in under a minute
                            </p>
                        </div>

                        <form onSubmit={submitHandler} className="space-y-4">
                            <div className="space-y-2">
                                <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                    Account Type
                                </Label>
                                <div className="grid grid-cols-2 gap-2.5">
                                    {[
                                        { value: "student", label: "Candidate" },
                                        { value: "recruiter", label: "Recruiter" },
                                    ].map((item) => (
                                        <button
                                            key={item.value}
                                            type="button"
                                            onClick={() =>
                                                setInput({ ...input, role: item.value })
                                            }
                                            className={cn(
                                                "py-2.5 px-4 rounded-xl border text-sm font-medium transition-all",
                                                input.role === item.value
                                                    ? "border-primary bg-primary/10 text-primary"
                                                    : "border-border bg-background text-muted-foreground hover:text-foreground"
                                            )}
                                        >
                                            {item.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <Label htmlFor="signup-name">Full Name</Label>
                                    <Input
                                        id="signup-name"
                                        type="text"
                                        value={input.fullname}
                                        name="fullname"
                                        onChange={changeEventHandler}
                                        placeholder="Aarav Sharma"
                                        className="rounded-xl h-11"
                                        required
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <Label htmlFor="signup-phone">Phone Number</Label>
                                    <Input
                                        id="signup-phone"
                                        type="tel"
                                        value={input.phoneNumber}
                                        name="phoneNumber"
                                        onChange={changeEventHandler}
                                        placeholder="9876543210"
                                        className="rounded-xl h-11"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="signup-email">Email</Label>
                                <Input
                                    id="signup-email"
                                    type="email"
                                    value={input.email}
                                    name="email"
                                    onChange={changeEventHandler}
                                    placeholder="you@example.com"
                                    className="rounded-xl h-11"
                                    required
                                />
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="signup-password">Password</Label>
                                <div className="relative">
                                    <Input
                                        id="signup-password"
                                        type={showPassword ? "text" : "password"}
                                        value={input.password}
                                        name="password"
                                        onChange={changeEventHandler}
                                        placeholder="Create a strong password"
                                        className="rounded-xl h-11 pr-10"
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword((prev) => !prev)}
                                        aria-label="Toggle password visibility"
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                    >
                                        {showPassword ? (
                                            <EyeOff className="h-4 w-4" />
                                        ) : (
                                            <Eye className="h-4 w-4" />
                                        )}
                                    </button>
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="signup-photo">
                                    Profile Photo{" "}
                                    <span className="text-muted-foreground font-normal">
                                        (optional)
                                    </span>
                                </Label>
                                <label
                                    htmlFor="signup-photo"
                                    className="flex items-center gap-2.5 rounded-xl border border-dashed border-border bg-background px-4 py-2.5 text-sm text-muted-foreground hover:border-primary/40 cursor-pointer transition-colors"
                                >
                                    <Upload className="h-4 w-4 text-primary shrink-0" />
                                    <span className="truncate">
                                        {input.file
                                            ? input.file.name
                                            : "Choose an image file (PNG, JPG)"}
                                    </span>
                                    <input
                                        id="signup-photo"
                                        type="file"
                                        accept="image/*"
                                        onChange={changeFileHandler}
                                        className="hidden"
                                    />
                                </label>
                            </div>

                            <Button
                                type="submit"
                                disabled={loading}
                                className="w-full rounded-full h-11 mt-2"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Creating account...
                                    </>
                                ) : (
                                    "Create Account"
                                )}
                            </Button>

                            <p className="text-center text-sm text-muted-foreground pt-2">
                                Already have an account?{" "}
                                <Link
                                    to="/login"
                                    className="text-primary font-medium hover:underline"
                                >
                                    Sign in
                                </Link>
                            </p>
                        </form>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Signup;
