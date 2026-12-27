# Changelog

All notable changes to CampusEvents. Format loosely follows [Keep a Changelog](https://keepachangelog.com/).

## [1.3.0] - 2026-10-28
### Added
- Seat counts on events; homepage shows venue and time.
- 6 automated tests (they exist! nobody runs them automatically yet...).

## [1.2.0] - 2026-10-14
### Added
- `GET /api/events/:id` endpoint.
### Fixed
- Search filter no longer case-sensitive-broken during fest rush.

## [1.1.0] - 2026-09-30
### Added
- `?q=` search on the events list (people kept asking "where's the robotics thing").

## [1.0.0] - 2026-09-12
### Added
- Initial events board: homepage, events list, health endpoint, 10 seeded events.
- "Deployment process": `deploy/deploy.sh` (scp to the club server).
