export type HistoryItem = {
  id: string;
  prompt: string;
  response: string;
  createdAt: string;
};

export type GenerateSuccess = {
  ok: true;
  response: string;
};

export type GenerateError = {
  ok: false;
  error: string;
};

export type GenerateResult = GenerateSuccess | GenerateError;
