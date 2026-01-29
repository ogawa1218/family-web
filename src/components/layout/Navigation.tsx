"use client";

import { Heart } from "lucide-react";

export const Navigation = () => {
    const handleScroll = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    const NAV_ITEMS = [
        { label: "ABOUT", id: "about" },
        { label: "MEMBERS", id: "members" },
        { label: "COLLECTIONS", id: "collections" },
        { label: "BLOG", id: "blog" },
        { label: "PHOTO", id: "photo" },
    ];

    return (
        <nav className="fixed top-0 z-50 flex w-full justify-between px-8 py-6 font-handwriting bg-white/0 hover:bg-white/80 transition-colors duration-300">
            <div className="flex items-center gap-2 text-xl font-bold tracking-widest text-[#5d5d5d]" translate="no">
                <Heart className="h-6 w-6 text-pink-400" fill="currentColor" />
                <span>Family Vibe</span>
            </div>
            <ul className="flex gap-6 text-sm font-medium">
                {NAV_ITEMS.map((item) => (
                    <li
                        key={item.label}
                        onClick={() => handleScroll(item.id)}
                        className="cursor-pointer hover:text-orange-400 hover:underline decoration-wavy underline-offset-4 transition-all"
                        translate="no"
                    >
                        {item.label}
                    </li>
                ))}
            </ul>
        </nav>
    );
};
