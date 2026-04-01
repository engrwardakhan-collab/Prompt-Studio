import { NextRequest, NextResponse } from 'next/server';
import { GenerateError, GenerateSuccess } from '@/lib/types';

function extractText(data: any): string {
  if (typeof data?.output_text === 'string' && data.output_text.trim()) {
    return data.output_text.trim();
  }

  const outputs = Array.isArray(data?.output) ? data.output : [];
  const chunks: string[] = [];

  for (const outputItem of outputs) {
    const content = Array.isArray(outputItem?.content) ? outputItem.content : [];
    for (const contentItem of content) {
      if (contentItem?.type === 'output_text' && typeof contentItem?.text === 'string') {
        chunks.push(contentItem.text);
      }
    }
  }

  return chunks.join('\n').trim();
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const prompt = typeof body?.prompt === 'string' ? body.prompt.trim() : '';

    if (!prompt) {
      return NextResponse.json<GenerateError>(
        { ok: false, error: 'Prompt is required.' },
        { status: 400 }
      );
    }

    const apiKey = process.env.OPENAI_API_KEY;
    const model = process.env.OPENAI_MODEL || 'gpt-4.1-mini';

    if (!apiKey) {
      return NextResponse.json<GenerateError>(
        { ok: false, error: 'Missing OPENAI_API_KEY in environment variables.' },
        { status: 500 }
      );
    }

    const upstream = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model,
        input: prompt
      })
    });

    const data = await upstream.json();

    if (!upstream.ok) {
      const message = data?.error?.message || 'Failed to generate AI response.';
      return NextResponse.json<GenerateError>({ ok: false, error: message }, { status: upstream.status });
    }

    const text = extractText(data);

    if (!text) {
      return NextResponse.json<GenerateError>(
        { ok: false, error: 'The AI returned an empty response.' },
        { status: 502 }
      );
    }

    return NextResponse.json<GenerateSuccess>({ ok: true, response: text });
  } catch {
    return NextResponse.json<GenerateError>(
      { ok: false, error: 'Unexpected server error while generating a response.' },
      { status: 500 }
    );
  }
}
