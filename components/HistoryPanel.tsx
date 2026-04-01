import { HistoryItem } from '@/lib/types';

type HistoryPanelProps = {
  items: HistoryItem[];
  onSelect: (item: HistoryItem) => void;
  onClearAll: () => void;
};

export function HistoryPanel({ items, onSelect, onClearAll }: HistoryPanelProps) {
  return (
    <aside className="glass glass--sidebar sidebar">
      <div className="sidebar__header">
        <div>
          <p className="eyebrow">History</p>
          <h2 className="sidebar__title">Recent prompts</h2>
        </div>
        <button
          type="button"
          className="button button--ghost button--small"
          onClick={onClearAll}
          disabled={items.length === 0}
        >
          Clear all
        </button>
      </div>

      <div className="history-list">
        {items.length === 0 ? (
          <div className="empty-state">
            <p>No prompts yet.</p>
            <span>Your latest requests will appear here.</span>
          </div>
        ) : (
          items.map((item) => (
            <button
              key={item.id}
              type="button"
              className="history-card"
              onClick={() => onSelect(item)}
              title="Load this prompt and response"
            >
              <div className="history-card__meta">
                <span>{new Date(item.createdAt).toLocaleString()}</span>
              </div>
              <p className="history-card__prompt">{item.prompt}</p>
              <p className="history-card__response">{item.response}</p>
            </button>
          ))
        )}
      </div>
    </aside>
  );
}
