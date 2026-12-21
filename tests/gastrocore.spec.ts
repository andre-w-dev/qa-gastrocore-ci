import { test, expect } from '@playwright/test';

test.describe('GastroCore Lab - Smoke & Fluxos E2E', () => {
  test('CT01 - Deve carregar a página inicial com sucesso (status 200)', async ({ page }) => {
    const response = await page.goto('/');
    expect(response?.status()).toBe(200);
    await expect(page).toHaveURL(/lab\.gastrocore\.cesic\.com\.br/);
    await expect(page.locator('body')).toBeVisible();
  });

  test('CT02 - Não deve apresentar erros críticos de JavaScript no console ao carregar', async ({ page }) => {
    const consoleErrors: string[] = [];
    page.on('pageerror', (err) => consoleErrors.push(err.message));

    await page.goto('/');
    await page.waitForLoadState('networkidle');

    expect(consoleErrors, `Erros encontrados: ${consoleErrors.join(', ')}`).toHaveLength(0);
  });

  test('CT03 - Deve exibir conteúdo interativo visível na tela inicial', async ({ page }) => {
    await page.goto('/');
    const mainContent = page.locator('body');
    await expect(mainContent).not.toBeEmpty();

    const interactiveElements = page.locator('button, a, input');
    await expect(interactiveElements.first()).toBeVisible();
  });
});
