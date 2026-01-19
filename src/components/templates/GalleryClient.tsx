"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { urlFor } from "@/sanity/image";
import { ChevronLeft, ChevronRight, ImageIcon } from "lucide-react";
import { useState } from "react";

interface GalleryItem {
    images: any[];
    caption: string;
}

interface GalleryClientProps {
    images: GalleryItem[];
}

export default function GalleryClient({ images }: GalleryClientProps) {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    return (
        <main className="min-h-screen pt-24 pb-12 px-6">
            <div className="container mx-auto max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-4xl md:text-6xl font-bold mb-4">Visual <span className="text-blue-500">Exhibit</span></h1>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Glimpses into our world and the moments that define us.
                    </p>
                </motion.div>

                <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
                    {images.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="break-inside-avoid"
                        >
                            <div className="relative glass-card overflow-hidden rounded-xl group">
                                {item.images && item.images.length > 0 ? (
                                    <div className="relative aspect-video">
                                        <div className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide h-full">
                                            {item.images.map((img, imgIndex) => (
                                                <div key={imgIndex} className="min-w-full h-full snap-center relative">
                                                    <Image
                                                        src={urlFor(img).width(800).url()}
                                                        alt={item.caption || `Gallery Image ${imgIndex + 1}`}
                                                        fill
                                                        className="object-cover"
                                                    />
                                                </div>
                                            ))}
                                        </div>
                                        {item.images.length > 1 && (
                                            <div className="absolute top-2 right-2 bg-black/50 backdrop-blur-md px-2 py-1 rounded-md text-xs text-white flex items-center gap-1">
                                                <ImageIcon size={12} />
                                                {item.images.length}
                                            </div>
                                        )}
                                    </div>
                                ) : (
                                    <div className="aspect-video bg-gray-800 flex items-center justify-center text-gray-500">
                                        No Images
                                    </div>
                                )}

                                <div className="p-4 bg-black/40 backdrop-blur-sm border-t border-white/10">
                                    <p className="text-white/90 text-sm font-medium">{item.caption}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </main>
    );
}
