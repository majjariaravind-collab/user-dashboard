
const fs = require('fs');
const path = require('path');
const { ZipArchive } = require('archiver');

const output = fs.createWriteStream(
  path.join(__dirname, 'backendproject.zip')
);

const archive = new ZipArchive({
  zlib: { level: 9 }
});

output.on('close', () => {
  console.log('ZIP created successfully!');
  console.log('Total size:', archive.pointer(), 'bytes');
});

archive.on('error', (err) => {
  console.error('ZIP error:', err);
});

archive.pipe(output);

archive.glob('**/*', {
  cwd: __dirname,
  ignore: [
    'node_modules/**',
    '.git/**',
    '.env',
    'backendproject.zip'
  ]
});

archive.finalize();

