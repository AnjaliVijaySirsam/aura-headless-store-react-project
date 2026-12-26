import { test, expect, type Page } from '@playwright/test';

async function clearAppState(page: Page) {
  await page.addInitScript(() => {
    localStorage.removeItem('aura_auth_session');
    localStorage.removeItem('aura_cart_items');
  });
}

async function waitForCatalog(page: Page) {
  await expect(page.getByText('LIVE API', { exact: true }).first()).toBeVisible({ timeout: 20_000 }).catch(async () => {
    await expect(page.getByText('FALLBACK', { exact: true }).first()).toBeVisible({ timeout: 20_000 });
  });
}

test.describe('Aura headless store', () => {
  test.beforeEach(async ({ page }) => {
    await clearAppState(page);
  });

  test('home loads storefront sections without console errors', async ({ page }) => {
    const consoleErrors: string[] = [];
    page.on('console', (message) => {
      if (message.type() === 'error') consoleErrors.push(message.text());
    });

    await page.goto('/store');
    await expect(page.getByText('Curated Essentials for Modern Living.', { exact: false }).first()).toBeVisible();
    await expect(page.getByText('Free Express Delivery', { exact: true }).first()).toBeVisible();
    await expect(page.getByText('Bestselling Picks', { exact: true }).first()).toBeVisible();
    await expect(page.getByText('Modern Home & Furniture', { exact: true }).first()).toBeVisible();
    await expect(page.getByText('Lifestyle Lookbook', { exact: true }).first()).toBeVisible();
    await waitForCatalog(page);
    expect(consoleErrors).toEqual([]);
  });

  test('collections filters live API categories and switches templates', async ({ page }) => {
    await page.goto('/collections');
    await waitForCatalog(page);
    await expect(page.getByText('All Collections', { exact: true }).first()).toBeVisible();

    const collectionCard = page
      .getByRole('heading', { name: 'Browse by Collection' })
      .locator('xpath=following::button[contains(@class, "group")][1]');
    await collectionCard.waitFor({ state: 'visible', timeout: 20_000 });
    await collectionCard.click();
    await expect(page).toHaveURL(/category=/);

    await page.getByRole('button', { name: 'Grid', exact: true }).click();
    await expect(page.locator('section').last().locator('[data-testid], article').first()).toBeVisible();

    await page.getByRole('button', { name: 'List', exact: true }).click();
    await expect(page.locator('img.h-14.w-14').first()).toBeVisible();

    await page.getByRole('button', { name: 'Editorial', exact: true }).click();
    await expect(page.getByText('Editorial Template', { exact: true }).first()).toBeVisible();

    await page.getByRole('button', { name: 'Reset to All' }).click();
    await expect(page).not.toHaveURL(/category=/);
  });

  test('product detail adds to cart and rolls back quantities above five', async ({ page }) => {
    await page.goto('/store');
    await waitForCatalog(page);
    await page.locator('a[href^="/product/"]').first().click();
    await expect(page).toHaveURL(/\/product\/(api-|fb-)/);

    const quantity = page.locator('main').getByText('1', { exact: true }).first();
    await expect(quantity).toBeVisible();
    for (let i = 0; i < 4; i++) {
      await page.locator('main button').filter({ has: page.locator('svg.lucide-plus') }).first().click();
    }
    await page.getByRole('button', { name: /Add to Cart/ }).click();

    const drawer = page.getByRole('dialog');
    await expect(drawer).toBeVisible();
    await expect(drawer.getByText('5', { exact: true }).first()).toBeVisible();
    await drawer.getByRole('button').filter({ has: page.locator('svg.lucide-plus') }).click();
    await expect(drawer.getByRole('alert')).toContainText(/Maximum 5 units/i, { timeout: 5_000 });
  });

  test('auth redirects protected builder after Google OAuth demo sign-in', async ({ page }) => {
    await page.goto('/builder');
    await expect(page).toHaveURL(/\/auth\?redirect=%2Fbuilder/);
    await page.getByRole('button', { name: 'Continue with Google (OAuth Demo)' }).click();
    await expect(page).toHaveURL(/\/builder$/, { timeout: 10_000 });
    await expect(page.getByText('Aura Studio Builder', { exact: true })).toBeVisible();
  });

  test('builder creates, customizes, previews, publishes, and verifies a template', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('aura_auth_session', JSON.stringify({
        id: 'e2e-google',
        name: 'Aura Demo User',
        email: 'demo.user@gmail.com',
        provider: 'google',
      }));
    });

    await page.goto('/builder');
    await expect(page.getByText('Aura Studio Builder', { exact: true })).toBeVisible();

    page.once('dialog', (dialog) => dialog.accept('Playwright Store Template'));
    await page.getByRole('button', { name: 'New Template' }).click();
    await expect(page.locator('select').filter({ has: page.locator('option', { hasText: 'Playwright Store Template' }) })).toBeVisible();

    await page.getByRole('button', { name: 'Content', exact: true }).click();
    const headingInput = page.getByText('Heading', { exact: true }).locator('..').locator('input');
    await headingInput.fill('Playwright Published Hero');
    await page.getByText('Body', { exact: true }).locator('..').locator('textarea').fill('This copy was edited by the E2E suite.');

    await page.getByRole('button', { name: 'Type', exact: true }).click();
    await page.getByText('Heading Size', { exact: true }).locator('..').locator('select').selectOption('xl');
    await page.getByText('Font Family', { exact: true }).locator('..').locator('select').selectOption('serif');

    await page.getByRole('button', { name: 'Color', exact: true }).click();
    await page.getByText('Text Color', { exact: true }).locator('..').locator('input[type="color"]').fill('#123456');
    await page.getByText('Background', { exact: true }).locator('..').locator('input[type="color"]').fill('#fff7ed');

    await page.getByRole('button', { name: 'Mobile', exact: true }).click();
    await page.getByText('Mobile Align', { exact: true }).locator('..').locator('select').selectOption('center');

    await page.getByRole('button', { name: '390px', exact: true }).click();
    await expect(page.locator('main').locator('div').filter({ hasText: 'Playwright Published Hero' }).first()).toBeVisible();

    await page.getByRole('button', { name: 'Publish Live', exact: true }).click();
    await expect(page.getByRole('button', { name: 'Published', exact: true })).toBeVisible();
    await page.getByRole('link', { name: /View Store/ }).click();
    await expect(page).toHaveURL(/\/store$/);
    await expect(page.getByText('Playwright Published Hero', { exact: true }).first()).toBeVisible();
  });

  test('checkout completes the 3-step form and renders an order receipt', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('aura_auth_session', JSON.stringify({
        id: 'e2e-checkout',
        name: 'Checkout User',
        email: 'checkout@example.com',
        provider: 'email',
      }));
    });

    await page.goto('/store');
    await waitForCatalog(page);
    await page.getByRole('button', { name: 'Add', exact: true }).first().click();
    await page.getByRole('dialog').getByRole('button', { name: 'Checkout' }).click();
    await expect(page).toHaveURL(/\/checkout$/);

    await expect(page.getByText('01. Dispatch Address', { exact: true })).toBeVisible();
    await page.getByPlaceholder('Full Name *').fill('Anjali Sirsam');
    await page.getByPlaceholder('Email *').fill('anjali@example.com');
    await page.getByPlaceholder('10-digit Mobile *').fill('9876543210');
    await page.getByPlaceholder('6-digit PIN *').fill('400001');
    await page.getByPlaceholder('Street / Studio Address *').fill('12 Studio Road');
    await page.getByPlaceholder('City *').fill('Mumbai');
    await page.getByRole('button', { name: 'Continue to Payment' }).click();

    await expect(page.getByText('02. Payment Method', { exact: true })).toBeVisible();
    await page.getByRole('button', { name: 'UPI', exact: true }).click();
    await page.getByPlaceholder(/UPI ID/).fill('anjali@okaxis');
    await page.getByRole('button', { name: 'Review Order' }).click();

    await expect(page.getByText('03. Review & Commit', { exact: true })).toBeVisible();
    await page.getByRole('button', { name: /Authorize/ }).click();
    await expect(page.getByText('Order Confirmed', { exact: true })).toBeVisible({ timeout: 10_000 });
    await expect(page.getByText(/Reference:/)).toBeVisible();
  });
});
