const fs = require('fs');
const path = require('path');

const projectRoot = 'v:/jatin/smart-parking-system/Smart-parking-system';
const viewsDir = path.join(projectRoot, 'romain-parking/views');
const cssDir = path.join(projectRoot, 'romain-parking/public/css');
const filesToProcess = [
    path.join(projectRoot, 'README.md'),
    path.join(projectRoot, 'romain-parking/package.json')
];

// Helper to replace all instances globally
function replaceNames(content) {
    let result = content;
    // Replace team name
    result = result.replace(/ROMAIN/g, 'Jatin Basantani & Saral Banker');
    result = result.replace(/romain/g, 'smart-park');
    
    // Replace authors
    result = result.replace(/Kailash Hari/gi, 'Jatin Basantani');
    result = result.replace(/Satish Kumar L/gi, 'Saral Banker');
    result = result.replace(/Greeshwar R S/gi, '');
    result = result.replace(/Aswin Sreekumar/gi, '');
    
    // Clean up specific formatting strings in EJS footers
    result = result.replace(/ASWIN SREEKUMAR - GREESHWAR R S - KAILASH HARI - SATISH KUMAR L/g, 'Jatin Basantani - Saral Banker');
    result = result.replace(/ASWIN SREEKUMAR - GREESHWAR R S/g, 'Jatin Basantani');
    result = result.replace(/KAILASH HARI - SATISH KUMAR L/g, 'Saral Banker');
    result = result.replace(/-\s*-/g, '-'); // Clean up any lingering hyphens
    result = result.replace(/\s*-\s*$/gm, ''); // Clean up trailing hyphens
    
    return result;
}

function processFile(filePath) {
    if (fs.existsSync(filePath)) {
        let content = fs.readFileSync(filePath, 'utf8');
        content = replaceNames(content);
        fs.writeFileSync(filePath, content);
    }
}

// Process individual files
filesToProcess.forEach(processFile);

// Process EJS files
fs.readdirSync(viewsDir).forEach(file => {
    if (file.endsWith('.ejs')) {
        processFile(path.join(viewsDir, file));
    }
});

// Process CSS files (colors)
fs.readdirSync(cssDir).forEach(file => {
    if (file.endsWith('.css')) {
        let p = path.join(cssDir, file);
        let content = fs.readFileSync(p, 'utf8');
        // Update color palette
        content = content.replace(/#b0f0f8/gi, '#e0e7ff'); // light indigo
        content = content.replace(/#028090/gi, '#4f46e5'); // dark indigo
        fs.writeFileSync(p, content);
    }
});

console.log("Replacements complete.");
