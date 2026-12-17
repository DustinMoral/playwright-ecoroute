/**
• 📘 GUIDE
• WHAT THIS FILE IS: Page Object Model for Settings (/settings/account, /settings/security, /settings/data-preferences).
• WHAT TO PUT HERE: Locators and navigation actions for Account Info, Password/Security, and Data Preferences.
• TECHNIQUES / TRICKS USED: Targets settings sub-navigation and form inputs by accessible labels and headings.
*/
import { Locator, Page } from '@playwright/test';
export class SettingsPage {
readonly page: Page;
readonly settingsHeading: Locator;
readonly accountTab: Locator;
readonly securityTab: Locator;
readonly dataPreferencesTab: Locator;
readonly accountInfoHeading: Locator;
readonly editProfileButton: Locator;
readonly changePasswordShortcutButton: Locator;
readonly deleteAccountButton: Locator;
readonly changePasswordHeading: Locator;
readonly currentPasswordInput: Locator;
readonly newPasswordInput: Locator;
readonly confirmNewPasswordInput: Locator;
readonly updatePasswordButton: Locator;
readonly twoFactorHeading: Locator;
readonly activeSessionsHeading: Locator;
readonly dataPreferencesHeading: Locator;
readonly refreshButton: Locator;
readonly exportAllDataButton: Locator;
readonly deleteAllRecordsButton: Locator;
readonly clearAllDataButton: Locator;
constructor(page: Page) {
this.page = page;
this.settingsHeading = page.getByRole('heading', { name: 'Settings', exact: true });
this.accountTab = page.getByText('Profile Information', { exact: true });
this.securityTab = page.getByText('Password and access', { exact: true });
this.dataPreferencesTab = page.getByText('Manage and export your data', { exact: true });
this.accountInfoHeading = page.getByRole('heading', { name: 'Account Information', exact: true });
this.editProfileButton = page.getByRole('button', { name: /Edit profile/i });
this.changePasswordShortcutButton = page.getByRole('button', { name: /Change Password/i });
this.deleteAccountButton = page.getByRole('button', { name: /Delete Account/i });
this.changePasswordHeading = page.getByRole('heading', { name: 'Change Password', exact: true });
this.currentPasswordInput = page.getByPlaceholder(/Enter your current password/i);
this.newPasswordInput = page.getByPlaceholder(/Enter your new password/i);
this.confirmNewPasswordInput = page.getByPlaceholder(/Confirm your new password/i);
this.updatePasswordButton = page.getByRole('button', { name: /Update Password/i });
this.twoFactorHeading = page.getByRole('heading', { name: /Two-Factor Authentication/i }).first();
this.activeSessionsHeading = page.getByRole('heading', { name: /Where You're Logged In/i });
this.dataPreferencesHeading = page.getByRole('heading', { name: 'Data Preferences', exact: true });
this.refreshButton = page.getByRole('button', { name: /Refresh/i });
this.exportAllDataButton = page.getByRole('button', { name: /Export all data/i });
this.deleteAllRecordsButton = page.getByRole('button', { name: /Delete all records/i });
this.clearAllDataButton = page.getByRole('button', { name: /Clear all my data/i });
}
async gotoAccount(): Promise<void> {
await this.page.goto('/settings/account');
}
async gotoSecurity(): Promise<void> {
await this.page.goto('/settings/security');
}
async gotoDataPreferences(): Promise<void> {
await this.page.goto('/settings/data-preferences');
}
}



