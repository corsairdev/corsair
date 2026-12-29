# @corsair-dev/workflowy

Read and change a Workflowy outline: list, add, edit, move, complete, mirror and delete bullets.

## Install

```bash
pnpm add @corsair-dev/workflowy
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `nodes.complete` | `workflowy.api.nodes.complete` | `write` | Mark a bullet as completed. For a mirror, the original is completed. |
| `nodes.create` | `workflowy.api.nodes.create` | `write` | Add a bullet. An empty line in the name starts a child bullet under the first one. Markdown works: **bold**, [text](address), # heading, - [ ] to-do, [2027-01-15] for a date. A calendar day is made if it is not there yet. If the place is shared, everyone it is shared with sees it. |
| `nodes.delete` | `workflowy.api.nodes.delete` | `destructive` | Permanently delete a bullet with everything under it. This cannot be undone. If it is a mirror, the original stays. It is refused as long as it, or any bullet under it, still has mirrors: delete those first. |
| `nodes.deleteMirror` | `workflowy.api.nodes.deleteMirror` | `destructive` | Remove a mirror. The original bullet stays. |
| `nodes.export` | `workflowy.api.nodes.export` | `read` | Read every bullet of the outline as one flat list. parent_id and priority give the tree. The reply can be very large, and Workflowy allows this once a minute. |
| `nodes.get` | `workflowy.api.nodes.get` | `read` | Read one bullet with its note and state. The ID can also be a word such as today, or a date. |
| `nodes.list` | `workflowy.api.nodes.list` | `read` | List the bullets directly under a node, or at the top level. They come in no order: sort them by priority. A date without a node yet gives "not found". A mirror can contain itself, so skip IDs you have already read. |
| `nodes.mirror` | `workflowy.api.nodes.mirror` | `write` | Put a live copy of a bullet in another place. Editing one changes all of them. If the new place is shared, everyone it is shared with sees the bullet and all that is under it. |
| `nodes.move` | `workflowy.api.nodes.move` | `write` | Move a bullet with everything under it. Without position it goes to the top. It cannot go under itself, and under a mirror it goes under the original. If the new place is shared, everyone it is shared with sees the bullet and all that is under it. |
| `nodes.uncomplete` | `workflowy.api.nodes.uncomplete` | `write` | Mark a completed bullet as open again. |
| `nodes.update` | `workflowy.api.nodes.update` | `write` | Change the text, note or layout of a bullet. What you leave out stays, and new text replaces the old. The name takes HTML: <b>, <i>, <s>, <code> and <a>. A change to a mirror changes the original and every other mirror. |
| `targets.list` | `workflowy.api.targets.list` | `read` | List the shortcuts of the account, and built-in places such as the inbox. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/workflowy

## License

Apache-2.0
