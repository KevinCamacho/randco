// Runs after `vite build`. Renders every route in src/data/seo.ts to its own HTML file
// (build/services/index.html, ...) with that page's title, description and canonical URL,
// so search engines get real content without running JavaScript. Also writes build/sitemap.xml.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const buildDir = path.join(root, 'build');
const serverDir = path.join(root, 'build-ssr');

// production React: no dev-only warnings, same markup as the live site
process.env.NODE_ENV = 'production';

const { render, seoPages, SITE_URL } = await import(pathToFileURL(path.join(serverDir, 'entry-server.js')).href);
const template = fs.readFileSync(path.join(buildDir, 'index.html'), 'utf-8');

const escapeHtml = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

for (const page of seoPages) {
    const html = template
        .replace(/<title>.*?<\/title>/, `<title>${escapeHtml(page.title)}</title>`)
        .replace(/<meta name="description" content=".*?" \/>/, `<meta name="description" content="${escapeHtml(page.description)}" />`)
        .replace(/<link rel="canonical" href=".*?" \/>/, `<link rel="canonical" href="${SITE_URL}${page.path}" />`)
        .replace('<!--app-html-->', render(page.path));

    const outFile = path.join(buildDir, page.path, 'index.html');
    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, html);
    console.log(`prerendered ${page.path}`);
}

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${seoPages.map(page => `  <url>\n    <loc>${SITE_URL}${page.path}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(buildDir, 'sitemap.xml'), sitemap);
console.log('wrote sitemap.xml');

fs.rmSync(serverDir, { recursive: true, force: true });
