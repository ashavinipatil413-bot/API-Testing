import { test, expect } from '@playwright/test';

test('API POST Request', async ({ request }) => {
    const baseURL = 'https://reqres.in/api/users';

    const response = await request.post(baseURL, {
        data: {
            name: 'Ashavini',
            job: 'AM',
        },
    });

    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body).toMatchObject({
        name: 'Ashavini',
        job: 'AM',
    });
});