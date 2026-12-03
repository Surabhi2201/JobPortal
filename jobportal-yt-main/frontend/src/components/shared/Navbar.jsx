import React, { useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import {
    Bookmark,
    Briefcase,
    Building2,
    LayoutDashboard,
    LogOut,
    Menu,
    Moon,
    PlusCircle,
    Sun,
    User2,
    X,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { USER_API_END_POINT } from "@/utils/constant";
import { setUser } from "@/redux/authSlice";
import { toast } from "sonner";
import { useTheme } from "next-themes";
import { getInitials } from "@/lib/formatters";
import { cn } from "@/lib/utils";
import BrandMark from "./BrandMark";

const Navbar = () => {
    const { user } = useSelector((store) => store.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const { theme, setTheme } = useTheme();
    const [mobileOpen, setMobileOpen] = useState(false);

    const logoutHandler = async () => {
        try {
            const res = await axios.get(`${USER_API_END_POINT}/logout`, {
                withCredentials: true,
            });
            if (res.data.success) {
                dispatch(setUser(null));
                setMobileOpen(false);
                navigate("/");
                toast.success(res.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error?.response?.data?.message || "Logout failed");
        }
    };

    const toggleTheme = () => {
        setTheme(theme === "dark" ? "light" : "dark");
    };

    const navLinks =
        user && user.role === "recruiter"
            ? [
                  { to: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
                  { to: "/admin/companies", label: "Companies", icon: Building2 },
                  { to: "/admin/jobs", label: "Jobs", icon: Briefcase },
              ]
            : [
                  { to: "/", label: "Home" },
                  { to: "/jobs", label: "Explore Jobs" },
                  { to: "/browse", label: "Browse" },
                  ...(user
                      ? [{ to: "/saved", label: "Saved", icon: Bookmark }]
                      : []),
              ];

    const isActive = (path) => {
        if (path === "/") return location.pathname === "/";
        return location.pathname.startsWith(path);
    };

    return (
        <header className="sticky top-0 z-40 border-b border-border/80 bg-background/85 backdrop-blur-md">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                {/* Brand */}
                <Link
                    to={user?.role === "recruiter" ? "/admin/dashboard" : "/"}
                    className="flex items-center gap-2.5 group"
                >
                    <BrandMark className="h-7 w-7 transition-transform group-hover:scale-105" />
                    <span className="font-serif text-2xl font-bold tracking-tight text-foreground">
                        JobPortal<span className="text-primary">.</span>
                    </span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-1">
                    {navLinks.map((item) => (
                        <Link
                            key={item.to}
                            to={item.to}
                            className={cn(
                                "px-3.5 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-1.5",
                                isActive(item.to)
                                    ? "bg-secondary text-foreground font-semibold"
                                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
                            )}
                        >
                            {item.icon && <item.icon className="h-3.5 w-3.5" />}
                            {item.label}
                        </Link>
                    ))}
                </nav>

                {/* Right Controls */}
                <div className="hidden md:flex items-center gap-2.5">
                    {user?.role === "recruiter" && (
                        <Link to="/admin/jobs/create">
                            <Button size="sm" className="rounded-full gap-1.5">
                                <PlusCircle className="h-4 w-4" />
                                Post Job
                            </Button>
                        </Link>
                    )}

                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={toggleTheme}
                        aria-label="Toggle theme"
                        className="rounded-full text-muted-foreground hover:text-foreground"
                    >
                        {theme === "dark" ? (
                            <Sun className="h-4 w-4" />
                        ) : (
                            <Moon className="h-4 w-4" />
                        )}
                    </Button>

                    {!user ? (
                        <div className="flex items-center gap-2">
                            <Link to="/login">
                                <Button variant="outline" className="rounded-full px-5">
                                    Sign in
                                </Button>
                            </Link>
                            <Link to="/signup">
                                <Button className="rounded-full px-5">Get Started</Button>
                            </Link>
                        </div>
                    ) : (
                        <Popover>
                            <PopoverTrigger asChild>
                                <button
                                    className="flex items-center gap-2.5 rounded-full border border-border bg-card p-1 pr-3 hover:bg-secondary/60 transition-colors"
                                    aria-label="Open account menu"
                                >
                                    <Avatar className="h-8 w-8">
                                        <AvatarImage
                                            src={user?.profile?.profilePhoto}
                                            alt={user?.fullname}
                                        />
                                        <AvatarFallback className="bg-primary/15 text-primary text-xs font-semibold">
                                            {getInitials(user?.fullname)}
                                        </AvatarFallback>
                                    </Avatar>
                                    <span className="text-sm font-medium max-w-[120px] truncate">
                                        {user?.fullname?.split(" ")[0]}
                                    </span>
                                </button>
                            </PopoverTrigger>
                            <PopoverContent align="end" className="w-72 p-3 rounded-2xl">
                                <div className="flex items-center gap-3 pb-3 border-b border-border">
                                    <Avatar className="h-10 w-10">
                                        <AvatarImage
                                            src={user?.profile?.profilePhoto}
                                            alt={user?.fullname}
                                        />
                                        <AvatarFallback className="bg-primary/15 text-primary text-sm font-semibold">
                                            {getInitials(user?.fullname)}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div className="min-w-0">
                                        <h4 className="font-semibold text-sm truncate">
                                            {user?.fullname}
                                        </h4>
                                        <p className="text-xs text-muted-foreground truncate">
                                            {user?.profile?.bio || user?.email}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex flex-col gap-1 pt-2">
                                    {user?.role === "student" && (
                                        <>
                                            <Link
                                                to="/profile"
                                                className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm hover:bg-secondary transition-colors"
                                            >
                                                <User2 className="h-4 w-4 text-muted-foreground" />
                                                Profile & Applications
                                            </Link>
                                            <Link
                                                to="/saved"
                                                className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm hover:bg-secondary transition-colors"
                                            >
                                                <Bookmark className="h-4 w-4 text-muted-foreground" />
                                                Saved Jobs
                                                {user?.savedJobs?.length > 0 && (
                                                    <span className="ml-auto text-xs bg-secondary px-2 py-0.5 rounded-full">
                                                        {user.savedJobs.length}
                                                    </span>
                                                )}
                                            </Link>
                                        </>
                                    )}
                                    {user?.role === "recruiter" && (
                                        <Link
                                            to="/admin/dashboard"
                                            className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm hover:bg-secondary transition-colors"
                                        >
                                            <LayoutDashboard className="h-4 w-4 text-muted-foreground" />
                                            Recruiter Dashboard
                                        </Link>
                                    )}
                                    <button
                                        onClick={logoutHandler}
                                        className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm text-destructive hover:bg-destructive/10 transition-colors text-left"
                                    >
                                        <LogOut className="h-4 w-4" />
                                        Sign out
                                    </button>
                                </div>
                            </PopoverContent>
                        </Popover>
                    )}
                </div>

                {/* Mobile controls */}
                <div className="flex md:hidden items-center gap-1.5">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={toggleTheme}
                        aria-label="Toggle theme"
                        className="rounded-full"
                    >
                        {theme === "dark" ? (
                            <Sun className="h-4 w-4" />
                        ) : (
                            <Moon className="h-4 w-4" />
                        )}
                    </Button>
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setMobileOpen((prev) => !prev)}
                        aria-label="Toggle navigation menu"
                        className="rounded-full"
                    >
                        {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </Button>
                </div>
            </div>

            {/* Mobile Drawer */}
            {mobileOpen && (
                <div className="md:hidden border-t border-border bg-background px-4 py-4 space-y-3">
                    {user && (
                        <div className="flex items-center gap-3 pb-3 border-b border-border">
                            <Avatar className="h-10 w-10">
                                <AvatarImage src={user?.profile?.profilePhoto} />
                                <AvatarFallback className="bg-primary/15 text-primary text-sm font-semibold">
                                    {getInitials(user?.fullname)}
                                </AvatarFallback>
                            </Avatar>
                            <div className="min-w-0">
                                <p className="font-semibold text-sm truncate">{user.fullname}</p>
                                <p className="text-xs text-muted-foreground capitalize">
                                    {user.role === "student" ? "Candidate" : "Recruiter"}
                                </p>
                            </div>
                        </div>
                    )}

                    <div className="flex flex-col gap-1">
                        {navLinks.map((item) => (
                            <Link
                                key={item.to}
                                to={item.to}
                                onClick={() => setMobileOpen(false)}
                                className={cn(
                                    "px-3 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2",
                                    isActive(item.to)
                                        ? "bg-secondary text-foreground font-semibold"
                                        : "text-muted-foreground hover:bg-secondary/60"
                                )}
                            >
                                {item.icon && <item.icon className="h-4 w-4" />}
                                {item.label}
                            </Link>
                        ))}
                        {user?.role === "student" && (
                            <Link
                                to="/profile"
                                onClick={() => setMobileOpen(false)}
                                className={cn(
                                    "px-3 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2",
                                    isActive("/profile")
                                        ? "bg-secondary text-foreground font-semibold"
                                        : "text-muted-foreground hover:bg-secondary/60"
                                )}
                            >
                                <User2 className="h-4 w-4" />
                                Profile & Applications
                            </Link>
                        )}
                        {user?.role === "recruiter" && (
                            <Link
                                to="/admin/jobs/create"
                                onClick={() => setMobileOpen(false)}
                                className="px-3 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 text-primary"
                            >
                                <PlusCircle className="h-4 w-4" />
                                Post a New Job
                            </Link>
                        )}
                    </div>

                    <div className="pt-2 border-t border-border">
                        {!user ? (
                            <div className="grid grid-cols-2 gap-2">
                                <Link to="/login" onClick={() => setMobileOpen(false)}>
                                    <Button variant="outline" className="w-full rounded-full">
                                        Sign in
                                    </Button>
                                </Link>
                                <Link to="/signup" onClick={() => setMobileOpen(false)}>
                                    <Button className="w-full rounded-full">Get Started</Button>
                                </Link>
                            </div>
                        ) : (
                            <Button
                                variant="ghost"
                                onClick={logoutHandler}
                                className="w-full justify-start text-destructive hover:bg-destructive/10 rounded-xl gap-2"
                            >
                                <LogOut className="h-4 w-4" />
                                Sign out
                            </Button>
                        )}
                    </div>
                </div>
            )}
        </header>
    );
};

export default Navbar;
