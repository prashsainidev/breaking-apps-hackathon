import { test, expect } from '@playwright/test';
import { runSteps } from 'passmark';

test('Select product color', async ({ page }) => {
  test.setTimeout(60_000);

  await page.goto('https://demo.vercel.store');
  await page.getByRole('link', { name: 'Acme Circles T-Shirt' }).click();
  await expect(
    page.getByRole('heading', { name: 'Acme Circles T-Shirt' }),
  ).toBeVisible();

  await runSteps({
    page,
    userFlow: 'Select product color',
    steps: [
      { description: 'Select color', data: { value: 'White' } },
    ],
    test,
  });
});
