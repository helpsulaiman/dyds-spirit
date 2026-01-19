"use client";

import { motion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import Image from "next/image";
import { urlFor } from "@/sanity/image";
import { useState } from "react";

interface Project {
    title: string;
    description: string;
    image: any;
    link: string;
    tags: string[];
    isFeatured: boolean;
}

interface ProjectsClientProps {
    projects: Project[];
}

export default function ProjectsClient({ projects }: ProjectsClientProps) {
    // Render all Sanity projects in the grid, as the featured ones are hardcoded now.
    const regularProjects = projects;
    const [activeProjectIndex, setActiveProjectIndex] = useState<number | null>(null);
    const [selectedPdf, setSelectedPdf] = useState<string | null>(null);

    const handleProjectClick = (link: string, e: React.MouseEvent) => {
        e.stopPropagation();

        let urlToOpen = link;

        // Handle Google Drive links to make them embeddable
        if (link.includes("drive.google.com")) {
            urlToOpen = link.replace(/\/view.*/, "/preview").replace(/\/edit.*/, "/preview");
        }

        setSelectedPdf(urlToOpen);
    };

    return (
        <main className="min-h-screen pt-24 pb-12 px-6 relative">
            {/* PDF Modal */}
            {selectedPdf && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/80 backdrop-blur-sm" onClick={() => setSelectedPdf(null)}>
                    <div className="relative w-full max-w-5xl h-[85vh] bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden shadow-2xl flex flex-col" onClick={e => e.stopPropagation()}>
                        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800">
                            <h3 className="font-bold text-lg">Project Report</h3>
                            <div className="flex items-center gap-2">
                                <a href={selectedPdf} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-500 hover:underline mr-4">
                                    Open in New Tab
                                </a>
                                <button
                                    onClick={() => setSelectedPdf(null)}
                                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
                                >
                                    <X size={20} />
                                </button>
                            </div>
                        </div>
                        <div className="flex-1 bg-gray-100 dark:bg-black/50 relative">
                            <iframe
                                src={selectedPdf}
                                className="w-full h-full"
                                title="Project Report PDF"
                                allow="autoplay"
                            />
                        </div>
                    </div>
                </div>
            )}

            <div className="container mx-auto max-w-6xl">
                {/* ... Header and Featured Projects ... */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-4xl md:text-6xl font-bold mb-4">Our <span className="text-blue-500">Projects</span></h1>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        A showcase of our innovation and dedication to pushing boundaries.
                    </p>
                </motion.div>

                {/* Featured Project: Hečhun */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="mb-12"
                >
                    <div className="glass-card overflow-hidden rounded-2xl group relative border border-gray-300 dark:border-white/20 shadow-lg hover:shadow-xl transition-all duration-300">
                        <div className="grid md:grid-cols-2 gap-8 items-center">
                            <div className="order-2 md:order-1 p-8 md:p-12 flex flex-col justify-center">
                                <div className="flex items-center gap-2 mb-4">
                                    <span className="px-3 py-1 bg-teal-500/10 dark:bg-teal-500/20 text-teal-600 dark:text-teal-400 rounded-full text-xs font-bold uppercase tracking-wider border border-teal-500/20">New</span>
                                    <span className="px-3 py-1 bg-green-500/10 dark:bg-green-500/20 text-green-600 dark:text-green-400 rounded-full text-xs font-bold uppercase tracking-wider border border-green-500/20">Ai Learning</span>
                                </div>
                                <h2 className="text-4xl md:text-5xl font-bold mb-4">Hečhun</h2>
                                <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                                    Your AI-powered companion for mastering Kashmiri. Learn continuously, effectively, and intuitively with our advanced language model integration.
                                </p>
                                <div className="flex gap-4">
                                    <a href="https://hechun.tech/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white rounded-full font-medium transition-colors">
                                        Explore Hečhun <ExternalLink size={18} />
                                    </a>
                                </div>
                            </div>
                            <div className="order-1 md:order-2 relative h-64 md:h-96 w-full overflow-hidden bg-gradient-to-bl from-teal-50 to-white dark:from-teal-900 dark:to-black p-8 flex items-center justify-center transition-colors duration-300">
                                <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.15)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.15)_1px,transparent_1px)] bg-[size:20px_20px] opacity-20" />
                                <div className="relative z-10 w-48 h-48 md:w-64 md:h-64 filter drop-shadow-[0_0_15px_rgba(20,184,166,0.3)] hover:drop-shadow-[0_0_25px_rgba(20,184,166,0.5)] transition-all duration-500">
                                    <Image
                                        src="/hechun_logo/hechun_full_dm.png"
                                        alt="Hečhun Logo"
                                        fill
                                        className="object-contain dark:block hidden"
                                    />
                                    <Image
                                        src="/hechun_logo/hechun_full_lm.png"
                                        alt="Hečhun Logo"
                                        fill
                                        className="object-contain dark:hidden block"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Featured Project: Kashwords */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="mb-16"
                >
                    <div className="glass-card overflow-hidden rounded-2xl group relative border border-gray-300 dark:border-white/20 shadow-lg hover:shadow-xl transition-all duration-300">
                        <div className="grid md:grid-cols-2 gap-8 items-center">
                            <div className="relative h-64 md:h-96 w-full overflow-hidden bg-gradient-to-br from-gray-100 to-white dark:from-gray-900 dark:to-black p-8 flex items-center justify-center transition-colors duration-300">
                                <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.15)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.15)_1px,transparent_1px)] bg-[size:20px_20px] opacity-20" />
                                <div className="relative z-10 w-48 h-48 md:w-64 md:h-64 filter drop-shadow-xl dark:drop-shadow-[0_0_15px_rgba(59,130,246,0.3)] hover:drop-shadow-2xl dark:hover:drop-shadow-[0_0_25px_rgba(59,130,246,0.5)] transition-all duration-500">
                                    <Image
                                        src="https://hdbmcwmgolmxmtllaclx.supabase.co/storage/v1/object/public/images/DYDsSpiritDark.png"
                                        alt="Kashwords Logo"
                                        fill
                                        className="object-contain dark:block hidden"
                                    />
                                    <Image
                                        src="https://hdbmcwmgolmxmtllaclx.supabase.co/storage/v1/object/public/images/DYDsSpiritLight.png"
                                        alt="Kashwords Logo"
                                        fill
                                        className="object-contain dark:hidden block"
                                    />
                                </div>
                            </div>
                            <div className="p-8 md:p-12 flex flex-col justify-center">
                                <div className="flex items-center gap-2 mb-4">
                                    <span className="px-3 py-1 bg-blue-500/10 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 rounded-full text-xs font-bold uppercase tracking-wider border border-blue-500/20">Featured</span>
                                    <span className="px-3 py-1 bg-purple-500/10 dark:bg-purple-500/20 text-purple-600 dark:text-purple-400 rounded-full text-xs font-bold uppercase tracking-wider border border-purple-500/20">EdTech</span>
                                </div>
                                <h2 className="text-4xl md:text-5xl font-bold mb-4">Kashwords</h2>
                                <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                                    An interactive learning platform designed to preserve and teach the Kashmiri language to the next generation. Experience a modern approach to linguistic heritage.
                                </p>
                                <div className="flex gap-4">
                                    <a href="https://kashwords.app" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-medium transition-colors">
                                        Visit Website <ExternalLink size={18} />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {regularProjects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 + (index * 0.1) }}
                            className="glass-card overflow-hidden group flex flex-col h-full rounded-xl cursor-pointer border border-gray-300 dark:border-white/20 shadow-md hover:shadow-xl transition-all duration-300"
                            onClick={() => setActiveProjectIndex(activeProjectIndex === index ? null : index)}
                        >
                            <div className="relative h-48 w-full overflow-hidden shrink-0">
                                {project.image && (
                                    <Image
                                        src={urlFor(project.image).url()}
                                        alt={project.title}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                )}
                                {/* Overlay: Visible on Hover OR if Active (Tapped) */}
                                <div className={`absolute inset-0 bg-black/50 transition-opacity flex items-center justify-center gap-4 ${activeProjectIndex === index ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                                    }`}>
                                    {project.link && (
                                        <button
                                            onClick={(e) => handleProjectClick(project.link, e)}
                                            className="p-3 bg-white rounded-full text-black hover:bg-blue-400 transition-colors"
                                        >
                                            <ExternalLink size={20} />
                                        </button>
                                    )}
                                </div>
                            </div>
                            <div className="p-6 flex flex-col grow">
                                <h3 className="text-xl font-bold mb-2 line-clamp-2">{project.title}</h3>
                                <p className="text-muted-foreground text-sm mb-4 line-clamp-3 grow">{project.description}</p>
                                <div className="flex flex-wrap gap-2 mt-auto">
                                    {project.tags?.map((tag) => (
                                        <span
                                            key={tag}
                                            className="px-3 py-1 bg-blue-500/10 dark:bg-blue-500/20 text-blue-600 dark:text-blue-300 rounded-full text-xs border border-blue-500/20"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </main>
    );
}
