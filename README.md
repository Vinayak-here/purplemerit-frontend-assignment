# Creators.app

[![CI](https://github.com/Vinayak-here/purplemerit-frontend-assignment/actions/workflows/ci.yml/badge.svg)](https://github.com/Vinayak-here/purplemerit-frontend-assignment/actions/workflows/ci.yml)

Creators.app lets creators sell 1:1 video and voice calls to their fans. This repository is the front end for the PurpleMerit assignment: the login and bookings flows, built from a Figma design and made to work on phones, tablets and desktops.

**Live site:** https://purplemerit-frontend-assignment-sage.vercel.app/

There is no backend. All data is sample data, and no real emails, codes or payments are sent.

![Bookings page with call requests, upcoming calls and the next call](docs/screenshots/bookings.png)

| Landing page | Login | Availability |
| --- | --- | --- |
| ![Landing page](docs/screenshots/landing.png) | ![Login pop-up over the landing page](docs/screenshots/login.png) | ![Weekly hours and booking rules](docs/screenshots/availability.png) |

![Landing page, login and availability on a phone](docs/screenshots/phone.png)

## Run it locally

Needs Node 22.22 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:5173. No environment variables are needed.

| Command | What it does |
| --- | --- |
| `npm run lint` | Runs ESLint |
| `npm run typecheck` | Checks the types |
| `npm run build` | Checks the types and builds for production |
| `npm run preview` | Serves the production build |

GitHub Actions runs lint, the type check and the build on every pull request and every push to `main`.

## Things to try

**Login and sign-up** ([open](https://purplemerit-frontend-assignment-sage.vercel.app/login))

| To see | Do this |
| --- | --- |
| Signing in to an existing account | Use `aanya@example.com` with any password of 8 or more characters |
| The wrong password error | Use the same email with a shorter password |
| Signing up | Use any other email, a mobile number, or the Google or Apple button |
| The code screen | Enter any 6 digits. `000000` shows the error |
| A username that is taken | Enter `aanya` |
| A failed photo upload | Pick a PNG or JPG with "fail" in its file name. Trying again works |

**Bookings** ([open](https://purplemerit-frontend-assignment-sage.vercel.app/bookings))

- Accept or decline a request. Declining can be undone.
- Use the demo clock to jump to 10 minutes before the first call, or to just after it starts. The call cards and the reminder change with it.
- Open the menu on an upcoming call to cancel it.

**Availability and pricing** ([open](https://purplemerit-frontend-assignment-sage.vercel.app/bookings/availability))

- Edit the hours, copy one day to others, block days off and change the booking rules or prices.
- Switch tabs before saving to see the warning about unsaved changes.

## Built with

- **React 19, TypeScript and Vite**
- **Tailwind CSS 4**, with the Figma colors and text styles set up as theme values
- **shadcn/ui and Radix** for pop-ups, menus, tabs and dropdowns that work with a keyboard
- **React Router 8** for the pages
- **Zustand** for state shared between pages
- **Fontsource**, so the fonts are served with the site and not from Google

## Folder structure

```text
src/
  router.tsx      All the routes
  index.css       Theme colors, text styles and fonts
  pages/          One file per screen: landing, auth/ and bookings/
  layouts/        The login pop-up and the dashboard frame
  components/
    auth/         Parts of the login and sign-up screens
    bookings/     Parts of the bookings and availability screens
    landing/      Sections of the landing page
    website/      The creator website preview
    ui/           shadcn/ui components, styled to match the design
  lib/            Sample data, stores, validation and helpers
```

## Key decisions

- **Login is a pop-up with its own URLs.** Each step is a route shown over the blurred landing page, so the back button works. Details typed in one step travel in router state and never appear in the URL.
- **Zustand is only used where pages share data.** One store holds the calls and the demo clock, and another holds the account. Forms and open menus use normal React state.
- **The demo has its own clock.** The design is set on Monday, October 5, at 1:45 PM. A fixed starting time keeps the screens matching it, and the demo clock makes the join and live states easy to see.
- **Some data survives a refresh.** The account and saved availability stay until the tab is closed. Calls go back to the sample data, so the demo is easy to restart.

## What is mocked or different from the design

**Mocked:** sign-in, codes, password reset emails, the photo upload, the username check, saving and refunds.

**Added, because the design didn't include it:**

- The landing page
- The contents of the Pricing tab
- The demo clock
- "Cancel this call", next to cancelling all upcoming calls
- A button to remove a time range from a day
- Phone and tablet layouts for the screens that were only drawn for desktop

**Not built:** the call screen, past calls, the public booking page and the other items in the side menu. Their buttons show a short message instead.
