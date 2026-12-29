// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

function source(path) {
  return readFileSync(fileURLToPath(new URL('../../' + path, import.meta.url)), 'utf8');
}

const welcome = source('content/welcome.md');
const intro = source('content/intro.md');
const resume = source('content/resume.md');

describe('Portfolio profile', () => {
  it('presents DH2i as the current role and dates the previous Intel contract', () => {
    for (const page of [welcome, intro, resume]) {
      expect(page).toContain('Software QA Engineer');
      expect(page).toContain('DH2i');
      expect(page).not.toContain('Currently at Intel');
    }
    expect(resume).toMatch(/### Software QA Engineer\s+#### DH2i [^\n]+\s+{{< date >}}Jul 2026 – Present/);
    expect(resume).toMatch(/#### Kelly OCG at Intel Corporation [^\n]+\s+{{< date >}}Feb 2026 – Jul 2026/);
  });

  it('describes watching the lab collect data after setting it up', () => {
    expect(intro).toMatch(/My favorite part of lab work[^\n]*painstakingly[^\n]*watch[^\n]*gather data/);
  });

  it('keeps the Monolith link on Welcome and describes Noodlebot on all three pages', () => {
    expect(welcome).toContain('https://github.com/tuckermclean/themonolith)');
    for (const page of [welcome, intro, resume]) {
      expect(page).toContain('Noodlebot');
    }
  });

  it('lists resume projects without live or GitHub links', () => {
    const projects = resume.split('## Selected Projects')[1].split('\n## ')[0];
    expect(projects).not.toContain('projectlinks');
    expect(projects).not.toContain('https://github.com/');
  });

  it('uses the current role and shared description in search and social previews', () => {
    const config = source('hugo.toml');
    const home = source('layouts/home.html');
    expect(config).toMatch(/^title = .*Software QA Engineer/m);
    expect(config).toMatch(/^\s*role = "Software QA Engineer"/m);
    expect(config).toMatch(/^\s*description = "Software QA Engineer at DH2i /m);
    for (const key of ['description', 'og:description', 'twitter:description']) {
      expect(home).toContain('"' + key + '" content="{{ .Site.Params.description }}"');
    }
  });
});
