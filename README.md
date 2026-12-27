# CampusEvents 🎪

The festival events board for campus week (4–6 December). Students browse events,
organisers update them several times a day during fest season.

## Run it locally

```bash
npm run ci        # lint + tests + build — everything we have
npm start         # http://localhost:3000
```

Zero runtime dependencies — Node.js 20+ is all you need.

## API

| Endpoint | What it returns |
|---|---|
| `GET /` | The events page |
| `GET /health` | `{ status, uptime }` — used by monitoring |
| `GET /api/events` | All events (add `?q=robotics` to filter) |
| `GET /api/events/:id` | One event |

## How we deploy today (the painful part)

See `deploy/deploy.sh`. Short version, the "process":

1. Someone finishes a change late at night.
2. We run `npm run build` on *their* laptop.
3. We `scp` the `dist/` folder to the club server, into a folder named after the date.
4. We edit the server's nginx config by hand to point at the new folder.
5. If something breaks, we copy the old folder back and hope.

There is no staging environment. There is no approval. There is no rollback button.
There is no record of what is actually running in production right now.

## What's missing (your mission)

- [ ] A pipeline that runs lint + tests on every change, automatically
- [ ] A build that produces a **versioned** artifact
- [ ] A staging environment that deploys automatically
- [ ] Smoke tests that block a broken deploy before it reaches production
- [ ] A human approval gate for production (one click, not a group chat maybe)
- [ ] A rollback that takes minutes, not evenings
- [ ] Secrets handled properly (never in this repo)
- [ ] Releases that have version numbers and notes

Check the problem statement for the full requirements and rubric. Good luck!
