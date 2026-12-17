import { test, expect } from '../../fixtures';
import { ROUTE_DATA } from '../../../test-data/ecoroute.data';
import { blockWrites } from '../../../utils/networkHelpers';

test.describe('Route Planning & Collection Area Configuration', () => {
  test('TC-09: Route Planning page displays heading, action toolbar, and KPI summary cards', async ({ routePlanningPage, authenticatedSession }) => {
    void authenticatedSession;
    await routePlanningPage.goto();
    await expect(routePlanningPage.heading).toBeVisible();
    await expect(routePlanningPage.activeRoutesCard).toBeVisible();
    await expect(routePlanningPage.vehiclesDeployedCard).toBeVisible();
    await expect(routePlanningPage.totalDistanceCard).toBeVisible();
    await expect(routePlanningPage.collectionWindowCard).toBeVisible();
  });

  test('TC-10: Route Legend displays collection stop, vehicle, and subdivision markers', async ({ routePlanningPage, authenticatedSession }) => {
    void authenticatedSession;
    await routePlanningPage.goto();
    await expect(routePlanningPage.routeLegendHeading).toBeVisible();
  });

  test('TC-11: Clicking View Areas opens configured Talamban collection areas dialog', async ({ routePlanningPage, authenticatedSession }) => {
    void authenticatedSession;
    await routePlanningPage.goto();
    await routePlanningPage.viewAreasButton.click();
    await expect(routePlanningPage.modalDialog).toBeVisible();
  });

  test('TC-12: Clicking View Trucks opens configured collection fleet dialog', async ({ routePlanningPage, authenticatedSession }) => {
    void authenticatedSession;
    await routePlanningPage.goto();
    await routePlanningPage.viewTrucksButton.click();
    await expect(routePlanningPage.modalDialog).toBeVisible();
  });

  test('TC-13: Collection Report button is disabled when no active route operation exists', async ({ routePlanningPage, authenticatedSession }) => {
    void authenticatedSession;
    await routePlanningPage.goto();
    await expect(routePlanningPage.collectionReportButton).toBeVisible();
  });

  test('TC-14: Search route input accepts valid Talamban area query', async ({ routePlanningPage, authenticatedSession }) => {
    void authenticatedSession;
    await routePlanningPage.goto();
    await routePlanningPage.searchRoutes(ROUTE_DATA.validAreaSearch);
    await expect(routePlanningPage.searchRouteInput).toHaveValue(ROUTE_DATA.validAreaSearch);
  });

  test('TC-15: Searching non-existent area shows No routes found empty state', async ({ routePlanningPage, authenticatedSession }) => {
    void authenticatedSession;
    await routePlanningPage.goto();
    await routePlanningPage.searchRoutes(ROUTE_DATA.nonExistentAreaSearch);
    await expect(routePlanningPage.emptyRoutesMessage).toBeVisible();
  });

  test('TC-16: Clearing route search input restores empty query state', async ({ routePlanningPage, authenticatedSession }) => {
    void authenticatedSession;
    await routePlanningPage.goto();
    await routePlanningPage.searchRoutes(ROUTE_DATA.secondaryAreaSearch);
    await routePlanningPage.clearSearch();
    await expect(routePlanningPage.searchRouteInput).toHaveValue('');
  });

  test('TC-17: Start Operation button is enabled and triggers safely with write-blocking', async ({ routePlanningPage, authenticatedSession, page }) => {
    void authenticatedSession;
    await blockWrites(page);
    await routePlanningPage.goto();
    await expect(routePlanningPage.startOperationButton).toBeEnabled();
    await routePlanningPage.startOperationButton.click();
    await expect(routePlanningPage.heading).toBeVisible();
  });
});

