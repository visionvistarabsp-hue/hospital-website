# OPD Token & Queue System — Design

Date: 2026-08-30
Status: Approved by user (flow gates waived — "do not ask me again and again")

## Purpose

Reception-driven daily outpatient queue for Narayani Hospital. Every patient who
visits the hospital passes through the front desk; this system gives the desk a
live, per-doctor token queue, WhatsApp token slips (free, no APIs) and prints,
and auto-logs consultation outcomes into the existing OPD Register — no duplicate
data entry anywhere.

Goals:
- Issue tokens to booked appointments and walk-in patients in under 10 seconds.
- Show reception (and a waiting-area screen) exactly who is with which doctor, next.
- One action ("Complete") captures diagnosis/treatment/fee and creates the OPD Visit.
- 100% free to run: WhatsApp click-to-chat links, browser print, no paid third-party services.

## Existing context

- Next.js 16.3.3 (App Router), React 19, Prisma 6 + Neon Postgres (free tier), Tailwind v4.
- Admin panel (auth via `nh_session` / `requireAdmin`): Dashboard, Patients, Appointments,
  Billing, OPD Register, Prescriptions.
- Models in use: `Patient`, `Doctor`, `Appointment`, `Visit`, `Bill`, `Admin`, `Department`.
- No `prisma/migrations` folder — schema changes are applied with `prisma db push`.
- Tests: `node:test` run via `tsx` (`npm test`), TZ forced to `Asia/Kolkata`.

## Data model

New Prisma model `OPDToken`:

```prisma
model OPDToken {
  id            String    @id @default(cuid())
  date          DateTime  @default(now())   // day the token was issued
  number        Int                          // per-doctor daily sequence (starts at 1)
  patientId     String
  doctorId      String
  status        String    @default("waiting") // waiting | called | in_consultation | completed | cancelled
  source        String    @default("walkin")  // walkin | booked
  appointmentId String?                       // set when checked-in from a booking
  visitId       String?   @unique             // auto-created Visit on completion
  calledAt      DateTime?
  completedAt   DateTime?
  createdAt     DateTime  @default(now())

  patient     Patient      @relation(fields: [patientId], references: [id])
  doctor      Doctor       @relation(fields: [doctorId], references: [id])
  appointment Appointment? @relation(fields: [appointmentId], references: [id])
  visit       Visit?       @relation(fields: [visitId], references: [id])
}
```

`Visit` gains:

```prisma
model Visit {
  ...
  tokenId String?   @unique
  token   OPDToken? @relation(fields: [tokenId], references: [id])
}
```

Notes:
- Token `number` is scoped per doctor per local day: `count(tokens for doctor where date in [todayStart, tomorrowStart)) + 1`, computed inside a transaction.
- One-to-one `visitId`/`tokenId` guarantees a token cannot create two visits.

## Server actions (`src/app/actions/admin.ts`)

All guarded by `requireAdmin()` (reuse existing `guard()`).

1. `checkInAppointment(tokenForm)` — for a booked appointment: `source=booked`, links `appointmentId`.
2. `issueToken(formData)` — walk-in: `patientId`, `doctorId`; computes next token number; `source=walkin`.
3. `updateTokenStatus(id, status)` — `waiting→called→in_consultation→completed|cancelled`, guarded by a
   `canTransition(from, to)` matrix; sets `calledAt`/`completedAt`.
4. `completeToken(formData)` — id + `diagnosis` + `treatment` + `fees`: creates `Visit` (with `visitId`
   back-link), sets `status=completed`, `completedAt`, in one transaction.
5. `quickAddPatient(formData)` — name + phone (reused validation from `addPatient`).
6. `deleteToken(id)` — for accidental duplicate tokens (reception-only, cascade-safe; blocks if a visit exists).

## Read paths (`src/lib/admin-data.ts`)

- `getQueue(day = today)` → tokens for date in `[startOfDay, startOfNextDay)` grouped by doctor,
  with `patient {name, phone, age, gender}` and `visitId`. Feeds the queue board.
- `getTodayAppointments()` → today's pending/confirmed appointments per doctor for the check-in list.
- Dashboard stat: `tokenStatsToday()` → `{ issued, completed }` for the "Today at OPD" card.

## Pages / components

1. `/admin/queue` (protected) — `QueueManager.tsx` (client):
   - **Check-in panel:** two modes — *Booked* (today's appointments, one click check-in) and
     *Walk-in* (search patient by phone/name, or inline quick-add, then pick doctor → issue).
   - **Queue board:** per-doctor cards with three columns *Waiting · In consultation · Completed today*
     (token no + name). Actions per token: Call next / Complete / Cancel. Receives live updates
     after each server action (revalidatePath).
   - **Complete popup:** diagnosis / treatment / fee → `completeToken`.
   - **WhatsApp:** `wa.me/<phone>?text=<slip>` opens in new tab. **Print:** `window.print()`.
2. `/queue/display` (public, read-only) — `QueueDisplay.tsx` (client): per doctor "Now serving: Tok-XX"
   + next 3; `setInterval` refresh every 5s; empty state ("No active queues"); styled for TV.
3. **Dashboard** — add "Today at OPD" stat card.

## WhatsApp slip text (free, pure builder)

`buildSlipMessage({ patient, token, doctor, position, done })`:
- Issue: "Narayani Hospital — OPD Token {n}\nPatient: {name}\nDoctor: {doctor}\nPosition in queue: {pos}\nPlease wait for your turn."
- Done: "Narayani Hospital — Consultation complete\nPatient: {name}\nDoctor: {doctor}\nThank you for visiting."
Encoded via `encodeURIComponent` into a `wa.me` link. Also `.print` from browser.

## Error handling & edge cases

- Token numbering inside a `$transaction`; retried count prevents duplicates.
- `canTransition` matrix: only legal moves; UI disables illegal buttons.
- No double-complete: token with a `visitId` cannot complete again.
- Cancel: no Visit created; counted separately (not "completed").
- Quick-add patient requires name + phone; age defaults 0; gender optional.
- Fees clamped to `>= 0`.
- Display page: no mutations, safe without auth.
- DB/query failures: actions return `{ ok:false, error }` (existing pattern); UI shows inline error.

## Testing

Extend the existing `node:test` + `tsx` harness (`TZ=Asia/Kolkata`). New file(s) under `src/lib/`:
- `queue.test.ts` — pure logic:
  - `canTransition` matrix (waiting→called ✓, called→completed ✓, waiting→completed ✗, completed→anything ✗).
  - `buildSlipMessage` issue + done text, handles empty position.
  - token sequence helper (`nextTokenNumber`) resets per doctor per day.
- Manual/browser regression for actions after implementation.

## Scope boundaries (YAGNI)

- No audio announcements, no multi-screen paging, no appointment rebooking from queue,
  no role-per-doctor login (single admin), no SMS gateway, no queue history reports beyond
  the existing OPD Register. `display` page has no remote-control buttons.

## Files touched

- `prisma/schema.prisma` (+OPDToken, +Visit.tokenId) → `prisma db push`
- `src/app/actions/admin.ts` (add queue actions)
- `src/lib/admin-data.ts` (queue read paths + token stats)
- `src/lib/queue.ts` (new: pure helpers — canTransition, buildSlipMessage, token sequence)
- `src/lib/queue.test.ts` (new tests)
- `src/components/admin/QueueManager.tsx` (new)
- `src/components/admin/QueueDisplay.tsx` (new)
- Admin nav: add "OPD Queue" in `AdminShell.tsx` navItems + route `/admin/queue`
- `src/app/admin/queue/page.tsx`, `src/app/queue/display/page.tsx` (public)
- Dashboard stat card update