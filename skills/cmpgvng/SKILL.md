---
name: cmpgvng
description: Work on the cmpgvng React/Vite photo and video upload application. Use when changing the mobile-responsive upload interface, Google Drive or OneDrive integration, authentication and password gates, gallery sorting and lightbox behavior, upload progress, configuration, tests, or deployment.
---

# Work on cmpgvng

## Project shape

This is a private React/Vite application for uploading and viewing shared
photos and videos. The main application lives under `src/`; older or static
integration modules live under `js/`.

Important areas:

- `src/App.jsx` and `src/main.jsx`: application entry and shell
- `src/components/`: UI components, upload queue, gallery, lightbox, gates
- `src/contexts/`: authentication, upload, and toast state
- `src/hooks/useGooglePicker.js`: Google Picker integration
- `src/lib/api.js`: API and storage integration
- `src/lib/config.js`: client-safe configuration
- `src/*.test.jsx` and component tests: Vitest and Testing Library coverage
- `js/`: legacy/static integration code; change only when the active page uses it

## Commands

Run from the repository root:

```sh
npm run dev
npm run build
npm test
npm test -- --run
```

Use the Vite development server for browser verification. Build before
deployment. Keep tests deterministic and avoid real cloud calls in unit tests.

## Safety and secrets

- Never commit client secrets, refresh tokens, or access tokens.
- Treat browser configuration as public; enforce authorization in the cloud
  provider and application backend, not only in UI code.
- Keep OAuth redirect URIs and scopes explicit.
- Do not weaken the password gate or authentication flow to make tests pass.
- Use mocks for Google, Microsoft, OneDrive, and Drive APIs.
- Avoid logging file contents, tokens, or personally identifying metadata.

## Change workflow

1. Identify whether the behavior is implemented by `src/` or legacy `js/`.
2. Read the relevant component, context, API module, and nearby tests.
3. Make the smallest change that preserves the mobile layout and upload state
   transitions.
4. Add or update a focused test for user-visible behavior.
5. Run the focused test, then `npm test -- --run` and `npm run build`.
6. For upload or authentication changes, manually verify success, cancellation,
   failure, expired-session, and mobile-width states.

## UI conventions

Preserve drag-and-drop and file-picker access, visible progress, keyboard
accessibility, touch-friendly controls, and the existing dark/mobile visual
language. Keep asynchronous errors visible through the toast or component
status UI rather than silently swallowing them.
