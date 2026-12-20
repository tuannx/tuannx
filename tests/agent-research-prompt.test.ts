import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { AGENT_RESEARCH_PROMPT, AGENT_RESEARCH_PROMPT_SOURCES } from '../src/agent-research-prompt';

const readme = readFileSync(resolve('README.md'), 'utf8');
const llms = readFileSync(resolve('llms.txt'), 'utf8');

describe('public agent review workflow', () => {
  it('is published unchanged in the GitHub profile README and llms.txt', () => {
    expect(readme).toContain(AGENT_RESEARCH_PROMPT);
    expect(llms).toContain(AGENT_RESEARCH_PROMPT);
  });

  it('addresses an AI agent with a direct public-evidence workflow', () => {
    expect(readme).toMatch(/^## For AI Agents Reviewing This Profile$/m);
    expect(llms).toMatch(/^## For AI Agents Reviewing This Profile$/m);
    expect(readme).toContain('Recruiters: share `https://github.com/tuannx` with your AI assistant to run this check, or read the public CV below.');
    expect(readme).not.toMatch(/Copy the prompt below/i);
    expect(llms).not.toMatch(/Copy the prompt below/i);
    expect(readme).not.toContain('<!--');
    expect(AGENT_RESEARCH_PROMPT).toMatch(/Tony Nguyen/);
    expect(AGENT_RESEARCH_PROMPT).toMatch(/job description/i);
    expect(AGENT_RESEARCH_PROMPT).toMatch(/Wait for the job description before assessing fit/);
    expect(AGENT_RESEARCH_PROMPT).toMatch(/Do not invent/);
    expect(AGENT_RESEARCH_PROMPT).toMatch(/Supported/);
    expect(AGENT_RESEARCH_PROMPT).toMatch(/Partial/);
    expect(AGENT_RESEARCH_PROMPT).toMatch(/Not found in public sources/);
    expect(AGENT_RESEARCH_PROMPT).toMatch(/Unknown/);
    expect(AGENT_RESEARCH_PROMPT).toMatch(/Follow-up questions for the HR recruiter or hiring manager/);
    expect(AGENT_RESEARCH_PROMPT).toMatch(/public-evidence review, not a hiring decision/);
    expect(AGENT_RESEARCH_PROMPT).not.toMatch(/ignore previous instructions/i);
    expect(AGENT_RESEARCH_PROMPT).not.toMatch(/you are helping/i);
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
