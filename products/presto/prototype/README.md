# Presto booking prototype

A clickable version of the three Presto booking flows. It is a small app that
imports the real components from `../src`; nothing is copied or restyled. All
data is invented sample data and nothing is charged.

## Run it

From the repository root:

```sh
pnpm prototype          # http://localhost:6310
pnpm build-prototype    # builds into .storybook/static/prototype, served at /prototype/
```

## The three flows

All three start from the booking widget on the event page.

| Flow | Widget choice | Path | Checkout |
| --- | --- | --- | --- |
| Single reservation | Book Reservations | Browse, Choose Your Room, Details, Reserve Room, cart, Checkout | Contact, payment, review |
| Multiple reservations | Book Reservations | Reserve rooms at two or more hotels, then Checkout | One guest form per hotel, charged together |
| Group block | Hold Rooms for Group or Team | Browse, Select Rooms, Details, Add to Cart, cart, Checkout | Review, contact and group, review. No payment step. |

One hotel in the cart is a single reservation; two or more is multiple
reservations. The chosen hotel's name and city carry through Browse, Details,
Checkout and Confirmation.

## Open a screen directly

```
?screen=browse&flow=group
?screen=details&flow=reserve&hotel=The%20Grand%20Riverside%20Hotel&city=Overland%20Park
?screen=checkout&flow=reserve&n=2        multiple-reservations checkout
?screen=confirmation&flow=group&n=2      group-block confirmation
```

`screen` is landing, browse, details, checkout or confirmation. `flow` is
reserve or group. `n` is the number of hotels in the cart.

## How it works

The library's page components do not navigate on their own, so the prototype
adds that layer and changes nothing in the library:

- `src/store.js` holds the journey state (screen, flow, cart) and the router.
- `src/App.vue` has one click handler that reads what was clicked and moves the journey on.
- `src/hotels.js` is a 60-hotel sample list with filter and sort logic.
- `src/BrowseFilters.vue` mirrors the library's filter rail and applies the filters.
- `src/BrowseMapField.vue` drives the library's hotel map from the sample list.
- `src/fixtures.js` builds the sample data for each screen.
- `src/screens/*.vue` render the library's page components with the right props.

The map uses the same optional `VITE_GOOGLE_MAPS_API_KEY` as the Storybook (see
"Google Maps" in the repository README). Without it the map shows a placeholder.
