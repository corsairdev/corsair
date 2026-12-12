# @corsair-dev/coros

Read COROS training data, sync structured workouts, and upload routes or activities.

## Install

```bash
pnpm add @corsair-dev/coros
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getBinding` | `coros.api.account.getBinding` | `read` | Read the binding status for the linked COROS user. |
| `account.getProfile` | `coros.api.account.getProfile` | `read` | Read the user profile and total running statistics. |
| `daily.list` | `coros.api.daily.list` | `read` | List daily measurements by date. Sleep detail availability depends on COROS permissions. |
| `routes.upload` | `coros.api.routes.upload` | `destructive` | Upload a GPX or KML route of up to 50 MB. |
| `training.deleteScheduleWorkouts` | `coros.api.training.deleteScheduleWorkouts` | `destructive` | Delete unexecuted workouts in today’s or a future schedule. |
| `training.pushSchedule` | `coros.api.training.pushSchedule` | `destructive` | Sync a schedule of up to 30 workouts over one year. The provider can delete workouts removed from the schedule. |
| `training.pushWorkout` | `coros.api.training.pushWorkout` | `destructive` | Push one structured workout to the athlete’s COROS account. |
| `workouts.getUpload` | `coros.api.workouts.getUpload` | `read` | Read the processing status of a queued FIT upload. |
| `workouts.list` | `coros.api.workouts.list` | `read` | List workout summaries within one date range. Query at most 30 days from the last three months. |
| `workouts.startUpload` | `coros.api.workouts.startUpload` | `destructive` | Queue one FIT upload and return an upload ID. |
| `workouts.upload` | `coros.api.workouts.upload` | `destructive` | Upload one FIT activity and return its COROS workout ID. |

## Auth

Auth: OAuth 2.0. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 2 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/coros

## License

Apache-2.0
