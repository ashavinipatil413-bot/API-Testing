import { test, expect } from '@playwright/test';

test('API chaining', async ({ request }) => {
    const baseUrl = 'https://api.restful-api.dev/objects';
    const newData = { name: 'Ashavini Laptop', data: { price: 1000 } };

    // POST: create an object
    const created = await request.post(baseUrl, { data: newData });
    console.log(await created.text());
    expect(created.status()).toBe(200);

    const { id } = await created.json();
    expect(id).toBeDefined();

    // GET: read the created object
    const fetched = await request.get(`${baseUrl}/${id}`);
    expect(fetched.status()).toBe(200);
    expect(await fetched.json()).toMatchObject(newData);

    // PUT: replace the object data
    const updatedData = { name: 'Ashavini Laptop', data: { price: 1200 } };
    const updated = await request.put(`${baseUrl}/${id}`, { data: updatedData });
    expect(updated.status()).toBe(200);
    expect(await updated.json()).toMatchObject(updatedData);

    // PATCH: partially update the object
    const partialData = { data: { price: 1500 } };
    const patched = await request.patch(`${baseUrl}/${id}`, { data: partialData });
    expect(patched.status()).toBe(200);
    expect(await patched.json()).toMatchObject(partialData);

    // DELETE: remove the object
    const deleted = await request.delete(`${baseUrl}/${id}`);
    expect(deleted.status()).toBe(200);
});