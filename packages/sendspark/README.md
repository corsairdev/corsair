# @corsair-dev/sendspark

Manage Sendspark dynamic video campaigns, prospects, transcripts, webhooks, and video-minute bundles.

## Install

```bash
pnpm add @corsair-dev/sendspark
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `campaigns.create` | `sendspark.api.campaigns.create` | `write` | Create a dynamic video campaign in the workspace, optionally selecting its folder. |
| `campaigns.get` | `sendspark.api.campaigns.get` | `read` | Fetch the settings and details for one workspace dynamic video campaign. |
| `campaigns.getSettings` | `sendspark.api.campaigns.getSettings` | `read` | Read the workspace defaults used for dynamic video campaigns. |
| `campaigns.list` | `sendspark.api.campaigns.list` | `read` | List dynamic video campaigns in a workspace. Use offset and limit to page through the results. |
| `campaigns.updateSettings` | `sendspark.api.campaigns.updateSettings` | `write` | Change the settings for an existing dynamic video campaign. |
| `health.get` | `sendspark.api.health.get` | `read` | Check the availability of the Sendspark API gateway. |
| `prospects.add` | `sendspark.api.prospects.add` | `destructive` | Add a prospect and generate a personalized video. Explicitly authorize charges above the plan limit. |
| `prospects.addBulk` | `sendspark.api.prospects.addBulk` | `destructive` | Add a prospect list and generate videos. Explicitly authorize charges above the plan limit. This endpoint allows one request per minute. |
| `prospects.generate` | `sendspark.api.prospects.generate` | `destructive` | Start generation for the existing dynamic campaign prospect list. Generation can consume paid minutes. |
| `prospects.generateByCampaign` | `sendspark.api.prospects.generateByCampaign` | `destructive` | Start generation for the existing prospect list on the dynamic video engine route. Generation can consume paid minutes. |
| `prospects.getByEmail` | `sendspark.api.prospects.getByEmail` | `read` | Find a prospect and their generated video URLs by email within a dynamic campaign. |
| `prospects.updateBackgroundUrls` | `sendspark.api.prospects.updateBackgroundUrls` | `destructive` | Replace prospect background URLs in bulk using their email domains. |
| `transcripts.get` | `sendspark.api.transcripts.get` | `read` | Read an existing transcript. Request JSON, WebVTT or SubRip with the format query parameter. |
| `transcripts.getStatus` | `sendspark.api.transcripts.getStatus` | `read` | Check whether a campaign video transcript is ready. This does not start transcription. |
| `videoMinutes.addMinutes` | `sendspark.api.videoMinutes.addMinutes` | `destructive` | Increase the size of an active video minute bundle. The workspace can incur an additional charge. |
| `videoMinutes.cancelBundle` | `sendspark.api.videoMinutes.cancelBundle` | `destructive` | Schedule an active video minute bundle to stop renewing at the end of the current billing period. |
| `videoMinutes.listBundles` | `sendspark.api.videoMinutes.listBundles` | `read` | Read the workspace minute balance and supported minute bundle packages. |
| `webhooks.create` | `sendspark.api.webhooks.create` | `destructive` | Register an endpoint for Sendspark events and optionally limit it to campaigns and event types. |
| `webhooks.delete` | `sendspark.api.webhooks.delete` | `destructive` | Remove a webhook subscription from the workspace. |
| `webhooks.update` | `sendspark.api.webhooks.update` | `destructive` | Change a subscription destination, campaign scope or set of subscribed events. |
| `workspaces.getIdentifier` | `sendspark.api.workspaces.getIdentifier` | `read` | Find the workspace associated with the API key used for the connection. |
| `workspaces.list` | `sendspark.api.workspaces.list` | `read` | List the workspaces available to the current Sendspark user. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/sendspark

## License

Apache-2.0
