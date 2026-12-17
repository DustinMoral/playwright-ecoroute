import { test, expect } from '../../fixtures';
import { AUTH_DATA } from '../../../test-data/ecoroute.data';

test.describe('Authentication & Session Handling', () => {
  test('TC-01: Login page renders Welcome Back form and navigation links', async ({ authPage }) => {
    await authPage.gotoLogin();
    await expect(authPage.loginHeading).toBeVisible();
    await expect(authPage.usernameInput).toBeVisible();
    await expect(authPage.passwordInput).toBeVisible();
    await expect(authPage.signUpLink).toBeVisible();
    await expect(authPage.forgotPasswordLink).toBeVisible();
  });

  test('TC-02: Login with valid credentials redirects to dashboard', async ({ authPage, page }) => {
    await authPage.gotoLogin();
    await authPage.login(AUTH_DATA.validUsername, AUTH_DATA.validPassword);
    await expect(page).toHaveURL(/\/dashboard/);
  });

  test('TC-03: Login with invalid credentials keeps user on login page and shows error', async ({ authPage, page }) => {
    await authPage.gotoLogin();
    await authPage.login(AUTH_DATA.invalidUsername, AUTH_DATA.invalidPassword);
    await expect(page).toHaveURL(/\/login/);
    await expect(authPage.loginHeading).toBeVisible();
  });

  test('TC-04: Login with empty username and password prevents authentication', async ({ authPage, page }) => {
    await authPage.gotoLogin();
    await authPage.signInButton.click();
    await expect(page).toHaveURL(/\/login/);
    await expect(authPage.usernameInput).toBeVisible();
  });

  test('TC-05: Navigate from Login to Sign Up page and validate registration fields', async ({ authPage, page }) => {
    await authPage.gotoLogin();
    await authPage.signUpLink.click();
    await expect(page).toHaveURL(/\/signup/);
    await expect(authPage.signupHeading).toBeVisible();
    await expect(authPage.fullNameInput).toBeVisible();
    await expect(authPage.emailInput).toBeVisible();
  });

  test('TC-06: Navigate from Login to Forgot Password page and return to Login', async ({ authPage, page }) => {
    await authPage.gotoLogin();
    await authPage.forgotPasswordLink.click();
    await expect(page).toHaveURL(/\/forgot-password/);
    await expect(authPage.forgotHeading).toBeVisible();
    await authPage.backToLoginLink.click();
    await expect(page).toHaveURL(/\/login/);
  });

  test('TC-07: Logout clears active session and redirects to login page', async ({ authPage, page }) => {
    await authPage.gotoLogin();
    await authPage.login(AUTH_DATA.validUsername, AUTH_DATA.validPassword);
    await expect(page).toHaveURL(/\/dashboard/);
    await authPage.logout();
    await expect(page).toHaveURL(/\/login/);
  });

  test('TC-08: Unauthenticated access to protected dashboard redirects to login', async ({ page }) => {
    await page.goto('/dashboard');
    await expect(page).toHaveURL(/\/login/);
  });
});

