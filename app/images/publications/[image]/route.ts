import path from "node:path";
import { serveImageFromDirectories } from "@/lib/image-route";

const publicPublicationsDirectory = path.join(
  process.cwd(),
  "public",
  "images",
  "publications",
);
const legacyPublicationsDirectory = path.join(
  process.cwd(),
  "images",
  "publications",
);

type RouteContext = {
  params: Promise<{ image: string }>;
};

export async function GET(_request: Request, { params }: RouteContext) {
  const { image } = await params;
  return serveImageFromDirectories(image, [
    publicPublicationsDirectory,
    legacyPublicationsDirectory,
  ]);
}
