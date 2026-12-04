# @corsair-dev/magicpatterns

Magic Patterns plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/magicpatterns
```

## How it is built

Magic Patterns' API is its hosted MCP server (`https://mcp.magicpatterns.com/mcp`).
Each of the 47 operations is one MCP tool, called with an `mp_` API key
(Magic Patterns > Settings > API Keys) as a bearer token. The server keeps
sessions, so every operation opens one: `initialize` (the reply's
`mcp-session-id` header names the session), `notifications/initialized`, then
the `tools/call`. Replies arrive as a short SSE stream. All three requests go
through core's `request()`, so its 429 retries apply.

- `magicpatterns-manifest.json` is the server's `tools/list` (fetched 2026-12-04):
  each tool's Corsair name, MCP name, its input JSON Schema, and its output
  schema or the text result below.
- `endpoints/operation-types.ts` and `endpoints/catalog.ts` are generated from
  the same list: input and output types, the endpoint tree, risk levels and
  descriptions.
- Zod schemas are built from the manifest on first use, one operation at a
  time (`endpoints/json-schema.ts`), so loading the plugin stays cheap.

Inputs follow the tool input schemas (required fields, enums, limits). The
`legacy.*` tools publish output schemas, and their results are the tool's
`structuredContent` (every field may be missing or `null`, unknown fields pass
through). The other tools answer in text, returned as `{ text, images }`:
`text` is Magic Patterns' reply, with links to the project, files and
pictures, and `images` lists the pictures it attached by type and size. The
picture bytes (about 100 KB of base64 per preview) are left out; the same
picture is at the CDN URL in the text. A tool error (`isError`) throws
`MagicpatternsAPIError` with Magic Patterns' text, such as `Project not
found.`; a bad key fails as `Authentication failed. Please log in again.`

Every call sends `x-mp-agent-name: corsair`, so changes show on the canvas as
made by Corsair. Pass the same `conversation` name on every call of one task:
Magic Patterns uses it to tell one agent's writes from another's.

Risk levels: reads are `read`. Creating projects and OS files, writing,
editing and copying files, setting status and the legacy write tools are
`write`. `destructive`: deletes, `files.runCommand` (any shell command),
`legacy.publishDesignSystem` (publishes an immutable version), work that
spends credits (`magicos.ask`, `images.generate`,
`legacy.createDesign`, `legacy.createSlideDeck`, `legacy.sendPrompt`), and
`feedback.send`, which sends a message to the Magic Patterns team.

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `designs.grep` | `magicpatterns.api.designs.grep` | `read` | Search the files of another Magic Patterns design |
| `designs.preview` | `magicpatterns.api.designs.preview` | `read` | Take a live screenshot or short GIF of a design as it is on the canvas |
| `designs.read` | `magicpatterns.api.designs.read` | `read` | Get the file list and entry preview of another Magic Patterns design |
| `designs.readFiles` | `magicpatterns.api.designs.readFiles` | `read` | Read files from another Magic Patterns design |
| `feedback.send` | `magicpatterns.api.feedback.send` | `destructive` | Send feedback to the Magic Patterns team |
| `files.copy` | `magicpatterns.api.files.copy` | `write` | Copy files byte for byte inside a project |
| `files.delete` | `magicpatterns.api.files.delete` | `destructive` | Delete one file inside an OS file |
| `files.edit` | `magicpatterns.api.files.edit` | `write` | Replace exact text in a file in a project |
| `files.glob` | `magicpatterns.api.files.glob` | `read` | Find files in an OS file by glob pattern |
| `files.grep` | `magicpatterns.api.files.grep` | `read` | Search file contents in a project with a regex |
| `files.list` | `magicpatterns.api.files.list` | `read` | List a project's OS files, or the files inside one OS file |
| `files.read` | `magicpatterns.api.files.read` | `read` | Read a file in a project, with line numbers |
| `files.runCommand` | `magicpatterns.api.files.runCommand` | `destructive` | Run a shell command in a project's workspace |
| `files.write` | `magicpatterns.api.files.write` | `write` | Create or overwrite a file in a project |
| `images.generate` | `magicpatterns.api.images.generate` | `destructive` | Generate up to 5 images from a description and get CDN URLs |
| `legacy.createArtifact` | `magicpatterns.api.legacy.createArtifact` | `write` | Create a working branch (artifact) of a legacy design |
| `legacy.createDesign` | `magicpatterns.api.legacy.createDesign` | `destructive` | Create a legacy editor design, optionally generating it from a prompt |
| `legacy.createDesignSystem` | `magicpatterns.api.legacy.createDesignSystem` | `write` | Create a legacy design system |
| `legacy.createSlideDeck` | `magicpatterns.api.legacy.createSlideDeck` | `destructive` | Generate a legacy slide deck from a prompt |
| `legacy.getArtifact` | `magicpatterns.api.legacy.getArtifact` | `read` | Get a legacy design's active artifact and its files |
| `legacy.getDesignStatus` | `magicpatterns.api.legacy.getDesignStatus` | `read` | Get a legacy design's generation status and active artifact |
| `legacy.getDesignSystem` | `magicpatterns.api.legacy.getDesignSystem` | `read` | Get a legacy design system and its files |
| `legacy.getEditorIdFromUrl` | `magicpatterns.api.legacy.getEditorIdFromUrl` | `read` | Resolve a legacy Magic Patterns URL to its editor id |
| `legacy.getInspirationDocument` | `magicpatterns.api.legacy.getInspirationDocument` | `read` | Read an existing legacy inspiration document |
| `legacy.listDesignSystems` | `magicpatterns.api.legacy.listDesignSystems` | `read` | List the design systems available to legacy editor designs |
| `legacy.listVersionHistory` | `magicpatterns.api.legacy.listVersionHistory` | `read` | List the version history of a legacy design |
| `legacy.publishArtifact` | `magicpatterns.api.legacy.publishArtifact` | `write` | Compile a legacy artifact and make it the design's active version |
| `legacy.publishDesignSystem` | `magicpatterns.api.legacy.publishDesignSystem` | `destructive` | Publish a legacy design system as a new immutable version |
| `legacy.readArtifactFiles` | `magicpatterns.api.legacy.readArtifactFiles` | `read` | Read source files from a legacy design artifact |
| `legacy.readDesignSystemFiles` | `magicpatterns.api.legacy.readDesignSystemFiles` | `read` | Read source files from a legacy design system |
| `legacy.readMessageHistory` | `magicpatterns.api.legacy.readMessageHistory` | `read` | Read recent chat messages of a legacy design |
| `legacy.sendPrompt` | `magicpatterns.api.legacy.sendPrompt` | `destructive` | Send a prompt to the AI on a legacy design |
| `legacy.writeArtifactFiles` | `magicpatterns.api.legacy.writeArtifactFiles` | `write` | Write source files to a legacy design artifact |
| `legacy.writeDesignSystemFiles` | `magicpatterns.api.legacy.writeDesignSystemFiles` | `write` | Write source files to a legacy design system |
| `magicos.ask` | `magicpatterns.api.magicos.ask` | `destructive` | Send a prompt to MagicOS, the project's own design agent (spends credits) |
| `magicos.listThreads` | `magicpatterns.api.magicos.listThreads` | `read` | List MagicOS threads in a project and follow their progress |
| `osFiles.create` | `magicpatterns.api.osFiles.create` | `write` | Add a prototype, frame, canvas, slide, document, image or note to a project canvas |
| `osFiles.delete` | `magicpatterns.api.osFiles.delete` | `destructive` | Remove a whole OS file and its placements from a project canvas |
| `projects.check` | `magicpatterns.api.projects.check` | `read` | Type-check and build a project's designs and report what is broken |
| `projects.create` | `magicpatterns.api.projects.create` | `write` | Create a new, empty MagicOS project |
| `projects.done` | `magicpatterns.api.projects.done` | `write` | Mark the current request finished and get links and pictures of the changed designs |
| `projects.guide` | `magicpatterns.api.projects.guide` | `read` | Read a project's workflow and conventions before creating or writing in it |
| `projects.importClaudeDesign` | `magicpatterns.api.projects.importClaudeDesign` | `write` | Import a Claude Design HTML bundle from a public URL as a new prototype |
| `projects.list` | `magicpatterns.api.projects.list` | `read` | List the MagicOS projects you can reach, with their ids and your access |
| `projects.setStatus` | `magicpatterns.api.projects.setStatus` | `write` | Show the people watching a project what the agent is working on |
| `threads.read` | `magicpatterns.api.threads.read` | `read` | Read the messages and actions in one project thread |
| `threads.search` | `magicpatterns.api.threads.search` | `read` | Search a project's past conversation threads |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/magicpatterns

## License

Apache-2.0
