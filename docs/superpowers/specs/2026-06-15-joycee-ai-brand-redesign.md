# Joycee AI Brand Redesign

## Summary

Customize the upstream `Wei-Shaw/sub2api` project as **Joycee AI**, a polished AI API gateway for developers and AI-tool users. The public site and API will share the domain `joycee.xyz`.

The redesign will provide one coherent visual system across the public homepage, authentication flows, user console, and admin console. It will preserve the upstream backend contracts, database schema, deployment service names, and update compatibility.

## Goals

- Rename the user-facing product to **Joycee AI** and keep the repository directory named `joyceeAI`.
- Present Joycee AI as a reliable, modern gateway for Claude, Codex, Gemini, and OpenAI-compatible clients.
- Apply a concise, premium, developer-focused design throughout the frontend.
- Use `https://joycee.xyz` for public-site links and API examples by default.
- Retain light mode, dark mode, responsive layouts, internationalization, and existing functionality.
- Keep future upstream merges practical by concentrating changes in shared theme and layout layers.

## Non-Goals

- Renaming Go modules, backend packages, Docker services, database migrations, or API routes.
- Changing authentication, billing, routing, scheduling, payment, OAuth, or administration behavior.
- Replacing the existing administrator-configurable site name, subtitle, logo, API base URL, or documentation URL.
- Adding live service-status metrics or new backend endpoints.
- Removing upstream compliance notices or legal behavior.

## Audience And Positioning

The primary audience is developers and users of AI development tools. The product should emphasize:

- One API entry point for multiple leading model ecosystems.
- Compatibility with Claude, Codex, Gemini, and OpenAI-style clients.
- Stable routing and low-friction integration.
- Transparent usage, billing, and key management.

The product should not resemble a generic consumer recharge storefront. Payment and account functions remain available, but the public brand leads with developer utility and trust.

## Brand System

### Name And Voice

- Product name: `Joycee AI`
- Repository directory: `joyceeAI`
- Domain and default public base URL: `https://joycee.xyz`
- Suggested Chinese positioning line: `模型触手可及，创造不受边界。`
- Suggested English positioning line: `Leading models, one reliable gateway.`
- Supporting copy should be concise, technically credible, and free of exaggerated performance claims.

### Logo

The selected logo is a minimal **intelligent sparkle** mark.

- A symmetric four-point sparkle is the core shape.
- A violet gradient provides the AI association and primary brand recognition.
- A rounded midnight-blue tile is used where the mark needs a contained background.
- The mark must remain legible as a favicon, sidebar icon, auth-page logo, and homepage brand mark.
- Assets will be local SVG and PNG files without external image dependencies.

### Color And Surface Language

The selected direction is **Midnight Violet**.

- Main background: near-black midnight blue, approximately `#070D19`.
- Elevated surfaces: blue-black layers around `#0D1728` and `#101B2D`.
- Primary violet: approximately `#7C3AED`.
- Highlight violet: approximately `#A78BFA`.
- Primary text: cool white.
- Secondary text: muted slate blue.
- Borders: low-contrast blue-gray.
- Success, warning, and danger colors retain semantic meaning.

Violet is reserved for brand marks, active navigation, focus states, charts, and primary actions. Decorative glow and transparency remain subtle so the interface stays clear rather than theatrical.

Light mode remains supported. It uses cool off-white backgrounds, white surfaces, slate text, restrained violet accents, and the same spacing and component hierarchy.

### Typography And Motion

- Continue using the existing system font stack for performance and broad Chinese-language support.
- Use compact letter spacing and stronger weight for hero and dashboard headings.
- Use the existing monospace stack for API examples, keys, endpoints, and code.
- Motion is limited to short fades, small translations, focus transitions, and restrained hover elevation.
- Respect reduced-motion preferences where existing browser behavior or utilities allow it.

## Page Design

### Public Homepage

The homepage follows the selected **brand narrative** structure, with a developer code example immediately after the hero.

1. Header with sparkle logo, Joycee AI wordmark, documentation link, locale control, theme control, and login/dashboard action.
2. Spacious hero with a short developer label, the main positioning statement, supporting copy, and primary/secondary calls to action.
3. Model/provider strip for Claude, Codex, Gemini, and OpenAI-compatible access. It describes compatibility without promising unsupported model availability.
4. Quick-start code panel using `https://joycee.xyz/v1/...` examples and copy-to-clipboard behavior where the current component patterns make it appropriate.
5. Three concise capability blocks: unified access, stable routing, and transparent usage.
6. Final call to action and a minimal footer with documentation and legal links where configured.

The page remains useful when documentation or registration is disabled through settings. Existing authentication and dashboard routing behavior is preserved.

### Authentication

`AuthLayout` becomes a responsive split layout on larger screens:

- Brand statement and restrained visual treatment on the left.
- Login, registration, password reset, verification, and OAuth forms on the right.
- Mobile layouts collapse to a focused single-column form with a compact brand header.

All existing form validation, CAPTCHA, OAuth providers, registration policies, legal agreement prompts, and error handling remain unchanged.

### User Console

- The sidebar uses the sparkle logo, Joycee AI wordmark, violet active states, and clearer section hierarchy.
- The top bar uses a cleaner translucent surface and retains all existing controls.
- Shared cards, buttons, inputs, tables, dialogs, charts, badges, pagination, and empty states inherit the Midnight Violet theme.
- Existing user dashboard data and workflows remain unchanged.
- API keys, endpoint displays, and usage values receive stronger monospace and contrast treatment where existing structures permit.

### Admin Console

The admin console shares the same application shell and component language as the user console. It remains denser than the public site and prioritizes scanning and operational clarity.

- Admin navigation and personal navigation remain structurally unchanged.
- Tables and filters receive clearer selected, hover, focus, and sticky-header states.
- Operational success, warning, and failure colors remain semantic rather than being replaced by violet.
- No admin metrics are invented; existing values and charts are only restyled.

## Implementation Architecture

### Shared Theme Layer

The primary implementation is a shared theme and layout redesign rather than page-by-page CSS overrides.

- Update the Tailwind `primary`, `dark`, shadow, gradient, and glow tokens.
- Update global component classes in `frontend/src/style.css` for buttons, forms, cards, tables, dialogs, and common states.
- Keep existing utility-class contracts whenever possible so business views inherit the new theme automatically.
- Replace hard-coded teal color values in shared visual layouts and branded decorations.

### Shared Layout Layer

Focus direct structural edits on:

- `frontend/src/views/HomeView.vue`
- `frontend/src/components/layout/AuthLayout.vue`
- `frontend/src/components/layout/AppSidebar.vue`
- `frontend/src/components/layout/AppHeader.vue`
- The application layout or shared shell where needed

Individual business pages should only be edited when a hard-coded legacy style prevents them from matching the shared system.

### Brand Defaults

Update user-facing defaults so a fresh deployment starts as Joycee AI:

- HTML title and favicon.
- Frontend fallback site name and subtitle.
- Backend default `site_name`, `site_subtitle`, public API base URL, and related configurable presentation defaults where they are initialized.
- Setup/default settings that populate a fresh database.
- Public code examples and visible onboarding copy.

Defaults must remain overridable through existing administration settings. Internal compatibility identifiers, updater user-agent values, compliance identifiers, and service names remain `Sub2API` where changing them would increase upstream merge or runtime risk.

### Assets And Documentation

- Add a source SVG logo and derived PNG favicon/logo assets.
- Update the root README title and opening description to identify this repository as the Joycee AI customization based on sub2api.
- Preserve upstream attribution, license, deployment documentation, safety notices, and links.
- Add concise notes describing the default Joycee AI domain and the fact that settings can override it.

## Data Flow And Configuration

The existing public-settings flow remains authoritative:

1. The frontend starts with Joycee AI fallback values.
2. It fetches public settings from the existing backend endpoint.
3. Configured `site_name`, `site_subtitle`, `site_logo`, `api_base_url`, and `doc_url` values override defaults.
4. The document title and favicon react to those settings as they do today.

No new API or persisted frontend configuration is required.

## Error Handling And Accessibility

- Preserve existing toast, inline form, modal, API, and route error behavior.
- Maintain keyboard focus visibility with violet focus rings that meet practical contrast requirements.
- Keep controls accessible through existing labels and semantic elements.
- Provide useful alternative text for the logo and meaningful labels for icon-only controls.
- Verify text and interactive contrast in both light and dark modes.
- Ensure the auth split layout and homepage collapse cleanly on small screens.

## Testing And Verification

Implementation follows test-first behavior for observable brand defaults and routing/title behavior.

Automated checks:

- Add or update tests for document-title fallback to Joycee AI.
- Add tests for public-settings fallback values where existing store/API test seams support them.
- Add focused component tests for key homepage or layout behavior where structural changes introduce testable logic.
- Run the complete frontend unit-test suite.
- Run frontend type checking.
- Run ESLint in check mode.
- Run the production frontend build.
- Run relevant backend tests when backend default settings are changed.

Browser verification:

- Homepage at desktop and mobile widths.
- Login and registration layouts.
- User and admin application shells.
- Light and dark themes.
- Sidebar expanded/collapsed and mobile-open states.
- Locale switching and configured custom logo/site-name fallbacks.
- No browser console errors on the checked routes.

## Deployment Compatibility

The final repository remains deployable through the upstream Docker Compose and source-build paths. DNS and reverse-proxy setup will point `joycee.xyz` at the deployed service. The application will serve both the site and API under the same origin.

The design does not change Nginx/Caddy requirements, API paths, ports, containers, database, Redis, or upgrade mechanics.

## Acceptance Criteria

- A fresh deployment visibly identifies itself as Joycee AI without requiring initial branding edits.
- Homepage, auth pages, user console, and admin console share the Midnight Violet visual system.
- The intelligent sparkle logo appears correctly at large and favicon sizes.
- Public examples use `joycee.xyz` and match existing API route conventions.
- Existing features and administrator branding overrides continue to work.
- Light/dark mode, mobile/desktop layouts, and Chinese/English UI remain usable.
- Frontend tests, type checks, lint checks, and production build pass.
- Any backend default-setting changes pass their relevant tests.
- Internal sub2api compatibility identifiers are preserved unless explicitly documented otherwise.
