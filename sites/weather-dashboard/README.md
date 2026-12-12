# Weather dashboard

Practice weather dashboard: city search, current conditions, hourly charts and 7-day forecast (Open-Meteo)

- **Status:** in progress
- **Live:** https://nqu97.github.io/sites/weather-dashboard/

## Notes

- What I'm practicing: calling a public API with `fetch` (Open-Meteo forecast + geocoding, no key needed), a debounced search box with keyboard navigation, geolocation, unit switching, saved places in `localStorage`, handling stale responses and errors, and drawing charts with plain SVG (hover crosshair + tooltip, table view).
- Charts follow the dataviz rules: one measure per chart, no dual axis, palette checked for colorblind safety.
- What to try next: weather alerts, a map, hourly scroll for the whole week, caching responses offline.
