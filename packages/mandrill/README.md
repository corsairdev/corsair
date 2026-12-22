# @corsair-dev/mandrill

Send and schedule transactional email, manage templates and rejection lists, and inspect delivery and sender statistics.

## Install

```bash
pnpm add @corsair-dev/mandrill
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `allowlists.add` | `mandrill.api.allowlists.add` | `destructive` | Add email to allowlist. |
| `allowlists.delete` | `mandrill.api.allowlists.delete` | `destructive` | Remove email from allowlist. |
| `allowlists.list` | `mandrill.api.allowlists.list` | `read` | List allowlisted emails. |
| `inbound.addDomain` | `mandrill.api.inbound.addDomain` | `destructive` | Add inbound domain. |
| `inbound.addRoute` | `mandrill.api.inbound.addRoute` | `destructive` | Add route. |
| `inbound.checkDomain` | `mandrill.api.inbound.checkDomain` | `read` | Check domain settings. |
| `inbound.deleteDomain` | `mandrill.api.inbound.deleteDomain` | `destructive` | Delete inbound domain. |
| `inbound.deleteRoute` | `mandrill.api.inbound.deleteRoute` | `destructive` | Delete mailbox route. |
| `inbound.domains` | `mandrill.api.inbound.domains` | `read` | List inbound domains. |
| `inbound.routes` | `mandrill.api.inbound.routes` | `read` | List routes. |
| `inbound.updateRoute` | `mandrill.api.inbound.updateRoute` | `destructive` | Update mailbox route. |
| `ips.checkCustomDns` | `mandrill.api.ips.checkCustomDns` | `read` | Test custom dns. |
| `ips.info` | `mandrill.api.ips.info` | `read` | Get ip info. |
| `ips.list` | `mandrill.api.ips.list` | `read` | List ip addresses. |
| `ips.listPools` | `mandrill.api.ips.listPools` | `read` | List ip pools. |
| `ips.poolInfo` | `mandrill.api.ips.poolInfo` | `read` | Get ip pool info. |
| `mctemplates.info` | `mandrill.api.mctemplates.info` | `read` | Get Mailchimp Template info. |
| `mctemplates.list` | `mandrill.api.mctemplates.list` | `read` | List Mailchimp Transactional Templates. |
| `mctemplates.render` | `mandrill.api.mctemplates.render` | `read` | Render Mailchimp Transactional Template. |
| `mctemplates.timeSeries` | `mandrill.api.mctemplates.timeSeries` | `read` | Get Mailchimp Transactional Template Time Series. |
| `messages.cancelScheduled` | `mandrill.api.messages.cancelScheduled` | `destructive` | Cancel scheduled email. |
| `messages.content` | `mandrill.api.messages.content` | `read` | Get message content. |
| `messages.info` | `mandrill.api.messages.info` | `read` | Get message info. |
| `messages.listScheduled` | `mandrill.api.messages.listScheduled` | `read` | List scheduled emails. |
| `messages.parse` | `mandrill.api.messages.parse` | `read` | Parse mime document. |
| `messages.reschedule` | `mandrill.api.messages.reschedule` | `destructive` | Reschedule email. |
| `messages.search` | `mandrill.api.messages.search` | `read` | Search messages by date. |
| `messages.searchTimeSeries` | `mandrill.api.messages.searchTimeSeries` | `read` | Search messages by hour. |
| `messages.send` | `mandrill.api.messages.send` | `destructive` | Send new message. |
| `messages.sendMcTemplate` | `mandrill.api.messages.sendMcTemplate` | `destructive` | Send using Mailchimp template. |
| `messages.sendRaw` | `mandrill.api.messages.sendRaw` | `destructive` | Send mime document. |
| `messages.sendSms` | `mandrill.api.messages.sendSms` | `destructive` | Send SMS message. |
| `messages.sendTemplate` | `mandrill.api.messages.sendTemplate` | `destructive` | Send using message template. |
| `metadata.add` | `mandrill.api.metadata.add` | `write` | Add metadata field. |
| `metadata.delete` | `mandrill.api.metadata.delete` | `destructive` | Delete metadata field. |
| `metadata.list` | `mandrill.api.metadata.list` | `read` | List metadata fields. |
| `metadata.update` | `mandrill.api.metadata.update` | `write` | Update metadata field. |
| `rejects.add` | `mandrill.api.rejects.add` | `destructive` | Add email to denylist. |
| `rejects.addSms` | `mandrill.api.rejects.addSms` | `destructive` | Add phone number to SMS denylist. |
| `rejects.delete` | `mandrill.api.rejects.delete` | `destructive` | Delete email from denylist. |
| `rejects.deleteSms` | `mandrill.api.rejects.deleteSms` | `destructive` | Delete phone number from SMS denylist. |
| `rejects.list` | `mandrill.api.rejects.list` | `read` | List denylisted emails. |
| `rejects.listSms` | `mandrill.api.rejects.listSms` | `read` | List SMS denylist entries. |
| `senders.addDomain` | `mandrill.api.senders.addDomain` | `destructive` | Add sender domain. |
| `senders.checkDomain` | `mandrill.api.senders.checkDomain` | `read` | Check domain settings. |
| `senders.deleteDomain` | `mandrill.api.senders.deleteDomain` | `destructive` | Delete sender domain. |
| `senders.domains` | `mandrill.api.senders.domains` | `read` | List sender domains. |
| `senders.info` | `mandrill.api.senders.info` | `read` | Get sender info. |
| `senders.list` | `mandrill.api.senders.list` | `read` | List account senders. |
| `senders.timeSeries` | `mandrill.api.senders.timeSeries` | `read` | View sender history. |
| `senders.verifyDomain` | `mandrill.api.senders.verifyDomain` | `destructive` | Verify domain. |
| `subaccounts.add` | `mandrill.api.subaccounts.add` | `destructive` | Add subaccount. |
| `subaccounts.delete` | `mandrill.api.subaccounts.delete` | `destructive` | Delete subaccount. |
| `subaccounts.info` | `mandrill.api.subaccounts.info` | `read` | Get subaccount info. |
| `subaccounts.list` | `mandrill.api.subaccounts.list` | `read` | List subaccounts. |
| `subaccounts.pause` | `mandrill.api.subaccounts.pause` | `destructive` | Pause subaccount. |
| `subaccounts.resume` | `mandrill.api.subaccounts.resume` | `destructive` | Resume subaccount. |
| `subaccounts.update` | `mandrill.api.subaccounts.update` | `destructive` | Update subaccount. |
| `tags.allTimeSeries` | `mandrill.api.tags.allTimeSeries` | `read` | View all tags history. |
| `tags.delete` | `mandrill.api.tags.delete` | `destructive` | Delete tag. |
| `tags.info` | `mandrill.api.tags.info` | `read` | Get tag info. |
| `tags.list` | `mandrill.api.tags.list` | `read` | List tags. |
| `tags.timeSeries` | `mandrill.api.tags.timeSeries` | `read` | View tag history. |
| `templates.add` | `mandrill.api.templates.add` | `write` | Add template. |
| `templates.delete` | `mandrill.api.templates.delete` | `destructive` | Delete template. |
| `templates.info` | `mandrill.api.templates.info` | `read` | Get template info. |
| `templates.list` | `mandrill.api.templates.list` | `read` | List templates. |
| `templates.publish` | `mandrill.api.templates.publish` | `destructive` | Publish template content. |
| `templates.render` | `mandrill.api.templates.render` | `read` | Render html template. |
| `templates.timeSeries` | `mandrill.api.templates.timeSeries` | `read` | Get template history. |
| `templates.update` | `mandrill.api.templates.update` | `write` | Update template. |
| `urls.addTrackingDomain` | `mandrill.api.urls.addTrackingDomain` | `write` | Add tracking domains. |
| `urls.checkTrackingDomain` | `mandrill.api.urls.checkTrackingDomain` | `read` | Check cname settings. |
| `urls.deleteTrackingDomain` | `mandrill.api.urls.deleteTrackingDomain` | `destructive` | Delete tracking domain. |
| `urls.trackingDomains` | `mandrill.api.urls.trackingDomains` | `read` | List tracking domains. |
| `users.info` | `mandrill.api.users.info` | `read` | Get user info. |
| `users.ping` | `mandrill.api.users.ping` | `read` | Ping. |
| `users.ping2` | `mandrill.api.users.ping2` | `read` | Ping 2. |
| `users.senders` | `mandrill.api.users.senders` | `read` | List account senders. |
| `webhooks.delete` | `mandrill.api.webhooks.delete` | `destructive` | Delete webhook. |
| `webhooks.info` | `mandrill.api.webhooks.info` | `read` | Get webhook info. |
| `webhooks.list` | `mandrill.api.webhooks.list` | `read` | List webhooks. |
| `webhooks.update` | `mandrill.api.webhooks.update` | `destructive` | Update webhook. |

## Auth

Store the Mailchimp Transactional API key for each connected account.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/mandrill

## License

Apache-2.0
