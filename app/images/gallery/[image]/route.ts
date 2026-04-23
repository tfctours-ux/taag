import path from "node:path";
import { serveImageFromDirectories } from "@/lib/image-route";

const publicGalleryDirectory = path.join(
  process.cwd(),
  "public",
  "images",
  "gallery",
);
const galleryDirectory = path.join(process.cwd(), "images", "gallery");

type RouteContext = {
  params: Promise<{ image: string }>;
};

export async function GET(_request: Request, { params }: RouteContext) {
  const { image } = await params;
  return serveImageFromDirectories(image, [
    publicGalleryDirectory,
    galleryDirectory,
  ]);
}
