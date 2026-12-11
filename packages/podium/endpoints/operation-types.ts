// Generated from Podium's OpenAPI spec (https://docs.podium.com/reference,
// fetched 2026-12-11); podium-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type PodiumJsonValue =
	| null
	| boolean
	| number
	| string
	| PodiumJsonValue[]
	| { [key: string]: PodiumJsonValue | undefined };

export const PODIUM_OPERATION_IDS = [
	'appointments.create',
	'appointments.get',
	'appointments.list',
	'calls.get',
	'calls.list',
	'campaignInteractions.list',
	'campaignMessages.create',
	'campaigns.create',
	'campaigns.delete',
	'campaigns.get',
	'campaigns.list',
	'campaigns.update',
	'contactAttributeValues.create',
	'contactAttributeValues.delete',
	'contactAttributeValues.update',
	'contactAttributes.create',
	'contactAttributes.delete',
	'contactAttributes.get',
	'contactAttributes.list',
	'contactAttributes.update',
	'contactPhotos.create',
	'contactTagAssignments.add',
	'contactTagAssignments.remove',
	'contactTags.create',
	'contactTags.get',
	'contactTags.list',
	'contactTags.update',
	'contacts.create',
	'contacts.delete',
	'contacts.get',
	'contacts.list',
	'contacts.optInTransactional',
	'contacts.optOut',
	'contacts.optOutTransactional',
	'contacts.update',
	'conversationAssignees.get',
	'conversationAssignees.update',
	'conversationLeadIds.get',
	'conversationNotes.create',
	'conversations.get',
	'conversations.list',
	'conversations.update',
	'feedback.list',
	'invoices.cancel',
	'invoices.charge',
	'invoices.create',
	'invoices.get',
	'invoices.list',
	'invoices.markAsPaid',
	'invoices.refund',
	'leadWritebacks.create',
	'locations.get',
	'locations.list',
	'locations.update',
	'messages.get',
	'messages.importMessage',
	'messages.list',
	'messages.send',
	'messages.sendWithAttachment',
	'organizations.get',
	'paymentAccounts.list',
	'payments.get',
	'productImages.delete',
	'productImages.upload',
	'products.get',
	'products.list',
	'readers.get',
	'refunds.create',
	'refunds.get',
	'reviewAttributions.create',
	'reviewAttributions.delete',
	'reviewInvites.create',
	'reviewInvites.get',
	'reviewInvites.list',
	'reviewResponses.create',
	'reviewResponses.list',
	'reviewResponses.update',
	'reviewSiteSummaries.list',
	'reviewSummaries.list',
	'reviews.get',
	'reviews.list',
	'templates.create',
	'templates.delete',
	'templates.list',
	'templates.update',
	'users.get',
	'users.list',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.list',
] as const;

export type PodiumOperationId = (typeof PODIUM_OPERATION_IDS)[number];

export type PodiumOperationInputs = {
	'appointments.create': {
		/** Podium unique identifier for user. */
		assignedUserUid?: string;
		/** Name of the contact. */
		contactName: string;
		/** Phone number of the contact. Phone number should be formatted as '+15555555555' */
		contactPhoneNumber: string;
		/** Date and time of the appointment. */
		datetime: string;
		/** How many minutes long the appointment is. */
		durationMin?: number;
		/** Podium unique identifier for location. */
		locationUid: string;
		/** Note that is attached to the appointment. */
		note?: string;
		/** Status of the appointment. */
		status?:
			| 'cancelled'
			| 'completed'
			| 'confirmed'
			| 'no_show'
			| 'unconfirmed';
		/** Type of appointment. */
		type?: 'in_person' | 'virtual';
	};
	'appointments.get': {
		/** Podium unique identifier for appointment. */
		uid: string;
	};
	'appointments.list': {
		/** Retrieves the page of items that comes after the `cursor`. */
		cursor?: string;
		/** Max number of items to return per request. Defaults to `10`. */
		limit?: number;
		/** Podium unique identifier for location. */
		locationUid?: string;
		/** Order by `updatedAt`: `asc` for oldest change first, `desc` for most recently updated first. Defaults to `asc`, the order to poll in: a poll interrupted partway resumes from where it stopped. `desc` suits a one-off look at the latest changes but is unsafe for incremental sync with `since`: a… */
		order?: 'asc' | 'desc';
		/** Return only appointments whose record changed at or after this time (inclusive). Compare against the `updatedAt` field in the response. */
		since?: string;
	};
	'calls.get': {
		/** Podium unique identifier for call. */
		uid: string;
	};
	'calls.list': {
		/** Retrieves the page of items that comes after the `cursor`. */
		cursor?: string;
		/** Max number of items to return per request. Defaults to `10`. */
		limit?: number;
		/** Podium unique identifier for location. */
		locationUid?: string;
		/** Order by `updatedAt`: `asc` for oldest change first, `desc` for most recently updated first. Defaults to `asc`, the order to poll in: a poll interrupted partway resumes from where it stopped. `desc` suits a one-off look at the latest changes but is unsafe for incremental sync with `since`: a… */
		order?: 'asc' | 'desc';
		/** Return only calls whose record changed at or after this time (inclusive). Compare against the `updatedAt` field in the response. */
		since?: string;
	};
	'campaignInteractions.list': {
		/** Campaign UUID */
		campaignUid?: string;
		/** Contact UUID */
		contactUid?: string;
		/** Cursor used to access next or previous page in pagination. */
		cursor?: string;
		/** The type of interaction this record represents */
		interactionType?: Array<
			| 'sent'
			| 'queued'
			| 'failed'
			| 'feedback_left'
			| 'link_clicked'
			| 'opt_out'
			| 'payment_made'
			| 'response'
			| 'review_left'
			| 'resubscribe'
			| 'skipped'
		>;
		/** Max number of items to return per request. Defaults to `10`. */
		limit?: number;
		/** Location UUID */
		locationUid?: string;
	};
	'campaignMessages.create': {
		/** Podium unique identifier for campaign. */
		uid: string;
		/** Identifies the Messenger channel. Must be a valid email address or a phone number. Non-US/Canada numbers must include the country code (e.g. +61 for AUS) */
		channelIdentifier: string;
	};
	'campaigns.create': {
		/** Should this message be sent to subscribers who have an active conversation in the Inbox? */
		includeActiveConversations?: boolean;
		/** List of location UIDs */
		locations: Array<string>;
		/** The message sent to subscribers */
		message?: string;
		/** The name of the campaign */
		name: string;
		/** Should this message be sent to subscribers who have received a campaign in the past 5 days? */
		recentlySentSubscriberOverride?: boolean;
		/** The current campaign status */
		status:
			| 'ACTIVE'
			| 'COMPLETED'
			| 'DRAFT'
			| 'ERROR'
			| 'INACTIVE'
			| 'IN_PROGRESS'
			| 'SCHEDULED'
			| 'STOPPED'
			| 'SUSPENDED'
			| 'ARCHIVED';
	};
	'campaigns.delete': {
		/** UID of the campaign */
		uid: string;
	};
	'campaigns.get': {
		/** UID of the campaign */
		uid: string;
	};
	'campaigns.list': {
		/** Status of the campaign */
		status?: string;
	};
	'campaigns.update': {
		/** Podium unique identifier for a campaign. */
		uid: string;
		/** Should this message be sent to subscribers who have an active conversation in the Inbox? */
		includeActiveConversations?: boolean;
		/** List of location UIDs */
		locations: Array<string>;
		/** The message sent to subscribers */
		message?: string;
		/** The name of the campaign */
		name: string;
		/** Should this message be sent to subscribers who have received a campaign in the past 5 days? */
		recentlySentSubscriberOverride?: boolean;
		/** The current campaign status */
		status:
			| 'ACTIVE'
			| 'COMPLETED'
			| 'DRAFT'
			| 'ERROR'
			| 'INACTIVE'
			| 'IN_PROGRESS'
			| 'SCHEDULED'
			| 'STOPPED'
			| 'SUSPENDED'
			| 'ARCHIVED';
	};
	'contactAttributeValues.create': {
		/** Contact identifier */
		identifier: string;
		/** Podium unique identifier for attribute. */
		uid: string;
		/** The value of the attribute as a string. For `SINGLE_SELECT` and `MULTI_SELECT` attributes send the display label of an option; a `MULTI_SELECT` attribute also accepts an array of labels to select several options at once. */
		value: string | Array<string>;
	};
	'contactAttributeValues.delete': {
		/** Contact identifier */
		identifier: string;
		/** Podium unique identifier for attribute. */
		uid: string;
	};
	'contactAttributeValues.update': {
		/** Contact identifier */
		identifier: string;
		/** Podium unique identifier for attribute. */
		uid: string;
		/** The value of the attribute as a string. For `SINGLE_SELECT` and `MULTI_SELECT` attributes send the display label of an option; a `MULTI_SELECT` attribute also accepts an array of labels to select several options at once. */
		value: string | Array<string>;
	};
	'contactAttributes.create': {
		/** The data type of the attribute value */
		dataType:
			| 'ADDRESS'
			| 'BOOLEAN'
			| 'DATETIME'
			| 'FLOAT'
			| 'INTEGER'
			| 'STRING'
			| 'UUID'
			| 'SINGLE_SELECT'
			| 'MULTI_SELECT';
		/** If the attribute is encrypted it cannot be used as a filter. Attributes that will have sensitive information, such as PII or PHI, should be encrypted. Defaults to true. */
		isEncrypted?: boolean;
		/** The human-readable name of the attribute. A stable internal name is derived from it, so two labels that differ only in case, spacing or punctuation refer to the same attribute. */
		label: string;
		/** The scope the attribute belongs to: the calling application (`PRODUCT`) or the organization. */
		ownerResourceType: 'PRODUCT' | 'ORGANIZATION';
	};
	'contactAttributes.delete': {
		/** Podium unique identifier for attribute. */
		uid: string;
	};
	'contactAttributes.get': {
		/** Contacts attribute uid */
		uid: string;
	};
	'contactAttributes.list': Record<string, never>;
	'contactAttributes.update': {
		/** Podium unique identifier for attribute. */
		uid: string;
		/** The data type of the attribute value. */
		dataType?:
			| 'ADDRESS'
			| 'BOOLEAN'
			| 'DATETIME'
			| 'FLOAT'
			| 'INTEGER'
			| 'STRING'
			| 'UUID'
			| 'SINGLE_SELECT'
			| 'MULTI_SELECT';
		/** If the attribute is encrypted it cannot be used as a filter. Attributes that will have sensitive information, such as PII or PHI, should be encrypted. */
		isEncrypted?: boolean;
		/** The human-readable name of the attribute. A stable internal name is derived from it, so two labels that differ only in case, spacing or punctuation refer to the same attribute. */
		label?: string;
		/** The scope the attribute belongs to: the calling application (`PRODUCT`) or the organization. */
		ownerResourceType?: 'PRODUCT' | 'ORGANIZATION';
	};
	'contactPhotos.create': {
		/** Podium unique identifier for contact. */
		uid: string;
		data: {
			/** The location the photo is filed under. */
			locationUid: string;
		};
		/** The image file: JPEG, PNG, GIF or WebP. The whole request must be under 30 MB. */
		photo: FileInput;
	};
	'contactTagAssignments.add': {
		/** Contact identifier */
		identifier: string;
		/** Podium unique identifier for tag. */
		uid: string;
	};
	'contactTagAssignments.remove': {
		/** Contact identifier */
		identifier: string;
		/** Podium unique identifier for tag. */
		uid: string;
	};
	'contactTags.create': {
		/** The description of the tag */
		description: string;
		/** The label value for the tag */
		label: string;
	};
	'contactTags.get': {
		/** Contacts tags uid */
		uid: string;
	};
	'contactTags.list': Record<string, never>;
	'contactTags.update': {
		/** Podium unique identifier for tag. */
		uid: string;
		/** The description of the tag */
		description?: string;
		/** The label value for the tag */
		label?: string;
	};
	'contacts.create': {
		/** The address of the resource */
		address?: {
			/** The first line of the address */
			addressLine1?: string | null;
			/** The second line of the address */
			addressLine2?: string | null;
			/** The city of the address */
			city?: string | null;
			/** The country of the address */
			country?: string | null;
			/** The postal code of the address */
			postalCode?: string | null;
			/** The state of the address */
			state?: string | null;
		} | null;
		/** List of attribute objects */
		attributes?: Array<{
			/** Podium unique identifier for attribute. */
			uid: string;
			/** The value of the attribute as a string. For `SINGLE_SELECT` and `MULTI_SELECT` attributes send the display label of an option; a `MULTI_SELECT` attribute also accepts an array of labels to select several options at once. */
			value: string | Array<string>;
		}>;
		/** A contact status, you need either the name or uid */
		contactStatus?: {
			/** The status of the contact */
			name?: string;
			/** Podium unique identifier for contact status. */
			uid?: string;
		};
		/** The email address of the resource */
		email?: string;
		/** List of location UIDs */
		locations: Array<string>;
		/** The name of the resource */
		name: string;
		/** The phone number of the resource */
		phoneNumber?: string;
		/** List of tag UIDs */
		tags?: Array<string>;
	};
	'contacts.delete': {
		/** Conversation uid, phone number, or email to identify the contact. Phone number should be formatted as '+15555555555' */
		identifier: string;
	};
	'contacts.get': {
		/** Conversation uid, phone number, or email to identify the contact. Phone number should be formatted as '+15555555555' */
		identifier: string;
	};
	'contacts.list': {
		/** Retrieves the page of items that comes after the `cursor`. */
		cursor?: string;
		/** Max number of items to return per request. Defaults to `10`. */
		limit?: number;
		/** Filter contacts by updated_at. It will retrieve contacts updated after the provided date. Format: `YYYY-MM-DDTHH:MM:SSZ` */
		updated_at?: string;
	};
	'contacts.optInTransactional': {
		channel: {
			/** Identifier of the communication channel */
			identifier: string;
			/** Type of communication channel */
			type: 'PHONE';
		};
		/** Podium unique identifier for the location the contact belongs to */
		locationUid: string;
	};
	'contacts.optOut': {
		channel: {
			/** Identifier of the communication channel */
			identifier: string;
			/** Type of communication channel */
			type: 'PHONE';
		};
	};
	'contacts.optOutTransactional': {
		channel: {
			/** Identifier of the communication channel */
			identifier: string;
			/** Type of communication channel */
			type: 'PHONE';
		};
		/** Podium unique identifier for the location the contact belongs to */
		locationUid: string;
	};
	'contacts.update': {
		/** Conversation uid, phone number, or email to identify the contact. Phone number should be formatted as '+15555555555' */
		identifier: string;
		/** The address of the resource */
		address?: {
			/** The first line of the address */
			addressLine1?: string | null;
			/** The second line of the address */
			addressLine2?: string | null;
			/** The city of the address */
			city?: string | null;
			/** The country of the address */
			country?: string | null;
			/** The postal code of the address */
			postalCode?: string | null;
			/** The state of the address */
			state?: string | null;
		} | null;
		/** A contact status, you need either the name or uid */
		contactStatus?: {
			/** The status of the contact */
			name?: string;
			/** Podium unique identifier for contact status. */
			uid?: string;
		};
		/** Podium unique identifier for conversation. */
		conversationUid?: string;
		/** The email address of the resource */
		email?: string;
		/** List of location UIDs */
		locations?: Array<string>;
		/** The name of the resource */
		name?: string;
		/** The phone number of the resource */
		phoneNumber?: string;
	};
	'conversationAssignees.get': {
		/** Podium unique identifier for conversation. */
		uid: string;
	};
	'conversationAssignees.update': {
		/** Podium unique identifier for conversation. */
		uid: string;
		/** List of assignee user UIDs */
		assigneeUids?: Array<string>;
		/** Keep AI assignment - defaults to false */
		keepAiAssignment?: boolean | null;
		/** User assigning the conversation (to be shown in the notification) */
		name?: string | null;
	};
	'conversationLeadIds.get': {
		/** Podium unique identifier for location. */
		location_uid: string;
		/** Podium unique identifier for organization. */
		organization_uid: string;
		/** Podium unique identifier for conversation. */
		conversation_uid: string;
	};
	'conversationNotes.create': {
		/** Podium unique identifier for conversation. */
		uid: string;
		/** Body of the note. */
		body: string;
		/** Name of the person who created the note. */
		senderName: string;
	};
	'conversations.get': {
		/** Podium unique identifier for conversation. */
		uid: string;
	};
	'conversations.list': {
		/** Retrieves the page of items that comes after the `cursor`. */
		cursor?: string;
		/** Max number of items to return per request. Defaults to `10`. */
		limit?: number;
		/** Podium unique identifier for location. */
		locationUid?: string;
		/** Order by last activity: `asc` for oldest first, `desc` for most recent first. Defaults to `desc` when `since` is given, and to the historical creation order otherwise. Use `asc` when polling, so that a poll interrupted partway resumes from where it stopped rather than restarting. Follow… */
		order?: 'asc' | 'desc';
		/** Return only conversations whose last activity is at or after this time (inclusive). Compare against the `lastItemAt` field in the response. */
		since?: string;
	};
	'conversations.update': {
		/** Podium unique identifier for conversation. */
		uid: string;
		/** The name used in conversation assignment managerial items */
		assignedByName?: string | null;
		/** Podium unique identifier for user. */
		assignedUserUid?: string | null;
		/** Whether the conversation is open or closed. */
		closed?: boolean;
		/** List of assignee user UIDs */
		conversationAssigneeUids?: Array<string> | null;
	};
	'feedback.list': {
		/** Filter on the `createdAt` date. */
		createdAt?: {
			/** Greater than filter. */
			gt?: string;
			/** Greater than or equal to filter. */
			gte?: string;
			/** Less than filter. */
			lt?: string;
			/** Less than or equal to filter. */
			lte?: string;
		};
		/** Max number of items to return per request. Defaults to `10`. */
		limit?: number;
		/** Retrieves the page of items that comes after the `cursor`. */
		cursor?: string;
	};
	'invoices.cancel': {
		/** Podium unique identifier for invoice. */
		uid: string;
		/** Podium unique identifier for location. */
		locationUid: string;
		/** Internal note left as to why it was canceled. */
		note: string;
	};
	'invoices.charge': {
		/** Podium unique identifier for invoice. */
		uid: string;
		/** Optional idempotency identifier to make retries safe. */
		idempotencyUid?: string;
		/** Podium unique identifier for location. */
		locationUid: string;
		/** Stripe payment method id. */
		paymentMethodId: string;
		/** Whether the card should be saved for future off-session charges. */
		shouldSaveCardOnFile?: boolean;
	};
	'invoices.create': {
		/** Podium unique identifier for bank account. */
		accountUid?: string;
		/** Restrict allowed payment options to the ones provided. */
		allowedPaymentOptions?: Array<
			'bankAccount' | 'creditCard' | 'debitCard' | 'buyNowPayLaterAffirm'
		>;
		/** Identifies the Messenger channel. Must be a valid email address or a phone number. Non-US/Canada numbers must include the country code (e.g. +61 for AUS) */
		channelIdentifier: string;
		/** Name of the customer who will receive the invoice. */
		customerName: string;
		/** An identifier that can be used as reference ID from an external system. */
		invoiceNumber: string;
		lineItems: Array<{
			/** Amount to be charged for the line item, represented in cents. */
			amount: number;
			/** Description of the item or service being charged. */
			description?: string;
		}>;
		/** Podium unique identifier for location. */
		locationUid: string;
		/** Podium unique identifier for card reader. */
		readerUid?: string;
	};
	'invoices.get': {
		/** Podium unique identifier for invoice. */
		uid: string;
		/** Podium unique identifier for location. */
		locationUid: string;
	};
	'invoices.list': {
		/** Podium unique identifier for location. */
		locationUid?: string;
		/** Return invoices with a payment whose `createdAt` is greater or equal to this date. */
		datePaid?: string;
		/** Return invoices with a refund whose `createdAt` is greater or equal to this date. */
		dateRefunded?: string;
		/** Return invoices whose `createdAt` is greater or equal to this date. */
		dateCreated?: string;
		/** Max number of items to return per request. Defaults to `10`. */
		limit?: number;
		/** Retrieves the page of items that comes after or before the `cursor`. */
		cursor?: string;
	};
	'invoices.markAsPaid': {
		/** Podium unique identifier for invoice. */
		uid: string;
		/** Day the customer paid. Defaults to today. */
		datePaid?: string;
		/** Podium unique identifier for location. */
		locationUid: string;
		/** Note kept on the payment. */
		note?: string;
		/** Custom payment type of the location. Required when `paymentMethod` is `other`. */
		otherTypeUid?: string;
		/** How the customer paid. `other` needs `otherTypeUid`, one of the location's custom payment types. */
		paymentMethod: 'cash' | 'check' | 'other';
		/** Reference for the payment in the system it was paid in, such as a cheque number. */
		referenceNumber?: string;
	};
	'invoices.refund': {
		/** Podium unique identifier for invoice. */
		uid: string;
		/** Amount to refund on the invoice, represented in cents. */
		amount: number;
		/** Podium unique identifier for location. */
		locationUid: string;
		/** Detailed note for why the refund was initiated. */
		note?: string;
		/** Podium unique identifier for payment. */
		paymentUid: string;
		/** Generic reason for why the refund was initiated. */
		reason:
			| 'accidental_charge'
			| 'canceled'
			| 'duplicate'
			| 'fraudulent'
			| 'requested_by_customer';
	};
	'leadWritebacks.create': {
		/** Conversation uid of the lead. */
		uid: string;
	};
	'locations.get': {
		/** Podium unique identifier for location. */
		uid: string;
	};
	'locations.list': {
		/** String you would like to search for in the `searchFields` parameter. */
		search?: string;
		/** A list of the fields where you want to search for the `search` parameters. e.g. ?searchFields[]=name&searchFields[]=displayname */
		searchFields?: Array<
			'address' | 'displayName' | 'name' | 'podiumPhoneNumber'
		>;
		/** Max number of items to return per request. Defaults to `10`. */
		limit?: number;
		/** Only return locations that were created after the given date. Combine with `createdBefore` to select a window, e.g. every location created since the last time you polled. */
		createdAfter?: string;
		/** Only return locations that were created at or before the given date. Inclusive, so a poller can pass the previous request's `createdBefore` as the next `createdAfter` without missing a location. */
		createdBefore?: string;
		/** Only return locations that have been updated after the given date. */
		updatedAfter?: string;
		/** Retrieves the page of items that comes after the `cursor`. */
		cursor?: string;
	};
	'locations.update': {
		/** Podium unique identifier for location. */
		uid: string;
		/** Address of the location with details */
		addressDetails?: {
			/** The city of the location's address */
			city?: string;
			/** The country of the location's address */
			country?: string;
			/** The long country name of the location's address */
			countryLongName?: string;
			/** The house number of the location's address */
			houseNumber?: string;
			/** The postal code of the location's address */
			postalCode?: string;
			/** The road of the location's address */
			road?: string;
			/** The state of the location's address */
			state?: string;
			/** The long state name of the location's address */
			stateLongName?: string;
			/** The unit of the location's address */
			unit?: string;
		};
		/** The display name of the resource */
		displayName?: string;
		/** The name of the resource */
		name?: string;
		/** The phone number of the resource */
		phoneNumber?: string;
	};
	'messages.get': {
		/** Podium unique identifier for message. */
		uid: string;
		/** Podium unique identifier for conversation. */
		conversation_uid: string;
	};
	'messages.importMessage': {
		/** Text of the message. */
		body: string;
		/** The channel that the message was sent to. */
		channel: {
			/** Identifies the Messenger channel. Must be a valid email address or a phone number. Non-US/Canada numbers must include the country code (e.g. +61 for AUS) */
			identifier: string;
			/** Messenger channel for the conversation. */
			type: 'email' | 'phone';
		};
		/** Name of the contact that the message was sent to. */
		contactName: string;
		/** Direction of the message. */
		direction: 'inbound' | 'outbound';
		/** Podium unique identifier for location. */
		locationUid: string;
		/** When the mesage was originally published. */
		publishedAt: string;
		/** Subject of the message. */
		subject?: string;
	};
	'messages.list': {
		/** Podium unique identifier for conversation. */
		conversation_uid: string;
		/** Cursor used to access next or previous page in pagination. */
		cursor?: string;
		/** Order by publish date: `asc` for oldest first, `desc` for most recent first. Defaults to `desc`. Use `asc` when polling, so that a poll interrupted partway resumes from where it stopped rather than restarting. Follow `nextCursor` until it is `null` before advancing `since`: `since` is inclusive… */
		order?: 'asc' | 'desc';
		/** Return only messages published at or after this time (inclusive). Compare against the `createdAt` field in the response, which is the earliest publish date across the message's items. A message whose items span the boundary is still returned whole, so its `createdAt` can predate `since`. A… */
		since?: string;
	};
	'messages.send': {
		/** Text of the message. */
		body: string;
		/** Channel to send the message to. */
		channel: {
			/** Identifies the Messenger channel. Must be a valid email address or a phone number. Non-US/Canada numbers must include the country code (e.g. +61 for AUS) */
			identifier: string;
			/** Messenger channel for the conversation. */
			type: 'email' | 'phone';
		};
		/** Name of the contact to send the message to. If a contact already exists for the channel then their name will be updated. */
		contactName?: string;
		/** Podium unique identifier for location. */
		locationUid: string;
		/** The name that will be credited with sending the message. This will appear under the sent message in the Podium app. */
		senderName?: string;
		/** new conversations will be created in a 'closed' state by default. This will override that setting going to 'open' inbox. */
		setOpenInbox?: boolean;
		/** Subject of the message. */
		subject?: string;
	};
	'messages.sendWithAttachment': {
		/** The attachment content. */
		attachment?: FileInput;
		data: {
			/** Text of the message. */
			body: string;
			/** Channel to send the message to. */
			channel: {
				/** Identifies the Messenger channel. Must be a valid email address or a phone number. Non-US/Canada numbers must include the country code (e.g. +61 for AUS) */
				identifier: string;
				/** Messenger channel for the conversation. */
				type: 'email' | 'phone';
			};
			/** Name of the contact to send the message to. If a contact already exists for the channel then their name will be updated. */
			contactName?: string;
			/** Podium unique identifier for location. */
			locationUid: string;
			/** The name that will be credited with sending the message. This will appear under the sent message in the Podium app. */
			senderName?: string;
			/** Subject of the message. */
			subject?: string;
		};
	};
	'organizations.get': {
		/** Podium unique identifier for organization. */
		uid: string;
	};
	'paymentAccounts.list': {
		/** Narrow the results to a single location the caller has access to. */
		locationUid?: string;
	};
	'payments.get': {
		/** Podium unique identifier for payment. */
		uid: string;
	};
	'productImages.delete': {
		/** Podium unique identifier for product. */
		uid: string;
		/** Podium unique identifier for location. */
		locationUid: string;
		/** List of image uids to delete */
		uids: Array<string>;
	};
	'productImages.upload': {
		/** Podium unique identifier for product. */
		uid: string;
		/** List of images */
		images: Array<{
			/** The base64 binary or the URL of the image */
			data?: string;
			/** Whether the image should be set as the primary image or not */
			isPrimary?: boolean | null;
		}>;
		/** Podium unique identifier for location. */
		locationUid: string;
	};
	'products.get': {
		/** Podium unique identifier for product. */
		uid: string;
	};
	'products.list': {
		/** Podium unique identifier for location. */
		locationUid?: string;
		/** External id of the product. */
		xid?: string;
		/** Max number of items to return per request. Defaults to `10`. */
		limit?: number;
		/** Retrieves the page of items that comes after the `cursor`. */
		cursor?: string;
	};
	'readers.get': {
		/** Podium unique identifier for reader. */
		uid: string;
	};
	'refunds.create': {
		/** Podium unique identifier for bank account. */
		accountUid?: string;
		/** Amount to refund to the customer, represented in cents. */
		amount: number;
		/** Identifies the Messenger channel. Must be a valid email address or a phone number. Non-US/Canada numbers must include the country code (e.g. +61 for AUS) */
		channelIdentifier: string;
		/** Name of the customer who will receive the refund. */
		customerName: string;
		/** Podium unique identifier for location. */
		locationUid: string;
		/** Podium unique identifier for card reader. */
		readerUid: string;
		/** Generic reason for why the refund was initiated. */
		reason:
			| 'accidental_charge'
			| 'canceled'
			| 'duplicate'
			| 'fraudulent'
			| 'requested_by_customer'
			| 'other';
	};
	'refunds.get': {
		/** Podium unique identifier for refund. */
		uid: string;
		/** Podium unique identifier for location. */
		locationUid: string;
	};
	'reviewAttributions.create': {
		/** Podium unique identifier for review. */
		uid: string;
		/** Podium location identifier that review attribution will be tied to. */
		locationUid: string;
		/** Podium user identifier that review will be attributed to. */
		userUid: string;
	};
	'reviewAttributions.delete': {
		/** Podium unique identifier for review. */
		uid: string;
		/** Podium user identifier that review will be attributed to. */
		userUid: string;
	};
	'reviewInvites.create': {
		/** The customer email. Required if phoneNumber not present */
		email?: string;
		/** Podium location identifier that review invite link will be created for */
		locationUid: string;
		/** The customer phone number. */
		phoneNumber?: string;
	};
	'reviewInvites.get': {
		/** Podium unique identifier for review invite. */
		uid: string;
	};
	'reviewInvites.list': {
		/** Filter on the `createdAt` date. */
		createdAt?: {
			/** Greater than filter. */
			gt?: string;
			/** Greater than or equal to filter. */
			gte?: string;
			/** Less than filter. */
			lt?: string;
			/** Less than or equal to filter. */
			lte?: string;
		};
		/** Filter by the senderUid */
		senderUid?: string;
		/** Max number of items to return per request. Defaults to `10`. */
		limit?: number;
		/** Retrieves the page of items that comes after the `cursor`. */
		cursor?: string;
		/** Filter on the `updatedAt` date. */
		updatedAt?: {
			/** Greater than filter. */
			gt?: string;
			/** Greater than or equal to filter. */
			gte?: string;
			/** Less than filter. */
			lt?: string;
			/** Less than or equal to filter. */
			lte?: string;
		};
	};
	'reviewResponses.create': {
		/** Review UID you are creating the response for */
		uid: string;
		/** The review response body */
		body: string;
	};
	'reviewResponses.list': {
		/** Review UID you are requesting the responses of. */
		uid: string;
	};
	'reviewResponses.update': {
		/** Review UID you are updating the response for. */
		review_uid: string;
		/** Review response UID you are updating the response with. */
		uid: string;
		/** The review response body */
		body: string;
	};
	'reviewSiteSummaries.list': {
		/** Filter on the `createdAt` date. */
		createdAt?: {
			/** Greater than filter. */
			gt?: string;
			/** Greater than or equal to filter. */
			gte?: string;
			/** Less than filter. */
			lt?: string;
			/** Less than or equal to filter. */
			lte?: string;
		};
		/** List of locations to filter the results by. */
		locationUids?: Array<string>;
		/** Filter on the user uid that the reviews are attributed to. */
		userUid?: string;
	};
	'reviewSummaries.list': {
		/** Filter on the `createdAt` date. */
		createdAt?: {
			/** Greater than filter. */
			gt?: string;
			/** Greater than or equal to filter. */
			gte?: string;
			/** Less than filter. */
			lt?: string;
			/** Less than or equal to filter. */
			lte?: string;
		};
		/** List of locations to filter the results by. */
		locationUids?: Array<string>;
		/** Filter on the user uid that the reviews are attributed to. */
		userUid?: string;
	};
	'reviews.get': {
		/** Podium unique identifier for review. */
		uid: string;
	};
	'reviews.list': {
		/** Filter on the `createdAt` date. */
		createdAt?: {
			/** Greater than filter. */
			gt?: string;
			/** Greater than or equal to filter. */
			gte?: string;
			/** Less than filter. */
			lt?: string;
			/** Less than or equal to filter. */
			lte?: string;
		};
		/** Retrieves the page of items that comes after the `cursor`. */
		cursor?: string;
		/** Max number of items to return per request. Defaults to `10`. */
		limit?: number;
		/** Filter on the `updatedAt` date. */
		updatedAt?: {
			/** Greater than filter. */
			gt?: string;
			/** Greater than or equal to filter. */
			gte?: string;
			/** Less than filter. */
			lt?: string;
			/** Less than or equal to filter. */
			lte?: string;
		};
	};
	'templates.create': {
		/** The access level of the template. Must be 'location' or 'organization'. */
		accessLevel: 'location' | 'organization';
		/** URL of template attachment. */
		attachmentUrl?: string | null;
		/** list of locations or empty list. Required when 'accessLevel' is 'location'. */
		locationUids?: Array<string> | null;
		/** If the template can be deleted. */
		nonDeletable?: boolean;
		/** The template subject. */
		subject?: string;
		/** Text of the template message. */
		text: string;
		/** Title of the template. */
		title: string;
		/** Type of the template. Must be 'custom, 'review_invite', or 'review_invite_backup' */
		type: 'custom' | 'review_invite' | 'review_invite_backup';
	};
	'templates.delete': {
		/** Podium unique identifier for templates. */
		uid: string;
	};
	'templates.list': {
		/** Filter by types: "custom", "review_invite", or "review_invite_backup", defaults to "custom" */
		types?: Array<'custom' | 'review_invite' | 'review_invite_backup'>;
		/** Podium unique identifier for location. */
		locationUid?: string;
	};
	'templates.update': {
		/** Template uid */
		uid: string;
		/** The access level of the template. Must be 'location' or 'organization'. */
		accessLevel: 'location' | 'organization';
		/** URL of template attachment. */
		attachmentUrl?: string | null;
		/** list of locations or empty list. Required when 'accessLevel' is 'location'. */
		locationUids?: Array<string> | null;
		/** If the template can be deleted. */
		nonDeletable?: boolean;
		/** The template subject. */
		subject?: string;
		/** Text of the template message. */
		text: string;
		/** Title of the template. */
		title: string;
		/** Type of the template. Must be 'custom, 'review_invite', or 'review_invite_backup' */
		type: 'custom' | 'review_invite' | 'review_invite_backup';
	};
	'users.get': {
		/** Podium unique identifier for user. */
		uid: string;
	};
	'users.list': {
		/** String you would like to search for in the `searchFields` parameter. */
		search?: string;
		/** Filter on the `createdAt` date. */
		createdAt?: {
			/** Greater than filter. */
			gt?: string;
			/** Greater than or equal to filter. */
			gte?: string;
			/** Less than filter. */
			lt?: string;
			/** Less than or equal to filter. */
			lte?: string;
		};
		/** A list of the fields where you want to search for the `search` parameters. e.g. ?searchFields[]=name&searchFields[]=displayname */
		searchFields?: Array<'address' | 'phone' | 'fullName'>;
		/** Max number of items to return per request. Defaults to `10`. */
		limit?: number;
		/** Retrieves the page of items that comes after the `cursor`. */
		cursor?: string;
		/** Include users with ai_agent role. Defaults to true if not specified. */
		includeAgents?: boolean;
	};
	'webhooks.delete': {
		/** Podium unique identifier for webhook. */
		uid: string;
	};
	'webhooks.get': {
		/** Podium unique identifier for webhook. */
		uid: string;
	};
	'webhooks.list': Record<string, never>;
};

export type PodiumOperationOutputs = {
	'appointments.create': {
		/** An appointment. Read endpoints return appointments known to CRM Core (integration-synced and AI-scheduled). Appointments created through `POST /v4/appointments` are managed by a separate scheduler and are not returned by the read endpoints. */
		data?: {
			/** Whether Podium's AI scheduled the appointment. */
			aiGenerated?: boolean | null;
			/** The appointment type as CRM Core records it, e.g. `service`. */
			appointmentType?: string | null;
			/** Assigned user object */
			assignedUser?: {
				/** Podium unique identifier for user. */
				uid?: string | null;
			} | null;
			/** The customer's confirmation response, when one has been recorded. */
			confirmation?: {
				status?: string | null;
				/** When the confirmation response was recorded. */
				updatedAt?: string | null;
			} | null;
			/** The CRM contact the appointment is for. */
			contact?: {
				/** Podium unique identifier for contact. */
				uid?: string | null;
			} | null;
			/** Name of the contact. */
			contactName?: string | null;
			/** Phone number of the contact. */
			contactPhoneNumber?: string | null;
			/** When the appointment was created. */
			createdAt?: string | null;
			/** Custom fields on the appointment as name/value pairs, sorted by `name`. Names are the integration's own keys, returned verbatim. The read endpoints return an empty list when the appointment carries no custom fields, while the create response returns null. The Podium-written… */
			customFields?: Array<{
				/** The custom field's key. */
				name?: string | null;
				/** The custom field's value: a string, number, boolean, or list of strings. */
				value?: PodiumJsonValue | null;
			}> | null;
			/** Date and time of the appointment. */
			datetime?: string | null;
			/** Description of the appointment. */
			description?: string | null;
			/** How many miuntes long the appointment is. */
			durationMin?: number | null;
			/** When the appointment ends. */
			endAt?: string | null;
			/** The integration's own identifier for the appointment. */
			externalId?: string | null;
			/** The integration's own status, e.g. `Scheduled`. */
			externalStatus?: string | null;
			/** Podium unique identifier for integration that synced the appointment. */
			integrationUid?: string | null;
			/** Location object */
			location?: {
				/** Podium unique identifier for location. */
				uid?: string | null;
			} | null;
			/** Note that is attached to the appointment. */
			note?: string | null;
			/** When the appointment starts. */
			startAt?: string | null;
			/** Status of the appointment. On the read endpoints this is only the customer's confirmation response through Podium: `confirmed`, `cancelled` when declined, and `null` when Podium holds no confirmation for the appointment; the integration's own status is `externalStatus`. `completed`, `no_show`… */
			status?: string | null;
			/** Title of the appointment. */
			title?: string | null;
			/** Type of appointment. */
			type?: string | null;
			/** Podium unique identifier for appointment. */
			uid?: string | null;
			/** When the appointment was updated. */
			updatedAt?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'appointments.get': {
		/** An appointment. Read endpoints return appointments known to CRM Core (integration-synced and AI-scheduled). Appointments created through `POST /v4/appointments` are managed by a separate scheduler and are not returned by the read endpoints. */
		data?: {
			/** Whether Podium's AI scheduled the appointment. */
			aiGenerated?: boolean | null;
			/** The appointment type as CRM Core records it, e.g. `service`. */
			appointmentType?: string | null;
			/** Assigned user object */
			assignedUser?: {
				/** Podium unique identifier for user. */
				uid?: string | null;
			} | null;
			/** The customer's confirmation response, when one has been recorded. */
			confirmation?: {
				status?: string | null;
				/** When the confirmation response was recorded. */
				updatedAt?: string | null;
			} | null;
			/** The CRM contact the appointment is for. */
			contact?: {
				/** Podium unique identifier for contact. */
				uid?: string | null;
			} | null;
			/** Name of the contact. */
			contactName?: string | null;
			/** Phone number of the contact. */
			contactPhoneNumber?: string | null;
			/** When the appointment was created. */
			createdAt?: string | null;
			/** Custom fields on the appointment as name/value pairs, sorted by `name`. Names are the integration's own keys, returned verbatim. The read endpoints return an empty list when the appointment carries no custom fields, while the create response returns null. The Podium-written… */
			customFields?: Array<{
				/** The custom field's key. */
				name?: string | null;
				/** The custom field's value: a string, number, boolean, or list of strings. */
				value?: PodiumJsonValue | null;
			}> | null;
			/** Date and time of the appointment. */
			datetime?: string | null;
			/** Description of the appointment. */
			description?: string | null;
			/** How many miuntes long the appointment is. */
			durationMin?: number | null;
			/** When the appointment ends. */
			endAt?: string | null;
			/** The integration's own identifier for the appointment. */
			externalId?: string | null;
			/** The integration's own status, e.g. `Scheduled`. */
			externalStatus?: string | null;
			/** Podium unique identifier for integration that synced the appointment. */
			integrationUid?: string | null;
			/** Location object */
			location?: {
				/** Podium unique identifier for location. */
				uid?: string | null;
			} | null;
			/** Note that is attached to the appointment. */
			note?: string | null;
			/** When the appointment starts. */
			startAt?: string | null;
			/** Status of the appointment. On the read endpoints this is only the customer's confirmation response through Podium: `confirmed`, `cancelled` when declined, and `null` when Podium holds no confirmation for the appointment; the integration's own status is `externalStatus`. `completed`, `no_show`… */
			status?: string | null;
			/** Title of the appointment. */
			title?: string | null;
			/** Type of appointment. */
			type?: string | null;
			/** Podium unique identifier for appointment. */
			uid?: string | null;
			/** When the appointment was updated. */
			updatedAt?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'appointments.list': {
		data?: Array<{
			/** Whether Podium's AI scheduled the appointment. */
			aiGenerated?: boolean | null;
			/** The appointment type as CRM Core records it, e.g. `service`. */
			appointmentType?: string | null;
			/** Assigned user object */
			assignedUser?: {
				/** Podium unique identifier for user. */
				uid?: string | null;
			} | null;
			/** The customer's confirmation response, when one has been recorded. */
			confirmation?: {
				status?: string | null;
				/** When the confirmation response was recorded. */
				updatedAt?: string | null;
			} | null;
			/** The CRM contact the appointment is for. */
			contact?: {
				/** Podium unique identifier for contact. */
				uid?: string | null;
			} | null;
			/** Name of the contact. */
			contactName?: string | null;
			/** Phone number of the contact. */
			contactPhoneNumber?: string | null;
			/** When the appointment was created. */
			createdAt?: string | null;
			/** Custom fields on the appointment as name/value pairs, sorted by `name`. Names are the integration's own keys, returned verbatim. The read endpoints return an empty list when the appointment carries no custom fields, while the create response returns null. The Podium-written… */
			customFields?: Array<{
				/** The custom field's key. */
				name?: string | null;
				/** The custom field's value: a string, number, boolean, or list of strings. */
				value?: PodiumJsonValue | null;
			}> | null;
			/** Date and time of the appointment. */
			datetime?: string | null;
			/** Description of the appointment. */
			description?: string | null;
			/** How many miuntes long the appointment is. */
			durationMin?: number | null;
			/** When the appointment ends. */
			endAt?: string | null;
			/** The integration's own identifier for the appointment. */
			externalId?: string | null;
			/** The integration's own status, e.g. `Scheduled`. */
			externalStatus?: string | null;
			/** Podium unique identifier for integration that synced the appointment. */
			integrationUid?: string | null;
			/** Location object */
			location?: {
				/** Podium unique identifier for location. */
				uid?: string | null;
			} | null;
			/** Note that is attached to the appointment. */
			note?: string | null;
			/** When the appointment starts. */
			startAt?: string | null;
			/** Status of the appointment. On the read endpoints this is only the customer's confirmation response through Podium: `confirmed`, `cancelled` when declined, and `null` when Podium holds no confirmation for the appointment; the integration's own status is `externalStatus`. `completed`, `no_show`… */
			status?: string | null;
			/** Title of the appointment. */
			title?: string | null;
			/** Type of appointment. */
			type?: string | null;
			/** Podium unique identifier for appointment. */
			uid?: string | null;
			/** When the appointment was updated. */
			updatedAt?: string | null;
		}> | null;
		/** Additional response data. */
		metadata?: {
			nextCursor?: string | null;
			/** The resource URL. */
			url?: string | null;
			previousCursor?: string | null;
			version?: string | null;
		} | null;
	};
	'calls.get': {
		/** A phone call. */
		data?: {
			/** Whether the caller abandoned the AI. */
			aiAbandoned?: boolean | null;
			/** The CRM contact matched to the customer number, if any. */
			contact?: {
				/** Podium unique identifier for contact. */
				uid?: string | null;
			} | null;
			/** Podium unique identifier for conversation. */
			conversationUid?: string | null;
			/** When Podium recorded the call. */
			createdAt?: string | null;
			/** The customer's phone number. */
			customerPhoneNumber?: string | null;
			/** Whether the call was initiated by the customer (inbound) or the location (outbound). `null` for any other kind of call, such as an internal call between users. */
			direction?: string | null;
			/** Total call duration in seconds, including ring time. */
			durationSeconds?: number | null;
			/** When the call ended: when it started plus its duration, or, for a call with no recorded duration, when Podium recorded its final state. */
			endedAt?: string | null;
			eventType?: string | null;
			/** Whether Podium's AI handled the call. */
			handledByAi?: boolean | null;
			/** Whether a voicemail recording was left. */
			hasVoicemail?: boolean | null;
			/** Whether the call was placed from a private number. */
			isPrivate?: boolean | null;
			/** The Podium location's phone number. */
			locationPhoneNumber?: string | null;
			/** Podium unique identifier for location. */
			locationUid?: string | null;
			/** Podium unique identifier for organization. */
			organizationUid?: string | null;
			/** Deep link to the call in Podium. */
			phoneDetailsUrl?: string | null;
			/** When the call began. */
			startedAt?: string | null;
			/** Current or final state of the call. */
			status?: string | null;
			/** Podium unique identifier for call. */
			uid?: string | null;
			/** When the call record last changed. `since` compares against this field. */
			updatedAt?: string | null;
			/** UID of the user who handled the call, if any. */
			userUid?: string | null;
			/** Present when a voicemail was left. Fetch the transcript and recording from `GET /v4/calls/{uid}/voicemail`. */
			voicemail?: {
				durationSeconds?: number | null;
			} | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'calls.list': {
		data?: Array<{
			/** Whether the caller abandoned the AI. */
			aiAbandoned?: boolean | null;
			/** The CRM contact matched to the customer number, if any. */
			contact?: {
				/** Podium unique identifier for contact. */
				uid?: string | null;
			} | null;
			/** Podium unique identifier for conversation. */
			conversationUid?: string | null;
			/** When Podium recorded the call. */
			createdAt?: string | null;
			/** The customer's phone number. */
			customerPhoneNumber?: string | null;
			/** Whether the call was initiated by the customer (inbound) or the location (outbound). `null` for any other kind of call, such as an internal call between users. */
			direction?: string | null;
			/** Total call duration in seconds, including ring time. */
			durationSeconds?: number | null;
			/** When the call ended: when it started plus its duration, or, for a call with no recorded duration, when Podium recorded its final state. */
			endedAt?: string | null;
			eventType?: string | null;
			/** Whether Podium's AI handled the call. */
			handledByAi?: boolean | null;
			/** Whether a voicemail recording was left. */
			hasVoicemail?: boolean | null;
			/** Whether the call was placed from a private number. */
			isPrivate?: boolean | null;
			/** The Podium location's phone number. */
			locationPhoneNumber?: string | null;
			/** Podium unique identifier for location. */
			locationUid?: string | null;
			/** Podium unique identifier for organization. */
			organizationUid?: string | null;
			/** Deep link to the call in Podium. */
			phoneDetailsUrl?: string | null;
			/** When the call began. */
			startedAt?: string | null;
			/** Current or final state of the call. */
			status?: string | null;
			/** Podium unique identifier for call. */
			uid?: string | null;
			/** When the call record last changed. `since` compares against this field. */
			updatedAt?: string | null;
			/** UID of the user who handled the call, if any. */
			userUid?: string | null;
			/** Present when a voicemail was left. Fetch the transcript and recording from `GET /v4/calls/{uid}/voicemail`. */
			voicemail?: {
				durationSeconds?: number | null;
			} | null;
		}> | null;
		/** Additional response data. */
		metadata?: {
			nextCursor?: string | null;
			/** The resource URL. */
			url?: string | null;
			previousCursor?: string | null;
			version?: string | null;
		} | null;
	};
	'campaignInteractions.list': {
		data?: Array<{
			/** Reference to the Campaign resource. */
			campaign?: {
				/** Podium unique identifier for the referenced resource. */
				uid?: string | null;
			} | null;
			/** Reference to the Contact resource. */
			contact?: {
				/** Podium unique identifier for the referenced resource. */
				uid?: string | null;
			} | null;
			/** Reference to the Conversation resource. */
			conversation?: {
				/** Podium unique identifier for the referenced resource. */
				uid?: string | null;
			} | null;
			/** When the interaction occurred. */
			createdAt?: string | null;
			/** The type of campaign interaction this record represents */
			interactionType?: string | null;
			/** Reference to the Location resource. */
			location?: {
				/** Podium unique identifier for the referenced resource. */
				uid?: string | null;
			} | null;
			/** Podium unique identifier for Campaign interaction uuid. */
			uid?: string | null;
			/** When the interaction was last updated */
			updatedAt?: string | null;
		}> | null;
		/** Additional response data. */
		metadata?: {
			nextCursor?: string | null;
			previousCursor?: string | null;
			/** Total number of items available. */
			totalItems?: number | null;
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'campaignMessages.create': {
		/** A message from a Podium conversation. Messages include each exchange within a conversation and include conversations for all channels within Podium (Facebook Messenger, SMS text, GMB, etc). ## Deprecations The `contact` and `sender` object fields have been deprecated, they are currently only… */
		data?: {
			/** URL of message attachment. This field is deprecated, please refer to the attachmentUrl in the items array. */
			attachmentUrl?: string | null;
			/** Body of the message. */
			body?: string | null;
			/** To whom the message was sent or from whom it was received. */
			contact?: {
				/** Identifier of the contact that is used external to Podium. */
				externalIdentifier?: string | null;
				/** Name of the contact. */
				name?: string | null;
				/** Podium unique identifier for contact. */
				uid?: string | null;
			} | null;
			/** Name of the contact. */
			contactName?: string | null;
			/** The conversation to which the message belongs. */
			conversation?: {
				/** Podium unique identifier for user. */
				assignedUserUid?: string | null;
				/** Channel that the conversation is in. */
				channel?: {
					/** Identifies the Messenger channel. Must be a valid email address or a phone number. Non-US/Canada numbers must include the country code (e.g. +61 for AUS) */
					identifier?: string | null;
					/** Messenger channel. */
					type?: string | null;
				} | null;
				/** When the conversation was started. */
				startedAt?: string | null;
				/** Podium unique identifier for conversation. */
				uid?: string | null;
			} | null;
			/** When the message was created. */
			createdAt?: string | null;
			/** If the message failed to send, this will be the reason. */
			failureReason?: string | null;
			items?: Array<{
				/** MIME type of the message attachment. */
				attachmentContentType?: string | null;
				/** Public URL of the message attachment. NOTE: There is an expiry of 7 days on this URL. */
				attachmentUrl?: string | null;
				/** Body of the message. */
				body?: string | null;
				/** When the message item was created. */
				createdAt?: string | null;
				/** Status of the message item. */
				deliveryStatus?: string | null;
				/** When the item was encrypted. `null` if the item is not encrypted. */
				encryptedAt?: string | null;
				/** The send body of the message item that the end consumer sees. */
				sendBody?: string | null;
				/** The source type of the message item. */
				sourceType?: string | null;
				/** The type of the message item. */
				type?: string | null;
				/** Podium unique identifier for message item. */
				uid?: string | null;
			} | null> | null;
			/** Location from which the message was sent or to where the message was sent. */
			location?: {
				/** Podium unique identifier for organization. */
				organizationUid?: string | null;
				/** Podium unique identifier for location. */
				uid?: string | null;
			} | null;
			/** If the message was sent from Podium then this will be the Podium user who sent it. */
			sender?: {
				/** Podium unique identifier for user. */
				uid?: string | null;
			} | null;
			/** Podium unique identifier for user. If the message was sent from Podium then this will be the Podium user who sent it. */
			senderUid?: string | null;
			/** Podium unique identifier for message. */
			uid?: string | null;
			/** The page URL where the webchat widget was submitted from. Only present when the message originated from a website widget. */
			webchatUrl?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'campaigns.create': {
		/** A campaign. */
		data?: {
			/** Time at which the resource was created. Date time is in Coordinated Universal Time (UTC). */
			createdAt?: string | null;
			/** Time at which the campaign completed, stopped or errored. Date time is in Coordinated Universal Time (UTC). */
			endedAt?: string | null;
			locations?: Array<{
				/** Podium unique identifier for the referenced resource. */
				uid?: string | null;
			}> | null;
			/** The message sent to subscribers */
			message?: string | null;
			/** Name of the campaign */
			name?: string | null;
			/** Reference to the organization resource. */
			organization?: {
				/** Podium unique identifier for the referenced resource. */
				uid?: string | null;
			} | null;
			/** Time at which the campaign messsages started sending. Date time is in Coordinated Universal Time (UTC). */
			startedAt?: string | null;
			/** The current campaign status */
			status?: string | null;
			/** Podium unique identifier for campaign. */
			uid?: string | null;
			/** Time at which the resource was updated. Date time is in Coordinated Universal Time (UTC). */
			updatedAt?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'campaigns.delete': {
		/** A campaign. */
		data?: {
			/** Time at which the resource was created. Date time is in Coordinated Universal Time (UTC). */
			createdAt?: string | null;
			/** Time at which the campaign completed, stopped or errored. Date time is in Coordinated Universal Time (UTC). */
			endedAt?: string | null;
			locations?: Array<{
				/** Podium unique identifier for the referenced resource. */
				uid?: string | null;
			}> | null;
			/** The message sent to subscribers */
			message?: string | null;
			/** Name of the campaign */
			name?: string | null;
			/** Reference to the organization resource. */
			organization?: {
				/** Podium unique identifier for the referenced resource. */
				uid?: string | null;
			} | null;
			/** Time at which the campaign messsages started sending. Date time is in Coordinated Universal Time (UTC). */
			startedAt?: string | null;
			/** The current campaign status */
			status?: string | null;
			/** Podium unique identifier for campaign. */
			uid?: string | null;
			/** Time at which the resource was updated. Date time is in Coordinated Universal Time (UTC). */
			updatedAt?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'campaigns.get': {
		/** A campaign. */
		data?: {
			/** Time at which the resource was created. Date time is in Coordinated Universal Time (UTC). */
			createdAt?: string | null;
			/** Time at which the campaign completed, stopped or errored. Date time is in Coordinated Universal Time (UTC). */
			endedAt?: string | null;
			locations?: Array<{
				/** Podium unique identifier for the referenced resource. */
				uid?: string | null;
			}> | null;
			/** The message sent to subscribers */
			message?: string | null;
			/** Name of the campaign */
			name?: string | null;
			/** Reference to the organization resource. */
			organization?: {
				/** Podium unique identifier for the referenced resource. */
				uid?: string | null;
			} | null;
			/** Time at which the campaign messsages started sending. Date time is in Coordinated Universal Time (UTC). */
			startedAt?: string | null;
			/** The current campaign status */
			status?: string | null;
			/** Podium unique identifier for campaign. */
			uid?: string | null;
			/** Time at which the resource was updated. Date time is in Coordinated Universal Time (UTC). */
			updatedAt?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'campaigns.list': {
		data?: Array<{
			/** Time at which the resource was created. Date time is in Coordinated Universal Time (UTC). */
			createdAt?: string | null;
			/** Time at which the campaign completed, stopped or errored. Date time is in Coordinated Universal Time (UTC). */
			endedAt?: string | null;
			locations?: Array<{
				/** Podium unique identifier for the referenced resource. */
				uid?: string | null;
			}> | null;
			/** The message sent to subscribers */
			message?: string | null;
			/** Name of the campaign */
			name?: string | null;
			/** Reference to the organization resource. */
			organization?: {
				/** Podium unique identifier for the referenced resource. */
				uid?: string | null;
			} | null;
			/** Time at which the campaign messsages started sending. Date time is in Coordinated Universal Time (UTC). */
			startedAt?: string | null;
			/** The current campaign status */
			status?: string | null;
			/** Podium unique identifier for campaign. */
			uid?: string | null;
			/** Time at which the resource was updated. Date time is in Coordinated Universal Time (UTC). */
			updatedAt?: string | null;
		}> | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			nextCursor?: string | null;
			previousCursor?: string | null;
			version?: string | null;
		} | null;
	};
	'campaigns.update': {
		/** A campaign. */
		data?: {
			/** Time at which the resource was created. Date time is in Coordinated Universal Time (UTC). */
			createdAt?: string | null;
			/** Time at which the campaign completed, stopped or errored. Date time is in Coordinated Universal Time (UTC). */
			endedAt?: string | null;
			locations?: Array<{
				/** Podium unique identifier for the referenced resource. */
				uid?: string | null;
			}> | null;
			/** The message sent to subscribers */
			message?: string | null;
			/** Name of the campaign */
			name?: string | null;
			/** Reference to the organization resource. */
			organization?: {
				/** Podium unique identifier for the referenced resource. */
				uid?: string | null;
			} | null;
			/** Time at which the campaign messsages started sending. Date time is in Coordinated Universal Time (UTC). */
			startedAt?: string | null;
			/** The current campaign status */
			status?: string | null;
			/** Podium unique identifier for campaign. */
			uid?: string | null;
			/** Time at which the resource was updated. Date time is in Coordinated Universal Time (UTC). */
			updatedAt?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'contactAttributeValues.create': {
		/** Contact identifier */
		data?: {
			/** Identifier of the contact that can be used to retrieve the contact */
			identifier?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'contactAttributeValues.delete': {
		/** Contact identifier */
		data?: {
			/** Identifier of the contact that can be used to retrieve the contact */
			identifier?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'contactAttributeValues.update': {
		/** Contact identifier */
		data?: {
			/** Identifier of the contact that can be used to retrieve the contact */
			identifier?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'contactAttributes.create': {
		/** A contact attribute. */
		data?: {
			/** Time at which the resource was created. Date time is in Coordinated Universal Time (UTC). */
			createdAt?: string | null;
			/** The data type of the attribute value */
			dataType?: string | null;
			/** If the attribute is encrypted it cannot be used as a filter. Attributes that will have sensitive information, such as PII or PHI, should be encrypted. */
			isEncrypted?: boolean | null;
			/** The human-readable name of the attribute, as shown in Podium. Renaming the attribute changes this value; use `uid` as the stable identifier. */
			label?: string | null;
			/** The options a contact may be given for a `SINGLE_SELECT` or `MULTI_SELECT` attribute, in display order. Use an option's `label` as the attribute value when writing. Null for other data types and for organizations whose options are not exposed yet. */
			options?: Array<{
				/** The display label of the option. */
				label?: string | null;
			}> | null;
			/** The resource that owns the attribute. */
			ownerResource?: {
				/** The scope the attribute belongs to: `ORGANIZATION`, `PRODUCT` (an application) or `INTEGRATION`. */
				type?: string | null;
				/** Podium unique identifier for the owner: an organization, application or integration uid. */
				uid?: string | null;
			} | null;
			/** Podium unique identifier for attribute. */
			uid?: string | null;
			/** Time at which the resource was updated. Date time is in Coordinated Universal Time (UTC). */
			updatedAt?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'contactAttributes.delete': {
		/** A contact attribute. */
		data?: {
			/** Time at which the resource was created. Date time is in Coordinated Universal Time (UTC). */
			createdAt?: string | null;
			/** The data type of the attribute value */
			dataType?: string | null;
			/** If the attribute is encrypted it cannot be used as a filter. Attributes that will have sensitive information, such as PII or PHI, should be encrypted. */
			isEncrypted?: boolean | null;
			/** The human-readable name of the attribute, as shown in Podium. Renaming the attribute changes this value; use `uid` as the stable identifier. */
			label?: string | null;
			/** The options a contact may be given for a `SINGLE_SELECT` or `MULTI_SELECT` attribute, in display order. Use an option's `label` as the attribute value when writing. Null for other data types and for organizations whose options are not exposed yet. */
			options?: Array<{
				/** The display label of the option. */
				label?: string | null;
			}> | null;
			/** The resource that owns the attribute. */
			ownerResource?: {
				/** The scope the attribute belongs to: `ORGANIZATION`, `PRODUCT` (an application) or `INTEGRATION`. */
				type?: string | null;
				/** Podium unique identifier for the owner: an organization, application or integration uid. */
				uid?: string | null;
			} | null;
			/** Podium unique identifier for attribute. */
			uid?: string | null;
			/** Time at which the resource was updated. Date time is in Coordinated Universal Time (UTC). */
			updatedAt?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'contactAttributes.get': {
		/** A contact attribute. */
		data?: {
			/** Time at which the resource was created. Date time is in Coordinated Universal Time (UTC). */
			createdAt?: string | null;
			/** The data type of the attribute value */
			dataType?: string | null;
			/** If the attribute is encrypted it cannot be used as a filter. Attributes that will have sensitive information, such as PII or PHI, should be encrypted. */
			isEncrypted?: boolean | null;
			/** The human-readable name of the attribute, as shown in Podium. Renaming the attribute changes this value; use `uid` as the stable identifier. */
			label?: string | null;
			/** The options a contact may be given for a `SINGLE_SELECT` or `MULTI_SELECT` attribute, in display order. Use an option's `label` as the attribute value when writing. Null for other data types and for organizations whose options are not exposed yet. */
			options?: Array<{
				/** The display label of the option. */
				label?: string | null;
			}> | null;
			/** The resource that owns the attribute. */
			ownerResource?: {
				/** The scope the attribute belongs to: `ORGANIZATION`, `PRODUCT` (an application) or `INTEGRATION`. */
				type?: string | null;
				/** Podium unique identifier for the owner: an organization, application or integration uid. */
				uid?: string | null;
			} | null;
			/** Podium unique identifier for attribute. */
			uid?: string | null;
			/** Time at which the resource was updated. Date time is in Coordinated Universal Time (UTC). */
			updatedAt?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'contactAttributes.list': {
		data?: Array<{
			/** Time at which the resource was created. Date time is in Coordinated Universal Time (UTC). */
			createdAt?: string | null;
			/** The data type of the attribute value */
			dataType?: string | null;
			/** If the attribute is encrypted it cannot be used as a filter. Attributes that will have sensitive information, such as PII or PHI, should be encrypted. */
			isEncrypted?: boolean | null;
			/** The human-readable name of the attribute, as shown in Podium. Renaming the attribute changes this value; use `uid` as the stable identifier. */
			label?: string | null;
			/** The options a contact may be given for a `SINGLE_SELECT` or `MULTI_SELECT` attribute, in display order. Use an option's `label` as the attribute value when writing. Null for other data types and for organizations whose options are not exposed yet. */
			options?: Array<{
				/** The display label of the option. */
				label?: string | null;
			}> | null;
			/** The resource that owns the attribute. */
			ownerResource?: {
				/** The scope the attribute belongs to: `ORGANIZATION`, `PRODUCT` (an application) or `INTEGRATION`. */
				type?: string | null;
				/** Podium unique identifier for the owner: an organization, application or integration uid. */
				uid?: string | null;
			} | null;
			/** Podium unique identifier for attribute. */
			uid?: string | null;
			/** Time at which the resource was updated. Date time is in Coordinated Universal Time (UTC). */
			updatedAt?: string | null;
		}> | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			nextCursor?: string | null;
			previousCursor?: string | null;
			version?: string | null;
		} | null;
	};
	'contactAttributes.update': {
		/** A contact attribute. */
		data?: {
			/** Time at which the resource was created. Date time is in Coordinated Universal Time (UTC). */
			createdAt?: string | null;
			/** The data type of the attribute value */
			dataType?: string | null;
			/** If the attribute is encrypted it cannot be used as a filter. Attributes that will have sensitive information, such as PII or PHI, should be encrypted. */
			isEncrypted?: boolean | null;
			/** The human-readable name of the attribute, as shown in Podium. Renaming the attribute changes this value; use `uid` as the stable identifier. */
			label?: string | null;
			/** The options a contact may be given for a `SINGLE_SELECT` or `MULTI_SELECT` attribute, in display order. Use an option's `label` as the attribute value when writing. Null for other data types and for organizations whose options are not exposed yet. */
			options?: Array<{
				/** The display label of the option. */
				label?: string | null;
			}> | null;
			/** The resource that owns the attribute. */
			ownerResource?: {
				/** The scope the attribute belongs to: `ORGANIZATION`, `PRODUCT` (an application) or `INTEGRATION`. */
				type?: string | null;
				/** Podium unique identifier for the owner: an organization, application or integration uid. */
				uid?: string | null;
			} | null;
			/** Podium unique identifier for attribute. */
			uid?: string | null;
			/** Time at which the resource was updated. Date time is in Coordinated Universal Time (UTC). */
			updatedAt?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'contactPhotos.create': {
		/** A photo accepted for a contact's Photos tab. It appears there once processing finishes. */
		data?: {
			/** Always `processing`: the photo is stored and will appear on the Photos tab shortly. */
			status?: string | null;
			/** Podium unique identifier for photo upload. */
			uid?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'contactTagAssignments.add': {
		/** Contact identifier */
		data?: {
			/** Identifier of the contact that can be used to retrieve the contact */
			identifier?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'contactTagAssignments.remove': {
		/** Contact identifier */
		data?: {
			/** Identifier of the contact that can be used to retrieve the contact */
			identifier?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'contactTags.create': {
		/** A contact tag. */
		data?: {
			/** Time at which the resource was created. Date time is in Coordinated Universal Time (UTC). */
			createdAt?: string | null;
			/** Description of the tag. */
			description?: string | null;
			/** The label of the tag. */
			label?: string | null;
			/** Reference to the organization resource. */
			organization?: {
				/** Podium unique identifier for the referenced resource. */
				uid?: string | null;
			} | null;
			/** Podium unique identifier for tag. */
			uid?: string | null;
			/** Time at which the resource was updated. Date time is in Coordinated Universal Time (UTC). */
			updatedAt?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'contactTags.get': {
		/** A contact tag. */
		data?: {
			/** Time at which the resource was created. Date time is in Coordinated Universal Time (UTC). */
			createdAt?: string | null;
			/** Description of the tag. */
			description?: string | null;
			/** The label of the tag. */
			label?: string | null;
			/** Reference to the organization resource. */
			organization?: {
				/** Podium unique identifier for the referenced resource. */
				uid?: string | null;
			} | null;
			/** Podium unique identifier for tag. */
			uid?: string | null;
			/** Time at which the resource was updated. Date time is in Coordinated Universal Time (UTC). */
			updatedAt?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'contactTags.list': {
		data?: Array<{
			/** Time at which the resource was created. Date time is in Coordinated Universal Time (UTC). */
			createdAt?: string | null;
			/** Description of the tag. */
			description?: string | null;
			/** The label of the tag. */
			label?: string | null;
			/** Reference to the organization resource. */
			organization?: {
				/** Podium unique identifier for the referenced resource. */
				uid?: string | null;
			} | null;
			/** Podium unique identifier for tag. */
			uid?: string | null;
			/** Time at which the resource was updated. Date time is in Coordinated Universal Time (UTC). */
			updatedAt?: string | null;
		}> | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			nextCursor?: string | null;
			previousCursor?: string | null;
			version?: string | null;
		} | null;
	};
	'contactTags.update': {
		/** A contact tag. */
		data?: {
			/** Time at which the resource was created. Date time is in Coordinated Universal Time (UTC). */
			createdAt?: string | null;
			/** Description of the tag. */
			description?: string | null;
			/** The label of the tag. */
			label?: string | null;
			/** Reference to the organization resource. */
			organization?: {
				/** Podium unique identifier for the referenced resource. */
				uid?: string | null;
			} | null;
			/** Podium unique identifier for tag. */
			uid?: string | null;
			/** Time at which the resource was updated. Date time is in Coordinated Universal Time (UTC). */
			updatedAt?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'contacts.create': {
		/** Contact identifier */
		data?: {
			/** Identifier of the contact that can be used to retrieve the contact */
			identifier?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'contacts.delete': {
		/** Contact identifier */
		data?: {
			/** Identifier of the contact that can be used to retrieve the contact */
			identifier?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'contacts.get': {
		/** A contact. */
		data?: {
			/** The address of the contact. */
			address?: {
				/** The first line of the address. */
				addressLine1?: string | null;
				/** The second line of the address. */
				addressLine2?: string | null;
				/** The city of the address. */
				city?: string | null;
				/** The country of the address. */
				country?: string | null;
				/** The postal code of the address. */
				postalCode?: string | null;
				/** The state of the address. */
				state?: string | null;
			} | null;
			attributes?: Array<{
				/** The data type for the attribute value. */
				dataType?: string | null;
				/** The display name of the attribute this value belongs to. */
				label?: string | null;
				/** The resource that owns the attribute. */
				ownerResource?: {
					/** The scope the attribute belongs to: `ORGANIZATION`, `PRODUCT` (an application) or `INTEGRATION`. */
					type?: string | null;
					/** Podium unique identifier for the owner: an organization, application or integration uid. */
					uid?: string | null;
				} | null;
				/** Podium unique identifier for attribute. */
				uid?: string | null;
				/** The value of the attribute. Its JSON type follows `dataType`: a string, number, boolean or object. For `SINGLE_SELECT` and `MULTI_SELECT` attributes this is the display label of the selected option; a `MULTI_SELECT` attribute carries its first selection here and the full list in `values`. On… */
				value?:
					| (string | number | boolean | Record<string, PodiumJsonValue>)
					| null;
				/** Every selected option label of a `MULTI_SELECT` attribute, in order. On `GET /v4/contacts` and `GET /v4/contacts/{identifier}`, organizations temporarily enrolled in legacy select compatibility receive an option's legacy UID instead (the value returned before the organization's CRM migration)… */
				values?: Array<string> | null;
			} | null> | null;
			/** List of channels for the contact. */
			channels?: Array<{
				/** Time at which the resource was created. Date time is in Coordinated Universal Time (UTC). */
				createdAt?: string | null;
				/** The unique identifier for the channel. */
				identifier?: string | null;
				/** A label for the channel. */
				label?: string | null;
				/** List of location UIDs where the contact is opted in for marketing messages */
				marketingOptedInLocationUids?: Array<string> | null;
				/** Timestamp when the contact channel opted out of transactional messages. */
				transactionalOptedOutAt?: string | null;
				/** The type of the channel. */
				type?: string | null;
				/** Time at which the resource was updated. Date time is in Coordinated Universal Time (UTC). */
				updatedAt?: string | null;
			}> | null;
			conversations?: Array<{
				/** Podium unique identifier for the referenced resource. */
				uid?: string | null;
			}> | null;
			/** Time at which the resource was created. Date time is in Coordinated Universal Time (UTC). */
			createdAt?: string | null;
			/** List of the contacts email addresses. */
			emails?: Array<string> | null;
			locations?: Array<{
				/** Podium unique identifier for the referenced resource. */
				uid?: string | null;
			}> | null;
			/** The name of the contact resource. */
			name?: string | null;
			/** Reference to the organization resource. */
			organization?: {
				/** Podium unique identifier for the referenced resource. */
				uid?: string | null;
			} | null;
			/** List of the contacts phone numbers. */
			phoneNumbers?: Array<string> | null;
			tags?: Array<{
				/** Description of the tag. */
				description?: string | null;
				/** The label of the tag. */
				label?: string | null;
				/** Podium unique identifier for tag. */
				uid?: string | null;
			} | null> | null;
			/** Podium unique identifier for contact. */
			uid?: string | null;
			/** Time at which the resource was updated. Date time is in Coordinated Universal Time (UTC). */
			updatedAt?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'contacts.list': {
		data?: Array<{
			/** The address of the contact. */
			address?: {
				/** The first line of the address. */
				addressLine1?: string | null;
				/** The second line of the address. */
				addressLine2?: string | null;
				/** The city of the address. */
				city?: string | null;
				/** The country of the address. */
				country?: string | null;
				/** The postal code of the address. */
				postalCode?: string | null;
				/** The state of the address. */
				state?: string | null;
			} | null;
			attributes?: Array<{
				/** The data type for the attribute value. */
				dataType?: string | null;
				/** The display name of the attribute this value belongs to. */
				label?: string | null;
				/** The resource that owns the attribute. */
				ownerResource?: {
					/** The scope the attribute belongs to: `ORGANIZATION`, `PRODUCT` (an application) or `INTEGRATION`. */
					type?: string | null;
					/** Podium unique identifier for the owner: an organization, application or integration uid. */
					uid?: string | null;
				} | null;
				/** Podium unique identifier for attribute. */
				uid?: string | null;
				/** The value of the attribute. Its JSON type follows `dataType`: a string, number, boolean or object. For `SINGLE_SELECT` and `MULTI_SELECT` attributes this is the display label of the selected option; a `MULTI_SELECT` attribute carries its first selection here and the full list in `values`. On… */
				value?:
					| (string | number | boolean | Record<string, PodiumJsonValue>)
					| null;
				/** Every selected option label of a `MULTI_SELECT` attribute, in order. On `GET /v4/contacts` and `GET /v4/contacts/{identifier}`, organizations temporarily enrolled in legacy select compatibility receive an option's legacy UID instead (the value returned before the organization's CRM migration)… */
				values?: Array<string> | null;
			} | null> | null;
			/** List of channels for the contact. */
			channels?: Array<{
				/** Time at which the resource was created. Date time is in Coordinated Universal Time (UTC). */
				createdAt?: string | null;
				/** The unique identifier for the channel. */
				identifier?: string | null;
				/** A label for the channel. */
				label?: string | null;
				/** List of location UIDs where the contact is opted in for marketing messages */
				marketingOptedInLocationUids?: Array<string> | null;
				/** Timestamp when the contact channel opted out of transactional messages. */
				transactionalOptedOutAt?: string | null;
				/** The type of the channel. */
				type?: string | null;
				/** Time at which the resource was updated. Date time is in Coordinated Universal Time (UTC). */
				updatedAt?: string | null;
			}> | null;
			conversations?: Array<{
				/** Podium unique identifier for the referenced resource. */
				uid?: string | null;
			}> | null;
			/** Time at which the resource was created. Date time is in Coordinated Universal Time (UTC). */
			createdAt?: string | null;
			/** List of the contacts email addresses. */
			emails?: Array<string> | null;
			locations?: Array<{
				/** Podium unique identifier for the referenced resource. */
				uid?: string | null;
			}> | null;
			/** The name of the contact resource. */
			name?: string | null;
			/** Reference to the organization resource. */
			organization?: {
				/** Podium unique identifier for the referenced resource. */
				uid?: string | null;
			} | null;
			/** List of the contacts phone numbers. */
			phoneNumbers?: Array<string> | null;
			tags?: Array<{
				/** Description of the tag. */
				description?: string | null;
				/** The label of the tag. */
				label?: string | null;
				/** Podium unique identifier for tag. */
				uid?: string | null;
			} | null> | null;
			/** Podium unique identifier for contact. */
			uid?: string | null;
			/** Time at which the resource was updated. Date time is in Coordinated Universal Time (UTC). */
			updatedAt?: string | null;
		} | null> | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			nextCursor?: string | null;
			previousCursor?: string | null;
			version?: string | null;
		} | null;
	};
	'contacts.optInTransactional': {
		/** Contact identifier */
		data?: {
			/** Identifier of the contact that can be used to retrieve the contact */
			identifier?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'contacts.optOut': {
		/** A contact. */
		data?: {
			/** The address of the contact. */
			address?: {
				/** The first line of the address. */
				addressLine1?: string | null;
				/** The second line of the address. */
				addressLine2?: string | null;
				/** The city of the address. */
				city?: string | null;
				/** The country of the address. */
				country?: string | null;
				/** The postal code of the address. */
				postalCode?: string | null;
				/** The state of the address. */
				state?: string | null;
			} | null;
			attributes?: Array<{
				/** The data type for the attribute value. */
				dataType?: string | null;
				/** The display name of the attribute this value belongs to. */
				label?: string | null;
				/** The resource that owns the attribute. */
				ownerResource?: {
					/** The scope the attribute belongs to: `ORGANIZATION`, `PRODUCT` (an application) or `INTEGRATION`. */
					type?: string | null;
					/** Podium unique identifier for the owner: an organization, application or integration uid. */
					uid?: string | null;
				} | null;
				/** Podium unique identifier for attribute. */
				uid?: string | null;
				/** The value of the attribute. Its JSON type follows `dataType`: a string, number, boolean or object. For `SINGLE_SELECT` and `MULTI_SELECT` attributes this is the display label of the selected option; a `MULTI_SELECT` attribute carries its first selection here and the full list in `values`. On… */
				value?:
					| (string | number | boolean | Record<string, PodiumJsonValue>)
					| null;
				/** Every selected option label of a `MULTI_SELECT` attribute, in order. On `GET /v4/contacts` and `GET /v4/contacts/{identifier}`, organizations temporarily enrolled in legacy select compatibility receive an option's legacy UID instead (the value returned before the organization's CRM migration)… */
				values?: Array<string> | null;
			} | null> | null;
			/** List of channels for the contact. */
			channels?: Array<{
				/** Time at which the resource was created. Date time is in Coordinated Universal Time (UTC). */
				createdAt?: string | null;
				/** The unique identifier for the channel. */
				identifier?: string | null;
				/** A label for the channel. */
				label?: string | null;
				/** List of location UIDs where the contact is opted in for marketing messages */
				marketingOptedInLocationUids?: Array<string> | null;
				/** Timestamp when the contact channel opted out of transactional messages. */
				transactionalOptedOutAt?: string | null;
				/** The type of the channel. */
				type?: string | null;
				/** Time at which the resource was updated. Date time is in Coordinated Universal Time (UTC). */
				updatedAt?: string | null;
			}> | null;
			conversations?: Array<{
				/** Podium unique identifier for the referenced resource. */
				uid?: string | null;
			}> | null;
			/** Time at which the resource was created. Date time is in Coordinated Universal Time (UTC). */
			createdAt?: string | null;
			/** List of the contacts email addresses. */
			emails?: Array<string> | null;
			locations?: Array<{
				/** Podium unique identifier for the referenced resource. */
				uid?: string | null;
			}> | null;
			/** The name of the contact resource. */
			name?: string | null;
			/** Reference to the organization resource. */
			organization?: {
				/** Podium unique identifier for the referenced resource. */
				uid?: string | null;
			} | null;
			/** List of the contacts phone numbers. */
			phoneNumbers?: Array<string> | null;
			tags?: Array<{
				/** Description of the tag. */
				description?: string | null;
				/** The label of the tag. */
				label?: string | null;
				/** Podium unique identifier for tag. */
				uid?: string | null;
			} | null> | null;
			/** Podium unique identifier for contact. */
			uid?: string | null;
			/** Time at which the resource was updated. Date time is in Coordinated Universal Time (UTC). */
			updatedAt?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'contacts.optOutTransactional': {
		/** Contact identifier */
		data?: {
			/** Identifier of the contact that can be used to retrieve the contact */
			identifier?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'contacts.update': {
		/** Contact identifier */
		data?: {
			/** Identifier of the contact that can be used to retrieve the contact */
			identifier?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'conversationAssignees.get': {
		data?: Array<{
			/** Podium unique identifier for user. */
			assignedUserUid?: string | null;
			/** Type of assignee */
			assigneeType?: string | null;
			/** Podium unique identifier for user. */
			assigneeUid?: string | null;
			/** List of conversation assignees */
			assignees?: Array<{
				/** Podium unique identifier for assignee user. */
				uid?: string | null;
			}> | null;
		}> | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'conversationAssignees.update': {
		data?: Array<{
			/** Podium unique identifier for user. */
			assignedUserUid?: string | null;
			/** Type of assignee */
			assigneeType?: string | null;
			/** Podium unique identifier for user. */
			assigneeUid?: string | null;
			/** List of conversation assignees */
			assignees?: Array<{
				/** Podium unique identifier for assignee user. */
				uid?: string | null;
			}> | null;
		}> | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'conversationLeadIds.get': {
		/** Conversation lead ID. */
		data?: {
			/** Conversation that the lead ID belongs to. */
			conversation?: {
				/** Podium unique identifier for conversation. */
				uid?: string | null;
			} | null;
			/** The lead ID associated with the conversation. */
			leadId?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'conversationNotes.create': {
		/** Conversation note. */
		data?: {
			/** Body of the note. */
			body?: string | null;
			/** Conversation that the conversation note belongs to. */
			conversation?: {
				/** Podium unique identifier for conversation. */
				uid?: string | null;
			} | null;
			/** Time at which the resource was created. Date time is in Coordinated Universal Time (UTC). */
			createdAt?: string | null;
			/** Location that the conversation note belongs to. */
			location?: {
				/** Podium unique identifier for location. */
				uid?: string | null;
			} | null;
			/** Organization that the conversation note belongs to. */
			organization?: {
				/** Podium unique identifier for organization. */
				uid?: string | null;
			} | null;
			/** Name of the person who created the note. */
			senderName?: string | null;
			/** Podium unique identifier for note. */
			uid?: string | null;
			/** Time at which the resource was updated. Date time is in Coordinated Universal Time (UTC). */
			updatedAt?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'conversations.get': {
		/** Messenger conversation. */
		data?: {
			/** Podium unique identifier for user. */
			assignedUserUid?: string | null;
			/** List of assignee user UIDs */
			assigneeUids?: Array<string> | null;
			/** Channel that the conversation is in. */
			channel?: {
				/** Identifies the Messenger channel. Must be a valid email address or a phone number. Non-US/Canada numbers must include the country code (e.g. +61 for AUS) */
				identifier?: string | null;
				/** Messenger channel. */
				type?: string | null;
			} | null;
			/** Whether the conversation has been closed */
			closed?: boolean | null;
			/** Name of the contact. */
			contactName?: string | null;
			/** When the conversation was started. */
			createdAt?: string | null;
			/** When the last conversation item was added. */
			lastItemAt?: string | null;
			/** Podium unique identifier for location. */
			locationUid?: string | null;
			/** Podium unique identifier for conversation. */
			uid?: string | null;
			/** When the conversation was last updated. */
			updatedAt?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'conversations.list': {
		data?: Array<{
			/** Podium unique identifier for user. */
			assignedUserUid?: string | null;
			/** List of assignee user UIDs */
			assigneeUids?: Array<string> | null;
			/** Channel that the conversation is in. */
			channel?: {
				/** Identifies the Messenger channel. Must be a valid email address or a phone number. Non-US/Canada numbers must include the country code (e.g. +61 for AUS) */
				identifier?: string | null;
				/** Messenger channel. */
				type?: string | null;
			} | null;
			/** Whether the conversation has been closed */
			closed?: boolean | null;
			/** Name of the contact. */
			contactName?: string | null;
			/** When the conversation was started. */
			createdAt?: string | null;
			/** When the last conversation item was added. */
			lastItemAt?: string | null;
			/** Podium unique identifier for location. */
			locationUid?: string | null;
			/** Podium unique identifier for conversation. */
			uid?: string | null;
			/** When the conversation was last updated. */
			updatedAt?: string | null;
		}> | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			nextCursor?: string | null;
			previousCursor?: string | null;
			version?: string | null;
		} | null;
	};
	'conversations.update': {
		/** Messenger conversation. */
		data?: {
			/** Podium unique identifier for user. */
			assignedUserUid?: string | null;
			/** List of assignee user UIDs */
			assigneeUids?: Array<string> | null;
			/** Channel that the conversation is in. */
			channel?: {
				/** Identifies the Messenger channel. Must be a valid email address or a phone number. Non-US/Canada numbers must include the country code (e.g. +61 for AUS) */
				identifier?: string | null;
				/** Messenger channel. */
				type?: string | null;
			} | null;
			/** Whether the conversation has been closed */
			closed?: boolean | null;
			/** Name of the contact. */
			contactName?: string | null;
			/** When the conversation was started. */
			createdAt?: string | null;
			/** When the last conversation item was added. */
			lastItemAt?: string | null;
			/** Podium unique identifier for location. */
			locationUid?: string | null;
			/** Podium unique identifier for conversation. */
			uid?: string | null;
			/** When the conversation was last updated. */
			updatedAt?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'feedback.list': {
		data?: Array<{
			/** Normalized value representing the survey score an individual responded with. Example with NPS scoring structure a 10 would be a 100 and a 5 would be -100. */
			adjustedScore?: number | null;
			/** If the survey response has been archived. */
			archived?: boolean | null;
			attributions?: Array<{
				/** Type of attribution that is assigned to sending the survey. */
				type?: string | null;
				/** Name of the user attributed to sending the survey. */
				userName?: string | null;
				/** Podium unique identifier for user. */
				userUid?: string | null;
			}> | null;
			/** Channel object */
			channel?: {
				/** Identifies the Messenger channel. Must be a valid email address or a phone number. Non-US/Canada numbers must include the country code (e.g. +61 for AUS) */
				identifier?: string | null;
				/** Messenger channel. */
				type?: string | null;
			} | null;
			/** When the survey was created. */
			createdAt?: string | null;
			/** Current step of the flow that the survey is on. */
			currentStep?: string | null;
			/** Name of the customer who the survey was sent to. */
			customerName?: string | null;
			/** When the first response to the survey was received. */
			firstResponseReceivedAt?: string | null;
			/** Podium unique identifier for survey flow. */
			flowUid?: string | null;
			/** Location that the survey was sent from. */
			location?: {
				/** Podium unique identifier for organization. */
				organizationUid?: string | null;
				/** Podium unique identifier for location. */
				uid?: string | null;
			} | null;
			messages?: Array<string> | null;
			/** Score the respondent has responded with. */
			score?: number | null;
			/** Podium unique identifier for feedback survey. */
			uid?: string | null;
			/** When the survey was updated. */
			updatedAt?: string | null;
		}> | null;
		/** Additional response data. */
		metadata?: {
			nextCursor?: string | null;
			previousCursor?: string | null;
			/** Total number of items available. */
			totalItems?: number | null;
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'invoices.cancel': {
		/** Payment invoice. */
		data?: {
			allowedPaymentMethods?: Array<string | null> | null;
			/** The amount of the invoice. */
			amount?: number | null;
			/** If the invoice has been canceled this will be set to when it was canceled. */
			canceledAt?: string | null;
			/** If the invoice has been canceled this will be an internal note left as to why it was canceled. */
			canceledNote?: string | null;
			/** Channel that the invoice payment request was sent through. */
			channel?: {
				/** Identifies the Messenger channel. Must be a valid email address or a phone number. Non-US/Canada numbers must include the country code (e.g. +61 for AUS) */
				identifier?: string | null;
				/** Messenger channel. */
				type?: string | null;
			} | null;
			/** Podium unique identifier for conversation. */
			conversationUid?: string | null;
			/** When the invoice was created. */
			createdAt?: string | null;
			/** The currency the invoice was sent in. */
			currencyRef?: string | null;
			/** Name of the customer who received the invoice. */
			customerName?: string | null;
			/** An identifier that can be added manually by a user or as reference ID from an external system. */
			invoiceNumber?: string | null;
			invoiceServiceChargeItems?: Array<{
				/** Amount charged for the tax or service charge, represented in cents. */
				amount?: number | null;
				/** Flat charge amount, represented in cents. Null if PERCENTAGE_BASED */
				flatChargeAmount?: number | null;
				/** Name of the tax or service charge. */
				name?: string | null;
				/** Tax or service charge percent. Null if FLAT_RATE */
				percentageChargeRate?: string | null;
				/** Classification of tax or service charge. */
				serviceChargeClassification?: string | null;
				/** Type of tax or service charge. */
				serviceChargeType?: string | null;
			}> | null;
			lineItems?: Array<{
				/** Amount to be charged for the line item, represented in cents. */
				amount?: number | null;
				/** Description of the item or service being charged. */
				description?: string | null;
			}> | null;
			/** Location that the invoice belongs to. */
			location?: {
				/** Podium unique identifier for organization. */
				organizationUid?: string | null;
				/** Podium unique identifier for location. */
				uid?: string | null;
			} | null;
			/** When the invoice was paid. */
			paidAt?: string | null;
			/** The amount of the money from the transaction delivered to the merchant less processing fees, represented in cents. */
			paymentNet?: number | null;
			payments?: Array<{
				/** Last four digits of the bank account used if bank transfers are used to make a payment. */
				bankAccountLast4?: string | null;
				/** Name of the banking institute used if bank transfers are used to make a payment. */
				bankAccountName?: string | null;
				/** Card brand used if a card is used to make a payment. */
				cardBrand?: string | null;
				/** Card type used if a card is used to make a payment. */
				cardFunding?: string | null;
				/** Last four digits of the card used if a card is used to make a payment. */
				cardLast4?: string | null;
				/** When the payment was made. */
				createdAt?: string | null;
				/** Code returned by the payment processor if a card was used and the payment was declined. */
				declineCode?: string | null;
				/** A more descriptive message about the declideCode attribute. */
				declineCodeMessage?: string | null;
				/** Transaction fee removed at the time of the transaction, represented in cents. */
				fee?: number | null;
				/** How the transaction fee is billed. */
				feeBillingType?: string | null;
				/** When the transaction fee was collected. */
				feeCollectedAt?: string | null;
				/** Transaction fee that is removed at the beginning of the following month if a merchant is on Interchange+, represented in cents. */
				interchangeFee?: number | null;
				/** Whether the payment was made with a card on file. */
				paidWithCardOnFile?: boolean | null;
				refunds?: Array<{
					/** Amount refunded on an invoice, represented in cents. */
					amount?: number | null;
					/** When the refund was initiated. */
					createdAt?: string | null;
					notes?: Array<string | null> | null;
					/** Generic reason for why the refund was intiated. */
					reason?: string | null;
					/** The surcharge amount refunded, represented in cents. */
					refundedSurchargeAmount?: number | null;
					/** When the refund was fully completed. Refunds can take 5-10 days to appear in the customer’s bank account. */
					settledAt?: string | null;
					/** Current status of the refund. */
					status?: string | null;
				}> | null;
				/** When the money from the transaction was transferred into the merchant’s bank account. */
				settledAt?: string | null;
				/** Current status of the payment. */
				status?: string | null;
				/** Podium unique identifier for payment. */
				uid?: string | null;
			}> | null;
			/** Podium unique identifier for card reader. */
			readerUid?: string | null;
			/** Name of the employee who initiated the transaction. */
			requester?: string | null;
			/** Current status of the invoice. */
			status?: string | null;
			/** The surcharge amount applied to the invoice, represented in cents. */
			surchargeAmount?: number | null;
			/** The surcharge rate applied to the invoice, as a decimal (e.g., 0.035 for 3.5%). */
			surchargeRate?: number | null;
			/** The total tip amount of the invoice. */
			tipAmount?: number | null;
			/** Podium unique identifier for invoice. */
			uid?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'invoices.charge': {
		/** Payment invoice. */
		data?: {
			allowedPaymentMethods?: Array<string | null> | null;
			/** The amount of the invoice. */
			amount?: number | null;
			/** If the invoice has been canceled this will be set to when it was canceled. */
			canceledAt?: string | null;
			/** If the invoice has been canceled this will be an internal note left as to why it was canceled. */
			canceledNote?: string | null;
			/** Channel that the invoice payment request was sent through. */
			channel?: {
				/** Identifies the Messenger channel. Must be a valid email address or a phone number. Non-US/Canada numbers must include the country code (e.g. +61 for AUS) */
				identifier?: string | null;
				/** Messenger channel. */
				type?: string | null;
			} | null;
			/** Podium unique identifier for conversation. */
			conversationUid?: string | null;
			/** When the invoice was created. */
			createdAt?: string | null;
			/** The currency the invoice was sent in. */
			currencyRef?: string | null;
			/** Name of the customer who received the invoice. */
			customerName?: string | null;
			/** An identifier that can be added manually by a user or as reference ID from an external system. */
			invoiceNumber?: string | null;
			invoiceServiceChargeItems?: Array<{
				/** Amount charged for the tax or service charge, represented in cents. */
				amount?: number | null;
				/** Flat charge amount, represented in cents. Null if PERCENTAGE_BASED */
				flatChargeAmount?: number | null;
				/** Name of the tax or service charge. */
				name?: string | null;
				/** Tax or service charge percent. Null if FLAT_RATE */
				percentageChargeRate?: string | null;
				/** Classification of tax or service charge. */
				serviceChargeClassification?: string | null;
				/** Type of tax or service charge. */
				serviceChargeType?: string | null;
			}> | null;
			lineItems?: Array<{
				/** Amount to be charged for the line item, represented in cents. */
				amount?: number | null;
				/** Description of the item or service being charged. */
				description?: string | null;
			}> | null;
			/** Location that the invoice belongs to. */
			location?: {
				/** Podium unique identifier for organization. */
				organizationUid?: string | null;
				/** Podium unique identifier for location. */
				uid?: string | null;
			} | null;
			/** When the invoice was paid. */
			paidAt?: string | null;
			/** The amount of the money from the transaction delivered to the merchant less processing fees, represented in cents. */
			paymentNet?: number | null;
			payments?: Array<{
				/** Last four digits of the bank account used if bank transfers are used to make a payment. */
				bankAccountLast4?: string | null;
				/** Name of the banking institute used if bank transfers are used to make a payment. */
				bankAccountName?: string | null;
				/** Card brand used if a card is used to make a payment. */
				cardBrand?: string | null;
				/** Card type used if a card is used to make a payment. */
				cardFunding?: string | null;
				/** Last four digits of the card used if a card is used to make a payment. */
				cardLast4?: string | null;
				/** When the payment was made. */
				createdAt?: string | null;
				/** Code returned by the payment processor if a card was used and the payment was declined. */
				declineCode?: string | null;
				/** A more descriptive message about the declideCode attribute. */
				declineCodeMessage?: string | null;
				/** Transaction fee removed at the time of the transaction, represented in cents. */
				fee?: number | null;
				/** How the transaction fee is billed. */
				feeBillingType?: string | null;
				/** When the transaction fee was collected. */
				feeCollectedAt?: string | null;
				/** Transaction fee that is removed at the beginning of the following month if a merchant is on Interchange+, represented in cents. */
				interchangeFee?: number | null;
				/** Whether the payment was made with a card on file. */
				paidWithCardOnFile?: boolean | null;
				refunds?: Array<{
					/** Amount refunded on an invoice, represented in cents. */
					amount?: number | null;
					/** When the refund was initiated. */
					createdAt?: string | null;
					notes?: Array<string | null> | null;
					/** Generic reason for why the refund was intiated. */
					reason?: string | null;
					/** The surcharge amount refunded, represented in cents. */
					refundedSurchargeAmount?: number | null;
					/** When the refund was fully completed. Refunds can take 5-10 days to appear in the customer’s bank account. */
					settledAt?: string | null;
					/** Current status of the refund. */
					status?: string | null;
				}> | null;
				/** When the money from the transaction was transferred into the merchant’s bank account. */
				settledAt?: string | null;
				/** Current status of the payment. */
				status?: string | null;
				/** Podium unique identifier for payment. */
				uid?: string | null;
			}> | null;
			/** Podium unique identifier for card reader. */
			readerUid?: string | null;
			/** Name of the employee who initiated the transaction. */
			requester?: string | null;
			/** Current status of the invoice. */
			status?: string | null;
			/** The surcharge amount applied to the invoice, represented in cents. */
			surchargeAmount?: number | null;
			/** The surcharge rate applied to the invoice, as a decimal (e.g., 0.035 for 3.5%). */
			surchargeRate?: number | null;
			/** The total tip amount of the invoice. */
			tipAmount?: number | null;
			/** Podium unique identifier for invoice. */
			uid?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'invoices.create': {
		/** Payment invoice. */
		data?: {
			allowedPaymentMethods?: Array<string | null> | null;
			/** The amount of the invoice. */
			amount?: number | null;
			/** If the invoice has been canceled this will be set to when it was canceled. */
			canceledAt?: string | null;
			/** If the invoice has been canceled this will be an internal note left as to why it was canceled. */
			canceledNote?: string | null;
			/** Channel that the invoice payment request was sent through. */
			channel?: {
				/** Identifies the Messenger channel. Must be a valid email address or a phone number. Non-US/Canada numbers must include the country code (e.g. +61 for AUS) */
				identifier?: string | null;
				/** Messenger channel. */
				type?: string | null;
			} | null;
			/** Podium unique identifier for conversation. */
			conversationUid?: string | null;
			/** When the invoice was created. */
			createdAt?: string | null;
			/** The currency the invoice was sent in. */
			currencyRef?: string | null;
			/** Name of the customer who received the invoice. */
			customerName?: string | null;
			/** An identifier that can be added manually by a user or as reference ID from an external system. */
			invoiceNumber?: string | null;
			invoiceServiceChargeItems?: Array<{
				/** Amount charged for the tax or service charge, represented in cents. */
				amount?: number | null;
				/** Flat charge amount, represented in cents. Null if PERCENTAGE_BASED */
				flatChargeAmount?: number | null;
				/** Name of the tax or service charge. */
				name?: string | null;
				/** Tax or service charge percent. Null if FLAT_RATE */
				percentageChargeRate?: string | null;
				/** Classification of tax or service charge. */
				serviceChargeClassification?: string | null;
				/** Type of tax or service charge. */
				serviceChargeType?: string | null;
			}> | null;
			lineItems?: Array<{
				/** Amount to be charged for the line item, represented in cents. */
				amount?: number | null;
				/** Description of the item or service being charged. */
				description?: string | null;
			}> | null;
			/** Location that the invoice belongs to. */
			location?: {
				/** Podium unique identifier for organization. */
				organizationUid?: string | null;
				/** Podium unique identifier for location. */
				uid?: string | null;
			} | null;
			/** When the invoice was paid. */
			paidAt?: string | null;
			/** The amount of the money from the transaction delivered to the merchant less processing fees, represented in cents. */
			paymentNet?: number | null;
			payments?: Array<{
				/** Last four digits of the bank account used if bank transfers are used to make a payment. */
				bankAccountLast4?: string | null;
				/** Name of the banking institute used if bank transfers are used to make a payment. */
				bankAccountName?: string | null;
				/** Card brand used if a card is used to make a payment. */
				cardBrand?: string | null;
				/** Card type used if a card is used to make a payment. */
				cardFunding?: string | null;
				/** Last four digits of the card used if a card is used to make a payment. */
				cardLast4?: string | null;
				/** When the payment was made. */
				createdAt?: string | null;
				/** Code returned by the payment processor if a card was used and the payment was declined. */
				declineCode?: string | null;
				/** A more descriptive message about the declideCode attribute. */
				declineCodeMessage?: string | null;
				/** Transaction fee removed at the time of the transaction, represented in cents. */
				fee?: number | null;
				/** How the transaction fee is billed. */
				feeBillingType?: string | null;
				/** When the transaction fee was collected. */
				feeCollectedAt?: string | null;
				/** Transaction fee that is removed at the beginning of the following month if a merchant is on Interchange+, represented in cents. */
				interchangeFee?: number | null;
				/** Whether the payment was made with a card on file. */
				paidWithCardOnFile?: boolean | null;
				refunds?: Array<{
					/** Amount refunded on an invoice, represented in cents. */
					amount?: number | null;
					/** When the refund was initiated. */
					createdAt?: string | null;
					notes?: Array<string | null> | null;
					/** Generic reason for why the refund was intiated. */
					reason?: string | null;
					/** The surcharge amount refunded, represented in cents. */
					refundedSurchargeAmount?: number | null;
					/** When the refund was fully completed. Refunds can take 5-10 days to appear in the customer’s bank account. */
					settledAt?: string | null;
					/** Current status of the refund. */
					status?: string | null;
				}> | null;
				/** When the money from the transaction was transferred into the merchant’s bank account. */
				settledAt?: string | null;
				/** Current status of the payment. */
				status?: string | null;
				/** Podium unique identifier for payment. */
				uid?: string | null;
			}> | null;
			/** Podium unique identifier for card reader. */
			readerUid?: string | null;
			/** Name of the employee who initiated the transaction. */
			requester?: string | null;
			/** Current status of the invoice. */
			status?: string | null;
			/** The surcharge amount applied to the invoice, represented in cents. */
			surchargeAmount?: number | null;
			/** The surcharge rate applied to the invoice, as a decimal (e.g., 0.035 for 3.5%). */
			surchargeRate?: number | null;
			/** The total tip amount of the invoice. */
			tipAmount?: number | null;
			/** Podium unique identifier for invoice. */
			uid?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'invoices.get': {
		/** Payment invoice. */
		data?: {
			allowedPaymentMethods?: Array<string | null> | null;
			/** The amount of the invoice. */
			amount?: number | null;
			/** If the invoice has been canceled this will be set to when it was canceled. */
			canceledAt?: string | null;
			/** If the invoice has been canceled this will be an internal note left as to why it was canceled. */
			canceledNote?: string | null;
			/** Channel that the invoice payment request was sent through. */
			channel?: {
				/** Identifies the Messenger channel. Must be a valid email address or a phone number. Non-US/Canada numbers must include the country code (e.g. +61 for AUS) */
				identifier?: string | null;
				/** Messenger channel. */
				type?: string | null;
			} | null;
			/** Podium unique identifier for conversation. */
			conversationUid?: string | null;
			/** When the invoice was created. */
			createdAt?: string | null;
			/** The currency the invoice was sent in. */
			currencyRef?: string | null;
			/** Name of the customer who received the invoice. */
			customerName?: string | null;
			/** An identifier that can be added manually by a user or as reference ID from an external system. */
			invoiceNumber?: string | null;
			invoiceServiceChargeItems?: Array<{
				/** Amount charged for the tax or service charge, represented in cents. */
				amount?: number | null;
				/** Flat charge amount, represented in cents. Null if PERCENTAGE_BASED */
				flatChargeAmount?: number | null;
				/** Name of the tax or service charge. */
				name?: string | null;
				/** Tax or service charge percent. Null if FLAT_RATE */
				percentageChargeRate?: string | null;
				/** Classification of tax or service charge. */
				serviceChargeClassification?: string | null;
				/** Type of tax or service charge. */
				serviceChargeType?: string | null;
			}> | null;
			lineItems?: Array<{
				/** Amount to be charged for the line item, represented in cents. */
				amount?: number | null;
				/** Description of the item or service being charged. */
				description?: string | null;
			}> | null;
			/** Location that the invoice belongs to. */
			location?: {
				/** Podium unique identifier for organization. */
				organizationUid?: string | null;
				/** Podium unique identifier for location. */
				uid?: string | null;
			} | null;
			/** When the invoice was paid. */
			paidAt?: string | null;
			/** The amount of the money from the transaction delivered to the merchant less processing fees, represented in cents. */
			paymentNet?: number | null;
			payments?: Array<{
				/** Last four digits of the bank account used if bank transfers are used to make a payment. */
				bankAccountLast4?: string | null;
				/** Name of the banking institute used if bank transfers are used to make a payment. */
				bankAccountName?: string | null;
				/** Card brand used if a card is used to make a payment. */
				cardBrand?: string | null;
				/** Card type used if a card is used to make a payment. */
				cardFunding?: string | null;
				/** Last four digits of the card used if a card is used to make a payment. */
				cardLast4?: string | null;
				/** When the payment was made. */
				createdAt?: string | null;
				/** Code returned by the payment processor if a card was used and the payment was declined. */
				declineCode?: string | null;
				/** A more descriptive message about the declideCode attribute. */
				declineCodeMessage?: string | null;
				/** Transaction fee removed at the time of the transaction, represented in cents. */
				fee?: number | null;
				/** How the transaction fee is billed. */
				feeBillingType?: string | null;
				/** When the transaction fee was collected. */
				feeCollectedAt?: string | null;
				/** Transaction fee that is removed at the beginning of the following month if a merchant is on Interchange+, represented in cents. */
				interchangeFee?: number | null;
				/** Whether the payment was made with a card on file. */
				paidWithCardOnFile?: boolean | null;
				refunds?: Array<{
					/** Amount refunded on an invoice, represented in cents. */
					amount?: number | null;
					/** When the refund was initiated. */
					createdAt?: string | null;
					notes?: Array<string | null> | null;
					/** Generic reason for why the refund was intiated. */
					reason?: string | null;
					/** The surcharge amount refunded, represented in cents. */
					refundedSurchargeAmount?: number | null;
					/** When the refund was fully completed. Refunds can take 5-10 days to appear in the customer’s bank account. */
					settledAt?: string | null;
					/** Current status of the refund. */
					status?: string | null;
				}> | null;
				/** When the money from the transaction was transferred into the merchant’s bank account. */
				settledAt?: string | null;
				/** Current status of the payment. */
				status?: string | null;
				/** Podium unique identifier for payment. */
				uid?: string | null;
			}> | null;
			/** Podium unique identifier for card reader. */
			readerUid?: string | null;
			/** Name of the employee who initiated the transaction. */
			requester?: string | null;
			/** Current status of the invoice. */
			status?: string | null;
			/** The surcharge amount applied to the invoice, represented in cents. */
			surchargeAmount?: number | null;
			/** The surcharge rate applied to the invoice, as a decimal (e.g., 0.035 for 3.5%). */
			surchargeRate?: number | null;
			/** The total tip amount of the invoice. */
			tipAmount?: number | null;
			/** Podium unique identifier for invoice. */
			uid?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'invoices.list': {
		data?: Array<{
			allowedPaymentMethods?: Array<string | null> | null;
			/** The amount of the invoice. */
			amount?: number | null;
			/** If the invoice has been canceled this will be set to when it was canceled. */
			canceledAt?: string | null;
			/** If the invoice has been canceled this will be an internal note left as to why it was canceled. */
			canceledNote?: string | null;
			/** Channel that the invoice payment request was sent through. */
			channel?: {
				/** Identifies the Messenger channel. Must be a valid email address or a phone number. Non-US/Canada numbers must include the country code (e.g. +61 for AUS) */
				identifier?: string | null;
				/** Messenger channel. */
				type?: string | null;
			} | null;
			/** Podium unique identifier for conversation. */
			conversationUid?: string | null;
			/** When the invoice was created. */
			createdAt?: string | null;
			/** The currency the invoice was sent in. */
			currencyRef?: string | null;
			/** Name of the customer who received the invoice. */
			customerName?: string | null;
			/** An identifier that can be added manually by a user or as reference ID from an external system. */
			invoiceNumber?: string | null;
			invoiceServiceChargeItems?: Array<{
				/** Amount charged for the tax or service charge, represented in cents. */
				amount?: number | null;
				/** Flat charge amount, represented in cents. Null if PERCENTAGE_BASED */
				flatChargeAmount?: number | null;
				/** Name of the tax or service charge. */
				name?: string | null;
				/** Tax or service charge percent. Null if FLAT_RATE */
				percentageChargeRate?: string | null;
				/** Classification of tax or service charge. */
				serviceChargeClassification?: string | null;
				/** Type of tax or service charge. */
				serviceChargeType?: string | null;
			}> | null;
			lineItems?: Array<{
				/** Amount to be charged for the line item, represented in cents. */
				amount?: number | null;
				/** Description of the item or service being charged. */
				description?: string | null;
			}> | null;
			/** Location that the invoice belongs to. */
			location?: {
				/** Podium unique identifier for organization. */
				organizationUid?: string | null;
				/** Podium unique identifier for location. */
				uid?: string | null;
			} | null;
			/** When the invoice was paid. */
			paidAt?: string | null;
			/** The amount of the money from the transaction delivered to the merchant less processing fees, represented in cents. */
			paymentNet?: number | null;
			payments?: Array<{
				/** Last four digits of the bank account used if bank transfers are used to make a payment. */
				bankAccountLast4?: string | null;
				/** Name of the banking institute used if bank transfers are used to make a payment. */
				bankAccountName?: string | null;
				/** Card brand used if a card is used to make a payment. */
				cardBrand?: string | null;
				/** Card type used if a card is used to make a payment. */
				cardFunding?: string | null;
				/** Last four digits of the card used if a card is used to make a payment. */
				cardLast4?: string | null;
				/** When the payment was made. */
				createdAt?: string | null;
				/** Code returned by the payment processor if a card was used and the payment was declined. */
				declineCode?: string | null;
				/** A more descriptive message about the declideCode attribute. */
				declineCodeMessage?: string | null;
				/** Transaction fee removed at the time of the transaction, represented in cents. */
				fee?: number | null;
				/** How the transaction fee is billed. */
				feeBillingType?: string | null;
				/** When the transaction fee was collected. */
				feeCollectedAt?: string | null;
				/** Transaction fee that is removed at the beginning of the following month if a merchant is on Interchange+, represented in cents. */
				interchangeFee?: number | null;
				/** Whether the payment was made with a card on file. */
				paidWithCardOnFile?: boolean | null;
				refunds?: Array<{
					/** Amount refunded on an invoice, represented in cents. */
					amount?: number | null;
					/** When the refund was initiated. */
					createdAt?: string | null;
					notes?: Array<string | null> | null;
					/** Generic reason for why the refund was intiated. */
					reason?: string | null;
					/** The surcharge amount refunded, represented in cents. */
					refundedSurchargeAmount?: number | null;
					/** When the refund was fully completed. Refunds can take 5-10 days to appear in the customer’s bank account. */
					settledAt?: string | null;
					/** Current status of the refund. */
					status?: string | null;
				}> | null;
				/** When the money from the transaction was transferred into the merchant’s bank account. */
				settledAt?: string | null;
				/** Current status of the payment. */
				status?: string | null;
				/** Podium unique identifier for payment. */
				uid?: string | null;
			}> | null;
			/** Podium unique identifier for card reader. */
			readerUid?: string | null;
			/** Name of the employee who initiated the transaction. */
			requester?: string | null;
			/** Current status of the invoice. */
			status?: string | null;
			/** The surcharge amount applied to the invoice, represented in cents. */
			surchargeAmount?: number | null;
			/** The surcharge rate applied to the invoice, as a decimal (e.g., 0.035 for 3.5%). */
			surchargeRate?: number | null;
			/** The total tip amount of the invoice. */
			tipAmount?: number | null;
			/** Podium unique identifier for invoice. */
			uid?: string | null;
		}> | null;
		/** Additional response data. */
		metadata?: {
			nextCursor?: string | null;
			previousCursor?: string | null;
			/** Total number of items available. */
			totalItems?: number | null;
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'invoices.markAsPaid': {
		/** Payment invoice. */
		data?: {
			allowedPaymentMethods?: Array<string | null> | null;
			/** The amount of the invoice. */
			amount?: number | null;
			/** If the invoice has been canceled this will be set to when it was canceled. */
			canceledAt?: string | null;
			/** If the invoice has been canceled this will be an internal note left as to why it was canceled. */
			canceledNote?: string | null;
			/** Channel that the invoice payment request was sent through. */
			channel?: {
				/** Identifies the Messenger channel. Must be a valid email address or a phone number. Non-US/Canada numbers must include the country code (e.g. +61 for AUS) */
				identifier?: string | null;
				/** Messenger channel. */
				type?: string | null;
			} | null;
			/** Podium unique identifier for conversation. */
			conversationUid?: string | null;
			/** When the invoice was created. */
			createdAt?: string | null;
			/** The currency the invoice was sent in. */
			currencyRef?: string | null;
			/** Name of the customer who received the invoice. */
			customerName?: string | null;
			/** An identifier that can be added manually by a user or as reference ID from an external system. */
			invoiceNumber?: string | null;
			invoiceServiceChargeItems?: Array<{
				/** Amount charged for the tax or service charge, represented in cents. */
				amount?: number | null;
				/** Flat charge amount, represented in cents. Null if PERCENTAGE_BASED */
				flatChargeAmount?: number | null;
				/** Name of the tax or service charge. */
				name?: string | null;
				/** Tax or service charge percent. Null if FLAT_RATE */
				percentageChargeRate?: string | null;
				/** Classification of tax or service charge. */
				serviceChargeClassification?: string | null;
				/** Type of tax or service charge. */
				serviceChargeType?: string | null;
			}> | null;
			lineItems?: Array<{
				/** Amount to be charged for the line item, represented in cents. */
				amount?: number | null;
				/** Description of the item or service being charged. */
				description?: string | null;
			}> | null;
			/** Location that the invoice belongs to. */
			location?: {
				/** Podium unique identifier for organization. */
				organizationUid?: string | null;
				/** Podium unique identifier for location. */
				uid?: string | null;
			} | null;
			/** When the invoice was paid. */
			paidAt?: string | null;
			/** The amount of the money from the transaction delivered to the merchant less processing fees, represented in cents. */
			paymentNet?: number | null;
			payments?: Array<{
				/** Last four digits of the bank account used if bank transfers are used to make a payment. */
				bankAccountLast4?: string | null;
				/** Name of the banking institute used if bank transfers are used to make a payment. */
				bankAccountName?: string | null;
				/** Card brand used if a card is used to make a payment. */
				cardBrand?: string | null;
				/** Card type used if a card is used to make a payment. */
				cardFunding?: string | null;
				/** Last four digits of the card used if a card is used to make a payment. */
				cardLast4?: string | null;
				/** When the payment was made. */
				createdAt?: string | null;
				/** Code returned by the payment processor if a card was used and the payment was declined. */
				declineCode?: string | null;
				/** A more descriptive message about the declideCode attribute. */
				declineCodeMessage?: string | null;
				/** Transaction fee removed at the time of the transaction, represented in cents. */
				fee?: number | null;
				/** How the transaction fee is billed. */
				feeBillingType?: string | null;
				/** When the transaction fee was collected. */
				feeCollectedAt?: string | null;
				/** Transaction fee that is removed at the beginning of the following month if a merchant is on Interchange+, represented in cents. */
				interchangeFee?: number | null;
				/** Whether the payment was made with a card on file. */
				paidWithCardOnFile?: boolean | null;
				refunds?: Array<{
					/** Amount refunded on an invoice, represented in cents. */
					amount?: number | null;
					/** When the refund was initiated. */
					createdAt?: string | null;
					notes?: Array<string | null> | null;
					/** Generic reason for why the refund was intiated. */
					reason?: string | null;
					/** The surcharge amount refunded, represented in cents. */
					refundedSurchargeAmount?: number | null;
					/** When the refund was fully completed. Refunds can take 5-10 days to appear in the customer’s bank account. */
					settledAt?: string | null;
					/** Current status of the refund. */
					status?: string | null;
				}> | null;
				/** When the money from the transaction was transferred into the merchant’s bank account. */
				settledAt?: string | null;
				/** Current status of the payment. */
				status?: string | null;
				/** Podium unique identifier for payment. */
				uid?: string | null;
			}> | null;
			/** Podium unique identifier for card reader. */
			readerUid?: string | null;
			/** Name of the employee who initiated the transaction. */
			requester?: string | null;
			/** Current status of the invoice. */
			status?: string | null;
			/** The surcharge amount applied to the invoice, represented in cents. */
			surchargeAmount?: number | null;
			/** The surcharge rate applied to the invoice, as a decimal (e.g., 0.035 for 3.5%). */
			surchargeRate?: number | null;
			/** The total tip amount of the invoice. */
			tipAmount?: number | null;
			/** Podium unique identifier for invoice. */
			uid?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'invoices.refund': {
		/** Payment invoice. */
		data?: {
			allowedPaymentMethods?: Array<string | null> | null;
			/** The amount of the invoice. */
			amount?: number | null;
			/** If the invoice has been canceled this will be set to when it was canceled. */
			canceledAt?: string | null;
			/** If the invoice has been canceled this will be an internal note left as to why it was canceled. */
			canceledNote?: string | null;
			/** Channel that the invoice payment request was sent through. */
			channel?: {
				/** Identifies the Messenger channel. Must be a valid email address or a phone number. Non-US/Canada numbers must include the country code (e.g. +61 for AUS) */
				identifier?: string | null;
				/** Messenger channel. */
				type?: string | null;
			} | null;
			/** Podium unique identifier for conversation. */
			conversationUid?: string | null;
			/** When the invoice was created. */
			createdAt?: string | null;
			/** The currency the invoice was sent in. */
			currencyRef?: string | null;
			/** Name of the customer who received the invoice. */
			customerName?: string | null;
			/** An identifier that can be added manually by a user or as reference ID from an external system. */
			invoiceNumber?: string | null;
			invoiceServiceChargeItems?: Array<{
				/** Amount charged for the tax or service charge, represented in cents. */
				amount?: number | null;
				/** Flat charge amount, represented in cents. Null if PERCENTAGE_BASED */
				flatChargeAmount?: number | null;
				/** Name of the tax or service charge. */
				name?: string | null;
				/** Tax or service charge percent. Null if FLAT_RATE */
				percentageChargeRate?: string | null;
				/** Classification of tax or service charge. */
				serviceChargeClassification?: string | null;
				/** Type of tax or service charge. */
				serviceChargeType?: string | null;
			}> | null;
			lineItems?: Array<{
				/** Amount to be charged for the line item, represented in cents. */
				amount?: number | null;
				/** Description of the item or service being charged. */
				description?: string | null;
			}> | null;
			/** Location that the invoice belongs to. */
			location?: {
				/** Podium unique identifier for organization. */
				organizationUid?: string | null;
				/** Podium unique identifier for location. */
				uid?: string | null;
			} | null;
			/** When the invoice was paid. */
			paidAt?: string | null;
			/** The amount of the money from the transaction delivered to the merchant less processing fees, represented in cents. */
			paymentNet?: number | null;
			payments?: Array<{
				/** Last four digits of the bank account used if bank transfers are used to make a payment. */
				bankAccountLast4?: string | null;
				/** Name of the banking institute used if bank transfers are used to make a payment. */
				bankAccountName?: string | null;
				/** Card brand used if a card is used to make a payment. */
				cardBrand?: string | null;
				/** Card type used if a card is used to make a payment. */
				cardFunding?: string | null;
				/** Last four digits of the card used if a card is used to make a payment. */
				cardLast4?: string | null;
				/** When the payment was made. */
				createdAt?: string | null;
				/** Code returned by the payment processor if a card was used and the payment was declined. */
				declineCode?: string | null;
				/** A more descriptive message about the declideCode attribute. */
				declineCodeMessage?: string | null;
				/** Transaction fee removed at the time of the transaction, represented in cents. */
				fee?: number | null;
				/** How the transaction fee is billed. */
				feeBillingType?: string | null;
				/** When the transaction fee was collected. */
				feeCollectedAt?: string | null;
				/** Transaction fee that is removed at the beginning of the following month if a merchant is on Interchange+, represented in cents. */
				interchangeFee?: number | null;
				/** Whether the payment was made with a card on file. */
				paidWithCardOnFile?: boolean | null;
				refunds?: Array<{
					/** Amount refunded on an invoice, represented in cents. */
					amount?: number | null;
					/** When the refund was initiated. */
					createdAt?: string | null;
					notes?: Array<string | null> | null;
					/** Generic reason for why the refund was intiated. */
					reason?: string | null;
					/** The surcharge amount refunded, represented in cents. */
					refundedSurchargeAmount?: number | null;
					/** When the refund was fully completed. Refunds can take 5-10 days to appear in the customer’s bank account. */
					settledAt?: string | null;
					/** Current status of the refund. */
					status?: string | null;
				}> | null;
				/** When the money from the transaction was transferred into the merchant’s bank account. */
				settledAt?: string | null;
				/** Current status of the payment. */
				status?: string | null;
				/** Podium unique identifier for payment. */
				uid?: string | null;
			}> | null;
			/** Podium unique identifier for card reader. */
			readerUid?: string | null;
			/** Name of the employee who initiated the transaction. */
			requester?: string | null;
			/** Current status of the invoice. */
			status?: string | null;
			/** The surcharge amount applied to the invoice, represented in cents. */
			surchargeAmount?: number | null;
			/** The surcharge rate applied to the invoice, as a decimal (e.g., 0.035 for 3.5%). */
			surchargeRate?: number | null;
			/** The total tip amount of the invoice. */
			tipAmount?: number | null;
			/** Podium unique identifier for invoice. */
			uid?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'leadWritebacks.create': {
		/** A lead that has been writtenback to a connected CRM. The lead is passed to the CRM and no other action is possible from the Podium so is no `uid` or other identifers assigned to the lead. */
		data?: {
			/** Conversation that the conversation note belongs to. */
			conversation?: {
				/** Podium unique identifier for conversation. */
				uid?: string | null;
			} | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'locations.get': {
		data?: {
			/** Address of the physical location. */
			address?: string | null;
			/** Details of the address such as state, country, postal code, etc */
			addressDetails?: {
				/** City of the location's address. */
				city?: string | null;
				/** Country of the location's address. */
				country?: string | null;
				/** Long country name of the location's address. */
				countryLongName?: string | null;
				/** House number of the location's address. */
				houseNumber?: string | null;
				/** Postal code of the location's address. */
				postalCode?: string | null;
				/** Road of the location's address. */
				road?: string | null;
				/** State of the location's address. */
				state?: string | null;
				/** Long state name of the location's address. */
				stateLongName?: string | null;
				/** Unit of the location's address. */
				unit?: string | null;
			} | null;
			/** If the location has been archived. */
			archived?: boolean | null;
			/** When the location was archived. */
			archivedAt?: string | null;
			/** When the location was created. */
			createdAt?: string | null;
			/** Name of the location that is displayed in the user interface. */
			displayName?: string | null;
			/** Name of the location. */
			name?: string | null;
			/** Podium unique identifier for organization. */
			organizationUid?: string | null;
			/** Phone number of the location. */
			phoneNumber?: string | null;
			/** Podium phone number of the location. This is the number that customer's will see on their phone's when receiving a message from this location. */
			podiumPhoneNumber?: string | null;
			/** Podium unique identifier for location. */
			uid?: string | null;
			/** When the location was updated. */
			updatedAt?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'locations.list': {
		data?: Array<{
			/** Address of the physical location. */
			address?: string | null;
			/** Details of the address such as state, country, postal code, etc */
			addressDetails?: {
				/** City of the location's address. */
				city?: string | null;
				/** Country of the location's address. */
				country?: string | null;
				/** Long country name of the location's address. */
				countryLongName?: string | null;
				/** House number of the location's address. */
				houseNumber?: string | null;
				/** Postal code of the location's address. */
				postalCode?: string | null;
				/** Road of the location's address. */
				road?: string | null;
				/** State of the location's address. */
				state?: string | null;
				/** Long state name of the location's address. */
				stateLongName?: string | null;
				/** Unit of the location's address. */
				unit?: string | null;
			} | null;
			/** If the location has been archived. */
			archived?: boolean | null;
			/** When the location was archived. */
			archivedAt?: string | null;
			/** When the location was created. */
			createdAt?: string | null;
			/** Name of the location that is displayed in the user interface. */
			displayName?: string | null;
			/** Name of the location. */
			name?: string | null;
			/** Podium unique identifier for organization. */
			organizationUid?: string | null;
			/** Phone number of the location. */
			phoneNumber?: string | null;
			/** Podium phone number of the location. This is the number that customer's will see on their phone's when receiving a message from this location. */
			podiumPhoneNumber?: string | null;
			/** Podium unique identifier for location. */
			uid?: string | null;
			/** When the location was updated. */
			updatedAt?: string | null;
		}> | null;
		/** Additional response data. */
		metadata?: {
			nextCursor?: string | null;
			previousCursor?: string | null;
			/** Total number of items available. */
			totalItems?: number | null;
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'locations.update': {
		data?: {
			/** Address of the physical location. */
			address?: string | null;
			/** Details of the address such as state, country, postal code, etc */
			addressDetails?: {
				/** City of the location's address. */
				city?: string | null;
				/** Country of the location's address. */
				country?: string | null;
				/** Long country name of the location's address. */
				countryLongName?: string | null;
				/** House number of the location's address. */
				houseNumber?: string | null;
				/** Postal code of the location's address. */
				postalCode?: string | null;
				/** Road of the location's address. */
				road?: string | null;
				/** State of the location's address. */
				state?: string | null;
				/** Long state name of the location's address. */
				stateLongName?: string | null;
				/** Unit of the location's address. */
				unit?: string | null;
			} | null;
			/** If the location has been archived. */
			archived?: boolean | null;
			/** When the location was archived. */
			archivedAt?: string | null;
			/** When the location was created. */
			createdAt?: string | null;
			/** Name of the location that is displayed in the user interface. */
			displayName?: string | null;
			/** Name of the location. */
			name?: string | null;
			/** Podium unique identifier for organization. */
			organizationUid?: string | null;
			/** Phone number of the location. */
			phoneNumber?: string | null;
			/** Podium phone number of the location. This is the number that customer's will see on their phone's when receiving a message from this location. */
			podiumPhoneNumber?: string | null;
			/** Podium unique identifier for location. */
			uid?: string | null;
			/** When the location was updated. */
			updatedAt?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'messages.get': {
		/** A message from a Podium conversation. Messages include each exchange within a conversation and include conversations for all channels within Podium (Facebook Messenger, SMS text, GMB, etc). ## Deprecations The `contact` and `sender` object fields have been deprecated, they are currently only… */
		data?: {
			/** URL of message attachment. This field is deprecated, please refer to the attachmentUrl in the items array. */
			attachmentUrl?: string | null;
			/** Body of the message. */
			body?: string | null;
			/** To whom the message was sent or from whom it was received. */
			contact?: {
				/** Identifier of the contact that is used external to Podium. */
				externalIdentifier?: string | null;
				/** Name of the contact. */
				name?: string | null;
				/** Podium unique identifier for contact. */
				uid?: string | null;
			} | null;
			/** Name of the contact. */
			contactName?: string | null;
			/** The conversation to which the message belongs. */
			conversation?: {
				/** Podium unique identifier for user. */
				assignedUserUid?: string | null;
				/** Channel that the conversation is in. */
				channel?: {
					/** Identifies the Messenger channel. Must be a valid email address or a phone number. Non-US/Canada numbers must include the country code (e.g. +61 for AUS) */
					identifier?: string | null;
					/** Messenger channel. */
					type?: string | null;
				} | null;
				/** When the conversation was started. */
				startedAt?: string | null;
				/** Podium unique identifier for conversation. */
				uid?: string | null;
			} | null;
			/** When the message was created. */
			createdAt?: string | null;
			/** If the message failed to send, this will be the reason. */
			failureReason?: string | null;
			items?: Array<{
				/** MIME type of the message attachment. */
				attachmentContentType?: string | null;
				/** Public URL of the message attachment. NOTE: There is an expiry of 7 days on this URL. */
				attachmentUrl?: string | null;
				/** Body of the message. */
				body?: string | null;
				/** When the message item was created. */
				createdAt?: string | null;
				/** Status of the message item. */
				deliveryStatus?: string | null;
				/** When the item was encrypted. `null` if the item is not encrypted. */
				encryptedAt?: string | null;
				/** The send body of the message item that the end consumer sees. */
				sendBody?: string | null;
				/** The source type of the message item. */
				sourceType?: string | null;
				/** The type of the message item. */
				type?: string | null;
				/** Podium unique identifier for message item. */
				uid?: string | null;
			} | null> | null;
			/** Location from which the message was sent or to where the message was sent. */
			location?: {
				/** Podium unique identifier for organization. */
				organizationUid?: string | null;
				/** Podium unique identifier for location. */
				uid?: string | null;
			} | null;
			/** If the message was sent from Podium then this will be the Podium user who sent it. */
			sender?: {
				/** Podium unique identifier for user. */
				uid?: string | null;
			} | null;
			/** Podium unique identifier for user. If the message was sent from Podium then this will be the Podium user who sent it. */
			senderUid?: string | null;
			/** Podium unique identifier for message. */
			uid?: string | null;
			/** The page URL where the webchat widget was submitted from. Only present when the message originated from a website widget. */
			webchatUrl?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'messages.importMessage': {
		/** A message from a Podium conversation. Messages include each exchange within a conversation and include conversations for all channels within Podium (Facebook Messenger, SMS text, GMB, etc). ## Deprecations The `contact` and `sender` object fields have been deprecated, they are currently only… */
		data?: {
			/** URL of message attachment. This field is deprecated, please refer to the attachmentUrl in the items array. */
			attachmentUrl?: string | null;
			/** Body of the message. */
			body?: string | null;
			/** To whom the message was sent or from whom it was received. */
			contact?: {
				/** Identifier of the contact that is used external to Podium. */
				externalIdentifier?: string | null;
				/** Name of the contact. */
				name?: string | null;
				/** Podium unique identifier for contact. */
				uid?: string | null;
			} | null;
			/** Name of the contact. */
			contactName?: string | null;
			/** The conversation to which the message belongs. */
			conversation?: {
				/** Podium unique identifier for user. */
				assignedUserUid?: string | null;
				/** Channel that the conversation is in. */
				channel?: {
					/** Identifies the Messenger channel. Must be a valid email address or a phone number. Non-US/Canada numbers must include the country code (e.g. +61 for AUS) */
					identifier?: string | null;
					/** Messenger channel. */
					type?: string | null;
				} | null;
				/** When the conversation was started. */
				startedAt?: string | null;
				/** Podium unique identifier for conversation. */
				uid?: string | null;
			} | null;
			/** When the message was created. */
			createdAt?: string | null;
			/** If the message failed to send, this will be the reason. */
			failureReason?: string | null;
			items?: Array<{
				/** MIME type of the message attachment. */
				attachmentContentType?: string | null;
				/** Public URL of the message attachment. NOTE: There is an expiry of 7 days on this URL. */
				attachmentUrl?: string | null;
				/** Body of the message. */
				body?: string | null;
				/** When the message item was created. */
				createdAt?: string | null;
				/** Status of the message item. */
				deliveryStatus?: string | null;
				/** When the item was encrypted. `null` if the item is not encrypted. */
				encryptedAt?: string | null;
				/** The send body of the message item that the end consumer sees. */
				sendBody?: string | null;
				/** The source type of the message item. */
				sourceType?: string | null;
				/** The type of the message item. */
				type?: string | null;
				/** Podium unique identifier for message item. */
				uid?: string | null;
			} | null> | null;
			/** Location from which the message was sent or to where the message was sent. */
			location?: {
				/** Podium unique identifier for organization. */
				organizationUid?: string | null;
				/** Podium unique identifier for location. */
				uid?: string | null;
			} | null;
			/** If the message was sent from Podium then this will be the Podium user who sent it. */
			sender?: {
				/** Podium unique identifier for user. */
				uid?: string | null;
			} | null;
			/** Podium unique identifier for user. If the message was sent from Podium then this will be the Podium user who sent it. */
			senderUid?: string | null;
			/** Podium unique identifier for message. */
			uid?: string | null;
			/** The page URL where the webchat widget was submitted from. Only present when the message originated from a website widget. */
			webchatUrl?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'messages.list': {
		data?: Array<{
			/** URL of message attachment. This field is deprecated, please refer to the attachmentUrl in the items array. */
			attachmentUrl?: string | null;
			/** Body of the message. */
			body?: string | null;
			/** To whom the message was sent or from whom it was received. */
			contact?: {
				/** Identifier of the contact that is used external to Podium. */
				externalIdentifier?: string | null;
				/** Name of the contact. */
				name?: string | null;
				/** Podium unique identifier for contact. */
				uid?: string | null;
			} | null;
			/** Name of the contact. */
			contactName?: string | null;
			/** The conversation to which the message belongs. */
			conversation?: {
				/** Podium unique identifier for user. */
				assignedUserUid?: string | null;
				/** Channel that the conversation is in. */
				channel?: {
					/** Identifies the Messenger channel. Must be a valid email address or a phone number. Non-US/Canada numbers must include the country code (e.g. +61 for AUS) */
					identifier?: string | null;
					/** Messenger channel. */
					type?: string | null;
				} | null;
				/** When the conversation was started. */
				startedAt?: string | null;
				/** Podium unique identifier for conversation. */
				uid?: string | null;
			} | null;
			/** When the message was created. */
			createdAt?: string | null;
			/** If the message failed to send, this will be the reason. */
			failureReason?: string | null;
			items?: Array<{
				/** MIME type of the message attachment. */
				attachmentContentType?: string | null;
				/** Public URL of the message attachment. NOTE: There is an expiry of 7 days on this URL. */
				attachmentUrl?: string | null;
				/** Body of the message. */
				body?: string | null;
				/** When the message item was created. */
				createdAt?: string | null;
				/** Status of the message item. */
				deliveryStatus?: string | null;
				/** When the item was encrypted. `null` if the item is not encrypted. */
				encryptedAt?: string | null;
				/** The send body of the message item that the end consumer sees. */
				sendBody?: string | null;
				/** The source type of the message item. */
				sourceType?: string | null;
				/** The type of the message item. */
				type?: string | null;
				/** Podium unique identifier for message item. */
				uid?: string | null;
			} | null> | null;
			/** Location from which the message was sent or to where the message was sent. */
			location?: {
				/** Podium unique identifier for organization. */
				organizationUid?: string | null;
				/** Podium unique identifier for location. */
				uid?: string | null;
			} | null;
			/** If the message was sent from Podium then this will be the Podium user who sent it. */
			sender?: {
				/** Podium unique identifier for user. */
				uid?: string | null;
			} | null;
			/** Podium unique identifier for user. If the message was sent from Podium then this will be the Podium user who sent it. */
			senderUid?: string | null;
			/** Podium unique identifier for message. */
			uid?: string | null;
			/** The page URL where the webchat widget was submitted from. Only present when the message originated from a website widget. */
			webchatUrl?: string | null;
		}> | null;
		/** Additional response data. */
		metadata?: {
			nextCursor?: string | null;
			previousCursor?: string | null;
			/** Total number of items available. */
			totalItems?: number | null;
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'messages.send': {
		/** A message from a Podium conversation. Messages include each exchange within a conversation and include conversations for all channels within Podium (Facebook Messenger, SMS text, GMB, etc). ## Deprecations The `contact` and `sender` object fields have been deprecated, they are currently only… */
		data?: {
			/** URL of message attachment. This field is deprecated, please refer to the attachmentUrl in the items array. */
			attachmentUrl?: string | null;
			/** Body of the message. */
			body?: string | null;
			/** To whom the message was sent or from whom it was received. */
			contact?: {
				/** Identifier of the contact that is used external to Podium. */
				externalIdentifier?: string | null;
				/** Name of the contact. */
				name?: string | null;
				/** Podium unique identifier for contact. */
				uid?: string | null;
			} | null;
			/** Name of the contact. */
			contactName?: string | null;
			/** The conversation to which the message belongs. */
			conversation?: {
				/** Podium unique identifier for user. */
				assignedUserUid?: string | null;
				/** Channel that the conversation is in. */
				channel?: {
					/** Identifies the Messenger channel. Must be a valid email address or a phone number. Non-US/Canada numbers must include the country code (e.g. +61 for AUS) */
					identifier?: string | null;
					/** Messenger channel. */
					type?: string | null;
				} | null;
				/** When the conversation was started. */
				startedAt?: string | null;
				/** Podium unique identifier for conversation. */
				uid?: string | null;
			} | null;
			/** When the message was created. */
			createdAt?: string | null;
			/** If the message failed to send, this will be the reason. */
			failureReason?: string | null;
			items?: Array<{
				/** MIME type of the message attachment. */
				attachmentContentType?: string | null;
				/** Public URL of the message attachment. NOTE: There is an expiry of 7 days on this URL. */
				attachmentUrl?: string | null;
				/** Body of the message. */
				body?: string | null;
				/** When the message item was created. */
				createdAt?: string | null;
				/** Status of the message item. */
				deliveryStatus?: string | null;
				/** When the item was encrypted. `null` if the item is not encrypted. */
				encryptedAt?: string | null;
				/** The send body of the message item that the end consumer sees. */
				sendBody?: string | null;
				/** The source type of the message item. */
				sourceType?: string | null;
				/** The type of the message item. */
				type?: string | null;
				/** Podium unique identifier for message item. */
				uid?: string | null;
			} | null> | null;
			/** Location from which the message was sent or to where the message was sent. */
			location?: {
				/** Podium unique identifier for organization. */
				organizationUid?: string | null;
				/** Podium unique identifier for location. */
				uid?: string | null;
			} | null;
			/** If the message was sent from Podium then this will be the Podium user who sent it. */
			sender?: {
				/** Podium unique identifier for user. */
				uid?: string | null;
			} | null;
			/** Podium unique identifier for user. If the message was sent from Podium then this will be the Podium user who sent it. */
			senderUid?: string | null;
			/** Podium unique identifier for message. */
			uid?: string | null;
			/** The page URL where the webchat widget was submitted from. Only present when the message originated from a website widget. */
			webchatUrl?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'messages.sendWithAttachment': {
		/** A message from a Podium conversation. Messages include each exchange within a conversation and include conversations for all channels within Podium (Facebook Messenger, SMS text, GMB, etc). ## Deprecations The `contact` and `sender` object fields have been deprecated, they are currently only… */
		data?: {
			/** URL of message attachment. This field is deprecated, please refer to the attachmentUrl in the items array. */
			attachmentUrl?: string | null;
			/** Body of the message. */
			body?: string | null;
			/** To whom the message was sent or from whom it was received. */
			contact?: {
				/** Identifier of the contact that is used external to Podium. */
				externalIdentifier?: string | null;
				/** Name of the contact. */
				name?: string | null;
				/** Podium unique identifier for contact. */
				uid?: string | null;
			} | null;
			/** Name of the contact. */
			contactName?: string | null;
			/** The conversation to which the message belongs. */
			conversation?: {
				/** Podium unique identifier for user. */
				assignedUserUid?: string | null;
				/** Channel that the conversation is in. */
				channel?: {
					/** Identifies the Messenger channel. Must be a valid email address or a phone number. Non-US/Canada numbers must include the country code (e.g. +61 for AUS) */
					identifier?: string | null;
					/** Messenger channel. */
					type?: string | null;
				} | null;
				/** When the conversation was started. */
				startedAt?: string | null;
				/** Podium unique identifier for conversation. */
				uid?: string | null;
			} | null;
			/** When the message was created. */
			createdAt?: string | null;
			/** If the message failed to send, this will be the reason. */
			failureReason?: string | null;
			items?: Array<{
				/** MIME type of the message attachment. */
				attachmentContentType?: string | null;
				/** Public URL of the message attachment. NOTE: There is an expiry of 7 days on this URL. */
				attachmentUrl?: string | null;
				/** Body of the message. */
				body?: string | null;
				/** When the message item was created. */
				createdAt?: string | null;
				/** Status of the message item. */
				deliveryStatus?: string | null;
				/** When the item was encrypted. `null` if the item is not encrypted. */
				encryptedAt?: string | null;
				/** The send body of the message item that the end consumer sees. */
				sendBody?: string | null;
				/** The source type of the message item. */
				sourceType?: string | null;
				/** The type of the message item. */
				type?: string | null;
				/** Podium unique identifier for message item. */
				uid?: string | null;
			} | null> | null;
			/** Location from which the message was sent or to where the message was sent. */
			location?: {
				/** Podium unique identifier for organization. */
				organizationUid?: string | null;
				/** Podium unique identifier for location. */
				uid?: string | null;
			} | null;
			/** If the message was sent from Podium then this will be the Podium user who sent it. */
			sender?: {
				/** Podium unique identifier for user. */
				uid?: string | null;
			} | null;
			/** Podium unique identifier for user. If the message was sent from Podium then this will be the Podium user who sent it. */
			senderUid?: string | null;
			/** Podium unique identifier for message. */
			uid?: string | null;
			/** The page URL where the webchat widget was submitted from. Only present when the message originated from a website widget. */
			webchatUrl?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'organizations.get': {
		data?: {
			/** If the organization has been archived. */
			archived?: boolean | null;
			/** Business name of the organization that is displayed in the user interface. */
			businessName?: string | null;
			/** When the organization was created. */
			createdAt?: string | null;
			/** Podium unique identifier for organization. */
			uid?: string | null;
			/** When the organization was updated. */
			updatedAt?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'paymentAccounts.list': {
		data?: Array<{
			/** Registered business name on the payment account. */
			businessName?: string | null;
			/** Whether the payment account can currently take charges. */
			chargesEnabled?: boolean | null;
			/** Display name of the payment account. */
			name?: string | null;
			/** Onboarding status of the payment account. */
			status?: string | null;
			/** Podium unique identifier for payment account. */
			uid?: string | null;
		}> | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			nextCursor?: string | null;
			previousCursor?: string | null;
			version?: string | null;
		} | null;
	};
	'payments.get': {
		data?: {
			/** Last four digits of the bank account used if bank transfers are used to make a payment. */
			bankAccountLast4?: string | null;
			/** Name of the banking institute used if bank transfers are used to make a payment. */
			bankAccountName?: string | null;
			/** Card brand used if a card is used to make a payment. */
			cardBrand?: string | null;
			/** Card type used if a card is used to make a payment. */
			cardFunding?: string | null;
			/** Last four digits of the card used if a card is used to make a payment. */
			cardLast4?: string | null;
			/** When the payment was made. */
			createdAt?: string | null;
			/** Code returned by the payment processor if a card was used and the payment was declined. */
			declineCode?: string | null;
			/** A more descriptive message about the declideCode attribute. */
			declineCodeMessage?: string | null;
			/** Transaction fee removed at the time of the transaction, represented in cents. */
			fee?: number | null;
			/** How the transaction fee is billed. */
			feeBillingType?: string | null;
			/** When the transaction fee was collected. */
			feeCollectedAt?: string | null;
			/** Transaction fee that is removed at the beginning of the following month if a merchant is on Interchange+, represented in cents. */
			interchangeFee?: number | null;
			/** Whether the payment was made with a card on file. */
			paidWithCardOnFile?: boolean | null;
			refunds?: Array<{
				/** Amount refunded on an invoice, represented in cents. */
				amount?: number | null;
				/** When the refund was initiated. */
				createdAt?: string | null;
				notes?: Array<string | null> | null;
				/** Generic reason for why the refund was intiated. */
				reason?: string | null;
				/** When the refund was fully completed. Refunds can take 5-10 days to appear in the customer’s bank account. */
				settledAt?: string | null;
				/** Current status of the refund. */
				status?: string | null;
			}> | null;
			/** When the money from the transaction was transferred into the merchant’s bank account. */
			settledAt?: string | null;
			/** Current status of the payment. */
			status?: string | null;
			/** Podium unique identifier for payment. */
			uid?: string | null;
			/** When the payment was updated. */
			updatedAt?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'productImages.delete': {
		data?: Array<{
			/** Whether the image is the primary image or not */
			isPrimary?: boolean | null;
			/** Podium unique identifier for product. */
			productUid?: string | null;
			/** Podium unique identifier for product image. */
			uid?: string | null;
			/** URL where the image is stored in Podium */
			url?: string | null;
		}> | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'productImages.upload': {
		/** Product identifier */
		data?: {
			/** Identifier of the product that can be used for retrieval */
			identifier?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'products.get': {
		data?: {
			/** When the product was archived. */
			archivedAt?: string | null;
			/** Description of the product. */
			description?: string | null;
			/** List of images for this product. */
			images?: Array<{
				/** Whether the image is the primary image or not */
				isPrimary?: boolean | null;
				/** Podium unique identifier for product. */
				productUid?: string | null;
				/** Podium unique identifier for product image. */
				uid?: string | null;
				/** URL where the image is stored in Podium */
				url?: string | null;
			}> | null;
			/** When the product was inserted/created. */
			insertedAt?: string | null;
			/** Name of the product. */
			name?: string | null;
			/** Price of the product. */
			price?: string | null;
			/** Podium unique identifier for product. */
			uid?: string | null;
			/** When the product was updated. */
			updatedAt?: string | null;
			/** External id of the product. */
			xid?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'products.list': {
		data?: Array<{
			/** When the product was archived. */
			archivedAt?: string | null;
			/** Description of the product. */
			description?: string | null;
			/** List of images for this product. */
			images?: Array<{
				/** Whether the image is the primary image or not */
				isPrimary?: boolean | null;
				/** Podium unique identifier for product. */
				productUid?: string | null;
				/** Podium unique identifier for product image. */
				uid?: string | null;
				/** URL where the image is stored in Podium */
				url?: string | null;
			}> | null;
			/** When the product was inserted/created. */
			insertedAt?: string | null;
			/** Name of the product. */
			name?: string | null;
			/** Price of the product. */
			price?: string | null;
			/** Podium unique identifier for product. */
			uid?: string | null;
			/** When the product was updated. */
			updatedAt?: string | null;
			/** External id of the product. */
			xid?: string | null;
		}> | null;
		/** Additional response data. */
		metadata?: {
			nextCursor?: string | null;
			previousCursor?: string | null;
			/** Total number of items available. */
			totalItems?: number | null;
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'readers.get': {
		data?: {
			/** When the card reader was created. */
			createdAt?: string | null;
			/** The label assigned to the card reader. */
			label?: string | null;
			/** Podium unique identifier for location. */
			locationUid?: string | null;
			/** Current status of the card reader. */
			status?: string | null;
			/** Podium unique identifier for reader. */
			uid?: string | null;
			/** When the card reader was updated. */
			updatedAt?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'refunds.create': {
		/** Payment refund. */
		data?: {
			/** Amount refunded to the customer, represented in cents. */
			amount?: number | null;
			/** Brand of the card that is to receive the credited refund. */
			cardBrand?: string | null;
			/** Last four digits of the card that is to receive the credited refund. */
			cardLast4?: string | null;
			/** When the refund was initiated. */
			createdAt?: string | null;
			/** Location that the refund belongs to. */
			location?: {
				/** Podium unique identifier for location. */
				uid?: string | null;
			} | null;
			notes?: Array<string | null> | null;
			/** Generic reason for why the refund was intiated. */
			reason?: string | null;
			/** When the refund was fully completed. Refunds can take 5-10 days to appear in the customer’s bank account. */
			settledAt?: string | null;
			/** Current status of the refund. */
			status?: string | null;
			/** Podium unique identifier for refund. */
			uid?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'refunds.get': {
		/** Payment refund. */
		data?: {
			/** Amount refunded to the customer, represented in cents. */
			amount?: number | null;
			/** Brand of the card that is to receive the credited refund. */
			cardBrand?: string | null;
			/** Last four digits of the card that is to receive the credited refund. */
			cardLast4?: string | null;
			/** When the refund was initiated. */
			createdAt?: string | null;
			/** Location that the refund belongs to. */
			location?: {
				/** Podium unique identifier for location. */
				uid?: string | null;
			} | null;
			notes?: Array<string | null> | null;
			/** Generic reason for why the refund was intiated. */
			reason?: string | null;
			/** When the refund was fully completed. Refunds can take 5-10 days to appear in the customer’s bank account. */
			settledAt?: string | null;
			/** Current status of the refund. */
			status?: string | null;
			/** Podium unique identifier for refund. */
			uid?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'reviewAttributions.create': {
		/** A review attribution. */
		data?: {
			/** When the review was attributed. */
			createdAt?: string | null;
			editedByUser?: {
				/** Podium unique identifier for user. */
				uid?: string | null;
			} | null;
			/** If the attribution is deleted */
			isDeleted?: boolean | null;
			reviewInvite?: {
				/** Podium unique identifier for review invite. */
				uid?: string | null;
			} | null;
			/** Review site's unique identifier for the review posted. */
			siteReviewId?: string | null;
			/** Podium unique identifier for review attribution. */
			uid?: string | null;
			/** When the attribution was updated */
			updatedAt?: string | null;
			user?: {
				/** Podium unique identifier for user. */
				uid?: string | null;
			} | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'reviewAttributions.delete': {
		data?: Array<{
			/** When the review was attributed. */
			createdAt?: string | null;
			editedByUser?: {
				/** Podium unique identifier for user. */
				uid?: string | null;
			} | null;
			/** If the attribution is deleted */
			isDeleted?: boolean | null;
			reviewInvite?: {
				/** Podium unique identifier for review invite. */
				uid?: string | null;
			} | null;
			/** Review site's unique identifier for the review posted. */
			siteReviewId?: string | null;
			/** Podium unique identifier for review attribution. */
			uid?: string | null;
			/** When the attribution was updated */
			updatedAt?: string | null;
			user?: {
				/** Podium unique identifier for user. */
				uid?: string | null;
			} | null;
		}> | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'reviewInvites.create': {
		/** A review invite. */
		data?: {
			attributions?: Array<{
				/** Name of person who created the review. */
				reviewAuthor?: string | null;
				/** Body of the review. */
				reviewBody?: string | null;
				/** When the review was published. */
				reviewPublishedAt?: string | null;
				/** Rating of the review. */
				reviewRating?: number | null;
				/** Podium unique identifier for review. */
				reviewUid?: string | null;
				/** Name of the site that the review was published on. */
				siteName?: string | null;
			}> | null;
			/** Channel the review invite was sent through */
			channel?: {
				/** Identifies the Messenger channel. Must be a valid email address or a phone number. Non-US/Canada numbers must include the country code (e.g. +61 for AUS) */
				identifier?: string | null;
				/** Messenger channel. */
				type?: string | null;
			} | null;
			/** Podium unique identifier for conversation item. */
			conversationItemUid?: string | null;
			/** When the review invite was created. */
			createdAt?: string | null;
			/** The name of the customer that the review invite was sent to. */
			customerName?: string | null;
			/** Delivery status of the review invite. */
			deliveryStatus?: string | null;
			languages?: Array<string> | null;
			/** Whether or not the review invite link has been clicked. */
			linkClicked?: boolean | null;
			/** When the review invite link was clicked. */
			linkClickedAt?: string | null;
			/** Location that the review invite was created on behalf of. */
			location?: {
				/** Podium unique identifier for organization. */
				organizationUid?: string | null;
				/** Podium unique identifier for location. */
				uid?: string | null;
			} | null;
			/** Podium user who sent the review invite */
			sender?: {
				/** Name of the employee that sent the review invite. If it was an automated invite the value will be `external`. */
				name?: string | null;
				/** Podium product that the review invite was sent through. */
				sentThrough?: string | null;
				/** Type of entity that sent the review invite. */
				type?: string | null;
				/** Podium unique identifier for user or integration. */
				uid?: string | null;
			} | null;
			/** Short form url to view the review invite in Podium. */
			shortUrl?: string | null;
			/** Whether or not the review invite was a test. */
			test?: boolean | null;
			/** Podium unique identifier for review invite. */
			uid?: string | null;
			/** When the review invite was updated. */
			updatedAt?: string | null;
			/** Url to view the review invite in Podium. */
			url?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'reviewInvites.get': {
		/** A review invite. */
		data?: {
			attributions?: Array<{
				/** Name of person who created the review. */
				reviewAuthor?: string | null;
				/** Body of the review. */
				reviewBody?: string | null;
				/** When the review was published. */
				reviewPublishedAt?: string | null;
				/** Rating of the review. */
				reviewRating?: number | null;
				/** Podium unique identifier for review. */
				reviewUid?: string | null;
				/** Name of the site that the review was published on. */
				siteName?: string | null;
			}> | null;
			/** Channel the review invite was sent through */
			channel?: {
				/** Identifies the Messenger channel. Must be a valid email address or a phone number. Non-US/Canada numbers must include the country code (e.g. +61 for AUS) */
				identifier?: string | null;
				/** Messenger channel. */
				type?: string | null;
			} | null;
			/** Podium unique identifier for conversation item. */
			conversationItemUid?: string | null;
			/** When the review invite was created. */
			createdAt?: string | null;
			/** The name of the customer that the review invite was sent to. */
			customerName?: string | null;
			/** Delivery status of the review invite. */
			deliveryStatus?: string | null;
			languages?: Array<string> | null;
			/** Whether or not the review invite link has been clicked. */
			linkClicked?: boolean | null;
			/** When the review invite link was clicked. */
			linkClickedAt?: string | null;
			/** Location that the review invite was created on behalf of. */
			location?: {
				/** Podium unique identifier for organization. */
				organizationUid?: string | null;
				/** Podium unique identifier for location. */
				uid?: string | null;
			} | null;
			/** Podium user who sent the review invite */
			sender?: {
				/** Name of the employee that sent the review invite. If it was an automated invite the value will be `external`. */
				name?: string | null;
				/** Podium product that the review invite was sent through. */
				sentThrough?: string | null;
				/** Type of entity that sent the review invite. */
				type?: string | null;
				/** Podium unique identifier for user or integration. */
				uid?: string | null;
			} | null;
			/** Short form url to view the review invite in Podium. */
			shortUrl?: string | null;
			/** Whether or not the review invite was a test. */
			test?: boolean | null;
			/** Podium unique identifier for review invite. */
			uid?: string | null;
			/** When the review invite was updated. */
			updatedAt?: string | null;
			/** Url to view the review invite in Podium. */
			url?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'reviewInvites.list': {
		data?: Array<{
			attributions?: Array<{
				/** Name of person who created the review. */
				reviewAuthor?: string | null;
				/** Body of the review. */
				reviewBody?: string | null;
				/** When the review was published. */
				reviewPublishedAt?: string | null;
				/** Rating of the review. */
				reviewRating?: number | null;
				/** Podium unique identifier for review. */
				reviewUid?: string | null;
				/** Name of the site that the review was published on. */
				siteName?: string | null;
			}> | null;
			/** Channel the review invite was sent through */
			channel?: {
				/** Identifies the Messenger channel. Must be a valid email address or a phone number. Non-US/Canada numbers must include the country code (e.g. +61 for AUS) */
				identifier?: string | null;
				/** Messenger channel. */
				type?: string | null;
			} | null;
			/** Podium unique identifier for conversation item. */
			conversationItemUid?: string | null;
			/** When the review invite was created. */
			createdAt?: string | null;
			/** The name of the customer that the review invite was sent to. */
			customerName?: string | null;
			/** Delivery status of the review invite. */
			deliveryStatus?: string | null;
			languages?: Array<string> | null;
			/** Whether or not the review invite link has been clicked. */
			linkClicked?: boolean | null;
			/** When the review invite link was clicked. */
			linkClickedAt?: string | null;
			/** Location that the review invite was created on behalf of. */
			location?: {
				/** Podium unique identifier for organization. */
				organizationUid?: string | null;
				/** Podium unique identifier for location. */
				uid?: string | null;
			} | null;
			/** Podium user who sent the review invite */
			sender?: {
				/** Name of the employee that sent the review invite. If it was an automated invite the value will be `external`. */
				name?: string | null;
				/** Podium product that the review invite was sent through. */
				sentThrough?: string | null;
				/** Type of entity that sent the review invite. */
				type?: string | null;
				/** Podium unique identifier for user or integration. */
				uid?: string | null;
			} | null;
			/** Short form url to view the review invite in Podium. */
			shortUrl?: string | null;
			/** Whether or not the review invite was a test. */
			test?: boolean | null;
			/** Podium unique identifier for review invite. */
			uid?: string | null;
			/** When the review invite was updated. */
			updatedAt?: string | null;
			/** Url to view the review invite in Podium. */
			url?: string | null;
		}> | null;
		/** Additional response data. */
		metadata?: {
			nextCursor?: string | null;
			previousCursor?: string | null;
			/** Total number of items available. */
			totalItems?: number | null;
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'reviewResponses.create': {
		/** A response to a review */
		data?: {
			/** Body of the message. */
			body?: string | null;
			/** Indicate whether the review response is deleted */
			isDeleted?: boolean | null;
			/** Number of likes the review response has received */
			likeCount?: number | null;
			/** When the review response was published */
			publishDate?: string | null;
			/** Name of the author of the site */
			siteAuthorName?: string | null;
			/** Source of the review response */
			source?: string | null;
			/** Podium unique identifier for review_response. */
			uid?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'reviewResponses.list': {
		data?: Array<{
			/** Body of the message. */
			body?: string | null;
			/** Indicate whether the review response is deleted */
			isDeleted?: boolean | null;
			/** Number of likes the review response has received */
			likeCount?: number | null;
			/** When the review response was published */
			publishDate?: string | null;
			/** Name of the author of the site */
			siteAuthorName?: string | null;
			/** Source of the review response */
			source?: string | null;
			/** Podium unique identifier for review_response. */
			uid?: string | null;
		}> | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			nextCursor?: string | null;
			previousCursor?: string | null;
			version?: string | null;
		} | null;
	};
	'reviewResponses.update': {
		/** A response to a review */
		data?: {
			/** Body of the message. */
			body?: string | null;
			/** Indicate whether the review response is deleted */
			isDeleted?: boolean | null;
			/** Number of likes the review response has received */
			likeCount?: number | null;
			/** When the review response was published */
			publishDate?: string | null;
			/** Name of the author of the site */
			siteAuthorName?: string | null;
			/** Source of the review response */
			source?: string | null;
			/** Podium unique identifier for review_response. */
			uid?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'reviewSiteSummaries.list': {
		data?: Array<{
			/** Average of all review ratings. */
			averageRating?: number | null;
			/** Number of reviews. */
			reviewCount?: number | null;
			/** Name of the site. */
			siteName?: string | null;
		}> | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			nextCursor?: string | null;
			previousCursor?: string | null;
			version?: string | null;
		} | null;
	};
	'reviewSummaries.list': {
		data?: Array<{
			/** Average of all review ratings. */
			averageRating?: number | null;
			/** Podium unique identifier for location. */
			locationUid?: string | null;
			/** Number of reviews. */
			reviewCount?: number | null;
		}> | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			nextCursor?: string | null;
			previousCursor?: string | null;
			version?: string | null;
		} | null;
	};
	'reviews.get': {
		data?: {
			attributions?: Array<{
				/** Podium unique identifier for api client. */
				apiClientUid?: string | null;
				/** Podium unique identifier for review invitation. */
				reviewInvitationUid?: string | null;
				/** Podium unique identifier for user. */
				userUid?: string | null;
			}> | null;
			/** Author of the review. */
			author?: {
				/** Review site's unique identifier for the author. */
				id?: string | null;
				/** Name of the author. */
				name?: string | null;
			} | null;
			/** When the review was created. */
			createdAt?: string | null;
			/** Whether or not the review is recommendation based, as opposed to being a star rating. */
			isRecommendation?: boolean | null;
			locations?: Array<{
				/** Podium unique identifier for location. */
				uid?: string | null;
			}> | null;
			/** Whether or not the review needs a response. */
			needsResponse?: boolean | null;
			responses?: Array<{
				/** Response's body */
				body?: string | null;
				/** When the response was created. */
				createdAt?: string | null;
				/** Name of the response author. */
				siteAuthorName?: string | null;
			}> | null;
			/** Review object */
			review?: {
				/** Comments left as a part of the review. */
				body?: string | null;
				/** Rating on 5 star scale. 5 = high; 1 = low. Note that recommendations have adjusted scores of 5 for recommended; 1 for not recommended. */
				rating?: number | null;
				/** Name of the review site. */
				siteName?: string | null;
				/** Review site's unique identifier for the review posted. */
				siteReviewId?: string | null;
				/** URL for the individual review that was posted. */
				url?: string | null;
			} | null;
			/** Podium unique identifier for review. */
			uid?: string | null;
			/** When the review was last updated. */
			updatedAt?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'reviews.list': {
		data?: Array<{
			attributions?: Array<{
				/** Podium unique identifier for api client. */
				apiClientUid?: string | null;
				/** Podium unique identifier for review invitation. */
				reviewInvitationUid?: string | null;
				/** Podium unique identifier for user. */
				userUid?: string | null;
			}> | null;
			/** Author of the review. */
			author?: {
				/** Review site's unique identifier for the author. */
				id?: string | null;
				/** Name of the author. */
				name?: string | null;
			} | null;
			/** When the review was created. */
			createdAt?: string | null;
			/** Whether or not the review is recommendation based, as opposed to being a star rating. */
			isRecommendation?: boolean | null;
			locations?: Array<{
				/** Podium unique identifier for location. */
				uid?: string | null;
			}> | null;
			/** Whether or not the review needs a response. */
			needsResponse?: boolean | null;
			responses?: Array<{
				/** Response's body */
				body?: string | null;
				/** When the response was created. */
				createdAt?: string | null;
				/** Name of the response author. */
				siteAuthorName?: string | null;
			}> | null;
			/** Review object */
			review?: {
				/** Comments left as a part of the review. */
				body?: string | null;
				/** Rating on 5 star scale. 5 = high; 1 = low. Note that recommendations have adjusted scores of 5 for recommended; 1 for not recommended. */
				rating?: number | null;
				/** Name of the review site. */
				siteName?: string | null;
				/** Review site's unique identifier for the review posted. */
				siteReviewId?: string | null;
				/** URL for the individual review that was posted. */
				url?: string | null;
			} | null;
			/** Podium unique identifier for review. */
			uid?: string | null;
			/** When the review was last updated. */
			updatedAt?: string | null;
		}> | null;
		/** Additional response data. */
		metadata?: {
			nextCursor?: string | null;
			previousCursor?: string | null;
			/** Total number of items available. */
			totalItems?: number | null;
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'templates.create': {
		/** Templates save you time and promote consistency in communication with your customers. Instead of typing out a new message each time you try to schedule an appointment or answer a question about billing, simply use a template. */
		data?: {
			/** The access level of the template. If `locationUid` is filled, this property will be `LOCATION`. */
			accessLevel?: string | null;
			/** URL of template attachment. */
			attachmentUrl?: string | null;
			/** When the template was created. */
			createdAt?: string | null;
			/** When the template was deleted. */
			deletedAt?: string | null;
			/** Flag that indicates if this template is the favorite. */
			isFavorite?: boolean | null;
			/** When the template was last used. */
			lastUsedAt?: string | null;
			/** Reference to the Location resource. */
			location?: {
				/** Podium unique identifier for the referenced resource. */
				uid?: string | null;
			} | null;
			/** Flag that indicates if template can be deleted or not. */
			nonDeletable?: boolean | null;
			/** Reference to the Organization resource. */
			organization?: {
				/** Podium unique identifier for the referenced resource. */
				uid?: string | null;
			} | null;
			/** The subject of the template. */
			subject?: string | null;
			templateItems?: Array<{
				/** Podium unique identifier for The unique identifier for the application of the template item.. */
				applicationUid?: string | null;
				/** The application URL of the template item. */
				applicationUrl?: string | null;
				/** The application content-type of the template item. */
				attachmentContentType?: string | null;
				/** The attachment URL of the template item. */
				attachmentUrl?: string | null;
				/** The body of the template item. */
				body?: string | null;
				/** The data of the template item. */
				data?: string | null;
				/** The icon URL of the template item. */
				iconUrl?: string | null;
				keys?: Array<{
					/** The name of the key. */
					name?: string | null;
					/** Flag to indicate if key is required or not. */
					required?: boolean | null;
				}> | null;
				/** The subtitle of the template item. */
				subtitle?: string | null;
				/** The title of the template item. */
				title?: string | null;
				/** The type of the template item. */
				type?: string | null;
				/** Podium unique identifier for The unique identifier of the template Item.. */
				uid?: string | null;
			}> | null;
			/** The title of the template. */
			text?: string | null;
			/** The title of the template */
			title?: string | null;
			/** The type of the template */
			type?: string | null;
			/** Podium unique identifier for The unique identifier of the template.. */
			uid?: string | null;
			/** The date/time the template was last updated. */
			updatedAt?: string | null;
			/** Reference to the User resource. */
			user?: {
				/** Podium unique identifier for the referenced resource. */
				uid?: string | null;
			} | null;
			/** The template variables. */
			variables?: Array<string> | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'templates.delete': {
		/** Templates save you time and promote consistency in communication with your customers. Instead of typing out a new message each time you try to schedule an appointment or answer a question about billing, simply use a template. */
		data?: {
			/** The access level of the template. If `locationUid` is filled, this property will be `LOCATION`. */
			accessLevel?: string | null;
			/** URL of template attachment. */
			attachmentUrl?: string | null;
			/** When the template was created. */
			createdAt?: string | null;
			/** When the template was deleted. */
			deletedAt?: string | null;
			/** Flag that indicates if this template is the favorite. */
			isFavorite?: boolean | null;
			/** When the template was last used. */
			lastUsedAt?: string | null;
			/** Reference to the Location resource. */
			location?: {
				/** Podium unique identifier for the referenced resource. */
				uid?: string | null;
			} | null;
			/** Flag that indicates if template can be deleted or not. */
			nonDeletable?: boolean | null;
			/** Reference to the Organization resource. */
			organization?: {
				/** Podium unique identifier for the referenced resource. */
				uid?: string | null;
			} | null;
			/** The subject of the template. */
			subject?: string | null;
			templateItems?: Array<{
				/** Podium unique identifier for The unique identifier for the application of the template item.. */
				applicationUid?: string | null;
				/** The application URL of the template item. */
				applicationUrl?: string | null;
				/** The application content-type of the template item. */
				attachmentContentType?: string | null;
				/** The attachment URL of the template item. */
				attachmentUrl?: string | null;
				/** The body of the template item. */
				body?: string | null;
				/** The data of the template item. */
				data?: string | null;
				/** The icon URL of the template item. */
				iconUrl?: string | null;
				keys?: Array<{
					/** The name of the key. */
					name?: string | null;
					/** Flag to indicate if key is required or not. */
					required?: boolean | null;
				}> | null;
				/** The subtitle of the template item. */
				subtitle?: string | null;
				/** The title of the template item. */
				title?: string | null;
				/** The type of the template item. */
				type?: string | null;
				/** Podium unique identifier for The unique identifier of the template Item.. */
				uid?: string | null;
			}> | null;
			/** The title of the template. */
			text?: string | null;
			/** The title of the template */
			title?: string | null;
			/** The type of the template */
			type?: string | null;
			/** Podium unique identifier for The unique identifier of the template.. */
			uid?: string | null;
			/** The date/time the template was last updated. */
			updatedAt?: string | null;
			/** Reference to the User resource. */
			user?: {
				/** Podium unique identifier for the referenced resource. */
				uid?: string | null;
			} | null;
			/** The template variables. */
			variables?: Array<string> | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'templates.list': {
		data?: Array<{
			/** The access level of the template. If `locationUid` is filled, this property will be `LOCATION`. */
			accessLevel?: string | null;
			/** URL of template attachment. */
			attachmentUrl?: string | null;
			/** When the template was created. */
			createdAt?: string | null;
			/** When the template was deleted. */
			deletedAt?: string | null;
			/** Flag that indicates if this template is the favorite. */
			isFavorite?: boolean | null;
			/** When the template was last used. */
			lastUsedAt?: string | null;
			/** Reference to the Location resource. */
			location?: {
				/** Podium unique identifier for the referenced resource. */
				uid?: string | null;
			} | null;
			/** Flag that indicates if template can be deleted or not. */
			nonDeletable?: boolean | null;
			/** Reference to the Organization resource. */
			organization?: {
				/** Podium unique identifier for the referenced resource. */
				uid?: string | null;
			} | null;
			/** The subject of the template. */
			subject?: string | null;
			templateItems?: Array<{
				/** Podium unique identifier for The unique identifier for the application of the template item.. */
				applicationUid?: string | null;
				/** The application URL of the template item. */
				applicationUrl?: string | null;
				/** The application content-type of the template item. */
				attachmentContentType?: string | null;
				/** The attachment URL of the template item. */
				attachmentUrl?: string | null;
				/** The body of the template item. */
				body?: string | null;
				/** The data of the template item. */
				data?: string | null;
				/** The icon URL of the template item. */
				iconUrl?: string | null;
				keys?: Array<{
					/** The name of the key. */
					name?: string | null;
					/** Flag to indicate if key is required or not. */
					required?: boolean | null;
				}> | null;
				/** The subtitle of the template item. */
				subtitle?: string | null;
				/** The title of the template item. */
				title?: string | null;
				/** The type of the template item. */
				type?: string | null;
				/** Podium unique identifier for The unique identifier of the template Item.. */
				uid?: string | null;
			}> | null;
			/** The title of the template. */
			text?: string | null;
			/** The title of the template */
			title?: string | null;
			/** The type of the template */
			type?: string | null;
			/** Podium unique identifier for The unique identifier of the template.. */
			uid?: string | null;
			/** The date/time the template was last updated. */
			updatedAt?: string | null;
			/** Reference to the User resource. */
			user?: {
				/** Podium unique identifier for the referenced resource. */
				uid?: string | null;
			} | null;
			/** The template variables. */
			variables?: Array<string> | null;
		}> | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			nextCursor?: string | null;
			previousCursor?: string | null;
			version?: string | null;
		} | null;
	};
	'templates.update': {
		/** Templates save you time and promote consistency in communication with your customers. Instead of typing out a new message each time you try to schedule an appointment or answer a question about billing, simply use a template. */
		data?: {
			/** The access level of the template. If `locationUid` is filled, this property will be `LOCATION`. */
			accessLevel?: string | null;
			/** URL of template attachment. */
			attachmentUrl?: string | null;
			/** When the template was created. */
			createdAt?: string | null;
			/** When the template was deleted. */
			deletedAt?: string | null;
			/** Flag that indicates if this template is the favorite. */
			isFavorite?: boolean | null;
			/** When the template was last used. */
			lastUsedAt?: string | null;
			/** Reference to the Location resource. */
			location?: {
				/** Podium unique identifier for the referenced resource. */
				uid?: string | null;
			} | null;
			/** Flag that indicates if template can be deleted or not. */
			nonDeletable?: boolean | null;
			/** Reference to the Organization resource. */
			organization?: {
				/** Podium unique identifier for the referenced resource. */
				uid?: string | null;
			} | null;
			/** The subject of the template. */
			subject?: string | null;
			templateItems?: Array<{
				/** Podium unique identifier for The unique identifier for the application of the template item.. */
				applicationUid?: string | null;
				/** The application URL of the template item. */
				applicationUrl?: string | null;
				/** The application content-type of the template item. */
				attachmentContentType?: string | null;
				/** The attachment URL of the template item. */
				attachmentUrl?: string | null;
				/** The body of the template item. */
				body?: string | null;
				/** The data of the template item. */
				data?: string | null;
				/** The icon URL of the template item. */
				iconUrl?: string | null;
				keys?: Array<{
					/** The name of the key. */
					name?: string | null;
					/** Flag to indicate if key is required or not. */
					required?: boolean | null;
				}> | null;
				/** The subtitle of the template item. */
				subtitle?: string | null;
				/** The title of the template item. */
				title?: string | null;
				/** The type of the template item. */
				type?: string | null;
				/** Podium unique identifier for The unique identifier of the template Item.. */
				uid?: string | null;
			}> | null;
			/** The title of the template. */
			text?: string | null;
			/** The title of the template */
			title?: string | null;
			/** The type of the template */
			type?: string | null;
			/** Podium unique identifier for The unique identifier of the template.. */
			uid?: string | null;
			/** The date/time the template was last updated. */
			updatedAt?: string | null;
			/** Reference to the User resource. */
			user?: {
				/** Podium unique identifier for the referenced resource. */
				uid?: string | null;
			} | null;
			/** The template variables. */
			variables?: Array<string> | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'users.get': {
		data?: {
			/** Weather the current user is archived. */
			archived?: boolean | null;
			/** When the user was created. */
			createdAt?: string | null;
			/** The email of the current user. */
			email?: string | null;
			/** The first name of the current user. */
			firstName?: string | null;
			/** The last name of the current user. */
			lastName?: string | null;
			locations?: Array<{
				/** Podium unique identifier for location. */
				uid?: string | null;
			} | null> | null;
			/** The phone number of the user. */
			phone?: string | null;
			/** The current positon of the user in the company. */
			role?: string | null;
			/** Podium unique identifier for user. */
			uid?: string | null;
			/** When the user was updated. */
			updatedAt?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'users.list': {
		data?: Array<{
			/** Weather the current user is archived. */
			archived?: boolean | null;
			/** When the user was created. */
			createdAt?: string | null;
			/** The email of the current user. */
			email?: string | null;
			/** The first name of the current user. */
			firstName?: string | null;
			/** The last name of the current user. */
			lastName?: string | null;
			locations?: Array<{
				/** Podium unique identifier for location. */
				uid?: string | null;
			} | null> | null;
			/** The phone number of the user. */
			phone?: string | null;
			/** The current positon of the user in the company. */
			role?: string | null;
			/** Podium unique identifier for user. */
			uid?: string | null;
			/** When the user was updated. */
			updatedAt?: string | null;
		}> | null;
		/** Additional response data. */
		metadata?: {
			nextCursor?: string | null;
			previousCursor?: string | null;
			/** Total number of items available. */
			totalItems?: number | null;
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'webhooks.delete': {
		/** A webhook. */
		data?: {
			/** When the webhook was created. */
			createdAt?: string | null;
			/** Whether the webhook is disabled or not. */
			disabled?: boolean | null;
			eventTypes?: Array<string> | null;
			/** Podium unique identifier for location. */
			locationUid?: string | null;
			/** Podium unique identifier for location. */
			organizationUid?: string | null;
			/** Secret used to sign webhook events. */
			secret?: string | null;
			/** Podium unique identifier for webhook. */
			uid?: string | null;
			/** When the webhook was last updated. */
			updatedAt?: string | null;
			/** URL that webhook events will be sent to. */
			url?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'webhooks.get': {
		/** A webhook. */
		data?: {
			/** When the webhook was created. */
			createdAt?: string | null;
			/** Whether the webhook is disabled or not. */
			disabled?: boolean | null;
			eventTypes?: Array<string> | null;
			/** Podium unique identifier for location. */
			locationUid?: string | null;
			/** Podium unique identifier for location. */
			organizationUid?: string | null;
			/** Secret used to sign webhook events. */
			secret?: string | null;
			/** Podium unique identifier for webhook. */
			uid?: string | null;
			/** When the webhook was last updated. */
			updatedAt?: string | null;
			/** URL that webhook events will be sent to. */
			url?: string | null;
		} | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			version?: string | null;
		} | null;
	};
	'webhooks.list': {
		data?: Array<{
			/** When the webhook was created. */
			createdAt?: string | null;
			/** Whether the webhook is disabled or not. */
			disabled?: boolean | null;
			eventTypes?: Array<string> | null;
			/** Podium unique identifier for location. */
			locationUid?: string | null;
			/** Podium unique identifier for location. */
			organizationUid?: string | null;
			/** Secret used to sign webhook events. */
			secret?: string | null;
			/** Podium unique identifier for webhook. */
			uid?: string | null;
			/** When the webhook was last updated. */
			updatedAt?: string | null;
			/** URL that webhook events will be sent to. */
			url?: string | null;
		}> | null;
		/** Additional response data. */
		metadata?: {
			/** The resource URL. */
			url?: string | null;
			nextCursor?: string | null;
			previousCursor?: string | null;
			version?: string | null;
		} | null;
	};
};
