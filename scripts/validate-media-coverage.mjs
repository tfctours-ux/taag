import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

const projectRoot = process.cwd();
const mediaCoverageDataPath = path.join(projectRoot, "lib", "media-coverage.ts");
const preferredImagesDirectory = path.join(
  projectRoot,
  "public",
  "images",
  "publications",
);
const legacyImagesDirectory = path.join(
  projectRoot,
  "images",
  "publications",
);

const source = readFileSync(mediaCoverageDataPath, "utf8");
const fileReferencePattern = /(?:imageFile|featuredImageFile):\s*"([^"]+)"/g;
const imageFiles = new Set();

for (const match of source.matchAll(fileReferencePattern)) {
  imageFiles.add(match[1]);
}

const missingFiles = [];

for (const imageFile of imageFiles) {
  const candidatePaths = [
    path.join(preferredImagesDirectory, imageFile),
    path.join(legacyImagesDirectory, imageFile),
  ];

  const fileExists = candidatePaths.some((candidatePath) =>
    existsSync(candidatePath),
  );

  if (!fileExists) {
    missingFiles.push(imageFile);
  }
}

if (missingFiles.length > 0) {
  console.error("Missing media coverage image references:\n");

  for (const imageFile of missingFiles) {
    console.error(`- ${imageFile}`);
  }

  console.error(
    `\nChecked ${imageFiles.size} referenced image files in:`,
  );
  console.error(`- ${preferredImagesDirectory}`);
  console.error(`- ${legacyImagesDirectory}`);
  process.exit(1);
}

console.log(
  `Media coverage validation passed. ${imageFiles.size} referenced image files were found.`,
);
console.log(`Checked directories:`);
console.log(`- ${preferredImagesDirectory}`);
console.log(`- ${legacyImagesDirectory}`);
