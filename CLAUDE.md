# Not 1 More website

A React single-page site (Vite, TypeScript, Tailwind CSS 4, React Router). Railway deploys the `main` branch.

## State of the project

The client has not chosen a design. Three designs are live for review:

- `/design-1` and `/design-3` use `src/designs/classic/`. Design 3 adds the fern logo and the photo band.
- `/design-2` uses `src/designs/brush/`.
- `/` is the page that links to the three designs (`src/pages/Chooser.tsx`).

If a request does not name a design, apply the change to all designs that show that content.

## Where content is

| Content | File |
| --- | --- |
| Facebook, petition, Stripe and Volley links, and the Web3Forms key | `src/links.ts` |
| March date and meeting point, region pages | `src/regions.ts` |
| Text that all designs share (hero, kaupapa, why, wants, march, donate) | `src/designs/shared/copy.ts` |
| "Get Involved" cards | `src/designs/shared/getInvolved.ts` |
| "Get Involved" form (opens from a card) | `src/designs/shared/ContactModal.tsx` |
| "Spread the Word" window and its message | `src/designs/shared/ShareModal.tsx`, `shareIntro` in `copy.ts` |
| Quick exit button | `src/components/QuickExit.tsx` |
| Helpline names and phone numbers | `src/designs/shared/helplines.ts` |
| Menu of designs 1 and 3 | `src/designs/classic/nav.ts` |
| Menu of design 2 | `src/designs/brush/nav.ts` |
| One section of designs 1 and 3 | `src/designs/classic/sections/<Name>.tsx` |
| One section of design 2 | `src/designs/brush/sections/<Name>.tsx` |
| Donate pages | `src/designs/classic/ClassicDonate.tsx`, `src/designs/brush/BrushDonate.tsx` |
| Photos | `public/images/` (sources are in `public/images/CREDITS.md`) |

## Rules

- Each menu link scrolls to a section `id` on the home page. If you add or rename a menu link, add or rename the section `id`. `npm test` checks this.
- An empty string in `src/links.ts` shows a "Link coming soon" state. Do not invent a URL, an email address or a phone number.
- Do not change a helpline number unless the request gives the new number.
- Do not write a quote or a story for a real person. Use only the words that the request supplies.
- Text in square brackets, for example `[Statistic to come.]`, marks content that the organisers must supply.
- Use te reo Māori macrons (whānau, pōhutukawa).
- Do not add a dependency for a content change.

## Checks

Run all three before you finish:

```bash
npm run lint
npm test
npm run build
```
