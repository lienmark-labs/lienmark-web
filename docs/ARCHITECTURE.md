# Architecture

## Overview

`lienmark-ui-design/` is a Next.js App Router app. It has one page and four views inside that page.

## Views

- **Overview:** asset lookup, summary numbers, recent activity, and signing inbox.
- **Asset lookup:** search an asset by VIN, chassis, or serial number.
- **Signing inbox:** requests that wait for the user's signature.
- **My records:** holds, liens, and refinance records.

`components/lienmark-dashboard.tsx` switches between views with local state. There is no router or server data yet.

## Data flow

All data is static mock data in the component. Lookup results are derived from the input text. Signing a request only updates local state and shows a toast notice.

Wallet connection and registry calls are not wired yet. The UI shows notices to explain this.

## Styling

The app uses Tailwind CSS 4 and plain CSS classes in `app/globals.css`. Color tokens are CSS variables in `:root`. Dark mode is not enabled.

## Next steps

- Move mock data and helpers out of the dashboard file.
- Connect wallet signing and registry lookups.
- Add a real test suite for lookup and signing flows.
