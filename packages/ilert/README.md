# @corsair-dev/ilert

Review ilert incidents, services and on-call schedules, then accept or resolve an alert.

## Install

```bash
pnpm add @corsair-dev/ilert
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `alerts.accept` | `ilert.api.alerts.accept` | `destructive` | Accept an alert |
| `alerts.get` | `ilert.api.alerts.get` | `read` | Get one alert |
| `alerts.list` | `ilert.api.alerts.list` | `read` | List alerts |
| `alerts.resolve` | `ilert.api.alerts.resolve` | `destructive` | Resolve an alert |
| `incidents.create` | `ilert.api.incidents.create` | `destructive` | Declare an incident |
| `incidents.get` | `ilert.api.incidents.get` | `read` | Get one incident |
| `incidents.list` | `ilert.api.incidents.list` | `read` | List incidents |
| `policies.get` | `ilert.api.policies.get` | `read` | Get one escalation policy |
| `policies.list` | `ilert.api.policies.list` | `read` | List escalation policies |
| `schedules.get` | `ilert.api.schedules.get` | `read` | Get one schedule |
| `schedules.list` | `ilert.api.schedules.list` | `read` | List schedules |
| `services.get` | `ilert.api.services.get` | `read` | Get one service |
| `services.list` | `ilert.api.services.list` | `read` | List services |
| `statusPages.get` | `ilert.api.statusPages.get` | `read` | Get one status page |
| `statusPages.list` | `ilert.api.statusPages.list` | `read` | List status pages |
| `teams.get` | `ilert.api.teams.get` | `read` | Get one team |
| `teams.list` | `ilert.api.teams.list` | `read` | List teams |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Sign up at [ilert](https://www.ilert.com/). In Actions, create a Webhook for Alerts or Incidents. Keep the standard JSON template and add the custom field `corsairAccount` with a unique public account label. Set that label with `set_webhook_id`. Choose API Key authentication and set the header name to `X-Ilert-Token`. See [Webhook actions](https://docs.ilert.com/integrations/actions/templates/webhook.md).

`events.received` returns the public label, IDs, timestamp and event type. Supported events are `alert-created`, `alert-acknowledged`, `alert-assigned`, `alert-auto-escalated`, `alert-escalation-ended`, `alert-raised`, `alert-not-resolved`, `alert-resolved`, `alert-auto-resolved`, `alert-responder-added`, `alert-responder-removed`, `alert-channel-attached`, `alert-channel-detached`, `op-incident-opened`, `op-incident-updated`, `op-incident-status-changed`, `op-incident-resolved`, `op-incident-not-resolved`, `op-incident-deleted`, `op-incident-comment-added`, `op-incident-responder-added`, `op-incident-responder-removed`, `op-incident-responder-updated`, `op-incident-channel-attached`, `op-incident-channel-detached`, `op-incident-postmortem-linked`. Deduplicate by eventId. Legacy Alert actions and custom templates are outside this contract.

Use an HTTPS endpoint and a fresh random alphanumeric header value per account. Save it with `set_webhook_secret`, separately from the API key. Reject duplicate headers before SDK normalization. This static token authenticates the sender without signing the body or preventing replay. Hub strips the credential header on retries. Trusted deliveries still require the matching account and a valid payload.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/ilert

## License

Apache-2.0
