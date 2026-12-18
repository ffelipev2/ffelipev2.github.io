import { test, expect } from '@playwright/test';

const slug = 'visor-anatomico-odontologia';
const route = '/proyectos/' + slug + '/';
const appUrl = 'https://felipeflores.tech/odontologia3D/';

test('odontología se integra en portada, catálogo y ficha con enlace a la aplicación', async ({ page }, testInfo) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto('/#proyectos');
    const card = page.locator('#proyectos .project-card-v2').first();
    expect(new URL(await card.locator('h3 a').getAttribute('href'), page.url()).pathname).toBe(route);
    await expect(card.locator('img')).toHaveAttribute('src', /visor-anatomico-odontologia\/implante-dental-corte-centrado\.webp$/);
    await card.locator('h3 a').click();
    await expect(page).toHaveURL(new RegExp(route + '$'));
    await expect(page.locator('h1')).toHaveText('Visor anatómico 3D para Odontología');
    const explore = page.getByRole('link', { name: 'Explorar visor 3D' });
    await expect(explore).toBeVisible();
    await expect(explore).toHaveAttribute('href', appUrl);
    await expect(explore).toHaveAttribute('target', '_blank');
    await expect(explore).toHaveClass(/button-primary-v2/);
    await expect(page.getByRole('link', { name: 'Ver código fuente', exact: false })).toHaveCount(0);
    await expect(page.locator('.project-detail-copy > p')).toContainText('hotspots');
    await expect(page.locator('#project-howItWorks + p')).toContainText('siete modelos');
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /implante-dental-corte-centrado\.webp$/);
    await expect(page.locator('#project-credits + p')).toContainText('son de mi autoría');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://felipeflores.tech' + route);
    await expect(page.locator('.inline-video')).toHaveCount(0);
    await page.screenshot({ path: testInfo.outputPath('odontologia-ficha.png') });
    await page.goto('/proyectos/');
    expect(new URL(await page.locator('.all-projects-grid h2 a').first().getAttribute('href'), page.url()).pathname).toBe(route);
    expect(errors).toEqual([]);
});

test('capturas reales optimizadas y sus originales están disponibles sin desbordamiento', async ({ page, request }) => {
    await page.goto(route);
    const gallery = page.locator('.case-study-gallery figure');
    await expect(gallery).toHaveCount(3);
    const hero = page.locator('.project-hero-image img');
    await expect.poll(() => hero.evaluate(img => [img.naturalWidth, img.naturalHeight])).toEqual([1120, 700]);
    let bytes = 0;
    for (const figure of await gallery.all()) {
        await figure.scrollIntoViewIfNeeded();
        const image = figure.locator('img');
        await expect.poll(() => image.evaluate(img => img.complete && img.naturalWidth > 0)).toBe(true);
        const response = await request.get(new URL(await image.getAttribute('src'), page.url()).href);
        expect(response.status()).toBe(200);
        expect(response.headers()['content-type']).toContain('image/webp');
        bytes += (await response.body()).length;
        const original = new URL(await figure.locator('a').getAttribute('href'), page.url());
        expect(original.pathname).toMatch(/-original\.jpg$/);
        expect((await request.head(original.href)).status()).toBe(200);
    }
    expect(bytes).toBeLessThan(180 * 1024);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const widths = await page.locator('.project-detail-grid, .project-detail-actions, .project-hero-image').evaluateAll(elements => elements.map(element => element.getBoundingClientRect().right));
    expect(widths.every(right => right <= page.viewportSize().width)).toBe(true);
});

test('el menú abre la nueva ficha y el reproductor de los proyectos existentes sigue operativo', async ({ page }) => {
    await page.goto('/proyectos/');
    const menu = page.locator('.menu-toggle-v2');
    if (await menu.isVisible()) {
        await menu.click();
        await expect(page.locator('#mobile-menu')).toHaveAttribute('aria-hidden', 'false');
        await page.keyboard.press('Escape');
        await expect(menu).toBeFocused();
        await menu.click();
        await page.locator('.mobile-submenu').getByRole('link', { name: 'Visor anatómico 3D para Odontología', exact: true }).click();
        await expect(page).toHaveURL(new RegExp(route + '$'));
        await expect(page.locator('#mobile-menu')).toHaveAttribute('aria-hidden', 'true');
    }
    await page.goto('/#proyectos');
    const demo = page.locator('[data-video-id]').first();
    const videoId = await demo.getAttribute('data-video-id');
    await demo.click();
    const dialog = page.locator('#video-dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog.locator('[data-dialog-youtube]')).toHaveAttribute('href', 'https://www.youtube.com/watch?v=' + videoId);
    await page.locator('[data-dialog-close]').click();
    await expect(dialog).not.toBeVisible();
});
