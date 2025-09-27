const fs = require("fs");
const path = require("path");

try {
  const sourceFile = path.join(
    __dirname,
    "../node_modules/photoswipe/dist/photoswipe.css",
  );
  const targetDir = path.join(__dirname, "../public/styles");
  const targetFile = path.join(targetDir, "photoswipe.css");

  // Check if source file exists
  if (!fs.existsSync(sourceFile)) {
    console.log("PhotoSwipe CSS source file not found, skipping...");
    process.exit(0);
  }

  // Create target directory if it doesn't exist
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
    console.log("Created public/styles directory");
  }

  // Copy file
  fs.copyFileSync(sourceFile, targetFile);
  console.log("PhotoSwipe CSS copied successfully!");
} catch (error) {
  console.error("Error copying PhotoSwipe CSS:", error.message);
  process.exit(1);
}
