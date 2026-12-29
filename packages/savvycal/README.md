# @corsair-dev/savvycal

Schedule SavvyCal meetings, manage scheduling links and subscribe to calendar events.

## Install

```bash
pnpm add @corsair-dev/savvycal
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `events.cancel` | `savvycal.api.events.cancel` | `destructive` | Returns `404` when the event is already canceled or can't be canceled. This cancels the meeting and may notify its participants. |
| `events.create` | `savvycal.api.events.create` | `destructive` | Note about time slots: You'll only be able to create events that match an available time slot for the underlying scheduling link. You can use the Get available time slots endpoint to query for time slots. Note about conferencing: For some conferencing providers (like Zoom), the meeting information is not guaranteed to appear in the response body. If our initial attempt to create the meeting room fails, we will retry and attach the information to event later. This books the slot on the scheduling link and can notify the invitees. |
| `events.get` | `savvycal.api.events.get` | `read` | Get event in SavvyCal Meetings. |
| `events.list` | `savvycal.api.events.list` | `read` | When any filter value is invalid, such as an unparseable date, every filter uses its default. |
| `links.create` | `savvycal.api.links.create` | `write` | Creates the link in the current user's personal scope. |
| `links.createInScope` | `savvycal.api.links.createInScope` | `write` | Create a scheduling link in SavvyCal Meetings. |
| `links.delete` | `savvycal.api.links.delete` | `destructive` | Returns the link with state `deleted`. |
| `links.duplicate` | `savvycal.api.links.duplicate` | `write` | Duplicate a scheduling link in SavvyCal Meetings. |
| `links.get` | `savvycal.api.links.get` | `read` | Get a scheduling link in SavvyCal Meetings. |
| `links.list` | `savvycal.api.links.list` | `read` | List scheduling links in SavvyCal Meetings. |
| `links.toggle` | `savvycal.api.links.toggle` | `destructive` | Disable an active or pending link, or enable a disabled or archived link. An enabled link that can't take bookings yet becomes `pending`. |
| `links.update` | `savvycal.api.links.update` | `write` | Update a scheduling link in SavvyCal Meetings. |
| `slots.list` | `savvycal.api.slots.list` | `read` | If the link organizer has configured multiple durations, we'll return all possible time slots for each duration. For example, if the organizer allows schedulers to book either 30 or 60 minutes, then you may see slots that start at the same time (or overlap) with different durations: ```javascript [ { start_at: "2021-06-01T00:00:00Z", end_at: "2021-06-01T00:30:00Z", duration: 30, rank: 1 }, { start_at: "2021-06-01T00:00:00Z", end_at: "2021-06-01T01:00:00Z", duration: 60, rank: 1 } ] ``` If the organizer is using ranked availability, then the response may include slots with different `rank` values: ```javascript [ // A slot with "first" preference { start_at: "2021-06-01T00:00:00Z", end_at: "2021-06-01T00:30:00Z", duration: 30, rank: 1 }, // A slot with "second" preference { start_at: "2021-06-01T03:00:00Z", end_at: "2021-06-01T03:30:00Z", duration: 60, rank: 2 } ] ``` Slots with rank `1` are those the organizer prefers the most. Slots with rank `2` (and higher) will include all the slot times from lower ranks, plus additional times available in that rank. This means if you want to get the "expanded" availability (e.g. up to rank 2), you simply need to filter the list for slots where `rank === 2` (not where `rank === 1 \|\| rank === 2`). Here's some JavaScript pseudo-code to demonstrate: ```javascript const slots = await fetchSlots(); // Includes just the rank 1 times const preferredAvailability = slots.filter(({ rank }) => rank === 1); // Includes all rank 1 AND rank 2 times const expandedAvailability = slots.filter(({ rank }) => rank === 2); // Includes all rank 1, rank 2 and rank 3 times const moreExpandedAvailability = slots.filter(({ rank }) => rank === 3); ``` On a round robin link that rotates hosts evenly, the slots are the open times of the next host in the rotation. |
| `timeZones.get` | `savvycal.api.timeZones.get` | `read` | Get time zone in SavvyCal Meetings. |
| `timeZones.list` | `savvycal.api.timeZones.list` | `read` | List time zones in SavvyCal Meetings. |
| `users.me` | `savvycal.api.users.me` | `read` | Get current user in SavvyCal Meetings. |
| `webhookSubscriptions.create` | `savvycal.api.webhookSubscriptions.create` | `destructive` | Create webhook in SavvyCal Meetings. Deliveries go to the supplied URL. Copy the signing secret from SavvyCal after creating the subscription. |
| `webhookSubscriptions.delete` | `savvycal.api.webhookSubscriptions.delete` | `destructive` | Delete webhook in SavvyCal Meetings. |
| `webhookSubscriptions.get` | `savvycal.api.webhookSubscriptions.get` | `read` | Get webhook in SavvyCal Meetings. |
| `webhookSubscriptions.list` | `savvycal.api.webhookSubscriptions.list` | `read` | List webhooks in SavvyCal Meetings. |
| `workflowRules.list` | `savvycal.api.workflowRules.list` | `read` | List workflow rules in SavvyCal Meetings. |
| `workflows.list` | `savvycal.api.workflows.list` | `read` | Returns the workflows in scopes the current user manages. |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 16 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/savvycal

## License

Apache-2.0
