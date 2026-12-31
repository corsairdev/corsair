# Plugin PR Rules

These rules apply to every PR that adds or changes an integration plugin
(any `packages/<plugin>/` except `corsair`, `cli`, `mcp`, `studio`, `ui`, `app`).
They are enforced by Greptile (`greptile.json`), the deterministic gate job in
`pr-checks.yml`, and the review bot. Human review is the last step; nothing
merges automatically.

## R1 — Scope confinement

A plugin PR may only touch:

- `packages/<plugin>/**` (exactly one plugin per PR)
- the registration edit in `packages/corsair/core/constants.ts`
- `pnpm-lock.yaml`
- `docs/plugins/<plugin>/**` (generated docs for that same plugin)
- `docs/docs.json` (Mintlify nav; `generate:docs` updates this)

Anything else fails the gate. Use `pnpm generate:plugin` to scaffold — it
produces exactly this footprint. Docs for a *different* plugin are still out
of scope.

PRs that only touch `packages/<plugin>/plugin-docs.yaml` and/or
`docs/plugins/<plugin>/**` (and `docs/docs.json` if generate rewrote nav)
are docs PRs: the plugin gate is skipped (no demo video / R2–R4), and CI
uses the documentation skip-heavy lane.

### Team multi-plugin PRs

A change that has to touch several existing plugins at once (risk levels, version bumps, one fix applied to many plugins) can go in one PR when a team member opens it and adds the `multi-plugin` label. The gate accepts it only when both hold: the label is set and the PR author is an org owner, member or collaborator. Contributors can't add labels to their own PRs.

With the label, R1 still checks that every file sits inside the touched plugins' `packages/<plugin>/**` and `docs/plugins/<plugin>/**`, the registry in `constants.ts`, `pnpm-lock.yaml` or `docs/docs.json`. A brand-new plugin package still needs its own PR. R2 applies to every touched plugin (each needs its own `*.test.ts`); R3–R4 don't apply. CI builds and tests every touched package as usual.

The gate reads labels when it runs, so after adding the label to an open PR, use "Re-run failed jobs" on the Plugin PR Gate.

No PR needs a version bump: every merge releases the packages it changed as the next patch (see Versions and Releases in CONTRIBUTING.md).

## R2 — Tests required

At least one `*.test.ts` inside `packages/<plugin>/` (see `packages/slack/`
for `api.test.ts` + `integration.test.ts` examples), with real assertions —
zero `expect()`/`assert()` calls fails the gate; fewer than 5 is flagged.
Every implemented endpoint should have a corresponding test. CI tests must
pass.

## R3 — PR description

Every checklist box in the PR template ticked. Description section filled in
with real content (not the template placeholder comments) that states exactly
what was built — reviewers check the implementation against this. Link the
issue or claim (`Fixes #…`) if one exists.

## R4 — Working proof (required before human merge)

A demo video or recording showing the integration working, in the
"Screenshots / Demos" section. Neither CI nor review bots can call the real
third-party API — the video is that verification.

## R5 — No boilerplate residue

No placeholder base URLs, no commented-out auth headers, no leftover
`endpoints/example.ts`, no TODO stubs left from the generator.

## R6 — Hard prohibitions

No `eval`, no `new Function()`, no execution of dynamically-generated code.
No hardcoded secrets, tokens, or API keys anywhere. Bots never edit outside
the PR's plugin scope. Nothing is ever auto-merged.

## R7 — Production quality

- Inputs and outputs validated with zod schemas on every endpoint.
- Errors routed through the plugin's `error-handlers.ts`, including
  rate-limit (429) handling.
- List endpoints support pagination when the provider API offers it.
- No `any` on exported/public surfaces.
- Follow the structure `pnpm generate:plugin` produces; `validate:plugins`
  must pass.

## R8 — Conventions

Each of these came up as a review finding on five or more plugin PRs. R7 still applies; these add what it doesn't say.

- **Credentials.** Endpoints and the client use `ctx.key`, the key the binder resolved after hooks and the per-tenant lookup, never `options.key` or `ctx.options`.
- **Connect form.** `plugin-docs.yaml` has a `connect:` block (settings in `scripts/plugin-connect.ts`): every field a call is refused without is `required`, and `check` names a free read that needs the key, so a wrong key is refused when it is pasted. With no free read, name the cheapest one with `paid: true`: a form says it uses the person's credits and makes it once, when the key is saved. Don't use a lookup of an id that isn't the account's: some apps answer a good key with 401 there. `pnpm check:connect <plugin>` runs the plugin with each field empty and says what is missing; CI runs it on the plugins a PR changes. Forms built on the catalog, Hub's included, read this block.
- **Works without a key.** A plugin whose data is all public declares no auth type and sets `credentialFree: true` in `plugin-docs.yaml` (`arxiv`, `gbif`), or its docs still describe a key. When a key only adds something, say so in the `connect:` block: `needed_for` on the key says what it adds, `needs_key` lists every operation that needs it, by name or group (`editing.*`), and `without_key` is one of two:
  - `ready`: the public data is what people come for (`wikipedia`, `npm`), so the app is added without showing a form.
  - `choice`: people also come for their own things (`zotero`, `kalshi`), or the free limit is counted per IP address, which hosted users share (`openfda`). The form is shown and can be passed.

  With `without_key` set, `pnpm check:connect <plugin>` runs every operation with nothing stored and compares the result with `needs_key`. It sends nothing, so it can't see a service answer 401. Run each read for real without a key once, and take writes from the service's documentation. Where the service says a key is missing (a 401 or its own words, not a 404 or 429), make the plugin stop first with `AuthMissingError`, then list the operation in `needs_key`. An operation that needs the key only for some input, such as a private repository, stops only for that input and stays off the list: use a public input as its example and name the other one under `apiNotes`. The docs mark each operation as key needed or not needed from that list.
- **A sign-in and a key that reach different APIs.** When an account that signed in can't run the operations a key runs (`garmin`), list what it does run in `sign_in_runs` of the `connect:` block, by name or group (`summaries.*`). Agents are then offered only the operations that work for the account they have.
- **Errors.** Let core's `ApiError` through unchanged. Its `status` and `retryAfter` are what the 429 handler matches and what core reads to refresh an OAuth token after a 401; a wrapper error hides both. The one exception: a plugin may rebuild the `ApiError` to strip request data the provider echoes back in its error body (a key, a token, a customer's details), keeping the same `status` and `retryAfter`.
- **Retries.** Core's `request()` already retries a 429 three times, honouring `Retry-After`, so a plugin's 429 handler returns `maxRetries: 0` rather than retrying again. Where a plugin does retry a 429 itself, any method is fine (the provider refused the request before running it), except a 429 that reports an exhausted daily or monthly quota. A 5xx or a network error is retried only for reads and operations marked `replayable`, because a write may already have landed.
- **Response schemas.** Build them from the provider's documented response, documented nulls and empty arrays included. Don't replace a malformed response with a default value or a made-up success.
- **Risk levels.** An operation that sends a message, buys something, starts a paid generation job, or can't be undone is `destructive`. A metered read stays `read`: a lookup, search or scrape whose only cost is a call against the account's quota or prepaid credits (an enrichment lookup, a SERP query, a scrape).
- **Secrets and personal data.** Keep keys, tokens, email addresses, exact coordinates and customer data out of error messages, log lines and event payloads.
- **Webhook contract.** A plugin that adds webhooks exports a `webhookContract` on the plugin object: `verify(request, secret)`, `eventName(request)` and, where the vendor has one, `handshake`. Hub runs it on every delivery, and refuses the deliveries of a plugin without one. `pnpm check:webhooks <plugin>` sends it forged deliveries, and a test has to show it accepting a real one. `packages/polar/webhooks/index.ts` is an example.
- **Live tests.** `api.test.ts` skips when its credentials are missing, and prints the skip warning from that same check.

## R9 — Decided already (not findings)

Review bots have raised these on many plugin PRs. They are settled, so a plugin PR doesn't change them:

- Retrying a write after a 429 (see R8, Retries), except a 429 that reports an exhausted daily or monthly quota. Only 5xx and network retries need `replayable`.
- Optional or nullish response fields. They keep reads working when a provider adds or drops a field.
- A live suite that skips with a warning when its key is missing.
- Generator-wide output in the generated `docs/plugins/<plugin>/**` pages: type strings that show string literals without quotes or `z.unknown()` as `any`, the shared setup text, and the shared example snippets. They come from the generator, and a fix there changes every page at once. Wrong content that comes from the plugin itself (its `plugin-docs.yaml`, descriptions, schemas) is still a finding.
- The `corsair` peer range `>=0.1.0` in a plugin's `package.json`, which the release tooling owns.
- Risk levels set per input rather than per operation.
- A metered read (a lookup, search or scrape that only spends quota or prepaid credits) marked `read`. See R8, Risk levels.
- On a plugin PR, checks that belong to core and apply to every plugin: the encryption-key (`kek`) check when `encryptDataAtRest` is on, the order of core's root `DEFAULT` error handler, and redaction of approval arguments. A PR that changes `packages/corsair` itself is reviewed on them as usual.

## R10 — Deprecating a plugin

When another plugin covers everything a plugin does (cloudflareapikey → cloudflare), deprecate the old one. Don't delete it: people have connections and code on it.

Release the replacement first. Then, in one PR scoped to the old plugin:

- `packages/<plugin>/plugin-docs.yaml`: `deprecated: true`, `replacedBy: <replacement plugin id>`, `(deprecated)` after the `displayName`, and a `description` that starts "Deprecated: use …".
- `package.json`: the same opening in `description`, and `deprecated` in `keywords`.
- `index.ts`: a `@deprecated` JSDoc tag on the plugin factory that names the replacement, so editors strike it through.
- `plugin-docs.yaml` `overviewNote`: a table mapping each operation to its new name, and the input or output shapes that change. Then run `pnpm generate:docs -- --plugin=<plugin>`: the generator opens the overview page with a warning that links `replacedBy` and puts the note under the intro. Don't edit `overview.mdx` by hand; the next regeneration overwrites it.
- A test that maps every operation to one in the replacement and checks that the plugin id is unchanged (see `packages/cloudflareapikey/deprecation.test.ts`).

When the vendor's service has shut down, also set `shutDownOn: 'YYYY-MM-DD'` in `plugin-docs.yaml` before you run `generate:docs`. Use it only once the date has passed. The docs warning and the npm message then say that calls fail, instead of that connections keep working. If the plugin was already deprecated, update the `description` in its `package.json` in the same PR: the deploy job that writes the npm message starts only when a `package.json` changes. `replacedBy` names the closest plugin even if it doesn't cover everything; the `overviewNote` table and the test say which operations have no replacement.

Keep the plugin id, its auth types and its operations as they are, so existing connections keep working.

After merge, these happen on their own:

- The catalog copies `deprecated` and `replacedBy` onto the plugin's entry.
- Hub leaves the plugin out of search, app pickers and agents' `list_integrations`, but keeps it for projects that already have it.
- The deploy job marks the npm package deprecated with a message that names the replacement (`scripts/deprecate-packages.mjs`).

Never unpublish the npm package or remove the plugin id while any Hub connection uses it. Once it has had no connections for 90 days, a later PR may take it out of the catalog and docs and redirect its corsair.dev integration page (301) to the replacement's. The npm package stays published and marked deprecated.
