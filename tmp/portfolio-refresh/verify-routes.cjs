const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const read = (name) => fs.readFileSync(name, 'utf8');
const extractSlugs = (name) => [...read(name).matchAll(/slug: '([a-z0-9-]+)'/g)].map((m) => m[1]);
const featured = extractSlugs('data/featured-projects.ts');
const additional = extractSlugs('data/additional-projects.ts');
const slugs = [...featured, ...additional];
assert.equal(featured.length, 6);
assert.equal(additional.length, 15);
assert.equal(new Set(slugs).size, 21);
const home = read('out/index.html');
const landing = read('out/projects/index.html');
assert.equal((home.match(/class="[^"]*project-card/g) ?? []).length, 6);
let lastIndex = -1;
for (const id of ['home', 'highlights', 'work', 'about', 'other-work', 'stack', 'contact']) {
  const index = home.indexOf(' id="' + id + '"');
  assert.ok(index > lastIndex, 'Missing or unordered section ' + id);
  lastIndex = index;
}
const pages = [[home, '/career/'], [landing, '/career/projects/']];
for (const slug of slugs) {
  const route = '/career/projects/' + slug + '/';
  assert.ok(home.includes('href="' + route + '"'), 'Missing home link to ' + slug);
  assert.ok(landing.includes('href="' + route + '"'), 'Missing index link to ' + slug);
  const html = read(path.join('out', 'projects', slug, 'index.html'));
  const section = featured.includes(slug) ? 'work' : 'other-work';
  assert.ok(html.includes('href="/career/#' + section + '"'), 'Missing return link for ' + slug);
  for (const label of ['개발 인원', '기여율', '문제 해결 사례', '문제', '접근', '결과']) {
    assert.ok(html.includes('>' + label + '<'), 'Missing detail for ' + slug + ': ' + label);
  }
  pages.push([html, route]);
}
const images = new Set();
for (const [html, route] of pages) {
  assert.equal((html.match(/<h1(?:>| )/g) ?? []).length, 1, route + ' must have one h1');
  assert.ok(html.includes('lang="ko"'), route + ' missing document language');
  assert.ok(html.includes('name="description"'), route + ' missing description');
  assert.ok(html.includes('href="https://city-kim.github.io' + route + '"'), route + ' missing canonical');
  assert.ok(html.includes('href="#portfolio-content"') && html.includes('id="portfolio-content"'));
  for (const [tag, src] of html.matchAll(/<img [^>]*?src="([^"]+)"[^>]*>/g)) {
    assert.match(tag, /alt="[^"]+"/);
    assert.ok(src.startsWith('/career/projects/'), 'Image missing base path ' + src);
    assert.ok(fs.existsSync(path.join('out', src.slice(8))), 'Missing image ' + src);
    images.add(src);
  }
  for (const [, href] of html.matchAll(/(?:href|src)="(\/career\/_next\/[^"#?]+)/g)) {
    assert.ok(fs.existsSync(path.join('out', decodeURIComponent(href).slice(8))), 'Missing asset ' + href);
  }
}
assert.equal(images.size, 9);
assert.ok(fs.readdirSync('out/projects').every((file) => !file.endsWith('.apng')));
console.log('Verified 21 detail routes, two index pages, section and return links, metadata, and 9 static images.');
