const fs = require('fs');
const path = require('path');

const constantsPath = path.join(__dirname, '..', 'frontend', 'constants.tsx');
const content = fs.readFileSync(constantsPath, 'utf8');

// Regex to find all strings starting with /image/, /Videos/, or /ar-assets/
const regex = /(["'])(\/(?:image|Videos|ar-assets)\/[^"']+)\1/g;
let match;
const localPaths = new Set();

while ((match = regex.exec(content)) !== null) {
    localPaths.add(match[2]);
}

console.log("Remaining Local Paths:");
Array.from(localPaths).sort().forEach(p => console.log(p));
