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
// A masked address such as a***@***.*** is refused, so it can't be saved back.
const email = z.string().regex(/^[^\s@*]+@[^\s@*.]+(\.[^\s@*.]+)+$/);
export const id = z.union([
	z.number().int().positive(),
	z.string().regex(/^[1-9]\d*$/),
]);
const text = z.string().min(1);
// MailUp runs these on its server. A double quote would end the expression early.
const expression = z
	.string()
	.min(1)
	.regex(/^[^"]*$/, 'Use single quotes inside');
const paging = {
	pageNumber: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('The first page is 0.'),
	pageSize: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe('The default is 20.'),
	filterby: expression
		.optional()
		.describe(
			"A condition on the fields of the reply, such as Email=='peter@example.com' or Subject.Contains('sale'). Text has to match upper and lower case. An empty list can also mean a wrong field or value here.",
		),
	orderby: expression
		.optional()
		.describe('A field and a direction, such as idMessage desc.'),
};
const listOf = <T extends z.ZodType>(item: T) =>
	z.looseObject({
		Items: z.array(item),
		PageNumber: z.number().nullish(),
		PageSize: z.number().nullish(),
		TotalElementsCount: z.number().nullish(),
		IsPaginated: z.boolean().nullish(),
	});
const fieldValues = z.array(
	z.strictObject({
		Id: z.number().int().positive().describe('From recipientFields.list.'),
		Description: z.string().nullable().optional(),
		Value: z.string().nullable(),
	}),
);
// An empty text means that there is none, as in MailUp's own examples.
const prefix = z.string().regex(/^((00|\+)?\d{1,4})?$/);
const mobile = {
	MobileNumber: z
		.string()
		.regex(/^(\d{4,15})?$/)
		.nullable()
		.optional()
		.describe(
			'Without the country prefix. A number also subscribes the person to the texts of the list.',
		),
	MobilePrefix: prefix
		.nullable()
		.optional()
		.describe('Country prefix, such as 0039.'),
};
const person = z.strictObject({
	Email: email,
	Name: z.string().optional(),
	...mobile,
	Fields: fieldValues.optional(),
});
// MailUp wants a name for each person in an import. It may be empty, so that is sent when nobody gives one.
const named = z.string().default('');
const people = z
	.array(person.extend({ Name: named }))
	.min(1)
	.max(5000);
const texter = z.strictObject({
	MobileNumber: z.string().regex(/^\d{4,15}$/),
	MobilePrefix: prefix.describe(
		'Country prefix, such as 0039. With an empty text, the one of the list applies.',
	),
	Name: named,
	Fields: fieldValues.optional(),
});
const tag = z.strictObject({
	Id: z.number().int().positive(),
	Name: z.string().optional(),
	Enabled: z.boolean().optional(),
});
const tracking = z.strictObject({
	Enabled: z.boolean(),
	Protocols: z.array(z.string()).nullable().optional(),
	CustomParams: z.string().nullable().optional(),
});
const message = {
	Subject: text,
	Content: z.string().describe('The HTML of the message.'),
	Notes: z.string().nullable().optional().describe('For the team only.'),
	PreHeader: z.string().nullable().optional(),
	Tags: z
		.array(tag)
		.nullable()
		.optional()
		.describe('Tags of the list, from messageTags.list.'),
	Fields: fieldValues
		.nullable()
		.optional()
		.describe('Defaults for the personal fields used in the message.'),
	UseDynamicField: z
		.boolean()
		.nullable()
		.optional()
		.describe('true fills in personal fields, such as [firstname].'),
	Embed: z.boolean().optional(),
	IsConfirmation: z
		.boolean()
		.optional()
		.describe('true makes it a request to confirm a subscription.'),
	TrackingInfo: tracking.nullable().optional(),
};
// A read returns these too. They are taken back so that a whole record can be saved.
const known = {
	idList: z.number().int().optional(),
	idMessage: z.number().int().optional(),
	CreationDate: z.string().nullable().optional(),
	Structure: z.string().nullable().optional(),
};
// An update replaces the message, so nothing it knows may be left out by accident.
const whole = {
	Tags: z
		.array(tag)
		.describe(
			'Tags of the list, from messageTags.list. Empty keeps the old ones.',
		),
	PreHeader: z
		.string()
		.describe(
			'messages.get always shows null here. Send the present text to keep it, or an empty text for none.',
		),
	Notes: message.Notes.unwrap(),
	UseDynamicField: message.UseDynamicField.unwrap().describe(
		'If messages.get does not show it, send true when the text holds personal fields, such as [firstname].',
	),
	Embed: message.Embed.unwrap(),
	IsConfirmation: message.IsConfirmation.unwrap(),
	TrackingInfo: message.TrackingInfo.unwrap(),
};
const sms = {
	Subject: text.describe('For the team only.'),
	Content: text.describe('What the person reads.'),
	Notes: z.string().nullable().optional(),
	IsUnicode: z
		.boolean()
		.optional()
		.describe('true for letters outside the Western alphabet.'),
	Sender: z
		.string()
		.max(16)
		.nullable()
		.optional()
		.describe(
			'Up to 11 letters and digits, or a phone number. MailUp keeps it, but always sends with the sender of the list.',
		),
	UseDynamicField: z.boolean().nullable().optional(),
	Tags: z.array(tag).nullable().optional(),
	Fields: fieldValues.nullable().optional(),
};
const utc = z
	.string()
	.regex(/^\d{4}-\d\d-\d\d ([01]\d|2[0-3]):[0-5]\d:[0-5]\dZ$/)
	.refine(exists, 'Use a date that exists');
// MailUp does not say what it does with a time that is over.
const after = (minutes: number) =>
	utc.refine(
		(v) => Date.parse(v) > Date.now() + minutes * 60_000,
		'Use a later time',
	);
const when = z
	.union([z.literal('hold'), after(0)])
	.optional()
	.describe(
		'A time in UTC that is still to come, such as 2030-01-31 09:00:00Z, or the word hold. hold keeps the sending waiting until sendings.schedule or sendings.start. Leave it out to send now.',
	);
const whenSms = after(0)
	.optional()
	.describe(
		'A time in UTC that is still to come, such as 2030-01-31 09:00:00Z. Leave it out to send now.',
	);
const planned = z.strictObject({
	Date: after(5).describe(
		'A time in UTC, at least 5 minutes from now, such as 2030-01-31 09:00:00Z.',
	),
});
const groups = z.array(z.number().int().positive()).min(1).optional();
const sender = {
	SenderName: expression.optional().describe('Needs SenderAddress.'),
	SenderAddress: email
		.optional()
		.describe(
			'An address MailUp trusts, from trustedSenders.list. Needs SenderName.',
		),
	replyto: email.optional(),
};
const bothOrNone = (v: { SenderName?: string; SenderAddress?: string }) =>
	(v.SenderName === undefined) === (v.SenderAddress === undefined);
const alone = {
	path: ['SenderName'],
	message: 'Send SenderName and SenderAddress together',
};
const sent = z.looseObject({
	Id: numeric.nullish(),
	Sent: numeric.nullish(),
	idMessage: numeric.nullish(),
	InvalidRecipients: z.array(z.string()).nullish(),
	UnprocessedRecipients: z.array(z.string()).nullish(),
});

export const mailupEndpointInputSchemas = {
	'account.get': z.strictObject({}),
	'account.getDetails': z.strictObject({}),
	'lists.list': z.strictObject({
		pageNumber: paging.pageNumber,
		pageSize: paging.pageSize,
		filterby: paging.filterby,
		orderby: paging.orderby,
	}),
	'lists.get': z.strictObject({ list_id: id }),
	'lists.create': z.strictObject({
		body: z
			.strictObject({
				Name: text.max(50),
				Business: z.boolean().describe('Emails go to companies.'),
				Customer: z.boolean().describe('Emails go to consumers.'),
				OwnerEmail: email.describe(
					'The address emails come from. MailUp has to trust it: trustedSenders.request.',
				),
				ReplyTo: email,
				NLSenderName: text.describe('The name emails come from.'),
				CompanyName: text,
				ContactName: text,
				Address: text,
				City: text,
				CountryCode: z.string().length(2).describe('From lists.listCountries.'),
				PermissionReminder: text.describe('Why people get these emails.'),
				WebSiteUrl: text,
				Description: z.string().optional(),
				TimeZoneCode: z
					.string()
					.optional()
					.describe('From lists.listTimezones.'),
				IdSettings: z.number().int().positive().optional(),
				UseDefaultSettings: z.boolean().optional(),
			})
			.refine(
				(v) => (v.IdSettings !== undefined) !== (v.UseDefaultSettings === true),
				{
					path: ['IdSettings'],
					message: 'Send IdSettings, or UseDefaultSettings true',
				},
			),
	}),
	'lists.delete': z.strictObject({
		list_id: id,
		list_guid: z.guid().describe('ListGuid of the same list, from lists.list.'),
	}),
	'lists.listCountries': z.strictObject({}),
	'lists.listTimezones': z.strictObject({}),
	'lists.listTemplates': z.strictObject({
		list_id: id,
		pageNumber: paging.pageNumber,
		pageSize: paging.pageSize,
		filterby: paging.filterby,
		orderby: paging.orderby,
	}),
	'lists.getTemplate': z.strictObject({ list_id: id, template_id: id }),
	'groups.list': z.strictObject({
		list_id: id,
		pageNumber: paging.pageNumber,
		pageSize: paging.pageSize,
		filterby: paging.filterby,
		orderby: paging.orderby,
	}),
	'groups.create': z.strictObject({
		list_id: id,
		body: z.strictObject({ Name: text, Notes: z.string().optional() }),
	}),
	'groups.update': z.strictObject({
		list_id: id,
		group_id: id,
		body: z.strictObject({
			Name: text,
			Notes: z.string().describe('Send the present notes to keep them.'),
		}),
	}),
	'groups.empty': z.strictObject({ list_id: id, group_id: id }),
	'groups.delete': z.strictObject({ list_id: id, group_id: id }),
	'groups.listRecipients': z.strictObject({
		group_id: id,
		pageNumber: paging.pageNumber,
		pageSize: paging.pageSize,
		filterby: paging.filterby,
		orderby: paging.orderby,
	}),
	'recipients.find': z
		.strictObject({
			email: email.optional(),
			sms: z
				.string()
				.regex(/^(00|\+)\d{6,19}$/)
				.optional()
				.describe(
					'Mobile number with its country prefix, such as 00393351234567.',
				),
			pageNumber: paging.pageNumber,
			pageSize: paging.pageSize,
			filterby: paging.filterby,
			orderby: paging.orderby,
		})
		.refine((v) => v.email !== undefined || v.sms !== undefined, {
			path: ['email'],
			message: 'Send email or sms',
		}),
	'recipients.get': z.strictObject({ recipient_id: id }),
	'recipients.listSubscribed': z.strictObject({
		list_id: id,
		pageNumber: paging.pageNumber,
		pageSize: paging.pageSize,
		filterby: paging.filterby,
		orderby: paging.orderby,
	}),
	'recipients.listUnsubscribed': z.strictObject({
		list_id: id,
		pageNumber: paging.pageNumber,
		pageSize: paging.pageSize,
		filterby: paging.filterby,
		orderby: paging.orderby,
	}),
	'recipients.listPending': z.strictObject({
		list_id: id,
		pageNumber: paging.pageNumber,
		pageSize: paging.pageSize,
		filterby: paging.filterby,
		orderby: paging.orderby,
	}),
	'recipients.listSubscriptions': z.strictObject({
		recipient_id: id,
		pageNumber: paging.pageNumber,
		pageSize: paging.pageSize,
		filterby: paging.filterby,
		orderby: paging.orderby,
	}),
	'recipients.listGroups': z.strictObject({
		list_id: id,
		recipient_id: id,
		pageNumber: paging.pageNumber,
		pageSize: paging.pageSize,
		filterby: paging.filterby,
		orderby: paging.orderby,
	}),
	'recipients.add': z.strictObject({ list_id: id, body: person }),
	'recipients.addWithConfirmation': z.strictObject({
		list_id: id,
		body: person,
	}),
	'recipients.addToGroup': z.strictObject({ group_id: id, body: person }),
	'recipients.importToList': z.strictObject({ list_id: id, body: people }),
	'recipients.importToGroup': z.strictObject({ group_id: id, body: people }),
	'recipients.importAsUnsubscribed': z.strictObject({
		list_id: id,
		body: z
			.array(z.strictObject({ Email: email, Name: named }))
			.min(1)
			.max(5000),
	}),
	'recipients.update': z.strictObject({
		body: z.strictObject({
			idRecipient: z.number().int().positive(),
			Email: email,
			Name: z.string().nullable(),
			MobileNumber: mobile.MobileNumber.unwrap(),
			MobilePrefix: mobile.MobilePrefix.unwrap(),
			Fields: fieldValues.min(1),
		}),
	}),
	'recipients.subscribe': z.strictObject({ list_id: id, recipient_id: id }),
	'recipients.unsubscribe': z.strictObject({ list_id: id, recipient_id: id }),
	'recipients.unsubscribeFromLists': z.strictObject({
		recipient_id: id,
		body: z.array(z.number().int().positive()).min(1).describe('List IDs.'),
	}),
	'recipients.joinGroup': z.strictObject({ group_id: id, recipient_id: id }),
	'recipients.leaveGroup': z.strictObject({ group_id: id, recipient_id: id }),
	'recipients.deleteFromList': z.strictObject({
		list_id: id,
		recipient_id: id,
	}),
	'recipients.deleteEverywhere': z.strictObject({ recipient_id: id }),
	'recipientFields.list': z.strictObject({
		pageNumber: paging.pageNumber,
		pageSize: paging.pageSize,
		filterby: paging.filterby,
		orderby: paging.orderby,
	}),
	'imports.list': z.strictObject({
		pageNumber: paging.pageNumber,
		pageSize: paging.pageSize,
		filterby: paging.filterby,
		orderby: paging.orderby,
	}),
	'imports.get': z.strictObject({ import_id: id }),
	'imports.getStatus': z.strictObject({ import_id: id }),
	'messages.list': z.strictObject({
		list_id: id,
		pageNumber: paging.pageNumber,
		pageSize: paging.pageSize,
		filterby: paging.filterby,
		orderby: paging.orderby,
	}),
	'messages.listAll': z.strictObject({
		pageNumber: paging.pageNumber,
		pageSize: paging.pageSize,
		filterby: paging.filterby,
		orderby: paging.orderby,
	}),
	'messages.listPublished': z.strictObject({
		list_id: id,
		pageNumber: paging.pageNumber,
		pageSize: paging.pageSize,
		filterby: paging.filterby,
		orderby: paging.orderby,
	}),
	'messages.listArchived': z.strictObject({
		list_id: id,
		pageNumber: paging.pageNumber,
		pageSize: paging.pageSize,
		filterby: paging.filterby,
		orderby: paging.orderby,
	}),
	'messages.get': z.strictObject({ list_id: id, message_id: id }),
	'messages.create': z.strictObject({
		list_id: id,
		body: z.strictObject(message),
	}),
	'messages.createFromTemplate': z.strictObject({
		list_id: id,
		template_id: id,
	}),
	'messages.copy': z.strictObject({
		list_id: id,
		message_id: id,
		body: z
			.strictObject({ Subject: text.optional(), Notes: z.string().optional() })
			.optional(),
	}),
	'messages.update': z.strictObject({
		list_id: id,
		message_id: id,
		body: z.strictObject({
			...message,
			...whole,
			...known,
			Attachments: z
				.array(z.json())
				.nullable()
				.optional()
				.describe('Ignored. Use messageAttachments.'),
		}),
	}),
	'messages.setOnlineVisibility': z.strictObject({
		list_id: id,
		message_id: id,
		body: z.boolean(),
	}),
	'messages.delete': z.strictObject({ list_id: id, message_id: id }),
	'messageAttachments.list': z.strictObject({ list_id: id, message_id: id }),
	'messageAttachments.delete': z.strictObject({
		list_id: id,
		message_id: id,
		slot: z.number().int().min(1).max(5),
	}),
	'messageTags.list': z.strictObject({
		list_id: id,
		pageNumber: paging.pageNumber,
		pageSize: paging.pageSize,
		filterby: paging.filterby,
		orderby: paging.orderby,
	}),
	'messageTags.create': z.strictObject({
		list_id: id,
		body: text.describe('The name.'),
	}),
	'messageTags.rename': z.strictObject({
		list_id: id,
		tag_id: id,
		body: z.strictObject({
			Id: z.number().int().positive(),
			Name: text,
			Enabled: z.boolean(),
		}),
	}),
	'messageTags.delete': z.strictObject({ list_id: id, tag_id: id }),
	'messages.sendToList': z
		.strictObject({
			list_id: id,
			message_id: id,
			inGroups: groups.describe('Only people in one of these groups.'),
			notInGroups: groups.describe('Leave out people in one of these groups.'),
			datetime: when,
			SenderName: sender.SenderName,
			SenderAddress: sender.SenderAddress,
			replyto: sender.replyto,
		})
		.refine(bothOrNone, alone),
	'messages.sendToGroup': z
		.strictObject({
			group_id: id,
			message_id: id,
			datetime: when,
			SenderName: sender.SenderName,
			SenderAddress: sender.SenderAddress,
			replyto: sender.replyto,
		})
		.refine(bothOrNone, alone),
	'messages.sendToRecipient': z
		.strictObject({
			SenderName: sender.SenderName,
			SenderAddress: sender.SenderAddress,
			replyto: sender.replyto,
			body: z.strictObject({
				Email: email,
				idMessage: z.number().int().positive(),
			}),
		})
		.refine(bothOrNone, alone),
	'messages.listSendHistory': z.strictObject({
		list_id: id,
		message_id: id,
		pageNumber: paging.pageNumber,
		pageSize: paging.pageSize,
		filterby: paging.filterby,
		orderby: paging.orderby,
	}),
	'sendings.listRunning': z.strictObject({
		pageNumber: paging.pageNumber,
		pageSize: paging.pageSize,
		filterby: paging.filterby,
		orderby: paging.orderby,
	}),
	'sendings.listScheduled': z.strictObject({
		pageNumber: paging.pageNumber,
		pageSize: paging.pageSize,
		filterby: paging.filterby,
		orderby: paging.orderby,
	}),
	'sendings.listOnHold': z.strictObject({
		pageNumber: paging.pageNumber,
		pageSize: paging.pageSize,
		filterby: paging.filterby,
		orderby: paging.orderby,
	}),
	'sendings.getEarliestTime': z.strictObject({ sending_id: id }),
	'sendings.schedule': z.strictObject({ sending_id: id, body: planned }),
	'sendings.start': z.strictObject({ sending_id: id }),
	'smsSendings.listRunning': z.strictObject({
		pageNumber: paging.pageNumber,
		pageSize: paging.pageSize,
		filterby: paging.filterby,
		orderby: paging.orderby,
	}),
	'smsSendings.listScheduled': z.strictObject({
		pageNumber: paging.pageNumber,
		pageSize: paging.pageSize,
		filterby: paging.filterby,
		orderby: paging.orderby,
	}),
	'smsSendings.listOnHold': z.strictObject({
		pageNumber: paging.pageNumber,
		pageSize: paging.pageSize,
		filterby: paging.filterby,
		orderby: paging.orderby,
	}),
	'smsSendings.getEarliestTime': z.strictObject({ sending_id: id }),
	'smsSendings.schedule': z.strictObject({ sending_id: id, body: planned }),
	'smsSendings.start': z.strictObject({ sending_id: id }),
	'sendings.stop': z.strictObject({ sending_id: id }),
	'sendings.delete': z.strictObject({ sending_id: id }),
	'trustedSenders.list': z.strictObject({
		pageNumber: paging.pageNumber,
		pageSize: paging.pageSize,
		filterby: paging.filterby,
		orderby: paging.orderby,
	}),
	'trustedSenders.request': z.strictObject({
		body: z.strictObject({ Email: email }),
	}),
	'smsMessages.list': z.strictObject({
		list_id: id,
		pageNumber: paging.pageNumber,
		pageSize: paging.pageSize,
		filterby: paging.filterby,
		orderby: paging.orderby,
	}),
	'smsMessages.get': z.strictObject({ list_id: id, message_id: id }),
	'smsMessages.create': z.strictObject({
		list_id: id,
		body: z.strictObject(sms),
	}),
	'smsMessages.update': z.strictObject({
		list_id: id,
		message_id: id,
		body: z.strictObject({ ...sms, ...known }),
	}),
	'smsMessages.delete': z.strictObject({ list_id: id, message_id: id }),
	'smsMessages.sendToList': z.strictObject({
		list_id: id,
		message_id: id,
		datetime: whenSms,
	}),
	'smsMessages.sendToGroup': z.strictObject({
		group_id: id,
		message_id: id,
		datetime: whenSms,
	}),
	'smsMessages.sendToRecipient': z.strictObject({
		list_id: id.describe('The list of the message. Used for the check only.'),
		body: z.strictObject({
			Number: z.string().regex(/^\d{4,15}$/),
			Prefix: z.string().regex(/^(00|\+)?\d{1,4}$/),
			idMessage: z.number().int().positive(),
		}),
	}),
	'smsMessages.getReport': z.strictObject({ message_id: id }),
	'smsMessages.listReportDetails': z.strictObject({
		message_id: id,
		pageNumber: paging.pageNumber,
		pageSize: paging.pageSize,
		filterby: paging.filterby,
		orderby: paging.orderby,
	}),
	'smsRecipients.listSubscribed': z.strictObject({
		list_id: id,
		pageNumber: paging.pageNumber,
		pageSize: paging.pageSize,
		filterby: paging.filterby,
		orderby: paging.orderby,
	}),
	'smsRecipients.listUnsubscribed': z.strictObject({
		list_id: id,
		pageNumber: paging.pageNumber,
		pageSize: paging.pageSize,
		filterby: paging.filterby,
		orderby: paging.orderby,
	}),
	'smsRecipients.add': z.strictObject({ list_id: id, body: texter }),
	'smsRecipients.subscribe': z.strictObject({ list_id: id, recipient_id: id }),
	'smsRecipients.unsubscribe': z.strictObject({
		list_id: id,
		recipient_id: id,
	}),
	'messageStats.countRecipients': z.strictObject({ message_id: id }),
	'messageStats.countViews': z.strictObject({ message_id: id }),
	'messageStats.countClicks': z.strictObject({ message_id: id }),
	'messageStats.countBounces': z.strictObject({ message_id: id }),
	'messageStats.countUnsubscriptions': z.strictObject({ message_id: id }),
	'messageStats.listRecipients': z.strictObject({
		message_id: id,
		pageNumber: paging.pageNumber,
		pageSize: paging.pageSize,
		filterby: paging.filterby,
		orderby: paging.orderby,
	}),
	'messageStats.listViews': z.strictObject({
		message_id: id,
		pageNumber: paging.pageNumber,
		pageSize: paging.pageSize,
		filterby: paging.filterby,
		orderby: paging.orderby,
	}),
	'messageStats.listClicks': z.strictObject({
		message_id: id,
		pageNumber: paging.pageNumber,
		pageSize: paging.pageSize,
		filterby: paging.filterby,
		orderby: paging.orderby,
	}),
	'messageStats.listLinks': z.strictObject({
		message_id: id,
		pageNumber: paging.pageNumber,
		pageSize: paging.pageSize,
		filterby: paging.filterby,
		orderby: paging.orderby,
	}),
	'messageStats.listLinkClicks': z.strictObject({
		message_id: id,
		pageNumber: paging.pageNumber,
		pageSize: paging.pageSize,
		filterby: paging.filterby,
		orderby: paging.orderby,
	}),
	'messageStats.listBounces': z.strictObject({
		message_id: id,
		pageNumber: paging.pageNumber,
		pageSize: paging.pageSize,
		filterby: paging.filterby,
		orderby: paging.orderby,
	}),
	'messageStats.listUnsubscriptions': z.strictObject({
		message_id: id,
		pageNumber: paging.pageNumber,
		pageSize: paging.pageSize,
		filterby: paging.filterby,
		orderby: paging.orderby,
	}),
	'recipientStats.listDeliveries': z.strictObject({
		recipient_id: id,
		pageNumber: paging.pageNumber,
		pageSize: paging.pageSize,
		filterby: paging.filterby,
		orderby: paging.orderby,
	}),
	'recipientStats.listViews': z.strictObject({
		recipient_id: id,
		pageNumber: paging.pageNumber,
		pageSize: paging.pageSize,
		filterby: paging.filterby,
		orderby: paging.orderby,
	}),
	'recipientStats.listClicks': z.strictObject({
		recipient_id: id,
		pageNumber: paging.pageNumber,
		pageSize: paging.pageSize,
		filterby: paging.filterby,
		orderby: paging.orderby,
	}),
	'recipientStats.listBounces': z.strictObject({
		recipient_id: id,
		pageNumber: paging.pageNumber,
		pageSize: paging.pageSize,
		filterby: paging.filterby,
		orderby: paging.orderby,
	}),
	'recipientStats.listUnsubscriptions': z.strictObject({
		recipient_id: id,
		pageNumber: paging.pageNumber,
		pageSize: paging.pageSize,
		filterby: paging.filterby,
		orderby: paging.orderby,
	}),
	'lists.countRecipients': z.strictObject({ list_id: id }),
	'groups.countRecipients': z.strictObject({ list_id: id, group_id: id }),
};
export const mailupEndpointOutputSchemas = {
	'account.get': z.looseObject({
		AccountName: z.string().nullish(),
		Company: z.string().nullish(),
		ExpiryDate: z.string().nullish(),
		IsTrial: z.boolean().nullish(),
		UID: z.string().nullish(),
		Url: z.string().nullish(),
		Username: z.string().nullish(),
		Version: z.string().nullish(),
	}),
	'account.getDetails': z.looseObject({
		AutoRenewal: z.boolean().nullish(),
		Company: z.string().nullish(),
		CreditsByList: z
			.array(
				z.looseObject({
					Credit: numeric.nullish(),
					ListId: reference.nullish(),
				}),
			)
			.nullish(),
		Email: z.string().nullish(),
		ExpiryDate: z.string().nullish(),
		IsTrial: z.boolean().nullish(),
		Lang: z.string().nullish(),
		Plan: numeric.nullish(),
		TotalCredits: numeric.nullish(),
		UID: z.string().nullish(),
		Url: z.string().nullish(),
		Username: z.string().nullish(),
		Version: z.string().nullish(),
	}),
	'lists.list': listOf(
		z.looseObject({
			Company: z.string().nullish(),
			Description: z.string().nullish(),
			IdList: numeric.nullish(),
			ListGuid: z.string().nullish(),
			Name: z.string().nullish(),
		}),
	),
	'lists.get': z.looseObject({
		BouncedEmail: z.string().nullish(),
		Charset: z.string().nullish(),
		ConversionlabTrackCode: z.string().nullish(),
		DefaultPrefix: z.string().nullish(),
		Description: z.string().nullish(),
		Disclaimer: z.string().nullish(),
		Format: z.string().nullish(),
		FrontendForm: z.boolean().nullish(),
		HeaderListUnsubscriber: z.string().nullish(),
		HeaderXAbuse: z.string().nullish(),
		KBMax: numeric.nullish(),
		LinkTrackingParameters: z.string().nullish(),
		MultiOptoutList: z.string().nullish(),
		MultipartText: z.boolean().nullish(),
		NotifyEmail: z.string().nullish(),
		OptoutType: numeric.nullish(),
		Public: z.boolean().nullish(),
		ScopeCode: numeric.nullish(),
		SendConfirmSms: z.boolean().nullish(),
		SendEmailOptout: z.boolean().nullish(),
		SmsSenderName: z.string().nullish(),
		SubscribedEmail: z.boolean().nullish(),
		TimeZoneCode: z.string().nullish(),
		TrackOnOpened: z.boolean().nullish(),
		Address: z.string().nullish(),
		Business: z.boolean().nullish(),
		City: z.string().nullish(),
		CompanyName: z.string().nullish(),
		ContactName: z.string().nullish(),
		CountryCode: z.string().nullish(),
		Customer: z.boolean().nullish(),
		DisplayAs: z.string().nullish(),
		IdList: numeric.nullish(),
		ListGuid: z.string().nullish(),
		NLSenderName: z.string().nullish(),
		Name: z.string().nullish(),
		OwnerEmail: z.string().nullish(),
		PermissionReminder: z.string().nullish(),
		Phone: z.string().nullish(),
		PostalCode: z.string().nullish(),
		ReplyTo: z.string().nullish(),
		StateOrProvince: z.string().nullish(),
		WebSiteUrl: z.string().nullish(),
	}),
	'lists.create': z.looseObject({
		BouncedEmail: z.string().nullish(),
		Charset: z.string().nullish(),
		ConversionlabTrackCode: z.string().nullish(),
		DefaultPrefix: z.string().nullish(),
		Description: z.string().nullish(),
		Disclaimer: z.string().nullish(),
		Format: z.string().nullish(),
		FrontendForm: z.boolean().nullish(),
		HeaderListUnsubscriber: z.string().nullish(),
		HeaderXAbuse: z.string().nullish(),
		KBMax: numeric.nullish(),
		LinkTrackingParameters: z.string().nullish(),
		MultiOptoutList: z.string().nullish(),
		MultipartText: z.boolean().nullish(),
		NotifyEmail: z.string().nullish(),
		OptoutType: numeric.nullish(),
		Public: z.boolean().nullish(),
		ScopeCode: numeric.nullish(),
		SendConfirmSms: z.boolean().nullish(),
		SendEmailOptout: z.boolean().nullish(),
		SmsSenderName: z.string().nullish(),
		SubscribedEmail: z.boolean().nullish(),
		TimeZoneCode: z.string().nullish(),
		TrackOnOpened: z.boolean().nullish(),
		Address: z.string().nullish(),
		Business: z.boolean().nullish(),
		City: z.string().nullish(),
		CompanyName: z.string().nullish(),
		ContactName: z.string().nullish(),
		CountryCode: z.string().nullish(),
		Customer: z.boolean().nullish(),
		DisplayAs: z.string().nullish(),
		IdList: numeric.nullish(),
		ListGuid: z.string().nullish(),
		NLSenderName: z.string().nullish(),
		Name: z.string().nullish(),
		OwnerEmail: z.string().nullish(),
		PermissionReminder: z.string().nullish(),
		Phone: z.string().nullish(),
		PostalCode: z.string().nullish(),
		ReplyTo: z.string().nullish(),
		StateOrProvince: z.string().nullish(),
		WebSiteUrl: z.string().nullish(),
	}),
	'lists.delete': z.null(),
	'lists.listCountries': z.array(
		z.looseObject({
			CountryCode: z.string().nullish(),
			CountryName: z.string().nullish(),
		}),
	),
	'lists.listTimezones': z.array(
		z.looseObject({
			OffsetFromUTC: z.string().nullish(),
			TimeZoneCode: z.string().nullish(),
			TimeZoneDescription: z.string().nullish(),
			TimeZoneName: z.string().nullish(),
		}),
	),
	'lists.listTemplates': listOf(
		z.looseObject({
			Id: reference.nullish(),
			Text: z.string().nullish(),
			Thumbnail: z.string().nullish(),
			Title: z.string().nullish(),
		}),
	),
	'lists.getTemplate': z.looseObject({
		Id: reference.nullish(),
		Text: z.string().nullish(),
		Thumbnail: z.string().nullish(),
		Title: z.string().nullish(),
		Content: z.string().nullish(),
	}),
	'groups.list': listOf(
		z.looseObject({
			Count: numeric.nullish(),
			Deletable: z.boolean().nullish(),
			Name: z.string().nullish(),
			Notes: z.string().nullish(),
			idGroup: numeric.nullish(),
			idList: numeric.nullish(),
		}),
	),
	'groups.create': z.looseObject({
		Count: numeric.nullish(),
		Deletable: z.boolean().nullish(),
		Name: z.string().nullish(),
		Notes: z.string().nullish(),
		idGroup: numeric.nullish(),
		idList: numeric.nullish(),
	}),
	'groups.update': z.looseObject({
		Count: numeric.nullish(),
		Deletable: z.boolean().nullish(),
		Name: z.string().nullish(),
		Notes: z.string().nullish(),
		idGroup: numeric.nullish(),
		idList: numeric.nullish(),
	}),
	'groups.empty': z.looseObject({ Removed: numeric.nullish() }),
	'groups.delete': z.null(),
	'groups.listRecipients': listOf(
		z.looseObject({
			Fields: z
				.array(
					z.looseObject({
						Description: z.string().nullish(),
						Id: reference.nullish(),
						Value: z.string().nullish(),
					}),
				)
				.nullish(),
			Name: z.string().nullish(),
			idRecipient: numeric.nullish(),
			Email: z.string().nullish(),
			MobileNumber: z.string().nullish(),
			MobilePrefix: z.string().nullish(),
		}),
	),
	'recipients.find': listOf(
		z.looseObject({
			Fields: z
				.array(
					z.looseObject({
						Description: z.string().nullish(),
						Id: reference.nullish(),
						Value: z.string().nullish(),
					}),
				)
				.nullish(),
			Name: z.string().nullish(),
			idRecipient: numeric.nullish(),
			Email: z.string().nullish(),
			MobileNumber: z.string().nullish(),
			MobilePrefix: z.string().nullish(),
			PendingOnEmailChannel: z.array(numeric).nullish(),
			PendingOnSmsChannel: z.array(numeric).nullish(),
			SubscribedOnEmailChannel: z.array(numeric).nullish(),
			SubscribedOnSmsChannel: z.array(numeric).nullish(),
			UnsubscribedOnEmailChannel: z.array(numeric).nullish(),
			UnsubscribedOnSmsChannel: z.array(numeric).nullish(),
		}),
	),
	'recipients.get': z.looseObject({
		Fields: z
			.array(
				z.looseObject({
					Description: z.string().nullish(),
					Id: reference.nullish(),
					Value: z.string().nullish(),
				}),
			)
			.nullish(),
		Name: z.string().nullish(),
		idRecipient: numeric.nullish(),
		Email: z.string().nullish(),
		MobileNumber: z.string().nullish(),
		MobilePrefix: z.string().nullish(),
		PendingOnEmailChannel: z.array(numeric).nullish(),
		PendingOnSmsChannel: z.array(numeric).nullish(),
		SubscribedOnEmailChannel: z.array(numeric).nullish(),
		SubscribedOnSmsChannel: z.array(numeric).nullish(),
		UnsubscribedOnEmailChannel: z.array(numeric).nullish(),
		UnsubscribedOnSmsChannel: z.array(numeric).nullish(),
	}),
	'recipients.listSubscribed': listOf(
		z.looseObject({
			Fields: z
				.array(
					z.looseObject({
						Description: z.string().nullish(),
						Id: reference.nullish(),
						Value: z.string().nullish(),
					}),
				)
				.nullish(),
			Name: z.string().nullish(),
			idRecipient: numeric.nullish(),
			Email: z.string().nullish(),
			MobileNumber: z.string().nullish(),
			MobilePrefix: z.string().nullish(),
		}),
	),
	'recipients.listUnsubscribed': listOf(
		z.looseObject({
			Fields: z
				.array(
					z.looseObject({
						Description: z.string().nullish(),
						Id: reference.nullish(),
						Value: z.string().nullish(),
					}),
				)
				.nullish(),
			Name: z.string().nullish(),
			idRecipient: numeric.nullish(),
			Email: z.string().nullish(),
			MobileNumber: z.string().nullish(),
			MobilePrefix: z.string().nullish(),
		}),
	),
	'recipients.listPending': listOf(
		z.looseObject({
			Fields: z
				.array(
					z.looseObject({
						Description: z.string().nullish(),
						Id: reference.nullish(),
						Value: z.string().nullish(),
					}),
				)
				.nullish(),
			Name: z.string().nullish(),
			idRecipient: numeric.nullish(),
			Email: z.string().nullish(),
			MobileNumber: z.string().nullish(),
			MobilePrefix: z.string().nullish(),
		}),
	),
	'recipients.listSubscriptions': listOf(
		z.looseObject({
			IdList: numeric.nullish(),
			Optin_Date: z.string().nullish(),
			Optin_Request_Date: z.string().nullish(),
			Optin_Request_IP: z.string().nullish(),
			Optout_Date: z.string().nullish(),
			Optout_MsgID: numeric.nullish(),
			Optout_Subtype: numeric.nullish(),
			Optout_Type: numeric.nullish(),
			Status: z.string().nullish(),
		}),
	),
	'recipients.listGroups': listOf(
		z.looseObject({
			Count: numeric.nullish(),
			Deletable: z.boolean().nullish(),
			Name: z.string().nullish(),
			Notes: z.string().nullish(),
			idGroup: numeric.nullish(),
			idList: numeric.nullish(),
		}),
	),
	'recipients.add': z.number(),
	'recipients.addWithConfirmation': z.number(),
	'recipients.addToGroup': z.number(),
	'recipients.importToList': z.number(),
	'recipients.importToGroup': z.number(),
	'recipients.importAsUnsubscribed': z.number(),
	'recipients.update': z.looseObject({
		Fields: z
			.array(
				z.looseObject({
					Description: z.string().nullish(),
					Id: reference.nullish(),
					Value: z.string().nullish(),
				}),
			)
			.nullish(),
		Name: z.string().nullish(),
		idRecipient: numeric.nullish(),
		Email: z.string().nullish(),
		MobileNumber: z.string().nullish(),
		MobilePrefix: z.string().nullish(),
	}),
	'recipients.subscribe': z.null(),
	'recipients.unsubscribe': z.null(),
	'recipients.unsubscribeFromLists': z.looseObject({
		NotUnsubscribedFrom: z.array(numeric).nullish(),
		UnsubscribedFrom: z.array(numeric).nullish(),
	}),
	'recipients.joinGroup': z.null(),
	'recipients.leaveGroup': z.null(),
	'recipients.deleteFromList': z.looseObject({
		Deleted: z.boolean().nullish(),
		IdList: numeric.nullish(),
		Message: z.string().nullish(),
	}),
	'recipients.deleteEverywhere': z.array(
		z.looseObject({
			Deleted: z.boolean().nullish(),
			IdList: numeric.nullish(),
			Message: z.string().nullish(),
		}),
	),
	'recipientFields.list': listOf(
		z.looseObject({
			Description: z.string().nullish(),
			Id: reference.nullish(),
		}),
	),
	'imports.list': listOf(
		z.looseObject({
			Filename: z.string().nullish(),
			IdImport: numeric.nullish(),
			IdList: numeric.nullish(),
			Rows: numeric.nullish(),
			StartDate: z.string().nullish(),
			StatusCode: numeric.nullish(),
		}),
	),
	'imports.get': z.looseObject({
		EndDate: z.string().nullish(),
		FieldSeparator: z.string().nullish(),
		Filename: z.string().nullish(),
		IdGroups: z.array(numeric).nullish(),
		IdImport: numeric.nullish(),
		IdList: numeric.nullish(),
		IgnoreDoubleQuotes: z.boolean().nullish(),
		IgnoreFirstRow: z.boolean().nullish(),
		ImportAsUnsubscribed: z.boolean().nullish(),
		IncludePendingRecipients: z.boolean().nullish(),
		OverwriteEmptyFields: z.boolean().nullish(),
		ReplaceExistingGroup: z.boolean().nullish(),
		Rows: z
			.looseObject({
				Invalid: z
					.looseObject({
						InvalidEmail: numeric.nullish(),
						InvalidNumber: numeric.nullish(),
						Total: numeric.nullish(),
						WithoutEmail: numeric.nullish(),
						WithoutNumber: numeric.nullish(),
						WithoutPrefix: numeric.nullish(),
					})
					.nullish(),
				Total: numeric.nullish(),
				Valid: z
					.looseObject({
						EmailNew: numeric.nullish(),
						EmailUpdate: numeric.nullish(),
						NumberNew: numeric.nullish(),
						NumberUpdate: numeric.nullish(),
						RepeatedEmail: numeric.nullish(),
						RepeatedNumber: numeric.nullish(),
						Total: numeric.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		SendConfirmationEmail: z.boolean().nullish(),
		StartDate: z.string().nullish(),
		StatusCode: numeric.nullish(),
		StopDate: z.string().nullish(),
		TextDelimiter: z.string().nullish(),
	}),
	'imports.getStatus': z.looseObject({
		Completed: z.boolean().nullish(),
		CreatedRecipients: numeric.nullish(),
		ImportedRecipients: numeric.nullish(),
		NotValidRecipients: numeric.nullish(),
		UpdatedRecipients: numeric.nullish(),
		ValidRecipients: numeric.nullish(),
		idImport: numeric.nullish(),
	}),
	'messages.list': listOf(
		z.looseObject({
			CreationDate: z.string().nullish(),
			Notes: z.string().nullish(),
			Subject: z.string().nullish(),
			idList: numeric.nullish(),
			idMessage: numeric.nullish(),
			ServiceType: numeric.nullish(),
		}),
	),
	'messages.listAll': listOf(
		z.looseObject({
			CreationDate: z.string().nullish(),
			Notes: z.string().nullish(),
			Subject: z.string().nullish(),
			idList: numeric.nullish(),
			idMessage: numeric.nullish(),
			ServiceType: numeric.nullish(),
		}),
	),
	'messages.listPublished': listOf(
		z.looseObject({
			CreationDate: z.string().nullish(),
			Notes: z.string().nullish(),
			Subject: z.string().nullish(),
			idList: numeric.nullish(),
			idMessage: numeric.nullish(),
			LastSendDate: z.string().nullish(),
			Url: z.string().nullish(),
		}),
	),
	'messages.listArchived': listOf(
		z.looseObject({
			CreationDate: z.string().nullish(),
			Notes: z.string().nullish(),
			Subject: z.string().nullish(),
			idList: numeric.nullish(),
			idMessage: numeric.nullish(),
			LastSendDate: z.string().nullish(),
			Url: z.string().nullish(),
		}),
	),
	'messages.get': z.looseObject({
		CreationDate: z.string().nullish(),
		Notes: z.string().nullish(),
		Subject: z.string().nullish(),
		idList: numeric.nullish(),
		idMessage: numeric.nullish(),
		Content: z.string().nullish(),
		Fields: z
			.array(
				z.looseObject({
					Description: z.string().nullish(),
					Id: reference.nullish(),
					Value: z.string().nullish(),
				}),
			)
			.nullish(),
		Structure: z.string().nullish(),
		Tags: z
			.array(
				z.looseObject({
					Enabled: z.boolean().nullish(),
					Id: reference.nullish(),
					Name: z.string().nullish(),
				}),
			)
			.nullish(),
		UseDynamicField: z.boolean().nullish(),
		Embed: z.boolean().nullish(),
		IsConfirmation: z.boolean().nullish(),
		PreHeader: z.string().nullish(),
		TrackingInfo: z
			.looseObject({
				CustomParams: z.string().nullish(),
				Enabled: z.boolean().nullish(),
				Protocols: z.array(z.string()).nullish(),
			})
			.nullish(),
		Attachments: z
			.array(
				z.looseObject({
					Name: z.string().nullish(),
					Path: z.string().nullish(),
					Slot: numeric.nullish(),
				}),
			)
			.nullish(),
	}),
	'messages.create': z.looseObject({
		CreationDate: z.string().nullish(),
		Notes: z.string().nullish(),
		Subject: z.string().nullish(),
		idList: numeric.nullish(),
		idMessage: numeric.nullish(),
	}),
	'messages.createFromTemplate': z.looseObject({
		CreationDate: z.string().nullish(),
		Notes: z.string().nullish(),
		Subject: z.string().nullish(),
		idList: numeric.nullish(),
		idMessage: numeric.nullish(),
	}),
	'messages.copy': z.looseObject({
		CreationDate: z.string().nullish(),
		Notes: z.string().nullish(),
		Subject: z.string().nullish(),
		idList: numeric.nullish(),
		idMessage: numeric.nullish(),
	}),
	'messages.update': z.looseObject({
		CreationDate: z.string().nullish(),
		Notes: z.string().nullish(),
		Subject: z.string().nullish(),
		idList: numeric.nullish(),
		idMessage: numeric.nullish(),
	}),
	'messages.setOnlineVisibility': z.null(),
	'messages.delete': z.null(),
	'messageAttachments.list': z.array(
		z.looseObject({
			Name: z.string().nullish(),
			Path: z.string().nullish(),
			Slot: numeric.nullish(),
		}),
	),
	'messageAttachments.delete': z.array(
		z.looseObject({
			Name: z.string().nullish(),
			Path: z.string().nullish(),
			Slot: numeric.nullish(),
		}),
	),
	'messageTags.list': listOf(
		z.looseObject({
			Enabled: z.boolean().nullish(),
			Id: reference.nullish(),
			Name: z.string().nullish(),
		}),
	),
	'messageTags.create': z.looseObject({
		Enabled: z.boolean().nullish(),
		Id: reference.nullish(),
		Name: z.string().nullish(),
	}),
	'messageTags.rename': z.looseObject({
		Enabled: z.boolean().nullish(),
		Id: reference.nullish(),
		Name: z.string().nullish(),
	}),
	'messageTags.delete': z.null(),
	'messages.sendToList': sent,
	'messages.sendToGroup': sent,
	'messages.sendToRecipient': sent,
	'messages.listSendHistory': listOf(
		z.looseObject({
			EndDate: z.string().nullish(),
			Id: reference.nullish(),
			Kb_transferred: numeric.nullish(),
			Recipients: numeric.nullish(),
			SenderEmail: z.string().nullish(),
			SenderName: z.string().nullish(),
			StartDate: z.string().nullish(),
			idMessage: numeric.nullish(),
		}),
	),
	'sendings.listRunning': listOf(
		z.looseObject({
			Id: reference.nullish(),
			IdList: numeric.nullish(),
			IdMessage: numeric.nullish(),
			Notes: z.string().nullish(),
			StartDate: z.string().nullish(),
			State: z.string().nullish(),
			Subject: z.string().nullish(),
			Type: z.string().nullish(),
		}),
	),
	'sendings.listScheduled': listOf(
		z.looseObject({
			Id: reference.nullish(),
			IdList: numeric.nullish(),
			IdMessage: numeric.nullish(),
			Notes: z.string().nullish(),
			StartDate: z.string().nullish(),
			State: z.string().nullish(),
			Subject: z.string().nullish(),
			Type: z.string().nullish(),
		}),
	),
	'sendings.listOnHold': listOf(
		z.looseObject({
			Id: reference.nullish(),
			IdList: numeric.nullish(),
			IdMessage: numeric.nullish(),
			Notes: z.string().nullish(),
			StartDate: z.string().nullish(),
			State: z.string().nullish(),
			Subject: z.string().nullish(),
			Type: z.string().nullish(),
		}),
	),
	'sendings.getEarliestTime': z.string(),
	'sendings.schedule': z.looseObject({
		Id: reference.nullish(),
		IdList: numeric.nullish(),
		IdMessage: numeric.nullish(),
		Notes: z.string().nullish(),
		StartDate: z.string().nullish(),
		State: z.string().nullish(),
		Subject: z.string().nullish(),
		Type: z.string().nullish(),
	}),
	'sendings.start': z.looseObject({
		Id: reference.nullish(),
		IdList: numeric.nullish(),
		IdMessage: numeric.nullish(),
		Notes: z.string().nullish(),
		StartDate: z.string().nullish(),
		State: z.string().nullish(),
		Subject: z.string().nullish(),
		Type: z.string().nullish(),
	}),
	'smsSendings.listRunning': listOf(
		z.looseObject({
			Id: reference.nullish(),
			IdList: numeric.nullish(),
			IdMessage: numeric.nullish(),
			Notes: z.string().nullish(),
			StartDate: z.string().nullish(),
			State: z.string().nullish(),
			Subject: z.string().nullish(),
			Type: z.string().nullish(),
		}),
	),
	'smsSendings.listScheduled': listOf(
		z.looseObject({
			Id: reference.nullish(),
			IdList: numeric.nullish(),
			IdMessage: numeric.nullish(),
			Notes: z.string().nullish(),
			StartDate: z.string().nullish(),
			State: z.string().nullish(),
			Subject: z.string().nullish(),
			Type: z.string().nullish(),
		}),
	),
	'smsSendings.listOnHold': listOf(
		z.looseObject({
			Id: reference.nullish(),
			IdList: numeric.nullish(),
			IdMessage: numeric.nullish(),
			Notes: z.string().nullish(),
			StartDate: z.string().nullish(),
			State: z.string().nullish(),
			Subject: z.string().nullish(),
			Type: z.string().nullish(),
		}),
	),
	'smsSendings.getEarliestTime': z.string(),
	'smsSendings.schedule': z.looseObject({
		Id: reference.nullish(),
		IdList: numeric.nullish(),
		IdMessage: numeric.nullish(),
		Notes: z.string().nullish(),
		StartDate: z.string().nullish(),
		State: z.string().nullish(),
		Subject: z.string().nullish(),
		Type: z.string().nullish(),
	}),
	'smsSendings.start': z.looseObject({
		Id: reference.nullish(),
		IdList: numeric.nullish(),
		IdMessage: numeric.nullish(),
		Notes: z.string().nullish(),
		StartDate: z.string().nullish(),
		State: z.string().nullish(),
		Subject: z.string().nullish(),
		Type: z.string().nullish(),
	}),
	'sendings.stop': z.null(),
	'sendings.delete': z.looseObject({ IsDeleted: z.boolean().nullish() }),
	'trustedSenders.list': listOf(
		z.looseObject({
			AuthorizationDate: z.string().nullish(),
			CreationDate: z.string().nullish(),
			EmailAddress: z.string().nullish(),
			IdTrustedSender: z.string().nullish(),
			StatusCode: numeric.nullish(),
			StatusDescription: z.string().nullish(),
			UpdateDate: z.string().nullish(),
		}),
	),
	'trustedSenders.request': z.looseObject({
		AuthorizationDate: z.string().nullish(),
		CreationDate: z.string().nullish(),
		EmailAddress: z.string().nullish(),
		IdTrustedSender: z.string().nullish(),
		StatusCode: numeric.nullish(),
		StatusDescription: z.string().nullish(),
		UpdateDate: z.string().nullish(),
	}),
	'smsMessages.list': listOf(
		z.looseObject({
			CreationDate: z.string().nullish(),
			Notes: z.string().nullish(),
			Subject: z.string().nullish(),
			idList: numeric.nullish(),
			idMessage: numeric.nullish(),
		}),
	),
	'smsMessages.get': z.looseObject({
		CreationDate: z.string().nullish(),
		Notes: z.string().nullish(),
		Subject: z.string().nullish(),
		idList: numeric.nullish(),
		idMessage: numeric.nullish(),
		Content: z.string().nullish(),
		Fields: z
			.array(
				z.looseObject({
					Description: z.string().nullish(),
					Id: reference.nullish(),
					Value: z.string().nullish(),
				}),
			)
			.nullish(),
		Structure: z.string().nullish(),
		Tags: z
			.array(
				z.looseObject({
					Enabled: z.boolean().nullish(),
					Id: reference.nullish(),
					Name: z.string().nullish(),
				}),
			)
			.nullish(),
		UseDynamicField: z.boolean().nullish(),
		IsUnicode: z.boolean().nullish(),
		Sender: z.string().nullish(),
	}),
	'smsMessages.create': z.looseObject({
		CreationDate: z.string().nullish(),
		Notes: z.string().nullish(),
		Subject: z.string().nullish(),
		idList: numeric.nullish(),
		idMessage: numeric.nullish(),
	}),
	'smsMessages.update': z.looseObject({
		CreationDate: z.string().nullish(),
		Notes: z.string().nullish(),
		Subject: z.string().nullish(),
		idList: numeric.nullish(),
		idMessage: numeric.nullish(),
	}),
	'smsMessages.delete': z.null(),
	'smsMessages.sendToList': sent,
	'smsMessages.sendToGroup': sent,
	'smsMessages.sendToRecipient': sent,
	'smsMessages.getReport': z.looseObject({
		Duration: z.string().nullish(),
		EndDate: z.string().nullish(),
		StartDate: z.string().nullish(),
		TotalCost: numeric.nullish(),
		TotalMessagesSent: numeric.nullish(),
		TotalSmsSent: numeric.nullish(),
	}),
	'smsMessages.listReportDetails': listOf(
		z.looseObject({
			ErrorCode: z.string().nullish(),
			Receiver: z.string().nullish(),
			ResponseDate: z.string().nullish(),
			SentDate: z.string().nullish(),
			Status: numeric.nullish(),
		}),
	),
	'smsRecipients.listSubscribed': listOf(
		z.looseObject({
			Fields: z
				.array(
					z.looseObject({
						Description: z.string().nullish(),
						Id: reference.nullish(),
						Value: z.string().nullish(),
					}),
				)
				.nullish(),
			Name: z.string().nullish(),
			idRecipient: numeric.nullish(),
			Email: z.string().nullish(),
			MobileNumber: z.string().nullish(),
			MobilePrefix: z.string().nullish(),
		}),
	),
	'smsRecipients.listUnsubscribed': listOf(
		z.looseObject({
			Fields: z
				.array(
					z.looseObject({
						Description: z.string().nullish(),
						Id: reference.nullish(),
						Value: z.string().nullish(),
					}),
				)
				.nullish(),
			Name: z.string().nullish(),
			idRecipient: numeric.nullish(),
			Email: z.string().nullish(),
			MobileNumber: z.string().nullish(),
			MobilePrefix: z.string().nullish(),
		}),
	),
	'smsRecipients.add': z.number(),
	'smsRecipients.subscribe': z.null(),
	'smsRecipients.unsubscribe': z.null(),
	'messageStats.countRecipients': z.number(),
	'messageStats.countViews': z.number(),
	'messageStats.countClicks': z.number(),
	'messageStats.countBounces': z.number(),
	'messageStats.countUnsubscriptions': z.number(),
	'messageStats.listRecipients': listOf(
		z.looseObject({
			Email: z.string().nullish(),
			IdMessage: numeric.nullish(),
			IdRecipient: numeric.nullish(),
		}),
	),
	'messageStats.listViews': listOf(
		z.looseObject({
			Count: numeric.nullish(),
			Email: z.string().nullish(),
			IdMessage: numeric.nullish(),
			IdRecipient: numeric.nullish(),
		}),
	),
	'messageStats.listClicks': listOf(
		z.looseObject({
			Count: numeric.nullish(),
			Email: z.string().nullish(),
			IdRecipient: numeric.nullish(),
		}),
	),
	'messageStats.listLinks': listOf(
		z.looseObject({
			Count: numeric.nullish(),
			IdMessage: numeric.nullish(),
			Url: z.string().nullish(),
		}),
	),
	'messageStats.listLinkClicks': listOf(
		z.looseObject({
			Count: numeric.nullish(),
			IdMessage: numeric.nullish(),
			RecipientsClicks: z
				.array(
					z.looseObject({
						Count: numeric.nullish(),
						Email: z.string().nullish(),
						IdRecipient: numeric.nullish(),
					}),
				)
				.nullish(),
			Url: z.string().nullish(),
		}),
	),
	'messageStats.listBounces': listOf(
		z.looseObject({
			Email: z.string().nullish(),
			IdMessage: numeric.nullish(),
			IdRecipient: numeric.nullish(),
			Type: z.string().nullish(),
		}),
	),
	'messageStats.listUnsubscriptions': listOf(
		z.looseObject({
			Email: z.string().nullish(),
			IdMessage: numeric.nullish(),
			IdRecipient: numeric.nullish(),
		}),
	),
	'recipientStats.listDeliveries': listOf(
		z.looseObject({
			Count: numeric.nullish(),
			IdList: numeric.nullish(),
			IdMessage: numeric.nullish(),
			Notes: z.string().nullish(),
			Subject: z.string().nullish(),
		}),
	),
	'recipientStats.listViews': listOf(
		z.looseObject({
			Count: numeric.nullish(),
			IdList: numeric.nullish(),
			IdMessage: numeric.nullish(),
			Notes: z.string().nullish(),
			Subject: z.string().nullish(),
		}),
	),
	'recipientStats.listClicks': listOf(
		z.looseObject({
			Count: numeric.nullish(),
			IdList: numeric.nullish(),
			IdMessage: numeric.nullish(),
			Notes: z.string().nullish(),
			Subject: z.string().nullish(),
		}),
	),
	'recipientStats.listBounces': listOf(
		z.looseObject({
			Email: z.string().nullish(),
			IdMessage: numeric.nullish(),
			IdRecipient: numeric.nullish(),
			Notes: z.string().nullish(),
			Subject: z.string().nullish(),
			Type: z.string().nullish(),
		}),
	),
	'recipientStats.listUnsubscriptions': listOf(
		z.looseObject({
			IdList: numeric.nullish(),
			IdMessage: numeric.nullish(),
			Notes: z.string().nullish(),
			Subject: z.string().nullish(),
		}),
	),
	'lists.countRecipients': z.number(),
	'groups.countRecipients': z.number(),
};
