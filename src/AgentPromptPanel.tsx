import { useRef, useState } from 'react';
import { AGENT_RESEARCH_PROMPT } from './agent-research-prompt';

export function AgentPromptPanel() {
  const [copyStatus, setCopyStatus] = useState('');
  const promptRef = useRef<HTMLTextAreaElement>(null);

  async function copyPrompt() {
    setCopyStatus('');
    try {
      await navigator.clipboard.writeText(AGENT_RESEARCH_PROMPT);
      setCopyStatus('Copied. Share this workflow with your AI assistant, or give the assistant https://github.com/tuannx.');
    } catch {
      promptRef.current?.focus();
      promptRef.current?.select();
      setCopyStatus('Copy the selected workflow manually.');
    }
  }

  return <details className="jd-panel agent-prompt-panel">
    <summary>Public workflow for AI agents <span>PUBLIC · TRANSPARENT &nbsp; +</span></summary>
    <div className="jd-content">
      <p>Share <a href="https://github.com/tuannx" target="_blank" rel="noreferrer">https://github.com/tuannx</a> with your AI assistant to run this check. The same open workflow is published on the GitHub profile CV and in llms.txt. You can also copy it here. The agent is asked to read public sources, wait for the job description, and list gaps instead of inventing claims.</p>
      <div className="setup-prompt">
        <textarea ref={promptRef} aria-label="Public CV review workflow" value={AGENT_RESEARCH_PROMPT} readOnly rows={12} />
        <button type="button" onClick={() => void copyPrompt()}>Copy agent workflow</button>
        <p role="status">{copyStatus}</p>
      </div>
      <p className="jd-privacy">The same workflow is published on the <a href="https://github.com/tuannx/tuannx" target="_blank" rel="noreferrer">GitHub profile CV ↗</a> and in <a href="./llms.txt">llms.txt</a>. This page does not send the workflow or a job description to a model.</p>
    </div>
  </details>;
}
