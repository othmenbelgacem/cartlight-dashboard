# Changelog

## 0.3.0 (Sprint 2: main pages)

- Overview: season command center (arch gauge, live countdown to Christmas, daily target), KPI cards with sparklines, revenue chart, sales-by-category donut, top products and recent orders.
- Orders: list with search, status and date filters, bulk actions and a detail drawer, plus a pipeline board with drag and drop and a keyboard-friendly Move menu.
- Products: grid and list views, drawn artwork with one picture per product, stock meter, filters, and an edit and add drawer with validation and a variants table.
- Customers: list with segments (new, loyal, at risk) and a profile page with order history.
- Analytics: 7, 14 and 30 day ranges, traffic chart, shopping-journey funnel and visitor heatmap.
- AI assistant panel with scripted demo answers. `src/ai/aiClient.ts` is the one place to connect your own AI service.
- Notifications center with unread count.
- Fixed: heatmap columns, layout on 360 px phones, and the Search button name for voice control.

## 0.2.0 (Sprint 1: app shell and design system)

- App shell: routing, collapsible sidebar, mobile menu, top bar, breadcrumbs, skip link and page titles.
- Theme and text-direction switching for light, dark and holiday, and left-to-right and right-to-left.
- 24 reusable components: buttons, form fields, badges, avatars, tooltips, dropdown menus, modals, drawers, tabs, toasts, skeletons, empty states, pagination and a data table with sorting, selection and bulk actions.
- Command palette (Ctrl/Cmd+K).
- Motion that stops for people who prefer reduced motion.
- Holiday snow and countdown.
- Sample data and a Components showcase page.

## 0.1.0 (Sprint 0)

- Project set up: React, Vite, TypeScript, Tailwind CSS 4.
- Design tokens for three themes (light, dark, holiday) with automated contrast tests.
- Theme and text-direction switching, saved between visits, no flash on load.
- Foundation page showing palette, type and buttons.

## 0.4.0 (Sprint 3: finishing, in progress)

- Sign in, sign up, forgot password and verification code pages. Each mistake is explained next to its field, and the keyboard focus moves to the first one.
- `src/auth/authClient.ts` is the one place to connect your own sign-in service. No keys and no network calls in this template.
- 404, 500 and maintenance pages. The maintenance page has a countdown.
- An "Auth & status pages" page that lists all of them. The command palette opens them too.
- Theme and direction switches on pages that have no top bar.
- Settings page with four tabs: profile, store details, notifications, and team and roles. Forms explain each mistake, show whether anything is unsaved, and can be reset.
- Team and roles: invite a person, change a role, remove someone (with a confirmation), and a table of what each role can do.
- Billing tab: your plan, the three plans to switch between (a smaller plan is refused while you have too many products or people), usage meters, a sample payment method and invoices. It is a demo, so nothing is charged.
- Appearance tab: theme, five accent colors, text direction, table density and snow, with a reset button. Changes apply at once and are remembered. Every accent color is checked for contrast in all three themes.
- The theme, direction and snow switches are now in the phone menu, and the Search button is back in the top bar on phones.
- Fixed: tables that scroll sideways no longer stretch the whole page on phones, and every scrollable table can be reached with the keyboard.
- Loading, error and empty states on every main page. Add `?state=loading`, `?state=error` or `?state=empty` to an address, for example `/orders?state=error`, to see them. `usePageState` in `src/lib/usePageState.ts` is the one place to connect your own data loading.
- A loading skeleton shows while a page's code loads, and an error boundary shows a friendly message with a "Try again" button instead of a blank screen if a page breaks.
