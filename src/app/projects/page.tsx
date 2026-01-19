
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import Image from "next/image";

import { client } from "@/sanity/client";
import ProjectsClient from "@/components/templates/ProjectsClient";

async function getProjects() {
    const query = `*[_type == "project"] | order(_createdAt desc) {
        title,
        description,
        image,
        link,
        tags,
        isFeatured
    }`;
    const data = await client.fetch(query);
    return data;
}

export const revalidate = 60; // Revalidate every 60 seconds

export default async function Projects() {
    const projects = await getProjects();
    return <ProjectsClient projects={projects} />;
}
