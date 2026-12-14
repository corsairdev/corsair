# @corsair-dev/favro

Manage Favro boards, cards, tasks, and project activity.

## Install

```bash
pnpm add @corsair-dev/favro
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `activities.list` | `favro.api.activities.list` | `read` | This endpoint retrieves a paginated list of all activities of card to the user making the request. Use the returned requestId and backendIdentifier with page to continue. |
| `cards.create` | `favro.api.cards.create` | `destructive` | This endpoint creates a new card. |
| `cards.delete` | `favro.api.cards.delete` | `destructive` | This endpoint deletes a specific card. |
| `cards.get` | `favro.api.cards.get` | `read` | This endpoint retrieves a specific card. |
| `cards.list` | `favro.api.cards.list` | `read` | This endpoint retrieves a paginated list of all cards shared to the user making the request. Use the returned requestId and backendIdentifier with page to continue. |
| `cards.update` | `favro.api.cards.update` | `destructive` | This endpoint updates an existing card. It can also be used to commit a card to another widget by specifying widgetCommonId. See the request parameters for more information. |
| `collections.create` | `favro.api.collections.create` | `destructive` | This endpoint creates a new collection. |
| `collections.delete` | `favro.api.collections.delete` | `destructive` | This endpoint deletes a specific collection. |
| `collections.get` | `favro.api.collections.get` | `read` | This endpoint retrieves a specific collection. |
| `collections.list` | `favro.api.collections.list` | `read` | This endpoint retrieves a paginated list of all collections shared to the user making the request. Use the returned requestId and backendIdentifier with page to continue. |
| `collections.update` | `favro.api.collections.update` | `destructive` | This endpoint updates an existing collection. |
| `columns.create` | `favro.api.columns.create` | `destructive` | This endpoint creates a new column. Columns can only be created on board widgets. |
| `columns.delete` | `favro.api.columns.delete` | `destructive` | This endpoint deletes a specific column. Deleting a column will also delete any cards that exist within that column. |
| `columns.get` | `favro.api.columns.get` | `read` | This endpoint retrieves a specific column. |
| `columns.list` | `favro.api.columns.list` | `read` | This endpoint retrieves a paginated list of all columns that exist on the specified widget. Use the returned requestId and backendIdentifier with page to continue. |
| `columns.update` | `favro.api.columns.update` | `destructive` | This endpoint updates an existing column. |
| `comments.create` | `favro.api.comments.create` | `destructive` | This endpoint creates a new comment on a card. |
| `comments.delete` | `favro.api.comments.delete` | `destructive` | This endpoint deletes a specific comment. |
| `comments.get` | `favro.api.comments.get` | `read` | This endpoint retrieves a specific comment. |
| `comments.list` | `favro.api.comments.list` | `read` | This endpoint retrieves a paginated list of all comments that match the specified parameters. Use the returned requestId and backendIdentifier with page to continue. |
| `comments.update` | `favro.api.comments.update` | `destructive` | This endpoint updates an existing comment. |
| `customFields.get` | `favro.api.customFields.get` | `read` | This endpoint retrieves a specific custom field. |
| `customFields.list` | `favro.api.customFields.list` | `read` | This endpoint retrieves a paginated list of all custom fields that match the specified parameters. Use the returned requestId and backendIdentifier with page to continue. |
| `dependencies.add` | `favro.api.dependencies.add` | `destructive` | This endpoint adds new dependencies to a card. |
| `dependencies.clear` | `favro.api.dependencies.clear` | `destructive` | This endpoint deletes all the dependencies of a card. |
| `dependencies.list` | `favro.api.dependencies.list` | `read` | This endpoint retrieves all the dependencies of a card. |
| `dependencies.remove` | `favro.api.dependencies.remove` | `destructive` | This endpoint deletes a concrete card dependency. |
| `dependencies.replace` | `favro.api.dependencies.replace` | `destructive` | This endpoint removes all previous dependencies and sets the new dependencies to a card. |
| `dependencies.update` | `favro.api.dependencies.update` | `destructive` | This endpoint updates a specific dependency of a card |
| `groups.create` | `favro.api.groups.create` | `destructive` | This endpoint creates a new group. |
| `groups.delete` | `favro.api.groups.delete` | `destructive` | This endpoint deletes a specific group. |
| `groups.get` | `favro.api.groups.get` | `read` | This endpoint retrieves a specific group. |
| `groups.list` | `favro.api.groups.list` | `read` | This endpoint retrieves a paginated list of all groups that exist on organization. Use the returned requestId and backendIdentifier with page to continue. |
| `groups.update` | `favro.api.groups.update` | `destructive` | This endpoint updates an existing group. |
| `organizations.create` | `favro.api.organizations.create` | `destructive` | This endpoint creates a new organization. |
| `organizations.get` | `favro.api.organizations.get` | `read` | This endpoint retrieves a specific organization. |
| `organizations.list` | `favro.api.organizations.list` | `read` | This endpoint retrieves a paginated list of all organizations shared to the user making the request. Use the returned requestId and backendIdentifier with page to continue. |
| `organizations.update` | `favro.api.organizations.update` | `destructive` | This endpoint updates an existing organization. |
| `tags.create` | `favro.api.tags.create` | `destructive` | Create an organization tag that can be assigned to cards. |
| `tags.delete` | `favro.api.tags.delete` | `destructive` | This endpoint deletes a specific tag. |
| `tags.get` | `favro.api.tags.get` | `read` | This endpoint retrieves a specific tag. |
| `tags.list` | `favro.api.tags.list` | `read` | This endpoint retrieves a paginated list of all tags that match the specified parameters. Use the returned requestId and backendIdentifier with page to continue. |
| `tags.update` | `favro.api.tags.update` | `destructive` | This endpoint updates an existing tag. |
| `taskLists.create` | `favro.api.taskLists.create` | `destructive` | This endpoint creates a new task list on a card. |
| `taskLists.delete` | `favro.api.taskLists.delete` | `destructive` | This endpoint deletes a specific task list. |
| `taskLists.get` | `favro.api.taskLists.get` | `read` | This endpoint retrieves a specific task list. |
| `taskLists.list` | `favro.api.taskLists.list` | `read` | This endpoint retrieves a paginated list of all card task lists that match the specified parameters. Use the returned requestId and backendIdentifier with page to continue. |
| `taskLists.update` | `favro.api.taskLists.update` | `destructive` | This endpoint updates an existing task list. |
| `tasks.create` | `favro.api.tasks.create` | `destructive` | This endpoint creates a new task on a card. |
| `tasks.delete` | `favro.api.tasks.delete` | `destructive` | This endpoint deletes a specific task. |
| `tasks.get` | `favro.api.tasks.get` | `read` | This endpoint retrieves a specific task. |
| `tasks.list` | `favro.api.tasks.list` | `read` | This endpoint retrieves a paginated list of all card tasks that match the specified parameters. Use the returned requestId and backendIdentifier with page to continue. |
| `tasks.update` | `favro.api.tasks.update` | `destructive` | This endpoint updates an existing task. |
| `users.get` | `favro.api.users.get` | `read` | This endpoint retrieves a specific user. |
| `users.list` | `favro.api.users.list` | `read` | This endpoint retrieves a paginated list of all users in the organization. Use the returned requestId and backendIdentifier with page to continue. |
| `webhooks.create` | `favro.api.webhooks.create` | `destructive` | This endpoint creates a new webhook. |
| `webhooks.delete` | `favro.api.webhooks.delete` | `destructive` | This endpoint deletes a specific webhook. |
| `webhooks.list` | `favro.api.webhooks.list` | `read` | This endpoint retrieves a list of all configured webhooks (of a specific widget if widgetCommonId parameter is provided). |
| `widgets.create` | `favro.api.widgets.create` | `destructive` | This endpoint creates a new widget. |
| `widgets.delete` | `favro.api.widgets.delete` | `destructive` | This endpoint deletes a specific widget. Deleting a widget will also delete any columns, card or comments that exist on the widget. |
| `widgets.get` | `favro.api.widgets.get` | `read` | This endpoint retrieves a specific widget. |
| `widgets.list` | `favro.api.widgets.list` | `read` | This endpoint retrieves a paginated list of all widgets shared to the user making the request. Use the returned requestId and backendIdentifier with page to continue. |
| `widgets.update` | `favro.api.widgets.update` | `destructive` | This endpoint updates an existing widget. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Handles 9 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/favro

## License

Apache-2.0
