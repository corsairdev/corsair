# @corsair-dev/novu

Send notifications through Novu workflows, look up subscribers and why a message failed, and manage topics, templates and channels.

## Install

```bash
pnpm add @corsair-dev/novu
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `activity.get` | `novu.api.activity.get` | `read` | Get one workflow run with the log, status and message of each step. |
| `activity.list` | `novu.api.activity.list` | `read` | List workflow runs with their steps and errors, newest first. Filter by workflow, subscriber, channel or transactionId. |
| `agents.addIntegration` | `novu.api.agents.addIntegration` | `destructive` | Let an agent answer in a channel. People there can talk to it. |
| `agents.callPlatform` | `novu.api.agents.callPlatform` | `destructive` | Call the chat platform's own API with an agent's saved access, such as Slack `conversations.list`. It can post, change or delete anything the agent's access allows. |
| `agents.create` | `novu.api.agents.create` | `destructive` | Create an agent. A managed one runs on an AI provider account and uses its credits. |
| `agents.get` | `novu.api.agents.get` | `read` | Get one agent with its settings. |
| `agents.list` | `novu.api.agents.list` | `read` | List the AI agents that answer in chat and email. |
| `agents.listIntegrations` | `novu.api.agents.listIntegrations` | `read` | List the channels an agent answers in. |
| `agents.remove` | `novu.api.agents.remove` | `destructive` | Delete an agent and take it out of the workflows that use it. deleteFromProvider also archives it at the AI provider. |
| `agents.removeIntegration` | `novu.api.agents.removeIntegration` | `destructive` | Stop an agent from answering in a channel. |
| `agents.update` | `novu.api.agents.update` | `destructive` | Change an agent's name, behavior, addresses or whether it is on. |
| `agents.updateIntegration` | `novu.api.agents.updateIntegration` | `destructive` | Change which channel or events an agent link uses. |
| `channelEndpoints.create` | `novu.api.channelEndpoints.create` | `destructive` | Set where a subscriber is reached in chat, such as a Slack channel or user. Later messages go there. |
| `channelEndpoints.get` | `novu.api.channelEndpoints.get` | `read` | Get one chat destination. Webhook addresses and tokens are left out. |
| `channelEndpoints.list` | `novu.api.channelEndpoints.list` | `read` | List where a subscriber is reached in chat, such as a Slack channel. Webhook addresses and tokens are left out. |
| `channelEndpoints.remove` | `novu.api.channelEndpoints.remove` | `destructive` | Delete a chat destination. The subscriber gets no more messages there. |
| `channelEndpoints.update` | `novu.api.channelEndpoints.update` | `destructive` | Change where a chat destination points. Later messages go there. |
| `connections.create` | `novu.api.connections.create` | `destructive` | Save a connected workspace with its access token, so workflows can post there. |
| `connections.get` | `novu.api.connections.get` | `read` | Get one connected workspace. Its tokens are left out. |
| `connections.list` | `novu.api.connections.list` | `read` | List connected workspaces, such as a customer's Slack. Tokens are left out. |
| `connections.remove` | `novu.api.connections.remove` | `destructive` | Delete a connected workspace. Messages to it fail. |
| `connections.update` | `novu.api.connections.update` | `destructive` | Replace a connection's workspace and access token. |
| `contexts.create` | `novu.api.contexts.create` | `write` | Create a context with its data. |
| `contexts.get` | `novu.api.contexts.get` | `read` | Get one context. |
| `contexts.list` | `novu.api.contexts.list` | `read` | List contexts, such as the tenants or apps messages belong to. |
| `contexts.remove` | `novu.api.contexts.remove` | `destructive` | Delete a context. |
| `contexts.update` | `novu.api.contexts.update` | `write` | Replace a context's data. Messages use it next time. |
| `domainRoutes.create` | `novu.api.domainRoutes.create` | `destructive` | Send the email of an address to an agent or a webhook. |
| `domainRoutes.get` | `novu.api.domainRoutes.get` | `read` | Get one address of a domain. |
| `domainRoutes.list` | `novu.api.domainRoutes.list` | `read` | List which addresses of a domain go to which agent or webhook. |
| `domainRoutes.remove` | `novu.api.domainRoutes.remove` | `destructive` | Stop receiving email at an address. |
| `domainRoutes.test` | `novu.api.domainRoutes.test` | `destructive` | Send a test email through an address to its agent or webhook, which acts on it. dryRun only shows what would be sent. |
| `domainRoutes.update` | `novu.api.domainRoutes.update` | `destructive` | Change where the email of an address goes. |
| `domains.checkAutoConfigure` | `novu.api.domains.checkAutoConfigure` | `read` | Check whether a domain's DNS provider can be set up automatically. |
| `domains.create` | `novu.api.domains.create` | `destructive` | Add a domain that receives email. The reply lists the DNS records to add. |
| `domains.diagnose` | `novu.api.domains.diagnose` | `read` | Check a domain's DNS for email and list what is wrong. |
| `domains.get` | `novu.api.domains.get` | `read` | Get one domain with its DNS records and status. |
| `domains.list` | `novu.api.domains.list` | `read` | List the domains that receive email. |
| `domains.remove` | `novu.api.domains.remove` | `destructive` | Delete a domain with its routes. Email to it no longer arrives. |
| `domains.update` | `novu.api.domains.update` | `write` | Replace a domain's own data fields. |
| `domains.verify` | `novu.api.domains.verify` | `write` | Check a domain's DNS records again and update its status. |
| `environments.compare` | `novu.api.environments.compare` | `read` | Compare the workflows and layouts of two environments. Use the secret key of the target environment. |
| `environments.create` | `novu.api.environments.create` | `destructive` | Create an environment. Copy its secret key from the dashboard. |
| `environments.list` | `novu.api.environments.list` | `read` | List the environments of the organization. API keys are left out. |
| `environments.listTags` | `novu.api.environments.listTags` | `read` | List the workflow tags used in an environment. |
| `environments.publish` | `novu.api.environments.publish` | `destructive` | Publish workflows, layouts and agents from Development to another environment, all of them unless you name some in resources. What Development no longer has is deleted there. Set dryRun to see the changes first. Use the secret key of the target environment. |
| `environments.remove` | `novu.api.environments.remove` | `destructive` | Delete an environment with everything in it. This can't be undone. |
| `environments.update` | `novu.api.environments.update` | `destructive` | Change an environment's name, color, inbound domain or bridge address. |
| `events.broadcast` | `novu.api.events.broadcast` | `destructive` | Send a workflow to every subscriber in the environment. This can reach everyone. |
| `events.cancel` | `novu.api.events.cancel` | `destructive` | Cancel what a trigger still has waiting, such as delays and digests. Messages already sent stay sent. |
| `events.trigger` | `novu.api.events.trigger` | `destructive` | Send a workflow to up to 100 subscribers or topics. It can email, text, push and chat to them. Only a reply with status processed was queued: a workflow that is off or has no steps is acknowledged and sends nothing. A person given as an object in to or actor is saved over their stored profile. Send transactionId: Novu ignores a later repeat of it for as long as the plan keeps it. |
| `events.triggerMany` | `novu.api.events.triggerMany` | `destructive` | Send up to 100 workflow triggers in one call. Each one takes the fields of events.trigger. |
| `inbox.archive` | `novu.api.inbox.archive` | `write` | Archive one inbox notification. |
| `inbox.archiveAll` | `novu.api.inbox.archiveAll` | `write` | Archive every matching notification. Without a filter it covers the whole inbox. |
| `inbox.archiveRead` | `novu.api.inbox.archiveRead` | `write` | Archive every matching notification that is already read. |
| `inbox.completeAction` | `novu.api.inbox.completeAction` | `write` | Mark the primary or secondary button of a notification as done. |
| `inbox.count` | `novu.api.inbox.count` | `read` | Count a subscriber's inbox notifications for up to 30 filters. |
| `inbox.list` | `novu.api.inbox.list` | `read` | List the notifications in a subscriber's inbox, newest first. Pass the last ID as after while hasMore is true. |
| `inbox.markAllRead` | `novu.api.inbox.markAllRead` | `write` | Mark every matching notification as read. Without a filter it covers the whole inbox. |
| `inbox.markRead` | `novu.api.inbox.markRead` | `write` | Mark one inbox notification as read. |
| `inbox.markSeen` | `novu.api.inbox.markSeen` | `write` | Mark notifications as seen, by ID or by filter. Without either it covers the whole inbox. |
| `inbox.markUnread` | `novu.api.inbox.markUnread` | `write` | Mark one inbox notification as unread. |
| `inbox.remove` | `novu.api.inbox.remove` | `destructive` | Delete one inbox notification. This can't be undone. |
| `inbox.removeAll` | `novu.api.inbox.removeAll` | `destructive` | Delete every notification that matches all the filters you give. Without a filter it empties the whole inbox. This can't be undone. |
| `inbox.revertAction` | `novu.api.inbox.revertAction` | `write` | Set a notification's button back to not done. |
| `inbox.snooze` | `novu.api.inbox.snooze` | `write` | Hide one inbox notification until a time. |
| `inbox.unarchive` | `novu.api.inbox.unarchive` | `write` | Bring one inbox notification back from the archive. |
| `inbox.unsnooze` | `novu.api.inbox.unsnooze` | `write` | Show a snoozed inbox notification again. |
| `integrations.autoConfigure` | `novu.api.integrations.autoConfigure` | `destructive` | Set up a provider's webhook to Novu, so delivery and opens are tracked. It makes a signing key at the provider. The webhook address is left out. |
| `integrations.create` | `novu.api.integrations.create` | `destructive` | Add a provider with its credentials. An active one can send right away. |
| `integrations.list` | `novu.api.integrations.list` | `read` | List the email, SMS, push, chat and in-app providers. Credentials are left out. |
| `integrations.listActive` | `novu.api.integrations.listActive` | `read` | List the providers that are turned on. Credentials are left out. |
| `integrations.remove` | `novu.api.integrations.remove` | `destructive` | Delete a provider. Its messages fail or go through another one. |
| `integrations.setPrimary` | `novu.api.integrations.setPrimary` | `destructive` | Make a provider the one its channel uses first. |
| `integrations.update` | `novu.api.integrations.update` | `destructive` | Change a provider's name, credentials, conditions or whether it is on. Credentials you send replace the old ones as a whole. |
| `layouts.create` | `novu.api.layouts.create` | `write` | Create an email layout. |
| `layouts.duplicate` | `novu.api.layouts.duplicate` | `write` | Copy an email layout under a new name. |
| `layouts.get` | `novu.api.layouts.get` | `read` | Get one email layout with its content. |
| `layouts.getUsage` | `novu.api.layouts.getUsage` | `read` | List the workflows that use a layout. |
| `layouts.list` | `novu.api.layouts.list` | `read` | List email layouts. |
| `layouts.preview` | `novu.api.layouts.preview` | `read` | Preview a layout with sample data. Nothing is sent. |
| `layouts.remove` | `novu.api.layouts.remove` | `destructive` | Delete an email layout. |
| `layouts.replace` | `novu.api.layouts.replace` | `destructive` | Replace an email layout's name and content. Every workflow that uses it sends the new one. |
| `messages.list` | `novu.api.messages.list` | `read` | List messages by channel, subscriber or transactionId, with their status and errors. |
| `messages.remove` | `novu.api.messages.remove` | `destructive` | Delete one message. It leaves the subscriber's inbox too. This can't be undone. |
| `messages.removeByTransaction` | `novu.api.messages.removeByTransaction` | `destructive` | Delete every message of one trigger, for all channels or one. This can't be undone. |
| `preferences.get` | `novu.api.preferences.get` | `read` | Read which channels a subscriber wants, overall and for each workflow. |
| `preferences.update` | `novu.api.preferences.update` | `destructive` | Change which channels a subscriber gets messages on, overall or for one workflow. This is their own choice, so change it only when they asked. |
| `preferences.updateMany` | `novu.api.preferences.updateMany` | `destructive` | Change a subscriber's channels for several workflows. This is their own choice, so change it only when they asked. |
| `requestLogs.get` | `novu.api.requestLogs.get` | `read` | Get one API request and what it started. |
| `requestLogs.list` | `novu.api.requestLogs.list` | `read` | List API requests made to Novu, with status and time. |
| `subscribers.addCredentials` | `novu.api.subscribers.addCredentials` | `destructive` | Add device tokens or a webhook to where a chat or push provider reaches a subscriber. |
| `subscribers.create` | `novu.api.subscribers.create` | `write` | Create a subscriber. An ID that exists is refused with 409, so nothing stored is lost: use subscribers.update for it. |
| `subscribers.createMany` | `novu.api.subscribers.createMany` | `destructive` | Create up to 500 subscribers. IDs that exist are updated: later messages go to the new email or phone, and data replaces the old data. The reply lists the ones created, updated and failed. |
| `subscribers.createToken` | `novu.api.subscribers.createToken` | `destructive` | Create a short-lived token that lets a browser open this subscriber's inbox. The reply holds it once. Anyone who has it can read their notifications. |
| `subscribers.get` | `novu.api.subscribers.get` | `read` | Get one subscriber. |
| `subscribers.list` | `novu.api.subscribers.list` | `read` | Find subscribers by ID, email, phone or name. The search is case sensitive. |
| `subscribers.listTopics` | `novu.api.subscribers.listTopics` | `read` | List the topics a subscriber follows. |
| `subscribers.remove` | `novu.api.subscribers.remove` | `destructive` | Delete a subscriber with their messages, preferences and topic subscriptions. This can't be undone. |
| `subscribers.removeCredentials` | `novu.api.subscribers.removeCredentials` | `destructive` | Delete how a chat or push provider reaches a subscriber. They get no more messages from it. |
| `subscribers.replaceCredentials` | `novu.api.subscribers.replaceCredentials` | `destructive` | Set where a chat or push provider reaches a subscriber. Device tokens you send replace the old ones. The environment needs an integration for that provider first. |
| `subscribers.setOnline` | `novu.api.subscribers.setOnline` | `write` | Set whether a subscriber counts as online. Workflow steps can depend on it. |
| `subscribers.update` | `novu.api.subscribers.update` | `write` | Change a subscriber's name, email, phone, locale, time zone or data. Later messages go to the new address. data replaces the old data. |
| `topics.create` | `novu.api.topics.create` | `write` | Create a topic. A key that exists is refused with 409: use topics.update for it. |
| `topics.get` | `novu.api.topics.get` | `read` | Get one topic. |
| `topics.getSubscription` | `novu.api.topics.getSubscription` | `read` | Get one topic subscription by its identifier. The reply is null when there is none. |
| `topics.hasSubscriber` | `novu.api.topics.hasSubscriber` | `read` | Check whether a subscriber follows a topic. A 404 means they don't. |
| `topics.list` | `novu.api.topics.list` | `read` | List topics, the groups a workflow can be sent to. |
| `topics.listSubscriptions` | `novu.api.topics.listSubscriptions` | `read` | List who follows a topic. |
| `topics.remove` | `novu.api.topics.remove` | `destructive` | Delete a topic with its subscriptions. |
| `topics.subscribe` | `novu.api.topics.subscribe` | `write` | Add up to 100 subscribers to a topic. They get what is sent to the topic from now on. A topic key that doesn't exist creates a new topic, and name renames one that does. |
| `topics.unsubscribe` | `novu.api.topics.unsubscribe` | `destructive` | Take up to 100 subscribers out of a topic. They no longer get what is sent to it. |
| `topics.update` | `novu.api.topics.update` | `write` | Change a topic's name or data. |
| `topics.updateSubscription` | `novu.api.topics.updateSubscription` | `destructive` | Rename a topic subscription or change what it brings. preferences replaces the choices this person stored for the topic, and an empty list erases them, so change it only when they asked. |
| `translations.export` | `novu.api.translations.export` | `read` | Get every text of the environment in one language. |
| `translations.get` | `novu.api.translations.get` | `read` | Get the texts of a workflow or layout in one language. |
| `translations.getGroup` | `novu.api.translations.getGroup` | `read` | List the languages of a workflow or layout and which are out of date. |
| `translations.import` | `novu.api.translations.import` | `destructive` | Replace the texts of many workflows and layouts in one language. |
| `translations.remove` | `novu.api.translations.remove` | `destructive` | Delete one language of a workflow or layout. |
| `translations.removeGroup` | `novu.api.translations.removeGroup` | `destructive` | Delete every language of a workflow or layout. |
| `translations.save` | `novu.api.translations.save` | `destructive` | Save the texts of a workflow or layout in one language. Texts that exist for it are replaced, and the next messages use the new ones. |
| `variables.create` | `novu.api.variables.create` | `destructive` | Create an environment variable, with a value for each environment. Workflows can use it in messages. |
| `variables.get` | `novu.api.variables.get` | `read` | Get one environment variable. A secret value comes back masked. |
| `variables.getUsage` | `novu.api.variables.getUsage` | `read` | List the workflows that use a variable. |
| `variables.list` | `novu.api.variables.list` | `read` | List environment variables. Secret values come back masked. |
| `variables.remove` | `novu.api.variables.remove` | `destructive` | Delete an environment variable. Workflows that use it can break. |
| `variables.update` | `novu.api.variables.update` | `destructive` | Change an environment variable. Environments you leave out keep their value. Workflows use the new value next time. |
| `workflows.create` | `novu.api.workflows.create` | `write` | Create a workflow with its steps and content. Nothing is sent until events.trigger uses it. |
| `workflows.get` | `novu.api.workflows.get` | `read` | Get one workflow with its steps, content and the payload it expects. An HTTP request step shows its headers as stored, so keep tokens there in a secret variable. |
| `workflows.getStep` | `novu.api.workflows.getStep` | `read` | Get one step of a workflow with the variables it can use. |
| `workflows.list` | `novu.api.workflows.list` | `read` | List workflows, with a search by name and filters for tags and status. |
| `workflows.previewStep` | `novu.api.workflows.previewStep` | `read` | Preview what a step would send, with sample data. Nothing is sent. |
| `workflows.remove` | `novu.api.workflows.remove` | `destructive` | Delete a workflow. Triggers for it fail. |
| `workflows.replace` | `novu.api.workflows.replace` | `destructive` | Replace a workflow. Steps you leave out are deleted, and tags, severity, payloadSchema, validatePayload and preferences you leave out are reset. So read it with workflows.get, change that record and send it back whole. The next trigger uses the new content. |
| `workflows.sync` | `novu.api.workflows.sync` | `destructive` | Copy a workflow to another environment and replace the one there. |
| `workflows.update` | `novu.api.workflows.update` | `destructive` | Change a workflow's status, payload schema or translation setting. Turning active off stops its messages. |
| `workflows.updateDetails` | `novu.api.workflows.updateDetails` | `write` | Change a workflow's name, description or tags. |

## Auth

In the Novu dashboard, open API Keys in the environment you want and copy the secret key. The API address is `https://api.novu.co`, or `https://eu.api.novu.co` when your dashboard address starts with `eu`. For your own Novu server, use its API address. Version 3 or later.

## Webhooks

Handles 17 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/novu

## License

Apache-2.0
