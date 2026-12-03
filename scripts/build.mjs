import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
await rm('dist', { recursive: true, force: true });
await mkdir('dist');
for (const file of ['index.html', 'models.html', 'manufactors.html', '404.html', 'css', 'js', 'assets', 'fonter', '911.webp', '718.webp', 'taycan.WEBP', 'macan.jpg', 'cayenne.WEBP', 'panamera.png']) {
  await cp(file, 'dist/' + file, { recursive: true });
}

await writeFile('dist/.nojekyll', '');
