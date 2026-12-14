# @corsair-dev/breeze

Breeze plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/breeze
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `cards.create` | `breeze.api.cards.create` | `write` | Create a Breeze card |
| `cards.delete` | `breeze.api.cards.delete` | `destructive` | Delete a Breeze card |
| `cards.get` | `breeze.api.cards.get` | `read` | Get a Breeze card |
| `cards.list` | `breeze.api.cards.list` | `read` | List cards on a project |
| `cards.move` | `breeze.api.cards.move` | `write` | Move a Breeze card |
| `lists.create` | `breeze.api.lists.create` | `write` | Create a list on a project |
| `projects.addPeople` | `breeze.api.projects.addPeople` | `write` | Invite people to a project |
| `projects.archive` | `breeze.api.projects.archive` | `write` | Archive a Breeze project |
| `projects.create` | `breeze.api.projects.create` | `write` | Create a Breeze project |
| `projects.delete` | `breeze.api.projects.delete` | `destructive` | Delete a Breeze project |
| `projects.get` | `breeze.api.projects.get` | `read` | Get a Breeze project |
| `projects.list` | `breeze.api.projects.list` | `read` | List Breeze projects |
| `projects.people` | `breeze.api.projects.people` | `read` | List people on a project |
| `projects.removePerson` | `breeze.api.projects.removePerson` | `destructive` | Remove a person from a project |
| `workspaces.create` | `breeze.api.workspaces.create` | `write` | Create a Breeze workspace |
| `workspaces.delete` | `breeze.api.workspaces.delete` | `destructive` | Delete a Breeze workspace |
| `workspaces.get` | `breeze.api.workspaces.get` | `read` | Get a Breeze workspace |
| `workspaces.list` | `breeze.api.workspaces.list` | `read` | List Breeze workspaces |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/breeze

## License

Apache-2.0
