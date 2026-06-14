# Self-Storage Manager / Owner Mobile App — Product & Development Spec

## 1. Product Summary

Build a mobile-first manager/owner app for self-storage facility operations. The app should not attempt to recreate the full desktop/web admin experience. Instead, it should focus on urgent, daily, and mobile-relevant workflows:

- Know what happened today.
- Respond quickly to rentals, reservations, leads, payments, and access issues.
- Monitor facility and portfolio health.
- Receive alerts when action is needed.
- Give owners visibility and control without requiring them to log into the full management system.

The app should support both single-site operators and multi-site owners/operators.

## 2. Core Product Promise

**Run today from your phone. Review the business from anywhere. Get alerted before small issues become expensive problems.**

## 3. Primary User Types

### 3.1 Facility Manager

The facility manager needs fast access to daily operational tools.

Common needs:

- See today's move-ins, move-outs, rentals, reservations, and payments.
- Search tenants quickly.
- Take payments or send payment links.
- Follow up with leads and reservations.
- View delinquent tenants.
- Manage lockout/access status.
- Walk the property and mark unit issues.
- Receive notifications about online rentals, reservations, failed payments, and urgent facility issues.

### 3.2 Owner / Operator

The owner needs oversight, alerts, and portfolio-level visibility.

Common needs:

- See revenue, occupancy, delinquency, and rental activity.
- Compare facilities.
- Receive exception alerts.
- Know when online rentals/reservations happen.
- Monitor failed payments, access issues, negative reviews, and manager overrides.
- Approve certain actions if permissions require it.

### 3.3 Regional / Multi-Site Manager

The regional manager needs cross-facility visibility and drill-down.

Common needs:

- See all facilities in a portfolio.
- Identify underperforming locations.
- Monitor open tasks and exceptions.
- Drill into specific facilities.
- Receive alerts only for assigned properties.

## 4. Product Principles

1. **Mobile-first, not desktop-compressed**
   - The app should prioritize quick actions, alerts, and summaries.

2. **Exception-based design**
   - The app should surface what needs attention instead of requiring users to hunt through reports.

3. **Role-aware**
   - Managers, owners, regional users, and limited-access users should see different options based on permissions.

4. **Fast tenant lookup**
   - Tenant search must be available from almost every screen.

5. **Notifications are configurable**
   - Users should be able to opt into notifications by event type and facility.

6. **Portfolio-friendly**
   - Multi-site operators should have a portfolio view first, with facility drill-down.

7. **Audit everything important**
   - Manual gate opens, refunds, credits, overrides, delinquency changes, rate changes, and notification preference changes should be logged.

---

# 5. Three-Phase Roadmap

## Phase 1 — V1: Daily Operations + Critical Notifications

### Goal

Deliver a useful mobile app that managers and owners will actually open every day.

V1 should focus on:

- Today dashboard
- Tenant search
- Online rental and reservation notifications
- Lead/reservation visibility
- Delinquency visibility
- Payment actions
- Basic access/gate visibility
- Portfolio/facility switching
- Role-based notification preferences

### V1 Critical Features

#### 5.1 Authentication and Facility Context

Requirements:

- User login.
- Facility switcher for users with access to more than one facility.
- Portfolio summary for multi-site users.
- Facility-level default view for single-site users.
- Role-based access control.

Roles to support in V1:

- Owner
- Regional Manager
- Facility Manager
- Read-Only User

Permission examples:

- Can view financials
- Can take payments
- Can send payment links
- Can view tenant contact info
- Can open gate manually
- Can view delinquency
- Can modify notification preferences
- Can access multiple facilities

#### 5.2 Today Dashboard

The Today Dashboard is the app home screen.

For facility managers, show:

- Online rentals today
- Online reservations today
- Move-ins today
- Move-outs today
- Leads needing follow-up
- Payments collected today
- Failed autopays
- Delinquent balance
- Units available
- Occupancy percentage
- Gate/access alerts
- Open tasks

For owners/multi-site users, show:

- Portfolio occupancy
- Month-to-date revenue
- Payments collected today
- Online rentals today
- Online reservations today
- Delinquent balance
- Failed autopays
- Facilities with urgent alerts
- Top/bottom facility performance snapshots

Each dashboard card should allow drill-down.

#### 5.3 Online Rental Notifications

This is a V1 must-have.

Users should be able to turn on push notifications when an online rental is completed.

Notification event:

- `online_rental_completed`

Example push notification:

> New online rental at Home Avenue Storage: Unit B-102, 10x10, rented by Sarah M.

Tapping the notification should open the rental detail screen.

Rental detail should include:

- Facility
- Unit number
- Unit size/type
- Tenant name
- Tenant phone/email
- Move-in date
- Rental source
- Promotion used, if any
- Payment status
- Lease status
- Access status
- Balance due, if any
- Quick actions:
  - Call tenant
  - Text tenant
  - Email tenant
  - View tenant profile
  - Send lease link
  - Send payment link
  - View unit

#### 5.4 Online Reservation Notifications

This is also a V1 must-have.

Users should be able to turn on push notifications when a new online reservation is created.

Notification event:

- `online_reservation_created`

Example push notification:

> New reservation at Valley Center Storage Units: 10x20 reserved by Michael R.

Tapping the notification should open the reservation detail screen.

Reservation detail should include:

- Facility
- Reserved unit or requested size
- Tenant/prospect name
- Phone/email
- Reservation date/time
- Expected move-in date
- Reservation expiration
- Quoted rate
- Promotion used
- Source
- Follow-up status
- Quick actions:
  - Call prospect
  - Text prospect
  - Email prospect
  - Send rental link
  - Convert to rental
  - Mark contacted
  - Add note

#### 5.5 Notification Preferences

Users should have a dedicated Notification Settings screen.

V1 notification categories:

- Online rental completed
- Online reservation created
- Failed autopay
- New lead created
- Lead follow-up overdue
- Gate/controller offline
- Manual gate open
- Tenant payment received
- High-balance delinquency
- Move-out completed

Each notification category should support:

- On/off toggle
- Facility selection
- Push notification enabled/disabled
- Email notification enabled/disabled, optional
- SMS notification enabled/disabled, optional if SMS is supported
- Thresholds where applicable

For example:

- Failed autopay: notify for all failures or only failures above $X.
- High-balance delinquency: notify only if balance is above $X.
- Manual gate open: notify only after-hours.

V1 can start with push notifications only, but the data model should allow email/SMS later.

#### 5.6 Tenant Search

Global search should be accessible from the main nav or top bar.

Search by:

- Tenant name
- Unit number
- Phone number
- Email
- Gate code
- Account number, if applicable

Tenant search result cards should show:

- Tenant name
- Unit(s)
- Balance
- Status
- Autopay status
- Delinquency status
- Access status

#### 5.7 Tenant Profile

V1 tenant profile should include:

- Contact information
- Unit(s)
- Current balance
- Paid-through date
- Autopay status
- Lease status
- Gate/access status
- Recent payments
- Recent notes
- Recent access activity, if available
- Quick actions:
  - Call
  - Text
  - Email
  - Take payment
  - Send payment link
  - Send lease link
  - View unit
  - Add note

#### 5.8 Payments

V1 payment features:

- View balance
- Take payment, if processor supports it
- Send payment link
- View recent payment history
- See failed autopay attempts
- See upcoming autopay date

Payment action permissions:

- Facility Manager: can take payment if enabled
- Owner: can view and optionally take payment
- Read-only: view only

#### 5.9 Leads and Reservations

V1 should include a Leads/Reservations tab.

List views:

- New leads
- Reservations
- Online rentals
- Follow-up overdue
- Recently contacted

Lead/reservation cards should show:

- Name
- Facility
- Desired unit size
- Date created
- Source
- Follow-up status
- Phone/email
- Assigned user
- Quick actions

#### 5.10 Delinquency Snapshot

V1 should include delinquency visibility, but not necessarily the full lien/auction workflow.

Include:

- Delinquent tenant list
- Balance
- Days past due
- Delinquency stage
- Last payment date
- Last contact
- Gate lockout status
- Quick actions:
  - Call
  - Text
  - Email
  - Send payment link
  - Add note

#### 5.11 Basic Access / Gate Status

V1 should include basic visibility and limited action.

Include:

- Gate/controller online/offline status
- Recent access events
- Failed access attempts
- Tenant access status
- Manual gate open, if permission allows
- Lockout/unlock access, if permission allows

All manual access actions must be audit logged.

Audit log fields:

- User
- Facility
- Action
- Tenant/unit, if applicable
- Date/time
- Device
- Reason/note, if required

---

## Phase 2 — V2: Facility Map, Walkthroughs, Work Orders, Better Owner Controls

### Goal

Make the app more useful on-property and more valuable to owners managing staff, maintenance, and exceptions.

### V2 Features

#### 5.12 Facility Map

Add a mobile-friendly facility map.

Map should show units color-coded by status:

- Vacant
- Occupied
- Reserved
- Delinquent
- Overlocked
- Maintenance
- Unrentable
- Pending move-in
- Pending move-out

Unit tap should open a unit detail drawer.

Unit detail should show:

- Unit number
- Size/type
- Status
- Tenant, if occupied
- Rate
- Balance, if occupied
- Lock status
- Access status
- Notes
- Quick actions

#### 5.13 Walkthrough Mode

Walkthrough mode should support property audits from a phone.

User should be able to:

- Start walkthrough
- Select building/area
- Tap unit
- Confirm status
- Flag issue
- Add photo
- Add note
- Create task/work order
- Mark unit ready to rent
- Mark unit dirty/unavailable
- Mark missing lock
- Mark overlock needed
- Mark damaged door

Walkthrough history should be stored.

#### 5.14 Work Orders / Tasks

Add task management.

Task types:

- Clean unit
- Repair door
- Remove lock
- Add overlock
- Remove overlock
- Check access issue
- Check payment issue
- Follow up with tenant
- Custom task

Task fields:

- Facility
- Unit, optional
- Tenant, optional
- Assigned to
- Priority
- Due date
- Status
- Photos
- Notes
- Created by
- Created date
- Completed date

Task statuses:

- Open
- In Progress
- Waiting
- Completed
- Canceled

#### 5.15 Owner Approval Queue

Add approval workflows for sensitive actions.

Approval types:

- Refund over threshold
- Credit over threshold
- Discount override
- Write-off
- Manual access override
- Auction hold
- Rent reduction
- Move-out reversal
- Unit marked unrentable for extended period

Approval card should include:

- Facility
- Requested action
- Requested by
- Tenant/unit
- Dollar impact, if applicable
- Reason
- Supporting notes/photos
- Approve button
- Deny button
- Comment field

#### 5.16 Exception Intelligence

Add proactive insight cards.

Examples:

- Failed autopays are 23% higher than last month.
- Facility occupancy dropped below 85%.
- 5 leads have not been contacted within the target window.
- 3 units were marked vacant but still have recent gate activity.
- A manager issued $450 in credits this week.
- Gate controller has been offline for 15 minutes.
- Online rental completed but lease is unsigned.
- Tenant paid balance but access is still locked out.

Each insight should have:

- Severity
- Facility
- Explanation
- Suggested action
- Link to detail

#### 5.17 Better Portfolio View

For owners and regional managers, add:

- Facility ranking by occupancy
- Facility ranking by delinquency
- Facility ranking by MTD revenue
- Facility ranking by failed autopays
- Facility ranking by lead follow-up performance
- Facility ranking by online rental count
- Alerts by facility

---

## Phase 3 — V3: Advanced Analytics, Revenue Management, AI Assistance, Automation

### Goal

Turn the app into a strategic owner/operator tool.

### V3 Features

#### 5.18 Revenue Management Insights

Add rate and pricing intelligence.

Possible features:

- Occupancy by size
- Demand by size
- Suggested rate changes
- Web rate vs standard rate comparison
- Concession/discount impact
- Rent roll changes
- Upcoming rent increases
- Rent increase approval queue
- Promotion performance

Example insight:

> 10x10 occupancy is 96% and web leads are up 18%. Consider reducing discounts or raising web rate.

#### 5.19 AI Assistant / Operator Copilot

Add an AI assistant that can answer facility questions.

Example prompts:

- What happened today?
- Which tenants need follow-up?
- Why is revenue down this month?
- Which facilities have the worst delinquency?
- Summarize failed payments from today.
- Show online rentals this week.
- Which units should I consider increasing rates on?
- Which reservations are at risk of not converting?

Important: AI should only answer from permissioned facility data.

#### 5.20 Advanced Notification Rules

Allow users to build custom notification rules.

Examples:

- Notify me when any online rental happens after office hours.
- Notify me when a reservation over 10x20 is created.
- Notify me when a tenant with a balance over $500 makes a partial payment.
- Notify me when a facility has no online rentals for 3 days.
- Notify me when occupancy drops below 90%.
- Notify me when gate access is granted manually after 8 PM.
- Notify me when a negative review is received.

Rule builder fields:

- Event
- Facility/facility group
- Conditions
- Thresholds
- Time window
- Notification method
- Recipients

#### 5.21 Staff Accountability

Add performance and audit visibility.

Examples:

- Lead response time by employee
- Payments taken by employee
- Discounts/credits by employee
- Manual gate opens by employee
- Walkthrough completion by employee
- Task completion time
- Notes added
- Missed follow-ups

#### 5.22 Review and Reputation Alerts

Add review monitoring if integrated.

Features:

- New Google review alert
- Negative review alert
- Review response status
- Average rating
- Review volume
- Facility comparison
- Suggested response draft

#### 5.23 Advanced Remote Management

Features:

- Remote move-in completion checks
- Remote lock/overlock checklist
- Remote manager task queue
- Scheduled property audits
- Camera/event links, if integrated
- Access anomaly detection

---

# 6. Suggested Navigation

## V1 Navigation

Bottom nav:

1. Home
2. Tenants
3. Leads
4. Delinquency
5. More

More menu:

- Payments
- Access
- Notifications
- Facilities
- Settings

## V2 Navigation

Bottom nav:

1. Home
2. Tenants
3. Leads
4. Map
5. More

More menu:

- Delinquency
- Tasks
- Access
- Approvals
- Reports
- Notifications
- Settings

## V3 Navigation

Bottom nav:

1. Home
2. Tenants
3. Map
4. Insights
5. More

More menu:

- Leads
- Delinquency
- Tasks
- Access
- Approvals
- Reports
- AI Assistant
- Notifications
- Settings

---

# 7. Notification System Spec

## 7.1 Notification Event Types

Initial V1 notification event types:

```ts
type NotificationEventType =
  | "online_rental_completed"
  | "online_reservation_created"
  | "new_lead_created"
  | "lead_follow_up_overdue"
  | "failed_autopay"
  | "payment_received"
  | "move_out_completed"
  | "gate_controller_offline"
  | "manual_gate_opened"
  | "high_balance_delinquency";
```

Future V2/V3 event types:

```ts
type NotificationEventType =
  | "unit_status_mismatch"
  | "negative_review_received"
  | "approval_requested"
  | "task_assigned"
  | "task_overdue"
  | "auction_deadline_approaching"
  | "occupancy_threshold_crossed"
  | "revenue_threshold_crossed"
  | "custom_rule_triggered";
```

## 7.2 Notification Preference Model

```ts
interface NotificationPreference {
  id: string;
  userId: string;
  eventType: NotificationEventType;
  enabled: boolean;
  facilityIds: string[];
  pushEnabled: boolean;
  emailEnabled: boolean;
  smsEnabled: boolean;
  thresholdAmount?: number;
  afterHoursOnly?: boolean;
  createdAt: string;
  updatedAt: string;
}
```

## 7.3 Notification Delivery Model

```ts
interface NotificationDelivery {
  id: string;
  userId: string;
  facilityId: string;
  eventType: NotificationEventType;
  title: string;
  body: string;
  deepLinkUrl: string;
  deliveryMethod: "push" | "email" | "sms";
  status: "pending" | "sent" | "failed" | "read";
  relatedEntityType?: "tenant" | "reservation" | "rental" | "payment" | "access_event" | "task";
  relatedEntityId?: string;
  createdAt: string;
  sentAt?: string;
  readAt?: string;
}
```

## 7.4 Notification Settings Screen

Sections:

### Rentals & Reservations

- New online rental completed
- New online reservation created
- Online rental missing signed lease
- Online rental missing payment

### Leads

- New lead created
- Lead follow-up overdue
- Abandoned rental

### Payments

- Payment received
- Failed autopay
- Refund issued
- Credit issued

### Delinquency

- Tenant crosses delinquency threshold
- High-balance delinquency
- Auction deadline approaching

### Access

- Gate/controller offline
- Manual gate opened
- Failed access attempt
- After-hours access activity

### Owner Alerts

- Approval requested
- Occupancy below threshold
- Revenue below target
- Negative review received

## 7.5 Deep Linking Requirements

Each notification should open the most relevant detail screen.

Examples:

- Online rental completed → Rental detail
- Online reservation created → Reservation detail
- Failed autopay → Tenant payment detail
- Gate offline → Access status screen
- Approval requested → Approval detail
- Task assigned → Task detail

---

# 8. Data Models

## 8.1 Facility

```ts
interface Facility {
  id: string;
  name: string;
  address?: string;
  timezone: string;
  status: "active" | "inactive";
  occupancyPercentage?: number;
  mtdRevenue?: number;
  delinquentBalance?: number;
  createdAt: string;
  updatedAt: string;
}
```

## 8.2 User

```ts
interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: "owner" | "regional_manager" | "facility_manager" | "read_only";
  facilityIds: string[];
  permissions: string[];
  createdAt: string;
  updatedAt: string;
}
```

## 8.3 Tenant

```ts
interface Tenant {
  id: string;
  facilityId: string;
  name: string;
  email?: string;
  phone?: string;
  unitIds: string[];
  balance: number;
  paidThroughDate?: string;
  autopayEnabled: boolean;
  leaseStatus: "signed" | "unsigned" | "not_required" | "unknown";
  accessStatus: "active" | "locked_out" | "suspended" | "unknown";
  delinquencyStage?: string;
  createdAt: string;
  updatedAt: string;
}
```

## 8.4 Unit

```ts
interface Unit {
  id: string;
  facilityId: string;
  unitNumber: string;
  size: string;
  type?: string;
  status:
    | "vacant"
    | "occupied"
    | "reserved"
    | "maintenance"
    | "unrentable"
    | "delinquent"
    | "overlocked";
  tenantId?: string;
  standardRate?: number;
  webRate?: number;
  currentRate?: number;
  createdAt: string;
  updatedAt: string;
}
```

## 8.5 Reservation

```ts
interface Reservation {
  id: string;
  facilityId: string;
  prospectName: string;
  email?: string;
  phone?: string;
  requestedSize?: string;
  unitId?: string;
  source?: string;
  quotedRate?: number;
  promotionCode?: string;
  expectedMoveInDate?: string;
  expirationDate?: string;
  status: "new" | "contacted" | "converted" | "expired" | "canceled";
  assignedUserId?: string;
  createdAt: string;
  updatedAt: string;
}
```

## 8.6 Rental

```ts
interface Rental {
  id: string;
  facilityId: string;
  tenantId: string;
  unitId: string;
  source?: string;
  promotionCode?: string;
  moveInDate: string;
  paymentStatus: "paid" | "partial" | "unpaid" | "unknown";
  leaseStatus: "signed" | "unsigned" | "unknown";
  accessStatus: "active" | "locked_out" | "pending" | "unknown";
  createdAt: string;
  updatedAt: string;
}
```

## 8.7 Lead

```ts
interface Lead {
  id: string;
  facilityId: string;
  name: string;
  email?: string;
  phone?: string;
  desiredSize?: string;
  source?: string;
  status: "new" | "contacted" | "reserved" | "rented" | "lost";
  assignedUserId?: string;
  lastContactedAt?: string;
  followUpDueAt?: string;
  createdAt: string;
  updatedAt: string;
}
```

## 8.8 Access Event

```ts
interface AccessEvent {
  id: string;
  facilityId: string;
  tenantId?: string;
  unitId?: string;
  eventType:
    | "gate_opened"
    | "gate_denied"
    | "manual_open"
    | "controller_offline"
    | "controller_online";
  eventTime: string;
  sourceDevice?: string;
  createdByUserId?: string;
  note?: string;
}
```

## 8.9 Audit Log

```ts
interface AuditLog {
  id: string;
  facilityId: string;
  userId: string;
  action: string;
  entityType: string;
  entityId?: string;
  before?: Record<string, unknown>;
  after?: Record<string, unknown>;
  note?: string;
  createdAt: string;
}
```

---

# 9. Suggested Screens

## V1 Screens

### Home / Today Dashboard

Purpose:

- Summarize today’s activity and urgent exceptions.

Primary components:

- Facility switcher
- Today activity cards
- Alerts list
- Financial snapshot
- Rentals/reservations summary
- Delinquency summary
- Access status summary

### Notification Settings

Purpose:

- Allow each user to control what they are alerted about.

Primary components:

- Event category sections
- Toggle per event
- Facility selector
- Delivery method selector
- Threshold settings

### Tenant Search

Purpose:

- Quickly locate a tenant or unit.

Primary components:

- Search bar
- Filters
- Tenant result cards
- Recent searches

### Tenant Detail

Purpose:

- Resolve tenant issues quickly.

Primary components:

- Tenant header
- Contact actions
- Balance/payment card
- Lease card
- Access card
- Unit card
- Notes
- Recent activity

### Leads / Reservations

Purpose:

- Track incoming demand and follow-up.

Primary components:

- Tabs: Leads, Reservations, Online Rentals, Overdue
- Cards with quick actions
- Follow-up status
- Convert/send rental link actions

### Rental Detail

Purpose:

- Review a completed online rental.

Primary components:

- Tenant
- Unit
- Payment status
- Lease status
- Access status
- Promotion/source
- Quick actions

### Reservation Detail

Purpose:

- Follow up and convert reservation.

Primary components:

- Prospect info
- Requested unit/size
- Expected move-in
- Expiration
- Source/promo
- Quick actions

### Delinquency

Purpose:

- View and act on delinquent accounts.

Primary components:

- Delinquency stage filters
- Balance filters
- Tenant cards
- Quick send payment link
- Contact actions

### Access

Purpose:

- View gate/controller/access issues.

Primary components:

- Gate status
- Controller status
- Recent access events
- Manual gate open action
- Tenant access status lookup

---

# 10. API / Integration Notes

Claude Code should assume the app consumes existing backend APIs where available.

Needed API capabilities:

- Auth/session
- User permissions
- Facility list
- Facility dashboard metrics
- Tenant search
- Tenant detail
- Reservation list/detail
- Rental list/detail
- Lead list/detail
- Payment history
- Send payment link
- Send lease link
- Access status
- Access events
- Manual gate open
- Notification preferences
- Push token registration
- Notification delivery log
- Audit logging

If APIs do not exist, create mock service layers first so frontend development can proceed independently.

Suggested implementation approach:

- Build a service abstraction layer.
- Use mock JSON data during initial UI development.
- Replace mocks with real endpoints incrementally.
- Keep notification preference schema stable from the start.

---

# 11. Non-Functional Requirements

## Performance

- Home dashboard should load within 2 seconds on normal mobile connection.
- Tenant search should return results quickly and support partial search.
- Notification tap should deep link directly to the relevant record.

## Security

- Enforce role-based access control on the backend.
- Do not rely only on frontend permission hiding.
- Mask sensitive data for limited users.
- Audit sensitive actions.
- Require confirmation for manual gate open, refunds, credits, and lockout changes.

## Reliability

- Push notifications should be queued and retried if delivery fails.
- Notification preferences should be respected per user and facility.
- Access-control actions should show success/failure clearly.
- If facility/access device status is stale, show the last updated timestamp.

## Auditability

Audit log required for:

- Manual gate open
- Tenant access changes
- Payment actions
- Refunds/credits
- Notification preference changes
- Permission changes
- Delinquency overrides
- Approval decisions

---

# 12. Recommended V1 Acceptance Criteria

## Online Rental Notification

Given a user has enabled online rental notifications for Facility A, when an online rental is completed at Facility A, then the user receives a push notification.

Given the user taps the notification, the app opens the rental detail screen.

Given the user has disabled online rental notifications, no push notification should be sent.

Given the user only has access to Facility B, they should not receive online rental notifications for Facility A.

## Online Reservation Notification

Given a user has enabled online reservation notifications for Facility A, when a reservation is created at Facility A, then the user receives a push notification.

Given the user taps the notification, the app opens the reservation detail screen.

Given the reservation expires or converts, the reservation status should update in the app.

## Facility Switching

Given a user has access to multiple facilities, they can switch facility context.

Given a user has access to only one facility, the app defaults to that facility and does not require facility selection.

## Tenant Search

Given a user searches by name, phone, email, unit number, or gate code, matching tenants should be returned.

Given a user lacks permission to view tenant contact information, phone and email should be hidden or masked.

## Access Actions

Given a user has permission to manually open the gate, the manual gate open option is visible.

Given a user does not have permission, the manual gate open option is hidden or disabled.

Given a manual gate open is performed, an audit log entry is created.

---

# 13. Open Questions

1. Is this app for iOS/Android native, React Native, Flutter, or a responsive PWA?
2. Which backend system is the source of truth for rentals, reservations, payments, tenants, and access events?
3. Are online rentals and reservations already event-driven, or will polling be required initially?
4. Which push notification service should be used?
5. Should notification preferences be global by user, facility-specific, or both?
6. Should owners be able to configure notification defaults for all users?
7. Should email/SMS notifications be included in V1 or only push?
8. Should manual gate open be included in V1 or delayed until access-control permissions are fully defined?
9. What financial data can be safely shown to managers versus owners?
10. Are approval workflows needed in V1, or can they wait until V2?

---

# 14. Recommended Build Order

## Sprint 1

- Auth
- Facility switcher
- Mock dashboard
- Notification preference model
- Push token registration

## Sprint 2

- Online rental notification flow
- Online reservation notification flow
- Rental detail screen
- Reservation detail screen

## Sprint 3

- Tenant search
- Tenant detail
- Send payment link
- Send lease link

## Sprint 4

- Leads/reservations list
- Delinquency list
- Failed autopay notification

## Sprint 5

- Access status
- Manual gate open, if approved
- Audit logs
- Permission refinement

## Sprint 6

- Owner portfolio summary
- QA
- Performance pass
- Production readiness

---

# 15. Final Recommendation

V1 should be intentionally focused. The strongest first release is not “everything in the management software.” It is:

- Online rental notifications
- Online reservation notifications
- Today dashboard
- Tenant search
- Payment/link actions
- Lead/reservation follow-up
- Delinquency visibility
- Basic access visibility
- Owner portfolio summary
- Role-based notification preferences

This gives managers and owners a clear reason to install and open the app every day.
