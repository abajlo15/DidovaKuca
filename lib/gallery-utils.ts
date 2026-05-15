export const FEATURED_IMAGE_BASENAME = "DSC_1000";

function imageBasename(src: string): string {
  const filename = src.split("/").pop() ?? src;
  return filename.replace(/\.[^.]+$/i, "").toLowerCase();
}

export function isFeaturedImage(src: string): boolean {
  return imageBasename(src) === FEATURED_IMAGE_BASENAME.toLowerCase();
}

/** Stavlja istaknutu sliku na prvo mjesto. */
export function orderGalleryImages(images: string[]): string[] {
  const featured = images.find(isFeaturedImage);
  if (!featured) {
    return images;
  }
  return [featured, ...images.filter((src) => src !== featured)];
}
