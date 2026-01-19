import { client } from "@/sanity/client";
import GalleryClient from "@/components/templates/GalleryClient";

// Fetch Gallery Images
async function getGalleryImages() {
    const query = `*[_type == "gallery"] | order(_createdAt desc) {
        images,
        caption
    }`;
    const data = await client.fetch(query);
    return data;
}

export const revalidate = 60;

export default async function Gallery() {
    const images = await getGalleryImages();
    return <GalleryClient images={images} />;
}
