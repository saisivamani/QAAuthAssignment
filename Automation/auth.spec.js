import { test, expect } from '@playwright/test';

test('Successful registration', async ({ page }) => {
  await page.goto('http://localhost:3000/register');

  await page.fill('#name', 'Sai Kumar');
  await page.fill('#email', 'auto.user@test.com');
  await page.fill('#password', 'StrongPass123');
  await page.fill('#confirmPassword', 'StrongPass123');
  await page.click('#register');

  await expect(page.locator('.success')).toBeVisible();
});

test('Registration with duplicate email', async ({ page }) => {
  await page.goto('http://localhost:3000/register');

  await page.fill('#name', 'Duplicate User');
  await page.fill('#email', 'existing@test.com');
  await page.fill('#password', 'StrongPass123');
  await page.fill('#confirmPassword', 'StrongPass123');
  await page.click('#register');

  await expect(page.locator('.error')).toBeVisible();
});

test('Successful login', async ({ page }) => {
  await page.goto('http://localhost:3000/login');

  await page.fill('#email', 'existing@test.com');
  await page.fill('#password', 'StrongPass123');
  await page.click('#login');

  await expect(page).toHaveURL(/dashboard/);
});

test('Login with invalid password', async ({ page }) => {
  await page.goto('http://localhost:3000/login');

  await page.fill('#email', 'existing@test.com');
  await page.fill('#password', 'WrongPassword');
  await page.click('#login');

  await expect(page.locator('.error')).toBeVisible();
});

test('Access dashboard without login', async ({ page }) => {
  await page.goto('http://localhost:3000/dashboard');

  await expect(page).toHaveURL(/login/);
});
