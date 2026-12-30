import { test, expect } from './fixtures.js';
import { openApp, win } from './helpers.js';
import { spawnSync } from 'node:child_process';

test('check PR 49 resume pagination on Letter at 90 percent', async ({page}) => {
  await openApp(page, 'resume');
  const resume = win(page, 'resume');
  await expect(resume.locator('.resume-content')).toContainText('Test Infrastructure');
  await page.emulateMedia({media: 'print'});
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(['12px "Fira Sans"', 'bold 12px "Fira Sans"', 'bold 14px "Fira Code"'].map(f => document.fonts.load(f)));
  });
  for (const m of ['0.5in', '0.39in']) {
    const pdf = await page.pdf({
      format: 'Letter', scale: 0.9, displayHeaderFooter: false,
      margin: {top: m, bottom: m, left: m, right: m},
      path: 'coverage/print/resume-' + m + '.pdf',
    });
    const count = (pdf.toString('latin1').match(/\/Type\s*\/Page\b/g) || []).length;
    console.log('RESUME_PRINT', m, 'pages', count, 'bytes', pdf.length);
    expect.soft(count).toBe(2);
    const extracted = spawnSync('pdftotext', ['-layout', '-', '-'], {input: pdf, encoding: 'utf8'});
    if (extracted.status !== 0) continue;
    const pages = extracted.stdout.split('\f').map(s => s.trim().replace(/\s+/g, ' ')).filter(Boolean);
    expect.soft(pages).toHaveLength(2);
    const items = ['2 years and 4 months as an Intel employee', 'Data Center / Systems Administrator', 'Technology Project/Program Management Analyst', 'Network Product Validation Technician', 'Engineer I', 'the team adopted as standard.', 'Bertram Communications'];
    for (const item of items) expect.soft(pages[0]).toContain(item);
    expect.soft(pages[1]).toMatch(/^Additional Experience/);
    expect.soft(pages[1]).toContain('AWS Certified Cloud Practitioner');
    console.log('RESUME_TEXT', m, 'first page checks', items.map(t => pages[0].includes(t)), 'page break', pages[0].slice(-75), pages[1].slice(0, 25), 'end', pages[1].slice(-35));
  }
});
