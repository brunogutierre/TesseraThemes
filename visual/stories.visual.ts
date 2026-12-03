import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

const THEMES = ['christmas', 'halloween', 'easter', 'lunar-new-year'] as const;
const MODES = ['light', 'dark'] as const;

/** Stories that show a theme's whole decoration, captured in every theme and mode. */
const PER_THEME = [
  'foundations-component-gallery--gallery',
  'foundations-decorated-components--actions-and-display',
  'foundations-decorated-components--surfaces',
  'foundations-decorated-components--forms-and-navigation',
  'foundations-decorated-components--open-menu',
  'foundations-decorated-components--open-dialog',
  'components-seal--shapes',
  'components-garland-and-ambient--hero',
];

/** Waits until the story rendered, fonts loaded and its play function had time to finish. */
async function settle(page: Page): Promise<void> {
  await page.waitForFunction(
    () => (document.querySelector('#storybook-root')?.childElementCount ?? 0) > 0,
  );
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(800);
}

async function open(page: Page, id: string, globals: string): Promise<void> {
  await page.goto(`/iframe.html?id=${id}&viewMode=story&globals=${globals}`);
  await settle(page);
}

for (const theme of THEMES) {
  for (const mode of MODES) {
    test.describe(`${theme} ${mode}`, () => {
      for (const id of PER_THEME) {
        test(id, async ({ page }) => {
          await page.setViewportSize({ width: 1024, height: 768 });
          await open(page, id, `theme:${theme};mode:${mode}`);
          await expect(page).toHaveScreenshot(`${theme}-${mode}/${id}.png`, { fullPage: true });
        });
      }
    });
  }
}

// Whole storefronts: each story pins its theme; check both modes.
for (const mode of MODES) {
  test.describe(`showcase ${mode}`, () => {
    for (const theme of THEMES) {
      const id = `showcase--${theme}`;
      test(id, async ({ page }) => {
        await page.setViewportSize({ width: 1280, height: 900 });
        await open(page, id, `mode:${mode}`);
        await page.evaluate(() => {
          window.scrollTo(0, 0);
        });
        await expect(page).toHaveScreenshot(`showcase-${mode}/${id}.png`, { fullPage: true });
      });
    }
  });
}

// Icons keep their own colors in every theme: one capture of the whole set.
test('components-icon--all-icons', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 768 });
  await open(page, 'components-icon--all-icons', 'theme:enterprise;mode:light');
  await expect(page).toHaveScreenshot('components-icon--all-icons.png', { fullPage: true });
});
