// Generated from QuickNode's OpenAPI spec (https://www.quicknode.com/docs/admin-api (openapi-admin-api.json, openapi-ipfs.json, Streams, Webhooks, Key-Value Store and SQL Explorer REST pages, 2026-12-08),
// fetched 2026-12-08); quicknode-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type QuickNodeJsonValue =
	| null
	| boolean
	| number
	| string
	| QuickNodeJsonValue[]
	| { [key: string]: QuickNodeJsonValue | undefined };

export const QUICKNODE_OPERATION_IDS = [
	'account.get',
	'activityLogs.get',
	'activityLogs.list',
	'activityLogs.listFilters',
	'billing.listInvoices',
	'billing.listPayments',
	'chains.getCreditCosts',
	'chains.list',
	'endpoints.bulkAddTag',
	'endpoints.bulkRemoveTag',
	'endpoints.bulkSetStatus',
	'endpoints.create',
	'endpoints.delete',
	'endpoints.deleteIpHeader',
	'endpoints.disableMultichain',
	'endpoints.enableMultichain',
	'endpoints.get',
	'endpoints.getErrorSummary',
	'endpoints.getLogDetails',
	'endpoints.getMetrics',
	'endpoints.getUrls',
	'endpoints.list',
	'endpoints.listLogs',
	'endpoints.methodRateLimits.create',
	'endpoints.methodRateLimits.delete',
	'endpoints.methodRateLimits.list',
	'endpoints.methodRateLimits.update',
	'endpoints.rateLimits.delete',
	'endpoints.rateLimits.get',
	'endpoints.rateLimits.update',
	'endpoints.security.createDomainMask',
	'endpoints.security.createIp',
	'endpoints.security.createJwt',
	'endpoints.security.createReferrer',
	'endpoints.security.createRequestFilter',
	'endpoints.security.createToken',
	'endpoints.security.deleteDomainMask',
	'endpoints.security.deleteIp',
	'endpoints.security.deleteJwt',
	'endpoints.security.deleteReferrer',
	'endpoints.security.deleteRequestFilter',
	'endpoints.security.deleteToken',
	'endpoints.security.get',
	'endpoints.security.getOptions',
	'endpoints.security.replaceRequestFilter',
	'endpoints.security.updateOptions',
	'endpoints.setIpHeader',
	'endpoints.setStatus',
	'endpoints.tags.create',
	'endpoints.tags.delete',
	'endpoints.tags.list',
	'endpoints.update',
	'ipfs.gateways.create',
	'ipfs.gateways.delete',
	'ipfs.gateways.get',
	'ipfs.gateways.list',
	'ipfs.gateways.update',
	'ipfs.getDailyUsage',
	'ipfs.getUsage',
	'ipfs.objects.get',
	'ipfs.objects.upload',
	'ipfs.pins.create',
	'ipfs.pins.delete',
	'ipfs.pins.get',
	'ipfs.pins.list',
	'ipfs.pins.update',
	'kv.lists.addItem',
	'kv.lists.contains',
	'kv.lists.create',
	'kv.lists.delete',
	'kv.lists.get',
	'kv.lists.list',
	'kv.lists.removeItem',
	'kv.lists.update',
	'kv.values.bulkUpdate',
	'kv.values.create',
	'kv.values.delete',
	'kv.values.get',
	'kv.values.list',
	'metrics.get',
	'metrics.getErrorSummary',
	'metrics.getTrafficSummary',
	'sql.getSchema',
	'sql.query',
	'streams.activate',
	'streams.create',
	'streams.delete',
	'streams.deleteAll',
	'streams.get',
	'streams.getEnabledCount',
	'streams.list',
	'streams.pause',
	'streams.testFilter',
	'streams.update',
	'tags.delete',
	'tags.list',
	'tags.update',
	'teams.create',
	'teams.delete',
	'teams.get',
	'teams.inviteMember',
	'teams.list',
	'teams.listEndpoints',
	'teams.listKvLists',
	'teams.listKvValues',
	'teams.listStreams',
	'teams.listWebhooks',
	'teams.removeMember',
	'teams.resendInvite',
	'teams.setEndpoints',
	'teams.setKvLists',
	'teams.setKvValues',
	'teams.setStreams',
	'teams.setWebhooks',
	'toolingAccess.createToken',
	'toolingAccess.get',
	'toolingAccess.update',
	'transactions.get',
	'transactions.list',
	'usage.getCreditsSummary',
	'usage.getRpc',
	'usage.getRpcByChain',
	'usage.getRpcByEndpoint',
	'usage.getRpcByMethod',
	'usage.getRpcByTag',
	'usage.getRpcSummary',
	'usage.getStreamsSummary',
	'usage.getWebhooksSummary',
	'webhooks.activate',
	'webhooks.createFromTemplate',
	'webhooks.delete',
	'webhooks.deleteAll',
	'webhooks.get',
	'webhooks.getEnabledCount',
	'webhooks.list',
	'webhooks.pause',
	'webhooks.update',
	'webhooks.updateTemplate',
] as const;

export type QuickNodeOperationId = (typeof QUICKNODE_OPERATION_IDS)[number];

export type QuickNodeOperationInputs = {
	'account.get': Record<string, never>;
	'activityLogs.get': {
		/** The UUID of the activity log entry. Get an id from the list activity log entries response. The ID is not case-sensitive. Returns 404 if the ID is not in your account's log. */
		id: string;
	};
	'activityLogs.list': {
		/** Search entry descriptions, endpoint subdomains, and team names. Case-insensitive. */
		q?: string;
		/** Only entries made by this user or API key. Use an id from /v0/activity_logs/filters. */
		actor?: string;
		/** Only entries about this kind of thing: endpoint, team, member, role, billing, add_on, or api_key. */
		type?: string;
		/** Only entries about this endpoint, by endpoint ID. */
		endpoint_id?: string;
		/** Only entries at or after this time. ISO 8601 date or date-time. */
		from?: string;
		/** Only entries at or before this time. ISO 8601 date or date-time. */
		to?: string;
		/** Page size. Defaults to 20, maximum 100; larger values return 100. */
		limit?: number;
		/** Number of entries to skip. Defaults to 0. */
		offset?: number;
	};
	'activityLogs.listFilters': Record<string, never>;
	'billing.listInvoices': Record<string, never>;
	'billing.listPayments': Record<string, never>;
	'chains.getCreditCosts': {
		/** The chain slug from the GET /v0/chains response */
		chain: string;
	};
	'chains.list': Record<string, never>;
	'endpoints.bulkAddTag': {
		/** An array of endpoint IDs to tag */
		ids: Array<QuickNodeJsonValue>;
		/** The tag label to add to the endpoints */
		label: string;
	};
	'endpoints.bulkRemoveTag': {
		/** An array of endpoint IDs to remove the tag from */
		ids: Array<QuickNodeJsonValue>;
		/** The ID of the tag to remove from the endpoints */
		tag_id: number;
	};
	'endpoints.bulkSetStatus': {
		/** An array of endpoint IDs to update */
		ids: Array<QuickNodeJsonValue>;
		/** The status to apply. Accepted values: active, paused */
		status: 'active' | 'paused';
	};
	'endpoints.create': {
		/** The chain name for which the endpoint is to be created */
		chain: string;
		/** The chain network for which the endpoint is to be created */
		network: string;
	};
	'endpoints.delete': {
		/** The unique identifier for the specific endpoint that you want to delete */
		id: string;
	};
	'endpoints.deleteIpHeader': {
		/** The unique identifier of the endpoint */
		id: string;
	};
	'endpoints.disableMultichain': {
		/** The unique identifier of the endpoint */
		id: string;
	};
	'endpoints.enableMultichain': {
		/** The unique identifier of the endpoint */
		id: string;
	};
	'endpoints.get': {
		/** The unique identifier for the specific endpoint */
		id: string;
	};
	'endpoints.getErrorSummary': {
		/** Numeric Admin API endpoint ID returned by GET /v0/endpoints. Do not use an endpoint UUID from a transaction record. */
		id: string;
		/** ISO 8601 start time. Required together with to when last is omitted. */
		from?: string;
		/** ISO 8601 end time. Required together with from when last is omitted. */
		to?: string;
		/** Relative time window instead of from and to; for example, 1h for the last hour. */
		last?: string;
		/** Repeat this query parameter for grouping dimensions: method. Method grouping requires kind=rpc. */
		'group_by[]'?: Array<QuickNodeJsonValue>;
		/** Filter errors to rpc or http. Omit to include both. Use rpc when grouping by method. */
		kind?: string;
		/** Positive maximum number of results per page; for example, 2. */
		limit?: number;
		/** Opaque next_cursor from the previous response. Keep the same time range, filters, grouping, and limit when requesting subsequent pages. */
		cursor?: string;
	};
	'endpoints.getLogDetails': {
		/** The unique identifier of the endpoint. You can find this ID in the URL when viewing an endpoint in the Quicknode dashboard (e.g., https://dashboard.quicknode.com/endpoints/12345 — here, '12345' is the endpoint ID) */
		id: string;
		/** The UUID of the log entry */
		request_id: string;
	};
	'endpoints.getMetrics': {
		/** The unique identifier for the specific endpoint */
		id: string;
		/** Specifies the time period for which the data is to be retrieved. Valid values includes - hour, day, week or month */
		period: 'hour' | 'day' | 'week' | 'month';
		/** Specifies the type of metric to retrieve. Valid values includes - method_calls_over_time, response_status_over_time, method_call_breakdown, response_status_breakdown or method_response_time_max */
		metric:
			| 'method_calls_over_time'
			| 'response_status_over_time'
			| 'method_call_breakdown'
			| 'response_status_breakdown'
			| 'method_response_time_max';
		/** Required when metric is method_response_time_max. Selects the response time percentile to return. For example, 95 returns the response time at or below which 95% of observed RPC responses completed. Accepted values: integers from 1 to 100, such as 50, 95, or 99 */
		percentile?: number;
	};
	'endpoints.getUrls': {
		/** The unique identifier for the specific endpoint */
		id: string;
	};
	'endpoints.list': {
		/** Specifies the maximum number of endpoints to retrieve in the response. The default value is set to 20 */
		limit?: number;
		/** Specifies the number of endpoints to skip before starting to retrieve the list */
		offset?: number;
		/** Search endpoints by subdomain or label */
		search?: string;
		/** Sort field. Accepted values: name, status, network, label, tags, usage, created_at. Default value: created_at */
		sort_by?: string;
		/** Sort direction. Accepted values: asc, desc. Default value: ASC */
		sort_direction?: string;
		/** Filter by network name(s) */
		networks?: Array<QuickNodeJsonValue>;
		/** Filter by endpoint status. Accepted values: active, paused */
		statuses?: Array<QuickNodeJsonValue>;
		/** Filter by endpoint label(s) */
		labels?: Array<QuickNodeJsonValue>;
		/** Filter for dedicated endpoints only */
		dedicated?: boolean;
		/** Filter for flat rate endpoints only */
		is_flat_rate?: boolean;
		/** Filter endpoints by tag IDs. Can be a single integer or an array of integers. Optional. Cannot be used together with tag_labels */
		tag_ids?: number | Array<QuickNodeJsonValue>;
		/** Filter endpoints by tag labels. Can be a single string or an array of strings. Optional. Cannot be used together with tag_ids */
		tag_labels?: string | Array<QuickNodeJsonValue>;
	};
	'endpoints.listLogs': {
		/** The unique identifier of the endpoint. You can find this ID in the URL when viewing an endpoint in the Quicknode dashboard (e.g., https://dashboard.quicknode.com/endpoints/12345 — here, '12345' is the endpoint ID) */
		id: string;
		/** The start timestamp encoded in ISO8601 format */
		from: string;
		/** The end timestamp encoded in ISO8601 format */
		to: string;
		/** Number of logs (1-100, default: 20) */
		limit?: number;
		/** Includes request/response details. The default value is set to be false */
		include_details?: boolean;
		/** Pagination token from previous response */
		next_at?: string;
	};
	'endpoints.methodRateLimits.create': {
		/** The unique identifier for the specific endpoint */
		id: string;
		/** Specifies the time interval for the rate limit; valid values include second, minute or hour */
		interval: string;
		/** An array of method names to which the rate limiter applies */
		methods: Array<QuickNodeJsonValue>;
		/** Specifies the maximum number of requests allowed for the specified methods within the defined interval */
		rate: number;
		/** Set to true to apply the rate separately to each client IP. Set to false or omit this field to apply the rate to the endpoint as a whole (the existing behavior). */
		limit_by_ip?: boolean;
	};
	'endpoints.methodRateLimits.delete': {
		/** The unique identifier for the specific endpoint */
		id: string;
		/** The unique identifier for the rate limiter */
		method_rate_limit_id: string;
	};
	'endpoints.methodRateLimits.list': {
		/** The unique identifier for the specific endpoint */
		id: string;
	};
	'endpoints.methodRateLimits.update': {
		/** The unique identifier for the specific endpoint */
		id: string;
		/** The unique identifier for the rate limiter */
		method_rate_limit_id: string;
		/** The current status of the rate limiter; valid values include enabled or disabled */
		status?: 'enabled' | 'disabled';
		/** An array of method names to which the rate limiter applies */
		methods?: Array<QuickNodeJsonValue>;
		/** Specifies the maximum number of requests allowed for the specified methods within the defined interval */
		rate?: number;
		/** Set to true to apply the rate separately to each client IP, or false to apply it to the endpoint as a whole. Omit this field to keep the current setting. This can be the only field in the request. */
		limit_by_ip?: boolean;
	};
	'endpoints.rateLimits.delete': {
		/** The unique identifier for the specific endpoint */
		id: string;
		/** The unique identifier for the user-set endpoint rate limit override */
		override_id: string;
	};
	'endpoints.rateLimits.get': {
		/** The unique identifier for the specific endpoint */
		id: string;
	};
	'endpoints.rateLimits.update': {
		/** The unique identifier for the specific endpoint */
		id: string;
		/** Contains the rate limit configurations that you want to update. Required unless limit_by_ip is present */
		rate_limits?: {
			/** Specifies the maximum number of requests allowed per second */
			rps?: number;
			/** Specifies the maximum number of requests allowed per day */
			rpd?: number;
			/** Specifies the maximum number of requests allowed per minute */
			rpm?: number;
		};
		/** Set to true to apply the endpoint rate limits to each client IP address, or false to apply them to the endpoint as a whole. Omit to keep the current setting */
		limit_by_ip?: boolean;
	};
	'endpoints.security.createDomainMask': {
		/** The unique identifier for the specific endpoint */
		id: string;
		/** The domain mask that you will use to mask your endpoint */
		domain_mask: string;
	};
	'endpoints.security.createIp': {
		/** The unique identifier for the specific endpoint */
		id: string;
		/** The specific IP address that is allowed to access the API endpoint. Only requests originating from this IP address will be permitted */
		ip: string;
	};
	'endpoints.security.createJwt': {
		/** The unique identifier for the specific endpoint */
		id: string;
		/** The public key used to verify the JWT token */
		public_key?: string;
		/** The key identifier (KID) associated with the public key */
		kid?: string;
		/** A human-readable name for the JWT configuration */
		name?: string;
	};
	'endpoints.security.createReferrer': {
		/** The unique identifier for the specific endpoint */
		id: string;
		/** The URL or domain that is allowed to access the specific API endpoint. Only requests coming from this referrer will be permitted */
		referrer: string;
	};
	'endpoints.security.createRequestFilter': {
		/** The unique identifier of the endpoint */
		id: string;
		/** An array of method names to whitelist */
		method?: Array<QuickNodeJsonValue>;
	};
	'endpoints.security.createToken': {
		/** The unique identifier for the specific endpoint */
		id: string;
	};
	'endpoints.security.deleteDomainMask': {
		/** The unique identifier for the specific endpoint */
		id: string;
		/** The specific domain mask ID that needs to be deleted */
		domain_mask_id: string;
	};
	'endpoints.security.deleteIp': {
		/** The unique identifier for the specific endpoint */
		id: string;
		/** The unique identifier of the endpoint IP entry that needs to be deleted */
		ip_id: string;
	};
	'endpoints.security.deleteJwt': {
		/** The unique identifier for the specific endpoint */
		id: string;
		/** A unique identifier for the JWT which needs to be deleted */
		jwt_id: string;
	};
	'endpoints.security.deleteReferrer': {
		/** The unique identifier for the specific endpoint */
		id: string;
		/** The referrer_id which needs to be deleted */
		referrer_id: string;
	};
	'endpoints.security.deleteRequestFilter': {
		/** The unique identifier of the endpoint */
		id: string;
		/** The unique identifier of the request filter to delete */
		request_filter_id: string;
	};
	'endpoints.security.deleteToken': {
		/** The unique identifier for the specific endpoint */
		id: string;
		/** The specific token id that needs to be deleted */
		token_id: string;
	};
	'endpoints.security.get': {
		/** The unique identifier of the endpoint */
		id: string;
	};
	'endpoints.security.getOptions': {
		/** The unique identifier for the specific endpoint */
		id: string;
	};
	'endpoints.security.replaceRequestFilter': {
		/** The unique identifier of the endpoint */
		id: string;
		/** The unique identifier of the request filter to update */
		request_filter_id: string;
		/** An array of method names to whitelist */
		method?: Array<QuickNodeJsonValue>;
	};
	'endpoints.security.updateOptions': {
		/** The unique identifier for the specific endpoint */
		id: string;
		/** The options object which contains the following fields: */
		options?: {
			/** Controls the token-based authentication mechanism. Possible values includes 'enabled' or 'disabled' */
			tokens?: string;
			/** The URL or domain that is allowed to access the specific API endpoint. Possible values includes 'enabled' or 'disabled' */
			referrers?: string;
			/** Configures JSON Web Tokens (JWTs) for secure authentication and authorization. Possible values includes 'enabled' or 'disabled' */
			jwts?: string;
			/** Specifies IP address-based restrictions or permissions. Possible values includes 'enabled' or 'disabled' */
			ips?: string;
			/** Configures the masking or restriction of specific domains. Possible values includes 'enabled' or 'disabled' */
			domainMasks?: string;
			/** The HTTP Strict Transport Security (HSTS). Possible values includes 'enabled' or 'disabled' */
			hsts?: string;
			/** Configures Cross-Origin Resource Sharing (CORS) policies to control how resources can be accessed by external domains. Possible values includes 'enabled' or 'disabled' */
			cors?: string;
		};
	};
	'endpoints.setIpHeader': {
		/** The unique identifier of the endpoint */
		id: string;
		/** The name of the IP custom header */
		header_name: string;
	};
	'endpoints.setStatus': {
		/** The unique identifier of the endpoint to be updated */
		id: string;
		/** The new status to apply to the endpoint. Accepted values are 'active' and 'paused' */
		status: 'active' | 'paused';
	};
	'endpoints.tags.create': {
		/** The unique identifier for the specific endpoint */
		id: string;
		/** The label/name for the new tag */
		label: string;
	};
	'endpoints.tags.delete': {
		/** The unique identifier of the endpoint */
		id: string;
		/** The unique identifier of the tag to remove */
		tag_id: string;
	};
	'endpoints.tags.list': {
		/** The unique identifier for the specific endpoint */
		id: string;
	};
	'endpoints.update': {
		/** The unique identifier for the specific endpoint */
		id: string;
		/** A descriptive label for the endpoint which you need to update to */
		label: string;
	};
	'ipfs.gateways.create': {
		/** The name of the gateway */
		name: string;
		/** A boolean value that indicates whether the new dedicated gateway is private or not. If set to true, the gateway is private and not publicly accessible. If set to false, the gateway is public and can be accessed by authorized users */
		isPrivate?: boolean;
		/** A boolean value that indicates whether the new dedicated gateway is enabled or not. If set to true, it means the gateway is currently enabled and operational. If set to false, it means the gateway is disabled and not functioning */
		isEnabled?: boolean;
	};
	'ipfs.gateways.delete': {
		/** The name of the Gateway to be deleted */
		gatewayName: string;
	};
	'ipfs.gateways.get': {
		/** The name of the gateway */
		gatewayName: string;
	};
	'ipfs.gateways.list': Record<string, never>;
	'ipfs.gateways.update': {
		/** the name of the gateway to be updated */
		gatewayName: string;
		/** A boolean value indicating whether the gateway should be enabled or disabled */
		isEnabled: boolean;
		/** A boolean value indicating whether the gateway should be set as private or public */
		isPrivate: boolean;
	};
	'ipfs.getDailyUsage': Record<string, never>;
	'ipfs.getUsage': {
		/** Represents the start date of the time interval for which usage data is requested, as a date (YYYY-MM-DD). */
		startDate: string;
		/** Represents the end date of the time interval for which usage data is requested, as a date (YYYY-MM-DD). */
		endDate: string;
		/** Specifies the interval between data points in the usage data. It can be day, month or year */
		interval: 'day' | 'month' | 'year';
	};
	'ipfs.objects.get': {
		/** Represents the ID of the request, which can be obtained from querying all pinned object by using 'Get All PinnedObjects' method */
		requestId: string;
	};
	'ipfs.objects.upload': {
		/** Indicates that the content of the file is being sent as the request body */
		Body: FileInput;
		/** The key or name under which the object will be stored */
		Key: string;
		/** Indicates the content type of the object being uploaded. Possible values include application/pdf, audio/mpeg, image/jpeg, image/png, or text/plain */
		ContentType: string;
	};
	'ipfs.pins.create': {
		/** Represents the CID (Content Identifier) that identifies the content to be pinned */
		cid: string;
		/** Specifies the name associated with the pinned object. The length should be less than or equal to 255 characters */
		name: string;
		/** A list of multi-addresses representing the origins of the pinned object */
		origins?: Array<QuickNodeJsonValue>;
		/** Contains details about the meta information of the pinned object */
		meta?: {
			/** Represents a test-related detail about the pinned object */
			test?: string;
			/** Contains additional details about the pinned object */
			morevalue?: {
				/** Describes the location associated with the pinned object */
				location?: string;
			};
		};
	};
	'ipfs.pins.delete': {
		/** Represents the ID of the pinned object, which can be obtained from querying all pinned object by using 'Get All PinnedObjects' method */
		requestId: string;
	};
	'ipfs.pins.get': {
		/** Represents the ID of the request associated with the pinned object, which can be obtained from querying all pinned object by using 'Get All PinnedObjects' method */
		requestId: string;
	};
	'ipfs.pins.list': {
		/** The page number of results that were returned with this response */
		pageNumber?: number;
		/** The maximum amount of objects to return on each page */
		perPage?: number;
	};
	'ipfs.pins.update': {
		/** Represents the ID of the request associated with the pinned object that needs to be updated, which can be obtained from querying all pinned object by using 'Get All PinnedObjects' method */
		requestId: string;
		/** Represents the Content Identifier (CID) that identifies the pinned object */
		cid: string;
		/** Specifies the new name associated with the pinned object. The length of the name should be less than or equal to 255 characters */
		name: string;
		/** A list of multi-addresses representing the origins of the pinned object */
		origins?: Array<QuickNodeJsonValue>;
		/** Contains details about the updated metadata of the pinned object */
		meta?: {
			/** Represents a test-related detail about the pinned object */
			test?: string;
			/** Contains additional details about the pinned object */
			morevalue?: {
				/** Describes the updated location associated with the pinned object */
				location?: string;
			};
		};
	};
	'kv.lists.addItem': {
		/** The unique key associated with the list */
		key: string;
		/** The item to add to the list */
		item: string;
	};
	'kv.lists.contains': {
		/** The unique key associated with the list */
		key: string;
		/** The item to check for in the list */
		item: string;
	};
	'kv.lists.create': {
		/** The unique identifier for the list */
		key: string;
		/** An array of items to be added to the list */
		items: Array<string>;
	};
	'kv.lists.delete': {
		/** The unique key associated with the list */
		key: string;
	};
	'kv.lists.get': {
		/** The unique key associated with the list */
		key: string;
	};
	'kv.lists.list': Record<string, never>;
	'kv.lists.removeItem': {
		/** The unique key associated with the list */
		key: string;
		/** The item to remove from the list */
		item: string;
	};
	'kv.lists.update': {
		/** The unique key associated with the list */
		key: string;
		/** An array of items to be added to the existing Key-Value Store list */
		addItems?: Array<string>;
		/** An array of items to be removed from the existing Key-Value Store list */
		removeItems?: Array<string>;
	};
	'kv.values.bulkUpdate': {
		/** An object containing key-value pairs to be added */
		addValues?: Record<string, QuickNodeJsonValue>;
		/** An array of strings representing keys to be deleted */
		deleteValues?: Array<string>;
	};
	'kv.values.create': {
		/** A unique identifier for the value */
		key: string;
		/** The value associated with the specified key */
		value: string;
	};
	'kv.values.delete': {
		/** The unique key of the value to be deleted */
		key: string;
	};
	'kv.values.get': {
		/** The unique key associated with the value */
		key: string;
	};
	'kv.values.list': {
		/** Maximum number of key-value pairs to return in one page. */
		limit?: number;
		/** Pagination cursor from the previous response; pass it to fetch the next page. */
		cursor?: string;
	};
	'metrics.get': {
		/** The time period for the metrics. Accepted values: hour, day, week, month */
		period: 'hour' | 'day' | 'week' | 'month';
		/** The metric to retrieve. Accepted values: method_calls_over_time, metered_endpoint_data_over_time, metered_endpoint_credits_over_time, credits_over_time */
		metric:
			| 'method_calls_over_time'
			| 'metered_endpoint_data_over_time'
			| 'metered_endpoint_credits_over_time'
			| 'credits_over_time';
	};
	'metrics.getErrorSummary': {
		/** ISO 8601 start time. Required together with to when last is omitted. */
		from?: string;
		/** ISO 8601 end time. Required together with from when last is omitted. */
		to?: string;
		/** Relative time window instead of from and to; for example, 1h for the last hour. */
		last?: string;
		/** Repeat this query parameter for grouping dimensions: method. Method grouping requires kind=rpc. */
		'group_by[]'?: Array<QuickNodeJsonValue>;
		/** Filter errors to rpc or http. Omit to include both. Use rpc when grouping by method. */
		kind?: string;
		/** Positive maximum number of results per page; for example, 2. */
		limit?: number;
		/** Opaque next_cursor from the previous response. Keep the same time range, filters, grouping, and limit when requesting subsequent pages. */
		cursor?: string;
	};
	'metrics.getTrafficSummary': {
		/** ISO 8601 start time. Required together with to when last is omitted. */
		from?: string;
		/** ISO 8601 end time. Required together with from when last is omitted. */
		to?: string;
		/** Relative time window instead of from and to; for example, 1h for the last hour. */
		last?: string;
		/** Repeat this query parameter for grouping dimensions: method, endpoint. Omit it to return totals without a breakdown. */
		'group_by[]'?: Array<QuickNodeJsonValue>;
		/** Positive maximum number of results per page; for example, 2. */
		limit?: number;
		/** Opaque next_cursor from the previous response. Keep the same time range, filters, grouping, and limit when requesting subsequent pages. */
		cursor?: string;
	};
	'sql.getSchema': {
		/** The dataset cluster identifier, e.g. "hyperliquid-core-mainnet" or "evm-mainnet". */
		clusterId: string;
	};
	'sql.query': {
		/** The SQL query to execute. */
		query: string;
		/** The dataset cluster identifier, e.g. "hyperliquid-core-mainnet" or "evm-mainnet". */
		clusterId: string;
	};
	'streams.activate': {
		/** The unique identifier (UUID) of the stream to activate */
		id: string;
	};
	'streams.create': {
		/** A name for your stream */
		name: string;
		/** Blockchain network (see Supported Chains (https://www.quicknode.com/docs/streams/supported-chains)) */
		network: string;
		/** Dataset type (see Data Sources) */
		dataset: string;
		/** The region the stream runs in, e.g. usa_east. */
		region: string;
		/** Number of blocks to batch per delivery (epochs for validator_activity). Tip Streams on networks with sub-second block times require at least 5, see Batch Size and Elastic Batch (https://www.quicknode.com/docs/streams/rest-api#batch-size-and-elastic-batch) */
		dataset_batch_size: number;
		/** Deliver whatever blocks are available at the chain tip without waiting for the batch to fill */
		elastic_batch_enabled: boolean;
		/** Where deliveries go: webhook, s3, azure or postgres. */
		destination: 'webhook' | 's3' | 'azure' | 'postgres';
		/** Settings for the destination. webhook: url, compression (none or gzip), max_retry, retry_interval_sec, post_timeout_sec, optional headers, mtls and ssl_ca_pem; the plugin adds security_token itself (the account's stored webhook secret, which signs every delivery). s3: endpoint, bucket,… */
		destination_attributes: Record<string, QuickNodeJsonValue>;
		/** active or paused */
		status: 'active' | 'paused';
		/** Base64-encoded JavaScript filter function */
		filter_function?: string;
		/** Starting block number, or epoch for validator_activity; omit for latest */
		start_range?: number;
		/** Ending block number, or epoch for validator_activity; omit for continuous */
		end_range?: number;
		/** 1 to enable reorg detection and re-streaming */
		fix_block_reorgs?: number;
		/** Blocks to stay behind chain tip */
		keep_distance_from_tip?: number;
		/** Email for stream termination alerts */
		notification_email?: string;
		/** More destinations that get the same data, each {destination, destination_attributes} like the main one; webhook destinations are signed with the stored webhook secret too. */
		extra_destinations?: Array<{
			/** The destination type. */
			destination: 'webhook' | 's3' | 'azure' | 'postgres';
			/** Settings for that destination, as for destination_attributes. */
			destination_attributes: Record<string, QuickNodeJsonValue>;
		}>;
		/** Your own identifier for the stream, unique within your account. 1–255 printable ASCII characters, no spaces. See Safe retries with external_id */
		external_id?: string;
	};
	'streams.delete': {
		/** The unique identifier (UUID) of the stream to delete */
		id: string;
	};
	'streams.deleteAll': Record<string, never>;
	'streams.get': {
		/** The unique identifier (UUID) of the stream to retrieve */
		id: string;
	};
	'streams.getEnabledCount': Record<string, never>;
	'streams.list': {
		/** Maximum number of streams to return. Default: 20 */
		limit?: number;
		/** Number of streams to skip before returning results. Default: 0 */
		offset?: number;
		/** Only return the stream with this external_id (exact, case-sensitive match) */
		external_id?: string;
	};
	'streams.pause': {
		/** The unique identifier (UUID) of the stream to pause */
		id: string;
	};
	'streams.testFilter': {
		/** Blockchain network (see Supported Chains (https://www.quicknode.com/docs/streams/supported-chains)) */
		network: string;
		/** Dataset type (see Data Sources) */
		dataset: string;
		/** Base64-encoded JavaScript filter function */
		filter_function: string;
		/** Block number to test against. For validator_activity on ethereum-mainnet, supply an epoch number as a string, such as 487151. */
		block: string;
	};
	'streams.update': {
		/** The unique identifier (UUID) of the stream to update */
		id: string;
		/** A new name for your stream */
		name?: string;
		/** Base64-encoded JavaScript filter function */
		filter_function?: string;
		/** Starting block number (epoch for validator_activity) */
		start_range?: number;
		/** Ending block number (epoch for validator_activity) */
		end_range?: number;
		/** Number of blocks to batch per delivery (epochs for validator_activity). Tip Streams on networks with sub-second block times require at least 5, see Batch Size and Elastic Batch (https://www.quicknode.com/docs/streams/rest-api#batch-size-and-elastic-batch) */
		dataset_batch_size?: number;
		/** active or paused */
		status?: 'active' | 'paused';
		/** Deliver whatever blocks are available at the chain tip without waiting for the batch to fill */
		elastic_batch_enabled?: boolean;
		/** 1 to enable reorg detection */
		fix_block_reorgs?: number;
		/** Blocks to stay behind chain tip */
		keep_distance_from_tip?: number;
		/** Email for stream termination alerts */
		notification_email?: string;
		/** Where deliveries go: webhook, s3, azure or postgres. */
		destination?: 'webhook' | 's3' | 'azure' | 'postgres';
		/** Settings for the destination. webhook: url, compression (none or gzip), max_retry, retry_interval_sec, post_timeout_sec, optional headers, mtls and ssl_ca_pem; the plugin adds security_token itself (the account's stored webhook secret, which signs every delivery). s3: endpoint, bucket,… */
		destination_attributes?: Record<string, QuickNodeJsonValue>;
		/** More destinations that get the same data, each {destination, destination_attributes} like the main one; webhook destinations are signed with the stored webhook secret too. */
		extra_destinations?: Array<{
			/** The destination type. */
			destination: 'webhook' | 's3' | 'azure' | 'postgres';
			/** Settings for that destination, as for destination_attributes. */
			destination_attributes: Record<string, QuickNodeJsonValue>;
		}>;
		/** No | Set or change your own identifier for the stream (unique within your account), or send `null` to remove it. Returns `409 Conflict` if another stream already uses the value. See Safe retries with external_id… */
		external_id?: string;
	};
	'tags.delete': {
		/** The unique identifier for the tag to delete */
		id: number;
	};
	'tags.list': Record<string, never>;
	'tags.update': {
		/** The unique identifier for the tag to rename */
		id: number;
		/** The new label for the tag */
		label: string;
	};
	'teams.create': {
		/** The name for the new team */
		name: string;
	};
	'teams.delete': {
		/** The unique identifier for the team to delete */
		id: number;
	};
	'teams.get': {
		/** The unique identifier for the team */
		id: number;
	};
	'teams.inviteMember': {
		/** The unique identifier for the team */
		id: number;
		/** The full name of the user to invite (required only for new users) */
		full_name?: string;
		/** The email address of the user to invite */
		email: string;
		/** The role to assign to the invited user. Valid values: admin, viewer, billing. Required only for new users */
		role?: string;
	};
	'teams.list': Record<string, never>;
	'teams.listEndpoints': {
		/** The unique identifier for the team */
		id: number;
	};
	'teams.listKvLists': {
		/** The unique identifier of the team. */
		id: number;
	};
	'teams.listKvValues': {
		/** The unique identifier of the team. */
		id: number;
	};
	'teams.listStreams': {
		/** The unique identifier of the team. */
		id: number;
	};
	'teams.listWebhooks': {
		/** The unique identifier of the team. */
		id: number;
	};
	'teams.removeMember': {
		/** The unique identifier for the team */
		id: number;
		/** The unique identifier for the user to remove */
		user_id: number;
	};
	'teams.resendInvite': {
		/** The unique identifier for the team */
		id: number;
		/** The unique identifier for the user to resend the invitation to */
		user_id: number;
	};
	'teams.setEndpoints': {
		/** The unique identifier for the team */
		id: number;
		/** An array of endpoint IDs to assign to the team. Pass an empty array to unassign all endpoints */
		endpoint_ids: Array<QuickNodeJsonValue>;
	};
	'teams.setKvLists': {
		/** The unique identifier of the team. */
		id: number;
		/** The complete array of list keys to assign. Every entry must be a non-blank string. Pass `[]` to clear all list assignments. */
		keys: Array<string>;
	};
	'teams.setKvValues': {
		/** The unique identifier of the team. */
		id: number;
		/** The complete array of value keys to assign. Every entry must be a non-blank string. Pass `[]` to clear all value assignments. */
		keys: Array<string>;
	};
	'teams.setStreams': {
		/** The unique identifier of the team. */
		id: number;
		/** The complete array of Stream IDs to assign. Every entry must be a non-blank string. Pass `[]` to clear all Stream assignments. */
		stream_ids: Array<string>;
	};
	'teams.setWebhooks': {
		/** The unique identifier of the team. */
		id: number;
		/** The complete array of Webhook IDs to assign. Every entry must be a non-blank string. Pass `[]` to clear all Webhook assignments. */
		webhook_ids: Array<string>;
	};
	'toolingAccess.createToken': Record<string, never>;
	'toolingAccess.get': Record<string, never>;
	'toolingAccess.update': {
		/** Set to true to enable (provision/reactivate) Tooling Access or false to disable it */
		enabled: boolean;
	};
	'transactions.get': {
		/** Network returned by GET /v0/transactions. */
		network: string;
		/** Transaction hash or signature returned by GET /v0/transactions. URL-encode this path segment. */
		hash: string;
		/** Set to true to include available request/response payload strings. Payloads are omitted when this parameter is not supplied. */
		include_payloads?: boolean;
	};
	'transactions.list': {
		/** ISO 8601 start time. Required together with to when last is omitted. */
		from?: string;
		/** ISO 8601 end time. Required together with from when last is omitted. */
		to?: string;
		/** Relative time window instead of from and to; for example, 1h for the last hour. */
		last?: string;
		/** Positive maximum number of results per page; for example, 2. */
		limit?: number;
		/** Opaque next_cursor from the previous response. Keep the same time range, filters, grouping, and limit when requesting subsequent pages. */
		cursor?: string;
		/** Filter submissions by network identifier, such as robinhood-testnet. */
		network?: string;
	};
	'usage.getCreditsSummary': {
		/** ISO 8601 start time. Required together with to when last is omitted. */
		from?: string;
		/** ISO 8601 end time. Required together with from when last is omitted. */
		to?: string;
		/** Relative time window instead of from and to; for example, 1h for the last hour. */
		last?: string;
	};
	'usage.getRpc': {
		/** Start of the usage period as a Unix timestamp in seconds. */
		start_time?: number;
		/** End of the usage period as a Unix timestamp in seconds. Each request can cover up to 32 days. Split longer periods into multiple requests of at most 32 days each. */
		end_time?: number;
	};
	'usage.getRpcByChain': {
		/** Start of the usage period as a Unix timestamp in seconds. */
		start_time?: number;
		/** End of the usage period as a Unix timestamp in seconds. Each request can cover up to 32 days. Split longer periods into multiple requests of at most 32 days each. */
		end_time?: number;
	};
	'usage.getRpcByEndpoint': {
		/** Start of the usage period as a Unix timestamp in seconds. For periods longer than a week, times are rounded down to midnight UTC for performance optimization. */
		start_time?: number;
		/** End of the usage period as a Unix timestamp in seconds. Each request can cover up to 32 days. Split longer periods into multiple requests of at most 32 days each. For periods longer than a week, times are rounded down to midnight UTC for performance optimization. */
		end_time?: number;
	};
	'usage.getRpcByMethod': {
		/** Start of the usage period as a Unix timestamp in seconds. For periods longer than a week, times are rounded down to midnight UTC for performance optimization. */
		start_time?: number;
		/** End of the usage period as a Unix timestamp in seconds. Each request can cover up to 32 days. Split longer periods into multiple requests of at most 32 days each. For periods longer than a week, times are rounded down to midnight UTC for performance optimization. */
		end_time?: number;
	};
	'usage.getRpcByTag': {
		/** Start of the usage period as a Unix timestamp in seconds. */
		start_time?: number;
		/** End of the usage period as a Unix timestamp in seconds. Each request can cover up to 32 days. Split longer periods into multiple requests of at most 32 days each. */
		end_time?: number;
	};
	'usage.getRpcSummary': {
		/** ISO 8601 start time. Required together with to when last is omitted. */
		from?: string;
		/** ISO 8601 end time. Required together with from when last is omitted. */
		to?: string;
		/** Relative time window instead of from and to; for example, 1h for the last hour. */
		last?: string;
		/** Repeat this query parameter for grouping dimensions: method, network, endpoint. Omit it to return totals without a breakdown. */
		'group_by[]'?: Array<QuickNodeJsonValue>;
		/** Positive maximum number of results per page; for example, 2. */
		limit?: number;
		/** Opaque next_cursor from the previous response. Keep the same time range, filters, grouping, and limit when requesting subsequent pages. */
		cursor?: string;
	};
	'usage.getStreamsSummary': {
		/** ISO 8601 start time. Required together with to when last is omitted. */
		from?: string;
		/** ISO 8601 end time. Required together with from when last is omitted. */
		to?: string;
		/** Relative time window instead of from and to; for example, 1h for the last hour. */
		last?: string;
		/** Repeat this query parameter for grouping dimensions: stream. Omit it to return totals without a breakdown. */
		'group_by[]'?: Array<QuickNodeJsonValue>;
		/** Positive maximum number of results per page; for example, 2. */
		limit?: number;
		/** Opaque next_cursor from the previous response. Keep the same time range, filters, grouping, and limit when requesting subsequent pages. */
		cursor?: string;
	};
	'usage.getWebhooksSummary': {
		/** ISO 8601 start time. Required together with to when last is omitted. */
		from?: string;
		/** ISO 8601 end time. Required together with from when last is omitted. */
		to?: string;
		/** Relative time window instead of from and to; for example, 1h for the last hour. */
		last?: string;
		/** Repeat this query parameter for grouping dimensions: webhook. Omit it to return totals without a breakdown. */
		'group_by[]'?: Array<QuickNodeJsonValue>;
		/** Positive maximum number of results per page; for example, 2. */
		limit?: number;
		/** Opaque next_cursor from the previous response. Keep the same time range, filters, grouping, and limit when requesting subsequent pages. */
		cursor?: string;
	};
	'webhooks.activate': {
		/** The ID of the webhook. */
		id: string;
		/** Where to start processing from. */
		startFrom: 'last' | 'latest';
	};
	'webhooks.createFromTemplate': {
		/** The template ID. */
		templateId:
			| 'evmWalletFilter'
			| 'evmContractEvents'
			| 'evmAbiFilter'
			| 'solanaWalletFilter'
			| 'bitcoinWalletFilter'
			| 'xrplWalletFilter'
			| 'hyperliquidWalletEventsFilter'
			| 'stellarWalletTransactionsSourceAccountFilter'
			| 'stellarWalletTransfers';
		/** A name for your webhook. */
		name: string;
		/** The network for this webhook. */
		network:
			| 'abstract-mainnet'
			| 'abstract-testnet'
			| 'arbitrum-mainnet'
			| 'arbitrum-sepolia'
			| 'arc-mainnet'
			| 'arc-testnet'
			| 'ault-mainnet'
			| 'ault-testnet'
			| 'avalanche-fuji'
			| 'avalanche-mainnet'
			| 'base-mainnet'
			| 'base-sepolia'
			| 'bch-mainnet'
			| 'bch-testnet'
			| 'bera-bepolia'
			| 'bera-mainnet'
			| 'bitcoin-mainnet'
			| 'bitcoin-testnet4'
			| 'bnbchain-mainnet'
			| 'bnbchain-testnet'
			| 'celo-mainnet'
			| 'cyber-mainnet'
			| 'doge-mainnet'
			| 'elysium-mainnet'
			| 'elysium-testnet'
			| 'ethereum-hoodi'
			| 'ethereum-mainnet'
			| 'ethereum-sepolia'
			| 'flare-mainnet'
			| 'flare-testnet'
			| 'flow-mainnet'
			| 'flow-testnet'
			| 'fluent-testnet'
			| 'fraxtal-mainnet'
			| 'gnosis-mainnet'
			| 'gravity-alpham'
			| 'hedera-mainnet'
			| 'hedera-testnet'
			| 'hemi-mainnet'
			| 'hemi-testnet'
			| 'hypercore-mainnet'
			| 'hyperevm-mainnet'
			| 'hyperevm-testnet'
			| 'injective-mainnet'
			| 'injective-testnet'
			| 'ink-mainnet'
			| 'ink-sepolia'
			| 'joc-mainnet'
			| 'kaia-mainnet'
			| 'kaia-testnet'
			| 'katana-mainnet'
			| 'linea-mainnet'
			| 'ltc-mainnet'
			| 'ltc-testnet'
			| 'mantle-mainnet'
			| 'mantle-sepolia'
			| 'megaeth-mainnet'
			| 'moca-testnet'
			| 'mode-mainnet'
			| 'monad-mainnet'
			| 'monad-testnet'
			| 'morph-hoodi'
			| 'morph-mainnet'
			| 'nova-mainnet'
			| 'optimism-mainnet'
			| 'optimism-sepolia'
			| 'peaq-mainnet'
			| 'plasma-mainnet'
			| 'plasma-testnet'
			| 'polygon-amoy'
			| 'polygon-mainnet'
			| 'ritual-mainnet'
			| 'robinhood-mainnet'
			| 'robinhood-testnet'
			| 'scroll-mainnet'
			| 'sei-mainnet'
			| 'sei-testnet'
			| 'solana-devnet'
			| 'solana-mainnet'
			| 'solana-testnet'
			| 'soneium-mainnet'
			| 'sonic-mainnet'
			| 'stellar-mainnet'
			| 'stellar-testnet'
			| 'tempo-mainnet'
			| 'tempo-testnet'
			| 'tron-mainnet'
			| 'unichain-mainnet'
			| 'unichain-sepolia'
			| 'vana-mainnet'
			| 'vana-moksha'
			| 'worldchain-mainnet'
			| 'worldchain-sepolia'
			| 'xlayer-mainnet'
			| 'xlayer-testnet'
			| 'xrp-mainnet'
			| 'xrp-testnet'
			| 'xrplevm-mainnet'
			| 'xrplevm-testnet'
			| 'zerog-galileo'
			| 'zerog-mainnet'
			| 'zksync-mainnet'
			| 'zksync-sepolia'
			| 'zora-mainnet';
		/** Notify when webhook is terminated. */
		notification_email?: string;
		/** Where deliveries go: url and compression (none or gzip). The plugin signs them with the account's stored webhook secret (its security_token), the one the plugin verifies deliveries with. */
		destination_attributes: {
			/** The URL where webhook data will be sent. */
			url?: string;
			/** Compression type for webhook payloads. */
			compression?: 'none' | 'gzip';
		};
		/** The template's settings, given inline or as a Key-Value Store list name: evmWalletFilter, bitcoinWalletFilter, xrplWalletFilter and hyperliquidWalletEventsFilter take `wallets` (or `walletsListName`); evmContractEvents takes `contracts` and `eventHashes`; evmAbiFilter takes `abi` (a JSON string)… */
		templateArgs: {
			/** Wallet addresses to watch. */
			wallets?: Array<string>;
			/** A Key-Value Store list holding the wallet addresses. */
			walletsListName?: string;
			/** Solana account addresses to watch. */
			accounts?: Array<string>;
			/** Contract addresses to watch. */
			contracts?: Array<string>;
			/** Event topic hashes to match. */
			eventHashes?: Array<string>;
			/** The contract ABI as a JSON string (evmAbiFilter). */
			abi?: string;
		};
	};
	'webhooks.delete': {
		/** The ID of the webhook. */
		id: string;
	};
	'webhooks.deleteAll': Record<string, never>;
	'webhooks.get': {
		/** The ID of the webhook. */
		id: string;
	};
	'webhooks.getEnabledCount': Record<string, never>;
	'webhooks.list': {
		/** The maximum number of webhooks to return. Default: 20 */
		limit?: number;
		/** The offset to start from. Default: 0 */
		offset?: number;
	};
	'webhooks.pause': {
		/** The ID of the webhook. */
		id: string;
	};
	'webhooks.update': {
		/** The ID of the webhook. */
		id: string;
		/** A name for your webhook. */
		name?: string;
		/** JS/ECMAScript compliant filter encoded in base64. Note: This parameter is only valid for existing webhooks that were created with custom filters. Template-based webhooks cannot update this field — use the Update Webhook Template endpoint instead. */
		filter_function?: string;
		/** Notify when webhook is terminated. */
		notification_email?: string;
		/** Where deliveries go: url and compression (none or gzip). The plugin signs them with the account's stored webhook secret (its security_token), the one the plugin verifies deliveries with. */
		destination_attributes?: {
			/** The URL where webhook data will be sent. */
			url?: string;
			/** Compression type for webhook payloads. */
			compression?: 'none' | 'gzip';
		};
	};
	'webhooks.updateTemplate': {
		/** The ID of the webhook to update. */
		webhookId: string;
		/** The template ID. */
		templateId:
			| 'evmWalletFilter'
			| 'evmContractEvents'
			| 'evmAbiFilter'
			| 'solanaWalletFilter'
			| 'bitcoinWalletFilter'
			| 'xrplWalletFilter'
			| 'hyperliquidWalletEventsFilter'
			| 'stellarWalletTransactionsSourceAccountFilter'
			| 'stellarWalletTransfers';
		/** The name of the webhook. */
		name?: string;
		/** Notify when webhook is terminated. */
		notification_email?: string;
		/** Where deliveries go: url and compression (none or gzip). The plugin signs them with the account's stored webhook secret (its security_token), the one the plugin verifies deliveries with. */
		destination_attributes?: {
			/** The URL where webhook data will be sent. */
			url?: string;
			/** Compression type for webhook payloads. */
			compression?: 'none' | 'gzip';
		};
		/** The template's settings, given inline or as a Key-Value Store list name: evmWalletFilter, bitcoinWalletFilter, xrplWalletFilter and hyperliquidWalletEventsFilter take `wallets` (or `walletsListName`); evmContractEvents takes `contracts` and `eventHashes`; evmAbiFilter takes `abi` (a JSON string)… */
		templateArgs?: {
			/** Wallet addresses to watch. */
			wallets?: Array<string>;
			/** A Key-Value Store list holding the wallet addresses. */
			walletsListName?: string;
			/** Solana account addresses to watch. */
			accounts?: Array<string>;
			/** Contract addresses to watch. */
			contracts?: Array<string>;
			/** Event topic hashes to match. */
			eventHashes?: Array<string>;
			/** The contract ABI as a JSON string (evmAbiFilter). */
			abi?: string;
		};
	};
};

export type QuickNodeOperationOutputs = {
	'account.get': {
		/** An object which contains the following fields: */
		data?: {
			/** The unique identifier for the account */
			id?: number | null;
			/** The name of the account */
			name?: string | null;
			/** The timestamp when the account was created */
			created_at?: string | null;
			/** The billing version associated with the account */
			billing_version?: string | null;
			/** An object containing the account's subscription details: */
			subscription?: {
				/** The name of the subscription plan */
				plan_name?: string | null;
				/** The status of the subscription */
				status?: string | null;
				/** The billing interval of the subscription */
				interval?: string | null;
			} | null;
		} | null;
		/** An error message if any issue occurs */
		error?: string | null;
	};
	'activityLogs.get': {
		/** The activity log entry. */
		data?: {
			/** Stable UUID for the entry. */
			id?: string | null;
			/** When the change happened, in ISO 8601 UTC format. */
			occurred_at?: string | null;
			/** What happened, such as created, updated, deleted, paused, invited, member_removed. */
			action?: string | null;
			/** Human-readable summary, the same text the dashboard shows. */
			description?: string | null;
			/** What was changed. */
			target?: {
				/** ID of the thing that changed. */
				id?: string | null;
				/** One of: endpoint, team, member, role, billing, add_on, api_key. */
				kind?: string | null;
				/** Display name of the kind. */
				label?: string | null;
				/** Current name where there is one; null otherwise. */
				name?: string | null;
			} | null;
			/** Who made the change. */
			actor?: {
				/** User UUID or API key ID; null for quicknode or deleted_user. */
				id?: string | null;
				/** One of: user, api_key, quicknode, deleted_user. */
				type?: string | null;
				/** Member's name or Quicknode; null for api_key. */
				name?: string | null;
				/** Member's email; null for api_key, quicknode, deleted_user. */
				email?: string | null;
			} | null;
		} | null;
		/** Error message on failure; null on success. */
		error?: string | null;
	};
	'activityLogs.list': {
		/** Array of activity log entries, newest first. */
		data?: Array<{
			/** Stable UUID for the entry. */
			id?: string | null;
			/** When the change happened, in ISO 8601 UTC format. */
			occurred_at?: string | null;
			/** What happened, such as created, updated, deleted, paused, invited, member_removed. */
			action?: string | null;
			/** Human-readable summary, the same text the dashboard shows. */
			description?: string | null;
			/** What was changed. */
			target?: {
				/** ID of the thing that changed. */
				id?: string | null;
				/** One of: endpoint, team, member, role, billing, add_on, api_key. */
				kind?: string | null;
				/** Display name of the kind. */
				label?: string | null;
				/** Current name where there is one; null otherwise. */
				name?: string | null;
			} | null;
			/** Who made the change. */
			actor?: {
				/** User UUID or API key ID; null for quicknode or deleted_user. */
				id?: string | null;
				/** One of: user, api_key, quicknode, deleted_user. */
				type?: string | null;
				/** Member's name or Quicknode; null for api_key. */
				name?: string | null;
				/** Member's email; null for api_key, quicknode, deleted_user. */
				email?: string | null;
			} | null;
		}> | null;
		/** Pagination metadata. */
		pagination?: {
			/** Total count of entries matching the filters. */
			total?: number | null;
			/** Page size used. */
			limit?: number | null;
			/** Number of entries skipped. */
			offset?: number | null;
		} | null;
		/** Error message on failure; null on success. */
		error?: string | null;
	};
	'activityLogs.listFilters': {
		/** Filter values available for your account. */
		data?: {
			/** Members and API keys that appear in your log. */
			actors?: Array<{
				/** User UUID or API key ID. Use this value for the actor filter. */
				id?: string | null;
				/** Either user or api_key. */
				type?: string | null;
				/** Member's name; null for API keys. */
				name?: string | null;
			}> | null;
			/** Entry types you can filter by. */
			types?: Array<{
				/** Type value to use in the type filter. */
				value?: string | null;
				/** Display name for the type. */
				label?: string | null;
			}> | null;
		} | null;
		/** Error message on failure; null on success. */
		error?: string | null;
	};
	'billing.listInvoices': {
		/** The data object which contains the following fields: */
		data?: {
			/** An array of invoices */
			invoices?: Array<{
				/** The unique identifier for the invoice */
				id?: string | null;
				/** The current state of the invoice */
				status?: string | null;
				/** The reason for generating the invoice */
				billing_reason?: string | null;
				/** The total amount that is due on the invoice */
				amount_due?: number | null;
				/** The total amount that has been paid for the invoice */
				amount_paid?: number | null;
				/** The total cost of the invoice */
				subtotal?: number | null;
				/** An array of lines which contains the following fields: */
				lines?: Array<{
					/** A detailed description of each line item billed */
					description?: string | null;
					/** The cost associated with each line item */
					amount?: number | null;
				}> | null;
				/** The end timestamp of the billing period for the invoice in second */
				period_end?: number | null;
				/** The start timestamp of the billing period for the invoice in second */
				period_start?: number | null;
				/** The timestamp when the invoice was created in second */
				created?: number | null;
			}> | null;
		} | null;
		/** An error message if any issue occurs */
		error?: string | null;
	};
	'billing.listPayments': {
		/** The data object which contains the following fields: */
		data?: {
			/** An array of payments associated with the account */
			payments?: Array<{
				/** The total amount of the payment */
				amount?: string | null;
				/** The last four digits of the card used for the payment (masked for security) */
				card_last_4?: string | null;
				/** The current status of the payment */
				status?: string | null;
				/** The timestamp when the payment was created in second */
				created_at?: string | null;
				/** The currency in which the payment was made */
				currency?: string | null;
				/** The total amount spent in the marketplace */
				marketplace_amount?: string | null;
			}> | null;
		} | null;
		/** An error message if any issue occurs */
		error?: string | null;
	};
	'chains.getCreditCosts': {
		/** An array of data which contains the following fields: */
		data?: Array<{
			/** The name of the RPC method */
			method?: string | null;
			/** The API credit cost of the method for the account's billing version */
			credits?: number | null;
		}> | null;
		/** An error message if any issue occurs */
		error?: string | null;
	};
	'chains.list': {
		/** An array of data which contains the following fields: */
		data?: Array<{
			/** A short, unique identifier for the blockchain network */
			slug?: string | null;
			/** An array of networks */
			networks?: Array<{
				/** A short, unique identifier for the specific network */
				slug?: string | null;
				/** The name of the specific network */
				name?: string | null;
			}> | null;
		}> | null;
		/** An error message if any issue occurs */
		error?: string | null;
	};
	'endpoints.bulkAddTag': {
		/** Contains the result of the bulk tag operation */
		data?: {
			/** The total number of endpoints in the request */
			total?: number | null;
			/** The number of endpoints successfully updated */
			updated_count?: number | null;
			/** The number of endpoints that failed to update */
			failed_count?: number | null;
			/** An array of result objects for each endpoint */
			results?: Array<{
				/** The endpoint ID */
				id?: string | null;
				/** Whether the tag was successfully added to this endpoint */
				success?: boolean | null;
			}> | null;
			/** The tag that was added to the endpoints */
			tag?: {
				/** The unique identifier of the tag */
				tag_id?: number | null;
				/** The label/name of the tag */
				label?: string | null;
			} | null;
		} | null;
	};
	'endpoints.bulkRemoveTag': {
		/** Contains the result of the bulk tag removal */
		data?: {
			/** The total number of endpoints in the request */
			total?: number | null;
			/** The number of endpoints successfully updated */
			updated_count?: number | null;
			/** The number of endpoints that failed to update */
			failed_count?: number | null;
			/** An array of result objects for each endpoint */
			results?: Array<{
				/** The endpoint ID */
				id?: string | null;
				/** Whether the tag was successfully removed from this endpoint */
				success?: boolean | null;
			}> | null;
		} | null;
	};
	'endpoints.bulkSetStatus': {
		/** Contains the result of the bulk status update */
		data?: {
			/** The total number of endpoints in the request */
			total?: number | null;
			/** The number of endpoints successfully updated */
			updated_count?: number | null;
			/** The number of endpoints that failed to update */
			failed_count?: number | null;
			/** An array of result objects for each endpoint */
			results?: Array<{
				/** The endpoint ID */
				id?: string | null;
				/** Whether the status update succeeded for this endpoint */
				success?: boolean | null;
			}> | null;
		} | null;
	};
	'endpoints.create': {
		/** The data object which contains the following fields: */
		data?: {
			/** A unique identifier for the created endpoint */
			id?: string | null;
			/** A descriptive label for the endpoint */
			label?: string | null;
			/** The blockchain the endpoint is associated with */
			chain?: string | null;
			/** The specific network of the blockchain */
			network?: string | null;
			/** The HTTP URL to access the newly created endpoint */
			http_url?: string | null;
			/** The WebSocket URL to access the newly created endpoint */
			wss_url?: string | null;
			/** The security object which contains the following fields: */
			security?: {
				/** A list of security options available for the endpoint */
				options?: {
					/** Indicates whether token-based security is enabled */
					tokens?: boolean | null;
					/** Indicates whether JWT-based security is enabled */
					jwts?: boolean | null;
					/** Indicates whether domain mask security is enabled */
					domainMasks?: boolean | null;
					/** Indicates whether IP-based security is enabled */
					ips?: boolean | null;
					/** Indicates whether host-based security is enabled */
					hosts?: boolean | null;
					/** Indicates whether referrer-based security is enable */
					referrers?: boolean | null;
					/** Indicates whether only valid hosts are allowed */
					validHosts?: boolean | null;
					/** Indicates whether request filters are applied */
					requestFilters?: boolean | null;
					/** Indicates whether detailed authentication error debugging is enabled */
					debugAuthErrors?: boolean | null;
					/** Indicates whether the specified chain and network are enforced for the endpoint */
					enforceChainNetwork?: boolean | null;
					/** Indicates whether a custom IP header is applied */
					ipCustomHeader?: boolean | null;
					/** Indicates whether HTTP Strict Transport Security (HSTS) is enforced */
					hsts?: boolean | null;
					/** Indicates whether Cross-Origin Resource Sharing (CORS) is enabled */
					cors?: boolean | null;
				} | null;
				/** An array of JSON Web Token (JWT) configurations */
				jwts?: Array<{
					/** A unique identifier for the JWT */
					id?: string | null;
					/** The public key used in the JWT */
					public_key?: string | null;
					/** A unique key identifier for the JWT public key */
					kid?: string | null;
					/** The name of the JWT */
					name?: string | null;
				}> | null;
				/** An array of token-based security configurations */
				tokens?: Array<{
					/** A unique identifier for the token */
					id?: string | null;
					/** The actual token value used for authentication */
					token?: string | null;
				}> | null;
				/** An array of referrer-based security configurations */
				referrers?: Array<{
					/** A unique identifier for the referrer. */
					id?: string | null;
					/** The referrer URL allowed to access the endpoint */
					referrer?: string | null;
				}> | null;
				/** An array of domain-based security configurations */
				domainMasks?: Array<{
					/** A unique identifier for the domain mask */
					id?: string | null;
					/** The allowed domain for accessing the endpoint */
					domain?: string | null;
				}> | null;
				/** An array of IP-based security configurations */
				ips?: Array<{
					/** A unique identifier for the IP configuration */
					id?: string | null;
					/** The allowed IP address for accessing the endpoint */
					ip?: string | null;
				}> | null;
			} | null;
			/** The rate_limits object which contains the following fields: */
			rate_limits?: {
				/** Specifies if rate limiting is applied per IP */
				rate_limit_by_ip?: boolean | null;
				/** The account-level rate limit */
				account?: number | null;
				/** Requests per second limit */
				rps?: number | null;
				/** Requests per minute limit */
				rpm?: number | null;
				/** Requests per day limit */
				rpd?: number | null;
			} | null;
		} | null;
		/** Contains error information, if any */
		error?: string | null;
	};
	'endpoints.delete': {
		/** Indicates whether the endpoint was deleted */
		result?: boolean | null;
	};
	'endpoints.deleteIpHeader': {
		/** Returns true when the IP custom header is successfully deleted */
		data?: boolean | null;
		/** Contains error details if the request failed; null if successful */
		error?: string | null;
	};
	'endpoints.disableMultichain': {
		/** Returns true when multichain is successfully disabled */
		data?: boolean | null;
		/** Contains error details if the request failed; null if successful */
		error?: string | null;
	};
	'endpoints.enableMultichain': {
		/** Returns true when multichain is successfully enabled */
		data?: boolean | null;
		/** Contains error details if the request failed; null if successful */
		error?: string | null;
	};
	'endpoints.get': {
		/** The data object which contains the following fields: */
		data?: {
			/** A unique identifier for the created endpoint */
			id?: string | null;
			/** A descriptive label for the endpoint */
			label?: string | null;
			/** The blockchain the endpoint is associated with */
			chain?: string | null;
			/** The specific network of the blockchain */
			network?: string | null;
			/** The HTTP URL to access the newly created endpoint */
			http_url?: string | null;
			/** The WebSocket URL to access the newly created endpoint */
			wss_url?: string | null;
			/** The security object which contains the following fields: */
			security?: {
				/** A list of security options available for the endpoint */
				options?: {
					/** Indicates whether token-based security is enabled */
					tokens?: boolean | null;
					/** Indicates whether JWT-based security is enabled */
					jwts?: boolean | null;
					/** Indicates whether domain mask security is enabled */
					domainMasks?: boolean | null;
					/** Indicates whether IP-based security is enabled */
					ips?: boolean | null;
					/** Indicates whether host-based security is enabled */
					hosts?: boolean | null;
					/** Indicates whether referrer-based security is enable */
					referrers?: boolean | null;
					/** Indicates whether only valid hosts are allowed */
					validHosts?: boolean | null;
					/** Indicates whether request filters are applied */
					requestFilters?: boolean | null;
					/** Indicates whether detailed authentication error debugging is enabled */
					debugAuthErrors?: boolean | null;
					/** Indicates whether the specified chain and network are enforced for the endpoint */
					enforceChainNetwork?: boolean | null;
					/** Indicates whether a custom IP header is applied */
					ipCustomHeader?: boolean | null;
					/** Indicates whether HTTP Strict Transport Security (HSTS) is enforced */
					hsts?: boolean | null;
					/** Indicates whether Cross-Origin Resource Sharing (CORS) is enabled */
					cors?: boolean | null;
				} | null;
				/** An array of JSON Web Token (JWT) configurations */
				jwts?: Array<{
					/** A unique identifier for the JWT */
					id?: string | null;
					/** The public key used in the JWT */
					public_key?: string | null;
					/** A unique key identifier for the JWT public key */
					kid?: string | null;
					/** The name of the JWT */
					name?: string | null;
				}> | null;
				/** An array of token-based security configurations */
				tokens?: Array<{
					/** A unique identifier for the token */
					id?: string | null;
					/** The actual token value used for authentication */
					token?: string | null;
				}> | null;
				/** An array of referrer-based security configurations */
				referrers?: Array<{
					/** A unique identifier for the referrer. */
					id?: string | null;
					/** The referrer URL allowed to access the endpoint */
					referrer?: string | null;
				}> | null;
				/** An array of domain-based security configurations */
				domainMasks?: Array<{
					/** A unique identifier for the domain mask */
					id?: string | null;
					/** The allowed domain for accessing the endpoint */
					domain?: string | null;
				}> | null;
				/** An array of IP-based security configurations */
				ips?: Array<{
					/** A unique identifier for the IP configuration */
					id?: string | null;
					/** The allowed IP address for accessing the endpoint */
					ip?: string | null;
				}> | null;
			} | null;
			/** Current state of the endpoint — either `active` or `paused` */
			status?: string | null;
			/** The rate_limits object which contains the following fields: */
			rate_limits?: {
				/** Specifies if rate limiting is applied per IP */
				rate_limit_by_ip?: boolean | null;
				/** The account-level rate limit */
				account?: number | null;
				/** Requests per second limit */
				rps?: number | null;
				/** Requests per minute limit */
				rpm?: number | null;
				/** Requests per day limit */
				rpd?: number | null;
			} | null;
		} | null;
		/** An array of tags associated with the endpoint */
		tags?: Array<{
			/** The unique identifier for the tag */
			tag_id?: number | null;
			/** The label/name of the tag */
			label?: string | null;
		}> | null;
		/** Whether the endpoint is a multichain endpoint */
		is_multichain?: boolean | null;
		/** Contains error information, if any */
		error?: string | null;
	};
	'endpoints.getErrorSummary': {
		/** Response data. Null when the request fails. */
		data?: {
			/** Effective start of the returned time range, in ISO 8601 format. */
			from?: string | null;
			/** Effective end of the returned time range, in ISO 8601 format. */
			to?: string | null;
			/** Aggregate totals for the selected time range. */
			totals?: {
				/** Number of RPC errors. */
				rpc_errors?: number | null;
				/** Number of HTTP errors. */
				http_errors?: number | null;
			} | null;
			/** Opaque continuation cursor. Present when another page is available. Pass it unchanged as cursor. */
			next_cursor?: string | null;
			/** Grouped results. Present when grouping is requested; can be empty. */
			breakdown?: Array<{
				/** RPC method name. In a breakdown, present when grouping by method. */
				method?: string | null;
				/** Error kind: rpc or http. */
				kind?: string | null;
				/** Number of errors in this group. */
				count?: number | null;
			}> | null;
		} | null;
		/** Error message on failure; null on success. */
		error?: string | null;
	};
	'endpoints.getLogDetails': {
		/** Contains detailed information about a specific log entry, including the raw request that was sent and the response that was received. */
		data?: {
			/** A JSON-encoded string representing the request payload that was sent in the original log entry. The logs are truncated after 2KB. */
			request?: string | null;
			/** A JSON-encoded string containing the full response returned by the API or aggregator for the logged request. The logs are truncated after 2KB. */
			response?: string | null;
		} | null;
	};
	'endpoints.getMetrics': {
		/** An array of data */
		data?: Array<{
			/** A nested list of numerical values representing the metric fetched for the endpoint */
			data?: Array<QuickNodeJsonValue> | null;
			/** A string label that identifies or categorizes the specific metric */
			tag?: string | null;
		}> | null;
		/** A string containing an error message if the request to fetch the metric fails */
		error?: string | null;
	};
	'endpoints.getUrls': {
		/** The data object which contains the following fields: */
		data?: {
			/** The HTTP URL to access the endpoint */
			http_url?: string | null;
			/** The WebSocket URL to access the endpoint */
			wss_url?: string | null;
			/** Only present for multichain endpoints. An object keyed by network identifier (e.g. `avalanche-mainnet`), where each value contains the HTTP and WebSocket URLs for that network. */
			multichain_urls?: {
				/** Per-network URL entry. The key is the network identifier (e.g. `avalanche-mainnet`). */
				'{network}'?: {
					/** The HTTP URL to access the endpoint on this network */
					http_url?: string | null;
					/** The WebSocket URL to access the endpoint on this network */
					wss_url?: string | null;
				} | null;
			} | null;
		} | null;
		/** Contains error information, if any */
		error?: string | null;
	};
	'endpoints.list': {
		/** An array of data which contains the following fields: */
		data?: Array<{
			/** A unique identifier for the specific endpoint */
			id?: string | null;
			/** The endpoint subdomain */
			name?: string | null;
			/** A descriptive label for the endpoint */
			label?: string | null;
			/** The current status of the endpoint (active or paused) */
			status?: string | null;
			/** The blockchain the endpoint is associated with */
			chain?: string | null;
			/** The specific network of the blockchain */
			network?: string | null;
			/** Whether the endpoint is a dedicated endpoint */
			is_dedicated?: boolean | null;
			/** Whether the endpoint is a flat rate endpoint */
			is_flat_rate?: boolean | null;
			/** Whether the endpoint is a multichain endpoint */
			is_multichain?: boolean | null;
			/** The HTTP URL to access the endpoint */
			http_url?: string | null;
			/** The WebSocket URL to access the endpoint */
			wss_url?: string | null;
			/** An array of tags associated with the endpoint */
			tags?: Array<{
				/** The unique identifier for the tag */
				tag_id?: number | null;
				/** The label/name of the tag */
				label?: string | null;
			}> | null;
		}> | null;
		/** Pagination details for the response */
		pagination?: {
			/** The total number of endpoints matching the query */
			total?: number | null;
			/** The maximum number of endpoints returned per page */
			limit?: number | null;
			/** The number of endpoints skipped */
			offset?: number | null;
		} | null;
		/** An error message if any issue occurs */
		error?: string | null;
	};
	'endpoints.listLogs': {
		/** An array of log entries which contains the following fields: */
		data?: Array<{
			/** The timestamp when the log was recorded */
			timestamp?: string | null;
			/** The name of the method invoked */
			method?: string | null;
			/** The name of the network on which the method was called */
			network?: string | null;
			/** The HTTP method used for the request */
			http_method?: string | null;
			/** The HTTP status code returned by the request */
			status?: number | null;
			/** The application-specific error code returned */
			error_code?: number | null;
			/** The unique identifier for the request */
			request_id?: string | null;
			/** The request URL */
			url?: string | null;
			/** Additional error details if available (nullable) */
			details?: string | null;
		}> | null;
		/** A cursor string used for pagination to fetch the next set of logs */
		next_at?: string | null;
	};
	'endpoints.methodRateLimits.create': {
		/** The data object which contains the following fields: */
		data?: {
			/** A unique identifier for the rate limiter */
			id?: string | null;
			/** The time interval for the rate limit */
			interval?: string | null;
			/** A list of methods the rate limiter applies to */
			methods?: Array<QuickNodeJsonValue> | null;
			/** Whether the rate limit applies separately to each client IP (true) or to the endpoint as a whole (false) */
			limit_by_ip?: boolean | null;
			/** The maximum number of requests allowed within the specified interval */
			rate?: number | null;
			/** The current status of the rate limiter */
			status?: string | null;
			/** The timestamp when the rate limiter was created in second */
			created?: string | null;
		} | null;
		/** A field containing an error message if any issue occurs */
		error?: string | null;
	};
	'endpoints.methodRateLimits.delete': {
		/** A message indicating the result of the operation */
		data?: string | null;
		/** A field containing an error message if any issue occurs */
		error?: string | null;
	};
	'endpoints.methodRateLimits.list': {
		/** The data object which contains the following fields: */
		data?: {
			/** An array of rate limiter configurations */
			rate_limiters?: Array<{
				/** A unique identifier for the rate limiter */
				id?: string | null;
				/** The time interval for the rate limit */
				interval?: string | null;
				/** A list of method names to which the rate limiter applies */
				methods?: Array<QuickNodeJsonValue> | null;
				/** Whether the rate limit applies separately to each client IP (true) or to the endpoint as a whole (false) */
				limit_by_ip?: boolean | null;
				/** The number of allowed requests within the specified interval */
				rate?: number | null;
				/** The current status of the rate limiter */
				status?: string | null;
				/** The timestamp when the rate limiter was created in second */
				created?: string | null;
			}> | null;
		} | null;
		/** A field containing an error message if any issue occurs */
		error?: string | null;
	};
	'endpoints.methodRateLimits.update': {
		/** The data object which contains the following fields: */
		data?: {
			/** A unique identifier for the rate limiter */
			id?: string | null;
			/** The time interval for the rate limit */
			interval?: string | null;
			/** A list of methods the rate limiter applies to */
			methods?: Array<QuickNodeJsonValue> | null;
			/** Whether the rate limit applies separately to each client IP (true) or to the endpoint as a whole (false) */
			limit_by_ip?: boolean | null;
			/** The maximum number of requests allowed within the specified interval */
			rate?: number | null;
			/** The current status of the rate limiter */
			status?: string | null;
			/** The timestamp when the rate limiter was created in second */
			created?: string | null;
		} | null;
		/** A field containing an error message if any issue occurs */
		error?: string | null;
	};
	'endpoints.rateLimits.delete': {
		/** The data object which contains the result of the operation */
		data?: {
			/** Indicates whether the endpoint rate limit was deleted */
			success?: boolean | null;
		} | null;
		/** A field containing an error message if any issue occurs */
		error?: string | null;
	};
	'endpoints.rateLimits.get': {
		/** The data object which contains the endpoint rate limit configuration */
		data?: {
			/** An array of endpoint rate limit configurations */
			rate_limits?: Array<{
				/** The rate limit bucket, such as rps, rpm, or rpd */
				bucket?: string | null;
				/** The rate limit value for the bucket */
				rate_limit?: number | null;
				/** The source of the rate limit, such as plan_default or user_override */
				source?: string | null;
				/** The unique identifier for a user-set endpoint rate limit override. This field is returned for user_override rate limits and can be used to delete a specific endpoint rate limit. */
				id?: string | null;
			}> | null;
			/** Whether the endpoint rate limits apply to each client IP address */
			limit_by_ip?: boolean | null;
		} | null;
		/** A field containing an error message if any issue occurs */
		error?: string | null;
	};
	'endpoints.rateLimits.update': {
		/** The data object which contains the following fields: */
		data?: {
			/** The limits object which contains the following fields: */
			limits?: {
				/** The maximum number of requests allowed per second. A value of -1 indicates that no endpoint-level override is set for this bucket. */
				rps?: number | null;
				/** The maximum number of requests allowed per day. A value of -1 indicates that no endpoint-level override is set for this bucket. */
				rpd?: number | null;
				/** The maximum number of requests allowed per minute. A value of -1 indicates that no endpoint-level override is set for this bucket. */
				rpm?: number | null;
			} | null;
			/** Whether the endpoint rate limits apply to each client IP address */
			limit_by_ip?: boolean | null;
		} | null;
		/** A field containing an error message if any issue occurs */
		error?: string | null;
	};
	'endpoints.security.createDomainMask': {
		/** The data object which contains the following fields: */
		data?: {
			/** A unique identifier for the domain mask */
			id?: string | null;
			/** The domain mask that you used to mask your endpoint */
			domain_mask?: string | null;
		} | null;
		/** A field containing an error message if any issue occurs */
		error?: string | null;
	};
	'endpoints.security.createIp': {
		/** The data object which contains the following fields: */
		data?: {
			/** A unique identifier for the IP rule */
			id?: string | null;
			/** The IP address that is allowed to access the API endpoint */
			ip?: string | null;
		} | null;
		/** A field containing an error message if any issue occurs */
		error?: string | null;
	};
	'endpoints.security.createJwt': {
		/** The data object which contains the following fields: */
		data?: {
			/** A unique identifier for the JWT configuration */
			id?: string | null;
			/** The public key used to verify the JWT token */
			public_key?: string | null;
			/** The key identifier (KID) associated with the public key */
			kid?: string | null;
			/** A human-readable name for the JWT configuration */
			name?: string | null;
		} | null;
		/** A field containing an error message if any issue occurs */
		error?: string | null;
	};
	'endpoints.security.createReferrer': {
		/** The data object which contains the following fields: */
		data?: {
			/** A unique identifier for the referrer */
			id?: string | null;
			/** The URL or domain that is allowed to access the specific API endpoint. Only requests coming from this referrer will be permitted */
			referrer?: string | null;
		} | null;
		/** A field containing an error message if any issue occurs */
		error?: string | null;
	};
	'endpoints.security.createRequestFilter': {
		/** Contains the created request filter details */
		data?: {
			/** The unique identifier (UUID) of the newly created request filter */
			id?: string | null;
		} | null;
		/** Contains error details if the request failed; null if successful */
		error?: string | null;
	};
	'endpoints.security.createToken': {
		/** The data object which contains the following fields: */
		data?: {
			/** A unique identifier for the token */
			id?: string | null;
			/** The generated token string used for authentication */
			token?: string | null;
		} | null;
		/** A field containing an error message if any issue occurs */
		error?: string | null;
	};
	'endpoints.security.deleteDomainMask': {
		/** Represent successfully deleted the existing endpoint domain mask */
		data?: boolean | null;
		/** A field containing an error message if any issue occurs */
		error?: string | null;
	};
	'endpoints.security.deleteIp': {
		/** Represent successfully deleted the existing endpoint IP */
		data?: boolean | null;
		/** A field containing an error message if any issue occurs */
		error?: string | null;
	};
	'endpoints.security.deleteJwt': {
		/** Represent successfully deleted the existing endpoint jwt */
		data?: boolean | null;
		/** A field containing an error message if any issue occurs */
		error?: string | null;
	};
	'endpoints.security.deleteReferrer': {
		/** Represent successfully deleted the existing endpoint referrer */
		data?: boolean | null;
		/** A field containing an error message if any issue occurs */
		error?: string | null;
	};
	'endpoints.security.deleteRequestFilter': {
		/** QuickNode accepted the call; it answered with no body. */
		success: true;
	};
	'endpoints.security.deleteToken': {
		/** Represent successfully deleted the existing endpoint token */
		data?: boolean | null;
		/** A field containing an error message if any issue occurs */
		error?: string | null;
	};
	'endpoints.security.get': {
		/** Contains the security state of the endpoint */
		data?: {
			/** Security feature toggles for the endpoint */
			options?: {
				/** Whether token-based authentication is enabled */
				tokens?: boolean | null;
				/** Whether referrer-based restrictions are enabled */
				referrers?: boolean | null;
				/** Whether JWT-based authentication is enabled */
				jwts?: boolean | null;
				/** Whether IP-based restrictions are enabled */
				ips?: boolean | null;
				/** Whether domain mask restrictions are enabled */
				domainMasks?: boolean | null;
				/** Whether HSTS is enabled */
				hsts?: boolean | null;
				/** Whether CORS is enabled */
				cors?: boolean | null;
				/** Whether response logging is enabled */
				responseLogging?: boolean | null;
				/** Whether request filters are enabled */
				requestFilters?: boolean | null;
				/** IP custom header configuration */
				ipCustomHeader?: {
					/** The IP custom header value; null if not set */
					value?: string | null;
				} | null;
			} | null;
			/** An array of authentication token objects; null if none configured */
			tokens?: Array<{
				/** The unique identifier (UUID) of the token */
				id?: string | null;
				/** The authentication token value */
				token?: string | null;
			}> | null;
			/** An array of JWT configuration objects; null if none configured */
			jwts?: Array<QuickNodeJsonValue> | null;
			/** An array of allowed referrer entries; null if none configured */
			referrers?: Array<QuickNodeJsonValue> | null;
			/** An array of domain mask entries; null if none configured */
			domain_masks?: Array<QuickNodeJsonValue> | null;
			/** An array of allowed IP entries; null if none configured */
			ips?: Array<QuickNodeJsonValue> | null;
			/** An array of request filter objects; null if none configured */
			request_filters?: Array<{
				/** The unique identifier (UUID) of the request filter */
				id?: string | null;
				/** An array of whitelisted method names */
				method?: Array<QuickNodeJsonValue> | null;
				/** Parameter constraints for the filter */
				params?: Record<string, QuickNodeJsonValue> | null;
			}> | null;
		} | null;
		/** Contains error details if the request failed; null if successful */
		error?: string | null;
	};
	'endpoints.security.getOptions': {
		/** The data object which contains the following fields: */
		data?: {
			/** Represents the security options */
			option?: string | null;
			/** Indicates the status of the option. Possible values: enabled, disabled */
			status?: string | null;
		} | null;
		/** A field containing an error message if any issue occurs */
		error?: string | null;
	};
	'endpoints.security.replaceRequestFilter': {
		/** QuickNode accepted the call; it answered with no body. */
		success: true;
	};
	'endpoints.security.updateOptions': {
		/** The data object which contains the following fields: */
		data?: {
			/** Represents the security options */
			option?: string | null;
			/** Indicates the status of the option. Possible values: enabled, disabled */
			status?: string | null;
		} | null;
		/** A field containing an error message if any issue occurs */
		error?: string | null;
	};
	'endpoints.setIpHeader': {
		/** Contains the updated IP custom header details */
		data?: {
			/** The name of the IP custom header that was set */
			header_name?: string | null;
		} | null;
		/** Contains error details if the request failed; null if successful */
		error?: string | null;
	};
	'endpoints.setStatus': {
		/** The updated status of the endpoint (either 'active' or 'paused') */
		data?: string | null;
		/** Contains error details if the request failed; null if successful */
		error?: string | null;
	};
	'endpoints.tags.create': {
		/** The data object which contains the following fields: */
		data?: {
			/** An array containing the newly created tag */
			tags?: Array<{
				/** The unique identifier for the endpoint-tag relationship */
				id?: number | null;
				/** The unique identifier for the newly created tag */
				tag_id?: number | null;
				/** The account identifier associated with the tag */
				account_id?: number | null;
				/** The label/name of the newly created tag */
				label?: string | null;
				/** The timestamp when the tag was created */
				created_at?: string | null;
				/** The timestamp when the tag was last updated */
				updated_at?: string | null;
				/** The endpoint identifier associated with the tag */
				endpoint_id?: number | null;
			}> | null;
		} | null;
		/** Contains error information, if any */
		error?: string | null;
	};
	'endpoints.tags.delete': {
		/** Contains the result of the tag deletion */
		data?: {
			/** Whether the tag was successfully deleted from the endpoint */
			success?: boolean | null;
		} | null;
		/** Contains error details if the request failed; null if successful */
		error?: string | null;
	};
	'endpoints.tags.list': {
		/** The data object which contains the following fields: */
		data?: {
			/** An array of tags associated with the endpoint */
			tags?: Array<{
				/** The unique identifier for the endpoint-tag relationship */
				id?: number | null;
				/** The unique identifier for the tag */
				tag_id?: number | null;
				/** The account identifier associated with the tag */
				account_id?: number | null;
				/** The label/name of the tag */
				label?: string | null;
				/** The timestamp when the tag was created */
				created_at?: string | null;
				/** The timestamp when the tag was last updated */
				updated_at?: string | null;
				/** The endpoint identifier associated with the tag */
				endpoint_id?: number | null;
			}> | null;
		} | null;
		/** Contains error information, if any */
		error?: string | null;
	};
	'endpoints.update': {
		/** Indicates whether the updation is done or not */
		data?: boolean | null;
		/** Contains error information, if any */
		error?: string | null;
	};
	'ipfs.gateways.create': {
		/** An integer that represents the unique identifier of a specified gateway */
		id?: number | null;
		/** A string that represents the universally unique identifier (UUID) of the new dedicated gateway. UUIDs are used to identify resources uniquely */
		uuid?: string | null;
		/** The date and time when the specified gateway was created */
		createdAt?: string | null;
		/** The date and time when the specified gateway was last updated */
		updatedAt?: string | null;
		/** A string that specifies the name of the specified gateway. It is a human-readable identifier for the gateway */
		name?: string | null;
		/** The domain associated with the gateway */
		domain?: string | null;
		/** The status of the gateway */
		status?: string | null;
		/** A boolean value that indicates whether the specified gateway is private or not. If set to true, the gateway is private and not publicly accessible. If set to false, the gateway is public and can be accessed by authorized users */
		isPrivate?: boolean | null;
		/** A boolean value that indicates whether the specified gateway is enabled or not. If set to true, it means the gateway is currently enabled and operational. If set to false, it means the gateway is disabled and not functioning */
		isEnabled?: boolean | null;
	};
	'ipfs.gateways.delete': {
		/** A boolean value indicating the result of the deletion operation. If the value is true, it means the deletion was successful. If the value is false, it means the deletion failed or the specified gateway does not exist */
		result?: boolean | null;
	};
	'ipfs.gateways.get': {
		/** An integer that represents the unique identifier of a specified gateway */
		id?: number | null;
		/** A string that represents the universally unique identifier (UUID) of the specified gateway. UUIDs are used to identify resources uniquely */
		uuid?: string | null;
		/** The date and time when the specified gateway was created */
		createdAt?: string | null;
		/** The date and time when the specified gateway was last updated */
		updatedAt?: string | null;
		/** A string that specifies the name of the specified gateway. It is a human-readable identifier for the gateway */
		name?: string | null;
		/** The domain associated with the gateway */
		domain?: string | null;
		/** The status of the gateway */
		status?: string | null;
		/** A boolean value that indicates whether the specified gateway is private or not. If set to true, it means the gateway is private and not publicly accessible. If set to false, it means the gateway is public and can be accessed by authorized users */
		isPrivate?: boolean | null;
		/** A boolean value that indicates whether the specified gateway is enabled or not. If set to true, it means the gateway is currently enabled and operational. If set to false, it means the gateway is disabled and not functioning */
		isEnabled?: boolean | null;
	};
	'ipfs.gateways.list': Array<{
		/** An integer that represents the unique identifier of a dedicated gateway */
		id?: number | null;
		/** A string that represents the universally unique identifier (UUID) of the dedicated gateway. UUIDs are used to identify resources uniquely */
		uuid?: string | null;
		/** The date and time when the dedicated gateway was created */
		createdAt?: string | null;
		/** The date and time when the dedicated gateway was last updated */
		updatedAt?: string | null;
		/** The Quicknode account id */
		qnAccountId?: string | null;
		/** A string that specifies the name of the dedicated gateway. It is a human-readable identifier for the gateway */
		name?: string | null;
		/** The domain associated with the gateway */
		domain?: string | null;
		/** The status of the gateway */
		status?: string | null;
		/** A boolean value that indicates whether the dedicated gateway is private or not. If set to true, it means the gateway is private and not publicly accessible. If set to false, it means the gateway is public and can be accessed by authorized users */
		isPrivate?: boolean | null;
		/** A boolean value that indicates whether the dedicated gateway is enabled or not. If set to true, it means the gateway is currently enabled and operational. If set to false, it means the gateway is disabled and not functioning */
		isEnabled?: boolean | null;
		/** The canonical name record id */
		cnameRecordId?: string | null;
	}>;
	'ipfs.gateways.update': {
		/** The name of the gateway */
		name?: string | null;
		/** A boolean value indicating whether the gateway is private or not. If true, it means the gateway is private and not publicly accessible. If false, it means the gateway is public and can be accessed by authorized users */
		isPrivate?: boolean | null;
		/** A boolean value indicating whether the gateway is enabled or disabled. If true, it means the gateway is currently enabled and operational. If false, it means the gateway is disabled and not functioning */
		isEnabled?: boolean | null;
		/** The unique identifier of the gateway */
		id?: number | null;
		/** The domain associated with the gateway */
		domain?: string | null;
		/** The status of the gateway */
		status?: string | null;
		/** The universally unique identifier (UUID) of the gateway. UUIDs are used to identify resources uniquely */
		uuid?: string | null;
		/** The date and time when the gateway was created */
		createdAt?: string | null;
		/** The date and time when the gateway was last updated */
		updatedAt?: string | null;
	};
	'ipfs.getDailyUsage': Array<{
		/** Indicates the date for which the usage data is provided */
		date?: string | null;
		/** The number of request sent on that particular day */
		requestCount?: number | null;
		/** Represents the amount of storage used by the account */
		storageBytes?: number | null;
		/** Indicates the amount of bandwidth used by the account */
		bandwidthBytes?: number | null;
	}>;
	'ipfs.getUsage': {
		/** Indicates the time interval for which the usage data is provided. It can be day, month or year */
		interval?: string | null;
		/** Specifies the start time of the usage interval */
		startTime?: string | null;
		/** Specifies the end time of the usage interval. In the given response */
		endTime?: string | null;
		/** Represents the amount of storage used by the account within the specified time interval */
		storageBytes?: (string | number) | null;
		/** Indicates the amount of bandwidth used by the account within the specified time interval */
		bandwidthBytes?: (string | number) | null;
		/** Bandwidth used through each dedicated gateway in the window, by gateway name. */
		gateways?: Record<string, QuickNodeJsonValue> | null;
	};
	'ipfs.objects.get': FileOutput;
	'ipfs.objects.upload': {
		/** Represents the ID of the request */
		requestid?: string | null;
		/** Describes the status of the uploaded object */
		status?: string | null;
		/** Specifies the date and time when the uploaded object was created */
		created?: string | null;
		/** The details of the uploaded object */
		pin?: {
			/** Represents the CID associated with the uploaded object */
			cid?: string | null;
			/** Specifies the name associated with the uploaded object */
			name?: string | null;
			/** A list of string values representing the origins of the uploaded object */
			origins?: Array<QuickNodeJsonValue> | null;
			/** Contains details about the meta information of the uploaded object */
			meta?: Record<string, QuickNodeJsonValue> | null;
		} | null;
		/** The additional information about the uploaded object */
		info?: {
			/** Represents the size of the uploaded object */
			size?: string | null;
		} | null;
		/** An array having information about delegates or additional parties involved in the upload process */
		delegates?: string | null;
	};
	'ipfs.pins.create': {
		/** Represents the ID of the request */
		requestId?: string | null;
		/** Describes the status of the pinned object */
		status?: string | null;
		/** Represents the CID associated with the pinned object */
		cid?: string | null;
		/** Specifies the name associated with the pinned object */
		name?: string | null;
		/** A list of string values representing the origins of the pinned object */
		origins?: string | null;
		/** Contains details about the meta information of the pinned object */
		meta?: {
			/** Represents a test-related detail about the pinned object */
			test?: string | null;
			/** Contains additional details about the pinned object */
			morevalue?: {
				/** Describes the location associated with the pinned object */
				location?: string | null;
			} | null;
		} | null;
		/** Represents the UUID (Universally Unique Identifier) of the pinned object */
		uuid?: string | null;
		/** Specifies the date and time when the pinned object was created */
		createdAt?: string | null;
		/** Indicates the date and time when the pinned object was last updated */
		updatedAt?: string | null;
		/** Represents the content type of the pinned object */
		contentType?: null;
		/** Represents the size of the pinned object */
		size?: null;
	};
	'ipfs.pins.delete': {
		/** It returns true if the pinned object is deleted successfully. Otherwise, returns false */
		status?: QuickNodeJsonValue | null;
	};
	'ipfs.pins.get': {
		/** Represents the ID of the pinned object */
		id?: number | null;
		/** Represents the Universally Unique Identifier (UUID) of the pinned object */
		uuid?: string | null;
		/** Specifies the date and time when the pinned object was created */
		createdAt?: string | null;
		/** Indicates the date and time when the pinned object was last updated */
		updatedAt?: string | null;
		/** Represents the ID of the request associated with the pinned object */
		requestId?: string | null;
		/** Represents the Content Identifier (CID) associated with the pinned object */
		cid?: string | null;
		/** Specifies the name associated with the pinned object */
		name?: string | null;
		/** Represents the content type of the pinned object */
		contentType?: string | null;
		/** Represents the size of the pinned object */
		size?: string | null;
		/** Represents the origins of the pinned object */
		origins?: Array<QuickNodeJsonValue> | null;
		/** Describes the status of the pinned object */
		status?: string | null;
		/** Contains details about the metadata of the pinned object */
		meta?: Record<string, QuickNodeJsonValue> | null;
	};
	'ipfs.pins.list': {
		/** A list of data containing information about each pinned object */
		data?: Array<{
			/** Represents the ID of the pinned object */
			id?: number | null;
			/** Represents the Universally Unique Identifier (UUID) of the pinned object */
			uuid?: string | null;
			/** Specifies the date and time when the pinned object was created */
			createdAt?: string | null;
			/** Indicates the date and time when the pinned object was last updated */
			updatedAt?: string | null;
			/** Represents the ID of the request associated with the pinned object */
			requestId?: string | null;
			/** Represents the Content Identifier (CID) associated with the pinned object */
			cid?: string | null;
			/** Specifies the name associated with the pinned object */
			name?: string | null;
			/** Represents the content type of the pinned object */
			contentType?: string | null;
			/** Represents the size of the pinned object */
			size?: string | null;
			/** Represents the origins of the pinned object */
			origins?: Array<QuickNodeJsonValue> | null;
			/** Describes the status of the pinned object */
			status?: string | null;
			/** Contains details about the metadata of the pinned object */
			meta?: Record<string, QuickNodeJsonValue> | null;
			/** The source of the object */
			source?: string | null;
			/** The parent id */
			parentId?: string | null;
			/** The type of the object */
			type?: string | null;
			/** The path of the object */
			path?: string | null;
		}> | null;
		/** Represents the total number of items in the response */
		totalItems?: number | null;
		/** Represents the total number of pages in the response */
		totalPages?: number | null;
		/** The page number of results that were returned with this response */
		pageNumber?: number | null;
	};
	'ipfs.pins.update': {
		/** Represents the ID of the request */
		requestId?: string | null;
		/** Describes the status of the pinned object after the update */
		status?: string | null;
		/** Represents the CID associated with the pinned object */
		cid?: string | null;
		/** Specifies the updated name associated with the pinned object */
		name?: string | null;
		/** A list of string values representing the origins of the pinned object */
		origins?: string | null;
		/** Contains details about the updated metadata of the pinned object */
		meta?: {
			/** Represents a test-related detail about the pinned object */
			test?: string | null;
			/** Contains additional details about the pinned object */
			morevalue?: {
				/** Describes the updated location associated with the pinned object */
				location?: string | null;
			} | null;
		} | null;
		/** Represents the UUID (Universally Unique Identifier) of the pinned object */
		uuid?: string | null;
		/** Specifies the date and time when the pinned object was created */
		createdAt?: string | null;
		/** Indicates the date and time when the pinned object was last updated */
		updatedAt?: string | null;
		/** Represents the content type of the pinned object */
		contentType?: null;
		/** Represents the size of the pinned object */
		size?: null;
	};
	'kv.lists.addItem': {
		/** Response status code */
		code?: number | null;
		/** Response message */
		msg?: string | null;
		/** No additional data */
		data?: QuickNodeJsonValue | null;
	};
	'kv.lists.contains': {
		/** The data object which contains the following fields: */
		data?: {
			/** Indicates whether the specified item is present in the Key-Value Store list */
			exists?: boolean | null;
		} | null;
	};
	'kv.lists.create': {
		/** Response status code */
		code?: number | null;
		/** Response message */
		msg?: string | null;
		/** No additional data */
		data?: QuickNodeJsonValue | null;
	};
	'kv.lists.delete': {
		/** Response status code */
		code?: number | null;
		/** Response message */
		msg?: string | null;
		/** No additional data */
		data?: QuickNodeJsonValue | null;
	};
	'kv.lists.get': {
		/** The data object which contains the following fields: */
		data?: {
			/** Retrieves an array of items from a specific Key-Value Store list */
			items?: Array<string> | null;
		} | null;
	};
	'kv.lists.list': {
		/** The data object which contains the following fields: */
		data?: {
			/** Retrieves an array of Key-Value Store list keys */
			keys?: Array<string> | null;
		} | null;
	};
	'kv.lists.removeItem': {
		/** Response status code */
		code?: number | null;
		/** Response message */
		msg?: string | null;
		/** No additional data */
		data?: QuickNodeJsonValue | null;
	};
	'kv.lists.update': {
		/** Response status code */
		code?: number | null;
		/** Response message */
		msg?: string | null;
		/** No additional data */
		data?: QuickNodeJsonValue | null;
	};
	'kv.values.bulkUpdate': {
		/** Response status code */
		code?: number | null;
		/** Response message */
		msg?: string | null;
		/** No additional data */
		data?: QuickNodeJsonValue | null;
	};
	'kv.values.create': {
		/** Response status code */
		code?: number | null;
		/** Response message */
		msg?: string | null;
		/** No additional data */
		data?: QuickNodeJsonValue | null;
	};
	'kv.values.delete': {
		/** Response status code */
		code?: number | null;
		/** Response message */
		msg?: string | null;
		/** No additional data */
		data?: QuickNodeJsonValue | null;
	};
	'kv.values.get': {
		/** The data object which contains the following fields: */
		data?: {
			/** The value associated with the specified key */
			value?: string | null;
		} | null;
	};
	'kv.values.list': {
		/** Response status code. */
		code?: number | null;
		/** Response message. */
		msg?: string | null;
		/** An array of stored key-value pairs. */
		data?: Array<{
			/** The stored key. */
			key?: string | null;
			/** The value associated with the key. */
			value?: string | null;
		}> | null;
		/** Pagination cursor returned with the data array. */
		cursor?: string | null;
	};
	'metrics.get': {
		/** An array of metric objects, each containing a tag and its associated data points */
		data?: Array<{
			/** An array of strings identifying the metric group (e.g., network name) */
			tag?: Array<QuickNodeJsonValue> | null;
			/** An array of [timestamp, value] pairs representing the metric data points */
			data?: Array<QuickNodeJsonValue> | null;
		}> | null;
		/** Contains error details if the request failed; null if successful */
		error?: string | null;
	};
	'metrics.getErrorSummary': {
		/** Response data. Null when the request fails. */
		data?: {
			/** Effective start of the returned time range, in ISO 8601 format. */
			from?: string | null;
			/** Effective end of the returned time range, in ISO 8601 format. */
			to?: string | null;
			/** Aggregate totals for the selected time range. */
			totals?: {
				/** Number of RPC errors. */
				rpc_errors?: number | null;
				/** Number of HTTP errors. */
				http_errors?: number | null;
			} | null;
			/** Opaque continuation cursor. Present when another page is available. Pass it unchanged as cursor. */
			next_cursor?: string | null;
			/** Grouped results. Present when grouping is requested; can be empty. */
			breakdown?: Array<{
				/** RPC method name. In a breakdown, present when grouping by method. */
				method?: string | null;
				/** Error kind: rpc or http. */
				kind?: string | null;
				/** Number of errors in this group. */
				count?: number | null;
			}> | null;
		} | null;
		/** Error message on failure; null on success. */
		error?: string | null;
	};
	'metrics.getTrafficSummary': {
		/** Response data. Null when the request fails. */
		data?: {
			/** Effective start of the returned time range, in ISO 8601 format. */
			from?: string | null;
			/** Effective end of the returned time range, in ISO 8601 format. */
			to?: string | null;
			/** Aggregate totals for the selected time range. */
			totals?: {
				/** Number of successful requests. */
				successful_requests?: number | null;
				/** Number of bytes transferred. */
				bytes?: number | null;
				/** Credits consumed by requests. */
				request_credits?: number | null;
				/** Credits consumed by transferred bytes. */
				bytes_credits?: number | null;
				/** Total API credits consumed. */
				credits?: number | null;
				/** Number of distinct active methods. */
				active_methods?: number | null;
			} | null;
			/** Grouped results. Present when grouping is requested; can be empty. */
			breakdown?: Array<{
				/** RPC method name. In a breakdown, present when grouping by method. */
				method?: string | null;
				/** Number of successful requests. */
				successful_requests?: number | null;
				/** Number of bytes transferred. */
				bytes?: number | null;
				/** Credits consumed by requests. */
				request_credits?: number | null;
				/** Credits consumed by transferred bytes. */
				bytes_credits?: number | null;
				/** Total API credits consumed. */
				credits?: number | null;
				/** Number of distinct active methods. */
				active_methods?: number | null;
				/** Endpoint UUID; present when grouping by endpoint. */
				endpoint?: string | null;
			}> | null;
			/** Opaque continuation cursor. Present when another page is available. Pass it unchanged as cursor. */
			next_cursor?: string | null;
		} | null;
		/** Error message on failure; null on success. */
		error?: string | null;
	};
	'sql.getSchema': Record<string, QuickNodeJsonValue>;
	'sql.query': Record<string, QuickNodeJsonValue>;
	'streams.activate': {
		/** HTTP status code (200 for success) */
		code?: number | null;
		/** Confirmation message */
		msg?: string | null;
		/** No additional data returned */
		data?: QuickNodeJsonValue | null;
	};
	'streams.create': {
		/** Unique stream identifier (UUID) */
		id?: string | null;
		/** Stream name */
		name?: string | null;
		/** Blockchain network */
		network?: string | null;
		/** Dataset type */
		dataset?: string | null;
		/** Deployment region */
		region?: string | null;
		/** Base64-encoded filter function (if configured) */
		filter_function?: string | null;
		/** Starting block number (epoch for validator_activity) */
		start_range?: number | null;
		/** Ending block number, or epoch for validator_activity (null for continuous) */
		end_range?: number | null;
		/** Number of blocks per batch (epochs for validator_activity) */
		dataset_batch_size?: number | null;
		/** Whether elastic batching is enabled */
		elastic_batch_enabled?: boolean | null;
		/** Reorg detection setting (1 = enabled) */
		fix_block_reorgs?: number | null;
		/** Blocks to stay behind chain tip */
		keep_distance_from_tip?: number | null;
		/** Destination type (webhook, s3, azure, postgres) */
		destination?: string | null;
		/** Destination configuration (varies by type) */
		destination_attributes?: {
			/** Webhook endpoint URL */
			url?: string | null;
			/** Compression type (none or gzip) */
			compression?: string | null;
			/** Custom headers (if configured) */
			headers?: {
				Authorization?: string | null;
			} | null;
			/** Maximum retry attempts */
			max_retry?: number | null;
			/** Seconds between retries */
			retry_interval_sec?: number | null;
			/** Request timeout in seconds */
			post_timeout_sec?: number | null;
			mtls?: boolean | null;
			/** Auto-generated token for validating webhook authenticity */
			security_token?: string | null;
		} | null;
		/** Stream status (active or paused) */
		status?: string | null;
		/** Last delivered block from the data range (epoch for validator_activity) */
		sequence?: number | null;
		/** Hash of the current block being processed */
		current_hash?: string | null;
		/** Email for stream termination alerts */
		notification_email?: string | null;
		/** Additional destinations (if configured) */
		extra_destinations?: Array<QuickNodeJsonValue> | null;
		/** Your own identifier for the stream, or null if you have not set one */
		external_id?: string | null;
		/** Stream creation timestamp (ISO 8601) */
		created_at?: string | null;
		/** Last update timestamp (ISO 8601) */
		updated_at?: string | null;
	};
	'streams.delete': {
		/** HTTP status code (200 for success) */
		code?: number | null;
		/** Confirmation message */
		msg?: string | null;
		/** No additional data returned */
		data?: QuickNodeJsonValue | null;
	};
	'streams.deleteAll': {
		/** HTTP status code (200 for success) */
		code?: number | null;
		/** Confirmation message */
		msg?: string | null;
		/** No additional data returned */
		data?: QuickNodeJsonValue | null;
	};
	'streams.get': {
		/** Unique stream identifier (UUID) */
		id?: string | null;
		/** Stream name */
		name?: string | null;
		/** Blockchain network */
		network?: string | null;
		/** Dataset type */
		dataset?: string | null;
		/** Deployment region */
		region?: string | null;
		/** Base64-encoded filter function (if configured) */
		filter_function?: string | null;
		/** Starting block number (epoch for validator_activity) */
		start_range?: number | null;
		/** Ending block number, or epoch for validator_activity (null for continuous) */
		end_range?: number | null;
		/** Number of blocks per batch (epochs for validator_activity) */
		dataset_batch_size?: number | null;
		/** Whether elastic batching is enabled */
		elastic_batch_enabled?: boolean | null;
		/** Reorg detection setting (1 = enabled) */
		fix_block_reorgs?: number | null;
		/** Blocks to stay behind chain tip */
		keep_distance_from_tip?: number | null;
		/** Destination type (webhook, s3, azure, postgres) */
		destination?: string | null;
		/** Destination configuration (varies by type) */
		destination_attributes?: {
			/** Webhook endpoint URL */
			url?: string | null;
			/** Compression type (none or gzip) */
			compression?: string | null;
			/** Custom headers (if configured) */
			headers?: {
				Authorization?: string | null;
			} | null;
			/** Maximum retry attempts */
			max_retry?: number | null;
			/** Seconds between retries */
			retry_interval_sec?: number | null;
			/** Request timeout in seconds */
			post_timeout_sec?: number | null;
			/** Whether Quicknode authenticates to this endpoint with its client certificate (mutual TLS) */
			mtls?: boolean | null;
			/** Auto-generated token for validating webhook authenticity */
			security_token?: string | null;
		} | null;
		/** Stream status (active or paused) */
		status?: string | null;
		/** Last delivered block from the data range (epoch for validator_activity) */
		sequence?: number | null;
		/** Hash of the current block being processed */
		current_hash?: string | null;
		/** Email for stream termination alerts */
		notification_email?: string | null;
		/** Additional destinations (if configured) */
		extra_destinations?: Array<QuickNodeJsonValue> | null;
		/** Stream creation timestamp (ISO 8601) */
		created_at?: string | null;
		/** Last update timestamp (ISO 8601) */
		updated_at?: string | null;
	};
	'streams.getEnabledCount': {
		/** Total count of enabled (active) streams in your account */
		total?: number | null;
	};
	'streams.list': {
		/** Array of stream objects */
		data?: Array<{
			/** Unique stream identifier (UUID) */
			id?: string | null;
			/** Stream name */
			name?: string | null;
			/** Blockchain network */
			network?: string | null;
			/** Dataset type */
			dataset?: string | null;
			/** Deployment region */
			region?: string | null;
			/** Base64-encoded filter function (if configured) */
			filter_function?: string | null;
			/** Starting block number (epoch for validator_activity) */
			start_range?: number | null;
			/** Ending block number, or epoch for validator_activity (null for continuous) */
			end_range?: number | null;
			/** Number of blocks per batch (epochs for validator_activity) */
			dataset_batch_size?: number | null;
			/** Whether elastic batching is enabled */
			elastic_batch_enabled?: boolean | null;
			/** Reorg detection setting (1 = enabled) */
			fix_block_reorgs?: number | null;
			/** Blocks to stay behind chain tip */
			keep_distance_from_tip?: number | null;
			/** Destination type (webhook, s3, azure, postgres) */
			destination?: string | null;
			/** Destination configuration (varies by type) */
			destination_attributes?: {
				url?: string | null;
				compression?: string | null;
				max_retry?: number | null;
				retry_interval_sec?: number | null;
				post_timeout_sec?: number | null;
				mtls?: boolean | null;
				security_token?: string | null;
			} | null;
			/** Stream status (active or paused) */
			status?: string | null;
			/** Last delivered block from the data range (epoch for validator_activity) */
			sequence?: number | null;
			/** Hash of the current block being processed */
			current_hash?: string | null;
			/** Email for stream termination alerts */
			notification_email?: string | null;
			/** Additional destinations (if configured) */
			extra_destinations?: Array<QuickNodeJsonValue> | null;
			/** Stream creation timestamp (ISO 8601) */
			created_at?: string | null;
			/** Last update timestamp (ISO 8601) */
			updated_at?: string | null;
		}> | null;
		/** Pagination information */
		pageInfo?: {
			/** Total number of streams in your account */
			total?: number | null;
			/** Maximum number of streams returned */
			limit?: number | null;
			/** Number of streams skipped */
			offset?: number | null;
		} | null;
	};
	'streams.pause': {
		/** HTTP status code (200 for success) */
		code?: number | null;
		/** Confirmation message */
		msg?: string | null;
		/** No additional data returned */
		data?: QuickNodeJsonValue | null;
	};
	'streams.testFilter': {
		/** Any console logs output by your filter function */
		logs?: Array<QuickNodeJsonValue> | null;
		/** What the filter function returned for that block (any JSON; null when it returned nothing). */
		result?: QuickNodeJsonValue | null;
	};
	'streams.update': {
		/** Unique stream identifier (UUID) */
		id?: string | null;
		/** Stream name */
		name?: string | null;
		/** Blockchain network */
		network?: string | null;
		/** Dataset type */
		dataset?: string | null;
		/** Deployment region */
		region?: string | null;
		/** Base64-encoded filter function (if configured) */
		filter_function?: string | null;
		/** Starting block number (epoch for validator_activity) */
		start_range?: number | null;
		/** Ending block number, or epoch for validator_activity (null for continuous) */
		end_range?: number | null;
		/** Number of blocks per batch (epochs for validator_activity) */
		dataset_batch_size?: number | null;
		/** Whether elastic batching is enabled */
		elastic_batch_enabled?: boolean | null;
		/** Reorg detection setting (1 = enabled) */
		fix_block_reorgs?: number | null;
		/** Blocks to stay behind chain tip */
		keep_distance_from_tip?: number | null;
		/** Destination type (webhook, s3, azure, postgres) */
		destination?: string | null;
		/** Destination configuration (varies by type) */
		destination_attributes?: {
			url?: string | null;
			compression?: string | null;
			max_retry?: number | null;
			retry_interval_sec?: number | null;
			post_timeout_sec?: number | null;
			mtls?: boolean | null;
			security_token?: string | null;
		} | null;
		/** Stream status (active or paused) */
		status?: string | null;
		/** Last delivered block from the data range (epoch for validator_activity) */
		sequence?: number | null;
		/** Hash of the current block being processed */
		current_hash?: string | null;
		/** Email for stream termination alerts */
		notification_email?: string | null;
		/** Additional destinations (if configured) */
		extra_destinations?: Array<QuickNodeJsonValue> | null;
		/** Stream creation timestamp (ISO 8601) */
		created_at?: string | null;
		/** Last update timestamp (ISO 8601) */
		updated_at?: string | null;
	};
	'tags.delete': {
		/** Contains the result of the deletion */
		data?: Record<string, QuickNodeJsonValue> | null;
		/** Contains error details if the request failed; null if successful */
		error?: string | null;
	};
	'tags.list': {
		/** Contains the tags data */
		data?: {
			/** An array of tag objects */
			tags?: Array<{
				/** The unique identifier for the tag */
				id?: number | null;
				/** The label/name of the tag */
				label?: string | null;
				/** The number of endpoints associated with this tag */
				usage_count?: number | null;
			}> | null;
		} | null;
		/** Contains error details if the request failed; null if successful */
		error?: string | null;
	};
	'tags.update': {
		/** Contains the updated tag details */
		data?: {
			/** The unique identifier of the tag */
			id?: number | null;
			/** The updated label/name of the tag */
			label?: string | null;
			/** The number of endpoints currently using this tag */
			usage_count?: number | null;
		} | null;
		/** Contains error details if the request failed; null if successful */
		error?: string | null;
	};
	'teams.create': {
		/** The created team object containing the following fields: */
		data?: {
			/** A unique identifier for the created team */
			id?: number | null;
			/** The name of the created team */
			name?: string | null;
			/** The default role assigned to new team members (admin, viewer, or billing) */
			default_role?: string | null;
			/** The number of members in the team */
			members_count?: number | null;
		} | null;
		/** An error message if any issue occurs */
		error?: string | null;
	};
	'teams.delete': {
		/** The response object containing the following fields: */
		data?: {
			/** A message confirming the team was deleted successfully */
			message?: string | null;
		} | null;
		/** An error message if any issue occurs */
		error?: string | null;
	};
	'teams.get': {
		/** The team object containing the following fields: */
		data?: {
			/** A unique identifier for the team */
			id?: number | null;
			/** The name of the team */
			name?: string | null;
			/** The number of members in the team */
			members_count?: number | null;
			/** The default role assigned to new team members (admin, viewer, or billing) */
			default_role?: string | null;
			/** An array of active user objects in the team */
			users?: Array<{
				/** A unique identifier for the user */
				id?: number | null;
				/** The full name of the user */
				full_name?: string | null;
				/** The email address of the user */
				email?: string | null;
				/** The role of the user in the team (admin, viewer, or billing) */
				role?: string | null;
				/** The timestamp when the user was added to the team */
				created_at?: string | null;
				/** The status of the user (e.g., Active) */
				status?: string | null;
				/** The URL of the user's profile photo */
				photo_url?: string | null;
				/** Indicates if the user is the primary account user */
				account_primary_user?: boolean | null;
			}> | null;
			/** An array of pending invite objects */
			pending_invites?: Array<{
				/** A unique identifier for the pending invite */
				id?: number | null;
				/** The full name of the invited user */
				full_name?: string | null;
				/** The email address of the invited user */
				email?: string | null;
				/** The timestamp when the invite was created */
				created_at?: string | null;
				/** The status of the invite (e.g., Pending) */
				status?: string | null;
				/** The role assigned to the invited user (admin, viewer, or billing) */
				role?: string | null;
				/** The URL of the invited user's profile photo */
				photo_url?: string | null;
				/** Indicates if the invited user will be the primary account user */
				account_primary_user?: boolean | null;
			}> | null;
		} | null;
	};
	'teams.inviteMember': {
		/** The invited user object containing the following fields: */
		data?: {
			/** A unique identifier for the invited user */
			id?: number | null;
			/** The full name of the invited user */
			full_name?: string | null;
			/** The email address of the invited user */
			email?: string | null;
			/** The role assigned to the invited user (admin, viewer, or billing) */
			role?: string | null;
			/** The status of the invitation (e.g., Active, Pending) */
			status?: string | null;
		} | null;
		/** An error message if any issue occurs */
		error?: string | null;
	};
	'teams.list': {
		/** An array of team objects containing the following fields: */
		data?: Array<{
			/** A unique identifier for the team */
			id?: number | null;
			/** The name of the team */
			name?: string | null;
			/** The number of members in the team */
			members_count?: number | null;
			/** An array of user objects in the team */
			users?: Array<{
				/** A unique identifier for the user */
				id?: number | null;
				/** The full name of the user */
				full_name?: string | null;
				/** The email address of the user */
				email?: string | null;
				/** The role of the user in the team (admin, viewer, or billing) */
				role?: string | null;
				/** The timestamp when the user was added to the team */
				created_at?: string | null;
				/** The status of the user (e.g., Active, Pending) */
				status?: string | null;
				/** The URL of the user's profile photo */
				photo_url?: string | null;
			}> | null;
		}> | null;
	};
	'teams.listEndpoints': {
		/** An array of endpoint objects containing the following fields: */
		data?: Array<{
			/** A unique identifier for the endpoint */
			id?: number | null;
			/** The subdomain name of the endpoint */
			subdomain?: string | null;
			/** The blockchain the endpoint is associated with */
			chain?: string | null;
			/** The specific network of the blockchain */
			network?: string | null;
		}> | null;
	};
	'teams.listKvLists': {
		/** The Key-Value Store lists assigned to the team. */
		data?: Array<{
			/** The Key-Value Store key. */
			key?: string | null;
		}> | null;
		/** Null on success. For Console API errors, this field contains the error message. */
		error?: string | null;
	};
	'teams.listKvValues': {
		/** The Key-Value Store values assigned to the team. */
		data?: Array<{
			/** The Key-Value Store key. */
			key?: string | null;
		}> | null;
		/** Null on success. For Console API errors, this field contains the error message. */
		error?: string | null;
	};
	'teams.listStreams': {
		/** Streams assigned to this team. */
		data?: Array<{
			/** The Stream ID. */
			id?: string | null;
			/** The Stream name. */
			name?: string | null;
		}> | null;
		/** Null on success. For Console API errors, this field contains the error message. */
		error?: string | null;
	};
	'teams.listWebhooks': {
		/** The Webhooks assigned to the team. */
		data?: Array<{
			/** The Webhook ID. */
			id?: string | null;
			/** The Webhook name. */
			name?: string | null;
		}> | null;
		/** Null on success. For Console API errors, this field contains the error message. */
		error?: string | null;
	};
	'teams.removeMember': {
		/** The response object containing the following fields: */
		data?: {
			/** A message confirming the user was removed successfully */
			message?: string | null;
		} | null;
		/** An error message if any issue occurs */
		error?: string | null;
	};
	'teams.resendInvite': {
		/** The response object containing the following fields: */
		data?: {
			/** A message confirming the invitation was resent successfully */
			message?: string | null;
		} | null;
		/** An error message if any issue occurs */
		error?: string | null;
	};
	'teams.setEndpoints': {
		/** The response object containing the following fields: */
		data?: {
			/** Indicates whether the operation was successful */
			success?: boolean | null;
		} | null;
		/** An error message if any issue occurs */
		error?: string | null;
	};
	'teams.setKvLists': {
		/** The result of the assignment update. */
		data?: {
			/** True when the assignment update succeeds. */
			success?: boolean | null;
		} | null;
		/** Null on success. For Console API errors, this field contains the error message. */
		error?: string | null;
	};
	'teams.setKvValues': {
		/** The result of the assignment update. */
		data?: {
			/** True when the assignment update succeeds. */
			success?: boolean | null;
		} | null;
		/** Null on success. For Console API errors, this field contains the error message. */
		error?: string | null;
	};
	'teams.setStreams': {
		/** The result of the assignment update. */
		data?: {
			/** True when the assignment update succeeds. */
			success?: boolean | null;
		} | null;
		/** Null on success. For Console API errors, this field contains the error message. */
		error?: string | null;
	};
	'teams.setWebhooks': {
		/** The result of the assignment update. */
		data?: {
			/** True when the assignment update succeeds. */
			success?: boolean | null;
		} | null;
		/** Null on success. For Console API errors, this field contains the error message. */
		error?: string | null;
	};
	'toolingAccess.createToken': {
		/** An object which contains the following fields: */
		data?: {
			/** The URL of the Tooling Access endpoint the token authenticates against */
			endpoint_url?: string | null;
			/** The short-lived ES256 JWT used to authenticate RPC calls */
			token?: string | null;
			/** The timestamp when the token expires */
			expires_at?: string | null;
		} | null;
		/** An error message if any issue occurs */
		error?: string | null;
	};
	'toolingAccess.get': {
		/** An object which contains the following fields: */
		data?: {
			/** Whether Tooling Access is currently enabled for the account */
			enabled?: boolean | null;
			/** The unique identifier of the endpoint provisioned for Tooling Access */
			endpoint_id?: number | null;
			/** The URL of the endpoint provisioned for Tooling Access. May be present even when disabled if the account was previously provisioned */
			endpoint_url?: string | null;
			/** The timestamp when Tooling Access was enabled */
			enabled_at?: string | null;
		} | null;
		/** An error message if any issue occurs */
		error?: string | null;
	};
	'toolingAccess.update': {
		/** An object which contains the following fields: */
		data?: {
			/** Whether Tooling Access is enabled after the update */
			enabled?: boolean | null;
			/** The URL of the endpoint provisioned for Tooling Access */
			endpoint_url?: string | null;
		} | null;
		/** An error message if any issue occurs */
		error?: string | null;
	};
	'transactions.get': {
		/** Response data. Null when the request fails. */
		data?: {
			/** Whether a matching transaction submission was found. */
			exists?: boolean | null;
			/** Recorded transaction details; null when exists is false. */
			data?: {
				/** Network identifier. */
				network?: string | null;
				/** Transaction hash or signature. */
				transaction_hash?: string | null;
				/** Timestamp of the first recorded submission. */
				first_submitted_at?: string | null;
				/** Timestamp of the most recent recorded submission. */
				last_submitted_at?: string | null;
				/** Recorded transaction submission state; for example, submitted. This is not confirmation of inclusion or finality. */
				state?: string | null;
				/** Recorded attempts to submit this transaction. */
				attempts?: Array<{
					/** Timestamp of the submission attempt. */
					submitted_at?: string | null;
					/** Endpoint UUID for this attempt; not the numeric Admin API endpoint ID. */
					endpoint_id?: string | null;
					/** RPC method name. In a breakdown, present when grouping by method. */
					method?: string | null;
					/** Identifier of the recorded request. */
					request_id?: string | null;
					/** Optional request and response payloads, returned when include_payloads=true and available. */
					payloads?: {
						/** Recorded request payload as a JSON-encoded string. */
						request?: string | null;
						/** Recorded response payload as a JSON-encoded string. */
						response?: string | null;
					} | null;
				}> | null;
			} | null;
		} | null;
		/** Error message on failure; null on success. */
		error?: string | null;
	};
	'transactions.list': {
		/** Response data. Null when the request fails. */
		data?: {
			/** Effective start of the returned time range, in ISO 8601 format. */
			from?: string | null;
			/** Effective end of the returned time range, in ISO 8601 format. */
			to?: string | null;
			/** Transaction submissions matching the selected time range and filters. */
			transactions?: Array<{
				/** Network identifier. */
				network?: string | null;
				/** Transaction hash or signature. */
				transaction_hash?: string | null;
				/** Timestamp of the first recorded submission. */
				first_submitted_at?: string | null;
				/** Timestamp of the most recent recorded submission. */
				last_submitted_at?: string | null;
				/** Number of recorded submission attempts. */
				attempt_count?: number | null;
				/** Endpoint UUIDs associated with the submissions. These are not the numeric Admin API endpoint IDs. */
				endpoint_ids?: Array<QuickNodeJsonValue> | null;
				/** RPC method names used for submission. */
				methods?: Array<QuickNodeJsonValue> | null;
				/** Whether the transaction is marked as archived. */
				archive?: boolean | null;
				/** Block height when available; otherwise null. */
				height?: string | null;
				/** Recorded transaction submission state; for example, submitted. This is not confirmation of inclusion or finality. */
				state?: string | null;
			}> | null;
			/** Opaque continuation cursor. Present when another page is available. Pass it unchanged as cursor. */
			next_cursor?: string | null;
		} | null;
		/** Error message on failure; null on success. */
		error?: string | null;
	};
	'usage.getCreditsSummary': {
		/** Response data. Null when the request fails. */
		data?: {
			/** Effective start of the returned time range, in ISO 8601 format. */
			from?: string | null;
			/** Effective end of the returned time range, in ISO 8601 format. */
			to?: string | null;
			/** Aggregate totals for the selected time range. */
			totals?: {
				/** Total API credits consumed. */
				credits?: number | null;
			} | null;
		} | null;
		/** Error message on failure; null on success. */
		error?: string | null;
	};
	'usage.getRpc': {
		/** The data object which contains the following fields: */
		data?: {
			/** The number of credits used within the specified time period */
			credits_used?: number | null;
			/** The number of credits remaining in the account */
			credits_remaining?: number | null;
			/** The maximum number of credits available */
			limit?: number | null;
			/** The number of credits used beyond the limit */
			overages?: number | null;
			/** The start timestamp for the usage data in second in second */
			start_time?: number | null;
			/** The end timestamp for the usage data in second in second */
			end_time?: number | null;
		} | null;
		/** A string containing an error message, if any issues occur during the request */
		error?: string | null;
	};
	'usage.getRpcByChain': {
		/** The data object which contains the following fields: */
		data?: {
			/** An array of blockchains and their corresponding credit usage */
			chains?: Array<{
				/** The name of the blockchain */
				name?: string | null;
				/** The number of credits used by the specified blockchain (RPC credits and data credits combined) */
				credits_used?: number | null;
				/** The portion of credits_used consumed by RPC requests */
				rpc_credits?: number | null;
				/** The portion of credits_used consumed by data usage, such as Streams and Yellowstone gRPC bytes transferred */
				data_credits?: number | null;
				/** The total number of data bytes transferred on the specified blockchain (for example, Streams and Yellowstone gRPC data). Contributes to data_credits */
				bytes?: number | null;
			}> | null;
			/** The start timestamp for the data in second in second */
			start_time?: number | null;
			/** The end timestamp for the data in second in second */
			end_time?: number | null;
		} | null;
		/** A field containing an error message if any issue occurs */
		error?: string | null;
	};
	'usage.getRpcByEndpoint': {
		/** The data object which contains the following fields: */
		data?: {
			/** An array of endpoints which contains the following fields: */
			endpoints?: Array<{
				/** The name of the endpoint */
				name?: string | null;
				/** A custom label for the endpoint */
				label?: string | null;
				/** The blockchain associated with the endpoint */
				chain?: string | null;
				/** The current state of the RPC endpoint. Possible values include: active, archived, paused or terminated */
				status?: string | null;
				/** The specific network on the blockchain */
				network?: string | null;
				/** The total number of credits used by the endpoint (RPC credits and data credits combined) */
				credits_used?: number | null;
				/** The portion of credits_used consumed by RPC requests */
				rpc_credits?: number | null;
				/** The portion of credits_used consumed by data usage, such as Streams and Yellowstone gRPC bytes transferred */
				data_credits?: number | null;
				/** The total number of requests made to the endpoint */
				requests?: number | null;
				/** The total number of data bytes transferred by the endpoint (for example, Streams and Yellowstone gRPC data). Contributes to data_credits */
				bytes?: number | null;
				/** An array of methods_breakdown */
				methods_breakdown?: Array<{
					/** The name of the method called. Streaming methods such as /geyser.geyser/subscribe also appear here with the data they transfer */
					method_name?: string | null;
					/** The number of credits used by the method (RPC credits and data credits combined) */
					credits_used?: number | null;
					/** The number of data bytes transferred by the method (for streaming methods such as /geyser.geyser/subscribe) */
					bytes?: number | null;
					/** Indicates whether the request is using archived data */
					archive?: boolean | null;
				}> | null;
			}> | null;
			/** The start timestamp for the data in second in second */
			start_time?: number | null;
			/** The end timestamp for the data in second in second */
			end_time?: number | null;
		} | null;
		/** A field containing an error message if any issue occurs */
		error?: string | null;
	};
	'usage.getRpcByMethod': {
		/** The data object which contains the following fields: */
		data?: {
			/** An array of method calls and their corresponding credit usage */
			methods?: Array<{
				/** The name of the method called. Streaming methods such as /geyser.geyser/subscribe also appear here with the data they transfer */
				method_name?: string | null;
				/** The number of credits used by the method (RPC credits and data credits combined) */
				credits_used?: number | null;
				/** The number of data bytes transferred by the method (for streaming methods such as /geyser.geyser/subscribe) */
				bytes?: number | null;
				/** Indicates whether the request used archived data */
				archive?: boolean | null;
			}> | null;
			/** The start timestamp for the data in second */
			start_time?: number | null;
			/** The end timestamp for the data in second */
			end_time?: number | null;
		} | null;
		/** A field containing an error message if any issue occurs */
		error?: string | null;
	};
	'usage.getRpcByTag': {
		/** Contains usage data grouped by tag */
		data?: {
			/** An array of usage data objects, one per tag */
			tags?: Array<{
				/** The unique identifier of the tag */
				tag_id?: number | null;
				/** The label/name of the tag */
				label?: string | null;
				/** The total number of credits used by endpoints with this tag (RPC credits and data credits combined) */
				credits_used?: number | null;
				/** The portion of credits_used consumed by RPC requests */
				rpc_credits?: number | null;
				/** The portion of credits_used consumed by data usage, such as Streams and Yellowstone gRPC bytes transferred */
				data_credits?: number | null;
				/** The total number of requests made by endpoints with this tag */
				requests?: number | null;
				/** The total number of data bytes transferred by endpoints with this tag (for example, Streams and Yellowstone gRPC data). Contributes to data_credits */
				bytes?: number | null;
			}> | null;
			/** The start time of the usage period as a unix timestamp */
			start_time?: number | null;
			/** The end time of the usage period as a unix timestamp */
			end_time?: number | null;
		} | null;
		/** Contains error details if the request failed; null if successful */
		error?: string | null;
	};
	'usage.getRpcSummary': {
		/** Response data. Null when the request fails. */
		data?: {
			/** Effective start of the returned time range, in ISO 8601 format. */
			from?: string | null;
			/** Effective end of the returned time range, in ISO 8601 format. */
			to?: string | null;
			/** Aggregate totals for the selected time range. */
			totals?: {
				/** Number of RPC requests. */
				requests?: number | null;
				/** Number of bytes transferred. */
				bytes?: number | null;
				/** Credits consumed by RPC requests. */
				rpc_credits?: number | null;
				/** Credits consumed by data transfer. */
				data_credits?: number | null;
				/** Total API credits consumed. */
				credits?: number | null;
			} | null;
			/** Grouped results. Present when grouping is requested; can be empty. */
			breakdown?: Array<{
				/** RPC method name. In a breakdown, present when grouping by method. */
				method?: string | null;
				/** Number of RPC requests. */
				requests?: number | null;
				/** Number of bytes transferred. */
				bytes?: number | null;
				/** Credits consumed by RPC requests. */
				rpc_credits?: number | null;
				/** Credits consumed by data transfer. */
				data_credits?: number | null;
				/** Total API credits consumed. */
				credits?: number | null;
				/** Present when grouping by network. */
				network?: string | null;
				/** Endpoint UUID; present when grouping by endpoint. */
				endpoint?: string | null;
			}> | null;
			/** Opaque continuation cursor. Present when another page is available. Pass it unchanged as cursor. */
			next_cursor?: string | null;
		} | null;
		/** Error message on failure; null on success. */
		error?: string | null;
	};
	'usage.getStreamsSummary': {
		/** Response data. Null when the request fails. */
		data?: {
			/** Effective start of the returned time range, in ISO 8601 format. */
			from?: string | null;
			/** Effective end of the returned time range, in ISO 8601 format. */
			to?: string | null;
			/** Aggregate totals for the selected time range. */
			totals?: {
				/** Number of Streams blocks processed. */
				blocks?: number | null;
				/** Number of bytes transferred. */
				bytes?: number | null;
				/** Credits consumed by Streams blocks. */
				block_credits?: number | null;
			} | null;
			/** Grouped results. Present when grouping is requested; can be empty. */
			breakdown?: Array<{
				/** Stream identifier. Present when grouping by stream. */
				stream?: string | null;
				/** Number of Streams blocks processed. */
				blocks?: number | null;
				/** Number of bytes transferred. */
				bytes?: number | null;
				/** Credits consumed by Streams blocks. */
				block_credits?: number | null;
			}> | null;
			/** Opaque continuation cursor. Present when another page is available. Pass it unchanged as cursor. */
			next_cursor?: string | null;
		} | null;
		/** Error message on failure; null on success. */
		error?: string | null;
	};
	'usage.getWebhooksSummary': {
		/** Response data. Null when the request fails. */
		data?: {
			/** Effective start of the returned time range, in ISO 8601 format. */
			from?: string | null;
			/** Effective end of the returned time range, in ISO 8601 format. */
			to?: string | null;
			/** Aggregate totals for the selected time range. */
			totals?: {
				/** Number of Webhooks deliveries. */
				deliveries?: number | null;
				/** Total API credits consumed. */
				credits?: number | null;
			} | null;
			/** Grouped results. Present when grouping is requested; can be empty. */
			breakdown?: Array<{
				/** Webhook identifier. Present when grouping by webhook. */
				webhook?: string | null;
				/** Number of Webhooks deliveries. */
				deliveries?: number | null;
				/** Total API credits consumed. */
				credits?: number | null;
			}> | null;
			/** Opaque continuation cursor. Present when another page is available. Pass it unchanged as cursor. */
			next_cursor?: string | null;
		} | null;
		/** Error message on failure; null on success. */
		error?: string | null;
	};
	'webhooks.activate': {
		/** QuickNode accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.createFromTemplate': {
		/** The ID of the webhook */
		id?: string | null;
		/** The timestamp when the webhook was created */
		created_at?: string | null;
		/** The webhook name */
		name?: string | null;
		/** The network of the webhook */
		network?: string | null;
		/** Email for termination notifications */
		notification_email?: string | null;
		/** Webhook destination configuration */
		destination_attributes?: {
			/** The URL where webhook data is sent */
			url?: string | null;
			/** Security token for webhook authentication */
			security_token?: string | null;
			/** Compression type for webhook payloads */
			compression?: string | null;
		} | null;
		/** The last delivered block from the data range */
		sequence?: number | null;
		/** The current status of the webhook */
		status?: string | null;
		/** The template ID used to create this webhook. */
		templateId?: string | null;
		/** The template arguments (kv store list names). */
		templateArgs?: Record<string, QuickNodeJsonValue> | null;
	};
	'webhooks.delete': {
		/** Response status code */
		code?: number | null;
		/** Response message */
		msg?: string | null;
		/** No additional data */
		data?: QuickNodeJsonValue | null;
	};
	'webhooks.deleteAll': {
		/** Response status code */
		code?: number | null;
		/** Response message */
		msg?: string | null;
		/** No additional data */
		data?: QuickNodeJsonValue | null;
	};
	'webhooks.get': {
		/** The ID of the webhook */
		id?: string | null;
		/** The timestamp when the webhook was created */
		created_at?: string | null;
		/** The webhook name */
		name?: string | null;
		/** The network of the webhook */
		network?: string | null;
		/** Email for termination notifications */
		notification_email?: string | null;
		/** Webhook destination configuration */
		destination_attributes?: {
			/** The URL where webhook data is sent */
			url?: string | null;
			/** Security token for webhook authentication */
			security_token?: string | null;
			/** Compression type for webhook payloads */
			compression?: string | null;
		} | null;
		/** The last delivered block from the data range */
		sequence?: number | null;
		/** The current status of the webhook */
		status?: string | null;
		/** The template ID used for this webhook. */
		templateId?: string | null;
		/** The template arguments (kv store list names). */
		templateArgs?: Record<string, QuickNodeJsonValue> | null;
	};
	'webhooks.getEnabledCount': {
		/** The total count of enabled webhooks */
		total?: number | null;
	};
	'webhooks.list': {
		/** An array of webhook objects, each containing the following fields: */
		data?: Array<{
			/** The ID of the webhook */
			id?: string | null;
			/** The timestamp when the webhook was created */
			created_at?: string | null;
			/** The webhook name */
			name?: string | null;
			/** The network of the webhook */
			network?: string | null;
			/** Email for termination notifications */
			notification_email?: string | null;
			/** Webhook destination configuration */
			destination_attributes?: {
				/** The URL where webhook data is sent */
				url?: string | null;
				/** Security token for webhook authentication */
				security_token?: string | null;
				/** Compression type for webhook payloads */
				compression?: string | null;
			} | null;
			/** The last delivered block from the data range */
			sequence?: number | null;
			/** The current status of the webhook */
			status?: string | null;
			/** The template ID used for this webhook. */
			templateId?: string | null;
			/** The template arguments (kv store list names). */
			templateArgs?: Record<string, QuickNodeJsonValue> | null;
		}> | null;
		/** Pagination information for the results */
		pageInfo?: {
			/** The maximum number of webhooks returned */
			limit?: number | null;
			/** The offset used for this request */
			offset?: number | null;
			/** Total number of webhooks */
			total?: number | null;
		} | null;
	};
	'webhooks.pause': {
		/** QuickNode accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.update': {
		/** The ID of the webhook */
		id?: string | null;
		/** The timestamp when the webhook was created */
		created_at?: string | null;
		/** The webhook name */
		name?: string | null;
		/** The network of the webhook */
		network?: string | null;
		/** Email for termination notifications */
		notification_email?: string | null;
		/** Webhook destination configuration */
		destination_attributes?: {
			/** The URL where webhook data is sent */
			url?: string | null;
			/** Security token for webhook authentication */
			security_token?: string | null;
			/** Compression type for webhook payloads */
			compression?: string | null;
		} | null;
		/** The last delivered block from the data range */
		sequence?: number | null;
		/** The current status of the webhook */
		status?: string | null;
		/** The template ID used for this webhook. */
		templateId?: string | null;
		/** The template arguments (kv store list names). */
		templateArgs?: Record<string, QuickNodeJsonValue> | null;
	};
	'webhooks.updateTemplate': {
		/** The ID of the webhook */
		id?: string | null;
		/** The timestamp when the webhook was created */
		created_at?: string | null;
		/** The webhook name */
		name?: string | null;
		/** The network of the webhook */
		network?: string | null;
		/** Email for termination notifications */
		notification_email?: string | null;
		/** Webhook destination configuration */
		destination_attributes?: {
			/** The URL where webhook data is sent */
			url?: string | null;
			/** Security token for webhook authentication */
			security_token?: string | null;
			/** Compression type for webhook payloads */
			compression?: string | null;
		} | null;
		/** The last delivered block from the data range */
		sequence?: number | null;
		/** The current status of the webhook */
		status?: string | null;
		/** The template ID used for this webhook. */
		templateId?: string | null;
		/** The template arguments (kv store list names). To add or remove items from a referenced list, use the Key-Value Store API's Update List endpoint (/key-value-store/rest-api/lists/upsert-list). */
		templateArgs?: Record<string, QuickNodeJsonValue> | null;
	};
};
