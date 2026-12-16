# @corsair-dev/rebrandly

Work with Rebrandly branded short links, workspaces, domains, tags, scripts, reports and click analytics (165 operations).

## Install

```bash
pnpm add @corsair-dev/rebrandly
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.countAppKeys` | `rebrandly.api.account.countAppKeys` | `read` | Count all app keys for the account. |
| `account.get` | `rebrandly.api.account.get` | `read` | Get current authenticated user's account details. |
| `account.getBillingData` | `rebrandly.api.account.getBillingData` | `read` | Get the billing data (address, tax info) for the current account. Feature: If `extra.hide_financials` feature is enabled, this returns 403. |
| `account.getStats` | `rebrandly.api.account.getStats` | `read` | Get account statistics (currently returns empty object - reserved for future use). |
| `account.listAppKeys` | `rebrandly.api.account.listAppKeys` | `read` | List all app keys (credentials) for the account. |
| `account.listFeatures` | `rebrandly.api.account.listFeatures` | `read` | Get all features available to the account (profile features, standard features, and addon features). |
| `account.listSubscriptions` | `rebrandly.api.account.listSubscriptions` | `read` | Get the subscription history (profile changes) for the current account. |
| `account.updateBillingData` | `rebrandly.api.account.updateBillingData` | `destructive` | Update billing data for the account. Changes the billing address and tax details on the account's invoices. |
| `accountDomains.count` | `rebrandly.api.accountDomains.count` | `read` | Get the count of domains owned by the account. |
| `accountDomains.countSearch` | `rebrandly.api.accountDomains.countSearch` | `read` | Get the count of domains matching search criteria. |
| `accountDomains.countSubdomains` | `rebrandly.api.accountDomains.countSubdomains` | `read` | Get count of subdomains for a parent domain. |
| `accountDomains.countWorkspaces` | `rebrandly.api.accountDomains.countWorkspaces` | `read` | Count workspaces that have this domain attached. |
| `accountDomains.create` | `rebrandly.api.accountDomains.create` | `destructive` | Register a new domain for the account. Features: `domains.whitelabeled.fallback`: Required for custom404; `domains.whitelabeled.homepage`: Required for customHomepage; `domains.validation.skip`: Skip TLD validation. Registers (buys) the domain on the account: the domain answer's `price.registration` is what it costs and `price.renewal` what each renewal costs. |
| `accountDomains.delete` | `rebrandly.api.accountDomains.delete` | `destructive` | Delete a domain from the account. Note: Only USER type domains owned by the account can be deleted. Removes the domain from the account; links on it stop working. |
| `accountDomains.disableAutorenew` | `rebrandly.api.accountDomains.disableAutorenew` | `destructive` | Disable automatic renewal for the domain. The domain expires at the end of its term, and its links stop working then. |
| `accountDomains.disableFallback` | `rebrandly.api.accountDomains.disableFallback` | `destructive` | Disable custom fallback routing for the domain. Feature Required: `domains.whitelabeled.fallback`. Visitors of unknown or deleted links on the domain no longer go to the fallback URL. |
| `accountDomains.disableHomepage` | `rebrandly.api.accountDomains.disableHomepage` | `destructive` | Disable custom homepage routing for the domain. Feature Required: `domains.whitelabeled.homepage`. Visitors of the domain's root address no longer go to the homepage URL. |
| `accountDomains.enableAutorenew` | `rebrandly.api.accountDomains.enableAutorenew` | `destructive` | Enable automatic renewal for the domain. Renews the domain automatically when it expires, at the renewal price. |
| `accountDomains.get` | `rebrandly.api.accountDomains.get` | `read` | Get details of a specific domain owned by the account. |
| `accountDomains.list` | `rebrandly.api.accountDomains.list` | `read` | List all domains owned by the account. Note: These are domains at the account level (purchased/registered domains), not workspace-level domain assignments. |
| `accountDomains.listSubdomains` | `rebrandly.api.accountDomains.listSubdomains` | `read` | List all subdomains of a parent domain. |
| `accountDomains.listWorkspaces` | `rebrandly.api.accountDomains.listWorkspaces` | `read` | List workspaces that have this domain attached. Purpose: View all workspaces using a specific domain. |
| `accountDomains.search` | `rebrandly.api.accountDomains.search` | `read` | Search domains in the account. |
| `accountDomains.setFallback` | `rebrandly.api.accountDomains.setFallback` | `destructive` | Configure custom 404/fallback routing for the domain. Feature Required: `domains.whitelabeled.fallback`. Sends visitors of unknown or deleted links on the domain to this URL. |
| `accountDomains.setHomepage` | `rebrandly.api.accountDomains.setHomepage` | `destructive` | Configure custom homepage routing for the domain. Feature Required: `domains.whitelabeled.homepage`. Sends visitors of the domain's root address to this URL. |
| `accountDomains.update` | `rebrandly.api.accountDomains.update` | `destructive` | Update domain settings. Entitlement Check: Domain must not be revoked. `autorenew` renews the domain at the renewal price, or lets it expire and its links stop working; `https` changes how every link on it is served. |
| `accountInvites.count` | `rebrandly.api.accountInvites.count` | `read` | Count invites by status. |
| `accountInvites.countWorkspaces` | `rebrandly.api.accountInvites.countWorkspaces` | `read` | Count workspaces the invite will grant access to. |
| `accountInvites.create` | `rebrandly.api.accountInvites.create` | `destructive` | Create a new invite to add a teammate. Requires: `collaboration.teammates` feature flag. Emails the invitee an invitation to join the account. |
| `accountInvites.createMany` | `rebrandly.api.accountInvites.createMany` | `destructive` | Create invites to add teammates to the account and optionally to workspaces. Emails each invitee an invitation to join the account and its workspaces. |
| `accountInvites.delete` | `rebrandly.api.accountInvites.delete` | `destructive` | Delete Account Invite. |
| `accountInvites.get` | `rebrandly.api.accountInvites.get` | `read` | Get details of a specific invite. |
| `accountInvites.list` | `rebrandly.api.accountInvites.list` | `read` | List all invites sent from the account. |
| `accountInvites.listWorkspaces` | `rebrandly.api.accountInvites.listWorkspaces` | `read` | List workspaces the invite will grant access to. |
| `accountInvites.resend` | `rebrandly.api.accountInvites.resend` | `destructive` | Re-send the invite email to the invitee. Requires: Invites scope. Emails the invitation again. |
| `accountWorkspaces.count` | `rebrandly.api.accountWorkspaces.count` | `read` | Count workspaces owned by the account. |
| `accountWorkspaces.create` | `rebrandly.api.accountWorkspaces.create` | `write` | Create a new workspace owned by the account. Note: Creating workspaces with `type: "gallery"` via this endpoint is deprecated and no longer supported publicly. |
| `accountWorkspaces.delete` | `rebrandly.api.accountWorkspaces.delete` | `destructive` | Delete Account Workspace. Deletes the workspace and its links: `trash=true` moves it to the trash (a soft delete); without it the delete is permanent. |
| `accountWorkspaces.get` | `rebrandly.api.accountWorkspaces.get` | `read` | Get details of a specific workspace. |
| `accountWorkspaces.invite` | `rebrandly.api.accountWorkspaces.invite` | `destructive` | Send invitations to join a workspace. Emails an invitation to each address. |
| `accountWorkspaces.list` | `rebrandly.api.accountWorkspaces.list` | `read` | List all workspaces owned by the account. |
| `accountWorkspaces.removeTtl` | `rebrandly.api.accountWorkspaces.removeTtl` | `write` | Remove the default TTL setting from a workspace. |
| `accountWorkspaces.update` | `rebrandly.api.accountWorkspaces.update` | `write` | Update Account Workspace. |
| `addons.get` | `rebrandly.api.addons.get` | `read` | Get one add-on by id: the resource it applies to (links, domains), its lifecycle, the features it grants and its pricing deals. |
| `addons.list` | `rebrandly.api.addons.list` | `read` | Get available subscription addons. |
| `analytics.query` | `rebrandly.api.analytics.query` | `read` | Beta. Replaces the deprecated `/clicks` and `/segments` endpoints. Fields and limits can change while it is in beta. See Migrate to the analytics query endpoint for how each legacy call maps to this one. Returns click counts for one workspace, set with the `Workspace` header. For account-wide numbers, send one request per workspace and add the results. |
| `apps.count` | `rebrandly.api.apps.count` | `read` | Count the mobile apps set up for deep links in the workspace, optionally matching `term`. |
| `apps.create` | `rebrandly.api.apps.create` | `write` | Create a new OAuth/mobile app. Feature Required: `links.apps`. |
| `apps.delete` | `rebrandly.api.apps.delete` | `destructive` | Delete a mobile app set up for deep links in the workspace. |
| `apps.get` | `rebrandly.api.apps.get` | `read` | Get one mobile app set up for deep links in the workspace: its namespace, URL scheme, platform, store link, deep link path and fallback. |
| `apps.list` | `rebrandly.api.apps.list` | `read` | List all OAuth/mobile apps in the workspace. Feature Required: `links.apps`. |
| `apps.listLinks` | `rebrandly.api.apps.listLinks` | `read` | Get links created via this app. |
| `apps.update` | `rebrandly.api.apps.update` | `destructive` | Update a mobile app used for deep links: `name`, `type` and `namespace` are required; the scheme, path and fallback change how its links open the app. Changes where mobile visitors of every link the app is attached to go (its scheme, path and fallback). |
| `customAttributes.count` | `rebrandly.api.customAttributes.count` | `read` | Count Custom Attributes. |
| `customAttributes.create` | `rebrandly.api.customAttributes.create` | `write` | Create Custom Attribute. |
| `customAttributes.delete` | `rebrandly.api.customAttributes.delete` | `destructive` | Delete Custom Attribute. |
| `customAttributes.get` | `rebrandly.api.customAttributes.get` | `read` | Get Custom Attribute. |
| `customAttributes.list` | `rebrandly.api.customAttributes.list` | `read` | List Custom Attributes. |
| `domains.count` | `rebrandly.api.domains.count` | `read` | Get count of domains shared with the workspace. |
| `domains.get` | `rebrandly.api.domains.get` | `read` | Get details of a specific domain shared with the workspace. |
| `domains.getRegistrantData` | `rebrandly.api.domains.getRegistrantData` | `read` | Get stored WHOIS data for the account. |
| `domains.list` | `rebrandly.api.domains.list` | `read` | List all domains shared with the workspace. |
| `domains.share` | `rebrandly.api.domains.share` | `destructive` | Add/share an existing account domain to the workspace. Blocked by: Revoked domain; System domains in extended workspaces. Lets the workspace create links on the domain. |
| `domains.unshare` | `rebrandly.api.domains.unshare` | `destructive` | Unshare a domain from the workspace. The domain will no longer be available for creating links, but existing links are not affected. The workspace can no longer create links on the domain. |
| `entitlements.countRevoked` | `rebrandly.api.entitlements.countRevoked` | `read` | Count Revoked Items. |
| `entitlements.listRevoked` | `rebrandly.api.entitlements.listRevoked` | `read` | List revoked workspaces, domains, and features. |
| `features.list` | `rebrandly.api.features.list` | `read` | Get all available features. Note: This endpoint does not require authentication. |
| `linkRotator.create` | `rebrandly.api.linkRotator.create` | `destructive` | Create a new rotator rule for traffic distribution. Blocked by: Link deleted (status=3); Revoked workspace; Revoked domain. Link Type: Rotator links only. Sends a share of the live link's visitors to the rule's destination. |
| `linkRotator.deleteAll` | `rebrandly.api.linkRotator.deleteAll` | `destructive` | Delete all rotator rules for the link. Blocked by: Link deleted (status=3); Revoked workspace. Removes every rotator rule of the link. |
| `linkRotator.get` | `rebrandly.api.linkRotator.get` | `read` | Get details of a specific rotator rule. |
| `linkRotator.list` | `rebrandly.api.linkRotator.list` | `read` | List all rotator rules for a link. Rotator rules distribute traffic across multiple destinations based on weight or round-robin. Blocked by: Link deleted (status=3). Link Type: Rotator links only. |
| `linkRotator.replaceAll` | `rebrandly.api.linkRotator.replaceAll` | `destructive` | Replace all rotator rules for the link with a new set. Blocked by: Link deleted (status=3); Revoked workspace. Replaces every rotator rule of the link with `rules`: a rule left out is removed (read them first with linkRotator.list), which changes where its visitors go. |
| `linkRotator.update` | `rebrandly.api.linkRotator.update` | `destructive` | Update a single rotator rule. Blocked by: Link deleted (status=3); Revoked workspace. Changes where a share of the live link's visitors go. |
| `linkRules.count` | `rebrandly.api.linkRules.count` | `read` | Get the total number of routing rules for a link. Blocked by: Link deleted (status=3). |
| `linkRules.create` | `rebrandly.api.linkRules.create` | `destructive` | Add a routing rule to a link for conditional redirects. Feature: `links.rules`. Blocked by: Link deleted (status=3); Revoked workspace; Revoked domain. Sends the live link's visitors that match the rule to the rule's destination. |
| `linkRules.delete` | `rebrandly.api.linkRules.delete` | `destructive` | Delete a routing rule from a link. Requires: Blocked by: Link deleted (status=3); Revoked workspace; Revoked domain. |
| `linkRules.get` | `rebrandly.api.linkRules.get` | `read` | Get a single routing rule for a link by its public ID. Blocked by: Link deleted (status=3). |
| `linkRules.list` | `rebrandly.api.linkRules.list` | `read` | List all routing rules for a link. Rules determine conditional redirects based on device type, location, time, or platform. Blocked by: Link deleted (status=3). |
| `linkRules.update` | `rebrandly.api.linkRules.update` | `destructive` | Update an existing routing rule on a link. Requires: Blocked by: Link deleted (status=3); Revoked workspace; Revoked domain. Changes where the live link's visitors that match the rule go. |
| `links.addTag` | `rebrandly.api.links.addTag` | `write` | Add a tag to a link for categorization. Feature: `links.tags`. Blocked by: Link deleted (status=3); Revoked workspace; Revoked domain. Workspace Type: Classic or Gallery workspaces only. |
| `links.attachApp` | `rebrandly.api.links.attachApp` | `destructive` | Attach an app to a link. Requires: `links.apps` feature flag. Opens the app (its deep link) for the live link's mobile visitors instead of the destination. |
| `links.attachScript` | `rebrandly.api.links.attachScript` | `destructive` | Attach a script/pixel to a link for tracking purposes. Feature: `links.scripts`. Blocked by: Link deleted (status=3); Revoked workspace; Revoked domain. Workspace Type: Classic or Gallery workspaces only. Fires the script (a tracking pixel) for every visitor of the live link. |
| `links.bulkCreate` | `rebrandly.api.links.bulkCreate` | `write` | Create multiple links in a single request. Feature: `links.bulk`; Workspace type: Extended only. Blocked by: Revoked workspace. Limits: Up to 10 links per request (configurable). Rebrandly drops `password` and `tags` on these links (High-volume API link limitations: a password would leave the link public), so they aren't taken here; `title` and `description` are accepted but not kept. |
| `links.bulkUpsert` | `rebrandly.api.links.bulkUpsert` | `destructive` | Create or update multiple links (same as POST). Feature: `links.bulk`; Workspace type: Extended only. Blocked by: Revoked workspace. Updates links that already exist (matched by domain and slashtag), changing where their visitors go. Rebrandly drops `password` and `tags` on these links (High-volume API link limitations: a password would leave the link public), so they aren't taken here; `title` and `description` are accepted but not kept. Up to 25 links a request (the Extended workspace default; Rebrandly can change it). |
| `links.count` | `rebrandly.api.links.count` | `read` | Get total count of links with optional filtering. |
| `links.countApps` | `rebrandly.api.links.countApps` | `read` | Count apps attached to a link. |
| `links.countScripts` | `rebrandly.api.links.countScripts` | `read` | Get count of scripts attached to a link. Blocked by: Link deleted (status=3). |
| `links.countSearch` | `rebrandly.api.links.countSearch` | `read` | Get count of links matching search criteria without returning the links. Rebrandly's Troubleshooting page says this route takes an OAuth token (Bearer), not the `apikey` header, so an API-key connection may get 401 here: use search.query or the links.list filters instead. |
| `links.countSearchByBody` | `rebrandly.api.links.countSearchByBody` | `read` | Get count of links matching search criteria via POST body. |
| `links.countTags` | `rebrandly.api.links.countTags` | `read` | Get the total number of tags assigned to a link. Blocked by: Link deleted (status=3). Workspace Type: Classic or Gallery workspaces only. |
| `links.create` | `rebrandly.api.links.create` | `write` | Creates a new branded short link in the specified workspace; Requires `Workspace` header to specify the workspace. Validation: `destination` must be a valid URL; `domainId` must reference a verified domain shared with the workspace; `slashtag` must be unique for the domain (auto-generated if not provided); `slashtag` length must comply with domain settings. Features: `links.notes` feature allows `description` field; Link TTL is calculated based on workspace features. |
| `links.delete` | `rebrandly.api.links.delete` | `destructive` | Soft delete a link. The link will no longer redirect. Blocked by: Link already deleted (status=3). The short link stops redirecting; Rebrandly has no route to restore it. |
| `links.deleteOpenGraph` | `rebrandly.api.links.deleteOpenGraph` | `destructive` | Remove custom OpenGraph metadata from a link. Social previews will revert to destination page metadata. Blocked by: Link deleted (status=3); Revoked workspace. |
| `links.detachApp` | `rebrandly.api.links.detachApp` | `destructive` | Detach an app from a link. |
| `links.detachScript` | `rebrandly.api.links.detachScript` | `destructive` | Remove a script from a link. Blocked by: Link deleted (status=3); Revoked workspace. |
| `links.get` | `rebrandly.api.links.get` | `read` | Get single link details by ID. |
| `links.getApp` | `rebrandly.api.links.getApp` | `read` | Get details of a specific app attached to a link. |
| `links.getOpenGraph` | `rebrandly.api.links.getOpenGraph` | `read` | Get OpenGraph metadata for a link (title, description, image). Used for social media preview customization. Blocked by: Link deleted (status=3). Workspace Type: Classic or Gallery workspaces only. |
| `links.list` | `rebrandly.api.links.list` | `read` | Retrieves a paginated list of links in the specified workspace. |
| `links.listApps` | `rebrandly.api.links.listApps` | `read` | List apps attached to a link. |
| `links.listScripts` | `rebrandly.api.links.listScripts` | `read` | List all scripts/pixels attached to a link. Blocked by: Link deleted (status=3). Workspace Type: Classic or Gallery workspaces only. |
| `links.listTags` | `rebrandly.api.links.listTags` | `read` | List all tags assigned to a link. Blocked by: Link deleted (status=3). Workspace Type: Classic or Gallery workspaces only. |
| `links.removeTag` | `rebrandly.api.links.removeTag` | `write` | Remove a tag assignment from a link. Blocked by: Link deleted (status=3); Revoked workspace. |
| `links.search` | `rebrandly.api.links.search` | `read` | Search for links with advanced filtering by term, domain, tag, and more. Rebrandly's Troubleshooting page says this route takes an OAuth token (Bearer), not the `apikey` header, so an API-key connection may get 401 here: use search.query or the links.list filters instead. |
| `links.searchByBody` | `rebrandly.api.links.searchByBody` | `read` | Search for links with advanced filtering via POST body. Useful when filter parameters are too complex for query strings. |
| `links.setOpenGraph` | `rebrandly.api.links.setOpenGraph` | `destructive` | Set custom OpenGraph metadata for a link to control social media previews. Feature: `links.opengraph`. Blocked by: Link deleted (status=3); Revoked workspace; Revoked domain. Workspace Type: Classic or Gallery workspaces only. Replaces the preview (title, description, image) every share of the live link shows. |
| `links.toggleFavourite` | `rebrandly.api.links.toggleFavourite` | `write` | Mark or unmark a link as favourite for quick access. Blocked by: Link deleted (status=3); Revoked workspace; Revoked domain. Workspace Type: Classic workspaces only. |
| `links.update` | `rebrandly.api.links.update` | `destructive` | Update link properties. Blocked by: Link with status=3 (deleted); Revoked workspace; Revoked domain (if changing domain); Link type change (cannot change link types). `destination` and `title` are both required and both set as sent, as Rebrandly's guide and SDK send them: read the link with links.get first and pass the current value of a field you keep. A new `destination` sends every visitor of the live link somewhere else. |
| `plans.count` | `rebrandly.api.plans.count` | `read` | Get the total number of available subscription plans. Note: This endpoint does not require authentication. |
| `plans.get` | `rebrandly.api.plans.get` | `read` | Get one Rebrandly plan by id: its name, description, price and features. |
| `plans.list` | `rebrandly.api.plans.list` | `read` | List available subscription plans. Note: This endpoint does not require authentication. |
| `plans.listFeatures` | `rebrandly.api.plans.listFeatures` | `read` | Get the resolved feature set for a plan: standard features merged with any plan-specific overrides. Note: This endpoint does not require authentication. |
| `reports.countExecutions` | `rebrandly.api.reports.countExecutions` | `read` | Count Template Executions. |
| `reports.countTemplates` | `rebrandly.api.reports.countTemplates` | `read` | Get count of report templates in the workspace. Requires: Workspace access. |
| `reports.deleteTemplate` | `rebrandly.api.reports.deleteTemplate` | `destructive` | Delete a report template and deactivate its schedule. Requires:. |
| `reports.getSchedule` | `rebrandly.api.reports.getSchedule` | `read` | Get the schedule configuration for a report template. |
| `reports.getTemplate` | `rebrandly.api.reports.getTemplate` | `read` | Get details of a specific report template. Requires: Workspace access. |
| `reports.listExecutions` | `rebrandly.api.reports.listExecutions` | `read` | List all executions for a report template. |
| `reports.listResults` | `rebrandly.api.reports.listResults` | `read` | List all report execution results in the workspace. |
| `reports.listTemplates` | `rebrandly.api.reports.listTemplates` | `read` | List all report templates in the workspace. Requires: Workspace access. |
| `reports.pauseSchedule` | `rebrandly.api.reports.pauseSchedule` | `write` | Pause a report schedule. |
| `reports.resumeSchedule` | `rebrandly.api.reports.resumeSchedule` | `destructive` | Resume a paused report schedule. Feature Required: `reports.custom`. The schedule runs the report on its own again and emails it to the template's subscribers each time. |
| `reports.runSchedule` | `rebrandly.api.reports.runSchedule` | `destructive` | Manually trigger a scheduled report execution. Feature Required: `reports.custom`. Runs the scheduled report now and delivers it to its recipients. |
| `reports.setSchedule` | `rebrandly.api.reports.setSchedule` | `destructive` | Create or update the schedule for a report template. Feature Required: `reports.custom`. An active schedule runs the report on its own and emails it to the template's subscribers each time. |
| `scripts.count` | `rebrandly.api.scripts.count` | `read` | Get total count of scripts in the workspace. |
| `scripts.countLinks` | `rebrandly.api.scripts.countLinks` | `read` | Count links that use a specific script. |
| `scripts.create` | `rebrandly.api.scripts.create` | `write` | Create a new tracking script/pixel in the workspace. Feature: `links.scripts`. |
| `scripts.delete` | `rebrandly.api.scripts.delete` | `destructive` | Delete a script and remove it from all associated links. Removes the retargeting script from every link it is attached to. |
| `scripts.get` | `rebrandly.api.scripts.get` | `read` | Get details of a specific script by ID. |
| `scripts.list` | `rebrandly.api.scripts.list` | `read` | List all tracking scripts/pixels in the workspace. |
| `scripts.listLinks` | `rebrandly.api.scripts.listLinks` | `read` | List links that use a specific script. |
| `scripts.update` | `rebrandly.api.scripts.update` | `destructive` | Update script properties. Feature: `links.scripts`. Changes the code that fires for every visitor of each link the script is attached to. |
| `search.count` | `rebrandly.api.search.count` | `read` | Get the count of links and domains matching a search term in the workspace. |
| `search.query` | `rebrandly.api.search.query` | `read` | Search links and domains in the workspace. |
| `tags.count` | `rebrandly.api.tags.count` | `read` | Get total count of tags in the workspace. |
| `tags.countLinks` | `rebrandly.api.tags.countLinks` | `read` | Count links associated with a specific tag. |
| `tags.create` | `rebrandly.api.tags.create` | `write` | Create a new tag in the workspace for categorizing links. Feature: `links.tags`. |
| `tags.delete` | `rebrandly.api.tags.delete` | `destructive` | Delete a tag and remove it from all associated links. Removes the tag from every link that has it. |
| `tags.get` | `rebrandly.api.tags.get` | `read` | Get details of a specific tag by ID. |
| `tags.list` | `rebrandly.api.tags.list` | `read` | List all tags in the workspace with optional filtering by name. |
| `tags.listLinks` | `rebrandly.api.tags.listLinks` | `read` | List all links associated with a specific tag. |
| `tags.update` | `rebrandly.api.tags.update` | `write` | Update tag properties (name, color). Feature: `links.tags`. |
| `workspaces.count` | `rebrandly.api.workspaces.count` | `read` | Get total count of workspaces matching filters. |
| `workspaces.countDomains` | `rebrandly.api.workspaces.countDomains` | `read` | Count Workspace Domains. |
| `workspaces.countInvites` | `rebrandly.api.workspaces.countInvites` | `read` | Count invites for a workspace filtered by status. |
| `workspaces.countTeammates` | `rebrandly.api.workspaces.countTeammates` | `read` | Count teammates in a workspace. |
| `workspaces.create` | `rebrandly.api.workspaces.create` | `write` | Create a new workspace. Feature Flags: `links.expiration`: Required if expiration.ttl provided; `links.extended`: Required if type is "extended". |
| `workspaces.delete` | `rebrandly.api.workspaces.delete` | `destructive` | Delete workspace (if owner) or leave workspace (if non-owner). Behavior: If owner: Deletes entire workspace (soft delete if `trash=true`); If non-owner: Detaches user as teammate from workspace. For the owner it deletes the workspace and its links: `trash=true` moves it to the trash (a soft delete); without it the delete is permanent. For a teammate it leaves the workspace. |
| `workspaces.get` | `rebrandly.api.workspaces.get` | `read` | Get single workspace details with click/session statistics. |
| `workspaces.getConversionTracking` | `rebrandly.api.workspaces.getConversionTracking` | `read` | Get conversion tracking configuration for a workspace. Requires Feature: `extra.conversion_tracking`. Returns the current conversion tracking settings. If conversion tracking has not been configured for this workspace, returns the default disabled state. |
| `workspaces.getDomain` | `rebrandly.api.workspaces.getDomain` | `read` | Get Workspace Domain. |
| `workspaces.getFeatures` | `rebrandly.api.workspaces.getFeatures` | `read` | List features available to the workspace owner's account. Includes standard features, profile features, and revoked features. |
| `workspaces.getTeammate` | `rebrandly.api.workspaces.getTeammate` | `read` | Get details of a specific teammate in a workspace. |
| `workspaces.invite` | `rebrandly.api.workspaces.invite` | `destructive` | Send invites to multiple users for a workspace. Limits: 100 invites per day. Emails an invitation to each address (Rebrandly allows 100 invites a day). |
| `workspaces.list` | `rebrandly.api.workspaces.list` | `read` | List workspaces the authenticated user has access to. |
| `workspaces.listDomains` | `rebrandly.api.workspaces.listDomains` | `read` | List all domains available in the workspace. |
| `workspaces.listInvites` | `rebrandly.api.workspaces.listInvites` | `read` | List all pending invites for the workspace. |
| `workspaces.listTeammates` | `rebrandly.api.workspaces.listTeammates` | `read` | List all teammates in a workspace with their roles and account info. |
| `workspaces.removeTeammate` | `rebrandly.api.workspaces.removeTeammate` | `destructive` | Remove a teammate from the workspace. Blocked by: Workspace revoked. Takes the person's access to the workspace away. |
| `workspaces.removeTtl` | `rebrandly.api.workspaces.removeTtl` | `write` | Remove the default TTL (time-to-live) setting from a workspace. Blocked by: Workspace revoked. |
| `workspaces.setTeammate` | `rebrandly.api.workspaces.setTeammate` | `destructive` | Add a new teammate to workspace or update existing teammate's role. Blocked by: Workspace revoked. Adds a person to the workspace or changes their role. |
| `workspaces.shareDomain` | `rebrandly.api.workspaces.shareDomain` | `destructive` | Add a domain to the workspace so it can be used for creating links. Restrictions: System domains cannot be added to extended workspaces. Lets the workspace create links on the domain. |
| `workspaces.unshareDomain` | `rebrandly.api.workspaces.unshareDomain` | `destructive` | Remove a domain from the workspace. The workspace can no longer create links on the domain. |
| `workspaces.update` | `rebrandly.api.workspaces.update` | `destructive` | Update workspace details. Blocked by: Workspace revoked. `expiration.ttl` (seconds) sets the workspace's default link lifetime: links created in it from then on, by anyone, stop redirecting after that time (workspaces.removeTtl clears it). |
| `workspaces.updateConversionTracking` | `rebrandly.api.workspaces.updateConversionTracking` | `destructive` | Enable or disable conversion tracking and configure the attribution window for a workspace. Requires Feature: `extra.conversion_tracking`. Behavior: When `enabled=true`: Activates conversion tracking. If `attributionWindow` is not provided, defaults to 30 days; When `enabled=false`: Disables conversion tracking. The `attributionWindow` is preserved (from body if provided, otherwise from the previous DB value, otherwise `null`). Turning it on adds `rbly_click_id` to the destination URL of every link in the workspace on each click; turning it off stops conversion attribution for all of them. |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/rebrandly

## License

Apache-2.0
