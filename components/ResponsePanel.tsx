type ResponsePanelProps = {
  response: string;
  error: string;
  loading: boolean;
};

export function ResponsePanel({ response, error, loading }: ResponsePanelProps) {
  return (
    <section className="glass response-card">
      <div className="response-card__header">
        <div>
          <p className="eyebrow">Response</p>
          <h2 className="response-title">Generated output</h2>
        </div>
        {loading ? <span className="status-pill">Working</span> : null}
      </div>

      <div className="response-body">
        {error ? <p className="error-text">{error}</p> : null}
        {!error && !response && !loading ? (
          <div className="empty-state empty-state--large">
            <p>Your AI response will appear here.</p>
          </div>
        ) : null}
        {loading && !response ? <p className="loading-text">Generating a response...</p> : null}
        {response ? <pre className="response-text">{response}</pre> : null}
      </div>
    </section>
  );
}
