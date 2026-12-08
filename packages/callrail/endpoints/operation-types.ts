// Generated from CallRail's API reference (https://apidocs.callrail.com/llms-full.txt,
// fetched 2026-12-08); callrail-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type CallRailJsonValue =
	| null
	| boolean
	| number
	| string
	| CallRailJsonValue[]
	| { [key: string]: CallRailJsonValue | undefined };

export const CALLRAIL_OPERATION_IDS = [
	'accounts.get',
	'accounts.list',
	'callerIds.create',
	'callerIds.delete',
	'callerIds.get',
	'callerIds.list',
	'calls.get',
	'calls.getRecording',
	'calls.getTimeSeries',
	'calls.list',
	'calls.place',
	'calls.summarize',
	'calls.update',
	'companies.create',
	'companies.delete',
	'companies.get',
	'companies.list',
	'companies.updateMany',
	'conversations.get',
	'conversations.list',
	'formSubmissions.create',
	'formSubmissions.ignoreFields',
	'formSubmissions.list',
	'formSubmissions.summarize',
	'formSubmissions.update',
	'integrationFilters.create',
	'integrationFilters.delete',
	'integrationFilters.get',
	'integrationFilters.list',
	'integrationFilters.update',
	'integrations.create',
	'integrations.delete',
	'integrations.get',
	'integrations.list',
	'integrations.update',
	'leads.getTimeline',
	'leads.list',
	'messageFlows.create',
	'messageFlows.delete',
	'messageFlows.get',
	'messageFlows.list',
	'messageFlows.update',
	'messages.send',
	'notifications.create',
	'notifications.delete',
	'notifications.list',
	'notifications.update',
	'pageViews.listForCall',
	'smsThreads.get',
	'smsThreads.list',
	'smsThreads.update',
	'summaryEmails.create',
	'summaryEmails.delete',
	'summaryEmails.get',
	'summaryEmails.list',
	'summaryEmails.update',
	'tags.create',
	'tags.delete',
	'tags.list',
	'tags.update',
	'trackers.create',
	'trackers.delete',
	'trackers.get',
	'trackers.list',
	'trackers.update',
	'users.create',
	'users.delete',
	'users.get',
	'users.list',
	'users.update',
] as const;

export type CallRailOperationId = (typeof CALLRAIL_OPERATION_IDS)[number];

export type CallRailOperationInputs = {
	'accounts.get': {
		account_id: string;
	};
	'accounts.list': {
		/** `true` or `false` */
		hipaa_account?: boolean;
		page?: number;
		per_page?: number;
		sort?: string;
		order?: 'asc' | 'desc';
	};
	'callerIds.create': {
		account_id: string;
		/** Unique identifier for the company. */
		company_id: string;
		/** The telephone number to be verified with the Outbound Caller ID feature. */
		phone_number: string;
		/** A descriptive name for the Outbound Caller ID being created. */
		name: string;
	};
	'callerIds.delete': {
		account_id: string;
		caller_ids_id: string;
	};
	'callerIds.get': {
		account_id: string;
		caller_ids_id: string;
	};
	'callerIds.list': {
		account_id: string;
		/** If provided, only the caller IDs to belonging to this company will be returned. */
		company_id: string;
		page?: number;
		per_page?: number;
	};
	'calls.get': {
		account_id: string;
		call_id: string;
		fields?: string;
	};
	'calls.getRecording': {
		account_id: string;
		call_id: string;
	};
	'calls.getTimeSeries': {
		account_id: string;
		/** Accepts a Company ID. If provided, show results for calls to a single Company. */
		company_id?: string;
		/** Specify which data to return in request. Comma-separated list of the following: `total_calls`, `missed_calls`, `answered_calls`, `first_time_callers`, `formatted_average_duration`, `leads`. Defaults to `total_calls`. */
		fields?: string;
		/** If provided, show results for a specific device type. One of `desktop`, `mobile` or `all`. */
		device?: string;
		/** Specify the time interval to group response data. Should be one of `hour`, `day`, `week`, `month`, or `year`. Defaults to `day`. */
		interval?: string;
		/** If provided, only include time series data for calls lasting at least the specified duration. An integer representing seconds should be passed. */
		min_duration?: number;
		/** If provided, only include time series data for calls lasting at most the specified duration. An integer representing seconds should be passed. */
		max_duration?: number;
		/** If provided, only return calls that have had the given tag applied. This parameter can be provided as one or more comma-separated values `tags=A,B` for a single tag, or one or more array parameters `tags[]=A&tags[]=B`. */
		tags?: string;
		/** If provided, only return calls made to specific Trackers. This parameter must be provided as one or more array parameters. For example, `tracker_ids[]=TRK8154748ae6bd4e278a7cddd38a662f4f&tracker_ids[]=TRK8154748ae6bd4e278a7cddd38a662d5d`. */
		tracker_ids?: string;
		/** If provided, show results for a specific call direction. One of `inbound`, `outbound` or `all`. */
		direction?: string;
		/** If provided, show results for a specific answer status. One of `answered`, `missed`, `voicemail`, or `all`. */
		answer_status?: string;
		/** If provided, show results for either all first time callers, or for all non-first time callers. */
		first_time_callers?: boolean;
		/** Specify results that match a specific Lead Status. One of `good_lead`, `not_a_lead`, `not_scored`. */
		lead_status?: string;
		/** Accepts a User ID. If provided, show results for calls to a specific Agent. */
		agent?: number;
	};
	'calls.list': {
		account_id: string;
		/** If provided, only return calls to tracking numbers belonging to this company. */
		company_id?: string;
		/** If provided, only return calls to this specific tracking number. */
		tracker_id?: string;
		/** See [Filtering by Date](https://apidocs.callrail.com/v3/filtering.md) for more info. */
		date_range?: string;
		/** `first_call`, `missed`, `abandoned`, `voicemails`, `inbound`, `outbound`, or `voice_assist` */
		call_type?: string;
		/** `answered`, `missed`, or `voicemail` */
		answer_status?: string;
		/** `desktop` or `mobile` */
		device?: string;
		/** `inbound` or `outbound` */
		direction?: string;
		/** `good_lead`, `not_a_lead`, or `not_scored` */
		lead_status?: string;
		/** Only return calls lasting at least this many seconds. A non-negative integer. */
		min_duration?: string;
		/** Only return calls lasting at most this many seconds. A non-negative integer. */
		max_duration?: string;
		/** This parameter can be provided as `tags=A` for a single tag, or `tags[]=A&tags[]=B` to return calls tagged with either tag A or tag B. */
		tags?: string;
		page?: number;
		per_page?: number;
		relative_pagination?: boolean;
		offset?: number;
		sort?: string;
		order?: 'asc' | 'desc';
		fields?: string;
		search?: string;
		/** The complete next_page URL returned by CallRail for relative pagination. */
		nextPageUrl?: string;
	};
	'calls.place': {
		account_id: string;
		caller_id: string | number;
		/** The customer’s phone number that will receive the outbound phone call once the business is connected. Must be a valid 10 digit US or Canadian number. */
		customer_phone_number: string;
		/** The phone number belonging to the business that is initially connected to the call before dialing the customer. Must be a valid 10 digit US or Canadian number. */
		business_phone_number: string;
		/** Specifies whether or not to record the call being created. */
		recording_enabled?: boolean;
		/** A URL referencing an audio file that will be played for the customer when the call is answered. */
		outbound_greeting_recording_url?: string;
		/** A string of text that will be read to the customer when the call is answered. */
		outbound_greeting_text?: string;
		/** The user ID of the agent to be assigned to the call. */
		agent_id?: string;
	};
	'calls.summarize': {
		account_id: string;
		/** Accepts a Company ID. If provided, show results for calls to a single Company. */
		company_id?: string;
		/** If provided, group call summary data by specific characteristic. One of `source`, `tracker`, `keywords`, `campaign`, `referrer`, `landing_page`, `company` or `company_id`. */
		group_by?: string;
		/** Specify which data to return in request. Comma-separated list of the following: `total_calls`, `missed_calls`, `answered_calls`, `first_time_callers`, `average_duration`, `formatted_average_duration`, `leads`. Defaults to `total_calls` */
		fields?: string;
		/** If provided, show results for a specific device type. One of `desktop`, `mobile` or `all`. */
		device?: string;
		/** If provided, only include summary data for calls lasting at least the specified duration. An integer representing seconds should be passed. */
		min_duration?: number;
		/** If provided, only include summary data for calls lasting at most the specified duration. An integer representing seconds should be passed. */
		max_duration?: number;
		/** If provided, only return calls that have had the given tag applied. This parameter can be provided as one or more comma-separated values `tags=A,B` for a single tag, or one or more array parameters `tags[]=A&tags[]=B`. */
		tags?: string;
		/** If provided, only return calls made to specific Trackers. This parameter must be provided as one or more array parameters. For example, `tracker_ids[]=TRK8154748ae6bd4e278a7cddd38a662f4f&tracker_ids[]=TRK8154748ae6bd4e278a7cddd38a662d5d`. */
		tracker_ids?: string;
		/** If provided, show results for a specific call direction. One of `inbound`, `outbound` or `all`. */
		direction?: string;
		/** If provided, show results for a specific answer status. One of `answered`, `missed`, `voicemail`, or `all`. */
		answer_status?: string;
		/** If provided, show results for either all first time callers, or for all non-first time callers. */
		first_time_callers?: boolean;
		/** Specify results that match a specific Lead Status. One of `good_lead`, `not_a_lead`, `not_scored`. */
		lead_status?: string;
		/** Accepts a User ID. If provided, show results for calls to a specific Agent. */
		agent?: number;
	};
	'calls.update': {
		account_id: string;
		call_id: string;
		/** Array of tag names to associate with this call. See the documentation for [Tag](https://apidocs.callrail.com/v3/tags.md). New tags will be created if the request contains a tag that doesn't exist in the company currently. */
		tags?: Array<string>;
		/** Any text notes to associate with this call. */
		note?: string;
		/** A number representing the monetary value of this call. This can be formatted with or without a dollar sign. Both "$1.00" and "1.00" are acceptable. */
		value?: string;
		/** A string representing a valid lead status. One of `"good_lead"`, `"not_a_lead"`, or `null`. If a call has a lead status of `"previously_marked_good_lead"`, attempting to set the lead_status to `"good_lead"` will result in a 400 error. */
		lead_status?: string;
		/** When set to true, any tags passed in the parameters will be added to the tags already present on the call. When set to false or not specified, any tags passed in the parameters will replace tags already present on the call. */
		append_tags?: boolean;
		/** Updates the name of the lead associated with the call. */
		customer_name?: string;
		/** When set to true, this marks the specified call as spam. If the call is in the current billing cycle, it will remove the call from your call log, and also from your reports and billing. It will also "challenge" the caller in the future. You cannot remove spam status via the API. You can remove… */
		spam?: boolean;
	};
	'companies.create': {
		account_id: string;
		/** Company name. */
		name: string;
		/** Time Zone configured for this company. [See List of Timezones](https://apidocs.callrail.com/v3/time-zones.md). */
		time_zone?: string;
	};
	'companies.delete': {
		account_id: string;
		company_id: string;
	};
	'companies.get': {
		account_id: string;
		company_id: string;
	};
	'companies.list': {
		account_id: string;
		/** `active` or `disabled` */
		status?: string;
		page?: number;
		per_page?: number;
		sort?: string;
		order?: 'asc' | 'desc';
	};
	'companies.updateMany': {
		account_id: string;
		/** Turns external form capture feature on or off for this company. */
		external_form_capture?: boolean;
	};
	'conversations.get': {
		account_id: string;
		conversation_id: string;
		fields?: string;
	};
	'conversations.list': {
		account_id: string;
		/** Limit response to conversations belonging to a single company. */
		company_id?: string;
		/** See [Filtering by Date](https://apidocs.callrail.com/v3/filtering.md) for more info. */
		date_range?: string;
		/** `active`, `archived`, `spam`, or `inbox`. Spam conversations are excluded unless you filter for them by name. */
		state?: string;
		page?: number;
		per_page?: number;
		fields?: string;
		search?: string;
	};
	'formSubmissions.create': {
		account_id: string;
		/** Unique identifier for the company associated with the form submission. */
		company_id: string;
		/** Name of the referring entity, e.g. google_paid. */
		referrer: string;
		/** URL for the referring entity */
		referring_url: string;
		/** The page that user landed on from the referring entity */
		landing_page_url: string;
		/** The URL that the form was submitted to */
		form_url: string;
		/** Object that captures all of the form fields and values */
		form_data: Record<string, CallRailJsonValue>;
		/** Unique identifier for the session related to the form submission. A session_id can be provided instead of the referrer, referring_url, and landing_page_url */
		session_id?: string;
	};
	'formSubmissions.ignoreFields': {
		account_id: string;
		/** List of string company ids to configure the ignored fields for. Passing `["all"]` instead of ids will apply the ignored fields to all companies in the target account */
		company_ids: Array<string>;
		/** List of field names to ignore when capturing form submissions */
		field_names: Array<CallRailJsonValue>;
	};
	'formSubmissions.list': {
		account_id: string;
		/** See [Filtering by Date](https://apidocs.callrail.com/v3/filtering.md) for more info. */
		date_range?: string;
		/** any valid company id for which you have access */
		company_id?: string;
		/** set this to true to return only form submissions that have a lead associated with them */
		person_lead?: string;
		/** `good_lead`, `not_a_lead`, or `not_scored` */
		lead_status?: string;
		/** This parameter can be provided as `tags=A` for a single tag, or `tags[]=A&tags[]=B` to return forms tagged with either tag A or tag B. */
		tags?: string;
		page?: number;
		per_page?: number;
		sort?: string;
		order?: 'asc' | 'desc';
		fields?: string;
	};
	'formSubmissions.summarize': {
		account_id: string;
		/** Accepts a Company ID. If provided, show results for forms to a single Company. */
		company_id?: string;
		/** If provided, group call summary data by specific characteristic. One of `source`, `keywords`, `campaign`, `referrer`, `landing_page`, `form_name` or `company` (Note: `company` is only available for the Agency-level endpoint) */
		group_by?: string;
		/** Specify which data to return in request. Comma-separated list of the following: `total_forms`, `first_forms`, `leads`. Defaults to `total_forms` */
		fields?: string;
		/** If provided, only return forms that have had the given tag applied. This parameter can be provided as one or more comma-separated values `tags=A,B` for a single tag, or one or more array parameters `tags[]=A&tags[]=B`. */
		tags?: string;
		/** If provided, only return forms made to specific custom forms. This parameter can be provided as one or more comma-separated values `custom_form_ids=FORca9e613babbb48b5b984a8732a25d1f8,FORca0e724babbb59b5b984a8733a36d2f0`, or one or more array parameters… */
		custom_form_ids?: string;
		/** The URL the form was submitted to. */
		form_URL?: string;
		/** Specify results that match a specific Lead Status. One of `good_lead`, `not_a_lead`, `not_scored`. */
		lead_status?: string;
	};
	'formSubmissions.update': {
		account_id: string;
		form_submission_id: string;
		/** Array of tag names to associate with this form submission. See the documentation for [Tag](https://apidocs.callrail.com/v3/tags.md). New tags will be created if the request contains a tag that doesn't exist in the company currently. */
		tags?: Array<string>;
		/** Any text notes to associate with this form submission. */
		note?: string;
		/** A number representing the monetary value of this form submission. This can be formatted with or without a dollar sign. Both "$1.00" and "1.00" are acceptable. */
		value?: string;
		/** A string representing a valid lead status. One of `"good_lead"`, `"not_a_lead"`, or `null`. If a form submission has a lead status of `"previously_marked_good_lead"`, attempting to set the lead_status to `"good_lead"` will result in a 400 error. */
		lead_status?: string;
		/** When set to true, any tags passed in the parameters will be added to the tags already present on the form submission. When set to false or not specified, any tags passed in the parameters will replace tags already present on the form submission. */
		append_tags?: boolean;
	};
	'integrationFilters.create': {
		account_id: string;
		/** The unique ID for the company associated with the integration filter. */
		company_id?: string;
		/** The unique ID for the integration associated with the integration filter. */
		integration_id?: number;
		/** The list of tracker IDs the integration filter is scoped to, if applicable. */
		tracker_ids?: Array<CallRailJsonValue>;
		/** The type of calls which will activate the integration filter. Can be one of: `null`, `first_call`, `vm`, `missed_and_vm`. (vm => voicemail) */
		call_type?: string;
		/** The minimum duration in seconds that will activate the integration filter. */
		min_duration?: number;
		/** The maximum duration in seconds that will activate the integration filter. */
		max_duration?: number;
		/** The lead status that will activate the integration filter. Can be either `good_lead` or `not_a_lead`. */
		lead_status?: number;
	};
	'integrationFilters.delete': {
		account_id: string;
		integration_triggers_id: string;
	};
	'integrationFilters.get': {
		account_id: string;
		integration_triggers_id: string;
	};
	'integrationFilters.list': {
		account_id: string;
		/** Ensures results contain integration filters and integrations belonging to a single company. */
		company_id: string;
		page?: number;
		per_page?: number;
	};
	'integrationFilters.update': {
		account_id: string;
		integration_trigger_id: string;
		/** The integration filter is scoped to the tracker ids present in this array. */
		tracker_ids?: Array<CallRailJsonValue>;
		/** The type of calls which will activate the integration filter. Can be one of: `null`, `first_call`, `vm`, `missed_and_vm`. (vm => voicemail) */
		call_type?: string;
		/** The minimum duration in seconds that will activate the integration filter. */
		min_duration?: string;
		/** The maximum duration in seconds that will activate the integration filter. */
		max_duration?: string;
		/** The lead status that will activate the integration filter. Can be either `good_lead` or `not_a_lead`. */
		lead_status?: number;
	};
	'integrations.create': {
		account_id: string;
		/** Unique identifier for the integration object. */
		company_id?: string;
		/** The type of integration represented by the object. One of "Webhooks" or "Custom". */
		type?: string;
		/** An object containing specific information about the configuration for the integration. The contents of this object will vary depending on the integration `type`. See the documentation for [Integration Configuration](https://apidocs.callrail.com/v3/configuring-integrations.md). */
		config?: Record<string, CallRailJsonValue>;
	};
	'integrations.delete': {
		account_id: string;
		integration_id: string;
	};
	'integrations.get': {
		account_id: string;
		integration_id: string;
		fields?: string;
	};
	'integrations.list': {
		account_id: string;
		/** Ensures results contain integrations belonging to a single company. */
		company_id: string;
		page?: number;
		per_page?: number;
		fields?: string;
	};
	'integrations.update': {
		account_id: string;
		integration_id: string;
		fields?: string;
		/** A valid integration state. One of "active", or "disabled". */
		state?: string;
		/** An object containing specific information about the configuration for the integration. The contents of this object will vary depending on the integration `type`. See the documentation for [Integration Configuration](https://apidocs.callrail.com/v3/configuring-integrations.md). */
		config?: Record<string, CallRailJsonValue>;
		/** Optional. When `true`, generates a new `signing_key` for the company and replaces the existing one. **Consult [Rotating the Signing Key](https://apidocs.callrail.com/v3/rotating-the-signing-key.md) before executing**. Only valid for Webhooks integrations and returns `400` for other types.… */
		rotate_signing_key?: boolean;
	};
	'leads.getTimeline': {
		agency_id: string;
		lead_id: string;
		/** Page number for pagination. Default: 1 */
		page?: number;
		/** Number of records per page. Default: 100, Min: 1, Max: 250 */
		per_page?: number;
		/** Comma-separated list of fields to include in timeline events. */
		fields?: string;
		sort?: string;
		order?: 'asc' | 'desc';
	};
	'leads.list': {
		account_id: string;
		/** Limit results to leads belonging to a single company. */
		company_id?: string;
		/** Only return leads with exactly this phone number, for example `+14045551234`. Must be a valid E.164 phone number; an invalid number returns `400 Bad Request`. A phone number can match one lead in each company. */
		phone_number?: string;
		/** Only return leads with exactly this email address. Matching ignores case and leading or trailing whitespace. */
		email?: string;
		page?: number;
		per_page?: number;
		sort?: string;
		order?: 'asc' | 'desc';
		fields?: string;
	};
	'messageFlows.create': {
		account_id: string;
		/** Unique identifier for the company that owns the message flow. */
		company_id: string;
		/** The name of the message flow. Must be unique. */
		name: string;
		/** A string ID of the first step in the message flow. */
		initial_step_id: string;
		/** An object where the key of each object attribute is the same value as the `id` of the step. Each step type has its own distinct format. See the documentation for [Configuring message flows](https://apidocs.callrail.com/v3/configuring-message-flows.md) for more details. */
		steps: Record<string, CallRailJsonValue>;
	};
	'messageFlows.delete': {
		account_id: string;
		message_flow_id: string;
	};
	'messageFlows.get': {
		account_id: string;
		message_flow_id: string;
	};
	'messageFlows.list': {
		account_id: string;
		/** Unique identifier for the company that owns the message flows. */
		company_id?: string;
		page?: number;
		per_page?: number;
	};
	'messageFlows.update': {
		account_id: string;
		message_flow_id: string;
		/** The name of the message flow. Must be unique. */
		name?: string;
		/** A string ID of the first step in the message flow. */
		initial_step_id?: string;
		/** An object where the key of each object attribute is the same value as the `id` of the step. Each step type has its own distinct format. See the documentation for [Configuring message flows](https://apidocs.callrail.com/v3/configuring-message-flows.md). */
		steps?: Record<string, CallRailJsonValue>;
	};
	'messages.send': {
		account_id: string;
		/** An ID indicating which company the message belongs to. */
		company_id: string;
		/** Tracking phone number used to send this message to the customer. Must be a valid 10 digit US or Canadian number. Note: `tracking_number` is optional if there is an existing conversation with the `customer_phone_number` specified in the request. */
		tracking_number: string;
		/** The customer’s phone number this message will be delivered to. Must be a valid 10 digit US or Canadian number. */
		customer_phone_number: string;
		/** Message body being sent to the customer. This string must be limited to 140 characters. */
		content: string;
		/** A publicly accessible URL pointing to the media file to attach to the message. When provided, the message will be sent as MMS. Supported media types are JPEG, PNG, and GIF. Maximum file size is 5MB. */
		media_url?: string;
		/** A media file uploaded via `multipart/form-data` to attach to the message. When provided, the message will be sent as MMS. Supported media types are JPEG, PNG, and GIF. Maximum file size is 5MB. */
		media_file?: FileInput;
	};
	'notifications.create': {
		account_id: string;
		/** Indicates the user to receive these notifications. If neither an `email` or `user_id` is specified in the request, the notification will be assigned to the authorized user. */
		user_id?: string;
		/** Indicates the email-only user to receive these notifications. If the notification is being created for an email-only user, a `company_id` or `tracker_id` must also be specified and only a type of `send_email` is allowed. If neither an `email` or `user_id` is specified in the request, the… */
		email?: string;
		/** Limit this notification to calls/sms to the specified agent. If not specified, this notification is not limited by agent. This field does not assign the notification to the agent. To assign a notification to a specific user, use the `user_id` field. */
		agent_id?: string;
		/** Limit this notification to the specified company. If not specified, this notification is not limited by company. */
		company_id?: string;
		/** Limit this notification to the specified tracker. If not specified, this notification is not limited by tracker. */
		tracker_id?: string;
		/** Whether or not notifications are enabled for incoming calls. When enabled, `alert_type` becomes required. */
		call_enabled?: boolean;
		/** Whether or not notifications are enabled for incoming text messages. */
		sms_enabled?: boolean;
		/** Selects the type of call that triggers this notification. One of "all", "first_call", "missed_and_vm", "vm_only". Required when `call_enabled` is true. */
		alert_type?: string;
		/** Whether or not notifications will be sent via the desktop web application. */
		send_desktop?: boolean;
		/** Whether or not notifications will be sent via email. */
		send_email?: boolean;
		/** Whether or not notifications will be sent via mobile push notification. */
		send_push?: boolean;
		/** Limit call notifications to calls matching any of the specified tag names. */
		tags?: Array<string>;
	};
	'notifications.delete': {
		account_id: string;
		notification_id: string;
	};
	'notifications.list': {
		account_id: string;
		/** `send_desktop`, `send_email`, or `send_push` */
		notification_type?: string;
		page?: number;
		per_page?: number;
		/** List notifications for the specified user. */
		user_id?: string;
		/** List notifications for the specified email-only user. */
		email?: string;
	};
	'notifications.update': {
		account_id: string;
		notification_id: string;
		/** Limit this notification to the specified company. If not specified, this notification is not limited by company. */
		company_id?: string;
		/** Limit this notification to the specified tracker. If not specified, this notification is not limited by tracker. */
		tracker_id?: string;
		/** Whether or not notifications are enabled for incoming calls. When enabled, "alert_type" becomes required. */
		call_enabled?: boolean;
		/** Whether or not notifications are enabled for incoming text messages. */
		sms_enabled?: boolean;
		/** Selects the type of call that triggers this notification. One of "all", "first_call", "missed_and_vm", "vm_only". Required when `call_enabled` is true. */
		alert_type?: string;
		/** Whether or not notifications will be sent via the desktop web application. */
		send_desktop?: boolean;
		/** Whether or not notifications will be sent via email. */
		send_email?: boolean;
		/** Whether or not notifications will be sent via mobile push notification. */
		send_push?: boolean;
		/** Limit call notifications to calls matching any of the specified tag names. */
		tags?: Array<string>;
	};
	'pageViews.listForCall': {
		account_id: string;
		call_id: string;
		page?: number;
		per_page?: number;
	};
	'smsThreads.get': {
		account_id: string;
		thread_id: string;
		/** Page number to retrieve (default: 1). */
		page?: number;
		/** Number of messages per page (default: 100, max: 100). */
		per_page?: number;
		/** If `true`, includes error details for messages that failed. */
		with_msg_errors?: boolean;
		fields?: string;
	};
	'smsThreads.list': {
		account_id: string;
		/** Limit response to threads belonging to a single company. */
		company_id?: string;
		/** Filter threads by date range. Valid values: `recent`, `today`, `yesterday`, `last_7_days`, `last_30_days`, `this_month`, `last_month`, `this_year`, `last_year`, `all_time`. */
		date_range?: string;
		/** Filter threads starting from this date (YYYY-MM-DD format). Must be used with `end_date`. */
		start_date?: string;
		/** Filter threads up to this date (YYYY-MM-DD format). Must be used with `start_date`. */
		end_date?: string;
		/** Search threads by customer phone number, customer name, or tag name. */
		search?: string;
		page?: number;
		per_page?: number;
		fields?: string;
	};
	'smsThreads.update': {
		account_id: string;
		thread_id: string;
		/** Notes associated with the SMS thread. */
		notes?: string;
		/** Value associated with the SMS thread (e.g., "$5.00"). */
		value?: string;
		/** Array of tag names to assign to the SMS thread. If `append_tags` is not set, this will replace all existing tags. */
		tags?: Array<string>;
		/** If `true`, the tags provided will be appended to existing tags. If `false` or not provided, tags will replace existing tags. */
		append_tags?: boolean;
		/** Lead qualification status. One of "good_lead", "not_a_lead", or `null`. */
		lead_qualification?: string;
	};
	'summaryEmails.create': {
		account_id: string;
		/** Unique identifier for the company. If left blank for a email only user, an error will be returned; otherwise, the summary email settings will be assigned to the Account for the specified account's/company's summary emails. */
		company_id?: string;
		/** The frequency at which the emails are sent. Can be one of "daily", "weekly", or "monthly". */
		frequency: Array<CallRailJsonValue>;
		/** An object that contains further configuration for the specified companies summary emails. This object has keys for at least one of `summary_statistics`, `top_sources`, `top_keywords`, and `call_log`, with boolean values set to true or false. */
		config: Record<string, CallRailJsonValue>;
		/** Indicates the user to receive these summary emails. */
		user_id?: string;
		/** Indicates the email-only user to receive these summary emails. Either an `email` or `user_id` is required. */
		email?: string;
		/** Lead status can be one of 'Lead', 'Not a Lead', 'Not Scored', or 'All'. */
		filters?: Record<string, CallRailJsonValue>;
	};
	'summaryEmails.delete': {
		account_id: string;
		summary_email_id: string;
	};
	'summaryEmails.get': {
		account_id: string;
		summary_email_id: string;
	};
	'summaryEmails.list': {
		account_id: string;
		/** If provided, only return summary email records configured for the specified frequency. ("daily", "weekly", or "monthly") */
		frequency?: Array<CallRailJsonValue>;
		/** Unique identifier for the company. If left blank, Account summary email settings will be fetched. */
		company_id?: string;
		/** If provided, only return summary email records configured for the specified email-only user. */
		user_id?: string;
		/** If provided, only return summary email records configured for the specified user. */
		email?: string;
		page?: number;
		per_page?: number;
	};
	'summaryEmails.update': {
		account_id: string;
		summary_email_id: string;
		/** The frequency at which the emails are sent. An array that can include any value of "daily", "weekly", or "monthly". If present, only the frequencies listed in the call will be subscribed to, other frequencies will be unsubscribed from. If omitted, the update parameters will apply to the current… */
		frequency?: Array<CallRailJsonValue>;
		/** An object that contains further configuration for the specified companies summary emails. This object has keys for at least one of `summary_statistics`, `top_sources`, `top_keywords`, and `call_log`, with boolean values set to true or false. */
		config: Record<string, CallRailJsonValue>;
		/** Lead status can be one of 'Lead', 'Not a Lead', 'Not Scored', or 'All'. */
		filters?: Record<string, CallRailJsonValue>;
	};
	'tags.create': {
		account_id: string;
		/** The name of the tag formatted for display. */
		name: string;
		/** Unique identifier for the company. Required if `tag_level=company` or if `tag_level` is left blank. */
		company_id?: string;
		/** The name reference from the available colors. See [Available Colors](https://apidocs.callrail.com/v3/available-colors.md). */
		color?: string;
		/** If `tag_level=account`, creates a tag that applies to all companies in the target account. These tags can only be created and edited by administrators since these tag settings apply to all companies. If left blank, a company-level tag will be created. */
		tag_level?: string;
	};
	'tags.delete': {
		account_id: string;
		tag_id: string;
	};
	'tags.list': {
		account_id: string;
		/** If provided, only return tags belonging to this company. */
		company_id?: string;
		/** If provided, only return tags that are `enabled` or `disabled`. */
		status?: string;
		/** If provided, only return tags at the specified level (`company` or `account`). You cannot use a filter of `tag_level=account` and a `company_id` filter in the same request. */
		tag_level?: string;
		page?: number;
		per_page?: number;
		sort?: string;
		order?: 'asc' | 'desc';
	};
	'tags.update': {
		account_id: string;
		tag_id: string;
		/** The name of the tag formatted for display. Editing a tag will change the tag in every place it’s currently assigned. */
		name?: string;
		/** The name reference from the available colors. See [Available Colors](https://apidocs.callrail.com/v3/available-colors.md). */
		color?: string;
		/** Indicates whether the tag should be available for use (`false`) or not (`true`). Once you disable a tag, it can't be applied to any new interactions. It will not be removed from any interactions it's already been applied to. */
		disabled?: string;
	};
	'trackers.create': {
		account_id: string;
		name: string;
		type: 'session' | 'source';
		/** An ID indicating which company the tracker belongs to. */
		company_id: string;
		call_flow: Record<string, CallRailJsonValue>;
		/** An object describing what happens when a tracking number receives a new inbound text message. `sms_enabled` must be `true` to use a message flow. See [Configuring message flows](https://apidocs.callrail.com/v3/configuring-message-flows.md) for more information. */
		message_flow?: Record<string, CallRailJsonValue>;
		/** How many phone numbers to allocate to this tracker. Must be between 4 and 50. */
		pool_size?: number;
		/** An object describing constraints for provisioning tracking phone numbers. See [Requesting a Number](https://apidocs.callrail.com/v3/requesting-a-number.md). */
		pool_numbers?: Record<string, CallRailJsonValue>;
		source:
			| (string | Record<string, CallRailJsonValue>)
			| Record<string, CallRailJsonValue>;
		/** The telephone number(s) to target for replacement on your website. When this Tracker applies, this number will be replaced with a tracking phone number. No formatting is required, as the script will search for all possible formats. If no swap targets are provided, the destination number will be… */
		swap_targets?: Array<string>;
		whisper_message?: string;
		/** Allows text messages to be sent and received by this tracker. This setting is currently only supported for local phone numbers in the US and Canada. */
		sms_enabled?: boolean;
		/** An object describing what constraints the tracking phone number should have. See [Requesting a Number](https://apidocs.callrail.com/v3/requesting-a-number.md). */
		tracking_number?: Record<string, CallRailJsonValue>;
		/** The Campaign Name for this tracker. This can only be set for source trackers. */
		campaign_name?: string;
	};
	'trackers.delete': {
		account_id: string;
		tracker_id: string;
	};
	'trackers.get': {
		account_id: string;
		tracker_id: string;
		fields?: string;
	};
	'trackers.list': {
		account_id: string;
		/** Limit response to trackers belonging to a single company. */
		company_id?: string;
		page?: number;
		per_page?: number;
		sort?: string;
		order?: 'asc' | 'desc';
		fields?: string;
		search?: string;
	};
	'trackers.update': {
		account_id: string;
		tracker_id: string;
		/** Name of the tracker. */
		name?: string;
		/** The count of phone numbers to allocate to this pool. To prevent unexpected loss of live phone numbers, this size can only be increased. *Numbers may not be available immediately after updating pool size. */
		pool_size?: number;
		/** A 'Whisper Message' is a short message that plays to the call recipient before the call is connected. The caller does not hear this message. If the whisper message contains `[source]`, it will whisper the detected source of the caller. */
		whisper_message?: string;
		/** The telephone number(s) to target for replacement on your website. When this Tracker applies, this number will be replaced with a tracking phone number. No formatting is required, as the script will search for all possible formats. If no swap targets are provided, the destination number will be… */
		swap_targets?: Array<string>;
		/** An object describing what happens to the customer's call. See [Configuring Call Flows](https://apidocs.callrail.com/v3/configuring-call-flows.md). */
		call_flow?: Record<string, CallRailJsonValue>;
		/** An object describing what happens when a tracking number receives a new inbound text message. `sms_enabled` must be `true` to use a message flow. See [Configuring message flows](https://apidocs.callrail.com/v3/configuring-message-flows.md) for more information. */
		message_flow?: Record<string, CallRailJsonValue>;
		source?:
			| (string | Record<string, CallRailJsonValue>)
			| Record<string, CallRailJsonValue>;
		/** Allows text messages to be sent and received by this tracker. This setting is currently only supported for local phone numbers in the US and Canada. */
		sms_enabled?: boolean;
		replace_tracking_number?: string;
		/** The Campaign Name for this tracker. This can only be set for source trackers. */
		campaign_name?: string;
	};
	'users.create': {
		account_id: string;
		/** The user’s first name. */
		first_name: string;
		/** The user’s last name. */
		last_name: string;
		/** The email address the user will use to log in to CallRail and receive call or text message notifications. */
		email: string;
		/** What level of access the user should have to your CallRail Account or Companies. One of "admin", "reporting", or "manager". */
		role: string;
		/** A list of company IDs that the user should be able to access. */
		companies: Array<CallRailJsonValue>;
	};
	'users.delete': {
		account_id: string;
		user_id: string;
	};
	'users.get': {
		account_id: string;
		user_id: string;
	};
	'users.list': {
		account_id: string;
		/** Limit response to users belonging to a single company. */
		company_id?: string;
		page?: number;
		per_page?: number;
		sort?: string;
		order?: 'asc' | 'desc';
		search?: string;
	};
	'users.update': {
		account_id: string;
		user_id: string;
		/** The user’s first name. Names can only be managed for the user associated with the API Key used in the request. API requests to manage other user's names will result in an error. */
		first_name?: string;
		/** The user’s last name. Names can only be managed for the user associated with the API Key used in the request. API requests to manage other user's names will result in an error. */
		last_name?: string;
		/** The email address the user will use to log in to CallRail and receive call or text message notifications. The user's `current_password` must be provided in the request in order to update their email address. Email can only be managed for the user associated with the API Key used in the request.… */
		email?: string;
		/** The password used to log in to CallRail. Passwords cannot be updated via the API - they can only be reset or changed in the app UI. Please refer to our support articles for instructions on how to… */
		current_password?: string;
		/** A list of company IDs that the user should be able to access. To remove a user from one or more companies, only include company IDs the user should be able to access. Account Administrator users have access to all companies in the account. Company access can only be managed for users with roles… */
		companies?: Array<CallRailJsonValue>;
	};
};

export type CallRailOperationOutputs = {
	'accounts.get': {
		id?: string | null;
		name?: string | null;
		outbound_recording_enabled?: boolean | null;
		hipaa_account?: boolean | null;
	};
	'accounts.list': {
		page?: number | null;
		per_page?: number | null;
		total_pages?: number | null;
		total_records?: number | null;
		accounts?: Array<{
			id?: string | null;
			name?: string | null;
			outbound_recording_enabled?: boolean | null;
			hipaa_account?: boolean | null;
		}> | null;
	};
	'callerIds.create': {
		id?: number | null;
		phone_number?: string | null;
		name?: string | null;
		verified?: boolean | null;
		created_at?: string | null;
		validation_code?: string | null;
	};
	'callerIds.delete': {
		/** CallRail accepted the call; it answered with no body. */
		success: true;
	};
	'callerIds.get': Record<string, CallRailJsonValue>;
	'callerIds.list': {
		page?: number | null;
		per_page?: number | null;
		total_pages?: number | null;
		total_records?: number | null;
		caller_ids?: Array<{
			id?: number | null;
			phone_number?: string | null;
			name?: string | null;
			verified?: boolean | null;
			created_at?: string | null;
			validation_code?: string | null;
		}> | null;
	};
	'calls.get': {
		answered?: boolean | null;
		business_phone_number?: CallRailJsonValue | null;
		customer_city?: string | null;
		customer_country?: string | null;
		customer_name?: string | null;
		customer_phone_number?: string | null;
		customer_state?: string | null;
		direction?: string | null;
		duration?: number | null;
		id?: string | null;
		recording?: string | null;
		recording_duration?: string | null;
		recording_player?: string | null;
		start_time?: string | null;
		tracking_phone_number?: string | null;
		voicemail?: boolean | null;
		agent_email?: string | null;
	};
	'calls.getRecording': {
		url?: string | null;
	};
	'calls.getTimeSeries': {
		start_date?: string | null;
		end_date?: string | null;
		time_zone?: string | null;
		total_results?: {
			total_calls?: number | null;
			missed_calls?: number | null;
			answered_calls?: number | null;
			first_time_callers?: number | null;
			average_duration?: number | null;
			formatted_average_duration?: string | null;
			leads?: number | null;
		} | null;
		data?: Array<{
			date?: string | null;
			total_calls?: number | null;
			missed_calls?: number | null;
			answered_calls?: number | null;
			first_time_callers?: number | null;
			average_duration?: number | null;
			formatted_average_duration?: string | null;
			leads?: number | null;
		}> | null;
	};
	'calls.list': {
		page?: number | null;
		per_page?: number | null;
		total_pages?: number | null;
		total_records?: number | null;
		calls?: Array<{
			answered?: boolean | null;
			business_phone_number?: CallRailJsonValue | null;
			customer_city?: string | null;
			customer_country?: string | null;
			customer_name?: string | null;
			customer_phone_number?: string | null;
			customer_state?: string | null;
			direction?: string | null;
			duration?: number | null;
			id?: string | null;
			recording?: string | null;
			recording_duration?: string | null;
			recording_player?: string | null;
			start_time?: string | null;
			tracking_phone_number?: string | null;
			voicemail?: boolean | null;
			agent_email?: string | null;
		}> | null;
		next_page?: string | null;
		has_next_page?: boolean | null;
	};
	'calls.place': {
		answered?: CallRailJsonValue | null;
		business_phone_number?: string | null;
		customer_city?: string | null;
		customer_country?: string | null;
		customer_name?: CallRailJsonValue | null;
		customer_phone_number?: string | null;
		customer_state?: string | null;
		direction?: string | null;
		duration?: CallRailJsonValue | null;
		id?: string | null;
		recording?: CallRailJsonValue | null;
		recording_duration?: CallRailJsonValue | null;
		start_time?: string | null;
		tracking_phone_number?: string | null;
		voicemail?: boolean | null;
	};
	'calls.summarize': {
		start_date?: string | null;
		end_date?: string | null;
		time_zone?: string | null;
		total_results?: {
			total_calls?: number | null;
		} | null;
		grouped_by?: string | null;
		grouped_results?: Array<{
			key?: string | null;
			total_calls?: number | null;
			missed_calls?: number | null;
			answered_calls?: number | null;
			first_time_callers?: number | null;
			average_duration?: number | null;
			formatted_average_duration?: string | null;
			leads?: number | null;
		}> | null;
	};
	'calls.update': {
		answered?: boolean | null;
		business_phone_number?: CallRailJsonValue | null;
		customer_city?: string | null;
		customer_country?: string | null;
		customer_name?: string | null;
		customer_phone_number?: string | null;
		customer_state?: string | null;
		direction?: string | null;
		duration?: number | null;
		id?: string | null;
		recording?: string | null;
		recording_duration?: string | null;
		start_time?: string | null;
		tracking_phone_number?: string | null;
		voicemail?: boolean | null;
	};
	'companies.create': {
		id?: string | null;
		name?: string | null;
		status?: string | null;
		time_zone?: string | null;
		created_at?: string | null;
		disabled_at?: CallRailJsonValue | null;
		dni_active?: CallRailJsonValue | null;
		script_url?: string | null;
		callscribe_enabled?: boolean | null;
		lead_scoring_enabled?: boolean | null;
		swap_exclude_jquery?: CallRailJsonValue | null;
		swap_ppc_override?: CallRailJsonValue | null;
		swap_landing_override?: CallRailJsonValue | null;
		swap_cookie_duration?: number | null;
		swap_cookie_duration_unit?: string | null;
		callscore_enabled?: boolean | null;
		keyword_spotting_enabled?: boolean | null;
		premium_ci_enabled?: boolean | null;
	};
	'companies.delete': {
		/** CallRail accepted the call; it answered with no body. */
		success: true;
	};
	'companies.get': {
		id?: string | null;
		name?: string | null;
		status?: string | null;
		time_zone?: string | null;
		created_at?: string | null;
		disabled_at?: CallRailJsonValue | null;
		dni_active?: boolean | null;
		script_url?: string | null;
		callscore_enabled?: boolean | null;
		lead_scoring_enabled?: boolean | null;
		swap_exclude_jquery?: CallRailJsonValue | null;
		swap_ppc_override?: CallRailJsonValue | null;
		swap_landing_override?: CallRailJsonValue | null;
		swap_cookie_duration?: number | null;
		swap_cookie_duration_unit?: string | null;
		callscribe_enabled?: boolean | null;
		keyword_spotting_enabled?: boolean | null;
		form_capture?: boolean | null;
		premium_ci_enabled?: boolean | null;
	};
	'companies.list': {
		page?: number | null;
		per_page?: number | null;
		total_pages?: number | null;
		total_records?: number | null;
		companies?: Array<{
			id?: string | null;
			name?: string | null;
			status?: string | null;
			time_zone?: string | null;
			created_at?: string | null;
			disabled_at?: CallRailJsonValue | null;
			dni_active?: boolean | null;
			script_url?: string | null;
			callscribe_enabled?: boolean | null;
			lead_scoring_enabled?: boolean | null;
			swap_exclude_jquery?: CallRailJsonValue | null;
			swap_ppc_override?: CallRailJsonValue | null;
			swap_landing_override?: CallRailJsonValue | null;
			swap_cookie_duration?: number | null;
			swap_cookie_duration_unit?: string | null;
			callscore_enabled?: boolean | null;
			keyword_spotting_enabled?: boolean | null;
			form_capture?: boolean | null;
			premium_ci_enabled?: boolean | null;
		}> | null;
	};
	'companies.updateMany': {
		updated_records?: number | null;
	};
	'conversations.get': Record<string, CallRailJsonValue>;
	'conversations.list': {
		page?: number | null;
		per_page?: number | null;
		total_pages?: number | null;
		total_records?: number | null;
		conversations?: Array<{
			id?: string | null;
			company_id?: string | null;
			initial_tracker_id?: string | null;
			current_tracker_id?: string | null;
			customer_name?: string | null;
			customer_phone_number?: string | null;
			initial_tracking_number?: string | null;
			current_tracking_number?: string | null;
			last_message_at?: string | null;
			state?: string | null;
			company_time_zone?: string | null;
			formatted_customer_phone_number?: string | null;
			formatted_initial_tracking_number?: string | null;
			formatted_current_tracking_number?: string | null;
			formatted_customer_name?: string | null;
			recent_messages?: Array<{
				direction?: string | null;
				content?: string | null;
				created_at?: string | null;
				type?: string | null;
				media_urls?: Array<CallRailJsonValue> | null;
			}> | null;
		}> | null;
	};
	'formSubmissions.create': {
		id?: string | null;
		company_id?: string | null;
		person_id?: string | null;
		form_data?: {
			phone_number?: string | null;
			report?: string | null;
			last_sighting?: string | null;
		} | null;
		form_url?: string | null;
		landing_page_url?: string | null;
		referrer?: string | null;
		referring_url?: string | null;
		submitted_at?: string | null;
		first_form?: boolean | null;
	};
	'formSubmissions.ignoreFields': {
		message?: string | null;
	};
	'formSubmissions.list': {
		page?: number | null;
		per_page?: number | null;
		total_pages?: number | null;
		total_records?: number | null;
		form_submissions?: Array<{
			id?: string | null;
			company_id?: string | null;
			person_id?: string | null;
			form_data?: {
				name?: string | null;
				email?: string | null;
				phone?: string | null;
				contact_method?: string | null;
				best_time_to_call?: string | null;
			} | null;
			form_url?: string | null;
			landing_page_url?: string | null;
			referrer?: string | null;
			referring_url?: string | null;
			submitted_at?: string | null;
			first_form?: boolean | null;
			customer_phone_number?: string | null;
			customer_name?: string | null;
			customer_email?: string | null;
			formatted_customer_phone_number?: string | null;
			formatted_customer_name?: string | null;
			source?: string | null;
			keywords?: string | null;
			campaign?: string | null;
			medium?: string | null;
			milestones?: {
				first_touch?: {
					event_date?: string | null;
					ad_position?: CallRailJsonValue | null;
					campaign?: string | null;
					device?: string | null;
					keywords?: string | null;
					landing?: string | null;
					landing_page_url_params?: {
						campaign?: string | null;
						keywords?: string | null;
						gclid?: string | null;
					} | null;
					match_type?: CallRailJsonValue | null;
					medium?: string | null;
					referrer?: string | null;
					referrer_url_params?: Record<string, CallRailJsonValue> | null;
					session_browser?: string | null;
					url_utm_params?: Record<string, CallRailJsonValue> | null;
					source?: string | null;
				} | null;
				lead_created?: {
					event_date?: string | null;
					ad_position?: CallRailJsonValue | null;
					campaign?: string | null;
					device?: string | null;
					keywords?: string | null;
					landing?: string | null;
					landing_page_url_params?: {
						campaign?: string | null;
						keywords?: string | null;
						gclid?: string | null;
					} | null;
					match_type?: CallRailJsonValue | null;
					medium?: string | null;
					referrer?: string | null;
					referrer_url_params?: Record<string, CallRailJsonValue> | null;
					session_browser?: string | null;
					url_utm_params?: Record<string, CallRailJsonValue> | null;
					source?: string | null;
				} | null;
				qualified?: {
					event_date?: string | null;
					ad_position?: CallRailJsonValue | null;
					campaign?: string | null;
					device?: string | null;
					keywords?: string | null;
					landing?: string | null;
					landing_page_url_params?: {
						campaign?: string | null;
						keywords?: string | null;
						gclid?: string | null;
					} | null;
					match_type?: CallRailJsonValue | null;
					medium?: string | null;
					referrer?: string | null;
					referrer_url_params?: Record<string, CallRailJsonValue> | null;
					session_browser?: string | null;
					url_utm_params?: Record<string, CallRailJsonValue> | null;
					source?: string | null;
				} | null;
				last_touch?: {
					event_date?: string | null;
					ad_position?: CallRailJsonValue | null;
					campaign?: CallRailJsonValue | null;
					device?: string | null;
					keywords?: CallRailJsonValue | null;
					landing?: string | null;
					landing_page_url_params?: Record<string, CallRailJsonValue> | null;
					match_type?: CallRailJsonValue | null;
					medium?: string | null;
					referrer?: string | null;
					referrer_url_params?: Record<string, CallRailJsonValue> | null;
					session_browser?: string | null;
					url_utm_params?: Record<string, CallRailJsonValue> | null;
					source?: string | null;
				} | null;
			} | null;
		}> | null;
	};
	'formSubmissions.summarize': {
		start_date?: string | null;
		end_date?: string | null;
		time_zone?: string | null;
		total_results?: {
			total_forms?: number | null;
			first_forms?: number | null;
			leads?: number | null;
		} | null;
		grouped_by?: string | null;
		grouped_results?: Array<{
			key?: string | null;
			total_forms?: number | null;
			first_forms?: number | null;
			leads?: number | null;
		}> | null;
	};
	'formSubmissions.update': {
		id?: string | null;
		company_id?: string | null;
		person_id?: string | null;
		form_data?: {
			phone_number?: string | null;
			report?: string | null;
			last_sighting?: string | null;
		} | null;
		form_url?: string | null;
		landing_page_url?: string | null;
		referrer?: string | null;
		referring_url?: string | null;
		submitted_at?: string | null;
		first_form?: boolean | null;
	};
	'integrationFilters.create': {
		id?: number | null;
		company_id?: string | null;
		integration_id?: number | null;
		tracker_ids?: Array<string> | null;
		call_type?: string | null;
		min_duration?: number | null;
		max_duration?: CallRailJsonValue | null;
		lead_status?: CallRailJsonValue | null;
		integration?: {
			id?: number | null;
			type?: string | null;
		} | null;
	};
	'integrationFilters.delete': {
		/** CallRail accepted the call; it answered with no body. */
		success: true;
	};
	'integrationFilters.get': Record<string, CallRailJsonValue>;
	'integrationFilters.list': {
		page?: number | null;
		per_page?: number | null;
		total_pages?: number | null;
		total_records?: number | null;
		integration_criteria?: Array<{
			id?: number | null;
			company_id?: string | null;
			integration_id?: CallRailJsonValue | null;
			tracker_ids?: Array<CallRailJsonValue> | null;
			call_type?: CallRailJsonValue | null;
			min_duration?: CallRailJsonValue | null;
			max_duration?: CallRailJsonValue | null;
			lead_status?: number | null;
			integration?: {
				id?: CallRailJsonValue | null;
				type?: string | null;
			} | null;
		}> | null;
	};
	'integrationFilters.update': {
		id?: number | null;
		company_id?: string | null;
		integration_id?: number | null;
		tracker_ids?: Array<string> | null;
		call_type?: string | null;
		min_duration?: number | null;
		max_duration?: CallRailJsonValue | null;
		lead_status?: CallRailJsonValue | null;
		integration?: {
			id?: number | null;
			type?: string | null;
		} | null;
	};
	'integrations.create': {
		id?: number | null;
		type?: string | null;
		state?: string | null;
		config?: {
			pre_call_webhook?: Array<string> | null;
		} | null;
		signing_key?: string | null;
	};
	'integrations.delete': {
		/** CallRail accepted the call; it answered with no body. */
		success: true;
	};
	'integrations.get': Record<string, CallRailJsonValue>;
	'integrations.list': {
		page?: number | null;
		per_page?: number | null;
		total_pages?: number | null;
		total_records?: number | null;
		integrations?: Array<{
			id?: number | null;
			config?: {
				api_key?: string | null;
			} | null;
			state?: string | null;
			type?: string | null;
		}> | null;
	};
	'integrations.update': {
		id?: number | null;
		config?: {
			pre_call_webhook?: Array<string> | null;
		} | null;
		state?: string | null;
		type?: string | null;
	};
	'leads.getTimeline': {
		page?: number | null;
		per_page?: number | null;
		total_pages?: number | null;
		total_records?: number | null;
		lead?: {
			customer_name?: string | null;
			customer_phone_number?: string | null;
			total_interactions?: number | null;
			first_touch?: {
				touchpoint_type?: string | null;
				source?: string | null;
				medium?: string | null;
				created_at?: string | null;
			} | null;
			last_touch?: {
				touchpoint_type?: string | null;
				created_at?: string | null;
			} | null;
			lead_creation?: {
				touchpoint_type?: string | null;
				source?: string | null;
				lead_creation_time?: string | null;
			} | null;
			lead_qualification?: {
				touchpoint_type?: string | null;
				source?: string | null;
				created_at?: string | null;
			} | null;
			tags?: Array<{
				id?: string | null;
				name?: string | null;
				color?: string | null;
			}> | null;
			convert_assist?: {
				id?: string | null;
				created_at?: string | null;
				last_interaction_id?: string | null;
				last_interaction_type?: string | null;
				interaction_count?: number | null;
				status?: string | null;
				answers?: Array<{
					answer_key?: string | null;
					answer_text?: string | null;
				}> | null;
			} | null;
			voice_assist?: boolean | null;
			transcript?: boolean | null;
			source?: string | null;
			medium?: string | null;
			campaign?: CallRailJsonValue | null;
			landing_page_url?: string | null;
			referrer_url?: CallRailJsonValue | null;
			click_id?: CallRailJsonValue | null;
		} | null;
		timeline?: Array<{
			type?: string | null;
			id?: string | null;
			event_date?: string | null;
			customer_name?: string | null;
			customer_phone_number?: string | null;
			direction?: string | null;
			duration?: number | null;
			answered?: boolean | null;
		}> | null;
	};
	'leads.list': {
		page?: number | null;
		per_page?: number | null;
		total_pages?: number | null;
		total_records?: number | null;
		leads?: Array<{
			id?: string | null;
			name?: string | null;
			phone?: string | null;
			email?: string | null;
			created_at?: string | null;
			company_id?: string | null;
			company_name?: string | null;
		}> | null;
	};
	'messageFlows.create': {
		id?: string | null;
		name?: string | null;
		updated_at?: string | null;
		tracker_ids?: Array<CallRailJsonValue> | null;
		initial_step_id?: string | null;
		steps?: {
			MFS6fa29e4c8b1347fcbf2e8d9731b7061d?: {
				id?: string | null;
				type?: string | null;
				initial_step?: boolean | null;
				next_step_id?: string | null;
				tag_ids?: Array<number> | null;
			} | null;
			MFS0dcb13a29ae64f14a8c9eaf4e932b5d7?: {
				id?: string | null;
				type?: string | null;
				initial_step?: boolean | null;
				next_step_id?: CallRailJsonValue | null;
				message?: string | null;
				first_text?: boolean | null;
			} | null;
		} | null;
	};
	'messageFlows.delete': {
		/** CallRail accepted the call; it answered with no body. */
		success: true;
	};
	'messageFlows.get': {
		id?: string | null;
		name?: string | null;
		updated_at?: string | null;
		tracker_ids?: Array<string> | null;
		initial_step_id?: string | null;
		steps?: {
			MFS6fa29e4c8b1347fcbf2e8d9731b7061d?: {
				id?: string | null;
				type?: string | null;
				initial_step?: boolean | null;
				next_step_id?: string | null;
				branches?: Array<{
					times?: Array<{
						day?: string | null;
						end_time?: string | null;
						start_time?: string | null;
					}> | null;
					next_step_id?: string | null;
				}> | null;
			} | null;
			MFS0dcb13a29ae64f14a8c9eaf4e932b5d7?: {
				id?: string | null;
				type?: string | null;
				initial_step?: boolean | null;
				next_step_id?: string | null;
				message?: string | null;
				first_text?: boolean | null;
			} | null;
			MFSab81c45d290947e1b6ec18f0cd3a9b23?: {
				id?: string | null;
				type?: string | null;
				initial_step?: boolean | null;
				next_step_id?: CallRailJsonValue | null;
				tag_ids?: Array<number> | null;
			} | null;
		} | null;
	};
	'messageFlows.list': {
		page?: number | null;
		per_page?: number | null;
		total_pages?: number | null;
		total_records?: number | null;
		'message-flows'?: Array<{
			id?: string | null;
			name?: string | null;
			updated_at?: string | null;
			tracker_ids?: Array<string> | null;
		}> | null;
	};
	'messageFlows.update': {
		id?: string | null;
		name?: string | null;
		updated_at?: string | null;
		tracker_ids?: Array<CallRailJsonValue> | null;
		initial_step_id?: string | null;
		steps?: {
			MFS6fa29e4c8b1347fcbf2e8d9731b7061d?: {
				id?: string | null;
				type?: string | null;
				initial_step?: boolean | null;
				next_step_id?: string | null;
				tag_ids?: Array<number> | null;
			} | null;
			MFS0dcb13a29ae64f14a8c9eaf4e932b5d7?: {
				id?: string | null;
				type?: string | null;
				initial_step?: boolean | null;
				next_step_id?: CallRailJsonValue | null;
				message?: string | null;
				first_text?: boolean | null;
			} | null;
		} | null;
	};
	'messages.send': {
		id?: string | null;
		company_id?: string | null;
		initial_tracker_id?: string | null;
		current_tracker_id?: string | null;
		customer_name?: string | null;
		customer_phone_number?: string | null;
		initial_tracking_number?: string | null;
		current_tracking_number?: string | null;
		last_message_at?: CallRailJsonValue | null;
		state?: string | null;
		company_time_zone?: string | null;
		formatted_customer_phone_number?: string | null;
		formatted_initial_tracking_number?: string | null;
		formatted_current_tracking_number?: string | null;
		formatted_customer_name?: string | null;
		recent_messages?: Array<{
			direction?: string | null;
			content?: string | null;
			created_at?: string | null;
			type?: string | null;
			media_urls?: Array<CallRailJsonValue> | null;
		}> | null;
	};
	'notifications.create': {
		id?: number | null;
		user_id?: string | null;
		alert_type?: string | null;
		call_enabled?: boolean | null;
		company_id?: string | null;
		company_name?: string | null;
		send_desktop?: boolean | null;
		send_email?: boolean | null;
		send_push?: boolean | null;
		sms_enabled?: boolean | null;
		tracker_id?: string | null;
		tracker_name?: string | null;
	};
	'notifications.delete': {
		/** CallRail accepted the call; it answered with no body. */
		success: true;
	};
	'notifications.list': {
		page?: number | null;
		per_page?: number | null;
		total_pages?: number | null;
		total_records?: number | null;
		notifications?: Array<{
			id?: number | null;
			user_id?: string | null;
			alert_type?: string | null;
			call_enabled?: boolean | null;
			company_id?: string | null;
			name?: string | null;
			send_desktop?: boolean | null;
			send_email?: boolean | null;
			send_push?: boolean | null;
			sms_enabled?: boolean | null;
			tracker_id?: CallRailJsonValue | null;
		}> | null;
	};
	'notifications.update': {
		id?: number | null;
		user_id?: string | null;
		alert_type?: string | null;
		call_enabled?: boolean | null;
		company_id?: string | null;
		company_name?: string | null;
		send_desktop?: boolean | null;
		send_email?: boolean | null;
		send_push?: boolean | null;
		sms_enabled?: boolean | null;
		tracker_id?: string | null;
		tracker_name?: string | null;
	};
	'pageViews.listForCall': {
		page?: number | null;
		per_page?: number | null;
		total_pages?: number | null;
		total_records?: number | null;
		page_views?: Array<{
			referrer_url?: string | null;
			page_url?: string | null;
			created_at?: string | null;
		}> | null;
	};
	'smsThreads.get': {
		id?: string | null;
		notes?: CallRailJsonValue | null;
		tags?: Array<string> | null;
		value?: number | null;
		lead_qualification?: string | null;
		company_id?: string | null;
		initial_tracker_id?: string | null;
		current_tracker_id?: string | null;
		customer_name?: string | null;
		customer_phone_number?: string | null;
		initial_tracking_number?: string | null;
		current_tracking_number?: string | null;
		last_message_at?: string | null;
		state?: string | null;
		company_time_zone?: string | null;
		formatted_customer_phone_number?: string | null;
		formatted_initial_tracking_number?: string | null;
		formatted_current_tracking_number?: string | null;
		formatted_customer_name?: string | null;
		page?: number | null;
		per_page?: number | null;
		total_pages?: number | null;
		total_records?: number | null;
		messages?: Array<{
			id?: string | null;
			content?: string | null;
			created_at?: string | null;
			status?: CallRailJsonValue | null;
			direction?: string | null;
			message_type?: string | null;
			media_urls?: Array<string> | null;
		}> | null;
	};
	'smsThreads.list': {
		page?: number | null;
		per_page?: number | null;
		total_pages?: number | null;
		total_records?: number | null;
		sms_threads?: Array<{
			id?: string | null;
			notes?: CallRailJsonValue | null;
			tags?: Array<string> | null;
			value?: number | null;
			lead_qualification?: string | null;
			company_id?: string | null;
			initial_tracker_id?: string | null;
			current_tracker_id?: string | null;
			customer_name?: string | null;
			customer_phone_number?: string | null;
			initial_tracking_number?: string | null;
			current_tracking_number?: string | null;
			state?: string | null;
			company_time_zone?: string | null;
		}> | null;
	};
	'smsThreads.update': {
		id?: string | null;
		notes?: string | null;
		tags?: Array<string> | null;
		value?: number | null;
		lead_qualification?: string | null;
		company_id?: string | null;
		initial_tracker_id?: string | null;
		current_tracker_id?: string | null;
		customer_name?: string | null;
		customer_phone_number?: string | null;
		initial_tracking_number?: string | null;
		current_tracking_number?: string | null;
		state?: string | null;
		company_time_zone?: string | null;
	};
	'summaryEmails.create': {
		id?: string | null;
		scope?: {
			id?: string | null;
			type?: string | null;
			name?: string | null;
		} | null;
		frequency?: Array<string> | null;
		filters?: {
			lead_status?: string | null;
		} | null;
		config?: {
			summary_statistics?: boolean | null;
			top_sources?: boolean | null;
			top_keywords?: boolean | null;
			call_log?: boolean | null;
		} | null;
		user?: {
			id?: string | null;
			name?: string | null;
			email?: string | null;
		} | null;
	};
	'summaryEmails.delete': {
		/** CallRail accepted the call; it answered with no body. */
		success: true;
	};
	'summaryEmails.get': {
		id?: string | null;
		scope?: {
			id?: string | null;
			type?: string | null;
			name?: string | null;
		} | null;
		frequency?: Array<string> | null;
		config?: {
			summary_statistics?: boolean | null;
			top_sources?: boolean | null;
			top_keywords?: boolean | null;
			call_log?: boolean | null;
		} | null;
		user?: {
			id?: string | null;
			name?: string | null;
			email?: string | null;
		} | null;
	};
	'summaryEmails.list': {
		page?: number | null;
		per_page?: number | null;
		total_pages?: number | null;
		total_records?: number | null;
		summary_emails?: Array<{
			id?: string | null;
			scope?: {
				id?: string | null;
				type?: string | null;
				name?: string | null;
			} | null;
			frequency?: Array<string> | null;
			config?: {
				summary_statistics?: boolean | null;
				top_sources?: boolean | null;
				top_keywords?: boolean | null;
				call_log?: boolean | null;
			} | null;
			user?: {
				id?: string | null;
				name?: string | null;
				email?: string | null;
			} | null;
		}> | null;
	};
	'summaryEmails.update': {
		id?: string | null;
		scope?: {
			id?: string | null;
			type?: string | null;
			name?: string | null;
		} | null;
		frequency?: Array<string> | null;
		filters?: {
			lead_status?: string | null;
		} | null;
		config?: {
			summary_statistics?: boolean | null;
			top_sources?: boolean | null;
			top_keywords?: boolean | null;
			call_log?: boolean | null;
		} | null;
		user?: {
			id?: string | null;
			name?: string | null;
			email?: string | null;
		} | null;
	};
	'tags.create': {
		id?: string | null;
		name?: string | null;
		tag_level?: string | null;
		color?: string | null;
		background_color?: string | null;
		company_id?: string | null;
		status?: string | null;
		created_at?: string | null;
	};
	'tags.delete': {
		/** CallRail accepted the call; it answered with no body. */
		success: true;
	};
	'tags.list': {
		page?: number | null;
		per_page?: number | null;
		total_pages?: number | null;
		total_records?: number | null;
		tags?: Array<{
			id?: number | null;
			name?: string | null;
			tag_level?: string | null;
			color?: string | null;
			background_color?: string | null;
			company_id?: string | null;
			status?: string | null;
			created_at?: string | null;
		}> | null;
	};
	'tags.update': {
		id?: string | null;
		name?: string | null;
		tag_level?: string | null;
		color?: string | null;
		background_color?: string | null;
		company_id?: string | null;
		status?: string | null;
		created_at?: string | null;
	};
	'trackers.create': {
		id?: string | null;
		name?: string | null;
		type?: string | null;
		status?: string | null;
		destination_number?: string | null;
		tracking_numbers?: Array<string> | null;
		whisper_message?: string | null;
		sms_supported?: boolean | null;
		sms_enabled?: boolean | null;
		company?: {
			id?: string | null;
			name?: string | null;
		} | null;
		call_flow?: {
			type?: string | null;
			recording_enabled?: boolean | null;
			destination_number?: string | null;
			greeting_text?: string | null;
		} | null;
		source?: {
			google?: Array<string> | null;
			bing?: Array<string> | null;
			yahoo?: Array<string> | null;
		} | null;
		created_at?: string | null;
		disabled_at?: CallRailJsonValue | null;
	};
	'trackers.delete': {
		/** CallRail accepted the call; it answered with no body. */
		success: true;
	};
	'trackers.get': {
		id?: string | null;
		name?: string | null;
		type?: string | null;
		status?: string | null;
		destination_number?: string | null;
		tracking_numbers?: Array<string> | null;
		whisper_message?: string | null;
		sms_enabled?: boolean | null;
		sms_supported?: boolean | null;
		company?: {
			id?: string | null;
			name?: string | null;
		} | null;
		call_flow?: {
			type?: string | null;
			recording_enabled?: boolean | null;
			destination_number?: string | null;
			greeting_text?: string | null;
		} | null;
		source?: {
			type?: string | null;
			search_engine?: string | null;
			search_type?: string | null;
		} | null;
		created_at?: string | null;
		disabled_at?: CallRailJsonValue | null;
	};
	'trackers.list': {
		page?: number | null;
		per_page?: number | null;
		total_pages?: number | null;
		total_records?: number | null;
		trackers?: Array<{
			id?: string | null;
			name?: string | null;
			type?: string | null;
			status?: string | null;
			destination_number?: string | null;
			tracking_numbers?: Array<string> | null;
			whisper_message?: CallRailJsonValue | null;
			sms_enabled?: boolean | null;
			sms_supported?: boolean | null;
			company?: {
				id?: string | null;
				name?: string | null;
			} | null;
			call_flow?: {
				type?: string | null;
				recording_enabled?: boolean | null;
				destination_number?: string | null;
				greeting_text?: string | null;
			} | null;
			source?: {
				type?: string | null;
				search_engine?: string | null;
				search_type?: string | null;
			} | null;
			created_at?: string | null;
			disabled_at?: CallRailJsonValue | null;
		}> | null;
	};
	'trackers.update': {
		id?: string | null;
		name?: string | null;
		type?: string | null;
		status?: string | null;
		destination_number?: string | null;
		tracking_numbers?: Array<string> | null;
		whisper_message?: string | null;
		sms_supported?: boolean | null;
		sms_enabled?: boolean | null;
		company?: {
			id?: string | null;
			name?: string | null;
		} | null;
		call_flow?: {
			type?: string | null;
			recording_enabled?: boolean | null;
			destination_number?: string | null;
			greeting_text?: string | null;
		} | null;
		source?: {
			google?: Array<string> | null;
			bing?: Array<string> | null;
		} | null;
		created_at?: string | null;
		disabled_at?: CallRailJsonValue | null;
	};
	'users.create': {
		email?: string | null;
		id?: string | null;
		created_at?: string | null;
		role?: string | null;
		first_name?: string | null;
		last_name?: string | null;
		name?: string | null;
		companies?: Array<{
			id?: string | null;
			name?: string | null;
		}> | null;
	};
	'users.delete': {
		/** CallRail accepted the call; it answered with no body. */
		success: true;
	};
	'users.get': {
		email?: string | null;
		id?: string | null;
		created_at?: string | null;
		role?: string | null;
		first_name?: string | null;
		last_name?: string | null;
		name?: string | null;
		companies?: Array<{
			id?: string | null;
			name?: string | null;
		}> | null;
	};
	'users.list': {
		page?: number | null;
		per_page?: number | null;
		total_pages?: number | null;
		total_records?: number | null;
		users?: Array<{
			email?: string | null;
			id?: string | null;
			created_at?: string | null;
			role?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			name?: string | null;
			companies?: Array<{
				id?: string | null;
				name?: string | null;
			}> | null;
		}> | null;
	};
	'users.update': {
		email?: string | null;
		id?: string | null;
		created_at?: string | null;
		role?: string | null;
		first_name?: string | null;
		last_name?: string | null;
		name?: string | null;
		companies?: Array<{
			id?: string | null;
			name?: string | null;
		}> | null;
	};
};
