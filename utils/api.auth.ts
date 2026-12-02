import { APIRequestContext } from '@playwright/test';

export async function getToken(request: APIRequestContext): Promise<string> {
  const username = process.env.API_USERNAME || 'admin';
  const password = process.env.API_PASSWORD || 'password123';

  const res = await request.post('/auth', { data: { username, password } });
  const body = await res.json();

  if (!res.ok() || !body.token) {
    throw new Error(`getToken failed: ${res.status()} ${JSON.stringify(body)}`);
  }
  return body.token;
}