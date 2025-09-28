const fs = require("fs");
const path = require("path");

// Define the files to copy
const filesToCopy = [
  {
    name: "PhotoSwipe",
    source: path.join(
      __dirname,
      "../node_modules/photoswipe/dist/photoswipe.css",
    ),
    target: "photoswipe.css",
  },
  {
    name: "Swiper",
    source: path.join(
      __dirname,
      "../node_modules/swiper/swiper-bundle.min.css",
    ),
    target: "swiper-bundle.min.css",
  },
];

const targetDir = path.join(__dirname, "../public/styles");
let hasErrors = false;

try {
  // Create target directory if it doesn't exist
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
    console.log("Created public/styles directory");
  }

  // Copy each file
  filesToCopy.forEach(({ name, source, target }) => {
    try {
      // Check if source file exists
      if (!fs.existsSync(source)) {
        console.log(`${name} CSS source file not found, skipping...`);
        return;
      }

      const targetFile = path.join(targetDir, target);

      // Copy file
      fs.copyFileSync(source, targetFile);
      console.log(`${name} CSS copied successfully!`);
    } catch (error) {
      console.error(`Error copying ${name} CSS:`, error.message);
      hasErrors = true;
    }
  });

  // Exit with error code if any copies failed
  if (hasErrors) {
    process.exit(1);
  }
} catch (error) {
  console.error("Error setting up target directory:", error.message);
  process.exit(1);
}
