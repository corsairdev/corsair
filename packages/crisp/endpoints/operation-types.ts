// Generated from Crisp's OpenAPI spec (https://docs.crisp.chat/references/rest-api/v1/,
// fetched 2026-12-08); crisp-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

export type CrispJsonValue =
	| null
	| boolean
	| number
	| string
	| CrispJsonValue[]
	| { [key: string]: CrispJsonValue | undefined };

export const CRISP_OPERATION_IDS = [
	'analytics.generate.create',
	'audit.log.create',
	'availability.operators.list',
	'availability.status.get',
	'bucket.urlGenerate.create',
	'campaigns.template.check',
	'campaigns.template.create',
	'campaigns.template.delete',
	'campaigns.template.get',
	'campaigns.template.replace',
	'campaigns.template.update',
	'campaigns.templates.list',
	'connect.endpoints.get',
	'conversations.block.get',
	'conversations.block.update',
	'conversations.browsing.create',
	'conversations.browsing.list',
	'conversations.browsing.update',
	'conversations.browsingAssist.update',
	'conversations.call.create',
	'conversations.call.delete',
	'conversations.call.get',
	'conversations.callSignaling.update',
	'conversations.check',
	'conversations.compose.update',
	'conversations.create',
	'conversations.delete',
	'conversations.delivered.update',
	'conversations.events.list',
	'conversations.feedback.create',
	'conversations.files.list',
	'conversations.get',
	'conversations.inbox.update',
	'conversations.initiate.create',
	'conversations.list',
	'conversations.lock.get',
	'conversations.lock.update',
	'conversations.messages.delete',
	'conversations.messages.get',
	'conversations.messages.list',
	'conversations.messages.send',
	'conversations.messages.update',
	'conversations.meta.get',
	'conversations.meta.update',
	'conversations.open.update',
	'conversations.original.get',
	'conversations.pages.list',
	'conversations.participants.get',
	'conversations.participants.replace',
	'conversations.purge.create',
	'conversations.read.update',
	'conversations.relations.get',
	'conversations.reminder.create',
	'conversations.report.create',
	'conversations.routing.get',
	'conversations.routing.update',
	'conversations.state.get',
	'conversations.state.update',
	'conversations.suggestData.delete',
	'conversations.suggestData.list',
	'conversations.suggestSegment.delete',
	'conversations.suggestSegments.list',
	'conversations.tool.create',
	'conversations.transcript.create',
	'conversations.unread.update',
	'conversations.verify.get',
	'conversations.verify.update',
	'conversations.verifyIdentity.create',
	'helpdesk.check',
	'helpdesk.feedbackList.list',
	'helpdesk.feedbackRatings.get',
	'helpdesk.get',
	'helpdesk.locale.check',
	'helpdesk.locale.create',
	'helpdesk.locale.delete',
	'helpdesk.locale.get',
	'helpdesk.locales.list',
	'helpdesk.pageEntity.get',
	'helpdesk.pageList.list',
	'helpdesk.redirection.check',
	'helpdesk.redirection.create',
	'helpdesk.redirection.delete',
	'helpdesk.redirection.get',
	'helpdesk.redirections.list',
	'helpdesk.settings.get',
	'helpdesk.settings.update',
	'helpdesk.treeAlternates.list',
	'helpdesk.treeAlternates.update',
	'helpdesk.treeContent.get',
	'helpdesk.treeContent.replace',
	'helpdesk.treeList.list',
	'helpdesk.treeMetadata.get',
	'helpdesk.treeMetadata.update',
	'helpdesk.treePage.get',
	'helpdesk.treePath.create',
	'helpdesk.treePath.delete',
	'helpdesk.treePath.get',
	'helpdesk.treePath.update',
	'inbox.check',
	'inbox.get',
	'inboxes.list.list',
	'operator.get',
	'operators.active.list',
	'operators.email.create',
	'operators.list.list',
	'people.check',
	'people.conversationsList.list',
	'people.create',
	'people.data.get',
	'people.data.replace',
	'people.data.update',
	'people.delete',
	'people.events.create',
	'people.eventsList.list',
	'people.get',
	'people.list',
	'people.replace',
	'people.stats.get',
	'people.subscription.get',
	'people.subscription.update',
	'people.suggestData.delete',
	'people.suggestData.list',
	'people.suggestEvent.delete',
	'people.suggestEvents.list',
	'people.suggestSegment.delete',
	'people.suggestSegments.list',
	'people.update',
	'plans.subscription.get',
	'plugin.connectAccount.get',
	'plugin.connectEndpoints.get',
	'plugin.connectSession.check',
	'plugin.connectWebsitesAll.list',
	'plugin.connectWebsitesSince.list',
	'plugins.subscription.get',
	'plugins.subscriptionSettings.get',
	'plugins.subscriptionSettings.replace',
	'plugins.subscriptionSettings.update',
	'settings.get',
	'settings.update',
	'team.check',
	'team.get',
	'teams.list.list',
	'verify.key.create',
	'verify.key.get',
	'verify.settings.get',
	'verify.settings.update',
	'visitors.count.get',
	'visitors.list.list',
	'visitors.map.get',
	'visitors.token.get',
	'website.check',
	'website.get',
] as const;

export type CrispOperationId = (typeof CRISP_OPERATION_IDS)[number];

export type CrispOperationInputs = {
	'analytics.generate.create': {
		/** The website identifier */
		website_id: string;
		/** Analytics metric */
		metric:
			| 'conversation'
			| 'conversation_assigned'
			| 'conversation_shortcut'
			| 'conversation_segment'
			| 'conversation_state'
			| 'helpdesk_read'
			| 'helpdesk_search'
			| 'visitor_visit'
			| 'visitor_trigger'
			| 'campaign_activity'
			| 'campaign_sent'
			| 'people_created'
			| 'status_downtime'
			| 'message';
		/** Analytics type (depends on metric value) */
		type:
			| 'total'
			| 'unique'
			| 'response_time'
			| 'resolution_time'
			| 'handle_time'
			| 'messages'
			| 'visitor_messages'
			| 'operator_messages'
			| 'rating'
			| 'operator';
		/** Analytics aggregator */
		aggregator?:
			| 'average'
			| 'moving_average'
			| 'median'
			| 'minimum'
			| 'maximum'
			| 'sum';
		/** Split by key */
		split_by?: string;
		/** Filter options (generic, based on metric value) */
		filter?: Record<string, CrispJsonValue>;
		/** Date parameters */
		date: {
			/** Date from range (ISO 8601) */
			from: string;
			/** Date to range (ISO 8601) */
			to: string;
			/** Date split */
			split: 'all' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly';
			/** Date timezone (eg. Europe/Paris ) */
			timezone: string;
			/** Date days */
			days?: {
				/** Monday hour range */
				monday?: {
					/** Hour from range (eg. 11:30 ) */
					hour_from: string;
					/** Hour to range (eg. 14:00 ) */
					hour_to: string;
				};
				/** Tuesday hour range */
				tuesday?: {
					/** Hour from range (eg. 11:30 ) */
					hour_from: string;
					/** Hour to range (eg. 14:00 ) */
					hour_to: string;
				};
				/** Wednesday hour range */
				wednesday?: {
					/** Hour from range (eg. 11:30 ) */
					hour_from: string;
					/** Hour to range (eg. 14:00 ) */
					hour_to: string;
				};
				/** Thursday hour range */
				thursday?: {
					/** Hour from range (eg. 11:30 ) */
					hour_from: string;
					/** Hour to range (eg. 14:00 ) */
					hour_to: string;
				};
				/** Friday hour range */
				friday?: {
					/** Hour from range (eg. 11:30 ) */
					hour_from: string;
					/** Hour to range (eg. 14:00 ) */
					hour_to: string;
				};
				/** Saturday hour range */
				saturday?: {
					/** Hour from range (eg. 11:30 ) */
					hour_from: string;
					/** Hour to range (eg. 14:00 ) */
					hour_to: string;
				};
				/** Sunday hour range */
				sunday?: {
					/** Hour from range (eg. 11:30 ) */
					hour_from: string;
					/** Hour to range (eg. 14:00 ) */
					hour_to: string;
				};
			};
		};
		/** If condition ( then needs to be also set) */
		if?: {
			/** Analytics metric (for condition) */
			metric: 'conversation';
			/** Split by key (for condition) */
			split_by: string;
		};
		/** Then action ( if needs to be also set) */
		then?: {
			/** Filter type (for action, depends on metric value in condition) */
			type?: 'total' | 'unique' | 'rating';
			/** Filter options (for action, based on metric value in condition) */
			filter?: Record<string, CrispJsonValue>;
		};
		/** Whether to export data in raw format */
		raw_export?: boolean;
	};
	'audit.log.create': {
		/** The website identifier */
		website_id: string;
		/** Audit action */
		action: 'write' | 'delete' | 'read';
		/** Audit event namespace (lowercase segments separated by colons; maximum 40 characters) */
		namespace: string;
		/** Identifier of the website operator to associate with the audit entry */
		user_id: string;
		/** IPv4 or IPv6 address associated with the audit entry (the request IP is used when omitted) */
		ip?: string;
		/** Additional audit context (at most 10 lowercase alphanumeric or underscore keys, each up to 20 characters; values can be strings up to 100 characters, numbers, or booleans) */
		context?: {
			enabled?: boolean;
			setting?: string;
			count?: number;
		};
	};
	'availability.operators.list': {
		/** The website identifier */
		website_id: string;
	};
	'availability.status.get': {
		/** The website identifier */
		website_id: string;
	};
	'bucket.urlGenerate.create': {
		/** Bucket namespace */
		namespace:
			| 'avatar'
			| 'upload'
			| 'website'
			| 'campaign'
			| 'helpdesk'
			| 'status'
			| 'processing';
		/** Tracking ID, returned in asynchronous callback */
		id: string;
		/** File name */
		file: {
			/** File name */
			name: string;
			/** File MIME type */
			type: string;
			/** File size in bytes (required to upload files greater than ~10MB — otherwise your upload will be deleted) */
			size?: number;
		};
		/** File resource (ie. who owns the file) */
		resource?: {
			/** Resource owner type */
			type: 'website' | 'session' | 'operator' | 'plugin';
			/** Resource owner identifier (for website, session, operator or plugin) */
			id: string;
		};
	};
	'campaigns.template.check': {
		/** The website identifier */
		website_id: string;
		/** The template identifier */
		template_id: string;
	};
	'campaigns.template.create': {
		/** The website identifier */
		website_id: string;
		/** Template name */
		name: string;
		/** Template format */
		format: 'markdown' | 'html';
	};
	'campaigns.template.delete': {
		/** The website identifier */
		website_id: string;
		/** The template identifier */
		template_id: string;
	};
	'campaigns.template.get': {
		/** The website identifier */
		website_id: string;
		/** The template identifier */
		template_id: string;
	};
	'campaigns.template.replace': {
		/** The website identifier */
		website_id: string;
		/** The template identifier */
		template_id: string;
		/** Template name */
		name: string;
		/** Template format */
		format: 'markdown' | 'html';
		/** Template content */
		content: string;
	};
	'campaigns.template.update': {
		/** The website identifier */
		website_id: string;
		/** The template identifier */
		template_id: string;
		/** Template name */
		name?: string;
		/** Template format */
		format?: 'markdown' | 'html';
		/** Template content */
		content?: string;
	};
	'campaigns.templates.list': {
		/** The website identifier */
		website_id: string;
		/** Page number for templates paging */
		page_number: number;
		/** Search by template name */
		search_name?: string;
		/** Filter by template static type ( 1 or 0 ) */
		filter_type_static?: string;
		/** Filter by template custom type ( 1 or 0 ) */
		filter_type_custom?: string;
	};
	'connect.endpoints.get': {
		/** The website identifier */
		website_id: string;
	};
	'conversations.block.get': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
	};
	'conversations.block.update': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
		/** Block state */
		blocked: boolean;
		/** Event message user information */
		user?: {
			/** User type */
			type?: 'website';
			/** User nickname */
			nickname?: string;
			/** User avatar */
			avatar?: string;
		};
		origin?: 'chat' | 'email' | string;
	};
	'conversations.browsing.create': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
	};
	'conversations.browsing.list': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
	};
	'conversations.browsing.update': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
		/** The browsing session identifier */
		browsing_id: string;
		/** Browsing action */
		action: 'start' | 'stop' | 'heartbeat';
	};
	'conversations.browsingAssist.update': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
		/** The browsing session identifier */
		browsing_id: string;
		/** Assist action */
		action: 'start' | 'stop' | 'heartbeat' | 'mouse' | 'scroll' | 'click';
		/** Mouse position for assist cursor in browsing session (action must be mouse ) */
		mouse?: {
			/** Mouse cursor horizontal position */
			x: number;
			/** Mouse cursor vertical position */
			y: number;
		};
		/** Click target for assist cursor in browsing session (action must be click ) */
		click?: {
			/** Click cursor horizontal position */
			x: number;
			/** Click cursor vertical position */
			y: number;
		};
		/** Scroll position for assist scroll wheel in browsing session (action must be scroll ) */
		scroll?: {
			/** Scroll wheel horizontal position */
			x: number;
			/** Scroll wheel vertical position */
			y: number;
		};
	};
	'conversations.call.create': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
		/** Mode of the call to start */
		mode: 'video' | 'audio';
		/** Event message user information */
		user?: {
			/** User type */
			type?: 'website';
			/** User nickname */
			nickname?: string;
			/** User avatar */
			avatar?: string;
		};
		origin?: 'chat' | 'email' | string;
	};
	'conversations.call.delete': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
		/** The call identifier */
		call_id: string;
		/** Event message user information */
		user?: {
			/** User type */
			type?: 'website';
			/** User nickname */
			nickname?: string;
			/** User avatar */
			avatar?: string;
		};
		origin?: 'chat' | 'email' | string;
	};
	'conversations.call.get': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
	};
	'conversations.callSignaling.update': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
		/** The call identifier */
		call_id: string;
		/** Signaling type to transmit */
		type: 'sdp' | 'candidate';
		/** Signaling payload to transmit */
		payload: Record<string, CrispJsonValue>;
	};
	'conversations.check': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
	};
	'conversations.compose.update': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
		/** Compose type */
		type: 'start' | 'stop';
		/** Compose sender */
		from: 'user' | 'operator';
		/** Compose excerpt (MagicType preview) */
		excerpt?: string;
		/** Compose stealth mode (ie. do not propagate compose to the other party) */
		stealth?: boolean;
		/** Whether compose is automated or not (ie. comes from a bot) */
		automated?: boolean;
	};
	'conversations.create': {
		/** The website identifier */
		website_id: string;
	};
	'conversations.delete': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
	};
	'conversations.delivered.update': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
		/** Sender direction */
		from: 'operator';
		origin: 'chat' | 'email' | string;
		/** Target message fingerprints */
		fingerprints: Array<number>;
	};
	'conversations.events.list': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
		/** The page number (paging in event list) */
		page_number: number;
	};
	'conversations.feedback.create': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
	};
	'conversations.files.list': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
		/** The page number (paging in file list) */
		page_number: number;
	};
	'conversations.get': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
	};
	'conversations.inbox.update': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
		/** Inbox identifier (or none) */
		inbox_id?: string | null;
	};
	'conversations.initiate.create': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
	};
	'conversations.list': {
		/** The website identifier */
		website_id: string;
		/** Page number for conversations paging */
		page_number: number;
		/** Page size for conversations paging (between 20 and 50 , defaults to 20 ) */
		per_page?: number;
		/** Search query in all conversations (text if type is text or segment , filter if type is filter ) */
		search_query?: string;
		/** Search type (either text , segment or filter ) */
		search_type?: string;
		/** Search operator if search type is filter ( or or and respectful to boolean algebra, defaults to and if not set) */
		search_operator?: string;
		/** Whether to include conversations without any message ( 1 or 0 , defaults to 0 ) */
		include_empty?: string;
		/** Whether to return only conversations categorized under provided inbox identifier (use all for all inboxes) */
		filter_inbox_id?: string;
		/** Whether to return only conversations with unread messages ( 1 or 0 , defaults to 0 ) */
		filter_unread?: string;
		/** Whether to return only conversations that are resolved ( 1 or 0 , defaults to 0 ) */
		filter_resolved?: string;
		/** Whether to return only conversations that are not resolved ( 1 or 0 , defaults to 0 ) */
		filter_not_resolved?: string;
		/** Whether to return only conversations where user is mentioned ( 1 or 0 , defaults to 0 ) */
		filter_mention?: string;
		/** Whether to return only conversations containing scheduled messages created by the user ( 1 or 0 , defaults to 0 ) */
		filter_scheduled?: string;
		/** Whether to return only conversations that are assigned to user identifier */
		filter_assigned?: string;
		/** Whether to return only conversations that are not assigned to any user ( 1 or 0 , defaults to 0 ) */
		filter_unassigned?: string;
		/** When to start relative to conversation update date (date, ISO 8601, eg. 2018-03-01T17:00:00.000Z ) */
		filter_date_start?: string;
		/** When to end relative to conversation update date (date, ISO 8601, eg. 2018-04-01T10:30:00.000Z ) */
		filter_date_end?: string;
		/** Whether to order conversations by date created instead of default order ( 1 or 0 , defaults to 0 ) */
		order_date_created?: string;
		/** Whether to order conversations by date updated instead of default order ( 1 or 0 , defaults to 0 ) */
		order_date_updated?: string;
		/** Whether to order conversations by longest date waiting instead of default order, this also filters out non-waiting conversations ( 1 or 0 , defaults to 0 ) */
		order_date_waiting?: string;
	};
	'conversations.lock.get': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
	};
	'conversations.lock.update': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
		/** Lock state */
		locked: boolean;
		/** Event message user information */
		user?: {
			/** User type */
			type?: 'website';
			/** User nickname */
			nickname?: string;
			/** User avatar */
			avatar?: string;
		};
		origin?: 'chat' | 'email' | string;
	};
	'conversations.messages.delete': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
		/** The removed message fingerprint */
		fingerprint: string;
	};
	'conversations.messages.get': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
		/** The message fingerprint */
		fingerprint: string;
	};
	'conversations.messages.list': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
		/** Returned message batch should end before given timestamp (used for infinite scroll paging towards older messages) */
		timestamp_before?: string;
		/** Returned message batch should start after given timestamp (used for infinite scroll paging towards more recent messages) */
		timestamp_after?: string;
		/** Returned message batch should be centered around given timestamp (used to jump to a specific message) */
		timestamp_around?: string;
	};
	'conversations.messages.send': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
		/** Message type */
		type:
			| 'text'
			| 'note'
			| 'file'
			| 'animation'
			| 'audio'
			| 'picker'
			| 'field'
			| 'carousel'
			| 'event';
		/** Message sender */
		from: 'user' | 'operator';
		origin: 'chat' | 'email' | string;
		content:
			| {
					/** Object identifier (only set if message type is picker or field ) */
					id: string;
					/** Object text (only set if message type is picker , field , carousel or event ) */
					text: string;
					/** Object explanatory text (only set if message type is field ) */
					explain: string;
					/** Object value (only set if message type is field ) */
					value?: string;
					/** Object choices (only set if message type is picker ) */
					choices: Array<{
						/** Choice value */
						value: string;
						/** Choice icon (must be an emoji character) */
						icon?: string;
						/** Choice label */
						label: string;
						/** Whether choice is selected or not */
						selected: boolean;
						/** Specific action to take when choice gets clicked */
						action?: {
							/** Action type */
							type: 'frame' | 'link';
							/** Action target URL */
							target: string;
						};
					}>;
					/** Object targets (only set if message type is carousel ) */
					targets: Array<{
						/** Target title */
						title: string;
						/** Target description */
						description: string;
						/** Target banner image URL */
						image?: string;
						/** Target action buttons */
						actions: Array<{
							/** Action label */
							label: string;
							/** Action link URL */
							url: string;
						}>;
					}>;
					/** Object name (only set if message type is file ) */
					name: string;
					/** Object duration in seconds (only set if message type is audio ) */
					duration: number;
					/** Object URL (only set if message type is file , animation or audio ) */
					url: string;
					/** Object MIME type (only set if message type is file , animation or audio ) */
					type: string;
					/** Event namespace (only set if message type is event ) */
					namespace:
						| 'state:resolved'
						| 'session:locked'
						| 'user:blocked'
						| 'reminder:scheduled'
						| 'thread:started'
						| 'thread:ended'
						| 'participant:added'
						| 'participant:removed'
						| 'call:started'
						| 'call:ended';
					/** Indicates if message must be filled before continuing (only set if message type is picker or field ) */
					required?: boolean;
			  }
			| string;
		/** Mentioned user / team identifiers */
		mentions?: Array<string>;
		/** Unique message fingerprint (useful to avoid duplicates when using the API as per with the real-time sockets) */
		fingerprint?: number;
		/** Sending user information */
		user?: {
			/** Sending user type */
			type?: 'website' | 'participant';
			/** Sending user nickname */
			nickname?: string;
			/** Sending user avatar */
			avatar?: string;
		};
		/** References adding more context to message */
		references?: Array<{
			/** Reference type */
			type: 'link';
			/** Reference name */
			name: string;
			/** Reference target (eg. page URL if type is link ) */
			target: string;
		}>;
		/** Files attached to message, from 1 to 10 attachments (only allowed if message type is text or note ) */
		attachments?: Array<{
			/** Attachment file name */
			name: string;
			/** Attachment file MIME type */
			type: string;
			/** Attachment file URL (must be an http or https URL) */
			url: string;
		}>;
		/** Original message data (if set, original data will then be available on a separate route) */
		original?: {
			/** Original message data MIME type */
			type: 'text/plain' | 'text/html';
			/** Original message data content */
			content: string;
		};
		/** Arbitrary properties set on the message */
		properties?: Record<string, CrispJsonValue>;
		/** Timestamp at which the message was sent, in milliseconds (if different than the current timestamp, eg. to ingest older messages) */
		timestamp?: number;
		/** Message stealth mode (ie. do not propagate message to the other party) */
		stealth?: boolean;
		/** Whether message was auto-translated or not */
		translated?: boolean;
		/** Whether message is automated or not (ie. comes from a bot) */
		automated?: boolean;
	};
	'conversations.messages.update': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
		/** The edited message fingerprint */
		fingerprint: string;
		content:
			| {
					/** Object identifier (only set if message type is picker or field ) */
					id: string;
					/** Object text (only set if message type is picker , field , carousel or event ) */
					text: string;
					/** Object explanatory text (only set if message type is field ) */
					explain: string;
					/** Object value (only set if message type is field ) */
					value?: string;
					/** Object choices (only set if message type is picker ) */
					choices: Array<{
						/** Choice value */
						value: string;
						/** Choice icon (must be an emoji character) */
						icon?: string;
						/** Choice label */
						label: string;
						/** Whether choice is selected or not */
						selected: boolean;
						/** Specific action to take when choice gets clicked */
						action?: {
							/** Action type */
							type: 'frame' | 'link';
							/** Action target URL */
							target: string;
						};
					}>;
					/** Object targets (only set if message type is carousel ) */
					targets: Array<{
						/** Target title */
						title: string;
						/** Target description */
						description: string;
						/** Target banner image URL */
						image?: string;
						/** Target action buttons */
						actions: Array<{
							/** Action label */
							label: string;
							/** Action link URL */
							url: string;
						}>;
					}>;
					/** Object name (only set if message type is file ) */
					name: string;
					/** Object duration in seconds (only set if message type is audio ) */
					duration: number;
					/** Object URL (only set if message type is file , animation or audio ) */
					url: string;
					/** Object MIME type (only set if message type is file , animation or audio ) */
					type: string;
					/** Event namespace (only set if message type is event ) */
					namespace:
						| 'state:resolved'
						| 'session:locked'
						| 'user:blocked'
						| 'reminder:scheduled'
						| 'thread:started'
						| 'thread:ended'
						| 'participant:added'
						| 'participant:removed'
						| 'call:started'
						| 'call:ended';
					/** Indicates if message must be filled before continuing (only set if message type is picker or field ) */
					required?: boolean;
			  }
			| string;
	};
	'conversations.meta.get': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
	};
	'conversations.meta.update': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
		/** Visitor nickname */
		nickname?: string;
		/** Visitor email */
		email?: string;
		/** Visitor avatar */
		avatar?: string;
		/** Visitor IP address */
		ip?: string;
		/** Visitor data */
		data?: {
			type?: string;
			signup?: string;
		};
		/** Visitor phone number */
		phone?: string;
		/** Visitor address */
		address?: string;
		/** Subject for conversation (or none) */
		subject?: string;
		origin?: 'chat' | 'email' | string;
		/** Segments for conversation */
		segments?: Array<string>;
		/** Visitor device information */
		device?: {
			/** Visitor device capabilities */
			capabilities?: Array<'browsing' | 'call'>;
			/** Geolocation information for visitor device */
			geolocation?: {
				/** Country code (can be blank) */
				country?: string;
				/** Region code (can be blank) */
				region?: string;
				/** City name (can be blank) */
				city?: string;
				/** Location coordinates */
				coordinates: {
					/** Latitude coordinate */
					latitude: number;
					/** Longitude coordinate */
					longitude: number;
				};
			};
			/** Visitor device system information */
			system?: {
				/** Operating system information */
				os?: {
					/** OS version */
					version: string;
					/** OS name */
					name: string;
				};
				/** Rendering engine information */
				engine?: {
					/** Engine version */
					version: string;
					/** Engine name */
					name: string;
				};
				/** Browser information */
				browser?: {
					/** Browser major version (eg: version 8.1 has a major of 8) */
					major: string;
					/** Browser version */
					version: string;
					/** Browser name */
					name: string;
				};
				/** Visitor user agent */
				useragent: string;
			};
			/** Visitor device timezone offset (UTC) */
			timezone?: number;
			/** Visitor device locales */
			locales?: Array<string>;
		};
	};
	'conversations.open.update': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
		/** Open state */
		opened: boolean;
	};
	'conversations.original.get': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
		/** The original identifier */
		original_id: string;
	};
	'conversations.pages.list': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
		/** The page number (paging in page list) */
		page_number: number;
	};
	'conversations.participants.get': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
	};
	'conversations.participants.replace': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
		/** External participants for conversation */
		participants: Array<{
			/** External participant type */
			type: 'email';
			/** External participant target (ie. email address, identifier, etc.) */
			target: string;
		}>;
		/** Event message user information */
		user?: {
			/** User type */
			type?: 'website';
			/** User nickname */
			nickname?: string;
			/** User avatar */
			avatar?: string;
		};
		origin?: 'chat' | 'email' | string;
	};
	'conversations.purge.create': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
	};
	'conversations.read.update': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
		/** Sender direction */
		from: 'user' | 'operator';
		origin: 'chat' | 'email' | string;
		/** Target message fingerprints (if not set, this marks all messages as read in conversation) */
		fingerprints?: Array<number>;
	};
	'conversations.relations.get': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
	};
	'conversations.reminder.create': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
		/** Date in the future at which you want to be reminded (ISO 8601) */
		date: string;
		/** Note message to be sent as a reminder */
		note: string;
		/** Event message user information */
		user?: {
			/** User type */
			type?: 'website';
			/** User nickname */
			nickname?: string;
			/** User avatar */
			avatar?: string;
		};
		origin?: 'chat' | 'email' | string;
	};
	'conversations.report.create': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
		/** Reporting flag */
		flag: 'spam';
	};
	'conversations.routing.get': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
	};
	'conversations.routing.update': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
		/** Assigned operator (set to blank value for none) */
		assigned: {
			/** Operator user identifier */
			user_id: string;
		};
		/** Whether to notify the assigned operator or not */
		silent?: boolean;
	};
	'conversations.state.get': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
	};
	'conversations.state.update': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
		/** Conversation state */
		state: 'pending' | 'unresolved' | 'resolved';
		/** Event message user information */
		user?: {
			/** User type */
			type?: 'website';
			/** User nickname */
			nickname?: string;
			/** User avatar */
			avatar?: string;
		};
		origin?: 'chat' | 'email' | string;
	};
	'conversations.suggestData.delete': {
		/** The website identifier */
		website_id: string;
		/** Data key to be deleted from suggestions */
		key: string;
	};
	'conversations.suggestData.list': {
		/** The website identifier */
		website_id: string;
		/** The page number (paging in data list) */
		page_number: number;
	};
	'conversations.suggestSegment.delete': {
		/** The website identifier */
		website_id: string;
		/** Segment to be deleted from suggestions */
		segment: string;
	};
	'conversations.suggestSegments.list': {
		/** The website identifier */
		website_id: string;
		/** The page number (paging in segment list) */
		page_number: number;
	};
	'conversations.tool.create': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
		/** Command to run (arbitrary, implementation-specific) */
		command: string;
		/** Payload attached to command (if any) */
		payload?: {
			tool?: string;
			options?: {
				plan?: string;
			};
		};
	};
	'conversations.transcript.create': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
		/** Target user to send the transcript to */
		to: 'user' | 'operator';
		/** Target email (if not set, the transcript is sent to the email address of the target user) */
		email?: string;
	};
	'conversations.unread.update': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
		/** Sender direction */
		from: 'user';
	};
	'conversations.verify.get': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
	};
	'conversations.verify.update': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
		/** Verify status */
		verified: boolean;
	};
	'conversations.verifyIdentity.create': {
		/** The website identifier */
		website_id: string;
		/** The conversation session identifier */
		session_id: string;
		identity: 'email' | 'phone' | string;
		/** Verification method */
		method?: 'link';
		/** Recipient for the verification (if any, defaults to eg. conversation email if none, required if plugin) */
		recipient?: string;
	};
	'helpdesk.check': {
		/** The website identifier */
		website_id: string;
	};
	'helpdesk.feedbackList.list': {
		/** The website identifier */
		website_id: string;
		/** The locale code */
		locale: string;
		/** The helpdesk content type */
		type: 'articles' | 'guides' | 'references' | 'news';
		/** The page number (paging in feedbacks list) */
		page_number: number;
		/** When to start relative to feedback creation date (date, ISO 8601) */
		filter_date_start?: string;
		/** When to end relative to feedback creation date (date, ISO 8601) */
		filter_date_end?: string;
	};
	'helpdesk.feedbackRatings.get': {
		/** The website identifier */
		website_id: string;
		/** The locale code */
		locale: string;
		/** The helpdesk content type */
		type: 'articles' | 'guides' | 'references' | 'news';
		/** When to start relative to feedback creation date (date, ISO 8601) */
		filter_date_start?: string;
		/** When to end relative to feedback creation date (date, ISO 8601) */
		filter_date_end?: string;
	};
	'helpdesk.get': {
		/** The website identifier */
		website_id: string;
	};
	'helpdesk.locale.check': {
		/** The website identifier */
		website_id: string;
		/** The locale code */
		locale: string;
	};
	'helpdesk.locale.create': {
		/** The website identifier */
		website_id: string;
		/** Locale code for helpdesk to add (ISO 639-1) */
		locale: string;
	};
	'helpdesk.locale.delete': {
		/** The website identifier */
		website_id: string;
		/** The locale code */
		locale: string;
	};
	'helpdesk.locale.get': {
		/** The website identifier */
		website_id: string;
		/** The locale code */
		locale: string;
	};
	'helpdesk.locales.list': {
		/** The website identifier */
		website_id: string;
		/** Page number for locales paging */
		page_number: number;
	};
	'helpdesk.pageEntity.get': {
		/** The website identifier */
		website_id: string;
		/** The locale code */
		locale: string;
		/** The helpdesk content type */
		type: 'articles' | 'guides' | 'references' | 'news';
		/** The content entity identifier */
		entity_id: string;
	};
	'helpdesk.pageList.list': {
		/** The website identifier */
		website_id: string;
		/** The locale code */
		locale: string;
		/** The helpdesk content type */
		type: 'articles' | 'guides' | 'references' | 'news';
		/** The page number (paging in pages list) */
		page_number: number;
	};
	'helpdesk.redirection.check': {
		/** The website identifier */
		website_id: string;
		/** The redirection identifier */
		redirection_id: string;
	};
	'helpdesk.redirection.create': {
		/** The website identifier */
		website_id: string;
		/** Redirection source path */
		path: string;
		/** Redirection destination target path */
		target: string;
	};
	'helpdesk.redirection.delete': {
		/** The website identifier */
		website_id: string;
		/** The redirection identifier */
		redirection_id: string;
	};
	'helpdesk.redirection.get': {
		/** The website identifier */
		website_id: string;
		/** The redirection identifier */
		redirection_id: string;
	};
	'helpdesk.redirections.list': {
		/** The website identifier */
		website_id: string;
		/** Page number for redirections paging */
		page_number: number;
	};
	'helpdesk.settings.get': {
		/** The website identifier */
		website_id: string;
	};
	'helpdesk.settings.update': {
		/** The website identifier */
		website_id: string;
		/** Name of the helpdesk */
		name?: string;
		/** Appearance configuration of the helpdesk */
		appearance?: {
			/** Color mode configuration */
			color?: {
				/** Active color mode */
				mode?: 'chatbox' | 'auto' | 'light' | 'dark';
				/** Whether visitors can change the color mode */
				mode_changeable?: boolean;
			};
			/** Logos of the helpdesk */
			logos?: {
				/** Favicon URL (can be blank) */
				favicon?: string | null;
				/** Header logo URL (can be blank) */
				header?: string | null;
				/** Footer logo URL (can be blank) */
				footer?: string | null;
			};
			/** Banner image URL (can be blank) */
			banner?: string | null;
		};
		/** Localization configuration of the helpdesk */
		localization?: {
			/** Default locale used to write helpdesk content */
			writing_locale?: string;
			/** Whether helpdesk content is translated automatically */
			translated_automatic?: boolean;
			/** Whether translated locales are read-only */
			translated_locales_readonly?: boolean;
		};
		/** Visibility configuration for helpdesk content sections */
		section?: {
			/** Articles section visibility */
			articles?: 'automatic' | 'enabled' | 'disabled' | 'hidden';
			/** Guides section visibility */
			guides?: 'automatic' | 'enabled' | 'disabled' | 'hidden';
			/** References section visibility */
			references?: 'automatic' | 'enabled' | 'disabled' | 'hidden';
			/** News section visibility */
			news?: 'automatic' | 'enabled' | 'disabled' | 'hidden';
		};
		/** Behavior configuration of the helpdesk */
		behavior?: {
			/** Whether to show frequently read articles on homepage or not */
			frequently_read?: boolean;
			/** Whether to show category images on homepage or not */
			show_category_images?: boolean;
			/** Whether to show chatbox on helpdesk or not */
			show_chatbox?: boolean;
			/** Whether to ask for user feedback at the end of articles or not */
			ask_feedback?: boolean;
			/** Whether to serve helpdesk content as Markdown */
			serve_markdown?: boolean;
			/** Whether to show an AI answer copy button */
			agent_copy_button?: boolean;
			/** Whether to show a table of contents on content pages */
			table_of_contents?: boolean;
			/** Whether to show a locale picker in header or not */
			locale_picker?: boolean;
			/** Whether to show a link to Crisp in the footer of the helpdesk or not */
			refer_link?: boolean;
			/** Whether to forbid search engine indexing of all helpdesk pages */
			forbid_indexing?: boolean;
			/** Whether to show status banner, when status page reports as dead (if Status Page plugin is used) */
			status_health_dead?: boolean;
		};
		/** Helpdesk service configuration */
		service?: {
			/** Whether to enable the MCP server */
			mcp_server?: boolean;
		};
		/** Include configuration for the helpdesk */
		include?: {
			/** Raw HTML include (if any) */
			html?: string | null;
		};
		/** Access restrictions for the helpdesk */
		access?: {
			/** Access restriction mode */
			restrict_mode?: 'none' | 'password' | 'jwt';
			/** Password requested to access the helpdesk (if any) */
			password?: string | null;
			/** JWT authentication URL to redirect user to (if any) */
			jwt_auth_url?: string | null;
		};
	};
	'helpdesk.treeAlternates.list': {
		/** The website identifier */
		website_id: string;
		/** The source locale code */
		locale: string;
		/** The helpdesk content type */
		type: 'articles' | 'guides' | 'references' | 'news';
		/** The tree path */
		path: string;
	};
	'helpdesk.treeAlternates.update': {
		/** The website identifier */
		website_id: string;
		/** The source locale code */
		locale: string;
		/** The helpdesk content type */
		type: 'articles' | 'guides' | 'references' | 'news';
		/** The source tree path */
		path: string;
		/** Target tree path for this locale (or null to remove the alternate link) */
		'<locale>'?: string | null;
		fr?: string;
	};
	'helpdesk.treeContent.get': {
		/** The website identifier */
		website_id: string;
		/** The locale code */
		locale: string;
		/** The helpdesk content type */
		type: 'articles' | 'guides' | 'references' | 'news';
		/** The tree file path */
		path: string;
	};
	'helpdesk.treeContent.replace': {
		/** The website identifier */
		website_id: string;
		/** The locale code */
		locale: string;
		/** The helpdesk content type */
		type: 'articles' | 'guides' | 'references' | 'news';
		/** The tree file path */
		path: string;
		/** Content file body */
		content: string;
	};
	'helpdesk.treeList.list': {
		/** The website identifier */
		website_id: string;
		/** The locale code */
		locale: string;
		/** The helpdesk content type */
		type: 'articles' | 'guides' | 'references' | 'news';
		/** The page number (paging in content tree entries) */
		page_number: number;
		/** Tree subdirectory path to list (defaults to / ) */
		sub_path?: string;
		/** Title text to search for */
		search_title?: string;
		/** Filter entries by status */
		search_filter_status?: 'visible' | 'hidden' | 'draft' | 'featured';
		/** When to start relative to entry update date (date, ISO 8601) */
		filter_date_start?: string;
		/** When to end relative to entry update date (date, ISO 8601) */
		filter_date_end?: string;
	};
	'helpdesk.treeMetadata.get': {
		/** The website identifier */
		website_id: string;
		/** The locale code */
		locale: string;
		/** The helpdesk content type */
		type: 'articles' | 'guides' | 'references' | 'news';
		/** The tree path */
		path: string;
	};
	'helpdesk.treeMetadata.update': {
		/** The website identifier */
		website_id: string;
		/** The locale code */
		locale: string;
		/** The helpdesk content type */
		type: 'articles' | 'guides' | 'references' | 'news';
		/** The tree path */
		path: string;
		/** Metadata format */
		format: 'articles' | 'categories' | 'sections';
		/** Content title */
		title?: string;
		/** Content description */
		description?: string;
		/** Content state (if supported for format) */
		state?: {
			/** Whether content is published (if articles ) */
			published?: boolean;
			/** Whether content is hidden (if articles ) */
			hidden?: boolean;
			/** Whether content is featured (if articles ) */
			featured?: boolean;
		};
		/** Content author (if articles ) */
		author?: {
			/** User identifier of the author */
			user_id?: string;
		};
		/** Color for content (if categories ) */
		color?: string;
		/** Content image URL (if categories ) */
		image?: string;
	};
	'helpdesk.treePage.get': {
		/** The website identifier */
		website_id: string;
		/** The locale code */
		locale: string;
		/** The helpdesk content type */
		type: 'articles' | 'guides' | 'references' | 'news';
		/** The tree file path */
		path: string;
	};
	'helpdesk.treePath.create': {
		/** The website identifier */
		website_id: string;
		/** The locale code */
		locale: string;
		/** The helpdesk content type */
		type: 'articles' | 'guides' | 'references' | 'news';
		/** The tree path */
		path: string;
	};
	'helpdesk.treePath.delete': {
		/** The website identifier */
		website_id: string;
		/** The locale code */
		locale: string;
		/** The helpdesk content type */
		type: 'articles' | 'guides' | 'references' | 'news';
		/** The tree path */
		path: string;
	};
	'helpdesk.treePath.get': {
		/** The website identifier */
		website_id: string;
		/** The locale code */
		locale: string;
		/** The helpdesk content type */
		type: 'articles' | 'guides' | 'references' | 'news';
		/** The tree path */
		path: string;
	};
	'helpdesk.treePath.update': {
		/** The website identifier */
		website_id: string;
		/** The locale code */
		locale: string;
		/** The helpdesk content type */
		type: 'articles' | 'guides' | 'references' | 'news';
		/** The tree path */
		path: string;
		/** Requested path operation */
		action: 'move' | 'order';
		/** Destination path for move action */
		destination?: {
			/** Destination tree path */
			to: string;
		};
		/** Display position for order action (set -1 to unset the position) */
		position?: number;
	};
	'inbox.check': {
		/** The website identifier */
		website_id: string;
		/** The inbox identifier */
		inbox_id: string;
	};
	'inbox.get': {
		/** The website identifier */
		website_id: string;
		/** The inbox identifier */
		inbox_id: string;
	};
	'inboxes.list.list': {
		/** The website identifier */
		website_id: string;
		/** The page number (paging in inbox list) */
		page_number: number;
	};
	'operator.get': {
		/** The website identifier */
		website_id: string;
		/** The user identifier for operator */
		user_id: string;
	};
	'operators.active.list': {
		/** The website identifier */
		website_id: string;
	};
	'operators.email.create': {
		/** The website identifier */
		website_id: string;
		/** Recipient type */
		recipient: 'all' | 'owners' | 'members' | 'user';
		/** Recipient user identifier (if recipient is user ) */
		user_id?: string;
		/** Email subject */
		subject: string;
		/** Email message body */
		message: string;
		/** Target button */
		target?: {
			/** Target button label */
			label: string;
			/** Target button URL */
			url: string;
		};
	};
	'operators.list.list': {
		/** The website identifier */
		website_id: string;
	};
	'people.check': {
		/** The website identifier */
		website_id: string;
		/** The people identifier (also allowed: people email) */
		people_id: string;
	};
	'people.conversationsList.list': {
		/** The website identifier */
		website_id: string;
		/** The people identifier (also allowed: people email) */
		people_id: string;
		/** The page number (paging in conversation list) */
		page_number: number;
		/** Whether to return only conversations with unread messages ( 1 or 0 , defaults to 0 ) */
		filter_unread?: string;
		/** Whether to return only conversations that are resolved ( 1 or 0 , defaults to 0 ) */
		filter_resolved?: string;
		/** Whether to return only conversations that are not resolved ( 1 or 0 , defaults to 0 ) */
		filter_not_resolved?: string;
	};
	'people.create': {
		/** The website identifier */
		website_id: string;
		/** Email for people profile */
		email: string;
		/** Personal information */
		person: {
			/** Nickname for user (includes first name and last name) */
			nickname: string;
			/** Avatar for user */
			avatar?: string;
			/** Gender for user */
			gender?: 'male' | 'female';
			/** Phone number for user */
			phone?: string;
			/** Address for user */
			address?: string;
			/** Description for user */
			description?: string;
			/** Website of user */
			website?: string;
			/** Timezone offset of user (UTC) */
			timezone?: number;
			/** Online profiles for user */
			profiles?: Array<{
				/** Profile type (eg: facebook , twitter ) */
				type: string;
				/** User handle on online platform */
				handle?: string;
				/** URL for the profile */
				url: string;
			}>;
			/** Employment information for user */
			employment?: {
				/** Company name */
				name: string;
				/** Company domain name */
				domain?: string;
				/** User title in company */
				title?: string;
				/** User role in company */
				role?: string;
				/** User seniority in company */
				seniority?: string;
			};
			/** Geolocation information for user */
			geolocation?: {
				/** Country code (can be blank) */
				country?: string;
				/** Region code (can be blank) */
				region?: string;
				/** City name (can be blank) */
				city?: string;
				/** Location coordinates */
				coordinates?: {
					/** Latitude coordinate */
					latitude: number;
					/** Longitude coordinate */
					longitude: number;
				};
			};
			/** Locales supported by user (ISO 639-1) */
			locales?: Array<string>;
		};
		/** Company information */
		company?: {
			/** Company name */
			name: string;
			/** Company legal name */
			legal_name?: string;
			/** Company domain name */
			domain?: string;
			/** Company website URL */
			url?: string;
			/** Company description */
			description?: string;
			/** Company timezone offset (UTC) */
			timezone?: number;
			/** Company phone numbers */
			phones?: Array<string>;
			/** Company email addresses */
			emails?: Array<string>;
			/** Company location */
			geolocation?: {
				/** Country code (can be blank) */
				country?: string;
				/** Region code (can be blank) */
				region?: string;
				/** City name (can be blank) */
				city?: string;
				/** Location coordinates */
				coordinates?: {
					/** Latitude coordinate */
					latitude: number;
					/** Longitude coordinate */
					longitude: number;
				};
			};
			/** Metrics for company */
			metrics?: {
				/** Number of employees */
				employees?: number;
				/** Market capitalization */
				market_cap?: number;
				/** Money raised */
				raised?: number;
				/** Annual Recurring Revenue */
				arr?: number;
			};
			/** Tags for company */
			tags?: Array<string>;
		};
		/** Segments attributed to people profile */
		segments?: Array<string>;
		/** Private notepad on people profile */
		notepad?: string;
		/** Timestamp at which the user was last active */
		active?: number;
		/** Timestamp at which the people profile was created (Unix epoch, in milliseconds, defaults to now) */
		created_at?: number;
	};
	'people.data.get': {
		/** The website identifier */
		website_id: string;
		/** The people identifier (also allowed: people email) */
		people_id: string;
	};
	'people.data.replace': {
		/** The website identifier */
		website_id: string;
		/** The people identifier (also allowed: people email) */
		people_id: string;
		/** People data */
		data?: {
			type?: string;
			signup?: string;
		};
	};
	'people.data.update': {
		/** The website identifier */
		website_id: string;
		/** The people identifier (also allowed: people email) */
		people_id: string;
		/** People data */
		data?: {
			signup?: string;
		};
	};
	'people.delete': {
		/** The website identifier */
		website_id: string;
		/** The people identifier (also allowed: people email) */
		people_id: string;
	};
	'people.events.create': {
		/** The website identifier */
		website_id: string;
		/** The people identifier (also allowed: people email) */
		people_id: string;
		/** Text for event */
		text: string;
		/** Data for event (if any) */
		data?: {
			price?: number;
			currency?: string;
		};
		/** Color for event (if any) */
		color?:
			| 'red'
			| 'orange'
			| 'yellow'
			| 'green'
			| 'blue'
			| 'purple'
			| 'pink'
			| 'brown'
			| 'grey'
			| 'black';
	};
	'people.eventsList.list': {
		/** The website identifier */
		website_id: string;
		/** The people identifier (also allowed: people email) */
		people_id: string;
		/** The page number (paging in event list) */
		page_number: number;
	};
	'people.get': {
		/** The website identifier */
		website_id: string;
		/** The people identifier (also allowed: people email) */
		people_id: string;
	};
	'people.list': {
		/** The website identifier */
		website_id: string;
		/** Page number for people paging */
		page_number: number;
		/** Page size for people paging (between 20 and 50 , defaults to 20 ) */
		per_page?: number;
		/** Sort on field (based on available search field names, eg. nickname and more) */
		sort_field?: string;
		/** Sort order ( ascending or descending ) */
		sort_order?: string;
		/** Search operator ( or or and respectful to boolean algebra, defaults to and if not set) */
		search_operator?: string;
		/** Search filter (object filter mapped as string) */
		search_filter?: string;
		/** Search text (text for a quick search) */
		search_text?: string;
		/** When to start relative to profile creation date (date, ISO 8601) */
		filter_date_start?: string;
		/** When to end relative to profile creation date (date, ISO 8601) */
		filter_date_end?: string;
	};
	'people.replace': {
		/** The website identifier */
		website_id: string;
		/** The people identifier (also allowed: people email) */
		people_id: string;
		/** Email for people profile */
		email: string;
		/** Personal information */
		person: {
			/** Nickname for user (includes first name and last name) */
			nickname: string;
			/** Avatar for user */
			avatar?: string;
			/** Gender for user */
			gender?: 'male' | 'female';
			/** Phone number for user */
			phone?: string;
			/** Address for user */
			address?: string;
			/** Description for user */
			description?: string;
			/** Website of user */
			website?: string;
			/** Timezone offset of user (UTC) */
			timezone?: number;
			/** Online profiles for user */
			profiles?: Array<{
				/** Profile type (eg: facebook , twitter ) */
				type: string;
				/** User handle on online platform */
				handle?: string;
				/** URL for the profile */
				url: string;
			}>;
			/** Employment information for user */
			employment?: {
				/** Company name */
				name: string;
				/** Company domain name */
				domain?: string;
				/** User title in company */
				title?: string;
				/** User role in company */
				role?: string;
				/** User seniority in company */
				seniority?: string;
			};
			/** Geolocation information for user */
			geolocation?: {
				/** Country code (can be blank) */
				country?: string;
				/** Region code (can be blank) */
				region?: string;
				/** City name (can be blank) */
				city?: string;
				/** Location coordinates */
				coordinates?: {
					/** Latitude coordinate */
					latitude: number;
					/** Longitude coordinate */
					longitude: number;
				};
			};
			/** Locales supported by user (ISO 639-1) */
			locales?: Array<string>;
		};
		/** Company information */
		company?: {
			/** Company name */
			name: string;
			/** Company legal name */
			legal_name?: string;
			/** Company domain name */
			domain?: string;
			/** Company website URL */
			url?: string;
			/** Company description */
			description?: string;
			/** Company timezone offset (UTC) */
			timezone?: number;
			/** Company phone numbers */
			phones?: Array<string>;
			/** Company email addresses */
			emails?: Array<string>;
			/** Company location */
			geolocation?: {
				/** Country code (can be blank) */
				country?: string;
				/** Region code (can be blank) */
				region?: string;
				/** City name (can be blank) */
				city?: string;
				/** Location coordinates */
				coordinates?: {
					/** Latitude coordinate */
					latitude: number;
					/** Longitude coordinate */
					longitude: number;
				};
			};
			/** Metrics for company */
			metrics?: {
				/** Number of employees */
				employees?: number;
				/** Market capitalization */
				market_cap?: number;
				/** Money raised */
				raised?: number;
				/** Annual Recurring Revenue */
				arr?: number;
			};
			/** Tags for company */
			tags?: Array<string>;
		};
		/** Segments attributed to people profile */
		segments?: Array<string>;
		/** Private notepad on people profile */
		notepad?: string;
		/** Timestamp at which the user was last active */
		active?: number;
		/** Timestamp at which the people profile was created (Unix epoch, in milliseconds) */
		created_at?: number;
	};
	'people.stats.get': {
		/** The website identifier */
		website_id: string;
	};
	'people.subscription.get': {
		/** The website identifier */
		website_id: string;
		/** The people identifier (also allowed: people email) */
		people_id: string;
	};
	'people.subscription.update': {
		/** The website identifier */
		website_id: string;
		/** The people identifier (also allowed: people email) */
		people_id: string;
		/** Whether to subscribe to emails or not */
		email: boolean;
	};
	'people.suggestData.delete': {
		/** The website identifier */
		website_id: string;
		/** Data key to be deleted from suggestions */
		key: string;
	};
	'people.suggestData.list': {
		/** The website identifier */
		website_id: string;
		/** The page number (paging in data list) */
		page_number: number;
	};
	'people.suggestEvent.delete': {
		/** The website identifier */
		website_id: string;
		/** Event text to be deleted from suggestions */
		text: string;
	};
	'people.suggestEvents.list': {
		/** The website identifier */
		website_id: string;
		/** The page number (paging in event list) */
		page_number: number;
	};
	'people.suggestSegment.delete': {
		/** The website identifier */
		website_id: string;
		/** Segment to be deleted from suggestions */
		segment: string;
	};
	'people.suggestSegments.list': {
		/** The website identifier */
		website_id: string;
		/** The page number (paging in segment list) */
		page_number: number;
	};
	'people.update': {
		/** The website identifier */
		website_id: string;
		/** The people identifier (also allowed: people email) */
		people_id: string;
		/** Email for people profile */
		email?: string;
		/** Personal information */
		person?: {
			/** Nickname for user (includes first name and last name) */
			nickname?: string;
			/** Avatar for user */
			avatar?: string;
			/** Gender for user */
			gender?: 'male' | 'female';
			/** Phone number for user */
			phone?: string;
			/** Address for user */
			address?: string;
			/** Description for user */
			description?: string;
			/** Website of user */
			website?: string;
			/** Timezone offset of user (UTC) */
			timezone?: number;
			/** Online profiles for user */
			profiles?: Array<{
				/** Profile type (eg: facebook , twitter ) */
				type?: string;
				/** User handle on online platform */
				handle?: string;
				/** URL for the profile */
				url?: string;
			}>;
			/** Employment information for user */
			employment?: {
				/** Company name */
				name?: string;
				/** Company domain name */
				domain?: string;
				/** User title in company */
				title?: string;
				/** User role in company */
				role?: string;
				/** User seniority in company */
				seniority?: string;
			};
			/** Geolocation information for user */
			geolocation?: {
				/** Country code (can be blank) */
				country?: string;
				/** Region code (can be blank) */
				region?: string;
				/** City name (can be blank) */
				city?: string;
				/** Location coordinates */
				coordinates?: {
					/** Latitude coordinate */
					latitude?: number;
					/** Longitude coordinate */
					longitude?: number;
				};
			};
			/** Locales supported by user (ISO 639-1) */
			locales?: Array<string>;
		};
		/** Company information */
		company?: {
			/** Company name */
			name?: string;
			/** Company legal name */
			legal_name?: string;
			/** Company domain name */
			domain?: string;
			/** Company website URL */
			url?: string;
			/** Company description */
			description?: string;
			/** Company timezone offset (UTC) */
			timezone?: number;
			/** Company phone numbers */
			phones?: Array<string>;
			/** Company email addresses */
			emails?: Array<string>;
			/** Company location */
			geolocation?: {
				/** Country code (can be blank) */
				country?: string;
				/** Region code (can be blank) */
				region?: string;
				/** City name (can be blank) */
				city?: string;
				/** Location coordinates */
				coordinates?: {
					/** Latitude coordinate */
					latitude?: number;
					/** Longitude coordinate */
					longitude?: number;
				};
			};
			/** Metrics for company */
			metrics?: {
				/** Number of employees */
				employees?: number;
				/** Market capitalization */
				market_cap?: number;
				/** Money raised */
				raised?: number;
				/** Annual Recurring Revenue */
				arr?: number;
			};
			/** Tags for company */
			tags?: Array<string>;
		};
		/** Segments attributed to people profile */
		segments?: Array<string>;
		/** Private notepad on people profile */
		notepad?: string;
		/** Timestamp at which the user was last active */
		active?: number;
		/** Timestamp at which the people profile was created (Unix epoch, in milliseconds) */
		created_at?: number;
	};
	'plans.subscription.get': {
		/** The website identifier */
		website_id: string;
	};
	'plugin.connectAccount.get': Record<string, never>;
	'plugin.connectEndpoints.get': Record<string, never>;
	'plugin.connectSession.check': Record<string, never>;
	'plugin.connectWebsitesAll.list': {
		/** The page number (paging if many websites) */
		page_number: number;
		/** Restrict to configured plugins only ( 1 or 0 ) */
		filter_configured?: string;
		/** Whether to include the plan subscription in the listed websites ( 1 or 0 , defaults to 0 ) */
		include_plan?: string;
	};
	'plugin.connectWebsitesSince.list': {
		/** Date since when to proceed a differential response (ISO 8601) */
		date_since: string;
		/** Restrict to configured plugins only ( 1 or 0 ) */
		filter_configured?: string;
		/** Whether to include the plan subscription in the listed websites ( 1 or 0 , defaults to 0 ) */
		include_plan?: string;
	};
	'plugins.subscription.get': {
		/** The website identifier */
		website_id: string;
		/** The plugin identifier */
		plugin_id: string;
	};
	'plugins.subscriptionSettings.get': {
		/** The website identifier */
		website_id: string;
		/** The plugin identifier */
		plugin_id: string;
	};
	'plugins.subscriptionSettings.replace': {
		/** The website identifier */
		website_id: string;
		/** The plugin identifier */
		plugin_id: string;
		color?: {
			chatbox?: {
				'25'?: string;
			};
		};
	};
	'plugins.subscriptionSettings.update': {
		/** The website identifier */
		website_id: string;
		/** The plugin identifier */
		plugin_id: string;
		color?: {
			chatbox?: {
				'25'?: string;
			};
		};
	};
	'settings.get': {
		/** The website identifier */
		website_id: string;
	};
	'settings.update': {
		/** The website identifier */
		website_id: string;
		/** Website name */
		name?: string;
		/** Website domain */
		domain?: string;
		/** Alternate website domains (can be blank) */
		domain_alternates?: Array<string>;
		/** Website custom logo image URL (can be blank) */
		logo?: string;
		/** Website auditing settings */
		audit?: {
			/** Whether audit log is enabled or not */
			log?: boolean;
		};
		/** Website contact information */
		contact?: {
			/** Contact email (can be blank) */
			email?: string;
			/** Contact phone number (can be blank) */
			phone?: string;
			/** Contact handle on Messenger (can be blank) */
			messenger?: string;
			/** Contact handle on Telegram (can be blank) */
			telegram?: string;
			/** Contact handle on Twitter (can be blank) */
			twitter?: string;
			/** Contact number on WhatsApp (can be blank) */
			whatsapp?: string;
			/** Contact handle on Instagram (can be blank) */
			instagram?: string;
		};
		/** Inbox settings */
		inbox?: {
			/** Whether to prevent non-owner operators to remove data or not */
			lock_removal?: boolean;
			/** Whether to force operators to use Two Factor Authentication or not */
			force_operator_token?: boolean;
			/** Whether to show link previews in messages or not (hides them in the chatbox, and stops previewing links in new messages) */
			link_previews?: boolean;
			/** Which locale to use as default for inbox resources, such as sent emails (when the target user locale is not known, can be blank if none, ISO 639-1) */
			locale?: string;
		};
		/** Emails settings */
		emails?: {
			/** Whether to ask users to rate support or not */
			rating?: boolean;
			/** Whether to notify users of transcript records for conversation or not */
			transcript?: boolean;
			/** Whether to track email open and click events or not */
			trackers?: boolean;
			/** Whether to enable the junk filter or not */
			junk_filter?: boolean;
		};
		/** Chatbox settings */
		chatbox?: {
			/** Which tile to use for messages view background in chatbox (set to blank value for none) */
			tile?:
				| 'default'
				| 'shapes'
				| '4-point-stars'
				| 'anchors-away'
				| 'autumn'
				| 'aztec'
				| 'bamboo'
				| 'bank-note'
				| 'bathroom-floor'
				| 'bevel-circle'
				| 'boxes'
				| 'brick-wall'
				| 'bubbles'
				| 'cage'
				| 'charlie-brown'
				| 'church-on-sunday'
				| 'circles-and-squares'
				| 'circuit-board'
				| 'connections'
				| 'cork-screw'
				| 'current'
				| 'curtain'
				| 'death-star'
				| 'diagonal-lines'
				| 'diagonal-stripes'
				| 'dominos'
				| 'endless-clouds'
				| 'eyes'
				| 'falling-triangles'
				| 'fancy-rectangles'
				| 'flipped-diamonds'
				| 'floating-cogs'
				| 'floor-tile'
				| 'glamorous'
				| 'graph-paper'
				| 'groovy'
				| 'happy-intersection'
				| 'heavy-rain'
				| 'hexagons'
				| 'hideout'
				| 'houndstooth'
				| 'i-like-food'
				| 'intersecting-circles'
				| 'kiwi'
				| 'leaf'
				| 'line-in-motion'
				| 'lips'
				| 'lisbon'
				| 'melt'
				| 'moroccan'
				| 'morphing-diamonds'
				| 'overlapping-circles'
				| 'overlapping-diamonds'
				| 'overlapping-hexagons'
				| 'parkay-floor'
				| 'piano-man'
				| 'pie-factory'
				| 'pixel-dots'
				| 'plus'
				| 'polka-dots'
				| 'rails'
				| 'rain'
				| 'random-shapes'
				| 'rounded-plus-connected'
				| 'signal'
				| 'skulls'
				| 'slanted-stars'
				| 'squares-in-squares'
				| 'squares'
				| 'stamp-collection'
				| 'steel-beams'
				| 'stripes'
				| 'temple'
				| 'tic-tac-toe'
				| 'tiny-checkers'
				| 'volcano-lamp'
				| 'wallpaper'
				| 'wiggle'
				| 'x-equals'
				| 'yyy'
				| 'zig-zag';
			/** Whether to enable multi-conversation mode (allowing users to create multiple conversations) */
			conversations?: boolean;
			/** Whether to suggest visitors to start a new conversation, or to continue the current one, when their conversation gets resolved (requires conversations ) */
			conversations_nudge?: boolean;
			/** Whether resolving a conversation also locks it, so that visitors have to start a new conversation from the chatbox (the chatbox still offers this if conversations is disabled) */
			conversations_lock?: 'disabled' | 'resolve_and_lock' | 'resolve_or_lock';
			/** Delay in seconds before a conversation gets locked, once locking was requested ( 0 to lock right away, up to 86400 ) */
			conversations_lock_delay?: number;
			/** Whether to suggest user to play a wait game or not (if operators do not reply fast enough) */
			wait_game?: boolean;
			/** Whether to show website logo in chatbox button or not */
			website_logo?: boolean;
			/** Whether to show last operator face in chatbox button or not */
			last_operator_face?: boolean;
			/** Whether to show ongoing operator face in chatbox button or not */
			ongoing_operator_face?: boolean;
			/** How to show operator avatars beside messages in chatbox */
			operator_avatar?: 'show' | 'hide' | 'website';
			/** Which operator avatars to show in chatbox header */
			header_avatars?: 'active' | 'online' | 'website' | 'selected';
			'header_operators (array[string], optional) - Operator user identifiers to show in chatbox header, in order (used when `header_avatars` is `selected`, up to 5)'?: string;
			/** Whether to show activity metrics in chatbox or not */
			activity_metrics?: boolean;
			/** Whether to enable operator privacy options or not */
			operator_privacy?: boolean;
			/** Whether to enable visitor privacy options or not (Total Privacy™ mode) */
			visitor_privacy?: boolean;
			/** Whether to show availability tooltip or not */
			availability_tooltip?: boolean;
			/** Whether to show online or away status in chatbox or not */
			availability_status?: boolean;
			/** Whether to place website support in vacation or not (this hides the chatbox) */
			hide_vacation?: boolean;
			/** Whether to hide chatbox on away or not */
			hide_on_away?: boolean;
			/** Whether to hide chatbox on mobile devices or not */
			hide_on_mobile?: boolean;
			/** Whether reverse chatbox position or not */
			position_reverse?: boolean;
			/** Whether to ask for visitor email or not */
			email_visitors?: boolean;
			/** Whether to ask for visitor phone or not */
			phone_visitors?: boolean;
			/** Whether to force visitor to identify or not (requires at least email or phone ask enabled) */
			force_identify?: boolean;
			/** Whether to show the option to continue by email in chatbox or not */
			email_channel?: boolean;
			/** Whether to disable privacy filters and ignore user choices (eg. user Do Not Track value) */
			ignore_privacy?: boolean;
			/** Whether to show visitor compose preview or not (MagicType from visitor) */
			visitor_compose?: boolean;
			/** Whether to show the file upload control in chatbox */
			file_transfer?: boolean;
			/** Whether to show the audio recording control in chatbox */
			audio_record?: boolean;
			/** Which anti-bot guard level to use for the chatbox */
			guard_level?: 'default' | 'low' | 'medium' | 'high' | 'extreme';
			/** Which section to show by default when opening the chatbox */
			mode_initial?: 'home' | 'chat' | 'helpdesk';
			/** Whether to show the chatbox home section */
			home?: boolean;
			/** Whether to show a button to search in all support resources via Crisp Overlay */
			overlay_search?: boolean;
			/** Whether to restrict the chatbox to show search via Crisp Overlay before the user can contact support */
			overlay_mode?: boolean;
			/** Whether to show a link to helpdesk in chatbox (if helpdesk is configured) */
			helpdesk_link?: boolean;
			/** Whether to restrict the chatbox to show the helpdesk view only, and disable chat (if helpdesk is configured) */
			helpdesk_only?: boolean;
			/** Helpdesk navigation mode in the chatbox (can be a deep navigation showing categories, then sections, then articles; or only frequently-read articles) */
			helpdesk_navigate?: 'deep' | 'frequent';
			/** Whether to show status banner, when status page reports as dead (if Status Page plugin is used) */
			status_health_dead?: boolean;
			/** Whether to check website domain before creating sessions or not */
			check_domain?: boolean;
			/** Which color theme to use */
			color_theme?:
				| 'default'
				| 'amber'
				| 'black'
				| 'blue'
				| 'blue_grey'
				| 'light_blue'
				| 'brown'
				| 'cyan'
				| 'green'
				| 'light_green'
				| 'grey'
				| 'indigo'
				| 'orange'
				| 'deep_orange'
				| 'pink'
				| 'purple'
				| 'deep_purple'
				| 'red'
				| 'teal';
			/** Which color mode to use */
			color_mode?: 'light' | 'dark' | 'auto';
			/** Which layout theme to use */
			layout_theme?: 'default' | 'colorized';
			/** Which text theme to use */
			text_theme?: 'default' | '1' | '2' | '3' | '4';
			/** Which welcome message to display on chatbox open */
			welcome_message?: 'default' | '1' | '2' | '3' | '4' | '5';
			/** Which locale to enforce (can be blank for auto-detect, ISO 639-1) */
			locale?: string;
			/** Allowed pages (chatbox is visible only for those page URLs) */
			allowed_pages?: Array<string>;
			/** Blocked pages (chatbox is hidden for those page URLs) */
			blocked_pages?: Array<string>;
			/** Blocked countries (chatbox is hidden for those countries) */
			blocked_countries?: Array<string>;
			/** Blocked locales (chatbox is hidden for those locales, ISO 639-1) */
			blocked_locales?: Array<string>;
			/** Blocked IP addresses (chatbox is hidden for those IPs: IPv4 or IPv6, CIDR) */
			blocked_ips?: Array<string>;
			header_operators?: Array<CrispJsonValue>;
		};
	};
	'team.check': {
		/** The website identifier */
		website_id: string;
		/** The team identifier */
		team_id: string;
	};
	'team.get': {
		/** The website identifier */
		website_id: string;
		/** The team identifier */
		team_id: string;
	};
	'teams.list.list': {
		/** The website identifier */
		website_id: string;
		/** Page number for teams paging */
		page_number: number;
	};
	'verify.key.create': {
		/** The website identifier */
		website_id: string;
	};
	'verify.key.get': {
		/** The website identifier */
		website_id: string;
	};
	'verify.settings.get': {
		/** The website identifier */
		website_id: string;
	};
	'verify.settings.update': {
		/** The website identifier */
		website_id: string;
		/** Whether user verification is enabled or not */
		enabled: boolean;
	};
	'visitors.count.get': {
		/** The website identifier */
		website_id: string;
	};
	'visitors.list.list': {
		/** The website identifier */
		website_id: string;
		/** Page number for visitors paging */
		page_number: number;
	};
	'visitors.map.get': {
		/** The website identifier */
		website_id: string;
		/** Area center point latitude */
		center_latitude?: string;
		/** Area center point longitude */
		center_longitude?: string;
		/** Area radius (in kilometers) */
		center_radius?: string;
	};
	'visitors.token.get': {
		/** The website identifier */
		website_id: string;
		/** The token identifier */
		token_id: string;
	};
	'website.check': {
		/** The website domain to check against */
		domain: string;
	};
	'website.get': {
		/** The website identifier */
		website_id: string;
	};
};

export type CrispOperationOutputs = {
	'analytics.generate.create': {
		error?: boolean | null;
		reason?: string | null;
		data?: Array<{
			period?: string | null;
			split_by?: string | null;
			value?: number | null;
		}> | null;
	};
	'audit.log.create': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'availability.operators.list': {
		error?: boolean | null;
		reason?: string | null;
		/** User identifier */
		data?: Array<{
			/** User identifier */
			user_id?: string | null;
			/** Availability type */
			type?: string | null;
			/** Seconds for which the availability is valid */
			time?: {
				/** Seconds for which the availability is valid */
				for?: number | null;
				/** Timestamp since when the availability has been updated */
				since?: number | null;
			} | null;
		}> | null;
	};
	'availability.status.get': {
		error?: boolean | null;
		reason?: string | null;
		/** Availability status */
		data?: {
			/** Availability status */
			status?: string | null;
			/** Timestamp since when the availability has been updated */
			since?: number | null;
		} | null;
	};
	'bucket.urlGenerate.create': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'campaigns.template.check': {
		/** Crisp accepted the call; it answered with no body. */
		success: true;
	};
	'campaigns.template.create': {
		error?: boolean | null;
		reason?: string | null;
		data?: {
			template_id?: string | null;
		} | null;
	};
	'campaigns.template.delete': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'campaigns.template.get': {
		error?: boolean | null;
		reason?: string | null;
		/** Template identifier */
		data?: {
			/** Template identifier */
			template_id?: string | null;
			/** Template type */
			type?: string | null;
			/** Template name */
			name?: string | null;
			/** Template format */
			format?: string | null;
			/** Template content */
			content?: string | null;
			/** Template creation timestamp */
			created_at?: number | null;
			/** Template update timestamp */
			updated_at?: number | null;
		} | null;
	};
	'campaigns.template.replace': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'campaigns.template.update': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'campaigns.templates.list': {
		error?: boolean | null;
		reason?: string | null;
		/** Template identifier */
		data?: Array<{
			/** Template identifier */
			template_id?: string | null;
			/** Template type */
			type?: string | null;
			/** Template name */
			name?: string | null;
			/** Template format */
			format?: string | null;
			/** Template creation timestamp */
			created_at?: number | null;
			/** Template update timestamp */
			updated_at?: number | null;
		}> | null;
	};
	'connect.endpoints.get': {
		error?: boolean | null;
		reason?: string | null;
		/** Socket endpoints */
		data?: {
			/** Socket endpoints */
			socket?: {
				/** RTM API WebSocket endpoint URL */
				app?: string | null;
				/** Stream API WebSocket endpoint URL */
				stream?: string | null;
			} | null;
			/** Rescue endpoints */
			rescue?: {
				/** Rescue socket endpoints */
				socket?: {
					/** RTM API WebSocket rescue endpoint URL */
					app?: string | null;
					/** Stream API WebSocket rescue endpoint URL */
					stream?: string | null;
				} | null;
			} | null;
		} | null;
	};
	'conversations.block.get': {
		error?: boolean | null;
		reason?: string | null;
		/** Block state */
		data?: {
			/** Block state */
			blocked?: boolean | null;
		} | null;
	};
	'conversations.block.update': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'conversations.browsing.create': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'conversations.browsing.list': {
		error?: boolean | null;
		reason?: string | null;
		/** Browsing session identifier */
		data?: Array<{
			/** Browsing session identifier */
			browsing_id?: string | null;
			/** Browsing token (used to authenticate cross-channel requests, eg. to the HTTP proxy) */
			browsing_token?: string | null;
			/** Useragent for browsing session */
			useragent?: string | null;
		}> | null;
	};
	'conversations.browsing.update': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'conversations.browsingAssist.update': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'conversations.call.create': {
		error?: boolean | null;
		reason?: string | null;
		data?: {
			call_id?: string | null;
		} | null;
	};
	'conversations.call.delete': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'conversations.call.get': {
		error?: boolean | null;
		reason?: string | null;
		/** Call session identifier (if any call ongoing) */
		data?: {
			/** Call session identifier (if any call ongoing) */
			call_id?: string | null;
		} | null;
	};
	'conversations.callSignaling.update': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'conversations.check': {
		/** Crisp accepted the call; it answered with no body. */
		success: true;
	};
	'conversations.compose.update': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'conversations.create': {
		error?: boolean | null;
		reason?: string | null;
		data?: {
			session_id?: string | null;
		} | null;
	};
	'conversations.delete': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'conversations.delivered.update': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'conversations.events.list': {
		error?: boolean | null;
		reason?: string | null;
		/** Text for event */
		data?: Array<{
			/** Text for event */
			text?: string | null;
			/** Data for event (if any) */
			data?: Record<string, CrispJsonValue> | null;
			/** Color for event (if any) */
			color?: string | null;
			/** Timestamp of event (when the event was stacked) */
			timestamp?: number | null;
		}> | null;
	};
	'conversations.feedback.create': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'conversations.files.list': {
		error?: boolean | null;
		reason?: string | null;
		/** File name */
		data?: Array<{
			/** File name */
			name?: string | null;
			/** File MIME type */
			type?: string | null;
			/** File URL */
			url?: string | null;
			/** Unique file message fingerprint (message holding the file, either a file message, or a text or note message with attachments) */
			fingerprint?: number | null;
			/** Timestamp of file message (when the message holding the file was sent) */
			timestamp?: number | null;
		}> | null;
	};
	'conversations.get': {
		error?: boolean | null;
		reason?: string | null;
		/** Session identifier */
		data?: {
			/** Session identifier */
			session_id?: string | null;
			/** Website identifier */
			website_id?: string | null;
			/** Inbox identifier */
			inbox_id?: string | null;
			/** People identifier */
			people_id?: string | null;
			/** Conversation state */
			state?: string | null;
			/** Conversation status (an alias of state; useful for sorting conversations) */
			status?: number | null;
			/** Whether session is verified or not (user email ownership is authenticated) */
			is_verified?: boolean | null;
			/** Whether session is blocked or not (block messages from visitor) */
			is_blocked?: boolean | null;
			/** Whether conversation is locked or not (visitor has to start a new conversation from the chatbox) */
			is_locked?: boolean | null;
			/** When the conversation was resolved (only set if the website uses conversation locks, or nudges visitors to start new conversations) */
			resolved_at?: number | null;
			/** When the conversation is scheduled to get locked (only set if the website delays conversation locks, 0 if no lock is scheduled) */
			locks_at?: number | null;
			/** Visitor availability */
			availability?: string | null;
			/** User activity statistics (eg. moved their mouse if reported from the Crisp chatbox) */
			active?: {
				/** Whether user is considered active right now or not */
				now?: boolean | null;
				/** Timestamp at which the user was last active */
				last?: number | null;
			} | null;
			/** Last message excerpt */
			last_message?: string | null;
			/** Preview of conversation (message from visitor or operator) */
			preview_message?: {
				/** Preview message type */
				type?: string | null;
				/** Preview message sender */
				from?: string | null;
				/** Preview message excerpt */
				excerpt?: string | null;
				/** Preview message fingerprint */
				fingerprint?: number | null;
			} | null;
			/** Topic for conversation (based on messages) */
			topic?: string | null;
			/** Mentioned user / team identifiers */
			mentions?: Array<string> | null;
			/** Verified identities for this conversation */
			verifications?: Array<{
				/** Verified identity */
				identity?: string | null;
				/** Verification method */
				method?: string | null;
				/** Annotation of verified identity (if any) */
				annotation?: string | null;
			}> | null;
			/** External participants for this conversation */
			participants?: Array<{
				/** External participant type */
				type?: string | null;
				/** External participant target (ie. email address, identifier, etc.) */
				target?: string | null;
			}> | null;
			/** Number of scheduled messages from all operators */
			scheduled_messages?: number | null;
			/** Conversation creation timestamp */
			created_at?: number | null;
			/** Conversation update timestamp */
			updated_at?: number | null;
			/** Conversation waiting since timestamp (if any) */
			waiting_since?: number | null;
			/** Compose states */
			compose?: {
				/** Compose state for operator */
				operator?: {
					/** Compose state type */
					type?: string | null;
					/** Message excerpt for compose state */
					excerpt?: string | null;
					/** Timestamp for compose state */
					timestamp?: number | null;
					/** Compose user information */
					user?: {
						/** Compose user identifier */
						user_id?: string | null;
						/** Compose user nickname */
						nickname?: string | null;
						/** Compose user avatar */
						avatar?: string | null;
					} | null;
					/** Whether compose is automated or not (ie. comes from a bot) */
					automated?: boolean | null;
				} | null;
				/** Compose state for visitor */
				visitor?: {
					/** Compose state type */
					type?: string | null;
					/** Message excerpt for compose state */
					excerpt?: string | null;
					/** Timestamp for compose state */
					timestamp?: number | null;
					/** Whether compose is automated or not (ie. comes from a bot) */
					automated?: boolean | null;
				} | null;
			} | null;
			/** Unread messages counters */
			unread?: {
				/** Unread messages counter for operator */
				operator?: number | null;
				/** Unread messages counter for visitor */
				visitor?: number | null;
			} | null;
			/** Assigned operator (if any) */
			assigned?: {
				/** Operator user identifier */
				user_id?: string | null;
			} | null;
			/** Meta-data for conversation */
			meta?: {
				/** Visitor nickname */
				nickname?: string | null;
				/** Visitor email */
				email?: string | null;
				/** Visitor phone */
				phone?: string | null;
				/** Visitor address */
				address?: string | null;
				/** Subject for conversation (if any) */
				subject?: string | null;
				origin?: string | null;
				/** Visitor IP address */
				ip?: string | null;
				/** Connection information (auto-generated based on IP address) */
				connection?: {
					/** ISP name */
					isp?: string | null;
					/** AS number */
					asn?: string | null;
				} | null;
				/** Visitor data */
				data?: Record<string, CrispJsonValue> | null;
				/** Visitor avatar */
				avatar?: string | null;
				/** Device information */
				device?: {
					/** Visitor device capabilities */
					capabilities?: Array<string> | null;
					/** Geolocation information for visitor device */
					geolocation?: {
						/** Country code */
						country?: string | null;
						/** Region code */
						region?: string | null;
						/** City name */
						city?: string | null;
						/** Location coordinates */
						coordinates?: {
							/** Latitude coordinate */
							latitude?: number | null;
							/** Longitude coordinate */
							longitude?: number | null;
						} | null;
					} | null;
					/** Visitor device system information */
					system?: {
						/** Operating system information */
						os?: {
							/** OS version */
							version?: string | null;
							/** OS name */
							name?: string | null;
						} | null;
						/** Rendering engine information */
						engine?: {
							/** Engine version */
							version?: string | null;
							/** Engine name */
							name?: string | null;
						} | null;
						/** Browser information */
						browser?: {
							/** Browser major version (eg: version 8.1 has a major of 8) */
							major?: string | null;
							/** Browser version */
							version?: string | null;
							/** Browser name */
							name?: string | null;
						} | null;
						/** Visitor user agent */
						useragent?: string | null;
					} | null;
					/** Visitor device timezone offset (UTC) */
					timezone?: number | null;
					/** Visitor device locales */
					locales?: Array<string> | null;
				} | null;
				/** Segments attributed to conversation */
				segments?: Array<string> | null;
			} | null;
		} | null;
	};
	'conversations.inbox.update': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'conversations.initiate.create': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'conversations.list': {
		error?: boolean | null;
		reason?: string | null;
		/** Session identifier */
		data?: Array<{
			/** Session identifier */
			session_id?: string | null;
			/** Website identifier */
			website_id?: string | null;
			/** Inbox identifier */
			inbox_id?: string | null;
			/** People identifier */
			people_id?: string | null;
			/** Conversation state */
			state?: string | null;
			/** Conversation status (an alias of state; useful for sorting conversations) */
			status?: number | null;
			/** Whether session is verified or not (user email ownership is authenticated) */
			is_verified?: boolean | null;
			/** Whether session is blocked or not (block messages from visitor) */
			is_blocked?: boolean | null;
			/** Whether conversation is locked or not (visitor has to start a new conversation from the chatbox) */
			is_locked?: boolean | null;
			/** When the conversation was resolved (only set if the website uses conversation locks, or nudges visitors to start new conversations) */
			resolved_at?: number | null;
			/** When the conversation is scheduled to get locked (only set if the website delays conversation locks, 0 if no lock is scheduled) */
			locks_at?: number | null;
			/** Visitor availability */
			availability?: string | null;
			/** User activity statistics (eg. moved their mouse if reported from the Crisp chatbox) */
			active?: {
				/** Whether user is considered active right now or not */
				now?: boolean | null;
				/** Timestamp at which the user was last active */
				last?: number | null;
			} | null;
			/** Last message excerpt (from visitor) */
			last_message?: string | null;
			/** Preview of conversation (message from visitor or operator) */
			preview_message?: {
				/** Preview message type */
				type?: string | null;
				/** Preview message sender */
				from?: string | null;
				/** Preview message excerpt */
				excerpt?: string | null;
				/** Preview message fingerprint */
				fingerprint?: number | null;
			} | null;
			/** Topic for conversation (based on messages) */
			topic?: string | null;
			/** Verified identities for this conversation */
			verifications?: Array<{
				/** Verified identity */
				identity?: string | null;
				/** Verification method */
				method?: string | null;
				/** Annotation of verified identity (if any) */
				annotation?: string | null;
			}> | null;
			/** External participants for this conversation */
			participants?: Array<{
				/** External participant type */
				type?: string | null;
				/** External participant target (ie. email address, identifier, etc.) */
				target?: string | null;
			}> | null;
			/** Mentioned user / team identifiers */
			mentions?: Array<string> | null;
			/** Number of scheduled messages from all operators */
			scheduled_messages?: number | null;
			/** Conversation creation timestamp */
			created_at?: number | null;
			/** Conversation update timestamp */
			updated_at?: number | null;
			/** Conversation waiting since timestamp (if any) */
			waiting_since?: number | null;
			/** Compose states */
			compose?: {
				/** Compose state for operator */
				operator?: {
					/** Compose state type */
					type?: string | null;
					/** Message excerpt for compose state */
					excerpt?: string | null;
					/** Timestamp for compose state */
					timestamp?: number | null;
					/** Compose user information */
					user?: {
						/** Compose user identifier */
						user_id?: string | null;
						/** Compose user nickname */
						nickname?: string | null;
						/** Compose user avatar */
						avatar?: string | null;
					} | null;
					/** Whether compose is automated or not (ie. comes from a bot) */
					automated?: boolean | null;
				} | null;
				/** Compose state for visitor */
				visitor?: {
					/** Compose state type */
					type?: string | null;
					/** Message excerpt for compose state */
					excerpt?: string | null;
					/** Timestamp for compose state */
					timestamp?: number | null;
					/** Whether compose is automated or not (ie. comes from a bot) */
					automated?: boolean | null;
				} | null;
			} | null;
			/** Unread messages counters */
			unread?: {
				/** Unread messages counter for operator */
				operator?: number | null;
				/** Unread messages counter for visitor */
				visitor?: number | null;
			} | null;
			/** Assigned operator (if any) */
			assigned?: {
				/** Operator user identifier */
				user_id?: string | null;
			} | null;
			/** Meta-data for conversation */
			meta?: {
				/** Visitor nickname */
				nickname?: string | null;
				/** Visitor email */
				email?: string | null;
				/** Visitor phone */
				phone?: string | null;
				/** Visitor address */
				address?: string | null;
				/** Subject for conversation (if any) */
				subject?: string | null;
				origin?: string | null;
				/** Visitor IP address */
				ip?: string | null;
				/** Connection information (auto-generated based on IP address) */
				connection?: {
					/** ISP name */
					isp?: string | null;
					/** AS number */
					asn?: string | null;
				} | null;
				/** Visitor data */
				data?: Record<string, CrispJsonValue> | null;
				/** Visitor avatar */
				avatar?: string | null;
				/** Device information */
				device?: {
					/** Visitor device capabilities */
					capabilities?: Array<string> | null;
					/** Geolocation information for visitor device */
					geolocation?: {
						/** Country code */
						country?: string | null;
						/** Region code */
						region?: string | null;
						/** City name */
						city?: string | null;
						/** Location coordinates */
						coordinates?: {
							/** Latitude coordinate */
							latitude?: number | null;
							/** Longitude coordinate */
							longitude?: number | null;
						} | null;
					} | null;
					/** Visitor device system information */
					system?: {
						/** Operating system information */
						os?: {
							/** OS version */
							version?: string | null;
							/** OS name */
							name?: string | null;
						} | null;
						/** Rendering engine information */
						engine?: {
							/** Engine version */
							version?: string | null;
							/** Engine name */
							name?: string | null;
						} | null;
						/** Browser information */
						browser?: {
							/** Browser major version (eg: version 8.1 has a major of 8) */
							major?: string | null;
							/** Browser version */
							version?: string | null;
							/** Browser name */
							name?: string | null;
						} | null;
						/** Visitor user agent */
						useragent?: string | null;
					} | null;
					/** Visitor device timezone offset (UTC) */
					timezone?: number | null;
					/** Visitor device locales */
					locales?: Array<string> | null;
				} | null;
				/** Segments attributed to conversation */
				segments?: Array<string> | null;
			} | null;
		}> | null;
	};
	'conversations.lock.get': {
		error?: boolean | null;
		reason?: string | null;
		/** Lock state */
		data?: {
			/** Lock state */
			locked?: boolean | null;
			/** When the conversation is scheduled to get locked ( 0 if no lock is scheduled) */
			locks_at?: number | null;
		} | null;
	};
	'conversations.lock.update': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'conversations.messages.delete': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'conversations.messages.get': {
		error?: boolean | null;
		reason?: string | null;
		/** Session identifier */
		data?: {
			/** Session identifier */
			session_id?: string | null;
			/** Website identifier */
			website_id?: string | null;
			/** Message type */
			type?: string | null;
			/** Message sender */
			from?: string | null;
			origin?: string | null;
			content?:
				| (
						| {
								/** Object identifier (only set if message type is picker or field ) */
								id?: string | null;
								/** Object text (only set if message type is picker , field , carousel or event ) */
								text?: string | null;
								/** Object explanatory text (only set if message type is field ) */
								explain?: string | null;
								/** Object value (only set if message type is field ) */
								value?: string | null;
								/** Object choices (only set if message type is picker ) */
								choices?: Array<{
									/** Choice value */
									value?: string | null;
									/** Choice icon (if any, must be an emoji character) */
									icon?: string | null;
									/** Choice label */
									label?: string | null;
									/** Whether choice is selected or not */
									selected?: boolean | null;
									/** Specific action to take when choice gets clicked (if any) */
									action?: {
										/** Action type */
										type?: string | null;
										/** Action target URL */
										target?: string | null;
									} | null;
								}> | null;
								/** Object targets (only set if message type is carousel ) */
								targets?: Array<{
									/** Target title */
									title?: string | null;
									/** Target description */
									description?: string | null;
									/** Target banner image URL (if any) */
									image?: string | null;
									/** Target action buttons */
									actions?: Array<{
										/** Action label */
										label?: string | null;
										/** Action link URL */
										url?: string | null;
									}> | null;
								}> | null;
								/** Object name (only set if message type is file ) */
								name?: string | null;
								/** Object duration in seconds (only set if message type is audio ) */
								duration?: number | null;
								/** Object URL (only set if message type is file , animation or audio ) */
								url?: string | null;
								/** Object MIME type (only set if message type is file , animation or audio ) */
								type?: string | null;
								/** Event namespace (only set if message type is event ) */
								namespace?: string | null;
								/** Indicates if message must be filled before continuing (only set if message type is picker or field ) */
								required?: boolean | null;
						  }
						| string
				  )
				| null;
			/** Preview of URLs contained in message */
			preview?: Array<{
				/** Previewed URL */
				url?: string | null;
				/** Website domain for previewed URL */
				website?: string | null;
				/** Page title for previewed URL */
				title?: string | null;
				/** Preview information */
				preview?: {
					/** Text excerpt from the page (may not be set) */
					excerpt?: string | null;
					/** Main image from the page (may not be set) */
					image?: string | null;
					/** Embeddable frame of main page media (may not be set) */
					embed?: string | null;
				} | null;
			}> | null;
			/** Whether message was fully processed in the internal Crisp pipeline (eg: preview was done) */
			stamped?: boolean | null;
			/** Whether message was edited after being sent or not */
			edited?: boolean | null;
			/** Whether message was auto-translated or not */
			translated?: boolean | null;
			/** Whether message is automated or not (ie. comes from a bot) */
			automated?: boolean | null;
			/** Mentioned user / team identifiers */
			mentions?: Array<string> | null;
			read?: string | null;
			delivered?: string | null;
			/** Channels for which message delivery has been ignored (if any) */
			ignored?: {
				/** Channel name (eg. email ) */
				channel?: {
					/** Ignore class type (eg. recipient ) */
					type?: string | null;
					/** Reason for which the delivery has been ignored (eg. unsubscribed ) */
					reason?: string | null;
				} | null;
			} | null;
			/** Unique message fingerprint (useful to avoid duplicates when using the API as per with the real-time sockets) */
			fingerprint?: number | null;
			/** Timestamp at which the message was sent */
			timestamp?: number | null;
			/** Sending user information */
			user?: {
				/** Sending user type (if any) */
				type?: string | null;
				/** Sending user identifier (may be operator user identifier or session identifier) */
				user_id?: string | null;
				/** Sending user nickname */
				nickname?: string | null;
				/** Sending user avatar */
				avatar?: string | null;
			} | null;
			/** References adding more context to message (if any) */
			references?: Array<{
				/** Reference type */
				type?: string | null;
				/** Reference name */
				name?: string | null;
				/** Reference target (eg. page URL if type is link ) */
				target?: string | null;
			}> | null;
			/** Files attached to message (if any, only set if message type is text or note ) */
			attachments?: Array<{
				/** Attachment file name */
				name?: string | null;
				/** Attachment file MIME type */
				type?: string | null;
				/** Attachment file URL */
				url?: string | null;
			}> | null;
			/** Original message data (if any) */
			original?: {
				/** Original identifier */
				original_id?: string | null;
			} | null;
			/** Arbitrary properties set on the message (if any) */
			properties?: Record<string, CrispJsonValue> | null;
		} | null;
	};
	'conversations.messages.list': {
		error?: boolean | null;
		reason?: string | null;
		/** Session identifier */
		data?: Array<{
			/** Session identifier */
			session_id?: string | null;
			/** Website identifier */
			website_id?: string | null;
			/** Message type */
			type?: string | null;
			/** Message sender */
			from?: string | null;
			origin?: string | null;
			/** Message content (string if type is text or note , object if type is file , animation , audio , picker , field , carousel or event ) */
			content?: {
				/** Object identifier (only set if message type is picker or field ) */
				id?: string | null;
				/** Object text (only set if message type is picker , field , carousel or event ) */
				text?: string | null;
				/** Object explanatory text (only set if message type is field ) */
				explain?: string | null;
				/** Object value (only set if message type is field ) */
				value?: string | null;
				/** Object choices (only set if message type is picker ) */
				choices?: Array<{
					/** Choice value */
					value?: string | null;
					/** Choice icon (if any, must be an emoji character) */
					icon?: string | null;
					/** Choice label */
					label?: string | null;
					/** Whether choice is selected or not */
					selected?: boolean | null;
					/** Specific action to take when choice gets clicked (if any) */
					action?: {
						/** Action type */
						type?: string | null;
						/** Action target URL */
						target?: string | null;
					} | null;
				}> | null;
				/** Object targets (only set if message type is carousel ) */
				targets?: Array<{
					/** Target title */
					title?: string | null;
					/** Target description */
					description?: string | null;
					/** Target banner image URL (if any) */
					image?: string | null;
					/** Target action buttons */
					actions?: Array<{
						/** Action label */
						label?: string | null;
						/** Action link URL */
						url?: string | null;
					}> | null;
				}> | null;
				/** Object name (only set if message type is file ) */
				name?: string | null;
				/** Object duration in seconds (only set if message type is audio ) */
				duration?: number | null;
				/** Object URL (only set if message type is file , animation or audio ) */
				url?: string | null;
				/** Object MIME type (only set if message type is file , animation or audio ) */
				type?: string | null;
				/** Event namespace (only set if message type is event ) */
				namespace?: string | null;
				/** Indicates if message must be filled before continuing (only set if message type is picker or field ) */
				required?: boolean | null;
			} | null;
			/** Preview of URLs contained in message */
			preview?: Array<{
				/** Previewed URL */
				url?: string | null;
				/** Website domain for previewed URL */
				website?: string | null;
				/** Page title for previewed URL */
				title?: string | null;
				/** Preview information */
				preview?: {
					/** Text excerpt from the page (may not be set) */
					excerpt?: string | null;
					/** Main image from the page (may not be set) */
					image?: string | null;
					/** Embeddable frame of main page media (may not be set) */
					embed?: string | null;
				} | null;
			}> | null;
			/** Whether message was fully processed in the internal Crisp pipeline (eg: preview was done) */
			stamped?: boolean | null;
			/** Whether message was edited after being sent or not */
			edited?: boolean | null;
			/** Whether message was auto-translated or not */
			translated?: boolean | null;
			/** Whether message is automated or not (ie. comes from a bot) */
			automated?: boolean | null;
			/** Mentioned user / team identifiers */
			mentions?: Array<string> | null;
			read?: string | null;
			delivered?: string | null;
			/** Channels for which message delivery has been ignored (if any) */
			ignored?: {
				/** Channel name (eg. email ) */
				channel?: {
					/** Ignore class type (eg. recipient ) */
					type?: string | null;
					/** Reason for which the delivery has been ignored (eg. unsubscribed ) */
					reason?: string | null;
				} | null;
			} | null;
			/** Unique message fingerprint (useful to avoid duplicates when using the API as per with the real-time sockets) */
			fingerprint?: number | null;
			/** Timestamp at which the message was sent */
			timestamp?: number | null;
			/** Sending user information */
			user?: {
				/** Sending user type (if any) */
				type?: string | null;
				/** Sending user identifier (may be operator user identifier or session identifier) */
				user_id?: string | null;
				/** Sending user nickname */
				nickname?: string | null;
				/** Sending user avatar */
				avatar?: string | null;
			} | null;
			/** References adding more context to message (if any) */
			references?: Array<{
				/** Reference type */
				type?: string | null;
				/** Reference name */
				name?: string | null;
				/** Reference target (eg. page URL if type is link ) */
				target?: string | null;
			}> | null;
			/** Files attached to message (if any, only set if message type is text or note ) */
			attachments?: Array<{
				/** Attachment file name */
				name?: string | null;
				/** Attachment file MIME type */
				type?: string | null;
				/** Attachment file URL */
				url?: string | null;
			}> | null;
			/** Original message data (if any) */
			original?: {
				/** Original identifier */
				original_id?: string | null;
			} | null;
			/** Arbitrary properties set on the message (if any) */
			properties?: Record<string, CrispJsonValue> | null;
		}> | null;
	};
	'conversations.messages.send': {
		error?: boolean | null;
		reason?: string | null;
		data?: {
			fingerprint?: number | null;
		} | null;
	};
	'conversations.messages.update': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'conversations.meta.get': {
		error?: boolean | null;
		reason?: string | null;
		/** Visitor nickname */
		data?: {
			/** Visitor nickname */
			nickname?: string | null;
			/** Visitor email */
			email?: string | null;
			/** Visitor phone */
			phone?: string | null;
			/** Visitor address */
			address?: string | null;
			/** Subject for conversation (if any) */
			subject?: string | null;
			origin?: string | null;
			/** Visitor IP address */
			ip?: string | null;
			/** Connection information (auto-generated based on IP address) */
			connection?: {
				/** ISP name */
				isp?: string | null;
				/** AS number */
				asn?: string | null;
			} | null;
			/** Visitor data */
			data?: Record<string, CrispJsonValue> | null;
			/** Visitor avatar */
			avatar?: string | null;
			/** Device information */
			device?: {
				/** Visitor device capabilities */
				capabilities?: Array<string> | null;
				/** Geolocation information for visitor device */
				geolocation?: {
					/** Country code */
					country?: string | null;
					/** Region code */
					region?: string | null;
					/** City name */
					city?: string | null;
					/** Location coordinates */
					coordinates?: {
						/** Latitude coordinate */
						latitude?: number | null;
						/** Longitude coordinate */
						longitude?: number | null;
					} | null;
				} | null;
				/** Visitor device system information */
				system?: {
					/** Operating system information */
					os?: {
						/** OS version */
						version?: string | null;
						/** OS name */
						name?: string | null;
					} | null;
					/** Rendering engine information */
					engine?: {
						/** Engine version */
						version?: string | null;
						/** Engine name */
						name?: string | null;
					} | null;
					/** Browser information */
					browser?: {
						/** Browser major version (eg: version 8.1 has a major of 8) */
						major?: string | null;
						/** Browser version */
						version?: string | null;
						/** Browser name */
						name?: string | null;
					} | null;
					/** Visitor user agent */
					useragent?: string | null;
				} | null;
				/** Visitor device timezone offset (UTC) */
				timezone?: number | null;
				/** Visitor device locales */
				locales?: Array<string> | null;
			} | null;
			/** Segments attributed to conversation */
			segments?: Array<string> | null;
		} | null;
	};
	'conversations.meta.update': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'conversations.open.update': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'conversations.original.get': {
		error?: boolean | null;
		reason?: string | null;
		/** Website identifier */
		data?: {
			/** Website identifier */
			website_id?: string | null;
			/** Session identifier */
			session_id?: string | null;
			/** Original identifier */
			original_id?: string | null;
			/** Original message data MIME type */
			type?: string | null;
			/** Original message headers */
			headers?: {
				from?: string | null;
				to?: string | null;
				subject?: string | null;
				date?: string | null;
			} | null;
			/** Original message data content */
			content?: string | null;
			/** Timestamp at which the original was stored */
			timestamp?: number | null;
		} | null;
	};
	'conversations.pages.list': {
		error?: boolean | null;
		reason?: string | null;
		/** Page title as seen by visitor browser */
		data?: Array<{
			/** Page title as seen by visitor browser */
			page_title?: string | null;
			/** Page URL */
			page_url?: string | null;
			/** Page referrer (if any) */
			page_referrer?: string | null;
			/** Timestamp of page access (when the page was loaded) */
			timestamp?: number | null;
		}> | null;
	};
	'conversations.participants.get': {
		error?: boolean | null;
		reason?: string | null;
		/** External participants for conversation */
		data?: {
			/** External participants for conversation */
			participants?: Array<{
				/** External participant type */
				type?: string | null;
				/** External participant target (ie. email address, identifier, etc.) */
				target?: string | null;
			}> | null;
		} | null;
	};
	'conversations.participants.replace': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'conversations.purge.create': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'conversations.read.update': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'conversations.relations.get': {
		error?: boolean | null;
		reason?: string | null;
		/** Related conversations */
		data?: {
			/** Related conversations */
			conversations?: {
				/** Parent session identifier (if any) */
				parent?: string | null;
				/** Child session identifiers */
				children?: Array<string> | null;
			} | null;
		} | null;
	};
	'conversations.reminder.create': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'conversations.report.create': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'conversations.routing.get': {
		error?: boolean | null;
		reason?: string | null;
		/** Assigned operator (if any) */
		data?: {
			/** Assigned operator (if any) */
			assigned?: {
				/** Operator user identifier */
				user_id?: string | null;
			} | null;
		} | null;
	};
	'conversations.routing.update': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'conversations.state.get': {
		error?: boolean | null;
		reason?: string | null;
		/** Conversation state */
		data?: {
			/** Conversation state */
			state?: string | null;
		} | null;
	};
	'conversations.state.update': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'conversations.suggestData.delete': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'conversations.suggestData.list': {
		error?: boolean | null;
		reason?: string | null;
		/** Data key value */
		data?: Array<{
			/** Data key value */
			key?: string | null;
			/** Number of occurences of this data key */
			count?: number | null;
		}> | null;
	};
	'conversations.suggestSegment.delete': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'conversations.suggestSegments.list': {
		error?: boolean | null;
		reason?: string | null;
		/** Segment value */
		data?: Array<{
			/** Segment value */
			segment?: string | null;
			/** Number of occurences of this segment */
			count?: number | null;
		}> | null;
	};
	'conversations.tool.create': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'conversations.transcript.create': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'conversations.unread.update': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'conversations.verify.get': {
		error?: boolean | null;
		reason?: string | null;
		/** Verify status */
		data?: {
			/** Verify status */
			verified?: boolean | null;
			/** Verified identities */
			verifications?: Array<{
				/** Verified identity */
				identity?: string | null;
				/** Verification method */
				method?: string | null;
				/** Annotation of verified identity (if any) */
				annotation?: string | null;
			}> | null;
		} | null;
	};
	'conversations.verify.update': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'conversations.verifyIdentity.create': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'helpdesk.check': {
		/** Crisp accepted the call; it answered with no body. */
		success: true;
	};
	'helpdesk.feedbackList.list': {
		error?: boolean | null;
		reason?: string | null;
		/** Rating for feedback */
		data?: Array<{
			/** Rating for feedback */
			rating?: string | null;
			/** Comment left for feedback (if any) */
			comment?: string | null;
			/** Article associated to feedback */
			article?: {
				/** Article identifier */
				article_id?: string | null;
				/** Title of the article */
				title?: string | null;
				/** Public URL of the article (if status is published ) */
				url?: string | null;
			} | null;
			/** Feedback author (if any) */
			session?: {
				/** Session identifier for feedback author */
				session_id?: string | null;
				/** Nickname for feedback author */
				nickname?: string | null;
				/** Email for feedback author */
				email?: string | null;
				/** Avatar for feedback author */
				avatar?: string | null;
				/** Geolocation for feedback author */
				geolocation?: {
					/** Country code */
					country?: string | null;
					/** Region code */
					region?: string | null;
					/** City name */
					city?: string | null;
					/** Location coordinates */
					coordinates?: {
						/** Latitude coordinate */
						latitude?: number | null;
						/** Longitude coordinate */
						longitude?: number | null;
					} | null;
				} | null;
				/** Assigned operator (if any) */
				assigned?: {
					/** Operator user identifier */
					user_id?: string | null;
				} | null;
			} | null;
			/** Feedback creation timestamp */
			created_at?: number | null;
		}> | null;
	};
	'helpdesk.feedbackRatings.get': {
		error?: boolean | null;
		reason?: string | null;
		/** Ratings map */
		data?: {
			/** Ratings map */
			ratings?: {
				/** Number of helpful ratings left */
				helpful?: number | null;
				/** Number of unhelpful ratings left */
				unhelpful?: number | null;
			} | null;
		} | null;
	};
	'helpdesk.get': {
		error?: boolean | null;
		reason?: string | null;
		/** Name of the helpdesk */
		data?: {
			/** Name of the helpdesk */
			name?: string | null;
			/** Public URL of the helpdesk */
			url?: string | null;
		} | null;
	};
	'helpdesk.locale.check': {
		/** Crisp accepted the call; it answered with no body. */
		success: true;
	};
	'helpdesk.locale.create': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'helpdesk.locale.delete': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'helpdesk.locale.get': {
		error?: boolean | null;
		reason?: string | null;
		/** Locale identifier */
		data?: {
			/** Locale identifier */
			locale_id?: string | null;
			/** Locale code for helpdesk (ISO 639-1) */
			locale?: string | null;
			/** Public URL of the helpdesk for locale */
			url?: string | null;
			/** Content statistics by helpdesk content type */
			statistics?: {
				/** Articles statistics */
				articles?: {
					/** Number of article entries */
					entries?: number | null;
					/** Number of article groups (categories & sections) */
					groups?: number | null;
				} | null;
				/** Guides statistics */
				guides?: {
					/** Number of guide entries */
					entries?: number | null;
					/** Number of guide groups */
					groups?: number | null;
				} | null;
				/** References statistics */
				references?: {
					/** Number of reference entries */
					entries?: number | null;
					/** Number of reference groups */
					groups?: number | null;
				} | null;
				/** News statistics */
				news?: {
					/** Number of news entries */
					entries?: number | null;
					/** Number of news groups */
					groups?: number | null;
				} | null;
			} | null;
		} | null;
	};
	'helpdesk.locales.list': {
		error?: boolean | null;
		reason?: string | null;
		/** Locale identifier */
		data?: Array<{
			/** Locale identifier */
			locale_id?: string | null;
			/** Locale code for helpdesk (ISO 639-1) */
			locale?: string | null;
			/** Public URL of the helpdesk for locale */
			url?: string | null;
			/** Content statistics by helpdesk content type */
			statistics?: {
				/** Articles statistics */
				articles?: {
					/** Number of article entries */
					entries?: number | null;
					/** Number of article groups (categories & sections) */
					groups?: number | null;
				} | null;
				/** Guides statistics */
				guides?: {
					/** Number of guide entries */
					entries?: number | null;
					/** Number of guide groups */
					groups?: number | null;
				} | null;
				/** References statistics */
				references?: {
					/** Number of reference entries */
					entries?: number | null;
					/** Number of reference groups */
					groups?: number | null;
				} | null;
				/** News statistics */
				news?: {
					/** Number of news entries */
					entries?: number | null;
					/** Number of news groups */
					groups?: number | null;
				} | null;
			} | null;
		}> | null;
	};
	'helpdesk.pageEntity.get': {
		error?: boolean | null;
		reason?: string | null;
		/** Content entity identifier */
		data?: {
			/** Content entity identifier */
			entity_id?: string | null;
			/** Content page title */
			title?: string | null;
			/** Content file path in tree path */
			tree_path?: string | null;
			/** Public URL of the content page */
			url?: string | null;
		} | null;
	};
	'helpdesk.pageList.list': {
		error?: boolean | null;
		reason?: string | null;
		/** Content entity identifier */
		data?: Array<{
			/** Content entity identifier */
			entity_id?: string | null;
			/** Content page title */
			title?: string | null;
			/** Content file path in tree path */
			tree_path?: string | null;
			/** Public URL of the content page */
			url?: string | null;
		}> | null;
	};
	'helpdesk.redirection.check': {
		/** Crisp accepted the call; it answered with no body. */
		success: true;
	};
	'helpdesk.redirection.create': {
		error?: boolean | null;
		reason?: string | null;
		data?: {
			redirection_id?: string | null;
		} | null;
	};
	'helpdesk.redirection.delete': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'helpdesk.redirection.get': {
		error?: boolean | null;
		reason?: string | null;
		/** Redirection identifier */
		data?: {
			/** Redirection identifier */
			redirection_id?: string | null;
			/** Redirection source path */
			path?: string | null;
			/** Redirection destination target path */
			target?: string | null;
			/** Redirection creation timestamp */
			created_at?: number | null;
			/** Redirection update timestamp */
			updated_at?: number | null;
		} | null;
	};
	'helpdesk.redirections.list': {
		error?: boolean | null;
		reason?: string | null;
		/** Redirection identifier */
		data?: Array<{
			/** Redirection identifier */
			redirection_id?: string | null;
			/** Redirection source path */
			path?: string | null;
			/** Redirection destination target path */
			target?: string | null;
			/** Redirection creation timestamp */
			created_at?: number | null;
			/** Redirection update timestamp */
			updated_at?: number | null;
		}> | null;
	};
	'helpdesk.settings.get': {
		error?: boolean | null;
		reason?: string | null;
		/** Name of the helpdesk */
		data?: {
			/** Name of the helpdesk */
			name?: string | null;
			/** Appearance configuration of the helpdesk */
			appearance?: {
				/** Color mode configuration */
				color?: {
					/** Active color mode */
					mode?: string | null;
					/** Whether visitors can change the color mode */
					mode_changeable?: boolean | null;
				} | null;
				/** Logos of the helpdesk */
				logos?: {
					/** Favicon URL (if any) */
					favicon?: string | null;
					/** Header logo URL (if any) */
					header?: string | null;
					/** Footer logo URL (if any) */
					footer?: string | null;
				} | null;
				/** Banner image URL (if any) */
				banner?: string | null;
			} | null;
			/** Localization configuration of the helpdesk */
			localization?: {
				/** Default locale used to write helpdesk content */
				writing_locale?: string | null;
				/** Whether helpdesk content is translated automatically */
				translated_automatic?: boolean | null;
				/** Whether translated locales are read-only */
				translated_locales_readonly?: boolean | null;
			} | null;
			/** Visibility configuration for helpdesk content sections */
			section?: {
				/** Articles section visibility */
				articles?: string | null;
				/** Guides section visibility */
				guides?: string | null;
				/** References section visibility */
				references?: string | null;
				/** News section visibility */
				news?: string | null;
			} | null;
			/** Behavior configuration of the helpdesk */
			behavior?: {
				/** Whether to show frequently read articles on homepage or not */
				frequently_read?: boolean | null;
				/** Whether to show category images on homepage or not */
				show_category_images?: boolean | null;
				/** Whether to show chatbox on helpdesk or not */
				show_chatbox?: boolean | null;
				/** Whether to ask for user feedback at the end of articles or not */
				ask_feedback?: boolean | null;
				/** Whether to serve helpdesk content as Markdown */
				serve_markdown?: boolean | null;
				/** Whether to show an AI answer copy button */
				agent_copy_button?: boolean | null;
				/** Whether to show a table of contents on content pages */
				table_of_contents?: boolean | null;
				/** Whether to show a locale picker in header or not */
				locale_picker?: boolean | null;
				/** Whether to show a link to Crisp in the footer of the helpdesk or not */
				refer_link?: boolean | null;
				/** Whether to forbid search engine indexing of all helpdesk pages */
				forbid_indexing?: boolean | null;
				/** Whether to show status banner, when status page reports as dead (if Status Page plugin is used) */
				status_health_dead?: boolean | null;
			} | null;
			/** Helpdesk service configuration */
			service?: {
				/** Whether to enable the MCP server */
				mcp_server?: boolean | null;
			} | null;
			/** Include configuration for the helpdesk */
			include?: {
				/** Raw HTML include (if any) */
				html?: string | null;
			} | null;
			/** Access restrictions for the helpdesk */
			access?: {
				/** Access restriction mode */
				restrict_mode?: string | null;
				/** Password requested to access the helpdesk (if any) */
				password?: string | null;
				/** JWT secret used to access the helpdesk (if any) */
				jwt_secret?: string | null;
				/** JWT authentication URL to redirect user to (if any) */
				jwt_auth_url?: string | null;
			} | null;
		} | null;
	};
	'helpdesk.settings.update': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'helpdesk.treeAlternates.list': {
		error?: boolean | null;
		reason?: string | null;
		/** Alternate tree paths, by target locale code */
		data?: {
			fr?: string | null;
		} | null;
	};
	'helpdesk.treeAlternates.update': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'helpdesk.treeContent.get': {
		error?: boolean | null;
		reason?: string | null;
		/** Content file body */
		data?: {
			/** Content file body */
			content?: string | null;
		} | null;
	};
	'helpdesk.treeContent.replace': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'helpdesk.treeList.list': {
		error?: boolean | null;
		reason?: string | null;
		/** Tree entry type */
		data?: Array<{
			/** Tree entry type */
			type?: string | null;
			/** Tree entry slug */
			slug?: string | null;
			/** Whether the entry has an explicit position in its directory order */
			order_indexed?: boolean | null;
			/** Tree entry title */
			title?: string | null;
			/** Content state fields available for the entry */
			state?: Record<string, CrispJsonValue> | null;
			/** Child entries (if type is directory — data schema is the same as the parent) */
			children?: Array<CrispJsonValue> | null;
		}> | null;
	};
	'helpdesk.treeMetadata.get': {
		error?: boolean | null;
		reason?: string | null;
		/** Metadata format */
		data?: {
			/** Metadata format */
			format?: string | null;
			/** Content title */
			title?: string | null;
			/** Content description */
			description?: string | null;
			/** Content state (if supported for format) */
			state?: {
				/** Whether content is published (if articles ) */
				published?: boolean | null;
				/** Whether content is hidden (if articles ) */
				hidden?: boolean | null;
				/** Whether content is featured (if articles ) */
				featured?: boolean | null;
			} | null;
			/** Content author (if articles ) */
			author?: {
				/** User identifier of the author */
				user_id?: string | null;
			} | null;
			/** Color for content (if categories ) */
			color?: string | null;
			/** Content image URL (if categories ) */
			image?: string | null;
		} | null;
	};
	'helpdesk.treeMetadata.update': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'helpdesk.treePage.get': {
		error?: boolean | null;
		reason?: string | null;
		/** Content page title */
		data?: {
			/** Content page title */
			title?: string | null;
			/** Public content page URL (if published and not hidden) */
			url?: string | null;
		} | null;
	};
	'helpdesk.treePath.create': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'helpdesk.treePath.delete': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'helpdesk.treePath.get': {
		error?: boolean | null;
		reason?: string | null;
		/** Tree entry type */
		data?: {
			/** Tree entry type */
			type?: string | null;
			/** Tree entry slug */
			slug?: string | null;
			/** Tree entry title */
			title?: string | null;
			/** Content state fields available for the entry */
			state?: {
				published?: boolean | null;
				hidden?: boolean | null;
				featured?: boolean | null;
			} | null;
			/** Child entries (if type is directory — data schema is the same as the parent) */
			children?: Array<CrispJsonValue> | null;
		} | null;
	};
	'helpdesk.treePath.update': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'inbox.check': {
		/** Crisp accepted the call; it answered with no body. */
		success: true;
	};
	'inbox.get': {
		error?: boolean | null;
		reason?: string | null;
		/** Inbox identifier */
		data?: {
			/** Inbox identifier */
			inbox_id?: string | null;
			/** Inbox name */
			name?: string | null;
			/** Inbox emoji */
			emoji?: string | null;
			/** Inbox order */
			order?: number | null;
			/** Operator user identifiers (members of the inbox) */
			operators?: Array<string> | null;
			/** Team identifiers (members of the inbox) */
			teams?: Array<string> | null;
			/** Operator user identifiers expanded from teams */
			team_operators?: Array<string> | null;
			/** Boolean operator used on conditions */
			operator?: string | null;
			/** Filtering conditions */
			conditions?: Array<{
				/** Filter model */
				model?: string | null;
				/** Filter criterion (in model) */
				criterion?: string | null;
				/** Filter operator */
				operator?: string | null;
				/** Filter query terms */
				query?: Array<string> | null;
			}> | null;
			/** Inbox creation timestamp */
			created_at?: number | null;
			/** Inbox update timestamp */
			updated_at?: number | null;
		} | null;
	};
	'inboxes.list.list': {
		error?: boolean | null;
		reason?: string | null;
		/** Inbox identifier */
		data?: Array<{
			/** Inbox identifier */
			inbox_id?: string | null;
			/** Inbox name */
			name?: string | null;
			/** Inbox emoji */
			emoji?: string | null;
			/** Inbox order */
			order?: number | null;
			/** Operator user identifiers (members of the inbox) */
			operators?: Array<string> | null;
			/** Team identifiers (members of the inbox) */
			teams?: Array<string> | null;
			/** Operator user identifiers expanded from teams */
			team_operators?: Array<string> | null;
			/** Boolean operator used on conditions */
			operator?: string | null;
			/** Filtering conditions */
			conditions?: Array<{
				/** Filter model */
				model?: string | null;
				/** Filter criterion (in model) */
				criterion?: string | null;
				/** Filter operator */
				operator?: string | null;
				/** Filter query terms */
				query?: Array<string> | null;
			}> | null;
			/** Inbox creation timestamp */
			created_at?: number | null;
			/** Inbox update timestamp */
			updated_at?: number | null;
		}> | null;
	};
	'operator.get': {
		error?: boolean | null;
		reason?: string | null;
		/** User identifier */
		data?: {
			/** User identifier */
			user_id?: string | null;
			/** User email */
			email?: string | null;
			/** User avatar */
			avatar?: string | null;
			/** User first name */
			first_name?: string | null;
			/** User last name */
			last_name?: string | null;
			/** User role */
			role?: string | null;
			/** User title (if any) */
			title?: string | null;
			/** User availability */
			availability?: string | null;
			/** Whether operator has Two Factor Authentication enabled or not */
			has_token?: boolean | null;
		} | null;
	};
	'operators.active.list': {
		error?: boolean | null;
		reason?: string | null;
		/** Operator user identifier */
		data?: Array<{
			/** Operator user identifier */
			user_id?: string | null;
			/** Operator avatar */
			avatar?: string | null;
			/** Operator nickname */
			nickname?: string | null;
			/** Timestamp at which operator was last active */
			timestamp?: number | null;
		}> | null;
	};
	'operators.email.create': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'operators.list.list': {
		error?: boolean | null;
		reason?: string | null;
		/** Member type ( invite means the operator did not join yet, sandbox stands for a plugin developer from Crisp Marketplace) */
		data?: Array<{
			/** Member type ( invite means the operator did not join yet, sandbox stands for a plugin developer from Crisp Marketplace) */
			type?: string | null;
			/** Member details */
			details?: {
				/** User identifier (for operator and sandbox types only) */
				user_id?: string | null;
				/** User email (for all types) */
				email?: string | null;
				/** User avatar (for operator type only) */
				avatar?: string | null;
				/** User first name (for operator and sandbox types only) */
				first_name?: string | null;
				/** User last name (for operator and sandbox types only) */
				last_name?: string | null;
				/** User role (for operator and invite types only) */
				role?: string | null;
				/** User title (if any, for operator type only) */
				title?: string | null;
				/** User availability (for operator type only) */
				availability?: string | null;
				/** Whether operator has Two Factor Authentication enabled or not (for operator type only) */
				has_token?: boolean | null;
				/** User invite identifier (for invite type only, only visible to owners) */
				identifier?: string | null;
				/** User invite key (for invite type only, only visible to owners) */
				key?: string | null;
			} | null;
		}> | null;
	};
	'people.check': {
		/** Crisp accepted the call; it answered with no body. */
		success: true;
	};
	'people.conversationsList.list': {
		error?: boolean | null;
		reason?: string | null;
		data?: Array<string> | null;
	};
	'people.create': {
		error?: boolean | null;
		reason?: string | null;
		data?: {
			people_id?: string | null;
		} | null;
	};
	'people.data.get': {
		error?: boolean | null;
		reason?: string | null;
		/** People data */
		data?: {
			/** People data */
			data?: {
				type?: string | null;
				signup?: string | null;
			} | null;
		} | null;
	};
	'people.data.replace': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'people.data.update': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'people.delete': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'people.events.create': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'people.eventsList.list': {
		error?: boolean | null;
		reason?: string | null;
		/** Text for event */
		data?: Array<{
			/** Text for event */
			text?: string | null;
			/** Data for event (if any) */
			data?: Record<string, CrispJsonValue> | null;
			/** Color for event (if any) */
			color?: string | null;
			/** Timestamp of event (when the event was stacked) */
			timestamp?: number | null;
		}> | null;
	};
	'people.get': {
		error?: boolean | null;
		reason?: string | null;
		/** People identifier */
		data?: {
			/** People identifier */
			people_id?: string | null;
			/** Email for people profile */
			email?: string | null;
			/** Personal information */
			person?: {
				/** Nickname for user (includes first name and last name) */
				nickname?: string | null;
				/** Avatar for user */
				avatar?: string | null;
				/** Gender for user */
				gender?: string | null;
				/** Phone number for user */
				phone?: string | null;
				/** Address for user */
				address?: string | null;
				/** Description for user */
				description?: string | null;
				/** Website of user */
				website?: string | null;
				/** Timezone offset of user (UTC) */
				timezone?: number | null;
				/** Online profiles for user */
				profiles?: Array<{
					/** Profile type (eg: facebook , twitter ) */
					type?: string | null;
					/** User handle on online platform */
					handle?: string | null;
					/** URL for the profile */
					url?: string | null;
				}> | null;
				/** Employment information for user */
				employment?: {
					/** Company name */
					name?: string | null;
					/** Company domain name */
					domain?: string | null;
					/** User title in company */
					title?: string | null;
					/** User role in company */
					role?: string | null;
					/** User seniority in company */
					seniority?: string | null;
				} | null;
				/** Geolocation information for user */
				geolocation?: {
					/** Country code */
					country?: string | null;
					/** Region code */
					region?: string | null;
					/** City name */
					city?: string | null;
					/** Location coordinates */
					coordinates?: {
						/** Latitude coordinate */
						latitude?: number | null;
						/** Longitude coordinate */
						longitude?: number | null;
					} | null;
				} | null;
				/** Locales supported by user (ISO 639-1) */
				locales?: Array<string> | null;
			} | null;
			/** Company information */
			company?: {
				/** Company name */
				name?: string | null;
				/** Company legal name */
				legal_name?: string | null;
				/** Company domain name */
				domain?: string | null;
				/** Company website URL */
				url?: string | null;
				/** Company description */
				description?: string | null;
				/** Company timezone offset (UTC) */
				timezone?: number | null;
				/** Company phone numbers */
				phones?: Array<string> | null;
				/** Company email addresses */
				emails?: Array<string> | null;
				/** Company location */
				geolocation?: {
					/** Country code */
					country?: string | null;
					/** Region code */
					region?: string | null;
					/** City name */
					city?: string | null;
					/** Location coordinates */
					coordinates?: {
						/** Latitude coordinate */
						latitude?: number | null;
						/** Longitude coordinate */
						longitude?: number | null;
					} | null;
				} | null;
				/** Metrics for company */
				metrics?: {
					/** Number of employees */
					employees?: number | null;
					/** Market capitalization */
					market_cap?: number | null;
					/** Money raised */
					raised?: number | null;
					/** Annual Recurring Revenue */
					arr?: number | null;
				} | null;
				/** Tags for company */
				tags?: Array<string> | null;
			} | null;
			/** Segments attributed to people profile */
			segments?: Array<string> | null;
			/** Private notepad on people profile */
			notepad?: string | null;
			/** User activity statistics (based on last active session from user) */
			active?: {
				/** Whether user is considered active right now or not */
				now?: boolean | null;
				/** Timestamp at which the user was last active */
				last?: number | null;
			} | null;
			/** Score associated to this profile, from 1 to 5 (based on ratings from user) */
			score?: number | null;
			/** Profile creation timestamp */
			created_at?: number | null;
			/** Profile update timestamp */
			updated_at?: number | null;
		} | null;
	};
	'people.list': {
		error?: boolean | null;
		reason?: string | null;
		/** People identifier */
		data?: Array<{
			/** People identifier */
			people_id?: string | null;
			/** Email for people profile */
			email?: string | null;
			/** Personal information */
			person?: {
				/** Nickname for user (includes first name and last name) */
				nickname?: string | null;
				/** Avatar for user */
				avatar?: string | null;
				/** Gender for user */
				gender?: string | null;
				/** Phone number for user */
				phone?: string | null;
				/** Address for user */
				address?: string | null;
				/** Description for user */
				description?: string | null;
				/** Website of user */
				website?: string | null;
				/** Timezone offset of user (UTC) */
				timezone?: number | null;
				/** Online profiles for user */
				profiles?: Array<{
					/** Profile type (eg: facebook , twitter ) */
					type?: string | null;
					/** User handle on online platform */
					handle?: string | null;
					/** URL for the profile */
					url?: string | null;
				}> | null;
				/** Employment information for user */
				employment?: {
					/** Company name */
					name?: string | null;
					/** Company domain name */
					domain?: string | null;
					/** User title in company */
					title?: string | null;
					/** User role in company */
					role?: string | null;
					/** User seniority in company */
					seniority?: string | null;
				} | null;
				/** Geolocation information for user */
				geolocation?: {
					/** Country code */
					country?: string | null;
					/** Region code */
					region?: string | null;
					/** City name */
					city?: string | null;
					/** Location coordinates */
					coordinates?: {
						/** Latitude coordinate */
						latitude?: number | null;
						/** Longitude coordinate */
						longitude?: number | null;
					} | null;
				} | null;
				/** Locales supported by user (ISO 639-1) */
				locales?: Array<string> | null;
			} | null;
			/** Company information */
			company?: {
				/** Company name */
				name?: string | null;
				/** Company legal name */
				legal_name?: string | null;
				/** Company domain name */
				domain?: string | null;
				/** Company website URL */
				url?: string | null;
				/** Company description */
				description?: string | null;
				/** Company timezone offset (UTC) */
				timezone?: number | null;
				/** Company phone numbers */
				phones?: Array<string> | null;
				/** Company email addresses */
				emails?: Array<string> | null;
				/** Company location */
				geolocation?: {
					/** Country code */
					country?: string | null;
					/** Region code */
					region?: string | null;
					/** City name */
					city?: string | null;
					/** Location coordinates */
					coordinates?: {
						/** Latitude coordinate */
						latitude?: number | null;
						/** Longitude coordinate */
						longitude?: number | null;
					} | null;
				} | null;
				/** Metrics for company */
				metrics?: {
					/** Number of employees */
					employees?: number | null;
					/** Market capitalization */
					market_cap?: number | null;
					/** Money raised */
					raised?: number | null;
					/** Annual Recurring Revenue */
					arr?: number | null;
				} | null;
				/** Tags for company */
				tags?: Array<string> | null;
			} | null;
			/** Segments attributed to people profile */
			segments?: Array<string> | null;
			/** Private notepad on people profile */
			notepad?: string | null;
			/** User activity statistics (based on last active session from user) */
			active?: {
				/** Whether user is considered active right now or not */
				now?: boolean | null;
				/** Timestamp at which the user was last active */
				last?: number | null;
			} | null;
			/** Score associated to this profile, from 1 to 5 (based on ratings from user) */
			score?: number | null;
			/** Profile creation timestamp */
			created_at?: number | null;
			/** Profile update timestamp */
			updated_at?: number | null;
		}> | null;
	};
	'people.replace': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'people.stats.get': {
		/** Crisp accepted the call; it answered with no body. */
		success: true;
	};
	'people.subscription.get': {
		error?: boolean | null;
		reason?: string | null;
		/** Whether people is subscribed to emails or not */
		data?: {
			/** Whether people is subscribed to emails or not */
			email?: boolean | null;
		} | null;
	};
	'people.subscription.update': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'people.suggestData.delete': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'people.suggestData.list': {
		error?: boolean | null;
		reason?: string | null;
		/** Data key value */
		data?: Array<{
			/** Data key value */
			key?: string | null;
			/** Number of occurences of this data key */
			count?: number | null;
		}> | null;
	};
	'people.suggestEvent.delete': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'people.suggestEvents.list': {
		error?: boolean | null;
		reason?: string | null;
		/** Event text */
		data?: Array<{
			/** Event text */
			text?: string | null;
			/** Number of occurences of this event */
			count?: number | null;
		}> | null;
	};
	'people.suggestSegment.delete': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'people.suggestSegments.list': {
		error?: boolean | null;
		reason?: string | null;
		/** Segment value */
		data?: Array<{
			/** Segment value */
			segment?: string | null;
			/** Number of occurences of this segment */
			count?: number | null;
		}> | null;
	};
	'people.update': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'plans.subscription.get': {
		error?: boolean | null;
		reason?: string | null;
		/** Plan identifier */
		data?: {
			/** Plan identifier */
			id?: string | null;
			/** Plan name */
			name?: string | null;
			/** Plan price (in platform-wide currency) */
			price?: number | null;
			/** Number of days the plan can be tried for free upon first subscription */
			trial_days?: number | null;
			/** Datetime since when the plan is available */
			since?: string | null;
			/** Whether the plan is trialing */
			trialing?: boolean | null;
			/** Date when the plan current trial ends (date after which the plan starts to be paid by the user) */
			trial_end?: string | null;
			/** Date when the plan trial ends, or ended (date after which the plan starts, or started, to be paid by the user) */
			trial_end_date?: string | null;
			/** Bill period (how often the subscription is paid for) */
			bill_period?: string | null;
			/** Date until which the bill is valid for subscription (date at which the subscription will be renewed, thus paid again) */
			bill_valid_until?: string | null;
			/** Whether the plan is active, or has been disabled (eg: due to failed renewal payment) */
			active?: boolean | null;
			/** Whether the plan is in sandbox mode (sandbox mode is a restricted subscription mode used for development and staging websites) */
			sandbox?: boolean | null;
			/** Website identifier */
			website?: {
				/** Website identifier */
				id?: string | null;
				/** Website name */
				name?: string | null;
				/** Website domain */
				domain?: string | null;
				/** Website custom logo image URL (can be blank) */
				logo?: string | null;
			} | null;
			/** Whether a coupon was redeemed on this plan or not */
			coupon_redeemed?: boolean | null;
			/** Card identifier which is used to pay the plan subscription */
			card_id?: string | null;
			/** Identity of the user responsible for the subscription (if any) */
			owner?: {
				/** User identifier */
				user_id?: string | null;
				/** User email */
				email?: string | null;
				/** User first name */
				first_name?: string | null;
				/** User last name */
				last_name?: string | null;
			} | null;
		} | null;
	};
	'plugin.connectAccount.get': {
		error?: boolean | null;
		reason?: string | null;
		/** Plugin identifier */
		data?: {
			/** Plugin identifier */
			plugin_id?: string | null;
		} | null;
	};
	'plugin.connectEndpoints.get': {
		error?: boolean | null;
		reason?: string | null;
		/** Socket endpoints */
		data?: {
			/** Socket endpoints */
			socket?: {
				/** RTM API WebSocket endpoint URL */
				app?: string | null;
			} | null;
			/** Rescue endpoints */
			rescue?: {
				/** Rescue socket endpoints */
				socket?: {
					/** RTM API WebSocket rescue endpoint URL */
					app?: string | null;
				} | null;
			} | null;
		} | null;
	};
	'plugin.connectSession.check': {
		/** Crisp accepted the call; it answered with no body. */
		success: true;
	};
	'plugin.connectWebsitesAll.list': {
		error?: boolean | null;
		reason?: string | null;
		/** Website identifier */
		data?: Array<{
			/** Website identifier */
			website_id?: string | null;
			/** Plugin price (in platform-wide currency) */
			price?: number | null;
			/** Subscription secret token (used to authenticate against external configuration forms) */
			token?: string | null;
			/** Plugin settings for website */
			settings?: Record<string, CrispJsonValue> | null;
			/** Plan that the website is subscribed to (if requested) */
			plan?: {
				/** Plan identifier */
				id?: string | null;
				/** Plan name */
				name?: string | null;
				/** Whether the plan is trialing */
				trialing?: boolean | null;
				/** Whether the plan is in sandbox mode (sandbox mode is a restricted subscription mode used for development and staging websites) */
				sandbox?: boolean | null;
			} | null;
		}> | null;
	};
	'plugin.connectWebsitesSince.list': {
		error?: boolean | null;
		reason?: string | null;
		/** Website identifier */
		data?: Array<{
			/** Website identifier */
			website_id?: string | null;
			/** Plugin price (in platform-wide currency) */
			price?: number | null;
			/** Subscription secret token (used to authenticate against external configuration forms) */
			token?: string | null;
			/** Plugin settings for website */
			settings?: Record<string, CrispJsonValue> | null;
			/** Plan that the website is subscribed to (if requested) */
			plan?: {
				/** Plan identifier */
				id?: string | null;
				/** Plan name */
				name?: string | null;
				/** Whether the plan is trialing */
				trialing?: boolean | null;
				/** Whether the plan is in sandbox mode (sandbox mode is a restricted subscription mode used for development and staging websites) */
				sandbox?: boolean | null;
			} | null;
			/** Difference action (what to do with the differential data) */
			difference?: string | null;
		}> | null;
	};
	'plugins.subscription.get': {
		error?: boolean | null;
		reason?: string | null;
		data?:
			| (
					| {
							/** Plugin identifier */
							id?: string | null;
							/** Plugin Uniform Resource Name */
							urn?: string | null;
							/** Plugin type */
							type?: string | null;
							/** Plugin name */
							name?: string | null;
							/** Plugin category */
							category?: string | null;
							/** Plugin summary */
							summary?: string | null;
							/** Plugin price (in platform-wide currency) */
							price?: number | null;
							/** Plans the plugin is included in (if part of a plan) */
							plans?: Array<{
								/** Plan identifier */
								id?: string | null;
								/** Plan name */
								name?: string | null;
								/** Plan price (in platform-wide currency) */
								price?: number | null;
							}> | null;
							/** Plugin icon URL (if any) */
							icon?: string | null;
							/** Website for the plugin (if any) */
							website_url?: string | null;
							/** Contact address for the plugin (if any) */
							contact_url?: string | null;
							/** Terms of use for the plugin (if any) */
							terms_url?: string | null;
							/** Privacy policy for the plugin (if any) */
							privacy_url?: string | null;
							/** Help article for the plugin (if any) */
							help_url?: string | null;
							/** Explanatory video for the plugin (if any) */
							video_url?: string | null;
							/** Whether the plugin can be configured or not */
							configurable?: boolean | null;
							/** Datetime since when the plugin is available */
							since?: string | null;
							/** Whether the plugin is active, or has been disabled (eg: due to failed renewal payment) */
							active?: boolean | null;
							/** Bill period (how often the subscription is paid for) */
							bill_period?: string | null;
							/** Date until which the bill is valid for subscription (date at which the subscription will be renewed, thus paid again) */
							bill_valid_until?: string | null;
					  }
					| Array<{
							id?: string | null;
							urn?: string | null;
							type?: string | null;
							name?: string | null;
							category?: string | null;
							summary?: string | null;
							price?: number | null;
							plans?: Array<CrispJsonValue> | null;
							icon?: string | null;
							website_url?: null;
							contact_url?: null;
							terms_url?: null;
							privacy_url?: null;
							help_url?: null;
							video_url?: null;
							configurable?: boolean | null;
							since?: string | null;
							active?: boolean | null;
							bill_period?: string | null;
							bill_valid_until?: null;
					  }>
			  )
			| null;
	};
	'plugins.subscriptionSettings.get': {
		error?: boolean | null;
		reason?: string | null;
		/** Plugin identifier */
		data?: {
			/** Plugin identifier */
			plugin_id?: string | null;
			/** Website identifier */
			website_id?: string | null;
			/** Subscription secret token (used to authenticate against external configuration forms) */
			token?: string | null;
			/** Configuration schema (JSONSchema) */
			schema?: {
				$id?: string | null;
				type?: string | null;
				properties?: {
					color?: {
						type?: string | null;
						title?: string | null;
						description?: string | null;
						properties?: {
							chatbox?: {
								type?: string | null;
								title?: string | null;
								description?: string | null;
								properties?: {
									'25'?: {
										type?: string | null;
										pattern?: string | null;
										title?: string | null;
										description?: string | null;
									} | null;
								} | null;
							} | null;
						} | null;
					} | null;
				} | null;
			} | null;
			/** Active configuration for subscription (format enforced by configuration schema) */
			settings?: Record<string, CrispJsonValue> | null;
			/** URL to external configuration form page (if any) */
			settings_form_url?: string | null;
			/** URL to plugin authentication callback (if any) */
			callback_url?: string | null;
		} | null;
	};
	'plugins.subscriptionSettings.replace': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'plugins.subscriptionSettings.update': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'settings.get': {
		error?: boolean | null;
		reason?: string | null;
		/** Website identifier */
		data?: {
			/** Website identifier */
			website_id?: string | null;
			/** Website name */
			name?: string | null;
			/** Website domain */
			domain?: string | null;
			/** Alternate website domains (can be blank) */
			domain_alternates?: Array<string> | null;
			/** Website custom logo image URL (can be blank) */
			logo?: string | null;
			/** Website auditing settings */
			audit?: {
				/** Whether audit log is enabled or not */
				log?: boolean | null;
			} | null;
			/** Website contact information */
			contact?: {
				/** Contact email (can be blank) */
				email?: string | null;
				/** Contact phone number (can be blank) */
				phone?: string | null;
				/** Contact handle on Messenger (can be blank) */
				messenger?: string | null;
				/** Contact handle on Telegram (can be blank) */
				telegram?: string | null;
				/** Contact handle on Twitter (can be blank) */
				twitter?: string | null;
				/** Contact number on WhatsApp (can be blank) */
				whatsapp?: string | null;
				/** Contact handle on Instagram (can be blank) */
				instagram?: string | null;
			} | null;
			/** Inbox settings */
			inbox?: {
				/** Whether to prevent non-owner operators to remove data or not */
				lock_removal?: boolean | null;
				/** Whether to force operators to use Two Factor Authentication or not */
				force_operator_token?: boolean | null;
				/** Whether to show link previews in messages or not (hides them in the chatbox, and stops previewing links in new messages) */
				link_previews?: boolean | null;
				/** Which locale to use as default for inbox resources, such as sent emails (when the target user locale is not known, can be blank if none, ISO 639-1) */
				locale?: string | null;
			} | null;
			/** Emails settings */
			emails?: {
				/** Whether to ask users to rate support or not */
				rating?: boolean | null;
				/** Whether to notify users of transcript records for conversation or not */
				transcript?: boolean | null;
				/** Whether to track email open and click events or not */
				trackers?: boolean | null;
				/** Whether to enable the junk filter or not */
				junk_filter?: boolean | null;
			} | null;
			/** Chatbox settings */
			chatbox?: {
				/** Which tile to use for messages view background in chatbox (set to blank value for none) */
				tile?: string | null;
				/** Whether to enable multi-conversation mode (allowing users to create multiple conversations) */
				conversations?: boolean | null;
				/** Whether to suggest visitors to start a new conversation, or to continue the current one, when their conversation gets resolved (requires conversations ) */
				conversations_nudge?: boolean | null;
				/** Whether resolving a conversation also locks it, so that visitors have to start a new conversation from the chatbox (the chatbox still offers this if conversations is disabled) */
				conversations_lock?: string | null;
				/** Delay in seconds before a conversation gets locked, once locking was requested ( 0 to lock right away) */
				conversations_lock_delay?: number | null;
				/** Whether to suggest user to play a wait game or not (if operators do not reply fast enough) */
				wait_game?: boolean | null;
				/** Whether to show website logo in chatbox button or not */
				website_logo?: boolean | null;
				/** Whether to show last operator face in chatbox button or not */
				last_operator_face?: boolean | null;
				/** Whether to show ongoing operator face in chatbox button or not */
				ongoing_operator_face?: boolean | null;
				/** How to show operator avatars beside messages in chatbox */
				operator_avatar?: string | null;
				/** Which operator avatars to show in chatbox header */
				header_avatars?: string | null;
				'header_operators (array[string]) - Operator user identifiers to show in chatbox header, in order (used when `header_avatars` is `selected`, up to 5)'?:
					| string
					| null;
				/** Whether to show activity metrics in chatbox or not */
				activity_metrics?: boolean | null;
				/** Whether to enable operator privacy options or not */
				operator_privacy?: boolean | null;
				/** Whether to enable visitor privacy options or not (Total Privacy™ mode) */
				visitor_privacy?: boolean | null;
				/** Whether to show availability tooltip or not */
				availability_tooltip?: boolean | null;
				/** Whether to show online or away status in chatbox or not */
				availability_status?: boolean | null;
				/** Whether to place website support in vacation or not (this hides the chatbox) */
				hide_vacation?: boolean | null;
				/** Whether to hide chatbox on away or not */
				hide_on_away?: boolean | null;
				/** Whether to hide chatbox on mobile devices or not */
				hide_on_mobile?: boolean | null;
				/** Whether reverse chatbox position or not */
				position_reverse?: boolean | null;
				/** Whether to ask for visitor email or not */
				email_visitors?: boolean | null;
				/** Whether to ask for visitor phone or not */
				phone_visitors?: boolean | null;
				/** Whether to force visitor to identify or not (requires at least email or phone ask enabled) */
				force_identify?: boolean | null;
				/** Whether to show the option to continue by email in chatbox or not */
				email_channel?: boolean | null;
				/** Whether to disable privacy filters and ignore user choices (eg. user Do Not Track value) */
				ignore_privacy?: boolean | null;
				/** Whether to show visitor compose preview or not (MagicType from visitor) */
				visitor_compose?: boolean | null;
				/** Whether to show the file upload control in chatbox */
				file_transfer?: boolean | null;
				/** Whether to show the audio recording control in chatbox */
				audio_record?: boolean | null;
				/** Which anti-bot guard level to use for the chatbox */
				guard_level?: string | null;
				/** Which section to show by default when opening the chatbox */
				mode_initial?: string | null;
				/** Whether to show the chatbox home section */
				home?: boolean | null;
				/** Whether to show a button to search in all support resources via Crisp Overlay */
				overlay_search?: boolean | null;
				/** Whether to restrict the chatbox to show search via Crisp Overlay before the user can contact support */
				overlay_mode?: boolean | null;
				/** Whether to show a link to helpdesk in chatbox (if helpdesk is configured) */
				helpdesk_link?: boolean | null;
				/** Whether to restrict the chatbox to show the helpdesk view only, and disable chat (if helpdesk is configured) */
				helpdesk_only?: boolean | null;
				/** Helpdesk navigation mode in the chatbox (can be a deep navigation showing categories, then sections, then articles; or only frequently-read articles) */
				helpdesk_navigate?: string | null;
				/** Whether to show status banner, when status page reports as dead (if Status Page plugin is used) */
				status_health_dead?: boolean | null;
				/** Whether to check website domain before creating sessions or not */
				check_domain?: boolean | null;
				/** Which color theme to use */
				color_theme?: string | null;
				/** Which color mode to use */
				color_mode?: string | null;
				/** Which layout theme to use */
				layout_theme?: string | null;
				/** Which text theme to use */
				text_theme?: string | null;
				/** Which welcome message to display on chatbox open */
				welcome_message?: string | null;
				/** Which locale to enforce (can be blank for auto-detect, ISO 639-1) */
				locale?: string | null;
				/** Allowed pages (chatbox is visible only for those page URLs) */
				allowed_pages?: Array<string> | null;
				/** Blocked pages (chatbox is hidden for those page URLs) */
				blocked_pages?: Array<string> | null;
				/** Blocked countries (chatbox is hidden for those countries) */
				blocked_countries?: Array<string> | null;
				/** Blocked locales (chatbox is hidden for those locales, ISO 639-1) */
				blocked_locales?: Array<string> | null;
				/** Blocked IP addresses (chatbox is hidden for those IPs: IPv4 or IPv6, CIDR) */
				blocked_ips?: Array<string> | null;
				header_operators?: Array<CrispJsonValue> | null;
			} | null;
		} | null;
	};
	'settings.update': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'team.check': {
		/** Crisp accepted the call; it answered with no body. */
		success: true;
	};
	'team.get': {
		error?: boolean | null;
		reason?: string | null;
		/** Team identifier */
		data?: {
			/** Team identifier */
			team_id?: string | null;
			/** Team name */
			name?: string | null;
			/** Team emoji */
			emoji?: string | null;
			/** User identifiers of team operators */
			operators?: Array<string> | null;
			/** Team creation timestamp */
			created_at?: number | null;
			/** Team update timestamp */
			updated_at?: number | null;
		} | null;
	};
	'teams.list.list': {
		error?: boolean | null;
		reason?: string | null;
		/** Team identifier */
		data?: Array<{
			/** Team identifier */
			team_id?: string | null;
			/** Team name */
			name?: string | null;
			/** Team emoji */
			emoji?: string | null;
			/** User identifiers of team operators */
			operators?: Array<string> | null;
			/** Team creation timestamp */
			created_at?: number | null;
			/** Team update timestamp */
			updated_at?: number | null;
		}> | null;
	};
	'verify.key.create': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'verify.key.get': {
		error?: boolean | null;
		reason?: string | null;
		/** Secret verify key (if any) */
		data?: {
			/** Secret verify key (if any) */
			secret?: string | null;
		} | null;
	};
	'verify.settings.get': {
		error?: boolean | null;
		reason?: string | null;
		/** Whether user verification is enabled or not */
		data?: {
			/** Whether user verification is enabled or not */
			enabled?: boolean | null;
		} | null;
	};
	'verify.settings.update': {
		error?: boolean | null;
		reason?: string | null;
		data?: Record<string, CrispJsonValue> | null;
	};
	'visitors.count.get': {
		error?: boolean | null;
		reason?: string | null;
		/** Number of visitors currently on website */
		data?: {
			/** Number of visitors currently on website */
			count?: number | null;
			/** Number of active visitors currently on website (those actively browsing) */
			active?: number | null;
			/** Whether visitor sockets are limited or not (due to high traffic) */
			limited?: boolean | null;
		} | null;
	};
	'visitors.list.list': {
		error?: boolean | null;
		reason?: string | null;
		/** Session identifier for visitor */
		data?: Array<{
			/** Session identifier for visitor */
			session_id?: string | null;
			/** Inbox identifier for visitor (if any) */
			inbox_id?: string | null;
			/** Nickname for visitor */
			nickname?: string | null;
			/** Email for visitor */
			email?: string | null;
			/** Avatar for visitor */
			avatar?: string | null;
			/** Useragent as advertised by visitor browser */
			useragent?: string | null;
			/** Whether session is initiated or not */
			initiated?: boolean | null;
			/** Whether the user is actively browsing or not */
			active?: boolean | null;
			/** Last page browsed by visitor */
			last_page?: {
				/** Last page title */
				page_title?: string | null;
				/** Last page URL */
				page_url?: string | null;
			} | null;
			/** Geolocation for visitor */
			geolocation?: {
				/** Country code */
				country?: string | null;
				/** Region code */
				region?: string | null;
				/** City name */
				city?: string | null;
				/** Location coordinates */
				coordinates?: {
					/** Latitude coordinate */
					latitude?: number | null;
					/** Longitude coordinate */
					longitude?: number | null;
				} | null;
			} | null;
			/** Visitor timezone offset (UTC) */
			timezone?: number | null;
			/** Capabilities of the visitor device */
			capabilities?: Array<string> | null;
			/** Locales supported by visitor (ISO 639-1) */
			locales?: Array<string> | null;
		}> | null;
	};
	'visitors.map.get': {
		error?: boolean | null;
		reason?: string | null;
		data?:
			| (
					| {
							/** Visitors for geographical point */
							visitors?: {
								/** Number of visitors in geographical point */
								count?: number | null;
								/** The maximum count number as restricted by the API for calculations (may vary) */
								threshold?: number | null;
								/** Sessions associated to the geographical point */
								sessions?: Array<{
									/** Session identifier for session */
									session_id?: string | null;
									/** Nickname for session */
									nickname?: string | null;
									/** Email for session */
									email?: string | null;
									/** Avatar for session */
									avatar?: string | null;
									/** Whether session is initiated or not */
									initiated?: boolean | null;
									/** Whether the user is actively browsing or not */
									active?: boolean | null;
									/** Last page browsed by session */
									last_page?: {
										/** Last page title */
										page_title?: string | null;
										/** Last page URL */
										page_url?: string | null;
									} | null;
									/** Visitor timezone offset (UTC) */
									timezone?: number | null;
									/** Capabilities of the visitor device */
									capabilities?: Array<string> | null;
									/** Locales supported by visitor (ISO 639-1) */
									locales?: Array<string> | null;
								}> | null;
							} | null;
							/** Geolocation for geographical point */
							geolocation?: {
								/** Country code */
								country?: string | null;
								/** Region code */
								region?: string | null;
								/** City name */
								city?: string | null;
								/** Location coordinates */
								coordinates?: {
									/** Latitude coordinate */
									latitude?: number | null;
									/** Longitude coordinate */
									longitude?: number | null;
								} | null;
							} | null;
					  }
					| Array<{
							visitors?: {
								count?: number | null;
								threshold?: number | null;
								sessions?: Array<{
									session_id?: string | null;
									nickname?: string | null;
									email?: string | null;
									avatar?: string | null;
									initiated?: boolean | null;
									active?: boolean | null;
									last_page?: {
										page_title?: string | null;
										page_url?: string | null;
									} | null;
									timezone?: number | null;
									capabilities?: Array<string> | null;
									locales?: Array<string> | null;
								}> | null;
							} | null;
							geolocation?: {
								country?: string | null;
								region?: string | null;
								city?: string | null;
								coordinates?: {
									latitude?: number | null;
									longitude?: number | null;
								} | null;
							} | null;
					  }>
			  )
			| null;
	};
	'visitors.token.get': {
		error?: boolean | null;
		reason?: string | null;
		data?:
			| (
					| Array<{
							/** Session identifier */
							session_id?: string | null;
							/** Token value */
							token_id?: string | null;
					  }>
					| {
							session_id?: string | null;
					  }
			  )
			| null;
	};
	'website.check': {
		/** Crisp accepted the call; it answered with no body. */
		success: true;
	};
	'website.get': {
		error?: boolean | null;
		reason?: string | null;
		/** Website identifier */
		data?: {
			/** Website identifier */
			website_id?: string | null;
			/** Website name */
			name?: string | null;
			/** Website domain */
			domain?: string | null;
			/** Website custom logo image URL (can be blank) */
			logo?: string | null;
			/** Website verification status */
			verified?: boolean | null;
			/** Website institutional status */
			institutional?: boolean | null;
		} | null;
	};
};
