"use client"
import { usePathname } from "next/navigation";
import General from "./General";
import Orders from "./Orders";

export default function ContentDashboard() {
    const pathname = usePathname();

    switch (pathname) {
        case "/dashboard":
            return <General />
        case "/pedidos":
            return <Orders />   
        case "/produtos":
            return
        case "/usuarios":
            return
        default:
            return <General />
    }
}