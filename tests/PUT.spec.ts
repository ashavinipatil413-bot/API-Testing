import { test, expect } from '@playwright/test';

test('API PUT Request', async ({ request }) => {
  const userData = { id: 2, title: 'API Tester', body: 'practice', userId: 1 };

  const response = await request.put('https://jsonplaceholder.typicode.com/posts/2', {
    data: userData,
  });

  expect(response.status()).toBe(200);
  expect(await response.json()).toMatchObject(userData);
});