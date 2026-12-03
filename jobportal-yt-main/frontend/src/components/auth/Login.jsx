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
import { setLoading, setUser } from "@/redux/authSlice";
import { Eye, EyeOff, Loader2, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const Login = () => {
    const [input, setInput] = useState({
        email: "",
        password: "",
        role: "student",
    });
    const [showPassword, setShowPassword] = useState(false);
    const { loading, user } = useSelector((store) => store.auth);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    };

    const submitHandler = async (e) => {
        e.preventDefault();
        try {
            dispatch(setLoading(true));
            const res = await axios.post(`${USER_API_END_POINT}/login`, input, {
                headers: { "Content-Type": "application/json" },
                withCredentials: true,
            });
            if (res.data.success) {
                dispatch(setUser(res.data.user));
                toast.success(res.data.message);
                navigate(
                    res.data.user.role === "recruiter" ? "/admin/dashboard" : "/"
                );
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || "Invalid credentials.");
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
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
                                <Sparkles className="h-3.5 w-3.5" />
                                Welcome Back
                            </span>
                            <h2 className="font-serif text-3xl font-semibold mt-3 leading-snug">
                                Step back into your career workspace.
                            </h2>
                            <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
                                Review saved roles, track application updates, or manage your
                                hiring pipeline in one calm place.
                            </p>
                        </div>

                        <div className="pt-8 border-t border-border/80 text-xs text-muted-foreground">
                            Tip: Switch between Candidate and Recruiter roles before signing
                            in to match your account type.
                        </div>
                    </div>

                    {/* Right Form Panel */}
                    <div className="lg:col-span-7 p-6 sm:p-10">
                        <div className="mb-7">
                            <h1 className="font-serif text-3xl font-semibold">Sign in</h1>
                            <p className="text-sm text-muted-foreground mt-1">
                                Enter your details to continue
                            </p>
                        </div>

                        <form onSubmit={submitHandler} className="space-y-5">
                            {/* Role Selector */}
                            <div className="space-y-2">
                                <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                    I am signing in as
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

                            <div className="space-y-1.5">
                                <Label htmlFor="login-email">Email</Label>
                                <Input
                                    id="login-email"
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
                                <Label htmlFor="login-password">Password</Label>
                                <div className="relative">
                                    <Input
                                        id="login-password"
                                        type={showPassword ? "text" : "password"}
                                        value={input.password}
                                        name="password"
                                        onChange={changeEventHandler}
                                        placeholder="Enter your password"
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

                            <Button
                                type="submit"
                                disabled={loading}
                                className="w-full rounded-full h-11 mt-2"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Signing in...
                                    </>
                                ) : (
                                    "Sign in"
                                )}
                            </Button>

                            <p className="text-center text-sm text-muted-foreground pt-2">
                                New to JobPortal?{" "}
                                <Link
                                    to="/signup"
                                    className="text-primary font-medium hover:underline"
                                >
                                    Create an account
                                </Link>
                            </p>
                        </form>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Login;
