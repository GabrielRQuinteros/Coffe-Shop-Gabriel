import { test, expect } from '@playwright/test';

// SPEC 01: las siete fotos de la home cargan y no queda ningún placeholder.
const EXPECTED_IMAGES = [
  '/images/hero-latte.webp',
  '/images/prod-cappuccino.webp',
  '/images/prod-macchiato.webp',
  '/images/prod-affogato.webp',
  '/images/prod-rose-brew.webp',
  '/images/about-historia.webp',
  '/images/location-local.webp',
];

test.describe('Imágenes de la home', () => {
  test('las siete fotos están en la página y cargan', async ({ page }) => {
    await page.goto('/');

    const srcs = await page.locator('img').evaluateAll((imgs) => imgs.map((img) => img.getAttribute('src')));
    expect(srcs.sort()).toEqual([...EXPECTED_IMAGES].sort());

    for (const src of EXPECTED_IMAGES) {
      const img = page.locator(`img[src="${src}"]`);
      await img.scrollIntoViewIfNeeded();
      await expect
        .poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth), { message: src })
        .toBeGreaterThan(0);
    }
  });

  test('no queda ningún placeholder de ImageSlot', async ({ page }) => {
    await page.goto('/');
    // El placeholder de ImageSlot es un div role="img" con fondo rayado.
    await expect(page.locator('div[role="img"][class*="repeating-linear-gradient"]')).toHaveCount(0);
  });
});
