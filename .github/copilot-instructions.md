# J.Tech Portfolio Agent Instructions

These instructions apply to coding agents working on this website. Follow the user's request and the active environment's available tools; do not assume a particular model, vendor-specific skill, shell, or browser automation package.

## Project and stack

- This is a static, multi-file HTML/CSS/JavaScript website. It uses Bootstrap 4, jQuery, Isotope, and Magnific Popup; there is no React, Tailwind, TypeScript, npm build, or PHP application runtime.
- Keep the existing stack and file organization. Do not migrate frameworks, add dependencies, or collapse the site into a single HTML file unless the user asks.
- `index.html` is the static-host entry point. Keep it synchronized with `home.html`, which is the corresponding source page.
- Prefer existing assets under `img/`, `fonts/`, and `icons/`. Use the site's existing palette and local Joan and Roboto fonts.

## Editing and design

- Before editing, inspect the relevant HTML, CSS, JavaScript, assets, and current Git status. Preserve unrelated staged, unstaged, and untracked work.
- Keep changes focused. Preserve existing sections, copy, destinations, and interactions unless the user requests changes.
- Follow supplied visual references closely. Otherwise, make responsive changes consistent with the site's assets and established design; do not invent placeholder content when real assets exist.
- Use semantic HTML and accessible names. Interactive elements need keyboard support and visible focus states. Respect `prefers-reduced-motion` and avoid `transition: all`.
- Check responsive layouts at narrow and desktop widths; prevent horizontal overflow.

## Workflow, tools, and integrations

- Inspect existing project files and available tools before adding scripts, dependencies, services, or workflow documentation. Prefer existing, repeatable checks; add tooling only when the task needs it.
- If a check or operation fails, inspect the actual error, address the cause, and rerun the relevant check. Report unresolved failures explicitly; do not hide them behind a success-shaped fallback.
- This project has no WAT framework or Trigger.dev automation. Do not introduce their folders, task patterns, MCP deployment steps, schedules, or TypeScript runtime for ordinary website work.
- Before implementing a new external integration, clarify its data source and destination, authentication needs, trigger or frequency, expected success, and failure cases. Check current official documentation and relevant pricing or rate limits when the integration depends on them.
- Do not make paid API calls or cause production-side effects without the user's explicit approval.

## Secrets and security

- Anything shipped in HTML, CSS, or browser JavaScript is public. Never put API keys, passwords, tokens, or other secrets there or log their values.
- If a requested feature needs server-side credentials, explain that requirement before implementation. Keep secrets in server-side environment configuration, ensure local secret files are ignored by Git, and never commit or expose them.

## Preview and verification

- Use a localhost URL for previews, not `file://`. Reuse an existing server when available. Otherwise, from the project directory run:
  `python3 -m http.server 8765 --bind 127.0.0.1`
- Use browser/screenshot tools available in the active environment when visual inspection is useful. Do not assume Puppeteer, a saved-screenshot script, or a particular operating system path is installed.
- After JavaScript changes, run `node --check js/main.js`. After HTML changes, parse both `index.html` and `home.html` and confirm they remain synchronized. Run `git diff --check` on the relevant changes.
- For affected behavior, verify the existing navigation and Bootstrap menu, project filters, image gallery, sticky navigation, hero accent controls, and contact/external links as appropriate.
- Use the smallest relevant checks. Do not add a build system or test dependency for this static site.

## Publishing boundaries

- A static host serves the site's HTML, CSS, images, and browser-side JavaScript; PHP is only needed if the site adds server-side behavior.
- Do not remove or add a server-side entry point, push changes to the original remote, or deploy to production without the user's explicit direction.
- Before a release, confirm the intended hosting target and entry point, review the complete staged diff, and verify a local or staging preview.
