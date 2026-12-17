import { test as setup, expect } from '@playwright/test';
import path from 'path';
import { AuthPage } from '../../pages/AuthPage.page';
import { AUTH_DATA } from '../../test-data/ecoroute.data';

const authFile = path.resolve(__dirname, '../../playwright/.auth/user.json');

setup('authenticate test user once', async ({ page }) => {
  const auth = new AuthPage(page);
  await auth.gotoLogin();
  await auth.login(AUTH_DATA.validUsername, AUTH_DATA.validPassword);
  await expect(page).toHaveURL(/\/(dashboard|onboarding)/);
  await page.context().storageState({ path: authFile });
});
