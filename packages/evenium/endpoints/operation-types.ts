// Generated from Evenium's OpenAPI spec (https://static.evenium.com/api-docs/organizer/index-json.html,
// fetched 2026-12-12); evenium-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type EveniumJsonValue =
	| null
	| boolean
	| number
	| string
	| EveniumJsonValue[]
	| { [key: string]: EveniumJsonValue | undefined };

export const EVENIUM_OPERATION_IDS = [
	'accommodations.listByCustomId',
	'accommodations.listForGuest',
	'contacts.create',
	'contacts.delete',
	'contacts.get',
	'contacts.getByCustomId',
	'contacts.importMany',
	'contacts.list',
	'contacts.listEvents',
	'contacts.listEventsByCustomId',
	'contacts.update',
	'events.create',
	'events.get',
	'events.list',
	'guests.create',
	'guests.get',
	'guests.getByCode',
	'guests.getPostStatus',
	'guests.getStatus',
	'guests.importMany',
	'guests.list',
	'guests.update',
	'guests.updatePhoto',
	'guests.updatePostStatus',
	'guests.updateStatus',
	'hotels.list',
	'sessionRegistrations.list',
	'sessions.get',
] as const;

export type EveniumOperationId = (typeof EVENIUM_OPERATION_IDS)[number];

export type EveniumOperationInputs = {
	'accommodations.listByCustomId': {
		eventId: string | number;
		customId: string;
	};
	'accommodations.listForGuest': {
		eventId: string | number;
		contactId: string | number;
	};
	'contacts.create': {
		customId?: string;
		firstName?: string;
		lastName?: string;
		gender?: 'MALE' | 'FEMALE';
		email?: string;
		company?: string;
		fields?: Array<{
			name: string;
			value: string | number | boolean;
			eventOnly?: boolean | 'true' | 'false';
		}>;
	};
	'contacts.delete': {
		contactId: string | number;
	};
	'contacts.get': {
		contactId: string | number;
	};
	'contacts.getByCustomId': {
		customId: string;
	};
	'contacts.importMany': {
		contacts: Array<{
			customId?: string;
			firstName?: string;
			lastName?: string;
			gender?: 'MALE' | 'FEMALE';
			email?: string;
			company?: string;
			fields?: Array<{
				name: string;
				value: string | number | boolean;
				eventOnly?: boolean | 'true' | 'false';
			}>;
		}>;
	};
	'contacts.list': {
		maxResults?: number;
		firstResult?: number;
		since?: string;
		lastName?: string;
		firstName?: string;
		email?: string;
		company?: string;
	};
	'contacts.listEvents': {
		contactId: string | number;
		startsAfter?: string;
		startsBefore?: string;
		endsAfter?: string;
		endsBefore?: string;
		createdAfter?: string;
		createdBefore?: string;
	};
	'contacts.listEventsByCustomId': {
		customId: string;
		startsAfter?: string;
		startsBefore?: string;
		endsAfter?: string;
		endsBefore?: string;
		createdAfter?: string;
		createdBefore?: string;
	};
	'contacts.update': {
		contactId: string | number;
		customId?: string;
		firstName?: string;
		lastName?: string;
		gender?: 'MALE' | 'FEMALE';
		email?: string;
		company?: string;
		fields?: Array<{
			name: string;
			value: string | number | boolean;
			eventOnly?: boolean | 'true' | 'false';
		}>;
	};
	'events.create': {
		cloningOptions?: Array<
			| 'ALL_EVENT_PARTS'
			| 'ACTIVITIES'
			| 'PROGRAM'
			| 'LOCATIONS'
			| 'REDUCTION_CODES'
			| 'EMAILS'
			| 'DOCUMENTS'
		>;
		title: string;
		description?: string;
		startDate: string;
		endDate: string;
		location?: {
			name?: string;
			street?: string;
			city?: string;
			countryCode?: string;
		};
		moduleConfigs?: Array<
			| 'EVENT_CONNEXME'
			| 'EVENT_GUEST_EXPENSES'
			| 'EVENT_ONSITE'
			| 'EVENT_HIERARCHY'
		>;
	};
	'events.get': {
		eventId: string | number;
	};
	'events.list': {
		maxResults?: number;
		firstResult?: number;
		startsAfter?: string;
		startsBefore?: string;
		endsAfter?: string;
		endsBefore?: string;
		createdAfter?: string;
		createdBefore?: string;
		title?: string;
		status?:
			| 'FUTURE'
			| 'OPEN'
			| 'DRAFT'
			| 'DELETED'
			| 'CLOSED'
			| 'ARCHIVED'
			| 'CANCELED'
			| 'CLONEABLE';
	};
	'guests.create': {
		eventId: string | number;
		guest:
			| {
					contactId: string | number;
					status?:
						| 'DELETED'
						| 'CANCELED'
						| 'REPLACED'
						| 'DECLINED'
						| 'PENDING'
						| 'UNANSWERED'
						| 'VALID'
						| 'RESERVED'
						| 'OVERBOOKED'
						| 'EXTRA'
						| 'CONFIRMED';
			  }
			| {
					customId?: string;
					firstName: string;
					lastName: string;
					gender?: 'MALE' | 'FEMALE';
					email: string;
					company?: string;
					fields?: Array<{
						name: string;
						value: string | number | boolean;
						eventOnly?: boolean | 'true' | 'false';
					}>;
					status?:
						| 'DELETED'
						| 'CANCELED'
						| 'REPLACED'
						| 'DECLINED'
						| 'PENDING'
						| 'UNANSWERED'
						| 'VALID'
						| 'RESERVED'
						| 'OVERBOOKED'
						| 'EXTRA'
						| 'CONFIRMED';
			  };
	};
	'guests.get': {
		eventId: string | number;
		contactId: string | number;
		fields?: Array<'REGISTRATION' | 'PRESENCE'>;
	};
	'guests.getByCode': {
		eventId: string | number;
		guestCode: string;
		fields?: Array<'REGISTRATION' | 'PRESENCE'>;
	};
	'guests.getPostStatus': {
		eventId: string | number;
		contactId: string | number;
	};
	'guests.getStatus': {
		eventId: string | number;
		contactId: string | number;
	};
	'guests.importMany': {
		eventId: string | number;
		mode?: 'MERGE' | 'CREATE_ONLY';
		guests: Array<{
			customId?: string;
			firstName?: string;
			lastName?: string;
			gender?: 'MALE' | 'FEMALE';
			email?: string;
			company?: string;
			fields?: Array<{
				name: string;
				value: string | number | boolean;
				eventOnly?: boolean | 'true' | 'false';
			}>;
			contactId?: string | number;
			lastUpdate?: string;
			status?:
				| 'DELETED'
				| 'CANCELED'
				| 'REPLACED'
				| 'DECLINED'
				| 'PENDING'
				| 'UNANSWERED'
				| 'VALID'
				| 'RESERVED'
				| 'OVERBOOKED'
				| 'EXTRA'
				| 'CONFIRMED';
			category?:
				| string
				| {
						id: string | number;
				  };
		}>;
	};
	'guests.list': {
		eventId: string | number;
		maxResults?: number;
		firstResult?: number;
		status?:
			| 'DELETED'
			| 'CANCELED'
			| 'REPLACED'
			| 'DECLINED'
			| 'PENDING'
			| 'UNANSWERED'
			| 'VALID'
			| 'RESERVED'
			| 'OVERBOOKED'
			| 'EXTRA'
			| 'CONFIRMED';
		since?: string;
		until?: string;
		lastName?: string;
		firstName?: string;
		email?: string;
		company?: string;
	};
	'guests.update': {
		eventId: string | number;
		contactId: string | number;
		customId?: string;
		firstName?: string;
		lastName?: string;
		gender?: 'MALE' | 'FEMALE';
		email?: string;
		company?: string;
		fields?: Array<{
			name: string;
			value: string | number | boolean;
			eventOnly?: boolean | 'true' | 'false';
		}>;
		lastUpdate?: string;
		status?:
			| 'DELETED'
			| 'CANCELED'
			| 'REPLACED'
			| 'DECLINED'
			| 'PENDING'
			| 'UNANSWERED'
			| 'VALID'
			| 'RESERVED'
			| 'OVERBOOKED'
			| 'EXTRA'
			| 'CONFIRMED';
		category?:
			| string
			| {
					id: string | number;
			  };
	};
	'guests.updatePhoto': {
		eventId: string | number;
		contactId: string | number;
		photo: string;
	};
	'guests.updatePostStatus': {
		eventId: string | number;
		contactId: string | number;
		value: 'UNKNOWN' | 'NO_SHOW' | 'PRESENT';
		lastUpdate?: string;
	};
	'guests.updateStatus': {
		eventId: string | number;
		contactId: string | number;
		status:
			| 'DELETED'
			| 'CANCELED'
			| 'REPLACED'
			| 'DECLINED'
			| 'PENDING'
			| 'UNANSWERED'
			| 'VALID'
			| 'RESERVED'
			| 'OVERBOOKED'
			| 'EXTRA'
			| 'CONFIRMED';
	};
	'hotels.list': {
		eventId: string | number;
		fields?: Array<'location' | 'rooms'>;
	};
	'sessionRegistrations.list': {
		eventId: string | number;
		eventPartId: number;
		maxResults?: number;
		firstResult?: number;
		since?: string;
		queryMode?: 'SYNCHRONIZE';
	};
	'sessions.get': {
		eventId: string | number;
		eventPartId: number;
	};
};

export type EveniumOperationOutputs = {
	'accommodations.listByCustomId':
		| Array<{
				roomId?: number | null;
				checkinDate?: string | null;
				checkoutDate?: string | null;
				status?: string | null;
		  }>
		| { ok: true; status: number; body?: unknown };
	'accommodations.listForGuest':
		| Array<{
				roomId?: number | null;
				checkinDate?: string | null;
				checkoutDate?: string | null;
				status?: string | null;
		  }>
		| { ok: true; status: number; body?: unknown };
	'contacts.create':
		| {
				contacts?: {
					id?: (string | number) | null;
					customId?: string | null;
					firstName?: string | null;
					lastName?: string | null;
					email?: string | null;
					company?: string | null;
					fields?: Array<{
						name?: string | null;
						value?: string | null;
					}> | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'contacts.delete': {
		/** Evenium accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'contacts.get':
		| {
				id?: (string | number) | null;
				customId?: string | null;
				firstName?: string | null;
				lastName?: string | null;
				email?: string | null;
				company?: string | null;
				fields?: Array<{
					name?: string | null;
					value?: string | null;
				}> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'contacts.getByCustomId':
		| {
				id?: (string | number) | null;
				customId?: string | null;
				firstName?: string | null;
				lastName?: string | null;
				email?: string | null;
				company?: string | null;
				fields?: Array<{
					name?: string | null;
					value?: string | null;
				}> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'contacts.importMany':
		| {
				processed?: (string | number) | null;
				created?: (string | number) | null;
				messages?: Array<{
					status?: string | null;
					details?: string | null;
				}> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'contacts.list':
		| {
				nbrResults?: (string | number) | null;
				maxResults?: (string | number) | null;
				firstResult?: (string | number) | null;
				first?: (string | number) | null;
				next?: (string | number) | null;
				more?: (boolean | string) | null;
				contacts?: Array<{
					id?: (string | number) | null;
					customId?: string | null;
					firstName?: string | null;
					lastName?: string | null;
					email?: string | null;
					company?: string | null;
					fields?: Array<{
						name?: string | null;
						value?: string | null;
					}> | null;
				}> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'contacts.listEvents':
		| Array<{
				id?: (string | number) | null;
				title?: string | null;
				startDate?: string | null;
				endDate?: string | null;
				status?: string | null;
		  }>
		| { ok: true; status: number; body?: unknown };
	'contacts.listEventsByCustomId':
		| Array<{
				id?: (string | number) | null;
				title?: string | null;
				startDate?: string | null;
				endDate?: string | null;
				status?: string | null;
		  }>
		| { ok: true; status: number; body?: unknown };
	'contacts.update':
		| EveniumJsonValue
		| { ok: true; status: number; body?: unknown };
	'events.create':
		| {
				id?: (string | number) | null;
				title?: string | null;
				startDate?: string | null;
				endDate?: string | null;
				status?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'events.get':
		| {
				id?: (string | number) | null;
				title?: string | null;
				startDate?: string | null;
				endDate?: string | null;
				status?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'events.list':
		| {
				nbrResults?: (string | number) | null;
				maxResults?: (string | number) | null;
				firstResult?: (string | number) | null;
				first?: (string | number) | null;
				next?: (string | number) | null;
				more?: (boolean | string) | null;
				event?: Array<{
					id?: (string | number) | null;
					title?: string | null;
					startDate?: string | null;
					endDate?: string | null;
					status?: string | null;
				}> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'guests.create':
		| EveniumJsonValue
		| { ok: true; status: number; body?: unknown };
	'guests.get':
		| {
				contactId?: (string | number) | null;
				eventId?: (string | number) | null;
				guestCode?: string | null;
				status?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'guests.getByCode':
		| {
				contactId?: (string | number) | null;
				eventId?: (string | number) | null;
				guestCode?: string | null;
				status?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'guests.getPostStatus':
		| {
				contactId?: (string | number) | null;
				eventId?: (string | number) | null;
				postStatus?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'guests.getStatus':
		| {
				contactId?: (string | number) | null;
				eventId?: (string | number) | null;
				status?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'guests.importMany':
		| {
				guests?: Array<{
					customId?: string | null;
					firstName?: string | null;
					lastName?: string | null;
					gender?: string | null;
					email?: string | null;
					company?: string | null;
					category?: string | null;
					fields?: Array<{
						name?: string | null;
						value?: (string | number) | null;
					}> | null;
				}> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'guests.list':
		| {
				nbrResults?: (string | number) | null;
				maxResults?: (string | number) | null;
				firstResult?: (string | number) | null;
				first?: (string | number) | null;
				next?: (string | number) | null;
				more?: (boolean | string) | null;
				guests?: Array<{
					contactId?: (string | number) | null;
					eventId?: (string | number) | null;
					guestCode?: string | null;
					status?: string | null;
				}> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'guests.update':
		| EveniumJsonValue
		| { ok: true; status: number; body?: unknown };
	'guests.updatePhoto':
		| EveniumJsonValue
		| { ok: true; status: number; body?: unknown };
	'guests.updatePostStatus':
		| EveniumJsonValue
		| { ok: true; status: number; body?: unknown };
	'guests.updateStatus':
		| EveniumJsonValue
		| { ok: true; status: number; body?: unknown };
	'hotels.list':
		| Array<{
				id?: number | null;
				name?: string | null;
				group?: string | null;
				stars?: number | null;
				parking?: boolean | null;
		  }>
		| { ok: true; status: number; body?: unknown };
	'sessionRegistrations.list':
		| {
				nbrResults?: (string | number) | null;
				maxResults?: (string | number) | null;
				firstResult?: (string | number) | null;
				first?: (string | number) | null;
				next?: (string | number) | null;
				more?: (boolean | string) | null;
				registrations?: Array<{
					eventPartId?: number | null;
					contactId?: number | null;
					status?: string | null;
					postStatus?: string | null;
				}> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'sessions.get':
		| {
				eventId?: number | null;
				id?: number | null;
				title?: string | null;
				displayTitle?: string | null;
				startDate?: string | null;
				endDate?: string | null;
				nature?: string | null;
				code?: string | null;
				lastUpdate?: string | null;
				location?: {
					id?: (string | number) | null;
					name?: string | null;
					eventId?: number | null;
					lastUpdate?: string | null;
				} | null;
				fields?: Array<{
					name?: string | null;
					value?: (boolean | string) | null;
				}> | null;
		  }
		| { ok: true; status: number; body?: unknown };
};
