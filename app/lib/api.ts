const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export interface TextRequest {
  text: string;
  options?: Record<string, any>;
}

export interface TextResponse {
  result: string;
  success: boolean;
  message?: string;
}

export interface AIDetectorResponse {
  percentage: number;
  result: string;
  success: boolean;
  message?: string;
}

export class APIError extends Error {
  constructor(public statusCode: number, message: string) {
    super(message);
    this.name = 'APIError';
  }
}

async function fetchAPI<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ detail: response.statusText }));
    throw new APIError(response.status, errorData.detail || 'An error occurred');
  }

  return response.json();
}

export async function humanizeText(text: string): Promise<string> {
  const response = await fetchAPI<TextResponse>('/api/v1/humanize', {
    method: 'POST',
    body: JSON.stringify({ text }),
  });
  return response.result;
}

export async function checkGrammar(text: string): Promise<string> {
  const response = await fetchAPI<TextResponse>('/api/v1/grammar', {
    method: 'POST',
    body: JSON.stringify({ text }),
  });
  return response.result;
}

export async function paraphraseText(text: string): Promise<string> {
  const response = await fetchAPI<TextResponse>('/api/v1/paraphrase', {
    method: 'POST',
    body: JSON.stringify({ text }),
  });
  return response.result;
}

export async function detectAI(text: string): Promise<AIDetectorResponse> {
  const response = await fetchAPI<AIDetectorResponse>('/api/v1/detect-ai', {
    method: 'POST',
    body: JSON.stringify({ text }),
  });
  return response;
}
