import { test, expect } from '@playwright/test';
import { runSteps } from 'passmark';

// Test 1
test('Add to cart', async ({ page }) => {
  test.setTimeout(120_000);

  await runSteps({
    page,
    userFlow: 'Add product to cart',
    steps: [
      { description: 'Navigate to https://demo.vercel.store' },
      { description: 'Click Acme Circles T-Shirt' },
      { description: 'Select color', data: { value: 'White' } },
      { description: 'Select size', data: { value: 'S' } },
      { description: 'Add to cart', waitUntil: 'My Cart is visible' },
    ],
    assertions: [{ assertion: 'You can see My Cart with Acme Circles T-Shirt' }],
    test,
    expect,
  });
});

// Test 2
test('Increase cart quantity', async ({ page }) => {
  test.setTimeout(120_000);

  await runSteps({
    page,
    userFlow: 'Increase cart quantity',
    steps: [
      { description: 'Navigate to https://demo.vercel.store' },
      { description: 'Click Acme Circles T-Shirt' },
      { description: 'Select color', data: { value: 'White' } },
      { description: 'Select size', data: { value: 'S' } },
      { description: 'Add to cart', waitUntil: 'My Cart is visible' },
    ],
    test,
  });
  await page.getByRole('button', { name: 'Increase item quantity' }).click();
  const cart = page.getByRole('dialog');
  await expect(cart.getByText('2', { exact: true })).toBeVisible();
});

//Test 3
test('Remove Cart item', async ({ page }) => {
  test.setTimeout(120_000);

  await runSteps({
    page,
    userFlow: 'Remove Cart item',
    steps: [
      { description: 'Navigate to https://demo.vercel.store' },
      { description: 'Click Acme Circles T-Shirt' },
      { description: 'Select color', data: { value: 'Black' } },
      { description: 'Select size', data: { value: 'S' } },
      { description: 'Add to cart', waitUntil: 'My Cart is visible' },
    ],
    test,
  });
  await page.getByRole('button', { name: 'Remove cart item' }).click();
  const cart = page.getByRole('dialog');
  await expect(cart.getByText('Acme Circles T-Shirt', { exact: true })).not.toBeVisible;
});
