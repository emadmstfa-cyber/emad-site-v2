import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "Emad Abdullah Almustafa — Managing Director – Marketing, WE Marketing";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return renderOgImage();
}
