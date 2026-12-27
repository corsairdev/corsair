import { z } from 'zod';

// z.json() stands where the reference gives no shape, or where people choose the
// names of the fields themselves.

// IDs appear as numbers in some replies and as text in others. Take either.
const identifier = z.union([z.number(), z.string().min(1)]);
// The same in replies, where an empty text means that there is none.
const reference = z.union([z.number(), z.string()]);
// One part of a path. Anything that could lead to another route is refused, also
// when it is encoded already. The client encodes the rest once.
const segment = identifier.refine(
	(v) =>
		!/^\.{1,2}$/.test(String(v)) && !/[\\/%?#\s\x00-\x1f\x7f]/.test(String(v)),
);
// Amounts and counts come back as numbers or as decimal text.
const numeric = z.union([z.number(), z.string()]);
// 2026-02-30 would otherwise become March 2.
const exists = (v: string) => {
	const date = new Date(v.slice(0, 10) + 'T00:00:00Z');
	return (
		!Number.isNaN(date.getTime()) &&
		date.toISOString().startsWith(v.slice(0, 10))
	);
};
const day = z
	.string()
	.regex(/^\d{4}-\d\d-\d\d$/)
	.refine(exists, 'Use a date that exists');
// A masked address such as a***@***.*** is refused, so it can't be saved back.
const email = z.string().regex(/^[^\s@*]+@[^\s@*.]+(\.[^\s@*.]+)+$/);
// Some answers write a number, an ID or a switch as text and others do not.
const flag = z.union([z.boolean(), z.string(), z.number()]);
const numberId = z.union([
	z.number().int().min(1),
	z.string().regex(/^[1-9]\d*$/),
]);
// A vendor has its own numbers, with a V in front.
const contactId = z
	.union([z.number().int().min(1), z.string().regex(/^V?[1-9]\d*$/)])
	.describe(
		'The ClientID of a contact, or the VendorID of a vendor, such as V26855.',
	);
const contactIds = z
	.array(contactId)
	.min(1)
	.max(100)
	.describe('ClientIDs of contacts, or VendorIDs of vendors.');
const clientIds = z
	.array(numberId)
	.min(1)
	.max(100)
	.describe('ClientIDs of contacts.');
// Names go out in one text with commas between them.
const name = z
	.string()
	.min(1)
	.refine((v) => !/[,;]/.test(v), 'Give each name by itself, without a comma');
const names = z.array(name).min(1).max(50);
// Wise Agent keeps its times in Arizona, which has no summer time.
const clock = (zone: string) =>
	z
		.string()
		.regex(/^\d{4}-\d\d-\d\d ([01]\d|2[0-3]):[0-5]\d$/)
		.refine((v) => exists(v.slice(0, 10)), 'Use a date that exists')
		.describe('Such as 2026-01-15 14:30, in ' + zone + ' time.');
const pageOf = z.number().int().min(1).default(1).describe('The page, from 1.');
const money = z.number().int().min(0);
const wholeUrl = z
	.url({ protocol: /^https$/ })
	.max(1024)
	.refine((v) => !v.includes('***'), 'Use the whole address');
// Photos go out in one text with commas between them.
const photoUrl = wholeUrl.refine(
	(v) => !v.includes(','),
	'Use an address without a comma',
);
// A search with two of these would silently use only the first.
const oneSearch = (fields: string[]) => (v: Record<string, unknown>) =>
	fields.filter((f) => v[f] !== undefined).length <= 1;
const ONE_SEARCH =
	'Search by one of these at a time. Wise Agent ignores the others';

export const wiseagentEndpointInputSchemas = {
	'account.get': z.strictObject({}),
	'pipelines.list': z.strictObject({}),
	'sources.list': z.strictObject({}),
	'team.list': z.strictObject({}),
	'team.listOutside': z.strictObject({}),
	'contacts.list': z
		.strictObject({
			email: email.optional().describe('The exact address.'),
			phone: z
				.string()
				.regex(/^\d{7,15}$/)
				.optional()
				.describe('Digits only, such as 4808360345.'),
			categories: names
				.optional()
				.describe('In any of these categories, or in all with categoryAll.'),
			categoryAll: z
				.literal(true)
				.optional()
				.describe('Only contacts in all of the categories.'),
			firstName: z.string().min(1).optional().describe('The exact first name.'),
			lastName: z.string().min(1).optional().describe('The exact last name.'),
			nameQuery: z
				.string()
				.min(1)
				.optional()
				.describe('Part of a first name, last name or company.'),
			sources: names.optional().describe('From any of these sources.'),
			dtupdated: clock('Arizona')
				.optional()
				.describe(
					'Changed since this time in Arizona, such as 2026-01-15 14:30.',
				),
			DateUpdatedUTC: clock('UTC')
				.optional()
				.describe('Changed since this time in UTC, such as 2026-01-15 14:30.'),
			page: pageOf,
			page_size: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Records on a page. The default is 100.'),
		})
		.refine(
			(v) =>
				oneSearch(['email', 'phone', 'categories', 'nameQuery'])(v) &&
				!(
					(v.firstName !== undefined || v.lastName !== undefined) &&
					['email', 'phone', 'categories', 'nameQuery'].some(
						(f) => Object(v)[f] !== undefined,
					)
				),
			{ path: ['email'], message: ONE_SEARCH },
		)
		.refine(
			(v) =>
				(v.email === undefined && v.phone === undefined) ||
				(v.dtupdated === undefined && v.DateUpdatedUTC === undefined),
			{
				path: ['dtupdated'],
				message: 'Wise Agent ignores dates in a search by email or phone',
			},
		)
		.refine(
			(v) => v.dtupdated === undefined || v.DateUpdatedUTC === undefined,
			{ path: ['dtupdated'], message: 'Give one of the two times' },
		)
		.refine((v) => !v.categoryAll || v.categories !== undefined, {
			path: ['categoryAll'],
			message: 'Give the categories too',
		}),
	'contacts.count': z
		.strictObject({
			email: email.optional().describe('The exact address.'),
			phone: z
				.string()
				.regex(/^\d{7,15}$/)
				.optional()
				.describe('Digits only, such as 4808360345.'),
			categories: names
				.optional()
				.describe('In any of these categories, or in all with categoryAll.'),
			categoryAll: z
				.literal(true)
				.optional()
				.describe('Only contacts in all of the categories.'),
			firstName: z.string().min(1).optional().describe('The exact first name.'),
			lastName: z.string().min(1).optional().describe('The exact last name.'),
			nameQuery: z
				.string()
				.min(1)
				.optional()
				.describe('Part of a first name, last name or company.'),
			sources: names.optional().describe('From any of these sources.'),
			dtupdated: clock('Arizona')
				.optional()
				.describe(
					'Changed since this time in Arizona, such as 2026-01-15 14:30.',
				),
			DateUpdatedUTC: clock('UTC')
				.optional()
				.describe('Changed since this time in UTC, such as 2026-01-15 14:30.'),
		})
		.refine(
			(v) =>
				oneSearch(['email', 'phone', 'categories', 'nameQuery'])(v) &&
				!(
					(v.firstName !== undefined || v.lastName !== undefined) &&
					['email', 'phone', 'categories', 'nameQuery'].some(
						(f) => Object(v)[f] !== undefined,
					)
				),
			{ path: ['email'], message: ONE_SEARCH },
		)
		.refine(
			(v) =>
				(v.email === undefined && v.phone === undefined) ||
				(v.dtupdated === undefined && v.DateUpdatedUTC === undefined),
			{
				path: ['dtupdated'],
				message: 'Wise Agent ignores dates in a search by email or phone',
			},
		)
		.refine(
			(v) => v.dtupdated === undefined || v.DateUpdatedUTC === undefined,
			{ path: ['dtupdated'], message: 'Give one of the two times' },
		)
		.refine((v) => !v.categoryAll || v.categories !== undefined, {
			path: ['categoryAll'],
			message: 'Give the categories too',
		}),
	'contacts.get': z.strictObject({ clientID: contactId }),
	'contacts.create': z.strictObject({
		body: z.strictObject({
			CFirst: z.string().min(1).describe('First name.'),
			CLast: z.string().min(1).describe('Last name.'),
			Source: name.describe(
				'Where the contact comes from. Automations of the account start from it, so use the same text each time.',
			),
			CEmail: email.optional(),
			HomePhone: z.string().min(1).optional(),
			MobilePhone: z.string().min(1).optional(),
			WorkPhone: z.string().min(1).optional(),
			Company: z.string().min(1).optional(),
			AddressNumber: z.string().min(1).optional().describe('House number.'),
			AddressStreet: z
				.string()
				.min(1)
				.optional()
				.describe('Street without the number.'),
			SuiteNo: z.string().min(1).optional(),
			City: z.string().min(1).optional(),
			State: z.string().min(1).optional(),
			Zip: z.string().min(1).optional(),
			Country: z.string().min(1).optional(),
			Rank: z.enum(['A', 'B', 'C', 'D', 'F', 'Unranked']).optional(),
			ContactStatus: z
				.enum([
					'New',
					'Attempted',
					'Contacted',
					'Active',
					'Future Opportunity',
					'Disqualified',
					'Bad Lead',
					'Closed',
					'No Status',
					'Inactive',
					'Under Contract',
					'Hot Lead',
					'Warm Lead',
					'Appointment Set',
					'Showing Homes',
					'Submitted Offers',
					'Nurture',
					'Rejected',
					'Met with Client',
					'Listing Agreement',
					'Active Listing',
				])
				.optional(),
			Pipeline: z
				.union([z.number().int().min(0), z.string().min(1)])
				.optional()
				.describe(
					'Name or ID from pipelines.list, or 0 for none. Lead rules can set another one.',
				),
			Fax: z.string().min(1).optional(),
			Website: z.string().min(1).optional(),
			Categories: z
				.string()
				.min(1)
				.refine((v) => !/; | ;/.test(v), 'Leave no space beside a semicolon')
				.optional()
				.describe(
					'Categories with semicolons between them, such as Buyer;New Lead.',
				),
			InsideTeamId: numberId
				.optional()
				.describe(
					'The team member who gets the contact, from team.list. Lead rules are left aside then.',
				),
			Price: money
				.optional()
				.describe('Price of the home they are interested in.'),
			DNC: z.literal('Y').optional().describe('Do not call.'),
		}),
	}),
	'contacts.update': z.strictObject({
		body: z
			.strictObject({
				clientID: numberId,
				CFirst: z.string().min(1).optional(),
				Clast: z.string().min(1).optional(),
				CEmail: email.optional(),
				HomePhone: z.string().min(1).optional(),
				MobilePhone: z.string().min(1).optional(),
				WorkPhone: z.string().min(1).optional(),
				Company: z.string().min(1).optional(),
				AddressNumber: z.string().min(1).optional().describe('House number.'),
				AddressStreet: z
					.string()
					.min(1)
					.optional()
					.describe('Street without the number.'),
				SuiteNo: z.string().min(1).optional(),
				City: z.string().min(1).optional(),
				State: z.string().min(1).optional(),
				Zip: z.string().min(1).optional(),
				Country: z.string().min(1).optional(),
				Rank: z.enum(['A', 'B', 'C', 'D', 'F', 'Unranked']).optional(),
				ContactStatus: z
					.enum([
						'New',
						'Attempted',
						'Contacted',
						'Active',
						'Future Opportunity',
						'Disqualified',
						'Bad Lead',
						'Closed',
						'No Status',
						'Inactive',
						'Under Contract',
						'Hot Lead',
						'Warm Lead',
						'Appointment Set',
						'Showing Homes',
						'Submitted Offers',
						'Nurture',
						'Rejected',
						'Met with Client',
						'Listing Agreement',
						'Active Listing',
					])
					.optional(),
				Pipeline: z
					.union([z.number().int().min(0), z.string().min(1)])
					.optional()
					.describe(
						'Name or ID from pipelines.list, or 0 for none. Lead rules can set another one.',
					),
				County: z.string().min(1).optional(),
				Subdivision: z.string().min(1).optional(),
				BuildingFloor: z.string().min(1).optional(),
				AddCategories: names.optional(),
				RemoveCategories: names.optional(),
			})
			.refine(
				(v) =>
					Object.entries(v).some(
						([k, x]) => k !== 'clientID' && x !== undefined,
					),
				'Send at least one field to change',
			),
	}),
	'contacts.assign': z.strictObject({
		body: z
			.strictObject({
				clientID: numberId,
				InsideTeamId: numberId.optional().describe('From team.list.'),
				Reassignment: z
					.boolean()
					.optional()
					.describe('true takes the contact away from the other team members.'),
				OutsideTeamAssignment: email
					.optional()
					.describe('Email from team.listOutside.'),
			})
			.refine(
				(v) =>
					(v.InsideTeamId === undefined) !==
					(v.OutsideTeamAssignment === undefined),
				{
					path: ['InsideTeamId'],
					message: 'Give either InsideTeamId or OutsideTeamAssignment',
				},
			)
			.refine(
				(v) => v.InsideTeamId === undefined || v.Reassignment !== undefined,
				{
					path: ['Reassignment'],
					message: 'Say if the other team members lose the contact',
				},
			),
	}),
	'contacts.markDoNotCall': z.strictObject({
		body: z.strictObject({ clientID: numberId, Dnc: z.literal('Y') }),
	}),
	'contactAddresses.list': z.strictObject({ ClientID: numberId }),
	'contactAddresses.create': z.strictObject({
		body: z
			.strictObject({
				clientid: numberId,
				addressNum: z.string().min(1).describe('House number.'),
				address: z.string().min(1).describe('Street without the number.'),
				addressType: z
					.string()
					.min(1)
					.optional()
					.describe('Such as Liked or Searched. The default is other.'),
				suiteNo: z.string().min(1).optional(),
				BldgFloor: z.string().min(1).optional(),
				poBox: z.string().min(1).optional(),
				zip: z.string().min(1).optional(),
				state: z.string().min(1).optional(),
				city: z.string().min(1).optional(),
				county: z.string().min(1).optional(),
				country: z.string().min(1).optional(),
				subdivision: z.string().min(1).optional(),
				mls: z.string().min(1).optional().describe('MLS number.'),
			})
			.refine(
				(v) =>
					v.zip !== undefined ||
					(v.city !== undefined && v.state !== undefined),
				{ path: ['zip'], message: 'Give the zip, or the city and the state' },
			),
	}),
	'contactCustomFields.create': z.strictObject({
		body: z.strictObject({
			ClientID: numberId,
			Key: z.string().min(1).describe('Name of the field.'),
			Value: z.string().describe('Its value.'),
		}),
	}),
	'contactNotes.list': z.strictObject({
		ClientID: contactId,
		NoteID: numberId.optional().describe('Only this note.'),
		categories: names.optional(),
		subject: z.string().min(1).optional(),
		date: day.optional().describe('Written on this day.'),
		page: pageOf,
		page_size: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records on a page. The default is 100.'),
	}),
	'contactNotes.create': z.strictObject({
		body: z.strictObject({
			clientids: contactIds,
			note: z.string().min(1),
			subject: z.string().min(1).optional(),
			categories: names.optional(),
			InsideTeamId: numberId.optional().describe('The team member it is from.'),
		}),
	}),
	'contactNotes.update': z.strictObject({
		body: z.strictObject({
			noteID: numberId,
			note: z.string().min(1),
			subject: z.string().min(1).describe('Send the present one to keep it.'),
			vendor: z.boolean().optional().describe('true for the note of a vendor.'),
		}),
	}),
	'contactNotes.setCategories': z.strictObject({
		body: z.strictObject({
			noteID: numberId,
			categories: names,
			vendor: z.boolean().optional().describe('true for the note of a vendor.'),
		}),
	}),
	'contactNotes.delete': z.strictObject({
		noteID: numberId,
		vendor: z.boolean().optional().describe('true for the note of a vendor.'),
	}),
	'categories.list': z.strictObject({}),
	'categories.count': z.strictObject({ category: name }),
	'categories.create': z.strictObject({
		body: z.strictObject({ categories: names }),
	}),
	'categories.addContacts': z.strictObject({
		body: z.strictObject({ category: name, clientids: clientIds }),
	}),
	'categories.removeContacts': z.strictObject({
		body: z.strictObject({ category: name, clientids: clientIds }),
	}),
	'vendors.list': z
		.strictObject({
			email: email.optional(),
			phone: z
				.string()
				.regex(/^\d{7,15}$/)
				.optional()
				.describe('Digits only.'),
			types: names
				.optional()
				.describe(
					'Such as Mortgage, Title, Home-Inspection or Cooperating-Agent.',
				),
			nameQuery: z.string().min(1).optional().describe('Company or name.'),
			page: pageOf,
			page_size: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Records on a page. The default is 100.'),
		})
		.refine((v) => oneSearch(['email', 'phone', 'types', 'nameQuery'])(v), {
			path: ['email'],
			message: ONE_SEARCH,
		}),
	'calls.list': z
		.strictObject({
			clientId: contactId.optional(),
			callId: numberId.optional(),
			page: pageOf,
			page_size: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Calls on a page.'),
			orderByNextContactDate: z
				.literal(true)
				.optional()
				.describe('The latest next contact first. Otherwise the oldest call.'),
		})
		.refine((v) => (v.clientId === undefined) !== (v.callId === undefined), {
			path: ['clientId'],
			message: 'Give either clientId or callId',
		}),
	'calls.create': z.strictObject({
		body: z.strictObject({
			ClientId: contactId,
			NextContactDate: clock('Arizona'),
			Completed: z.boolean().optional(),
			CallType: z.string().min(1).optional(),
			FlagImportant: z.boolean().optional(),
			InsideTeamId: numberId
				.optional()
				.describe('The team member who calls, from team.list.'),
			Reason: z.string().min(1).max(100).optional(),
		}),
	}),
	'calls.update': z.strictObject({
		body: z
			.strictObject({
				CallId: numberId,
				NextContactDate: clock('Arizona').optional(),
				Completed: z.boolean().optional(),
				DateCompleted: clock('UTC').optional(),
				CallType: z.string().min(1).optional(),
				FlagImportant: z.boolean().optional(),
				InsideTeamId: numberId
					.optional()
					.describe('The team member who calls, from team.list.'),
				Reason: z.string().min(1).max(100).optional(),
			})
			.refine(
				(v) =>
					Object.entries(v).some(([k, x]) => k !== 'CallId' && x !== undefined),
				'Send at least one field to change',
			),
	}),
	'calls.delete': z.strictObject({ CallId: numberId }),
	'tasks.list': z.strictObject({
		page: pageOf,
		page_size: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Records on a page. The default is 100.'),
	}),
	'tasks.create': z.strictObject({
		body: z.strictObject({
			Description: z.string().min(1),
			TaskDue: z
				.string()
				.regex(/^(0[1-9]|1[0-2])\/(0[1-9]|[12]\d|3[01])\/\d{4}$/)
				.refine(
					(v) => exists(v.slice(6) + '-' + v.slice(0, 2) + '-' + v.slice(3, 5)),
					'Use a date that exists',
				)
				.describe('Month, day and year, such as 04/10/2026.'),
			TaskNote: z.string().min(1).max(2048).optional(),
			Priority: z
				.number()
				.int()
				.min(0)
				.max(3)
				.optional()
				.describe('0 none, 1 low, 2 medium, 3 high.'),
			InsideTeamId: numberId
				.optional()
				.describe('The team member who does it, from team.list.'),
			EstimatedTime: z
				.number()
				.int()
				.min(0)
				.max(4)
				.optional()
				.describe(
					'0 none, 1 under 15 minutes, 2 up to 30, 3 up to 60, 4 more than an hour.',
				),
			ContactID: contactId.optional(),
			Completed: z.enum(['yes', 'no']).optional(),
		}),
	}),
	'tasks.update': z.strictObject({
		body: z
			.strictObject({
				TaskID: numberId,
				Description: z.string().min(1).optional(),
				TaskDue: z
					.string()
					.regex(/^(0[1-9]|1[0-2])\/(0[1-9]|[12]\d|3[01])\/\d{4}$/)
					.refine(
						(v) =>
							exists(v.slice(6) + '-' + v.slice(0, 2) + '-' + v.slice(3, 5)),
						'Use a date that exists',
					)
					.optional()
					.describe('Month, day and year, such as 04/10/2026.'),
				Priority: z
					.number()
					.int()
					.min(0)
					.max(3)
					.optional()
					.describe('0 none, 1 low, 2 medium, 3 high.'),
				InsideTeamId: numberId
					.optional()
					.describe('The team member who does it, from team.list.'),
				EstimatedTime: z
					.number()
					.int()
					.min(0)
					.max(4)
					.optional()
					.describe(
						'0 none, 1 under 15 minutes, 2 up to 30, 3 up to 60, 4 more than an hour.',
					),
				ContactID: contactId.optional(),
				Completed: z.enum(['yes', 'no']).optional(),
			})
			.refine(
				(v) =>
					Object.entries(v).some(([k, x]) => k !== 'TaskID' && x !== undefined),
				'Send at least one field to change',
			),
	}),
	'tasks.delete': z.strictObject({ TaskID: numberId }),
	'calendar.list': z
		.strictObject({ startDate: clock('Arizona'), endDate: clock('Arizona') })
		.refine((v) => v.startDate < v.endDate, {
			path: ['endDate'],
			message: 'The end has to be after the start',
		}),
	'calendar.createEvent': z.strictObject({
		body: z
			.strictObject({
				eventName: z.string().min(1),
				eventStartDate: day,
				eventStartTime: z
					.string()
					.regex(/^(0[1-9]|1[0-2]):[0-5]\d$/)
					.optional()
					.describe('With 12 hours, such as 02:30.'),
				eventAMPM: z.enum(['AM', 'PM']).optional(),
				eventEndDate: day.optional(),
				eventEndTime: z
					.string()
					.regex(/^(0[1-9]|1[0-2]):[0-5]\d$/)
					.optional(),
				eventEndAMPM: z.enum(['AM', 'PM']).optional(),
			})
			.refine(
				(v) => (v.eventStartTime === undefined) === (v.eventAMPM === undefined),
				{ path: ['eventAMPM'], message: 'Say AM or PM with the time' },
			)
			.refine(
				(v) =>
					(v.eventEndTime === undefined) === (v.eventEndAMPM === undefined),
				{ path: ['eventEndAMPM'], message: 'Say AM or PM with the time' },
			),
	}),
	'properties.list': z.strictObject({
		showArchived: z
			.boolean()
			.optional()
			.describe('true lists the archived ones, and only those.'),
		page: pageOf,
		page_size: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Properties on a page. The default is 50.'),
	}),
	'properties.get': z
		.strictObject({
			propertyID: numberId.optional(),
			MLS: z.string().min(1).optional().describe('MLS number.'),
			StreetNum: z.string().min(1).optional(),
			Street: z.string().min(1).optional(),
			State: z.string().min(1).optional(),
			PostalCode: z.string().min(1).optional(),
		})
		.refine(
			(v) => Object.values(v).some((x) => x !== undefined),
			'Give the propertyID, the MLS number or an address',
		),
	'properties.create': z.strictObject({
		body: z.strictObject({
			AddressNum: z.string().min(1).max(50).describe('House number.'),
			Address: z
				.string()
				.min(1)
				.max(250)
				.describe('Street without the number.'),
			AddressSuit: z.string().min(1).max(50).optional().describe('Suite.'),
			BldgFloor: z.string().min(1).max(50).optional(),
			City: z.string().min(1).max(100).optional(),
			State: z.string().min(1).max(50).optional(),
			Zip: z.string().min(1).max(50).optional(),
			Country: z.string().min(1).max(50).optional(),
			County: z.string().min(1).max(50).optional(),
			Subdivision: z.string().min(1).max(255).optional(),
			LotNum: z.string().min(1).max(50).optional(),
			PoBox: z.string().min(1).max(50).optional(),
			MLS: z.string().min(1).max(50).optional().describe('MLS number.'),
			mlsarea: z.string().min(1).max(50).optional(),
			mapgrid: z.string().min(1).max(50).optional(),
			SchoolDistrict: z.string().min(1).max(255).optional(),
			NumHalfBathrooms: z.string().min(1).max(50).optional(),
			DiningRooms: z.string().min(1).max(50).optional(),
			DiningRoomDesc: z.string().min(1).max(250).optional(),
			LivingRooms: z.string().min(1).max(50).optional(),
			LivingRoomDesc: z.string().min(1).max(250).optional(),
			InteriorFeaturesDesc: z.string().min(1).max(250).optional(),
			ExteriorFeaturesDesc: z.string().min(1).max(250).optional(),
			StyleDesc: z.string().min(1).max(250).optional(),
			DesignDesc: z.string().min(1).max(250).optional(),
			Fireplaces: z.string().min(1).max(250).optional(),
			Stories: z.string().min(1).max(50).optional(),
			Garage: z.string().min(1).max(250).optional(),
			AgentName: z.string().min(1).max(250).optional(),
			AgentPhone: z.string().min(1).max(50).optional(),
			AgentEmail: z.string().min(1).max(250).optional(),
			AgentID: z.string().min(1).max(50).optional(),
			BrokerName: z.string().min(1).max(250).optional(),
			BrokerEmail: z.string().min(1).max(250).optional(),
			BrokerPhone: z.string().min(1).max(50).optional(),
			OfficeName: z.string().min(1).max(250).optional(),
			OfficeEmail: z.string().min(1).max(250).optional(),
			OfficePhone: z.string().min(1).max(50).optional(),
			OfficeID: z.string().min(1).max(50).optional(),
			FranchiseName: z.string().min(1).max(250).optional(),
			FranchiseEmail: z.string().min(1).max(250).optional(),
			FranchisePhone: z.string().min(1).max(50).optional(),
			Description: z.string().min(1).max(250).optional(),
			Township: z.string().min(1).max(50).optional(),
			BuyerAgent_Commission: z.string().min(1).max(100).optional(),
			BuyerAgent_Concession: z.string().min(1).max(255).optional(),
			SellerAgent_Commission: z.string().min(1).max(100).optional(),
			SellerAgent_Concession: z.string().min(1).max(255).optional(),
			Archive: z.boolean().optional().describe('true archives the property.'),
			TourUrl: wholeUrl.optional().describe('Public page of the property.'),
			Notes: z.string().min(1).optional(),
			ClientId: numberId.optional().describe('A contact that belongs to it.'),
			ClientRelation: z
				.string()
				.min(1)
				.optional()
				.describe('Such as Seller or Buyer.'),
			ListingPrice: z.union([z.number().min(0), z.string().min(1)]).optional(),
			LastSalePrice: z.union([z.number().min(0), z.string().min(1)]).optional(),
			YearBuilt: z.union([z.number().min(0), z.string().min(1)]).optional(),
			TaxesAnnual: z.union([z.number().min(0), z.string().min(1)]).optional(),
			HOAAnnual: z.union([z.number().min(0), z.string().min(1)]).optional(),
			NumBedrooms: z.union([z.number().min(0), z.string().min(1)]).optional(),
			NumBathrooms: z.union([z.number().min(0), z.string().min(1)]).optional(),
			SquareFt: z.union([z.number().min(0), z.string().min(1)]).optional(),
			LotSize: z.union([z.number().min(0), z.string().min(1)]).optional(),
			DateListed: z
				.string()
				.regex(/^(0[1-9]|1[0-2])\/(0[1-9]|[12]\d|3[01])\/\d{4}$/)
				.refine(
					(v) => exists(v.slice(6) + '-' + v.slice(0, 2) + '-' + v.slice(3, 5)),
					'Use a date that exists',
				)
				.optional()
				.describe('Month, day and year, such as 04/10/2026.'),
			PropertyType: z
				.string()
				.min(1)
				.optional()
				.describe('Such as Home, Business or Rental.'),
			ListingStatus: z
				.string()
				.min(1)
				.optional()
				.describe('Such as For Sale or Recently Sold.'),
			imageURLS_CSV: z
				.array(photoUrl)
				.min(1)
				.max(50)
				.optional()
				.describe('Public addresses of photos.'),
		}),
	}),
	'properties.update': z.strictObject({
		body: z.strictObject({
			propertyID: numberId,
			AddressNum: z.string().min(1).max(50).describe('House number.'),
			Address: z
				.string()
				.min(1)
				.max(250)
				.describe('Street without the number.'),
			AddressSuit: z.string().min(1).max(50).optional().describe('Suite.'),
			BldgFloor: z.string().min(1).max(50).optional(),
			City: z.string().min(1).max(100).optional(),
			State: z.string().min(1).max(50).optional(),
			Zip: z.string().min(1).max(50).optional(),
			Country: z.string().min(1).max(50).optional(),
			County: z.string().min(1).max(50).optional(),
			Subdivision: z.string().min(1).max(255).optional(),
			LotNum: z.string().min(1).max(50).optional(),
			PoBox: z.string().min(1).max(50).optional(),
			MLS: z.string().min(1).max(50).optional().describe('MLS number.'),
			mlsarea: z.string().min(1).max(50).optional(),
			mapgrid: z.string().min(1).max(50).optional(),
			SchoolDistrict: z.string().min(1).max(255).optional(),
			NumHalfBathrooms: z.string().min(1).max(50).optional(),
			DiningRooms: z.string().min(1).max(50).optional(),
			DiningRoomDesc: z.string().min(1).max(250).optional(),
			LivingRooms: z.string().min(1).max(50).optional(),
			LivingRoomDesc: z.string().min(1).max(250).optional(),
			InteriorFeaturesDesc: z.string().min(1).max(250).optional(),
			ExteriorFeaturesDesc: z.string().min(1).max(250).optional(),
			StyleDesc: z.string().min(1).max(250).optional(),
			DesignDesc: z.string().min(1).max(250).optional(),
			Fireplaces: z.string().min(1).max(250).optional(),
			Stories: z.string().min(1).max(50).optional(),
			Garage: z.string().min(1).max(250).optional(),
			AgentName: z.string().min(1).max(250).optional(),
			AgentPhone: z.string().min(1).max(50).optional(),
			AgentEmail: z.string().min(1).max(250).optional(),
			AgentID: z.string().min(1).max(50).optional(),
			BrokerName: z.string().min(1).max(250).optional(),
			BrokerEmail: z.string().min(1).max(250).optional(),
			BrokerPhone: z.string().min(1).max(50).optional(),
			OfficeName: z.string().min(1).max(250).optional(),
			OfficeEmail: z.string().min(1).max(250).optional(),
			OfficePhone: z.string().min(1).max(50).optional(),
			OfficeID: z.string().min(1).max(50).optional(),
			FranchiseName: z.string().min(1).max(250).optional(),
			FranchiseEmail: z.string().min(1).max(250).optional(),
			FranchisePhone: z.string().min(1).max(50).optional(),
			Description: z.string().min(1).max(250).optional(),
			Township: z.string().min(1).max(50).optional(),
			BuyerAgent_Commission: z.string().min(1).max(100).optional(),
			BuyerAgent_Concession: z.string().min(1).max(255).optional(),
			SellerAgent_Commission: z.string().min(1).max(100).optional(),
			SellerAgent_Concession: z.string().min(1).max(255).optional(),
			Archive: z.boolean().optional().describe('true archives the property.'),
			TourUrl: wholeUrl.optional().describe('Public page of the property.'),
			Notes: z.string().min(1).optional(),
			ClientId: numberId.optional().describe('A contact that belongs to it.'),
			ClientRelation: z
				.string()
				.min(1)
				.optional()
				.describe('Such as Seller or Buyer.'),
			ListingPrice: z.union([z.number().min(0), z.string().min(1)]).optional(),
			LastSalePrice: z.union([z.number().min(0), z.string().min(1)]).optional(),
			YearBuilt: z.union([z.number().min(0), z.string().min(1)]).optional(),
			TaxesAnnual: z.union([z.number().min(0), z.string().min(1)]).optional(),
			HOAAnnual: z.union([z.number().min(0), z.string().min(1)]).optional(),
			NumBedrooms: z.union([z.number().min(0), z.string().min(1)]).optional(),
			NumBathrooms: z.union([z.number().min(0), z.string().min(1)]).optional(),
			SquareFt: z.union([z.number().min(0), z.string().min(1)]).optional(),
			LotSize: z.union([z.number().min(0), z.string().min(1)]).optional(),
			DateListed: z
				.string()
				.regex(/^(0[1-9]|1[0-2])\/(0[1-9]|[12]\d|3[01])\/\d{4}$/)
				.refine(
					(v) => exists(v.slice(6) + '-' + v.slice(0, 2) + '-' + v.slice(3, 5)),
					'Use a date that exists',
				)
				.optional()
				.describe('Month, day and year, such as 04/10/2026.'),
			PropertyType: z
				.string()
				.min(1)
				.optional()
				.describe('Such as Home, Business or Rental.'),
			ListingStatus: z
				.string()
				.min(1)
				.optional()
				.describe('Such as For Sale or Recently Sold.'),
		}),
	}),
	'properties.delete': z.strictObject({ propertyID: numberId }),
	'properties.addPhotos': z.strictObject({
		body: z.strictObject({
			propertyId: numberId,
			imageURLS_CSV: z
				.array(photoUrl)
				.min(1)
				.max(50)
				.describe('Public addresses of the photos.'),
		}),
	}),
	'properties.connectContact': z.strictObject({
		body: z.strictObject({
			PropertyID: numberId,
			ClientID: numberId,
			ClientRelation: z.string().min(1).describe('Such as Seller or Buyer.'),
		}),
	}),
	'searchProfiles.list': z.strictObject({ clientID: numberId }),
	'searchProfiles.get': z.strictObject({ SearchID: numberId }),
	'searchProfiles.create': z.strictObject({
		body: z
			.strictObject({
				clientid: numberId,
				propInfoCity: z.string().min(1).optional(),
				propInfoZip: z
					.string()
					.regex(/^\d{5}$/)
					.optional(),
				propInfoPropType: z
					.string()
					.min(1)
					.optional()
					.describe('Such as residential or commercial.'),
				propInfoArea: z
					.string()
					.min(1)
					.optional()
					.describe('The area they look in.'),
				propInfoNotes: z.string().min(1).optional(),
				propInfoMinPrice: money.optional(),
				propInfoMaxPrice: money.optional(),
				propInfoMinBaths: money.optional(),
				propInfoMinBeds: money.optional(),
				propInfoRentOwn: z.string().min(1).optional().describe('Rent or own.'),
				propInfoMoving: money
					.optional()
					.describe('In how many months they want to move.'),
				propInfoSqft: money.optional().describe('Square feet.'),
			})
			.refine(
				(v) =>
					Object.entries(v).some(
						([k, x]) => k !== 'clientid' && x !== undefined,
					),
				'Say what the contact is looking for',
			),
	}),
	'searchProfiles.update': z.strictObject({
		body: z
			.strictObject({
				searchID: numberId,
				propCity: z.string().min(1).optional(),
				propZip: z
					.string()
					.regex(/^\d{5}$/)
					.optional(),
				propType: z.string().min(1).optional(),
				propArea: z.string().min(1).optional(),
				propNotes: z.string().min(1).optional(),
				minPrice: money.optional(),
				maxPrice: money.optional(),
				propBath: money.optional(),
				propBed: money.optional(),
				propRentOwn: z.string().min(1).optional(),
				propMoving: money
					.optional()
					.describe('In how many months they want to move.'),
				propSqft: money.optional().describe('Square feet.'),
			})
			.refine(
				(v) =>
					Object.entries(v).some(
						([k, x]) => k !== 'searchID' && x !== undefined,
					),
				'Send at least one field to change',
			),
	}),
	'programs.list': z.strictObject({}),
	'programs.addContacts': z.strictObject({
		body: z.strictObject({ programID: numberId, clientids: clientIds }),
	}),
	'contents.list': z.strictObject({
		Category: z
			.string()
			.min(1)
			.optional()
			.describe('From contents.listCategories.'),
	}),
	'contents.get': z.strictObject({ ContentId: numberId }),
	'contents.listCategories': z.strictObject({}),
	'contents.create': z.strictObject({
		body: z.strictObject({
			Name: z.string().min(1).max(100),
			Html: z.string().min(1),
			Category: z.string().min(1).max(50).optional(),
			Subject: z.string().min(1).max(100).optional(),
		}),
	}),
	'contents.replace': z.strictObject({
		body: z.strictObject({
			ContentId: numberId,
			Name: z.string().min(1).max(100),
			Html: z.string().min(1),
			Category: z.string().min(1).max(50),
			Subject: z.string().min(1).max(100),
		}),
	}),
	'transactions.list': z.strictObject({}),
	'transactions.listNotes': z.strictObject({ transactionID: numberId }),
	'files.attach': z.strictObject({
		body: z
			.strictObject({
				url: wholeUrl.describe('Anyone has to be able to open it.'),
				ClientID: numberId.optional(),
				CLDataID: numberId
					.optional()
					.describe('The CLDataID of a transaction.'),
				Description: z.string().min(1).optional(),
			})
			.refine(
				(v) => (v.ClientID === undefined) !== (v.CLDataID === undefined),
				{ path: ['ClientID'], message: 'Give either ClientID or CLDataID' },
			),
	}),
	'webhookSubscriptions.list': z.strictObject({}),
	'webhookSubscriptions.create': z.strictObject({
		body: z.strictObject({
			EventType: z.enum([
				'contactCreate',
				'contactUpdate',
				'contactDelete',
				'taskCreate',
				'taskUpdate',
				'taskDelete',
				'propertyCreate',
				'propertyUpdate',
				'propertyDelete',
				'noteCreate',
				'noteUpdate',
			]),
			Url: wholeUrl,
			Status: z.enum(['Active', 'Disabled']),
		}),
	}),
	'webhookSubscriptions.replace': z.strictObject({
		body: z.strictObject({
			WebhookID: numberId,
			EventType: z.enum([
				'contactCreate',
				'contactUpdate',
				'contactDelete',
				'taskCreate',
				'taskUpdate',
				'taskDelete',
				'propertyCreate',
				'propertyUpdate',
				'propertyDelete',
				'noteCreate',
				'noteUpdate',
			]),
			Url: wholeUrl,
			Status: z.enum(['Active', 'Disabled']),
		}),
	}),
	'webhookSubscriptions.delete': z.strictObject({ WebhookID: numberId }),
};
export const wiseagentEndpointOutputSchemas = {
	'account.get': z
		.array(
			z.looseObject({
				First: z.string().nullish(),
				Last: z.string().nullish(),
				Email: z.string().nullish(),
			}),
		)
		.min(1),
	'pipelines.list': z.array(
		z.looseObject({ ID: reference.nullish(), Name: z.string().nullish() }),
	),
	'sources.list': z.array(
		z.looseObject({ ID: reference.nullish(), Name: z.string().nullish() }),
	),
	'team.list': z.array(
		z.looseObject({
			InsideTeamId: reference.nullish(),
			Name: z.string().nullish(),
			Phone: z.string().nullish(),
			Cell: z.string().nullish(),
			Email: z.string().nullish(),
			JobTitle: z.string().nullish(),
		}),
	),
	'team.listOutside': z.array(
		z.looseObject({
			TeamMember: z.string().nullish(),
			Email: z.string().nullish(),
			Cell: z.string().nullish(),
			Phone: z.string().nullish(),
		}),
	),
	'contacts.list': z.array(
		z.looseObject({
			ClientID: reference.nullish(),
			CFirst: z.string().nullish(),
			CLast: z.string().nullish(),
			Title: z.string().nullish(),
			Categories: z
				.union([
					z.string(),
					z.array(z.looseObject({ name: z.string().nullish() })),
				])
				.nullish(),
			InsideTeamAssignment: z
				.union([
					z.string(),
					z.array(z.looseObject({ InsideTeamId: reference.nullish() })),
				])
				.nullish(),
			OutsideTeamAssignment: z
				.union([
					z.string(),
					z.array(
						z.looseObject({
							TeamMember: z.string().nullish(),
							LeadStatus: z.string().nullish(),
							Cell: z.string().nullish(),
							Phone: z.string().nullish(),
							Email: z.string().nullish(),
						}),
					),
				])
				.nullish(),
			ContactUrl: z.string().nullish(),
			HomePhone: z.string().nullish(),
			MobilePhone: z.string().nullish(),
			WorkPhone: z.string().nullish(),
			SpouseFirst: z.string().nullish(),
			SpouseLast: z.string().nullish(),
			CEmail: z.string().nullish(),
			Company: z.string().nullish(),
			AddressStreet: z.string().nullish(),
			Source: z.string().nullish(),
			AddressNumber: z.string().nullish(),
			SuiteNo: z.string().nullish(),
			County: z.string().nullish(),
			City: z.string().nullish(),
			State: z.string().nullish(),
			Zip: z.string().nullish(),
			POBox: z.string().nullish(),
			Country: z.string().nullish(),
			Rank: z.string().nullish(),
			Status: z.json().nullish(),
			DtUpdated: z.json().nullish(),
			DateUpdatedUTC: z.json().nullish(),
			DateAddedUTC: z.json().nullish(),
			LastContactDate: z.json().nullish(),
			DateMet: z.json().nullish(),
			Birthday: z.json().nullish(),
			Anniversary: z.json().nullish(),
			HomeSaleAnniversary: z.json().nullish(),
			DNC: flag.nullish(),
			CustomData: z
				.union([
					z.string(),
					z.array(
						z.looseObject({
							Key: z.string().nullish(),
							Value: z.string().nullish(),
						}),
					),
				])
				.nullish(),
			Website: z.string().nullish(),
			SpouseWebsite: z.string().nullish(),
			PreferredPhone: z.string().nullish(),
			SpousePreferredPhone: z.string().nullish(),
			Pipeline: numeric.nullish(),
		}),
	),
	'contacts.count': z.looseObject({ count: numeric.nullish() }),
	'contacts.get': z.array(
		z.looseObject({
			ClientID: reference.nullish(),
			CFirst: z.string().nullish(),
			CLast: z.string().nullish(),
			Title: z.string().nullish(),
			Categories: z
				.union([
					z.string(),
					z.array(z.looseObject({ name: z.string().nullish() })),
				])
				.nullish(),
			InsideTeamAssignment: z
				.union([
					z.string(),
					z.array(z.looseObject({ InsideTeamId: reference.nullish() })),
				])
				.nullish(),
			OutsideTeamAssignment: z
				.union([
					z.string(),
					z.array(
						z.looseObject({
							TeamMember: z.string().nullish(),
							LeadStatus: z.string().nullish(),
							Cell: z.string().nullish(),
							Phone: z.string().nullish(),
							Email: z.string().nullish(),
						}),
					),
				])
				.nullish(),
			ContactUrl: z.string().nullish(),
			HomePhone: z.string().nullish(),
			MobilePhone: z.string().nullish(),
			WorkPhone: z.string().nullish(),
			SpouseFirst: z.string().nullish(),
			SpouseLast: z.string().nullish(),
			CEmail: z.string().nullish(),
			Company: z.string().nullish(),
			AddressStreet: z.string().nullish(),
			Source: z.string().nullish(),
			AddressNumber: z.string().nullish(),
			SuiteNo: z.string().nullish(),
			County: z.string().nullish(),
			City: z.string().nullish(),
			State: z.string().nullish(),
			Zip: z.string().nullish(),
			POBox: z.string().nullish(),
			Country: z.string().nullish(),
			Rank: z.string().nullish(),
			Status: z.json().nullish(),
			DtUpdated: z.json().nullish(),
			DateUpdatedUTC: z.json().nullish(),
			DateAddedUTC: z.json().nullish(),
			LastContactDate: z.json().nullish(),
			DateMet: z.json().nullish(),
			Birthday: z.json().nullish(),
			Anniversary: z.json().nullish(),
			HomeSaleAnniversary: z.json().nullish(),
			DNC: flag.nullish(),
			CustomData: z
				.union([
					z.string(),
					z.array(
						z.looseObject({
							Key: z.string().nullish(),
							Value: z.string().nullish(),
						}),
					),
				])
				.nullish(),
			Website: z.string().nullish(),
			SpouseWebsite: z.string().nullish(),
			PreferredPhone: z.string().nullish(),
			SpousePreferredPhone: z.string().nullish(),
			Pipeline: numeric.nullish(),
		}),
	),
	'contacts.create': z.looseObject({
		success: flag.nullish(),
		data: z
			.looseObject({
				ClientID: reference.nullish(),
				NewContact: z.boolean().nullish(),
			})
			.nullish(),
	}),
	'contacts.update': z.looseObject({ Success: z.string().nullish() }),
	'contacts.assign': z.looseObject({ Success: z.string().nullish() }),
	'contacts.markDoNotCall': z.looseObject({ Success: z.string().nullish() }),
	'contactAddresses.list': z.array(
		z.looseObject({
			ClientAddressID: reference.nullish(),
			ClientID: reference.nullish(),
			AddressType: z.string().nullish(),
			AddressNum: z.string().nullish(),
			Address: z.string().nullish(),
			SuiteNo: z.string().nullish(),
			POBox: z.string().nullish(),
			BldgFloor: z.string().nullish(),
			City: z.string().nullish(),
			State: z.string().nullish(),
			Zip: z.string().nullish(),
			County: z.string().nullish(),
			Country: z.string().nullish(),
			MLS: z.string().nullish(),
			Subdivision: z.json().nullish(),
			Township: z.json().nullish(),
		}),
	),
	'contactAddresses.create': z.looseObject({
		success: flag.nullish(),
		clientAddressID: reference.nullish(),
	}),
	'contactCustomFields.create': z.looseObject({
		success: flag.nullish(),
		ClientCustomID: reference.nullish(),
	}),
	'contactNotes.list': z.array(
		z.looseObject({
			NoteID: reference.nullish(),
			ClientID: reference.nullish(),
			Subject: z.string().nullish(),
			Note: z.string().nullish(),
			NoteDate: z.string().nullish(),
			Locked: flag.nullish(),
			LockDate: z.json().nullish(),
			insideteamid: reference.nullish(),
			Categories: z
				.union([
					z.string(),
					z.array(
						z.looseObject({
							tagName: z.string().nullish(),
							name: z.string().nullish(),
							catID: reference.nullish(),
						}),
					),
				])
				.nullish(),
		}),
	),
	'contactNotes.create': z.looseObject({
		success: flag.nullish(),
		data: z
			.array(
				z.looseObject({
					ClientID: reference.nullish(),
					NoteID: reference.nullish(),
				}),
			)
			.nullish(),
	}),
	'contactNotes.update': z.looseObject({ success: flag.nullish() }),
	'contactNotes.setCategories': z.looseObject({ success: flag.nullish() }),
	'contactNotes.delete': z.looseObject({ success: flag.nullish() }),
	'categories.list': z.looseObject({
		CategoryInfo: z
			.array(
				z.looseObject({
					name: z.string().nullish(),
					id: reference.nullish(),
					clientCount: numeric.nullish(),
				}),
			)
			.nullish(),
	}),
	'categories.count': z.array(
		z.looseObject({
			success: flag.nullish(),
			categorycount: numeric.nullish(),
		}),
	),
	'categories.create': z.looseObject({
		success: flag.nullish(),
		categories: z
			.array(
				z.looseObject({
					catName: z.string().nullish(),
					catID: reference.nullish(),
				}),
			)
			.nullish(),
	}),
	'categories.addContacts': z.looseObject({ success: flag.nullish() }),
	'categories.removeContacts': z.looseObject({ success: flag.nullish() }),
	'vendors.list': z.array(
		z.looseObject({
			VendorID: reference.nullish(),
			Company: z.string().nullish(),
			ContactName: z.string().nullish(),
			AlternateContact: z.string().nullish(),
			Address: z.string().nullish(),
			City: z.string().nullish(),
			State: z.string().nullish(),
			Zip: z.string().nullish(),
			Phone: z.string().nullish(),
			ContactPhone: z.string().nullish(),
			Fax: z.string().nullish(),
			Email: z.string().nullish(),
			Url: z.string().nullish(),
			Type: z.string().nullish(),
		}),
	),
	'calls.list': z.looseObject({
		Data: z
			.array(
				z.looseObject({
					CallId: reference.nullish(),
					Completed: flag.nullish(),
					FlagImportant: flag.nullish(),
					Reason: z.string().nullish(),
					AssignedTo: z.string().nullish(),
					InsideTeamId: reference.nullish(),
					DateAdded: z.string().nullish(),
					NextContactDate: z.string().nullish(),
					ClientId: reference.nullish(),
					CallType: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'calls.create': z.looseObject({
		success: flag.nullish(),
		id: reference.nullish(),
	}),
	'calls.update': z.looseObject({
		success: flag.nullish(),
		id: reference.nullish(),
	}),
	'calls.delete': z.looseObject({ success: flag.nullish() }),
	'tasks.list': z.looseObject({
		Page: numeric.nullish(),
		TotalCount: numeric.nullish(),
		Data: z
			.array(
				z.looseObject({
					TaskID: reference.nullish(),
					TaskDue: z.string().nullish(),
					Completed: flag.nullish(),
					Priority: z.string().nullish(),
					Description: z.string().nullish(),
					AssignedTo: z.string().nullish(),
					InsideTeamId: reference.nullish(),
					DateCreated: z.string().nullish(),
					DateModified: z.string().nullish(),
					EstimatedTime: z.string().nullish(),
					CompletedDate: z.string().nullish(),
					ContactID: reference.nullish(),
				}),
			)
			.nullish(),
	}),
	'tasks.create': z.looseObject({
		success: flag.nullish(),
		TaskID: reference.nullish(),
	}),
	'tasks.update': z.looseObject({
		success: flag.nullish(),
		TaskID: reference.nullish(),
	}),
	'tasks.delete': z.looseObject({ success: flag.nullish() }),
	'calendar.list': z.array(
		z.looseObject({
			PlannerID: reference.nullish(),
			Subject: z.string().nullish(),
			Memo: z.json().nullish(),
			StartDate: z.string().nullish(),
			EndDate: z.string().nullish(),
			AllDayEvent: flag.nullish(),
			Completed: flag.nullish(),
			EventColor: z.string().nullish(),
			EventIcon: z.string().nullish(),
			location: z.string().nullish(),
			InsideTeamID: reference.nullish(),
			Attendees: z.string().nullish(),
		}),
	),
	'calendar.createEvent': z.looseObject({ success: flag.nullish() }),
	'properties.list': z.array(
		z.looseObject({
			PropertyID: reference.nullish(),
			StreetNum: z.string().nullish(),
			Street: z.string().nullish(),
			City: z.string().nullish(),
			State: z.string().nullish(),
			PostalCode: z.string().nullish(),
			Subdivision: z.string().nullish(),
			County: z.string().nullish(),
			POBox: z.string().nullish(),
			Country: z.string().nullish(),
			Suite: z.string().nullish(),
			WebLink: z.string().nullish(),
			LotNum: z.string().nullish(),
			MLS: z.string().nullish(),
			primaryPhoto: z.string().nullish(),
			Details: z
				.looseObject({
					ListingPrice: numeric.nullish(),
					LastSalePrice: numeric.nullish(),
					YearBuilt: z.string().nullish(),
					TaxesAnnual: z.string().nullish(),
					HOAAnnual: z.string().nullish(),
					NumBedrooms: z.string().nullish(),
					NumBathrooms: z.string().nullish(),
					NumHalfBathrooms: z.string().nullish(),
					SquareFt: z.string().nullish(),
					LotSize: z.string().nullish(),
					DateListed: z.string().nullish(),
					PropertyType: z.string().nullish(),
					ListingStatus: z.string().nullish(),
					DiningRooms: z.string().nullish(),
					DiningRoomDesc: z.string().nullish(),
					LivingRooms: z.string().nullish(),
					LivingRoomDesc: z.string().nullish(),
					InteriorFeaturesDesc: z.string().nullish(),
					ExteriorFeaturesDesc: z.string().nullish(),
					StyleDesc: z.string().nullish(),
					DesignDesc: z.string().nullish(),
					Fireplaces: z.string().nullish(),
					Stories: z.string().nullish(),
					Garage: z.string().nullish(),
					AgentName: z.string().nullish(),
					AgentPhone: z.string().nullish(),
					AgentEmail: z.string().nullish(),
					AgentID: reference.nullish(),
					BrokerName: z.string().nullish(),
					BrokerEmail: z.string().nullish(),
					BrokerPhone: z.string().nullish(),
					OfficeName: z.string().nullish(),
					OfficeEmail: z.string().nullish(),
					OfficePhone: z.string().nullish(),
					OfficeID: reference.nullish(),
					FranchiseName: z.string().nullish(),
					FranchiseEmail: z.string().nullish(),
					FranchisePhone: z.string().nullish(),
					Description: z.string().nullish(),
					SchoolDistrict: z.string().nullish(),
					Township: z.string().nullish(),
					BuyerAgent_Commission: z.string().nullish(),
					BuyerAgent_Concession: z.string().nullish(),
					SellerAgent_Commission: z.string().nullish(),
					SellerAgent_Concession: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'properties.get': z.looseObject({
		PropertyID: reference.nullish(),
		StreetNum: z.string().nullish(),
		Street: z.string().nullish(),
		City: z.string().nullish(),
		State: z.string().nullish(),
		PostalCode: z.string().nullish(),
		Subdivision: z.string().nullish(),
		County: z.string().nullish(),
		POBox: z.string().nullish(),
		Country: z.string().nullish(),
		Suite: z.string().nullish(),
		WebLink: z.string().nullish(),
		LotNum: z.string().nullish(),
		MLS: z.string().nullish(),
		primaryPhoto: z.string().nullish(),
		Details: z
			.looseObject({
				ListingPrice: numeric.nullish(),
				LastSalePrice: numeric.nullish(),
				YearBuilt: z.string().nullish(),
				TaxesAnnual: z.string().nullish(),
				HOAAnnual: z.string().nullish(),
				NumBedrooms: z.string().nullish(),
				NumBathrooms: z.string().nullish(),
				NumHalfBathrooms: z.string().nullish(),
				SquareFt: z.string().nullish(),
				LotSize: z.string().nullish(),
				DateListed: z.string().nullish(),
				PropertyType: z.string().nullish(),
				ListingStatus: z.string().nullish(),
				DiningRooms: z.string().nullish(),
				DiningRoomDesc: z.string().nullish(),
				LivingRooms: z.string().nullish(),
				LivingRoomDesc: z.string().nullish(),
				InteriorFeaturesDesc: z.string().nullish(),
				ExteriorFeaturesDesc: z.string().nullish(),
				StyleDesc: z.string().nullish(),
				DesignDesc: z.string().nullish(),
				Fireplaces: z.string().nullish(),
				Stories: z.string().nullish(),
				Garage: z.string().nullish(),
				AgentName: z.string().nullish(),
				AgentPhone: z.string().nullish(),
				AgentEmail: z.string().nullish(),
				AgentID: reference.nullish(),
				BrokerName: z.string().nullish(),
				BrokerEmail: z.string().nullish(),
				BrokerPhone: z.string().nullish(),
				OfficeName: z.string().nullish(),
				OfficeEmail: z.string().nullish(),
				OfficePhone: z.string().nullish(),
				OfficeID: reference.nullish(),
				FranchiseName: z.string().nullish(),
				FranchiseEmail: z.string().nullish(),
				FranchisePhone: z.string().nullish(),
				Description: z.string().nullish(),
				SchoolDistrict: z.string().nullish(),
				Township: z.string().nullish(),
				BuyerAgent_Commission: z.string().nullish(),
				BuyerAgent_Concession: z.string().nullish(),
				SellerAgent_Commission: z.string().nullish(),
				SellerAgent_Concession: z.string().nullish(),
			})
			.nullish(),
	}),
	'properties.create': z.looseObject({
		status: z.string().nullish(),
		data: z.looseObject({ propertyId: reference.nullish() }).nullish(),
	}),
	'properties.update': z.looseObject({
		status: z.string().nullish(),
		data: z.looseObject({ propertyId: reference.nullish() }).nullish(),
	}),
	'properties.delete': z.looseObject({ success: flag.nullish() }),
	'properties.addPhotos': z.looseObject({
		status: z.string().nullish(),
		data: z.looseObject({ message: z.string().nullish() }).nullish(),
	}),
	'properties.connectContact': z.looseObject({
		status: z.string().nullish(),
		data: z.looseObject({ message: z.string().nullish() }).nullish(),
	}),
	'searchProfiles.list': z.looseObject({
		propertySearchCriteria: z
			.array(
				z.looseObject({
					SearchID: reference.nullish(),
					propCity: z.string().nullish(),
					propZip: z.string().nullish(),
					propType: z.string().nullish(),
					propArea: z.string().nullish(),
					propNotes: z.string().nullish(),
					minPrice: numeric.nullish(),
					maxPrice: numeric.nullish(),
					propBath: numeric.nullish(),
					propBed: numeric.nullish(),
					propRentOwn: z.string().nullish(),
					propMoving: numeric.nullish(),
					propSqft: numeric.nullish(),
				}),
			)
			.nullish(),
	}),
	'searchProfiles.get': z.looseObject({
		propCity: z.string().nullish(),
		propZip: z.string().nullish(),
		propType: z.string().nullish(),
		propArea: z.string().nullish(),
		propNotes: z.string().nullish(),
		minPrice: numeric.nullish(),
		maxPrice: numeric.nullish(),
		propBath: numeric.nullish(),
		propBed: numeric.nullish(),
		propRentOwn: z.string().nullish(),
		propMoving: numeric.nullish(),
		propSqft: numeric.nullish(),
	}),
	'searchProfiles.create': z.looseObject({
		success: flag.nullish(),
		clientid: reference.nullish(),
		searchID: reference.nullish(),
	}),
	'searchProfiles.update': z.looseObject({ success: flag.nullish() }),
	'programs.list': z.array(
		z.looseObject({
			ProgramName: z.string().nullish(),
			ProgramID: reference.nullish(),
		}),
	),
	'programs.addContacts': z.looseObject({ success: flag.nullish() }),
	'contents.list': z.looseObject({
		data: z
			.array(
				z.looseObject({
					Id: reference.nullish(),
					Name: z.string().nullish(),
					Category: z.string().nullish(),
					Subject: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'contents.get': z.looseObject({
		data: z
			.array(
				z.looseObject({
					Id: reference.nullish(),
					Name: z.string().nullish(),
					Category: z.string().nullish(),
					Subject: z.string().nullish(),
					Html: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'contents.listCategories': z.looseObject({
		data: z.array(z.looseObject({ Category: z.string().nullish() })).nullish(),
	}),
	'contents.create': z.looseObject({
		success: flag.nullish(),
		ContentId: reference.nullish(),
	}),
	'contents.replace': z.looseObject({
		success: flag.nullish(),
		ContentId: reference.nullish(),
	}),
	'transactions.list': z.array(
		z.looseObject({
			CLName: z.string().nullish(),
			CLDataID: reference.nullish(),
			deleted: flag.nullish(),
			Completed: flag.nullish(),
			CompletedDate: z.string().nullish(),
		}),
	),
	'transactions.listNotes': z.looseObject({
		Notes: z
			.array(
				z.looseObject({
					NoteMemo: z.string().nullish(),
					NoteDate: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'files.attach': z.looseObject({
		status: z.string().nullish(),
		data: z.looseObject({ message: z.string().nullish() }).nullish(),
	}),
	'webhookSubscriptions.list': z.looseObject({
		Data: z
			.array(
				z.looseObject({
					WebhookID: reference.nullish(),
					EventType: z.string().nullish(),
					Status: z.string().nullish(),
					Url: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'webhookSubscriptions.create': z.looseObject({ success: flag.nullish() }),
	'webhookSubscriptions.replace': z.looseObject({ success: flag.nullish() }),
	'webhookSubscriptions.delete': z.looseObject({ success: flag.nullish() }),
};
