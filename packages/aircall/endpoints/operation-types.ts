// Generated from the Aircall API reference (https://developers.aircall.io/api-references,
// fetched 2026-12-08); aircall-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type AircallJsonValue =
	| null
	| boolean
	| number
	| string
	| AircallJsonValue[]
	| { [key: string]: AircallJsonValue | undefined };

export const AIRCALL_OPERATION_IDS = [
	'calls.archive',
	'calls.comment',
	'calls.dial',
	'calls.dialInWorkspace',
	'calls.get',
	'calls.getActionItems',
	'calls.getCustomSummaryResult',
	'calls.getEvaluations',
	'calls.getPlaybookResult',
	'calls.getPredictedCsat',
	'calls.getRealtimeTranscription',
	'calls.getSentiments',
	'calls.getSummary',
	'calls.getTopics',
	'calls.getTranscription',
	'calls.list',
	'calls.pauseRecording',
	'calls.resumeRecording',
	'calls.search',
	'calls.sendInsightCards',
	'calls.tag',
	'calls.transfer',
	'calls.unarchive',
	'company.get',
	'configuration.create',
	'configuration.deleteMany',
	'configuration.list',
	'connection.ping',
	'contacts.create',
	'contacts.delete',
	'contacts.get',
	'contacts.list',
	'contacts.search',
	'contacts.update',
	'conversations.assign',
	'conversations.close',
	'conversations.get',
	'conversations.list',
	'conversations.markRead',
	'conversations.markUnread',
	'conversations.reopen',
	'emailDetails.create',
	'emailDetails.delete',
	'emailDetails.update',
	'engagements.list',
	'messages.send',
	'messages.sendGroup',
	'messages.sendGroupInWorkspace',
	'messages.sendInWorkspace',
	'messages.sendWhatsApp',
	'messages.sendWhatsAppInWorkspace',
	'numbers.get',
	'numbers.getRegistrationStatus',
	'numbers.getWhatsappStatus',
	'numbers.list',
	'numbers.update',
	'phoneDetails.create',
	'phoneDetails.delete',
	'phoneDetails.update',
	'recording.deleteMany',
	'tags.create',
	'tags.delete',
	'tags.get',
	'tags.list',
	'tags.update',
	'teams.addUser',
	'teams.create',
	'teams.delete',
	'teams.get',
	'teams.list',
	'teams.removeUser',
	'templates.list',
	'users.create',
	'users.delete',
	'users.get',
	'users.getAvailability',
	'users.list',
	'users.listAvailability',
	'users.listNumbers',
	'users.update',
	'voicemail.deleteMany',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.list',
	'webhooks.update',
] as const;

export type AircallOperationId = (typeof AIRCALL_OPERATION_IDS)[number];

export type AircallOperationInputs = {
	'calls.archive': {
		id: number;
	};
	'calls.comment': {
		id: number;
		/** Content of the Comment. Emojis are removed from Comments. */
		content?: string;
	};
	'calls.dial': {
		id: number;
		/** Unique identifier of the Number to use for the call. Mandatory field. */
		number_id: number;
		/** The number to dial in E.164 format . Mandatory field. */
		to: string;
	};
	'calls.dialInWorkspace': {
		id: number;
		/** The phone number to dial in E.164 format . Mandatory field. */
		to: string;
	};
	'calls.get': {
		id: number;
		fetch_contact?: boolean;
		fetch_short_urls?: boolean;
		fetch_call_timeline?: boolean;
		fetch_aiva_conv?: boolean;
	};
	'calls.getActionItems': {
		call_id: number;
	};
	'calls.getCustomSummaryResult': {
		call_id: number;
	};
	'calls.getEvaluations': {
		call_id: number;
	};
	'calls.getPlaybookResult': {
		call_id: number;
	};
	'calls.getPredictedCsat': {
		call_id: number;
	};
	'calls.getRealtimeTranscription': {
		call_id: number;
	};
	'calls.getSentiments': {
		call_id: number;
	};
	'calls.getSummary': {
		call_id: number;
	};
	'calls.getTopics': {
		call_id: number;
	};
	'calls.getTranscription': {
		call_id: number;
		/** Transcription mode. Can be async or realtime . */
		mode?: string;
	};
	'calls.list': {
		/** Set a minimal creation date for Calls (UNIX timestamp). */
		from?: string;
		/** Set a maximal creation date for Calls (UNIX timestamp). */
		to?: string;
		/** Reorder entries by created_at . Can be asc or desc . Default value is asc */
		order?: string;
		/** When set to true , adds contacts details in response. */
		fetch_contact?: boolean;
		/** When set to true , adds short urls in response. */
		fetch_short_urls?: boolean;
		/** When set to true , it will ivr_options_selected at the same level of the call */
		fetch_call_timeline?: boolean;
		/** When set to true , it will return ai_voice_agents at the same level of each call */
		fetch_aiva_conv?: boolean;
		page?: number;
		per_page?: number;
	};
	'calls.pauseRecording': {
		id: number;
	};
	'calls.resumeRecording': {
		id: number;
	};
	'calls.search': {
		/** Set a minimal creation date for Calls (UNIX timestamp). */
		from?: string;
		/** Set a maximal creation date for Calls (UNIX timestamp). */
		to?: string;
		/** Reorder entries by created_at . Can be asc or desc . Default value is asc . */
		order?: string;
		/** Direction of the Calls. If specified, can be inbound or outbound . */
		direction?: string;
		/** Unique ID of the User who made or received Calls. */
		user_id?: number;
		/** The calling or receiving phone number of Calls. */
		phone_number?: string;
		/** Array of Tags IDs. Implemented as an AND condition: Aircall will search for Calls matching all the tags present in this array. */
		tags?: Array<number>;
		/** When set to true , adds contacts details in response. */
		fetch_contact?: boolean;
		/** When set to true , adds short urls in response. */
		fetch_short_urls?: boolean;
		/** When set to true , it will return ivr_options_selected at the same level of the call */
		fetch_call_timeline?: boolean;
		/** When set to true , it will return ai_voice_agents at the same level of each call */
		fetch_aiva_conv?: boolean;
		page?: number;
		per_page?: number;
	};
	'calls.sendInsightCards': {
		id: number;
		/** Represents lines displayed on the Insight Card. Please check the following tables to see how to structure this object. */
		contents?: Array<{
			type?: string;
			text?: string;
			link?: string;
		}>;
	};
	'calls.tag': {
		id: number;
		/** Array of Tag IDs. */
		tags?: Array<number>;
	};
	'calls.transfer': {
		id: number;
		/** Unique identifier of the User the Call will be transferred to. */
		user_id?: number;
		/** Unique identifier of the Team the Call will be transferred to. */
		team_id?: string;
		/** External phone number the Call will be transferred to. Format must be e164 . More information in the dedicated phone numbers format section. */
		number?: string;
		/** Specify dispatching strategy on team transfer, only values 'random', 'simultaneous' and 'longest_idle' are accepted. This parameter is optional if not specified 'simultaneous' strategy is implicitly used. */
		dispatching_strategy?: string;
	};
	'calls.unarchive': {
		id: number;
	};
	'company.get': Record<string, never>;
	'configuration.create': {
		id: number;
		/** The callback URL used to receive message status updates and inbound messages from the recipient. Optional field */
		callbackUrl?: string;
		/** The channel to configure the number for. Allowed values: sms , whatsapp . Defaults to sms . Optional field */
		type?: string;
	};
	'configuration.deleteMany': {
		id: number;
	};
	'configuration.list': {
		id: number;
	};
	'connection.ping': Record<string, never>;
	'contacts.create': {
		/** Can't be blank if defined. Can’t exceed 255 characters */
		first_name?: string;
		/** Can't be blank if defined. Can’t exceed 255 characters */
		last_name?: string;
		/** Can't be blank if defined. */
		information?: string;
		/** Array of phone_numbers objects. Mandatory field. For each phone_number, label and value must be set. Limit of 20 phone numbers, beyond, a 400 error will be returned */
		phone_numbers: Array<{
			label: string;
			value: string;
		}>;
		/** Array of email address objects. For each email, label and value must be set. Limit of 20 emails, beyond, a 400 error will be returned */
		emails?: Array<{
			label?: string;
			value?: string;
		}>;
		/** Can't be blank if defined. Can’t exceed 255 characters */
		company_name?: string;
	};
	'contacts.delete': {
		id: number;
	};
	'contacts.get': {
		id: number;
	};
	'contacts.list': {
		/** Set a minimal creation date for contacts (UNIX timestamp). */
		from?: string;
		/** Set a maximal creation date for contacts (UNIX timestamp). */
		to?: string;
		/** Reorder entries by order_by , created_at otherwise. Can be asc or desc . Default value is asc */
		order?: string;
		/** Set the order field, created_at or updated_at . Default value is created_at */
		order_by?: string;
		page?: number;
		per_page?: number;
	};
	'contacts.search': {
		/** Set a minimal creation date for contacts (UNIX timestamp). */
		from?: string;
		/** Set a maximal creation date for contacts (UNIX timestamp). */
		to?: string;
		/** Reorder entries by order_by , created_at otherwise. Can be asc or desc . Default value is asc */
		order?: string;
		/** Set the order field, created_at or updated_at . Default value is created_at */
		order_by?: string;
		/** Phone number of a contact */
		phone_number?: string;
		/** Email address of a contact */
		email?: string;
		page?: number;
		per_page?: number;
	};
	'contacts.update': {
		id: number;
		/** Can't be blank if defined. */
		first_name?: string;
		/** Can't be blank if defined. */
		company_name?: string;
		/** Can't be blank if defined. */
		last_name?: string;
		/** Can't be blank if defined. */
		information?: string;
	};
	'conversations.assign': {
		id: number;
		/** Unique identifier of the User to assign the Conversation to. Required. Must be a positive whole number and a User of your Company. */
		assigned_to: number;
		/** Unique identifier of the User who makes the assignment. Optional. Must be a positive whole number and a User of your Company. Without it, the system assigns. */
		assigned_by?: number;
	};
	'conversations.close': {
		id: number;
		/** Unique identifier of the User who closes. Optional. Must be a positive whole number and a User of your Company. Without it, the system closes the Conversation. */
		closed_by?: number;
	};
	'conversations.get': {
		id: number;
	};
	'conversations.list': {
		/** Standalone lookup. Returns the Conversation linked to this Call , or an empty list. All the other query params are ignored, and meta.per_page is 1 . An empty value, or a value with non-digit characters, is rejected with a 400 HTTP code. */
		call_id?: number;
		/** Filter by the current status of the Conversation. Can be opened or closed . Any other value is rejected with a 400 HTTP code. */
		status?: string;
		/** Filter on the Conversations of the Number with this phone number. Can be combined with number_id . An invalid format is rejected with a 400 HTTP code. */
		phone_number?: string;
		/** Filter on the Conversations with this external number, on the other side of the Conversation. The formatting is ignored: +1 (555) 123-4567 and 15551234567 return the same Conversations. Special numbers are anonymous , intercom , client:<id> , airway_<id> and team:<id> . Any other value with no… */
		external_number?: string;
		/** Filter on the Conversations of this Number . Same value as the id of the Number. Can be combined with phone_number . Must be a positive whole number. */
		number_id?: number;
		/** Filter on the Conversations currently assigned to this User . Must be a positive whole number. */
		assigned_to?: number;
		/** Set a minimal date, as a UNIX timestamp in seconds. Filters on last_engagement_at . From 0 to 8640000000000 . A from greater than to is rejected with a 400 HTTP code. */
		from?: number;
		/** Set a maximal date, as a UNIX timestamp in seconds. Filters on last_engagement_at . From 0 to 8640000000000 . */
		to?: number;
		/** Reorder entries by last_engagement_at . Can be asc or desc . Default value is desc . */
		order?: string;
		/** Page number to retrieve, starting at 1. Default value is 1 . */
		page?: number;
		/** Number of Conversations per page, from 1 to 50. Default value is 20 . */
		per_page?: number;
	};
	'conversations.markRead': {
		id: number;
	};
	'conversations.markUnread': {
		id: number;
	};
	'conversations.reopen': {
		id: number;
		/** Unique identifier of the User who reopens. Optional. Must be a positive whole number and a User of your Company. Without it, the system reopens the Conversation. */
		reopened_by?: number;
	};
	'emailDetails.create': {
		id: number;
		/** Aircall stores any email format. Mandatory field. */
		value: string;
		/** Can't be blank if defined. */
		label?: string;
	};
	'emailDetails.delete': {
		id: number;
		email_id: number;
	};
	'emailDetails.update': {
		id: number;
		email_id: number;
		/** Aircall stores any email format. Mandatory field. */
		value: string;
		/** Can't be blank if defined. */
		label?: string;
	};
	'engagements.list': {
		id: number;
		/** Reorder entries by created_at . Can be asc or desc . Default value is desc . */
		order?: string;
		/** Page number to retrieve, starting at 1. Default value is 1 . */
		page?: number;
		/** Number of Engagements per page, from 1 to 50. Default value is 20 . */
		per_page?: number;
	};
	'messages.send': {
		id: number;
		/** number you want to send the message Mandatory field */
		to: string;
		/** text you want to send */
		body?: string;
		/** media urls you want to send Optional field */
		mediaUrl?: Array<string>;
	};
	'messages.sendGroup': {
		id: number;
		/** array of phone numbers to include in the group conversation Mandatory field */
		participants: Array<AircallJsonValue>;
		/** text you want to send Optioal field */
		body?: string;
		/** media urls you want to send Optional field */
		mediaUrl?: Array<AircallJsonValue>;
	};
	'messages.sendGroupInWorkspace': {
		id: number;
		/** text you want to send Mandatory field */
		body: string;
		/** array of phone numbers to include in the group conversation Mandatory field */
		participants: Array<string>;
		/** user's id Optional field */
		agentId?: number;
	};
	'messages.sendInWorkspace': {
		id: number;
		/** number you want to send the message Mandatory field */
		to: string;
		/** text you want to send Mandatory field */
		body: string;
		/** user's id Optional field */
		agentId?: number;
	};
	'messages.sendWhatsApp': {
		/** Unique identifier for the WhatsApp-capable Number. Mandatory field */
		lineId: number;
		/** Recipient phone number in E.164 format, or a WhatsApp Business Solution User ID (BSUID), for example MY.2203663737234521 . Mandatory field */
		to: string;
		/** Text message body (max 4096 characters). Mutually exclusive with templateParams . Can only be sent within an open 24-hour conversation window. Outside the window, use templateParams to initiate contact. Sending text outside the window returns 200 but delivers error 63016 on the message.updated… */
		text?: string;
		/** Publicly accessible media URL to send. Mutually exclusive with templateParams . Optional field */
		mediaUrl?: string;
		/** Template send parameters. Mutually exclusive with text and mediaUrl . Optional field */
		templateParams?: Record<string, AircallJsonValue>;
	};
	'messages.sendWhatsAppInWorkspace': {
		/** Unique identifier for the WhatsApp-capable Number. Mandatory field */
		lineId: number;
		/** Recipient phone number in E.164 format, or a WhatsApp Business Solution User ID (BSUID), for example MY.2203663737234521 . Mandatory field */
		externalNumber: string;
		/** The agent's user ID to associate with the sent message. Optional field */
		agentId?: number;
		/** Text message body (max 4096 characters). Mutually exclusive with templateParams. Can only be sent within an open 24-hour conversation window. Outside the window, use templateParams to initiate or re-initiate contact. Sending text outside the window fails synchronously with a 422 error. Optional… */
		text?: string;
		/** Template send parameters. Mutually exclusive with text. Optional field */
		templateParams?: Record<string, AircallJsonValue>;
	};
	'numbers.get': {
		id: number;
	};
	'numbers.getRegistrationStatus': {
		id: number;
	};
	'numbers.getWhatsappStatus': {
		id: number;
	};
	'numbers.list': {
		/** Set a minimal creation date for Numbers (UNIX timestamp). */
		from?: string;
		/** Set a maximal creation date for Numbers (UNIX timestamp). */
		to?: string;
		/** Reorder entries by created_at . Can be asc or desc . Default value is asc */
		order?: string;
		page?: number;
		per_page?: number;
	};
	'numbers.update': {
		id: number;
		/** Can't be empty or null . */
		name?: string;
		/** Updates the first Time Rule widget in the call flow. This widget has replaced the legacy availability setting. The availability status setting has been deprecated. Business Hours are now managed with the Time Rule widget , and holidays or special dates with the Date Rule widget . */
		availability_status?: string;
		/** Deprecated. Updating this will not change any behavior. This setting has been deprecated as the distinction between Classic and IVR widget numbers is no longer applicable. An IVR can now be configured directly within the Smartflows Editor for any number. */
		is_ivr?: boolean;
		/** Set to true if you want to enable call recording on the specified Number. It will enable both inbound AND outbound at the same time. More information on our Knowledge Base . */
		live_recording_activated?: boolean;
		/** Can be null , 0 (no priority) or 1 (top priority). Default value is null */
		priority?: number | null;
		/** See Update a Number's Music & Messages section. */
		messages?: Record<string, AircallJsonValue>;
	};
	'phoneDetails.create': {
		id: number;
		/** Can't be blank if defined. */
		label?: string;
		/** Aircall stores any phone number format. The number needs to be valid, if not, agents won't be able to dial the contact Mandatory field. */
		value: string;
	};
	'phoneDetails.delete': {
		id: number;
		phone_number_id: number;
	};
	'phoneDetails.update': {
		id: number;
		phone_number_id: number;
		/** Can't be blank if defined. */
		label?: string;
		/** Aircall stores any phone number format. It is recommended to store a valid phone number so agent can dial them easily. Mandatory field. */
		value: string;
	};
	'recording.deleteMany': {
		id: number;
	};
	'tags.create': {
		/** Can't be blank if defined. Mandatory field.The name must be unique. */
		name: string;
		/** Can't be blank and must be formatted in hexadecimal Mandatory field. */
		color: string;
	};
	'tags.delete': {
		id: number;
	};
	'tags.get': {
		id: number;
	};
	'tags.list': {
		page?: number;
		per_page?: number;
	};
	'tags.update': {
		id: number;
		/** Can't be blank if defined. Mandatory field.The name must be unique. */
		name: string;
		/** Can't be blank and must be formatted in Hexadecimal. Mandatory field. */
		color: string;
	};
	'teams.addUser': {
		team_id: number;
		user_id: number;
	};
	'teams.create': {
		/** Can't be blank if defined. Mandatory field. */
		name: string;
	};
	'teams.delete': {
		id: number;
	};
	'teams.get': {
		id: number;
	};
	'teams.list': {
		/** Reorder entries by created_at . Can be asc or desc . Default value is asc */
		order?: string;
		page?: number;
		per_page?: number;
	};
	'teams.removeUser': {
		team_id: number;
		user_id: number;
	};
	'templates.list': {
		id: number;
		/** Filter templates by approval status. See the status descriptions below. Optional field */
		status?: string;
		/** Filter templates by category. Allowed values: UTILITY , MARKETING , AUTHENTICATION . Optional field */
		category?: string;
		/** Pagination cursor. Use the nextToken from a previous response to fetch the next page. Optional field */
		token?: number;
		/** Maximum number of templates to return per page. Optional field */
		limit?: number;
		/** Sort direction for results. Allowed values: asc , desc . Optional field */
		sort?: string;
		page?: number;
		per_page?: number;
	};
	'users.create': {
		/** Must be a valid and unique email. Mandatory field. */
		email: string;
		/** Can't be blank if defined. Mandatory field. */
		first_name: string;
		/** Can't be blank if defined. Mandatory field. */
		last_name: string;
		/** available , custom or unavailable . Default value is available */
		availability_status?: string;
		/** owner , supervisor , admin or agent . Default value is agent */
		role_ids?: Array<AircallJsonValue>;
		/** Optional number of seconds as wrap-up time after a call. It applies only to a user that includes the role agent Default value is 0 seconds */
		wrap_up_time?: number;
		/** Optional id of the user who invited the user to create The value will be ignored if the inviter is not an admin */
		inviter_user_id?: number;
	};
	'users.delete': {
		id: number;
	};
	'users.get': {
		id: number | string;
	};
	'users.getAvailability': {
		id: number;
	};
	'users.list': {
		/** Set a minimal creation date for Users (UNIX timestamp). */
		from?: string;
		/** Set a maximal creation date for Users (UNIX timestamp). */
		to?: string;
		/** Reorder entries by created_at . Can be asc or desc . Default value is asc */
		order?: string;
		page?: number;
		per_page?: number;
	};
	'users.listAvailability': {
		/** Set a minimal creation date for Users (UNIX timestamp). */
		from?: string;
		/** Set a maximal creation date for Users (UNIX timestamp). */
		to?: string;
		/** Reorder entries by created_at . Can be asc or desc . Default value is asc */
		order?: string;
		page?: number;
		per_page?: number;
	};
	'users.listNumbers': {
		id: number;
		/** Reorder entries by created_at . Can be asc or desc . Default value is asc */
		order?: string;
		page?: number;
		per_page?: number;
	};
	'users.update': {
		id: number;
		/** Can't be blank if defined. */
		first_name?: string;
		/** Can't be blank if defined. */
		last_name?: string;
		/** available , custom or unavailable . */
		availability_status?: string;
		/** Possible values of substatus when availability_status is unavailable : out_for_lunch , on_a_break , in_training , doing_back_office , other */
		substatus?: string;
		/** owner , supervisor , admin or agent . */
		role_ids?: Array<AircallJsonValue>;
		/** Number of seconds as wrap-up time after a call. It applies only to a user that has the role agent . */
		wrap_up_time?: number;
	};
	'voicemail.deleteMany': {
		id: number;
	};
	'webhooks.create': {
		custom_name?: string;
		/** Can't be blank and must be a valid URL. Mandatory field. */
		url: string;
		/** If events field is empty, all events will be attached to this webhook. Check here for a full list of available events. */
		events?: Array<string>;
	};
	'webhooks.delete': {
		webhook_id: string;
	};
	'webhooks.get': {
		webhook_id: string;
	};
	'webhooks.list': {
		/** Reorder entries by created_at . Can be asc or desc . Default value is asc */
		order?: string;
		page?: number;
		per_page?: number;
	};
	'webhooks.update': {
		webhook_id: string;
		/** Use to add or remove specific events from existing list of events. Can be add or remove to Add or Remove Events along with event name in events array */
		events_action?: string;
		/** Can't be blank and must be a valid URL. */
		url?: string;
		/** If events field is empty, all events will be attached to this webhook. Check here for a full list of available events. */
		events?: Array<string>;
		custom_name?: string;
		/** Set this field to true to re-activate a Webhook or false to disable it. */
		active?: boolean;
	};
};

export type AircallOperationOutputs = {
	'calls.archive': AircallJsonValue;
	'calls.comment': {
		/** Aircall accepted the call; it answered with no body. */
		success: true;
	};
	'calls.dial': {
		/** Aircall accepted the call; it answered with no body. */
		success: true;
	};
	'calls.dialInWorkspace': {
		/** Aircall accepted the call; it answered with no body. */
		success: true;
	};
	'calls.get': {
		call?: {
			id?: number | null;
			sid?: string | null;
			direct_link?: string | null;
			direction?: string | null;
			status?: string | null;
			missed_call_reason?: AircallJsonValue | null;
			started_at?: number | null;
			answered_at?: number | null;
			ended_at?: number | null;
			duration?: number | null;
			voicemail?: AircallJsonValue | null;
			recording?: AircallJsonValue | null;
			asset?: AircallJsonValue | null;
			raw_digits?: string | null;
			user?: {
				id?: number | null;
				direct_link?: string | null;
				name?: string | null;
				email?: string | null;
				available?: boolean | null;
				availability_status?: string | null;
				created_at?: string | null;
				time_zone?: string | null;
				language?: string | null;
			} | null;
			contact?: AircallJsonValue | null;
			archived?: boolean | null;
			assigned_to?: AircallJsonValue | null;
			transferred_by?: AircallJsonValue | null;
			transferred_to?: AircallJsonValue | null;
			cost?: string | null;
			number?: {
				id?: number | null;
				direct_link?: string | null;
				name?: string | null;
				digits?: string | null;
				created_at?: string | null;
				country?: string | null;
				time_zone?: string | null;
				open?: boolean | null;
				availability_status?: string | null;
				is_ivr?: boolean | null;
				live_recording_activated?: boolean | null;
				priority?: AircallJsonValue | null;
				messages?: Record<string, AircallJsonValue> | null;
			} | null;
			comments?: Array<{
				id?: number | null;
				content?: string | null;
				posted_at?: number | null;
				posted_by?: {
					id?: number | null;
					direct_link?: string | null;
					name?: string | null;
					email?: string | null;
					available?: boolean | null;
					availability_status?: string | null;
					created_at?: string | null;
				} | null;
			}> | null;
			tags?: Array<{
				id?: number | null;
				name?: string | null;
				created_at?: number | null;
				tagged_by?: {
					id?: number | null;
					direct_link?: string | null;
					name?: string | null;
					email?: string | null;
					available?: boolean | null;
					availability_status?: string | null;
					created_at?: string | null;
				} | null;
			}> | null;
			participants?: Array<{
				name?: string | null;
				id?: number | null;
				type?: string | null;
			}> | null;
			teams?: Array<AircallJsonValue> | null;
			ivr_options_selected?: Array<{
				id?: string | null;
				title?: string | null;
				key?: string | null;
				branch?: string | null;
				created_at?: string | null;
				transition_started_at?: string | null;
				transition_ended_at?: string | null;
			}> | null;
			ai_voice_agents?: Array<{
				agent_id?: string | null;
				agent_name?: string | null;
				end_reason?: string | null;
				started_at?: number | null;
				ended_at?: number | null;
				escalation_reason?: string | null;
				escalation_target?: {
					type?: string | null;
					destination?: string | null;
				} | null;
			}> | null;
			recording_short_url?: string | null;
			voicemail_short_url?: string | null;
		} | null;
	};
	'calls.getActionItems': AircallJsonValue;
	'calls.getCustomSummaryResult': {
		id?: number | null;
		custom_summary?: {
			name?: string | null;
		} | null;
		language?: string | null;
		call_id?: string | null;
		number_id?: number | null;
		summary_template_results?: Array<{
			name?: string | null;
			type?: string | null;
			content?: string | null;
			ai_generated?: boolean | null;
			created_at?: string | null;
		}> | null;
	};
	'calls.getEvaluations': {
		id?: number | null;
		call_id?: number | null;
		ai_generated?: boolean | null;
		created_at?: string | null;
		updated_at?: string | null;
		created_by?: number | null;
		updated_by?: number | null;
		reviewed_at?: string | null;
		evaluations?: Array<{
			scorecard?: {
				name?: string | null;
				description?: string | null;
			} | null;
			feedback?: string | null;
			reviewee_user_id?: number | null;
			reviewer_user_id?: number | null;
			score?: {
				score_points?: number | null;
				total_points?: number | null;
				normalized_score?: number | null;
			} | null;
			categories?: Array<{
				name?: string | null;
				order?: number | null;
				score?: {
					score_points?: number | null;
					total_points?: number | null;
					normalized_score?: number | null;
				} | null;
				questions?: Array<{
					text?: string | null;
					type?: string | null;
					order?: number | null;
					strictness?: number | null;
					ai_enabled?: boolean | null;
					answer?: string | null;
					score?: {
						score_points?: number | null;
						total_points?: number | null;
						normalized_score?: number | null;
					} | null;
					feedback?: string | null;
				}> | null;
			}> | null;
		}> | null;
	};
	'calls.getPlaybookResult': AircallJsonValue;
	'calls.getPredictedCsat': {
		csat?: {
			call_id?: number | null;
			call_uuid?: string | null;
			score?: number | null;
			drivers?: Array<{
				polarity?: string | null;
				label?: string | null;
			}> | null;
		} | null;
	};
	'calls.getRealtimeTranscription': {
		call_id?: number | null;
		call_uuid?: string | null;
		content?: {
			language?: string | null;
			utterances?: Array<{
				duration_ms?: number | null;
				participant_type?: string | null;
				text?: string | null;
				timestamp?: number | null;
				user_id?: number | null;
			}> | null;
		} | null;
	};
	'calls.getSentiments': {
		sentiment?: {
			id?: number | null;
			call_id?: number | null;
			participants?: Array<{
				phone_number?: string | null;
				value?: string | null;
				type?: string | null;
			}> | null;
		} | null;
	};
	'calls.getSummary': {
		summary?: {
			id?: number | null;
			call_id?: number | null;
			created_at?: string | null;
			content?: string | null;
		} | null;
	};
	'calls.getTopics': {
		topic?: {
			id?: number | null;
			call_id?: number | null;
			created_at?: string | null;
			content?: Array<string> | null;
		} | null;
	};
	'calls.getTranscription': {
		transcription?: {
			id?: number | null;
			call_id?: number | null;
			call_created_at?: string | null;
			type?: string | null;
			content?: {
				language?: string | null;
				utterances?: Array<{
					start_time?: number | null;
					end_time?: number | null;
					text?: string | null;
					participant_type?: string | null;
					phone_number?: string | null;
				}> | null;
			} | null;
		} | null;
	};
	'calls.list': {
		meta?: {
			count?: number | null;
			total?: number | null;
			current_page?: number | null;
			per_page?: number | null;
			next_page_link?: string | null;
			previous_page_link?: string | null;
		} | null;
		calls?: Array<{
			id?: number | null;
			sid?: string | null;
			direct_link?: string | null;
			direction?: string | null;
			status?: string | null;
			missed_call_reason?: AircallJsonValue | null;
			started_at?: number | null;
			answered_at?: number | null;
			ended_at?: number | null;
			duration?: number | null;
			voicemail?: AircallJsonValue | null;
			recording?: AircallJsonValue | null;
			asset?: AircallJsonValue | null;
			raw_digits?: string | null;
			user?: {
				id?: number | null;
				direct_link?: string | null;
				name?: string | null;
				email?: string | null;
				available?: boolean | null;
				availability_status?: string | null;
				created_at?: string | null;
				time_zone?: string | null;
				language?: string | null;
			} | null;
			contact?: AircallJsonValue | null;
			archived?: boolean | null;
			assigned_to?: AircallJsonValue | null;
			transferred_by?: AircallJsonValue | null;
			transferred_to?: AircallJsonValue | null;
			cost?: string | null;
			number?: {
				id?: number | null;
				direct_link?: string | null;
				name?: string | null;
				digits?: string | null;
				created_at?: string | null;
				country?: string | null;
				time_zone?: string | null;
				open?: boolean | null;
				availability_status?: string | null;
				is_ivr?: boolean | null;
				live_recording_activated?: boolean | null;
				priority?: AircallJsonValue | null;
				messages?: Record<string, AircallJsonValue> | null;
			} | null;
			comments?: Array<{
				id?: number | null;
				content?: string | null;
				posted_at?: number | null;
				posted_by?: {
					id?: number | null;
					direct_link?: string | null;
					name?: string | null;
					email?: string | null;
					available?: boolean | null;
					availability_status?: string | null;
					created_at?: string | null;
				} | null;
			}> | null;
			tags?: Array<{
				id?: number | null;
				name?: string | null;
				created_at?: number | null;
				tagged_by?: {
					id?: number | null;
					direct_link?: string | null;
					name?: string | null;
					email?: string | null;
					available?: boolean | null;
					availability_status?: string | null;
					created_at?: string | null;
				} | null;
			}> | null;
			participants?: Array<{
				name?: string | null;
				id?: number | null;
				type?: string | null;
			}> | null;
			teams?: Array<AircallJsonValue> | null;
			ivr_options_selected?: Array<{
				id?: string | null;
				title?: string | null;
				key?: string | null;
				branch?: string | null;
				created_at?: string | null;
				transition_started_at?: string | null;
				transition_ended_at?: string | null;
			}> | null;
			ai_voice_agents?: Array<{
				agent_id?: string | null;
				agent_name?: string | null;
				end_reason?: string | null;
				started_at?: number | null;
				ended_at?: number | null;
				escalation_reason?: string | null;
				escalation_target?: {
					type?: string | null;
					destination?: string | null;
				} | null;
			}> | null;
			recording_short_url?: string | null;
			voicemail_short_url?: string | null;
		}> | null;
	};
	'calls.pauseRecording': {
		/** Aircall accepted the call; it answered with no body. */
		success: true;
	};
	'calls.resumeRecording': {
		/** Aircall accepted the call; it answered with no body. */
		success: true;
	};
	'calls.search': {
		meta?: {
			count?: number | null;
			total?: number | null;
			current_page?: number | null;
			per_page?: number | null;
			next_page_link?: string | null;
			previous_page_link?: string | null;
		} | null;
		calls?: Array<{
			id?: number | null;
			sid?: string | null;
			direct_link?: string | null;
			direction?: string | null;
			status?: string | null;
			missed_call_reason?: AircallJsonValue | null;
			started_at?: number | null;
			answered_at?: number | null;
			ended_at?: number | null;
			duration?: number | null;
			voicemail?: AircallJsonValue | null;
			recording?: AircallJsonValue | null;
			asset?: AircallJsonValue | null;
			raw_digits?: string | null;
			user?: {
				id?: number | null;
				direct_link?: string | null;
				name?: string | null;
				email?: string | null;
				available?: boolean | null;
				availability_status?: string | null;
				created_at?: string | null;
				time_zone?: string | null;
				language?: string | null;
			} | null;
			contact?: AircallJsonValue | null;
			archived?: boolean | null;
			assigned_to?: AircallJsonValue | null;
			transferred_by?: AircallJsonValue | null;
			transferred_to?: AircallJsonValue | null;
			cost?: string | null;
			number?: {
				id?: number | null;
				direct_link?: string | null;
				name?: string | null;
				digits?: string | null;
				created_at?: string | null;
				country?: string | null;
				time_zone?: string | null;
				open?: boolean | null;
				availability_status?: string | null;
				is_ivr?: boolean | null;
				live_recording_activated?: boolean | null;
				priority?: AircallJsonValue | null;
				messages?: Record<string, AircallJsonValue> | null;
			} | null;
			comments?: Array<{
				id?: number | null;
				content?: string | null;
				posted_at?: number | null;
				posted_by?: {
					id?: number | null;
					direct_link?: string | null;
					name?: string | null;
					email?: string | null;
					available?: boolean | null;
					availability_status?: string | null;
					created_at?: string | null;
				} | null;
			}> | null;
			tags?: Array<{
				id?: number | null;
				name?: string | null;
				created_at?: number | null;
				tagged_by?: {
					id?: number | null;
					direct_link?: string | null;
					name?: string | null;
					email?: string | null;
					available?: boolean | null;
					availability_status?: string | null;
					created_at?: string | null;
				} | null;
			}> | null;
			participants?: Array<{
				name?: string | null;
				id?: number | null;
				type?: string | null;
			}> | null;
			teams?: Array<AircallJsonValue> | null;
			ivr_options_selected?: Array<{
				id?: string | null;
				title?: string | null;
				key?: string | null;
				branch?: string | null;
				created_at?: string | null;
				transition_started_at?: string | null;
				transition_ended_at?: string | null;
			}> | null;
			ai_voice_agents?: Array<{
				agent_id?: string | null;
				agent_name?: string | null;
				end_reason?: string | null;
				started_at?: number | null;
				ended_at?: number | null;
				escalation_reason?: string | null;
				escalation_target?: {
					type?: string | null;
					destination?: string | null;
				} | null;
			}> | null;
			recording_short_url?: string | null;
			voicemail_short_url?: string | null;
		}> | null;
	};
	'calls.sendInsightCards': {
		/** Aircall accepted the call; it answered with no body. */
		success: true;
	};
	'calls.tag': {
		/** Aircall accepted the call; it answered with no body. */
		success: true;
	};
	'calls.transfer': {
		/** Aircall accepted the call; it answered with no body. */
		success: true;
	};
	'calls.unarchive': AircallJsonValue;
	'company.get': {
		company?: {
			name?: string | null;
			users_count?: number | null;
			numbers_count?: number | null;
		} | null;
	};
	'configuration.create': {
		token?: string | null;
		callbackUrl?: string | null;
		type?: string | null;
	};
	'configuration.deleteMany': {
		/** Aircall accepted the call; it answered with no body. */
		success: true;
	};
	'configuration.list': {
		token?: string | null;
		callbackUrl?: string | null;
		type?: string | null;
	};
	'connection.ping': {
		ping?: string | null;
	};
	'contacts.create': {
		contact?: {
			id?: number | null;
			direct_link?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			company_name?: AircallJsonValue | null;
			information?: string | null;
			is_shared?: boolean | null;
			created_at?: number | null;
			updated_at?: number | null;
			emails?: Array<{
				id?: number | null;
				label?: string | null;
				value?: string | null;
			}> | null;
			phone_numbers?: Array<{
				id?: number | null;
				label?: string | null;
				value?: string | null;
			}> | null;
		} | null;
	};
	'contacts.delete': {
		/** Aircall accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.get': {
		contact?: {
			id?: number | null;
			direct_link?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			company_name?: AircallJsonValue | null;
			information?: AircallJsonValue | null;
			is_shared?: boolean | null;
			created_at?: number | null;
			updated_at?: number | null;
			emails?: Array<AircallJsonValue> | null;
			phone_numbers?: Array<{
				id?: number | null;
				label?: string | null;
				value?: string | null;
			}> | null;
		} | null;
	};
	'contacts.list': {
		meta?: {
			count?: number | null;
			total?: number | null;
			current_page?: number | null;
			per_page?: number | null;
			next_page_link?: AircallJsonValue | null;
			previous_page_link?: AircallJsonValue | null;
		} | null;
		contacts?: Array<{
			id?: number | null;
			direct_link?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			company_name?: AircallJsonValue | null;
			information?: AircallJsonValue | null;
			is_shared?: boolean | null;
			created_at?: number | null;
			updated_at?: number | null;
			emails?: Array<AircallJsonValue> | null;
			phone_numbers?: Array<{
				id?: number | null;
				label?: string | null;
				value?: string | null;
			}> | null;
		}> | null;
	};
	'contacts.search': {
		meta?: {
			count?: number | null;
			total?: number | null;
			current_page?: number | null;
			per_page?: number | null;
			next_page_link?: AircallJsonValue | null;
			previous_page_link?: AircallJsonValue | null;
		} | null;
		contacts?: Array<{
			id?: number | null;
			direct_link?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			company_name?: string | null;
			information?: AircallJsonValue | null;
			is_shared?: boolean | null;
			created_at?: number | null;
			updated_at?: number | null;
			emails?: Array<{
				id?: number | null;
				label?: string | null;
				value?: string | null;
			}> | null;
			phone_numbers?: Array<{
				id?: number | null;
				label?: string | null;
				value?: string | null;
			}> | null;
		}> | null;
	};
	'contacts.update': {
		contact?: {
			id?: number | null;
			direct_link?: string | null;
			first_name?: string | null;
			last_name?: string | null;
			company_name?: string | null;
			information?: AircallJsonValue | null;
			is_shared?: boolean | null;
			created_at?: number | null;
			updated_at?: number | null;
			emails?: Array<AircallJsonValue> | null;
			phone_numbers?: Array<{
				id?: number | null;
				label?: string | null;
				value?: string | null;
			}> | null;
		} | null;
	};
	'conversations.assign': {
		conversation?: {
			id?: number | null;
			company_id?: number | null;
			status?: string | null;
			number_id?: number | null;
			external_type?: string | null;
			labels?: Array<string> | null;
			assigned_to?: {
				user_id?: number | null;
			} | null;
			assigned_by?: {
				user_id?: number | null;
			} | null;
			assigned_at?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			last_engagement_at?: string | null;
			closed_at?: AircallJsonValue | null;
		} | null;
	};
	'conversations.close': {
		conversation?: {
			id?: number | null;
			company_id?: number | null;
			status?: string | null;
			number_id?: number | null;
			external_type?: string | null;
			labels?: Array<string> | null;
			assigned_to?: AircallJsonValue | null;
			assigned_by?: AircallJsonValue | null;
			assigned_at?: AircallJsonValue | null;
			created_at?: string | null;
			updated_at?: string | null;
			last_engagement_at?: string | null;
			closed_at?: string | null;
		} | null;
	};
	'conversations.get': {
		conversation?: {
			id?: number | null;
			company_id?: number | null;
			status?: string | null;
			number_id?: number | null;
			external_type?: string | null;
			labels?: Array<string> | null;
			assigned_to?: {
				user_id?: number | null;
			} | null;
			assigned_by?: AircallJsonValue | null;
			assigned_at?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			last_engagement_at?: string | null;
			closed_at?: AircallJsonValue | null;
		} | null;
	};
	'conversations.list': {
		conversations?: Array<{
			id?: number | null;
			company_id?: number | null;
			status?: string | null;
			number_id?: number | null;
			external_type?: string | null;
			labels?: Array<string> | null;
			assigned_to?: {
				user_id?: number | null;
			} | null;
			assigned_by?: {
				user_id?: number | null;
			} | null;
			assigned_at?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			last_engagement_at?: string | null;
			closed_at?: AircallJsonValue | null;
		}> | null;
		meta?: {
			count?: number | null;
			total?: number | null;
			current_page?: number | null;
			per_page?: number | null;
			next_page_link?: AircallJsonValue | null;
			previous_page_link?: AircallJsonValue | null;
		} | null;
	};
	'conversations.markRead': {
		conversation?: {
			id?: number | null;
			company_id?: number | null;
			status?: string | null;
			number_id?: number | null;
			external_type?: string | null;
			labels?: Array<string> | null;
			assigned_to?: AircallJsonValue | null;
			assigned_by?: AircallJsonValue | null;
			assigned_at?: AircallJsonValue | null;
			created_at?: string | null;
			updated_at?: string | null;
			last_engagement_at?: string | null;
			closed_at?: AircallJsonValue | null;
		} | null;
	};
	'conversations.markUnread': {
		conversation?: {
			id?: number | null;
			company_id?: number | null;
			status?: string | null;
			number_id?: number | null;
			external_type?: string | null;
			labels?: Array<string> | null;
			assigned_to?: AircallJsonValue | null;
			assigned_by?: AircallJsonValue | null;
			assigned_at?: AircallJsonValue | null;
			created_at?: string | null;
			updated_at?: string | null;
			last_engagement_at?: string | null;
			closed_at?: AircallJsonValue | null;
		} | null;
	};
	'conversations.reopen': {
		conversation?: {
			id?: number | null;
			company_id?: number | null;
			status?: string | null;
			number_id?: number | null;
			external_type?: string | null;
			labels?: Array<string> | null;
			assigned_to?: AircallJsonValue | null;
			assigned_by?: AircallJsonValue | null;
			assigned_at?: AircallJsonValue | null;
			created_at?: string | null;
			updated_at?: string | null;
			last_engagement_at?: string | null;
			closed_at?: AircallJsonValue | null;
		} | null;
	};
	'emailDetails.create': {
		email_detail?: {
			id?: number | null;
			label?: string | null;
			value?: string | null;
		} | null;
	};
	'emailDetails.delete': {
		/** Aircall accepted the call; it answered with no body. */
		success: true;
	};
	'emailDetails.update': {
		email_detail?: {
			id?: number | null;
			label?: string | null;
			value?: string | null;
		} | null;
	};
	'engagements.list': {
		engagements?: Array<{
			id?: number | null;
			created_at?: string | null;
			type?: string | null;
			closed_by?: {
				user_id?: number | null;
			} | null;
		}> | null;
		meta?: {
			count?: number | null;
			total?: number | null;
			current_page?: number | null;
			per_page?: number | null;
			next_page_link?: AircallJsonValue | null;
			previous_page_link?: AircallJsonValue | null;
		} | null;
	};
	'messages.send': AircallJsonValue;
	'messages.sendGroup': AircallJsonValue;
	'messages.sendGroupInWorkspace': AircallJsonValue;
	'messages.sendInWorkspace': AircallJsonValue;
	'messages.sendWhatsApp': AircallJsonValue;
	'messages.sendWhatsAppInWorkspace': AircallJsonValue;
	'numbers.get': {
		number?: {
			id?: number | null;
			direct_link?: string | null;
			name?: string | null;
			digits?: string | null;
			created_at?: string | null;
			country?: string | null;
			time_zone?: string | null;
			open?: boolean | null;
			availability_status?: string | null;
			is_ivr?: boolean | null;
			live_recording_activated?: boolean | null;
			priority?: AircallJsonValue | null;
			messages?: {
				welcome?: string | null;
				waiting?: string | null;
				ivr?: string | null;
				voicemail?: string | null;
				closed?: string | null;
				callback_later?: string | null;
				unanswered_call?: string | null;
				after_hours?: string | null;
				ringing_tone?: string | null;
			} | null;
			users?: Array<{
				id?: number | null;
				direct_link?: string | null;
				name?: string | null;
				email?: string | null;
				available?: boolean | null;
				availability_status?: string | null;
				created_at?: string | null;
				time_zone?: string | null;
			}> | null;
		} | null;
	};
	'numbers.getRegistrationStatus': AircallJsonValue;
	'numbers.getWhatsappStatus': {
		wabaId?: string | null;
		status?: string | null;
		canSendMessage?: boolean | null;
		messagingLimitTier?: string | null;
		qualityRating?: string | null;
		businessVerificationStatus?: string | null;
	};
	'numbers.list': {
		meta?: {
			count?: number | null;
			total?: number | null;
			current_page?: number | null;
			per_page?: number | null;
			next_page_link?: AircallJsonValue | null;
			previous_page_link?: AircallJsonValue | null;
		} | null;
		numbers?: Array<{
			id?: number | null;
			direct_link?: string | null;
			name?: string | null;
			digits?: string | null;
			created_at?: string | null;
			country?: string | null;
			time_zone?: string | null;
			open?: boolean | null;
			availability_status?: string | null;
			is_ivr?: boolean | null;
			live_recording_activated?: boolean | null;
			priority?: AircallJsonValue | null;
			messages?: {
				welcome?: string | null;
				waiting?: string | null;
				ivr?: string | null;
				voicemail?: string | null;
				closed?: string | null;
				callback_later?: string | null;
				unanswered_call?: string | null;
				after_hours?: string | null;
				ringing_tone?: string | null;
			} | null;
		}> | null;
	};
	'numbers.update': {
		number?: {
			id?: number | null;
			direct_link?: string | null;
			name?: string | null;
			digits?: string | null;
			created_at?: string | null;
			country?: string | null;
			time_zone?: string | null;
			open?: boolean | null;
			availability_status?: string | null;
			is_ivr?: boolean | null;
			live_recording_activated?: boolean | null;
			priority?: AircallJsonValue | null;
			messages?: {
				welcome?: string | null;
				waiting?: string | null;
				ivr?: string | null;
				voicemail?: string | null;
				closed?: string | null;
				callback_later?: string | null;
				unanswered_call?: string | null;
				after_hours?: string | null;
				ringing_tone?: string | null;
			} | null;
			users?: Array<{
				id?: number | null;
				direct_link?: string | null;
				created_at?: string | null;
				name?: string | null;
				email?: string | null;
				available?: boolean | null;
				availability_status?: string | null;
				time_zone?: string | null;
			}> | null;
		} | null;
	};
	'phoneDetails.create': {
		phone_detail?: {
			id?: number | null;
			label?: string | null;
			value?: string | null;
		} | null;
	};
	'phoneDetails.delete': {
		/** Aircall accepted the call; it answered with no body. */
		success: true;
	};
	'phoneDetails.update': {
		phone_detail?: {
			id?: number | null;
			label?: string | null;
			value?: string | null;
		} | null;
	};
	'recording.deleteMany': {
		/** Aircall accepted the call; it answered with no body. */
		success: true;
	};
	'tags.create': {
		tag?: {
			id?: number | null;
			name?: string | null;
			color?: string | null;
			description?: AircallJsonValue | null;
		} | null;
	};
	'tags.delete': {
		/** Aircall accepted the call; it answered with no body. */
		success: true;
	};
	'tags.get': {
		tag?: {
			id?: number | null;
			name?: string | null;
			color?: string | null;
			description?: AircallJsonValue | null;
		} | null;
	};
	'tags.list': {
		meta?: {
			count?: number | null;
			total?: number | null;
			current_page?: number | null;
			per_page?: number | null;
			next_page_link?: AircallJsonValue | null;
			previous_page_link?: AircallJsonValue | null;
		} | null;
		tags?: Array<{
			id?: number | null;
			name?: string | null;
			color?: string | null;
			description?: AircallJsonValue | null;
		}> | null;
	};
	'tags.update': {
		tag?: {
			id?: number | null;
			name?: string | null;
			color?: string | null;
			description?: AircallJsonValue | null;
		} | null;
	};
	'teams.addUser': {
		team?: {
			id?: number | null;
			name?: string | null;
			direct_link?: string | null;
			created_at?: string | null;
			users?: Array<{
				id?: number | null;
				direct_link?: string | null;
				name?: string | null;
				email?: string | null;
				created_at?: string | null;
				time_zone?: string | null;
			}> | null;
		} | null;
	};
	'teams.create': {
		team?: {
			id?: number | null;
			name?: string | null;
			direct_link?: string | null;
			created_at?: string | null;
			users?: Array<AircallJsonValue> | null;
		} | null;
	};
	'teams.delete': {
		/** Aircall accepted the call; it answered with no body. */
		success: true;
	};
	'teams.get': {
		team?: {
			id?: number | null;
			name?: string | null;
			direct_link?: string | null;
			created_at?: string | null;
			users?: Array<{
				id?: number | null;
				direct_link?: string | null;
				name?: string | null;
				email?: string | null;
				created_at?: string | null;
				time_zone?: string | null;
			}> | null;
		} | null;
	};
	'teams.list': {
		meta?: {
			count?: number | null;
			total?: number | null;
			current_page?: number | null;
			per_page?: number | null;
			next_page_link?: AircallJsonValue | null;
			previous_page_link?: AircallJsonValue | null;
		} | null;
		teams?: Array<{
			id?: number | null;
			name?: string | null;
			direct_link?: string | null;
			created_at?: string | null;
			users?: Array<{
				id?: number | null;
				direct_link?: string | null;
				name?: string | null;
				email?: string | null;
				availability_status?: string | null;
				default_number_id?: number | null;
				created_at?: string | null;
				time_zone?: string | null;
			}> | null;
		}> | null;
	};
	'teams.removeUser': {
		team?: {
			id?: number | null;
			name?: string | null;
			direct_link?: string | null;
			created_at?: string | null;
			users?: Array<AircallJsonValue> | null;
		} | null;
	};
	'templates.list': AircallJsonValue;
	'users.create': {
		user?: {
			id?: number | null;
			direct_link?: string | null;
			name?: string | null;
			email?: string | null;
			available?: boolean | null;
			availability_status?: string | null;
			created_at?: string | null;
			time_zone?: string | null;
			language?: string | null;
			wrap_up_time?: number | null;
		} | null;
	};
	'users.delete': {
		/** Aircall accepted the call; it answered with no body. */
		success: true;
	};
	'users.get': {
		user?: {
			id?: number | null;
			direct_link?: string | null;
			name?: string | null;
			email?: string | null;
			available?: boolean | null;
			availability_status?: string | null;
			created_at?: string | null;
			time_zone?: string | null;
			language?: string | null;
			substatus?: string | null;
			wrap_up_time?: number | null;
			extension?: string | null;
			default_number_id?: number | null;
		} | null;
	};
	'users.getAvailability': {
		availability?: string | null;
	};
	'users.list': {
		meta?: {
			count?: number | null;
			total?: number | null;
			current_page?: number | null;
			per_page?: number | null;
			next_page_link?: AircallJsonValue | null;
			previous_page_link?: AircallJsonValue | null;
		} | null;
		users?: Array<{
			id?: number | null;
			direct_link?: string | null;
			name?: string | null;
			email?: string | null;
			available?: boolean | null;
			availability_status?: string | null;
			created_at?: string | null;
			time_zone?: string | null;
			language?: string | null;
			substatus?: string | null;
			wrap_up_time?: number | null;
			extension?: string | null;
		}> | null;
	};
	'users.listAvailability': {
		meta?: {
			count?: number | null;
			total?: number | null;
			current_page?: number | null;
			per_page?: number | null;
			next_page_link?: string | null;
			previous_page_link?: string | null;
		} | null;
		users?: Array<{
			id?: number | null;
			availability?: string | null;
		}> | null;
	};
	'users.listNumbers': {
		numbers?: Array<{
			id?: number | null;
			direct_link?: string | null;
			name?: string | null;
			digits?: string | null;
			country?: string | null;
			time_zone?: string | null;
			open?: boolean | null;
			availability_status?: string | null;
			is_ivr?: boolean | null;
			live_recording_activated?: boolean | null;
			priority?: number | null;
			messages?: {
				welcome?: string | null;
				waiting?: string | null;
				ivr?: string | null;
				voicemail?: string | null;
				closed?: string | null;
				callback_later?: string | null;
				unanswered_call?: string | null;
				after_hours?: string | null;
				ringing_tone?: string | null;
			} | null;
			created_at?: string | null;
			flow_editor_enabled?: boolean | null;
		}> | null;
		meta?: {
			count?: number | null;
			total?: number | null;
			current_page?: number | null;
			per_page?: number | null;
			next_page_link?: string | null;
			previous_page_link?: string | null;
		} | null;
	};
	'users.update': {
		user?: {
			id?: number | null;
			direct_link?: string | null;
			name?: string | null;
			email?: string | null;
			available?: boolean | null;
			availability_status?: string | null;
			created_at?: string | null;
			time_zone?: string | null;
			language?: string | null;
			wrap_up_time?: number | null;
			extension?: string | null;
			substatus?: string | null;
		} | null;
	};
	'voicemail.deleteMany': {
		/** Aircall accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.create': {
		webhook?: {
			webhook_id?: string | null;
			direct_link?: string | null;
			created_at?: string | null;
			url?: string | null;
			active?: boolean | null;
			events?: Array<string> | null;
			token?: string | null;
		} | null;
	};
	'webhooks.delete': {
		/** Aircall accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.get': {
		webhook?: {
			webhook_id?: string | null;
			direct_link?: string | null;
			created_at?: string | null;
			url?: string | null;
			active?: boolean | null;
			token?: string | null;
			events?: Array<string> | null;
		} | null;
	};
	'webhooks.list': {
		meta?: {
			count?: number | null;
			total?: number | null;
			current_page?: number | null;
			per_page?: number | null;
			next_page_link?: AircallJsonValue | null;
			previous_page_link?: AircallJsonValue | null;
		} | null;
		webhooks?: Array<{
			webhook_id?: string | null;
			direct_link?: string | null;
			created_at?: string | null;
			url?: string | null;
			active?: boolean | null;
			token?: string | null;
			events?: Array<string> | null;
		}> | null;
	};
	'webhooks.update': {
		webhook?: {
			webhook_id?: string | null;
			direct_link?: string | null;
			created_at?: string | null;
			url?: string | null;
			active?: boolean | null;
			events?: Array<string> | null;
			token?: string | null;
		} | null;
	};
};
