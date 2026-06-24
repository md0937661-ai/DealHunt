const fs = require('fs');
const path = require('path');

const directoryPath = path.join(__dirname, 'src');

function findAndReplace(dir) {
  const files = fs.readdirSync(dir);

  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      findAndReplace(fullPath);
    } else if (fullPath.endsWith('.jsx') || fullPath.endsWith('.js')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      const originalContent = content;
      
      // Regex to match imports: from "DealHUNT...", from "../DealHUNT...", from "../../..DealHUNT..."
      // and replace with "@assets/..."
      content = content.replace(/from\s+["'](?:\.\.\/)*DealHUNT([^"']+)["']/g, 'from "@assets/$1"');
      // Also for require if any, but unlikely in ES modules
      
      if (content !== originalContent) {
        fs.writeFileSync(fullPath, content, 'utf8');
        console.log(`Updated: ${fullPath}`);
      }
    }
  }
}

findAndReplace(directoryPath);
console.log("Done");
