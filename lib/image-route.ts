import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { notFound } from "next/navigation";

const contentTypeByExtension: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
};

function isPathInsideDirectory(filePath: string, directory: string) {
  const resolvedDirectory = `${path.resolve(directory)}${path.sep}`;
  return filePath.startsWith(resolvedDirectory);
}

export async function serveImageFromDirectories(
  image: string,
  directories: string[],
) {
  if (!image || image.includes("/") || image.includes("\\")) {
    notFound();
  }

  const candidatePaths = directories
    .map((directory) => ({
      directory,
      filePath: path.resolve(directory, image),
    }))
    .filter(({ directory, filePath }) => isPathInsideDirectory(filePath, directory));

  for (const { filePath } of candidatePaths) {
    try {
      const buffer = await readFile(filePath);
      const extension = path.extname(filePath).toLowerCase();

      return new NextResponse(buffer, {
        headers: {
          "Content-Type":
            contentTypeByExtension[extension] ?? "application/octet-stream",
          "Cache-Control": "public, max-age=31536000, immutable",
        },
      });
    } catch {
      continue;
    }
  }

  notFound();
}
