# EduTrone — Plan

**Enroll, engage, educate.** AI automation SaaS for schools, tutoring centers and academies. Powered by Evotrone.

## Architecture
- **Next.js 15** App Router, React 19, TypeScript strict, Tailwind v4 (tokens in `app/globals.css`, `@theme inline` mapping).
- **One deployment** serves marketing (`/`, `/features`, `/pricing`), auth (`/login`, `/signup`, `/reset`) and the app (`/dashboard/*`).
  When `app.edutrone.com` is split from `edutrone.com`, middleware routes by host — no code moves.
- **Domain-agnostic**: `lib/site.ts` resolves the public URL from env (see `DEPLOY.md`).
- **Auth**: Phase 1 demo cookie (`lib/auth/*`, `middleware.ts`) with per-role access (`roleAccess`) enforced server-side by `requireAccess()`.
  Phase 2 swaps in Supabase Auth behind the same `getSession()`.
- **AI**: `lib/ai` — provider interface, Zod-validated requests, prompts in `lib/ai/prompts`, mock provider, streaming `POST /api/ai` with rate limiting.
- **Data**: Phase 1 deterministic mock data in `lib/mock-data.ts`, same shapes as the Phase 2 schema.

## Schema overview (Phase 2, Supabase)
`organizations, campuses, users(role), students(grade_level, risk_score), guardians, programs, courses,
classes(schedule, room, teacher_id), enrollments(status), applications, attendance(status, date), assignments,
submissions(grade, feedback), announcements, messages, tuition_invoices, automations, automation_runs, ai_usage, audit_logs`
— `organization_id` on every tenant table, RLS on all tables, role-based write policies, `organizations.custom_domain`.

## Route map
| Route | Purpose | Roles |
|---|---|---|
| `/` `/features` `/pricing` | Marketing | public |
| `/login` `/signup` `/reset` | Auth | public |
| `/dashboard` | Admin overview: KPIs, funnel, revenue, at-risk | admin, teacher, counselor |
| `/dashboard/enrollment` | Pipeline, documents, tuition setup | admin, counselor |
| `/dashboard/classes` | Timetable, rooms, teacher assignment | admin, teacher |
| `/dashboard/attendance` | Roll call, heatmap | admin, teacher, counselor |
| `/dashboard/gradebook` | Assignments, grades, rubrics, progress | admin, teacher, counselor |
| `/dashboard/communication` | Announcements, messages, newsletter | admin, teacher, counselor, guardian |
| `/dashboard/portal` | Student & parent portal | admin (preview), student, guardian |
| `/dashboard/ai-tools` | Quiz, feedback, parent update, chatbot | admin, teacher, counselor |
| `/dashboard/automations` | Builder + run history | admin |
| `/dashboard/settings` | Profile, team, billing, branding, domain, integrations, API keys | admin |
| `POST /api/ai` | Streaming AI endpoint | signed-in (chatbot: public) |

## Phase checklist
### Phase 1 — UI prototype ✅
- [x] Brand tokens (dark default + light), logo SVG, Poppins/Inter
- [x] Marketing site: hero + dashboard mockup, features, how it works, AI showcase, pricing, testimonial placeholders, FAQ, CTA, footer badge, SEO, OG image, sitemap, robots
- [x] App shell: sidebar, top bar, Ctrl/⌘K palette, AI assistant slide-over (Ctrl/⌘J) with page context
- [x] All dashboards with mock data, responsive, role-aware
- [x] Demo login for 5 roles; deployable to a free Vercel URL

### Phase 2 — Working MVP
- [ ] Supabase project, migrations + RLS, seed (30–90 days)
- [ ] Supabase Auth (email, magic link, Google), org + invites, role permissions
- [ ] CRUD for every core entity; KPIs backed by real queries
- [ ] Onboarding wizard (business info → import/sample → first automation)
- [ ] Host → organization mapping for client custom domains

### Phase 3 — Production
- [ ] Live Claude API provider, token usage logging per org
- [ ] Automation engine (Inngest/cron), retries
- [ ] Stripe billing + plan limits, tuition payments
- [ ] Resend, Twilio, Google Classroom, Zoom adapters
- [ ] Notifications, audit logs, rate limiting (Redis), error monitoring
- [ ] Vitest + Playwright (incl. RLS Org A/B test), CI workflow

## Open questions
1. Supabase/Stripe/Anthropic accounts — whose accounts will hold production data and billing?
2. Final domain name for marketing vs app (`edutrone.com` / `app.edutrone.com`)?
3. Should the shared demo be public or password-protected?
