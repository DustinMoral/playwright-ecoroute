/**
 * 📘 GUIDE
 * WHAT THIS FILE IS: Page Object Model for Dashboard (/dashboard) and Waste Data Analytics (/waste-data).
 * WHAT TO PUT HERE: Locators and actions for waste collection records, search/filtering, and dashboard overview widgets.
 * TECHNIQUES / TRICKS USED: Uses semantic headings, placeholders, and button roles without hardcoded waits or assertions.
 */
import { Locator, Page } from '@playwright/test';

export class DashboardAndWastePage {
  readonly page: Page;
  readonly dashboardHeading: Locator;
  readonly wasteHistoryHeading: Locator;
  readonly aiInsightHeading: Locator;
  readonly navDashboardLink: Locator;
readonly navWasteDataLink: Locator;
readonly navRoutePlanningLink: Locator;
readonly navSettingsLink: Locator;
readonly monitoringDisabledItem: Locator;
readonly reportsDisabledItem: Locator;
readonly wasteAnalyticsHeading: Locator;
readonly importDataButton: Locator;
readonly allAreasFilterButton: Locator;
readonly dateRangeFilterButton: Locator;
readonly exportCsvButton: Locator;
readonly areaParametersHeading: Locator;
readonly searchAreaInput: Locator;
readonly wasteTypeDropdown: Locator;
readonly emptyWasteRecordsMessage: Locator;
constructor(page: Page) {
this.page = page;
this.dashboardHeading = page.getByRole('heading', { name: 'Dashboard', exact: true });
this.wasteHistoryHeading = page.getByRole('heading', { name: 'Waste Collection History', exact: true });
this.aiInsightHeading = page.getByText('EcoRoute AI Insight', { exact: true });
this.navDashboardLink = page.getByRole('link', { name: 'Dashboard', exact: true }).or(page.getByText('Dashboard', { exact: true }).first());
this.navWasteDataLink = page.getByRole('link', { name: 'Waste Data', exact: true }).first();
this.navRoutePlanningLink = page.getByRole('link', { name: 'Route Planning', exact: true }).first();
this.navSettingsLink = page.getByRole('link', { name: 'Settings', exact: true }).or(page.getByText('Settings', { exact: true }).first());
this.monitoringDisabledItem = page.getByText('Monitoring (Soon)', { exact: true });
this.reportsDisabledItem = page.getByText('Reports (Soon)', { exact: true });
this.wasteAnalyticsHeading = page.getByRole('heading', { name: 'Waste Data Analytics', exact: true });
this.importDataButton = page.getByRole('button', { name: /Import Data/i });
this.allAreasFilterButton = page.getByRole('button', { name: /All Areas/i });
this.dateRangeFilterButton = page.getByRole('button', { name: /Last 30 Days/i });
this.exportCsvButton = page.getByRole('button', { name: /Export CSV/i });
this.areaParametersHeading = page.getByText('Area Parameters', { exact: true });
this.searchAreaInput = page.getByPlaceholder(/Search area/i);
this.wasteTypeDropdown = page.getByRole('combobox').first();
this.emptyWasteRecordsMessage = page.getByText(/No matching waste collection records/i);
}
async gotoDashboard(): Promise<void> {
await this.page.goto('/dashboard');
}
async gotoWasteData(): Promise<void> {
await this.page.goto('/waste-data');
}
async searchWasteArea(query: string): Promise<void> {
await this.searchAreaInput.fill(query);
}
}



