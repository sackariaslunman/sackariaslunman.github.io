import { test, expect } from '@playwright/test';

const routes = ['/', '/blog/', '/cv/'];

test('home shows introduction and a link to the latest post on the blog page', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toHaveText('I’m Sackarias.');
    await expect(page.getByRole('link', { name: 'The Hudson River School', exact: true }).first()).toHaveAttribute('href', '/blog/#the-hudson-river-school');
});

test('blog page is one stream of posts', async ({ page }) => {
    await page.goto('/blog/');
    await expect(page.locator('article')).toHaveCount(1);
    await expect(page.locator('article h2')).toHaveText(['The Hudson River School']);
    await expect(page.locator('#the-hudson-river-school')).toContainText('I have an announcement');
});

test('CV page shows education without a timeline', async ({ page }) => {
    await page.goto('/cv/');
    await expect(page.locator('.education-list li')).toHaveCount(5);
    await expect(page.locator('.education-list li').first()).toContainText('PhD in Theoretical Biophysics');
    await expect(page.locator('.block-chart')).toHaveCount(0);
});

test('active navigation item matches the page', async ({ page }) => {
    await page.goto('/blog/');
    await expect(page.locator('nav a[aria-current="page"]')).toHaveText('Blog');
});

for (const width of [320, 390, 768, 1440]) {
    test(`pages load without overflow or runtime errors at ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 960 });
        const errors: string[] = [];
        page.on('pageerror', error => errors.push(error.message));
        page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
        const externalRequests: string[] = [];
        page.on('request', request => { if (!request.url().startsWith('http://127.0.0.1:4173')) externalRequests.push(request.url()); });
        for (const route of routes) {
            const response = await page.goto(route);
            expect(response?.status()).toBe(200);
            await expect(page.locator('h1')).toHaveCount(1);
            await page.waitForLoadState('networkidle');
            expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
            await expect(page.locator('nav a[aria-current="page"]')).toHaveCount(1);
            expect(await page.locator('img').evaluateAll(images => images.every(img => img instanceof HTMLImageElement && img.complete && img.naturalWidth > 0))).toBe(true);
            if (width === 1440 || width === 390) {
                const name = route === '/' ? 'home' : route.split('/').filter(Boolean).join('-');
                await page.screenshot({ path: `../../artifacts/website/screenshots/${name}-${width}.png`, fullPage: true });
            }
        }
        expect(errors).toEqual([]);
        expect(externalRequests).toEqual([]);
    });
}

test('navigation and keyboard skip link work', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Tab');
    await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('#main-content')).toBeFocused();
    await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Blog', exact: true }).click();
    await expect(page).toHaveURL(/\/blog\/$/);
    await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'CV', exact: true }).click();
    await expect(page.locator('h1')).toHaveText('Curriculum Vitae');
});

test('all pages remain readable without JavaScript', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    for (const route of routes) {
        await page.goto(`http://127.0.0.1:4173${route}`);
        await expect(page.locator('h1')).toBeVisible();
        await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible();
    }
    await context.close();
});

test('missing page returns 404 rather than a misleading home page', async ({ page }) => {
    const response = await page.goto('/this-page-does-not-exist/');
    expect(response?.status()).toBe(404);
});
