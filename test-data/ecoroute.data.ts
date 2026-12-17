/**
 * 📘 GUIDE
 * WHAT THIS FILE IS: Centralized test inputs and expected UI text constants for EcoRoute AI.
 * WHAT TO PUT HERE: Valid/invalid credentials, Talamban collection area names, and filter options.
 * TECHNIQUES / TRICKS USED: Keeps spec files clean and avoids magic strings scattered across tests.
 */
export const AUTH_DATA = {
  validUsername: process.env.TEST_USER_USERNAME || 'Dustin123',
  validPassword: process.env.TEST_USER_PASSWORD || '',
  invalidUsername: 'nonexistent_user_99999',
  invalidPassword: 'WrongPassword!999',
  malformedEmail: 'not-a-valid-email',
  validSignupEmail: 'qa.tester.ecoroute@example.com',
  strongPassword: 'TestPassword123!',
};

export const ROUTE_DATA = {
  validAreaSearch: 'USC Talamban',
  secondaryAreaSearch: 'Rosewood',
  nonExistentAreaSearch: 'AtlantisUnknownZone999',
  wasteTypes: ['All waste types', 'Biodegradable', 'Recyclable', 'Residual'],
  dateRanges: ['Last 30 Days', 'Last 7 Days'],
};

export const VIEWPORTS = {
  mobile: { width: 375, height: 812 },
  desktop: { width: 1280, height: 720 },
};
