# @corsair-dev/rdstation

Manage contacts, funnels, audiences, automations and conversion events in RD Station Marketing.

## Install

```bash
pnpm add @corsair-dev/rdstation
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `analytics.conversions` | `rdstation.api.analytics.conversions` | `read` | Get conversion counts by asset type and date range. |
| `analytics.emails` | `rdstation.api.analytics.emails` | `read` | Get email engagement statistics for a date range. |
| `analytics.funnel` | `rdstation.api.analytics.funnel` | `read` | Compare funnel performance by day, week or month. |
| `analytics.workflowEmails` | `rdstation.api.analytics.workflowEmails` | `read` | Get workflow email statistics for a date range. |
| `campaigns.get` | `rdstation.api.campaigns.get` | `read` | Get a campaign by its ID. |
| `campaigns.list` | `rdstation.api.campaigns.list` | `read` | List campaigns by date range or name. |
| `campaigns.listItems` | `rdstation.api.campaigns.listItems` | `read` | List the assets associated with a campaign. |
| `catalogs.create` | `rdstation.api.catalogs.create` | `destructive` | Start importing products from a catalog feed URL. |
| `catalogs.delete` | `rdstation.api.catalogs.delete` | `destructive` | Delete a product catalog feed and stop its sync. |
| `catalogs.get` | `rdstation.api.catalogs.get` | `read` | Read a catalog feed without its password. Values in the query of its address are hidden. |
| `catalogs.list` | `rdstation.api.catalogs.list` | `read` | List product catalog feeds and their sync status. |
| `catalogs.update` | `rdstation.api.catalogs.update` | `destructive` | Update a catalog source and start syncing its products. |
| `contacts.addTags` | `rdstation.api.contacts.addTags` | `write` | Append tags without removing existing tags. This can start automations. |
| `contacts.create` | `rdstation.api.contacts.create` | `write` | Create a contact with email or phone. Tags and contact changes can start automations. |
| `contacts.delete` | `rdstation.api.contacts.delete` | `destructive` | Delete the contact and its history. |
| `contacts.get` | `rdstation.api.contacts.get` | `read` | Find a contact by email, phone or UUID. |
| `contacts.listEvents` | `rdstation.api.contacts.listEvents` | `read` | List conversion or opportunity events for a contact UUID, 10 on each page. |
| `contacts.replaceTags` | `rdstation.api.contacts.replaceTags` | `destructive` | Replace every tag on a contact with the supplied list. Tags left out are removed, and changes can start automations. |
| `contacts.update` | `rdstation.api.contacts.update` | `write` | Edit a contact, or create it when the email, phone or UUID is new. Fields left out keep their values, and changes can start automations. Omit email when addressing by email. Use contacts.addTags or contacts.replaceTags for tags. |
| `conversions.submitWithKey` | `rdstation.api.conversions.submitWithKey` | `destructive` | Submit a conversion with a conversion API key only. This creates or updates the contact and can trigger automations. |
| `emails.get` | `rdstation.api.emails.get` | `read` | Get an email and its delivery details. |
| `emails.list` | `rdstation.api.emails.list` | `read` | List email campaigns by page, type or search term. |
| `events.abandonCart` | `rdstation.api.events.abandonCart` | `destructive` | Record the ECOMMERCE_CART_ABANDONED marketing event. This can trigger automations. It does not perform the underlying transaction. |
| `events.cancelOrder` | `rdstation.api.events.cancelOrder` | `destructive` | Record the ECOMMERCE_ORDER_CANCELLED marketing event. This can trigger automations. It does not perform the underlying transaction. |
| `events.convert` | `rdstation.api.events.convert` | `destructive` | Record the CONVERSION marketing event. This can trigger automations. It does not perform the underlying transaction. |
| `events.deliverShipment` | `rdstation.api.events.deliverShipment` | `destructive` | Record the ECOMMERCE_SHIPMENT_DELIVERED marketing event. This can trigger automations. It does not perform the underlying transaction. |
| `events.finishCall` | `rdstation.api.events.finishCall` | `destructive` | Record the CALL_FINISHED marketing event. This can trigger automations. It does not perform the underlying transaction. |
| `events.finishChat` | `rdstation.api.events.finishChat` | `destructive` | Record the CHAT_FINISHED marketing event. This can trigger automations. It does not perform the underlying transaction. |
| `events.fulfillOrder` | `rdstation.api.events.fulfillOrder` | `destructive` | Record the ECOMMERCE_ORDER_FULFILLED marketing event. This can trigger automations. It does not perform the underlying transaction. |
| `events.loseOpportunity` | `rdstation.api.events.loseOpportunity` | `destructive` | Record the OPPORTUNITY_LOST marketing event. This can trigger automations. It does not perform the underlying transaction. |
| `events.markOpportunity` | `rdstation.api.events.markOpportunity` | `destructive` | Record the OPPORTUNITY marketing event. This can trigger automations. It does not perform the underlying transaction. |
| `events.markOrderPaid` | `rdstation.api.events.markOrderPaid` | `destructive` | Record the ECOMMERCE_ORDER_PAID marketing event. This can trigger automations. It does not perform the underlying transaction. |
| `events.placeOrder` | `rdstation.api.events.placeOrder` | `destructive` | Record the ECOMMERCE_ORDER_PLACED marketing event. This can trigger automations. It does not perform the underlying transaction. |
| `events.recordRefund` | `rdstation.api.events.recordRefund` | `destructive` | Record the ECOMMERCE_ORDER_REFUNDED marketing event. This can trigger automations. It does not perform the underlying transaction. |
| `events.recordSale` | `rdstation.api.events.recordSale` | `destructive` | Record the SALE marketing event. This can trigger automations. It does not perform the underlying transaction. |
| `events.startChat` | `rdstation.api.events.startChat` | `destructive` | Record the CHAT_STARTED marketing event. This can trigger automations. It does not perform the underlying transaction. |
| `events.startCheckout` | `rdstation.api.events.startCheckout` | `destructive` | Record the ECOMMERCE_CHECKOUT_STARTED marketing event. This can trigger automations. It does not perform the underlying transaction. |
| `events.startPlayback` | `rdstation.api.events.startPlayback` | `destructive` | Record the MEDIA_PLAYBACK_STARTED marketing event. This can trigger automations. It does not perform the underlying transaction. |
| `events.stopPlayback` | `rdstation.api.events.stopPlayback` | `destructive` | Record the MEDIA_PLAYBACK_STOPPED marketing event. This can trigger automations. It does not perform the underlying transaction. |
| `events.submitBatch` | `rdstation.api.events.submitBatch` | `destructive` | Submit up to 0.2 MB of events in order. Automations may start. Check the event IDs before resubmitting. |
| `fields.create` | `rdstation.api.fields.create` | `write` | Create a custom contact field with translated names and labels. |
| `fields.delete` | `rdstation.api.fields.delete` | `destructive` | Delete a custom field and its saved contact values. |
| `fields.list` | `rdstation.api.fields.list` | `read` | List built-in and custom contact fields with their API identifiers. |
| `fields.update` | `rdstation.api.fields.update` | `destructive` | Edit the field definition. Changing the type or available choices can invalidate existing values. |
| `forms.list` | `rdstation.api.forms.list` | `read` | List embeddable forms by page or search term. |
| `funnels.get` | `rdstation.api.funnels.get` | `read` | Read the default funnel stage, owner and lead scores. |
| `funnels.update` | `rdstation.api.funnels.update` | `destructive` | Set the contact’s default funnel stage, owner and opportunity flag. Supply the complete state and expect automation changes. |
| `landingPages.list` | `rdstation.api.landingPages.list` | `read` | List landing pages and their publication status. |
| `popups.list` | `rdstation.api.popups.list` | `read` | List popups by trigger and search term. |
| `segments.list` | `rdstation.api.segments.list` | `read` | List contact segments. Pass an ID to segments.listContacts. |
| `segments.listContacts` | `rdstation.api.segments.listContacts` | `read` | Page through contacts in a segment returned by segments.list. |
| `subscriptions.create` | `rdstation.api.subscriptions.create` | `destructive` | Register a destination to receive contact data when selected events occur. |
| `subscriptions.delete` | `rdstation.api.subscriptions.delete` | `destructive` | Stop deliveries by deleting a subscription. |
| `subscriptions.get` | `rdstation.api.subscriptions.get` | `read` | Read a subscription created by this integration without credentials. Values in the query of its address are hidden. |
| `subscriptions.list` | `rdstation.api.subscriptions.list` | `read` | List subscriptions created by this integration. Credentials are omitted. |
| `subscriptions.replace` | `rdstation.api.subscriptions.replace` | `destructive` | Replace the callback and event filters. The new address will receive contact data. Send the full address, because reads hide the values in its query. |
| `workflows.addLeads` | `rdstation.api.workflows.addLeads` | `destructive` | Enroll existing contacts in a workflow. It may send emails immediately. Check leads_not_found for partial failures. |
| `workflows.get` | `rdstation.api.workflows.get` | `read` | Get details of one automation workflow. |
| `workflows.list` | `rdstation.api.workflows.list` | `read` | List automation workflows by page or ID. |

## Auth

Auth: API key, OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/rdstation

## License

Apache-2.0
