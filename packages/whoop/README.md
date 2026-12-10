# @corsair-dev/whoop

Read a WHOOP member's cycles, recovery, sleep, workouts, profile and body measurements through the WHOOP API v2, with signed webhooks for sleep, workout and recovery changes (13 operations).

## Install

```bash
pnpm add @corsair-dev/whoop
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `access.revoke` | `whoop.api.access.revoke` | `destructive` | Revoke the access token granted by the user. If the associated OAuth client is configured to receive webhooks, it will no longer receive them for this user. Ends the app's access to this member: the token stops working and WHOOP stops sending their webhooks. The member has to connect again to restore it. |
| `activityIds.getV2` | `whoop.api.activityIds.getV2` | `read` | Looks up the v2 UUID of an activity (a sleep or workout) from its v1 integer id, for data stored from the retired v1 API. |
| `bodyMeasurements.get` | `whoop.api.bodyMeasurements.get` | `read` | Retrieves the body measurements (height, weight, max heart rate) for the authenticated user. |
| `cycles.get` | `whoop.api.cycles.get` | `read` | Get the cycle for the specified ID. |
| `cycles.getSleep` | `whoop.api.cycles.getSleep` | `read` | Get the sleep for the specified cycle ID. |
| `cycles.list` | `whoop.api.cycles.list` | `read` | Get all physiological cycles for a user, paginated. Results are sorted by start time in descending order. Pages with `limit` (up to 25, 10 by default) and `nextToken` from the previous page. |
| `profile.get` | `whoop.api.profile.get` | `read` | Retrieves the basic profile information (name, email) for the authenticated user. `user_id` is the WHOOP user id webhook events name; the plugin stores it when the member signs in. |
| `recoveries.getForCycle` | `whoop.api.recoveries.getForCycle` | `read` | Get the recovery for a cycle. |
| `recoveries.list` | `whoop.api.recoveries.list` | `read` | Get all recoveries for a user, paginated. Results are sorted by start time of the related sleep in descending order. Pages with `limit` (up to 25, 10 by default) and `nextToken` from the previous page. |
| `sleeps.get` | `whoop.api.sleeps.get` | `read` | Get the sleep for the specified ID. |
| `sleeps.list` | `whoop.api.sleeps.list` | `read` | Get all sleeps for a user, paginated. Results are sorted by start time in descending order. Pages with `limit` (up to 25, 10 by default) and `nextToken` from the previous page. |
| `workouts.get` | `whoop.api.workouts.get` | `read` | Get the workout for the specified ID. |
| `workouts.list` | `whoop.api.workouts.list` | `read` | Get all workouts for a user, paginated. Results are sorted by start time in descending order. Pages with `limit` (up to 25, 10 by default) and `nextToken` from the previous page. |

## Auth

Auth: OAuth 2.0. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 6 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/whoop

## License

Apache-2.0
