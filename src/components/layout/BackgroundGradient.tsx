"use client";

import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

const gradients = {
    "/": {
        top: "bg-blue-600/20",
        bottom: "bg-purple-600/10",
        topColor: "rgba(37, 99, 235, 0.2)",    // blue-600/20
        bottomColor: "rgba(147, 51, 234, 0.1)" // purple-600/10
    },
    "/projects": {
        top: "bg-purple-600/20",
        bottom: "bg-indigo-600/10",
        topColor: "rgba(147, 51, 234, 0.2)",   // purple-600/20
        bottomColor: "rgba(79, 70, 229, 0.1)"  // indigo-600/10
    },
    "/about": {
        top: "bg-teal-600/15",
        bottom: "bg-emerald-600/10",
        topColor: "rgba(13, 148, 136, 0.15)",  // teal-600/15
        bottomColor: "rgba(5, 150, 105, 0.1)"  // emerald-600/10
    },
    "/contact": {
        top: "bg-rose-600/15",
        bottom: "bg-orange-600/10",
        topColor: "rgba(225, 29, 72, 0.15)",   // rose-600/15
        bottomColor: "rgba(234, 88, 12, 0.1)"  // orange-600/10
    },
    "/gallery": {
        top: "bg-pink-600/15",
        bottom: "bg-cyan-600/10",
        topColor: "rgba(219, 39, 119, 0.15)",  // pink-600/15
        bottomColor: "rgba(8, 145, 178, 0.1)"  // cyan-600/10
    }
};

export default function BackgroundGradient() {
    const pathname = usePathname();
    // Default to home gradient if route not found
    const currentGradient = gradients[pathname as keyof typeof gradients] || gradients["/"];

    return (
        <>
            <motion.div
                initial={false}
                animate={{
                    backgroundColor: currentGradient.topColor
                }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                className="fixed top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] rounded-full blur-[120px] pointer-events-none -z-50"
            />
            <motion.div
                initial={false}
                animate={{
                    backgroundColor: currentGradient.bottomColor
                }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                className="fixed bottom-0 right-0 w-[800px] h-[600px] rounded-full blur-[100px] pointer-events-none -z-50"
            />
        </>
    );
}
