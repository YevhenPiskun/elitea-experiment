// tests/epam-client-work.spec.ts
import { test, expect } from '@playwright/test';

test.describe('EPAM client work', () => {
  test('should navigate to Client Work and verify text', async ({ page }) => {
    await page.goto('https://www.epam.com/');

    // Try clicking the "Services" header link (use role-based locator with fallback)
    try {
      await page.getByRole('link', { name: 'Services' }).click();
    } catch (e) {
      await page.locator('text=Services').click();
    }

    // Click the "Explore Our Client Work" link from the Services menu
    const exploreLink = page.locator('text=Explore Our Client Work');
    await exploreLink.first().click({ timeout: 10000 });

    // Wait for navigation and verify "Client Work" text is visible
    await page.waitForLoadState('networkidle');
    await expect(page.locator('text=Client Work')).toBeVisible();
  });
});
