"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";

export const BlogSection = () => {
    const posts = [
        {
            title: "魔法の国へ、家族の休日",
            date: "2025.11.15",
            category: "Family Trip",
            image: "/images/blog/disney.png",
            desc: "週末は久しぶりにディズニーランドへ。お城が見えた瞬間のサラの瞳の輝き！パパもママも童心に帰って、朝から晩まで遊び尽くしました。カイチも（お腹の中で？）楽しんでたかな？"
        },
        {
            title: "里帰り、一宮への旅立ち",
            date: "2025.12.28",
            category: "Life Event",
            image: "/images/blog/ichinomiya.png",
            desc: "年末年始は一宮へ。カイチの出産に向けて、アンナの里帰りです。冬の澄んだ空気の中、新しい家族を迎える準備と、少しの緊張感。家族みんなで過ごす、温かい年越しになりそうです。"
        },
        {
            title: "サラの英語スピーチ発表会",
            date: "2026.01.07",
            category: "Growth",
            image: "/images/blog/sara_english.png",
            desc: "World Family Englishのイベントに参加。大勢の前で堂々と英語を話すサラの姿に、パパもママも感動！日々の積み重ねが、こんなに素敵な自信に繋がっているなんて。"
        },
        {
            title: "フィリピン出張",
            date: "2026.01.09 - 01.19",
            category: "Global Work",
            image: "/images/blog/philippines.png",
            desc: "年明け早々、熱気あふれるマニラへ10日間の出張。アジアの成長パワーを肌で感じながらのビジネスミーティング。家族と離れるのは寂しいけれど、この経験がまた新しい視座をくれるはず。"
        },
        {
            title: "カイチに会えるまで、あと少し",
            date: "2026.01.25",
            category: "Maternity",
            image: "/images/blog/maternity.png",
            desc: "アンナの妊婦健診へ。エコー写真は元気いっぱい！出産予定日までカウントダウン。名前を呼んで話しかけるサラお姉ちゃんと、穏やかなマタニティライフ。もうすぐ会えるね、カイチ！"
        }
    ];

    return (
        <section id="blog" className="py-12 md:py-24 bg-white/50 backdrop-blur-sm">
            <div className="container mx-auto px-4 md:px-6">

                <div className="flex items-end justify-between mb-8 md:mb-12">
                    <div>
                        <span className="text-xs md:text-sm font-bold tracking-widest text-orange-400 uppercase">Our Journal</span>
                        <h2 className="text-2xl md:text-4xl font-serif font-bold mt-2">Family Logs</h2>
                    </div>
                    <button className="flex items-center gap-2 text-xs md:text-sm font-medium hover:gap-3 transition-all">
                        View All <ArrowUpRight className="h-4 w-4" />
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {posts.map((post, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100 group flex flex-col h-full"
                        >
                            <div className="relative h-48 w-full overflow-hidden shrink-0">
                                <Image
                                    src={post.image}
                                    alt={post.title}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-600">
                                    {post.category}
                                </div>
                            </div>
                            <div className="p-4 md:p-6 flex flex-col grow">
                                <div className="text-xs text-gray-400 mb-2 font-mono">{post.date}</div>
                                <h3 className="text-lg md:text-xl font-bold font-serif mb-2 md:mb-3 leading-tight text-gray-800">
                                    {post.title}
                                </h3>
                                <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 mb-4 grow">
                                    {post.desc}
                                </p>
                                <div className="mt-auto pt-4 border-t border-gray-50">
                                    <button className="text-orange-400 text-sm font-bold flex items-center gap-1 hover:gap-2 transition-all">
                                        Read Story <ArrowRight className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
};
