# @corsair-dev/sevenio

Send seven.io SMS, RCS, WhatsApp and voice messages, manage contacts and numbers, and inspect delivery and cost reports.

## Install

```bash
pnpm add @corsair-dev/sevenio
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.balance` | `sevenio.api.account.balance` | `read` | Get Balance |
| `account.pricing` | `sevenio.api.account.pricing` | `read` | Get Pricing |
| `account.status` | `sevenio.api.account.status` | `read` | Get SMS Status |
| `analytics.byCountry` | `sevenio.api.analytics.byCountry` | `read` | Get Analytics By Country |
| `analytics.byDate` | `sevenio.api.analytics.byDate` | `read` | Get Analytics By Date |
| `analytics.byLabel` | `sevenio.api.analytics.byLabel` | `read` | Get Analytics By Label |
| `analytics.bySubaccount` | `sevenio.api.analytics.bySubaccount` | `read` | Get Analytics By Label |
| `contacts.create` | `sevenio.api.contacts.create` | `write` | Create Contact |
| `contacts.delete` | `sevenio.api.contacts.delete` | `destructive` | Delete Contact |
| `contacts.get` | `sevenio.api.contacts.get` | `read` | Get Contact |
| `contacts.list` | `sevenio.api.contacts.list` | `read` | List Contacts |
| `contacts.update` | `sevenio.api.contacts.update` | `write` | Update Contact |
| `groups.create` | `sevenio.api.groups.create` | `write` | Create Group |
| `groups.delete` | `sevenio.api.groups.delete` | `destructive` | Delete Group |
| `groups.get` | `sevenio.api.groups.get` | `read` | Get Group |
| `groups.list` | `sevenio.api.groups.list` | `read` | List Groups |
| `groups.update` | `sevenio.api.groups.update` | `write` | Update Group |
| `hooks.create` | `sevenio.api.hooks.create` | `write` | Create Hook |
| `hooks.delete` | `sevenio.api.hooks.delete` | `destructive` | Delete Hook |
| `hooks.list` | `sevenio.api.hooks.list` | `read` | List Hooks |
| `journal.inbound` | `sevenio.api.journal.inbound` | `read` | Get inbound messages |
| `journal.outbound` | `sevenio.api.journal.outbound` | `read` | Get outbound messages |
| `journal.replies` | `sevenio.api.journal.replies` | `read` | Get message replies |
| `journal.voice` | `sevenio.api.journal.voice` | `read` | Get voice journal |
| `lookup.cnam` | `sevenio.api.lookup.cnam` | `destructive` | Lookup Caller Name |
| `lookup.format` | `sevenio.api.lookup.format` | `read` | Lookup Format |
| `lookup.hlr` | `sevenio.api.lookup.hlr` | `destructive` | Lookup HLR |
| `lookup.mnp` | `sevenio.api.lookup.mnp` | `destructive` | Lookup MNP |
| `numbers.delete` | `sevenio.api.numbers.delete` | `destructive` | Delete Number |
| `numbers.get` | `sevenio.api.numbers.get` | `read` | Get Number |
| `numbers.listActive` | `sevenio.api.numbers.listActive` | `read` | List Active Numbers |
| `numbers.listAvailable` | `sevenio.api.numbers.listAvailable` | `read` | Get Available Numbers |
| `numbers.order` | `sevenio.api.numbers.order` | `destructive` | Order Number |
| `numbers.reactivate` | `sevenio.api.numbers.reactivate` | `destructive` | Reactivate Number |
| `numbers.update` | `sevenio.api.numbers.update` | `destructive` | Update Number |
| `rcs.agents` | `sevenio.api.rcs.agents` | `read` | List RCS Agents |
| `rcs.delete` | `sevenio.api.rcs.delete` | `destructive` | Delete RCS |
| `rcs.dispatch` | `sevenio.api.rcs.dispatch` | `destructive` | Send RCS |
| `rcs.event` | `sevenio.api.rcs.event` | `destructive` | Trigger RCS Event |
| `sms.delete` | `sevenio.api.sms.delete` | `destructive` | Delete Sms |
| `sms.dispatch` | `sevenio.api.sms.dispatch` | `destructive` | Send Sms |
| `subaccounts.automaticBalanceTransfer` | `sevenio.api.subaccounts.automaticBalanceTransfer` | `destructive` | Automatic Balance Transfer |
| `subaccounts.create` | `sevenio.api.subaccounts.create` | `destructive` | Create Subaccount |
| `subaccounts.deleteSubaccount` | `sevenio.api.subaccounts.deleteSubaccount` | `destructive` | Delete Subaccount |
| `subaccounts.list` | `sevenio.api.subaccounts.list` | `read` | List Subaccounts |
| `subaccounts.manualBalanceTransfer` | `sevenio.api.subaccounts.manualBalanceTransfer` | `destructive` | Manual Credit Transfer |
| `voice.callEnd` | `sevenio.api.voice.callEnd` | `destructive` | End Voice Call |
| `voice.dispatch` | `sevenio.api.voice.dispatch` | `destructive` | Send text-to-speech Voice Call |
| `waba.delete` | `sevenio.api.waba.delete` | `destructive` | Delete WhatsApp Message |
| `waba.dispatch` | `sevenio.api.waba.dispatch` | `destructive` | Send WhatsApp Message |
| `waba.event` | `sevenio.api.waba.event` | `destructive` | Trigger WhatsApp Event |
| `waba.templates` | `sevenio.api.waba.templates` | `read` | List WhatsApp Templates |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/sevenio

## License

Apache-2.0
