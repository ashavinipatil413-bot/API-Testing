import { test, expect } from '@playwright/test';

test('API PATCH Request', async ({ request }) => {
  const userData = {  title: 'API Tester', body: 'practice' };

  const response = await request.patch('https://jsonplaceholder.typicode.com/posts/2', {
    data: userData,
  });

  expect(response.status()).toBe(200);
  expect(await response.json()).toMatchObject(userData);
});