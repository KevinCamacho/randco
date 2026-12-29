// Runs after `vite build`. Renders every route in src/data/seo.ts to its own HTML file
// (build/services.html, ...) with that page's title, description and canonical URL,
// so search engines get real content without running JavaScript. Also writes build/404.html
// and build/sitemap.xml.
// Files are services.html, not services/index.html: Amplify sends /services to /services/ for the
// latter, which would not match our links, canonical URLs or sitemap.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const buildDir = path.join(root, 'build');
const serverDir = path.join(root, 'build-ssr');

// production React: no dev-only warnings, same markup as the live site
process.env.NODE_ENV = 'production';

const { render, seoPages, notFoundPage, SITE_URL } = await import(pathToFileURL(path.join(serverDir, 'entry-server.js')).href);
const template = fs.readFileSync(path.join(buildDir, 'index.html'), 'utf-8');

const escapeHtml = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// fails the build if the template changes and a tag can no longer be filled in
const fill = (html, pattern, value) => {
    if (!html.match(pattern)) {
        throw new Error(`prerender: ${pattern} not found in build/index.html`);
    }
    return html.replace(pattern, () => value);
};

const renderPage = (page, canonicalTag) => {
    let html = fill(template, /<title>.*?<\/title>/, `<title>${escapeHtml(page.title)}</title>`);
    html = fill(html, /<meta name="description" content=".*?" \/>/, `<meta name="description" content="${escapeHtml(page.description)}" />`);
    html = fill(html, /<link rel="canonical" href=".*?" \/>/, canonicalTag);
    return fill(html, /<!--app-html-->/, render(page.path));
};

for (const page of seoPages) {
    const outFile = page.path === '/' ? 'index.html' : `${page.path.slice(1)}.html`;
    fs.writeFileSync(path.join(buildDir, outFile), renderPage(page, `<link rel="canonical" href="${SITE_URL}${page.path}" />`));
    console.log(`prerendered ${page.path}`);
}

fs.writeFileSync(path.join(buildDir, '404.html'), renderPage(notFoundPage, '<meta name="robots" content="noindex" />'));
console.log('wrote 404.html');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${seoPages.map(page => `  <url>\n    <loc>${SITE_URL}${page.path}</loc>\n  </url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(buildDir, 'sitemap.xml'), sitemap);
console.log('wrote sitemap.xml');

fs.rmSync(serverDir, { recursive: true, force: true });
