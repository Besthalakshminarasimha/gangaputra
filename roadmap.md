# GANGAPUTRA upgrade roadmap

- [x] Phase 1: Reframe the dashboard around a daily farm brief using live farm, crop-cycle, water, and daily-log records; existing market, sell, and finance sections remain available.
- [x] Phase 2: Add persistent pond records, water-quality logs, daily farm logs, and farmer workflows under Farm.
- [x] Phase 3: Connect crop-cycle timeline, harvest/profit metrics, Farm Score, and Farm Passport with QR sharing.
- [ ] Phase 4: Improve data transparency, AI safety language, expert/store recommendations, notifications, and admin verification surfaces.
- [ ] Phase 5: Regression test existing auth, routes, database access, integrations, and mobile layouts; fix only issues found.
- [ ] Verify the dashboard import in an active user preview; signed-in localhost test passes, but no preview viewer was available for the reported 401.
- [x] Refine navigation: move Aqua Doctors and Loans into the menu, reduce emergency-button prominence, and add profile logout.
- [ ] Restore trustworthy live shrimp and fish rates from a real source without fabricated fallback prices; waiting for the user to provide the chosen source.
- [x] Smoke-test primary signed-in routes on mobile, Farm Loans navigation, Profile logout, and signed-out dashboard redirects; no uncaught browser errors or 5xx responses in tested routes.
- [x] Stabilize mobile and tablet session restoration, login redirects, and return-to-requested-page behavior across signed-in routes.
- [ ] Review the existing repository-wide lint backlog (176 errors and 42 warnings) outside the focused navigation and profile changes.
- [x] Fix the six selected database access findings, verify all affected screens, and update their statuses.
