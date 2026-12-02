import { APIRequestContext } from '@playwright/test';

export async function getToken(request: APIRequestContext): Promise<string> {
  const response = await request.post('/auth', {
    data: { username: process.env.API_USER!, password: process.env.API_PASSWORD! },
  });
  const body = await response.json();
  return body.token;
}