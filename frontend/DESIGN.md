# Memora AI frontend design

The interface uses a warm notebook aesthetic: paper surfaces, Lora headings, DM Sans controls, brown actions, and restrained terracotta accents. Fonts are bundled locally through Fontsource.

## Tokens and styling

- Canvas: `#FAF9F6`; surface: `#FFFFFF`; muted surface: `#F0EEE9`.
- Ink: `#1C1C1A`; secondary text: `#6B6862`.
- Primary: `#382A20`; decorative accent: `#C65D3B`; readable accent text: `#A64A2D`.
- Borders: `#E5E1DA`; keyboard focus: `#A64A2D`.
- `src/styles/globals.css` contains semantic variables, Tailwind mappings, base typography, and shared controls.
- `src/styles/workspace.css` contains chat, sidebar, voice, and memory component styling.
- `src/styles/editorial.css` contains responsive page layouts and notebook refinements.
- CSS resets belong in the base layer so Tailwind utility spacing can override them.
- Hover states retain dark text on pale surfaces. Memory cards use the same pale background for hover and focus-within.
- Reduced-motion preferences disable decorative movement.

## Component organization

- `components/ui`: JavaScript shadcn-style Button and Radix Dialog primitives.
- `components/common`: shared branding, Lucide icon aliases, markdown renderer.
- `features/chat/components`: sidebar, message feed/composer, inline errors.
- `features/chat/hooks`: workspace state/API orchestration and browser speech input.
- `features/memories/components`: profile and saved-memory dialog.
- `pages`: landing, authentication, dashboard composition, privacy policy.
- `services`: existing Axios contracts and error handling, unchanged.

Vite and React state-based navigation are retained. The existing session key, cookie authentication, API URLs, payloads, and response handling are unchanged. No router migration, AI pipeline change, or backend modification is required.

## Verification

Run `npm run lint` and `npm run build` in `frontend`. `npm audit` checks the dependency tree.

Browser checks cover responsive landing/navigation, authentication entry and signup controls, and privacy return navigation. The chat workspace was visually inspected with existing history. Full authenticated send/rename/delete, speech permissions, and memory deletion require a signed-in test session; these operations should not be exercised against a user's saved data as part of a visual check.
