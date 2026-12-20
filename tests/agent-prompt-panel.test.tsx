// @vitest-environment jsdom
import { afterEach, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { AgentPromptPanel } from '../src/AgentPromptPanel';
import { AGENT_RESEARCH_PROMPT } from '../src/agent-research-prompt';

afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });

it('lets a recruiter copy the public CV research prompt without sending it anywhere', async () => {
  const fetchSpy = vi.fn();
  vi.stubGlobal('fetch', fetchSpy);
  const writeText = vi.fn(async (_text: string) => {});
  Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText } });

  render(<AgentPromptPanel />);
  fireEvent.click(screen.getByText(/Copy a prompt for your AI agent/));
  const prompt = screen.getByRole('textbox', { name: 'Public CV research prompt' }) as HTMLTextAreaElement;
  expect(prompt.readOnly).toBe(true);
  expect(prompt.value).toBe(AGENT_RESEARCH_PROMPT);
  fireEvent.click(screen.getByRole('button', { name: 'Copy agent prompt' }));
  expect(await screen.findByText(/Copied\. Paste the prompt into your AI agent/)).toBeTruthy();
  expect(writeText).toHaveBeenCalledExactlyOnceWith(AGENT_RESEARCH_PROMPT);
  expect(fetchSpy).not.toHaveBeenCalled();
});
