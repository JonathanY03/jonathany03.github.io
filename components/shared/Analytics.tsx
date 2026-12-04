"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { trackVisit } from "@/lib/analytics";

const Analytics = () => {
    const pathname = usePathname();
    useEffect(() => {
        trackVisit();
    }, [pathname]);
    return null;
}

export default Analytics;
