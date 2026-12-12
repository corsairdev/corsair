# @corsair-dev/hevy

Read and update your Hevy workouts, routines, exercise notes and body measurements.

## Install

```bash
pnpm add @corsair-dev/hevy
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `bodyMeasurements.create` | `hevy.api.bodyMeasurements.create` | `write` | Create a body measurement entry for a given date. Returns 409 if an entry already exists for that date. |
| `bodyMeasurements.get` | `hevy.api.bodyMeasurements.get` | `read` | Get a single body measurement by date. |
| `bodyMeasurements.list` | `hevy.api.bodyMeasurements.list` | `read` | Get a paginated list of body measurements for the authenticated user. |
| `bodyMeasurements.replaceImage` | `hevy.api.bodyMeasurements.replaceImage` | `destructive` | Replace the progress picture on an existing measurement with a JPEG, PNG, or WebP image up to 10 MB and 50 megapixels. |
| `bodyMeasurements.update` | `hevy.api.bodyMeasurements.update` | `destructive` | Update an existing body measurement entry for a given date. All fields are overwritten; omitted fields are set to null. |
| `exerciseHistory.list` | `hevy.api.exerciseHistory.list` | `read` | Get exercise history for a specific exercise template. |
| `exerciseTemplates.create` | `hevy.api.exerciseTemplates.create` | `write` | Create a new custom exercise template. |
| `exerciseTemplates.get` | `hevy.api.exerciseTemplates.get` | `read` | Get a single exercise template by id. |
| `exerciseTemplates.list` | `hevy.api.exerciseTemplates.list` | `read` | Get a paginated list of exercise templates available on the account. |
| `pinnedNotes.create` | `hevy.api.pinnedNotes.create` | `write` | Pin a note to an exercise template for the account authenticated by the personal API key. |
| `pinnedNotes.delete` | `hevy.api.pinnedNotes.delete` | `destructive` | Delete a pinned note for the account authenticated by the personal API key. |
| `pinnedNotes.list` | `hevy.api.pinnedNotes.list` | `read` | Get a paginated list of the notes the user pinned to exercise templates, oldest first. Notes on workout and routine exercises are returned with their workout or routine. |
| `pinnedNotes.update` | `hevy.api.pinnedNotes.update` | `write` | Update the content of a pinned note. |
| `routineFolders.create` | `hevy.api.routineFolders.create` | `write` | Create a new routine folder. The folder will be created at index 0, and all other folders will have their indexes incremented. |
| `routineFolders.get` | `hevy.api.routineFolders.get` | `read` | Get a single routine folder by id for the account authenticated by the personal API key. |
| `routineFolders.list` | `hevy.api.routineFolders.list` | `read` | Get a paginated list of routine folders available on the account. |
| `routines.create` | `hevy.api.routines.create` | `write` | Create a new routine for the account authenticated by the personal API key. |
| `routines.get` | `hevy.api.routines.get` | `read` | Get a routine by its Id for the account authenticated by the personal API key. |
| `routines.list` | `hevy.api.routines.list` | `read` | Get a paginated list of routines for the account authenticated by the personal API key. |
| `routines.update` | `hevy.api.routines.update` | `write` | Update an existing routine for the account authenticated by the personal API key. |
| `user.get` | `hevy.api.user.get` | `read` | Get user info for the account authenticated by the personal API key. |
| `workouts.count` | `hevy.api.workouts.count` | `read` | Get the total number of workouts on the account. |
| `workouts.create` | `hevy.api.workouts.create` | `destructive` | Create a new workout for the account authenticated by the personal API key. |
| `workouts.get` | `hevy.api.workouts.get` | `read` | Get a single workout’s complete details by the workoutId. |
| `workouts.list` | `hevy.api.workouts.list` | `read` | Get a paginated list of workouts for the account authenticated by the personal API key. |
| `workouts.listEvents` | `hevy.api.workouts.listEvents` | `read` | Returns a paginated array of workout events, indicating updates or deletions. |
| `workouts.update` | `hevy.api.workouts.update` | `destructive` | Update an existing workout for the account authenticated by the personal API key. |
| `workouts.uploadImage` | `hevy.api.workouts.uploadImage` | `destructive` | Append a JPEG, PNG, or WebP image up to 10 MB and 50 megapixels. A workout can have up to three images and videos in total. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/hevy

## License

Apache-2.0
