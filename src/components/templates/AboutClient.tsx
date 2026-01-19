"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Github, Instagram, Linkedin, Twitter, Youtube, Mail } from "lucide-react";

const team = [
    {
        name: "Sulaiman Shabir",
        role: "Co-Leader & Main Developer",
        bio: "Leading the development of Hečhun. Passionate about preserving Kashmiri language through code.",
        image: "https://hdbmcwmgolmxmtllaclx.supabase.co/storage/v1/object/public/images/helpsulaiman.jpeg",
        socials: {
            github: "https://github.com/helpsulaiman",
            instagram: "https://instagram.com/helpsulaiman.clicks",
            linkedin: "https://linkedin.com/in/helpsulaiman"
        }
    },
    {
        name: "Tehniyah Rayaz",
        role: "Co-Leader & Creative Lead",
        bio: "Driving the creative vision of Hečhun. Ensuring our visual language resonates with the culture.",
        image: "https://hdbmcwmgolmxmtllaclx.supabase.co/storage/v1/object/public/images/tehniyah2.jpg",
        socials: {}
    },
    {
        name: "Furqan Malik",
        role: "Content & Research",
        bio: "Curating idioms and verifying cultural accuracy. Deeply invested in authentic representation.",
        image: "https://hdbmcwmgolmxmtllaclx.supabase.co/storage/v1/object/public/images/furqan.jpg",
        socials: {
            instagram: "https://instagram.com/ffurqann18"
        }
    },
    {
        name: "Farees Ahmed",
        role: "UX & Content Curation",
        bio: "Enhancing user experience and content flow. Making learning Kashmiri seamless and fun.",
        image: "https://hdbmcwmgolmxmtllaclx.supabase.co/storage/v1/object/public/images/Farees2.jpg",
        socials: {
            instagram: "https://instagram.com/ahangerfarees"
        }
    },
    {
        name: "Anha Nabi",
        role: "Content Verification",
        bio: "Ensuring the correctness of every idiom. Committed to linguistic precision.",
        image: "https://hdbmcwmgolmxmtllaclx.supabase.co/storage/v1/object/public/images/DYDsSpiritDark.png",
        socials: {}
    }
];

export default function AboutClient() {
    return (
        <main className="min-h-screen pt-24 pb-12 px-6">
            <div className="container mx-auto max-w-4xl">
                {/* Intro Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    {/* Team Logo */}
                    <div className="relative w-48 h-48 mx-auto mb-8">
                        <Image
                            src="https://hdbmcwmgolmxmtllaclx.supabase.co/storage/v1/object/public/images/DYDsSpiritDark.png"
                            alt="DYD Spirit Logo"
                            fill
                            className="object-contain dark:block hidden"
                        />
                        <Image
                            src="https://hdbmcwmgolmxmtllaclx.supabase.co/storage/v1/object/public/images/DYDsSpiritLight.png"
                            alt="DYD Spirit Logo"
                            fill
                            className="object-contain dark:hidden block"
                        />
                    </div>

                    <h1 className="text-4xl md:text-6xl font-bold mb-6">About <span className="text-blue-500">DYD Spirit</span></h1>
                    <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed max-w-2xl mx-auto">
                        We are a group of passionate students from the <strong>University of Kashmir</strong>, part of the innovative <strong>Design Your Degree (DYD)</strong> program.
                        Beyond digitally preserving Kashmiri idioms, we have built <strong>Hečhun</strong>—an interactive learning platform designed to teach the language to a new generation, ensuring our rich linguistic heritage thrives.
                    </p>
                </motion.div>

                {/* Team Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-24"
                >
                    <h2 className="text-3xl font-bold text-center mb-12">Meet the <span className="text-blue-500">Creators</span></h2>

                    <div className="grid md:grid-cols-2 gap-8">
                        {team.map((member, index) => (
                            <motion.div
                                key={member.name}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="glass-card p-6 rounded-2xl flex flex-col items-center text-center group border border-gray-300 dark:border-white/20 shadow-md hover:shadow-xl transition-all duration-300"
                            >
                                <div className="relative w-32 h-32 mb-6 rounded-full overflow-hidden border-4 border-blue-500/20 group-hover:border-blue-500/50 transition-all duration-300">
                                    <Image
                                        src={member.image}
                                        alt={member.name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                                <p className="text-blue-500 dark:text-blue-400 text-sm mb-4 uppercase tracking-wider font-semibold">{member.role}</p>
                                <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 leading-relaxed">
                                    {member.bio}
                                </p>

                                <div className="flex gap-4 mt-auto">
                                    {member.socials?.github && (
                                        <a href={member.socials.github} target="_blank" rel="noopener noreferrer" className="p-2 bg-black/5 dark:bg-white/5 rounded-full hover:bg-blue-600 hover:text-white transition-all text-gray-500 dark:text-gray-400">
                                            <Github size={18} />
                                        </a>
                                    )}
                                    {member.socials?.linkedin && (
                                        <a href={member.socials.linkedin} target="_blank" rel="noopener noreferrer" className="p-2 bg-black/5 dark:bg-white/5 rounded-full hover:bg-blue-600 hover:text-white transition-all text-gray-500 dark:text-gray-400">
                                            <Linkedin size={18} />
                                        </a>
                                    )}
                                    {member.socials?.instagram && (
                                        <a href={member.socials.instagram} target="_blank" rel="noopener noreferrer" className="p-2 bg-black/5 dark:bg-white/5 rounded-full hover:bg-blue-600 hover:text-white transition-all text-gray-500 dark:text-gray-400">
                                            <Instagram size={18} />
                                        </a>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Contact Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-24 text-center"
                >
                    <h2 className="text-3xl font-bold mb-8">Contact Us</h2>
                    <div className="glass-card p-8 md:p-12">
                        <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
                            Have questions, suggestions, or just want to say hello? We'd love to hear from you.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <a href="mailto:dydspirit@gmail.com" className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full transition-transform hover:scale-105 font-medium">
                                <Mail size={18} />
                                <span>Email Us</span>
                            </a>
                            <a href="https://instagram.com/helpsulaiman.clicks" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 bg-pink-600 hover:bg-pink-700 text-white rounded-full transition-transform hover:scale-105 font-medium">
                                <Instagram size={18} />
                                <span>Instagram</span>
                            </a>
                        </div>
                    </div>
                </motion.div>
            </div>
        </main>
    );
}
