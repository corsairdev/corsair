# @corsair-dev/configcat

Manage ConfigCat feature flags and their values per environment, configs, environments, segments, tags, change requests, webhooks, permission groups, members and audit logs.

## Install

```bash
pnpm add @corsair-dev/configcat
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `auditLogs.list` | `configcat.api.auditLogs.list` | `read` | Returns the list of Audit log items for a given Product and the result can be optionally filtered by Config and/or Environment. |
| `changeRequests.apply` | `configcat.api.changeRequests.apply` | `destructive` | Applies a change request: its proposed flag changes go live in the environment. On a product without required approvals an unapproved request applied at once (live check 2026-12-08). |
| `changeRequests.approve` | `configcat.api.changeRequests.approve` | `write` | Adds your approval to the Change Request. The creator cannot approve their own: ConfigCat answers 400 "You cannot approve your own change request." (live check 2026-12-08). |
| `changeRequests.claimOwnership` | `configcat.api.changeRequests.claimOwnership` | `write` | Claims ownership of the Change Request. |
| `changeRequests.close` | `configcat.api.changeRequests.close` | `write` | Closes the Change Request without applying it. |
| `changeRequests.comments.create` | `configcat.api.changeRequests.comments.create` | `write` | Adds a new comment to the Change Request. |
| `changeRequests.comments.delete` | `configcat.api.changeRequests.comments.delete` | `destructive` | Deletes a Change Request comment. |
| `changeRequests.comments.update` | `configcat.api.changeRequests.comments.update` | `write` | Updates an existing Change Request comment. |
| `changeRequests.create` | `configcat.api.changeRequests.create` | `destructive` | Creates a new Change Request for the specified Config and Environment. |
| `changeRequests.get` | `configcat.api.changeRequests.get` | `read` | Returns the details of a specific Change Request. |
| `changeRequests.list` | `configcat.api.changeRequests.list` | `read` | Returns Change Requests of a Product with optional filtering and pagination. |
| `changeRequests.proposedChanges.delete` | `configcat.api.changeRequests.proposedChanges.delete` | `destructive` | Removes a setting from a Change Request. |
| `changeRequests.proposedChanges.list` | `configcat.api.changeRequests.proposedChanges.list` | `read` | Returns the proposed changes to the Settings included in a Change Request. |
| `changeRequests.proposedChanges.replace` | `configcat.api.changeRequests.proposedChanges.replace` | `write` | Updates the proposed changes to the Settings included in a Change Request. |
| `changeRequests.proposedChanges.resolveConflicts` | `configcat.api.changeRequests.proposedChanges.resolveConflicts` | `write` | Updates the proposed changes to a Setting included in the Change Request to resolve conflicts caused by concurrently published changes. |
| `changeRequests.removeApproval` | `configcat.api.changeRequests.removeApproval` | `write` | Removes your existing approval from the Change Request. Without an approval of yours on it, ConfigCat answers 404 (live check 2026-12-08). |
| `changeRequests.update` | `configcat.api.changeRequests.update` | `write` | Updates the metadata of a Change Request, such as title, note, schedule, etc. |
| `codeReferences.deleteReports` | `configcat.api.codeReferences.deleteReports` | `destructive` | Deletes code reference reports of a repository and branches for a config. |
| `codeReferences.upload` | `configcat.api.codeReferences.upload` | `destructive` | Uploads a code reference scan report for a config (what the ConfigCat CLI scan sends). Earlier reports of active branches missing from activeBranches are deleted. |
| `configs.create` | `configcat.api.configs.create` | `write` | Creates a new Config in a specified Product identified by the `productId` parameter, which can be obtained from the List Products endpoint. |
| `configs.delete` | `configcat.api.configs.delete` | `destructive` | Removes a Config identified by the `configId` parameter. |
| `configs.deletedSettings.list` | `configcat.api.configs.deletedSettings.list` | `read` | Returns the list of Feature Flags and Settings that were deleted from the given Config. |
| `configs.get` | `configcat.api.configs.get` | `read` | Returns the metadata of a Config identified by the `configId`. |
| `configs.list` | `configcat.api.configs.list` | `read` | Returns the list of the Configs that belongs to the given Product identified by the `productId` parameter, which can be obtained from the List Products endpoint. |
| `configs.update` | `configcat.api.configs.update` | `write` | Updates a Config identified by the `configId` parameter. |
| `environments.create` | `configcat.api.environments.create` | `write` | Creates a new Environment in a specified Product identified by the `productId` parameter, which can be obtained from the List Products endpoint. |
| `environments.delete` | `configcat.api.environments.delete` | `destructive` | Removes an Environment identified by the `environmentId` parameter. If the `cleanupAuditLogs` flag is set to true, it also deletes the audit log records related to the environment (except for the `Created a new environment` and `Deleted an environment` records). |
| `environments.get` | `configcat.api.environments.get` | `read` | Returns the metadata of an Environment identified by the `environmentId`. |
| `environments.list` | `configcat.api.environments.list` | `read` | Returns the list of the Environments that belongs to the given Product identified by the `productId` parameter, which can be obtained from the List Products endpoint. |
| `environments.update` | `configcat.api.environments.update` | `write` | Updates an Environment identified by the `environmentId` parameter. |
| `integrationLinks.delete` | `configcat.api.integrationLinks.delete` | `destructive` | Removes the link between a feature flag in one environment and a Jira, Trello or monday.com item. The answer says whether the item still has other links. |
| `integrationLinks.getDetails` | `configcat.api.integrationLinks.getDetails` | `read` | Returns the feature flags linked to a Jira, Trello or monday.com item (the integration link key, such as a Jira issue key), with the product, config, environment and status of each link and the total link count. |
| `integrationLinks.upsert` | `configcat.api.integrationLinks.upsert` | `write` | Links a feature flag in one environment to a Jira, Trello or monday.com item (the key, such as a Jira issue key), or updates the link's description and URL. ConfigCat shows linked items next to the flag, and the ConfigCat apps for those tools show the flag on the item. |
| `integrations.create` | `configcat.api.integrations.create` | `destructive` | Creates an integration in a product, which reports the product's flag changes to Datadog, Slack, Amplitude, Mixpanel or Twilio Segment. Parameters per type: Datadog apikey (required) and site (Us, Eu, Us1Fed, Us3 or Us5; default Us); Slack incoming_webhook.url (required; it posts through that incoming webhook, not the ConfigCat Feature Flags Slack app) and includeSensitiveData ("true" includes hashed comparison values; masked by default); Amplitude apiKey and secretKey (both required); Mixpanel serviceAccountUserName, serviceAccountSecret and projectId (required) and server (StandardServer or EUResidencyServer); Twilio Segment writeKey (required) and server (Us or Eu). PubNub is work in progress. The answer returns the parameters as sent, including API keys and webhook URLs. |
| `integrations.delete` | `configcat.api.integrations.delete` | `destructive` | Removes a Integration identified by the `integrationId` parameter. |
| `integrations.get` | `configcat.api.integrations.get` | `destructive` | Returns an integration with its parameters. Parameters are returned as stored, so API keys, write keys and Slack webhook URLs in them are secrets. |
| `integrations.list` | `configcat.api.integrations.list` | `destructive` | Lists the integrations of a product (Datadog, Slack, Amplitude, Mixpanel, Segment, PubNub) with their parameters. Parameters are returned as stored, so API keys, write keys and Slack webhook URLs in them are secrets. |
| `integrations.update` | `configcat.api.integrations.update` | `destructive` | Updates an integration's name, parameters, environments and configs. Parameters per type: Datadog apikey (required) and site (Us, Eu, Us1Fed, Us3 or Us5; default Us); Slack incoming_webhook.url (required; it posts through that incoming webhook, not the ConfigCat Feature Flags Slack app) and includeSensitiveData ("true" includes hashed comparison values; masked by default); Amplitude apiKey and secretKey (both required); Mixpanel serviceAccountUserName, serviceAccountSecret and projectId (required) and server (StandardServer or EUResidencyServer); Twilio Segment writeKey (required) and server (Us or Eu). PubNub is work in progress. The answer returns the parameters as stored, including API keys and webhook URLs. |
| `invitations.delete` | `configcat.api.invitations.delete` | `destructive` | Removes an Invitation identified by the `invitationId` parameter. |
| `me.get` | `configcat.api.me.get` | `read` | Returns the user the API credentials belong to. |
| `organizations.auditLogs.list` | `configcat.api.organizations.auditLogs.list` | `read` | Returns the list of Audit log items for a given Organization and the result can be optionally filtered by Product and/or Config and/or Environment. |
| `organizations.getLimitations` | `configcat.api.organizations.getLimitations` | `read` | Returns the limitations of an Organization identified by the `organizationId`. |
| `organizations.getUsage` | `configcat.api.organizations.getUsage` | `destructive` | Returns an organization's usage and quotas: monthly totals, quota limits and over-limit flags, and detailed request statistics (filter them by product with productId). Each detailed statistic names the SDK key its requests came in with, and an SDK key is a secret: anyone holding one can read that config's flag values. The free test organization had no SDK traffic, so whether ConfigCat masks the key there was not seen live. |
| `organizations.invitations.list` | `configcat.api.organizations.invitations.list` | `read` | Returns the list of pending invitations within the given Organization identified by the `organizationId` parameter. |
| `organizations.list` | `configcat.api.organizations.list` | `read` | Returns the list of the Organizations that belongs to the user. |
| `organizations.members.delete` | `configcat.api.organizations.members.delete` | `destructive` | Removes a Member identified by the `userId` from the given Organization identified by the `organizationId` parameter. |
| `organizations.members.list` | `configcat.api.organizations.members.list` | `read` | Returns the list of Members that belongs to the given Organization, identified by the `organizationId` parameter. The results may vary based on the access level of the user who calls the endpoint: When it's called with Organization Admin privileges, the result will contain each member in the Organization.; When it's called without Organization Admin privileges, the result will contain each Organization Admin along with members of those products where the caller has `Team members and permission groups` (`canManageMembers`) permission. |
| `organizations.members.updatePermissions` | `configcat.api.organizations.members.updatePermissions` | `destructive` | Updates the permissions of a Member identified by the `userId`. This endpoint can also be used to move a Member between Permission Groups within a Product. Only a single Permission Group can be set per Product. |
| `permissionGroups.create` | `configcat.api.permissionGroups.create` | `write` | Creates a new Permission Group in a specified Product identified by the productId parameter, which can be obtained from the List Products endpoint. Plan limit: the Forever Free plan has "1 permission group with unlimited team members" and Pro has 2 (https://configcat.com/pricing/); over the limit ConfigCat answers 402 Payment Required (live check 2026-12-08 on a Forever Free organization). |
| `permissionGroups.delete` | `configcat.api.permissionGroups.delete` | `destructive` | Removes a Permission Group identified by the `permissionGroupId` parameter. |
| `permissionGroups.get` | `configcat.api.permissionGroups.get` | `read` | Returns the metadata of a Permission Group identified by the `permissionGroupId`. |
| `permissionGroups.list` | `configcat.api.permissionGroups.list` | `read` | Returns the list of the Permission Groups that belongs to the given Product identified by the `productId` parameter, which can be obtained from the List Products endpoint. |
| `permissionGroups.update` | `configcat.api.permissionGroups.update` | `destructive` | Replaces a permission group's name and permissions. Every member of the group gets the new permissions at once, so this widens or narrows access for all of them. |
| `products.create` | `configcat.api.products.create` | `write` | Creates a new Product in a specified Organization identified by the `organizationId` parameter, which can be obtained from the List Organizations endpoint. |
| `products.delete` | `configcat.api.products.delete` | `destructive` | Removes a Product identified by the `productId` parameter. |
| `products.get` | `configcat.api.products.get` | `read` | Returns the metadata of a Product identified by the `productId`. |
| `products.invitations.list` | `configcat.api.products.invitations.list` | `read` | Returns the list of pending invitations within the given Product identified by the `productId` parameter. |
| `products.list` | `configcat.api.products.list` | `read` | Returns the list of the Products that belongs to the user. |
| `products.members.delete` | `configcat.api.products.members.delete` | `destructive` | Removes a Member identified by the `userId` from the given Product identified by the `productId` parameter. |
| `products.members.invite` | `configcat.api.products.members.invite` | `destructive` | Invites people to a product by email. ConfigCat emails each address an invitation. |
| `products.members.list` | `configcat.api.products.members.list` | `read` | Returns the list of Members that belongs to the given Product, identified by the `productId` parameter. |
| `products.preferences.get` | `configcat.api.products.preferences.get` | `read` | Returns the preferences of a Product identified by the `productId`. |
| `products.preferences.update` | `configcat.api.products.preferences.update` | `destructive` | Updates the preferences of a Product identified by the `productId` parameter. |
| `products.update` | `configcat.api.products.update` | `write` | Updates a Product identified by the `productId` parameter. |
| `proxyProfiles.create` | `configcat.api.proxyProfiles.create` | `destructive` | Creates a new Proxy Profile in the given Organization identified by the `organizationId` parameter, which can be obtained from the List Organizations endpoint. |
| `proxyProfiles.delete` | `configcat.api.proxyProfiles.delete` | `destructive` | Removes a Proxy Profile identified by the `proxyProfileId` parameter. |
| `proxyProfiles.generateSecret` | `configcat.api.proxyProfiles.generateSecret` | `destructive` | Generates a new secret token for a ConfigCat Proxy profile and returns it. The previous secret stops working. |
| `proxyProfiles.get` | `configcat.api.proxyProfiles.get` | `destructive` | Returns a ConfigCat Proxy profile, including its webhook signing keys (secrets). |
| `proxyProfiles.list` | `configcat.api.proxyProfiles.list` | `destructive` | Lists the ConfigCat Proxy profiles of an organization. Each profile includes its webhook signing keys (secrets). |
| `proxyProfiles.replace` | `configcat.api.proxyProfiles.replace` | `destructive` | Replaces a Proxy Profile identified by the `proxyProfileId` parameter. Important: As this endpoint is doing a complete replace, it's important to set every other attribute that you don't want to change in its original state. Not listing one means it will reset. |
| `proxyProfiles.sdkKeys.deselect` | `configcat.api.proxyProfiles.sdkKeys.deselect` | `destructive` | Removes the given list of Config / Environment pairs' SDK Keys from a Proxy Profile identified by the `proxyProfileId`. |
| `proxyProfiles.sdkKeys.list` | `configcat.api.proxyProfiles.sdkKeys.list` | `destructive` | Lists the config/environment pairs selected for a ConfigCat Proxy profile, with their primary and secondary SDK keys (secrets). |
| `proxyProfiles.sdkKeys.select` | `configcat.api.proxyProfiles.sdkKeys.select` | `destructive` | Adds the given list of Config / Environment pairs' SDK Keys to a Proxy Profile identified by the `proxyProfileId`. |
| `proxyProfiles.update` | `configcat.api.proxyProfiles.update` | `destructive` | Updates a Proxy Profile identified by the `proxyProfileId` parameter with a collection of JSON Patch (https://jsonpatch.com) operations. The advantage of using JSON Patch is that you can describe individual update operations on a resource without touching attributes that you don't want to change. |
| `sdkKeys.get` | `configcat.api.sdkKeys.get` | `destructive` | Returns the primary and secondary SDK keys of a config in one environment. The keys are secrets: anyone holding one can read the config's flag values. |
| `segments.create` | `configcat.api.segments.create` | `write` | Creates a new Segment in a specified Product identified by the `productId` parameter, which can be obtained from the List Products endpoint. |
| `segments.delete` | `configcat.api.segments.delete` | `destructive` | Removes a Segment identified by the `segmentId` parameter. |
| `segments.get` | `configcat.api.segments.get` | `read` | Returns the metadata of a Segment identified by the `segmentId`. |
| `segments.list` | `configcat.api.segments.list` | `read` | Returns the list of the Segments that belongs to the given Product identified by the `productId` parameter, which can be obtained from the List Products endpoint. |
| `segments.update` | `configcat.api.segments.update` | `write` | Updates a Segment identified by the `segmentId` parameter. |
| `settingFormulas.get` | `configcat.api.settingFormulas.get` | `read` | Returns a flag's value, targeting rules and percentage options in one environment (configs on evaluation version v2). |
| `settingFormulas.list` | `configcat.api.settingFormulas.list` | `read` | Returns the evaluation formulas of every flag in a config, in one environment (configs on evaluation version v2). |
| `settingFormulas.replace` | `configcat.api.settingFormulas.replace` | `destructive` | Replaces a flag's evaluation formula (value, targeting rules, percentage options) in one environment (configs on evaluation version v2). Live SDKs serve the new value. |
| `settingFormulas.update` | `configcat.api.settingFormulas.update` | `destructive` | Updates a flag's evaluation formula in one environment with JSON Patch operations (configs on evaluation version v2). Live SDKs serve the new value. |
| `settingFormulas.updateMany` | `configcat.api.settingFormulas.updateMany` | `destructive` | Updates the evaluation formulas of several flags in a config, in one environment (configs on evaluation version v2). Live SDKs serve the new values. |
| `settings.codeReferences.list` | `configcat.api.settings.codeReferences.list` | `read` | Lists where a feature flag or setting is used in source code: the references found by the ConfigCat CLI code scan, per repository and branch, with the commit, file and line of each reference and who uploaded the scan. |
| `settings.create` | `configcat.api.settings.create` | `write` | Creates a new Feature Flag or Setting in a specified Config identified by the `configId` parameter. Important: The `key` attribute must be unique within the given Config. |
| `settings.delete` | `configcat.api.settings.delete` | `destructive` | Removes a Feature Flag or Setting from a specified Config, identified by the `configId` parameter. |
| `settings.get` | `configcat.api.settings.get` | `read` | Returns the metadata attributes of a Feature Flag or Setting identified by the `settingId` parameter. |
| `settings.list` | `configcat.api.settings.list` | `read` | Returns the list of the Feature Flags and Settings defined in a specified Config, identified by the `configId` parameter. |
| `settings.predefinedVariations.get` | `configcat.api.settings.predefinedVariations.get` | `read` | Returns the predefined variations along with their usages in the Environments for a Feature Flag or Setting identified by the settingId parameter. A flag created without predefined variations answers 400 "The feature flag or setting has no variations." (live check 2026-12-08). |
| `settings.predefinedVariations.replace` | `configcat.api.settings.predefinedVariations.replace` | `write` | Updates the predefined variations for a Feature Flag or Setting identified by the `settingId` parameter. Important: You can only update a predefined variation's value if it is not used anywhere in your feature flags. |
| `settings.replace` | `configcat.api.settings.replace` | `write` | Replaces the whole value of a Feature Flag or Setting identified by the `settingId` parameter. Important: As this endpoint is doing a complete replace, it's important to set every other attribute that you don't want to change in its original state. Not listing one means it will reset. |
| `settings.update` | `configcat.api.settings.update` | `write` | Updates the metadata of a Feature Flag or Setting with a collection of JSON Patch (https://jsonpatch.com) operations in a specified Config. Only the `name`, `hint` and `tags` attributes are modifiable by this endpoint. The `tags` attribute is a simple collection of the tag IDs attached to the given setting. The advantage of using JSON Patch is that you can describe individual update operations on a resource without touching attributes that you don't want to change. |
| `settingValues.get` | `configcat.api.settingValues.get` | `read` | Returns a flag's value and targeting rules in one environment (configs on evaluation version v1). |
| `settingValues.list` | `configcat.api.settingValues.list` | `read` | Returns the values and targeting rules of every flag in a config, in one environment (configs on evaluation version v1). |
| `settingValues.replace` | `configcat.api.settingValues.replace` | `destructive` | Replaces a flag's value and targeting rules in one environment (configs on evaluation version v1). Live SDKs serve the new value. Optional reason is the change note. |
| `settingValues.replaceMany` | `configcat.api.settingValues.replaceMany` | `destructive` | Replaces the values of several flags in a config, in one environment (configs on evaluation version v1). Live SDKs serve the new values. |
| `settingValues.update` | `configcat.api.settingValues.update` | `destructive` | Updates a flag's value and targeting rules in one environment with JSON Patch operations (configs on evaluation version v1). Live SDKs serve the new value. |
| `staleFlags.list` | `configcat.api.staleFlags.list` | `read` | Returns the list of Zombie (stale) flags for a given Product and the result can be optionally filtered by various parameters. |
| `tags.create` | `configcat.api.tags.create` | `write` | Creates a new Tag in a specified Product identified by the `productId` parameter, which can be obtained from the List Products endpoint. |
| `tags.delete` | `configcat.api.tags.delete` | `destructive` | Deletes a Tag identified by the `tagId` parameter. To remove a Tag from a Feature Flag or Setting use the Update Flag endpoint. |
| `tags.get` | `configcat.api.tags.get` | `read` | Returns the metadata of a Tag identified by the `tagId`. |
| `tags.list` | `configcat.api.tags.list` | `read` | Returns the list of the Tags in a specified Product, identified by the `productId` parameter. |
| `tags.settings.list` | `configcat.api.tags.settings.list` | `read` | Returns the list of the Settings that has the specified Tag, identified by the `tagId` parameter. |
| `tags.update` | `configcat.api.tags.update` | `write` | Updates a Tag identified by the `tagId` parameter. |
| `webhooks.create` | `configcat.api.webhooks.create` | `write` | Creates a webhook for a config and environment: ConfigCat calls the URL each time changes in that config and environment are published. To receive it with this plugin, set content to CONFIGCAT_WEBHOOK_CONTENT (exported by the package): the plugin then finds the webhook's signing keys with the account's API key. Each webhook has its own signing keys (live check 2026-12-08). |
| `webhooks.delete` | `configcat.api.webhooks.delete` | `destructive` | Removes a Webhook identified by the `webhookId` parameter. |
| `webhooks.get` | `configcat.api.webhooks.get` | `destructive` | Returns a webhook: its URL, HTTP method, body template, headers, config and environment. The answer carries the webhook URL in full and the values of headers not marked secure; secure header values come back empty (live check 2026-12-08). A Slack or Microsoft Teams incoming-webhook URL there (ConfigCat's own recipes put one there) is a secret. |
| `webhooks.getSigningKeys` | `configcat.api.webhooks.getSigningKeys` | `destructive` | Returns the signing keys of a webhook (key1, key2). They are secrets; the plugin verifies ConfigCat webhook requests with one of them. |
| `webhooks.list` | `configcat.api.webhooks.list` | `destructive` | Lists the webhooks of a product with their URLs, HTTP methods, body templates, headers, configs and environments. The answer carries the webhook URL in full and the values of headers not marked secure; secure header values come back empty (live check 2026-12-08). A Slack or Microsoft Teams incoming-webhook URL there (ConfigCat's own recipes put one there) is a secret. |
| `webhooks.replace` | `configcat.api.webhooks.replace` | `destructive` | Replaces a webhook's URL, HTTP method, body template and headers, and returns the webhook. The answer carries the webhook URL in full and the values of headers not marked secure; secure header values come back empty (live check 2026-12-08). A Slack or Microsoft Teams incoming-webhook URL there (ConfigCat's own recipes put one there) is a secret. |
| `webhooks.update` | `configcat.api.webhooks.update` | `destructive` | Updates a webhook with JSON Patch operations and returns the webhook. The answer carries the webhook URL in full and the values of headers not marked secure; secure header values come back empty (live check 2026-12-08). A Slack or Microsoft Teams incoming-webhook URL there (ConfigCat's own recipes put one there) is a secret. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/configcat

## License

Apache-2.0
