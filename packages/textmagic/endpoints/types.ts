import { FileInputSchema } from 'corsair/http';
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

const currencyRecord = z.looseObject({
	id: z.string().nullish(),
	unicodeSymbol: z.string().nullish(),
	htmlSymbol: z.string().nullish(),
});
const countryRecord = z.looseObject({
	id: z.string().nullish(),
	name: z.string().nullish(),
});
const timezoneRecord = z.looseObject({
	id: z.number().nullish(),
	area: z.string().nullish(),
	dst: z.number().nullish(),
	offset: z.number().nullish(),
	timezone: z.string().nullish(),
});
const userImageRecord = z.looseObject({ href: z.string().nullish() });
const senderSourceRecord = z.looseObject({
	id: z.number().nullish(),
	phone: z.string().nullish(),
	type: z.string().nullish(),
	countryId: z.string().nullish(),
	label: z.string().nullish(),
	status: z.string().nullish(),
	carrierStatus: z.string().nullish(),
});
const sessionRecord = z.looseObject({
	id: z.number().nullish(),
	startTime: z.string().nullish(),
	text: z.string().nullish(),
	price: z.number().nullish(),
	numbersCount: z.number().nullish(),
	destination: z.string().nullish(),
	source: z.string().nullish(),
	referenceId: z.string().nullish(),
	initiatorId: z.number().nullish(),
});
const messageOutRecord = z.looseObject({
	id: z.number().nullish(),
	sender: z.union([z.string(), z.number()]).nullish(),
	receiver: z.union([z.string(), z.number()]).nullish(),
	text: z.string().nullish(),
	status: z.string().nullish(),
	rejectReason: z.string().nullish(),
	contactId: z.number().nullish(),
	sessionId: z.number().nullish(),
	messageTime: z.string().nullish(),
	avatar: z.string().nullish(),
	deleted: z.boolean().nullish(),
	deliveredAt: z.string().nullish(),
	charset: z.string().nullish(),
	charsetLabel: z.string().nullish(),
	firstName: z.string().nullish(),
	lastName: z.string().nullish(),
	country: z.string().nullish(),
	phone: z.string().nullish(),
	price: z.number().nullish(),
	partsCount: z.number().nullish(),
	fromEmail: z.string().nullish(),
	fromNumber: z.string().nullish(),
	senderSource: senderSourceRecord.nullish(),
	session: sessionRecord.nullish(),
});
const messageSessionRecord = z.looseObject({
	id: z.number().nullish(),
	startTime: z.string().nullish(),
	text: z.string().nullish(),
	source: z.string().nullish(),
	referenceId: z.string().nullish(),
	price: z.number().nullish(),
	numbersCount: z.number().nullish(),
	destination: z.string().nullish(),
	initiatorId: z.number().nullish(),
	title: z.string().nullish(),
});
const parametersRecord = z.looseObject({
	text: z.string().nullish(),
	recipients: z
		.looseObject({
			contacts: z.array(z.number()).nullish(),
			groups: z.array(z.number()).nullish(),
			numbers: z.array(z.string()).nullish(),
			filteredViews: z.array(z.number()).nullish(),
		})
		.nullish(),
});
const textParametersRecord = z.looseObject({
	cost: z.number().nullish(),
	parts: z.number().nullish(),
	chars: z.number().nullish(),
	encoding: z.string().nullish(),
	countries: z.array(z.string()).nullish(),
	charsetLabel: z.string().nullish(),
});
const messageInRecord = z.looseObject({
	id: z.number().nullish(),
	sender: z.string().nullish(),
	receiver: z.string().nullish(),
	messageTime: z.string().nullish(),
	text: z.string().nullish(),
	contactId: z.number().nullish(),
	firstName: z.string().nullish(),
	lastName: z.string().nullish(),
	avatar: z.string().nullish(),
	email: z.string().nullish(),
	contactUserId: z.number().nullish(),
	userId: z.number().nullish(),
});
const customFieldListItemRecord = z.looseObject({
	id: z.number().nullish(),
	userCustomFieldId: z.number().nullish(),
	name: z.string().nullish(),
	value: z.string().nullish(),
	createdAt: z.string().nullish(),
});
const userRecord = z.looseObject({
	id: z.number().nullish(),
	displayTimeFormat: z.string().nullish(),
	username: z.string().nullish(),
	firstName: z.string().nullish(),
	lastName: z.string().nullish(),
	email: z.string().nullish(),
	status: z.string().nullish(),
	balance: z.number().nullish(),
	phone: z.string().nullish(),
	company: z.string().nullish(),
	currency: currencyRecord.nullish(),
	country: countryRecord.nullish(),
	timezone: timezoneRecord.nullish(),
	subaccountType: z.string().nullish(),
	emailAccepted: z.boolean().nullish(),
	phoneAccepted: z.boolean().nullish(),
	avatar: userImageRecord.nullish(),
});
const listRecord = z.looseObject({
	id: z.number().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	favorited: z.boolean().nullish(),
	membersCount: z.number().nullish(),
	user: userRecord.nullish(),
	service: z.boolean().nullish(),
	shared: z.boolean().nullish(),
	avatar: userImageRecord.nullish(),
	isDefault: z.boolean().nullish(),
});
const tagRecord = z.looseObject({
	id: z.number().nullish(),
	title: z.string().nullish(),
});
const contactNoteRecord = z.looseObject({
	id: z.number().nullish(),
	createdAt: z.string().nullish(),
	note: z.string().nullish(),
	user: userRecord.nullish(),
});
const contactRecord = z.looseObject({
	id: z.number().nullish(),
	favorited: z.boolean().nullish(),
	blocked: z.boolean().nullish(),
	firstName: z.string().nullish(),
	lastName: z.string().nullish(),
	companyName: z.string().nullish(),
	phone: z.union([z.string(), z.number()]).nullish(),
	email: z.string().nullish(),
	country: countryRecord.nullish(),
	customFields: z.array(customFieldListItemRecord).nullish(),
	customFieldValues: z
		.array(
			z.looseObject({
				fieldId: z.number().nullish(),
				fieldTitle: z.string().nullish(),
				fieldType: z.string().nullish(),
				value: z.json().nullish(),
			}),
		)
		.nullish(),
	user: userRecord.nullish(),
	lists: z.array(listRecord).nullish(),
	owner: userRecord.nullish(),
	tags: z.array(tagRecord).nullish(),
	phoneType: z.string().nullish(),
	avatar: userImageRecord.nullish(),
	notes: z.array(contactNoteRecord).nullish(),
	whatsappPhone: z.union([z.string(), z.number()]).nullish(),
});
const nullableUserPersonalInfoRecord = z.looseObject({
	id: z.number().nullish(),
	firstName: z.string().nullish(),
	lastName: z.string().nullish(),
	avatarUrl: z.string().nullish(),
	email: z.string().nullish(),
});
const ratingRecord = z.looseObject({
	rate: z.string().nullish(),
	comment: z.string().nullish(),
});
const chatRecord = z.looseObject({
	id: z.number().nullish(),
	originalId: z.number().nullish(),
	phone: z.union([z.string(), z.number()]).nullish(),
	contact: contactRecord.nullish(),
	unsubscribedContactId: z.number().nullish(),
	unread: z.number().nullish(),
	updatedAt: z.string().nullish(),
	status: z.string().nullish(),
	mute: z.number().nullish(),
	lastMessage: z.string().nullish(),
	direction: z.string().nullish(),
	replyOptionsType: z.string().nullish(),
	from: z.union([z.string(), z.number()]).nullish(),
	mutedUntil: z.string().nullish(),
	timeLeftMute: z.number().nullish(),
	country: countryRecord.nullish(),
	pinned: z.boolean().nullish(),
	type: z.string().nullish(),
	smsPrice: z.number().nullish(),
	mmsPrice: z.number().nullish(),
	tags: z.array(tagRecord).nullish(),
	assigneeId: z.number().nullish(),
	updatedBy: nullableUserPersonalInfoRecord.nullish(),
	createdAt: z.string().nullish(),
	messageTime: z.string().nullish(),
	conversationEnded: z.boolean().nullish(),
	rating: ratingRecord.nullish(),
	webWidgetName: z.string().nullish(),
});
const customFieldValueInput = z.strictObject({
	id: id.describe('ID of the custom field'),
	value: z.string().describe('Its value'),
});
const recipientsInput = z.strictObject({
	contactIds: z.array(id).optional().describe('Contact IDs to include.'),
	groupIds: z.array(id).optional().describe('List (group) IDs to include.'),
	segmentIds: z
		.array(id)
		.optional()
		.describe('Segment (saved filter view) IDs to include.'),
	folderIds: z
		.array(id)
		.optional()
		.describe(
			'List folder IDs to include. A folder contributes every list filed inside it and inside its subfolders, resolved at the moment a message is sent.',
		),
	numbers: z
		.array(z.string())
		.optional()
		.describe('Plain phone numbers (E.164) to include.'),
});
const senderSettingsItemRecord = z.looseObject({
	country: z.string().nullish(),
	phone: z.string().nullish(),
});
const recipientsInput2 = z.strictObject({
	contactIds: z.array(id).describe('Array of contact IDs to send to.'),
	emails: z.array(z.string()).describe('Array of email addresses to send to.'),
	groupIds: z.array(id).describe('Array of group IDs to send to.'),
});
const userPersonalInfoRecord = z.looseObject({
	id: z.number().nullish(),
	firstName: z.string().nullish(),
	lastName: z.string().nullish(),
	avatarUrl: z.string().nullish(),
	email: z.string().nullish(),
});

export const textmagicEndpointInputSchemas = {
	'account.ping': z.strictObject({}),
	'account.get': z.strictObject({}),
	'account.update': z.strictObject({
		username: z.string().optional(),
		firstName: z.string().optional().describe('Account first name.'),
		lastName: z.string().optional().describe('Account last name.'),
		email: z.string().optional(),
		phone: z.string().optional(),
		company: z.string().optional().describe('Account company name.'),
		timezone: z.number().int().optional().describe('The timezome internal ID.'),
	}),
	'account.setAvatar': z.strictObject({ file: FileInputSchema }),
	'account.removeAvatar': z.strictObject({}),
	'account.listTimezones': z.strictObject({
		full: z
			.boolean()
			.optional()
			.describe('Return each zone with its name and offset'),
	}),
	'account.listCountries': z.strictObject({}),
	'account.listInvoices': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Results per page, up to 100. Default 10.'),
	}),
	'alerts.listBalanceOptions': z.strictObject({}),
	'alerts.getBalance': z.strictObject({}),
	'alerts.updateBalance': z.strictObject({
		lowBalanceNotification: z
			.boolean()
			.optional()
			.describe('Should user receive low balance notification.'),
		alertBalance: z
			.string()
			.describe(
				'If balance is below this value, user receive low balance notification.',
			),
		alertPhone: z
			.string()
			.optional()
			.describe('Low balance notification phone number.'),
		alertEmail1: z
			.string()
			.optional()
			.describe('Low balance notification email 1.'),
		alertEmail2: z
			.string()
			.optional()
			.describe('Low balance notification email 2.'),
		alertEmail3: z
			.string()
			.optional()
			.describe('Low balance notification email 3.'),
	}),
	'alerts.getInbound': z.strictObject({}),
	'alerts.updateInbound': z.strictObject({
		inboundMessageNotification: z
			.boolean()
			.describe(
				'Should user receive notification about new incoming messages.',
			),
		includeSmsHistory: z
			.boolean()
			.describe('Include SMS history into notification Email.'),
		sendInHtmlFormat: z
			.boolean()
			.describe('Send Email notification in HTML format.'),
		alertEmail1: z
			.string()
			.optional()
			.describe('New message notification email 2.'),
		alertEmail2: z
			.string()
			.optional()
			.describe('New message notification email 2.'),
		alertEmail3: z
			.string()
			.optional()
			.describe('New message notification email 3.'),
	}),
	'alerts.updateDesktop': z.strictObject({
		playSound: z.boolean().describe('Enable notification sound?'),
		showNotifications: z
			.boolean()
			.describe('Show desktop notifications about new messages.'),
		showText: z
			.boolean()
			.optional()
			.describe(
				'Incoming message text will be displayed in desktop notifications.',
			),
		soundId: id.optional().describe('Sound Id of a notification.'),
	}),
	'callbacks.get': z.strictObject({}),
	'callbacks.update': z.strictObject({
		outUrl: z
			.string()
			.nullable()
			.describe(
				'This URL is used to push message delivery status updates to your application.',
			),
		inUrl: z
			.string()
			.nullable()
			.describe('This URL is used to push incoming SMS to your application.'),
		format: z
			.enum(['m', 'u', 'j'])
			.describe(
				'Desired callback data format. m - multipart/form-data, u - application/x-www-form-urlencoded, j - application/json',
			),
	}),
	'lookups.phone': z.strictObject({
		phone: z.string(),
		country: z
			.string()
			.optional()
			.describe('Two-letter country code, such as GB'),
	}),
	'lookups.email': z.strictObject({ email: z.string() }),
	'messages.send': z.strictObject({
		text: z
			.string()
			.optional()
			.describe('Message text. Leave it out with templateId.'),
		templateId: id.optional().describe('Template to use instead of text'),
		sendingTime: z
			.number()
			.int()
			.optional()
			.describe(
				'Unix time to send at. Textmagic asks for it as the start when rrule is given. Otherwise use sendingDateTime.',
			),
		sendingDateTime: when
			.optional()
			.describe(
				'Send later, as 2027-05-27 13:05:10 in sendingTimezone. Use 10 or more for the seconds.',
			),
		sendingTimezone: z
			.string()
			.optional()
			.describe(
				"Time zone name or ID, such as America/New_York. Default is the account's.",
			),
		contacts: z
			.string()
			.optional()
			.describe('Contact IDs, separated by commas'),
		lists: z.string().optional().describe('List IDs, separated by commas'),
		phones: z
			.string()
			.optional()
			.describe(
				'Phone numbers with the country code, separated by commas, such as 447860021130',
			),
		cutExtra: z
			.boolean()
			.optional()
			.describe(
				'Cut text that does not fit in partsCount. Otherwise the message is refused.',
			),
		partsCount: z
			.number()
			.int()
			.min(1)
			.max(6)
			.optional()
			.describe('Most message parts to send, 1 to 6'),
		referenceId: id
			.optional()
			.describe(
				'Your own number for this message. It comes back in delivery updates.',
			),
		from: z
			.string()
			.optional()
			.describe(
				'Number or sender ID from senders.list. Another one is used where it is not allowed.',
			),
		rrule: z
			.string()
			.optional()
			.describe('Repeat rule in iCal form, such as FREQ=WEEKLY;COUNT=4'),
		createChat: z
			.boolean()
			.optional()
			.describe('Open a chat with each person if there is none'),
		tts: z.boolean().optional().describe('Call and read the text aloud'),
		local: z
			.boolean()
			.optional()
			.describe('Read phone numbers as local ones, without the country code'),
		localCountry: z
			.string()
			.optional()
			.describe(
				"Two-letter country code for local numbers. Default is the account's country.",
			),
		destination: z
			.enum(['mms', 'tts'])
			.optional()
			.describe(
				'mms sends the file in resources, tts calls and reads the text aloud',
			),
		resources: z
			.string()
			.optional()
			.describe('resource from messages.uploadMms'),
	}),
	'messages.getPrice': z.strictObject({
		includeBlocked: z.boolean().optional().describe('Include blocked contacts'),
		text: z
			.string()
			.optional()
			.describe('Message text. Leave it out with templateId.'),
		templateId: id.optional().describe('Template to use instead of text'),
		sendingDateTime: when
			.optional()
			.describe(
				'When it would go out, as 2027-05-27 13:05:10 in sendingTimezone',
			),
		sendingTimezone: z
			.string()
			.optional()
			.describe(
				"Time zone name or ID, such as America/New_York. Default is the account's.",
			),
		contacts: z
			.string()
			.optional()
			.describe('Contact IDs, separated by commas'),
		lists: z.string().optional().describe('List IDs, separated by commas'),
		phones: z
			.string()
			.optional()
			.describe(
				'Phone numbers with the country code, separated by commas, such as 447860021130',
			),
		cutExtra: z
			.boolean()
			.optional()
			.describe(
				'Cut text that does not fit in partsCount. Otherwise the message is refused.',
			),
		partsCount: z
			.number()
			.int()
			.optional()
			.describe('Most message parts to send, 1 to 6'),
		from: z
			.string()
			.optional()
			.describe(
				'One of the allowed Sender ID (phone number or alphanumeric sender ID). If the specified Sender ID is not allowed for some destinations, a fallback default Sender ID will be used to ensure delivery.',
			),
		tts: z.boolean().optional().describe('Send a Text-to-Speech message.'),
		local: z
			.boolean()
			.optional()
			.describe('Read phone numbers as local ones, without the country code'),
		localCountry: z
			.string()
			.optional()
			.describe(
				"Two-letter country code for local numbers. Default is the account's country.",
			),
	}),
	'messages.preview': z.strictObject({
		text: z
			.string()
			.optional()
			.describe('Message text. Leave it out with templateId.'),
		templateId: id.optional().describe('Template to use instead of text'),
		sendingDateTime: when
			.optional()
			.describe(
				'When it would go out, as 2027-05-27 13:05:10 in sendingTimezone',
			),
		sendingTimezone: z
			.string()
			.optional()
			.describe(
				"Time zone name or ID, such as America/New_York. Default is the account's.",
			),
		contacts: z
			.string()
			.optional()
			.describe('Contact IDs, separated by commas'),
		lists: z.string().optional().describe('List IDs, separated by commas'),
		phones: z
			.string()
			.optional()
			.describe(
				'Phone numbers with the country code, separated by commas, such as 447860021130',
			),
		cutExtra: z
			.boolean()
			.optional()
			.describe(
				'Cut text that does not fit in partsCount. Otherwise the message is refused.',
			),
		partsCount: z
			.number()
			.int()
			.optional()
			.describe('Most message parts to send, 1 to 6'),
		from: z
			.string()
			.optional()
			.describe(
				'One of the allowed Sender ID (phone number or alphanumeric sender ID). If the specified Sender ID is not allowed for some destinations, a fallback default Sender ID will be used to ensure delivery.',
			),
		tts: z.boolean().optional().describe('Send Text-to-Speech message.'),
		local: z
			.boolean()
			.optional()
			.describe('Read phone numbers as local ones, without the country code'),
		localCountry: z
			.string()
			.optional()
			.describe(
				"Two-letter country code for local numbers. Default is the account's country.",
			),
	}),
	'messages.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Results per page, up to 100. Default 10.'),
		lastId: id
			.optional()
			.describe('Only messages with a lower ID. page is then ignored.'),
	}),
	'messages.search': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Results per page, up to 100. Default 10.'),
		lastId: id
			.optional()
			.describe('Only messages with a lower ID. page is then ignored.'),
		ids: z.string().min(1).optional().describe('IDs, separated by commas'),
		sessionId: id.optional().describe('Find messages by session ID.'),
		statuses: z
			.enum(['q', 's', 'e', 'r', 'a', 'd', 'b', 'f', 'u', 'j', 'i', 'p', 'h'])
			.optional()
			.describe(
				'Delivery status, such as d for delivered, f for failed or q for queued',
			),
		includeDeleted: z
			.boolean()
			.optional()
			.describe('Search also in deleted messages.'),
		query: z
			.string()
			.optional()
			.describe('Find messages by specified search query.'),
	}),
	'messages.listHistory': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Results per page, up to 100. Default 10.'),
		lastId: id
			.optional()
			.describe('Only messages with a lower ID. page is then ignored.'),
		query: z
			.string()
			.optional()
			.describe('Find message by specified search query.'),
		orderBy: z
			.enum(['id', 'phone', 'sender', 'firstName', 'lastName', 'messageTime'])
			.optional()
			.describe('Order results by some field. Default is id.'),
		direction: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('Order direction. Default is desc.'),
	}),
	'messages.get': z.strictObject({ id: id }),
	'messages.remove': z.strictObject({ id: id }),
	'messages.removeMany': z.strictObject({
		ids: z.string().min(1).optional().describe('IDs, separated by commas'),
		all: z
			.boolean()
			.optional()
			.describe('Every one this call covers. Leave ids out then.'),
	}),
	'messages.removeAll': z.strictObject({}),
	'messages.uploadAttachment': z.strictObject({ file: FileInputSchema }),
	'messages.uploadMms': z.strictObject({ file: FileInputSchema }),
	'bulks.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Results per page, up to 100. Default 10.'),
	}),
	'bulks.get': z.strictObject({ id: id }),
	'sessions.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Results per page, up to 100. Default 10.'),
	}),
	'sessions.get': z.strictObject({ id: id }),
	'sessions.getStats': z.strictObject({
		includeDeleted: z
			.boolean()
			.optional()
			.describe('Search also in deleted messages.'),
		id: id,
	}),
	'sessions.listMessages': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Results per page, up to 100. Default 10.'),
		statuses: z
			.enum(['q', 's', 'e', 'r', 'a', 'd', 'b', 'f', 'u', 'j', 'i', 'p', 'h'])
			.optional()
			.describe(
				'Delivery status, such as d for delivered, f for failed or q for queued',
			),
		includeDeleted: z
			.boolean()
			.optional()
			.describe('Search also in deleted messages.'),
		id: id,
	}),
	'sessions.remove': z.strictObject({ id: id }),
	'sessions.removeMany': z.strictObject({
		ids: z.string().min(1).optional().describe('IDs, separated by commas'),
		all: z
			.boolean()
			.optional()
			.describe('Every one this call covers. Leave ids out then.'),
	}),
	'schedules.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Results per page, up to 100. Default 10.'),
		status: z
			.enum(['a', 'c', 'x'])
			.optional()
			.describe(
				'Fetch schedules with a specific status: a - actual, c - completed, x - all.',
			),
		orderBy: z
			.enum(['id', 'nextSend', 'lastSend'])
			.optional()
			.describe('Order results by some field. Default is id.'),
		direction: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('Order direction. Default is desc.'),
	}),
	'schedules.search': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Results per page, up to 100. Default 10.'),
		query: z
			.string()
			.optional()
			.describe('Find messages by specified search query.'),
		ids: z.string().min(1).optional().describe('IDs, separated by commas'),
		status: z
			.enum(['x', 'a', 'c'])
			.optional()
			.describe(
				'Fetch schedules with a specific status: a - actual, c - completed, x - all.',
			),
		orderBy: z
			.enum(['id', 'nextSend', 'lastSend'])
			.optional()
			.describe('Order results by some field. Default is id.'),
		direction: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('Order direction. Default is desc.'),
	}),
	'schedules.get': z.strictObject({ id: id }),
	'schedules.remove': z.strictObject({ id: id }),
	'schedules.removeMany': z.strictObject({
		ids: z.string().min(1).optional().describe('IDs, separated by commas'),
		all: z
			.boolean()
			.optional()
			.describe('Every one this call covers. Leave ids out then.'),
		status: z
			.string()
			.optional()
			.describe(
				'Default is an empty string (false). If set, all entities with specified status will be affected.',
			),
	}),
	'replies.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Results per page, up to 100. Default 10.'),
		orderBy: z
			.enum([
				'id',
				'sender',
				'receiver',
				'messageTime',
				'firstName',
				'lastName',
			])
			.optional()
			.describe('Order results by some field. Default is id.'),
		direction: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('Order direction. Default is desc.'),
	}),
	'replies.search': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Results per page, up to 100. Default 10.'),
		ids: z.string().min(1).optional().describe('IDs, separated by commas'),
		query: z
			.string()
			.optional()
			.describe('Find recipients by specified search query.'),
		orderBy: z
			.enum([
				'id',
				'sender',
				'receiver',
				'messageTime',
				'firstName',
				'lastName',
			])
			.optional()
			.describe('Order results by some field. Default is id.'),
		direction: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('Order direction. Default is desc.'),
		expand: z
			.boolean()
			.optional()
			.describe('Expand by adding firstName, lastName and contactId.'),
	}),
	'replies.get': z.strictObject({ id: id }),
	'replies.remove': z.strictObject({ id: id }),
	'replies.removeMany': z.strictObject({
		ids: z.string().min(1).optional().describe('IDs, separated by commas'),
		all: z
			.boolean()
			.optional()
			.describe('Every one this call covers. Leave ids out then.'),
	}),
	'chats.list': z.strictObject({
		status: z
			.enum(['a', 'c', 'd'])
			.optional()
			.describe('Fetch only (a)ctive, (c)losed or (d)eleted chats.'),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Results per page, up to 100. Default 10.'),
		orderBy: z
			.enum(['id', 'unread', 'messageTime'])
			.optional()
			.describe('Order results by some field. Default is id.'),
		voice: z.boolean().optional().describe('Include voice calls'),
		flat: z.boolean().optional().describe('Include more contact details'),
	}),
	'chats.search': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Results per page, up to 100. Default 10.'),
		query: z
			.string()
			.optional()
			.describe('Find chats by specified search query.'),
	}),
	'chats.searchByIds': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Results per page, up to 100. Default 10.'),
		ids: z.string().min(1).optional().describe('IDs, separated by commas'),
	}),
	'chats.searchByRecipient': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Results per page, up to 100. Default 10.'),
		query: z
			.string()
			.optional()
			.describe('Find chats by specified search query.'),
		orderBy: z
			.enum(['id', 'unread', 'messageTime'])
			.optional()
			.describe('Order results by some field. Default is id.'),
	}),
	'chats.get': z.strictObject({ id: id }),
	'chats.getByPhone': z.strictObject({ phone: z.string() }),
	'chats.listMessages': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Results per page, up to 100. Default 10.'),
		query: z
			.string()
			.optional()
			.describe('Find messages by specified search query.'),
		start: z
			.string()
			.optional()
			.describe(
				'Return messages since specified timestamp only. Required when end parameter specified.',
			),
		end: z
			.string()
			.optional()
			.describe(
				'Return messages up to specified timestamp only. Required when start parameter specified.',
			),
		direction: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('Order direction. Default is desc.'),
		voice: z.boolean().optional().describe('Include voice calls'),
		id: id,
		includeNotes: z
			.boolean()
			.optional()
			.describe('Fetch results with messenger notes.'),
	}),
	'chats.countUnread': z.strictObject({}),
	'chats.setStatus': z.strictObject({
		id: id.describe('Chat ID.'),
		status: z.enum(['a', 'c']).describe('a is open, c is closed'),
	}),
	'chats.setPinned': z.strictObject({
		id: id.describe('Chat ID.'),
		pinned: z.boolean().describe('Pinned value: 0 = unpin, 1 = pin.'),
	}),
	'chats.setMuted': z.strictObject({
		id: id.describe('Chat ID.'),
		mute: z.boolean().describe('Mute notifications sound.'),
		for: z.number().int().optional().describe('Mute for N hours.'),
	}),
	'chats.muteMany': z.strictObject({
		ids: z.string().min(1).optional().describe('IDs, separated by commas'),
		all: z
			.boolean()
			.optional()
			.describe('Every one this call covers. Leave ids out then.'),
		for: z.number().int().optional().describe('Mute for N hours.'),
	}),
	'chats.unmuteMany': z.strictObject({
		ids: z.string().min(1).optional().describe('IDs, separated by commas'),
		all: z
			.boolean()
			.optional()
			.describe('Every one this call covers. Leave ids out then.'),
	}),
	'chats.markUnread': z.strictObject({
		ids: z.string().min(1).optional().describe('IDs, separated by commas'),
		all: z
			.boolean()
			.optional()
			.describe('Every one this call covers. Leave ids out then.'),
	}),
	'chats.markRead': z.strictObject({
		ids: z.string().min(1).optional().describe('IDs, separated by commas'),
		all: z
			.boolean()
			.optional()
			.describe('Every one this call covers. Leave ids out then.'),
	}),
	'chats.closeMany': z.strictObject({
		ids: z.string().min(1).optional().describe('IDs, separated by commas'),
		all: z
			.boolean()
			.optional()
			.describe('Every one this call covers. Leave ids out then.'),
	}),
	'chats.closeRead': z.strictObject({}),
	'chats.reopenMany': z.strictObject({
		ids: z.string().min(1).optional().describe('IDs, separated by commas'),
		all: z
			.boolean()
			.optional()
			.describe('Every one this call covers. Leave ids out then.'),
	}),
	'chats.removeMany': z.strictObject({
		ids: z.string().min(1).optional().describe('IDs, separated by commas'),
		all: z
			.boolean()
			.optional()
			.describe('Every one this call covers. Leave ids out then.'),
		status: z
			.enum(['a', 'c', 'd'])
			.optional()
			.describe(
				'Default is an empty string. If set, all entities with specified status will be affected.',
			),
	}),
	'chats.removeMessages': z.strictObject({
		id: id,
		inbound_ids: z
			.string()
			.min(1)
			.optional()
			.describe('IDs of received messages, separated by commas'),
		sent_ids: z
			.string()
			.min(1)
			.optional()
			.describe('IDs of sent messages, separated by commas'),
		calls_ids: z
			.string()
			.min(1)
			.optional()
			.describe('IDs of calls, separated by commas'),
		all: z
			.boolean()
			.optional()
			.describe('Every one this call covers. Leave ids out then.'),
	}),
	'contacts.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Results per page, up to 100. Default 10.'),
		shared: z
			.boolean()
			.optional()
			.describe('Include contacts shared by other users of the account'),
		orderBy: z
			.enum(['id', 'firstName', 'lastName'])
			.optional()
			.describe('Order results by some field. Default is id.'),
		direction: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('Order direction. Default is desc.'),
	}),
	'contacts.search': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Results per page, up to 100. Default 10.'),
		shared: z
			.boolean()
			.optional()
			.describe('Include contacts shared by other users of the account'),
		ids: z.string().min(1).optional().describe('IDs, separated by commas'),
		listId: id.optional().describe('Find contacts by List ID.'),
		includeBlocked: z.boolean().optional().describe('Include blocked contacts'),
		query: z
			.string()
			.optional()
			.describe('Find contacts by specified search query.'),
		local: z
			.boolean()
			.optional()
			.describe('Read phone numbers as local ones, without the country code'),
		exactMatch: z.boolean().optional().describe('Only exact matches'),
		country: z
			.string()
			.optional()
			.describe('Two-letter country code, such as GB'),
		orderBy: z
			.enum(['id', 'firstName', 'lastName'])
			.optional()
			.describe('Order results by some field. Default is id.'),
		direction: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('Order direction. Default is desc.'),
		tagIds: z
			.string()
			.min(1)
			.optional()
			.describe('Tag IDs, separated by commas'),
	}),
	'contacts.suggest': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Results per page, up to 100. Default 10.'),
		query: z.string().describe('Find recipients by specified search query.'),
		lists: z.boolean().optional().describe('Also return lists'),
	}),
	'contacts.listFavorites': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Results per page, up to 100. Default 10.'),
		query: z
			.string()
			.optional()
			.describe('Find contacts or lists by specified search query.'),
	}),
	'contacts.get': z.strictObject({ id: id }),
	'contacts.getByPhone': z.strictObject({ phone: z.string() }),
	'contacts.listLists': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Results per page, up to 100. Default 10.'),
		id: id,
	}),
	'contacts.create': z.strictObject({
		firstName: z.string().optional().describe('Contact first name.'),
		lastName: z.string().optional().describe('Contact last name.'),
		phone: z.string().describe('Phone number in E.164 format.'),
		email: z.string().optional().describe('Contact email address.'),
		companyName: z.string().optional().describe('Company name.'),
		lists: z.string().describe('List IDs, separated by commas'),
		favorited: z
			.boolean()
			.optional()
			.describe('Is the contact marked as favorite?'),
		type: z
			.union([z.literal(0), z.literal(1)])
			.optional()
			.describe(
				'Force type of phone. Possible values: 0 is landline; 1 is mobile; default is -1 (auto-detection).',
			),
		customFieldValues: z
			.array(customFieldValueInput)
			.optional()
			.describe('Custom field values'),
		local: z
			.boolean()
			.optional()
			.describe('Read phone numbers as local ones, without the country code'),
		country: z
			.string()
			.optional()
			.describe('Two-letter country code, such as GB'),
		tags: z
			.array(z.number().int())
			.optional()
			.describe('An array of tag IDs that will be assigned to the contact.'),
		owner: z.number().int().optional().describe('Contact Owner ID'),
	}),
	'contacts.update': z.strictObject({
		id: id,
		firstName: z.string().optional().describe('Contact first name.'),
		lastName: z.string().optional().describe('Contact last name.'),
		phone: z.string().describe('Phone number in E.164 format.'),
		email: z.string().optional().describe('Contact email address.'),
		companyName: z.string().optional().describe('Contact company name.'),
		lists: z.string().describe('List IDs, separated by commas'),
		favorited: z
			.boolean()
			.optional()
			.describe('Is the contact marked as favorite?'),
		type: z
			.union([z.literal(0), z.literal(1)])
			.optional()
			.describe(
				'Force type of phone. Possible values: 0 is landline; 1 is mobile; default is -1 (auto-detection).',
			),
		customFieldValues: z
			.array(customFieldValueInput)
			.optional()
			.describe('Custom field values'),
		local: z
			.boolean()
			.optional()
			.describe('Read phone numbers as local ones, without the country code'),
		country: z
			.string()
			.optional()
			.describe('Two-letter country code, such as GB'),
		tags: z
			.array(z.number().int())
			.optional()
			.describe('An array of tag IDs that will be assigned to the contact.'),
		owner: z.number().int().optional().describe('Contact Owner ID'),
	}),
	'contacts.remove': z.strictObject({ id: id }),
	'contacts.removeMany': z.strictObject({
		ids: z.string().min(1).optional().describe('IDs, separated by commas'),
		all: z
			.boolean()
			.optional()
			.describe('Every one this call covers. Leave ids out then.'),
	}),
	'contacts.removeAll': z.strictObject({}),
	'contacts.setAvatar': z.strictObject({ id, file: FileInputSchema }),
	'contacts.removeAvatar': z.strictObject({ id: id }),
	'contacts.import': z.strictObject({
		file: FileInputSchema,
		column: z
			.string()
			.min(1)
			.describe(
				'Which column holds what, counted from 0, such as 0:firstName;1:lastName;3:phone;4:email',
			),
		listId: id
			.optional()
			.describe(
				'List to add the contacts to. Left out when listName is given.',
			),
		listName: z
			.string()
			.optional()
			.describe('Name of a new list to create for them'),
	}),
	'contacts.getImport': z.strictObject({ id: id }),
	'blocks.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Results per page, up to 100. Default 10.'),
		query: z
			.string()
			.optional()
			.describe('Find blocked contacts by specified search query.'),
		orderBy: z
			.enum(['id', 'firstName', 'lastName'])
			.optional()
			.describe('Order results by some field. Default is id.'),
		direction: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('Order direction. Default is desc.'),
	}),
	'blocks.get': z.strictObject({
		phone: z.string().describe('Phone number to check.'),
	}),
	'blocks.create': z.strictObject({
		phone: z.string().optional().describe('Contact phone number.'),
	}),
	'blocks.remove': z.strictObject({
		phone: z.string().optional().describe('Contact phone number.'),
	}),
	'blocks.removeMany': z.strictObject({
		ids: z.string().min(1).optional().describe('IDs, separated by commas'),
		all: z
			.boolean()
			.optional()
			.describe('Every one this call covers. Leave ids out then.'),
	}),
	'unsubscribers.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Results per page, up to 100. Default 10.'),
	}),
	'unsubscribers.get': z.strictObject({ id: id }),
	'unsubscribers.create': z.strictObject({
		phone: z.string().optional().describe('Contact phone number.'),
		blockIncoming: z
			.boolean()
			.optional()
			.describe(
				'If set to 1, incoming messages from this number will be blocked.',
			),
	}),
	'notes.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Results per page, up to 100. Default 10.'),
		id: id,
	}),
	'notes.get': z.strictObject({ id: id }),
	'notes.create': z.strictObject({
		id: id,
		note: z.string().optional().describe('Contact Note text.'),
	}),
	'notes.update': z.strictObject({
		id: id,
		note: z.string().describe('Contact Note text.'),
	}),
	'notes.remove': z.strictObject({ id: id }),
	'notes.removeMany': z.strictObject({
		id: id,
		ids: z.string().min(1).optional().describe('IDs, separated by commas'),
		all: z
			.boolean()
			.optional()
			.describe('Every one this call covers. Leave ids out then.'),
	}),
	'customFields.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Results per page, up to 100. Default 10.'),
	}),
	'customFields.get': z.strictObject({ id: id }),
	'customFields.create': z.strictObject({
		name: z.string().describe('Custom field name.'),
	}),
	'customFields.update': z.strictObject({
		id: id,
		name: z.string().describe('Custom field name.'),
	}),
	'customFields.setValue': z.strictObject({
		id: id,
		contactId: id.optional().describe('Contact ID.'),
		value: z
			.string()
			.optional()
			.describe(
				'Custom field value. Note that this value is not parsed in any way; it is stored and used in dynamic fields exactly as you send it.',
			),
	}),
	'customFields.remove': z.strictObject({ id: id }),
	'lists.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Results per page, up to 100. Default 10.'),
		orderBy: z
			.enum(['id', 'firstName', 'lastName'])
			.optional()
			.describe('Order results by some field. Default is id.'),
		direction: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('Order direction. Default is desc.'),
		favoriteOnly: z
			.boolean()
			.optional()
			.describe('Return only favorited lists.'),
		onlyMine: z
			.boolean()
			.optional()
			.describe('Return only current user lists.'),
	}),
	'lists.search': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Results per page, up to 100. Default 10.'),
		ids: z.string().min(1).optional().describe('IDs, separated by commas'),
		query: z
			.string()
			.optional()
			.describe('Find lists by specified search query.'),
		onlyMine: z
			.boolean()
			.optional()
			.describe('Return only current user lists.'),
		onlyDefault: z.boolean().optional().describe('Return only default lists.'),
		orderBy: z
			.enum(['id', 'firstName', 'lastName'])
			.optional()
			.describe('Order results by some field. Default is id.'),
		direction: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('Order direction. Default is desc.'),
	}),
	'lists.get': z.strictObject({ id: id }),
	'lists.create': z.strictObject({
		name: z.string().describe('List name.'),
		favorited: z
			.boolean()
			.optional()
			.describe('Is the list favorited? Default is false.'),
		isDefault: z
			.boolean()
			.optional()
			.describe('Is the list default for new contacts (web only)?'),
	}),
	'lists.update': z.strictObject({
		id: id,
		name: z.string().describe('List name.'),
		shared: z
			.boolean()
			.optional()
			.describe('Let every user of the account use this list. Default false.'),
		favorited: z.boolean().optional().describe('Is list favorited.'),
		isDefault: z
			.boolean()
			.optional()
			.describe('Is list default for new contacts (web only).'),
	}),
	'lists.remove': z.strictObject({ id: id }),
	'lists.removeMany': z.strictObject({
		ids: z.string().min(1).optional().describe('IDs, separated by commas'),
		all: z
			.boolean()
			.optional()
			.describe('Every one this call covers. Leave ids out then.'),
	}),
	'lists.listContacts': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Results per page, up to 100. Default 10.'),
		orderBy: z
			.enum(['id', 'firstName', 'lastName'])
			.optional()
			.describe('Order results by some field. Default is id.'),
		direction: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('Order direction. Default is desc.'),
		id: id,
	}),
	'lists.listContactIds': z.strictObject({ id: id }),
	'lists.addContacts': z.strictObject({
		id: id,
		contacts: z.string().describe('Contact IDs, separated by commas'),
	}),
	'lists.replaceContacts': z.strictObject({
		id: id,
		contacts: z.string().describe('Contact IDs, separated by commas'),
	}),
	'lists.removeContacts': z.strictObject({
		id: id,
		contacts: z.string().describe('Contact IDs, separated by commas'),
	}),
	'lists.removeManyContacts': z.strictObject({
		id: id,
		ids: z.string().min(1).optional().describe('IDs, separated by commas'),
		all: z
			.boolean()
			.optional()
			.describe('Every one this call covers. Leave ids out then.'),
	}),
	'lists.setAvatar': z.strictObject({ id, file: FileInputSchema }),
	'lists.removeAvatar': z.strictObject({ id: id }),
	'distributionLists.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Results per page, up to 100. Default 10.'),
		query: z
			.string()
			.optional()
			.describe('Find distribution lists by name or email.'),
		orderBy: z
			.enum(['email', 'name', 'membersCount'])
			.optional()
			.describe('Order results by some field. Default is email.'),
		direction: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('Order direction. Default is desc.'),
	}),
	'distributionLists.get': z.strictObject({ id: id }),
	'distributionLists.create': z.strictObject({
		name: z.string().describe('Distribution list name.'),
		recipients: recipientsInput.describe(
			'Recipients of the distribution list. At least one recipient must be provided across contactIds, groupIds, segmentIds, folderIds and numbers.',
		),
		includeOptions: z
			.enum(['body', 'subject', 'both'])
			.describe(
				'Which part of the incoming email to include in the outgoing SMS.',
			),
		maxLength: z
			.union([
				z.literal(1),
				z.literal(2),
				z.literal(3),
				z.literal(4),
				z.literal(5),
				z.literal(6),
			])
			.describe('Maximum number of SMS parts per message (1-6).'),
		sender: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Phone number or sender ID the forwarded messages are sent from (reply-to). Leave empty to use the account default.',
			),
		sourceType: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Sender source type for the sender field (see Sender settings).',
			),
	}),
	'distributionLists.update': z.strictObject({
		id: id,
		name: z.string().describe('Distribution list name.'),
		recipients: recipientsInput.describe(
			'Recipients of the distribution list. At least one recipient must be provided across contactIds, groupIds, segmentIds, folderIds and numbers.',
		),
		includeOptions: z
			.enum(['body', 'subject', 'both'])
			.describe(
				'Which part of the incoming email to include in the outgoing SMS.',
			),
		maxLength: z
			.union([
				z.literal(1),
				z.literal(2),
				z.literal(3),
				z.literal(4),
				z.literal(5),
				z.literal(6),
			])
			.describe('Maximum number of SMS parts per message (1-6).'),
		sender: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Phone number or sender ID the forwarded messages are sent from (reply-to). Leave empty to use the account default.',
			),
		sourceType: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Sender source type for the sender field (see Sender settings).',
			),
	}),
	'distributionLists.remove': z.strictObject({ id: id }),
	'tags.create': z.strictObject({
		title: z.string().max(50).describe('Tag title.'),
	}),
	'templates.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Results per page, up to 100. Default 10.'),
	}),
	'templates.search': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Results per page, up to 100. Default 10.'),
		ids: z.string().min(1).optional().describe('IDs, separated by commas'),
		name: z.string().optional().describe('Find template by name.'),
		content: z.string().optional().describe('Find template by content.'),
	}),
	'templates.get': z.strictObject({ id: id }),
	'templates.create': z.strictObject({
		name: z.string().describe('Template name.'),
		content: z
			.string()
			.describe('Template text. May contain dynamic fields inside braces.'),
	}),
	'templates.update': z.strictObject({
		id: id,
		name: z.string().describe('Template name.'),
		content: z
			.string()
			.describe('Template text. May contain dynamic fields inside braces.'),
	}),
	'templates.remove': z.strictObject({ id: id }),
	'templates.removeMany': z.strictObject({
		ids: z.string().min(1).optional().describe('IDs, separated by commas'),
		all: z
			.boolean()
			.optional()
			.describe('Every one this call covers. Leave ids out then.'),
	}),
	'senders.list': z.strictObject({
		country: z
			.string()
			.optional()
			.describe('Two-letter country code, such as GB'),
	}),
	'senders.getSettings': z.strictObject({
		country: z
			.string()
			.optional()
			.describe('Two-letter country code, such as GB'),
	}),
	'senders.update': z.strictObject({
		value: z
			.string()
			.describe(
				'Available phone number in international E.164 format or senderid.',
			),
		country: z.string().describe('Two-letter country code, such as GB'),
		chatId: id
			.optional()
			.describe('Set sender setting for specified chat only.'),
	}),
	'senderIds.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Results per page, up to 100. Default 10.'),
	}),
	'senderIds.get': z.strictObject({ id: id }),
	'senderIds.create': z.strictObject({
		senderId: z
			.string()
			.min(1)
			.describe(
				'The Sender ID that you are applying for. 11 characters maximum; Only Latin based characters and digits are allowed; Should contain at least 1 letter.',
			),
		explanation: z
			.string()
			.describe('Explanation of why you need this Sender ID.'),
	}),
	'senderIds.remove': z.strictObject({ id: id }),
	'numbers.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Results per page, up to 100. Default 10.'),
		surveyId: id
			.optional()
			.describe('Fetch only those numbers that are ready for the survey.'),
	}),
	'numbers.get': z.strictObject({ id: id }),
	'numbers.listAvailable': z.strictObject({
		prefix: z
			.number()
			.int()
			.optional()
			.describe(
				'Desired number prefix. Should include the country code (i.e. 447 for UK phone number format). Leave blank to get all the available numbers for the specified country.',
			),
		tollfree: z
			.boolean()
			.optional()
			.describe(
				'Should we show only tollfree numbers (tollfree available only for US).',
			),
		country: z.string().describe('Two-letter country code, such as GB'),
	}),
	'numbers.buy': z.strictObject({
		phone: z.string().describe('Dedicated phone number.'),
		country: z.string().describe('Two-letter country code, such as GB'),
		userId: id.describe(
			'Assigned dedicated number. This number will be available for this account only. You cannot transfer numbers between sub-accounts.',
		),
	}),
	'numbers.remove': z.strictObject({ id: id }),
	'subaccounts.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Results per page, up to 100. Default 10.'),
	}),
	'subaccounts.get': z.strictObject({ id: id }),
	'subaccounts.invite': z.strictObject({
		email: z
			.string()
			.describe('The invitation email will be sent to this email address.'),
		role: z
			.enum(['A', 'U'])
			.describe(
				'Type of account: A for Administrator sub-account; U for Regular User.',
			),
	}),
	'subaccounts.close': z.strictObject({ id: id }),
	'emailCampaigns.send': z.strictObject({
		emailSenderId: id.describe('Email sender ID from your configured senders.'),
		subject: z.string().max(998).describe('Email subject line.'),
		message: z.string().describe('HTML email content.'),
		fromName: z
			.string()
			.max(500)
			.nullable()
			.optional()
			.describe('Optional custom sender name.'),
		replyToEmail: z
			.string()
			.nullable()
			.optional()
			.describe('Optional custom reply-to email address.'),
		recipients: recipientsInput2.describe('Campaign recipients configuration.'),
	}),
	'emailCampaigns.schedule': z.strictObject({
		emailSenderId: id.describe('Email sender ID from your configured senders.'),
		subject: z.string().max(998).describe('Email subject line.'),
		message: z.string().describe('HTML email content.'),
		fromName: z
			.string()
			.max(500)
			.nullable()
			.optional()
			.describe('Optional custom sender name.'),
		replyToEmail: z
			.string()
			.nullable()
			.optional()
			.describe('Optional custom reply-to email address.'),
		recipients: recipientsInput2.describe('Campaign recipients configuration.'),
		scheduleParams: z
			.strictObject({
				startDateTime: when.describe(
					'When to start sending the campaign (ISO 8601 format).',
				),
				timezone: z
					.string()
					.describe('Timezone for the schedule (e.g., "America/New_York").'),
				rrule: z
					.string()
					.nullable()
					.optional()
					.describe('RFC 5545 recurrence rule for recurring campaigns.'),
			})
			.describe('Scheduling configuration for the campaign.'),
	}),
	'emailCampaigns.listSenders': z.strictObject({
		domainId: id
			.optional()
			.describe('Filter email senders by specific domain ID.'),
	}),
	'stats.getMessaging': z.strictObject({
		by: z
			.enum(['off', 'day', 'month', 'year'])
			.optional()
			.describe(
				'off - to get total values per specified time interval; day - to show values grouped by day; month - to show values grouped by month; year - to show values grouped by year.',
			),
		start: z
			.number()
			.int()
			.optional()
			.describe(
				'Time period start in UNIX timestamp format. The default is 7 days prior.',
			),
		end: z
			.number()
			.int()
			.optional()
			.describe(
				'Time period start in UNIX timestamp format. The default is today.',
			),
	}),
	'stats.listSpending': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Results per page, up to 100. Default 10.'),
		start: z
			.string()
			.optional()
			.describe(
				'Time period start in UNIX timestamp format. The default is 7 days prior.',
			),
		end: z
			.string()
			.optional()
			.describe(
				'Time period start in UNIX timestamp format. The default is today.',
			),
	}),
	'stats.getTotals': z.strictObject({}),
};

// Outputs keep fields the vendor adds later. Only what every reply carries is required.
export const textmagicEndpointOutputSchemas = {
	'account.ping': z.looseObject({
		userId: z.number().nullish(),
		ping: z.string().nullish(),
		utcDateTime: z.string().nullish(),
	}),
	'account.get': z.looseObject({
		id: z.number(),
		displayTimeFormat: z.string().nullish(),
		username: z.string().nullish(),
		firstName: z.string().nullish(),
		lastName: z.string().nullish(),
		email: z.string().nullish(),
		status: z.string().nullish(),
		balance: z.number().nullish(),
		phone: z.string().nullish(),
		company: z.string().nullish(),
		currency: currencyRecord.nullish(),
		country: countryRecord.nullish(),
		timezone: timezoneRecord.nullish(),
		subaccountType: z.string().nullish(),
		emailAccepted: z.boolean().nullish(),
		phoneAccepted: z.boolean().nullish(),
		avatar: userImageRecord.nullish(),
	}),
	'account.update': z.looseObject({
		username: z.string().nullish(),
		firstName: z.string().nullish(),
		lastName: z.string().nullish(),
		email: z.string().nullish(),
		phone: z.string().nullish(),
		company: z.string().nullish(),
		timezone: z.number().nullish(),
	}),
	'account.setAvatar': z
		.looseObject({ id: z.number().nullish(), href: z.string().nullish() })
		.nullable(),
	'account.removeAvatar': z.null().nullable(),
	'account.listTimezones': z.union([
		z.array(
			z.looseObject({
				id: z.number().nullish(),
				name: z.string().nullish(),
				offset: z.number().nullish(),
				timezone: z.string().nullish(),
			}),
		),
		z.record(z.string(), z.json()),
	]),
	'account.listCountries': z.array(countryRecord.nullable()),
	'account.listInvoices': z.looseObject({
		page: z.number().nullish(),
		pageCount: z.number().nullish(),
		limit: z.number().nullish(),
		resources: z.array(
			z.looseObject({
				id: z.number().nullish(),
				bundle: z.number().nullish(),
				currency: z.string().nullish(),
				vat: z.number().nullish(),
				paymentMethod: z.string().nullish(),
			}),
		),
	}),
	'alerts.listBalanceOptions': z.looseObject({
		'1': z.string().nullish(),
		'2': z.string().nullish(),
		'3': z.string().nullish(),
		'5': z.string().nullish(),
		'10': z.string().nullish(),
		'20': z.string().nullish(),
		'30': z.string().nullish(),
		'50': z.string().nullish(),
		'100': z.string().nullish(),
		'500': z.string().nullish(),
		'1000': z.string().nullish(),
	}),
	'alerts.getBalance': z.looseObject({
		lowBalanceNotification: z.boolean(),
		alertBalance: z.number().nullish(),
		alertPhone: z.string().nullish(),
		alertEmail1: z.string().nullish(),
		alertEmail2: z.string().nullish(),
		alertEmail3: z.string().nullish(),
	}),
	'alerts.updateBalance': z.null().nullable(),
	'alerts.getInbound': z.looseObject({
		inboundMessageNotification: z.boolean(),
		forwardedCallNotification: z.boolean().nullish(),
		includeSmsHistory: z.boolean().nullish(),
		sendInHtmlFormat: z.boolean().nullish(),
		alertEmail1: z.string().nullish(),
		alertEmail2: z.string().nullish(),
		alertEmail3: z.string().nullish(),
	}),
	'alerts.updateInbound': z.null().nullable(),
	'alerts.updateDesktop': z
		.looseObject({ id: z.number().nullish(), href: z.string().nullish() })
		.nullable(),
	'callbacks.get': z.looseObject({
		outUrl: z.string().nullable(),
		inUrl: z.string().nullish(),
		format: z.string().nullish(),
	}),
	'callbacks.update': z
		.looseObject({ id: z.number().nullish(), href: z.string().nullish() })
		.nullable(),
	'lookups.phone': z.looseObject({
		cost: z.number(),
		country: countryRecord.nullish(),
		local: z.string().nullish(),
		type: z.string().nullish(),
		carrier: z.string().nullish(),
		number164: z.string().nullish(),
		valid: z.boolean().nullish(),
	}),
	'lookups.email': z.looseObject({
		address: z.string(),
		status: z.string().nullish(),
		deliverability: z.string().nullish(),
		reason: z.string().nullish(),
		risk: z.string().nullish(),
		addressType: z.string().nullish(),
		isDisposableAddress: z.boolean().nullish(),
		suggestion: z.string().nullish(),
		emailRole: z.string().nullish(),
		localPart: z.string().nullish(),
		domainPart: z.string().nullish(),
		exchange: z.string().nullish(),
		preference: z.number().nullish(),
		isInWhiteList: z.boolean().nullish(),
		isInBlackList: z.boolean().nullish(),
		hasMx: z.boolean().nullish(),
		hasAa: z.boolean().nullish(),
		hasAaaa: z.boolean().nullish(),
	}),
	'messages.send': z
		.looseObject({
			id: z.number(),
			href: z.string().nullish(),
			type: z.string().nullish(),
			sessionId: z.number().nullish(),
			bulkId: z.number().nullish(),
			messageId: z.number().nullish(),
			scheduleId: z.number().nullish(),
			chatId: z.number().nullish(),
		})
		.nullable(),
	'messages.getPrice': z.looseObject({
		total: z.number(),
		parts: z.number().nullish(),
		countries: z
			.array(
				z.looseObject({
					country: z.string().nullish(),
					countryName: z.string().nullish(),
					allowDedicated: z.boolean().nullish(),
					count: z.number().nullish(),
					max: z.number().nullish(),
					sum: z.union([z.string(), z.number()]).nullish(),
					landline: z.number().nullish(),
				}),
			)
			.nullish(),
	}),
	'messages.preview': z.looseObject({
		messages: z.array(messageOutRecord).nullish(),
	}),
	'messages.list': z.looseObject({
		page: z.number().nullish(),
		pageCount: z.number().nullish(),
		limit: z.number().nullish(),
		resources: z.array(messageOutRecord),
	}),
	'messages.search': z.looseObject({
		page: z.number().nullish(),
		pageCount: z.number().nullish(),
		limit: z.number().nullish(),
		resources: z.array(messageOutRecord),
	}),
	'messages.listHistory': z.looseObject({
		lastId: z.number().nullish(),
		nextLastId: z.number().nullish(),
		limit: z.number().nullish(),
		resources: z.array(messageOutRecord),
	}),
	'messages.get': z.looseObject({
		id: z.number(),
		sender: z.union([z.string(), z.number()]).nullish(),
		receiver: z.union([z.string(), z.number()]).nullish(),
		text: z.string().nullish(),
		status: z.string().nullish(),
		rejectReason: z.string().nullish(),
		contactId: z.number().nullish(),
		sessionId: z.number().nullish(),
		messageTime: z.string().nullish(),
		avatar: z.string().nullish(),
		deleted: z.boolean().nullish(),
		deliveredAt: z.string().nullish(),
		charset: z.string().nullish(),
		charsetLabel: z.string().nullish(),
		firstName: z.string().nullish(),
		lastName: z.string().nullish(),
		country: z.string().nullish(),
		phone: z.string().nullish(),
		price: z.number().nullish(),
		partsCount: z.number().nullish(),
		fromEmail: z.string().nullish(),
		fromNumber: z.string().nullish(),
		senderSource: senderSourceRecord.nullish(),
		session: sessionRecord.nullish(),
	}),
	'messages.remove': z.null().nullable(),
	'messages.removeMany': z.null().nullable(),
	'messages.removeAll': z.null().nullable(),
	'messages.uploadAttachment': z.looseObject({
		chars: z.number().nullish(),
		href: z.string(),
		name: z.string().nullish(),
		size: z.number().nullish(),
		resource: z.string().nullish(),
	}),
	'messages.uploadMms': z.looseObject({
		chars: z.number().nullish(),
		href: z.string(),
		name: z.string().nullish(),
		size: z.number().nullish(),
		resource: z.string().nullish(),
	}),
	'bulks.list': z.looseObject({
		page: z.number().nullish(),
		pageCount: z.number().nullish(),
		limit: z.number().nullish(),
		resources: z.array(
			z.looseObject({
				id: z.number().nullish(),
				status: z.string().nullish(),
				itemsProcessed: z.number().nullish(),
				itemsTotal: z.number().nullish(),
				createdAt: z.string().nullish(),
				session: messageSessionRecord.nullish(),
				text: z.string().nullish(),
			}),
		),
	}),
	'bulks.get': z.looseObject({
		id: z.number(),
		status: z.string().nullish(),
		itemsProcessed: z.number().nullish(),
		itemsTotal: z.number().nullish(),
		createdAt: z.string().nullish(),
		session: messageSessionRecord.nullish(),
		text: z.string().nullish(),
	}),
	'sessions.list': z.looseObject({
		page: z.number().nullish(),
		pageCount: z.number().nullish(),
		limit: z.number().nullish(),
		resources: z.array(messageSessionRecord.nullable()),
	}),
	'sessions.get': z.looseObject({
		id: z.number(),
		startTime: z.string().nullish(),
		text: z.string().nullish(),
		source: z.string().nullish(),
		referenceId: z.string().nullish(),
		price: z.number().nullish(),
		numbersCount: z.number().nullish(),
		destination: z.string().nullish(),
		initiatorId: z.number().nullish(),
		title: z.string().nullish(),
	}),
	'sessions.getStats': z.looseObject({
		failed: z.number().nullish(),
		delivered: z.number().nullish(),
		accepted: z.number().nullish(),
		rejected: z.number().nullish(),
		scheduled: z.number().nullish(),
		all: z.number(),
		sent: z.number().nullish(),
	}),
	'sessions.listMessages': z.looseObject({
		page: z.number().nullish(),
		pageCount: z.number().nullish(),
		limit: z.number().nullish(),
		resources: z.array(messageOutRecord),
	}),
	'sessions.remove': z.null().nullable(),
	'sessions.removeMany': z.null().nullable(),
	'schedules.list': z.looseObject({
		page: z.number().nullish(),
		pageCount: z.number().nullish(),
		limit: z.number().nullish(),
		resources: z.array(
			z.looseObject({
				id: z.number().nullish(),
				nextSend: z.string().nullish(),
				rrule: z.string().nullish(),
				session: messageSessionRecord.nullish(),
				lastSent: z.string().nullish(),
				contactName: z.string().nullish(),
				parameters: parametersRecord.nullish(),
				type: z.string().nullish(),
				summary: z.string().nullish(),
				textParameters: textParametersRecord.nullish(),
				firstOccurrence: z.string().nullish(),
				lastOccurrence: z.string().nullish(),
				recipientsCount: z.number().nullish(),
				timezone: z.string().nullish(),
				completed: z.boolean().nullish(),
				avatar: z.string().nullish(),
				createdAt: z.string().nullish(),
			}),
		),
	}),
	'schedules.search': z.looseObject({
		page: z.number().nullish(),
		pageCount: z.number().nullish(),
		limit: z.number().nullish(),
		resources: z.array(
			z.looseObject({
				id: z.number().nullish(),
				nextSend: z.string().nullish(),
				rrule: z.string().nullish(),
				session: messageSessionRecord.nullish(),
				lastSent: z.string().nullish(),
				contactName: z.string().nullish(),
				parameters: parametersRecord.nullish(),
				type: z.string().nullish(),
				summary: z.string().nullish(),
				textParameters: textParametersRecord.nullish(),
				firstOccurrence: z.string().nullish(),
				lastOccurrence: z.string().nullish(),
				recipientsCount: z.number().nullish(),
				timezone: z.string().nullish(),
				completed: z.boolean().nullish(),
				avatar: z.string().nullish(),
				createdAt: z.string().nullish(),
			}),
		),
	}),
	'schedules.get': z.looseObject({
		id: z.number(),
		nextSend: z.string().nullish(),
		rrule: z.string().nullish(),
		session: messageSessionRecord.nullish(),
		lastSent: z.string().nullish(),
		contactName: z.string().nullish(),
		parameters: parametersRecord.nullish(),
		type: z.string().nullish(),
		summary: z.string().nullish(),
		textParameters: textParametersRecord.nullish(),
		firstOccurrence: z.string().nullish(),
		lastOccurrence: z.string().nullish(),
		recipientsCount: z.number().nullish(),
		timezone: z.string().nullish(),
		completed: z.boolean().nullish(),
		avatar: z.string().nullish(),
		createdAt: z.string().nullish(),
	}),
	'schedules.remove': z.null().nullable(),
	'schedules.removeMany': z.null().nullable(),
	'replies.list': z.looseObject({
		page: z.number().nullish(),
		pageCount: z.number().nullish(),
		limit: z.number().nullish(),
		resources: z.array(messageInRecord),
	}),
	'replies.search': z.looseObject({
		page: z.number().nullish(),
		pageCount: z.number().nullish(),
		limit: z.number().nullish(),
		resources: z.array(messageInRecord),
	}),
	'replies.get': z.looseObject({
		id: z.number(),
		sender: z.string().nullish(),
		receiver: z.string().nullish(),
		messageTime: z.string().nullish(),
		text: z.string().nullish(),
		contactId: z.number().nullish(),
		firstName: z.string().nullish(),
		lastName: z.string().nullish(),
		avatar: z.string().nullish(),
		email: z.string().nullish(),
		contactUserId: z.number().nullish(),
		userId: z.number().nullish(),
	}),
	'replies.remove': z.null().nullable(),
	'replies.removeMany': z.null().nullable(),
	'chats.list': z.looseObject({
		page: z.number().nullish(),
		pageCount: z.number().nullish(),
		limit: z.number().nullish(),
		resources: z.array(chatRecord),
	}),
	'chats.search': z.looseObject({
		page: z.number().nullish(),
		pageCount: z.number().nullish(),
		limit: z.number().nullish(),
		resources: z.array(chatRecord),
	}),
	'chats.searchByIds': z.looseObject({
		page: z.number().nullish(),
		pageCount: z.number().nullish(),
		limit: z.number().nullish(),
		resources: z.array(chatRecord),
	}),
	'chats.searchByRecipient': z.looseObject({
		page: z.number().nullish(),
		pageCount: z.number().nullish(),
		limit: z.number().nullish(),
		resources: z.array(chatRecord),
	}),
	'chats.get': z.looseObject({
		id: z.number(),
		originalId: z.number().nullish(),
		phone: z.union([z.string(), z.number()]).nullish(),
		contact: contactRecord.nullish(),
		unsubscribedContactId: z.number().nullish(),
		unread: z.number().nullish(),
		updatedAt: z.string().nullish(),
		status: z.string().nullish(),
		mute: z.number().nullish(),
		lastMessage: z.string().nullish(),
		direction: z.string().nullish(),
		replyOptionsType: z.string().nullish(),
		from: z.union([z.string(), z.number()]).nullish(),
		mutedUntil: z.string().nullish(),
		timeLeftMute: z.number().nullish(),
		country: countryRecord.nullish(),
		pinned: z.boolean().nullish(),
		type: z.string().nullish(),
		smsPrice: z.number().nullish(),
		mmsPrice: z.number().nullish(),
		tags: z.array(tagRecord).nullish(),
		assigneeId: z.number().nullish(),
		updatedBy: nullableUserPersonalInfoRecord.nullish(),
		createdAt: z.string().nullish(),
		messageTime: z.string().nullish(),
		conversationEnded: z.boolean().nullish(),
		rating: ratingRecord.nullish(),
		webWidgetName: z.string().nullish(),
	}),
	'chats.getByPhone': z.looseObject({
		id: z.number(),
		originalId: z.number().nullish(),
		phone: z.union([z.string(), z.number()]).nullish(),
		contact: contactRecord.nullish(),
		unsubscribedContactId: z.number().nullish(),
		unread: z.number().nullish(),
		updatedAt: z.string().nullish(),
		status: z.string().nullish(),
		mute: z.number().nullish(),
		lastMessage: z.string().nullish(),
		direction: z.string().nullish(),
		replyOptionsType: z.string().nullish(),
		from: z.union([z.string(), z.number()]).nullish(),
		mutedUntil: z.string().nullish(),
		timeLeftMute: z.number().nullish(),
		country: countryRecord.nullish(),
		pinned: z.boolean().nullish(),
		type: z.string().nullish(),
		smsPrice: z.number().nullish(),
		mmsPrice: z.number().nullish(),
		tags: z.array(tagRecord).nullish(),
		assigneeId: z.number().nullish(),
		updatedBy: nullableUserPersonalInfoRecord.nullish(),
		createdAt: z.string().nullish(),
		messageTime: z.string().nullish(),
		conversationEnded: z.boolean().nullish(),
		rating: ratingRecord.nullish(),
		webWidgetName: z.string().nullish(),
	}),
	'chats.listMessages': z.looseObject({
		page: z.number().nullish(),
		pageCount: z.number().nullish(),
		limit: z.number().nullish(),
		resources: z.array(
			z.looseObject({
				id: z.number().nullish(),
				direction: z.string().nullish(),
				sender: z.union([z.string(), z.number()]).nullish(),
				messageTime: z.string().nullish(),
				text: z.string().nullish(),
				receiver: z.union([z.string(), z.number()]).nullish(),
				status: z.string().nullish(),
				firstName: z.string().nullish(),
				lastName: z.string().nullish(),
				sessionId: z.number().nullish(),
				initiatorId: z.number().nullish(),
				messageFileId: z.number().nullish(),
				type: z.string().nullish(),
				chatType: z.string().nullish(),
				chatId: z.number().nullish(),
				isEdited: z.boolean().nullish(),
				errorCode: z.string().nullish(),
				files: z
					.array(
						z.looseObject({
							id: z.union([z.number(), z.string()]).nullish(),
							name: z.string().nullish(),
							originalName: z.string().nullish(),
							mimeType: z.string().nullish(),
							size: z.number().nullish(),
							type: z.string().nullish(),
							createdAt: z.string().nullish(),
							previewUrl: z.string().nullish(),
							url: z.string().nullish(),
							metadata: z
								.looseObject({
									type: z.string().nullish(),
									height: z.number().nullish(),
									width: z.number().nullish(),
									preview: z
										.looseObject({
											height: z.number().nullish(),
											width: z.number().nullish(),
										})
										.nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				payload: z
					.looseObject({
						type: z.string().nullish(),
						mediaPreview: z.string().nullish(),
					})
					.nullish(),
				avatar: z.string().nullish(),
			}),
		),
	}),
	'chats.countUnread': z.looseObject({ total: z.number() }),
	'chats.setStatus': z.looseObject({
		id: z.number(),
		href: z.string().nullish(),
	}),
	'chats.setPinned': z.looseObject({
		id: z.number(),
		href: z.string().nullish(),
	}),
	'chats.setMuted': z.looseObject({
		id: z.number(),
		href: z.string().nullish(),
	}),
	'chats.muteMany': z.null().nullable(),
	'chats.unmuteMany': z.null().nullable(),
	'chats.markUnread': z.null().nullable(),
	'chats.markRead': z.null().nullable(),
	'chats.closeMany': z.null().nullable(),
	'chats.closeRead': z.null().nullable(),
	'chats.reopenMany': z.null().nullable(),
	'chats.removeMany': z.null().nullable(),
	'chats.removeMessages': z.null().nullable(),
	'contacts.list': z.looseObject({
		page: z.number().nullish(),
		pageCount: z.number().nullish(),
		limit: z.number().nullish(),
		resources: z.array(contactRecord.nullable()),
	}),
	'contacts.search': z.looseObject({
		page: z.number().nullish(),
		pageCount: z.number().nullish(),
		limit: z.number().nullish(),
		resources: z.array(contactRecord.nullable()),
	}),
	'contacts.suggest': z.array(
		z.looseObject({
			entityId: z.number().nullish(),
			entityType: z.string().nullish(),
			value: z.union([z.string(), z.number()]).nullish(),
			label: z.string().nullish(),
			sharedBy: z.string().nullish(),
			isShared: z.boolean().nullish(),
			avatar: z.string().nullish(),
			favorited: z.boolean().nullish(),
			userId: z.number().nullish(),
			countryName: z.string().nullish(),
			qposition: z.union([z.number(), z.string()]).nullish(),
			rposition: z.union([z.number(), z.string()]).nullish(),
		}),
	),
	'contacts.listFavorites': z.looseObject({
		page: z.number().nullish(),
		pageCount: z.number().nullish(),
		limit: z.number().nullish(),
		resources: z.array(
			z.looseObject({
				entityId: z.number().nullish(),
				entityType: z.string().nullish(),
				primaryLabel: z.string().nullish(),
				secondaryLabel: z.string().nullish(),
				tertiaryLabel: z.string().nullish(),
				avatar: z.string().nullish(),
			}),
		),
	}),
	'contacts.get': z.looseObject({
		id: z.number(),
		favorited: z.boolean().nullish(),
		blocked: z.boolean().nullish(),
		firstName: z.string().nullish(),
		lastName: z.string().nullish(),
		companyName: z.string().nullish(),
		phone: z.union([z.string(), z.number()]).nullish(),
		email: z.string().nullish(),
		country: countryRecord.nullish(),
		customFields: z.array(customFieldListItemRecord).nullish(),
		customFieldValues: z
			.array(
				z.looseObject({
					fieldId: z.number().nullish(),
					fieldTitle: z.string().nullish(),
					fieldType: z.string().nullish(),
					value: z.json().nullish(),
				}),
			)
			.nullish(),
		user: userRecord.nullish(),
		lists: z.array(listRecord).nullish(),
		owner: userRecord.nullish(),
		tags: z.array(tagRecord).nullish(),
		phoneType: z.string().nullish(),
		avatar: userImageRecord.nullish(),
		notes: z.array(contactNoteRecord).nullish(),
		whatsappPhone: z.union([z.string(), z.number()]).nullish(),
	}),
	'contacts.getByPhone': z.looseObject({
		id: z.number(),
		favorited: z.boolean().nullish(),
		blocked: z.boolean().nullish(),
		firstName: z.string().nullish(),
		lastName: z.string().nullish(),
		companyName: z.string().nullish(),
		phone: z.union([z.string(), z.number()]).nullish(),
		email: z.string().nullish(),
		country: countryRecord.nullish(),
		customFields: z.array(customFieldListItemRecord).nullish(),
		customFieldValues: z
			.array(
				z.looseObject({
					fieldId: z.number().nullish(),
					fieldTitle: z.string().nullish(),
					fieldType: z.string().nullish(),
					value: z.json().nullish(),
				}),
			)
			.nullish(),
		user: userRecord.nullish(),
		lists: z.array(listRecord).nullish(),
		owner: userRecord.nullish(),
		tags: z.array(tagRecord).nullish(),
		phoneType: z.string().nullish(),
		avatar: userImageRecord.nullish(),
		notes: z.array(contactNoteRecord).nullish(),
		whatsappPhone: z.union([z.string(), z.number()]).nullish(),
	}),
	'contacts.listLists': z.looseObject({
		page: z.number().nullish(),
		pageCount: z.number().nullish(),
		limit: z.number().nullish(),
		resources: z.array(listRecord),
	}),
	'contacts.create': z.looseObject({
		id: z.number(),
		href: z.string().nullish(),
	}),
	'contacts.update': z.looseObject({
		id: z.number(),
		href: z.string().nullish(),
	}),
	'contacts.remove': z.null().nullable(),
	'contacts.removeMany': z.null().nullable(),
	'contacts.removeAll': z.null().nullable(),
	'contacts.setAvatar': z.looseObject({
		id: z.number(),
		href: z.string().nullish(),
	}),
	'contacts.removeAvatar': z.null().nullable(),
	'contacts.import': z.looseObject({
		id: z.number(),
		href: z.string().nullish(),
	}),
	'contacts.getImport': z.looseObject({
		status: z.number(),
		processed: z.number().nullish(),
	}),
	'blocks.list': z.looseObject({
		page: z.number().nullish(),
		pageCount: z.number().nullish(),
		limit: z.number().nullish(),
		resources: z.array(contactRecord.nullable()),
	}),
	'blocks.get': z.looseObject({
		id: z.number(),
		favorited: z.boolean().nullish(),
		blocked: z.boolean().nullish(),
		firstName: z.string().nullish(),
		lastName: z.string().nullish(),
		companyName: z.string().nullish(),
		phone: z.union([z.string(), z.number()]).nullish(),
		email: z.string().nullish(),
		country: countryRecord.nullish(),
		customFields: z.array(customFieldListItemRecord).nullish(),
		customFieldValues: z
			.array(
				z.looseObject({
					fieldId: z.number().nullish(),
					fieldTitle: z.string().nullish(),
					fieldType: z.string().nullish(),
					value: z.json().nullish(),
				}),
			)
			.nullish(),
		user: userRecord.nullish(),
		lists: z.array(listRecord).nullish(),
		owner: userRecord.nullish(),
		tags: z.array(tagRecord).nullish(),
		phoneType: z.string().nullish(),
		avatar: userImageRecord.nullish(),
		notes: z.array(contactNoteRecord).nullish(),
		whatsappPhone: z.union([z.string(), z.number()]).nullish(),
	}),
	'blocks.create': z.looseObject({
		id: z.number(),
		href: z.string().nullish(),
	}),
	'blocks.remove': z.null().nullable(),
	'blocks.removeMany': z.null().nullable(),
	'unsubscribers.list': z.looseObject({
		page: z.number().nullish(),
		pageCount: z.number().nullish(),
		limit: z.number().nullish(),
		resources: z.array(
			z.looseObject({
				id: z.number().nullish(),
				phone: z.union([z.string(), z.number()]).nullish(),
				unsubscribeTime: z.string().nullish(),
				firstName: z.string().nullish(),
				lastName: z.string().nullish(),
			}),
		),
	}),
	'unsubscribers.get': z.looseObject({
		id: z.number(),
		phone: z.union([z.string(), z.number()]).nullish(),
		unsubscribeTime: z.string().nullish(),
		firstName: z.string().nullish(),
		lastName: z.string().nullish(),
	}),
	'unsubscribers.create': z.looseObject({
		id: z.number(),
		href: z.string().nullish(),
	}),
	'notes.list': z.looseObject({
		page: z.number().nullish(),
		pageCount: z.number().nullish(),
		limit: z.number().nullish(),
		resources: z.array(contactNoteRecord),
	}),
	'notes.get': z.looseObject({
		id: z.number(),
		createdAt: z.string().nullish(),
		note: z.string().nullish(),
		user: userRecord.nullish(),
	}),
	'notes.create': z.looseObject({ id: z.number(), href: z.string().nullish() }),
	'notes.update': z.looseObject({ id: z.number(), href: z.string().nullish() }),
	'notes.remove': z.null().nullable(),
	'notes.removeMany': z.null().nullable(),
	'customFields.list': z.looseObject({
		page: z.number().nullish(),
		pageCount: z.number().nullish(),
		limit: z.number().nullish(),
		resources: z.array(
			z.looseObject({
				id: z.number().nullish(),
				name: z.string().nullish(),
				createdAt: z.string().nullish(),
			}),
		),
	}),
	'customFields.get': z.looseObject({
		id: z.number(),
		name: z.string().nullish(),
		createdAt: z.string().nullish(),
	}),
	'customFields.create': z.looseObject({
		id: z.number(),
		href: z.string().nullish(),
	}),
	'customFields.update': z.looseObject({
		id: z.number(),
		href: z.string().nullish(),
	}),
	'customFields.setValue': z.looseObject({
		id: z.number(),
		href: z.string().nullish(),
	}),
	'customFields.remove': z.null().nullable(),
	'lists.list': z.looseObject({
		page: z.number().nullish(),
		pageCount: z.number().nullish(),
		limit: z.number().nullish(),
		resources: z.array(listRecord),
	}),
	'lists.search': z.looseObject({
		page: z.number().nullish(),
		pageCount: z.number().nullish(),
		limit: z.number().nullish(),
		resources: z.array(listRecord),
	}),
	'lists.get': z.looseObject({
		id: z.number(),
		name: z.string().nullish(),
		description: z.string().nullish(),
		favorited: z.boolean().nullish(),
		membersCount: z.number().nullish(),
		user: userRecord.nullish(),
		service: z.boolean().nullish(),
		shared: z.boolean().nullish(),
		avatar: userImageRecord.nullish(),
		isDefault: z.boolean().nullish(),
	}),
	'lists.create': z.looseObject({ id: z.number(), href: z.string().nullish() }),
	'lists.update': z.looseObject({ id: z.number(), href: z.string().nullish() }),
	'lists.remove': z.null().nullable(),
	'lists.removeMany': z.null().nullable(),
	'lists.listContacts': z.looseObject({
		page: z.number().nullish(),
		pageCount: z.number().nullish(),
		limit: z.number().nullish(),
		resources: z.array(contactRecord.nullable()),
	}),
	'lists.listContactIds': z.array(z.number()),
	'lists.addContacts': z.looseObject({
		id: z.number(),
		href: z.string().nullish(),
	}),
	'lists.replaceContacts': z.looseObject({
		id: z.number(),
		href: z.string().nullish(),
	}),
	'lists.removeContacts': z.null().nullable(),
	'lists.removeManyContacts': z.null().nullable(),
	'lists.setAvatar': z.looseObject({
		id: z.number(),
		href: z.string().nullish(),
	}),
	'lists.removeAvatar': z.null().nullable(),
	'distributionLists.list': z.looseObject({
		page: z.number().nullish(),
		pageCount: z.number().nullish(),
		limit: z.number().nullish(),
		resources: z.array(
			z.looseObject({
				id: z.number().nullish(),
				name: z.string().nullish(),
				email: z.string().nullish(),
				membersCount: z.number().nullish(),
			}),
		),
	}),
	'distributionLists.get': z.looseObject({
		id: z.number(),
		name: z.string().nullish(),
		email: z.string().nullish(),
		membersCount: z.number().nullish(),
		includeOptions: z.string().nullish(),
		maxLength: z.number().nullish(),
		recipients: z
			.looseObject({
				contactIds: z.array(z.number()).nullish(),
				groupIds: z.array(z.number()).nullish(),
				segmentIds: z.array(z.number()).nullish(),
				folderIds: z.array(z.number()).nullish(),
				numbers: z.array(z.string()).nullish(),
			})
			.nullish(),
		senderSource: z
			.looseObject({
				id: z.number().nullish(),
				phone: z.string().nullish(),
				type: z.string().nullish(),
				countryId: z.string().nullish(),
				label: z.string().nullish(),
				status: z.string().nullish(),
				carrierStatus: z.string().nullish(),
			})
			.nullish(),
	}),
	'distributionLists.create': z.looseObject({
		id: z.number(),
		name: z.string().nullish(),
		email: z.string().nullish(),
		membersCount: z.number().nullish(),
		includeOptions: z.string().nullish(),
		maxLength: z.number().nullish(),
		recipients: z
			.looseObject({
				contactIds: z.array(z.number()).nullish(),
				groupIds: z.array(z.number()).nullish(),
				segmentIds: z.array(z.number()).nullish(),
				folderIds: z.array(z.number()).nullish(),
				numbers: z.array(z.string()).nullish(),
			})
			.nullish(),
		senderSource: z
			.looseObject({
				id: z.number().nullish(),
				phone: z.string().nullish(),
				type: z.string().nullish(),
				countryId: z.string().nullish(),
				label: z.string().nullish(),
				status: z.string().nullish(),
				carrierStatus: z.string().nullish(),
			})
			.nullish(),
	}),
	'distributionLists.update': z.looseObject({
		id: z.number(),
		name: z.string().nullish(),
		email: z.string().nullish(),
		membersCount: z.number().nullish(),
		includeOptions: z.string().nullish(),
		maxLength: z.number().nullish(),
		recipients: z
			.looseObject({
				contactIds: z.array(z.number()).nullish(),
				groupIds: z.array(z.number()).nullish(),
				segmentIds: z.array(z.number()).nullish(),
				folderIds: z.array(z.number()).nullish(),
				numbers: z.array(z.string()).nullish(),
			})
			.nullish(),
		senderSource: z
			.looseObject({
				id: z.number().nullish(),
				phone: z.string().nullish(),
				type: z.string().nullish(),
				countryId: z.string().nullish(),
				label: z.string().nullish(),
				status: z.string().nullish(),
				carrierStatus: z.string().nullish(),
			})
			.nullish(),
	}),
	'distributionLists.remove': z.null().nullable(),
	'tags.create': z.looseObject({ id: z.number(), title: z.string().nullish() }),
	'templates.list': z.looseObject({
		page: z.number().nullish(),
		pageCount: z.number().nullish(),
		limit: z.number().nullish(),
		resources: z.array(
			z.looseObject({
				id: z.number().nullish(),
				name: z.string().nullish(),
				content: z.string().nullish(),
				lastModified: z.string().nullish(),
			}),
		),
	}),
	'templates.search': z.looseObject({
		page: z.number().nullish(),
		pageCount: z.number().nullish(),
		limit: z.number().nullish(),
		resources: z.array(
			z.looseObject({
				id: z.number().nullish(),
				name: z.string().nullish(),
				content: z.string().nullish(),
				lastModified: z.string().nullish(),
			}),
		),
	}),
	'templates.get': z.looseObject({
		id: z.number(),
		name: z.string().nullish(),
		content: z.string().nullish(),
		lastModified: z.string().nullish(),
	}),
	'templates.create': z.looseObject({
		id: z.number(),
		href: z.string().nullish(),
	}),
	'templates.update': z.looseObject({
		id: z.number(),
		href: z.string().nullish(),
	}),
	'templates.remove': z.null().nullable(),
	'templates.removeMany': z.null().nullable(),
	'senders.list': z.looseObject({
		dedicated: z.array(z.union([z.string(), z.number()])).nullish(),
		user: z.array(z.union([z.string(), z.number()])).nullish(),
		shared: z.array(z.union([z.string(), z.number()])).nullish(),
		senderIds: z.array(z.union([z.string(), z.number()])).nullish(),
		userCarrierTwilio: z.array(z.union([z.string(), z.number()])).nullish(),
		userCarrierVonage: z.array(z.union([z.string(), z.number()])).nullish(),
		userCarrierSinch: z.array(z.union([z.string(), z.number()])).nullish(),
		uCarrierBandwidth: z.array(z.union([z.string(), z.number()])).nullish(),
		ucTwilioSenderId: z.array(z.string()).nullish(),
	}),
	'senders.getSettings': z.looseObject({
		user: z.array(senderSettingsItemRecord).nullish(),
		special: z.array(senderSettingsItemRecord).nullish(),
		other: z.array(senderSettingsItemRecord).nullish(),
	}),
	'senders.update': z.null().nullable(),
	'senderIds.list': z.looseObject({
		page: z.number().nullish(),
		pageCount: z.number().nullish(),
		limit: z.number().nullish(),
		resources: z.array(
			z.looseObject({
				id: z.number().nullish(),
				displayTimeFormat: z.string().nullish(),
				senderId: z.string().nullish(),
				user: userRecord.nullish(),
				status: z.string().nullish(),
			}),
		),
	}),
	'senderIds.get': z.looseObject({
		id: z.number(),
		displayTimeFormat: z.string().nullish(),
		senderId: z.string().nullish(),
		user: userRecord.nullish(),
		status: z.string().nullish(),
	}),
	'senderIds.create': z.looseObject({
		id: z.number(),
		href: z.string().nullish(),
	}),
	'senderIds.remove': z.null().nullable(),
	'numbers.list': z.looseObject({
		page: z.number().nullish(),
		pageCount: z.number().nullish(),
		limit: z.number().nullish(),
		resources: z.array(
			z.looseObject({
				id: z.number().nullish(),
				displayTimeFormat: z.string().nullish(),
				phone: z.string().nullish(),
				user: userRecord.nullish(),
				purchasedAt: z.string().nullish(),
				expireAt: z.string().nullish(),
				status: z.string().nullish(),
				country: countryRecord.nullish(),
			}),
		),
	}),
	'numbers.get': z.looseObject({
		id: z.number(),
		displayTimeFormat: z.string().nullish(),
		phone: z.string().nullish(),
		user: userRecord.nullish(),
		purchasedAt: z.string().nullish(),
		expireAt: z.string().nullish(),
		status: z.string().nullish(),
		country: countryRecord.nullish(),
	}),
	'numbers.listAvailable': z.looseObject({
		numbers: z.array(z.union([z.string(), z.number()])),
		price: z.number().nullish(),
		giftType: z.string().nullish(),
	}),
	'numbers.buy': z
		.looseObject({ id: z.number().nullish(), href: z.string().nullish() })
		.nullable(),
	'numbers.remove': z.null().nullable(),
	'subaccounts.list': z.looseObject({
		page: z.number().nullish(),
		pageCount: z.number().nullish(),
		limit: z.number().nullish(),
		id: z.number().nullish(),
		displayTimeFormat: z.string().nullish(),
		username: z.string().nullish(),
		firstName: z.string().nullish(),
		lastName: z.string().nullish(),
		email: z.string().nullish(),
		status: z.string().nullish(),
		balance: z.number().nullish(),
		phone: z.string().nullish(),
		company: z.string().nullish(),
		currency: currencyRecord.nullish(),
		country: countryRecord.nullish(),
		timezone: timezoneRecord.nullish(),
		subaccountType: z.string().nullish(),
		emailAccepted: z.boolean().nullish(),
		phoneAccepted: z.boolean().nullish(),
		avatar: userImageRecord.nullish(),
		resources: z
			.array(
				z.looseObject({
					id: z.number().nullish(),
					displayTimeFormat: z.string().nullish(),
					username: z.string().nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					email: z.string().nullish(),
					status: z.string().nullish(),
					balance: z.number().nullish(),
					phone: z.string().nullish(),
					company: z.string().nullish(),
					currency: currencyRecord.nullish(),
					country: countryRecord.nullish(),
					timezone: timezoneRecord.nullish(),
					subaccountType: z.string().nullish(),
					emailAccepted: z.boolean().nullish(),
					phoneAccepted: z.boolean().nullish(),
					avatar: userImageRecord.nullish(),
				}),
			)
			.nullish(),
	}),
	'subaccounts.get': z.looseObject({
		id: z.number(),
		displayTimeFormat: z.string().nullish(),
		username: z.string().nullish(),
		firstName: z.string().nullish(),
		lastName: z.string().nullish(),
		email: z.string().nullish(),
		status: z.string().nullish(),
		balance: z.number().nullish(),
		phone: z.string().nullish(),
		company: z.string().nullish(),
		currency: currencyRecord.nullish(),
		country: countryRecord.nullish(),
		timezone: timezoneRecord.nullish(),
		subaccountType: z.string().nullish(),
		emailAccepted: z.boolean().nullish(),
		phoneAccepted: z.boolean().nullish(),
		avatar: userImageRecord.nullish(),
	}),
	'subaccounts.invite': z.null().nullable(),
	'subaccounts.close': z.null().nullable(),
	'emailCampaigns.send': z.looseObject({
		id: z.number(),
		status: z.string().nullish(),
		emailSenderId: z.number().nullish(),
		startAt: z.string().nullish(),
		createdBy: userPersonalInfoRecord.nullish(),
		fromName: z.string().nullish(),
		fromEmail: z.string().nullish(),
		replyToEmail: z.string().nullish(),
		subject: z.string().nullish(),
		html: z.string().nullish(),
		cost: z.number().nullish(),
		totals: z
			.looseObject({
				recipients: z.number().nullish(),
				delivered: z.number().nullish(),
				rejected: z.number().nullish(),
				failed: z.number().nullish(),
				opened: z.number().nullish(),
				clicked: z.number().nullish(),
				spamReports: z.number().nullish(),
				unsubscribed: z.number().nullish(),
			})
			.nullish(),
		outboundEmail: z
			.looseObject({
				id: z.number().nullish(),
				sendTime: z.string().nullish(),
				fromName: z.string().nullish(),
				fromEmail: z.string().nullish(),
				replyToEmail: z.string().nullish(),
				recipientFullName: z.string().nullish(),
				recipientEmail: z.string().nullish(),
				emailSubject: z.string().nullish(),
				emailContent: z.string().nullish(),
				source: z.string().nullish(),
				status: z.string().nullish(),
				cost: z.number().nullish(),
				statusReason: z.string().nullish(),
				contactId: z.number().nullish(),
				initiatorId: z.number().nullish(),
			})
			.nullish(),
		failedReason: z.string().nullish(),
	}),
	'emailCampaigns.schedule': z.looseObject({
		campaign: z
			.looseObject({
				id: z.number().nullish(),
				status: z.string().nullish(),
				emailSenderId: z.number().nullish(),
				startAt: z.string().nullish(),
				endAt: z.string().nullish(),
				nextSendAt: z.string().nullish(),
				createdBy: userPersonalInfoRecord.nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				type: z.string().nullish(),
				fromName: z.string().nullish(),
				fromEmail: z.string().nullish(),
				replyToEmail: z.string().nullish(),
				subject: z.string().nullish(),
				html: z.string().nullish(),
				recipientsCount: z.number().nullish(),
				sendingTimezone: z.string().nullish(),
				rrule: z.string().nullish(),
				occurrenceSummary: z.string().nullish(),
			})
			.nullish(),
		cost: z.number(),
	}),
	'emailCampaigns.listSenders': z.looseObject({
		items: z.array(
			z.looseObject({
				id: z.number().nullish(),
				domainId: z.number().nullish(),
				email: z.string().nullish(),
				createdAt: z.string().nullish(),
				domainStatus: z.string().nullish(),
				fromName: z.string().nullish(),
				replyTo: z.string().nullish(),
			}),
		),
	}),
	'stats.getMessaging': z.array(
		z.looseObject({
			replyRate: z.number().nullish(),
			date: z.string().nullish(),
			deliveryRate: z.number().nullish(),
			costs: z.number().nullish(),
			messagesReceived: z.number().nullish(),
			messagesSentDelivered: z.number().nullish(),
			messagesSentAccepted: z.number().nullish(),
			messagesSentBuffered: z.number().nullish(),
			messagesSentFailed: z.number().nullish(),
			messagesSentRejected: z.number().nullish(),
			messagesSentParts: z.number().nullish(),
		}),
	),
	'stats.listSpending': z.looseObject({
		page: z.number().nullish(),
		pageCount: z.number().nullish(),
		limit: z.number().nullish(),
		resources: z.array(
			z.looseObject({
				id: z.number().nullish(),
				userId: z.number().nullish(),
				date: z.string().nullish(),
				balance: z.number().nullish(),
				delta: z.number().nullish(),
				type: z.string().nullish(),
				value: z.union([z.string(), z.number()]).nullish(),
				comment: z.string().nullish(),
			}),
		),
	}),
	'stats.getTotals': z.looseObject({
		contacts: z.number(),
		sent: z.number().nullish(),
		received: z.number().nullish(),
	}),
};
