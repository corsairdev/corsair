# @corsair-dev/heyzine

Convert documents to flipbooks and manage flipbooks, bookshelves, and access.

## Install

```bash
pnpm add @corsair-dev/heyzine
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `access.configure` | `heyzine.api.access.configure` | `destructive` | Configure the password protection. |
| `access.grant` | `heyzine.api.access.grant` | `destructive` | Add user access. |
| `access.revoke` | `heyzine.api.access.revoke` | `destructive` | Remove user access. |
| `bookshelves.addFlipbook` | `heyzine.api.bookshelves.addFlipbook` | `write` | Add flipbook to bookshelf. |
| `bookshelves.list` | `heyzine.api.bookshelves.list` | `read` | List bookshelves. |
| `bookshelves.listFlipbooks` | `heyzine.api.bookshelves.listFlipbooks` | `read` | List flipbooks in a bookshelf. |
| `bookshelves.removeFlipbook` | `heyzine.api.bookshelves.removeFlipbook` | `destructive` | Remove flipbook from bookshelf. |
| `bookshelves.updateSocial` | `heyzine.api.bookshelves.updateSocial` | `write` | Set social metadata for a bookshelf. |
| `embeds.get` | `heyzine.api.embeds.get` | `read` | Get the public oEmbed metadata for a Heyzine flipbook. |
| `flipbooks.convert` | `heyzine.api.flipbooks.convert` | `destructive` | Convert a PDF, DOCX, or PPTX from a direct URL and return after conversion finishes. |
| `flipbooks.convertAsync` | `heyzine.api.flipbooks.convertAsync` | `destructive` | Convert a PDF, DOCX, or PPTX from a direct URL and return its current processing state. |
| `flipbooks.delete` | `heyzine.api.flipbooks.delete` | `destructive` | Delete flipbook. |
| `flipbooks.get` | `heyzine.api.flipbooks.get` | `read` | Get flipbook details. |
| `flipbooks.list` | `heyzine.api.flipbooks.list` | `read` | List flipbooks. |
| `flipbooks.setPublished` | `heyzine.api.flipbooks.setPublished` | `destructive` | Publish or unpublish flipbook. |
| `flipbooks.updateDesign` | `heyzine.api.flipbooks.updateDesign` | `write` | Update flipbook design. |
| `flipbooks.updateSocial` | `heyzine.api.flipbooks.updateSocial` | `write` | Set social metadata for a flipbook. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/heyzine

## License

Apache-2.0
