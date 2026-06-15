# Joycee AI Brand Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Deliver a deployment-ready Joycee AI customization of sub2api with Midnight Violet branding across the public site, authentication flows, user console, and admin console.

**Architecture:** Preserve backend contracts and concentrate the redesign in shared frontend brand constants, Tailwind tokens, global component styles, and layout components. Fresh-install presentation defaults change to Joycee AI while administrator settings remain authoritative and internal sub2api compatibility identifiers remain unchanged.

**Tech Stack:** Vue 3, TypeScript, Pinia, Vue Router, Vue I18n, Tailwind CSS, Vitest, Go, Vite, Docker Compose.

---

## File Map

- Create `frontend/src/config/brand.ts`: canonical frontend fallback name, subtitle, domain, API base URL, and local logo path.
- Create `frontend/src/config/__tests__/brand.spec.ts`: locks public Joycee AI defaults.
- Create `frontend/public/logo.svg` and replace `frontend/public/logo.png`: intelligent-sparkle assets.
- Modify `frontend/index.html`: Joycee AI metadata.
- Modify `frontend/src/router/title.ts`, `frontend/src/stores/app.ts`, and their tests: shared fallbacks.
- Modify `frontend/tailwind.config.js` and `frontend/src/style.css`: Midnight Violet theme.
- Rewrite `frontend/src/views/HomeView.vue` and update `zh.ts` / `en.ts`: public homepage and copy.
- Modify `AuthLayout.vue`, `AppLayout.vue`, `AppSidebar.vue`, and `AppHeader.vue`: unified shell.
- Modify `backend/internal/service/setting_service.go` and add a focused test: fresh-install presentation defaults.
- Modify `README.md` and `.gitignore`: repository identity and local artifact handling.

### Task 1: Shared Brand Defaults

- [ ] **Step 1: Add failing frontend assertions**

Create `frontend/src/config/__tests__/brand.spec.ts` expecting `Joycee AI`, `Leading models, one reliable gateway.`, `https://joycee.xyz`, and `/logo.svg`. Update `router/__tests__/title.spec.ts` to expect `Dashboard - Joycee AI` and `Joycee AI` for empty names. Add an app-store assertion that a fresh store starts with `siteName === 'Joycee AI'` and `apiBaseUrl === 'https://joycee.xyz'`.

- [ ] **Step 2: Run focused tests and verify RED**

```bash
cd frontend
pnpm test:run src/config/__tests__/brand.spec.ts src/router/__tests__/title.spec.ts src/stores/__tests__/app.spec.ts
```

Expected: failure because the brand module is absent or current fallbacks remain Sub2API/empty.

- [ ] **Step 3: Implement shared constants**

Create `frontend/src/config/brand.ts`:

```ts
export const DEFAULT_BRAND = {
  name: 'Joycee AI',
  subtitle: 'Leading models, one reliable gateway.',
  domain: 'joycee.xyz',
  publicBaseUrl: 'https://joycee.xyz',
  logoUrl: '/logo.svg'
} as const
```

Consume these constants in `router/title.ts`, `stores/app.ts`, and later shared fallback computed properties.

- [ ] **Step 4: Run focused tests and verify GREEN**

Run the Step 2 command. Expected: all selected tests pass.

- [ ] **Step 5: Commit**

```bash
git add frontend/src/config frontend/src/router/title.ts frontend/src/router/__tests__/title.spec.ts frontend/src/stores/app.ts frontend/src/stores/__tests__/app.spec.ts
git commit -m "feat: add Joycee AI brand defaults"
```

### Task 2: Brand Assets And Document Shell

- [ ] **Step 1: Create the SVG logo**

Create a 512-by-512 local SVG with a rounded midnight tile and symmetric violet-gradient four-point sparkle. It must contain no external resources or text.

- [ ] **Step 2: Generate and inspect the PNG fallback**

Render the SVG to `frontend/public/logo.png` at 512 by 512 using available local image tooling. Inspect both assets for centering, padding, and favicon clarity.

- [ ] **Step 3: Update metadata**

Set the favicon to `/logo.svg` and title to `Joycee AI - Intelligent AI Gateway` in `frontend/index.html`.

- [ ] **Step 4: Verify**

```bash
test -s frontend/public/logo.svg
test -s frontend/public/logo.png
rg -n "Joycee AI|logo.svg" frontend/index.html
```

Expected: all commands exit successfully.

- [ ] **Step 5: Commit**

```bash
git add frontend/public/logo.svg frontend/public/logo.png frontend/index.html
git commit -m "feat: add Joycee AI brand assets"
```

### Task 3: Midnight Violet Theme System

- [ ] **Step 1: Update Tailwind tokens**

Replace teal `primary` values with a violet scale centered on `#7C3AED`, deepen dark surfaces around `#070D19`, and update glow, gradient, and mesh values.

- [ ] **Step 2: Update shared components**

In `frontend/src/style.css`, align body backgrounds, selection, focus rings, primary buttons, glass/card surfaces, inputs, tables, dropdowns, modals, navigation, and shadows. Keep success, warning, and danger semantic colors unchanged. Add reduced-motion overrides.

- [ ] **Step 3: Scan for legacy teal**

```bash
rg -n "14b8a6|20, ?184, ?166|0d9488|2dd4bf" frontend/src frontend/tailwind.config.js
```

Expected: no legacy teal in shared brand/layout code.

- [ ] **Step 4: Run static checks**

```bash
cd frontend
pnpm typecheck
pnpm lint:check
```

Expected: both commands exit 0.

- [ ] **Step 5: Commit**

```bash
git add frontend/tailwind.config.js frontend/src/style.css
git commit -m "feat: apply Midnight Violet theme"
```

### Task 4: Public Homepage And Copy

- [ ] **Step 1: Write failing homepage tests**

Create `frontend/src/views/__tests__/HomeView.spec.ts` asserting default Joycee AI narrative, `https://joycee.xyz/v1/messages`, configured branding/API overrides, guest CTA to `/login`, and authenticated CTA to the existing dashboard path.

- [ ] **Step 2: Run and verify RED**

```bash
cd frontend
pnpm test:run src/views/__tests__/HomeView.spec.ts
```

Expected: failure because the old homepage lacks the new narrative and domain example.

- [ ] **Step 3: Rewrite the homepage**

Implement compact header, narrative hero, provider strip, quick-start code panel, three capability cards, final CTA, and minimal footer. Preserve locale/theme controls, auth-aware routing, configured brand settings, docs URL, and responsive behavior.

- [ ] **Step 4: Update localized copy**

Update only homepage and site-subtitle strings needed by the new design in `zh.ts` and `en.ts`. Do not add unsupported performance or availability claims.

- [ ] **Step 5: Run and verify GREEN**

Run the Step 2 test. Expected: pass.

- [ ] **Step 6: Commit**

```bash
git add frontend/src/views/HomeView.vue frontend/src/views/__tests__/HomeView.spec.ts frontend/src/i18n/locales/zh.ts frontend/src/i18n/locales/en.ts
git commit -m "feat: redesign Joycee AI homepage"
```

### Task 5: Authentication And Console Shell

- [ ] **Step 1: Write failing layout tests**

Create `AuthLayout.spec.ts` asserting default brand name/subtitle/logo, auth slot and footer slot content, and configured overrides. Update `AppSidebar.spec.ts` default-brand expectations to Joycee AI while preserving custom-brand coverage.

- [ ] **Step 2: Run and verify RED**

```bash
cd frontend
pnpm test:run src/components/layout/__tests__/AuthLayout.spec.ts src/components/layout/__tests__/AppSidebar.spec.ts
```

Expected: failure on the old auth structure or old default brand.

- [ ] **Step 3: Implement the auth layout**

Refactor `AuthLayout.vue` into a two-column desktop layout and focused mobile column. Preserve public-settings loading, all slots, footer links, and copyright behavior.

- [ ] **Step 4: Refine the application shell**

Update `AppLayout.vue`, `AppSidebar.vue`, and `AppHeader.vue` for approved surfaces, spacing, brand block, active navigation, header actions, balance chip, avatar, and dropdowns. Do not change menu construction, permissions, onboarding, or logout logic.

- [ ] **Step 5: Run and verify GREEN**

Run the Step 2 tests. Expected: pass.

- [ ] **Step 6: Run frontend regression checks**

```bash
cd frontend
pnpm test:run
pnpm typecheck
pnpm lint:check
```

Expected: all commands exit 0.

- [ ] **Step 7: Commit**

```bash
git add frontend/src/components/layout
git commit -m "feat: unify Joycee AI application shell"
```

### Task 6: Fresh-Install Backend Defaults

- [ ] **Step 1: Write failing Go tests**

Create `backend/internal/service/setting_service_brand_test.go` with existing repository test helpers. Assert `GetSiteName` falls back to `Joycee AI`, and `InitializeDefaultSettings` writes `site_name = Joycee AI`, `site_subtitle = Leading models, one reliable gateway.`, and `api_base_url = https://joycee.xyz`.

- [ ] **Step 2: Run and verify RED**

```bash
cd backend
go test ./internal/service -run 'TestSettingService_(BrandFallback|InitializesJoyceeBrand)' -count=1
```

Expected: failure showing old or empty defaults.

- [ ] **Step 3: Implement presentation defaults**

Update only fresh-install and presentation fallbacks in `setting_service.go`. Leave updater user agents, compliance phrases, Go names, services, routes, provider compatibility identifiers, and schemas unchanged.

- [ ] **Step 4: Run and verify GREEN**

```bash
cd backend
go test ./internal/service -run 'TestSettingService_(BrandFallback|InitializesJoyceeBrand)' -count=1
go test ./internal/service -count=1
```

Expected: both commands exit 0.

- [ ] **Step 5: Commit**

```bash
git add backend/internal/service/setting_service.go backend/internal/service/setting_service_brand_test.go
git commit -m "feat: set Joycee AI install defaults"
```

### Task 7: Repository Documentation And Local Artifacts

- [ ] **Step 1: Update repository identity**

Change the README heading and opening overview to Joycee AI, clearly state it is customized from `Wei-Shaw/sub2api`, retain upstream attribution/license/safety notices, and document `joycee.xyz`.

- [ ] **Step 2: Ignore browser artifacts without hiding design records**

Add `.superpowers/` to `.gitignore`, then unignore `docs/superpowers/specs/**/*.md` and `docs/superpowers/plans/**/*.md`.

- [ ] **Step 3: Verify documentation state**

```bash
git check-ignore .superpowers/brainstorm
git check-ignore docs/superpowers/plans/2026-06-15-joycee-ai-brand-redesign.md && exit 1 || true
rg -n "Joycee AI|Wei-Shaw/sub2api|joycee.xyz" README.md
```

Expected: browser artifacts are ignored, the plan is tracked, and README contains all three identifiers.

- [ ] **Step 4: Commit**

```bash
git add README.md .gitignore docs/superpowers/plans/2026-06-15-joycee-ai-brand-redesign.md
git commit -m "docs: document Joycee AI distribution"
```

### Task 8: Production Build And Browser Acceptance

- [ ] **Step 1: Run fresh full verification**

```bash
cd frontend
pnpm test:run
pnpm typecheck
pnpm lint:check
pnpm build
cd ../backend
go test ./internal/service -count=1
```

Expected: no test failures, type errors, lint errors, or build errors.

- [ ] **Step 2: Start the frontend locally**

Run Vite on an available localhost port and open it in the in-app Browser.

- [ ] **Step 3: Verify public and auth pages**

Check homepage and login/register routes at desktop and mobile widths in dark and light modes. Confirm Joycee AI name/logo, joycee.xyz API example, visible focus, correct CTA routing, no overflow, and no console errors.

- [ ] **Step 4: Verify console shells**

Use available setup or fixtures to inspect user/admin shells. If authentication data is unavailable, verify mounted layout components and the setup route, and report that authenticated live-route visual verification was unavailable.

- [ ] **Step 5: Inspect final repository state**

```bash
git status --short
git diff --check
git log --oneline -8
```

Expected: no whitespace errors and only intended changes.

- [ ] **Step 6: Commit acceptance corrections**

Commit only corrections found during browser acceptance with a focused message such as `fix: polish Joycee AI responsive layouts`.

