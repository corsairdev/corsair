# @corsair-dev/mailslurp

Inspect MailSlurp test inboxes, search messages, check email content and receive verified new-email notifications.

## Install

```bash
pnpm add @corsair-dev/mailslurp
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `emails.get` | `mailslurp.api.emails.get` | `read` | Read parsed message content. This may mark the message as read. |
| `emails.list` | `mailslurp.api.emails.list` | `read` | Search email summaries by inbox, date or text with zero-based pagination. |
| `emails.listAttachments` | `mailslurp.api.emails.listAttachments` | `read` | Inspect attachment IDs, content types and sizes without downloading files. |
| `emails.queryHtml` | `mailslurp.api.emails.queryHtml` | `read` | Check rendered HTML content with a CSS selector. |
| `emails.textLines` | `mailslurp.api.emails.textLines` | `read` | Read email text as separate lines. |
| `emails.unreadCount` | `mailslurp.api.emails.unreadCount` | `read` | Count unread messages across the account or in one inbox. |
| `inboxes.count` | `mailslurp.api.inboxes.count` | `read` | Check how many inboxes belong to this account. |
| `inboxes.countEmails` | `mailslurp.api.inboxes.countEmails` | `read` | Count messages in one inbox. |
| `inboxes.get` | `mailslurp.api.inboxes.get` | `read` | Check the address and status of a test inbox. |
| `inboxes.list` | `mailslurp.api.inboxes.list` | `read` | Find inboxes by tag, search text or domain using zero-based pages. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/mailslurp

## License

Apache-2.0
