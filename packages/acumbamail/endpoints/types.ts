import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash, "..", or either of them encoded. */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/%?#\s\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// The API reference describes these replies in words and gives no example, and lists keep fields of their own, so they are checked only as JSON.
const open = z.json();
// The API reference does not say what comes back. false, 0 or a word is not taken for a finished change.
const done = z.union([
	z.record(z.string(), z.json()),
	z.array(z.json()),
	z.literal(true),
]);
// The API reference describes these replies in words and gives no example, and lists keep fields of their own, so they are checked only as JSON.
const map = z.record(z.string(), z.json());

const day = z.iso.date();
const real = (date: string, time: string) =>
	z.iso.datetime({ local: true }).safeParse(`${date}T${time}`).success;
/** 2027-06-01 09:30 */
const minute = z.string().refine((value) => {
	const found = /^(\d{4}-\d\d-\d\d) (\d\d:\d\d)$/.exec(value);
	return found !== null && real(found[1]!, `${found[2]}:00`);
}, 'write it as 2027-06-01 09:30');
/** Some functions take the day first: 01/06/2027 09:30, and with seconds 01/06/2027 09:30:00. */
const isDayFirst = (value: string, seconds: boolean) => {
	const found = /^(\d\d)\/(\d\d)\/(\d{4}) (\d\d:\d\d)(:\d\d)?$/.exec(value);
	return (
		found !== null &&
		(found[5] !== undefined) === seconds &&
		real(
			`${found[3]}-${found[2]}-${found[1]}`,
			`${found[4]}${found[5] ?? ':00'}`,
		)
	);
};
const dayFirst = z
	.string()
	.refine(
		(value) => isDayFirst(value, false),
		'write it as 01/06/2027 09:30, day first',
	);
const dayFirstSecond = z
	.string()
	.refine(
		(value) => isDayFirst(value, true),
		'write it as 01/06/2027 09:30:00, day first',
	);
/** The ID of something that was made. Acumbamail can answer with a message in its place when it refused. */
const madeId = z.union([
	z.number().int().positive(),
	z.string().regex(/^[1-9]\d*$/),
]);
/** The key of an email. A sentence or a single short word, such as Failed, is not a key. */
const emailKey = z.union([
	z.number().int().positive(),
	z.string().regex(/^(?![a-z]{1,15}$)\S+$/i),
]);

export const acumbamailEndpointInputSchemas = {
	'lists.list': z.strictObject({}),
	'lists.create': z.strictObject({
		sender_email: z
			.string()
			.describe('Address that notices about the list come from.'),
		name: z.string().describe('Name of the list.'),
		company: z.string().describe('Company the list belongs to.'),
		country: z.string().describe('Country of the company.'),
		city: z.string().describe('City of the company.'),
		address: z.string().describe('Street address of the company.'),
		phone: z.string().describe('Phone number of the company.'),
	}),
	'lists.delete': z.strictObject({ list_id: id.describe('ID of the list.') }),
	'lists.clear': z.strictObject({ list_id: id.describe('ID of the list.') }),
	'lists.getStats': z.strictObject({ list_id: id.describe('ID of the list.') }),
	'lists.getCampaignActivity': z.strictObject({
		list_id: id.describe('ID of the list.'),
		block_index: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Block of 100 people, from 0.'),
	}),
	'lists.listSegments': z.strictObject({
		list_id: id.describe('ID of the list.'),
	}),
	'lists.listForms': z.strictObject({
		list_id: id.describe('ID of the list.'),
	}),
	'fields.listTypes': z.strictObject({
		list_id: id.describe('ID of the list.'),
	}),
	'fields.list': z.strictObject({ list_id: id.describe('ID of the list.') }),
	'fields.listMergeTags': z.strictObject({
		list_id: id.describe('ID of the list.'),
	}),
	'fields.create': z.strictObject({
		list_id: id.describe('ID of the list.'),
		field_name: z.string().describe('Name of the new field.'),
		field_type: z
			.enum([
				'text',
				'boolean',
				'integer',
				'decimal',
				'time',
				'email',
				'longText',
				'ip',
				'url',
			])
			.describe('Type of the field.'),
	}),
	'subscribers.add': z.strictObject({
		list_id: id.describe('ID of the list.'),
		merge_fields: z
			.record(z.string(), z.union([z.string(), z.number()]))
			.describe(
				'Values by merge tag, such as email and name. fields.listMergeTags gives the tags of a list.',
			),
	}),
	'subscribers.addWithConfirmation': z.strictObject({
		list_id: id.describe('ID of the list.'),
		merge_fields: z
			.record(z.string(), z.union([z.string(), z.number()]))
			.describe(
				'Values by merge tag, such as email and name. fields.listMergeTags gives the tags of a list.',
			),
	}),
	'subscribers.update': z.strictObject({
		list_id: id.describe('ID of the list.'),
		merge_fields: z
			.record(z.string(), z.union([z.string(), z.number()]))
			.describe(
				'Values by merge tag, such as email and name. fields.listMergeTags gives the tags of a list.',
			),
	}),
	'subscribers.addMany': z.strictObject({
		list_id: id.describe('ID of the list.'),
		subscribers_data: z
			.array(z.record(z.string(), z.union([z.string(), z.number()])))
			.min(1)
			.max(1000)
			.describe(
				'Up to 1000 people, each with values by merge tag, such as {"email": "ann@example.org"}.',
			),
	}),
	'subscribers.updateMany': z.strictObject({
		list_id: id.describe('ID of the list.'),
		subscribers_data: z
			.array(z.record(z.string(), z.union([z.string(), z.number()])))
			.min(1)
			.max(1000)
			.describe(
				'Up to 1000 people, each with values by merge tag, such as {"email": "ann@example.org"}.',
			),
	}),
	'subscribers.delete': z.strictObject({
		list_id: id.describe('ID of the list.'),
		email: z.string().describe('Email address of the person.'),
	}),
	'subscribers.deleteMany': z.strictObject({
		list_id: id.describe('ID of the list.'),
		email_list: z
			.array(z.string())
			.min(1)
			.describe('Email addresses to remove.'),
	}),
	'subscribers.unsubscribe': z.strictObject({
		list_id: id.describe('ID of the list.'),
		email: z.string().describe('Email address of the person.'),
	}),
	'subscribers.list': z.strictObject({
		list_id: id.describe('ID of the list.'),
		status: z
			.literal([0, 1, 2, 3, 4])
			.optional()
			.describe(
				'Only people with this status. 0: active. 1: not verified yet. 2: unsubscribed. 3: hard bounce. 4: complained.',
			),
		block_index: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Block of 10,000 people, from 0.'),
		all_fields: z
			.boolean()
			.optional()
			.describe('true returns every field of each person.'),
	}),
	'subscribers.get': z.strictObject({
		list_id: id.describe('ID of the list.'),
		subscriber: z.string().describe('Email address of the person.'),
	}),
	'subscribers.search': z.strictObject({
		subscriber: z.string().describe('Email address of the person.'),
	}),
	'subscribers.listInactive': z.strictObject({
		date_from: day.describe('First day.'),
		date_to: day.describe('Last day.'),
		full_info: z
			.boolean()
			.optional()
			.describe(
				'true adds why and when. Reason 1: hard bounce. 2: complaint. 3: unsubscribed.',
			),
	}),
	'emails.getCredits': z.strictObject({}),
	'campaigns.send': z.strictObject({
		name: z.string().describe('Name inside the account.'),
		from_name: z.string().describe('Name of the sender.'),
		from_email: z.string().describe('Address of the sender.'),
		subject: z.string().describe('Subject.'),
		lists: z
			.array(z.union([z.number().int(), z.string()]))
			.min(1)
			.describe(
				'IDs of the lists. For a segment write s and its ID, such as s123. Not a list and a segment of it, and not two segments of one list.',
			),
		date_send: minute
			.optional()
			.describe(
				'When it goes out. It goes out at once when you leave this out. Acumbamail does not say in which time zone it reads this, or what it does with a time that has passed.',
			),
		https: z
			.boolean()
			.optional()
			.describe(
				'true uses https in tracking links. It needs a DNS record for the IP address of Acumbamail first.',
			),
		content: z.string().describe('HTML of the email.'),
		tracking_urls: z
			.boolean()
			.optional()
			.describe('Track clicks on links. true when left out.'),
	}),
	'campaigns.sendTemplate': z.strictObject({
		name: z.string().describe('Name inside the account.'),
		from_name: z.string().describe('Name of the sender.'),
		from_email: z.string().describe('Address of the sender.'),
		subject: z.string().describe('Subject.'),
		lists: z
			.array(z.union([z.number().int(), z.string()]))
			.min(1)
			.describe(
				'IDs of the lists. For a segment write s and its ID, such as s123. Not a list and a segment of it, and not two segments of one list.',
			),
		date_send: minute
			.optional()
			.describe(
				'When it goes out. It goes out at once when you leave this out. Acumbamail does not say in which time zone it reads this, or what it does with a time that has passed.',
			),
		https: z
			.boolean()
			.optional()
			.describe(
				'true uses https in tracking links. It needs a DNS record for the IP address of Acumbamail first.',
			),
		template_id: id.describe('ID of the template.'),
	}),
	'campaigns.list': z.strictObject({
		start_date: dayFirst.optional().describe('Only campaigns from then on.'),
		end_date: dayFirst.optional().describe('Only campaigns until then.'),
		date_field: z
			.enum(['created', 'sent'])
			.optional()
			.describe('Which date counts. created when left out.'),
		status: z
			.enum([
				'Editing',
				'Scheduled',
				'Sent',
				'Autoresponder-active',
				'Autoresponder-paused',
				'TestAB-in-progress',
				'Automation',
			])
			.optional()
			.describe('Only campaigns with this status.'),
		complete_json: z
			.boolean()
			.optional()
			.describe('true returns more about each campaign than its name.'),
	}),
	'campaigns.get': z.strictObject({
		campaign_id: id.describe('ID of the campaign.'),
	}),
	'campaigns.listClicks': z.strictObject({
		campaign_id: id.describe('ID of the campaign.'),
	}),
	'campaigns.getOpensByProvider': z.strictObject({
		campaign_id: id.describe('ID of the campaign.'),
	}),
	'campaigns.listLinks': z.strictObject({
		campaign_id: id.describe('ID of the campaign.'),
	}),
	'campaigns.getOpensByBrowser': z.strictObject({
		campaign_id: id.describe('ID of the campaign.'),
	}),
	'campaigns.getOpensByCountry': z.strictObject({
		campaign_id: id.describe('ID of the campaign.'),
	}),
	'campaigns.getOpensBySystem': z.strictObject({
		campaign_id: id.describe('ID of the campaign.'),
	}),
	'campaigns.listSoftBounces': z.strictObject({
		campaign_id: id.describe('ID of the campaign.'),
	}),
	'campaigns.getTotals': z.strictObject({
		campaign_id: id.describe('ID of the campaign.'),
	}),
	'campaigns.listOpeners': z.strictObject({
		campaign_id: id.describe('ID of the campaign.'),
		exclude_clickers: z
			.boolean()
			.optional()
			.describe('true leaves out people who clicked too.'),
		block_index: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Block of 10,000 people, from 0. Everyone when left out.'),
	}),
	'campaigns.listPublic': z
		.strictObject({
			tag: z.string().optional().describe('Only campaigns with this label.'),
			list_id: id.optional().describe('Only campaigns to this list.'),
			year: z
				.number()
				.int()
				.optional()
				.describe('Only campaigns of this year.'),
			month: z
				.number()
				.int()
				.min(1)
				.max(12)
				.optional()
				.describe('Only campaigns of this month, with year.'),
			page: z.number().int().min(1).optional().describe('Page number, from 1.'),
			page_size: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe('Campaigns per page. 100 when left out.'),
		})
		.refine((v) => v.month === undefined || v.year !== undefined, {
			message: 'month needs year',
			path: ['month'],
		}),
	'lists.getStatsByDate': z.strictObject({
		list_id: id.describe('ID of the list.'),
		date_from: day.describe('First day.'),
		date_to: day.describe('Last day.'),
	}),
	'templates.list': z.strictObject({}),
	'templates.create': z
		.strictObject({
			template_name: z.string().describe('Name.'),
			html_content: z
				.string()
				.optional()
				.describe('HTML of the email. Give this or bee_json.'),
			bee_json: z
				.string()
				.optional()
				.describe('Content of the Bee editor, as JSON text.'),
			custom_category: z.string().optional().describe('Category.'),
			subject: z.string().optional().describe('Subject.'),
		})
		.refine(
			(v) => (v.html_content === undefined) !== (v.bee_json === undefined),
			{
				message: 'give html_content or bee_json, not both',
				path: ['html_content'],
			},
		),
	'templates.replace': z
		.strictObject({
			template_name: z.string().describe('Name.'),
			html_content: z
				.string()
				.optional()
				.describe('HTML of the email. Give this or bee_json.'),
			bee_json: z
				.string()
				.optional()
				.describe('Content of the Bee editor, as JSON text.'),
			id: id.describe('ID of the template to change.'),
			custom_category: z.string().optional().describe('Category.'),
			subject: z.string().optional().describe('Subject.'),
		})
		.refine(
			(v) => (v.html_content === undefined) !== (v.bee_json === undefined),
			{
				message: 'give html_content or bee_json, not both',
				path: ['html_content'],
			},
		),
	'templates.duplicate': z.strictObject({
		template_name: z.string().describe('Name of the copy.'),
		origin_template_id: id.describe('ID of the template to copy.'),
	}),
	'sms.getCredits': z.strictObject({}),
	'sms.listCampaigns': z.strictObject({
		start_date: day
			.optional()
			.describe('Only campaigns made from this day on.'),
		end_date: day.optional().describe('Only campaigns made until this day.'),
	}),
	'sms.listQuickRecipients': z.strictObject({
		start_date: minute.describe(
			'From. Acumbamail does not say in which time zone it reads this.',
		),
		end_date: minute.describe(
			'Until. Acumbamail does not say in which time zone it reads this.',
		),
	}),
	'sms.get': z.strictObject({ sms_id: id.describe('ID of the text message.') }),
	'sms.listCampaignRecipients': z.strictObject({
		sms_campaign_id: id.describe('ID of the SMS campaign.'),
	}),
	'sms.send': z.strictObject({
		messages: z
			.array(
				z.strictObject({
					recipient: z
						.string()
						.describe('Phone number with + and country code.'),
					body: z.string().describe('Text.'),
					sender: z.string().describe('Name or number the text comes from.'),
				}),
			)
			.min(1)
			.describe('The texts to send.'),
	}),
	'emails.send': z
		.strictObject({
			from_email: z.string().describe('Address of the sender.'),
			to_email: z.string().describe('Address of the recipient.'),
			cc_email: z.string().optional().describe('Address that gets a copy.'),
			bcc_email: z
				.string()
				.optional()
				.describe('Address that gets a hidden copy.'),
			subject: z.string().describe('Subject.'),
			body: z
				.string()
				.optional()
				.describe('HTML of the email. Give this or template_id.'),
			template_id: id.optional().describe('ID of the template to send.'),
			merge_tags: z
				.record(z.string(), z.union([z.string(), z.number()]))
				.optional()
				.describe('Values for the tags in the template.'),
			category: z.string().optional().describe('Category.'),
			program_date: dayFirstSecond
				.optional()
				.describe(
					'When it goes out. It goes out at once when you leave this out. Acumbamail does not say in which time zone it reads this, or what it does with a time that has passed.',
				),
		})
		.refine((v) => (v.body === undefined) !== (v.template_id === undefined), {
			message: 'give body or template_id, not both',
			path: ['body'],
		}),
	'emails.sendCertified': z
		.strictObject({
			from_email: z.string().describe('Address of the sender.'),
			to_email: z.string().describe('Address of the recipient.'),
			cc_email: z.string().optional().describe('Address that gets a copy.'),
			bcc_email: z
				.string()
				.optional()
				.describe('Address that gets a hidden copy.'),
			subject: z.string().describe('Subject.'),
			body: z
				.string()
				.optional()
				.describe('HTML of the email. Give this or template_id.'),
			template_id: id.optional().describe('ID of the template to send.'),
			merge_tags: z
				.record(z.string(), z.union([z.string(), z.number()]))
				.optional()
				.describe('Values for the tags in the template.'),
			category: z.string().optional().describe('Category.'),
			program_date: dayFirstSecond
				.optional()
				.describe(
					'When it goes out. It goes out at once when you leave this out. Acumbamail does not say in which time zone it reads this, or what it does with a time that has passed.',
				),
		})
		.refine((v) => (v.body === undefined) !== (v.template_id === undefined), {
			message: 'give body or template_id, not both',
			path: ['body'],
		}),
	'emails.sendMany': z
		.strictObject({
			messages: z
				.array(
					z.strictObject({
						from_email: z.string().describe('Address of the sender.'),
						to_email: z.string().describe('Address of the recipient.'),
						cc_email: z
							.string()
							.optional()
							.describe('Address that gets a copy.'),
						bcc_email: z
							.string()
							.optional()
							.describe('Address that gets a hidden copy.'),
						subject: z.string().describe('Subject.'),
						body: z
							.string()
							.optional()
							.describe('HTML of the email. Give this or template_id.'),
						template_id: id.optional().describe('ID of the template to send.'),
						merge_tags: z
							.record(z.string(), z.union([z.string(), z.number()]))
							.optional()
							.describe('Values for the tags in the template.'),
						category: z.string().optional().describe('Category.'),
						program_date: dayFirstSecond
							.optional()
							.describe(
								'When it goes out. It goes out at once when you leave this out. Acumbamail does not say in which time zone it reads this, or what it does with a time that has passed.',
							),
					}),
				)
				.min(1)
				.describe('The emails to send.'),
		})
		.refine(
			(v) =>
				v.messages.every(
					(one) => (one.body === undefined) !== (one.template_id === undefined),
				),
			{
				message: 'give body or template_id in each email, not both',
				path: ['messages'],
			},
		),
	'emails.getStatus': z.strictObject({
		email_key: z
			.union([z.string().min(1), z.number().int().positive()])
			.describe('Key of the email, from emails.send.'),
	}),
	'webhooks.setForList': z.strictObject({
		list_id: id.describe('ID of the list.'),
		callback_url: z.string().describe('HTTPS address that gets the events.'),
		subscribes: z.boolean().describe('People who subscribe.'),
		unsubscribes: z.boolean().describe('People who unsubscribe.'),
		hard_bounce: z.boolean().describe('Hard bounces.'),
		soft_bounce: z.boolean().describe('Soft bounces.'),
		complain: z.boolean().describe('Complaints.'),
		opens: z.boolean().describe('Opens.'),
		click: z.boolean().describe('Clicks.'),
		active: z.boolean().describe('true turns the webhook on, false off.'),
	}),
	'webhooks.setForEmail': z.strictObject({
		callback_url: z.string().describe('HTTPS address that gets the events.'),
		delivered: z.boolean().describe('Emails that arrive.'),
		hard_bounce: z.boolean().describe('Hard bounces.'),
		soft_bounce: z.boolean().describe('Soft bounces.'),
		complain: z.boolean().describe('Complaints.'),
		opens: z.boolean().describe('Opens.'),
		click: z.boolean().describe('Clicks.'),
		active: z.boolean().describe('true turns the webhook on, false off.'),
	}),
	'webhooks.getForList': z.strictObject({
		list_id: id.describe('ID of the list.'),
	}),
	'webhooks.getForEmail': z.strictObject({}),
	'automations.list': z.strictObject({
		name: z
			.string()
			.optional()
			.describe('Only automations with this in their name.'),
	}),
	'automations.get': z.strictObject({
		automation_id: id.describe('ID of the automation.'),
		metrics: z.boolean().optional().describe('false leaves the numbers out.'),
		range: z
			.enum(['7d', '30d', '6m', 'alltime'])
			.optional()
			.describe('Period of the numbers. 7d when left out.'),
	}),
	'automations.getPersonHistory': z.strictObject({
		automation_id: id.describe('ID of the automation.'),
		channel: z
			.enum(['email', 'sms', 'whatsapp'])
			.optional()
			.describe('How the person is reached. email when left out.'),
		identity: z
			.string()
			.describe(
				'Email address of the person, or the phone number for sms and whatsapp.',
			),
	}),
	'automations.activate': z.strictObject({
		automation_id: id.describe('ID of the automation.'),
	}),
	'automations.pause': z.strictObject({
		automation_id: id.describe('ID of the automation.'),
		policy: z
			.enum(['drain', 'cancel'])
			.optional()
			.describe(
				'What happens to people who are in it. drain: they finish. cancel: they stop at once. When left out, the setting of the automation counts.',
			),
	}),
	'automations.removePerson': z.strictObject({
		automation_id: id.describe('ID of the automation.'),
		channel: z
			.enum(['email', 'sms', 'whatsapp'])
			.optional()
			.describe('How the person is reached. email when left out.'),
		identity: z
			.string()
			.describe(
				'Email address of the person, or the phone number for sms and whatsapp.',
			),
	}),
};

export const acumbamailEndpointOutputSchemas = {
	'lists.list': z.union([
		z.record(
			z.string(),
			z.looseObject({ name: text.nullish(), description: text.nullish() }),
		),
		z.array(open),
	]),
	'lists.create': z.union([
		madeId,
		z.looseObject({ list_id: madeId }),
		z.looseObject({ id: madeId }),
	]),
	'lists.delete': z.null(),
	'lists.clear': z.null(),
	'lists.getStats': z.looseObject({
		name: text.nullish(),
		create_date: text.nullish(),
		total_subscribers: count.nullish(),
		unsubscribed_subscribers: count.nullish(),
		hard_bounced_subscribers: count.nullish(),
		spam_subscribers: count.nullish(),
	}),
	'lists.getCampaignActivity': open,
	'lists.listSegments': open,
	'lists.listForms': open,
	'fields.listTypes': open,
	'fields.list': open,
	'fields.listMergeTags': open,
	'fields.create': z.null(),
	'subscribers.add': z.union([
		madeId,
		z.looseObject({ email: text.nullish(), id: madeId }),
	]),
	'subscribers.addWithConfirmation': z.union([
		madeId,
		z.looseObject({ email: text.nullish(), id: madeId }),
	]),
	'subscribers.update': z.union([
		madeId,
		z.looseObject({ email: text.nullish(), id: madeId }),
	]),
	'subscribers.addMany': z.array(open),
	'subscribers.updateMany': z.array(open),
	'subscribers.delete': z.looseObject({ email: text }).nullable(),
	'subscribers.deleteMany': done,
	'subscribers.unsubscribe': z.null(),
	'subscribers.list': z.union([
		z.record(
			z.string(),
			z.looseObject({
				id: text.nullish(),
				email: text.nullish(),
				status: text.nullish(),
				create_date: text.nullish(),
			}),
		),
		z.array(open),
	]),
	'subscribers.get': z.record(
		z.string(),
		z.looseObject({
			id: text.nullish(),
			email: text.nullish(),
			status: text.nullish(),
			create_date: text.nullish(),
		}),
	),
	'subscribers.search': z.union([
		z.array(
			z.looseObject({
				id: text.nullish(),
				email: text.nullish(),
				status: text.nullish(),
				create_date: text.nullish(),
				list_id: text.nullish(),
			}),
		),
		map,
	]),
	'subscribers.listInactive': open,
	'emails.getCredits': map,
	'campaigns.send': z.union([madeId, z.looseObject({ id: madeId })]),
	'campaigns.sendTemplate': z.union([madeId, z.looseObject({ id: madeId })]),
	'campaigns.list': open,
	'campaigns.get': open,
	'campaigns.listClicks': open,
	'campaigns.getOpensByProvider': open,
	'campaigns.listLinks': open,
	'campaigns.getOpensByBrowser': open,
	'campaigns.getOpensByCountry': open,
	'campaigns.getOpensBySystem': open,
	'campaigns.listSoftBounces': open,
	'campaigns.getTotals': z.looseObject({
		total_delivered: count.nullish(),
		opened: count.nullish(),
		unopened: count.nullish(),
		hard_bounces: count.nullish(),
		soft_bounces: count.nullish(),
		complaints: count.nullish(),
		unsubscribes: count.nullish(),
		emails_to_send: count.nullish(),
		unique_clicks: count.nullish(),
		total_clicks: count.nullish(),
		campaign_url: text.nullish(),
	}),
	'campaigns.listOpeners': open,
	'campaigns.listPublic': open,
	'lists.getStatsByDate': open,
	'templates.list': z.array(
		z.looseObject({
			id: text,
			name: text.nullish(),
			available: flag.nullish(),
		}),
	),
	'templates.create': z.union([madeId, z.looseObject({ id: madeId })]),
	'templates.replace': z.union([madeId, z.looseObject({ id: madeId })]),
	'templates.duplicate': z.union([
		madeId,
		z.looseObject({ template_id: madeId }),
	]),
	'sms.getCredits': open,
	'sms.listCampaigns': z.array(
		z.looseObject({
			id: text.nullish(),
			name: text.nullish(),
			sent_date: text.nullish(),
		}),
	),
	'sms.listQuickRecipients': open,
	'sms.get': z.looseObject({
		sender: text.nullish(),
		phone: text.nullish(),
		sent_at: text.nullish(),
		status: text.nullish(),
		delivered_at: text.nullish(),
		sms_content: text.nullish(),
	}),
	'sms.listCampaignRecipients': open,
	'sms.send': z.looseObject({
		messages: z.array(
			z.looseObject({
				status: count.nullish(),
				error: text.nullish(),
				credits: count.nullish(),
				id: text.nullish(),
			}),
		),
	}),
	'emails.send': emailKey,
	'emails.sendCertified': emailKey,
	'emails.sendMany': z.array(open),
	'emails.getStatus': open,
	'webhooks.setForList': z.union([madeId, z.looseObject({ id: madeId })]),
	'webhooks.setForEmail': z.union([madeId, z.looseObject({ id: madeId })]),
	'webhooks.getForList': z.looseObject({
		info: z
			.looseObject({
				id: text.nullish(),
				url: text.nullish(),
				active: flag.nullish(),
				subscribes: flag.nullish(),
				unsubscribes: flag.nullish(),
				delivered: flag.nullish(),
				hard_bounces: flag.nullish(),
				soft_bounces: flag.nullish(),
				complaints: flag.nullish(),
				opens: flag.nullish(),
				clicks: flag.nullish(),
			})
			.nullish(),
	}),
	'webhooks.getForEmail': z.looseObject({
		info: z
			.looseObject({
				id: text.nullish(),
				url: text.nullish(),
				active: flag.nullish(),
				subscribes: flag.nullish(),
				unsubscribes: flag.nullish(),
				delivered: flag.nullish(),
				hard_bounces: flag.nullish(),
				soft_bounces: flag.nullish(),
				complaints: flag.nullish(),
				opens: flag.nullish(),
				clicks: flag.nullish(),
			})
			.nullish(),
	}),
	'automations.list': open,
	'automations.get': open,
	'automations.getPersonHistory': open,
	'automations.activate': z.boolean(),
	'automations.pause': z.boolean(),
	'automations.removePerson': z.number().int(),
};
