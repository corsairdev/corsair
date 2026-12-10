# @corsair-dev/aweber

Work with AWeber lists, subscribers, broadcasts, campaigns, custom fields, segments and sign-up forms (56 operations).

## Install

```bash
pnpm add @corsair-dev/aweber
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.get` | `aweber.api.accounts.get` | `read` | Retrieve information for a specific account. |
| `accounts.list` | `aweber.api.accounts.list` | `read` | Get a paginated collection of accounts. Returns one page of `entries`; `start` is the zero-based offset of the first entry and `size` takes up to 100 (100 by default). |
| `broadcasts.cancel` | `aweber.api.broadcasts.cancel` | `write` | Cancel a currently scheduled broadcast. |
| `broadcasts.count` | `aweber.api.broadcasts.count` | `read` | Get the total number of broadcasts in a particular state. |
| `broadcasts.create` | `aweber.api.broadcasts.create` | `write` | Create a broadcast message draft. This POST request is limited to 1 million bytes. |
| `broadcasts.delete` | `aweber.api.broadcasts.delete` | `destructive` | Delete a broadcast message draft. (Please be aware that only drafts created the API are able to be deleted) Deletes the draft broadcast. |
| `broadcasts.get` | `aweber.api.broadcasts.get` | `read` | Retrieve a broadcast message. |
| `broadcasts.getStat` | `aweber.api.broadcasts.getStat` | `read` | A statistic for a broadcast campaign message. |
| `broadcasts.list` | `aweber.api.broadcasts.list` | `read` | Get a paginated collection of broadcasts under the specified account and list. The sort order is dependent on the requested status. draft messages are sorted by `broadcast_id` and only include API created broadcast drafts; scheduled messages are sorted by `scheduled_for`; sent messages are sorted by `sent_at`. Returns one page of `entries`; `start` is the zero-based offset of the first entry and `size` takes up to 100 (100 by default). |
| `broadcasts.listClicks` | `aweber.api.broadcasts.listClicks` | `read` | Retrieve a broadcast message's clicks. By default, returns aggregated click data showing the first click per subscriber along with click statistics. When detailed=true, returns individual click events including the specific URLs that were clicked. Results are returned in most recent order by event_time. The subscriber's email address will only be returned if the token has the `subscriber.read` scope. |
| `broadcasts.listOpens` | `aweber.api.broadcasts.listOpens` | `read` | Retrieve a broadcast message's unique opens. If a subscriber has opened several times, the first open record will be returned for the subscriber. Results are returned in most recent order by event_time. The subscriber's email address will only be returned if the token has the `subscriber.read` scope. |
| `broadcasts.listStats` | `aweber.api.broadcasts.listStats` | `read` | A paginated collection of statistics for a broadcast campaign message sorted by "statistics ID". Returns one page of `entries`; `start` is the zero-based offset of the first entry and `size` takes up to 100 (100 by default). |
| `broadcasts.schedule` | `aweber.api.broadcasts.schedule` | `destructive` | Schedule a broadcast. Schedules the broadcast to go to the list (and its linked Facebook or X account) at `scheduled_for`; a time now or in the past sends it right away, and a sent email can't be recalled. |
| `broadcasts.update` | `aweber.api.broadcasts.update` | `write` | Replace existing details of a broadcast message in a draft state. (Please be aware that only broadcast drafts created by the API are available to update) |
| `campaigns.count` | `aweber.api.campaigns.count` | `read` | Returns how many campaigns match the same campaign type as campaigns.find, as a bare integer (AWeber `ws.show=total_size`). |
| `campaigns.find` | `aweber.api.campaigns.find` | `read` | Find a collection of either followup("f") or broadcast("b") Campaigns. The collection is ordered with followups messages followed by broadcast messages. The followup messages are sorted by `id` ascending and the broadcast messages are sorted by `sent_at` descending. Returns one page of `entries`; `start` is the zero-based offset of the first entry and `size` takes up to 100 (100 by default). |
| `campaigns.get` | `aweber.api.campaigns.get` | `read` | A followup or broadcast campaign. |
| `campaigns.list` | `aweber.api.campaigns.list` | `read` | The collection of followup ("f") or broadcast ("b") campaigns for the list. The collection is ordered with followups messages followed by broadcast messages. The followup messages are sorted by `id` ascending and the broadcast messages are sorted by `sent_at` descending. Returns one page of `entries`; `start` is the zero-based offset of the first entry and `size` takes up to 100 (100 by default). |
| `customFields.create` | `aweber.api.customFields.create` | `write` | Add a new custom field to the specified account and list. |
| `customFields.delete` | `aweber.api.customFields.delete` | `destructive` | Delete a custom field entry. Removes the custom field and its value from every subscriber on the list. |
| `customFields.get` | `aweber.api.customFields.get` | `read` | Retrieve the information for the specified custom field. |
| `customFields.list` | `aweber.api.customFields.list` | `read` | Get a paginated collection of custom fields under the specified account and list. Returns one page of `entries`; `start` is the zero-based offset of the first entry and `size` takes up to 100 (100 by default). |
| `customFields.update` | `aweber.api.customFields.update` | `write` | Update the information for the specified custom field. |
| `integrations.get` | `aweber.api.integrations.get` | `read` | Retrieve the information for a specific connected integration. A specific integration will be Facebook, Twitter, PayPal or Shopify. The integration is typically used when creating a broadcast and cross-posting the broadcast to Twitter or Facebook, the integration `self_link` is needed in this case. |
| `integrations.list` | `aweber.api.integrations.list` | `read` | Get a paginated collection of integrations. The integrations returned include Facebook, Twitter, PayPal and Shopify, if connected. The integrations are typically used when creating a broadcast and cross-posting the broadcast to Twitter or Facebook, the integration `self_link` is needed in this case. Returns one page of `entries`; `start` is the zero-based offset of the first entry and `size` takes up to 100 (100 by default). |
| `landingPages.get` | `aweber.api.landingPages.get` | `read` | Retrieve the information for the specified landing page. |
| `landingPages.list` | `aweber.api.landingPages.list` | `read` | Get a paginated collection of list landing pages. Returns one page of `entries`; `start` is the zero-based offset of the first entry and `size` takes up to 100 (100 by default). |
| `lists.count` | `aweber.api.lists.count` | `read` | Returns how many lists match the same name or list id as lists.find, as a bare integer (AWeber `ws.show=total_size`). |
| `lists.find` | `aweber.api.lists.find` | `read` | Search for lists when you do not have a link nor know the list ID. Returns one page of `entries`; `start` is the zero-based offset of the first entry and `size` takes up to 100 (100 by default). |
| `lists.get` | `aweber.api.lists.get` | `read` | Retrieve the information for a specific subscriber list. |
| `lists.list` | `aweber.api.lists.list` | `read` | Get a paginated collection of subscriber lists. Returns one page of `entries`; `start` is the zero-based offset of the first entry and `size` takes up to 100 (100 by default). |
| `lists.listTags` | `aweber.api.lists.listTags` | `read` | Get the most popular tags for a list. This will return an array containing up to 500 tags sorted by descending popularity. |
| `purchases.create` | `aweber.api.purchases.create` | `destructive` | This endpoint creates a purchase (a pageview tracked event) for a subscriber. If the subscriber does not exist, it is created. If the subscriber exists, then it will be updated. This endpoint combines 3 api calls into one, which will account toward the rate limit. Adds the buyer as a subscriber (or updates them) and tags them, which starts the list's follow-up series and the campaigns the tags trigger. |
| `segments.get` | `aweber.api.segments.get` | `read` | Retrieve the information for the specified segment. |
| `segments.list` | `aweber.api.segments.list` | `read` | Get a paginated collection of list segments. Returns one page of `entries`; `start` is the zero-based offset of the first entry and `size` takes up to 100 (100 by default). |
| `subscribers.count` | `aweber.api.subscribers.count` | `read` | Returns how many subscribers on the list match the same filters as subscribers.find, as a bare integer (AWeber `ws.show=total_size`). |
| `subscribers.countInAccount` | `aweber.api.subscribers.countInAccount` | `read` | Returns how many subscribers across the account match the same filters as subscribers.findInAccount, as a bare integer (AWeber `ws.show=total_size`). |
| `subscribers.create` | `aweber.api.subscribers.create` | `destructive` | Add subscribers to the specified account and list. If you have a large list of subscribers, use AWeber's list importer. Attempting to use the endpoint to bulk add subscribers is considered abuse which violates AWeber's Terms of Service. If the email address is already on the list, the request returns `400` with the error type `WebServiceError`. This happens for every current status of the subscriber, including `unsubscribed`. To update an existing subscriber instead, set `update_existing` to `true`. `update_existing` does not change the subscription status. With `update_existing`, tags in the request are appended to the existing tags. Adding a subscriber starts the list's follow-up series (from message `last_followup_message_number_sent` + 1) and the campaigns its tags trigger, and sends the confirmation email on confirmed opt-in lists. |
| `subscribers.delete` | `aweber.api.subscribers.delete` | `destructive` | Delete a subscriber and related information by the subscriber's ID. If you just want to unsubscribe the subscriber, then make a PATCH request to set the status to "unsubscribed" instead. When a subscriber is DELETED, the subscriber is unsubscribed from the list and all related analytics activity is removed from the customer account for the subscriber. Any references to clicks or opens are shown as "Deleted Subscriber" afterwards. Removes the subscriber and their activity history from the list. |
| `subscribers.deleteByEmail` | `aweber.api.subscribers.deleteByEmail` | `destructive` | Delete a subscriber and related information by the subscriber's email. If you just want to unsubscribe the subscriber, then make a PATCH request to set the status to "unsubscribed" instead. When a subscriber is DELETED, the subscriber is unsubscribed from the list and all related analytics activity is removed from the customer account for the subscriber. Any references to clicks or opens are shown as "Deleted Subscriber" afterwards. Removes the subscriber and their activity history from the list. |
| `subscribers.find` | `aweber.api.subscribers.find` | `read` | Find the collection of subscribers that match a search criteria for the specified account and list. All parameters match on the full value and are case sensitive. (Partial matches are NOT supported); For Date parameters, include the date as 'YYYY-MM-DD' or 'MM-DD-YYYY' and any subscriber matching the query will be returned. Date parameters are entered as single days, but may search multiple days depending on the parameter. For example: `subscribed_at=2017-07-16` or `subscribed_before=2018-12-25`; Values that are empty (or empty string) are treated the same as if they were omitted entirely. |
| `subscribers.findInAccount` | `aweber.api.subscribers.findInAccount` | `read` | Find the collection of subscribers that match a search criteria for the specified account across all lists. All parameters match on the full value and are case sensitive. (No partial matches are accepted); For Date parameters, include the date as 'YYYY-MM-DD' or 'MM-DD-YYYY' and any subscriber matching the query will be returned. Date parameters are entered as single days, but may search multiple days depending on the parameter. For example: `subscribed_at=2017-07-16` or `subscribed_before=2018-12-25`; Values that are empty (or empty string) are treated the same as if they were omitted entirely. If no search parameters are included, all subscribers from all lists will be returned. |
| `subscribers.get` | `aweber.api.subscribers.get` | `read` | Retrieve the information for the specified subscriber. |
| `subscribers.list` | `aweber.api.subscribers.list` | `read` | Get a paginated collection of subscribers under the specified account and list. The subscribers are returned in the order that they were added to the list starting with the oldest subscriber. The order can be changed using the `sort_order` query parameter. Returns one page of `entries`; `start` is the zero-based offset of the first entry and `size` takes up to 100 (100 by default). |
| `subscribers.listActivity` | `aweber.api.subscribers.listActivity` | `read` | Retrieve the analytics activity for a subscriber. The activity is returned as a chronological list of events and includes: When they subscribed to the list. When they verified their subscription. What messages were sent to them. When sent messages were opened. When links were clicked (if click tracking was enabled). When a subscriber made a sale or other TrackedEvent. Returns one page of `entries`; `start` is the zero-based offset of the first entry and `size` takes up to 100 (100 by default). |
| `subscribers.move` | `aweber.api.subscribers.move` | `destructive` | Move a subscriber from one list to another on the specified account. The subscriber will be unsubscribed from the original list and subscribed to the destination list without sending a verification message. By default, the subscriber will be set to the beginning of the followup sequence on the destination list. You can explicitly set the position in the followup list by specifying the `last_followup_message_number_sent` body parameter. With `enforce_custom_field_mapping` true, the move fails when the origin list's custom fields don't match the target list's (case-insensitive). Moves the subscriber to another list, which starts that list's follow-up series and campaigns. |
| `subscribers.update` | `aweber.api.subscribers.update` | `destructive` | Update the information for the specified subscriber by ID. Tags added here start the campaigns they trigger, `last_followup_message_number_sent` moves the subscriber in the follow-up series, and `status` unsubscribes them. |
| `subscribers.updateByEmail` | `aweber.api.subscribers.updateByEmail` | `destructive` | Update the information for the specified subscriber by email. Tags added here start the campaigns they trigger, `last_followup_message_number_sent` moves the subscriber in the follow-up series, and `status` unsubscribes them. |
| `webForms.get` | `aweber.api.webForms.get` | `read` | Retrieve single webform for a list. |
| `webForms.list` | `aweber.api.webForms.list` | `read` | Retrieve a collection of webforms for a list. Returns one page of `entries`; `start` is the zero-based offset of the first entry and `size` takes up to 100 (100 by default). |
| `webForms.listForAccount` | `aweber.api.webForms.listForAccount` | `read` | Retrieve webforms for all lists on an account. Returns one page of `entries`; `start` is the zero-based offset of the first entry and `size` takes up to 100 (100 by default). |
| `webFormSplitTests.get` | `aweber.api.webFormSplitTests.get` | `read` | Retrieve a specific webform split test. |
| `webFormSplitTests.getComponent` | `aweber.api.webFormSplitTests.getComponent` | `read` | Retrieve a collection of webform split test components. |
| `webFormSplitTests.list` | `aweber.api.webFormSplitTests.list` | `read` | Retrieve webform split tests for a list. Returns one page of `entries`; `start` is the zero-based offset of the first entry and `size` takes up to 100 (100 by default). |
| `webFormSplitTests.listComponents` | `aweber.api.webFormSplitTests.listComponents` | `read` | Retrieve a collection of webform split test components. Returns one page of `entries`; `start` is the zero-based offset of the first entry and `size` takes up to 100 (100 by default). |
| `webFormSplitTests.listForAccount` | `aweber.api.webFormSplitTests.listForAccount` | `read` | Retrieve webform split tests for all lists on an account. Returns one page of `entries`; `start` is the zero-based offset of the first entry and `size` takes up to 100 (100 by default). |

## Auth

Auth: OAuth 2.0. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/aweber

## License

Apache-2.0
