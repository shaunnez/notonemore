# Not 1 More

The website of Not 1 More, a movement for child safety in Aotearoa New Zealand.

React, TypeScript, Vite, Tailwind CSS 4 and React Router. Railway deploys the `main` branch and runs `npm start` (`server.js`, a small Node server with no dependencies).

## Run it

```bash
npm install
npm run dev
```

Checks: `npm run lint`, `npm test`, `npm run build`.

## Pages

| Path | Page |
| --- | --- |
| `/` | The scrolling home page |
| `/<region>` | A region page. Add the region to `src/regions.ts`. |

`CLAUDE.md` lists the file for each piece of content.

## Links that are not set

Set these in `src/links.ts`: the petition, the Facebook page, the "her story" page and the Web3Forms key. A link that is empty shows "Link coming soon". Without the Web3Forms key, the "Get Involved" form cannot send.

## Edit mode (temporary)

Edit mode lets the client change text and replace photos on the page before the site goes live.

1. The client opens `/edit` and types the edit password.
2. On the home page, the client selects text and changes it, or selects a photo and chooses a new file. A link or a button does not act while edit mode is on.
3. The client selects "Send changes". The server (`server.js`) makes one GitHub issue from the text changes. It puts each new photo in `public/images/` with a commit to `main`.
4. The site-update workflow below publishes the text changes in about 5 minutes. Railway deploys each photo commit.

Setup: set these two variables on the Railway service. Edit mode is off if one is not set.

- `EDIT_PASSWORD`: the password that the client types.
- `GITHUB_ISSUE_TOKEN`: a fine-grained GitHub token of a person in `ISSUE_AGENT_USERS`, with "Issues: read and write" (text) and "Contents: read and write" (photos) on this repository only.

Limits: edit mode does not change text in the pop-up windows. A new photo replaces a JPEG photo that the site has now. Edit mode shows the best size for each photo (the sizes are in `src/edit/photo.ts`). The browser makes the new photo smaller to fill that size, and saves it as a compressed JPEG. Update `public/images/CREDITS.md` by hand.

To remove edit mode: delete `src/edit/`, the `/edit` route and `<EditMode />` in `src/App.tsx`, the edit styles in `src/index.css`, the `/api/edit/` code in `server.js`, and the two Railway variables.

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
