# QuikStor Manager App — Design Handoff
**For:** Claude Design (or human designer)
**Platform:** React Native (iOS + Android)
**Version:** All Phases — V1, V2, V3
**Date:** 2026-06-14

---

## 1. Project Overview

The QuikStor Manager App is a **mobile-first operational tool** for self-storage facility managers and owners. It is not a compressed version of the desktop admin system — it is purpose-built for the most urgent, daily, and on-the-go workflows:

- See what happened today at a glance
- Get notified immediately when a rental or reservation comes in
- Search and act on a tenant from anywhere
- Monitor the portfolio without logging into a computer
- Control gate access remotely when permitted

**Audience:** QuikStor customers — facility managers, owners, regional managers.

---

## 2. Platform Constraints

- **React Native** — iOS and Android. Design should feel native to each platform where conventions differ, but shared design language is preferred.
- **Primary device:** Smartphone (375–430px wide, safe areas at top/bottom)
- **Secondary device:** Tablet (768–1024px wide) with responsive hybrid layout on key screens
- **No desktop support.** Do not design for viewports wider than ~1024px.
- **PWA fallback** may be added later — keep web-rendering compatibility in mind.
- **Dark mode and light mode required.** Both must be fully designed.
- **Safe area insets** (notch, home indicator, dynamic island) must be respected.

---

## 3. Brand Context

- **Primary brand:** QuikStor — follow QuikStor's existing brand colors, typography, and logo usage.
- Request QuikStor brand kit before beginning high-fidelity work. Until then, design with placeholders using a professional, trustworthy blue/navy palette commonly used in B2B ops tools (think: Stripe, Linear, Notion's mobile apps).
- **Typography:** Clean, legible sans-serif. Prioritize readability at small sizes (12–14pt). Suggested: Inter or SF Pro / Roboto as system fallbacks.
- **Iconography:** Use a consistent icon set throughout — SF Symbols on iOS, Material Symbols on Android, or a cross-platform set like Lucide or Phosphor. Icons should be 20–24pt touch targets minimum.
- **Color status tokens** (required across all phases):
  - **Vacant** — neutral gray
  - **Occupied** — green
  - **Reserved** — amber/yellow
  - **Delinquent** — orange-red
  - **Overlocked** — red
  - **Maintenance** — purple
  - **Unrentable** — dark gray
  - **Pending move-in** — blue
  - **Pending move-out** — teal
  - **Alert/offline** — red
  - **Success** — green
  - **Warning** — amber

---

## 4. Responsive Strategy (Tablet)

Default to mobile single-column layout. The following screens adopt a **split-pane / two-column layout on tablet** (≥768px):

| Screen | Mobile | Tablet |
|--------|--------|--------|
| Today Dashboard | Single column, stacked cards | Two columns: left = metric cards, right = alerts + activity feed |
| Tenant Search + Detail | List → push to detail | Side-by-side: list left, detail right |
| Leads / Reservations | List → push to detail | Side-by-side: list left, detail right |
| Delinquency | List → push to detail | Side-by-side: list left, detail right |
| Access | Single column | Two columns: gate status + events left, map/device panel right |
| Notification Settings | Single column scrollable | Grouped two-column |

All other screens remain single-column on both mobile and tablet.

---

## 5. Navigation Architecture

### V1 Navigation

**Bottom tab bar (5 tabs):**
```
[ Home ]  [ Tenants ]  [ Leads ]  [ Delinquency ]  [ More ]
```

**More drawer / full-screen menu:**
- Payments
- Access
- Notification Settings
- Facilities
- Settings

**Persistent UI:**
- Global search icon in the header of every screen (opens Tenant Search modal)
- Notification bell with badge count in header
- Facility context chip (tappable — opens Facility Switcher) below header on Home screen

---

### V2 Navigation

**Bottom tab bar (5 tabs):**
```
[ Home ]  [ Tenants ]  [ Leads ]  [ Map ]  [ More ]
```

**More drawer:**
- Delinquency (moved from tab bar)
- Tasks
- Access
- Approvals
- Reports
- Notification Settings
- Settings

---

### V3 Navigation

**Bottom tab bar (5 tabs):**
```
[ Home ]  [ Tenants ]  [ Map ]  [ Insights ]  [ More ]
```

**More drawer:**
- Leads
- Delinquency
- Tasks
- Access
- Approvals
- Reports
- AI Assistant
- Notification Settings
- Settings

---

## 6. Global Components

These components appear throughout the app and must be consistent.

### 6.1 Header
- App logo or screen title (left)
- Global search icon (always visible — opens Tenant Search)
- Notification bell with unread badge (always visible)
- Profile avatar (top right — taps to profile/settings)

### 6.2 Facility Context Chip
- Displayed on Home and contextual screens
- Shows current facility name (or "All Facilities" for portfolio view)
- Tapping opens Facility Switcher sheet
- Small arrow/chevron indicates it's interactive

### 6.3 Tenant Search Modal
- Full-screen search overlay
- Search by: name, unit number, phone, email, gate code, account number
- Shows recent searches below input before typing
- Results appear as scrollable cards (see Tenant Search screen spec)

### 6.4 Metric Card
- White/surface background, rounded corners (12–16pt radius)
- Bold number value (large, ~28–32pt)
- Label below in muted text
- Optional trend indicator (↑ green, ↓ red)
- Optional badge or alert dot
- Tappable → drills into detail

### 6.5 Action Sheet
- Bottom sheet for quick actions (Call, Text, Email, etc.)
- Native bottom sheet behavior with drag handle
- Each action row: icon + label + optional disclosure
- Destructive actions in red, at the bottom

### 6.6 Status Badge
- Pill/chip with color-coded background + text
- Sizes: small (for cards) and large (for detail headers)
- Examples: "Active", "Delinquent", "Overlocked", "Pending Move-In"

### 6.7 Empty State
- Centered illustration + headline + subhead
- Optional primary CTA button
- Used on every list screen

### 6.8 Loading State
- Skeleton screens (not spinners) for lists and detail screens
- Use shimmer animation on card placeholders

### 6.9 Error State
- Card or full-screen with icon + message + retry button
- Include last-synced timestamp when data is stale

### 6.10 Confirmation Dialog
- Used before destructive or sensitive actions (gate open, lockout change, payment)
- Native Alert style on iOS/Android
- Must include: action summary, reason field for audit-required actions, Cancel + Confirm buttons

### 6.11 Permission Gate
- When a user lacks permission, either hide the action entirely or show a disabled state with a tooltip explaining the restriction
- Never show an unauthorized error after the user tries to take an action — prevent access at the UI level

---

## 7. Role Behavior

Four roles shape what is visible:

| Feature | Owner | Regional Manager | Facility Manager | Read-Only |
|---------|-------|-----------------|-----------------|-----------|
| View financials | ✓ | ✓ | ✓ (own facility) | — |
| Take payments | ✓ | — | ✓ (if enabled) | — |
| Send payment links | ✓ | ✓ | ✓ | — |
| View tenant contact info | ✓ | ✓ | ✓ | masked |
| Manual gate open | ✓ | ✓ | ✓ (if enabled) | — |
| View delinquency | ✓ | ✓ | ✓ | — |
| Modify notification prefs | ✓ | ✓ | ✓ (own only) | — |
| Access multiple facilities | ✓ | ✓ | — | — |
| View approval queue | ✓ | ✓ | — | — |
| Approve/deny requests | ✓ | — | — | — |

Design should visually adapt based on role — don't show locked features, just hide or replace with read-only equivalents.

---

---

# PHASE 1 — V1 Screens

---

## Screen 1: Login / Onboarding

**Purpose:** Authenticate the user and set up their account.

**Entry:** App launch (unauthenticated state)

### Mobile layout:
```
┌────────────────────────┐
│                        │
│    [QuikStor Logo]     │
│                        │
│  Welcome to QuikStor   │
│  Manager               │
│                        │
│  ┌──────────────────┐  │
│  │ Sign in with     │  │
│  │ Google           │  │
│  └──────────────────┘  │
│                        │
│  ── or ──              │
│                        │
│  [Email input]         │
│  [Password input]      │
│  [Sign In button]      │
│                        │
│  Forgot password?      │
│                        │
└────────────────────────┘
```

**States:** Default, loading (spinner on button), error (inline message below input), success (redirect)

**Notes:**
- V1 supports Google OAuth as the primary login path
- Email/password as fallback
- On first login, show a brief onboarding overlay (2–3 cards) explaining the app's core purpose
- Remember auth state — auto-login on subsequent app opens

---

## Screen 2: Facility Switcher

**Purpose:** Allow multi-facility users to select which facility they're viewing. Single-facility users skip this screen entirely.

**Entry:** Tap Facility Context Chip on Home screen, or on first login for multi-facility users

### Mobile layout (bottom sheet):
```
┌────────────────────────┐
│ ▬ (drag handle)        │
│ Select Facility        │
│                        │
│ [🔍 Search facilities] │
│                        │
│ ● All Facilities       │
│ ─────────────────────  │
│ ○ Home Avenue Storage  │
│   Occupancy 91% · Active│
│                        │
│ ○ Valley Center Units  │
│   Occupancy 78% · Alert│
│                        │
│ ○ Westside Storage     │
│   Occupancy 88% · Active│
│                        │
└────────────────────────┘
```

**States:** Default list, loading, empty (no access), search-filtered results

**Notes:**
- "All Facilities" at top for portfolio view (owners/regional managers only)
- Each row shows: facility name, occupancy %, and a status indicator (Active/Alert/Offline)
- Alert facilities highlighted in amber
- Currently selected facility shown with filled dot
- Bottom sheet with drag-to-dismiss

---

## Screen 3: Today Dashboard (Home)

**Purpose:** The app's home screen. Summarize today's activity and surface urgent exceptions.

**Entry:** Home tab

### Mobile layout — Facility Manager view:
```
┌────────────────────────┐
│ 🔍  QuikStor   🔔  👤  │
│                        │
│ [Home Avenue Storage ▾]│
│ Saturday, June 14      │
│                        │
│ ⚠ Gate controller     │  ← Alert banner (amber, dismissable)
│   offline — 12m ago    │
│                        │
│ ── Today ──────────── │
│ ┌──────┐  ┌──────┐    │
│ │  3   │  │  1   │    │
│ │Move- │  │Move- │    │
│ │ins   │  │outs  │    │
│ └──────┘  └──────┘    │
│ ┌──────┐  ┌──────┐    │
│ │  2   │  │  5   │    │
│ │Online│  │ Rsv- │    │
│ │Rentals│ │tions │    │
│ └──────┘  └──────┘    │
│                        │
│ ── Financial ───────── │
│ ┌──────────────────┐   │
│ │ Collected Today  │   │
│ │ $4,280           │   │
│ └──────────────────┘   │
│ ┌──────┐  ┌──────┐    │
│ │ $12k │  │  3   │    │
│ │Delinq│  │Failed│    │
│ │Balance│ │Autopay│   │
│ └──────┘  └──────┘    │
│                        │
│ ── Occupancy ────────  │
│ [====░░░░] 87%         │
│ 218/250 units occupied │
│                        │
│ ── Leads ────────────  │
│ 4 need follow-up  →    │
│                        │
│ ── Access ───────────  │
│ Gate status: OFFLINE ● │
│ Last open: 2h ago   →  │
│                        │
└────────────────────────┘
```

### Mobile layout — Owner / Portfolio view:
```
┌────────────────────────┐
│ 🔍  QuikStor   🔔  👤  │
│                        │
│ [All Facilities ▾]     │
│ Saturday, June 14      │
│                        │
│ ── Portfolio ───────── │
│ ┌──────┐  ┌──────┐    │
│ │ 89%  │  │$41k  │    │
│ │Occ.  │  │MTD   │    │
│ │      │  │Revenue│   │
│ └──────┘  └──────┘    │
│ ┌──────┐  ┌──────┐    │
│ │ $44k │  │  8   │    │
│ │Delinq│  │Failed│    │
│ │Balance│ │Autopay│   │
│ └──────┘  └──────┘    │
│ ┌──────┐  ┌──────┐    │
│ │  7   │  │  3   │    │
│ │Online│  │Rsv-  │    │
│ │Rental│  │tions │    │
│ └──────┘  └──────┘    │
│                        │
│ ── Alerts ───────────  │
│ ● Valley Center        │
│   Gate offline 12m    │
│ ● Home Avenue          │
│   Occupancy < 85%     │
│                        │
│ ── Facilities ───────  │
│ ▲ Home Avenue  91%    │
│ ▼ Valley Center  78%  │
│ ── Westside    88%    │
│                        │
└────────────────────────┘
```

### Tablet layout (Dashboard):
- Left column (40%): Today's metric cards (2-up grid)
- Right column (60%): Alerts list + scrollable activity feed (Rentals, Move-ins, Payments)

**States:** Loading (skeleton cards), error (card-level), empty (new facility with no activity)

**Interactions:**
- Each card taps to the relevant detail screen
- Alert banner taps to the Access screen
- Facility ranking row taps to drill into that facility's dashboard
- Pull-to-refresh refreshes all cards

---

## Screen 4: Tenant Search

**Purpose:** Quickly locate any tenant or unit.

**Entry:** Search icon in header (any screen), Tenants tab

### Mobile layout:
```
┌────────────────────────┐
│ ← Tenants              │
│ [🔍 Search by name,    │
│     unit, phone, gate…]│
│                        │
│ Filters: [Status ▾]    │
│          [Facility ▾]  │
│                        │
│ Recent                 │
│ ┌──────────────────┐   │
│ │ Sarah M.         │   │
│ │ B-102 · $0 · ✓  │   │
│ └──────────────────┘   │
│                        │
│ Results (24)           │
│ ┌──────────────────┐   │
│ │ Michael R.       │   │
│ │ A-201 · $240 ●  │   │
│ │ Delinquent       │   │
│ └──────────────────┘   │
│ ┌──────────────────┐   │
│ │ Jennifer L.      │   │
│ │ C-105 · $0 · ✓  │   │
│ └──────────────────┘   │
│                        │
└────────────────────────┘
```

**Tenant result card fields:**
- Name
- Unit number(s)
- Balance (red if positive)
- Status badge (Active / Delinquent / Overlocked / Move-Out)
- Autopay icon (✓ or ✗)
- Access status indicator

### Tablet layout:
- Search and list on left panel
- Tapping a result opens Tenant Detail in right panel (no navigation push)

**States:** Loading, empty (no results), error, recent searches (before typing)

**Notes:**
- Search is debounced, instant results
- Role note: If user lacks "view contact info" permission, phone/email masked in results as "•••-•••-1234"

---

## Screen 5: Tenant Detail

**Purpose:** View and act on a tenant account — resolve issues from anywhere.

**Entry:** Tap from Tenant Search results, Delinquency list, notification deep link

### Mobile layout:
```
┌────────────────────────┐
│ ← Tenant               │
│                        │
│ ┌──────────────────┐   │
│ │ Sarah M.         │   │
│ │ 📞 (555) 123-4567│   │
│ │ ✉ sarah@email.com│   │
│ │ [Call] [Text] [Email]│
│ └──────────────────┘   │
│                        │
│ ── Balance ──────────  │
│ ┌──────────────────┐   │
│ │ $0.00 balance    │   │
│ │ Paid through:    │   │
│ │ July 1, 2026     │   │
│ │ Autopay: ✓ On    │   │
│ │ Next: June 28    │   │
│ │ [Take Payment]   │   │
│ │ [Send Payment Link│   │
│ └──────────────────┘   │
│                        │
│ ── Unit ─────────────  │
│ ┌──────────────────┐   │
│ │ B-102            │   │
│ │ 10x10 · $89/mo  │   │
│ │ Status: Occupied │   │
│ │ [View Unit]      │   │
│ └──────────────────┘   │
│                        │
│ ── Lease ────────────  │
│ ┌──────────────────┐   │
│ │ ✓ Signed         │   │
│ │ Move-in: Jan 12  │   │
│ │ [Send Lease Link]│   │
│ └──────────────────┘   │
│                        │
│ ── Access ───────────  │
│ ┌──────────────────┐   │
│ │ ✓ Active access  │   │
│ │ Gate code: 4521  │   │
│ │ Last entry: 2h ago│  │
│ └──────────────────┘   │
│                        │
│ ── Notes ────────────  │
│ "Called re: rate incr" │
│ Jun 10, 2026 · R. Lee  │
│ [Add Note]             │
│                        │
│ ── Activity ─────────  │
│ Jun 14 - Payment $89   │
│ Jun 14 - Gate entry    │
│ Jun 10 - Note added    │
│ Jun 1  - Autopay $89   │
│                        │
└────────────────────────┘
```

**Quick actions available (role-dependent):**
- Call, Text, Email (if contact permission)
- Take Payment (if payment permission)
- Send Payment Link
- Send Lease Link
- View Unit
- Add Note
- Unlock Access / Lock Access (if access permission)

**States:** Loading, not found, error, limited (read-only role — hides payment/contact actions)

---

## Screen 6: Leads / Reservations

**Purpose:** Track and act on incoming demand. Follow up before leads go cold.

**Entry:** Leads tab (bottom nav)

### Mobile layout:
```
┌────────────────────────┐
│ Leads & Reservations   │
│                        │
│ [Leads][Reservations]  │
│ [Online Rentals][Overdue│
│                        │
│ 4 need follow-up ⚠     │
│                        │
│ ┌──────────────────┐   │
│ │ ⚠ Follow-up due  │   │
│ │ Michael R.       │   │
│ │ 10x10 · Jun 10  │   │
│ │ Phone lead · New │   │
│ │ 📞 •••-4521     │   │
│ │ [Call] [Text] [···]  │
│ └──────────────────┘   │
│ ┌──────────────────┐   │
│ │ Jennifer L.      │   │
│ │ 10x20 · Jun 12  │   │
│ │ Website · New    │   │
│ │ 📞 •••-7832     │   │
│ │ [Call] [Text] [···]  │
│ └──────────────────┘   │
│                        │
└────────────────────────┘
```

**Lead card fields:**
- Name, desired size, date created, source
- Assigned user
- Follow-up status (badge: New / Contacted / Overdue)
- Phone/email (masked for limited users)
- Quick actions: Call, Text, More (…)

**Reservation card extras:**
- Expected move-in date
- Quoted rate / promotion
- Expiration date (red when approaching)
- Quick actions: Call, Text, Convert to Rental, Send Rental Link, Mark Contacted

**Tabs:**
- Leads (all new leads)
- Reservations (active reservations, sorted by expiration)
- Online Rentals (completed — for review)
- Overdue (follow-up due date passed — both leads and reservations)

---

## Screen 7: Rental Detail

**Purpose:** Review a completed online rental. Verify lease signed, payment received, and access active.

**Entry:** Notification deep link, Online Rentals tab

### Mobile layout:
```
┌────────────────────────┐
│ ← Online Rental        │
│                        │
│ ┌──────────────────┐   │
│ │ NEW RENTAL       │   │
│ │ Home Avenue      │   │
│ │ Storage          │   │
│ │                  │   │
│ │ Unit B-102       │   │
│ │ 10x10 Climate    │   │
│ │ Controlled       │   │
│ └──────────────────┘   │
│                        │
│ ── Tenant ───────────  │
│ Sarah Mitchell         │
│ 📞 (555) 123-4567      │
│ ✉ sarah@example.com   │
│ [Call] [Text] [Email]  │
│                        │
│ ── Rental Details ───  │
│ Move-in: Jun 14, 2026  │
│ Source: Website        │
│ Promo: SUMMER10 (-10%) │
│                        │
│ ── Status ───────────  │
│ Payment:  ✓ Paid       │
│ Lease:    ✓ Signed     │
│ Access:   ✓ Active     │
│                        │
│ ── Actions ──────────  │
│ [View Tenant Profile]  │
│ [Send Lease Link]      │
│ [Send Payment Link]    │
│ [View Unit]            │
│                        │
└────────────────────────┘
```

**Status indicators:** Each status row (Payment / Lease / Access) uses colored badges:
- ✓ green = complete
- ⚠ amber = pending/incomplete
- ✗ red = failed/denied

**Balance due** shown in red below payment status if > $0.

---

## Screen 8: Reservation Detail

**Purpose:** Review and act on an incoming reservation.

**Entry:** Notification deep link, Reservations tab

### Mobile layout:
```
┌────────────────────────┐
│ ← Reservation          │
│                        │
│ ┌──────────────────┐   │
│ │ NEW RESERVATION  │   │
│ │ Valley Center    │   │
│ │                  │   │
│ │ 10x20 requested  │   │
│ └──────────────────┘   │
│                        │
│ ── Prospect ─────────  │
│ Michael R.             │
│ 📞 (555) 987-6543      │
│ ✉ michael@email.com   │
│ [Call] [Text] [Email]  │
│                        │
│ ── Reservation ──────  │
│ Created: Jun 14, 2026  │
│ Expected move-in:      │
│   Jun 21, 2026         │
│ Expires: Jun 17 ⚠      │
│ Quoted: $139/mo        │
│ Promo: —               │
│ Source: Google Ad      │
│                        │
│ ── Follow-up ────────  │
│ Status: Not contacted  │
│ Assigned: Unassigned   │
│                        │
│ ── Actions ──────────  │
│ [Mark Contacted]       │
│ [Convert to Rental]    │
│ [Send Rental Link]     │
│ [Add Note]             │
│                        │
└────────────────────────┘
```

**Expiration urgency:** Expiration date turns amber when ≤3 days away, red when ≤1 day.

---

## Screen 9: Delinquency

**Purpose:** Monitor delinquent accounts and take action before they escalate.

**Entry:** Delinquency tab (bottom nav)

### Mobile layout:
```
┌────────────────────────┐
│ Delinquency            │
│ Total: $44,218 owed    │
│                        │
│ Stage: [All][Stage 1]  │
│        [Stage 2][Lien] │
│                        │
│ ┌──────────────────┐   │
│ │ ● Michael R.     │   │
│ │ A-201 · Stage 2  │   │
│ │ $240 · 45 days   │   │
│ │ Last pay: Apr 14 │   │
│ │ Gate: 🔒 Locked  │   │
│ │ [Call][Pay Link][···]│
│ └──────────────────┘   │
│ ┌──────────────────┐   │
│ │ ● Tom S.         │   │
│ │ D-301 · Stage 1  │   │
│ │ $89 · 15 days    │   │
│ │ Last pay: May 1  │   │
│ │ Gate: ✓ Active   │   │
│ │ [Call][Pay Link][···]│
│ └──────────────────┘   │
│                        │
└────────────────────────┘
```

**Delinquency card fields:**
- Tenant name + unit
- Stage badge (color-coded: Stage 1 = amber, Stage 2 = orange, Lien = red)
- Balance + days past due
- Last payment date
- Last contact date
- Gate lockout status
- Quick actions: Call, Text, Send Payment Link, Add Note

**Filters:**
- Stage tabs at top
- Balance range filter
- Facility filter (multi-facility users)

### Tablet layout:
- Left: filter controls + delinquency list
- Right: selected tenant detail (same as Tenant Detail screen)

---

## Screen 10: Access / Gate Status

**Purpose:** Monitor gate/controller health and manage access events and lockouts.

**Entry:** More menu → Access, or alert banner tap

### Mobile layout:
```
┌────────────────────────┐
│ Access & Gate          │
│                        │
│ ┌──────────────────┐   │
│ │ ⚠ GATE OFFLINE   │   │
│ │ Home Avenue Main │   │
│ │ Offline 12 min   │   │
│ │ Last updated:    │   │
│ │ 2:47 PM today    │   │
│ └──────────────────┘   │
│                        │
│ ── Controllers ──────  │
│ ┌──────────────────┐   │
│ │ Main Entrance    │   │
│ │ ● OFFLINE        │   │
│ └──────────────────┘   │
│ ┌──────────────────┐   │
│ │ Exit Gate        │   │
│ │ ✓ Online         │   │
│ └──────────────────┘   │
│                        │
│ ── Manual Gate Open ─  │
│ [🔓 Open Main Gate]    │  ← Only shown if user has permission
│ Requires confirmation + │
│ reason                  │
│                        │
│ ── Recent Events ────  │
│ 2:32 PM · B-102 Entry  │
│ 2:29 PM · A-201 DENIED │ ← failed access in red
│ 2:15 PM · Manual Open  │ ← manual open in amber
│   by R. Lee            │
│ 1:58 PM · C-105 Entry  │
│                        │
│ ── Tenant Access ────  │
│ [🔍 Search tenant…]    │
│ Look up lockout status │
│                        │
└────────────────────────┘
```

**Manual Gate Open flow:**
1. Tap "Open Main Gate" button
2. Confirmation dialog appears: "Are you sure you want to manually open the gate? This action will be logged."
3. Required: select a reason (dropdown: Emergency, Tenant Lockout, Testing, Other)
4. Optional: add a note
5. Confirm → API call → success/failure feedback
6. Audit log entry created automatically

**Access event types:**
- Gate opened (green) — tenant name if known
- Gate denied (red) — show unit or gate code attempted
- Manual open (amber) — show user who opened
- Controller offline (red) — show device name
- Controller online (green) — show device name

**Permission note:** "Open Main Gate" button is hidden entirely for users without the `can_open_gate` permission. Tenant lockout/unlock buttons also hidden unless permitted.

### Tablet layout:
- Left: gate status cards + recent events feed
- Right: controller detail panel or tenant access lookup

---

## Screen 11: Notification Settings

**Purpose:** Let each user control exactly what they're alerted about and how.

**Entry:** More menu → Notification Settings

### Mobile layout:
```
┌────────────────────────┐
│ Notification Settings  │
│                        │
│ Facility: [All ▾]      │
│                        │
│ ── Rentals & Reservations
│ ┌──────────────────┐   │
│ │ Online rental    │   │
│ │ completed        │🔵 │
│ │ [Push ✓][Email -]│   │
│ └──────────────────┘   │
│ ┌──────────────────┐   │
│ │ Online reservation│  │
│ │ created          │🔵 │
│ │ [Push ✓][Email -]│   │
│ └──────────────────┘   │
│                        │
│ ── Payments ─────────  │
│ ┌──────────────────┐   │
│ │ Failed autopay   │🔵 │
│ │ [Push ✓]         │   │
│ │ Threshold: $50+  │   │
│ └──────────────────┘   │
│ ┌──────────────────┐   │
│ │ Payment received │⚫ │
│ │ [Push -][Email -]│   │
│ └──────────────────┘   │
│                        │
│ ── Access ───────────  │
│ ┌──────────────────┐   │
│ │ Gate/controller  │🔵 │
│ │ offline          │   │
│ │ [Push ✓]         │   │
│ └──────────────────┘   │
│ ┌──────────────────┐   │
│ │ Manual gate open │🔵 │
│ │ [Push ✓]         │   │
│ │ After-hours only │✓  │
│ └──────────────────┘   │
│                        │
│ ── Delinquency ──────  │
│ ── Leads ────────────  │
│ ── Owner Alerts ─────  │
│ (collapsed sections)   │
│                        │
└────────────────────────┘
```

**Each notification row includes:**
- Event name + description
- On/off toggle (master)
- Delivery method toggles: Push / Email / SMS
- Threshold field (when applicable) — e.g., "only for balances above $___"
- After-hours only toggle (where applicable)
- Facility selector (for multi-facility users)

**Sections (collapsible):**
1. Rentals & Reservations
2. Leads
3. Payments
4. Delinquency
5. Access
6. Owner Alerts (visible to owners only)

---

---

# PHASE 2 — V2 Screens

---

## Screen 12: Facility Map

**Purpose:** Visualize the entire facility at a glance. Walk the property with a phone.

**Entry:** Map tab (V2 bottom nav)

### Mobile layout:
```
┌────────────────────────┐
│ ← Map                  │
│ [Home Avenue Storage]  │
│                        │
│ ┌──────────────────┐   │
│ │                  │   │
│ │  [FACILITY MAP]  │   │
│ │                  │   │
│ │  Color-coded     │   │
│ │  unit grid       │   │
│ │  or SVG floor    │   │
│ │  plan            │   │
│ │                  │   │
│ └──────────────────┘   │
│                        │
│ Legend: ■ Vacant        │
│         ■ Occupied     │
│         ■ Delinquent   │
│         ■ Reserved     │
│         ■ Overlocked   │
│         ■ Maintenance  │
│                        │
│ Filter: [All][Vacant]  │
│         [Delinquent]   │
│                        │
└────────────────────────┘
```

**Unit tap → bottom drawer:**
```
┌──────────────────────────┐
│ Unit B-102             ✕ │
│ 10x10 · Climate Control  │
│ Status: Occupied         │
│ Tenant: Sarah M.         │
│ Rate: $89/mo             │
│ Balance: $0              │
│ Access: Active           │
│ Lock: Present            │
│ [View Tenant] [Add Note] │
└──────────────────────────┘
```

**Map types (if applicable):**
- Grid view (unit grid, no map image needed)
- Floor plan view (SVG overlay, if facility has one)

**Design notes:**
- Units should be large enough to tap accurately on a phone
- Pinch-to-zoom on the map
- Filter chips at the bottom filter which unit statuses are highlighted

---

## Screen 13: Walkthrough Mode

**Purpose:** Property audit tool. Walk the facility row by row and flag issues.

**Entry:** Map screen → "Start Walkthrough" button

### Mobile flow:
```
Step 1: Select building/area
┌────────────────────────┐
│ Start Walkthrough      │
│ Select area to audit   │
│                        │
│ ○ Building A (24 units)│
│ ○ Building B (18 units)│
│ ○ Building C (12 units)│
│ ○ All Buildings        │
│                        │
│ [Begin Walkthrough]    │
└────────────────────────┘

Step 2: Walk unit by unit
┌────────────────────────┐
│ Walkthrough · Bldg A   │
│ Unit A-101  [5 / 24]   │
│                        │
│ Expected: Vacant       │
│ Door: ○ OK  ○ Issue    │
│ Lock: ○ OK  ○ Missing  │
│       ○ Overlock needed│
│ Cleanliness: ○ OK      │
│              ○ Dirty   │
│                        │
│ [📷 Add Photo]         │
│ [Add Note]             │
│ [Create Task]          │
│                        │
│ ← Prev    Next →      │
│ [Pause Walkthrough]    │
└────────────────────────┘

Step 3: Summary
┌────────────────────────┐
│ Walkthrough Complete   │
│ Building A · Jun 14    │
│                        │
│ 24 units reviewed      │
│ 3 issues flagged:      │
│                        │
│ A-105 · Missing lock   │
│ A-112 · Door damage    │
│ A-118 · Dirty/not ready│
│                        │
│ 2 tasks created        │
│                        │
│ [View Tasks]  [Done]   │
└────────────────────────┘
```

**Issue flags:** Each unit can be marked for:
- Missing lock
- Overlock needed / remove overlock
- Damaged door
- Dirty / not ready to rent
- Mark ready to rent
- Mark unrentable

**History:** Walkthroughs are saved with date, user, unit-by-unit results. Accessible from the facility's history view.

---

## Screen 14: Tasks / Work Orders

**Purpose:** Manage maintenance and operational tasks across the facility.

**Entry:** More menu → Tasks (V2), or created from Walkthrough

### Mobile layout — Task List:
```
┌────────────────────────┐
│ Tasks                  │
│                        │
│ [Open][In Progress]    │
│ [Waiting][Completed]   │
│                        │
│ Facility: [Home Ave ▾] │
│                        │
│ ┌──────────────────┐   │
│ │ 🔴 HIGH          │   │
│ │ Remove overlock  │   │
│ │ Unit A-201       │   │
│ │ Assigned: You    │   │
│ │ Due: Today       │   │
│ └──────────────────┘   │
│ ┌──────────────────┐   │
│ │ 🟡 MEDIUM        │   │
│ │ Clean unit       │   │
│ │ Unit B-105       │   │
│ │ Assigned: J. Lee │   │
│ │ Due: Jun 16      │   │
│ └──────────────────┘   │
│                        │
│ [+ New Task]           │
└────────────────────────┘
```

### Task Detail / Create:
```
┌────────────────────────┐
│ ← New Task             │
│                        │
│ Type: [Clean unit ▾]   │
│ Facility: [Home Ave ▾] │
│ Unit: [B-105]          │
│ Tenant: (auto-filled)  │
│ Assigned to: [Me ▾]    │
│ Priority: [Medium ▾]   │
│ Due date: [Jun 16 📅]  │
│                        │
│ Notes:                 │
│ [___________________]  │
│                        │
│ Photos: [+ Add Photo]  │
│                        │
│ [Create Task]          │
└────────────────────────┘
```

**Task status flow:** Open → In Progress → Waiting → Completed (or Canceled)

---

## Screen 15: Owner Approval Queue

**Purpose:** Review and approve/deny sensitive actions requested by managers.

**Entry:** More menu → Approvals (V2)

### Mobile layout:
```
┌────────────────────────┐
│ Approvals              │
│ 3 pending              │
│                        │
│ ┌──────────────────┐   │
│ │ ⚠ Refund Request │   │
│ │ Home Avenue      │   │
│ │ Requested by:    │   │
│ │   R. Martinez    │   │
│ │ Tenant: Tom S.   │   │
│ │ Amount: $178     │   │
│ │ Reason: "Billed  │   │
│ │   twice in error"│   │
│ │                  │   │
│ │ [Deny]  [Approve]│   │
│ └──────────────────┘   │
│                        │
│ ┌──────────────────┐   │
│ │ 📋 Write-Off     │   │
│ │ Valley Center    │   │
│ │ Requested by:    │   │
│ │   J. Chen        │   │
│ │ Tenant: K. Patel │   │
│ │ Amount: $450     │   │
│ │ Reason: "Tenant  │   │
│ │  moved, won't pay│   │
│ │                  │   │
│ │ [Deny]  [Approve]│   │
│ └──────────────────┘   │
└────────────────────────┘
```

**Approval actions:** Tapping Approve or Deny opens a comment sheet before confirming.

---

## Screen 16: Exception Intelligence Feed

**Purpose:** Surface proactive insights — problems the user didn't know to look for.

**Entry:** Alert cards on Home screen, or dedicated Exceptions section in V2

### Mobile layout:
```
┌────────────────────────┐
│ ← Exceptions           │
│                        │
│ ┌──────────────────┐   │
│ │ 🔴 HIGH          │   │
│ │ Gate offline     │   │
│ │ Home Avenue Main │   │
│ │ Offline 12 min   │   │
│ │ → View Access    │   │
│ └──────────────────┘   │
│                        │
│ ┌──────────────────┐   │
│ │ 🟡 MEDIUM        │   │
│ │ Failed autopays  │   │
│ │ up 23% vs last   │   │
│ │ month            │   │
│ │ 8 failed this mo.│   │
│ │ → View Payments  │   │
│ └──────────────────┘   │
│                        │
│ ┌──────────────────┐   │
│ │ ℹ INFO           │   │
│ │ 5 leads haven't  │   │
│ │ been contacted   │   │
│ │ within target    │   │
│ │ → View Leads     │   │
│ └──────────────────┘   │
│                        │
└────────────────────────┘
```

**Severity levels:** High (red), Medium (amber), Info (blue)
**Each card:** Severity, title, explanation, facility context, suggested action, drill-down link

---

## Screen 17: Portfolio View (Enhanced V2)

**Purpose:** Cross-facility ranking and comparison for owners and regional managers.

**Entry:** Facility Switcher → "All Facilities" → expanded portfolio tabs

### Mobile layout:
```
┌────────────────────────┐
│ Portfolio              │
│ 3 facilities           │
│                        │
│ [Occupancy][Revenue]   │
│ [Delinquency][Autopay] │
│ [Leads][Rentals]       │
│                        │
│ ── By Occupancy ─────  │
│ 1. Home Avenue  91% ↑  │
│ 2. Westside     88% →  │
│ 3. Valley Ctr   78% ↓⚠ │
│                        │
│ [View Alerts]          │
│                        │
│ Facility cards:        │
│ ┌──────────────────┐   │
│ │ Valley Center    │   │
│ │ ⚠ Alert: Gate    │   │
│ │ Occ: 78%  Rev:$14k│  │
│ │ Delinq: $12k     │   │
│ └──────────────────┘   │
└────────────────────────┘
```

---

---

# PHASE 3 — V3 Screens

---

## Screen 18: Revenue Management Insights

**Purpose:** Rate and pricing intelligence to help owners optimize revenue.

**Entry:** Insights tab (V3 bottom nav)

### Mobile layout:
```
┌────────────────────────┐
│ Revenue Insights       │
│ Home Avenue Storage    │
│                        │
│ ┌──────────────────┐   │
│ │ 📈 Opportunity   │   │
│ │ 10x10 is 96% occ │   │
│ │ Web leads up 18% │   │
│ │ Consider raising │   │
│ │ web rate by $10  │   │
│ │ [Review Rates]   │   │
│ └──────────────────┘   │
│                        │
│ Occupancy by size:     │
│ 5x5   ░░░░░░░░ 72%    │
│ 10x10 ████████ 96%    │
│ 10x20 ███████░ 88%    │
│ 10x30 ██████░░ 81%    │
│                        │
│ Upcoming increases: 3  │
│ → View Rent Roll       │
│                        │
│ Promotions active: 2   │
│ SUMMER10 · 48 used     │
│ NEWMOVER · 12 used     │
│                        │
└────────────────────────┘
```

---

## Screen 19: AI Assistant / Operator Copilot

**Purpose:** Answer facility questions in natural language using permissioned data.

**Entry:** More menu → AI Assistant (V3)

### Mobile layout:
```
┌────────────────────────┐
│ AI Assistant           │
│ Home Avenue Storage    │
│                        │
│ ┌──────────────────┐   │
│ │ 💬               │   │
│ │ Ask me about     │   │
│ │ your facility... │   │
│ └──────────────────┘   │
│                        │
│ Suggestions:           │
│ "What happened today?" │
│ "Who needs follow-up?" │
│ "Why is revenue down?" │
│ "Worst delinquency?"   │
│                        │
│ ─── Conversation ───   │
│                        │
│ You: What happened     │
│ today?                 │
│                        │
│ AI: Today at Home      │
│ Avenue: 3 move-ins,    │
│ 1 move-out, 2 online   │
│ rentals, $4,280        │
│ collected. 1 failed    │
│ autopay ($89). Gate    │
│ was offline 12 min     │
│ this morning.          │
│                        │
│ [___________________🎤]│
│                        │
└────────────────────────┘
```

**Design notes:**
- Chat interface with message bubbles
- AI responses include drill-down links where applicable
- Voice input button
- Suggested prompts shown when chat is empty
- Only answers from data the user's role permits — no cross-facility leakage

---

## Screen 20: Advanced Notification Rule Builder

**Purpose:** Create custom notification rules beyond the standard presets.

**Entry:** Notification Settings → "Add Custom Rule"

### Mobile layout:
```
┌────────────────────────┐
│ ← Custom Rule          │
│                        │
│ When this happens:     │
│ [Online rental ▾]      │
│                        │
│ At facility:           │
│ [All Facilities ▾]     │
│                        │
│ Conditions:            │
│ [+ Add condition]      │
│ ┌──────────────────┐   │
│ │ After hours      │   │
│ │ (after 6 PM)  ✕  │   │
│ └──────────────────┘   │
│                        │
│ Notify via:            │
│ [Push ✓][Email -][SMS-]│
│                        │
│ Send to:               │
│ [Me ✓][All Managers -] │
│                        │
│ Rule name:             │
│ [After-hours rentals]  │
│                        │
│ [Save Rule]            │
└────────────────────────┘
```

---

## Screen 21: Staff Accountability

**Purpose:** Performance and audit visibility for owners managing teams.

**Entry:** More menu → Reports → Staff (V3)

### Mobile layout:
```
┌────────────────────────┐
│ Staff Performance      │
│ Jun 2026               │
│                        │
│ [Leads][Payments]      │
│ [Access][Walkthroughs] │
│                        │
│ Lead Response Time:    │
│ ┌──────────────────┐   │
│ │ R. Lee      1.2h │✓ │
│ │ J. Chen     3.8h │⚠ │
│ │ K. Martinez 6.1h │✗ │
│ └──────────────────┘   │
│                        │
│ Manual Gate Opens:     │
│ R. Lee      3 total    │
│ J. Chen     1 total    │
│                        │
│ Credits Issued:        │
│ J. Chen  $450 total ⚠  │
│ R. Lee   $89 total     │
│                        │
└────────────────────────┘
```

---

## Screen 22: Review & Reputation Alerts

**Purpose:** Monitor Google reviews and respond quickly to negative feedback.

**Entry:** More menu → Reviews (V3), or notification deep link

### Mobile layout:
```
┌────────────────────────┐
│ Reviews                │
│                        │
│ ★★★★☆ 4.3 avg          │
│ 48 reviews total       │
│                        │
│ [All][New][Negative]   │
│ [Unresponded]          │
│                        │
│ ┌──────────────────┐   │
│ │ ★★☆☆☆ · NEW     │   │
│ │ "Couldn't access │   │
│ │ my unit for 2    │   │
│ │ hours. Gate was  │   │
│ │ broken again."   │   │
│ │ Tom S. · Jun 13  │   │
│ │ [View] [Respond] │   │
│ │ Suggested reply ▾│   │
│ └──────────────────┘   │
│                        │
└────────────────────────┘
```

---

## Screen 23: Advanced Remote Management

**Purpose:** Remote operational checklist and anomaly detection.

**Entry:** More menu → Remote Tools (V3)

### Mobile layout:
```
┌────────────────────────┐
│ Remote Management      │
│                        │
│ ── Move-In Checklist ─ │
│ ┌──────────────────┐   │
│ │ Sarah M. · B-102 │   │
│ │ Move-in: Today   │   │
│ │ ✓ Lease signed   │   │
│ │ ✓ Payment rcvd   │   │
│ │ ✗ Access not set │   │
│ │ [Fix Access]     │   │
│ └──────────────────┘   │
│                        │
│ ── Access Anomalies ─  │
│ ┌──────────────────┐   │
│ │ A-201 (vacant)   │   │
│ │ Gate access used  │   │
│ │ Jun 14, 11:42 PM │   │
│ │ Investigate ⚠    │   │
│ └──────────────────┘   │
│                        │
└────────────────────────┘
```

---

---

# 8. Design Deliverables Checklist

The designer should produce the following:

## Phase 1 Required
- [ ] Design system / component library (color tokens, typography, spacing, components)
- [ ] Light mode + dark mode for all screens
- [ ] All 11 V1 screens in mobile (375px)
- [ ] Tablet (768px) variants for: Dashboard, Tenant Search+Detail, Leads, Delinquency, Access
- [ ] All empty states for each screen
- [ ] All loading states (skeleton screens)
- [ ] All error states
- [ ] Push notification visual design (lock screen + notification center)
- [ ] App icon (iOS + Android sizes)
- [ ] Onboarding / splash screen
- [ ] Gate open confirmation dialog
- [ ] Manual action confirmation dialogs (general pattern)
- [ ] Bottom navigation bar design

## Phase 2 Required
- [ ] Facility map screen (grid view + floor plan view)
- [ ] Walkthrough mode flow (3 steps)
- [ ] Task list + task detail/create
- [ ] Owner approval queue
- [ ] Exception intelligence feed
- [ ] Enhanced portfolio view

## Phase 3 Required
- [ ] Revenue insights screen
- [ ] AI assistant / chat interface
- [ ] Custom rule builder
- [ ] Staff accountability screens
- [ ] Review management screen
- [ ] Advanced remote management screen

---

# 9. Key Design Constraints & Notes

1. **Touch targets:** All tappable elements minimum 44×44pt (Apple HIG) / 48×48dp (Material). Especially important for quick action buttons on cards.

2. **Data freshness:** Always show "Last updated [time]" when data may be stale. Gate status is especially time-sensitive.

3. **Confirmation for sensitive actions:** Every destructive or audit-required action (gate open, lockout, payment, overlock) needs a confirmation step. Do not rely on "undo."

4. **Permission-aware UI:** Never show an action the user can't take. Hide (preferred) or disable with tooltip. This includes gate open, payment, contact info, and financial data.

5. **Multi-facility context:** Always make the current facility context clear (the Facility Context Chip). Color-coding or icons for "all facilities" vs. single-facility views.

6. **Access control is conditional:** Gate open button and controller status are only shown when the customer has access control hardware configured. Design an "access control not configured" empty state for those screens.

7. **Notification deep links:** Every push notification should deep link to the exact detail screen. Design must account for this routing — e.g., opening the app from a notification should replace the stack with the correct screen.

8. **Offline handling:** Design an "offline" banner that appears when network is unavailable. Do not show blank screens — show cached data with a staleness indicator.

9. **Audit required actions:** Manual gate open, lockout changes, payment actions, and refund approvals all require a reason/note field before confirmation. This is non-negotiable.

10. **React Native specifics:** Use native navigation patterns — bottom tab bar with native transitions, bottom sheets for actions and pickers, native alerts for confirmations. Avoid web-style dropdowns or modals where native equivalents exist.
