# @corsair-dev/hireflix

Manage video interview positions, invite candidates, review results and configure signed Hireflix webhooks.

## Install

```bash
pnpm add @corsair-dev/hireflix
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `hireflix.api.account.get` | `read` | Read the account and company for the current key. |
| `interviews.comment` | `hireflix.api.interviews.comment` | `destructive` | Set a review comment or pass null to remove your current comment. |
| `interviews.delete` | `hireflix.api.interviews.delete` | `destructive` | Permanently delete one interview. |
| `interviews.discard` | `hireflix.api.interviews.discard` | `destructive` | Discard the interview and return its new stage. |
| `interviews.get` | `hireflix.api.interviews.get` | `read` | Read interview stage, step results, latest videos and available transcripts. |
| `interviews.invite` | `hireflix.api.interviews.invite` | `destructive` | Invite a candidate to a position. Notifications are sent unless explicitly disabled. |
| `interviews.list` | `hireflix.api.interviews.list` | `read` | Page through interviews for a position until the results array is empty. |
| `interviews.score` | `hireflix.api.interviews.score` | `write` | Set a score in half-point increments or pass null to clear the score. |
| `interviews.share` | `hireflix.api.interviews.share` | `destructive` | Create a temporary external link to the interview. |
| `interviews.shortlist` | `hireflix.api.interviews.shortlist` | `destructive` | Shortlist the interview and return its new stage. |
| `interviews.tracking` | `hireflix.api.interviews.tracking` | `read` | Read invitation delivery, open and click history. |
| `positions.archive` | `hireflix.api.positions.archive` | `write` | Archive a position and keep past interviews. |
| `positions.create` | `hireflix.api.positions.create` | `write` | Create a position with video questions, recording limits and an optional outro. |
| `positions.delete` | `hireflix.api.positions.delete` | `destructive` | Permanently delete a position. |
| `positions.get` | `hireflix.api.positions.get` | `read` | Get one position by ID. |
| `positions.list` | `hireflix.api.positions.list` | `read` | List accessible positions with tags and archive times. |
| `positions.update` | `hireflix.api.positions.update` | `destructive` | Rename a position and optionally change its tags and visibility. |
| `templates.clone` | `hireflix.api.templates.clone` | `write` | Clone an existing email template with a new name. |
| `templates.get` | `hireflix.api.templates.get` | `read` | Read a notification template with its subject and body. |
| `templates.list` | `hireflix.api.templates.list` | `read` | List email templates and their default flags. |
| `templates.update` | `hireflix.api.templates.update` | `destructive` | Replace an email template using the editor block format. |
| `webhooks.create` | `hireflix.api.webhooks.create` | `destructive` | Send selected interview events to an HTTPS destination. |
| `webhooks.delete` | `hireflix.api.webhooks.delete` | `destructive` | Delete a webhook subscription. |
| `webhooks.get` | `hireflix.api.webhooks.get` | `read` | Read one webhook subscription. |
| `webhooks.list` | `hireflix.api.webhooks.list` | `read` | List webhook subscriptions without retrieving signing keys. |
| `webhooks.logs` | `hireflix.api.webhooks.logs` | `read` | Inspect delivery status and time without candidate payloads. |
| `webhooks.update` | `hireflix.api.webhooks.update` | `destructive` | Change individual webhook settings. Pass active=false to pause deliveries. Supplying events replaces all subscriptions. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 6 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/hireflix

## License

Apache-2.0
