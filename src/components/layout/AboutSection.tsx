"use client";

import { motion } from "framer-motion";
import { FloatingWrapper } from "@/hooks/useFloatingAnimation";
import Image from "next/image";

export const AboutSection = () => {
    return (
        <section id="about" className="relative w-full py-32 overflow-hidden">
            {/* Background Decor (Soft Circles) */}
            <div className="absolute top-20 left-[-10%] h-96 w-96 rounded-full bg-orange-100/50 blur-3xl" />
            <div className="absolute bottom-20 right-[-10%] h-[500px] w-[500px] rounded-full bg-pink-100/40 blur-3xl" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col md:flex-row gap-16 items-center">

                    {/* Left: Magazine Style Text (Vertical & Horizontal mix) */}
                    <div className="md:w-1/2 relative min-h-[400px]">
                        <FloatingWrapper delay={0.2} className="absolute left-0 top-0">
                            <h3 className="text-3xl font-serif font-bold text-gray-800 leading-tight">
                                日常を、<br />
                                もっと<span className="text-orange-400">カラフル</span>に。<br />
                                もっと<span className="text-blue-400">自由に</span>。
                            </h3>
                            <div className="space-y-4 text-gray-600 font-sans leading-relaxed">
                                <p>
                                    ようこそ、Family Vibeへ。ここは私たち4人家族の「デジタルなリビングルーム」です。
                                </p>
                                <p>
                                    戦略家のパパ、探究心旺盛なママ、歌うことが大好きなサラ、そして未来を発明するカイチ。
                                    性格も好きなこともバラバラな私たちですが、共通しているのは<b>「知的好奇心」</b>と<b>「心地よいVibe」</b>を大切にしていること。
                                </p>
                                <p>
                                    週末の冒険も、日々の小さな発見も。
                                    アルバムの1ページをめくるように、私たちの時間をここに綴っていきます。
                                </p>
                            </div>
                        </FloatingWrapper>
                    </div>

                    {/* Right: Floating Photos */}
                    <div className="md:w-1/2 grid grid-cols-2 gap-4">
                        {[
                            "/images/members/masashi_v5.png",
                            "/images/members/anna_v4.png",
                            "/images/members/sara.png",
                            "/images/members/kaichi.png"
                        ].map((src, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ scale: 1.1, rotate: i % 2 === 0 ? 5 : -5 }}
                                className={`relative h-48 w-48 rounded-full overflow-hidden border-4 border-white shadow-xl ${i % 2 === 0 ? 'mt-12' : ''}`}
                            >
                                <Image
                                    src={src}
                                    alt="Family Member"
                                    fill
                                    className="object-cover"
                                />
                            </motion.div>
                        ))}
                    </div>

                </div>
            </div >
        </section >
    );
};
