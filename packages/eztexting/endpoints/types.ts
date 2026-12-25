import { z } from 'zod';

// Ids come back as text or numbers, depending on the call. Both are taken as input.
const id = z.union([z.string().min(1), z.number()]);
// A day that the calendar does not have, such as 2027-02-30, is refused.
const when = z.string().refine((text) => {
	const day =
		/^(?<year>\d{4})-(?<month>\d\d)-(?<date>\d\d)/.exec(text)?.groups ??
		/^(?<month>\d\d)-(?<date>\d\d)-(?<year>\d{4})/.exec(text)?.groups;
	if (!day) return true;
	const { year, month, date } = day;
	const real = new Date(
		Date.UTC(Number(year), Number(month) - 1, Number(date)),
	);
	return (
		real.getUTCMonth() + 1 === Number(month) &&
		real.getUTCDate() === Number(date)
	);
}, 'This day does not exist');
// The vendor leaves the shape of these objects open: customers and integrations name the keys.
const map = z.record(z.string(), z.json());

const contactGroupRecord = z.looseObject({
	id: z.string().nullish(),
	name: z.string().nullish(),
	note: z.string().nullish(),
	contactsCount: z.number().nullish(),
});
const contactRecord = z.looseObject({
	phoneNumber: z.string().nullish(),
	firstName: z.string().nullish(),
	lastName: z.string().nullish(),
	email: z.string().nullish(),
	note: z.string().nullish(),
	custom1: z.string().nullish(),
	custom2: z.string().nullish(),
	custom3: z.string().nullish(),
	custom4: z.string().nullish(),
	custom5: z.string().nullish(),
	source: z.number().nullish(),
	values: z.record(z.string(), z.string().nullable()).nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	optOut: z.boolean().nullish(),
	groups: z.array(contactGroupRecord).nullish(),
});
const mediaFileRecord = z.looseObject({
	id: z.string().nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	url: z.string().nullish(),
	uploadAt: z.string().nullish(),
});
const keywordNameRecord = z.looseObject({
	id: z.number().nullish(),
	keyword: z.string().nullish(),
});

export const eztextingEndpointInputSchemas = {
	'messages.send': z.strictObject({
		message: z.string().optional().describe('Text of the message'),
		companyName: z
			.string()
			.optional()
			.describe('Your business name, shown in brackets before the text'),
		sendAt: when
			.optional()
			.describe(
				'When to send, with a time zone offset, such as 2027-11-20T09:00:00-08:00. Left out, it goes now.',
			),
		mediaFileId: z
			.string()
			.min(1)
			.optional()
			.describe('File from media.create to attach'),
		mediaUrl: z
			.string()
			.optional()
			.describe(
				'Public address of a picture, video or audio file of up to 5 MB',
			),
		messageTemplateId: z.string().min(1).optional().describe('Template to use'),
		fromNumber: z
			.string()
			.optional()
			.describe('Your number to send from. Needed only when you have several.'),
		toNumbers: z
			.array(z.string())
			.optional()
			.describe('Phone numbers to text, as 11 digits'),
		groupIds: z
			.array(z.string().min(1))
			.optional()
			.describe('Contact groups to text'),
		strictValidation: z
			.boolean()
			.optional()
			.describe(
				'true refuses the call when any number is wrong. false skips wrong numbers without telling you.',
			),
		messageType: z
			.enum(['SMS', 'MMS'])
			.optional()
			.describe(
				'SMS or MMS. Left out, EZ Texting picks, and long texts go as MMS for 3 credits.',
			),
	}),
	'messages.list': z.strictObject({
		page: z.number().int().min(0).optional().describe('Page number, from 0'),
		size: z
			.union([
				z.literal(10),
				z.literal(20),
				z.literal(50),
				z.literal(100),
				z.literal(200),
			])
			.optional()
			.describe('Results per page. Default 20.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Field and direction, such as created,desc. Fields: created or id',
			),
		userNumber: z.string().optional().describe('Your number, as 11 digits'),
		contactNumber: z
			.string()
			.optional()
			.describe("The contact's number, as 11 digits"),
		messageId: z
			.string()
			.min(1)
			.optional()
			.describe('Message ID from messages.send'),
		unread: z
			.boolean()
			.optional()
			.describe('Only unread (true) or read (false)'),
		deleted: z.boolean().optional().describe('Include deleted messages'),
		pending: z.boolean().optional().describe('Include messages not sent yet'),
		incoming: z
			.boolean()
			.optional()
			.describe('Only received (true) or sent (false) ones'),
		textQuery: z.string().optional().describe('Text in the message'),
		group: z
			.boolean()
			.optional()
			.describe('Only group sends (true) or single ones (false)'),
		type: z.string().optional().describe('sms or mms'),
		optType: z.string().optional().describe('optIn, optOut or none'),
		deliveryState: z
			.string()
			.optional()
			.describe(
				'Delivery states, separated by commas, such as DELIVERED,NOT_DELIVERED',
			),
		sentAfter: when
			.optional()
			.describe('Sent after this time, such as 2026-11-05T00:00:00Z'),
		sentBefore: when
			.optional()
			.describe('Sent before this time, such as 2026-11-05T00:00:00Z'),
	}),
	'messages.get': z.strictObject({
		id: z.string().min(1).describe('Message ID from messages.send'),
	}),
	'messages.remove': z.strictObject({
		ids: z.array(id).describe('Message IDs from messages.send'),
	}),
	'messages.listScheduled': z.strictObject({
		page: z.number().int().min(0).optional().describe('Page number, from 0'),
		size: z
			.union([
				z.literal(10),
				z.literal(20),
				z.literal(50),
				z.literal(100),
				z.literal(200),
			])
			.optional()
			.describe('Results per page. Default 20.'),
		sort: z
			.string()
			.optional()
			.describe('Field and direction, such as created,desc'),
		sentAfter: when.optional().describe('Sent after this day, as MM-dd-yyyy'),
		sentBefore: when.optional().describe('Sent before this day, as MM-dd-yyyy'),
	}),
	'messageReports.get': z.strictObject({
		id: z.string().min(1).describe('Message ID from messages.send'),
	}),
	'messageReports.listDelivery': z.strictObject({
		id: z.string().min(1).describe('Message ID from messages.send'),
		page: z.number().int().min(0).optional().describe('Page number, from 0'),
		size: z
			.union([
				z.literal(10),
				z.literal(20),
				z.literal(50),
				z.literal(100),
				z.literal(200),
			])
			.optional()
			.describe('Results per page. Default 20.'),
		sort: z
			.string()
			.optional()
			.describe('Field and direction, such as created,desc'),
		status: z
			.enum(['delivered', 'bounced', 'queued', 'not_sent'])
			.describe('Which people to list'),
	}),
	'messageReports.listEngagement': z.strictObject({
		id: z.string().min(1).describe('Message ID from messages.send'),
		page: z.number().int().min(0).optional().describe('Page number, from 0'),
		size: z
			.union([
				z.literal(10),
				z.literal(20),
				z.literal(50),
				z.literal(100),
				z.literal(200),
			])
			.optional()
			.describe('Results per page. Default 20.'),
		sort: z
			.string()
			.optional()
			.describe('Field and direction, such as created,desc'),
		status: z
			.enum(['replied', 'opted_out', 'no_action'])
			.describe('Which people to list'),
	}),
	'messageReports.listClicks': z.strictObject({
		id: z.string().min(1).describe('Message ID from messages.send'),
		page: z.number().int().min(0).optional().describe('Page number, from 0'),
		size: z
			.union([
				z.literal(10),
				z.literal(20),
				z.literal(50),
				z.literal(100),
				z.literal(200),
			])
			.optional()
			.describe('Results per page. Default 20.'),
		sort: z
			.string()
			.optional()
			.describe('Field and direction, such as created,desc'),
		status: z.enum(['clicked', 'not_clicked']).describe('Which people to list'),
		fullUrl: z.string().describe('The full link'),
	}),
	'conversations.list': z.strictObject({
		page: z.number().int().min(0).optional().describe('Page number, from 0'),
		size: z
			.union([
				z.literal(10),
				z.literal(20),
				z.literal(50),
				z.literal(100),
				z.literal(200),
			])
			.optional()
			.describe('Results per page. Default 20.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Field and direction, such as created,desc. Fields: created or contactNumber',
			),
		unread: z
			.boolean()
			.optional()
			.describe('Only unread (true) or read (false)'),
		from: z
			.string()
			.optional()
			.describe('Your number the conversation is with'),
		archived: z
			.boolean()
			.optional()
			.describe('Only archived (true) or open (false) ones'),
		optType: z.string().optional().describe('optIn, optOut or none'),
		query: z
			.string()
			.optional()
			.describe("Text in the contact's name, number or last message"),
	}),
	'conversations.listMessages': z.strictObject({
		userNumber: z.string().describe('Your EZ Texting number, as 11 digits'),
		contactNumber: z.string().describe("The contact's number, as 11 digits"),
		page: z.number().int().min(0).optional().describe('Page number, from 0'),
		size: z
			.union([
				z.literal(10),
				z.literal(20),
				z.literal(50),
				z.literal(100),
				z.literal(200),
			])
			.optional()
			.describe('Results per page. Default 20.'),
		sort: z
			.string()
			.optional()
			.describe('Field and direction, such as created,desc'),
	}),
	'conversations.archive': z.strictObject({
		userNumber: z.string().describe('Your EZ Texting number, as 11 digits'),
		contactNumber: z.string().describe("The contact's number, as 11 digits"),
	}),
	'conversations.restore': z.strictObject({
		userNumber: z.string().describe('Your EZ Texting number, as 11 digits'),
		contactNumber: z.string().describe("The contact's number, as 11 digits"),
	}),
	'conversations.markRead': z.strictObject({
		idList: z
			.array(z.string())
			.describe(
				'IDs of single messages, from messages.list or conversations.listMessages. A message ID from messages.send does nothing here.',
			),
	}),
	'conversations.markUnread': z.strictObject({
		idList: z
			.array(z.string())
			.describe(
				'IDs of single messages, from messages.list or conversations.listMessages. A message ID from messages.send does nothing here.',
			),
	}),
	'contacts.list': z.strictObject({
		page: z.number().int().min(0).optional().describe('Page number, from 0'),
		size: z
			.union([
				z.literal(10),
				z.literal(20),
				z.literal(50),
				z.literal(100),
				z.literal(200),
			])
			.optional()
			.describe('Results per page. Default 20.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Field and direction, such as created,desc. Fields: createdAt, firstName, lastName, phoneNumber or email',
			),
		phoneNumber: z.string().optional().describe('Part of the phone number'),
		firstName: z.string().optional().describe('Part of the first name'),
		lastName: z.string().optional().describe('Part of the last name'),
		email: z.string().optional().describe('Part of the email address'),
		source: z
			.string()
			.optional()
			.describe(
				'How the contact was added: Unknown, WebInterface, Upload, WebWidget, API or Keyword',
			),
		optOut: z
			.boolean()
			.optional()
			.describe('Only people who opted out (true) or did not (false)'),
		groupName: z.string().optional().describe('Part of a group name'),
	}),
	'contacts.get': z.strictObject({
		phoneNumber: z
			.string()
			.describe('Phone number as 11 digits, such as 15551234567'),
	}),
	'contacts.save': z.strictObject({
		phoneNumber: z
			.string()
			.describe('Phone number as 11 digits, such as 15551234567'),
		firstName: z.string().max(20).optional().describe('First name'),
		lastName: z.string().max(20).optional().describe('Last name'),
		email: z.string().optional().describe('Email address'),
		note: z.string().max(200).optional().describe('Notes'),
		custom1: z.string().max(20).optional().describe('Custom value 1'),
		custom2: z.string().max(20).optional().describe('Custom value 2'),
		custom3: z.string().max(20).optional().describe('Custom value 3'),
		custom4: z.string().max(20).optional().describe('Custom value 4'),
		custom5: z.string().max(20).optional().describe('Custom value 5'),
		values: z
			.record(z.string(), z.string())
			.optional()
			.describe(
				'Custom fields by label without spaces, such as LastVisit. Dates as MM-dd-yyyy.',
			),
		groupIdsAdd: z.array(z.string()).optional().describe('Groups to add to'),
	}),
	'contacts.saveMany': z.strictObject({
		contacts: z
			.array(
				z.strictObject({
					phoneNumber: z
						.string()
						.describe('Phone number as 11 digits, such as 15551234567'),
					firstName: z
						.string()
						.min(1)
						.max(255)
						.optional()
						.describe('First name'),
					lastName: z.string().min(1).max(255).optional().describe('Last name'),
					email: z.string().optional().describe('Email address'),
					note: z.string().max(500).optional().describe('Notes'),
					custom1: z.string().max(255).optional().describe('Custom value 1'),
					custom2: z.string().max(255).optional().describe('Custom value 2'),
					custom3: z.string().max(255).optional().describe('Custom value 3'),
					custom4: z.string().max(255).optional().describe('Custom value 4'),
					custom5: z.string().max(255).optional().describe('Custom value 5'),
					values: z
						.record(z.string(), z.string())
						.optional()
						.describe(
							'Custom fields by label without spaces, such as LastVisit. Dates as MM-dd-yyyy.',
						),
				}),
			)
			.describe('Contacts to create or update'),
		groupIdsAdd: z.array(z.string()).optional().describe('Groups to add to'),
	}),
	'contacts.remove': z.strictObject({
		phoneNumber: z
			.string()
			.describe('Phone number as 11 digits, such as 15551234567'),
	}),
	'groups.list': z.strictObject({
		page: z.number().int().min(0).optional().describe('Page number, from 0'),
		size: z
			.union([
				z.literal(10),
				z.literal(20),
				z.literal(50),
				z.literal(100),
				z.literal(200),
			])
			.optional()
			.describe('Results per page. Default 20.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Field and direction, such as created,desc. Fields: created, name or id',
			),
		name: z.string().optional().describe('Part of the name'),
	}),
	'groups.get': z.strictObject({ id: z.string().min(1) }),
	'groups.create': z.strictObject({
		name: z
			.string()
			.min(1)
			.max(25)
			.describe('The group name, max length 25 chars'),
		note: z
			.string()
			.max(500)
			.optional()
			.describe('Notes related to contact group'),
		phoneNumbers: z
			.array(z.string())
			.optional()
			.describe('Phone numbers to put in it, as 11 digits'),
		groupIds: z
			.array(z.string().min(1))
			.optional()
			.describe('Groups whose contacts go into this one'),
		strictValidation: z
			.boolean()
			.optional()
			.describe(
				'true refuses the call when any number is wrong. false skips wrong numbers without telling you.',
			),
	}),
	'groups.update': z.strictObject({
		id: z.string().min(1),
		name: z
			.string()
			.min(1)
			.max(25)
			.describe('The group name, max length 25 chars'),
		note: z.string().max(500).describe('Notes related to contact group'),
	}),
	'groups.remove': z.strictObject({ id: z.string().min(1) }),
	'groups.addContacts': z.strictObject({
		id: z.string().min(1),
		phoneNumbers: z.array(z.string()).describe('Phone numbers as 11 digits'),
	}),
	'groups.removeContacts': z.strictObject({
		id: z.string().min(1),
		phoneNumbers: z.array(z.string()).describe('Phone numbers as 11 digits'),
	}),
	'contactFields.list': z.strictObject({
		page: z.number().int().min(0).optional().describe('Page number, from 0'),
		size: z
			.union([
				z.literal(10),
				z.literal(20),
				z.literal(50),
				z.literal(100),
				z.literal(200),
			])
			.optional()
			.describe('Results per page. Default 20.'),
		sort: z
			.string()
			.optional()
			.describe('Field and direction, such as created,desc'),
	}),
	'contactFields.create': z.strictObject({
		name: z.string().optional().describe('Field name'),
		label: z
			.string()
			.min(1)
			.max(20)
			.describe('Name people see. Without spaces it is the key in values.'),
		type: z
			.string()
			.min(1)
			.describe('Kind of field, as contactFields.list shows it, such as Date'),
	}),
	'contactFields.update': z.strictObject({
		id: z.string().min(1),
		name: z.string().optional().describe('Field name'),
		label: z
			.string()
			.min(1)
			.max(20)
			.describe('Name people see. Without spaces it is the key in values.'),
		type: z
			.string()
			.min(1)
			.describe('Kind of field, as contactFields.list shows it, such as Date'),
	}),
	'contactFields.remove': z.strictObject({ id: z.string().min(1) }),
	'blocks.create': z.strictObject({
		phoneNumbers: z.array(z.string()).describe('Phone numbers as 11 digits'),
	}),
	'templates.list': z.strictObject({
		page: z.number().int().min(0).optional().describe('Page number, from 0'),
		size: z
			.union([
				z.literal(10),
				z.literal(20),
				z.literal(50),
				z.literal(100),
				z.literal(200),
			])
			.optional()
			.describe('Results per page. Default 20.'),
		sort: z
			.string()
			.optional()
			.describe('Field and direction, such as created,desc'),
		name: z.string().optional().describe('The exact name'),
		nameContains: z.string().optional().describe('Part of the name'),
	}),
	'templates.get': z.strictObject({ id: z.string().min(1) }),
	'templates.create': z.strictObject({
		name: z.string().min(1).describe('Message template name'),
		companyName: z
			.string()
			.optional()
			.describe('Your business name, shown in brackets before the text'),
		message: z.string().min(1).describe('Text of the message'),
		mediaFileId: z
			.string()
			.min(1)
			.optional()
			.describe('File from media.create to attach'),
		mediaFileUrl: z
			.string()
			.optional()
			.describe('Public address of a file to attach'),
	}),
	'templates.update': z.strictObject({
		id: z.string().min(1),
		name: z.string().min(1).describe('Message template name'),
		companyName: z
			.string()
			.optional()
			.describe('Your business name, shown in brackets before the text'),
		message: z.string().min(1).describe('Text of the message'),
		mediaFileId: z
			.string()
			.min(1)
			.optional()
			.describe('File from media.create to attach'),
		mediaFileUrl: z
			.string()
			.optional()
			.describe('Public address of a file to attach'),
	}),
	'templates.remove': z.strictObject({ id: z.string().min(1) }),
	'media.list': z.strictObject({
		page: z.number().int().min(0).optional().describe('Page number, from 0'),
		size: z
			.union([
				z.literal(10),
				z.literal(20),
				z.literal(50),
				z.literal(100),
				z.literal(200),
			])
			.optional()
			.describe('Results per page. Default 20.'),
		sort: z
			.string()
			.optional()
			.describe('Field and direction, such as created,desc'),
		type: z.string().optional().describe('image, video or audio'),
	}),
	'media.get': z.strictObject({ id: z.string().min(1) }),
	'media.create': z.strictObject({
		mediaUrl: z
			.string()
			.min(1)
			.describe(
				'Public address of a picture, video or audio file of up to 5 MB',
			),
	}),
	'media.remove': z.strictObject({ id: z.string().min(1) }),
	'keywords.list': z.strictObject({
		page: z.number().int().min(0).optional().describe('Page number, from 0'),
		size: z
			.union([
				z.literal(10),
				z.literal(20),
				z.literal(50),
				z.literal(100),
				z.literal(200),
			])
			.optional()
			.describe('Results per page. Default 20.'),
		sort: z
			.string()
			.optional()
			.describe(
				'Field and direction, such as created,desc. Fields: createdAt or keyword',
			),
	}),
	'keywords.get': z.strictObject({
		keyword: z.string().describe('The keyword, such as JOIN'),
	}),
	'keywords.check': z.strictObject({
		keyword: z.string().describe('The keyword, such as JOIN'),
	}),
	'keywords.update': z.strictObject({
		keyword: z.string().describe('The keyword, such as JOIN'),
		doubleOptInEnabled: z
			.boolean()
			.optional()
			.describe('Ask people to confirm before they are opted in'),
		doubleOptInMessage: z
			.string()
			.optional()
			.describe('Text that asks them to confirm'),
		joinMessage: z
			.string()
			.optional()
			.describe('Text people get after they opt in'),
		forwardEmails: z
			.array(z.string())
			.optional()
			.describe('Email addresses told about each opt-in'),
		forwardUrl: z
			.string()
			.optional()
			.describe('Address told about each opt-in'),
		contactGroupIds: z.array(id).optional().describe('Groups people join'),
	}),
	'keywords.acquire': z.strictObject({
		keyword: z.string().describe('The keyword, such as JOIN'),
		creditCardLastFour: z
			.string()
			.describe('Last 4 digits of the card on file'),
	}),
	'keywords.buy': z.strictObject({
		keyword: z.string().describe('The keyword, such as JOIN'),
		creditCardLastFour: z
			.string()
			.describe('Last 4 digits of the card on file'),
	}),
	'keywords.release': z.strictObject({
		keyword: z.string().describe('The keyword, such as JOIN'),
	}),
	'credits.get': z.strictObject({}),
	'credits.buy': z.strictObject({
		credits: z
			.number()
			.int()
			.optional()
			.describe('Amount of credits to purchase'),
		couponCode: z.string().optional().describe('Coupon code'),
		creditCardLastFour: z
			.string()
			.describe('Last 4 digits of the card on file'),
	}),
	'webhooks.list': z.strictObject({
		page: z.number().int().min(0).optional().describe('Page number, from 0'),
		size: z
			.union([
				z.literal(10),
				z.literal(20),
				z.literal(50),
				z.literal(100),
				z.literal(200),
			])
			.optional()
			.describe('Results per page. Default 20.'),
		sort: z
			.string()
			.optional()
			.describe('Field and direction, such as created,desc. Fields: created'),
	}),
	'webhooks.get': z.strictObject({ id: z.string().min(1) }),
	'webhooks.create': z.strictObject({
		type: z
			.enum(['inbound_text.received', 'keyword.opt_in', 'contact.created'])
			.describe('Which event to send'),
		callbackUrl: z
			.string()
			.min(1)
			.describe('HTTPS address that gets the events'),
		secret: z
			.string()
			.optional()
			.describe(
				'Random text of 32 or more characters. EZ Texting signs events with it.',
			),
	}),
	'webhooks.remove': z.strictObject({ id: z.string().min(1) }),
};

// Outputs keep fields the vendor adds later. Only what every reply carries is required.
export const eztextingEndpointOutputSchemas = {
	'messages.send': z.looseObject({ id: z.string() }),
	'messages.list': z.looseObject({
		content: z.array(
			z.looseObject({
				id: z.string().nullish(),
				userNumber: z.string().nullish(),
				contactNumber: z.string().nullish(),
				inbound: z.boolean().nullish(),
				message: z.string().nullish(),
				mediaUrl: z.string().nullish(),
				sentAt: z.string().nullish(),
				optIn: z.boolean().nullish(),
				optOut: z.boolean().nullish(),
				status: z.string().nullish(),
				deliveryState: z.string().nullish(),
				type: z.string().nullish(),
				group: z.boolean().nullish(),
				messageGroupId: z.string().nullish(),
			}),
		),
		number: z.number().nullish(),
		size: z.number().nullish(),
		totalElements: z.number().nullish(),
		totalPages: z.number().nullish(),
		numberOfElements: z.number().nullish(),
	}),
	'messages.get': z.looseObject({
		groups: z.array(contactGroupRecord).nullish(),
		contacts: z.array(contactRecord).nullish(),
		recipientsCount: z.number().nullish(),
		credits: z.number().nullish(),
		fromNumber: z.string().nullish(),
		sentOn: z.string().nullish(),
		type: z.string().nullish(),
	}),
	'messages.remove': z.null().nullable(),
	'messages.listScheduled': z.looseObject({
		content: z.array(z.looseObject({ id: z.number().nullish() })),
		number: z.number().nullish(),
		size: z.number().nullish(),
		totalElements: z.number().nullish(),
		totalPages: z.number().nullish(),
		numberOfElements: z.number().nullish(),
	}),
	'messageReports.get': z.looseObject({
		delivery: z.record(
			z.string(),
			z
				.looseObject({
					label: z.string().nullish(),
					data: z.number().nullish(),
					percentage: z.number().nullish(),
				})
				.nullable(),
		),
		engagement: z
			.record(
				z.string(),
				z
					.looseObject({
						label: z.string().nullish(),
						data: z.number().nullish(),
						percentage: z.number().nullish(),
					})
					.nullable(),
			)
			.nullish(),
		links: z
			.array(
				z.looseObject({
					longUrl: z.string().nullish(),
					shortUrl: z.string().nullish(),
					clicks: z.number().nullish(),
					clickRate: z.number().nullish(),
					total: z.number().nullish(),
					detailed: z
						.array(
							z.record(
								z.string(),
								z
									.looseObject({
										hits: z.number().nullish(),
										lastDate: z.string().nullish(),
									})
									.nullable(),
							),
						)
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'messageReports.listDelivery': z.looseObject({
		content: z.array(
			z.looseObject({
				phoneNumber: z.string().nullish(),
				firstName: z.string().nullish(),
				lastName: z.string().nullish(),
				lastDate: z.string().nullish(),
			}),
		),
		number: z.number().nullish(),
		size: z.number().nullish(),
		totalElements: z.number().nullish(),
		totalPages: z.number().nullish(),
		numberOfElements: z.number().nullish(),
	}),
	'messageReports.listEngagement': z.looseObject({
		content: z.array(
			z.looseObject({
				phoneNumber: z.string().nullish(),
				firstName: z.string().nullish(),
				lastName: z.string().nullish(),
				lastDate: z.string().nullish(),
			}),
		),
		number: z.number().nullish(),
		size: z.number().nullish(),
		totalElements: z.number().nullish(),
		totalPages: z.number().nullish(),
		numberOfElements: z.number().nullish(),
	}),
	'messageReports.listClicks': z.looseObject({
		content: z.array(
			z.looseObject({
				phoneNumber: z.string().nullish(),
				firstName: z.string().nullish(),
				lastName: z.string().nullish(),
				lastDate: z.string().nullish(),
			}),
		),
		number: z.number().nullish(),
		size: z.number().nullish(),
		totalElements: z.number().nullish(),
		totalPages: z.number().nullish(),
		numberOfElements: z.number().nullish(),
	}),
	'conversations.list': z.looseObject({
		content: z.array(
			z.looseObject({
				userNumber: z.string().nullish(),
				contactNumber: z.string().nullish(),
				contactName: z.string().nullish(),
				lastMessage: z
					.looseObject({
						inbound: z.boolean().nullish(),
						message: z.string().nullish(),
						mediaUrl: z.string().nullish(),
						sentAt: z.string().nullish(),
					})
					.nullish(),
				unreadCount: z.number().nullish(),
				optIn: z.boolean().nullish(),
				optOut: z.boolean().nullish(),
				archived: z.boolean().nullish(),
			}),
		),
		number: z.number().nullish(),
		size: z.number().nullish(),
		totalElements: z.number().nullish(),
		totalPages: z.number().nullish(),
		numberOfElements: z.number().nullish(),
	}),
	'conversations.listMessages': z.looseObject({
		content: z.array(
			z.looseObject({
				id: z.string().nullish(),
				userNumber: z.string().nullish(),
				contactNumber: z.string().nullish(),
				inbound: z.boolean().nullish(),
				message: z.string().nullish(),
				mediaUrl: z.string().nullish(),
				sentAt: z.string().nullish(),
				optIn: z.boolean().nullish(),
				optOut: z.boolean().nullish(),
				status: z.string().nullish(),
				deliveryState: z.string().nullish(),
				type: z.string().nullish(),
				group: z.boolean().nullish(),
				messageGroupId: z.string().nullish(),
			}),
		),
		number: z.number().nullish(),
		size: z.number().nullish(),
		totalElements: z.number().nullish(),
		totalPages: z.number().nullish(),
		numberOfElements: z.number().nullish(),
	}),
	'conversations.archive': z.null().nullable(),
	'conversations.restore': z.null().nullable(),
	'conversations.markRead': z.null().nullable(),
	'conversations.markUnread': z.null().nullable(),
	'contacts.list': z.looseObject({
		content: z.array(contactRecord),
		number: z.number().nullish(),
		size: z.number().nullish(),
		totalElements: z.number().nullish(),
		totalPages: z.number().nullish(),
		numberOfElements: z.number().nullish(),
	}),
	'contacts.get': z.looseObject({
		phoneNumber: z.string(),
		firstName: z.string().nullish(),
		lastName: z.string().nullish(),
		email: z.string().nullish(),
		note: z.string().nullish(),
		custom1: z.string().nullish(),
		custom2: z.string().nullish(),
		custom3: z.string().nullish(),
		custom4: z.string().nullish(),
		custom5: z.string().nullish(),
		source: z.number().nullish(),
		values: z.record(z.string(), z.string().nullable()).nullish(),
		createdAt: z.string().nullish(),
		updatedAt: z.string().nullish(),
		optOut: z.boolean().nullish(),
		groups: z.array(contactGroupRecord).nullish(),
	}),
	'contacts.save': z.looseObject({ id: z.string() }),
	'contacts.saveMany': z.null().nullable(),
	'contacts.remove': z.null().nullable(),
	'groups.list': z.looseObject({
		content: z.array(contactGroupRecord),
		number: z.number().nullish(),
		size: z.number().nullish(),
		totalElements: z.number().nullish(),
		totalPages: z.number().nullish(),
		numberOfElements: z.number().nullish(),
	}),
	'groups.get': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		note: z.string().nullish(),
		contactsCount: z.number().nullish(),
	}),
	'groups.create': z.looseObject({ id: z.string() }),
	'groups.update': z.null().nullable(),
	'groups.remove': z.null().nullable(),
	'groups.addContacts': z.array(z.string()),
	'groups.removeContacts': z.array(z.string()),
	'contactFields.list': z.looseObject({
		content: z.array(
			z.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				label: z.string().nullish(),
				type: z.string().nullish(),
				editable: z.boolean().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
			}),
		),
		number: z.number().nullish(),
		size: z.number().nullish(),
		totalElements: z.number().nullish(),
		totalPages: z.number().nullish(),
		numberOfElements: z.number().nullish(),
	}),
	'contactFields.create': z.looseObject({ id: z.string() }),
	'contactFields.update': z.null().nullable(),
	'contactFields.remove': z.null().nullable(),
	'blocks.create': z.null().nullable(),
	'templates.list': z.looseObject({
		content: z.array(
			z.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				companyName: z.string().nullish(),
				message: z.string().nullish(),
				mediaFile: mediaFileRecord.nullish(),
			}),
		),
		number: z.number().nullish(),
		size: z.number().nullish(),
		totalElements: z.number().nullish(),
		totalPages: z.number().nullish(),
		numberOfElements: z.number().nullish(),
	}),
	'templates.get': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		companyName: z.string().nullish(),
		message: z.string().nullish(),
		mediaFile: mediaFileRecord.nullish(),
	}),
	'templates.create': z.looseObject({ id: z.string() }),
	'templates.update': z.null().nullable(),
	'templates.remove': z.null().nullable(),
	'media.list': z.looseObject({
		content: z.array(mediaFileRecord),
		number: z.number().nullish(),
		size: z.number().nullish(),
		totalElements: z.number().nullish(),
		totalPages: z.number().nullish(),
		numberOfElements: z.number().nullish(),
	}),
	'media.get': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		type: z.string().nullish(),
		url: z.string().nullish(),
		uploadAt: z.string().nullish(),
	}),
	'media.create': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		type: z.string().nullish(),
		url: z.string().nullish(),
		uploadAt: z.string().nullish(),
	}),
	'media.remove': z.null().nullable(),
	'keywords.list': z.looseObject({
		content: z.array(keywordNameRecord),
		number: z.number().nullish(),
		size: z.number().nullish(),
		totalElements: z.number().nullish(),
		totalPages: z.number().nullish(),
		numberOfElements: z.number().nullish(),
	}),
	'keywords.get': z.looseObject({
		doubleOptInEnabled: z.boolean().nullish(),
		doubleOptInMessage: z.string().nullish(),
		joinMessage: z.string().nullish(),
		forwardEmails: z.array(z.string()).nullish(),
		forwardUrl: z.string().nullish(),
		contactGroupIds: z.array(z.number()).nullish(),
		id: z.number(),
		keyword: z.string().nullish(),
	}),
	'keywords.check': z.looseObject({
		keyword: z.string().nullish(),
		available: z.boolean(),
	}),
	'keywords.update': z.null().nullable(),
	'keywords.acquire': z.looseObject({
		id: z.number().nullish(),
		keyword: z.string().nullish(),
	}),
	'keywords.buy': z.looseObject({
		id: z.number().nullish(),
		keyword: z.string().nullish(),
	}),
	'keywords.release': z.null().nullable(),
	'credits.get': z.looseObject({
		planCredits: z.number().nullish(),
		anytimeCredits: z.number().nullish(),
		totalCredits: z.number(),
	}),
	'credits.buy': z.looseObject({
		planCredits: z.number().nullish(),
		anytimeCredits: z.number().nullish(),
		boughtCredits: z.number().nullish(),
		amount: z.number().nullish(),
		startingBalance: z.number().nullish(),
		totalCredits: z.number().nullish(),
	}),
	'webhooks.list': z.looseObject({
		content: z.array(
			z.looseObject({
				id: z.string().nullish(),
				type: z.string().nullish(),
				callbackUrl: z.string().nullish(),
				insecureSsl: z.boolean().nullish(),
			}),
		),
		number: z.number().nullish(),
		size: z.number().nullish(),
		totalElements: z.number().nullish(),
		totalPages: z.number().nullish(),
		numberOfElements: z.number().nullish(),
	}),
	'webhooks.get': z.looseObject({
		id: z.string(),
		type: z.string().nullish(),
		callbackUrl: z.string().nullish(),
		insecureSsl: z.boolean().nullish(),
	}),
	'webhooks.create': z.looseObject({ id: z.string() }),
	'webhooks.remove': z.null().nullable(),
};
