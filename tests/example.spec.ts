import { test, expect } from '@playwright/test';
import { ExamplePage } from '../pages/examplePage';

test('Example Page Object Model test', async ({ page }) => {
  const examplePage = new ExamplePage(page);
  await examplePage.goto();
  await examplePage.getStarted();
  await expect(page).toHaveURL(/.*docs/);
});
