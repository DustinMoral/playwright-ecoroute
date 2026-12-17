/**
• 📘 GUIDE
• WHAT THIS FILE IS: Custom Playwright fixtures injecting Page Objects and authenticated state into every spec.
• WHAT TO PUT HERE: Fixture definitions for authPage, routePlanningPage, dashboardAndWastePage, settingsPage, and authenticatedSession.
• TECHNIQUES / TRICKS USED: Extends base @playwright/test so specs stay clean, DRY, and completely isolated.
*/
import { test as base, expect } from '@playwright/test';
import { AuthPage } from '../../pages/AuthPage.page';
import { RoutePlanningPage } from '../../pages/RoutePlanningPage.page';
import { DashboardAndWastePage } from '../../pages/DashboardAndWastePage.page';
import { SettingsPage } from '../../pages/SettingsPage.page';
import { AUTH_DATA } from '../../test-data/ecoroute.data';
type EcoRouteFixtures = {
authPage: AuthPage;
routePlanningPage: RoutePlanningPage;
dashboardAndWastePage: DashboardAndWastePage;
settingsPage: SettingsPage;
authenticatedSession: boolean;
};
export const test = base.extend<EcoRouteFixtures>({
authPage: async ({ page }, use) => {
await use(new AuthPage(page));
},
routePlanningPage: async ({ page }, use) => {
await use(new RoutePlanningPage(page));
},
dashboardAndWastePage: async ({ page }, use) => {
await use(new DashboardAndWastePage(page));
},
settingsPage: async ({ page }, use) => {
await use(new SettingsPage(page));
},
authenticatedSession: async ({ page }, use) => {

await use(true);
},
});
export { expect };



