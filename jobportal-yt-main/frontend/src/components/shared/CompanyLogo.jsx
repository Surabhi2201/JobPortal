import React, { useState } from "react";
import { getInitials } from "@/lib/formatters";
import { cn } from "@/lib/utils";

const CompanyLogo = ({ src, name = "Company", size = "md", className = "" }) => {
    const [imgError, setImgError] = useState(false);

    const sizeClasses = {
        sm: "h-9 w-9 text-xs rounded-lg",
        md: "h-12 w-12 text-sm rounded-xl",
        lg: "h-16 w-16 text-lg rounded-2xl",
    };

    if (src && !imgError) {
        return (
            <div
                className={cn(
                    "shrink-0 overflow-hidden border border-border bg-background flex items-center justify-center",
                    sizeClasses[size] || sizeClasses.md,
                    className
                )}
            >
                <img
                    src={src}
                    alt={`${name} logo`}
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover"
                />
            </div>
        );
    }

    return (
        <div
            className={cn(
                "shrink-0 border border-border bg-secondary text-foreground font-serif font-semibold flex items-center justify-center select-none",
                sizeClasses[size] || sizeClasses.md,
                className
            )}
            aria-label={name}
        >
            {getInitials(name)}
        </div>
    );
};

export default CompanyLogo;
