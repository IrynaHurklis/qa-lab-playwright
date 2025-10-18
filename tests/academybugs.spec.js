const { test, expect } = require('@playwright/test');

test('Перевірка успішного переходу на сторінку товару', async ({ page }) => {
  // Крок 1: Відкриваємо сторінку зі списком усіх товарів
  await page.goto('https://academybugs.com/find-bugs/');

  // Крок 2: Знаходимо посилання на товар "DNK Yellow Shoes" і клікаємо на нього
  await page.getByRole('link', { name: 'DNK Yellow Shoes' }).click();

  // Крок 3: Перевіряємо, що ми опинилися на правильній сторінці.
  // Очікуємо, що ПЕРШИЙ заголовок <h1> на новій сторінці буде містити потрібний текст.
  // ОСЬ ФІНАЛЬНЕ ВИПРАВЛЕННЯ:
  const pageTitle = page.locator('h1').first();
  await expect(pageTitle).toHaveText('DNK Yellow Shoes');
});