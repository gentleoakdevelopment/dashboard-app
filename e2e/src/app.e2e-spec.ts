import { expect, test } from '@playwright/test';

test('should display the login page without browser errors', async ({ page }) => {
  const browserErrors: string[] = [];
  page.on('console', message => {
    if (message.type() === 'error') {
      browserErrors.push(message.text());
    }
  });

  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible();
  expect(browserErrors).toEqual([]);
});

test('should log in with valid form values', async ({ page }) => {
  await page.goto('/');
  const username = page.getByLabel('Username');
  const password = page.getByLabel('Password');
  const loginButton = page.getByRole('button', { name: 'Login' });

  await expect(loginButton).toBeDisabled();
  await username.fill('tester@example.com');
  await password.fill('short');
  await expect(page.getByText('Password must be at least 12 characters long.')).toBeVisible();
  await expect(loginButton).toBeDisabled();

  await password.fill('password12345');
  await expect(loginButton).toBeEnabled();
  await loginButton.click();

  await expect(page.getByRole('heading', { name: 'Daily Progress Home' })).toBeVisible();
});
