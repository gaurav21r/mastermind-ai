const fs = require("fs");
const path = require("path");

// Helper function to recursively remove directory
function removeDirectory(dirPath) {
  if (fs.existsSync(dirPath)) {
    fs.readdirSync(dirPath).forEach((file) => {
      const curPath = path.join(dirPath, file);
      if (fs.lstatSync(curPath).isDirectory()) {
        removeDirectory(curPath);
      } else {
        fs.unlinkSync(curPath);
      }
    });
    fs.rmdirSync(dirPath);
  }
}

// Helper function to recursively copy directory
function copyDirectory(src, dest) {
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }

  const entries = fs.readdirSync(src, { withFileTypes: true });

  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (entry.isDirectory()) {
      copyDirectory(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

// Define paths
const distWebPath = path.join(__dirname, "../dist-web");
const astraOutPath = path.join(__dirname, "../../mastermind-astra/out");

// Step 1: Clean dist-web folder
console.log("Cleaning dist-web folder...");
removeDirectory(distWebPath);

// Step 2: Copy contents from mastermind-astra/out to dist-web
console.log("Copying files from mastermind-astra/out to dist-web...");
copyDirectory(astraOutPath, distWebPath);

console.log("Copy operation completed successfully!");
