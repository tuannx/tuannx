import { useRef, useState } from 'react';
import { AGENT_RESEARCH_PROMPT } from './agent-research-prompt';

export function AgentPromptPanel() {
  const [copyStatus, setCopyStatus] = useState('');
  const promptRef = useRef<HTMLTextAreaElement>(null);

  async function copyPrompt() {
    setCopyStatus('');
    try {
      await navigator.clipboard.writeText(AGENT_RESEARCH_PROMPT);
      setCopyStatus('Copied. Paste the prompt into your AI agent, then paste the job description.');
    } catch {
      promptRef.current?.focus();
      promptRef.current?.select();
      setCopyStatus('Copy the selected prompt manually.');
    }
  }

  return <details className="jd-panel agent-prompt-panel">
    <summary>Copy a prompt for your AI agent <span>PUBLIC · TRANSPARENT &nbsp; +</span></summary>
    <div className="jd-content">
      <p>Copy this prompt into an AI agent, then paste the job description. The agent is asked to research Tony Nguyen’s public CV, repositories, and pull requests, then compare that evidence with the job description. It is asked to list gaps and unknowns instead of inventing claims.</p>
      <div className="setup-prompt">
        <textarea ref={promptRef} aria-label="Public CV research prompt" value={AGENT_RESEARCH_PROMPT} readOnly rows={12} />
        <button type="button" onClick={() => void copyPrompt()}>Copy agent prompt</button>
        <p role="status">{copyStatus}</p>
      </div>
      <p className="jd-privacy">The same prompt is published on the <a href="https://github.com/tuannx/tuannx" target="_blank" rel="noreferrer">GitHub profile CV ↗</a> and in <a href="./llms.txt">llms.txt</a>. This page does not send the prompt or a job description to a model.</p>
    </div>
  </details>;
}
