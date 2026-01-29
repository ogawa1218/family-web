"use client";

import { motion } from "framer-motion";
import { Disc3, Utensils, BookOpen, ExternalLink } from "lucide-react";

export const CollectionsSection = () => {
    return (
        <section id="collections" className="py-24 bg-[#FFFBF0] text-gray-700">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-serif font-bold">Weekend Vibes</h2>
                    <p className="text-gray-400 mt-2 font-handwriting">Music, Food, and Wisdom.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                    {/* MUSIC: Suno AI & Favs */}
                    <motion.div
                        whileHover={{ y: -5 }}
                        className="bg-white p-8 rounded-2xl shadow-sm border border-orange-100 flex flex-col items-center text-center relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                            <Disc3 className="w-24 h-24 text-orange-300" />
                        </div>
                        <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center text-orange-500 mb-6">
                            <Disc3 className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-bold font-serif mb-2">AI Lullabies</h3>
                        <p className="text-sm text-gray-500 mb-6">Suno AIで作る、カイチのための眠り歌。</p>
                        <ul className="text-left w-full space-y-3 text-sm font-medium text-gray-600">
                            <li className="flex items-center gap-2 border-b border-gray-100 pb-2">
                                <span className="text-xs text-orange-400">01</span> It's a Small World
                                <span className="text-[10px] bg-orange-100 text-orange-600 px-1 rounded ml-auto">Sara's Fav</span>
                            </li>
                            <li className="flex items-center gap-2 border-b border-gray-100 pb-2 opacity-50">
                                <span className="text-xs text-orange-400">02</span> (Coming Soon: Suno AI Lullaby)
                            </li>
                            <li className="flex items-center gap-2 border-b border-gray-100 pb-2 opacity-50">
                                <span className="text-xs text-orange-400">03</span> (Coming Soon: White Noise)
                            </li>
                        </ul>
                    </motion.div>

                    {/* RECIPE (Unchanged for now, keeping the balance) */}
                    <motion.div
                        whileHover={{ y: -5 }}
                        className="bg-white p-8 rounded-2xl shadow-sm border border-green-100 flex flex-col items-center text-center relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                            <Utensils className="w-24 h-24 text-green-300" />
                        </div>
                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-500 mb-6">
                            <Utensils className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-bold font-serif mb-2">Anna's Kitchen</h3>
                        <p className="text-sm text-gray-500 mb-6">心と体が整う、我が家の定番。</p>
                        <div className="w-full bg-green-50 rounded-xl p-4 text-left">
                            <p className="font-bold text-green-700 mb-1">とろうまキムチチゲ</p>
                            <p className="text-xs text-green-600 mb-3">Time: 30min / Spicy: ★★★</p>
                            <p className="text-xs text-gray-500 leading-relaxed">
                                辛さの中に旨味たっぷり。寒い日も一気に元気が湧いてくる、ママ特製のスタミナ料理。
                            </p>
                        </div>
                    </motion.div>

                    {/* BOOK: Gemini Stories */}
                    <motion.div
                        whileHover={{ y: -5 }}
                        className="bg-white p-8 rounded-2xl shadow-sm border border-blue-100 flex flex-col items-center text-center relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                            <BookOpen className="w-24 h-24 text-blue-300" />
                        </div>
                        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-500 mb-6">
                            <BookOpen className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-bold font-serif mb-2">Gemini Library</h3>
                        <p className="text-sm text-gray-500 mb-6">AIが紡ぐ、世界に一つの物語。</p>
                        <div className="w-full border-l-4 border-blue-200 pl-4 text-left">
                            <p className="font-bold text-gray-700">Minnie's Magical Day</p>
                            <p className="text-xs text-gray-400 mb-2">For: Sara & Kaichi</p>
                            <p className="text-sm italic text-gray-500">
                                "サラが大好きなミニーちゃんと一緒に、夢の国へ冒険に出かけるお話..."
                            </p>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};
