import React from "react";

const BrandMark = ({ className = "h-7 w-7" }) => {
    return (
        <svg
            viewBox="0 0 64 64"
            fill="none"
            className={className}
            aria-hidden="true"
        >
            <rect width="64" height="64" rx="16" className="fill-foreground" />
            <path
                d="M24 22V19C24 16.7909 25.7909 15 28 15H36C38.2091 15 40 16.7909 40 19V22"
                className="stroke-background"
                strokeWidth="3.5"
                strokeLinecap="round"
            />
            <rect
                x="14"
                y="22"
                width="36"
                height="26"
                rx="6"
                className="stroke-background"
                strokeWidth="3.5"
            />
            <path
                d="M14 33H50"
                className="stroke-background/45"
                strokeWidth="2.8"
            />
            <circle cx="32" cy="33" r="4.5" className="fill-primary" />
        </svg>
    );
};

export default BrandMark;
