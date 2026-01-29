"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Camera } from "lucide-react";

const PHOTOS = [
    { id: 1, src: "/images/blog/disney.png", caption: "Disney Magic", rotate: "rotate-2", margin: "mt-0", z: 10 },
    { id: 2, src: "/images/blog/ichinomiya.png", caption: "Winter Trip", rotate: "-rotate-3", margin: "mt-12", z: 0 },
    { id: 3, src: "/images/members/masashi_v5.png", caption: "Dad's Run", rotate: "rotate-6", margin: "mt-4", z: 20 },
    { id: 4, src: "/images/blog/sara_english.png", caption: "Go Sara!", rotate: "-rotate-2", margin: "mt-16", z: 10 },
    { id: 5, src: "/images/members/anna_v4.png", caption: "Mom's Smile", rotate: "rotate-1", margin: "mt-8", z: 0 },
    { id: 6, src: "/images/blog/philippines.png", caption: "Work Mode", rotate: "-rotate-4", margin: "mt-2", z: 10 },
];

export const PhotoSection = () => {
    return (
        <section id="photo" className="py-24 bg-[#Fdfbf7] overflow-hidden relative">
            {/* Tape decor */}
            <div className="absolute top-0 left-0 w-full h-4 bg-orange-100/50 -rotate-1" />

            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        className="inline-flex items-center justify-center p-4 bg-white rounded-full shadow-lg mb-4 text-orange-400"
                    >
                        <Camera className="w-8 h-8" />
                    </motion.div>
                    <h2 className="text-4xl font-serif font-bold text-gray-700">Family Scrapbook</h2>
                    <p className="text-gray-400 mt-2 font-handwriting">Scatter the memories.</p>
                </div>

                {/* Scrapbook Layout */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-8 p-4 md:p-8">
                    {PHOTOS.map((photo, i) => (
                        <motion.div
                            key={photo.id}
                            initial={{ opacity: 0, scale: 0.8, y: 50 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ delay: i * 0.1, duration: 0.5 }}
                            whileHover={{
                                scale: 1.1,
                                rotate: 0,
                                zIndex: 50,
                                transition: { type: "spring", stiffness: 300 }
                            }}
                            className={`relative aspect-[4/3] bg-white p-3 shadow-lg rounded-sm ${photo.rotate} ${photo.margin} hover:shadow-2xl transition-shadow cursor-pointer`}
                            style={{ zIndex: photo.z }}
                        >
                            {/* Photo Frame */}
                            <div className="relative w-full h-full overflow-hidden bg-gray-100 border border-gray-100">
                                <Image
                                    src={photo.src}
                                    alt={photo.caption}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            {/* Tape Effect */}
                            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 bg-white/40 backdrop-blur-sm border-l border-r border-white/20 shadow-sm rotate-1" />

                            {/* Handwritten Caption */}
                            <div className="absolute -bottom-8 left-0 w-full text-center">
                                <span className="font-handwriting text-gray-400 text-lg">{photo.caption}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <button className="px-8 py-3 bg-white border-2 border-dashed border-gray-300 rounded-full text-gray-500 font-bold hover:border-orange-300 hover:text-orange-400 transition-colors">
                        Load More from Google Photos
                    </button>
                </div>
            </div>
        </section>
    );
};
