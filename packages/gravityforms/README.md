# @corsair-dev/gravityforms

Manage WordPress forms, entries, add-on feeds, notifications, and submissions with the Gravity Forms REST API v2.

## Install

```bash
pnpm add @corsair-dev/gravityforms
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `entries.create` | `gravityforms.api.entries.create` | `write` | Insert an entry directly without processing a form submission |
| `entries.delete` | `gravityforms.api.entries.delete` | `destructive` | Trash an entry or permanently delete it with force |
| `entries.get` | `gravityforms.api.entries.get` | `read` | Read an entry or selected fields, optionally including field labels |
| `entries.list` | `gravityforms.api.entries.list` | `read` | Search entries across forms with filters, projections, sorting and paging |
| `entries.listForForm` | `gravityforms.api.entries.listForForm` | `read` | Search entries for one form with filters, projections, sorting and paging |
| `entries.replace` | `gravityforms.api.entries.replace` | `destructive` | Replace a complete entry. Missing values are cleared |
| `entries.sendNotifications` | `gravityforms.api.entries.sendNotifications` | `destructive` | Send notifications for a saved entry, defaulting to the form submission event |
| `feeds.delete` | `gravityforms.api.feeds.delete` | `destructive` | Permanently remove a feed from a form |
| `feeds.get` | `gravityforms.api.feeds.get` | `read` | Read one feed summary without exposing add-on credentials or webhook settings |
| `feeds.list` | `gravityforms.api.feeds.list` | `read` | List accessible add-on feed summaries by ID or add-on slug |
| `feeds.listForForm` | `gravityforms.api.feeds.listForForm` | `read` | List add-on feed summaries for one form |
| `feeds.update` | `gravityforms.api.feeds.update` | `destructive` | Change feed processing order or enable or disable processing for future submissions |
| `forms.create` | `gravityforms.api.forms.create` | `write` | Create a form with a title, fields and optional form settings |
| `forms.delete` | `gravityforms.api.forms.delete` | `destructive` | Trash a form or permanently delete it and its entries with force |
| `forms.fieldFilters` | `gravityforms.api.forms.fieldFilters` | `read` | Get the available search filters for a form, optionally using admin labels |
| `forms.get` | `gravityforms.api.forms.get` | `read` | Get a full form definition by ID |
| `forms.list` | `gravityforms.api.forms.list` | `read` | List form summaries or include complete definitions by ID |
| `forms.replace` | `gravityforms.api.forms.replace` | `destructive` | Replace an entire form definition. Omitted settings may be cleared |
| `forms.results` | `gravityforms.api.forms.results` | `read` | Read aggregate field and choice counts for a poll, quiz or survey |
| `submissions.submit` | `gravityforms.api.submissions.submit` | `destructive` | Submit a form with validation, notifications and add-on processing |
| `submissions.validate` | `gravityforms.api.submissions.validate` | `read` | Validate JSON input values without creating an entry |

## Auth

Configure the WordPress site URL, consumer key and consumer secret together.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/gravityforms

## License

Apache-2.0
