const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'PRODUTOS');
const destDir = path.join(__dirname, 'public', 'produtos');

if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
}

function normalizeName(name) {
    return name
        .toLowerCase()
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "") // remove accents
        .replace(/[^a-z0-9.]/g, '-') // replace non-alphanumeric with hyphen
        .replace(/-+/g, '-') // replace multiple hyphens with single
        .replace(/^-|-$/g, ''); // trim hyphens
}

function processDirectory(directory) {
    if (!fs.existsSync(directory)) return;
    const items = fs.readdirSync(directory);

    for (const item of items) {
        const fullSourcePath = path.join(directory, item);
        const stat = fs.statSync(fullSourcePath);

        if (stat.isDirectory()) {
            processDirectory(fullSourcePath);
        } else if (stat.isFile() && /\.(jpg|jpeg|png|webp|gif)$/i.test(item)) {
            const ext = path.extname(item).toLowerCase();
            const baseName = path.basename(item, path.extname(item));
            const newName = normalizeName(baseName) + ext;
            const fullDestPath = path.join(destDir, newName);

            // Copy file
            fs.copyFileSync(fullSourcePath, fullDestPath);
            console.log(`Copied: ${item} -> ${newName}`);
        }
    }
}

processDirectory(srcDir);
console.log('Done moving and standardizing images.');
