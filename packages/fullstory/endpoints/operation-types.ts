// Generated from Fullstory's OpenAPI spec (https://developer.fullstory.com/server/getting-started/,
// fetched 2026-12-08); fullstory-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type FullstoryJsonValue =
	| null
	| boolean
	| number
	| string
	| FullstoryJsonValue[]
	| { [key: string]: FullstoryJsonValue | undefined };

export const FULLSTORY_OPERATION_IDS = [
	'account.get',
	'annotations.create',
	'datasets.list',
	'elementBlockRules.create',
	'elementBlockRules.delete',
	'elementBlockRules.get',
	'elementBlockRules.list',
	'elementBlockRules.update',
	'events.create',
	'events.createBatchEventsImportJob',
	'events.getBatchEventsImportErrors',
	'events.getBatchEventsImportStatus',
	'events.getBatchEventsImports',
	'exports.getUserEvents',
	'exports.getUserPages',
	'extractionRules.archive',
	'extractionRules.create',
	'extractionRules.get',
	'extractionRules.list',
	'extractionRules.unarchive',
	'extractionRules.update',
	'operations.cancel',
	'operations.getOperationStatus',
	'operations.list',
	'organization.getQuotas',
	'search.getSearchExportResults',
	'segments.createSegmentExport',
	'segments.get',
	'segments.list',
	'sessions.createProfile',
	'sessions.delete',
	'sessions.generateContext',
	'sessions.generateSummary',
	'sessions.generateSummaryWithOverrides',
	'sessions.get',
	'sessions.list',
	'sessions.listEvents',
	'sessions.listProfiles',
	'sessions.update',
	'settings.getDomain',
	'settings.getDomainSettingsHistory',
	'settings.getGeo',
	'settings.getGeoSettingsHistory',
	'settings.getPrivacy',
	'settings.getRecordingBlockRules',
	'settings.getRecordingBlockRulesHistory',
	'settings.getRecordingFeatures',
	'settings.getRecordingFeaturesHistory',
	'settings.getTargeting',
	'settings.getTargetingSettingsHistory',
	'settings.updateElementBlockRules',
	'users.createBatchUserImportJob',
	'users.createUserStream',
	'users.delete',
	'users.get',
	'users.getBatchUserImportErrors',
	'users.getBatchUserImportStatus',
	'users.getBatchUserImports',
	'users.getCreateUserStreamStatus',
	'users.list',
	'users.update',
	'users.upsert',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.getSampleData',
	'webhooks.list',
	'webhooks.listEventSubcategories',
	'webhooks.listEventTypes',
	'webhooks.update',
] as const;

export type FullstoryOperationId = (typeof FULLSTORY_OPERATION_IDS)[number];

export type FullstoryOperationInputs = {
	'account.get': Record<string, never>;
	'annotations.create': {
		/** The annotation's text. */
		text: string;
		/** Optional. The annotation's start time represented in ISO 8601 format. If not provided, the current Fullstory server time will be used. */
		start_time?: string;
		/** Optional. The annotation's end time represented in ISO 8601 format. If not provided, it will be set to the annotation's start_time. If provided, must be after start_time. */
		end_time?: string;
		/** Optional. A string representing the source or creator of this annotation, which will be displayed on the annotation's visualization. */
		source?: string;
	};
	'datasets.list': Record<string, never>;
	'elementBlockRules.create': {
		/** Optional header for making the request idempotent */
		idempotencyKey?: string;
		/** Human-readable name for the rule. */
		name: string;
		/** Administrator notes about this rule. */
		description?: string;
		/** Defines what DOM elements the rule targets. The backup_selector field is output-only and ignored on input. */
		source: {
			/** A CSS selector identifying the elements that this block rule should apply to. */
			selector: string;
			/** CSS selectors identifying elements that should be excluded from this rule, even if they match the primary selector. For example, if the selector targets all form inputs, an exception selector could exempt a specific non-sensitive field. */
			exception_selectors?: Array<string>;
		};
		/** Defines what action the rule performs on matched elements. */
		operation: {
			/** The privacy action applied to matched elements. EXCLUDE removes the element from capture entirely. MASK replaces text content and input values with placeholder characters, preventing the original content from being captured. UNMASK explicitly captures the element as-is, overriding any broader… */
			action: 'EXCLUDE' | 'MASK' | 'UNMASK';
			/** When true, elements matching this rule may be captured in sessions where the end user has given explicit consent via the Fullstory consent API. When false (the default), the rule's privacy action applies regardless of consent status. */
			consent?: boolean;
			/** Controls which sessions this rule applies to. ALL_SESSIONS: Applies to all captured sessions (default). NO_SESSIONS: Disables the rule without deleting it. PREVIEW_SESSIONS_ONLY: Applies only during preview sessions, which are short-lived test sessions you can start from the Fullstory app to… */
			scope:
				| 'ALL_SESSIONS'
				| 'NO_SESSIONS'
				| 'PREVIEW_SESSIONS_ONLY'
				| 'LIVE_SESSIONS_ONLY';
		};
		/** Which capture platforms this rule applies to. At least one platform must be specified. */
		platforms: Array<'WEB' | 'ANDROID' | 'IOS'>;
	};
	'elementBlockRules.delete': {
		/** The unique identifier of the element block rule to delete. */
		id: string;
	};
	'elementBlockRules.get': {
		/** The unique identifier of the element block rule to retrieve. */
		id: string;
	};
	'elementBlockRules.list': {
		/** Pagination token returned from a previous list request. Omit for the first page. */
		page_token?: string;
	};
	'elementBlockRules.update': {
		/** The unique identifier of the element block rule to update. */
		id: string;
		/** Human-readable name for the rule. */
		name: string;
		/** Administrator notes about this rule. */
		description?: string;
		/** Defines what DOM elements the rule targets. The backup_selector field is output-only and ignored on input. */
		source: {
			/** A CSS selector identifying the elements that this block rule should apply to. */
			selector: string;
			/** CSS selectors identifying elements that should be excluded from this rule, even if they match the primary selector. For example, if the selector targets all form inputs, an exception selector could exempt a specific non-sensitive field. */
			exception_selectors?: Array<string>;
		};
		/** Defines what action the rule performs on matched elements. */
		operation: {
			/** The privacy action applied to matched elements. EXCLUDE removes the element from capture entirely. MASK replaces text content and input values with placeholder characters, preventing the original content from being captured. UNMASK explicitly captures the element as-is, overriding any broader… */
			action: 'EXCLUDE' | 'MASK' | 'UNMASK';
			/** When true, elements matching this rule may be captured in sessions where the end user has given explicit consent via the Fullstory consent API. When false (the default), the rule's privacy action applies regardless of consent status. */
			consent?: boolean;
			/** Controls which sessions this rule applies to. ALL_SESSIONS: Applies to all captured sessions (default). NO_SESSIONS: Disables the rule without deleting it. PREVIEW_SESSIONS_ONLY: Applies only during preview sessions, which are short-lived test sessions you can start from the Fullstory app to… */
			scope:
				| 'ALL_SESSIONS'
				| 'NO_SESSIONS'
				| 'PREVIEW_SESSIONS_ONLY'
				| 'LIVE_SESSIONS_ONLY';
		};
		/** Which capture platforms this rule applies to. At least one platform must be specified. */
		platforms: Array<'WEB' | 'ANDROID' | 'IOS'>;
	};
	'events.create': {
		/** Optional header for making the request idempotent */
		idempotencyKey?: string;
		/** The user identifier. If `session.id` is provided, the `session.id` is enough to identify a session for which to create the event, and `user` will not be accepted. If `session.use_most_recent` is set to `true`, one and only one`user` field is required. */
		user?: {
			/** The application-specific ID you've given to the user. */
			uid?: string;
			/** The Fullstory-assigned user ID. This value is returned in a `POST /v2/users` (create user) response. */
			id?: string;
		};
		/** The session identifier. If `use_most_recent` is specified to `true` then the most recent session within 30 minutes will be used. If no recent session is found or `use_most_recent` is `false` or not specified, then a session with the provided `id` would be used. If that session is not found or… */
		session?: {
			/** The Fullstory generated identifier for the session to associate the event with. If this session has recorded too much activity, the request is rejected with `code: session_page_limit_exceeded`; see the `session` field description. */
			id?: string;
			/** Associate events with the most recent session captured from the user. Defaults to `false`.` If set to `true`, a `user` is required. The user must have a session within the past 30 minutes, otherwise the events will be created for the user without a session. It is recommended to use `session.id`… */
			use_most_recent?: boolean;
			/** The application-specific ID you've given to the session. */
			uid?: string;
		};
		/** The context in which the events are attached to. */
		context?: {
			/** The browser context in which the events are attached to. */
			browser?: {
				url?: string;
				user_agent?: string;
				initial_referrer?: string;
			};
			/** The mobile context in which the events are attached to. */
			mobile?: {
				app_id?: string;
				app_version?: string;
				app_name?: string;
				build_variant?: string;
			};
			/** The device context in which the events are attached to. */
			device?: {
				manufacturer?: string;
				model?: string;
				screen_width?: number;
				screen_height?: number;
				viewport_width?: number;
				viewport_height?: number;
			};
			/** The location context in which the events are attached to. */
			location?: {
				/** ISO 3166-1 alpha-2 standard country code. */
				country?: string;
				/** ISO-3166-2 standard region code. */
				region?: string;
				/** Name of the city. */
				city?: string;
				latitude?: number;
				longitude?: number;
				ip_address?: string;
			};
		};
		/** The event's name. */
		name: string;
		/** Optional. The event's timestamp represented in ISO 8601 format. If not provided, the current Fullstory server time will be used. It is recommended to always set the timestamp. */
		timestamp?: string;
		/** Optional. The custom event's payload. */
		properties?: Record<string, FullstoryJsonValue>;
		/** Optional. Schema declaration, to define the structure of the data, the schema will override Fullstory's default type inference. */
		schema?: {
			/** A mapping of field names to their corresponding types. */
			properties?: Record<string, FullstoryJsonValue>;
		};
		/** Optional. Page-scoped properties that get denormalized onto all events on the page, enabling search and filtering by page-level metadata. */
		page_properties?: Record<string, FullstoryJsonValue>;
		/** Optional. Schema declaration for page_properties, to define the structure of the data. The schema will override Fullstory's default type inference. */
		page_properties_schema?: {
			/** A mapping of field names to their corresponding types. */
			properties?: Record<string, FullstoryJsonValue>;
		};
	};
	'events.createBatchEventsImportJob': {
		/** Optional header for marking the request to be idempotent */
		idempotencyKey?: string;
		/** The list of event requests that should be imported */
		requests: Array<{
			/** The user identifier. If `session.id` is provided, the `session.id` is enough to identify a session for which to create the event, and `user` will not be accepted. If `session.use_most_recent` is set to `true`, one and only one`user` field is required. */
			user?: {
				/** The application-specific ID you've given to the user. */
				uid?: string;
				/** The Fullstory-assigned user ID. This value is returned in a `POST /v2/users` (create user) response. */
				id?: string;
			};
			/** The session identifier. If `use_most_recent` is specified to `true` then the most recent session within 30 minutes will be used. If no recent session is found or `use_most_recent` is `false` or not specified, then a session with the provided `id` would be used. If that session is not found or… */
			session?: {
				/** The Fullstory generated identifier for the session to associate the event with. If this session has recorded too much activity, the request is rejected with `code: session_page_limit_exceeded`; see the `session` field description. */
				id?: string;
				/** Associate events with the most recent session captured from the user. Defaults to `false`.` If set to `true`, a `user` is required. The user must have a session within the past 30 minutes, otherwise the events will be created for the user without a session. It is recommended to use `session.id`… */
				use_most_recent?: boolean;
				/** The application-specific ID you've given to the session. */
				uid?: string;
			};
			/** The context in which the events are attached to. */
			context?: {
				/** The browser context in which the events are attached to. */
				browser?: {
					url?: string;
					user_agent?: string;
					initial_referrer?: string;
				};
				/** The mobile context in which the events are attached to. */
				mobile?: {
					app_id?: string;
					app_version?: string;
					app_name?: string;
					build_variant?: string;
				};
				/** The device context in which the events are attached to. */
				device?: {
					manufacturer?: string;
					model?: string;
					screen_width?: number;
					screen_height?: number;
					viewport_width?: number;
					viewport_height?: number;
				};
				/** The location context in which the events are attached to. */
				location?: {
					/** ISO 3166-1 alpha-2 standard country code. */
					country?: string;
					/** ISO-3166-2 standard region code. */
					region?: string;
					/** Name of the city. */
					city?: string;
					latitude?: number;
					longitude?: number;
					ip_address?: string;
				};
			};
			/** The event's name. */
			name: string;
			/** Optional. The event's timestamp represented in ISO 8601 format. If not provided, the current Fullstory server time will be used. It is recommended to always set the timestamp. */
			timestamp?: string;
			/** Optional. The custom event's payload. */
			properties?: Record<string, FullstoryJsonValue>;
			/** Optional. Schema declaration, to define the structure of the data, the schema will override Fullstory's default type inference. */
			schema?: {
				/** A mapping of field names to their corresponding types. */
				properties?: Record<string, FullstoryJsonValue>;
			};
			/** Optional. Page-scoped properties that get denormalized onto all events on the page, enabling search and filtering by page-level metadata. */
			page_properties?: Record<string, FullstoryJsonValue>;
			/** Optional. Schema declaration for page_properties, to define the structure of the data. The schema will override Fullstory's default type inference. */
			page_properties_schema?: {
				/** A mapping of field names to their corresponding types. */
				properties?: Record<string, FullstoryJsonValue>;
			};
		}>;
		/** If there is any `shared` data from the original import request that may have caused conflict with data from within this event. */
		shared?: {
			/** The context in which the events are attached to. */
			context?: {
				/** The browser context in which the events are attached to. */
				browser?: {
					url?: string;
					user_agent?: string;
					initial_referrer?: string;
				};
				/** The mobile context in which the events are attached to. */
				mobile?: {
					app_id?: string;
					app_version?: string;
					app_name?: string;
					build_variant?: string;
				};
				/** The device context in which the events are attached to. */
				device?: {
					manufacturer?: string;
					model?: string;
					screen_width?: number;
					screen_height?: number;
					viewport_width?: number;
					viewport_height?: number;
				};
				/** The location context in which the events are attached to. */
				location?: {
					/** ISO 3166-1 alpha-2 standard country code. */
					country?: string;
					/** ISO-3166-2 standard region code. */
					region?: string;
					/** Name of the city. */
					city?: string;
					latitude?: number;
					longitude?: number;
					ip_address?: string;
				};
			};
			/** The user identifier. If `session.id` is provided, the `session.id` is enough to identify a session for which to create the event, and `user` will not be accepted. If `session.use_most_recent` is set to `true`, one and only one`user` field is required. */
			user?: {
				/** The application-specific ID you've given to the user. */
				uid?: string;
				/** The Fullstory-assigned user ID. This value is returned in a `POST /v2/users` (create user) response. */
				id?: string;
			};
			/** The session identifier. If `use_most_recent` is specified to `true` then the most recent session within 30 minutes will be used. If no recent session is found or `use_most_recent` is `false` or not specified, then a session with the provided `id` would be used. If that session is not found or… */
			session?: {
				/** The Fullstory generated identifier for the session to associate the event with. If this session has recorded too much activity, the request is rejected with `code: session_page_limit_exceeded`; see the `session` field description. */
				id?: string;
				/** Associate events with the most recent session captured from the user. Defaults to `false`.` If set to `true`, a `user` is required. The user must have a session within the past 30 minutes, otherwise the events will be created for the user without a session. It is recommended to use `session.id`… */
				use_most_recent?: boolean;
				/** The application-specific ID you've given to the session. */
				uid?: string;
			};
			/** Optional. Shared page-scoped properties applied to all events in the batch. */
			page_properties?: Record<string, FullstoryJsonValue>;
			/** Optional. Schema declaration for shared page_properties. */
			page_properties_schema?: {
				/** A mapping of field names to their corresponding types. */
				properties?: Record<string, FullstoryJsonValue>;
			};
		};
	};
	'events.getBatchEventsImportErrors': {
		/** ID that can be used to check the status and retrieve results for the batch import */
		job_id: string;
		/** The token that can be used in a request to fetch the next page of results */
		page_token?: string;
	};
	'events.getBatchEventsImportStatus': {
		/** ID that can be used to check the status and retrieve results for the batch import */
		job_id: string;
	};
	'events.getBatchEventsImports': {
		/** ID that can be used to check the status and retrieve results for the batch import */
		job_id: string;
		/** The token that can be used in a request to fetch the next page of results */
		page_token?: string;
		/** Whether to include the schema in the response. */
		include_schema?: boolean;
	};
	'exports.getUserEvents': {
		/** The application-specific ID you've given to the user. You will have passed that ID through the [FS.identify](/browser/identification/identify-users) Browser API function. */
		uid: string;
	};
	'exports.getUserPages': {
		/** The application-specific ID you've given to the user. You will have passed that ID through the [FS.identify](/browser/identification/identify-users/) Browser API function. */
		uid: string;
	};
	'extractionRules.archive': {
		/** The ID of the rule to archive. */
		id: string;
	};
	'extractionRules.create': {
		/** ExtractionRule defines a rule for capturing structured data from page elements or URLs into named properties. Each rule has a source (where to look), a scope (where to write), and one or more mappings (what to extract). OpenAPI note: field-level examples on oneof arms are merged into a single… */
		rule: {
			/** Display name for the extraction rule. */
			name: string;
			/** Description of the rule's purpose and behavior. */
			description?: string;
			/** Where to look for data (element, URL, or network). Exactly one source case must be set. */
			source: {
				/** Extract from page elements matched by selector. */
				element?: {
					/** One or more selectors; the rule matches if any selector matches (OR logic). */
					selectors?: {
						selectors?: Array<{
							/** Which platforms this selector applies to. Multiple platforms means the same selector string works on all of them. */
							platform: Array<'UNSPECIFIED' | 'WEB' | 'IOS' | 'ANDROID'>;
							/** Platform-specific selector string. */
							selector: string;
						}>;
					};
					/** Match any element as the anchor (attribute-only flows). */
					match_any_selector?: Record<string, FullstoryJsonValue>;
					/** Named element id is not yet supported for new rule creation. Returned when the stored rule already uses this anchor. */
					named_element_id?: string;
					/** AnyChildMatch selects any descendant of the anchor element as the extraction basis for the value read. */
					any_child?: Record<string, FullstoryJsonValue>;
					/** Named child element id is not yet supported for new rule creation. Returned when the stored rule already uses a named child basis. */
					child_named_element_id?: string;
					/** ElementChildSelectors specifies OR'd selectors under the anchor that locate the extraction basis node. */
					child_selectors?: {
						selectors?: Array<{
							/** Which platforms this selector applies to. Multiple platforms means the same selector string works on all of them. */
							platform: Array<'UNSPECIFIED' | 'WEB' | 'IOS' | 'ANDROID'>;
							/** Platform-specific selector string. */
							selector: string;
						}>;
					};
				};
				/** Extract from the page URL. */
				url?: {
					any?: boolean;
				};
				/** Extract from captured network (HTTP request/response) traffic. */
				network?: {
					/** Predicates that an HTTP exchange must satisfy for the rule to run. All filters must match (logical AND). Leave empty to match every captured request. */
					filters?: Array<{
						/** Match against the captured HTTP request URL. */
						request_url?: {
							/** Regular expression (ECMAScript syntax) evaluated against the full request URL. Match-only — no `format` (that belongs on mapping `operation`). */
							regex?: {
								/** Regular expression (ECMAScript syntax) matched against the full request URL. */
								expression: string;
							};
						};
						/** The HTTP response status must match (an exact code or an inclusive range). */
						status?: {
							/** Exact HTTP status code to match (100–599). */
							equals?: number;
							/** Status code must fall within this inclusive range. */
							range?: {
								/** Lowest matching HTTP status code, inclusive (100–599). */
								min: number;
								/** Highest matching HTTP status code, inclusive (100–599). Must be >= min. */
								max: number;
							};
						};
						/** The HTTP request method must match. */
						method?: {
							/** Exact HTTP method to match. */
							equals?:
								| 'UNSPECIFIED'
								| 'GET'
								| 'HEAD'
								| 'POST'
								| 'PUT'
								| 'PATCH'
								| 'DELETE'
								| 'CONNECT'
								| 'OPTIONS'
								| 'TRACE';
							/** Request method must be one of these values (logical OR). */
							any_of?: {
								/** HTTP methods to match (OR). At least one required; UNSPECIFIED is not allowed. */
								methods?: Array<
									| 'UNSPECIFIED'
									| 'GET'
									| 'HEAD'
									| 'POST'
									| 'PUT'
									| 'PATCH'
									| 'DELETE'
									| 'CONNECT'
									| 'OPTIONS'
									| 'TRACE'
								>;
							};
						};
					}>;
				};
			};
			/** What to extract and where to put it. Each mapping defines one value extraction. */
			mappings: Array<{
				/** Read from a matched page element (attribute, inner text). */
				element_value?: {
					/** Read the value of an HTML attribute. */
					attribute?: {
						/** Name of the HTML attribute to extract. */
						attribute: string;
						/** When true, resolve the attribute by walking ancestors from the extraction basis (nearest ancestor wins). */
						include_ancestors?: boolean;
					};
					/** Read the inner text content of the element. Set to true. */
					inner_text?: boolean;
				};
				/** Read from a URL component (full, path, host, query param, fragment). */
				url_value?: {
					/** Use the full URL. */
					full?: boolean;
					/** Use the path component only (e.g. /products/shoes). */
					path?: boolean;
					/** Use the host component only (e.g. www.example.com). */
					host?: boolean;
					/** Read a specific query parameter by name. */
					query?: string;
					/** Use the fragment only, without the leading # (e.g. section-2). */
					fragment?: boolean;
				};
				/** Use a fixed static string as the value. */
				static_value?: {
					/** A fixed string value to use regardless of page content. */
					value: string;
				};
				/** Read from a captured network exchange (method, url, status, headers, body, etc.). Only valid with a network source. */
				network_value?: {
					/** Read the HTTP request method (e.g. "GET"). Set to true. */
					method?: boolean;
					/** Read a component of the request URL (full, path, host, query param, fragment). */
					url?: {
						/** Use the full URL. */
						full?: boolean;
						/** Use the path component only (e.g. /products/shoes). */
						path?: boolean;
						/** Use the host component only (e.g. www.example.com). */
						host?: boolean;
						/** Read a specific query parameter by name. */
						query?: string;
						/** Use the fragment only, without the leading # (e.g. section-2). */
						fragment?: boolean;
					};
					/** Read the request duration in milliseconds. Set to true. */
					duration_ms?: boolean;
					/** Read the HTTP response status code. Set to true. */
					status?: boolean;
					/** Read the request body size in bytes. Set to true. */
					request_body_size?: boolean;
					/** Read the response body size in bytes. Set to true. */
					response_body_size?: boolean;
					/** Read a single named header from the request. */
					request_header?: {
						/** Header name to read, matched case-insensitively. */
						name: string;
					};
					/** Read a single named header from the response. */
					response_header?: {
						/** Header name to read, matched case-insensitively. */
						name: string;
					};
					/** Read a single value from the JSON request body by path. */
					request_body?: {
						/** Ordered JSON path segments (object keys or decimal array indices) locating a single value in the body. */
						path: Array<string>;
					};
					/** Read a single value from the JSON response body by path. */
					response_body?: {
						/** Ordered JSON path segments (object keys or decimal array indices) locating a single value in the body. */
						path: Array<string>;
					};
				};
				/** Where to write the extracted value. */
				target: {
					/** Write to the built-in Page Name property (scope=PAGE) or the custom event name (scope=EVENT). Set to true. For scope=EVENT exactly one mapping must use api_name. */
					api_name?: boolean;
					/** Write to the built-in User ID property. Set to true. Only valid with scope=USER. */
					uid?: boolean;
					/** Write to the built-in Email property. Set to true. Only valid with scope=USER. */
					email?: boolean;
					/** Write to the built-in Display Name property. Set to true. Only valid with scope=USER. */
					display_name?: boolean;
					/** Write to a custom property for the rule's scope. */
					property?: {
						/** Property name as it appears in Fullstory. */
						name: string;
						/** The data type of the property value. */
						data_type:
							| 'UNSPECIFIED'
							| 'BOOLEAN'
							| 'DATE'
							| 'INTEGER'
							| 'FLOAT'
							| 'STRING'
							| 'BOOLEANS'
							| 'DATES'
							| 'INTEGERS'
							| 'FLOATS'
							| 'STRINGS';
					};
				};
				/** Optional transform to apply to the raw value before writing. */
				operation?: {
					/** Apply a regular expression with optional capture group formatting. */
					regex?: {
						/** Regular expression to apply to the raw value. If it does not match, no value is produced. Without `format`, all capture groups are concatenated in order, or the full match is used when the expression has no capture groups. */
						expression: string;
						/** Optional output template. Reference capture groups by 1-based index as `(1)`, `(2)`, etc. Use `(1?fallback)` to emit `fallback` when the group is empty. All other text is literal; escape `(`, `)`, and `\` with `\`. If omitted, all capture groups are concatenated, or the full match is used when… */
						format?: string;
					};
				};
			}>;
			/** The entity that all mappings in this rule write to. On PUT replace, must match the stored rule's scope. */
			scope: 'UNSPECIFIED' | 'PAGE' | 'USER' | 'ELEMENT' | 'REQUEST' | 'EVENT';
		};
	};
	'extractionRules.get': {
		/** The ID of the rule to retrieve. */
		id: string;
	};
	'extractionRules.list': {
		/** Filter to rules that target the specified property name. */
		property_name?: string;
		/** If true, include archived rules in the results. Defaults to false. */
		include_archived?: boolean;
		/** Required. PAGE and USER list property extraction rules; ELEMENT lists element property rules only. - PAGE: Write to page-scoped properties. - USER: Write to user-scoped properties. - ELEMENT: Write to element-scoped properties. - REQUEST: Write to request-scoped properties, captured on the… */
		scope: 'UNSPECIFIED' | 'PAGE' | 'USER' | 'ELEMENT' | 'REQUEST' | 'EVENT';
	};
	'extractionRules.unarchive': {
		/** The ID of the rule to unarchive. */
		id: string;
	};
	'extractionRules.update': {
		/** The ID of the rule to update (also encoded in the URL path). */
		id: string;
		/** Deprecated. Ignored by the server; concurrent writes are last-write-wins. */
		etag?: string;
		/** New display name. Omit this field entirely to leave the name unchanged. */
		name?: string;
		/** New description. Omit to leave unchanged; set value to "" to clear. */
		description?: string;
		/** When set, replaces the rule source (element selectors or URL settings) entirely. */
		source?: {
			/** Extract from page elements matched by selector. */
			element?: {
				/** One or more selectors; the rule matches if any selector matches (OR logic). */
				selectors?: {
					selectors?: Array<{
						/** Which platforms this selector applies to. Multiple platforms means the same selector string works on all of them. */
						platform: Array<'UNSPECIFIED' | 'WEB' | 'IOS' | 'ANDROID'>;
						/** Platform-specific selector string. */
						selector: string;
					}>;
				};
				/** Match any element as the anchor (attribute-only flows). */
				match_any_selector?: Record<string, FullstoryJsonValue>;
				/** Named element id is not yet supported for new rule creation. Returned when the stored rule already uses this anchor. */
				named_element_id?: string;
				/** AnyChildMatch selects any descendant of the anchor element as the extraction basis for the value read. */
				any_child?: Record<string, FullstoryJsonValue>;
				/** Named child element id is not yet supported for new rule creation. Returned when the stored rule already uses a named child basis. */
				child_named_element_id?: string;
				/** ElementChildSelectors specifies OR'd selectors under the anchor that locate the extraction basis node. */
				child_selectors?: {
					selectors?: Array<{
						/** Which platforms this selector applies to. Multiple platforms means the same selector string works on all of them. */
						platform: Array<'UNSPECIFIED' | 'WEB' | 'IOS' | 'ANDROID'>;
						/** Platform-specific selector string. */
						selector: string;
					}>;
				};
			};
			/** Extract from the page URL. */
			url?: {
				any?: boolean;
			};
			/** Extract from captured network (HTTP request/response) traffic. */
			network?: {
				/** Predicates that an HTTP exchange must satisfy for the rule to run. All filters must match (logical AND). Leave empty to match every captured request. */
				filters?: Array<{
					/** Match against the captured HTTP request URL. */
					request_url?: {
						/** Regular expression (ECMAScript syntax) evaluated against the full request URL. Match-only — no `format` (that belongs on mapping `operation`). */
						regex?: {
							/** Regular expression (ECMAScript syntax) matched against the full request URL. */
							expression: string;
						};
					};
					/** The HTTP response status must match (an exact code or an inclusive range). */
					status?: {
						/** Exact HTTP status code to match (100–599). */
						equals?: number;
						/** Status code must fall within this inclusive range. */
						range?: {
							/** Lowest matching HTTP status code, inclusive (100–599). */
							min: number;
							/** Highest matching HTTP status code, inclusive (100–599). Must be >= min. */
							max: number;
						};
					};
					/** The HTTP request method must match. */
					method?: {
						/** Exact HTTP method to match. */
						equals?:
							| 'UNSPECIFIED'
							| 'GET'
							| 'HEAD'
							| 'POST'
							| 'PUT'
							| 'PATCH'
							| 'DELETE'
							| 'CONNECT'
							| 'OPTIONS'
							| 'TRACE';
						/** Request method must be one of these values (logical OR). */
						any_of?: {
							/** HTTP methods to match (OR). At least one required; UNSPECIFIED is not allowed. */
							methods?: Array<
								| 'UNSPECIFIED'
								| 'GET'
								| 'HEAD'
								| 'POST'
								| 'PUT'
								| 'PATCH'
								| 'DELETE'
								| 'CONNECT'
								| 'OPTIONS'
								| 'TRACE'
							>;
						};
					};
				}>;
			};
		};
		/** When set, replaces the mappings list entirely (not field-by-field / not merge-by-element). */
		mappings?: {
			mappings?: Array<{
				/** Read from a matched page element (attribute, inner text). */
				element_value?: {
					/** Read the value of an HTML attribute. */
					attribute?: {
						/** Name of the HTML attribute to extract. */
						attribute: string;
						/** When true, resolve the attribute by walking ancestors from the extraction basis (nearest ancestor wins). */
						include_ancestors?: boolean;
					};
					/** Read the inner text content of the element. Set to true. */
					inner_text?: boolean;
				};
				/** Read from a URL component (full, path, host, query param, fragment). */
				url_value?: {
					/** Use the full URL. */
					full?: boolean;
					/** Use the path component only (e.g. /products/shoes). */
					path?: boolean;
					/** Use the host component only (e.g. www.example.com). */
					host?: boolean;
					/** Read a specific query parameter by name. */
					query?: string;
					/** Use the fragment only, without the leading # (e.g. section-2). */
					fragment?: boolean;
				};
				/** Use a fixed static string as the value. */
				static_value?: {
					/** A fixed string value to use regardless of page content. */
					value: string;
				};
				/** Read from a captured network exchange (method, url, status, headers, body, etc.). Only valid with a network source. */
				network_value?: {
					/** Read the HTTP request method (e.g. "GET"). Set to true. */
					method?: boolean;
					/** Read a component of the request URL (full, path, host, query param, fragment). */
					url?: {
						/** Use the full URL. */
						full?: boolean;
						/** Use the path component only (e.g. /products/shoes). */
						path?: boolean;
						/** Use the host component only (e.g. www.example.com). */
						host?: boolean;
						/** Read a specific query parameter by name. */
						query?: string;
						/** Use the fragment only, without the leading # (e.g. section-2). */
						fragment?: boolean;
					};
					/** Read the request duration in milliseconds. Set to true. */
					duration_ms?: boolean;
					/** Read the HTTP response status code. Set to true. */
					status?: boolean;
					/** Read the request body size in bytes. Set to true. */
					request_body_size?: boolean;
					/** Read the response body size in bytes. Set to true. */
					response_body_size?: boolean;
					/** Read a single named header from the request. */
					request_header?: {
						/** Header name to read, matched case-insensitively. */
						name: string;
					};
					/** Read a single named header from the response. */
					response_header?: {
						/** Header name to read, matched case-insensitively. */
						name: string;
					};
					/** Read a single value from the JSON request body by path. */
					request_body?: {
						/** Ordered JSON path segments (object keys or decimal array indices) locating a single value in the body. */
						path: Array<string>;
					};
					/** Read a single value from the JSON response body by path. */
					response_body?: {
						/** Ordered JSON path segments (object keys or decimal array indices) locating a single value in the body. */
						path: Array<string>;
					};
				};
				/** Where to write the extracted value. */
				target: {
					/** Write to the built-in Page Name property (scope=PAGE) or the custom event name (scope=EVENT). Set to true. For scope=EVENT exactly one mapping must use api_name. */
					api_name?: boolean;
					/** Write to the built-in User ID property. Set to true. Only valid with scope=USER. */
					uid?: boolean;
					/** Write to the built-in Email property. Set to true. Only valid with scope=USER. */
					email?: boolean;
					/** Write to the built-in Display Name property. Set to true. Only valid with scope=USER. */
					display_name?: boolean;
					/** Write to a custom property for the rule's scope. */
					property?: {
						/** Property name as it appears in Fullstory. */
						name: string;
						/** The data type of the property value. */
						data_type:
							| 'UNSPECIFIED'
							| 'BOOLEAN'
							| 'DATE'
							| 'INTEGER'
							| 'FLOAT'
							| 'STRING'
							| 'BOOLEANS'
							| 'DATES'
							| 'INTEGERS'
							| 'FLOATS'
							| 'STRINGS';
					};
				};
				/** Optional transform to apply to the raw value before writing. */
				operation?: {
					/** Apply a regular expression with optional capture group formatting. */
					regex?: {
						/** Regular expression to apply to the raw value. If it does not match, no value is produced. Without `format`, all capture groups are concatenated in order, or the full match is used when the expression has no capture groups. */
						expression: string;
						/** Optional output template. Reference capture groups by 1-based index as `(1)`, `(2)`, etc. Use `(1?fallback)` to emit `fallback` when the group is empty. All other text is literal; escape `(`, `)`, and `\` with `\`. If omitted, all capture groups are concatenated, or the full match is used when… */
						format?: string;
					};
				};
			}>;
		};
	};
	'operations.cancel': {
		/** The ID of the initiated operation */
		id: string;
	};
	'operations.getOperationStatus': {
		/** The ID of the initiated operation */
		id: string;
	};
	'operations.list': {
		/** Optional pagination token for retrieving further results from a known state. List params should not change between consecutive paginated requests (limit is an exception). */
		paginationToken?: string;
		/** Optional limit to the number of operations returned. If not specified, the max (100) operations are returned. */
		limit?: number;
		/** If set, filters the returned operations to include only those in the given state. */
		state?: 'PENDING' | 'COMPLETED' | 'FAILED';
		/** If set, filters the returned operations to include only those with the given type. */
		type?:
			| 'DELETE_USER'
			| 'SEARCH_EXPORT'
			| 'DELETE_SESSION'
			| 'DELETE_SEGMENT_SESSIONS'
			| 'DELETE_SEGMENT_USERS';
	};
	'organization.getQuotas': Record<string, never>;
	'search.getSearchExportResults': {
		/** Unique identifier of the search export. This ID is typically retrieved as a result of a SEARCH_EXPORT operation. */
		id: string;
	};
	'segments.createSegmentExport': {
		/** An Id for a segment as returned from the [list segments](../list-segments) API endpoint or found in the url path of the segment. This can include built-in segment Ids such as the "everyone" segment. */
		segmentId: string;
		/** Which kind of data to export. `TYPE_EVENT` will export the event data for the corresponding segment and `TYPE_INDIVIDUAL` will export individuals in the segment. */
		type: 'TYPE_EVENT' | 'TYPE_INDIVIDUAL';
		/** Determines the data format of the export. Options are `FORMAT_JSON`, `FORMAT_CSV`, and `FORMAT_NDJSON`. **Note**: If using CSV format, it is highly recommended that `fields` are also explicitly provided. Since new fields will be added as Fullstory adds more features, providing explicit fields… */
		format: 'FORMAT_NDJSON' | 'FORMAT_CSV' | 'FORMAT_JSON';
		/** Restricts the exported data to the provided time range. For `TYPE_EVENT` exports, this is based on the `EventStart` time. For `TYPE_INDIVIDUAL`, only users that performed events within the provided time range are exported. **Note**: this does not have any effect on the underlying segment's time… */
		timeRange: {
			/** UTC RFC 3339 timestamp or an empty string. If an empty string, this will be interpreted as "forever in the past". */
			start?: string;
			/** UTC RFC 3339 timestamp or an empty string. If an empty string, this will be interpreted as "up to the time of the request". */
			end?: string;
		};
		/** If provided, this time range overrides the time range for the provided segment. */
		segmentTimeRange?: {
			/** UTC RFC 3339 timestamp or an empty string. If an empty string, this will be interpreted as "forever in the past". */
			start?: string;
			/** UTC RFC 3339 timestamp or an empty string. If an empty string, this will be interpreted as "up to the time of the request". */
			end?: string;
		};
		now?: string;
		/** Timezone will be used for calculating relative dates (defaults to UTC). If provided, it must be a valid IANA timezone. */
		timezone?: string;
		/** Restricts the set of fields that are included in the export. If unspecified, all fields will be exported. Custom variables (such as user and custom event properties) can also be specified. These should be specified like `user_MyUserVar_str` or `evt_MyEventVar_int`. You can also get all of these… */
		fields?: Array<string>;
		/** If the export type is `TYPE_EVENT` the `scope` field specifies "scope" of the events to be exported relative to the events matching the segment’s event filters. */
		eventDetails?: {
			/** Specifies "scope" of the events to be exported relative to the events matching the segment’s event filters. */
			scope?:
				| 'SCOPE_EVENTS'
				| 'SCOPE_INDIVIDUALS'
				| 'SCOPE_SESSIONS'
				| 'SCOPE_PAGES';
		};
	};
	'segments.get': {
		/** The ID of the segment to be retrieved */
		id: string;
	};
	'segments.list': {
		/** Optionally limit the number of segments returned. Defaults to 20. The max limit for a single page is 100. */
		limit?: number;
		/** Optional pagination token for retrieving more results. List params should not change between consecutive paginated requests (limit is an exception). */
		paginationToken?: string;
		/** If set, filters the returned segments by the provided creator. This should be an email associated with a Fullstory account. */
		creator?: string;
	};
	'sessions.createProfile': {
		slice?: {
			/** Which end of the window event_limit and duration_limit_ms are measured from. FIRST keeps the earliest events found in the window, LAST the most recent. Has no effect if neither limit is set. */
			mode?: 'UNSPECIFIED' | 'FIRST' | 'LAST';
			/** Only keep this many events if greater than zero, counting from the first (FIRST) or last (LAST) event in the window. */
			event_limit?: number;
			/** Only keep events within this many milliseconds of the first (FIRST) or last (LAST) event in the window, if greater than zero. If event_limit is also set, whichever limit is more restrictive applies. */
			duration_limit_ms?: string;
			/** If specified, only events at or after this timestamp are included, regardless of mode. Together with end_timestamp this sets the window the limits apply within; an unset bound is the start of the session. */
			start_timestamp?: string;
			/** If specified, only events at or before this timestamp are included, regardless of mode. Together with start_timestamp this sets the window the limits apply within; an unset bound is the end of the session. */
			end_timestamp?: string;
		};
		context?: {
			/** Controls the session context elements to include, takes precedence over individual inclusion fields. Can be 'user', 'org', 'location', 'device'. If not specified and not excluded, all context elements are included. */
			include?: Array<string>;
			/** Controls the session context elements to exclude, takes precedence over individual exclusion fields. Can be 'user', 'org', 'location', 'device'. If not specified and not excluded, all context elements are included. */
			exclude?: Array<string>;
			exclude_org_context?: boolean;
			exclude_user_context?: boolean;
			exclude_location?: boolean;
			exclude_device?: boolean;
			/** Deprecated: use event.include_descriptions instead (takes precedence). */
			exclude_descriptions?: boolean;
		};
		events?: {
			/** Event types to exclude from the context. Valid event types: `navigate`, `click`, `dead-click`, `error-click`, `rage-click`, `input-change`, `network-error`, `console-error`, `mouse-thrash`, `highlight`, `copy`, `paste`, `element-seen`. See the [AI Session Summary API… */
			exclude_types?: Array<string>;
			/** Event types to include in the context. If specified, only these event types will be included. Valid event types: `navigate`, `click`, `dead-click`, `error-click`, `rage-click`, `input-change`, `network-error`, `console-error`, `mouse-thrash`, `highlight`, `copy`, `paste`, `element-seen`. See the… */
			include_types?: Array<string>;
			exclude_defined_events?: boolean;
			exclude_api_events?: boolean;
			exclude_event_timestamps?: boolean;
			exclude_selectors?: boolean;
			include_selector_tags?: boolean;
			trim_to_last_n_selectors?: number;
			include_tab_index?: boolean;
			include_descriptions?: boolean;
		};
		cache?: {
			enable_event_cache?: boolean;
		};
		/** Configuration used to select the LLM model and related prompt and inference options. */
		llm?: {
			/** Text to be included in the Generative AI prompt before including the contextual representation of the requested session. */
			pre_prompt?: string;
			/** Text to be included in the Generative AI prompt after including the contextual representation of the requested session. */
			post_prompt?: string;
			/** Controls the randomness of text generated by a large language model. */
			temperature?: number;
			/** Defines the JSON schema for the model's output. The LLM response is highly reliable at conforming to this schema, ensuring a structured and predictable format. This implementation adheres to the JSON Schema specification, except that 1) All `type` values must be capitalized (e.g., `OBJECT`,… */
			response_schema?: {
				type?:
					| 'OPENAPI_TYPE_UNSPECIFIED'
					| 'STRING'
					| 'NUMBER'
					| 'INTEGER'
					| 'BOOLEAN'
					| 'ARRAY'
					| 'OBJECT';
				title?: string;
				description?: string;
				/** circular([object Object]) */
				items?: Record<string, FullstoryJsonValue>;
				properties?: { [key: string]: Record<string, FullstoryJsonValue> };
				required?: Array<string>;
				nullable?: boolean;
				enum?: Array<string>;
				format?: string;
			};
		};
		/** The display name of the profile. */
		name?: string;
	};
	'sessions.delete': {
		/** Client defined ID representing this profile to be used in profile management API calls and to specify when performing session analysis. */
		id: string;
	};
	'sessions.generateContext': {
		/** The UTF-8 encoded ID of the session for which to generate context data. To retrieve the Session ID you may use the appropriate Get Session Details API for [Web](/browser/get-session-details/), [iOS](/mobile/ios/get-session-details/), or [Android](/mobile/android/get-session-details/). As Session… */
		session_id: string;
		slice?: {
			/** Which end of the window event_limit and duration_limit_ms are measured from. FIRST keeps the earliest events found in the window, LAST the most recent. Has no effect if neither limit is set. */
			mode?: 'UNSPECIFIED' | 'FIRST' | 'LAST';
			/** Only keep this many events if greater than zero, counting from the first (FIRST) or last (LAST) event in the window. */
			event_limit?: number;
			/** Only keep events within this many milliseconds of the first (FIRST) or last (LAST) event in the window, if greater than zero. If event_limit is also set, whichever limit is more restrictive applies. */
			duration_limit_ms?: string;
			/** If specified, only events at or after this timestamp are included, regardless of mode. Together with end_timestamp this sets the window the limits apply within; an unset bound is the start of the session. */
			start_timestamp?: string;
			/** If specified, only events at or before this timestamp are included, regardless of mode. Together with start_timestamp this sets the window the limits apply within; an unset bound is the end of the session. */
			end_timestamp?: string;
		};
		context?: {
			/** Controls the session context elements to include, takes precedence over individual inclusion fields. Can be 'user', 'org', 'location', 'device'. If not specified and not excluded, all context elements are included. */
			include?: Array<string>;
			/** Controls the session context elements to exclude, takes precedence over individual exclusion fields. Can be 'user', 'org', 'location', 'device'. If not specified and not excluded, all context elements are included. */
			exclude?: Array<string>;
			exclude_org_context?: boolean;
			exclude_user_context?: boolean;
			exclude_location?: boolean;
			exclude_device?: boolean;
			/** Deprecated: use event.include_descriptions instead (takes precedence). */
			exclude_descriptions?: boolean;
		};
		events?: {
			/** Event types to exclude from the context. Valid event types: `navigate`, `click`, `dead-click`, `error-click`, `rage-click`, `input-change`, `network-error`, `console-error`, `mouse-thrash`, `highlight`, `copy`, `paste`, `element-seen`. See the [AI Session Summary API… */
			exclude_types?: Array<string>;
			/** Event types to include in the context. If specified, only these event types will be included. Valid event types: `navigate`, `click`, `dead-click`, `error-click`, `rage-click`, `input-change`, `network-error`, `console-error`, `mouse-thrash`, `highlight`, `copy`, `paste`, `element-seen`. See the… */
			include_types?: Array<string>;
			exclude_defined_events?: boolean;
			exclude_api_events?: boolean;
			exclude_event_timestamps?: boolean;
			exclude_selectors?: boolean;
			include_selector_tags?: boolean;
			trim_to_last_n_selectors?: number;
			include_tab_index?: boolean;
			include_descriptions?: boolean;
		};
		cache?: {
			enable_event_cache?: boolean;
		};
	};
	'sessions.generateSummary': {
		/** The UTF-8 encoded ID of the session for which to generate context data. To retrieve the Session ID you may use the appropriate Get Session Details API for [Web](/browser/get-session-details/), [iOS](/mobile/ios/get-session-details/), or [Android](/mobile/android/get-session-details/). As Session… */
		session_id: string;
		/** The `id` value returned from [Create Profile](/server/sessions/create-profile/). If no `config_profile` is provided, a simple synopsis of the user's experience will be returned. */
		config_profile?: string;
		/** If specified, only events before this timestamp will be included in the context. */
		end_timestamp?: string;
	};
	'sessions.generateSummaryWithOverrides': {
		/** The UTF-8 encoded ID of the session for which to generate context data. To retrieve the Session ID you may use the appropriate Get Session Details API for [Web](/browser/get-session-details/), [iOS](/mobile/ios/get-session-details/), or [Android](/mobile/android/get-session-details/). As Session… */
		session_id: string;
		/** The `id` value returned from [Create Profile](/server/sessions/create-profile/). If no `config_profile` is provided, a simple synopsis of the user's experience will be returned. */
		config_profile?: string;
		/** Optional override for session event slicing. Fields set here are merged on top of the existing profile's slice configuration. */
		slice?: {
			/** Which end of the window event_limit and duration_limit_ms are measured from. FIRST keeps the earliest events found in the window, LAST the most recent. Has no effect if neither limit is set. */
			mode?: 'UNSPECIFIED' | 'FIRST' | 'LAST';
			/** Only keep this many events if greater than zero, counting from the first (FIRST) or last (LAST) event in the window. */
			event_limit?: number;
			/** Only keep events within this many milliseconds of the first (FIRST) or last (LAST) event in the window, if greater than zero. If event_limit is also set, whichever limit is more restrictive applies. */
			duration_limit_ms?: string;
			/** If specified, only events at or after this timestamp are included, regardless of mode. Together with end_timestamp this sets the window the limits apply within; an unset bound is the start of the session. */
			start_timestamp?: string;
			/** If specified, only events at or before this timestamp are included, regardless of mode. Together with start_timestamp this sets the window the limits apply within; an unset bound is the end of the session. */
			end_timestamp?: string;
		};
		/** Optional override for session context inclusion/exclusion. Fields set here are merged on top of the existing profile's context configuration. */
		context?: {
			/** Controls the session context elements to include, takes precedence over individual inclusion fields. Can be 'user', 'org', 'location', 'device'. If not specified and not excluded, all context elements are included. */
			include?: Array<string>;
			/** Controls the session context elements to exclude, takes precedence over individual exclusion fields. Can be 'user', 'org', 'location', 'device'. If not specified and not excluded, all context elements are included. */
			exclude?: Array<string>;
			exclude_org_context?: boolean;
			exclude_user_context?: boolean;
			exclude_location?: boolean;
			exclude_device?: boolean;
			/** Deprecated: use event.include_descriptions instead (takes precedence). */
			exclude_descriptions?: boolean;
		};
		/** Optional override for event type filtering. Fields set here are merged on top of the existing profile's events configuration. */
		events?: {
			/** Event types to exclude from the context. Valid event types: `navigate`, `click`, `dead-click`, `error-click`, `rage-click`, `input-change`, `network-error`, `console-error`, `mouse-thrash`, `highlight`, `copy`, `paste`, `element-seen`. See the [AI Session Summary API… */
			exclude_types?: Array<string>;
			/** Event types to include in the context. If specified, only these event types will be included. Valid event types: `navigate`, `click`, `dead-click`, `error-click`, `rage-click`, `input-change`, `network-error`, `console-error`, `mouse-thrash`, `highlight`, `copy`, `paste`, `element-seen`. See the… */
			include_types?: Array<string>;
			exclude_defined_events?: boolean;
			exclude_api_events?: boolean;
			exclude_event_timestamps?: boolean;
			exclude_selectors?: boolean;
			include_selector_tags?: boolean;
			trim_to_last_n_selectors?: number;
			include_tab_index?: boolean;
			include_descriptions?: boolean;
		};
		/** Optional override for event caching behavior. Fields set here are merged on top of the existing profile's cache configuration. */
		cache?: {
			enable_event_cache?: boolean;
		};
		/** Optional override for LLM model selection, prompts, temperature, and response schema. Fields set here are merged on top of the existing profile's LLM configuration. */
		llm?: {
			/** Text to be included in the Generative AI prompt before including the contextual representation of the requested session. */
			pre_prompt?: string;
			/** Text to be included in the Generative AI prompt after including the contextual representation of the requested session. */
			post_prompt?: string;
			/** Controls the randomness of text generated by a large language model. */
			temperature?: number;
			/** Defines the JSON schema for the model's output. The LLM response is highly reliable at conforming to this schema, ensuring a structured and predictable format. This implementation adheres to the JSON Schema specification, except that 1) All `type` values must be capitalized (e.g., `OBJECT`,… */
			response_schema?: {
				type?:
					| 'OPENAPI_TYPE_UNSPECIFIED'
					| 'STRING'
					| 'NUMBER'
					| 'INTEGER'
					| 'BOOLEAN'
					| 'ARRAY'
					| 'OBJECT';
				title?: string;
				description?: string;
				/** circular([object Object]) */
				items?: Record<string, FullstoryJsonValue>;
				properties?: { [key: string]: Record<string, FullstoryJsonValue> };
				required?: Array<string>;
				nullable?: boolean;
				enum?: Array<string>;
				format?: string;
			};
		};
	};
	'sessions.get': {
		/** Client defined ID representing this profile to be used in profile management API calls and to specify when performing session analysis. */
		id: string;
	};
	'sessions.list': {
		/** The application-specific ID you have assigned to the user (the value passed to `FS('setIdentity')`). Required if neither `email` nor `session_uid` is provided. */
		uid?: string;
		/** The email address associated with the user. Required if neither `uid` nor `session_uid` is provided. */
		email?: string;
		/** The maximum number of sessions to return. Defaults to 20 when unset. */
		limit?: string;
		/** A customer-defined session identifier (the value passed as `uid` when starting a session via the Fullstory SDK or server API). Returns a single matching session. Mutually exclusive with `uid` and `email`. */
		session_uid?: string;
	};
	'sessions.listEvents': {
		/** The UTF-8 encoded ID of the session for which to generate context data. To retrieve the Session ID you may use the appropriate Get Session Details API for [Web](/browser/get-session-details/), [iOS](/mobile/ios/get-session-details/), or [Android](/mobile/android/get-session-details/). As Session… */
		session_id: string;
		/** Deprecated. */
		enable_event_cache?: boolean;
	};
	'sessions.listProfiles': {
		/** Optionally limit the number of profiles returned. Defaults to 20. The max limit for a single request is 100. */
		limit?: number;
		/** The token indicating the page of profiles to fetch. This value should not be specified when requesting the first page of profiles. */
		page_token?: string;
	};
	'sessions.update': {
		/** Client defined ID representing this profile to be used in profile management API calls and to specify when performing session analysis. */
		id: string;
		slice?: {
			/** Which end of the window event_limit and duration_limit_ms are measured from. FIRST keeps the earliest events found in the window, LAST the most recent. Has no effect if neither limit is set. */
			mode?: 'UNSPECIFIED' | 'FIRST' | 'LAST';
			/** Only keep this many events if greater than zero, counting from the first (FIRST) or last (LAST) event in the window. */
			event_limit?: number;
			/** Only keep events within this many milliseconds of the first (FIRST) or last (LAST) event in the window, if greater than zero. If event_limit is also set, whichever limit is more restrictive applies. */
			duration_limit_ms?: string;
			/** If specified, only events at or after this timestamp are included, regardless of mode. Together with end_timestamp this sets the window the limits apply within; an unset bound is the start of the session. */
			start_timestamp?: string;
			/** If specified, only events at or before this timestamp are included, regardless of mode. Together with start_timestamp this sets the window the limits apply within; an unset bound is the end of the session. */
			end_timestamp?: string;
		};
		context?: {
			/** Controls the session context elements to include, takes precedence over individual inclusion fields. Can be 'user', 'org', 'location', 'device'. If not specified and not excluded, all context elements are included. */
			include?: Array<string>;
			/** Controls the session context elements to exclude, takes precedence over individual exclusion fields. Can be 'user', 'org', 'location', 'device'. If not specified and not excluded, all context elements are included. */
			exclude?: Array<string>;
			exclude_org_context?: boolean;
			exclude_user_context?: boolean;
			exclude_location?: boolean;
			exclude_device?: boolean;
			/** Deprecated: use event.include_descriptions instead (takes precedence). */
			exclude_descriptions?: boolean;
		};
		events?: {
			/** Event types to exclude from the context. Valid event types: `navigate`, `click`, `dead-click`, `error-click`, `rage-click`, `input-change`, `network-error`, `console-error`, `mouse-thrash`, `highlight`, `copy`, `paste`, `element-seen`. See the [AI Session Summary API… */
			exclude_types?: Array<string>;
			/** Event types to include in the context. If specified, only these event types will be included. Valid event types: `navigate`, `click`, `dead-click`, `error-click`, `rage-click`, `input-change`, `network-error`, `console-error`, `mouse-thrash`, `highlight`, `copy`, `paste`, `element-seen`. See the… */
			include_types?: Array<string>;
			exclude_defined_events?: boolean;
			exclude_api_events?: boolean;
			exclude_event_timestamps?: boolean;
			exclude_selectors?: boolean;
			include_selector_tags?: boolean;
			trim_to_last_n_selectors?: number;
			include_tab_index?: boolean;
			include_descriptions?: boolean;
		};
		cache?: {
			enable_event_cache?: boolean;
		};
		/** Configuration used to select the LLM model and related prompt and inference options. */
		llm?: {
			/** Text to be included in the Generative AI prompt before including the contextual representation of the requested session. */
			pre_prompt?: string;
			/** Text to be included in the Generative AI prompt after including the contextual representation of the requested session. */
			post_prompt?: string;
			/** Controls the randomness of text generated by a large language model. */
			temperature?: number;
			/** Defines the JSON schema for the model's output. The LLM response is highly reliable at conforming to this schema, ensuring a structured and predictable format. This implementation adheres to the JSON Schema specification, except that 1) All `type` values must be capitalized (e.g., `OBJECT`,… */
			response_schema?: {
				type?:
					| 'OPENAPI_TYPE_UNSPECIFIED'
					| 'STRING'
					| 'NUMBER'
					| 'INTEGER'
					| 'BOOLEAN'
					| 'ARRAY'
					| 'OBJECT';
				title?: string;
				description?: string;
				/** circular([object Object]) */
				items?: Record<string, FullstoryJsonValue>;
				properties?: { [key: string]: Record<string, FullstoryJsonValue> };
				required?: Array<string>;
				nullable?: boolean;
				enum?: Array<string>;
				format?: string;
			};
		};
		/** The display name of the profile. */
		name?: string;
	};
	'settings.getDomain': {
		/** Determines which platform to show settings from - `web` or `mobile`. Defaults to `web`. */
		platform?: string;
	};
	'settings.getDomainSettingsHistory': {
		/** The token to start the page at. The default is the most recent version of settings. */
		paginationToken?: string;
		/** The max number of returned versions. The default is 20 and the max is 100. */
		limit?: number;
		/** Determines which platform to show settings from - `web` or `mobile`. Defaults to `web`. */
		platform?: string;
	};
	'settings.getGeo': Record<string, never>;
	'settings.getGeoSettingsHistory': {
		/** The token to start the page at. The default is the most recent version of settings. */
		paginationToken?: string;
		/** The max number of returned versions. The default is 20 and the max is 100. */
		limit?: number;
	};
	'settings.getPrivacy': Record<string, never>;
	'settings.getRecordingBlockRules': Record<string, never>;
	'settings.getRecordingBlockRulesHistory': {
		/** The token to start the page at. The default is the most recent version of settings. */
		paginationToken?: string;
		/** The max number of returned versions. The default is 20 and the max is 100. */
		limit?: number;
	};
	'settings.getRecordingFeatures': {
		/** Determines which platform to show settings from - `web` or `mobile`. Defaults to `web`. */
		platform?: string;
	};
	'settings.getRecordingFeaturesHistory': {
		/** The token to start the page at. The default is the most recent version of settings. */
		paginationToken?: string;
		/** The max number of returned versions. The default is 20 and the max is 100. */
		limit?: number;
		/** Determines which platform to show settings from - `web` or `mobile`. Defaults to `web`. */
		platform?: string;
	};
	'settings.getTargeting': Record<string, never>;
	'settings.getTargetingSettingsHistory': {
		/** The token to start the page at. The default is the most recent version of settings. */
		paginationToken?: string;
		/** The max number of returned versions. The default is 20 and the max is 100. */
		limit?: number;
	};
	'settings.updateElementBlockRules': {
		addElementBlocks?: Array<{
			/** A CSS selector identifying the elements that this block rule should apply to. Required. */
			selector?: string;
			/** Membership in a privacy rule group. Defaults to 0, means no group. */
			groupId?: number;
			/** If true, indicates that it is safe to record these elements in sessions with user consent. Optional. Defaults to false. */
			consentControlled?: boolean;
			/** Administrator notes about this rule. Optional. */
			notes?: string;
			/** What type of block rule this is. See Fullstory privacy documentation for details. Optional. Defaults to BLOCK_EXCLUDE. */
			type?: 'BLOCK_EXCLUDE' | 'BLOCK_MASK' | 'BLOCK_UNMASK';
			/** RuleScope is used to limit the scope exclusion rules so a customer can dogfood a rule in "audited" sessions they record themselves before turning the rule on for all of their users. - ALL_SESSIONS: Apply always (default). - NO_SESSIONS: Never apply. - PREVIEW_SESSIONS_ONLY: Apply only for… */
			scope?:
				| 'ALL_SESSIONS'
				| 'NO_SESSIONS'
				| 'PREVIEW_SESSIONS_ONLY'
				| 'LIVE_SESSIONS_ONLY';
			/** CSS selectors identifying elements that this block rule should NOT apply to. */
			ruleExceptions?: Array<{
				/** CSS selectors identifying elements that this block rule should NOT apply to. */
				selector?: string;
			}>;
		}>;
		updateElementBlocks?: Array<{
			/** Subset of properties from ElementBlockRules used for uniquely identifying the ElementBlockRules. Required. */
			key?: {
				/** A CSS selector identifying the elements that this block rule should apply to. */
				selector?: string;
				/** Membership in a privacy rule group. Defaults to 0, means no group. */
				groupId?: number;
			};
			/** The desired update values for the ElementBlockRules Required. */
			update?: {
				/** A CSS selector identifying the elements that this block rule should apply to. Optional. No-op when not provided, or if an empty string is provided. */
				selector?: string;
				/** If true, indicates that it is safe to record these elements in sessions with user consent. Optional. No-op when not provided. */
				consentControlled?: boolean;
				/** Administrator notes about this rule. Optional. No-op when not provided. Providing an empty string will remove any existing notes. */
				notes?: string;
				/** What type of block rule this is. See Fullstory privacy documentation for details. Optional. No-op when not provided. */
				type?: 'BLOCK_EXCLUDE' | 'BLOCK_MASK' | 'BLOCK_UNMASK';
				/** The scope of the rule, which determines which sessions are affected. Optional. No-op when not provided. */
				scope?:
					| 'ALL_SESSIONS'
					| 'NO_SESSIONS'
					| 'PREVIEW_SESSIONS_ONLY'
					| 'LIVE_SESSIONS_ONLY';
				/** A list of exceptions identifying elements by CSS selectors that this block rule should NOT apply to. The entire list will be replaced, any existing exceptions will be cleared if not provided, or if an empty array [] is provided. */
				ruleExceptions?: Array<Record<string, FullstoryJsonValue>>;
				groupId?: number;
			};
		}>;
		removeElementBlocks?: Array<{
			/** A CSS selector identifying the elements that this block rule should apply to. */
			selector?: string;
			/** Membership in a privacy rule group. Defaults to 0, means no group. */
			groupId?: number;
		}>;
	};
	'users.createBatchUserImportJob': {
		/** Optional header for making the request idempotent */
		idempotencyKey?: string;
		/** The list of users and their information that should be imported in this batch request */
		requests: Array<{
			/** The Fullstory assigned user ID */
			id?: string;
			/** The application-specific ID you've given to the user */
			uid?: string;
			/** The nice-looking name for this user */
			display_name?: string;
			/** The email address associated with this user */
			email?: string;
			/** Properties that provide additional information about your user. - Up to 500 unique properties are allowed. - Property names must be a sequence of alphanumeric characters A-Z, a-z, or 0-9 and underscores ("_"). - Property names must start with an alphabetic character (A-Z or a-z). - The maximum… */
			properties?: Record<string, FullstoryJsonValue>;
			/** Optional schema declaration, to define the structure of the data and override Fullstory's default type inference. */
			schema?: {
				/** A mapping of field names to their corresponding types. */
				properties?: Record<string, FullstoryJsonValue>;
			};
		}>;
	};
	'users.createUserStream': {
		/** Optional header for making the request idempotent */
		idempotencyKey?: string;
		/** The application-specific ID you've given to the user */
		uid?: string;
		/** The nice-looking name for this user */
		display_name?: string;
		/** The email address associated with this user */
		email?: string;
		/** Properties that provide additional information about your user. - Up to 500 unique properties are allowed. - Property names must be a sequence of alphanumeric characters A-Z, a-z, or 0-9 and underscores ("_"). - Property names must start with an alphabetic character (A-Z or a-z). - The maximum… */
		properties?: Record<string, FullstoryJsonValue>;
		/** Optional schema declaration, to define the structure of the data and override Fullstory's default type inference. */
		schema?: {
			/** A mapping of field names to their corresponding types. */
			properties?: Record<string, FullstoryJsonValue>;
		};
	};
	'users.delete': {
		/** The Fullstory-generated id for the user - not required if `uid` is passed as a query parameter (the Fullstory-generated id differs from the customer-provided uid). */
		id: string;
		/** The customer-provided id for a user - required if the `id` parameter isn't included in the URL path */
		uid?: string;
	};
	'users.get': {
		/** The Fullstory assigned user ID */
		id: string;
		/** Whether to include the schema in the response. */
		include_schema?: boolean;
	};
	'users.getBatchUserImportErrors': {
		/** ID that can be used to check the status and retrieve results for the batch import */
		job_id: string;
		/** The token that can be used in a request to fetch the next page of results */
		page_token?: string;
	};
	'users.getBatchUserImportStatus': {
		/** ID that can be used to check the status and retrieve results for the batch import */
		job_id: string;
	};
	'users.getBatchUserImports': {
		/** ID that can be used to check the status and retrieve results for the batch import */
		job_id: string;
		/** The token that can be used in a request to fetch the next page of results */
		page_token?: string;
		/** Whether to include schemas in the response. */
		include_schema?: boolean;
	};
	'users.getCreateUserStreamStatus': {
		/** The request ID for this asynchronous operation that can be used to query for status of this operation. */
		request_id: string;
	};
	'users.list': {
		/** The application-specific ID you've given to a user */
		uid?: string;
		/** The email address associated with a user */
		email?: string;
		/** The nice-looking name for a user */
		display_name?: string;
		/** Whether or not a user is anonymous or identified */
		is_identified?: boolean;
		/** The token indicating the page of users to fetch. The same filter criteria should be supplied. This value should not be specified when requesting the first page of users. */
		page_token?: string;
		/** Whether to include schemas in the response. */
		include_schema?: boolean;
	};
	'users.update': {
		/** The Fullstory assigned user ID */
		id: string;
		/** The application-specific ID you've given to the user */
		uid?: string;
		/** The nice-looking name for this user */
		display_name?: string;
		/** The email address associated with this user */
		email?: string;
		/** Properties that provide additional information about your user. - Up to 500 unique properties are allowed. - Property names must be a sequence of alphanumeric characters A-Z, a-z, or 0-9 and underscores ("_"). - Property names must start with an alphabetic character (A-Z or a-z). - The maximum… */
		properties?: Record<string, FullstoryJsonValue>;
		/** Optional schema declaration, to define the structure of the data and override Fullstory's default type inference. */
		schema?: {
			/** A mapping of field names to their corresponding types. */
			properties?: Record<string, FullstoryJsonValue>;
		};
	};
	'users.upsert': {
		/** Optional header for making the request idempotent */
		idempotencyKey?: string;
		/** The application-specific ID you've given to the user */
		uid?: string;
		/** The nice-looking name for this user */
		display_name?: string;
		/** The email address associated with this user */
		email?: string;
		/** Properties that provide additional information about your user. - Up to 500 unique properties are allowed. - Property names must be a sequence of alphanumeric characters A-Z, a-z, or 0-9 and underscores ("_"). - Property names must start with an alphabetic character (A-Z or a-z). - The maximum… */
		properties?: Record<string, FullstoryJsonValue>;
		/** Optional schema declaration, to define the structure of the data and override Fullstory's default type inference. */
		schema?: {
			/** A mapping of field names to their corresponding types. */
			properties?: Record<string, FullstoryJsonValue>;
		};
	};
	'webhooks.create': {
		/** The URL that will receive the webhook events. */
		url?: string;
		/** The types of events that this endpoint should receive. This is an array of objects; each object has an `eventName` property indicating the kind of event. The object may also have a `subcategory` property: some kinds of events require a subcategory. */
		event_types?: Array<{
			/** The name of an event. There is a fixed set of supported event names, each representing a different kind of event that can be sent to a webhook endpoint. This is the same value that is sent to a webhook endpoint, in the "eventName" field of the request payload. */
			event_name?: string;
			/** Optional subcategory. Some event types require further specifying a subcategory. For example, the "recording.event.custom" event requires specifying a particular custom event as the subcategory. This field will be empty for kinds of events that do not require a subcategory. When specified, this… */
			subcategory?: string;
		}>;
		/** The shared secret that will be used to sign the events, so that the endpoint can [authenticate Fullstory](/overview#authentication-with-the-shared-secret). */
		secret?: string;
	};
	'webhooks.delete': {
		/** ID of the endpoint, as returned by the [Create Endpoint](../create-endpoint) or [List Endpoints](../list-endpoints) APIs. */
		id: string;
	};
	'webhooks.get': {
		/** ID of the endpoint, as returned by the [Create Endpoint](../create-endpoint) or [List Endpoints](../list-endpoints) APIs. */
		id: string;
	};
	'webhooks.getSampleData': {
		event_name: string;
		subcategory?: string;
		version?: number;
	};
	'webhooks.list': {
		/** Optional pagination token, for retrieving further results after a previous page request. */
		pagination_token?: string;
		/** Optional limit to the number of endpoints returned. If not specified, the max (100) endpoints are returned. */
		limit?: number;
	};
	'webhooks.listEventSubcategories': {
		/** The name of an event type that has subcategories, as returned by the [List Event Types](../list-event-types) API. */
		event_name: string;
		/** Optional pagination token, for retrieving further results after a previous page request. */
		pagination_token?: string;
		/** Optional limit to the number of values returned. If not specified, the max (1000) values are returned. */
		limit?: number;
	};
	'webhooks.listEventTypes': Record<string, never>;
	'webhooks.update': {
		/** ID of the endpoint that is returned by the [Create Endpoint](../create-endpoint) or the [List Endpoints](../list-endpoints) API. */
		id: string;
		/** If present and true, the given endpoint will be disabled and stop receiving events. Otherwise, the given endpoint will be enabled. */
		disabled?: boolean;
		/** The new set of event types that the endpoint should receive. If absent or an empty list, the set of events will not be changed. */
		event_types?: Array<{
			/** The name of an event. There is a fixed set of supported event names, each representing a different kind of event that can be sent to a webhook endpoint. This is the same value that is sent to a webhook endpoint, in the "eventName" field of the request payload. */
			event_name?: string;
			/** Optional subcategory. Some event types require further specifying a subcategory. For example, the "recording.event.custom" event requires specifying a particular custom event as the subcategory. This field will be empty for kinds of events that do not require a subcategory. When specified, this… */
			subcategory?: string;
		}>;
		/** The new URL for the endpoint. Note that changing the URL also changes the ID of the endpoint. See the `id` property in the response for the endpoint's new ID. If absent or an empty string, the URL will not be changed. */
		url?: string;
		/** The new secret for the endpoint used for signing payloads. If absent or an empty string, the secret will not be changed. */
		secret?: string;
	};
};

export type FullstoryOperationOutputs = {
	'account.get': {
		/** The Org Id corresponding to the authenticated API key */
		orgId?: string | null;
		/** The Embed Partner Id corresponding to the authenticated API key */
		embedPartnerId?: string | null;
		/** The email corresponding to the authenticated seat. This will be blank if the request used the legacy org key instead of a per-user key. */
		email?: string | null;
		/** The email corresponding to the authenticated seat. This will be blank if the request used the legacy org key instead of a per-user key. */
		clientId?: string | null;
		/** The Role associated with the api key */
		role?: string | null;
		/** The Scopes associated with the access token */
		scopes?: string | null;
	};
	'annotations.create': {
		/** The annotation's text. */
		text?: string | null;
		/** The annotation's start time represented in ISO 8601 format. If this was not set in the request, it will be set to Fullstory's server time. */
		start_time?: string | null;
		/** The annotation's end time represented in ISO 8601 format. If this was not set in the request, it will be set the start_time field. */
		end_time?: string | null;
		/** The annotation's provided 'source' field. */
		source?: string | null;
	};
	'datasets.list': {
		datasets?: Array<{
			/** The dataset's unique identifier. */
			id?: string | null;
			/** The dataset's name. */
			name?: string | null;
			/** Optional. The dataset's description. */
			description?: string | null;
		}> | null;
	};
	'elementBlockRules.create': {
		/** Server-generated unique identifier. */
		id?: string | null;
		/** Human-readable name for the rule. */
		name?: string | null;
		/** Administrator notes about this rule. */
		description?: string | null;
		/** Defines which elements the rule targets using CSS selectors. For web, this matches DOM elements. For mobile platforms, this matches elements in the Fullstory mobile SDK's view hierarchy. */
		source?: {
			/** A CSS selector identifying the elements that this block rule should apply to. */
			selector?: string | null;
			/** CSS selectors identifying elements that should be excluded from this rule, even if they match the primary selector. For example, if the selector targets all form inputs, an exception selector could exempt a specific non-sensitive field. */
			exception_selectors?: Array<string> | null;
			/** Output only. A simplified version of the primary selector, automatically generated for rules that use descendant selector syntax and target mobile platforms. Used by older Fullstory mobile SDK versions that do not support descendant selector syntax. This field is read-only and cannot be set… */
			backup_selector?: string | null;
		} | null;
		/** Defines what action the rule performs on matched elements. */
		operation?: {
			/** The privacy action applied to matched elements. EXCLUDE removes the element from capture entirely. MASK replaces text content and input values with placeholder characters, preventing the original content from being captured. UNMASK explicitly captures the element as-is, overriding any broader… */
			action?: string | null;
			/** When true, elements matching this rule may be captured in sessions where the end user has given explicit consent via the Fullstory consent API. When false (the default), the rule's privacy action applies regardless of consent status. */
			consent?: boolean | null;
			/** Controls which sessions this rule applies to. ALL_SESSIONS: Applies to all captured sessions (default). NO_SESSIONS: Disables the rule without deleting it. PREVIEW_SESSIONS_ONLY: Applies only during preview sessions, which are short-lived test sessions you can start from the Fullstory app to… */
			scope?: string | null;
		} | null;
		/** Which capture platforms this rule applies to. */
		platforms?: Array<string> | null;
		/** Output only. Indicates which fields can be modified when updating this rule. EDITABLE_ANY: all fields can be changed (custom rules). EDITABLE_DESCRIPTION_ONLY: only the description can be changed. EDITABLE_DESCRIPTION_SCOPE_AND_EXCEPTIONS: the description, scope, and exception selectors can be… */
		editable?: string | null;
		/** Output only. Identifies which built-in rule group this rule belongs to, if any. A value of 0 indicates a custom (user-created) rule. Non-zero values identify built-in rule groups such as Form Privacy or Mobile Unmask Rules. */
		group_id?: number | null;
		/** Output only. When this rule was created. */
		created_at?: string | null;
		/** Output only. When this rule was last updated. */
		last_updated?: string | null;
		/** Output only. The user who last updated this rule. */
		last_updated_by?: string | null;
	};
	'elementBlockRules.delete': Record<string, FullstoryJsonValue>;
	'elementBlockRules.get': {
		/** Server-generated unique identifier. */
		id?: string | null;
		/** Human-readable name for the rule. */
		name?: string | null;
		/** Administrator notes about this rule. */
		description?: string | null;
		/** Defines which elements the rule targets using CSS selectors. For web, this matches DOM elements. For mobile platforms, this matches elements in the Fullstory mobile SDK's view hierarchy. */
		source?: {
			/** A CSS selector identifying the elements that this block rule should apply to. */
			selector?: string | null;
			/** CSS selectors identifying elements that should be excluded from this rule, even if they match the primary selector. For example, if the selector targets all form inputs, an exception selector could exempt a specific non-sensitive field. */
			exception_selectors?: Array<string> | null;
			/** Output only. A simplified version of the primary selector, automatically generated for rules that use descendant selector syntax and target mobile platforms. Used by older Fullstory mobile SDK versions that do not support descendant selector syntax. This field is read-only and cannot be set… */
			backup_selector?: string | null;
		} | null;
		/** Defines what action the rule performs on matched elements. */
		operation?: {
			/** The privacy action applied to matched elements. EXCLUDE removes the element from capture entirely. MASK replaces text content and input values with placeholder characters, preventing the original content from being captured. UNMASK explicitly captures the element as-is, overriding any broader… */
			action?: string | null;
			/** When true, elements matching this rule may be captured in sessions where the end user has given explicit consent via the Fullstory consent API. When false (the default), the rule's privacy action applies regardless of consent status. */
			consent?: boolean | null;
			/** Controls which sessions this rule applies to. ALL_SESSIONS: Applies to all captured sessions (default). NO_SESSIONS: Disables the rule without deleting it. PREVIEW_SESSIONS_ONLY: Applies only during preview sessions, which are short-lived test sessions you can start from the Fullstory app to… */
			scope?: string | null;
		} | null;
		/** Which capture platforms this rule applies to. */
		platforms?: Array<string> | null;
		/** Output only. Indicates which fields can be modified when updating this rule. EDITABLE_ANY: all fields can be changed (custom rules). EDITABLE_DESCRIPTION_ONLY: only the description can be changed. EDITABLE_DESCRIPTION_SCOPE_AND_EXCEPTIONS: the description, scope, and exception selectors can be… */
		editable?: string | null;
		/** Output only. Identifies which built-in rule group this rule belongs to, if any. A value of 0 indicates a custom (user-created) rule. Non-zero values identify built-in rule groups such as Form Privacy or Mobile Unmask Rules. */
		group_id?: number | null;
		/** Output only. When this rule was created. */
		created_at?: string | null;
		/** Output only. When this rule was last updated. */
		last_updated?: string | null;
		/** Output only. The user who last updated this rule. */
		last_updated_by?: string | null;
	};
	'elementBlockRules.list': {
		/** The list of element block rules. */
		results?: Array<{
			/** Server-generated unique identifier. */
			id?: string | null;
			/** Human-readable name for the rule. */
			name?: string | null;
			/** Administrator notes about this rule. */
			description?: string | null;
			/** Defines which elements the rule targets using CSS selectors. For web, this matches DOM elements. For mobile platforms, this matches elements in the Fullstory mobile SDK's view hierarchy. */
			source?: {
				/** A CSS selector identifying the elements that this block rule should apply to. */
				selector?: string | null;
				/** CSS selectors identifying elements that should be excluded from this rule, even if they match the primary selector. For example, if the selector targets all form inputs, an exception selector could exempt a specific non-sensitive field. */
				exception_selectors?: Array<string> | null;
				/** Output only. A simplified version of the primary selector, automatically generated for rules that use descendant selector syntax and target mobile platforms. Used by older Fullstory mobile SDK versions that do not support descendant selector syntax. This field is read-only and cannot be set… */
				backup_selector?: string | null;
			} | null;
			/** Defines what action the rule performs on matched elements. */
			operation?: {
				/** The privacy action applied to matched elements. EXCLUDE removes the element from capture entirely. MASK replaces text content and input values with placeholder characters, preventing the original content from being captured. UNMASK explicitly captures the element as-is, overriding any broader… */
				action?: string | null;
				/** When true, elements matching this rule may be captured in sessions where the end user has given explicit consent via the Fullstory consent API. When false (the default), the rule's privacy action applies regardless of consent status. */
				consent?: boolean | null;
				/** Controls which sessions this rule applies to. ALL_SESSIONS: Applies to all captured sessions (default). NO_SESSIONS: Disables the rule without deleting it. PREVIEW_SESSIONS_ONLY: Applies only during preview sessions, which are short-lived test sessions you can start from the Fullstory app to… */
				scope?: string | null;
			} | null;
			/** Which capture platforms this rule applies to. */
			platforms?: Array<string> | null;
			/** Output only. Indicates which fields can be modified when updating this rule. EDITABLE_ANY: all fields can be changed (custom rules). EDITABLE_DESCRIPTION_ONLY: only the description can be changed. EDITABLE_DESCRIPTION_SCOPE_AND_EXCEPTIONS: the description, scope, and exception selectors can be… */
			editable?: string | null;
			/** Output only. Identifies which built-in rule group this rule belongs to, if any. A value of 0 indicates a custom (user-created) rule. Non-zero values identify built-in rule groups such as Form Privacy or Mobile Unmask Rules. */
			group_id?: number | null;
			/** Output only. When this rule was created. */
			created_at?: string | null;
			/** Output only. When this rule was last updated. */
			last_updated?: string | null;
			/** Output only. The user who last updated this rule. */
			last_updated_by?: string | null;
		}> | null;
		/** The total number of element block rules across all pages. */
		total_records?: string | null;
		/** Pagination token for the next page of results. Null when there are no more results. */
		next_page_token?: string | null;
	};
	'elementBlockRules.update': {
		/** Server-generated unique identifier. */
		id?: string | null;
		/** Human-readable name for the rule. */
		name?: string | null;
		/** Administrator notes about this rule. */
		description?: string | null;
		/** Defines which elements the rule targets using CSS selectors. For web, this matches DOM elements. For mobile platforms, this matches elements in the Fullstory mobile SDK's view hierarchy. */
		source?: {
			/** A CSS selector identifying the elements that this block rule should apply to. */
			selector?: string | null;
			/** CSS selectors identifying elements that should be excluded from this rule, even if they match the primary selector. For example, if the selector targets all form inputs, an exception selector could exempt a specific non-sensitive field. */
			exception_selectors?: Array<string> | null;
			/** Output only. A simplified version of the primary selector, automatically generated for rules that use descendant selector syntax and target mobile platforms. Used by older Fullstory mobile SDK versions that do not support descendant selector syntax. This field is read-only and cannot be set… */
			backup_selector?: string | null;
		} | null;
		/** Defines what action the rule performs on matched elements. */
		operation?: {
			/** The privacy action applied to matched elements. EXCLUDE removes the element from capture entirely. MASK replaces text content and input values with placeholder characters, preventing the original content from being captured. UNMASK explicitly captures the element as-is, overriding any broader… */
			action?: string | null;
			/** When true, elements matching this rule may be captured in sessions where the end user has given explicit consent via the Fullstory consent API. When false (the default), the rule's privacy action applies regardless of consent status. */
			consent?: boolean | null;
			/** Controls which sessions this rule applies to. ALL_SESSIONS: Applies to all captured sessions (default). NO_SESSIONS: Disables the rule without deleting it. PREVIEW_SESSIONS_ONLY: Applies only during preview sessions, which are short-lived test sessions you can start from the Fullstory app to… */
			scope?: string | null;
		} | null;
		/** Which capture platforms this rule applies to. */
		platforms?: Array<string> | null;
		/** Output only. Indicates which fields can be modified when updating this rule. EDITABLE_ANY: all fields can be changed (custom rules). EDITABLE_DESCRIPTION_ONLY: only the description can be changed. EDITABLE_DESCRIPTION_SCOPE_AND_EXCEPTIONS: the description, scope, and exception selectors can be… */
		editable?: string | null;
		/** Output only. Identifies which built-in rule group this rule belongs to, if any. A value of 0 indicates a custom (user-created) rule. Non-zero values identify built-in rule groups such as Form Privacy or Mobile Unmask Rules. */
		group_id?: number | null;
		/** Output only. When this rule was created. */
		created_at?: string | null;
		/** Output only. When this rule was last updated. */
		last_updated?: string | null;
		/** Output only. The user who last updated this rule. */
		last_updated_by?: string | null;
	};
	'events.create': Record<string, FullstoryJsonValue>;
	'events.createBatchEventsImportJob': {
		/** Information about the job that was initiated to import the list of events submitted. */
		job?: {
			/** ID of the job. */
			id?: string | null;
			/** Status of the job. */
			status?: string | null;
			/** Time the job was accepted. */
			created?: string | null;
			/** Time the job was finished, either successfully or unsuccessfully. */
			finished?: string | null;
		} | null;
	};
	'events.getBatchEventsImportErrors':
		| {
				/** Page of events import failures for the batch import */
				results?: Array<{
					/** A description of the failure encountered while importing the events. */
					message?: string | null;
					/** The error code. */
					code?: string | null;
					/** The corresponding events import request that resulted in the failure. */
					event?: {
						/** The user identifier. If `session.id` is provided, the `session.id` is enough to identify a session for which to create the event, and `user` will not be accepted. If `session.use_most_recent` is set to `true`, one and only one`user` field is required. */
						user?: {
							/** The application-specific ID you've given to the user. */
							uid?: string | null;
							/** The Fullstory-assigned user ID. This value is returned in a `POST /v2/users` (create user) response. */
							id?: string | null;
						} | null;
						/** The session identifier. If `use_most_recent` is specified to `true` then the most recent session within 30 minutes will be used. If no recent session is found or `use_most_recent` is `false` or not specified, then a session with the provided `id` would be used. If that session is not found or… */
						session?: {
							/** The Fullstory generated identifier for the session to associate the event with. If this session has recorded too much activity, the request is rejected with `code: session_page_limit_exceeded`; see the `session` field description. */
							id?: string | null;
							/** Associate events with the most recent session captured from the user. Defaults to `false`.` If set to `true`, a `user` is required. The user must have a session within the past 30 minutes, otherwise the events will be created for the user without a session. It is recommended to use `session.id`… */
							use_most_recent?: boolean | null;
							/** The application-specific ID you've given to the session. */
							uid?: string | null;
						} | null;
						/** The context in which the events are attached to. */
						context?: {
							/** The browser context in which the events are attached to. */
							browser?: {
								url?: string | null;
								user_agent?: string | null;
								initial_referrer?: string | null;
							} | null;
							/** The mobile context in which the events are attached to. */
							mobile?: {
								app_id?: string | null;
								app_version?: string | null;
								app_name?: string | null;
								build_variant?: string | null;
							} | null;
							/** The device context in which the events are attached to. */
							device?: {
								manufacturer?: string | null;
								model?: string | null;
								screen_width?: number | null;
								screen_height?: number | null;
								viewport_width?: number | null;
								viewport_height?: number | null;
							} | null;
							/** The location context in which the events are attached to. */
							location?: {
								/** ISO 3166-1 alpha-2 standard country code. */
								country?: string | null;
								/** ISO-3166-2 standard region code. */
								region?: string | null;
								/** Name of the city. */
								city?: string | null;
								latitude?: number | null;
								longitude?: number | null;
								ip_address?: string | null;
							} | null;
						} | null;
						/** The event's name. */
						name?: string | null;
						/** Optional. The event's timestamp represented in ISO 8601 format. If not provided, the current Fullstory server time will be used. It is recommended to always set the timestamp. */
						timestamp?: string | null;
						/** Optional. The custom event's payload. */
						properties?: Record<string, FullstoryJsonValue> | null;
						/** Optional. Schema declaration, to define the structure of the data, the schema will override Fullstory's default type inference. */
						schema?: {
							/** A mapping of field names to their corresponding types. */
							properties?: Record<string, FullstoryJsonValue> | null;
						} | null;
						/** Optional. Page-scoped properties that get denormalized onto all events on the page, enabling search and filtering by page-level metadata. */
						page_properties?: Record<string, FullstoryJsonValue> | null;
						/** Optional. Schema declaration for page_properties, to define the structure of the data. The schema will override Fullstory's default type inference. */
						page_properties_schema?: {
							/** A mapping of field names to their corresponding types. */
							properties?: Record<string, FullstoryJsonValue> | null;
						} | null;
					} | null;
					/** If there is any `shared` data from the original import request that may have caused conflict with data from within this event. */
					shared?: {
						/** The context in which the events are attached to. */
						context?: {
							/** The browser context in which the events are attached to. */
							browser?: {
								url?: string | null;
								user_agent?: string | null;
								initial_referrer?: string | null;
							} | null;
							/** The mobile context in which the events are attached to. */
							mobile?: {
								app_id?: string | null;
								app_version?: string | null;
								app_name?: string | null;
								build_variant?: string | null;
							} | null;
							/** The device context in which the events are attached to. */
							device?: {
								manufacturer?: string | null;
								model?: string | null;
								screen_width?: number | null;
								screen_height?: number | null;
								viewport_width?: number | null;
								viewport_height?: number | null;
							} | null;
							/** The location context in which the events are attached to. */
							location?: {
								/** ISO 3166-1 alpha-2 standard country code. */
								country?: string | null;
								/** ISO-3166-2 standard region code. */
								region?: string | null;
								/** Name of the city. */
								city?: string | null;
								latitude?: number | null;
								longitude?: number | null;
								ip_address?: string | null;
							} | null;
						} | null;
						/** The user identifier. If `session.id` is provided, the `session.id` is enough to identify a session for which to create the event, and `user` will not be accepted. If `session.use_most_recent` is set to `true`, one and only one`user` field is required. */
						user?: {
							/** The application-specific ID you've given to the user. */
							uid?: string | null;
							/** The Fullstory-assigned user ID. This value is returned in a `POST /v2/users` (create user) response. */
							id?: string | null;
						} | null;
						/** The session identifier. If `use_most_recent` is specified to `true` then the most recent session within 30 minutes will be used. If no recent session is found or `use_most_recent` is `false` or not specified, then a session with the provided `id` would be used. If that session is not found or… */
						session?: {
							/** The Fullstory generated identifier for the session to associate the event with. If this session has recorded too much activity, the request is rejected with `code: session_page_limit_exceeded`; see the `session` field description. */
							id?: string | null;
							/** Associate events with the most recent session captured from the user. Defaults to `false`.` If set to `true`, a `user` is required. The user must have a session within the past 30 minutes, otherwise the events will be created for the user without a session. It is recommended to use `session.id`… */
							use_most_recent?: boolean | null;
							/** The application-specific ID you've given to the session. */
							uid?: string | null;
						} | null;
						/** Optional. Shared page-scoped properties applied to all events in the batch. */
						page_properties?: Record<string, FullstoryJsonValue> | null;
						/** Optional. Schema declaration for shared page_properties. */
						page_properties_schema?: {
							/** A mapping of field names to their corresponding types. */
							properties?: Record<string, FullstoryJsonValue> | null;
						} | null;
					} | null;
				}> | null;
				/** The total number of failures for the specified events import */
				total_records?: string | null;
				/** The token that can be used in a subsequent request to fetch the next page of import failures */
				next_page_token?: string | null;
		  }
		| FullstoryJsonValue;
	'events.getBatchEventsImportStatus': {
		/** The stats on the number of items imported successfully */
		imports?: number | null;
		/** Only included for failed imports. The stats on the number of items that failed to be imported */
		errors?: number | null;
		/** Information about the current state of the job */
		job?: {
			/** ID of the job. */
			id?: string | null;
			/** Status of the job. */
			status?: string | null;
			/** Time the job was accepted. */
			created?: string | null;
			/** Time the job was finished, either successfully or unsuccessfully. */
			finished?: string | null;
		} | null;
	};
	'events.getBatchEventsImports':
		| {
				/** Page of events import responses for the batch import */
				results?: Array<{
					/** The user identifier */
					user?: {
						id?: string | null;
						uid?: string | null;
					} | null;
					/** The session identifier. If the event is attached to a session. */
					session?: {
						/** The Fullstory generated identifier for the session to associate the event with. */
						id?: string | null;
						/** The application-specific ID you've given to the session. */
						uid?: string | null;
					} | null;
					/** The context in which the events are attached to. */
					context?: {
						/** The browser context in which the events are attached to. */
						browser?: {
							url?: string | null;
							user_agent?: string | null;
							initial_referrer?: string | null;
						} | null;
						/** The mobile context in which the events are attached to. */
						mobile?: {
							app_id?: string | null;
							app_version?: string | null;
							app_name?: string | null;
							build_variant?: string | null;
						} | null;
						/** The device context in which the events are attached to. */
						device?: {
							manufacturer?: string | null;
							model?: string | null;
							screen_width?: number | null;
							screen_height?: number | null;
							viewport_width?: number | null;
							viewport_height?: number | null;
						} | null;
						/** The location context in which the events are attached to. */
						location?: {
							/** ISO 3166-1 alpha-2 standard country code. */
							country?: string | null;
							/** ISO-3166-2 standard region code. */
							region?: string | null;
							/** Name of the city. */
							city?: string | null;
							latitude?: number | null;
							longitude?: number | null;
							ip_address?: string | null;
						} | null;
					} | null;
					/** The event's name. */
					name?: string | null;
					/** Optional. The event's timestamp represented in ISO 8601 format. If not provided, the current Fullstory server time will be used. */
					timestamp?: string | null;
					/** Optional. The custom event's payload. */
					properties?: Record<string, FullstoryJsonValue> | null;
					/** Optional. Schema declaration, to define the structure of the data, the schema will override Fullstory's default type inference. */
					schema?: {
						/** A mapping of field names to their corresponding types. */
						properties?: Record<string, FullstoryJsonValue> | null;
					} | null;
				}> | null;
				/** Total number of records in this batch import */
				total_records?: string | null;
				/** The token that can be used in a subsequent request to fetch the next page of import results */
				next_page_token?: string | null;
		  }
		| FullstoryJsonValue;
	'exports.getUserEvents': {
		/** Fullstory accepted the call; it answered with no body. */
		success: true;
	};
	'exports.getUserPages': {
		/** Fullstory accepted the call; it answered with no body. */
		success: true;
	};
	'extractionRules.archive': {
		/** ExtractionRule defines a rule for capturing structured data from page elements or URLs into named properties. Each rule has a source (where to look), a scope (where to write), and one or more mappings (what to extract). OpenAPI note: field-level examples on oneof arms are merged into a single… */
		rule?: {
			/** Unique identifier for the extraction rule. */
			id?: string | null;
			/** Display name for the extraction rule. */
			name?: string | null;
			/** Description of the rule's purpose and behavior. */
			description?: string | null;
			/** Where to look for data (element, URL, or network). Exactly one source case must be set. */
			source?: {
				/** Extract from page elements matched by selector. */
				element?: {
					/** One or more selectors; the rule matches if any selector matches (OR logic). */
					selectors?: {
						selectors?: Array<{
							/** Which platforms this selector applies to. Multiple platforms means the same selector string works on all of them. */
							platform?: Array<string> | null;
							/** Platform-specific selector string. */
							selector?: string | null;
						}> | null;
					} | null;
					/** Match any element as the anchor (attribute-only flows). */
					match_any_selector?: Record<string, FullstoryJsonValue> | null;
					/** Named element id is not yet supported for new rule creation. Returned when the stored rule already uses this anchor. */
					named_element_id?: string | null;
					/** AnyChildMatch selects any descendant of the anchor element as the extraction basis for the value read. */
					any_child?: Record<string, FullstoryJsonValue> | null;
					/** Named child element id is not yet supported for new rule creation. Returned when the stored rule already uses a named child basis. */
					child_named_element_id?: string | null;
					/** ElementChildSelectors specifies OR'd selectors under the anchor that locate the extraction basis node. */
					child_selectors?: {
						selectors?: Array<{
							/** Which platforms this selector applies to. Multiple platforms means the same selector string works on all of them. */
							platform?: Array<string> | null;
							/** Platform-specific selector string. */
							selector?: string | null;
						}> | null;
					} | null;
				} | null;
				/** Extract from the page URL. */
				url?: {
					any?: boolean | null;
				} | null;
				/** Extract from captured network (HTTP request/response) traffic. */
				network?: {
					/** Predicates that an HTTP exchange must satisfy for the rule to run. All filters must match (logical AND). Leave empty to match every captured request. */
					filters?: Array<{
						/** Match against the captured HTTP request URL. */
						request_url?: {
							/** Regular expression (ECMAScript syntax) evaluated against the full request URL. Match-only — no `format` (that belongs on mapping `operation`). */
							regex?: {
								/** Regular expression (ECMAScript syntax) matched against the full request URL. */
								expression?: string | null;
							} | null;
						} | null;
						/** The HTTP response status must match (an exact code or an inclusive range). */
						status?: {
							/** Exact HTTP status code to match (100–599). */
							equals?: number | null;
							/** Status code must fall within this inclusive range. */
							range?: {
								/** Lowest matching HTTP status code, inclusive (100–599). */
								min?: number | null;
								/** Highest matching HTTP status code, inclusive (100–599). Must be >= min. */
								max?: number | null;
							} | null;
						} | null;
						/** The HTTP request method must match. */
						method?: {
							/** Exact HTTP method to match. */
							equals?: string | null;
							/** Request method must be one of these values (logical OR). */
							any_of?: {
								/** HTTP methods to match (OR). At least one required; UNSPECIFIED is not allowed. */
								methods?: Array<string> | null;
							} | null;
						} | null;
					}> | null;
				} | null;
			} | null;
			/** What to extract and where to put it. Each mapping defines one value extraction. */
			mappings?: Array<{
				/** Read from a matched page element (attribute, inner text). */
				element_value?: {
					/** Read the value of an HTML attribute. */
					attribute?: {
						/** Name of the HTML attribute to extract. */
						attribute?: string | null;
						/** When true, resolve the attribute by walking ancestors from the extraction basis (nearest ancestor wins). */
						include_ancestors?: boolean | null;
					} | null;
					/** Read the inner text content of the element. Set to true. */
					inner_text?: boolean | null;
				} | null;
				/** Read from a URL component (full, path, host, query param, fragment). */
				url_value?: {
					/** Use the full URL. */
					full?: boolean | null;
					/** Use the path component only (e.g. /products/shoes). */
					path?: boolean | null;
					/** Use the host component only (e.g. www.example.com). */
					host?: boolean | null;
					/** Read a specific query parameter by name. */
					query?: string | null;
					/** Use the fragment only, without the leading # (e.g. section-2). */
					fragment?: boolean | null;
				} | null;
				/** Use a fixed static string as the value. */
				static_value?: {
					/** A fixed string value to use regardless of page content. */
					value?: string | null;
				} | null;
				/** Read from a captured network exchange (method, url, status, headers, body, etc.). Only valid with a network source. */
				network_value?: {
					/** Read the HTTP request method (e.g. "GET"). Set to true. */
					method?: boolean | null;
					/** Read a component of the request URL (full, path, host, query param, fragment). */
					url?: {
						/** Use the full URL. */
						full?: boolean | null;
						/** Use the path component only (e.g. /products/shoes). */
						path?: boolean | null;
						/** Use the host component only (e.g. www.example.com). */
						host?: boolean | null;
						/** Read a specific query parameter by name. */
						query?: string | null;
						/** Use the fragment only, without the leading # (e.g. section-2). */
						fragment?: boolean | null;
					} | null;
					/** Read the request duration in milliseconds. Set to true. */
					duration_ms?: boolean | null;
					/** Read the HTTP response status code. Set to true. */
					status?: boolean | null;
					/** Read the request body size in bytes. Set to true. */
					request_body_size?: boolean | null;
					/** Read the response body size in bytes. Set to true. */
					response_body_size?: boolean | null;
					/** Read a single named header from the request. */
					request_header?: {
						/** Header name to read, matched case-insensitively. */
						name?: string | null;
					} | null;
					/** Read a single named header from the response. */
					response_header?: {
						/** Header name to read, matched case-insensitively. */
						name?: string | null;
					} | null;
					/** Read a single value from the JSON request body by path. */
					request_body?: {
						/** Ordered JSON path segments (object keys or decimal array indices) locating a single value in the body. */
						path?: Array<string> | null;
					} | null;
					/** Read a single value from the JSON response body by path. */
					response_body?: {
						/** Ordered JSON path segments (object keys or decimal array indices) locating a single value in the body. */
						path?: Array<string> | null;
					} | null;
				} | null;
				/** Where to write the extracted value. */
				target?: {
					/** Write to the built-in Page Name property (scope=PAGE) or the custom event name (scope=EVENT). Set to true. For scope=EVENT exactly one mapping must use api_name. */
					api_name?: boolean | null;
					/** Write to the built-in User ID property. Set to true. Only valid with scope=USER. */
					uid?: boolean | null;
					/** Write to the built-in Email property. Set to true. Only valid with scope=USER. */
					email?: boolean | null;
					/** Write to the built-in Display Name property. Set to true. Only valid with scope=USER. */
					display_name?: boolean | null;
					/** Write to a custom property for the rule's scope. */
					property?: {
						/** Property name as it appears in Fullstory. */
						name?: string | null;
						/** The data type of the property value. */
						data_type?: string | null;
					} | null;
				} | null;
				/** Optional transform to apply to the raw value before writing. */
				operation?: {
					/** Apply a regular expression with optional capture group formatting. */
					regex?: {
						/** Regular expression to apply to the raw value. If it does not match, no value is produced. Without `format`, all capture groups are concatenated in order, or the full match is used when the expression has no capture groups. */
						expression?: string | null;
						/** Optional output template. Reference capture groups by 1-based index as `(1)`, `(2)`, etc. Use `(1?fallback)` to emit `fallback` when the group is empty. All other text is literal; escape `(`, `)`, and `\` with `\`. If omitted, all capture groups are concatenated, or the full match is used when… */
						format?: string | null;
					} | null;
				} | null;
			}> | null;
			/** When the rule was created. */
			created_at?: string | null;
			/** When the rule was last modified. */
			updated_at?: string | null;
			/** Whether the rule is archived. Archived rules stop capturing data but are preserved for historical context. */
			archived?: boolean | null;
			/** Deprecated. Always empty. Concurrent writes are last-write-wins. */
			etag?: string | null;
			/** The entity that all mappings in this rule write to. On PUT replace, must match the stored rule's scope. */
			scope?: string | null;
		} | null;
		active_limit?: number | null;
		active_count?: number | null;
	};
	'extractionRules.create': {
		/** ExtractionRule defines a rule for capturing structured data from page elements or URLs into named properties. Each rule has a source (where to look), a scope (where to write), and one or more mappings (what to extract). OpenAPI note: field-level examples on oneof arms are merged into a single… */
		rule?: {
			/** Unique identifier for the extraction rule. */
			id?: string | null;
			/** Display name for the extraction rule. */
			name?: string | null;
			/** Description of the rule's purpose and behavior. */
			description?: string | null;
			/** Where to look for data (element, URL, or network). Exactly one source case must be set. */
			source?: {
				/** Extract from page elements matched by selector. */
				element?: {
					/** One or more selectors; the rule matches if any selector matches (OR logic). */
					selectors?: {
						selectors?: Array<{
							/** Which platforms this selector applies to. Multiple platforms means the same selector string works on all of them. */
							platform?: Array<string> | null;
							/** Platform-specific selector string. */
							selector?: string | null;
						}> | null;
					} | null;
					/** Match any element as the anchor (attribute-only flows). */
					match_any_selector?: Record<string, FullstoryJsonValue> | null;
					/** Named element id is not yet supported for new rule creation. Returned when the stored rule already uses this anchor. */
					named_element_id?: string | null;
					/** AnyChildMatch selects any descendant of the anchor element as the extraction basis for the value read. */
					any_child?: Record<string, FullstoryJsonValue> | null;
					/** Named child element id is not yet supported for new rule creation. Returned when the stored rule already uses a named child basis. */
					child_named_element_id?: string | null;
					/** ElementChildSelectors specifies OR'd selectors under the anchor that locate the extraction basis node. */
					child_selectors?: {
						selectors?: Array<{
							/** Which platforms this selector applies to. Multiple platforms means the same selector string works on all of them. */
							platform?: Array<string> | null;
							/** Platform-specific selector string. */
							selector?: string | null;
						}> | null;
					} | null;
				} | null;
				/** Extract from the page URL. */
				url?: {
					any?: boolean | null;
				} | null;
				/** Extract from captured network (HTTP request/response) traffic. */
				network?: {
					/** Predicates that an HTTP exchange must satisfy for the rule to run. All filters must match (logical AND). Leave empty to match every captured request. */
					filters?: Array<{
						/** Match against the captured HTTP request URL. */
						request_url?: {
							/** Regular expression (ECMAScript syntax) evaluated against the full request URL. Match-only — no `format` (that belongs on mapping `operation`). */
							regex?: {
								/** Regular expression (ECMAScript syntax) matched against the full request URL. */
								expression?: string | null;
							} | null;
						} | null;
						/** The HTTP response status must match (an exact code or an inclusive range). */
						status?: {
							/** Exact HTTP status code to match (100–599). */
							equals?: number | null;
							/** Status code must fall within this inclusive range. */
							range?: {
								/** Lowest matching HTTP status code, inclusive (100–599). */
								min?: number | null;
								/** Highest matching HTTP status code, inclusive (100–599). Must be >= min. */
								max?: number | null;
							} | null;
						} | null;
						/** The HTTP request method must match. */
						method?: {
							/** Exact HTTP method to match. */
							equals?: string | null;
							/** Request method must be one of these values (logical OR). */
							any_of?: {
								/** HTTP methods to match (OR). At least one required; UNSPECIFIED is not allowed. */
								methods?: Array<string> | null;
							} | null;
						} | null;
					}> | null;
				} | null;
			} | null;
			/** What to extract and where to put it. Each mapping defines one value extraction. */
			mappings?: Array<{
				/** Read from a matched page element (attribute, inner text). */
				element_value?: {
					/** Read the value of an HTML attribute. */
					attribute?: {
						/** Name of the HTML attribute to extract. */
						attribute?: string | null;
						/** When true, resolve the attribute by walking ancestors from the extraction basis (nearest ancestor wins). */
						include_ancestors?: boolean | null;
					} | null;
					/** Read the inner text content of the element. Set to true. */
					inner_text?: boolean | null;
				} | null;
				/** Read from a URL component (full, path, host, query param, fragment). */
				url_value?: {
					/** Use the full URL. */
					full?: boolean | null;
					/** Use the path component only (e.g. /products/shoes). */
					path?: boolean | null;
					/** Use the host component only (e.g. www.example.com). */
					host?: boolean | null;
					/** Read a specific query parameter by name. */
					query?: string | null;
					/** Use the fragment only, without the leading # (e.g. section-2). */
					fragment?: boolean | null;
				} | null;
				/** Use a fixed static string as the value. */
				static_value?: {
					/** A fixed string value to use regardless of page content. */
					value?: string | null;
				} | null;
				/** Read from a captured network exchange (method, url, status, headers, body, etc.). Only valid with a network source. */
				network_value?: {
					/** Read the HTTP request method (e.g. "GET"). Set to true. */
					method?: boolean | null;
					/** Read a component of the request URL (full, path, host, query param, fragment). */
					url?: {
						/** Use the full URL. */
						full?: boolean | null;
						/** Use the path component only (e.g. /products/shoes). */
						path?: boolean | null;
						/** Use the host component only (e.g. www.example.com). */
						host?: boolean | null;
						/** Read a specific query parameter by name. */
						query?: string | null;
						/** Use the fragment only, without the leading # (e.g. section-2). */
						fragment?: boolean | null;
					} | null;
					/** Read the request duration in milliseconds. Set to true. */
					duration_ms?: boolean | null;
					/** Read the HTTP response status code. Set to true. */
					status?: boolean | null;
					/** Read the request body size in bytes. Set to true. */
					request_body_size?: boolean | null;
					/** Read the response body size in bytes. Set to true. */
					response_body_size?: boolean | null;
					/** Read a single named header from the request. */
					request_header?: {
						/** Header name to read, matched case-insensitively. */
						name?: string | null;
					} | null;
					/** Read a single named header from the response. */
					response_header?: {
						/** Header name to read, matched case-insensitively. */
						name?: string | null;
					} | null;
					/** Read a single value from the JSON request body by path. */
					request_body?: {
						/** Ordered JSON path segments (object keys or decimal array indices) locating a single value in the body. */
						path?: Array<string> | null;
					} | null;
					/** Read a single value from the JSON response body by path. */
					response_body?: {
						/** Ordered JSON path segments (object keys or decimal array indices) locating a single value in the body. */
						path?: Array<string> | null;
					} | null;
				} | null;
				/** Where to write the extracted value. */
				target?: {
					/** Write to the built-in Page Name property (scope=PAGE) or the custom event name (scope=EVENT). Set to true. For scope=EVENT exactly one mapping must use api_name. */
					api_name?: boolean | null;
					/** Write to the built-in User ID property. Set to true. Only valid with scope=USER. */
					uid?: boolean | null;
					/** Write to the built-in Email property. Set to true. Only valid with scope=USER. */
					email?: boolean | null;
					/** Write to the built-in Display Name property. Set to true. Only valid with scope=USER. */
					display_name?: boolean | null;
					/** Write to a custom property for the rule's scope. */
					property?: {
						/** Property name as it appears in Fullstory. */
						name?: string | null;
						/** The data type of the property value. */
						data_type?: string | null;
					} | null;
				} | null;
				/** Optional transform to apply to the raw value before writing. */
				operation?: {
					/** Apply a regular expression with optional capture group formatting. */
					regex?: {
						/** Regular expression to apply to the raw value. If it does not match, no value is produced. Without `format`, all capture groups are concatenated in order, or the full match is used when the expression has no capture groups. */
						expression?: string | null;
						/** Optional output template. Reference capture groups by 1-based index as `(1)`, `(2)`, etc. Use `(1?fallback)` to emit `fallback` when the group is empty. All other text is literal; escape `(`, `)`, and `\` with `\`. If omitted, all capture groups are concatenated, or the full match is used when… */
						format?: string | null;
					} | null;
				} | null;
			}> | null;
			/** When the rule was created. */
			created_at?: string | null;
			/** When the rule was last modified. */
			updated_at?: string | null;
			/** Whether the rule is archived. Archived rules stop capturing data but are preserved for historical context. */
			archived?: boolean | null;
			/** Deprecated. Always empty. Concurrent writes are last-write-wins. */
			etag?: string | null;
			/** The entity that all mappings in this rule write to. On PUT replace, must match the stored rule's scope. */
			scope?: string | null;
		} | null;
		/** The maximum number of active (non-archived) rules allowed for this organization. */
		active_limit?: number | null;
		/** The current number of active (non-archived) rules after this operation. */
		active_count?: number | null;
	};
	'extractionRules.get': {
		/** ExtractionRule defines a rule for capturing structured data from page elements or URLs into named properties. Each rule has a source (where to look), a scope (where to write), and one or more mappings (what to extract). OpenAPI note: field-level examples on oneof arms are merged into a single… */
		rule?: {
			/** Unique identifier for the extraction rule. */
			id?: string | null;
			/** Display name for the extraction rule. */
			name?: string | null;
			/** Description of the rule's purpose and behavior. */
			description?: string | null;
			/** Where to look for data (element, URL, or network). Exactly one source case must be set. */
			source?: {
				/** Extract from page elements matched by selector. */
				element?: {
					/** One or more selectors; the rule matches if any selector matches (OR logic). */
					selectors?: {
						selectors?: Array<{
							/** Which platforms this selector applies to. Multiple platforms means the same selector string works on all of them. */
							platform?: Array<string> | null;
							/** Platform-specific selector string. */
							selector?: string | null;
						}> | null;
					} | null;
					/** Match any element as the anchor (attribute-only flows). */
					match_any_selector?: Record<string, FullstoryJsonValue> | null;
					/** Named element id is not yet supported for new rule creation. Returned when the stored rule already uses this anchor. */
					named_element_id?: string | null;
					/** AnyChildMatch selects any descendant of the anchor element as the extraction basis for the value read. */
					any_child?: Record<string, FullstoryJsonValue> | null;
					/** Named child element id is not yet supported for new rule creation. Returned when the stored rule already uses a named child basis. */
					child_named_element_id?: string | null;
					/** ElementChildSelectors specifies OR'd selectors under the anchor that locate the extraction basis node. */
					child_selectors?: {
						selectors?: Array<{
							/** Which platforms this selector applies to. Multiple platforms means the same selector string works on all of them. */
							platform?: Array<string> | null;
							/** Platform-specific selector string. */
							selector?: string | null;
						}> | null;
					} | null;
				} | null;
				/** Extract from the page URL. */
				url?: {
					any?: boolean | null;
				} | null;
				/** Extract from captured network (HTTP request/response) traffic. */
				network?: {
					/** Predicates that an HTTP exchange must satisfy for the rule to run. All filters must match (logical AND). Leave empty to match every captured request. */
					filters?: Array<{
						/** Match against the captured HTTP request URL. */
						request_url?: {
							/** Regular expression (ECMAScript syntax) evaluated against the full request URL. Match-only — no `format` (that belongs on mapping `operation`). */
							regex?: {
								/** Regular expression (ECMAScript syntax) matched against the full request URL. */
								expression?: string | null;
							} | null;
						} | null;
						/** The HTTP response status must match (an exact code or an inclusive range). */
						status?: {
							/** Exact HTTP status code to match (100–599). */
							equals?: number | null;
							/** Status code must fall within this inclusive range. */
							range?: {
								/** Lowest matching HTTP status code, inclusive (100–599). */
								min?: number | null;
								/** Highest matching HTTP status code, inclusive (100–599). Must be >= min. */
								max?: number | null;
							} | null;
						} | null;
						/** The HTTP request method must match. */
						method?: {
							/** Exact HTTP method to match. */
							equals?: string | null;
							/** Request method must be one of these values (logical OR). */
							any_of?: {
								/** HTTP methods to match (OR). At least one required; UNSPECIFIED is not allowed. */
								methods?: Array<string> | null;
							} | null;
						} | null;
					}> | null;
				} | null;
			} | null;
			/** What to extract and where to put it. Each mapping defines one value extraction. */
			mappings?: Array<{
				/** Read from a matched page element (attribute, inner text). */
				element_value?: {
					/** Read the value of an HTML attribute. */
					attribute?: {
						/** Name of the HTML attribute to extract. */
						attribute?: string | null;
						/** When true, resolve the attribute by walking ancestors from the extraction basis (nearest ancestor wins). */
						include_ancestors?: boolean | null;
					} | null;
					/** Read the inner text content of the element. Set to true. */
					inner_text?: boolean | null;
				} | null;
				/** Read from a URL component (full, path, host, query param, fragment). */
				url_value?: {
					/** Use the full URL. */
					full?: boolean | null;
					/** Use the path component only (e.g. /products/shoes). */
					path?: boolean | null;
					/** Use the host component only (e.g. www.example.com). */
					host?: boolean | null;
					/** Read a specific query parameter by name. */
					query?: string | null;
					/** Use the fragment only, without the leading # (e.g. section-2). */
					fragment?: boolean | null;
				} | null;
				/** Use a fixed static string as the value. */
				static_value?: {
					/** A fixed string value to use regardless of page content. */
					value?: string | null;
				} | null;
				/** Read from a captured network exchange (method, url, status, headers, body, etc.). Only valid with a network source. */
				network_value?: {
					/** Read the HTTP request method (e.g. "GET"). Set to true. */
					method?: boolean | null;
					/** Read a component of the request URL (full, path, host, query param, fragment). */
					url?: {
						/** Use the full URL. */
						full?: boolean | null;
						/** Use the path component only (e.g. /products/shoes). */
						path?: boolean | null;
						/** Use the host component only (e.g. www.example.com). */
						host?: boolean | null;
						/** Read a specific query parameter by name. */
						query?: string | null;
						/** Use the fragment only, without the leading # (e.g. section-2). */
						fragment?: boolean | null;
					} | null;
					/** Read the request duration in milliseconds. Set to true. */
					duration_ms?: boolean | null;
					/** Read the HTTP response status code. Set to true. */
					status?: boolean | null;
					/** Read the request body size in bytes. Set to true. */
					request_body_size?: boolean | null;
					/** Read the response body size in bytes. Set to true. */
					response_body_size?: boolean | null;
					/** Read a single named header from the request. */
					request_header?: {
						/** Header name to read, matched case-insensitively. */
						name?: string | null;
					} | null;
					/** Read a single named header from the response. */
					response_header?: {
						/** Header name to read, matched case-insensitively. */
						name?: string | null;
					} | null;
					/** Read a single value from the JSON request body by path. */
					request_body?: {
						/** Ordered JSON path segments (object keys or decimal array indices) locating a single value in the body. */
						path?: Array<string> | null;
					} | null;
					/** Read a single value from the JSON response body by path. */
					response_body?: {
						/** Ordered JSON path segments (object keys or decimal array indices) locating a single value in the body. */
						path?: Array<string> | null;
					} | null;
				} | null;
				/** Where to write the extracted value. */
				target?: {
					/** Write to the built-in Page Name property (scope=PAGE) or the custom event name (scope=EVENT). Set to true. For scope=EVENT exactly one mapping must use api_name. */
					api_name?: boolean | null;
					/** Write to the built-in User ID property. Set to true. Only valid with scope=USER. */
					uid?: boolean | null;
					/** Write to the built-in Email property. Set to true. Only valid with scope=USER. */
					email?: boolean | null;
					/** Write to the built-in Display Name property. Set to true. Only valid with scope=USER. */
					display_name?: boolean | null;
					/** Write to a custom property for the rule's scope. */
					property?: {
						/** Property name as it appears in Fullstory. */
						name?: string | null;
						/** The data type of the property value. */
						data_type?: string | null;
					} | null;
				} | null;
				/** Optional transform to apply to the raw value before writing. */
				operation?: {
					/** Apply a regular expression with optional capture group formatting. */
					regex?: {
						/** Regular expression to apply to the raw value. If it does not match, no value is produced. Without `format`, all capture groups are concatenated in order, or the full match is used when the expression has no capture groups. */
						expression?: string | null;
						/** Optional output template. Reference capture groups by 1-based index as `(1)`, `(2)`, etc. Use `(1?fallback)` to emit `fallback` when the group is empty. All other text is literal; escape `(`, `)`, and `\` with `\`. If omitted, all capture groups are concatenated, or the full match is used when… */
						format?: string | null;
					} | null;
				} | null;
			}> | null;
			/** When the rule was created. */
			created_at?: string | null;
			/** When the rule was last modified. */
			updated_at?: string | null;
			/** Whether the rule is archived. Archived rules stop capturing data but are preserved for historical context. */
			archived?: boolean | null;
			/** Deprecated. Always empty. Concurrent writes are last-write-wins. */
			etag?: string | null;
			/** The entity that all mappings in this rule write to. On PUT replace, must match the stored rule's scope. */
			scope?: string | null;
		} | null;
	};
	'extractionRules.list': {
		/** The rules matching the request filters. */
		rules?: Array<{
			/** Unique identifier for the extraction rule. */
			id?: string | null;
			/** Display name for the extraction rule. */
			name?: string | null;
			/** Description of the rule's purpose and behavior. */
			description?: string | null;
			/** Where to look for data (element, URL, or network). Exactly one source case must be set. */
			source?: {
				/** Extract from page elements matched by selector. */
				element?: {
					/** One or more selectors; the rule matches if any selector matches (OR logic). */
					selectors?: {
						selectors?: Array<{
							/** Which platforms this selector applies to. Multiple platforms means the same selector string works on all of them. */
							platform?: Array<string> | null;
							/** Platform-specific selector string. */
							selector?: string | null;
						}> | null;
					} | null;
					/** Match any element as the anchor (attribute-only flows). */
					match_any_selector?: Record<string, FullstoryJsonValue> | null;
					/** Named element id is not yet supported for new rule creation. Returned when the stored rule already uses this anchor. */
					named_element_id?: string | null;
					/** AnyChildMatch selects any descendant of the anchor element as the extraction basis for the value read. */
					any_child?: Record<string, FullstoryJsonValue> | null;
					/** Named child element id is not yet supported for new rule creation. Returned when the stored rule already uses a named child basis. */
					child_named_element_id?: string | null;
					/** ElementChildSelectors specifies OR'd selectors under the anchor that locate the extraction basis node. */
					child_selectors?: {
						selectors?: Array<{
							/** Which platforms this selector applies to. Multiple platforms means the same selector string works on all of them. */
							platform?: Array<string> | null;
							/** Platform-specific selector string. */
							selector?: string | null;
						}> | null;
					} | null;
				} | null;
				/** Extract from the page URL. */
				url?: {
					any?: boolean | null;
				} | null;
				/** Extract from captured network (HTTP request/response) traffic. */
				network?: {
					/** Predicates that an HTTP exchange must satisfy for the rule to run. All filters must match (logical AND). Leave empty to match every captured request. */
					filters?: Array<{
						/** Match against the captured HTTP request URL. */
						request_url?: {
							/** Regular expression (ECMAScript syntax) evaluated against the full request URL. Match-only — no `format` (that belongs on mapping `operation`). */
							regex?: {
								/** Regular expression (ECMAScript syntax) matched against the full request URL. */
								expression?: string | null;
							} | null;
						} | null;
						/** The HTTP response status must match (an exact code or an inclusive range). */
						status?: {
							/** Exact HTTP status code to match (100–599). */
							equals?: number | null;
							/** Status code must fall within this inclusive range. */
							range?: {
								/** Lowest matching HTTP status code, inclusive (100–599). */
								min?: number | null;
								/** Highest matching HTTP status code, inclusive (100–599). Must be >= min. */
								max?: number | null;
							} | null;
						} | null;
						/** The HTTP request method must match. */
						method?: {
							/** Exact HTTP method to match. */
							equals?: string | null;
							/** Request method must be one of these values (logical OR). */
							any_of?: {
								/** HTTP methods to match (OR). At least one required; UNSPECIFIED is not allowed. */
								methods?: Array<string> | null;
							} | null;
						} | null;
					}> | null;
				} | null;
			} | null;
			/** What to extract and where to put it. Each mapping defines one value extraction. */
			mappings?: Array<{
				/** Read from a matched page element (attribute, inner text). */
				element_value?: {
					/** Read the value of an HTML attribute. */
					attribute?: {
						/** Name of the HTML attribute to extract. */
						attribute?: string | null;
						/** When true, resolve the attribute by walking ancestors from the extraction basis (nearest ancestor wins). */
						include_ancestors?: boolean | null;
					} | null;
					/** Read the inner text content of the element. Set to true. */
					inner_text?: boolean | null;
				} | null;
				/** Read from a URL component (full, path, host, query param, fragment). */
				url_value?: {
					/** Use the full URL. */
					full?: boolean | null;
					/** Use the path component only (e.g. /products/shoes). */
					path?: boolean | null;
					/** Use the host component only (e.g. www.example.com). */
					host?: boolean | null;
					/** Read a specific query parameter by name. */
					query?: string | null;
					/** Use the fragment only, without the leading # (e.g. section-2). */
					fragment?: boolean | null;
				} | null;
				/** Use a fixed static string as the value. */
				static_value?: {
					/** A fixed string value to use regardless of page content. */
					value?: string | null;
				} | null;
				/** Read from a captured network exchange (method, url, status, headers, body, etc.). Only valid with a network source. */
				network_value?: {
					/** Read the HTTP request method (e.g. "GET"). Set to true. */
					method?: boolean | null;
					/** Read a component of the request URL (full, path, host, query param, fragment). */
					url?: {
						/** Use the full URL. */
						full?: boolean | null;
						/** Use the path component only (e.g. /products/shoes). */
						path?: boolean | null;
						/** Use the host component only (e.g. www.example.com). */
						host?: boolean | null;
						/** Read a specific query parameter by name. */
						query?: string | null;
						/** Use the fragment only, without the leading # (e.g. section-2). */
						fragment?: boolean | null;
					} | null;
					/** Read the request duration in milliseconds. Set to true. */
					duration_ms?: boolean | null;
					/** Read the HTTP response status code. Set to true. */
					status?: boolean | null;
					/** Read the request body size in bytes. Set to true. */
					request_body_size?: boolean | null;
					/** Read the response body size in bytes. Set to true. */
					response_body_size?: boolean | null;
					/** Read a single named header from the request. */
					request_header?: {
						/** Header name to read, matched case-insensitively. */
						name?: string | null;
					} | null;
					/** Read a single named header from the response. */
					response_header?: {
						/** Header name to read, matched case-insensitively. */
						name?: string | null;
					} | null;
					/** Read a single value from the JSON request body by path. */
					request_body?: {
						/** Ordered JSON path segments (object keys or decimal array indices) locating a single value in the body. */
						path?: Array<string> | null;
					} | null;
					/** Read a single value from the JSON response body by path. */
					response_body?: {
						/** Ordered JSON path segments (object keys or decimal array indices) locating a single value in the body. */
						path?: Array<string> | null;
					} | null;
				} | null;
				/** Where to write the extracted value. */
				target?: {
					/** Write to the built-in Page Name property (scope=PAGE) or the custom event name (scope=EVENT). Set to true. For scope=EVENT exactly one mapping must use api_name. */
					api_name?: boolean | null;
					/** Write to the built-in User ID property. Set to true. Only valid with scope=USER. */
					uid?: boolean | null;
					/** Write to the built-in Email property. Set to true. Only valid with scope=USER. */
					email?: boolean | null;
					/** Write to the built-in Display Name property. Set to true. Only valid with scope=USER. */
					display_name?: boolean | null;
					/** Write to a custom property for the rule's scope. */
					property?: {
						/** Property name as it appears in Fullstory. */
						name?: string | null;
						/** The data type of the property value. */
						data_type?: string | null;
					} | null;
				} | null;
				/** Optional transform to apply to the raw value before writing. */
				operation?: {
					/** Apply a regular expression with optional capture group formatting. */
					regex?: {
						/** Regular expression to apply to the raw value. If it does not match, no value is produced. Without `format`, all capture groups are concatenated in order, or the full match is used when the expression has no capture groups. */
						expression?: string | null;
						/** Optional output template. Reference capture groups by 1-based index as `(1)`, `(2)`, etc. Use `(1?fallback)` to emit `fallback` when the group is empty. All other text is literal; escape `(`, `)`, and `\` with `\`. If omitted, all capture groups are concatenated, or the full match is used when… */
						format?: string | null;
					} | null;
				} | null;
			}> | null;
			/** When the rule was created. */
			created_at?: string | null;
			/** When the rule was last modified. */
			updated_at?: string | null;
			/** Whether the rule is archived. Archived rules stop capturing data but are preserved for historical context. */
			archived?: boolean | null;
			/** Deprecated. Always empty. Concurrent writes are last-write-wins. */
			etag?: string | null;
			/** The entity that all mappings in this rule write to. On PUT replace, must match the stored rule's scope. */
			scope?: string | null;
		}> | null;
		/** The total number of rules matching the request filters. */
		total_records?: number | null;
		/** Per storage scope: org-wide active limits and counts, plus how many rules returned for this list are unrepresentable in the public API for that scope. */
		usage_by_scope?: Array<{
			/** Scope.Enum identifies where the properties extracted by this rule are written to. - PAGE: Write to page-scoped properties. - USER: Write to user-scoped properties. - ELEMENT: Write to element-scoped properties. - REQUEST: Write to request-scoped properties, captured on the network request event.… */
			scope?: string | null;
			/** Maximum number of active (non-archived) rules allowed for this scope in the org. */
			active_limit?: number | null;
			/** Current number of active (non-archived) rules in this scope. */
			active_count?: number | null;
			/** How many rules in this scope among those matching the list filters cannot be represented through the public API (manage those in the Fullstory UI). Zero when all matching rules are representable. */
			unrepresented_count?: number | null;
		}> | null;
	};
	'extractionRules.unarchive': {
		/** ExtractionRule defines a rule for capturing structured data from page elements or URLs into named properties. Each rule has a source (where to look), a scope (where to write), and one or more mappings (what to extract). OpenAPI note: field-level examples on oneof arms are merged into a single… */
		rule?: {
			/** Unique identifier for the extraction rule. */
			id?: string | null;
			/** Display name for the extraction rule. */
			name?: string | null;
			/** Description of the rule's purpose and behavior. */
			description?: string | null;
			/** Where to look for data (element, URL, or network). Exactly one source case must be set. */
			source?: {
				/** Extract from page elements matched by selector. */
				element?: {
					/** One or more selectors; the rule matches if any selector matches (OR logic). */
					selectors?: {
						selectors?: Array<{
							/** Which platforms this selector applies to. Multiple platforms means the same selector string works on all of them. */
							platform?: Array<string> | null;
							/** Platform-specific selector string. */
							selector?: string | null;
						}> | null;
					} | null;
					/** Match any element as the anchor (attribute-only flows). */
					match_any_selector?: Record<string, FullstoryJsonValue> | null;
					/** Named element id is not yet supported for new rule creation. Returned when the stored rule already uses this anchor. */
					named_element_id?: string | null;
					/** AnyChildMatch selects any descendant of the anchor element as the extraction basis for the value read. */
					any_child?: Record<string, FullstoryJsonValue> | null;
					/** Named child element id is not yet supported for new rule creation. Returned when the stored rule already uses a named child basis. */
					child_named_element_id?: string | null;
					/** ElementChildSelectors specifies OR'd selectors under the anchor that locate the extraction basis node. */
					child_selectors?: {
						selectors?: Array<{
							/** Which platforms this selector applies to. Multiple platforms means the same selector string works on all of them. */
							platform?: Array<string> | null;
							/** Platform-specific selector string. */
							selector?: string | null;
						}> | null;
					} | null;
				} | null;
				/** Extract from the page URL. */
				url?: {
					any?: boolean | null;
				} | null;
				/** Extract from captured network (HTTP request/response) traffic. */
				network?: {
					/** Predicates that an HTTP exchange must satisfy for the rule to run. All filters must match (logical AND). Leave empty to match every captured request. */
					filters?: Array<{
						/** Match against the captured HTTP request URL. */
						request_url?: {
							/** Regular expression (ECMAScript syntax) evaluated against the full request URL. Match-only — no `format` (that belongs on mapping `operation`). */
							regex?: {
								/** Regular expression (ECMAScript syntax) matched against the full request URL. */
								expression?: string | null;
							} | null;
						} | null;
						/** The HTTP response status must match (an exact code or an inclusive range). */
						status?: {
							/** Exact HTTP status code to match (100–599). */
							equals?: number | null;
							/** Status code must fall within this inclusive range. */
							range?: {
								/** Lowest matching HTTP status code, inclusive (100–599). */
								min?: number | null;
								/** Highest matching HTTP status code, inclusive (100–599). Must be >= min. */
								max?: number | null;
							} | null;
						} | null;
						/** The HTTP request method must match. */
						method?: {
							/** Exact HTTP method to match. */
							equals?: string | null;
							/** Request method must be one of these values (logical OR). */
							any_of?: {
								/** HTTP methods to match (OR). At least one required; UNSPECIFIED is not allowed. */
								methods?: Array<string> | null;
							} | null;
						} | null;
					}> | null;
				} | null;
			} | null;
			/** What to extract and where to put it. Each mapping defines one value extraction. */
			mappings?: Array<{
				/** Read from a matched page element (attribute, inner text). */
				element_value?: {
					/** Read the value of an HTML attribute. */
					attribute?: {
						/** Name of the HTML attribute to extract. */
						attribute?: string | null;
						/** When true, resolve the attribute by walking ancestors from the extraction basis (nearest ancestor wins). */
						include_ancestors?: boolean | null;
					} | null;
					/** Read the inner text content of the element. Set to true. */
					inner_text?: boolean | null;
				} | null;
				/** Read from a URL component (full, path, host, query param, fragment). */
				url_value?: {
					/** Use the full URL. */
					full?: boolean | null;
					/** Use the path component only (e.g. /products/shoes). */
					path?: boolean | null;
					/** Use the host component only (e.g. www.example.com). */
					host?: boolean | null;
					/** Read a specific query parameter by name. */
					query?: string | null;
					/** Use the fragment only, without the leading # (e.g. section-2). */
					fragment?: boolean | null;
				} | null;
				/** Use a fixed static string as the value. */
				static_value?: {
					/** A fixed string value to use regardless of page content. */
					value?: string | null;
				} | null;
				/** Read from a captured network exchange (method, url, status, headers, body, etc.). Only valid with a network source. */
				network_value?: {
					/** Read the HTTP request method (e.g. "GET"). Set to true. */
					method?: boolean | null;
					/** Read a component of the request URL (full, path, host, query param, fragment). */
					url?: {
						/** Use the full URL. */
						full?: boolean | null;
						/** Use the path component only (e.g. /products/shoes). */
						path?: boolean | null;
						/** Use the host component only (e.g. www.example.com). */
						host?: boolean | null;
						/** Read a specific query parameter by name. */
						query?: string | null;
						/** Use the fragment only, without the leading # (e.g. section-2). */
						fragment?: boolean | null;
					} | null;
					/** Read the request duration in milliseconds. Set to true. */
					duration_ms?: boolean | null;
					/** Read the HTTP response status code. Set to true. */
					status?: boolean | null;
					/** Read the request body size in bytes. Set to true. */
					request_body_size?: boolean | null;
					/** Read the response body size in bytes. Set to true. */
					response_body_size?: boolean | null;
					/** Read a single named header from the request. */
					request_header?: {
						/** Header name to read, matched case-insensitively. */
						name?: string | null;
					} | null;
					/** Read a single named header from the response. */
					response_header?: {
						/** Header name to read, matched case-insensitively. */
						name?: string | null;
					} | null;
					/** Read a single value from the JSON request body by path. */
					request_body?: {
						/** Ordered JSON path segments (object keys or decimal array indices) locating a single value in the body. */
						path?: Array<string> | null;
					} | null;
					/** Read a single value from the JSON response body by path. */
					response_body?: {
						/** Ordered JSON path segments (object keys or decimal array indices) locating a single value in the body. */
						path?: Array<string> | null;
					} | null;
				} | null;
				/** Where to write the extracted value. */
				target?: {
					/** Write to the built-in Page Name property (scope=PAGE) or the custom event name (scope=EVENT). Set to true. For scope=EVENT exactly one mapping must use api_name. */
					api_name?: boolean | null;
					/** Write to the built-in User ID property. Set to true. Only valid with scope=USER. */
					uid?: boolean | null;
					/** Write to the built-in Email property. Set to true. Only valid with scope=USER. */
					email?: boolean | null;
					/** Write to the built-in Display Name property. Set to true. Only valid with scope=USER. */
					display_name?: boolean | null;
					/** Write to a custom property for the rule's scope. */
					property?: {
						/** Property name as it appears in Fullstory. */
						name?: string | null;
						/** The data type of the property value. */
						data_type?: string | null;
					} | null;
				} | null;
				/** Optional transform to apply to the raw value before writing. */
				operation?: {
					/** Apply a regular expression with optional capture group formatting. */
					regex?: {
						/** Regular expression to apply to the raw value. If it does not match, no value is produced. Without `format`, all capture groups are concatenated in order, or the full match is used when the expression has no capture groups. */
						expression?: string | null;
						/** Optional output template. Reference capture groups by 1-based index as `(1)`, `(2)`, etc. Use `(1?fallback)` to emit `fallback` when the group is empty. All other text is literal; escape `(`, `)`, and `\` with `\`. If omitted, all capture groups are concatenated, or the full match is used when… */
						format?: string | null;
					} | null;
				} | null;
			}> | null;
			/** When the rule was created. */
			created_at?: string | null;
			/** When the rule was last modified. */
			updated_at?: string | null;
			/** Whether the rule is archived. Archived rules stop capturing data but are preserved for historical context. */
			archived?: boolean | null;
			/** Deprecated. Always empty. Concurrent writes are last-write-wins. */
			etag?: string | null;
			/** The entity that all mappings in this rule write to. On PUT replace, must match the stored rule's scope. */
			scope?: string | null;
		} | null;
		active_limit?: number | null;
		active_count?: number | null;
	};
	'extractionRules.update': {
		/** ExtractionRule defines a rule for capturing structured data from page elements or URLs into named properties. Each rule has a source (where to look), a scope (where to write), and one or more mappings (what to extract). OpenAPI note: field-level examples on oneof arms are merged into a single… */
		rule?: {
			/** Unique identifier for the extraction rule. */
			id?: string | null;
			/** Display name for the extraction rule. */
			name?: string | null;
			/** Description of the rule's purpose and behavior. */
			description?: string | null;
			/** Where to look for data (element, URL, or network). Exactly one source case must be set. */
			source?: {
				/** Extract from page elements matched by selector. */
				element?: {
					/** One or more selectors; the rule matches if any selector matches (OR logic). */
					selectors?: {
						selectors?: Array<{
							/** Which platforms this selector applies to. Multiple platforms means the same selector string works on all of them. */
							platform?: Array<string> | null;
							/** Platform-specific selector string. */
							selector?: string | null;
						}> | null;
					} | null;
					/** Match any element as the anchor (attribute-only flows). */
					match_any_selector?: Record<string, FullstoryJsonValue> | null;
					/** Named element id is not yet supported for new rule creation. Returned when the stored rule already uses this anchor. */
					named_element_id?: string | null;
					/** AnyChildMatch selects any descendant of the anchor element as the extraction basis for the value read. */
					any_child?: Record<string, FullstoryJsonValue> | null;
					/** Named child element id is not yet supported for new rule creation. Returned when the stored rule already uses a named child basis. */
					child_named_element_id?: string | null;
					/** ElementChildSelectors specifies OR'd selectors under the anchor that locate the extraction basis node. */
					child_selectors?: {
						selectors?: Array<{
							/** Which platforms this selector applies to. Multiple platforms means the same selector string works on all of them. */
							platform?: Array<string> | null;
							/** Platform-specific selector string. */
							selector?: string | null;
						}> | null;
					} | null;
				} | null;
				/** Extract from the page URL. */
				url?: {
					any?: boolean | null;
				} | null;
				/** Extract from captured network (HTTP request/response) traffic. */
				network?: {
					/** Predicates that an HTTP exchange must satisfy for the rule to run. All filters must match (logical AND). Leave empty to match every captured request. */
					filters?: Array<{
						/** Match against the captured HTTP request URL. */
						request_url?: {
							/** Regular expression (ECMAScript syntax) evaluated against the full request URL. Match-only — no `format` (that belongs on mapping `operation`). */
							regex?: {
								/** Regular expression (ECMAScript syntax) matched against the full request URL. */
								expression?: string | null;
							} | null;
						} | null;
						/** The HTTP response status must match (an exact code or an inclusive range). */
						status?: {
							/** Exact HTTP status code to match (100–599). */
							equals?: number | null;
							/** Status code must fall within this inclusive range. */
							range?: {
								/** Lowest matching HTTP status code, inclusive (100–599). */
								min?: number | null;
								/** Highest matching HTTP status code, inclusive (100–599). Must be >= min. */
								max?: number | null;
							} | null;
						} | null;
						/** The HTTP request method must match. */
						method?: {
							/** Exact HTTP method to match. */
							equals?: string | null;
							/** Request method must be one of these values (logical OR). */
							any_of?: {
								/** HTTP methods to match (OR). At least one required; UNSPECIFIED is not allowed. */
								methods?: Array<string> | null;
							} | null;
						} | null;
					}> | null;
				} | null;
			} | null;
			/** What to extract and where to put it. Each mapping defines one value extraction. */
			mappings?: Array<{
				/** Read from a matched page element (attribute, inner text). */
				element_value?: {
					/** Read the value of an HTML attribute. */
					attribute?: {
						/** Name of the HTML attribute to extract. */
						attribute?: string | null;
						/** When true, resolve the attribute by walking ancestors from the extraction basis (nearest ancestor wins). */
						include_ancestors?: boolean | null;
					} | null;
					/** Read the inner text content of the element. Set to true. */
					inner_text?: boolean | null;
				} | null;
				/** Read from a URL component (full, path, host, query param, fragment). */
				url_value?: {
					/** Use the full URL. */
					full?: boolean | null;
					/** Use the path component only (e.g. /products/shoes). */
					path?: boolean | null;
					/** Use the host component only (e.g. www.example.com). */
					host?: boolean | null;
					/** Read a specific query parameter by name. */
					query?: string | null;
					/** Use the fragment only, without the leading # (e.g. section-2). */
					fragment?: boolean | null;
				} | null;
				/** Use a fixed static string as the value. */
				static_value?: {
					/** A fixed string value to use regardless of page content. */
					value?: string | null;
				} | null;
				/** Read from a captured network exchange (method, url, status, headers, body, etc.). Only valid with a network source. */
				network_value?: {
					/** Read the HTTP request method (e.g. "GET"). Set to true. */
					method?: boolean | null;
					/** Read a component of the request URL (full, path, host, query param, fragment). */
					url?: {
						/** Use the full URL. */
						full?: boolean | null;
						/** Use the path component only (e.g. /products/shoes). */
						path?: boolean | null;
						/** Use the host component only (e.g. www.example.com). */
						host?: boolean | null;
						/** Read a specific query parameter by name. */
						query?: string | null;
						/** Use the fragment only, without the leading # (e.g. section-2). */
						fragment?: boolean | null;
					} | null;
					/** Read the request duration in milliseconds. Set to true. */
					duration_ms?: boolean | null;
					/** Read the HTTP response status code. Set to true. */
					status?: boolean | null;
					/** Read the request body size in bytes. Set to true. */
					request_body_size?: boolean | null;
					/** Read the response body size in bytes. Set to true. */
					response_body_size?: boolean | null;
					/** Read a single named header from the request. */
					request_header?: {
						/** Header name to read, matched case-insensitively. */
						name?: string | null;
					} | null;
					/** Read a single named header from the response. */
					response_header?: {
						/** Header name to read, matched case-insensitively. */
						name?: string | null;
					} | null;
					/** Read a single value from the JSON request body by path. */
					request_body?: {
						/** Ordered JSON path segments (object keys or decimal array indices) locating a single value in the body. */
						path?: Array<string> | null;
					} | null;
					/** Read a single value from the JSON response body by path. */
					response_body?: {
						/** Ordered JSON path segments (object keys or decimal array indices) locating a single value in the body. */
						path?: Array<string> | null;
					} | null;
				} | null;
				/** Where to write the extracted value. */
				target?: {
					/** Write to the built-in Page Name property (scope=PAGE) or the custom event name (scope=EVENT). Set to true. For scope=EVENT exactly one mapping must use api_name. */
					api_name?: boolean | null;
					/** Write to the built-in User ID property. Set to true. Only valid with scope=USER. */
					uid?: boolean | null;
					/** Write to the built-in Email property. Set to true. Only valid with scope=USER. */
					email?: boolean | null;
					/** Write to the built-in Display Name property. Set to true. Only valid with scope=USER. */
					display_name?: boolean | null;
					/** Write to a custom property for the rule's scope. */
					property?: {
						/** Property name as it appears in Fullstory. */
						name?: string | null;
						/** The data type of the property value. */
						data_type?: string | null;
					} | null;
				} | null;
				/** Optional transform to apply to the raw value before writing. */
				operation?: {
					/** Apply a regular expression with optional capture group formatting. */
					regex?: {
						/** Regular expression to apply to the raw value. If it does not match, no value is produced. Without `format`, all capture groups are concatenated in order, or the full match is used when the expression has no capture groups. */
						expression?: string | null;
						/** Optional output template. Reference capture groups by 1-based index as `(1)`, `(2)`, etc. Use `(1?fallback)` to emit `fallback` when the group is empty. All other text is literal; escape `(`, `)`, and `\` with `\`. If omitted, all capture groups are concatenated, or the full match is used when… */
						format?: string | null;
					} | null;
				} | null;
			}> | null;
			/** When the rule was created. */
			created_at?: string | null;
			/** When the rule was last modified. */
			updated_at?: string | null;
			/** Whether the rule is archived. Archived rules stop capturing data but are preserved for historical context. */
			archived?: boolean | null;
			/** Deprecated. Always empty. Concurrent writes are last-write-wins. */
			etag?: string | null;
			/** The entity that all mappings in this rule write to. On PUT replace, must match the stored rule's scope. */
			scope?: string | null;
		} | null;
	};
	'operations.cancel': Record<string, FullstoryJsonValue>;
	'operations.getOperationStatus': {
		/** The id of the operation. */
		id?: string | null;
		/** The type of the operation. */
		type?: string | null;
		/** May contain additional information about the operation. See [Operation Results and Details](../operation-results-and-details) for operation specific information. */
		details?: Record<string, FullstoryJsonValue> | null;
		/** If the operation produces results and the operation completed successfully, this will contain information relevant to the type of operation. See [Operation Results and Details](../operation-results-and-details) for operation specific information. */
		results?: Record<string, FullstoryJsonValue> | null;
		/** The current state of the operation. */
		state?: string | null;
		/** If the state is `FAILED`, this will contain a message describing why the operation failed. */
		errorDetails?: string | null;
		/** UTC RFC 3339 timestamp for when the operation was scheduled. */
		createdAt?: string | null;
		/** UTC RFC 3339 timestamp for when the operation finished, either successfully or with an error. */
		finishedAt?: string | null;
		/** A number from 0 to 100 that indicates an estimation of how much progress has been made on a pending operation. */
		estimatePctComplete?: number | null;
		/** Indicator of the operation's current step which can provide non-quantitative information about an operation's progress. */
		step?: string | null;
	};
	'operations.list': {
		/** The list of matching operations up to the limit. If empty, no operations matched. */
		operations?: Array<{
			/** The id of the operation. */
			id?: string | null;
			/** The type of the operation. */
			type?: string | null;
			/** May contain additional information about the operation. See [Operation Results and Details](../operation-results-and-details) for operation specific information. */
			details?: Record<string, FullstoryJsonValue> | null;
			/** If the operation produces results and the operation completed successfully, this will contain information relevant to the type of operation. See [Operation Results and Details](../operation-results-and-details) for operation specific information. */
			results?: Record<string, FullstoryJsonValue> | null;
			/** The current state of the operation. */
			state?: string | null;
			/** If the state is `FAILED`, this will contain a message describing why the operation failed. */
			errorDetails?: string | null;
			/** UTC RFC 3339 timestamp for when the operation was scheduled. */
			createdAt?: string | null;
			/** UTC RFC 3339 timestamp for when the operation finished, either successfully or with an error. */
			finishedAt?: string | null;
			/** A number from 0 to 100 that indicates an estimation of how much progress has been made on a pending operation. */
			estimatePctComplete?: number | null;
			/** Indicator of the operation's current step which can provide non-quantitative information about an operation's progress. */
			step?: string | null;
		}> | null;
		/** If present, this pagination token can be supplied in a subsequent request to get the next batch of results. If not present, there are no further results. */
		nextPaginationToken?: string | null;
	};
	'organization.getQuotas': {
		/** Session quota usage for the current billing cycle */
		session_quota?: {
			/** Current count of usage within the billing cycle */
			usage?: string | null;
			/** Quota limit for the billing cycle */
			limit?: string | null;
			/** Start of the current billing cycle */
			period_start?: string | null;
			/** End of the current billing cycle */
			period_end?: string | null;
		} | null;
		/** Server-side event quota usage for the current billing cycle */
		server_event_quota?: {
			/** Current count of usage within the billing cycle */
			usage?: string | null;
			/** Quota limit for the billing cycle */
			limit?: string | null;
			/** Start of the current billing cycle */
			period_start?: string | null;
			/** End of the current billing cycle */
			period_end?: string | null;
		} | null;
	};
	'search.getSearchExportResults': {
		/** Location provides a URI pointing to the export file. The URI is only valid until expires time. */
		location?: string | null;
		/** The UTC time at which the location link expires. */
		expires?: string | null;
	};
	'segments.createSegmentExport': {
		/** OperationId can be used with the [operations API](../../operations/get-operation-status) to track the status of the export. */
		operationId?: string | null;
	};
	'segments.get': {
		/** Unique identifier for the segment. */
		id?: string | null;
		/** The display name of the segment. */
		name?: string | null;
		/** The email associated with the Fullstory user who created the segment. */
		creator?: string | null;
		/** UTC RFC 3339 timestamp for when the segment was created. Will not be present for built-in segments. */
		created?: string | null;
		/** URL for the corresponding segment in the Fullstory app. */
		url?: string | null;
	};
	'segments.list': {
		segments?: Array<{
			/** Unique identifier for the segment. */
			id?: string | null;
			/** The display name of the segment. */
			name?: string | null;
			/** The email associated with the Fullstory user who created the segment. */
			creator?: string | null;
			/** UTC RFC 3339 timestamp for when the segment was created. Will not be present for built-in segments. */
			created?: string | null;
			/** URL for the corresponding segment in the Fullstory app. */
			url?: string | null;
		}> | null;
		/** If present, then there are more results which can be retrieved by making another request with this token as the `pagination_token`. */
		nextPaginationToken?: string | null;
	};
	'sessions.createProfile': {
		/** Client defined ID representing this profile to be used in profile management API calls and to specify when performing session analysis. */
		id?: string | null;
	};
	'sessions.delete': Record<string, FullstoryJsonValue>;
	'sessions.generateContext': {
		context_data?: {
			context?: {
				session_id?: string | null;
				session_url?: string | null;
				org_context?: {
					org_id?: string | null;
					name?: string | null;
					industry?: string | null;
					domain?: string | null;
					country?: string | null;
				} | null;
				user_context?: {
					user_uid?: string | null;
					display_name?: string | null;
					email?: string | null;
					properties?: { [key: string]: string } | null;
				} | null;
				location_context?: {
					country?: string | null;
					region?: string | null;
					city?: string | null;
				} | null;
				device_context?: {
					browser?: string | null;
					operating_system?: string | null;
					screen_size?: {
						height_pixels?: number | null;
						width_pixels?: number | null;
					} | null;
					viewport_size?: {
						height_pixels?: number | null;
						width_pixels?: number | null;
					} | null;
				} | null;
				session_created_at?: string | null;
			} | null;
			pages?: Array<{
				/** The URL of the web page or mobile webview. */
				url?: string | null;
				/** The title of the web page or mobile webview. */
				title?: string | null;
				events?: Array<{
					type?: string | null;
					description?: string | null;
					timestamp?: string | null;
					screenshot_url?: string | null;
					content?: string | null;
					properties?: Record<string, FullstoryJsonValue> | null;
				}> | null;
				/** 1-based index of browser tabs in a web session, omitted for non-web sessions. */
				tab?: number | null;
			}> | null;
		} | null;
	};
	'sessions.generateSummary': {
		summary?: string | null;
		/** The structured LLM response as key-value pairs, populated when a response_schema is configured. Each key corresponds to a property defined in the schema, and values conform to the schema's type constraints. */
		response?: Record<string, FullstoryJsonValue> | null;
		/** Echoes the structured response schema used, enabling clients to validate/interpret the dynamic response map. */
		response_schema?: {
			type?: string | null;
			title?: string | null;
			description?: string | null;
			/** circular([object Object]) */
			items?: Record<string, FullstoryJsonValue> | null;
			properties?: { [key: string]: Record<string, FullstoryJsonValue> } | null;
			required?: Array<string> | null;
			nullable?: boolean | null;
			enum?: Array<string> | null;
			format?: string | null;
		} | null;
	};
	'sessions.generateSummaryWithOverrides': {
		summary?: string | null;
		/** The structured LLM response as key-value pairs, populated when a response_schema is configured. Each key corresponds to a property defined in the schema, and values conform to the schema's type constraints. */
		response?: Record<string, FullstoryJsonValue> | null;
		/** Echoes the structured response schema used, enabling clients to validate/interpret the dynamic response map. */
		response_schema?: {
			type?: string | null;
			title?: string | null;
			description?: string | null;
			/** circular([object Object]) */
			items?: Record<string, FullstoryJsonValue> | null;
			properties?: { [key: string]: Record<string, FullstoryJsonValue> } | null;
			required?: Array<string> | null;
			nullable?: boolean | null;
			enum?: Array<string> | null;
			format?: string | null;
		} | null;
	};
	'sessions.get': {
		/** Client defined ID representing this profile to be used in profile management API calls and to specify when performing session analysis. */
		id?: string | null;
		/** The profile's display name */
		name?: string | null;
		/** Configuration used to customize session context presented to Generative AI for analysis. */
		configuration?: {
			slice?: {
				/** Which end of the window event_limit and duration_limit_ms are measured from. FIRST keeps the earliest events found in the window, LAST the most recent. Has no effect if neither limit is set. */
				mode?: string | null;
				/** Only keep this many events if greater than zero, counting from the first (FIRST) or last (LAST) event in the window. */
				event_limit?: number | null;
				/** Only keep events within this many milliseconds of the first (FIRST) or last (LAST) event in the window, if greater than zero. If event_limit is also set, whichever limit is more restrictive applies. */
				duration_limit_ms?: string | null;
				/** If specified, only events at or after this timestamp are included, regardless of mode. Together with end_timestamp this sets the window the limits apply within; an unset bound is the start of the session. */
				start_timestamp?: string | null;
				/** If specified, only events at or before this timestamp are included, regardless of mode. Together with start_timestamp this sets the window the limits apply within; an unset bound is the end of the session. */
				end_timestamp?: string | null;
			} | null;
			context?: {
				/** Controls the session context elements to include, takes precedence over individual inclusion fields. Can be 'user', 'org', 'location', 'device'. If not specified and not excluded, all context elements are included. */
				include?: Array<string> | null;
				/** Controls the session context elements to exclude, takes precedence over individual exclusion fields. Can be 'user', 'org', 'location', 'device'. If not specified and not excluded, all context elements are included. */
				exclude?: Array<string> | null;
				exclude_org_context?: boolean | null;
				exclude_user_context?: boolean | null;
				exclude_location?: boolean | null;
				exclude_device?: boolean | null;
				/** Deprecated: use event.include_descriptions instead (takes precedence). */
				exclude_descriptions?: boolean | null;
			} | null;
			events?: {
				/** Event types to exclude from the context. Valid event types: `navigate`, `click`, `dead-click`, `error-click`, `rage-click`, `input-change`, `network-error`, `console-error`, `mouse-thrash`, `highlight`, `copy`, `paste`, `element-seen`. See the [AI Session Summary API… */
				exclude_types?: Array<string> | null;
				/** Event types to include in the context. If specified, only these event types will be included. Valid event types: `navigate`, `click`, `dead-click`, `error-click`, `rage-click`, `input-change`, `network-error`, `console-error`, `mouse-thrash`, `highlight`, `copy`, `paste`, `element-seen`. See the… */
				include_types?: Array<string> | null;
				exclude_defined_events?: boolean | null;
				exclude_api_events?: boolean | null;
				exclude_event_timestamps?: boolean | null;
				exclude_selectors?: boolean | null;
				include_selector_tags?: boolean | null;
				trim_to_last_n_selectors?: number | null;
				include_tab_index?: boolean | null;
				include_descriptions?: boolean | null;
			} | null;
			cache?: {
				enable_event_cache?: boolean | null;
			} | null;
		} | null;
		/** Configuration used to select the LLM model and related prompt and inference options. */
		llm?: {
			/** Text to be included in the Generative AI prompt before including the contextual representation of the requested session. */
			pre_prompt?: string | null;
			/** Text to be included in the Generative AI prompt after including the contextual representation of the requested session. */
			post_prompt?: string | null;
			/** Controls the randomness of text generated by a large language model. */
			temperature?: number | null;
			/** Defines the JSON schema for the model's output. The LLM response is highly reliable at conforming to this schema, ensuring a structured and predictable format. This implementation adheres to the JSON Schema specification, except that 1) All `type` values must be capitalized (e.g., `OBJECT`,… */
			response_schema?: {
				type?: string | null;
				title?: string | null;
				description?: string | null;
				/** circular([object Object]) */
				items?: Record<string, FullstoryJsonValue> | null;
				properties?: {
					[key: string]: Record<string, FullstoryJsonValue>;
				} | null;
				required?: Array<string> | null;
				nullable?: boolean | null;
				enum?: Array<string> | null;
				format?: string | null;
			} | null;
		} | null;
	};
	'sessions.list': {
		/** The list of sessions that match the input filter criteria, ordered from most recent to oldest. */
		results?: Array<{
			/** The canonical Fullstory session identifier, formatted as `<user_id>:<session_id>`. */
			id?: string | null;
			/** A link to the Fullstory app session replay for this session. */
			app_url?: string | null;
			/** The time at which the session was created. */
			created_time?: string | null;
		}> | null;
	};
	'sessions.listEvents': FullstoryJsonValue;
	'sessions.listProfiles': {
		/** List of profile objects. */
		profiles?: Array<{
			/** Client defined ID representing this profile to be used in profile management API calls and to specify when performing session analysis. */
			id?: string | null;
			/** The profile's display name */
			name?: string | null;
			/** Configuration used to customize session context presented to Generative AI for analysis. */
			configuration?: {
				slice?: {
					/** Which end of the window event_limit and duration_limit_ms are measured from. FIRST keeps the earliest events found in the window, LAST the most recent. Has no effect if neither limit is set. */
					mode?: string | null;
					/** Only keep this many events if greater than zero, counting from the first (FIRST) or last (LAST) event in the window. */
					event_limit?: number | null;
					/** Only keep events within this many milliseconds of the first (FIRST) or last (LAST) event in the window, if greater than zero. If event_limit is also set, whichever limit is more restrictive applies. */
					duration_limit_ms?: string | null;
					/** If specified, only events at or after this timestamp are included, regardless of mode. Together with end_timestamp this sets the window the limits apply within; an unset bound is the start of the session. */
					start_timestamp?: string | null;
					/** If specified, only events at or before this timestamp are included, regardless of mode. Together with start_timestamp this sets the window the limits apply within; an unset bound is the end of the session. */
					end_timestamp?: string | null;
				} | null;
				context?: {
					/** Controls the session context elements to include, takes precedence over individual inclusion fields. Can be 'user', 'org', 'location', 'device'. If not specified and not excluded, all context elements are included. */
					include?: Array<string> | null;
					/** Controls the session context elements to exclude, takes precedence over individual exclusion fields. Can be 'user', 'org', 'location', 'device'. If not specified and not excluded, all context elements are included. */
					exclude?: Array<string> | null;
					exclude_org_context?: boolean | null;
					exclude_user_context?: boolean | null;
					exclude_location?: boolean | null;
					exclude_device?: boolean | null;
					/** Deprecated: use event.include_descriptions instead (takes precedence). */
					exclude_descriptions?: boolean | null;
				} | null;
				events?: {
					/** Event types to exclude from the context. Valid event types: `navigate`, `click`, `dead-click`, `error-click`, `rage-click`, `input-change`, `network-error`, `console-error`, `mouse-thrash`, `highlight`, `copy`, `paste`, `element-seen`. See the [AI Session Summary API… */
					exclude_types?: Array<string> | null;
					/** Event types to include in the context. If specified, only these event types will be included. Valid event types: `navigate`, `click`, `dead-click`, `error-click`, `rage-click`, `input-change`, `network-error`, `console-error`, `mouse-thrash`, `highlight`, `copy`, `paste`, `element-seen`. See the… */
					include_types?: Array<string> | null;
					exclude_defined_events?: boolean | null;
					exclude_api_events?: boolean | null;
					exclude_event_timestamps?: boolean | null;
					exclude_selectors?: boolean | null;
					include_selector_tags?: boolean | null;
					trim_to_last_n_selectors?: number | null;
					include_tab_index?: boolean | null;
					include_descriptions?: boolean | null;
				} | null;
				cache?: {
					enable_event_cache?: boolean | null;
				} | null;
			} | null;
			/** Configuration used to select the LLM model and related prompt and inference options. */
			llm?: {
				/** Text to be included in the Generative AI prompt before including the contextual representation of the requested session. */
				pre_prompt?: string | null;
				/** Text to be included in the Generative AI prompt after including the contextual representation of the requested session. */
				post_prompt?: string | null;
				/** Controls the randomness of text generated by a large language model. */
				temperature?: number | null;
				/** Defines the JSON schema for the model's output. The LLM response is highly reliable at conforming to this schema, ensuring a structured and predictable format. This implementation adheres to the JSON Schema specification, except that 1) All `type` values must be capitalized (e.g., `OBJECT`,… */
				response_schema?: {
					type?: string | null;
					title?: string | null;
					description?: string | null;
					/** circular([object Object]) */
					items?: Record<string, FullstoryJsonValue> | null;
					properties?: {
						[key: string]: Record<string, FullstoryJsonValue>;
					} | null;
					required?: Array<string> | null;
					nullable?: boolean | null;
					enum?: Array<string> | null;
					format?: string | null;
				} | null;
			} | null;
		}> | null;
		/** The token that can be used in a subsequent request to fetch the next page of profiles. An empty value indicates that no more pages are available. */
		next_page_token?: string | null;
	};
	'sessions.update': {
		/** Client defined ID representing this profile to be used in profile management API calls and to specify when performing session analysis. */
		id?: string | null;
	};
	'settings.getDomain': {
		onlyRecordKnownDomains?: boolean | null;
		domains?: Array<{
			disabled?: boolean | null;
			domain?: string | null;
		}> | null;
		metadata?: {
			/** When this entity was last updated. */
			lastUpdated?: string | null;
			/** Who made the last update to this entity. */
			lastUpdatedBy?: string | null;
			/** When this entity was first created. */
			created?: string | null;
			/** Who first created this entity. */
			createdBy?: string | null;
		} | null;
	};
	'settings.getDomainSettingsHistory': {
		versions?: Array<{
			onlyRecordKnownDomains?: boolean | null;
			domains?: Array<{
				disabled?: boolean | null;
				domain?: string | null;
			}> | null;
			metadata?: {
				/** When this entity was last updated. */
				lastUpdated?: string | null;
				/** Who made the last update to this entity. */
				lastUpdatedBy?: string | null;
				/** When this entity was first created. */
				created?: string | null;
				/** Who first created this entity. */
				createdBy?: string | null;
			} | null;
		}> | null;
		nextPaginationToken?: string | null;
	};
	'settings.getGeo': {
		recordGeoMode?: string | null;
		recordGeoZones?: Array<string> | null;
		metadata?: {
			/** When this entity was last updated. */
			lastUpdated?: string | null;
			/** Who made the last update to this entity. */
			lastUpdatedBy?: string | null;
			/** When this entity was first created. */
			created?: string | null;
			/** Who first created this entity. */
			createdBy?: string | null;
		} | null;
	};
	'settings.getGeoSettingsHistory': {
		versions?: Array<{
			recordGeoMode?: string | null;
			recordGeoZones?: Array<string> | null;
			metadata?: {
				/** When this entity was last updated. */
				lastUpdated?: string | null;
				/** Who made the last update to this entity. */
				lastUpdatedBy?: string | null;
				/** When this entity was first created. */
				created?: string | null;
				/** Who first created this entity. */
				createdBy?: string | null;
			} | null;
		}> | null;
		nextPaginationToken?: string | null;
	};
	'settings.getPrivacy': {
		/** This field contains the raw element blocks set by the customer as part of their recording configuration. Don't use it directly for recording; instead, call EvalElementBlocks() to get the final set of element blocks that the recording script/plugins should see. */
		elementBlocks?: Array<{
			selector?: string | null;
			consent?: boolean | null;
			notes?: string | null;
			type?: string | null;
			/** RuleScope is used to limit the scope exclusion rules so a customer can dogfood a rule in "audited" sessions they record themselves before turning the rule on for all of their users. - ALL_SESSIONS: Apply always (default). - NO_SESSIONS: Never apply. - PREVIEW_SESSIONS_ONLY: Apply only for… */
			scope?: string | null;
			lastUpdated?: string | null;
			label?: string | null;
			targetingConditions?: {
				privacyTargetingConditions?: Array<{
					/** - UID: common identified user - PLATFORM: a value of schema.PageTypeEnum - DOMAIN: web related - APP_VERSION: native mobile related application version string (can be normalized to a numeric value for comparison operators, if in dotted quad form) - BUILD_TYPE: application build variant -… */
					attr?: string | null;
					op?: string | null;
					values?: Array<{
						strVal?: string | null;
						intVal?: string | null;
						versionVal?: {
							major?: string | null;
							minor?: string | null;
							build?: string | null;
							revision?: string | null;
						} | null;
					}> | null;
					joinPrevious?: string | null;
				}> | null;
			} | null;
			editable?: string | null;
			exceptionSelectors?: Array<string> | null;
			/** Membership in a privacy rule group. 0 means no group. */
			groupId?: number | null;
		}> | null;
		ajaxWatches?: Array<{
			urlRegex?: string | null;
			recordReq?: string | null;
			recordRsp?: string | null;
			whitelistReq?: string | null;
			whitelistRsp?: string | null;
		}> | null;
		discardIpAddresses?: boolean | null;
		metadata?: {
			/** When this entity was last updated. */
			lastUpdated?: string | null;
			/** Who made the last update to this entity. */
			lastUpdatedBy?: string | null;
			/** When this entity was first created. */
			created?: string | null;
			/** Who first created this entity. */
			createdBy?: string | null;
		} | null;
		defaultPrivacyMode?: string | null;
		/** Element Privacy rule groups for this org. */
		elementRuleGroups?: {
			[key: string]: {
				groupId?: number | null;
				/** Used by the UI to add special copy or rendering. */
				templateId?: string | null;
				note?: string | null;
				/** ElementPrivacyRuleOverride is used to define properties of Rule Groups that override properties of member rules. This message is similar to ElementBlockRulesUpdate, but with different properties. */
				overrides?: {
					/** RuleScope is used to limit the scope exclusion rules so a customer can dogfood a rule in "audited" sessions they record themselves before turning the rule on for all of their users. - ALL_SESSIONS: Apply always (default). - NO_SESSIONS: Never apply. - PREVIEW_SESSIONS_ONLY: Apply only for… */
					scope?: string | null;
					editable?: string | null;
				} | null;
			};
		} | null;
	};
	'settings.getRecordingBlockRules': {
		blockedIps?: Array<string> | null;
		blockedUas?: Array<string> | null;
		blockedAppIds?: Array<string> | null;
		metadata?: {
			/** When this entity was last updated. */
			lastUpdated?: string | null;
			/** Who made the last update to this entity. */
			lastUpdatedBy?: string | null;
			/** When this entity was first created. */
			created?: string | null;
			/** Who first created this entity. */
			createdBy?: string | null;
		} | null;
	};
	'settings.getRecordingBlockRulesHistory': {
		versions?: Array<{
			blockedIps?: Array<string> | null;
			blockedUas?: Array<string> | null;
			blockedAppIds?: Array<string> | null;
			metadata?: {
				/** When this entity was last updated. */
				lastUpdated?: string | null;
				/** Who made the last update to this entity. */
				lastUpdatedBy?: string | null;
				/** When this entity was first created. */
				created?: string | null;
				/** Who first created this entity. */
				createdBy?: string | null;
			} | null;
		}> | null;
		nextPaginationToken?: string | null;
	};
	'settings.getRecordingFeatures': {
		/** whether recording is enabled at all */
		enabled?: boolean | null;
		consoleWatcher?: boolean | null;
		ajaxWatcher?: boolean | null;
		resourceUploading?: boolean | null;
		/** Indicates if all recording has been shut off by FS personnel, usually via admin pages */
		recordingShutoff?: boolean | null;
		metadata?: {
			/** When this entity was last updated. */
			lastUpdated?: string | null;
			/** Who made the last update to this entity. */
			lastUpdatedBy?: string | null;
			/** When this entity was first created. */
			created?: string | null;
			/** Who first created this entity. */
			createdBy?: string | null;
		} | null;
		/** Indicates that client side events should or should not be emitted */
		clientSideRageClick?: boolean | null;
	};
	'settings.getRecordingFeaturesHistory': {
		versions?: Array<{
			/** whether recording is enabled at all */
			enabled?: boolean | null;
			consoleWatcher?: boolean | null;
			ajaxWatcher?: boolean | null;
			resourceUploading?: boolean | null;
			/** Indicates if all recording has been shut off by FS personnel, usually via admin pages */
			recordingShutoff?: boolean | null;
			metadata?: {
				/** When this entity was last updated. */
				lastUpdated?: string | null;
				/** Who made the last update to this entity. */
				lastUpdatedBy?: string | null;
				/** When this entity was first created. */
				created?: string | null;
				/** Who first created this entity. */
				createdBy?: string | null;
			} | null;
			/** Indicates that client side events should or should not be emitted */
			clientSideRageClick?: boolean | null;
		}> | null;
		nextPaginationToken?: string | null;
	};
	'settings.getTargeting': {
		sessionTargetingRules?: Array<{
			id?: string | null;
			notes?: string | null;
			/** RuleScope is used to limit the scope exclusion rules so a customer can dogfood a rule in "audited" sessions they record themselves before turning the rule on for all of their users. - ALL_SESSIONS: Apply always (default). - NO_SESSIONS: Never apply. - PREVIEW_SESSIONS_ONLY: Apply only for… */
			scope?: string | null;
			conditions?: Array<{
				/** - UID: common identified user - PLATFORM: a value of schema.PageTypeEnum - DOMAIN: web related - APP_VERSION: native mobile related application version string (can be normalized to a numeric value for comparison operators, if in dotted quad form) - BUILD_TYPE: application build variant -… */
				attr?: string | null;
				op?: string | null;
				values?: Array<{
					strVal?: string | null;
					intVal?: string | null;
					versionVal?: {
						major?: string | null;
						minor?: string | null;
						build?: string | null;
						revision?: string | null;
					} | null;
				}> | null;
				joinPrevious?: string | null;
			}> | null;
			children?: Array<{
				id?: string | null;
				joinPrevious?: string | null;
			}> | null;
		}> | null;
		metadata?: {
			/** When this entity was last updated. */
			lastUpdated?: string | null;
			/** Who made the last update to this entity. */
			lastUpdatedBy?: string | null;
			/** When this entity was first created. */
			created?: string | null;
			/** Who first created this entity. */
			createdBy?: string | null;
		} | null;
	};
	'settings.getTargetingSettingsHistory': {
		versions?: Array<{
			sessionTargetingRules?: Array<{
				id?: string | null;
				notes?: string | null;
				/** RuleScope is used to limit the scope exclusion rules so a customer can dogfood a rule in "audited" sessions they record themselves before turning the rule on for all of their users. - ALL_SESSIONS: Apply always (default). - NO_SESSIONS: Never apply. - PREVIEW_SESSIONS_ONLY: Apply only for… */
				scope?: string | null;
				conditions?: Array<{
					/** - UID: common identified user - PLATFORM: a value of schema.PageTypeEnum - DOMAIN: web related - APP_VERSION: native mobile related application version string (can be normalized to a numeric value for comparison operators, if in dotted quad form) - BUILD_TYPE: application build variant -… */
					attr?: string | null;
					op?: string | null;
					values?: Array<{
						strVal?: string | null;
						intVal?: string | null;
						versionVal?: {
							major?: string | null;
							minor?: string | null;
							build?: string | null;
							revision?: string | null;
						} | null;
					}> | null;
					joinPrevious?: string | null;
				}> | null;
				children?: Array<{
					id?: string | null;
					joinPrevious?: string | null;
				}> | null;
			}> | null;
			metadata?: {
				/** When this entity was last updated. */
				lastUpdated?: string | null;
				/** Who made the last update to this entity. */
				lastUpdatedBy?: string | null;
				/** When this entity was first created. */
				created?: string | null;
				/** Who first created this entity. */
				createdBy?: string | null;
			} | null;
		}> | null;
		nextPaginationToken?: string | null;
	};
	'settings.updateElementBlockRules': {
		elementBlocks?: Array<{
			selector?: string | null;
			consent?: boolean | null;
			notes?: string | null;
			type?: string | null;
			/** RuleScope is used to limit the scope exclusion rules so a customer can dogfood a rule in "audited" sessions they record themselves before turning the rule on for all of their users. - ALL_SESSIONS: Apply always (default). - NO_SESSIONS: Never apply. - PREVIEW_SESSIONS_ONLY: Apply only for… */
			scope?: string | null;
			lastUpdated?: string | null;
			label?: string | null;
			targetingConditions?: {
				privacyTargetingConditions?: Array<{
					/** - UID: common identified user - PLATFORM: a value of schema.PageTypeEnum - DOMAIN: web related - APP_VERSION: native mobile related application version string (can be normalized to a numeric value for comparison operators, if in dotted quad form) - BUILD_TYPE: application build variant -… */
					attr?: string | null;
					op?: string | null;
					values?: Array<{
						strVal?: string | null;
						intVal?: string | null;
						versionVal?: {
							major?: string | null;
							minor?: string | null;
							build?: string | null;
							revision?: string | null;
						} | null;
					}> | null;
					joinPrevious?: string | null;
				}> | null;
			} | null;
			editable?: string | null;
			exceptionSelectors?: Array<string> | null;
			/** Membership in a privacy rule group. 0 means no group. */
			groupId?: number | null;
		}> | null;
	};
	'users.createBatchUserImportJob': {
		/** Information about the job that was initiated to import the list of users submitted */
		job?: {
			/** ID of the job. */
			id?: string | null;
			/** Status of the job. */
			status?: string | null;
			/** Time the job was accepted. */
			created?: string | null;
			/** Time the job was finished, either successfully or unsuccessfully. */
			finished?: string | null;
		} | null;
	};
	'users.createUserStream': {
		/** The request ID for this asynchronous operation that can be used to query for status of this operation. */
		request_id?: string | null;
	};
	'users.delete': Record<string, FullstoryJsonValue>;
	'users.get': {
		/** The Fullstory assigned user ID */
		id?: string | null;
		/** The application-specific ID you've given to the user */
		uid?: string | null;
		/** The nice-looking name for this user */
		display_name?: string | null;
		/** The email address associated with this user */
		email?: string | null;
		/** Indicates whether or not this user is in the process of being removed */
		is_being_deleted?: boolean | null;
		/** Properties that provide additional information about your user. - Up to 500 unique properties are allowed. - Property names must be a sequence of alphanumeric characters A-Z, a-z, or 0-9 and underscores ("_"). - Property names must start with an alphabetic character (A-Z or a-z). - The maximum… */
		properties?: Record<string, FullstoryJsonValue> | null;
		/** A mapping from fields to their types, whether inferred automatically or declared in the request. */
		schema?: {
			/** A mapping of field names to their corresponding types. */
			properties?: Record<string, FullstoryJsonValue> | null;
		} | null;
		/** Any fields that are associated with multiple types. */
		type_conflicts?: {
			/** Any fields that are associated with multiple types. */
			properties?: Record<string, FullstoryJsonValue> | null;
		} | null;
		/** A link to the Fullstory app segments page, focused on this user. */
		app_url?: string | null;
	};
	'users.getBatchUserImportErrors':
		| {
				/** Page of user import failures for the batch import */
				results?: Array<{
					/** Description of the failure encountered while importing the user */
					message?: string | null;
					/** Error code */
					code?: string | null;
					/** The request payloads contains the user data to be imported */
					user?: {
						/** The Fullstory assigned user ID */
						id?: string | null;
						/** The application-specific ID you've given to the user */
						uid?: string | null;
						/** The nice-looking name for this user */
						display_name?: string | null;
						/** The email address associated with this user */
						email?: string | null;
						/** Properties that provide additional information about your user. - Up to 500 unique properties are allowed. - Property names must be a sequence of alphanumeric characters A-Z, a-z, or 0-9 and underscores ("_"). - Property names must start with an alphabetic character (A-Z or a-z). - The maximum… */
						properties?: Record<string, FullstoryJsonValue> | null;
						/** Optional schema declaration, to define the structure of the data and override Fullstory's default type inference. */
						schema?: {
							/** A mapping of field names to their corresponding types. */
							properties?: Record<string, FullstoryJsonValue> | null;
						} | null;
					} | null;
				}> | null;
				/** The total number of failures for the specified user import */
				total_records?: string | null;
				/** The token that can be used in a subsequent request to fetch the next page of import failures */
				next_page_token?: string | null;
		  }
		| FullstoryJsonValue;
	'users.getBatchUserImportStatus': {
		/** The stats on the number of items imported successfully */
		imports?: number | null;
		/** Only included for failed imports. The stats on the number of items that failed to be imported */
		errors?: number | null;
		/** Information about the current state of the job */
		job?: {
			/** ID of the job. */
			id?: string | null;
			/** Status of the job. */
			status?: string | null;
			/** Time the job was accepted. */
			created?: string | null;
			/** Time the job was finished, either successfully or unsuccessfully. */
			finished?: string | null;
		} | null;
	};
	'users.getBatchUserImports':
		| {
				/** Page of user import responses for the batch import */
				results?: Array<{
					/** The Fullstory assigned user ID */
					id?: string | null;
					/** The application-specific ID you've given to the user */
					uid?: string | null;
					/** The nice-looking name for this user */
					display_name?: string | null;
					/** The email address associated with this user */
					email?: string | null;
					/** Properties that provide additional information about your user. - Up to 500 unique properties are allowed. - Property names must be a sequence of alphanumeric characters A-Z, a-z, or 0-9 and underscores ("_"). - Property names must start with an alphabetic character (A-Z or a-z). - The maximum… */
					properties?: Record<string, FullstoryJsonValue> | null;
					/** A mapping from fields to their types, whether inferred automatically or declared in the request. */
					schema?: {
						/** A mapping of field names to their corresponding types. */
						properties?: Record<string, FullstoryJsonValue> | null;
					} | null;
					/** Any fields that are associated with multiple types. */
					type_conflicts?: {
						/** Any fields that are associated with multiple types. */
						properties?: Record<string, FullstoryJsonValue> | null;
					} | null;
				}> | null;
				/** Total number of records in this batch import */
				total_records?: string | null;
				/** The token that can be used in a subsequent request to fetch the next page of import results */
				next_page_token?: string | null;
		  }
		| FullstoryJsonValue;
	'users.getCreateUserStreamStatus': {
		/** The Fullstory assigned user ID */
		id?: string | null;
	};
	'users.list': {
		/** The list of users that match the input filter criteria */
		results?: Array<{
			/** The Fullstory assigned user ID */
			id?: string | null;
			/** The application-specific ID you've given to the user */
			uid?: string | null;
			/** The nice-looking name for this user */
			display_name?: string | null;
			/** The email address associated with this user */
			email?: string | null;
			/** Indicates whether or not this user is in the process of being removed */
			is_being_deleted?: boolean | null;
			/** Properties that provide additional information about your user. - Up to 500 unique properties are allowed. - Property names must be a sequence of alphanumeric characters A-Z, a-z, or 0-9 and underscores ("_"). - Property names must start with an alphabetic character (A-Z or a-z). - The maximum… */
			properties?: Record<string, FullstoryJsonValue> | null;
			/** A mapping from fields to their types, whether inferred automatically or declared in the request. */
			schema?: {
				/** A mapping of field names to their corresponding types. */
				properties?: Record<string, FullstoryJsonValue> | null;
			} | null;
			/** Any fields that are associated with multiple types. */
			type_conflicts?: {
				/** Any fields that are associated with multiple types. */
				properties?: Record<string, FullstoryJsonValue> | null;
			} | null;
			/** A link to the Fullstory app segments page, focused on this user. */
			app_url?: string | null;
		}> | null;
		/** The total number of users that matched the filter criteria */
		total_records?: string | null;
		/** The token that can be used in a subsequent request with the same filter criteria to fetch the next page of users */
		next_page_token?: string | null;
		/** A link to an anonymous segment in the Fullstory app containing these users. */
		app_url?: string | null;
	};
	'users.update': {
		/** The Fullstory assigned user ID */
		id?: string | null;
	};
	'users.upsert': {
		/** The Fullstory assigned user ID */
		id?: string | null;
	};
	'webhooks.create': {
		/** A unique ID for the endpoint */
		id?: string | null;
		/** The time when the endpoint was created */
		created?: string | null;
		/** The time when the endpoint was last modified */
		modified?: string | null;
		/** Whether or not this endpoint is active */
		enabled?: boolean | null;
		/** The destination URL of this endpoint */
		url?: string | null;
		/** A list of the event types that are currently configured to be sent to this endpoint */
		event_types?: Array<{
			/** The name of an event. There is a fixed set of supported event names, each representing a different kind of event that can be sent to a webhook endpoint. This is the same value that is sent to a webhook endpoint, in the "eventName" field of the request payload. */
			event_name?: string | null;
			/** Optional subcategory. Some event types require further specifying a subcategory. For example, the "recording.event.custom" event requires specifying a particular custom event as the subcategory. This field will be empty for kinds of events that do not require a subcategory. When specified, this… */
			subcategory?: string | null;
		}> | null;
	};
	'webhooks.delete': Record<string, FullstoryJsonValue>;
	'webhooks.get': {
		/** A unique ID for the endpoint */
		id?: string | null;
		/** The time when the endpoint was created */
		created?: string | null;
		/** The time when the endpoint was last modified */
		modified?: string | null;
		/** Whether or not this endpoint is active */
		enabled?: boolean | null;
		/** The destination URL of this endpoint */
		url?: string | null;
		/** A list of the event types that are currently configured to be sent to this endpoint */
		event_types?: Array<{
			/** The name of an event. There is a fixed set of supported event names, each representing a different kind of event that can be sent to a webhook endpoint. This is the same value that is sent to a webhook endpoint, in the "eventName" field of the request payload. */
			event_name?: string | null;
			/** Optional subcategory. Some event types require further specifying a subcategory. For example, the "recording.event.custom" event requires specifying a particular custom event as the subcategory. This field will be empty for kinds of events that do not require a subcategory. When specified, this… */
			subcategory?: string | null;
		}> | null;
	};
	'webhooks.getSampleData': {
		event_name?: string | null;
		version?: number | null;
		data?: Record<string, FullstoryJsonValue> | null;
	};
	'webhooks.list': {
		/** The list of endpoints, up to the limit. */
		endpoints?: Array<{
			/** A unique ID for the endpoint */
			id?: string | null;
			/** The time when the endpoint was created */
			created?: string | null;
			/** The time when the endpoint was last modified */
			modified?: string | null;
			/** Whether or not this endpoint is active */
			enabled?: boolean | null;
			/** The destination URL of this endpoint */
			url?: string | null;
			/** A list of the event types that are currently configured to be sent to this endpoint */
			event_types?: Array<{
				/** The name of an event. There is a fixed set of supported event names, each representing a different kind of event that can be sent to a webhook endpoint. This is the same value that is sent to a webhook endpoint, in the "eventName" field of the request payload. */
				event_name?: string | null;
				/** Optional subcategory. Some event types require further specifying a subcategory. For example, the "recording.event.custom" event requires specifying a particular custom event as the subcategory. This field will be empty for kinds of events that do not require a subcategory. When specified, this… */
				subcategory?: string | null;
			}> | null;
		}> | null;
		/** If present, this pagination token can be supplied in a subsequent request to get the next batch of results. If not present, there are no further results. */
		next_pagination_token?: string | null;
	};
	'webhooks.listEventSubcategories': {
		/** The list of subcategory definitions, up to the requested limit. */
		subcategory_defs?: Array<{
			/** The subcategory value. This is the value used when configuring endpoints that receive event messages for this subcategory. */
			subcategory?: string | null;
			/** A user-friendly display name for the subcategory. If empty, user agents should show the subcategory value. */
			display_name?: string | null;
		}> | null;
		/** If present, this pagination token can be supplied in a subsequent request to get the next batch of results. If not present, there are no further results. */
		next_pagination_token?: string | null;
	};
	'webhooks.listEventTypes': {
		/** The list of event type definitions, up to the requested limit. */
		event_defs?: Array<{
			/** The name of an event. */
			event_name?: string | null;
			/** A user-friendly display name for this kind of event. */
			display_name?: string | null;
			/** True if this kind of event has subcategories. */
			has_subcategories?: boolean | null;
		}> | null;
	};
	'webhooks.update': {
		/** A unique ID for the endpoint */
		id?: string | null;
		/** The time when the endpoint was created */
		created?: string | null;
		/** The time when the endpoint was last modified */
		modified?: string | null;
		/** Whether or not this endpoint is active */
		enabled?: boolean | null;
		/** The destination URL of this endpoint */
		url?: string | null;
		/** A list of the event types that are currently configured to be sent to this endpoint */
		event_types?: Array<{
			/** The name of an event. There is a fixed set of supported event names, each representing a different kind of event that can be sent to a webhook endpoint. This is the same value that is sent to a webhook endpoint, in the "eventName" field of the request payload. */
			event_name?: string | null;
			/** Optional subcategory. Some event types require further specifying a subcategory. For example, the "recording.event.custom" event requires specifying a particular custom event as the subcategory. This field will be empty for kinds of events that do not require a subcategory. When specified, this… */
			subcategory?: string | null;
		}> | null;
	};
};
