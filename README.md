# EventPipe product design case study

[![The case study's opening page: "Both sides of an event hotel booking."](.github/assets/overview.jpg)](https://girardjustin1.github.io/eventpipe-design-work-2026/)

**[Open the case study →](https://girardjustin1.github.io/eventpipe-design-work-2026/)**

A Storybook case study of my time as Lead Product Designer at EventPipe, February 2024 to December 2026. You'll find two design systems in it, the Presto guest booking site's and the EventPipe Admin platform's, plus the working screens and the path a request took from ticket to live Storybook. Claude Code wrote the prototype code alongside me.

EventPipe is software for booking hotels around events: tournaments, conventions and team travel.

- **Presto** is the site a guest books on.
- **EventPipe Admin** is the platform a housing team runs events from.
- **The case study** covers the problem, my role, the process, four design decisions, Banner Lab and what came of them.
- **The booking prototype** is a clickable version of the Presto journey, built from the same components. [Try it](https://girardjustin1.github.io/eventpipe-design-work-2026/prototype/).
- **Banner Lab** is a tool I designed for making an event's logo and banners for its Presto pages. It has a chapter here; its own code lives in a separate repository.

## Where to start

| If you have | Open |
| --- | --- |
| 1 minute | [In 60 seconds](https://girardjustin1.github.io/eventpipe-design-work-2026/?path=/docs/start-here-in-60-seconds--docs) |
| 5 minutes | [My role](https://girardjustin1.github.io/eventpipe-design-work-2026/?path=/docs/case-study-my-role--docs), then [Design decisions](https://girardjustin1.github.io/eventpipe-design-work-2026/?path=/docs/case-study-design-decisions--docs) and [Banner Lab](https://girardjustin1.github.io/eventpipe-design-work-2026/?path=/docs/case-study-banner-lab--docs) |
| Longer | [The booking journey](https://girardjustin1.github.io/eventpipe-design-work-2026/?path=/docs/presto-booking-start-here-overview--docs) or [the admin platform](https://girardjustin1.github.io/eventpipe-design-work-2026/?path=/docs/eventpipe-admin-start-here-overview--docs) |

## What is in it

![Four steps of the Presto booking journey on a phone: land, browse, choose, check out](.github/assets/journey.jpg)

| | Presto | EventPipe Admin |
| --- | --- | --- |
| Who uses it | A guest, once, on a phone | A housing team, all day, on a desktop |
| What is here | The booking journey in 6 steps and 3 booking modes, with its edge cases | 16 production pages rebuilt in Storybook on one component system, plus 8 design requests |
| Size | 423 stories | 783 stories |

## Run it locally

Needs Node 22 or newer and pnpm 9.

```sh
pnpm install
pnpm build-prototype    # once, so the Storybook's links to the booking prototype work
pnpm storybook          # http://localhost:6300
pnpm prototype          # the booking prototype on its own, http://localhost:6310
```

To build the static site and check it:

```sh
pnpm build              # the prototype, then the Storybook, into storybook-static/
pnpm test:stories       # opens every page of the build and fails on a blank or broken one
```

## Google Maps

The hotel map in Presto uses the Google **Maps JavaScript API**. Without a key the map shows a placeholder and everything else works.

- **Locally:** create a file named `.env` in the repository root with one line, `VITE_GOOGLE_MAPS_API_KEY=your-key`. The file is ignored by git.
- **On GitHub Pages:** add the key as a repository secret named `VITE_GOOGLE_MAPS_API_KEY` (Settings › Secrets and variables › Actions). The deploy workflow passes it to the build.

A browser map key is visible to anyone who opens the site, so restrict it in the Google Cloud console to the Maps JavaScript API and to the addresses that may use it (`https://girardjustin1.github.io/*`, `http://localhost:6300/*` and `http://localhost:6310/*`). Never commit the key.

## Publishing

`.github/workflows/pages.yml` builds the prototype and the Storybook and publishes them to GitHub Pages on every push to `main`. It needs one setting in the repository: Settings › Pages › Source = **GitHub Actions**.

## How it is put together

```
.storybook/         one Storybook config for everything
case-study/         the Start here and Case study pages, their images and facts
products/presto/    the guest booking site: components, screens, stories
products/presto/prototype/   the clickable booking prototype, a small app on the same components
products/admin/     the admin platform: components, screens, stories
scripts/            the page check behind pnpm test:stories
```

The two products are separate design systems on the same framework (Vue 3 and Quasar), with different colors, type and control sizes. They share one Storybook page, so two things keep them apart:

- **Styles.** Every CSS rule from `products/<name>/` is rewritten at build time to apply only when the page is showing that product. The rewrite adds no specificity, so each product's styles behave as they did on their own. See `.storybook/product-scope.js`.
- **Names.** Each product sits under its own sidebar root, and its page ids carry a product prefix (`presto-booking-`, `eventpipe-admin-`).

Sidebar order lives in `.storybook/story-order.js`. The numbers quoted on the case study pages come from `case-study/facts.js`; story and component counts are read from the Storybook index when a page loads.

## Credits

Product design by Justin Girard. Requirements came from product managers, and EventPipe's engineers built the shipped features. Claude Code wrote the prototype code alongside me. This repository is design system and prototype work, not production code. Phone frames are rendered with ls.graphics.

The companies, people, teams and events shown in the screens are invented sample data. The hotel photos and the event banners are generated sample images, not pictures of real hotels or venues.
