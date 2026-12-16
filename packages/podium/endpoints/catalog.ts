// Generated with endpoints/operation-types.ts from Podium's OpenAPI spec:
// one entry per operation in podium-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { podiumSchemaEntry } from './openapi-schema';
import { createPodiumOperation as op } from './operations';

export const podiumEndpointsNested = {
	appointments: {
		create: op('appointments.create'),
		get: op('appointments.get'),
		list: op('appointments.list'),
	},
	calls: {
		get: op('calls.get'),
		list: op('calls.list'),
	},
	campaignInteractions: {
		list: op('campaignInteractions.list'),
	},
	campaignMessages: {
		create: op('campaignMessages.create'),
	},
	campaigns: {
		create: op('campaigns.create'),
		delete: op('campaigns.delete'),
		get: op('campaigns.get'),
		list: op('campaigns.list'),
		update: op('campaigns.update'),
	},
	contactAttributeValues: {
		create: op('contactAttributeValues.create'),
		delete: op('contactAttributeValues.delete'),
		update: op('contactAttributeValues.update'),
	},
	contactAttributes: {
		create: op('contactAttributes.create'),
		delete: op('contactAttributes.delete'),
		get: op('contactAttributes.get'),
		list: op('contactAttributes.list'),
		update: op('contactAttributes.update'),
	},
	contactPhotos: {
		create: op('contactPhotos.create'),
	},
	contactTagAssignments: {
		add: op('contactTagAssignments.add'),
		remove: op('contactTagAssignments.remove'),
	},
	contactTags: {
		create: op('contactTags.create'),
		get: op('contactTags.get'),
		list: op('contactTags.list'),
		update: op('contactTags.update'),
	},
	contacts: {
		create: op('contacts.create'),
		delete: op('contacts.delete'),
		get: op('contacts.get'),
		list: op('contacts.list'),
		optInTransactional: op('contacts.optInTransactional'),
		optOut: op('contacts.optOut'),
		optOutTransactional: op('contacts.optOutTransactional'),
		update: op('contacts.update'),
	},
	conversationAssignees: {
		get: op('conversationAssignees.get'),
		update: op('conversationAssignees.update'),
	},
	conversationLeadIds: {
		get: op('conversationLeadIds.get'),
	},
	conversationNotes: {
		create: op('conversationNotes.create'),
	},
	conversations: {
		get: op('conversations.get'),
		list: op('conversations.list'),
		update: op('conversations.update'),
	},
	feedback: {
		list: op('feedback.list'),
	},
	invoices: {
		cancel: op('invoices.cancel'),
		charge: op('invoices.charge'),
		create: op('invoices.create'),
		get: op('invoices.get'),
		list: op('invoices.list'),
		markAsPaid: op('invoices.markAsPaid'),
		refund: op('invoices.refund'),
	},
	leadWritebacks: {
		create: op('leadWritebacks.create'),
	},
	locations: {
		get: op('locations.get'),
		list: op('locations.list'),
		update: op('locations.update'),
	},
	messages: {
		get: op('messages.get'),
		importMessage: op('messages.importMessage'),
		list: op('messages.list'),
		send: op('messages.send'),
		sendWithAttachment: op('messages.sendWithAttachment'),
	},
	organizations: {
		get: op('organizations.get'),
	},
	paymentAccounts: {
		list: op('paymentAccounts.list'),
	},
	payments: {
		get: op('payments.get'),
	},
	productImages: {
		delete: op('productImages.delete'),
		upload: op('productImages.upload'),
	},
	products: {
		get: op('products.get'),
		list: op('products.list'),
	},
	readers: {
		get: op('readers.get'),
	},
	refunds: {
		create: op('refunds.create'),
		get: op('refunds.get'),
	},
	reviewAttributions: {
		create: op('reviewAttributions.create'),
		delete: op('reviewAttributions.delete'),
	},
	reviewInvites: {
		create: op('reviewInvites.create'),
		get: op('reviewInvites.get'),
		list: op('reviewInvites.list'),
	},
	reviewResponses: {
		create: op('reviewResponses.create'),
		list: op('reviewResponses.list'),
		update: op('reviewResponses.update'),
	},
	reviewSiteSummaries: {
		list: op('reviewSiteSummaries.list'),
	},
	reviewSummaries: {
		list: op('reviewSummaries.list'),
	},
	reviews: {
		get: op('reviews.get'),
		list: op('reviews.list'),
	},
	templates: {
		create: op('templates.create'),
		delete: op('templates.delete'),
		list: op('templates.list'),
		update: op('templates.update'),
	},
	users: {
		get: op('users.get'),
		list: op('users.list'),
	},
	webhooks: {
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
	},
} as const;

export const podiumEndpointSchemas = {
	'appointments.create': podiumSchemaEntry('appointments.create'),
	'appointments.get': podiumSchemaEntry('appointments.get'),
	'appointments.list': podiumSchemaEntry('appointments.list'),
	'calls.get': podiumSchemaEntry('calls.get'),
	'calls.list': podiumSchemaEntry('calls.list'),
	'campaignInteractions.list': podiumSchemaEntry('campaignInteractions.list'),
	'campaignMessages.create': podiumSchemaEntry('campaignMessages.create'),
	'campaigns.create': podiumSchemaEntry('campaigns.create'),
	'campaigns.delete': podiumSchemaEntry('campaigns.delete'),
	'campaigns.get': podiumSchemaEntry('campaigns.get'),
	'campaigns.list': podiumSchemaEntry('campaigns.list'),
	'campaigns.update': podiumSchemaEntry('campaigns.update'),
	'contactAttributeValues.create': podiumSchemaEntry(
		'contactAttributeValues.create',
	),
	'contactAttributeValues.delete': podiumSchemaEntry(
		'contactAttributeValues.delete',
	),
	'contactAttributeValues.update': podiumSchemaEntry(
		'contactAttributeValues.update',
	),
	'contactAttributes.create': podiumSchemaEntry('contactAttributes.create'),
	'contactAttributes.delete': podiumSchemaEntry('contactAttributes.delete'),
	'contactAttributes.get': podiumSchemaEntry('contactAttributes.get'),
	'contactAttributes.list': podiumSchemaEntry('contactAttributes.list'),
	'contactAttributes.update': podiumSchemaEntry('contactAttributes.update'),
	'contactPhotos.create': podiumSchemaEntry('contactPhotos.create'),
	'contactTagAssignments.add': podiumSchemaEntry('contactTagAssignments.add'),
	'contactTagAssignments.remove': podiumSchemaEntry(
		'contactTagAssignments.remove',
	),
	'contactTags.create': podiumSchemaEntry('contactTags.create'),
	'contactTags.get': podiumSchemaEntry('contactTags.get'),
	'contactTags.list': podiumSchemaEntry('contactTags.list'),
	'contactTags.update': podiumSchemaEntry('contactTags.update'),
	'contacts.create': podiumSchemaEntry('contacts.create'),
	'contacts.delete': podiumSchemaEntry('contacts.delete'),
	'contacts.get': podiumSchemaEntry('contacts.get'),
	'contacts.list': podiumSchemaEntry('contacts.list'),
	'contacts.optInTransactional': podiumSchemaEntry(
		'contacts.optInTransactional',
	),
	'contacts.optOut': podiumSchemaEntry('contacts.optOut'),
	'contacts.optOutTransactional': podiumSchemaEntry(
		'contacts.optOutTransactional',
	),
	'contacts.update': podiumSchemaEntry('contacts.update'),
	'conversationAssignees.get': podiumSchemaEntry('conversationAssignees.get'),
	'conversationAssignees.update': podiumSchemaEntry(
		'conversationAssignees.update',
	),
	'conversationLeadIds.get': podiumSchemaEntry('conversationLeadIds.get'),
	'conversationNotes.create': podiumSchemaEntry('conversationNotes.create'),
	'conversations.get': podiumSchemaEntry('conversations.get'),
	'conversations.list': podiumSchemaEntry('conversations.list'),
	'conversations.update': podiumSchemaEntry('conversations.update'),
	'feedback.list': podiumSchemaEntry('feedback.list'),
	'invoices.cancel': podiumSchemaEntry('invoices.cancel'),
	'invoices.charge': podiumSchemaEntry('invoices.charge'),
	'invoices.create': podiumSchemaEntry('invoices.create'),
	'invoices.get': podiumSchemaEntry('invoices.get'),
	'invoices.list': podiumSchemaEntry('invoices.list'),
	'invoices.markAsPaid': podiumSchemaEntry('invoices.markAsPaid'),
	'invoices.refund': podiumSchemaEntry('invoices.refund'),
	'leadWritebacks.create': podiumSchemaEntry('leadWritebacks.create'),
	'locations.get': podiumSchemaEntry('locations.get'),
	'locations.list': podiumSchemaEntry('locations.list'),
	'locations.update': podiumSchemaEntry('locations.update'),
	'messages.get': podiumSchemaEntry('messages.get'),
	'messages.importMessage': podiumSchemaEntry('messages.importMessage'),
	'messages.list': podiumSchemaEntry('messages.list'),
	'messages.send': podiumSchemaEntry('messages.send'),
	'messages.sendWithAttachment': podiumSchemaEntry(
		'messages.sendWithAttachment',
	),
	'organizations.get': podiumSchemaEntry('organizations.get'),
	'paymentAccounts.list': podiumSchemaEntry('paymentAccounts.list'),
	'payments.get': podiumSchemaEntry('payments.get'),
	'productImages.delete': podiumSchemaEntry('productImages.delete'),
	'productImages.upload': podiumSchemaEntry('productImages.upload'),
	'products.get': podiumSchemaEntry('products.get'),
	'products.list': podiumSchemaEntry('products.list'),
	'readers.get': podiumSchemaEntry('readers.get'),
	'refunds.create': podiumSchemaEntry('refunds.create'),
	'refunds.get': podiumSchemaEntry('refunds.get'),
	'reviewAttributions.create': podiumSchemaEntry('reviewAttributions.create'),
	'reviewAttributions.delete': podiumSchemaEntry('reviewAttributions.delete'),
	'reviewInvites.create': podiumSchemaEntry('reviewInvites.create'),
	'reviewInvites.get': podiumSchemaEntry('reviewInvites.get'),
	'reviewInvites.list': podiumSchemaEntry('reviewInvites.list'),
	'reviewResponses.create': podiumSchemaEntry('reviewResponses.create'),
	'reviewResponses.list': podiumSchemaEntry('reviewResponses.list'),
	'reviewResponses.update': podiumSchemaEntry('reviewResponses.update'),
	'reviewSiteSummaries.list': podiumSchemaEntry('reviewSiteSummaries.list'),
	'reviewSummaries.list': podiumSchemaEntry('reviewSummaries.list'),
	'reviews.get': podiumSchemaEntry('reviews.get'),
	'reviews.list': podiumSchemaEntry('reviews.list'),
	'templates.create': podiumSchemaEntry('templates.create'),
	'templates.delete': podiumSchemaEntry('templates.delete'),
	'templates.list': podiumSchemaEntry('templates.list'),
	'templates.update': podiumSchemaEntry('templates.update'),
	'users.get': podiumSchemaEntry('users.get'),
	'users.list': podiumSchemaEntry('users.list'),
	'webhooks.delete': podiumSchemaEntry('webhooks.delete'),
	'webhooks.get': podiumSchemaEntry('webhooks.get'),
	'webhooks.list': podiumSchemaEntry('webhooks.list'),
} satisfies RequiredPluginEndpointSchemas<typeof podiumEndpointsNested>;

export const podiumEndpointMeta = {
	'appointments.create': {
		riskLevel: 'destructive',
		description: 'Create an appointment. Required scope: `write_appointments`.',
	},
	'appointments.get': {
		riskLevel: 'read',
		description:
			'Gets an appointment by UID. Required scope: `read_appointments`.',
	},
	'appointments.list': {
		riskLevel: 'read',
		description:
			'List appointments for the locations the token can access, oldest change first. `since` is an inclusive (`>=`) filter on `updatedAt`, the time the appointment record last changed. `order` sorts by `updatedAt` and defaults to `asc`. A `cursor` carries the `since`, `order` and `locationUid` of the listing it came from, so send it alone; any of those sent alongside it are ignored. Follow `nextCursor` until it is `null` before advancing `since`: `since` is inclusive and `updatedAt` values are not unique, so moving the watermark mid-traversal skips records sharing the boundary timestamp. Required scope: `read_appointments`.',
	},
	'calls.get': {
		riskLevel: 'read',
		description: 'Gets a call by UID. Required scope: `read_phones`.',
	},
	'calls.list': {
		riskLevel: 'read',
		description:
			"List Podium Phones calls for the locations the token can access, oldest change first. Calls synced from third-party call-tracking integrations are not listed. `since` is an inclusive (`>=`) filter on `updatedAt`, the time the call record last changed. `order` sorts by `updatedAt` and defaults to `asc`. A `cursor` carries the `since`, `order` and `locationUid` of the listing it came from, so send it alone; any of those sent alongside it are ignored. Follow `nextCursor` until it is `null` before advancing `since`: `since` is inclusive and `updatedAt` values are not unique, so moving the watermark mid-traversal skips records sharing the boundary timestamp. A call whose record cannot be represented is omitted from its page, so a page can hold fewer items than `limit` while `nextCursor` is still set; keep following it. `uid` is the same identifier `GET /v4/calls/{uid}` and the `call.*` webhooks use. `locationPhoneNumber` and `customerPhoneNumber` are returned here but are `null` in webhook deliveries. `startedAt`, `endedAt`, `isPrivate` and `conversationUid` are always `null` on this endpoint: the CRM call record it reads has no end time, privacy flag or conversation, and records a call when it finished rather than when it started. `GET /v4/calls/{uid}` returns all four. Check `isPrivate` there before storing a listed call's `customerPhoneNumber`. Required scope: `read_phones`.",
	},
	'campaignInteractions.list': {
		riskLevel: 'read',
		description:
			'List the campaign interactions that the caller has access to. If the `cursor` parameter is used then all other parameters will be ignored. This is to avoid confusion if passing both a `cursor` and other parameters which would change what data is being returned. Interactions can be filtered by type, uid of the associated resource, or timestamp. Required scope: `read_campaigns`.',
	},
	'campaignMessages.create': {
		riskLevel: 'destructive',
		description:
			'Send a message through a campaign. Required scope: `write_campaign_messages`.',
	},
	'campaigns.create': {
		riskLevel: 'destructive',
		description: 'Create a campaign. Required scope: `write_campaigns`.',
	},
	'campaigns.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an existing campaign. Required scope: `write_campaigns`.',
	},
	'campaigns.get': {
		riskLevel: 'read',
		description:
			'Get a single campaign for the given uid. Required scope: `read_campaigns`.',
	},
	'campaigns.list': {
		riskLevel: 'read',
		description:
			'List of all the campaigns that the caller has access to. The campaigns are sorted by the `updatedAt` date, in descending order Campaigns can be filtered by their status using the `status` query parameter Required scope: `read_campaigns`.',
	},
	'campaigns.update': {
		riskLevel: 'destructive',
		description: 'update a campaign. Required scope: `write_campaigns`.',
	},
	'contactAttributeValues.create': {
		riskLevel: 'write',
		description:
			'Add an existing attribute to an existing contact. Required scope: `write_contacts`.',
	},
	'contactAttributeValues.delete': {
		riskLevel: 'destructive',
		description:
			'Remove an attribute from a contact. Required scope: `write_contacts`.',
	},
	'contactAttributeValues.update': {
		riskLevel: 'write',
		description:
			'Update the value of an existing attribute inside an existing contact. Required scope: `write_contacts`.',
	},
	'contactAttributes.create': {
		riskLevel: 'write',
		description:
			'Create an application or organization level attribute to be used on contacts. Required scope: `write_contacts`.',
	},
	'contactAttributes.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a contact attribute with its uid. Required scope: `write_contacts`.',
	},
	'contactAttributes.get': {
		riskLevel: 'read',
		description:
			'Gets an application or organization level attribute by its uid, to be used on contacts. Required scope: `read_contacts`.',
	},
	'contactAttributes.list': {
		riskLevel: 'read',
		description:
			'List contact attributes that are tied to the ownerResource on the token. Required scope: `read_contacts`.',
	},
	'contactAttributes.update': {
		riskLevel: 'write',
		description:
			'Update an application or organization level attribute to be used on contacts. Required scope: `write_contacts`.',
	},
	'contactPhotos.create': {
		riskLevel: 'write',
		description:
			"Add a photo to a MedSpa contact's Photos tab. The photo is recorded as uploaded by the user who authorized the application, who must be allowed to edit client files. Photos cannot be read, listed or deleted through the API. The contact is addressed by its `uid`, which `GET /v4/contacts/{identifier}` returns. A phone number or email is not accepted here. A contact outside the organization is refused with `403`. Send a JPEG, PNG, GIF or WebP image. The whole request must be under 30 MB. The response is `202`: the photo is stored, and it appears on the Photos tab once processing finishes, usually within a few seconds. This endpoint is only available to approved applications. Required scope: `write_contact_photos`.",
	},
	'contactTagAssignments.add': {
		riskLevel: 'write',
		description:
			'Add an existing tag to an existing contact. Required scope: `write_contacts`.',
	},
	'contactTagAssignments.remove': {
		riskLevel: 'destructive',
		description:
			'Remove an existing tag from an existing contact. Required scope: `write_contacts`.',
	},
	'contactTags.create': {
		riskLevel: 'write',
		description:
			'Create an organization level tag for a contact. Required scope: `write_contacts`.',
	},
	'contactTags.get': {
		riskLevel: 'read',
		description:
			'Get a organization level tag given the provided uid. Required scope: `read_contacts`.',
	},
	'contactTags.list': {
		riskLevel: 'read',
		description:
			'List all tags for the organization. Required scope: `read_contacts`.',
	},
	'contactTags.update': {
		riskLevel: 'write',
		description:
			'Update an organization level tag to be used on contacts. Required scope: `write_contacts`.',
	},
	'contacts.create': {
		riskLevel: 'write',
		description:
			'Create a contact. If a contact with the same phone number, email, or conversation uid is found it will update the contact. Required scope: `write_contacts`.',
	},
	'contacts.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a contact with a conversation uid, email, or phone number. Required scope: `write_contacts`.',
	},
	'contacts.get': {
		riskLevel: 'read',
		description:
			'Get a contact with a conversation uid, email, or phone number. Required scope: `read_contacts`.',
	},
	'contacts.list': {
		riskLevel: 'read',
		description: 'List all contacts. Required scope: `read_contacts`.',
	},
	'contacts.optInTransactional': {
		riskLevel: 'destructive',
		description:
			'Opt a contact back in to receiving transactional messages, reversing a previous transactional opt out. This is separate from campaign (marketing) consent. Note: this endpoint requires your application to be whitelisted. Please contact our support team to get your application whitelisted. Required scope: write_contacts.',
	},
	'contacts.optOut': {
		riskLevel: 'destructive',
		description:
			'Opt out a contact from receiving campaign messages. Note: this endpoint requires your application to be whitelisted. Please contact our support team to get your application whitelisted. Required scope: write_contacts.',
	},
	'contacts.optOutTransactional': {
		riskLevel: 'destructive',
		description:
			'Opt a contact out of receiving transactional messages, the same state a contact reaches by replying STOP. This is separate from campaign (marketing) consent. Opting out a contact who is already opted out succeeds and changes nothing. Note: this endpoint requires your application to be whitelisted. Please contact our support team to get your application whitelisted. Required scope: write_contacts.',
	},
	'contacts.update': {
		riskLevel: 'write',
		description:
			'Update a contact with using a conversation uid, email, or phone number as an identifier. Required scope: `write_contacts`.',
	},
	'conversationAssignees.get': {
		riskLevel: 'read',
		description: 'Get conversation assignees. Required scope: `read_messages`.',
	},
	'conversationAssignees.update': {
		riskLevel: 'destructive',
		description:
			'Update a conversation assignee. Required scope: `write_messages`.',
	},
	'conversationLeadIds.get': {
		riskLevel: 'read',
		description:
			'Gets a conversation lead ID. Required scope: `read_messages`.',
	},
	'conversationNotes.create': {
		riskLevel: 'write',
		description:
			'Creates a note for the given conversation. Required scope: `write_messages`.',
	},
	'conversations.get': {
		riskLevel: 'read',
		description:
			'Gets a conversation that has previously been created. Required scope: `read_messages`.',
	},
	'conversations.list': {
		riskLevel: 'read',
		description:
			"List all conversations. If the `cursor` parameter is used then all other parameters will be ignored. This is to avoid confusion if passing both a `cursor` and other parameters which would change what data is being returned. `since` is an inclusive (`>=`) filter on last activity, and matches the `lastItemAt` field in the response -- not `updatedAt`, which is the record's own timestamp and moves independently. When polling, overlap your `since` value with the previous poll and de-duplicate by `uid`. Both parameters are optional. Sending neither returns exactly what this endpoint has always returned, including both open and closed conversations. Required scope: `read_messages`.",
	},
	'conversations.update': {
		riskLevel: 'write',
		description: 'Update a conversation. Required scope: `write_messages`.',
	},
	'feedback.list': {
		riskLevel: 'read',
		description:
			'List of all the feedback surveys that the caller has access to. The surveys are sorted by `createdAt` date, with the most recent appearing first. If the `cursor` parameter is used then all other parameters will be ignored. This is to avoid confusion if passing both a `cursor` and other parameters which would change what data is being returned. Required scope: `read_feedback`.',
	},
	'invoices.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancels an invoice. The seller cannot collect payments for the canceled invoice. Required scope: `write_payments`.',
	},
	'invoices.charge': {
		riskLevel: 'destructive',
		description:
			'Charges an existing invoice using keyed-in payment details from a Stripe payment method ID. Required scope: `write_payments`.',
	},
	'invoices.create': {
		riskLevel: 'destructive',
		description:
			"Creates an invoice which is either a `card_present` or a `card_not_present` invoice. Providing the `reader_uid` property will create a `card_present` invoice, but if no `reader_uid` is provided a `card_not_present` invoice will be created. ### Card Present Invoice A card-present-invoice is used to process an invoice through a card reader. After the invoice is created, there is a callback to the card reader to complete the transaction. If no `accountUid` is given, the card reader's default account is used. ### Card Not Present Invoice A card-not-present-invoice is used to process an invoice asynchronously. After the invoice is created, a payment link is sent to the customer from the merchants Podium account. The customer can click on the link to complete the transaction. If no `accountUid` is given, the most recently created account is used. Required scope: `write_payments`.",
	},
	'invoices.get': {
		riskLevel: 'read',
		description:
			'Gets an invoice that has previously been created. Required scope: `read_payments`.',
	},
	'invoices.list': {
		riskLevel: 'read',
		description:
			'List of all invoices that match the query parameters. Required scope: `read_payments`.',
	},
	'invoices.markAsPaid': {
		riskLevel: 'destructive',
		description:
			"Marks an invoice as paid when the customer paid it outside Podium, for example by bank transfer recorded in an accounting system. Records one offline payment for the invoice's outstanding balance, not its total, so an invoice that already took a partial payment is not overpaid. There is deliberately no amount parameter. Calling it again on an invoice that is already paid changes nothing and returns the invoice, so a retry is safe. A canceled or refunded invoice cannot be marked paid. Note: This route requires that your application gets allow-listed. See: `KumeteWeb.Plugs.RateLimitV4` for reference. If you need to add a new application to the allow-list, please contact the team responsible for Kumete [marketplace-team]. Required scope: `write_payments`.",
	},
	'invoices.refund': {
		riskLevel: 'destructive',
		description:
			"Refunds an invoice. The invoice must currently have a `status` of `paid`.If an invoice has a `status` of `created` it cannot be refunded, but can be canceled. An invoice can have multiple refunds. The total refunded amount cannot exceed the invoice's `amount`. Required scope: `write_payments`.",
	},
	'leadWritebacks.create': {
		riskLevel: 'destructive',
		description:
			'Writeback lead to the connected CRM. Required scope: `write_writebacks`.',
	},
	'locations.get': {
		riskLevel: 'read',
		description:
			'Gets a single location by its uid. Required scope: `read_locations`.',
	},
	'locations.list': {
		riskLevel: 'read',
		description:
			'List of all the locations that the caller has access to. If the `cursor` parameter is used then all other parameters will be ignored. This is to avoid confusion if passing both a `cursor` and other parameters which would change what data is being returned. The `cursor` keeps the filters of the request that returned it, so every page of a `createdAfter`, `createdBefore` or `updatedAfter` query stays filtered. Required scope: `read_locations`.',
	},
	'locations.update': {
		riskLevel: 'destructive',
		description:
			"Update a single location by its uid. Required scope: `write_locations`. Be aware: The `addressDetails` property follows the ISO convention. You might see errors if trying to update a location's address with an invalid address.",
	},
	'messages.get': {
		riskLevel: 'read',
		description:
			'Retrieve a message from a conversation. Required scope: `read_messages`.',
	},
	'messages.importMessage': {
		riskLevel: 'destructive',
		description:
			"Import a message from a different system. NOTE: This does not send a message to number, just imports it into a conversation on Podium's system. Required scope: `write_messages`.",
	},
	'messages.list': {
		riskLevel: 'read',
		description:
			'Retrieve limited number of messages from a conversation. `since` and `order` are optional; sending neither returns exactly what this endpoint has always returned. If the `cursor` parameter is used then all other parameters will be ignored. The cursor carries the `since` and `order` of the traversal it came from, so a page walk stays on the same filtered, ordered listing. Required scope: `read_messages`.',
	},
	'messages.send': {
		riskLevel: 'destructive',
		description:
			'Send a message. A message can only be sent on behalf of a user if they have the necessary permissions to send messages in: conversations assigned to them, conversations assigned to others, and unassigned conversations. Required scope: `write_messages`.',
	},
	'messages.sendWithAttachment': {
		riskLevel: 'destructive',
		description:
			'Send a message with an attachment. A message can only be sent on behalf of a user if they have the necessary permissions to send messages in: conversations assigned to them, conversations assigned to others, and unassigned conversations. Required scope: `write_messages`.',
	},
	'organizations.get': {
		riskLevel: 'read',
		description:
			'Gets a single organization by its uid. Required scope: `read_organizations`.',
	},
	'paymentAccounts.list': {
		riskLevel: 'read',
		description:
			'Lists the Payments accounts for the locations the caller has access to. Use the `uid` of an account to identify which Payments account an invoice was paid into. If the `locationUid` parameter is not used then the data will be based on all locations that the caller has access to. Note: This route requires that your application gets allow-listed. See: `KumeteWeb.Plugs.RateLimitV4` for reference. If you need to add a new application to the allow-list, please contact the team responsible for Kumete [marketplace-team]. Required scope: `read_payments`.',
	},
	'payments.get': {
		riskLevel: 'read',
		description:
			'Gets a single payment by its uid. Required scope: `read_payments`.',
	},
	'productImages.delete': {
		riskLevel: 'destructive',
		description:
			'Delete images from a product.Required scope: `write_products`.',
	},
	'productImages.upload': {
		riskLevel: 'write',
		description:
			'This endpoint allow developers to upload images to a productRequired scope: `write_products`.',
	},
	'products.get': {
		riskLevel: 'read',
		description: 'Get a product.Required scope: `read_products`.',
	},
	'products.list': {
		riskLevel: 'read',
		description:
			'List of all the products that the caller has access to.Required scope: `read_products`.',
	},
	'readers.get': {
		riskLevel: 'read',
		description:
			'Gets a single card reader by its uid. Required scope: `read_payments`.',
	},
	'refunds.create': {
		riskLevel: 'destructive',
		description:
			"Creates a refund. (see note) Use with caution. This action creates an Unlinked Refund that is not associated with an Podium Invoice or Payment. This current implementation *only works* with a Podium Payment Card Reader, reading the customer's credit card data before debiting the refunded amount. Balance requirements. This action requires that your account have on hand an amount equal to or greater than the amount of the refund. The amount for this refund will be deducted from the amount still to pay out from the account. If the account does not have sufficient funds, the refund will fail. Upcoming change: When this resource supports refunding a Podium Invoice, `/invoices/uid/refund` is planned to be deprecated. Required scope: `write_payments`.",
	},
	'refunds.get': {
		riskLevel: 'read',
		description:
			'Gets a refund that has previously been created. Required scope: `read_payments`.',
	},
	'reviewAttributions.create': {
		riskLevel: 'destructive',
		description:
			'Attributes a user to a review. Required scope: `write_reviews`.',
	},
	'reviewAttributions.delete': {
		riskLevel: 'destructive',
		description:
			'Remove a user attribution from a review. Required scope: `write_reviews`.',
	},
	'reviewInvites.create': {
		riskLevel: 'destructive',
		description:
			'Create a review invite link. Required scope: `write_reviews`.',
	},
	'reviewInvites.get': {
		riskLevel: 'read',
		description:
			'Get a single review invite by its uid. Required scope: `read_reviews`.',
	},
	'reviewInvites.list': {
		riskLevel: 'read',
		description:
			'List of all the review invites that you have access to. The review invites are sorted by `createdAt` date, with the most recent appearing first. If the `cursor` parameter is used then all other parameters will be ignored. This is to avoid confusion if passing both a `cursor` and other parameters which would change what data is being returned. Required scope: `read_reviews`.',
	},
	'reviewResponses.create': {
		riskLevel: 'destructive',
		description:
			'Create a response for a given review. Required scope: `write_reviews`.',
	},
	'reviewResponses.list': {
		riskLevel: 'read',
		description:
			'List the responses of a given review. Required scope: `read_reviews`.',
	},
	'reviewResponses.update': {
		riskLevel: 'destructive',
		description: 'Update a review response. Required scope: `write_reviews`.',
	},
	'reviewSiteSummaries.list': {
		riskLevel: 'read',
		description:
			"Returns a summary of reviews grouped by the site they are from. NOTE: Our docs provider has a bug that doesn't show the correct usage of the `locationUids` parameter.In order for the request to succeed, for each locationUid you are querying for add a `&locationUids[]` parameter to the url.For example: `https://api.podium.com/v4/reviews/sites/summary?locationUids[]=00000000-0000-0000-0000-000000000000&locationUids[]=00000000-0000-0000-0000-000000000001` If no `locationUids` parameter is used then the data will be based on all locations that the caller has access to. Required scope: `read_reviews`.",
	},
	'reviewSummaries.list': {
		riskLevel: 'read',
		description:
			'Returns a summary of reviews for each location. If the`locationUids` parameter is not used then the data will be based on all locations that the caller has access to. Required scope: `read_reviews`.',
	},
	'reviews.get': {
		riskLevel: 'read',
		description:
			'Gets a single review by its uid. Required scope: `read_reviews`.',
	},
	'reviews.list': {
		riskLevel: 'read',
		description:
			'List of all the reviews that you have access to. The reviews are sorted by `createdAt` date, with the most recent appearing first. If the `cursor` parameter is used then all other parameters will be ignored. This is to avoid confusion if passing both a `cursor` and other parameters which would change what data is being returned. Required scope: `read_reviews`.',
	},
	'templates.create': {
		riskLevel: 'write',
		description:
			'Create a message template. Required scope: `write_templates`.',
	},
	'templates.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a template by the given uid. Required scope: `write_templates`.',
	},
	'templates.list': {
		riskLevel: 'read',
		description: 'List all templates. Required scope: `read_templates`.',
	},
	'templates.update': {
		riskLevel: 'write',
		description:
			'update a message template. Required scope: `write_templates`.',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Gets a user. Required scope: `read_users`.',
	},
	'users.list': {
		riskLevel: 'read',
		description:
			'List of all the users that belong to any of the locations that the caller has access to. If the `cursor` parameter is used then all other parameters will be ignored. This is to avoid confusion if passing both a `cursor` and other parameters which would change what data is being returned. Required scope: `read_users`.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		description: 'Deletes an existing webhook. Required scope: none.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description: 'Get a webhook based on its uid. Required scope: none.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description:
			'List webhooks that are tied to user who has authorized the application. Required scope: none.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof podiumEndpointsNested>;
