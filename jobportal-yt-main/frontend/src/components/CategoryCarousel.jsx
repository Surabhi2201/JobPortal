import React from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setSearchedQuery } from "@/redux/jobSlice";
import {
    Code2,
    Cpu,
    Database,
    Layers,
    Palette,
    Server,
    Smartphone,
    Terminal,
} from "lucide-react";

const CATEGORIES = [
    { label: "Frontend Developer", icon: Code2, subtitle: "React, TypeScript, UI" },
    { label: "Backend Developer", icon: Server, subtitle: "APIs, Node, Systems" },
    { label: "Full Stack Developer", icon: Layers, subtitle: "End-to-end web apps" },
    { label: "UI/UX Designer", icon: Palette, subtitle: "Design systems & craft" },
    { label: "Data Science", icon: Database, subtitle: "Analytics & modeling" },
    { label: "AI & ML", icon: Cpu, subtitle: "Applied intelligence" },
    { label: "DevOps Engineer", icon: Terminal, subtitle: "Cloud & reliability" },
    { label: "Mobile Developer", icon: Smartphone, subtitle: "iOS, Android, React Native" },
];

const CategoryCarousel = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const searchJobHandler = (query) => {
        dispatch(setSearchedQuery(query));
        navigate("/jobs");
    };

    return (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                        Browse by Discipline
                    </p>
                    <h2 className="font-serif text-2xl sm:text-3xl font-semibold mt-1">
                        Explore specialized tracks
                    </h2>
                </div>
                <button
                    onClick={() => searchJobHandler("")}
                    className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors self-start sm:self-auto"
                >
                    View all disciplines →
                </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                {CATEGORIES.map((cat) => {
                    const Icon = cat.icon;
                    return (
                        <button
                            key={cat.label}
                            onClick={() => searchJobHandler(cat.label)}
                            className="group text-left rounded-2xl border border-border bg-card p-4 hover:border-primary/40 hover:shadow-sm transition-all"
                        >
                            <div className="h-9 w-9 rounded-xl bg-secondary text-foreground group-hover:bg-primary group-hover:text-primary-foreground flex items-center justify-center transition-colors mb-3">
                                <Icon className="h-4 w-4" />
                            </div>
                            <p className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors">
                                {cat.label}
                            </p>
                            <p className="text-xs text-muted-foreground mt-0.5">{cat.subtitle}</p>
                        </button>
                    );
                })}
            </div>
        </section>
    );
};

export default CategoryCarousel;
