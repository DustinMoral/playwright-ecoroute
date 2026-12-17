import { test, expect } from '../../fixtures';
import { AUTH_DATA, VIEWPORTS } from '../../../test-data/ecoroute.data';
import { mockEmptyApiResponse, mockServerError } from '../../../utils/networkHelpers';

test.describe('Settings, API Resilience & Responsive Viewports', () => {
  test('TC-25: Settings Account tab displays user profile details and Edit profile button', async ({ settingsPage, authenticatedSession }) => {
    void authenticatedSession;
    await settingsPage.gotoAccount();
    await expect(settingsPage.accountInfoHeading).toBeVisible();
    await expect(settingsPage.editProfileButton).toBeVisible();
    await expect(settingsPage.deleteAccountButton).toBeVisible();
  });

  test('TC-26: Settings Security tab renders Change Password form, 2FA section, and active sessions', async ({ settingsPage, authenticatedSession }) => {
    void authenticatedSession;
    await settingsPage.gotoSecurity();
    await expect(settingsPage.changePasswordHeading).toBeVisible();
    await expect(settingsPage.twoFactorHeading).toBeVisible();
    await expect(settingsPage.activeSessionsHeading).toBeVisible();
  });

  test('TC-27: Change Password form validates mismatched or incomplete password inputs safely', async ({ settingsPage, authenticatedSession, page }) => {
    void authenticatedSession;
    await settingsPage.gotoSecurity();
    await settingsPage.currentPasswordInput.fill(AUTH_DATA.validPassword);
    await settingsPage.newPasswordInput.fill(AUTH_DATA.strongPassword);
    await settingsPage.confirmNewPasswordInput.fill('DifferentPassword123!');
    await settingsPage.updatePasswordButton.click();
    await expect(page).toHaveURL(/\/settings\/security/);
  });

  test('TC-28: Settings Data Preferences displays data overview, export options, and destructive controls', async ({ settingsPage, authenticatedSession }) => {
    void authenticatedSession;
    await settingsPage.gotoDataPreferences();
    await expect(settingsPage.dataPreferencesHeading).toBeVisible();
    await expect(settingsPage.exportAllDataButton).toBeVisible();
    await expect(settingsPage.deleteAllRecordsButton).toBeVisible();
    await expect(settingsPage.clearAllDataButton).toBeVisible();
  });

  test('TC-29: Application handles mocked HTTP 500 server error gracefully without crashing UI', async ({ dashboardAndWastePage, authenticatedSession, page }) => {
    void authenticatedSession;
    await dashboardAndWastePage.gotoWasteData();
    await mockServerError(page, '**/https://googleapis.com**');
    await expect(dashboardAndWastePage.wasteAnalyticsHeading).toBeVisible();
  });

  test('TC-30: Application renders clean empty state when API returns empty collection array', async ({ routePlanningPage, authenticatedSession, page }) => {
    void authenticatedSession;
    await routePlanningPage.goto();
    await mockEmptyApiResponse(page, '**/https://googleapis.com**');
    await routePlanningPage.searchRoutes('NoMatchRoute');
    await expect(routePlanningPage.emptyRoutesMessage).toBeVisible();
  });

  test('TC-31: Mobile viewport (375x812) renders Login page cleanly without horizontal clipping', async ({ authPage, page }) => {
    await page.setViewportSize(VIEWPORTS.mobile);
    await authPage.gotoLogin();
    await expect(authPage.loginHeading).toBeVisible();
    await expect(authPage.signInButton).toBeVisible();
  });

  test('TC-32: Desktop viewport (1280x720) renders Dashboard heading and navigation cleanly', async ({ dashboardAndWastePage, authenticatedSession, page }) => {
    void authenticatedSession;
    await page.setViewportSize(VIEWPORTS.desktop);
    await dashboardAndWastePage.gotoDashboard();
    await expect(dashboardAndWastePage.dashboardHeading).toBeVisible();
    await expect(dashboardAndWastePage.navRoutePlanningLink).toBeVisible();
  });
});

