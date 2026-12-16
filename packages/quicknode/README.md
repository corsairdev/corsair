# @corsair-dev/quicknode

Manage QuickNode: endpoints and their security, rate limits, tags, teams, usage, metrics, logs and billing (Admin API), Streams, Webhooks, the Key-Value Store, SQL Explorer queries and IPFS pinning and gateways.

## Install

```bash
pnpm add @corsair-dev/quicknode
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `quicknode.api.account.get` | `read` | Returns the account the API key belongs to: account id, name, creation time, billing version and subscription (plan name, status and billing interval). |
| `activityLogs.get` | `quicknode.api.activityLogs.get` | `read` | Returns one activity log entry: when, the action and its description, what it changed (an endpoint, team or other target) and who did it (a user or API key, with name and email). |
| `activityLogs.list` | `quicknode.api.activityLogs.list` | `read` | Lists activity log entries (who changed endpoints, teams, members, roles, billing, add-ons or API keys), newest first. q searches; actor and type (from activityLogs.listFilters), endpoint_id, from and to narrow it; pages with limit (up to 100) and offset. |
| `activityLogs.listFilters` | `quicknode.api.activityLogs.listFilters` | `read` | Returns the actors (users and API keys) and types of thing the activity log can be filtered by, as activityLogs.list takes them. |
| `billing.listInvoices` | `quicknode.api.billing.listInvoices` | `read` | Lists the account's invoices: id, status, billing reason, amount due, amount paid, subtotal, line items, billing period and creation time. |
| `billing.listPayments` | `quicknode.api.billing.listPayments` | `read` | Lists the account's payments: amount, currency, status, the card's last four digits and when each was made. |
| `chains.getCreditCosts` | `quicknode.api.chains.getCreditCosts` | `read` | Returns the API credit cost of each RPC method on a chain (a chain slug from chains.list), under the account's billing version. |
| `chains.list` | `quicknode.api.chains.list` | `read` | Lists the chains QuickNode supports with their networks (slug and name), the values endpoints.create takes as chain and network. |
| `endpoints.bulkAddTag` | `quicknode.api.endpoints.bulkAddTag` | `write` | Adds a tag (label) to several endpoints at once by id, creating the tag when it is new. Needs an admin key. |
| `endpoints.bulkRemoveTag` | `quicknode.api.endpoints.bulkRemoveTag` | `destructive` | Removes a tag (tag_id) from several endpoints at once by id. Needs an admin key. |
| `endpoints.bulkSetStatus` | `quicknode.api.endpoints.bulkSetStatus` | `destructive` | Pauses (paused) or unpauses (active) several endpoints at once by id. A paused endpoint refuses every request; unpausing opens them to their tokens again, so this is rated destructive. Needs an admin key. |
| `endpoints.create` | `quicknode.api.endpoints.create` | `destructive` | Creates an endpoint for a chain and network (from chains.list). The answer holds its URLs, which carry its auth token. |
| `endpoints.delete` | `quicknode.api.endpoints.delete` | `destructive` | Deletes an endpoint. Its URLs stop working at once, so every app that calls them fails. |
| `endpoints.deleteIpHeader` | `quicknode.api.endpoints.deleteIpHeader` | `destructive` | Removes an endpoint's client IP header, so it uses the connection's IP again. |
| `endpoints.disableMultichain` | `quicknode.api.endpoints.disableMultichain` | `write` | Turns off multichain for an endpoint: it serves only its own network again, and the other networks' URLs stop working. |
| `endpoints.enableMultichain` | `quicknode.api.endpoints.enableMultichain` | `destructive` | Turns on multichain for an endpoint, so one endpoint serves every network its chain family supports (endpoints.getUrls then lists a URL per network). Its token then works on all of them, so this is rated destructive. |
| `endpoints.get` | `quicknode.api.endpoints.get` | `destructive` | Returns an endpoint: label, chain, network, status, tags, security settings, rate limits and its HTTP and WebSocket URLs, which carry its auth token (so this read is rated destructive). |
| `endpoints.getErrorSummary` | `quicknode.api.endpoints.getErrorSummary` | `read` | Returns an endpoint's RPC and HTTP error counts for a time range; kind narrows to rpc or http, group_by[]=method splits RPC errors by method. Give from and to (ISO 8601), or last (such as 1h or 7d) instead. Pages with limit and cursor (next_cursor from the answer, with the same filters). |
| `endpoints.getLogDetails` | `quicknode.api.endpoints.getLogDetails` | `destructive` | Returns the request and response bodies (each cut at 2 KB) of one logged call to an endpoint, by request_id from endpoints.listLogs. The logged request can carry the endpoint's token, so this read is rated destructive. |
| `endpoints.getMetrics` | `quicknode.api.endpoints.getMetrics` | `read` | Returns one metric of an endpoint over a period (hour, day, week or month): method calls, response statuses, response times (with percentile), metered data or credits over time. |
| `endpoints.getUrls` | `quicknode.api.endpoints.getUrls` | `destructive` | Returns an endpoint's HTTP and WebSocket URLs (and, for a multichain endpoint, the URL of every network). The URLs carry the endpoint's auth token, so this read is rated destructive. |
| `endpoints.list` | `quicknode.api.endpoints.list` | `destructive` | Lists the account's endpoints (RPC nodes): id, label, chain, network, status, tags and their HTTP and WebSocket URLs. The URLs carry the endpoint's auth token, so this read is rated destructive. search, networks, statuses, labels, tag_ids and tag_labels filter; pages with limit and offset. |
| `endpoints.listLogs` | `quicknode.api.endpoints.listLogs` | `destructive` | Lists an endpoint's request logs between from and to (ISO 8601): time, RPC method, network, HTTP method, status, error code, request id and request URL; include_details adds error details. The request URL can carry the endpoint's token, so this read is rated destructive. Pages with limit (up to 100) and next_at. |
| `endpoints.methodRateLimits.create` | `quicknode.api.endpoints.methodRateLimits.create` | `write` | Limits how often some RPC methods can be called on an endpoint: methods, interval (second, minute or hour) and rate; limit_by_ip counts per client IP. |
| `endpoints.methodRateLimits.delete` | `quicknode.api.endpoints.methodRateLimits.delete` | `destructive` | Deletes a per-method rate limit from an endpoint. |
| `endpoints.methodRateLimits.list` | `quicknode.api.endpoints.methodRateLimits.list` | `read` | Lists an endpoint's per-method rate limits: methods, interval (second, minute or hour), rate, status and whether each counts per client IP. |
| `endpoints.methodRateLimits.update` | `quicknode.api.endpoints.methodRateLimits.update` | `write` | Changes a per-method rate limit (status, methods, rate, limit_by_ip); fields left out keep their value. |
| `endpoints.rateLimits.delete` | `quicknode.api.endpoints.rateLimits.delete` | `destructive` | Removes a rate limit you set on an endpoint (by its id from endpoints.rateLimits.get), so the plan default applies again. |
| `endpoints.rateLimits.get` | `quicknode.api.endpoints.rateLimits.get` | `read` | Returns an endpoint's rate limits (requests per second, minute and day) with the source of each: the plan default or a limit you set. |
| `endpoints.rateLimits.update` | `quicknode.api.endpoints.rateLimits.update` | `write` | Sets an endpoint's rate limits (rate_limits: rps, rpm, rpd); limits left out stay as they are. limit_by_ip applies them to each client IP. |
| `endpoints.security.createDomainMask` | `quicknode.api.endpoints.security.createDomainMask` | `destructive` | Adds a domain mask: your own domain (domain_mask) that serves the endpoint in place of its QuickNode URL. |
| `endpoints.security.createIp` | `quicknode.api.endpoints.security.createIp` | `destructive` | Adds an IP address to an endpoint's allow-list. With the list on, other IPs are refused. |
| `endpoints.security.createJwt` | `quicknode.api.endpoints.security.createJwt` | `destructive` | Adds a JWT public key (public_key, kid, name) to an endpoint: requests signed with the matching private key are let in. |
| `endpoints.security.createReferrer` | `quicknode.api.endpoints.security.createReferrer` | `destructive` | Adds a referrer (a site's domain) to an endpoint's allow-list. With the list on, browser requests from other sites are refused. |
| `endpoints.security.createRequestFilter` | `quicknode.api.endpoints.security.createRequestFilter` | `destructive` | Adds a method filter: only the listed RPC methods (method) can be called on the endpoint. |
| `endpoints.security.createToken` | `quicknode.api.endpoints.security.createToken` | `destructive` | Creates a new auth token for an endpoint and returns it with a URL that carries it; the token is a credential, so this is rated destructive. |
| `endpoints.security.deleteDomainMask` | `quicknode.api.endpoints.security.deleteDomainMask` | `destructive` | Removes a domain mask from an endpoint; requests through that domain stop working. |
| `endpoints.security.deleteIp` | `quicknode.api.endpoints.security.deleteIp` | `destructive` | Removes an IP address from an endpoint's allow-list; calls from it are refused while the list is on. |
| `endpoints.security.deleteJwt` | `quicknode.api.endpoints.security.deleteJwt` | `destructive` | Removes a JWT public key from an endpoint; requests signed with its private key are refused. |
| `endpoints.security.deleteReferrer` | `quicknode.api.endpoints.security.deleteReferrer` | `destructive` | Removes a referrer from an endpoint's allow-list. |
| `endpoints.security.deleteRequestFilter` | `quicknode.api.endpoints.security.deleteRequestFilter` | `destructive` | Deletes a method filter from an endpoint. |
| `endpoints.security.deleteToken` | `quicknode.api.endpoints.security.deleteToken` | `destructive` | Deletes an endpoint auth token. Apps that call the endpoint with it are refused from then on. |
| `endpoints.security.get` | `quicknode.api.endpoints.security.get` | `destructive` | Returns an endpoint's whole security state: its auth tokens, JWT keys, allowed IPs, referrers, domain masks, method filters and options. The tokens are credentials, so this read is rated destructive. |
| `endpoints.security.getOptions` | `quicknode.api.endpoints.security.getOptions` | `read` | Returns which security features are on for an endpoint (tokens, JWT, IP and referrer allow-lists, domain masks, method filters, CORS, HSTS and others). |
| `endpoints.security.replaceRequestFilter` | `quicknode.api.endpoints.security.replaceRequestFilter` | `destructive` | Replaces the RPC methods a method filter allows on an endpoint. |
| `endpoints.security.updateOptions` | `quicknode.api.endpoints.security.updateOptions` | `destructive` | Turns an endpoint's security features on or off (options: tokens, jwts, ips, referrers, domainMasks, cors, hsts). Turning one on can block every client that does not meet it. |
| `endpoints.setIpHeader` | `quicknode.api.endpoints.setIpHeader` | `destructive` | Sets the header (header_name) an endpoint reads the client IP from, for IP allow-lists and per-IP rate limits behind a proxy. The IP allow-list then trusts that header, so this is rated destructive. |
| `endpoints.setStatus` | `quicknode.api.endpoints.setStatus` | `destructive` | Pauses (paused) or unpauses (active) an endpoint. A paused endpoint refuses every request; unpausing opens it to its tokens again, so this is rated destructive. |
| `endpoints.tags.create` | `quicknode.api.endpoints.tags.create` | `write` | Adds a tag (label) to an endpoint, creating the account tag when it is new. |
| `endpoints.tags.delete` | `quicknode.api.endpoints.tags.delete` | `destructive` | Removes a tag from an endpoint. The account tag stays (tags.delete deletes it). |
| `endpoints.tags.list` | `quicknode.api.endpoints.tags.list` | `read` | Lists the tags on an endpoint: tag id and label. |
| `endpoints.update` | `quicknode.api.endpoints.update` | `write` | Renames an endpoint (label). |
| `ipfs.gateways.create` | `quicknode.api.ipfs.gateways.create` | `destructive` | Creates a dedicated IPFS gateway (name; isPrivate, isEnabled). A public gateway serves any CID to anyone, a private one only your pinned content. |
| `ipfs.gateways.delete` | `quicknode.api.ipfs.gateways.delete` | `destructive` | Deletes a dedicated IPFS gateway; links through its domain stop working. |
| `ipfs.gateways.get` | `quicknode.api.ipfs.gateways.get` | `read` | Returns a dedicated IPFS gateway: name, domain, whether it is private and whether it is enabled. |
| `ipfs.gateways.list` | `quicknode.api.ipfs.gateways.list` | `read` | Lists the account's dedicated IPFS gateways: name, domain, whether each is private and whether it is enabled. |
| `ipfs.gateways.update` | `quicknode.api.ipfs.gateways.update` | `destructive` | Turns a dedicated IPFS gateway on or off (isEnabled) and makes it private or public (isPrivate). |
| `ipfs.getDailyUsage` | `quicknode.api.ipfs.getDailyUsage` | `read` | Returns the account's IPFS bandwidth and storage use for today. |
| `ipfs.getUsage` | `quicknode.api.ipfs.getUsage` | `read` | Returns the account's IPFS bandwidth and storage use between startDate and endDate, per day, month or year (interval). |
| `ipfs.objects.get` | `quicknode.api.ipfs.objects.get` | `read` | Downloads the content of an object uploaded to IPFS through QuickNode, by its request id. |
| `ipfs.objects.upload` | `quicknode.api.ipfs.objects.upload` | `destructive` | Uploads a file to IPFS (Body, with Key as its name and ContentType) and pins it. Anyone with its CID can fetch it from any IPFS gateway, so this is rated destructive. |
| `ipfs.pins.create` | `quicknode.api.ipfs.pins.create` | `destructive` | Pins an existing CID (with a name, optional origins and meta), so QuickNode keeps a copy on IPFS. Anyone with the CID can fetch it from any IPFS gateway, so this is rated destructive. |
| `ipfs.pins.delete` | `quicknode.api.ipfs.pins.delete` | `destructive` | Unpins an IPFS object: QuickNode stops keeping its copy. |
| `ipfs.pins.get` | `quicknode.api.ipfs.pins.get` | `read` | Returns a pinned IPFS object: CID, name, content type, size, origins, pin status and metadata. |
| `ipfs.pins.list` | `quicknode.api.ipfs.pins.list` | `read` | Lists the account's pinned IPFS objects: request id, CID, name, status and size; pages with pageNumber and perPage. |
| `ipfs.pins.update` | `quicknode.api.ipfs.pins.update` | `destructive` | Changes a pinned object's CID, name, origins or metadata. The new CID is served by every IPFS gateway, so this is rated destructive. |
| `kv.lists.addItem` | `quicknode.api.kv.lists.addItem` | `write` | Adds an item to a Key-Value Store list. |
| `kv.lists.contains` | `quicknode.api.kv.lists.contains` | `read` | Returns whether a Key-Value Store list holds an item. |
| `kv.lists.create` | `quicknode.api.kv.lists.create` | `write` | Creates a Key-Value Store list (key) with its first items. |
| `kv.lists.delete` | `quicknode.api.kv.lists.delete` | `destructive` | Deletes a Key-Value Store list and its items. Webhooks and Streams filters that read it get nothing. |
| `kv.lists.get` | `quicknode.api.kv.lists.get` | `read` | Returns the items of a Key-Value Store list. |
| `kv.lists.list` | `quicknode.api.kv.lists.list` | `read` | Lists the account's Key-Value Store lists (their keys). Webhook templates can watch a list's items (walletsListName). |
| `kv.lists.removeItem` | `quicknode.api.kv.lists.removeItem` | `destructive` | Removes an item from a Key-Value Store list. |
| `kv.lists.update` | `quicknode.api.kv.lists.update` | `write` | Adds items (addItems) to a Key-Value Store list and removes others (removeItems) in one call. |
| `kv.values.bulkUpdate` | `quicknode.api.kv.values.bulkUpdate` | `destructive` | Sets several Key-Value Store values (addValues) and deletes others (deleteValues) in one call. |
| `kv.values.create` | `quicknode.api.kv.values.create` | `write` | Creates or replaces a Key-Value Store value (key, value). |
| `kv.values.delete` | `quicknode.api.kv.values.delete` | `destructive` | Deletes a Key-Value Store value. |
| `kv.values.get` | `quicknode.api.kv.values.get` | `read` | Returns the Key-Value Store value of a key. |
| `kv.values.list` | `quicknode.api.kv.values.list` | `read` | Lists the account's Key-Value Store values (key and value); pages with limit and cursor. |
| `metrics.get` | `quicknode.api.metrics.get` | `read` | Returns one metric across all endpoints of the account over a period (hour, day, week or month): method calls, metered data or credits over time, and others the metric field lists. |
| `metrics.getErrorSummary` | `quicknode.api.metrics.getErrorSummary` | `read` | Returns the account's RPC and HTTP error counts for a time range; kind narrows to rpc or http, group_by[]=method splits RPC errors by method. Give from and to (ISO 8601), or last (such as 1h or 7d) instead. Pages with limit and cursor (next_cursor from the answer, with the same filters). |
| `metrics.getTrafficSummary` | `quicknode.api.metrics.getTrafficSummary` | `read` | Returns the account's successful requests, transferred bytes, credits and distinct active methods for a time range, optionally grouped. Give from and to (ISO 8601), or last (such as 1h or 7d) instead. Pages with limit and cursor (next_cursor from the answer, with the same filters). |
| `sql.getSchema` | `quicknode.api.sql.getSchema` | `read` | Returns the tables of a SQL Explorer dataset (clusterId) with their columns, types and sort keys, to write sql.query queries against. |
| `sql.query` | `quicknode.api.sql.query` | `read` | Runs a SQL query (ClickHouse SQL) on an indexed blockchain dataset (clusterId, such as hyperliquid-core-mainnet) and returns the rows with column types and stats, at most 1,000 rows per request: page with LIMIT and OFFSET. Needs a paid plan (the free trial answers 403). |
| `streams.activate` | `quicknode.api.streams.activate` | `destructive` | Resumes a paused Stream: it delivers again from where it stopped, using API credits per block. |
| `streams.create` | `quicknode.api.streams.create` | `destructive` | Creates a Stream: blockchain data (network, dataset, optional filter_function, block range) delivered to a destination (webhook, s3, azure or postgres). A webhook destination is signed with the account's stored webhook secret, which the plugin adds as its security_token. |
| `streams.delete` | `quicknode.api.streams.delete` | `destructive` | Deletes a Stream; its deliveries stop. |
| `streams.deleteAll` | `quicknode.api.streams.deleteAll` | `destructive` | Deletes every Stream of the account; all their deliveries stop. |
| `streams.get` | `quicknode.api.streams.get` | `destructive` | Returns a Stream: network, dataset, filter function, block range, destination and its settings, reorg handling and current position. Destination settings carry the signing token (and any S3, Azure or Postgres credentials), so this read is rated destructive. |
| `streams.getEnabledCount` | `quicknode.api.streams.getEnabledCount` | `read` | Returns how many of the account's Streams are active. |
| `streams.list` | `quicknode.api.streams.list` | `destructive` | Lists the account's Streams: name, network, dataset, status, destination and its settings, block range and current position. Destination settings carry the signing token (and any S3, Azure or Postgres credentials), so this read is rated destructive. Pages with limit and offset; external_id finds one stream. |
| `streams.pause` | `quicknode.api.streams.pause` | `write` | Pauses a Stream; it keeps its settings and position, and activate resumes it. |
| `streams.testFilter` | `quicknode.api.streams.testFilter` | `read` | Runs a filter function (base64 JavaScript) on one block of a network and dataset and returns its output, without touching any Stream. |
| `streams.update` | `quicknode.api.streams.update` | `destructive` | Changes a Stream's name, filter, destination and its settings, extra destinations, batch size, reorg handling, distance from the tip or notification email. Webhook destinations are signed with the account's stored webhook secret. |
| `tags.delete` | `quicknode.api.tags.delete` | `destructive` | Deletes an account tag. It must be removed from every endpoint first. Needs an admin key. |
| `tags.list` | `quicknode.api.tags.list` | `read` | Lists the account's tags, with the ones no endpoint uses. Needs a Build plan or higher. |
| `tags.update` | `quicknode.api.tags.update` | `write` | Renames an account tag (label); every endpoint that has it shows the new name. Needs an admin key. |
| `teams.create` | `quicknode.api.teams.create` | `write` | Creates a team (name). Needs an API key that is not assigned to a team. |
| `teams.delete` | `quicknode.api.teams.delete` | `destructive` | Deletes a team. It must have no members first. |
| `teams.get` | `quicknode.api.teams.get` | `read` | Returns a team: name, member count, default role, its members (name, email, role, status) and pending invitations. |
| `teams.inviteMember` | `quicknode.api.teams.inviteMember` | `destructive` | Invites someone to a team by email (with full_name and role). QuickNode emails them an invitation. |
| `teams.list` | `quicknode.api.teams.list` | `read` | Lists the teams the API key can see (a key assigned to a team sees only its own): id, name and member count. |
| `teams.listEndpoints` | `quicknode.api.teams.listEndpoints` | `read` | Lists the endpoints a team can see. |
| `teams.listKvLists` | `quicknode.api.teams.listKvLists` | `read` | Lists the Key-Value Store lists a team can see. |
| `teams.listKvValues` | `quicknode.api.teams.listKvValues` | `read` | Lists the Key-Value Store values a team can see. |
| `teams.listStreams` | `quicknode.api.teams.listStreams` | `read` | Lists the Streams a team can see. |
| `teams.listWebhooks` | `quicknode.api.teams.listWebhooks` | `read` | Lists the Webhooks a team can see. |
| `teams.removeMember` | `quicknode.api.teams.removeMember` | `destructive` | Removes a member from a team; they lose access to what the team can see. |
| `teams.resendInvite` | `quicknode.api.teams.resendInvite` | `destructive` | Emails a pending team member their invitation again. |
| `teams.setEndpoints` | `quicknode.api.teams.setEndpoints` | `destructive` | Gives a team access to endpoints, or takes it away (endpoint_ids). |
| `teams.setKvLists` | `quicknode.api.teams.setKvLists` | `destructive` | Replaces the full list of Key-Value Store lists a team can see (keys). |
| `teams.setKvValues` | `quicknode.api.teams.setKvValues` | `destructive` | Replaces the full list of Key-Value Store values a team can see (keys). |
| `teams.setStreams` | `quicknode.api.teams.setStreams` | `destructive` | Replaces the full list of Streams a team can see (stream_ids); Streams left out lose the team's access. |
| `teams.setWebhooks` | `quicknode.api.teams.setWebhooks` | `destructive` | Replaces the full list of Webhooks a team can see (webhook_ids); Webhooks left out lose the team's access. |
| `toolingAccess.createToken` | `quicknode.api.toolingAccess.createToken` | `destructive` | Mints a short-lived ES256 JWT that authenticates data-plane RPC calls. The token is a credential, so this is rated destructive. Tooling Access must be on. |
| `toolingAccess.get` | `quicknode.api.toolingAccess.get` | `read` | Returns whether Tooling Access is on for the account (it lets toolingAccess.createToken mint JWTs for data-plane calls). |
| `toolingAccess.update` | `quicknode.api.toolingAccess.update` | `destructive` | Turns Tooling Access on (enabled: true) or off for the account. Off, the tokens it minted stop working. Needs an admin key. |
| `transactions.get` | `quicknode.api.transactions.get` | `read` | Returns whether QuickNode recorded a submission of one transaction (by network and hash), with its state and submission attempts; include_payloads adds the request and response bodies. |
| `transactions.list` | `quicknode.api.transactions.list` | `read` | Lists the transactions the account submitted through its endpoints in a time range (network, hash, first and last submission time, state); network narrows it. Give from and to (ISO 8601), or last (such as 1h or 7d) instead. Pages with limit and cursor (next_cursor from the answer, with the same filters). |
| `usage.getCreditsSummary` | `quicknode.api.usage.getCreditsSummary` | `read` | Returns the account's total API credits used in a time range. Give from and to (ISO 8601), or last (such as 1h or 7d) instead. |
| `usage.getRpc` | `quicknode.api.usage.getRpc` | `read` | Returns the account's RPC usage (credits used and remaining, limit, overages) between start_time and end_time (Unix seconds, up to 32 days per request). |
| `usage.getRpcByChain` | `quicknode.api.usage.getRpcByChain` | `read` | Returns the account's RPC credit usage per chain between start_time and end_time (Unix seconds, up to 32 days per request). |
| `usage.getRpcByEndpoint` | `quicknode.api.usage.getRpcByEndpoint` | `read` | Returns the account's RPC credit usage per endpoint between start_time and end_time (Unix seconds, up to 32 days per request). |
| `usage.getRpcByMethod` | `quicknode.api.usage.getRpcByMethod` | `read` | Returns the account's RPC credit usage per method between start_time and end_time (Unix seconds, up to 32 days per request). |
| `usage.getRpcByTag` | `quicknode.api.usage.getRpcByTag` | `read` | Returns the account's RPC credit usage per endpoint tag, with an untagged bucket, between start_time and end_time (Unix seconds, up to 32 days per request). |
| `usage.getRpcSummary` | `quicknode.api.usage.getRpcSummary` | `read` | Returns the account's RPC requests, transferred bytes and credits in a time range, optionally grouped. Give from and to (ISO 8601), or last (such as 1h or 7d) instead. Pages with limit and cursor (next_cursor from the answer, with the same filters). |
| `usage.getStreamsSummary` | `quicknode.api.usage.getStreamsSummary` | `read` | Returns the blocks, transferred bytes and block credits of the account's Streams in a time range, optionally grouped. Give from and to (ISO 8601), or last (such as 1h or 7d) instead. Pages with limit and cursor (next_cursor from the answer, with the same filters). |
| `usage.getWebhooksSummary` | `quicknode.api.usage.getWebhooksSummary` | `read` | Returns the deliveries and credits of the account's Webhooks in a time range, optionally grouped. Give from and to (ISO 8601), or last (such as 1h or 7d) instead. Pages with limit and cursor (next_cursor from the answer, with the same filters). |
| `webhooks.activate` | `quicknode.api.webhooks.activate` | `destructive` | Activates a Webhook: startFrom last resumes where it stopped, latest starts at the chain tip. Each delivered payload uses 30 API credits. |
| `webhooks.createFromTemplate` | `quicknode.api.webhooks.createFromTemplate` | `destructive` | Creates a Webhook from a template (evmWalletFilter, evmContractEvents, solanaWalletFilter and others) on a network, posting matches to destination_attributes.url. It starts active. Wallet templates also create a Key-Value Store list for the wallets (wh_<id>_wallets). Deliveries are signed with the account's stored webhook secret, which the plugin sends as its security_token. |
| `webhooks.delete` | `quicknode.api.webhooks.delete` | `destructive` | Deletes a Webhook; its deliveries stop. A Webhook made from a wallet template keeps the Key-Value Store list QuickNode made for its wallets (wh_<id>_wallets): remove it with kv.lists.delete. |
| `webhooks.deleteAll` | `quicknode.api.webhooks.deleteAll` | `destructive` | Deletes every Webhook of the account; all their deliveries stop. |
| `webhooks.get` | `quicknode.api.webhooks.get` | `destructive` | Returns a Webhook: name, network, template and its settings, status and destination (its URL and signing token, so this read is rated destructive). |
| `webhooks.getEnabledCount` | `quicknode.api.webhooks.getEnabledCount` | `read` | Returns how many of the account's Webhooks are active. |
| `webhooks.list` | `quicknode.api.webhooks.list` | `destructive` | Lists the account's Webhooks: name, network, template, status and destination (its URL and signing token, so this read is rated destructive). Pages with limit and offset. |
| `webhooks.pause` | `quicknode.api.webhooks.pause` | `write` | Pauses a Webhook; it keeps its settings, and activate resumes it. |
| `webhooks.update` | `quicknode.api.webhooks.update` | `destructive` | Changes a Webhook's name, filter function, notification email or destination (URL, compression). Deliveries stay signed with the account's stored webhook secret. |
| `webhooks.updateTemplate` | `quicknode.api.webhooks.updateTemplate` | `destructive` | Changes a template Webhook's settings (templateArgs: wallets, contracts, event hashes, ABI or a list name), name, notification email or destination. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/quicknode

## License

Apache-2.0
