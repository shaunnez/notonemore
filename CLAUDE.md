# Not 1 More website

A React single-page site (Vite, TypeScript, Tailwind CSS 4, React Router). Railway deploys the `main` branch.

## State of the project

The client chose one design. The site is one scrolling home page at `/`. The code of the page is in `src/designs/classic/`.

The top part of the home page (hero and kaupapa) follows the client mockup. The client then changed the text below it (demands, message, story, petitions).

## Where content is

| Content | File |
| --- | --- |
| Facebook link, the petitions (title, author, URL) and the Web3Forms key | `src/links.ts` |
| March date and meeting point, region pages, local marches (city and Facebook event link) | `src/regions.ts` |
| Text of the home page (hero, pillars, no agendas and flags, wants, message, story, petitions, voices, march) | `src/designs/shared/copy.ts` |
| "Get Involved" cards and the action tiles under "Different voices" | `src/designs/shared/getInvolved.ts` |
| "Get Involved" form (opens from a card) | `src/designs/shared/ContactModal.tsx` |
| "Donate" window | `src/designs/shared/DonateModal.tsx` |
| "Spread the Word" window and its message | `src/designs/shared/ShareModal.tsx`, `shareIntro` in `copy.ts` |
| Quick exit button | `src/components/QuickExit.tsx` |
| Helpline names and phone numbers | `src/designs/shared/helplines.ts` |
| Menu | `src/designs/classic/nav.ts` |
| Shortcut bar | `src/designs/classic/QuickBar.tsx` |
| Hero | `src/designs/classic/Hero.tsx` |
| One section of the home page | `src/designs/classic/sections/<Name>.tsx` |
| Photos | `public/images/` (sources are in `public/images/CREDITS.md`) |

## Rules

- Each menu link scrolls to a section `id` on the home page. If you add or rename a menu link, add or rename the section `id`. `npm test` checks this.
- An empty string in `src/links.ts` shows a "Link coming soon" state. Do not invent a URL, an email address or a phone number.
- Do not change a helpline number unless the request gives the new number.
- Do not write a quote or a story for a real person. Use only the words that the request supplies.
- Text in square brackets, for example `[Statistic to come.]`, marks content that the organisers must supply.
- Use te reo Māori macrons (whānau, pōhutukawa).
- The "Donate" tile opens a window that says the Give a Little page is coming soon. Do not add a donate link, a payment form or a donate page until the client gives the Give a Little URL.
- Do not use a photo that shows the face of a child.
- Do not add a dependency for a content change.
- An issue with the title "Text changes from edit mode" lists pairs of text: the text to find and the new text. Find each text in `src/` (start with `src/designs/shared/copy.ts`) and replace it. A line break in the text to find can be a `<br />` in the code. Change text only.
- An issue with the title "Change request from edit mode" has a request that the client wrote in their own words. Make the change if it is a change to the website content or layout, and obey the other rules in this file.
- `server.js` and `src/edit/` are the temporary edit mode. Do not change them for a content request.

## Checks

Run all three before you finish:

```bash
npm run lint
npm test
npm run build
```
