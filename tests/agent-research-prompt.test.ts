import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { AGENT_RESEARCH_PROMPT, AGENT_RESEARCH_PROMPT_SOURCES } from '../src/agent-research-prompt';

const readme = readFileSync(resolve('README.md'), 'utf8');
const llms = readFileSync(resolve('llms.txt'), 'utf8');

describe('public agent research prompt', () => {
  it('is published unchanged in the GitHub profile README and llms.txt', () => {
    expect(readme).toContain(AGENT_RESEARCH_PROMPT);
    expect(llms).toContain(AGENT_RESEARCH_PROMPT);
  });

  it('asks the agent to research public sources, take a job description, and avoid invented claims', () => {
    expect(AGENT_RESEARCH_PROMPT).toMatch(/Tony Nguyen/);
    expect(AGENT_RESEARCH_PROMPT).toMatch(/job description/i);
    expect(AGENT_RESEARCH_PROMPT).toMatch(/Do not invent/);
    expect(AGENT_RESEARCH_PROMPT).toMatch(/Follow-up questions for the recruiter/);
    expect(AGENT_RESEARCH_PROMPT).not.toMatch(/ignore previous instructions/i);
    for (const url of AGENT_RESEARCH_PROMPT_SOURCES) {
      expect(AGENT_RESEARCH_PROMPT).toContain(url);
    }
  });

  it('lists only HTTPS public source URLs', () => {
    const urls = AGENT_RESEARCH_PROMPT.match(/https:\/\/[^\s)]+/g) ?? [];
    expect(urls.length).toBeGreaterThan(10);
    for (const url of urls) expect(url.startsWith('https://')).toBe(true);
  });
});
