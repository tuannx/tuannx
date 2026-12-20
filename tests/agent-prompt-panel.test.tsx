// @vitest-environment jsdom
import { afterEach, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { AgentPromptPanel } from '../src/AgentPromptPanel';
import { AGENT_RESEARCH_PROMPT } from '../src/agent-research-prompt';

afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });

it('lets a recruiter copy the public CV review workflow without sending it anywhere', async () => {
  const fetchSpy = vi.fn();
  vi.stubGlobal('fetch', fetchSpy);
  const writeText = vi.fn(async (_text: string) => {});
  Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText } });

  render(<AgentPromptPanel />);
  fireEvent.click(screen.getByText(/Public workflow for AI agents/));
  expect(screen.getByRole('link', { name: 'https://github.com/tuannx' }).getAttribute('href')).toBe('https://github.com/tuannx');
  const prompt = screen.getByRole('textbox', { name: 'Public CV review workflow' }) as HTMLTextAreaElement;
  expect(prompt.readOnly).toBe(true);
  expect(prompt.value).toBe(AGENT_RESEARCH_PROMPT);
  fireEvent.click(screen.getByRole('button', { name: 'Copy agent workflow' }));
  expect(await screen.findByText(/Copied\. Share this workflow with your AI assistant/)).toBeTruthy();
  expect(writeText).toHaveBeenCalledExactlyOnceWith(AGENT_RESEARCH_PROMPT);
  expect(fetchSpy).not.toHaveBeenCalled();
});
