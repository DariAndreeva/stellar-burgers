import { test, expect } from '@playwright/test';

const mockIngredients = {
  success: true,
  data: [
    {
      _id: '1',
      name: 'Тестовая булка',
      type: 'bun',
      proteins: 1,
      fat: 1,
      carbohydrates: 1,
      calories: 1,
      price: 100,
      image: 'https://code.s3.yandex.net/react_code/bun-02.png',
      image_mobile: 'https://code.s3.yandex.net/react_code/bun-02-mobile.png',
      image_large: 'https://code.s3.yandex.net/react_code/bun-02-large.gif'
    },
    {
      _id: '2',
      name: 'Тестовая начинка',
      type: 'main',
      proteins: 2,
      fat: 2,
      carbohydrates: 2,
      calories: 2,
      price: 200,
      image: 'https://code.s3.yandex.net/react_code/meat-01.png',
      image_mobile: 'https://code.s3.yandex.net/react_code/meat-01-mobile.png',
      image_large: 'https://code.s3.yandex.net/react_code/meat-01-large.png'
    }
  ]
};

const mockOrder = {
  success: true,
  order: { number: 99999 },
  name: 'Тестовый заказ'
};
const mockUser = {
  success: true,
  user: { email: 'test@test.com', name: 'Test' }
};

test.describe('Конструктор бургера', () => {
  test.beforeEach(async ({ page }) => {
    await page.route('**/api/ingredients', (route) =>
      route.fulfill({ json: mockIngredients })
    );
    await page.routeFromHAR('tests/hars/network.har', { notFound: 'fallback' });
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

      const modalOverlay = page.locator('[data-testid="modal-overlay"]');
      await expect(modalOverlay).toBeVisible();

      await expect(
        page.getByRole('heading', { name: ingredientName })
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
        localStorage.setItem('accessToken', 'Bearer mock-access-token');
        localStorage.setItem('refreshToken', 'mock-refresh-token');
      });

      await page.route('**/api/auth/user', (route) =>
        route.fulfill({ json: mockUser })
      );
      await page.route('**/api/orders', (route) =>
        route.fulfill({ json: mockOrder })
      );

      await page.reload();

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
      await expect(orderNumber).toHaveText('99999');

      await expect(
        page.locator('[data-testid="constructor-bun-empty"]')
      ).toBeVisible();

      const modalsContainer = page.locator('#modals');
      await modalsContainer.locator('svg').first().click();

      await expect(orderModal).toBeHidden();
    });
  });
});
