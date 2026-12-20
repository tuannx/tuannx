import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const workflow = readFileSync(new URL('../.github/workflows/deploy.yml', import.meta.url), 'utf8');
const [configuration, jobs = ''] = workflow.split('\njobs:\n');
/** Each top-level job's text, keyed by job id. */
const job = (name: string) => {
  const parts = ('\n' + jobs).split(/\n  (?=[a-z-]+:\n)/);
  return parts.find(part => part.startsWith(name + ':\n')) ?? '';
};
const mainOnly = "github.ref == 'refs/heads/main' && github.event_name != 'pull_request'";

describe('public GitHub Pages deployment policy', () => {
  it('tests every build and keeps pull-request builds from publishing', () => {
    const build = job('build');
    expect(build).toContain('- run: npm test');
    expect(build).toContain('- run: npm run evaluate');
    expect(build).toContain('- run: npm run evaluate:corpus');
    expect(build).toContain('- run: npm run build');
    expect(build).toContain('run: node scripts/browser-smoke.mjs');
    expect(build).toContain('uses: actions/upload-pages-artifact@v3');
    expect(build).toContain(`if: ${mainOnly}`);
    expect(build.indexOf('scripts/browser-smoke.mjs')).toBeLessThan(build.indexOf('uses: actions/upload-pages-artifact@v3'));
  });

  it('publishes the public site from main only', () => {
    const deploy = job('deploy');
    expect(deploy).toContain(`    if: ${mainOnly}`);
    expect(deploy).toContain('needs: build');
    expect(deploy).toContain('uses: actions/deploy-pages@v4');
    expect(deploy).toMatch(/permissions:\n      pages: write\n      id-token: write\n/);
  });

  it('runs hosted Apple Silicon smoke only when opted in, without write privileges', () => {
    const macos = job('macos-smoke');
    expect(macos).toContain("github.event_name == 'pull_request' && contains(github.event.pull_request.title, '[macOS smoke]')");
    expect(macos).toContain('runs-on: macos-15');
    expect(macos).toContain('run: npm test');
    expect(macos).toContain('run: npm run build');
    expect(macos).toContain('run: node scripts/browser-smoke.mjs');
    expect(macos).toContain('contents: read');
    expect(macos).not.toMatch(/: write/);
  });

  it('gives write access only to the deploy job, never to build or test jobs', () => {
    expect(configuration).toMatch(/permissions:\n  contents: read/);
    expect(configuration).not.toMatch(/: write/);
    for (const name of ['build', 'wasm-evaluation', 'macos-smoke']) expect(job(name)).not.toMatch(/: write/);
    expect(job('deploy')).toMatch(/pages: write/);
    expect(job('deploy')).toMatch(/id-token: write/);
    expect(job('preview')).toBe('');
    expect(job('preview-cleanup')).toBe('');
  });
});
