# Not 1 More

The website of Not 1 More, a movement for child safety in Aotearoa New Zealand.

React, TypeScript, Vite, Tailwind CSS 4 and React Router. Railway deploys the `main` branch.

## Run it

```bash
npm install
npm run dev
```

Checks: `npm run lint`, `npm test`, `npm run build`.

## Pages

| Path | Page |
| --- | --- |
| `/` | Links to the three design previews |
| `/design-1`, `/design-2`, `/design-3` | One scrolling home page for each design |
| `/design-N/donate` | The donate page of that design |
| `/design-N/<region>` | A region page. Add the region to `src/regions.ts`. |

`CLAUDE.md` lists the file for each piece of content.

## Links that are not set

Set these in `src/links.ts`: the Stripe Payment Link, the Volley link, the petition, the Facebook page and the Web3Forms key. A link that is empty shows "Link coming soon". Without the Web3Forms key, the "Get Involved" form cannot send.

## Site updates from GitHub issues

`.github/workflows/site-update.yml` lets an approved person change the site with a GitHub issue.

1. The person opens an issue and writes the change. Images can be attached.
2. Claude (Opus 5.5) edits the site files.
3. The workflow runs the checks, pushes to `main`, deploys to Railway, comments on the issue and closes it.

Setup:

1. Run `claude setup-token`. Add the token as the repository secret `CLAUDE_CODE_OAUTH_TOKEN`. Claude then runs on that Claude subscription, not on API credits.
2. Set the repository variable `ISSUE_AGENT_USERS` to a JSON list of GitHub logins, for example `["shaunnez"]`.
3. Make a Railway project token for the production environment. Add it as the repository secret `RAILWAY_TOKEN`. Railway holds a push from `github-actions[bot]` for approval, so the workflow deploys with this token.

Safety limits:

- Only issues and comments from the people in `ISSUE_AGENT_USERS` start the agent or reach it.
- Only changes in `src/`, `public/` and `index.html` are committed.
- A failed check stops the push.
