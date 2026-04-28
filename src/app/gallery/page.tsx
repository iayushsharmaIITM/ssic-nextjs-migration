import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import GalleryClient from "./GalleryClient";

export const metadata: Metadata = {
  title: "Campus Gallery — Sri Sai Inter College",
};

const cloudName = "dd5fdpbe0";
const tags = [
  { key: "infrastructure", label: "Infrastructure", badge: "infrastructure" },
  { key: "sports", label: "Sports", badge: "sports" },
  { key: "cultural", label: "Cultural Events", badge: "cultural" },
  { key: "labs", label: "Labs & Classrooms", badge: "labs" },
  { key: "facilitation", label: "Facilitation", badge: "facilitation" },
];

async function fetchGalleryImages() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const allImages: any[] = [];
  try {
    for (const tagObj of tags) {
      const url = `https://res.cloudinary.com/${cloudName}/image/list/${tagObj.key}.json`;
      const res = await fetch(url, { next: { revalidate: 3600 } });
      if (!res.ok) continue;
      const data = await res.json();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const mapped = (data.resources || []).map((img: any) => ({
        public_id: img.public_id,
        format: img.format || "jpg",
        caption: img.context?.custom?.caption || img.public_id.split("/").pop(),
        category: tagObj.key,
        badge: tagObj.badge,
        url: `https://res.cloudinary.com/${cloudName}/image/upload/q_100,f_auto/${img.public_id}.${img.format || "jpg"}`,
      }));
      allImages.push(...mapped);
    }
  } catch (error) {
    console.error("Cloudinary fetch error:", error);
  }
  return allImages;
}

export default async function GalleryPage() {
  const images = await fetchGalleryImages();
  
  return (
    <SiteShell>
      <GalleryClient initialImages={images} tags={tags} />
    </SiteShell>
  );
}
