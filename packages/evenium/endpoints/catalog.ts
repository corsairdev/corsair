// Generated with endpoints/operation-types.ts from Evenium's OpenAPI spec:
// one entry per operation in evenium-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { eveniumSchemaEntry } from './openapi-schema';
import { createEveniumOperation as op } from './operations';

export const eveniumEndpointsNested = {
	accommodations: {
		listByCustomId: op('accommodations.listByCustomId'),
		listForGuest: op('accommodations.listForGuest'),
	},
	contacts: {
		create: op('contacts.create'),
		delete: op('contacts.delete'),
		get: op('contacts.get'),
		getByCustomId: op('contacts.getByCustomId'),
		importMany: op('contacts.importMany'),
		list: op('contacts.list'),
		listEvents: op('contacts.listEvents'),
		listEventsByCustomId: op('contacts.listEventsByCustomId'),
		update: op('contacts.update'),
	},
	events: {
		create: op('events.create'),
		get: op('events.get'),
		list: op('events.list'),
	},
	guests: {
		create: op('guests.create'),
		get: op('guests.get'),
		getByCode: op('guests.getByCode'),
		getPostStatus: op('guests.getPostStatus'),
		getStatus: op('guests.getStatus'),
		importMany: op('guests.importMany'),
		list: op('guests.list'),
		update: op('guests.update'),
		updatePhoto: op('guests.updatePhoto'),
		updatePostStatus: op('guests.updatePostStatus'),
		updateStatus: op('guests.updateStatus'),
	},
	hotels: {
		list: op('hotels.list'),
	},
	sessionRegistrations: {
		list: op('sessionRegistrations.list'),
	},
	sessions: {
		get: op('sessions.get'),
	},
} as const;

export const eveniumEndpointSchemas = {
	'accommodations.listByCustomId': eveniumSchemaEntry(
		'accommodations.listByCustomId',
	),
	'accommodations.listForGuest': eveniumSchemaEntry(
		'accommodations.listForGuest',
	),
	'contacts.create': eveniumSchemaEntry('contacts.create'),
	'contacts.delete': eveniumSchemaEntry('contacts.delete'),
	'contacts.get': eveniumSchemaEntry('contacts.get'),
	'contacts.getByCustomId': eveniumSchemaEntry('contacts.getByCustomId'),
	'contacts.importMany': eveniumSchemaEntry('contacts.importMany'),
	'contacts.list': eveniumSchemaEntry('contacts.list'),
	'contacts.listEvents': eveniumSchemaEntry('contacts.listEvents'),
	'contacts.listEventsByCustomId': eveniumSchemaEntry(
		'contacts.listEventsByCustomId',
	),
	'contacts.update': eveniumSchemaEntry('contacts.update'),
	'events.create': eveniumSchemaEntry('events.create'),
	'events.get': eveniumSchemaEntry('events.get'),
	'events.list': eveniumSchemaEntry('events.list'),
	'guests.create': eveniumSchemaEntry('guests.create'),
	'guests.get': eveniumSchemaEntry('guests.get'),
	'guests.getByCode': eveniumSchemaEntry('guests.getByCode'),
	'guests.getPostStatus': eveniumSchemaEntry('guests.getPostStatus'),
	'guests.getStatus': eveniumSchemaEntry('guests.getStatus'),
	'guests.importMany': eveniumSchemaEntry('guests.importMany'),
	'guests.list': eveniumSchemaEntry('guests.list'),
	'guests.update': eveniumSchemaEntry('guests.update'),
	'guests.updatePhoto': eveniumSchemaEntry('guests.updatePhoto'),
	'guests.updatePostStatus': eveniumSchemaEntry('guests.updatePostStatus'),
	'guests.updateStatus': eveniumSchemaEntry('guests.updateStatus'),
	'hotels.list': eveniumSchemaEntry('hotels.list'),
	'sessionRegistrations.list': eveniumSchemaEntry('sessionRegistrations.list'),
	'sessions.get': eveniumSchemaEntry('sessions.get'),
} satisfies RequiredPluginEndpointSchemas<typeof eveniumEndpointsNested>;

export const eveniumEndpointMeta = {
	'accommodations.listByCustomId': {
		riskLevel: 'read',
		description: 'List an event guest’s accommodations by CRM custom ID.',
	},
	'accommodations.listForGuest': {
		riskLevel: 'read',
		description: 'List the accommodation bookings tied to an event guest.',
	},
	'contacts.create': {
		riskLevel: 'write',
		description: 'Create a contact in the organizer’s address book.',
	},
	'contacts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete the contact from the organizer’s address book.',
	},
	'contacts.get': {
		riskLevel: 'read',
		description:
			'Retrieve a contact by its Evenium ID or an ext:-prefixed CRM ID.',
	},
	'contacts.getByCustomId': {
		riskLevel: 'read',
		description: 'Retrieve one contact using its CRM custom ID.',
	},
	'contacts.importMany': {
		riskLevel: 'destructive',
		description:
			'Import contacts or update existing rows using the supplied external IDs.',
	},
	'contacts.list': {
		riskLevel: 'read',
		description:
			'List contacts. Page with firstResult and maxResults and use since for incremental synchronization.',
	},
	'contacts.listEvents': {
		riskLevel: 'read',
		description:
			'List events related to the contact, optionally within a date range.',
	},
	'contacts.listEventsByCustomId': {
		riskLevel: 'read',
		description: 'List events linked to a contact’s CRM custom ID.',
	},
	'contacts.update': {
		riskLevel: 'destructive',
		description: 'Change a contact’s details and supplied custom fields.',
	},
	'events.create': {
		riskLevel: 'destructive',
		description:
			'Create an event with its dates, venue, cloning selections and optional paid modules.',
	},
	'events.get': {
		riskLevel: 'read',
		description:
			'Retrieve the title, date range, state and custom fields of one event.',
	},
	'events.list': {
		riskLevel: 'read',
		description:
			'List organizer events, with date, title and state filters and offset pagination.',
	},
	'guests.create': {
		riskLevel: 'destructive',
		description: 'Invite an existing contact or add a new guest to the event.',
	},
	'guests.get': {
		riskLevel: 'read',
		description: 'Read a registered guest using the event ID and contact ID.',
	},
	'guests.getByCode': {
		riskLevel: 'read',
		description: 'Read a guest’s registration using the event’s guest code.',
	},
	'guests.getPostStatus': {
		riskLevel: 'read',
		description: 'Read whether the guest was present or a no-show.',
	},
	'guests.getStatus': {
		riskLevel: 'read',
		description: 'Read the guest’s current event registration status.',
	},
	'guests.importMany': {
		riskLevel: 'destructive',
		description:
			'Import guest records. MERGE updates matches and CREATE_ONLY keeps them unchanged.',
	},
	'guests.list': {
		riskLevel: 'read',
		description:
			'List guests and filter by registration state, date of update or contact fields.',
	},
	'guests.update': {
		riskLevel: 'destructive',
		description: 'Update a guest’s profile, category or registration state.',
	},
	'guests.updatePhoto': {
		riskLevel: 'destructive',
		description:
			'Upload a guest portrait as an image data URI. Supports JPEG, PNG and GIF.',
	},
	'guests.updatePostStatus': {
		riskLevel: 'destructive',
		description:
			'Record a guest’s attendance state and optional update timestamp.',
	},
	'guests.updateStatus': {
		riskLevel: 'destructive',
		description:
			'Change registration status, which can cancel or confirm the guest.',
	},
	'hotels.list': {
		riskLevel: 'read',
		description:
			'List event hotels. Request location or room details through the fields filter.',
	},
	'sessionRegistrations.list': {
		riskLevel: 'read',
		description:
			'List registrations for an event session. SYNCHRONIZE also includes deleted registrations.',
	},
	'sessions.get': {
		riskLevel: 'read',
		description:
			'Retrieve a specific event session, its date range, and venue information.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof eveniumEndpointsNested>;
