export const daysAgoLabel = (mongodbTime) => {
    if (!mongodbTime) return "Recently";
    const createdAt = new Date(mongodbTime);
    const currentTime = new Date();
    const diffMs = Math.max(0, currentTime - createdAt);
    const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    if (days === 0) return "Today";
    if (days === 1) return "1d ago";
    if (days < 7) return `${days}d ago`;
    const weeks = Math.floor(days / 7);
    if (weeks < 5) return `${weeks}w ago`;
    const months = Math.floor(days / 30);
    return `${months}mo ago`;
};

export const formatDate = (dateStr) => {
    if (!dateStr) return "—";
    return new Date(dateStr).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    });
};

export const formatSalary = (salary) => {
    if (salary === undefined || salary === null || salary === "") return "Competitive";
    return `${salary} LPA`;
};

export const getInitials = (name = "") => {
    const parts = String(name).trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "JP";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
};

export const STATUS_STYLES = {
    pending:
        "bg-amber-500/12 text-amber-700 dark:text-amber-300 border-amber-500/25",
    accepted:
        "bg-emerald-600/12 text-emerald-700 dark:text-emerald-300 border-emerald-600/25",
    rejected:
        "bg-rose-600/12 text-rose-700 dark:text-rose-300 border-rose-600/25",
};
