# EcoRoute AI - End-to-End Playwright Automation Suite

Automated Playwright + TypeScript test suite for EcoRoute AI (https://ecorouteai.com), a Waste Collection Management System for Barangay Talamban, Cebu City.

## Setup & Execution
1. Install dependencies: npm install && npx playwright install chromium
2. Copy .env.example to .env.test and set BASE_URL, TEST_USER_USERNAME, and TEST_USER_PASSWORD.
3. Run typecheck and tests: npm run typecheck && npm test && npm run report

## Test Case Matrix (32 Test Cases)

| Test Case ID & Title | Module / Feature Area | Priority | Spec File Path |
| :--- | :--- | :--- | :--- |
| TC-01: Login page renders Welcome Back form and navigation links | Authentication & Session Handling | High | tests/e2e/auth/auth.spec.ts |
| TC-02: Login with valid credentials redirects to dashboard | Authentication & Session Handling | High | tests/e2e/auth/auth.spec.ts |
| TC-03: Login with invalid credentials keeps user on login page and shows error | Authentication & Session Handling | High | tests/e2e/auth/auth.spec.ts |
| TC-04: Login with empty username and password prevents authentication | Authentication & Session Handling | High | tests/e2e/auth/auth.spec.ts |
| TC-05: Navigate from Login to Sign Up page and validate registration fields | Authentication & Session Handling | Medium | tests/e2e/auth/auth.spec.ts |
| TC-06: Navigate from Login to Forgot Password page and return to Login | Authentication & Session Handling | Medium | tests/e2e/auth/auth.spec.ts |
| TC-07: Logout clears active session and redirects to login page | Authentication & Session Handling | High | tests/e2e/auth/auth.spec.ts |
| TC-08: Unauthenticated access to protected dashboard redirects to login | Authentication & Session Handling | High | tests/e2e/auth/auth.spec.ts |
| TC-09: Route Planning page displays heading, action toolbar, and KPI summary cards | Route Planning & Collection Areas | High | tests/e2e/routes/route-planning.spec.ts |
| TC-10: Route Legend displays collection stop, vehicle, and subdivision markers | Route Planning & Collection Areas | Medium | tests/e2e/routes/route-planning.spec.ts |
| TC-11: Clicking View Areas opens configured Talamban collection areas dialog | Route Planning & Collection Areas | High | tests/e2e/routes/route-planning.spec.ts |
| TC-12: Clicking View Trucks opens configured collection fleet dialog | Route Planning & Collection Areas | High | tests/e2e/routes/route-planning.spec.ts |
| TC-13: Collection Report button is visible in Route Planning action toolbar | Route Planning & Collection Areas | Medium | tests/e2e/routes/route-planning.spec.ts |
| TC-14: Search route input accepts valid Talamban area query | Route Planning & Collection Areas | Medium | tests/e2e/routes/route-planning.spec.ts |
| TC-15: Searching non-existent area shows No routes found empty state | Route Planning & Collection Areas | Medium | tests/e2e/routes/route-planning.spec.ts |
| TC-16: Clearing route search input restores empty query state | Route Planning & Collection Areas | Low | tests/e2e/routes/route-planning.spec.ts |
| TC-17: Start Operation button is enabled and triggers safely with write-blocking | Route Planning & Collection Areas | High | tests/e2e/routes/route-planning.spec.ts |
| TC-18: Dashboard displays overview heading, Waste Collection History, and AI Insight card | Dashboard & Waste Collection Analytics | High | tests/e2e/booking-or-trips/waste-collections.spec.ts |
| TC-19: Sidebar displays disabled upcoming modules Monitoring and Reports | Dashboard & Waste Collection Analytics | Low | tests/e2e/booking-or-trips/waste-collections.spec.ts |
| TC-20: Navigating from Dashboard to Waste Data loads Waste Data Analytics | Dashboard & Waste Collection Analytics | High | tests/e2e/booking-or-trips/waste-collections.spec.ts |
| TC-21: Waste Data Analytics displays Area Parameters for Talamban collection zones | Dashboard & Waste Collection Analytics | Medium | tests/e2e/booking-or-trips/waste-collections.spec.ts |
| TC-22: Searching area in Recent Waste Collections updates filter and shows empty state | Dashboard & Waste Collection Analytics | Medium | tests/e2e/booking-or-trips/waste-collections.spec.ts |
| TC-23: Waste Data Analytics filters (All Areas and Last 30 Days) are interactive | Dashboard & Waste Collection Analytics | Medium | tests/e2e/booking-or-trips/waste-collections.spec.ts |
| TC-24: Reloading Waste Data Analytics preserves authenticated session and page state | Dashboard & Waste Collection Analytics | High | tests/e2e/booking-or-trips/waste-collections.spec.ts |
| TC-25: Settings Account tab displays user profile details and Edit profile button | Settings, API Resilience & Viewports | High | tests/e2e/profile-or-settings/settings-and-resilience.spec.ts |
| TC-26: Settings Security tab renders Change Password form, 2FA section, and active sessions | Settings, API Resilience & Viewports | Medium | tests/e2e/profile-or-settings/settings-and-resilience.spec.ts |
| TC-27: Change Password form validates mismatched or incomplete password inputs safely | Settings, API Resilience & Viewports | Medium | tests/e2e/profile-or-settings/settings-and-resilience.spec.ts |
| TC-28: Settings Data Preferences displays data overview, export options, and destructive controls | Settings, API Resilience & Viewports | Medium | tests/e2e/profile-or-settings/settings-and-resilience.spec.ts |
| TC-29: Application handles mocked HTTP 500 server error gracefully without crashing UI | Settings, API Resilience & Viewports | High | tests/e2e/profile-or-settings/settings-and-resilience.spec.ts |
| TC-30: Application renders clean empty state when API returns empty collection array | Settings, API Resilience & Viewports | Medium | tests/e2e/profile-or-settings/settings-and-resilience.spec.ts |
| TC-31: Mobile viewport (375x812) renders Login page cleanly without horizontal clipping | Settings, API Resilience & Viewports | Medium | tests/e2e/profile-or-settings/settings-and-resilience.spec.ts |
| TC-32: Desktop viewport (1280x720) renders Dashboard heading and navigation cleanly | Settings, API Resilience & Viewports | Medium | tests/e2e/profile-or-settings/settings-and-resilience.spec.ts |

