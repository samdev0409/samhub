const fs = require('fs');
const path = require('path');
const cheerio = require('cheerio'); // npm install cheerio

// Configuration
const htmlFilePath = './contact.html'; // Path to your HTML file
const commonFolder = './common'; // Folder where all images are initially stored
const destinationRoot = '/assets'; // Root folder for organized images

// Read and parse HTML
const html = fs.readFileSync(htmlFilePath, 'utf8');
const $ = cheerio.load(html);

// Extract all image src attributes
const images = $('img').map((i, el) => $(el).attr('src')).get();

// Process each image
images.forEach(imgSrc => {
  // Extract filename and folder path from src
  const imgPath = path.normalize(imgSrc);
  const imgName = path.basename(imgPath);
  const folderPath = path.dirname(imgPath);

  // Full paths
  const sourcePath = path.join(commonFolder, imgName);
  const destFolder = path.join(destinationRoot, folderPath);
  const destPath = path.join(destFolder, imgName);

  // Check if image exists in common folder
  if (fs.existsSync(sourcePath)) {
    // Create destination folder if it doesn't exist
    if (!fs.existsSync(destFolder)) {
      fs.mkdirSync(destFolder, { recursive: true });
    }

    // Move image
    fs.rename(sourcePath, destPath, (err) => {
      if (err) {
        console.error(`Error moving ${imgName}:`, err);
      } else {
        console.log(`Moved ${imgName} to ${destFolder}`);
      }
    });
  } else {
    console.log(`Image not found in common folder: ${imgName}`);
  }
});
