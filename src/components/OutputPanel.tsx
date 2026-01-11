import { useState } from 'react';
import { Copy, Check, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface OutputPanelProps {
  yamlOutput: string;
  promptOutput: string;
  onClear: () => void;
  selectedCount: number;
}

export function OutputPanel({ yamlOutput, promptOutput, onClear, selectedCount }: OutputPanelProps) {
  const [copiedYaml, setCopiedYaml] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const handleCopyYaml = async () => {
    if (!yamlOutput) return;
    await navigator.clipboard.writeText(yamlOutput);
    setCopiedYaml(true);
    setTimeout(() => setCopiedYaml(false), 2000);
  };

  const handleCopyPrompt = async () => {
    if (!promptOutput) return;
    await navigator.clipboard.writeText(promptOutput);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2000);
  };

  return (
    <div className="output-panel">
      <div className="output-header">
        <h2 className="output-title">
          Output
          {selectedCount > 0 && (
            <span className="output-count">{selectedCount} tags</span>
          )}
        </h2>
        <button 
          className="clear-button"
          onClick={onClear}
          disabled={selectedCount === 0}
        >
          <Trash2 size={16} />
          Clear All
        </button>
      </div>

      <div className="output-section">
        <div className="output-section-header">
          <h3>Suno Prompt</h3>
          <button 
            className={cn("copy-button", copiedPrompt && "copy-button-success")}
            onClick={handleCopyPrompt}
            disabled={!promptOutput}
          >
            {copiedPrompt ? <Check size={14} /> : <Copy size={14} />}
            {copiedPrompt ? 'Copied!' : 'Copy'}
          </button>
        </div>
        <div className="prompt-preview">
          {promptOutput || <span className="placeholder">タグを選択してください...</span>}
        </div>
      </div>

      <div className="output-section">
        <div className="output-section-header">
          <h3>YAML Format</h3>
          <button 
            className={cn("copy-button", copiedYaml && "copy-button-success")}
            onClick={handleCopyYaml}
            disabled={!yamlOutput}
          >
            {copiedYaml ? <Check size={14} /> : <Copy size={14} />}
            {copiedYaml ? 'Copied!' : 'Copy'}
          </button>
        </div>
        <pre className="yaml-preview">
          {yamlOutput || <span className="placeholder">タグを選択してください...</span>}
        </pre>
      </div>
    </div>
  );
}
