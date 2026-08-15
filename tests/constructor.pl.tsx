import { test, expect } from '@playwright/test';

const mockIngredients = [
  {
    _id: 'bun-1',
    name: 'Краторная булка',
    type: 'bun',
    proteins: 80,
    fat: 24,
    carbohydrates: 53,
    calories: 420,
    price: 120,
    image: 'bun.png',
    image_mobile: 'bun-mobile.png',
    image_large: 'bun-large.png',
  },
  {
    _id: 'main-1',
    name: 'Котлета из говядины',
    type: 'main',
    proteins: 15,
    fat: 18,
    carbohydrates: 0,
    calories: 230,
    price: 200,
    image: 'meat.png',
    image_mobile: 'meat-mobile.png',
    image_large: 'meat-large.png',
  },
];

test.describe('Конструктор бургера', () => {
  test.beforeEach(async ({ page }) => {
    await page.route('**/api/ingredients', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ success: true, data: mockIngredients }),
      });
    });

    
    await page.goto('/');
  });

    test('Должен загружать ингредиенты из API и отображать их в списке', async ({ page }) => {
    const ingredientCards = page.locator('li:has(img[alt="картинка ингредиента."])');
    await expect(ingredientCards.first()).toBeVisible({ timeout: 10000 });
  });
    test('Должен добавлять ингредиент в конструктор при клике на кнопку Добавить', async ({ page }) => {
    const addButton = page.locator('li:has(img[alt="картинка ингредиента."])').first().locator('button:has-text("Добавить")');
    await addButton.click();

    const constructorItem = page.locator('text=Котлета из говядины');
    await expect(constructorItem).toBeVisible({ timeout: 5000 });
  });
    test('Должен открывать модальное окно ингредиента при клике на карточку', async ({ page }) => {
    const ingredientLink = page.locator('li:has(img[alt="картинка ингредиента."])').first().locator('a');
    await ingredientLink.click();

    
    const modalContent = page.locator('#modals >> text=Краторная булка');
    await expect(modalContent).toBeVisible({ timeout: 5000 });
  });
  
});