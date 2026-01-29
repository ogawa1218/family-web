"use client";

import { motion } from "framer-motion";
import { User, Music, Book, Heart } from "lucide-react"; // Icons potentially unused now, but keeping for reference
import Image from "next/image";

const MEMBERS = [
    {
        id: "masashi",
        name: "MASASHI",
        role: "Captain / Dad",
        color: "bg-blue-100",
        accent: "text-blue-500",
        image: "/images/members/masashi_v5.png", // Updated: Short Spiky Hair
        desc: "Running & Vibe Coding."
    },
    {
        id: "anna",
        name: "ANNA",
        role: "Chief / Mom",
        color: "bg-pink-100",
        accent: "text-pink-500",
        image: "/images/members/anna_v4.png", // Updated: No Frame Clean Layout
        desc: "Super Researcher."
    },
    {
        id: "sara",
        name: "SARA",
        role: "Princess / Sister",
        color: "bg-purple-100",
        accent: "text-purple-500",
        image: "/images/members/sara.png",
        desc: "Speaking English & Singing."
    },
    {
        id: "kaichi",
        name: "KAICHI",
        role: "Hero / Brother",
        color: "bg-green-100",
        accent: "text-green-500",
        image: "/images/members/kaichi.png",
        desc: "Curious Explorer."
    },
];

export const MembersSection = () => {
    return (
        <section id="members" className="py-24 bg-white relative">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-serif font-bold text-gray-700">Family Members</h2>
                    <p className="text-gray-400 mt-2 font-handwriting">Meet the Team.</p>
                </div>

                <div className="flex flex-wrap justify-center gap-8">
                    {MEMBERS.map((member, i) => (
                        <motion.div
                            key={member.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            whileHover={{ y: -10, rotate: i % 2 === 0 ? 2 : -2 }}
                            className={`group relative w-64 h-80 rounded-3xl p-6 ${member.color} shadow-sm border-2 border-white hover:shadow-xl hover:border-${member.accent} transition-all cursor-pointer`}
                        >
                            {/* Tape/Pin decoration top center */}
                            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gray-200 shadow-inner border border-gray-300" />

                            <div className="h-full flex flex-col items-center justify-between">
                                {/* Photo Circle */}
                                <div className="mt-4 p-1 rounded-full bg-white shadow-md relative w-24 h-24 overflow-hidden border-2 border-white">
                                    <Image
                                        src={member.image}
                                        alt={member.name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>

                                <div className="text-center">
                                    <h3 className={`text-2xl font-black font-handwriting tracking-widest ${member.accent}`}>
                                        {member.name}
                                    </h3>
                                    <p className="text-xs font-bold text-gray-500 uppercase mt-1 tracking-wider">
                                        {member.role}
                                    </p>
                                </div>

                                <div className="w-full bg-white/50 rounded-xl p-4 text-center text-sm font-serif text-gray-600">
                                    {member.desc}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
