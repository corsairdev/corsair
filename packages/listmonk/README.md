# @corsair-dev/listmonk

Manage self-hosted listmonk subscribers, lists, campaigns, templates and bounces, and send transactional email.

## Install

```bash
pnpm add @corsair-dev/listmonk
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `bounces.delete` | `listmonk.api.bounces.delete` | `destructive` | handles bounce deletion, either a single one (ID in the URI), or a list. |
| `bounces.deleteMany` | `listmonk.api.bounces.deleteMany` | `destructive` | handles deletion of bounce records. |
| `bounces.get` | `listmonk.api.bounces.get` | `read` | handles retrieval of bounce record by id |
| `bounces.list` | `listmonk.api.bounces.list` | `read` | handles retrieval of bounce records. |
| `campaigns.create` | `listmonk.api.campaigns.create` | `destructive` | handles campaign creation |
| `campaigns.createCampaignContentById` | `listmonk.api.campaigns.createCampaignContentById` | `destructive` | handles campaign content (body) format conversions. |
| `campaigns.delete` | `listmonk.api.campaigns.delete` | `destructive` | deletes specified campaign |
| `campaigns.get` | `listmonk.api.campaigns.get` | `read` | handles retrieval of campaigns. |
| `campaigns.getCampaignAnalytics` | `listmonk.api.campaigns.getCampaignAnalytics` | `read` | retrieves view counts for a campaign. |
| `campaigns.getRunningCampaignStats` | `listmonk.api.campaigns.getRunningCampaignStats` | `read` | returns stats of a given set of campaign IDs. |
| `campaigns.list` | `listmonk.api.campaigns.list` | `read` | handles retrieval of campaigns |
| `campaigns.testCampaignById` | `listmonk.api.campaigns.testCampaignById` | `destructive` | handles sending of campaign message to arbitrary subscribers for testing |
| `campaigns.update` | `listmonk.api.campaigns.update` | `destructive` | handle updation of campaign |
| `campaigns.updateCampaignArchiveById` | `listmonk.api.campaigns.updateCampaignArchiveById` | `destructive` | handles campaign status modification |
| `campaigns.updateCampaignStatusById` | `listmonk.api.campaigns.updateCampaignStatusById` | `destructive` | handles campaign status modification |
| `dashboard.getDashboardCharts` | `listmonk.api.dashboard.getDashboardCharts` | `read` | returns chart data points to render on the dashboard. |
| `dashboard.getDashboardCounts` | `listmonk.api.dashboard.getDashboardCounts` | `read` | returns stats counts to show on the dashboard |
| `health.getHealthCheck` | `listmonk.api.health.getHealthCheck` | `read` | healthcheck endpoint |
| `imports.getImportSubscribers` | `listmonk.api.imports.getImportSubscribers` | `read` | returns import status. |
| `imports.stopImportSubscribers` | `listmonk.api.imports.stopImportSubscribers` | `destructive` | sends a stop signal to the importer. |
| `lists.create` | `listmonk.api.lists.create` | `write` | handles list creation |
| `lists.delete` | `listmonk.api.lists.delete` | `destructive` | handles list deletion, either a single one (ID in the URI), or a list. |
| `lists.get` | `listmonk.api.lists.get` | `read` | retrieves lists with additional metadata like subscriber counts. This may be slow. |
| `lists.list` | `listmonk.api.lists.list` | `read` | retrieves lists with additional metadata like subscriber counts. This may be slow. |
| `lists.update` | `listmonk.api.lists.update` | `write` | handles list modification |
| `media.delete` | `listmonk.api.media.delete` | `destructive` | handles deletion of uploaded media. |
| `media.get` | `listmonk.api.media.get` | `read` | handles retrieval of uploaded media. |
| `media.list` | `listmonk.api.media.list` | `read` | handles retrieval of uploaded media. |
| `public.getPublicLists` | `listmonk.api.public.getPublicLists` | `read` | returns the list of public lists with minimal fields |
| `public.handlePublicSubscription` | `listmonk.api.public.handlePublicSubscription` | `destructive` | Requires app.enable_public_subscription_api (disabled by default). Independent of the public subscription page and does not enforce CAPTCHA. Configure rate limits or access restrictions at your reverse proxy as needed. |
| `subscribers.blocklistSubscribersQuery` | `listmonk.api.subscribers.blocklistSubscribersQuery` | `destructive` | bulk blocklists subscribers based on an arbitrary SQL expression. |
| `subscribers.create` | `listmonk.api.subscribers.create` | `destructive` | handles creation of new subscriber |
| `subscribers.delete` | `listmonk.api.subscribers.delete` | `destructive` | handles subscriber deletion based on id |
| `subscribers.deleteMany` | `listmonk.api.subscribers.deleteMany` | `destructive` | handles subscribers deletion |
| `subscribers.deleteSubscriberBouncesById` | `listmonk.api.subscribers.deleteSubscriberBouncesById` | `destructive` | deletes a subscriber's bounce records |
| `subscribers.deleteSubscriberByQuery` | `listmonk.api.subscribers.deleteSubscriberByQuery` | `destructive` | bulk deletes based on an arbitrary SQL expression. |
| `subscribers.exportSubscriberDataByID` | `listmonk.api.subscribers.exportSubscriberDataByID` | `read` | retrieves a subscriber's profile |
| `subscribers.get` | `listmonk.api.subscribers.get` | `read` | handles the retrieval of a single subscriber by ID. |
| `subscribers.getSubscriberBouncesById` | `listmonk.api.subscribers.getSubscriberBouncesById` | `read` | retrieves a subscriber's bounce records |
| `subscribers.list` | `listmonk.api.subscribers.list` | `read` | returns all subscribers. |
| `subscribers.manageBlocklistBySubscriberList` | `listmonk.api.subscribers.manageBlocklistBySubscriberList` | `destructive` | handles blocklisting of subscriber list |
| `subscribers.manageBlocklistSubscribersById` | `listmonk.api.subscribers.manageBlocklistSubscribersById` | `destructive` | handles the blocklisting of one or more subscribers. |
| `subscribers.manageSubscriberListById` | `listmonk.api.subscribers.manageSubscriberListById` | `destructive` | handles bulk addition or removal of subscribers for a specified list id |
| `subscribers.manageSubscriberLists` | `listmonk.api.subscribers.manageSubscriberLists` | `destructive` | handles bulk addition or removal of subscribers |
| `subscribers.manageSubscriberListsByQuery` | `listmonk.api.subscribers.manageSubscriberListsByQuery` | `destructive` | bulk adds/removes/unsubscribes subscribers from one or more lists based on an arbitrary SQL expression. |
| `subscribers.subscriberSendOptinById` | `listmonk.api.subscribers.subscriberSendOptinById` | `destructive` | sends an optin confirmation e-mail to a subscriber. |
| `subscribers.update` | `listmonk.api.subscribers.update` | `destructive` | modify subscriber data |
| `templates.create` | `listmonk.api.templates.create` | `write` | handles template creation |
| `templates.delete` | `listmonk.api.templates.delete` | `destructive` | handles deletion of templates |
| `templates.get` | `listmonk.api.templates.get` | `read` | handles retrieval of templates |
| `templates.list` | `listmonk.api.templates.list` | `read` | handles retrieval of templates |
| `templates.setDefaultTemplateById` | `listmonk.api.templates.setDefaultTemplateById` | `write` | handles template modification. |
| `templates.update` | `listmonk.api.templates.update` | `write` | handles template modification |
| `transactional.send` | `listmonk.api.transactional.send` | `destructive` | send message to a subscriber |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/listmonk

## License

Apache-2.0
