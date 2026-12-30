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
      expect(page).toContain('DH2i');
      expect(page).not.toContain('Currently at Intel');
    }
    expect(resume).toMatch(/^### \S[^\n]*\s+#### DH2i [^\n]+\s+{{< date >}}Jul 2026 – Present/m);
    expect(resume).toMatch(/^#### [^\n]*Kelly OCG[^\n]*\s+{{< date >}}Feb 2026 – Jul 2026/m);
  });

  it('groups the Intel roles between DH2i and Bertram ahead of additional experience', () => {
    const sections = resume.split(/^## /m);
    const engineering = sections.find(section => section.startsWith('Engineering Experience\n'));
    const additional = sections.find(section => section.startsWith('Additional Experience\n'));
    expect(engineering).toBeDefined();
    expect(additional).toBeDefined();
    expect(sections.indexOf(engineering)).toBeLessThan(sections.indexOf(additional));

    const jobs = engineering.split(/^### /m).slice(1);
    expect(jobs).toHaveLength(3);
    expect(jobs[0]).toContain('DH2i');
    expect(jobs[1]).toMatch(/^Intel Corporation\b/);
    expect(jobs[2]).toContain('Bertram Communications');

    const roles = [...jobs[1].matchAll(/^#### ([^\n]+)\s+{{< date >}}([^\n]+){{< \/date >}}/gm)];
    expect(roles.map(([, heading, dates]) => [dates, heading.includes('Kelly OCG')])).toEqual([
      ['Feb 2026 – Jul 2026', true],
      ['Apr 2024 – Sep 2024', false],
      ['Jun 2022 – Apr 2024', false],
      ['Aug 2021 – Jun 2022', true],
    ]);
    expect(additional).toContain('Sep 2025 – Jan 2026');
    expect(additional).toContain('Feb 2025 – Sep 2025');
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
    const role = config.match(/^\s*role = "([^"]+)"/m)?.[1] ?? '';
    expect(role).toMatch(/\S/);
    expect(config.split('\n').find(line => line.startsWith('title = '))).toContain(role);
    expect(config).toContain(`description = "${role} at DH2i `);
    for (const key of ['description', 'og:description', 'twitter:description']) {
      expect(home).toContain('"' + key + '" content="{{ .Site.Params.description }}"');
    }
  });
});
