'use client';

import { useEffect, useMemo, useState } from 'react';
import { Composer } from '@/components/Composer';
import { HistoryPanel } from '@/components/HistoryPanel';
import { ResponsePanel } from '@/components/ResponsePanel';
import { clearHistory, readHistory, writeHistory } from '@/lib/storage';
import { GenerateResult, HistoryItem } from '@/lib/types';

function createHistoryItem(prompt: string, response: string): HistoryItem {
  return {
    id: crypto.randomUUID(),
    prompt,
    response,
    createdAt: new Date().toISOString()
  };
}

export default function HomePage() {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setHistory(readHistory());
  }, []);

  useEffect(() => {
    writeHistory(history);
  }, [history]);

  const hasResponse = useMemo(() => Boolean(response.trim()), [response]);

  async function handleSubmit() {
    const trimmedPrompt = prompt.trim();
    if (!trimmedPrompt) {
      setError('Please enter a prompt before submitting.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ prompt: trimmedPrompt })
      });

      const data = (await res.json()) as GenerateResult;

      if (!res.ok || !data.ok) {
        setResponse('');
        setError(data.ok ? 'Something went wrong.' : data.error);
        return;
      }

      setResponse(data.response);
      setHistory((current) => [createHistoryItem(trimmedPrompt, data.response), ...current]);
    } catch {
      setResponse('');
      setError('Unable to reach the AI service right now. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  function handleClearInput() {
    setPrompt('');
    setError('');
  }

  function handleClearAll() {
    clearHistory();
    setHistory([]);
    setResponse('');
    setError('');
  }

  function handleSelectHistory(item: HistoryItem) {
    setPrompt(item.prompt);
    setResponse(item.response);
    setError('');
  }

  return (
    <main className="app-shell">
      <div className="background-orb background-orb--one" />
      <div className="background-orb background-orb--two" />

      <div className="layout-grid">
        <HistoryPanel items={history} onSelect={handleSelectHistory} onClearAll={handleClearAll} />

        <section className="workspace">
          <Composer
            prompt={prompt}
            loading={loading}
            onPromptChange={setPrompt}
            onSubmit={handleSubmit}
            onClearInput={handleClearInput}
          />
          <ResponsePanel response={response} error={error} loading={loading && !hasResponse} />
        </section>
      </div>
    </main>
  );
}
