import { test, expect } from '../../fixtures';
import { ROUTE_DATA } from '../../../test-data/ecoroute.data';

test.describe('Dashboard & Waste Collection Analytics', () => {
  test('TC-18: Dashboard displays overview heading, Waste Collection History, and AI Insight card', async ({ dashboardAndWastePage, authenticatedSession }) => {
    void authenticatedSession;
    await dashboardAndWastePage.gotoDashboard();
    await expect(dashboardAndWastePage.dashboardHeading).toBeVisible();
    await expect(dashboardAndWastePage.wasteHistoryHeading).toBeVisible();
    await expect(dashboardAndWastePage.aiInsightHeading).toBeVisible();
  });

  test('TC-19: Sidebar displays disabled upcoming modules Monitoring and Reports', async ({ dashboardAndWastePage, authenticatedSession }) => {
    void authenticatedSession;
    await dashboardAndWastePage.gotoDashboard();
    await expect(dashboardAndWastePage.monitoringDisabledItem).toBeVisible();
    await expect(dashboardAndWastePage.reportsDisabledItem).toBeVisible();
  });

  test('TC-20: Navigating from Dashboard to Waste Data loads Waste Data Analytics', async ({ dashboardAndWastePage, authenticatedSession, page }) => {
    void authenticatedSession;
    await dashboardAndWastePage.gotoDashboard();
    await dashboardAndWastePage.navWasteDataLink.click();
    await expect(page).toHaveURL(/\/waste-data/);
    await expect(dashboardAndWastePage.wasteAnalyticsHeading).toBeVisible();
  });

  test('TC-21: Waste Data Analytics displays Area Parameters for Talamban collection zones', async ({ dashboardAndWastePage, authenticatedSession }) => {
    void authenticatedSession;
    await dashboardAndWastePage.gotoWasteData();
    await expect(dashboardAndWastePage.areaParametersHeading).toBeVisible();
    await expect(dashboardAndWastePage.importDataButton).toBeVisible();
    await expect(dashboardAndWastePage.exportCsvButton).toBeVisible();
  });

  test('TC-22: Searching area in Recent Waste Collections updates filter and shows empty state when no records match', async ({ dashboardAndWastePage, authenticatedSession }) => {
    void authenticatedSession;
    await dashboardAndWastePage.gotoWasteData();
    await dashboardAndWastePage.searchWasteArea(ROUTE_DATA.validAreaSearch);
    await expect(dashboardAndWastePage.searchAreaInput).toHaveValue(ROUTE_DATA.validAreaSearch);
    await expect(dashboardAndWastePage.emptyWasteRecordsMessage).toBeVisible();
  });

  test('TC-23: Waste Data Analytics filters (All Areas and Last 30 Days) are interactive', async ({ dashboardAndWastePage, authenticatedSession }) => {
    void authenticatedSession;
    await dashboardAndWastePage.gotoWasteData();
    await expect(dashboardAndWastePage.allAreasFilterButton).toBeEnabled();
    await expect(dashboardAndWastePage.dateRangeFilterButton).toBeEnabled();
  });

  test('TC-24: Reloading Waste Data Analytics preserves authenticated session and page state', async ({ dashboardAndWastePage, authenticatedSession, page }) => {
    void authenticatedSession;
    await dashboardAndWastePage.gotoWasteData();
    await page.reload();
    await expect(page).toHaveURL(/\/waste-data/);
    await expect(dashboardAndWastePage.wasteAnalyticsHeading).toBeVisible();
  });
});
