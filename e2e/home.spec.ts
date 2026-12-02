import { test, expect } from '@playwright/test';

test.describe('Home Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('should load home page with hero section', async ({ page }) => {
    await expect(page.locator('header')).toBeVisible();
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('text=I turn complex')).toBeVisible();
  });

  test('should have skip to main content link', async ({ page }) => {
    const skipLink = page.locator('a[href="#main"]');
    await expect(skipLink).toBeVisible();
  });

  test('Hero CTA "Explore Case Studies" scrolls to transformations section', async ({ page }) => {
    const cta = page.locator('a[href="#transformations"]').first();
    await expect(cta).toBeVisible();
    await cta.click();
    await expect(page.locator('#transformations')).toBeInViewport();
  });

  test('should have selected projects section', async ({ page }) => {
    await expect(page.locator('#transformations')).toBeVisible();
    await expect(page.locator('text=Selected Projects')).toBeVisible();
  });

  test('should have articles and about sections', async ({ page }) => {
    await expect(page.locator('#articles')).toBeVisible();
    await expect(page.locator('#about')).toBeVisible();
  });

  test('should have project cards in transformation list', async ({ page }) => {
    const projectCards = page.locator('#transformations a[href^="/projects/"]');
    await expect(projectCards.first()).toBeVisible();
    // Should have 5 project cards
    await expect(projectCards).toHaveCount(5);
  });
});