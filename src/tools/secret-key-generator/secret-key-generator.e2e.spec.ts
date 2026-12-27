import { Buffer } from 'node:buffer';
import { expect, test } from '@playwright/test';

test('formats and copies the same secret until a new key is requested', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: async (value: string) => { document.body.dataset.copied = value; } },
    });
  });
  await page.goto('/secret-key-generator');
  const output = page.locator('textarea:visible').first();
  await expect(output).toHaveValue(/^[a-f0-9]{64}$/);
  const hex = await output.inputValue();
  const bytes = Buffer.from(hex, 'hex');

  await page.getByText('Base64', { exact: true }).click();
  await expect(output).toHaveValue(bytes.toString('base64'));
  await page.getByText('Base64URL', { exact: true }).click();
  await expect(output).toHaveValue(bytes.toString('base64url'));
  await page.getByText('Hex', { exact: true }).click();
  await page.getByText('Docker .env').click();
  await expect(output).toHaveValue(`SECRET_KEY=${hex}`);
  await page.getByRole('button', { name: 'Copy', exact: true }).click();
  await expect(page.locator('body')).toHaveAttribute('data-copied', `SECRET_KEY=${hex}`);

  await page.getByRole('button', { name: 'Generate new key' }).click();
  await expect(output).not.toHaveValue(`SECRET_KEY=${hex}`);
  await page.getByText('512', { exact: true }).click();
  await expect(output).toHaveValue(/^SECRET_KEY=[a-f0-9]{128}$/);
});
