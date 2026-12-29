# @corsair-dev/avoma

Manage Avoma calls, meetings, scorecards, templates, and webhooks (54 operations).

## Install

```bash
pnpm add @corsair-dev/avoma
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `calls.create` | `avoma.api.calls.create` | `destructive` | Register an external call with Avoma for recording and analysis. |
| `calls.get` | `avoma.api.calls.get` | `read` | Retrieve the Avoma call registered with this external identifier. |
| `calls.list` | `avoma.api.calls.list` | `read` | List calls using the Avoma API. |
| `calls.update` | `avoma.api.calls.update` | `destructive` | Update an external call already registered in Avoma. |
| `customCategories.get` | `avoma.api.customCategories.get` | `read` | Get Custom Category using the Avoma API. |
| `customCategories.list` | `avoma.api.customCategories.list` | `read` | List Custom Categories. |
| `engagement.get` | `avoma.api.engagement.get` | `read` | Get Engagement Metrics for Specific User. |
| `engagement.getSummary` | `avoma.api.engagement.getSummary` | `read` | Get Overall Engagement Summary for All Users. |
| `engagement.getUserSummary` | `avoma.api.engagement.getUserSummary` | `read` | Get Engagement Summary for Specific User's Participants. |
| `engagement.list` | `avoma.api.engagement.list` | `read` | List Engagement Metrics for All Users. |
| `meetingOutcomes.create` | `avoma.api.meetingOutcomes.create` | `write` | Create Meeting Outcome. |
| `meetingOutcomes.delete` | `avoma.api.meetingOutcomes.delete` | `destructive` | Delete Meeting Outcome. |
| `meetingOutcomes.get` | `avoma.api.meetingOutcomes.get` | `read` | Get Meeting Outcome using the Avoma API. |
| `meetingOutcomes.list` | `avoma.api.meetingOutcomes.list` | `read` | List Meeting Outcomes. |
| `meetingOutcomes.update` | `avoma.api.meetingOutcomes.update` | `write` | Update Meeting Outcome. |
| `meetings.drop` | `avoma.api.meetings.drop` | `destructive` | Stop the Avoma meeting assistant for the selected meeting. |
| `meetings.get` | `avoma.api.meetings.get` | `read` | Retrieve the Avoma meeting by its UUID. |
| `meetings.getInsights` | `avoma.api.meetings.getInsights` | `read` | Get Meeting Insights. |
| `meetings.list` | `avoma.api.meetings.list` | `read` | List meetings using the Avoma API. |
| `meetingSegments.list` | `avoma.api.meetingSegments.list` | `read` | Get Meeting segments. |
| `meetingSentiments.list` | `avoma.api.meetingSentiments.list` | `read` | Get Meeting Sentiments. |
| `meetingTypes.create` | `avoma.api.meetingTypes.create` | `write` | Create Meeting Type using the Avoma API. |
| `meetingTypes.delete` | `avoma.api.meetingTypes.delete` | `destructive` | Delete Meeting Type using the Avoma API. |
| `meetingTypes.get` | `avoma.api.meetingTypes.get` | `read` | Get Meeting Type using the Avoma API. |
| `meetingTypes.list` | `avoma.api.meetingTypes.list` | `read` | List Meeting Types using the Avoma API. |
| `meetingTypes.update` | `avoma.api.meetingTypes.update` | `write` | Update Meeting Type using the Avoma API. |
| `notes.list` | `avoma.api.notes.list` | `read` | List Notes using the Avoma API. |
| `recordings.get` | `avoma.api.recordings.get` | `read` | Get Recording using recording uuid. |
| `recordings.list` | `avoma.api.recordings.list` | `read` | Get Recording using the Avoma API. |
| `revenueIntel.getTimeline` | `avoma.api.revenueIntel.getTimeline` | `read` | Get aggregated timeline engagement metrics. |
| `revenueIntel.listTimelineDetails` | `avoma.api.revenueIntel.listTimelineDetails` | `read` | Get detailed engagement records with pagination. |
| `scorecardEvaluations.list` | `avoma.api.scorecardEvaluations.list` | `read` | List Scorecard Evaluations. |
| `scorecards.get` | `avoma.api.scorecards.get` | `read` | Retrieve a Specific Scorecard Template. |
| `scorecards.list` | `avoma.api.scorecards.list` | `read` | List Scorecard Templates. |
| `smartCategories.create` | `avoma.api.smartCategories.create` | `write` | Create the smart category settings. |
| `smartCategories.get` | `avoma.api.smartCategories.get` | `read` | Get Smart Categories. |
| `smartCategories.list` | `avoma.api.smartCategories.list` | `read` | List Smart Categories. |
| `smartCategories.update` | `avoma.api.smartCategories.update` | `write` | Update the smart category settings. |
| `snippets.list` | `avoma.api.snippets.list` | `read` | List Meeting Snippets. |
| `templates.create` | `avoma.api.templates.create` | `write` | Create Template using the Avoma API. |
| `templates.get` | `avoma.api.templates.get` | `read` | Get Templates using the Avoma API. |
| `templates.list` | `avoma.api.templates.list` | `read` | List Templates using the Avoma API. |
| `templates.update` | `avoma.api.templates.update` | `write` | Update Template using the Avoma API. |
| `transcriptions.get` | `avoma.api.transcriptions.get` | `read` | Get Transcription using the Avoma API. |
| `transcriptions.list` | `avoma.api.transcriptions.list` | `read` | List Transcriptions using the Avoma API. |
| `users.get` | `avoma.api.users.get` | `read` | Retrieve the Avoma user by their UUID. |
| `users.list` | `avoma.api.users.list` | `read` | List users using the Avoma API. |
| `webhooks.clearSigningSecret` | `avoma.api.webhooks.clearSigningSecret` | `destructive` | Clear Webhook Signing Secret. |
| `webhooks.create` | `avoma.api.webhooks.create` | `write` | Create Webhook Subscription. |
| `webhooks.delete` | `avoma.api.webhooks.delete` | `destructive` | Delete (Deactivate) Webhook Subscription. |
| `webhooks.getSigningSecret` | `avoma.api.webhooks.getSigningSecret` | `destructive` | Get Webhook Signing Secret. |
| `webhooks.list` | `avoma.api.webhooks.list` | `read` | List Webhook Subscriptions. |
| `webhooks.rotateSigningSecret` | `avoma.api.webhooks.rotateSigningSecret` | `destructive` | Rotate Webhook Signing Secret. Immediately update the receiving account webhook signature. Replace or remove an explicit webhookSecret option only when rotating the default tenant secret. |
| `webhooks.setSigningSecret` | `avoma.api.webhooks.setSigningSecret` | `destructive` | Set Webhook Signing Secret. Immediately update the receiving account webhook signature. Replace or remove an explicit webhookSecret option only when rotating the default tenant secret. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 4 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/avoma

## License

Apache-2.0
