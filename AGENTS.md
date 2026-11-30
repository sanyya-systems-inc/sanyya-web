<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- UI uses Mantine v7 (theme in src/theme.ts, CSS modules, style props); no shadcn or Tailwind classes — chosen by the user.
- Routing stays on TanStack Router (platform-fixed); shared header/footer live in src/routes/__root.tsx.
- NavigationScroll resets new-page scroll in a layout effect; TanStack owns instant Back/Forward restoration, and smooth scrolling is limited to explicit in-page clicks — prevents animated navigation jumps without losing history positions.
- The shared footer renders one column navigation at all sizes — prevents duplicated links across desktop and mobile layouts.
- Marketing leaf routes build metadata with src/lib/page-head.ts so canonical URLs and sharing tags stay consistent without root-level duplication.
- Every non-hero/non-CTA section uses <Section>/<SectionHeader>/<SectionContent> from src/components/Section.tsx, which owns all vertical spacing — keeps section rhythm identical site-wide.
- About story sections share StorySection for labeled splits that are sticky only on desktop; Section owns the About hero, story and founder spacing variants — keeps mobile typography and section rhythm isolated from other pages.
- The receiving phone demo lives only in src/components/receiving/ReceivingDemo.tsx (props: steps, size, showCaptions, showTabs, mode autoplay/scroll); Home hero and /receiving both reuse it — one source for screens and timing.
- Scope hero-phone size adjustments with the inherited --sy-hero-phone-scale CSS variable, defaulting to 1 — lets Home mobile resize the shared demo without changing other pages or desktop.
- Inventory mobile hero uses static All stock with its five swipe states below. Receiving mobile hero keeps the compact autoplay clock (2s steps, 3.5s Received) and progress, but all captions render once above the phone — separates static page text from demo timing without changing desktop.
- Compact AutoDemo owns manual pause state and cumulative step progress; tab jumps reset elapsed time and pause, while phone toggles preserve elapsed time — keeps the mobile timer and progress line synchronized without affecting desktop.
- Supporting phone crops use --sy-phone-crop-fade and viewport-scoped wrappers — keeps full-size screens and desktop timing intact while revealing only the relevant mobile slice.
- src/components/AppWindow.tsx owns the browser-window frame, pinned tabs/captions and stacked fallback (props url, views, rail, foot, mode); InventoryWindow and the ordering windows supply views only, and InventoryWindow keeps the All stock rows reused by the Home preview.
- Page heroes on /receiving and /inventory use src/components/PageHero.tsx, which owns headline + gap spacing; pinned phone stages stick at top 80px.
- Mobile page CTAs are hidden inside main; shared Section spacing and static normal-flow captions preserve desktop layouts and the header waitlist.
- Pinned phone sections use src/components/PinnedPhoneSteps.tsx (steps, side) — one scroll-pinned layout for /receiving and /inventory; mobileTabs = one tabbed phone <768px.

- Inventory demo tables mark secondary columns .detail and clip overflow locally; mobile keeps item, status, qty.
- Inventory phone stock screens use InventoryPhoneScreen's fixed-size, inset-separated lists derived from InventoryWindow's existing rows and scenarios; browser-window tables stay separate — prevents phone text wrapping without changing stock examples or desktop windows.

- Drawings use the dimension-preserving image wrapper, load immediately, static SVG (unanimated).
- Root head() carries default share title/image and brand icons (favicon.ico/svg/png, apple-touch, webmanifest generated from the square favicon.svg); leaf routes override og/twitter tags — keeps 404 and unlisted pages branded.
- ReceiptToInventory uses a static received-quantity view on mobile and a doubled desktop clock with reserved menu clearance — keeps receipt quantities distinct from accumulated stock and prevents card overlap.

- Inventory rows, status flags, search results, next-year expiry rows and derived location memberships/counts live in inventory-data.ts — one source for desktop and phone.
- ContactButton and SwipeNavigation share contact controls and carousel position UI; mobile CSS type tokens govern page text, with data-sy-demo isolating scaled mockups.
- Two-tone headings: dimmed part uses global .sy-heading-dim (styles.css tokens) — one shared style.
- Accent lives in --sy-accent + theme.other.accent; only nav underline, link arrows, current step, active dot, focus rings.

See src/components/AGENTS.md for AppWindow stage and ordering rules.
