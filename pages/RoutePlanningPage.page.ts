/**
 * 📘 GUIDE
 * WHAT THIS FILE IS: Page Object Model for the Route Planning page (/route-planning).
 * WHAT TO PUT HERE: Locators for route KPI cards, modals (View Areas, View Trucks), Start Operation, and Route Details filters.
 * TECHNIQUES / TRICKS USED: Relies on accessible roles, buttons, and placeholders; zero expect() assertions inside POM.
 */
import { Locator, Page } from '@playwright/test';

export class RoutePlanningPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly viewAreasButton: Locator;
  readonly viewTrucksButton: Locator;
  readonly startOperationButton: Locator;
  readonly collectionReportButton: Locator;
  readonly activeRoutesCard: Locator;
  readonly vehiclesDeployedCard: Locator;
  readonly totalDistanceCard: Locator;
  readonly collectionWindowCard: Locator;
  readonly routeLegendHeading: Locator;
  readonly routeDetailsHeading: Locator;
  readonly viewAllRoutesButton: Locator;
  readonly searchRouteInput: Locator;
  readonly emptyRoutesMessage: Locator;
  readonly modalDialog: Locator;
  readonly closeModalButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Route Planning', exact: true });
    this.viewAreasButton = page.getByRole('button', { name: /View Areas/i });
    this.viewTrucksButton = page.getByRole('button', { name: /View Trucks/i });
    this.startOperationButton = page.getByRole('button', { name: /Start Operation/i });
    this.collectionReportButton = page.getByRole('button', { name: /Collection Report/i });

    this.activeRoutesCard = page.getByText('ACTIVE ROUTES', { exact: false });
    this.vehiclesDeployedCard = page.getByText('VEHICLES DEPLOYED', { exact: false });
    this.totalDistanceCard = page.getByText('TOTAL DISTANCE', { exact: false });
    this.collectionWindowCard = page.getByText('COLLECTION WINDOW', { exact: false });

    this.routeLegendHeading = page.getByText('Route Legend', { exact: true });
    this.routeDetailsHeading = page.getByRole('heading', { name: 'Route Details', exact: true });
    this.viewAllRoutesButton = page.getByRole('button', { name: /View All Routes/i });
    this.searchRouteInput = page.getByPlaceholder(/Search route or area/i);
    this.emptyRoutesMessage = page.getByText(/No routes found/i);

    this.modalDialog = page.getByRole('dialog');
    this.closeModalButton = page.getByRole('button', { name: /Close|Cancel|Done|×/i }).first();
  }

  async goto(): Promise<void> {
    await this.page.goto('/route-planning');
  }

  async searchRoutes(query: string): Promise<void> {
    await this.searchRouteInput.fill(query);
  }

  async clearSearch(): Promise<void> {
    await this.searchRouteInput.clear();
  }
}
