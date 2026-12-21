# @corsair-dev/infobip

Send and schedule Infobip SMS messages, preview text, inspect logs and receive signed SMS reports.

## Install

```bash
pnpm add @corsair-dev/infobip
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `sms.deliveryReports` | `infobip.api.sms.deliveryReports` | `destructive` | Get outbound SMS message delivery reports. |
| `sms.getScheduledSmsMessages` | `infobip.api.sms.getScheduledSmsMessages` | `read` | Get scheduled SMS messages. |
| `sms.getScheduledSmsMessagesStatus` | `infobip.api.sms.getScheduledSmsMessagesStatus` | `read` | Get scheduled SMS messages status. |
| `sms.inbound` | `infobip.api.sms.inbound` | `destructive` | Get inbound SMS messages. |
| `sms.legacyReports` | `infobip.api.sms.legacyReports` | `destructive` | Get outbound SMS message delivery reports. |
| `sms.logEndTag` | `infobip.api.sms.logEndTag` | `destructive` | Confirm conversion. |
| `sms.logs` | `infobip.api.sms.logs` | `read` | Get outbound SMS message logs. |
| `sms.previewSmsMessage` | `infobip.api.sms.previewSmsMessage` | `read` | Preview SMS message. |
| `sms.rescheduleSmsMessages` | `infobip.api.sms.rescheduleSmsMessages` | `destructive` | Reschedule SMS messages. |
| `sms.send` | `infobip.api.sms.send` | `destructive` | Send SMS message. |
| `sms.sendBinary` | `infobip.api.sms.sendBinary` | `destructive` | Send binary SMS message. |
| `sms.sendText` | `infobip.api.sms.sendText` | `destructive` | Send SMS message. |
| `sms.updateScheduledSmsMessagesStatus` | `infobip.api.sms.updateScheduledSmsMessagesStatus` | `destructive` | Update scheduled SMS messages status. |

## Auth

In the Infobip portal, create an API key with SMS log access for the connection check.

## Webhooks

Handles 2 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/infobip

## License

Apache-2.0
