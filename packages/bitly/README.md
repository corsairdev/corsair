# @corsair-dev/bitly

Shorten and manage Bitly links, custom back-halves, QR codes, campaigns and channels, Link-in-bio pages (Bitly Sites), groups, organizations, custom domains and webhooks, and read click, scan and view metrics through the Bitly API v4.

## Install

```bash
pnpm add @corsair-dev/bitly
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `bitlinks.create` | `bitly.api.bitlinks.create` | `write` | Converts a long url to a Bitlink and sets additional parameters. You may see errors returned from this endpoint - "DNS_CONFIGURATION_ERROR" occurs if you are attempting to shorten links against a custom domain which doesn't have DNS properly configured. |
| `bitlinks.delete` | `bitly.api.bitlinks.delete` | `destructive` | Deletes a Bitlink whose back-half Bitly generated (a hash link) and that was never edited, and returns the deleted links. Other links can only be archived, with `archived` in `bitlinks.update`. |
| `bitlinks.expand` | `bitly.api.bitlinks.expand` | `read` | Returns the short link and long URL for the specified link. |
| `bitlinks.get` | `bitly.api.bitlinks.get` | `read` | Returns information for the specified link. |
| `bitlinks.getAgenticTraffic` | `bitly.api.bitlinks.getAgenticTraffic` | `read` | Returns agentic traffic (AI agents and assistants) for the specified link over time, broken down by agent. |
| `bitlinks.getClicks` | `bitly.api.bitlinks.getClicks` | `read` | Returns the click counts for the specified link in an array based on a date. |
| `bitlinks.getClicksSummary` | `bitly.api.bitlinks.getClicksSummary` | `read` | Returns the click counts for the specified link rolled up into a single field. |
| `bitlinks.getEngagements` | `bitly.api.bitlinks.getEngagements` | `read` | Returns an array of engagement counts for the specified link. The array is comprised of button click, click and scan counts for each time window, where the window is based on the provided unit. |
| `bitlinks.getEngagementsSummary` | `bitly.api.bitlinks.getEngagementsSummary` | `read` | Returns the engagement counts for the specified link rolled up into a single field. |
| `bitlinks.getMetricsByCity` | `bitly.api.bitlinks.getMetricsByCity` | `read` | Returns the city origins of click traffic for the specified link. |
| `bitlinks.getMetricsByCountry` | `bitly.api.bitlinks.getMetricsByCountry` | `read` | Returns the country origins of click traffic for the specified link. |
| `bitlinks.getMetricsByDevice` | `bitly.api.bitlinks.getMetricsByDevice` | `read` | Returns the device types generating click traffic to the specified link. |
| `bitlinks.getMetricsByReferrer` | `bitly.api.bitlinks.getMetricsByReferrer` | `read` | Returns referrer click counts for the specified link. |
| `bitlinks.getMetricsByReferrerName` | `bitly.api.bitlinks.getMetricsByReferrerName` | `read` | Returns referrer click counts for the specified link. |
| `bitlinks.getMetricsByReferringDomain` | `bitly.api.bitlinks.getMetricsByReferringDomain` | `read` | Returns the referring domain click counts for the specified link. |
| `bitlinks.getReferrersByDomain` | `bitly.api.bitlinks.getReferrersByDomain` | `read` | Returns click metrics grouped by referrers for the specified link. |
| `bitlinks.list` | `bitly.api.bitlinks.list` | `read` | Returns a paginated collection of Bitlinks for a group. The list of custom bitlinks has newest entries first. |
| `bitlinks.listSorted` | `bitly.api.bitlinks.listSorted` | `read` | Returns a list of Bitlinks sorted by group. The list of custom bitlinks has newest entries first. |
| `bitlinks.shorten` | `bitly.api.bitlinks.shorten` | `write` | Converts a long url to a Bitlink. You may see errors returned from this endpoint - "DNS_CONFIGURATION_ERROR" occurs if you are attempting to shorten links against a custom domain which doesn't have DNS properly configured. |
| `bitlinks.update` | `bitly.api.bitlinks.update` | `destructive` | Updates fields in the specified link. To redirect the link (i.e. to update the Long URL), use the long_url parameter. This will always charge an encode limit. |
| `bitlinks.updateMany` | `bitly.api.bitlinks.updateMany` | `destructive` | Bulk update can add or remove tags or archive up to 100 links at a time; The response includes a list of bitlink ids that were updated. |
| `bulkUploads.create` | `bitly.api.bulkUploads.create` | `write` | Creates a bulk upload in a group of the organization and returns a signed URL and headers for the file upload. To complete a bulk upload: 1. Call this endpoint with the `group_guid` for the new links. Set `domain` to a custom domain of the group. Set `upload_type` to the item that each row creates: `link` for a link, `qr_code` for a QR code, or `coupled_link` for a link and its QR code. For `qr_code` and `coupled_link`, also set `template_id`. 2. |
| `bulkUploads.get` | `bitly.api.bulkUploads.get` | `read` | Returns the status of one bulk upload. The status is `pending` after the file is uploaded and before processing starts, then `in_progress`, and then `success`, `partial_success`, or `failure`. When processing is complete, `report_url` links to the report. Every member of the organization can see the bulk uploads of all its groups. A bulk upload whose file was not uploaded returns 404. |
| `bulkUploads.list` | `bitly.api.bulkUploads.list` | `read` | Returns the organization's bulk uploads from all of its groups, newest first. Every member of the organization can see them. A bulk upload appears in the list when processing starts. Use `GET /organizations/{organization_guid}/bulk_uploads/{bulk_upload_id}` to check an upload before that. |
| `campaigns.create` | `bitly.api.campaigns.create` | `write` | Creates a campaign in a group, with a `name`, `description` and the `channel_guids` of the channels it runs on. |
| `campaigns.get` | `bitly.api.campaigns.get` | `read` | Returns one campaign: its name, description, group, creator and timestamps. |
| `campaigns.list` | `bitly.api.campaigns.list` | `read` | Returns the campaigns for the current authenticated user. |
| `campaigns.update` | `bitly.api.campaigns.update` | `write` | Updates a campaign's `name`, `description`, group or `channel_guids`. |
| `channels.addBitlinks` | `bitly.api.channels.addBitlinks` | `write` | Adds the given bitlinks to a channel without affecting any bitlinks already associated with it, unlike Update a Channel which replaces the channel's entire bitlink membership. All bitlinks in a single request are associated with the same campaign_guid. If the given campaign has not already been associated with this channel, that association is created on first use before the bitlinks are added. |
| `channels.create` | `bitly.api.channels.create` | `write` | Creates a channel in a group, with a `name` and optional `bitlinks` (each a `bitlink_id` and the `campaign_guid` it belongs to). |
| `channels.get` | `bitly.api.channels.get` | `read` | Returns one channel: its name, group and timestamps. |
| `channels.list` | `bitly.api.channels.list` | `read` | Returns the channels available to a user. |
| `channels.update` | `bitly.api.channels.update` | `write` | Updates a channel's `name`, group or `bitlinks` (each a `bitlink_id` and the `campaign_guid` it belongs to). |
| `customBitlinks.create` | `bitly.api.customBitlinks.create` | `write` | Add a keyword (or "custom back-half") to a Bitlink with a Custom Domain (domains must match). This endpoint can also be used for initial redirects to a link. |
| `customBitlinks.get` | `bitly.api.customBitlinks.get` | `read` | Returns the details and history of the specified link. |
| `customBitlinks.getClicks` | `bitly.api.customBitlinks.getClicks` | `read` | Returns the click counts for the specified link. This returns an array with clicks based on a date. |
| `customBitlinks.getClicksByDestination` | `bitly.api.customBitlinks.getClicksByDestination` | `read` | Returns click metrics for the specified link by its historical destinations. |
| `customBitlinks.update` | `bitly.api.customBitlinks.update` | `destructive` | Move a keyword (or custom back-half) to a different Bitlink (domains must match). |
| `customDomains.create` | `bitly.api.customDomains.create` | `write` | Add a domain you already own to an organization and queue it for DNS verification. Set prevalidate to true to check the domain without adding it. The caller must be an organization admin. Verification runs asynchronously and takes up to 24 hours, so read GET /custom_domains for the validation_status when your user returns. The request fails when another Bitly account already holds the domain. |
| `customDomains.get` | `bitly.api.customDomains.get` | `read` | Get one custom domain, with its verification state, group assignments, and SSL status. Any member of a group the domain is assigned to can call it, and so can an administrator of the organization that holds it, which is the only way to read a domain that still waits on DNS verification. |
| `customDomains.getDns` | `bitly.api.customDomains.getDns` | `read` | Get the records to create at your registrar, the records that resolve today, and whether they match. A root domain needs the A records. A subdomain needs the CNAME record. |
| `customDomains.list` | `bitly.api.customDomains.list` | `read` | Get the custom domains of an organization, each with its verification state and group assignments. Without the organization_guid filter, the response covers every organization where the caller is an admin. Organizations where the caller is not an admin are left out. |
| `customDomains.update` | `bitly.api.customDomains.update` | `destructive` | Change the settings of a custom domain. Send only the settings to change. An empty root_redirect or wildcard_redirect clears that redirect. The domain must be verified, because a domain that waits on DNS has no settings yet. Organization admins only. |
| `domains.getAgreements` | `bitly.api.domains.getAgreements` | `read` | Get the registrar agreements that a user must accept before Bitly registers a domain. Pass each agreement_key to POST /domains. |
| `domains.listShortenable` | `bitly.api.domains.listShortenable` | `read` | Fetch the names of the custom domains the authenticated user can shorten links with, across every organization and group they belong to. The list holds verified domains only, and any member of a group can call it. For setup and verification state, use GET /custom_domains, which returns each domain with its validation_status and group assignments and requires an organization admin. |
| `domains.purchase` | `bitly.api.domains.purchase` | `destructive` | Register a domain that the organization's plan includes, and configure its DNS. Send the agreement_keys from GET /domains/{domain}/agreements. The caller must be an organization admin. Once the organization reaches the number of domains its plan includes, the request fails with ALREADY_RECEIVED_COMPLIMENTARY_DOMAIN. A domain priced at or above the complimentary limit fails with DOMAIN_NOT_COMPLIMENTARY. |
| `domains.search` | `bitly.api.domains.search` | `read` | Search the domains Bitly can register for an organization. The results hold available domains, and input_domain reports the status of the exact name you searched for. Register one with POST /domains. |
| `groups.createExport` | `bitly.api.groups.createExport` | `read` | Build a CSV export synchronously and return it inline as a base64 data URI plus metadata. The export_type field selects the CSV shape: link_engagements_batch (engagement metrics for explicit bitlinks or a filter), links_list (link metadata roster), or qr_codes_list (QR code metadata roster). Row caps apply per request: 200 rows when metrics are included (link_engagements_batch, or include_metrics on a list export); 1000 rows for metadata-only list exports. |
| `groups.get` | `bitly.api.groups.get` | `read` | Returns one group: its name, the user's role in it, whether it is active, its organization, and the custom domains (`bsds`) it can shorten with. |
| `groups.getAgenticTrafficRollup` | `bitly.api.groups.getAgenticTrafficRollup` | `read` | Get the total agentic traffic (AI agents and assistants) count over the last 90 days for a group. |
| `groups.getClicks` | `bitly.api.groups.getClicks` | `read` | Returns the number of clicks on a group's links, one count per `unit` (minute, hour, day, week or month) for the last `units` units (-1 for all), ending at `unit_reference` (default: now). |
| `groups.getEngagementsOverTime` | `bitly.api.groups.getEngagementsOverTime` | `read` | Get group engagement metrics over time for all links in a group. |
| `groups.getFeatureUsage` | `bitly.api.groups.getFeatureUsage` | `read` | Get a group's current feature limit usage, optionally provide limit name(s) for usage on specific limit(s). |
| `groups.getHistoricalUsage` | `bitly.api.groups.getHistoricalUsage` | `read` | Get a group's historical usage for specific limit(s) and date range. Refer to GET /v4/groups/{group_guid}/feature_usage endpoint response for available limit names. |
| `groups.getLinkClicksByCity` | `bitly.api.groups.getLinkClicksByCity` | `read` | Returns clicks on a group's links by city, over the last `units` `unit`s (minute, hour, day, week or month; -1 for all time), ending at `unit_reference` (default: now); `size` caps the rows. |
| `groups.getLinkClicksByCountry` | `bitly.api.groups.getLinkClicksByCountry` | `read` | Returns clicks on a group's links by country, over the last `units` `unit`s (minute, hour, day, week or month; -1 for all time), ending at `unit_reference` (default: now); `size` caps the rows. |
| `groups.getLinkClicksByDevice` | `bitly.api.groups.getLinkClicksByDevice` | `read` | Returns clicks on a group's links by device type, over the last `units` `unit`s (minute, hour, day, week or month; -1 for all time), ending at `unit_reference` (default: now); `size` caps the rows. |
| `groups.getLinkClicksByReferrer` | `bitly.api.groups.getLinkClicksByReferrer` | `read` | Returns clicks on a group's links by referrer, over the last `units` `unit`s (minute, hour, day, week or month; -1 for all time), ending at `unit_reference` (default: now); `size` caps the rows. |
| `groups.getLinkClicksOverTime` | `bitly.api.groups.getLinkClicksOverTime` | `read` | Returns clicks on a group's links over time, one count per `unit` (minute, hour, day, week or month) for the last `units` units (-1 for all), ending at `unit_reference` (default: now). |
| `groups.getMetricsByCity` | `bitly.api.groups.getMetricsByCity` | `read` | Returns the geographic origins of click traffic by city for the specified group. |
| `groups.getMetricsByCountry` | `bitly.api.groups.getMetricsByCountry` | `read` | Returns the geographic origins of click traffic by country for the specified group. |
| `groups.getMetricsByDevice` | `bitly.api.groups.getMetricsByDevice` | `read` | Returns the device types generating click traffic to the specified group's links. |
| `groups.getMetricsByReferrer` | `bitly.api.groups.getMetricsByReferrer` | `read` | Returns metrics by referrer for the specified group's links. |
| `groups.getMetricsByReferringNetwork` | `bitly.api.groups.getMetricsByReferringNetwork` | `read` | Returns metrics by referring networks for the specified group's links. |
| `groups.getPreferences` | `bitly.api.groups.getPreferences` | `read` | Returns a group's preferences: its `domain_preference`, the domain new links use when no `domain` is given. |
| `groups.getScansByCity` | `bitly.api.groups.getScansByCity` | `read` | Get QR code scan metrics for a group broken down by city. |
| `groups.getScansByCountry` | `bitly.api.groups.getScansByCountry` | `read` | Get QR code scan metrics for a group broken down by country. |
| `groups.getScansOverTime` | `bitly.api.groups.getScansOverTime` | `read` | Returns QR code scan counts for a group over time, one count per `unit` (minute, hour, day, week or month) for the last `units` units (-1 for all), ending at `unit_reference` (default: now). |
| `groups.getShortenCounts` | `bitly.api.groups.getShortenCounts` | `read` | Returns how many links were created in a group, one count per `unit` (minute, hour, day, week or month) for the last `units` units (-1 for all), ending at `unit_reference` (default: now). |
| `groups.getTopLinksAndQrCodes` | `bitly.api.groups.getTopLinksAndQrCodes` | `read` | Returns the bitlinks and decoupled QR codes in a group with the most engagements over the requested time window, ranked together in descending order by engagement count. Bitlinks and decoupled QR codes are returned in separate lists; `sorted_links` preserves the unified descending-by-count ordering across both, with each entry's id referencing either a bitlink or a QR code guid. |
| `groups.getTopLinksByClicks` | `bitly.api.groups.getTopLinksByClicks` | `read` | Returns a group's links ranked by clicks, over the last `units` `unit`s (minute, hour, day, week or month; -1 for all time), ending at `unit_reference` (default: now); `size` caps the rows. |
| `groups.getTopLinksByEngagement` | `bitly.api.groups.getTopLinksByEngagement` | `read` | Returns a group's links ranked by engagements (clicks plus QR code scans), over the last `units` `unit`s (minute, hour, day, week or month; -1 for all time), ending at `unit_reference` (default: now); `size` caps the rows. |
| `groups.getTopQrCodesByScans` | `bitly.api.groups.getTopQrCodesByScans` | `read` | Get top performing QR codes by scan count for all codes in a group. |
| `groups.list` | `bitly.api.groups.list` | `read` | Returns the groups the user belongs to, with each group's name, role, organization and the custom domains (`bsds`) it can shorten with. Pass `organization_guid` to list one organization's groups. |
| `groups.listTags` | `bitly.api.groups.listTags` | `read` | Returns the tags currently used in the specified group. Maximum 1000. |
| `groups.update` | `bitly.api.groups.update` | `write` | Renames a group, moves it to another `organization_guid`, or sets the custom domains (`bsds`) it can shorten with. |
| `groups.updatePreferences` | `bitly.api.groups.updatePreferences` | `write` | Sets a group's `domain_preference`, the domain new links use when no `domain` is given. |
| `oauthApps.get` | `bitly.api.oauthApps.get` | `read` | Retrieve the details for the provided OAuth App client ID. |
| `organizations.get` | `bitly.api.organizations.get` | `read` | Retrive details for the specified organization. |
| `organizations.getPlanLimits` | `bitly.api.organizations.getPlanLimits` | `read` | Returns all plan limits and counts available for an organization. |
| `organizations.getShortenCounts` | `bitly.api.organizations.getShortenCounts` | `read` | Returns the shorten counts for a specific organization over a specified time period. |
| `organizations.getShortenCountsByGroup` | `bitly.api.organizations.getShortenCountsByGroup` | `read` | Returns the shorten counts for a specific organization by group for the current month. |
| `organizations.list` | `bitly.api.organizations.list` | `read` | Retrieve a list of organizations for the authenticated user. By default, only organizations permitted by the token's allowed_orgs are returned. Use include_all=true to return all organizations regardless of token restrictions. Each organization is annotated with its authentication requirements (require_sso, require_2fa) when configured. |
| `qrCodes.create` | `bitly.api.qrCodes.create` | `write` | Create a new QR Code and return its metadata. |
| `qrCodes.delete` | `bitly.api.qrCodes.delete` | `destructive` | Delete a QR Code that has not been redirected and is not for a custom link. Also deletes the associated link (if applicable). |
| `qrCodes.get` | `bitly.api.qrCodes.get` | `read` | Gets the QR code with a matching id. |
| `qrCodes.getImage` | `bitly.api.qrCodes.getImage` | `read` | Get the image of a given QR Code. The Accept header controls how this is returned (options are "application/json", "image/svg+xml", and "image/png"). If the Accept header is "application/json" the format query parameter will determine the image format inside of the json (which will be base64 encoded and prefixed with its mime type as would be suitable for a HTML image src tag). |
| `qrCodes.getScans` | `bitly.api.qrCodes.getScans` | `read` | Returns an array of scan counts for the specified QR code. The array is comprised of scan counts for each time window, where the window is based on the provided unit. |
| `qrCodes.getScansByBrowser` | `bitly.api.qrCodes.getScansByBrowser` | `read` | Returns the browsers generating scan traffic to the specified QR Code. |
| `qrCodes.getScansByCity` | `bitly.api.qrCodes.getScansByCity` | `read` | Returns the city origins of scan traffic for the specified QR Code. |
| `qrCodes.getScansByCountry` | `bitly.api.qrCodes.getScansByCountry` | `read` | Returns the country origins of scan traffic for the specified QR Code. |
| `qrCodes.getScansByDeviceOs` | `bitly.api.qrCodes.getScansByDeviceOs` | `read` | Returns the device os generating scan traffic for the specified QR Code. |
| `qrCodes.getScansSummary` | `bitly.api.qrCodes.getScansSummary` | `read` | Returns the scan counts for a QR Code rolled up into a single field for a specified time window, where the window is based on the provided unit. |
| `qrCodes.list` | `bitly.api.qrCodes.list` | `read` | Retrieves a list of QR codes matching the filter settings. Values are in reverse chronological order. The pagination occurs by calling the next link in the pagination response object. |
| `qrCodes.redirect` | `bitly.api.qrCodes.redirect` | `destructive` | Changes the destination URL that a stand alone QR Code redirects to. This only works for stand alone QR Codes; a QR Code already associated with a bitlink must be updated via the Bitlinks API. |
| `qrCodes.update` | `bitly.api.qrCodes.update` | `destructive` | Updates a QR code's title, tags, look (`render_customizations`), `expiration_at`, `archived` flag or `dynamic_routing` rules, and returns it. Archiving it, setting an expiry or changing its routing rules changes what people get when they scan a code that may already be printed. |
| `qrCodes.updateMany` | `bitly.api.qrCodes.updateMany` | `destructive` | Bulk update can add or remove tags, or archive/un-archive, up to 100 QR codes at a time. Pages QR codes cannot be updated with this endpoint. The response includes a list of QR code ids that were updated. |
| `qrCodes.upgradeToBitlink` | `bitly.api.qrCodes.upgradeToBitlink` | `write` | Upgrades a stand alone (decoupled) QR Code to a coupled QR Code by associating it with its underlying Bitly short link. This operation consumes one encode from the organization's monthly Link limit. If the QR Code is already coupled, no encode is consumed. |
| `siteMetrics.getButtonClicksByCity` | `bitly.api.siteMetrics.getButtonClicksByCity` | `read` | Returns the city origins of button click traffic for the requested Sites. |
| `siteMetrics.getButtonClicksByCountry` | `bitly.api.siteMetrics.getButtonClicksByCountry` | `read` | Returns the country origins of button click traffic for the requested Sites. |
| `siteMetrics.getButtonClicksByDevice` | `bitly.api.siteMetrics.getButtonClicksByDevice` | `read` | Returns the device types generating button click traffic for the requested Sites. |
| `siteMetrics.getButtonClicksOverTime` | `bitly.api.siteMetrics.getButtonClicksOverTime` | `read` | Returns button click counts over time for the requested Sites, grouped by the provided time unit. |
| `siteMetrics.getCardDownloadsOverTime` | `bitly.api.siteMetrics.getCardDownloadsOverTime` | `read` | Returns digital business card download counts over time for the requested Sites, grouped by the provided time unit. |
| `siteMetrics.getOverview` | `bitly.api.siteMetrics.getOverview` | `read` | Returns total button clicks and page views for the requested Sites. |
| `siteMetrics.getTopButtons` | `bitly.api.siteMetrics.getTopButtons` | `read` | Returns the top performing buttons by click count for the requested Sites. |
| `siteMetrics.getViewsByCity` | `bitly.api.siteMetrics.getViewsByCity` | `read` | Returns the city origins of view traffic for the requested Sites. |
| `siteMetrics.getViewsByCountry` | `bitly.api.siteMetrics.getViewsByCountry` | `read` | Returns the country origins of view traffic for the requested Sites. |
| `siteMetrics.getViewsByDevice` | `bitly.api.siteMetrics.getViewsByDevice` | `read` | Returns the device types generating view traffic for the requested Sites. |
| `siteMetrics.getViewsByReferrer` | `bitly.api.siteMetrics.getViewsByReferrer` | `read` | Returns referrer view counts for the requested Sites. |
| `siteMetrics.getViewsOverTime` | `bitly.api.siteMetrics.getViewsOverTime` | `read` | Returns view counts over time for the requested Sites, grouped by the provided time unit. |
| `sites.addImage` | `bitly.api.sites.addImage` | `write` | Takes a previously uploaded image and attaches it to a site. |
| `sites.applyTemplate` | `bitly.api.sites.applyTemplate` | `write` | Applies a template's appearance and optionally sample content to a Bitly Site. |
| `sites.clone` | `bitly.api.sites.clone` | `write` | Creates a new Bitly site by cloning content and appearance from an existing site. |
| `sites.create` | `bitly.api.sites.create` | `write` | Creates an empty Bitly Site for a group using default appearance settings. |
| `sites.createBlock` | `bitly.api.sites.createBlock` | `write` | Creates a block of the given type on the provided Site ID (excluding grid and carousel; see Creates a container to create those). |
| `sites.createContainer` | `bitly.api.sites.createContainer` | `write` | Creates a container which contains a set of other content. |
| `sites.delete` | `bitly.api.sites.delete` | `destructive` | Deletes a Bitly Site, a Link-in-bio page, by its `site_id`. |
| `sites.deleteBlock` | `bitly.api.sites.deleteBlock` | `destructive` | Deletes a block of any type from a given site - does not deactivate. Does not delete the link tied to the block. Deleting a container block (grid or carousel) also deletes the blocks it contains. |
| `sites.deleteRedirect` | `bitly.api.sites.deleteRedirect` | `destructive` | Deletes a redirect from a Bitly Site's previous URI, by the custom `domain` and `keyword` (back-half). Changing a site's URI with `sites.update` creates such a redirect. |
| `sites.discardDraft` | `bitly.api.sites.discardDraft` | `destructive` | Discards a given site's in-progress draft. |
| `sites.get` | `bitly.api.sites.get` | `read` | Returns a Bitly Site (Link-in-bio page): its status, URL, content, appearance, button count, attached QR code, redirects and last publish time. Set `include_blocks` to add its draft content blocks; check each block's `is_active` (hidden or scheduled) and `is_sample` (a template placeholder that never renders). |
| `sites.getLinkPerformance` | `bitly.api.sites.getLinkPerformance` | `read` | Returns the click counts for all active and inactive links that were associated with a site. |
| `sites.getMetricsByCity` | `bitly.api.sites.getMetricsByCity` | `read` | Returns the city origins of view traffic for the specified Site. |
| `sites.getMetricsByCountry` | `bitly.api.sites.getMetricsByCountry` | `read` | Returns the country origins of view traffic for the specified Site. |
| `sites.getMetricsByDevice` | `bitly.api.sites.getMetricsByDevice` | `read` | Returns the device types generating view traffic to the specified site. |
| `sites.getMetricsByReferrer` | `bitly.api.sites.getMetricsByReferrer` | `read` | Returns referrer view counts for the specified site. |
| `sites.getViews` | `bitly.api.sites.getViews` | `read` | Returns the view counts for the specified link in an array based on a date. |
| `sites.getViewsSummary` | `bitly.api.sites.getViewsSummary` | `read` | Returns the view counts for the specified site rolled up into a single field. |
| `sites.list` | `bitly.api.sites.list` | `read` | Gets all active Bitly Sites owned by the provided Group GUID. |
| `sites.listTemplates` | `bitly.api.sites.listTemplates` | `read` | Retrieves all templates optionally sorted by a Site's onboarding category. |
| `sites.prevalidateYoutubeVideo` | `bitly.api.sites.prevalidateYoutubeVideo` | `read` | constructs the content blob required to create a YouTube video button. |
| `sites.publish` | `bitly.api.sites.publish` | `destructive` | Replaces a production Site with its draft Site if changes are made. |
| `sites.update` | `bitly.api.sites.update` | `destructive` | Updates a Bitly Site's URI, display name, description and attached QR code. Changing the URI also creates a redirect from the previous URI. |
| `sites.updateAppearance` | `bitly.api.sites.updateAppearance` | `write` | Replaces the appearance of a Bitly Site (Link-in-bio page): theme, layout, font, colors, background and avatar images, button and social icon styles, and whether the Bitly logo shows. |
| `sites.updateBlock` | `bitly.api.sites.updateBlock` | `write` | Updates a block on the provided Site ID. The block type is derived from the stored block and cannot be changed. |
| `user.get` | `bitly.api.user.get` | `read` | Returns information for the current authenticated user. |
| `user.getPlatformLimits` | `bitly.api.user.getPlatformLimits` | `read` | Fetch all platform limits and counts available for an organization. |
| `user.update` | `bitly.api.user.update` | `write` | Updates the signed-in user's display `name` or `default_group_guid`, the group new links go to when no `group_guid` is given. |
| `webhooks.create` | `bitly.api.webhooks.create` | `destructive` | Creates a webhook for an organization, optionally limited to one group. Bitly POSTs a JSON event to `url` for each engagement (link clicks, QR code scans and Link-in-bio button clicks). To authenticate deliveries, put a key or basic auth in `url`, or set `oauth_url`, `client_id` and `client_secret` for Bitly to get a client-credentials token from your server. `fetch_tags` adds the link's tags to each event. Organization admins only. |
| `webhooks.delete` | `bitly.api.webhooks.delete` | `destructive` | Deletes a webhook by its `webhook_guid`; Bitly stops sending its events. |
| `webhooks.get` | `bitly.api.webhooks.get` | `destructive` | Returns one webhook: its URL, event, organization and group, whether it is active or in alert status, and the `oauth_url`, `client_id` and `client_secret` Bitly uses for deliveries. Bitly sets a webhook to alert after two failed deliveries of one event and deactivates it if deliveries still fail 24 hours later. |
| `webhooks.list` | `bitly.api.webhooks.list` | `destructive` | Fetch all webhooks available for an Organization. |
| `webhooks.update` | `bitly.api.webhooks.update` | `destructive` | Updates a webhook's name, URL, event, group, OAuth settings or `fetch_tags`. Set `is_active` to true to turn a webhook back on after Bitly deactivated it for failed deliveries. |
| `webhooks.verify` | `bitly.api.webhooks.verify` | `destructive` | Sends ping event to test webhook configuration. |

## Auth

Auth: API key, OAuth 2.0 (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/bitly

## License

Apache-2.0
