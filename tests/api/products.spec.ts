import { expect, test } from '@playwright/test';

test('Get /product returns a non empty list', async ({ request }) => {
    const response = await request.get('/products');
    expect(response.ok()).toBeTruthy();

    const body = await response.json();
    expect(Array.isArray(body.data)).toBe(true);
    expect(body.data.length).toBeGreaterThan(0);

})

