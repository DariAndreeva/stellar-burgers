import { test, expect } from '@playwright/test';

test.describe('Конструктор бургера', () => {
  test.beforeEach(async ({ page }) => {
    await page.routeFromHAR('tests/hars/network.har');
    await page.route('http://localhost:4000/**', (route) => route.continue());
  });

  test.describe('Добавление ингредиентов в конструктор', () => {
    test('добавление булки', async ({ page }) => {
      await page.goto('/');
      const bunItem = page
        .locator('[data-testid="ingredient-item-bun"]')
        .first();
      await expect(bunItem).toBeVisible({ timeout: 10000 });

      await bunItem.locator('button', { hasText: 'Добавить' }).click();
      await expect(
        page.locator('[data-testid="constructor-bun-top"]')
      ).toBeVisible();
    });

    test('добавление начинки', async ({ page }) => {
      await page.goto('/');
      const mainItem = page
        .locator('[data-testid="ingredient-item-main"]')
        .first();
      await expect(mainItem).toBeVisible({ timeout: 10000 });

      await mainItem.locator('button', { hasText: 'Добавить' }).click();
      await expect(
        page.locator('[data-testid="constructor-fillings"]').locator('> *')
      ).toHaveCount(1);
    });
  });

  test.describe('Работа модальных окон ингредиента', () => {
    test('открытие модалки и проверка имени', async ({ page }) => {
      await page.goto('/');
      const mainItem = page
        .locator('[data-testid="ingredient-item-main"]')
        .first();
      await expect(mainItem).toBeVisible({ timeout: 10000 });

      const ingredientName = await mainItem
        .locator('[data-testid="ingredient-name"]')
        .innerText();
      await mainItem.locator('img').click();

      const modal = page.locator('[data-testid="modal"]');
      await expect(modal).toBeVisible();

      await expect(
        modal.getByRole('heading', { name: ingredientName })
      ).toBeVisible();
    });

    test('закрытие по крестику', async ({ page }) => {
      await page.goto('/');
      const mainItem = page
        .locator('[data-testid="ingredient-item-main"]')
        .first();
      await expect(mainItem).toBeVisible({ timeout: 10000 });

      await mainItem.locator('img').click();
      const modalOverlay = page.locator('[data-testid="modal-overlay"]');
      await expect(modalOverlay).toBeVisible();

      const modalsContainer = page.locator('#modals');
      await modalsContainer.locator('svg').first().click();

      await expect(modalOverlay).toBeHidden();
    });

    test('закрытие по оверлею', async ({ page }) => {
      await page.goto('/');
      const mainItem = page
        .locator('[data-testid="ingredient-item-main"]')
        .first();
      await expect(mainItem).toBeVisible({ timeout: 10000 });

      await mainItem.locator('img').click();
      const modalOverlay = page.locator('[data-testid="modal-overlay"]');
      await expect(modalOverlay).toBeVisible();

      await modalOverlay.click({ position: { x: 0, y: 0 } });
      await expect(modalOverlay).toBeHidden();
    });
  });

  test.describe('Процесс создания заказа', () => {
    test('создание заказа', async ({ page }) => {
      await page.goto('/');

      await page.evaluate(() => {
        localStorage.setItem('refreshToken', 'fake-refresh-token');
      });
      await page.context().addCookies([
        {
          name: 'accessToken',
          value: 'Bearer fake-access-token',
          domain: 'localhost',
          path: '/'
        }
      ]);

      const bunItem = page
        .locator('[data-testid="ingredient-item-bun"]')
        .first();
      await expect(bunItem).toBeVisible({ timeout: 10000 });

      await bunItem.locator('button', { hasText: 'Добавить' }).click();
      const mainItem = page
        .locator('[data-testid="ingredient-item-main"]')
        .first();
      await expect(mainItem).toBeVisible({ timeout: 10000 });
      await mainItem.locator('button', { hasText: 'Добавить' }).click();

      await expect(
        page.locator('[data-testid="constructor-bun-top"]')
      ).toBeVisible();
      await page.locator('[data-testid="order-button"]').click();

      const orderModal = page.locator('[data-testid="modal"]');
      await expect(orderModal).toBeVisible({ timeout: 10000 });

      const orderNumber = page.locator('[data-testid="order-number"]');
      await expect(orderNumber).toBeVisible();
      await expect(orderNumber).toHaveText(/\d+/);

      await expect(
        page.locator('[data-testid="constructor-bun-empty"]')
      ).toBeVisible();

      const modalsContainer = page.locator('#modals');
      await modalsContainer.locator('svg').first().click();

      await expect(orderModal).toBeHidden();
    });
  });
});
