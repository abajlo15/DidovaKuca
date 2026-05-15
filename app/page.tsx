import { HomePage } from "@/components/HomePage";
import { getGalleryImagePaths } from "@/lib/gallery";

export default function Home() {
  const galleryImages = getGalleryImagePaths();

  return <HomePage galleryImages={galleryImages} />;
}
