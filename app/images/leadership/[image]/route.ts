import path from "node:path";
import { serveImageFromDirectories } from "@/lib/image-route";

const leadershipDirectory = path.join(process.cwd(), "images", "leadership");

type RouteContext = {
  params: Promise<{ image: string }>;
};

export async function GET(_request: Request, { params }: RouteContext) {
  const { image } = await params;
  return serveImageFromDirectories(image, [leadershipDirectory]);
}
