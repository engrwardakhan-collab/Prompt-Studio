type ComposerProps = {
  prompt: string;
  loading: boolean;
  onPromptChange: (value: string) => void;
  onSubmit: () => void;
  onClearInput: () => void;
};

export function Composer({ prompt, loading, onPromptChange, onSubmit, onClearInput }: ComposerProps) {
  return (
    <section className="glass main-card">
      <div className="main-card__header">
        <div>
          <p className="eyebrow">AI prompt app</p>
          <h1 className="main-title">Prompt Studio</h1>
        </div>
      </div>

      <label className="field-label" htmlFor="prompt">
        Enter your prompt
      </label>
      <textarea
        id="prompt"
        className="prompt-input"
        placeholder="Ask the AI to summarize, brainstorm, explain, or generate something useful..."
        value={prompt}
        onChange={(event) => onPromptChange(event.target.value)}
        rows={8}
      />

      <div className="actions">
        <button
          type="button"
          className="button button--primary"
          onClick={onSubmit}
          disabled={loading || !prompt.trim()}
        >
          {loading ? 'Generating...' : 'Submit prompt'}
        </button>
        <button type="button" className="button button--ghost" onClick={onClearInput}>
          Clear input
        </button>
      </div>
    </section>
  );
}
