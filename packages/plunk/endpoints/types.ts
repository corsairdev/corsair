import { FileInputSchema } from 'corsair/http';
import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) =>
			!/^\.{1,2}$|[\\/%?#;\s\u0000-\u001f\u007f]|\[set\]/i.test(String(value)),
		'Not a valid id',
	);
/** A name in a path. It can have a space or a sign in it, but cannot leave its part. */
const pathName = z
	.string()
	.min(1)
	.refine(
		(value) => !/^\.{1,2}$|[\\/\u0000-\u001f\u007f]|\[set\]/i.test(value),
		'Not a valid name',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the customer defines: data of contacts and events, and settings of steps.
const open = z.json();
// Named values the customer defines.
const map = z.record(z.string(), z.json());
const person = z.strictObject({
	email: z.string().min(3),
	name: z.string().optional(),
});

const filterInput = z.strictObject({
	field: z
		.string()
		.describe(
			'email, subscribed, createdAt, updatedAt, data.KEY, event.NAME, email.opened (or sent, delivered, clicked, bounced, complained) or segment.ID.',
		),
	operator: z.enum([
		'equals',
		'notEquals',
		'contains',
		'notContains',
		'greaterThan',
		'lessThan',
		'greaterThanOrEqual',
		'lessThanOrEqual',
		'exists',
		'notExists',
		'within',
		'olderThan',
		'triggered',
		'notTriggered',
		'triggeredWithin',
		'triggeredOlderThan',
		'notTriggeredWithin',
		'memberOfSegment',
		'notMemberOfSegment',
	]),
	value: open.optional(),
	unit: z.enum(['minutes', 'hours', 'days']).optional(),
});
const conditionInput = z.strictObject({
	logic: z.enum(['AND', 'OR']),
	groups: z
		.array(
			z.strictObject({
				filters: z.array(filterInput),
				conditions: map.optional(),
			}),
		)
		.min(1),
});
const contactReply = z.looseObject({
	id: id.nullish(),
	email: text.nullish(),
	subscribed: flag.nullish(),
	snoozedUntil: text.nullish(),
	projectId: id.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	data: map.nullish(),
});
const namedReply = z.looseObject({ id: id.nullish(), name: text.nullish() });
const templateReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	subject: text.nullish(),
	body: text.nullish(),
	from: text.nullish(),
	fromName: text.nullish(),
	replyTo: text.nullish(),
	type: text.nullish(),
	projectId: id.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
});
const segmentReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	type: text.nullish(),
	trackMembership: flag.nullish(),
	memberCount: count.nullish(),
	projectId: id.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	condition: map.nullish(),
});
const campaignReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	status: text.nullish(),
	subject: text.nullish(),
	body: text.nullish(),
	from: text.nullish(),
	fromName: text.nullish(),
	replyTo: text.nullish(),
	type: text.nullish(),
	audienceType: text.nullish(),
	segmentId: id.nullish(),
	scheduledFor: text.nullish(),
	sentByApiKeyId: id.nullish(),
	totalRecipients: count.nullish(),
	sentCount: count.nullish(),
	deliveredCount: count.nullish(),
	openedCount: count.nullish(),
	clickedCount: count.nullish(),
	bouncedCount: count.nullish(),
	complainedCount: count.nullish(),
	unsubscribedCount: count.nullish(),
	archived: flag.nullish(),
	projectId: id.nullish(),
	sentAt: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	segment: segmentReply.nullish(),
	audienceCondition: map.nullish(),
});
const personReply = z.looseObject({ id: id.nullish(), email: text.nullish() });
const transitionReply = z.looseObject({
	id: id.nullish(),
	fromStepId: id.nullish(),
	toStepId: id.nullish(),
	priority: count.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	condition: map.nullish(),
});
const stepReply = z.looseObject({
	id: id.nullish(),
	type: text.nullish(),
	name: text.nullish(),
	workflowId: id.nullish(),
	templateId: id.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	outgoingTransitions: z.array(transitionReply).nullish(),
	incomingTransitions: z.array(transitionReply).nullish(),
	position: map.nullish(),
	config: map.nullish(),
	template: map.nullish(),
});
const workflowReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	enabled: flag.nullish(),
	triggerType: text.nullish(),
	allowReentry: flag.nullish(),
	throttleWindowSeconds: count.nullish(),
	throttleKey: text.nullish(),
	projectId: id.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	steps: z.array(stepReply).nullish(),
	triggerConfig: map.nullish(),
	_count: map.nullish(),
});
const executionReply = z.looseObject({
	id: id.nullish(),
	workflowId: id.nullish(),
	contactId: id.nullish(),
	status: text.nullish(),
	currentStepId: id.nullish(),
	exitReason: text.nullish(),
	startedAt: text.nullish(),
	completedAt: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	contact: personReply.nullish(),
	currentStep: stepReply.nullish(),
	context: open.nullish(),
	stepExecutions: z.array(map).nullish(),
	workflow: map.nullish(),
});
const eventReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	projectId: id.nullish(),
	contactId: id.nullish(),
	emailId: id.nullish(),
	createdAt: text.nullish(),
	contact: personReply.nullish(),
	data: open.nullish(),
});
const activityReply = z.looseObject({
	id: id.nullish(),
	type: text.nullish(),
	timestamp: text.nullish(),
	contactEmail: text.nullish(),
	contactId: id.nullish(),
	metadata: map.nullish(),
});
const metricsReply = z.looseObject({
	sent: count.nullish(),
	delivered: count.nullish(),
	opened: count.nullish(),
	clicked: count.nullish(),
	bounced: count.nullish(),
	complained: count.nullish(),
	unsubscribed: count.nullish(),
	deliveryRate: count.nullish(),
	openRate: count.nullish(),
	clickRate: count.nullish(),
	clickToOpenRate: count.nullish(),
	bounceRate: count.nullish(),
	complaintRate: count.nullish(),
	unsubscribeRate: count.nullish(),
});
const pointReply = z.looseObject({
	bucket: text.nullish(),
	sent: count.nullish(),
	delivered: count.nullish(),
	opened: count.nullish(),
	clicked: count.nullish(),
	bounced: count.nullish(),
	complained: count.nullish(),
	unsubscribed: count.nullish(),
});
const audienceReply = z.looseObject({
	bucket: text.nullish(),
	newContacts: count.nullish(),
	unsubscribed: count.nullish(),
	suppressed: count.nullish(),
});
const domainReply = z.looseObject({
	id: id.nullish(),
	domain: text.nullish(),
	verified: flag.nullish(),
	projectId: id.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	dkimTokens: z.array(text).nullish(),
});

export const plunkEndpointInputSchemas = {
	'contacts.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many, 20 without it.'),
		cursor: z
			.string()
			.optional()
			.describe('cursor of the last reply, for the next page.'),
		search: z.string().optional().describe('Part of the email address.'),
		status: z.enum(['subscribed', 'snoozed', 'unsubscribed']).optional(),
		sort: z.enum(['createdAt', 'email']).optional(),
		dir: z.enum(['asc', 'desc']).optional(),
	}),
	'contacts.create': z.strictObject({
		email: z.string(),
		subscribed: z
			.boolean()
			.describe('Whether this person agreed to get marketing emails.'),
		data: map.optional().describe('Own values, such as firstName.'),
	}),
	'contacts.get': z.strictObject({
		id: segment.describe('Id of the contact, from contacts.list.'),
	}),
	'contacts.update': z
		.strictObject({
			id: segment.describe('Id of the contact, from contacts.list.'),
			email: z.string().min(3).optional(),
			data: map.optional().describe('Values to change.'),
		})
		.refine(
			({ id: _, ...rest }) => Object.values(rest).some((v) => v !== undefined),
			'Give at least one value to change',
		),
	'contacts.setSubscribed': z.strictObject({
		id: segment.describe('Id of the contact, from contacts.list.'),
		subscribed: z.boolean(),
	}),
	'contacts.delete': z.strictObject({
		id: segment.describe('Id of the contact, from contacts.list.'),
	}),
	'contacts.lookup': z.strictObject({
		emails: z.array(z.string()).min(1).max(500).describe('The addresses.'),
	}),
	'contacts.listFields': z.strictObject({}),
	'contacts.getFieldValues': z.strictObject({
		field: pathName.describe(
			'Name from contacts.listFields. Own values start with data.',
		),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('How many, 100 without it.'),
	}),
	'contacts.getFieldUsage': z.strictObject({
		field: pathName.describe(
			'Name from contacts.listFields. Own values start with data.',
		),
	}),
	'contacts.deleteField': z.strictObject({
		field: pathName.describe(
			'Name from contacts.listFields. Own values start with data.',
		),
	}),
	'contacts.import': z.strictObject({
		file: FileInputSchema.describe(
			'The CSV file, with a name that ends in .csv.',
		),
	}),
	'contacts.getImport': z.strictObject({
		jobId: segment.describe('jobId from contacts.import.'),
	}),
	'contacts.subscribeMany': z.strictObject({
		contactIds: z.array(id).min(1).max(1000).describe('Ids of the contacts.'),
	}),
	'contacts.unsubscribeMany': z
		.strictObject({
			contactIds: z
				.array(id)
				.min(1)
				.max(1000)
				.optional()
				.describe('Ids of the contacts.'),
			filter: z
				.strictObject({
					search: z
						.string()
						.max(255)
						.regex(
							/^[^%_\\]*$/,
							'Leave out %, _ and \\, which stand for any text',
						)
						.refine(
							(v) => (v.match(/[a-z0-9]/gi) ?? []).length >= 3,
							'Give at least three letters or digits',
						)
						.optional()
						.describe(
							'Part of the email address, at least three letters or digits.',
						),
					status: z.enum(['subscribed', 'snoozed', 'unsubscribed']).optional(),
				})
				.optional()
				.describe('Who it is about.'),
			excludeIds: z
				.array(id)
				.max(10000)
				.optional()
				.describe('Ids to leave out of what the filter matches.'),
		})
		.refine(
			(v) =>
				v.contactIds
					? !v.filter && !v.excludeIds
					: Boolean(v.filter?.search || v.filter?.status),
			'Give contactIds, or a filter with search or status',
		),
	'contacts.deleteMany': z
		.strictObject({
			contactIds: z
				.array(id)
				.min(1)
				.max(1000)
				.optional()
				.describe('Ids of the contacts.'),
			filter: z
				.strictObject({
					search: z
						.string()
						.max(255)
						.regex(
							/^[^%_\\]*$/,
							'Leave out %, _ and \\, which stand for any text',
						)
						.refine(
							(v) => (v.match(/[a-z0-9]/gi) ?? []).length >= 3,
							'Give at least three letters or digits',
						)
						.optional()
						.describe(
							'Part of the email address, at least three letters or digits.',
						),
					status: z.enum(['subscribed', 'snoozed', 'unsubscribed']).optional(),
				})
				.optional()
				.describe('Who it is about.'),
			excludeIds: z
				.array(id)
				.max(10000)
				.optional()
				.describe('Ids to leave out of what the filter matches.'),
		})
		.refine(
			(v) =>
				v.contactIds
					? !v.filter && !v.excludeIds
					: Boolean(v.filter?.search || v.filter?.status),
			'Give contactIds, or a filter with search or status',
		),
	'contacts.getBulkJob': z.strictObject({
		jobId: segment.describe('jobId of the change.'),
	}),
	'templates.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Templates per page, 20 without it.'),
		search: z
			.string()
			.optional()
			.describe('Part of the name, description or subject.'),
		type: z.enum(['TRANSACTIONAL', 'MARKETING', 'HEADLESS']).optional(),
		sort: z
			.enum(['createdAt', 'updatedAt', 'name'])
			.optional()
			.describe('createdAt without it.'),
		dir: z.enum(['asc', 'desc']).optional(),
	}),
	'templates.create': z.strictObject({
		name: z.string().min(1),
		description: z.string().optional(),
		subject: z
			.string()
			.min(1)
			.describe(
				'Subject. Values such as {{firstName}} are filled in from the contact.',
			),
		body: z
			.string()
			.min(1)
			.describe(
				'HTML of the email. Values such as {{firstName}} are filled in from the contact.',
			),
		from: z
			.string()
			.min(3)
			.describe('Sender address, on a verified domain of the project.'),
		fromName: z.string().optional(),
		replyTo: z.string().optional(),
		type: z
			.enum(['TRANSACTIONAL', 'MARKETING', 'HEADLESS'])
			.describe(
				'In campaigns and workflows, MARKETING adds an unsubscribe link and only reaches subscribed contacts, HEADLESS only reaches them too, without the link, and TRANSACTIONAL reaches everyone. See emails.send for what it does there.',
			),
	}),
	'templates.get': z.strictObject({
		id: segment.describe('Id of the template, from templates.list.'),
	}),
	'templates.update': z
		.strictObject({
			id: segment.describe('Id of the template, from templates.list.'),
			name: z.string().min(1).optional(),
			description: z.string().nullable().optional(),
			subject: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Subject. Values such as {{firstName}} are filled in from the contact.',
				),
			body: z
				.string()
				.min(1)
				.optional()
				.describe(
					'HTML of the email. Values such as {{firstName}} are filled in from the contact.',
				),
			from: z
				.string()
				.min(3)
				.optional()
				.describe('Sender address, on a verified domain of the project.'),
			fromName: z.string().nullable().optional(),
			replyTo: z.string().nullable().optional(),
			type: z
				.enum(['TRANSACTIONAL', 'MARKETING', 'HEADLESS'])
				.optional()
				.describe(
					'In campaigns and workflows, MARKETING adds an unsubscribe link and only reaches subscribed contacts, HEADLESS only reaches them too, without the link, and TRANSACTIONAL reaches everyone. See emails.send for what it does there.',
				),
		})
		.refine(
			({ id: _, ...rest }) => Object.values(rest).some((v) => v !== undefined),
			'Give at least one value to change',
		),
	'templates.updateUsed': z
		.strictObject({
			id: segment.describe('Id of the template, from templates.list.'),
			name: z.string().min(1).optional(),
			description: z.string().nullable().optional(),
			subject: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Subject. Values such as {{firstName}} are filled in from the contact.',
				),
			body: z
				.string()
				.min(1)
				.optional()
				.describe(
					'HTML of the email. Values such as {{firstName}} are filled in from the contact.',
				),
			from: z
				.string()
				.min(3)
				.optional()
				.describe('Sender address, on a verified domain of the project.'),
			fromName: z.string().nullable().optional(),
			replyTo: z.string().nullable().optional(),
			type: z
				.enum(['TRANSACTIONAL', 'MARKETING', 'HEADLESS'])
				.optional()
				.describe(
					'In campaigns and workflows, MARKETING adds an unsubscribe link and only reaches subscribed contacts, HEADLESS only reaches them too, without the link, and TRANSACTIONAL reaches everyone. See emails.send for what it does there.',
				),
		})
		.refine(
			({ id: _, ...rest }) => Object.values(rest).some((v) => v !== undefined),
			'Give at least one value to change',
		),
	'templates.delete': z.strictObject({
		id: segment.describe('Id of the template, from templates.list.'),
	}),
	'templates.getUsage': z.strictObject({
		id: segment.describe('Id of the template, from templates.list.'),
	}),
	'templates.duplicate': z.strictObject({
		id: segment.describe('Id of the template, from templates.list.'),
	}),
	'templates.deleteMany': z.strictObject({
		ids: z.array(id).min(1).max(1000).describe('Their ids.'),
	}),
	'segments.list': z.strictObject({}),
	'segments.create': z
		.strictObject({
			name: z.string(),
			description: z.string().optional(),
			type: z.enum(['DYNAMIC', 'STATIC']),
			condition: conditionInput
				.optional()
				.describe(
					'Needed for DYNAMIC. The filters of a group all have to match, and logic joins the groups.',
				),
		})
		.refine(
			(v) => (v.type === 'DYNAMIC') === Boolean(v.condition),
			'DYNAMIC needs a condition, STATIC has none',
		),
	'segments.get': z.strictObject({
		id: segment.describe('Id of the segment, from segments.list.'),
	}),
	'segments.update': z
		.strictObject({
			id: segment.describe('Id of the segment, from segments.list.'),
			description: z.string().nullable().optional(),
		})
		.refine(
			({ id: _, ...rest }) => Object.values(rest).some((v) => v !== undefined),
			'Give at least one value to change',
		),
	'segments.configure': z
		.strictObject({
			id: segment.describe('Id of the segment, from segments.list.'),
			name: z.string().optional(),
			condition: conditionInput
				.optional()
				.describe(
					'The complete new condition. The filters of a group all have to match, and logic joins the groups.',
				),
			trackMembership: z
				.boolean()
				.optional()
				.describe(
					'Record an event when a contact enters or leaves, which can start workflows.',
				),
		})
		.refine(
			({ id: _, ...rest }) => Object.values(rest).some((v) => v !== undefined),
			'Give at least one value to change',
		),
	'segments.delete': z.strictObject({
		id: segment.describe('Id of the segment, from segments.list.'),
	}),
	'segments.listContacts': z.strictObject({
		id: segment.describe('Id of the segment, from segments.list.'),
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Contacts per page, 20 without it.'),
	}),
	'segments.addContacts': z.strictObject({
		id: segment.describe('Id of the segment, from segments.list.'),
		emails: z.array(z.string()).min(1).describe('Email addresses.'),
	}),
	'segments.removeContacts': z.strictObject({
		id: segment.describe('Id of the segment, from segments.list.'),
		emails: z.array(z.string()).min(1).describe('Email addresses.'),
	}),
	'segments.refresh': z.strictObject({
		id: segment.describe('Id of the segment, from segments.list.'),
	}),
	'segments.compute': z.strictObject({
		id: segment.describe('Id of the segment, from segments.list.'),
	}),
	'campaigns.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Campaigns per page, 20 without it.'),
		search: z.string().optional().describe('Part of the name or subject.'),
		status: z
			.enum(['DRAFT', 'SCHEDULED', 'SENDING', 'SENT', 'CANCELLED'])
			.optional(),
		archived: z
			.boolean()
			.optional()
			.describe('true for the archived ones only.'),
		sort: z
			.enum(['createdAt', 'updatedAt', 'name'])
			.optional()
			.describe('createdAt without it.'),
		dir: z.enum(['asc', 'desc']).optional(),
	}),
	'campaigns.create': z
		.strictObject({
			name: z.string(),
			description: z.string().optional(),
			subject: z
				.string()
				.min(1)
				.describe(
					'Subject. Values such as {{firstName}} are filled in from the contact.',
				),
			body: z
				.string()
				.min(1)
				.describe(
					'HTML of the email. Values such as {{firstName}} are filled in from the contact.',
				),
			from: z
				.string()
				.min(3)
				.describe('Sender address, on a verified domain of the project.'),
			fromName: z.string().optional(),
			replyTo: z.string().optional(),
			type: z
				.enum(['TRANSACTIONAL', 'MARKETING', 'HEADLESS'])
				.describe(
					'In campaigns and workflows, MARKETING adds an unsubscribe link and only reaches subscribed contacts, HEADLESS only reaches them too, without the link, and TRANSACTIONAL reaches everyone. See emails.send for what it does there.',
				),
			audienceType: z
				.enum(['ALL', 'SEGMENT', 'FILTERED'])
				.describe(
					'ALL is every contact, SEGMENT needs segmentId, FILTERED needs audienceCondition.',
				),
			segmentId: id.optional(),
			audienceCondition: conditionInput
				.optional()
				.describe(
					'Who gets it, for FILTERED. The filters of a group all have to match, and logic joins the groups.',
				),
		})
		.refine(
			(v) => v.audienceType !== 'SEGMENT' || v.segmentId,
			'SEGMENT needs segmentId',
		)
		.refine(
			(v) => v.audienceType !== 'FILTERED' || v.audienceCondition,
			'FILTERED needs audienceCondition',
		),
	'campaigns.get': z.strictObject({
		id: segment.describe('Id of the campaign, from campaigns.list.'),
	}),
	'campaigns.update': z
		.strictObject({
			id: segment.describe('Id of the campaign, from campaigns.list.'),
			name: z.string().min(1).optional(),
			description: z.string().nullable().optional(),
			subject: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Subject. Values such as {{firstName}} are filled in from the contact.',
				),
			body: z
				.string()
				.min(1)
				.optional()
				.describe(
					'HTML of the email. Values such as {{firstName}} are filled in from the contact.',
				),
			from: z
				.string()
				.min(3)
				.optional()
				.describe('Sender address, on a verified domain of the project.'),
			fromName: z.string().nullable().optional(),
			replyTo: z.string().nullable().optional(),
			type: z
				.enum(['TRANSACTIONAL', 'MARKETING', 'HEADLESS'])
				.optional()
				.describe(
					'In campaigns and workflows, MARKETING adds an unsubscribe link and only reaches subscribed contacts, HEADLESS only reaches them too, without the link, and TRANSACTIONAL reaches everyone. See emails.send for what it does there.',
				),
			audienceType: z
				.enum(['ALL', 'SEGMENT', 'FILTERED'])
				.optional()
				.describe(
					'ALL is every contact, SEGMENT needs segmentId, FILTERED needs audienceCondition.',
				),
			segmentId: id.optional(),
			audienceCondition: conditionInput
				.optional()
				.describe(
					'Who gets it, for FILTERED. The filters of a group all have to match, and logic joins the groups.',
				),
		})
		.refine(
			({ id: _, ...rest }) => Object.values(rest).some((v) => v !== undefined),
			'Give at least one value to change',
		),
	'campaigns.delete': z.strictObject({
		id: segment.describe('Id of the campaign, from campaigns.list.'),
	}),
	'campaigns.getStats': z.strictObject({
		id: segment.describe('Id of the campaign, from campaigns.list.'),
	}),
	'campaigns.listRecipients': z.strictObject({
		id: segment.describe('Id of the campaign, from campaigns.list.'),
		type: z.enum(['bounced', 'complained', 'unsubscribed']),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many, 50 without it.'),
		cursor: z
			.string()
			.optional()
			.describe('cursor of the last reply, for the next page.'),
	}),
	'campaigns.duplicate': z.strictObject({
		id: segment.describe('Id of the campaign, from campaigns.list.'),
	}),
	'campaigns.archive': z.strictObject({
		id: segment.describe('Id of the campaign, from campaigns.list.'),
	}),
	'campaigns.unarchive': z.strictObject({
		id: segment.describe('Id of the campaign, from campaigns.list.'),
	}),
	'campaigns.setArchivedMany': z.strictObject({
		ids: z.array(id).min(1).max(1000).describe('Their ids.'),
		archived: z.boolean(),
	}),
	'campaigns.deleteMany': z.strictObject({
		ids: z.array(id).min(1).max(1000).describe('Their ids.'),
	}),
	'campaigns.send': z.strictObject({
		id: segment.describe('Id of the campaign, from campaigns.list.'),
		scheduledFor: z.iso
			.datetime({ offset: true })
			.optional()
			.describe(
				'When to send it, such as 2099-01-15T09:00:00Z. Now without it.',
			),
	}),
	'campaigns.cancel': z.strictObject({
		id: segment.describe('Id of the campaign, from campaigns.list.'),
	}),
	'campaigns.sendTest': z.strictObject({
		id: segment.describe('Id of the campaign, from campaigns.list.'),
		email: z.string(),
	}),
	'emails.send': z
		.strictObject({
			to: z
				.union([z.string().min(3), person, z.array(person).min(1)])
				.describe(
					'Who gets it: one address, or a list with addresses and names. A name is saved as data.name of the contact.',
				),
			template: z.string().optional().describe('Id of a template.'),
			subject: z
				.string()
				.min(1)
				.max(998)
				.optional()
				.describe('Needed without a template.'),
			body: z
				.string()
				.min(1)
				.optional()
				.describe('HTML, needed without a template.'),
			from: z
				.strictObject({ email: z.string(), name: z.string().optional() })
				.optional()
				.describe(
					'Sender on a verified domain. The one of the template without it.',
				),
			reply: z.string().optional().describe('Reply address.'),
			data: map
				.optional()
				.describe(
					'Values for the text, such as firstName. They are saved on the contact, except those given as { "value": ..., "persistent": false }.',
				),
			subscribed: z
				.boolean()
				.optional()
				.describe(
					'Sets whether these people get marketing emails. Leave it out to change nothing.',
				),
			headers: z
				.record(z.string(), z.string())
				.optional()
				.describe('Extra headers.'),
			delivery: z
				.strictObject({
					at: z.iso
						.datetime({ offset: true })
						.refine((v) => Date.parse(v) > Date.now(), 'This time is over')
						.optional(),
					throttle: z
						.strictObject({
							window: z.string(),
							key: z.string().optional(),
							scope: z.enum(['recipient', 'project']).optional(),
						})
						.optional(),
				})
				.optional()
				.describe(
					'at is when to send it, such as 2099-01-15T09:00:00Z, up to 30 days ahead. throttle skips people who got it within window, and they come back with status throttled. With scope project, one person gets it and the others are skipped.',
				),
			attachments: z
				.array(
					z.strictObject({
						file: FileInputSchema,
						contentId: z
							.string()
							.min(1)
							.optional()
							.describe(
								'Shows the file inside the text, as <img src="cid:ID">.',
							),
					}),
				)
				.max(10)
				.optional()
				.describe('Files, up to 10 MB together.'),
			idempotencyKey: z
				.string()
				.regex(/^[\x21-\x7e]{1,255}$/)
				.optional()
				.describe(
					'Own unique text for this email. For 24 hours, a second call with it is refused and sends nothing. A call that Plunk refused does not count, also when some people got their email before that.',
				),
		})
		.refine(
			(v) => v.template || (v.subject && v.body),
			'Give a template, or subject and body',
		),
	'emails.get': z.strictObject({
		id: segment.describe('Id of the email, from emails.send or activity.list.'),
	}),
	'emails.reschedule': z.strictObject({
		id: segment.describe('Id of the email, from emails.send or activity.list.'),
		at: z.iso
			.datetime({ offset: true })
			.describe(
				'New time, at most 30 days ahead, as date, time and time zone: YYYY-MM-DDTHH:MM:SSZ.',
			),
	}),
	'emails.cancel': z.strictObject({
		id: segment.describe('Id of the email, from emails.send or activity.list.'),
	}),
	'emails.verify': z.strictObject({ email: z.string() }),
	'images.upload': z.strictObject({
		image: FileInputSchema.describe(
			'The image. base64 needs contentType, such as image/png.',
		),
	}),
	'workflows.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Workflows per page, 20 without it.'),
		search: z.string().optional().describe('Part of the name or description.'),
		status: z.enum(['active', 'disabled']).optional(),
		sort: z
			.enum(['createdAt', 'updatedAt', 'name', 'steps'])
			.optional()
			.describe('createdAt without it.'),
		dir: z.enum(['asc', 'desc']).optional(),
	}),
	'workflows.create': z.strictObject({
		name: z.string(),
		description: z.string().optional(),
		eventName: z
			.string()
			.describe(
				'The event, such as signup. contact.subscribed and segment.NAME.entry come from Plunk itself.',
			),
	}),
	'workflows.get': z.strictObject({
		id: segment.describe('Id of the workflow, from workflows.list.'),
	}),
	'workflows.update': z
		.strictObject({
			id: segment.describe('Id of the workflow, from workflows.list.'),
			name: z.string().optional(),
			description: z.string().nullable().optional(),
		})
		.refine(
			({ id: _, ...rest }) => Object.values(rest).some((v) => v !== undefined),
			'Give at least one value to change',
		),
	'workflows.configure': z
		.strictObject({
			id: segment.describe('Id of the workflow, from workflows.list.'),
			enabled: z.boolean().optional(),
			triggerType: z.enum(['EVENT', 'MANUAL']).optional(),
			triggerConfig: z
				.strictObject({ eventName: z.string() })
				.optional()
				.describe('The event that starts it.'),
			allowReentry: z
				.boolean()
				.optional()
				.describe(
					'Whether a contact can enter more than once. false also removes the throttle.',
				),
			throttle: z
				.strictObject({
					window: z.string().describe('Once in this time, such as 24h.'),
					key: z
						.string()
						.optional()
						.describe('Count per value of this field, such as event.orgId.'),
				})
				.nullable()
				.optional()
				.describe(
					'Limits how often a contact enters, and lets contacts enter again. null removes the limit.',
				),
		})
		.refine(
			({ id: _, ...rest }) => Object.values(rest).some((v) => v !== undefined),
			'Give at least one value to change',
		),
	'workflows.delete': z.strictObject({
		id: segment.describe('Id of the workflow, from workflows.list.'),
	}),
	'workflows.listFields': z.strictObject({
		eventName: z
			.string()
			.optional()
			.describe('Also list the data of this event.'),
	}),
	'workflows.duplicate': z.strictObject({
		id: segment.describe('Id of the workflow, from workflows.list.'),
	}),
	'workflows.deleteMany': z.strictObject({
		ids: z.array(id).min(1).max(1000).describe('Their ids.'),
	}),
	'workflows.addStep': z.strictObject({
		id: segment.describe('Id of the workflow, from workflows.list.'),
		type: z.enum([
			'EXIT',
			'SEND_EMAIL',
			'DELAY',
			'WAIT_FOR_EVENT',
			'CONDITION',
			'WEBHOOK',
			'UPDATE_CONTACT',
		]),
		name: z.string(),
		config: map.describe(
			'DELAY: amount and unit (minutes, hours, days). SEND_EMAIL: templateId, or recipient {type: CUSTOM, customEmail}. WAIT_FOR_EVENT: eventName and timeout in seconds, without which it waits forever. CONDITION: field, operator, value. WEBHOOK: url, method, headers, body. UPDATE_CONTACT: updates, or subscriptionAction (subscribe, unsubscribe). EXIT: reason.',
		),
		templateId: id
			.optional()
			.describe(
				'Id of the template, for SEND_EMAIL. Put it in config as well.',
			),
		position: z
			.strictObject({ x: z.number(), y: z.number() })
			.describe('Place in the editor.'),
		autoConnect: z
			.boolean()
			.optional()
			.describe('Put it after the last step, true without it.'),
	}),
	'workflows.insertStep': z.strictObject({
		id: segment.describe('Id of the workflow, from workflows.list.'),
		transitionId: segment.describe('Id of the transition, from workflows.get.'),
		type: z.enum([
			'SEND_EMAIL',
			'DELAY',
			'WAIT_FOR_EVENT',
			'CONDITION',
			'WEBHOOK',
			'UPDATE_CONTACT',
		]),
		name: z.string(),
		config: map.describe(
			'DELAY: amount and unit (minutes, hours, days). SEND_EMAIL: templateId, or recipient {type: CUSTOM, customEmail}. WAIT_FOR_EVENT: eventName and timeout in seconds, without which it waits forever. CONDITION: field, operator, value. WEBHOOK: url, method, headers, body. UPDATE_CONTACT: updates, or subscriptionAction (subscribe, unsubscribe). EXIT: reason.',
		),
		templateId: id
			.optional()
			.describe(
				'Id of the template, for SEND_EMAIL. Put it in config as well.',
			),
		position: z
			.strictObject({ x: z.number(), y: z.number() })
			.optional()
			.describe('Place in the editor.'),
	}),
	'workflows.updateStep': z
		.strictObject({
			id: segment.describe('Id of the workflow, from workflows.list.'),
			stepId: segment.describe('Id of the step, from workflows.get.'),
			name: z.string().optional(),
			config: map
				.optional()
				.describe(
					'The complete new settings. DELAY: amount and unit (minutes, hours, days). SEND_EMAIL: templateId, or recipient {type: CUSTOM, customEmail}. WAIT_FOR_EVENT: eventName and timeout in seconds, without which it waits forever. CONDITION: field, operator, value. WEBHOOK: url, method, headers, body. UPDATE_CONTACT: updates, or subscriptionAction (subscribe, unsubscribe). EXIT: reason.',
				),
			templateId: id
				.nullable()
				.optional()
				.describe(
					'Id of the template, for SEND_EMAIL. Put it in config as well.',
				),
			position: z
				.strictObject({ x: z.number(), y: z.number() })
				.optional()
				.describe('Place in the editor.'),
		})
		.refine(
			({ id: _, stepId: __, ...rest }) =>
				Object.values(rest).some((v) => v !== undefined),
			'Give at least one value to change',
		),
	'workflows.deleteStep': z.strictObject({
		id: segment.describe('Id of the workflow, from workflows.list.'),
		stepId: segment.describe('Id of the step, from workflows.get.'),
		splice: z
			.boolean()
			.describe('true keeps the steps after it, false deletes them too.'),
	}),
	'workflows.connectSteps': z.strictObject({
		id: segment.describe('Id of the workflow, from workflows.list.'),
		fromStepId: id,
		toStepId: id,
		condition: z
			.strictObject({ branch: z.string() })
			.optional()
			.describe(
				'For a CONDITION step: the branch yes or no, the id of a branch, or default.',
			),
		priority: z.number().int().optional(),
	}),
	'workflows.disconnectSteps': z.strictObject({
		id: segment.describe('Id of the workflow, from workflows.list.'),
		transitionId: segment.describe('Id of the transition, from workflows.get.'),
	}),
	'workflows.listExecutions': z.strictObject({
		id: segment.describe('Id of the workflow, from workflows.list.'),
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Runs per page, 20 without it.'),
		status: z
			.enum([
				'RUNNING',
				'WAITING',
				'COMPLETED',
				'EXITED',
				'FAILED',
				'CANCELLED',
			])
			.optional(),
	}),
	'workflows.start': z.strictObject({
		id: segment.describe('Id of the workflow, from workflows.list.'),
		contactId: id,
		context: map
			.optional()
			.describe('Values for the steps and templates of this run.'),
	}),
	'workflows.getExecution': z.strictObject({
		id: segment.describe('Id of the workflow, from workflows.list.'),
		executionId: segment.describe(
			'Id of the run, from workflows.listExecutions.',
		),
	}),
	'workflows.cancelExecution': z.strictObject({
		id: segment.describe('Id of the workflow, from workflows.list.'),
		executionId: segment.describe(
			'Id of the run, from workflows.listExecutions.',
		),
	}),
	'workflows.cancelAllExecutions': z.strictObject({
		id: segment.describe('Id of the workflow, from workflows.list.'),
	}),
	'events.track': z.strictObject({
		name: z
			.string()
			.describe('Name, such as signup. Names Plunk uses itself are refused.'),
		contactId: id.describe('Id of the contact.'),
		emailId: id.optional().describe('Id of the email it is about.'),
		data: map.optional().describe('Values of the event.'),
	}),
	'events.list': z.strictObject({
		eventName: z.string().optional().describe('Only this event.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many, 100 without it. There are no further pages.'),
	}),
	'events.listByContact': z.strictObject({
		contactId: segment.describe('Id of the contact.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many, 50 without it. There are no further pages.'),
	}),
	'events.getStats': z.strictObject({
		startDate: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('From this time.'),
		endDate: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Up to this time.'),
	}),
	'events.listNames': z.strictObject({}),
	'events.getUsage': z.strictObject({
		eventName: pathName.describe('Name from events.listNames.'),
	}),
	'events.delete': z.strictObject({
		eventName: pathName.describe('Name from events.listNames.'),
	}),
	'activity.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many, 50 without it.'),
		cursor: z
			.string()
			.optional()
			.describe('cursor of the last reply, for the next page.'),
		types: z
			.array(
				z.enum([
					'event.triggered',
					'email.sent',
					'email.delivered',
					'email.received',
					'email.opened',
					'email.clicked',
					'email.bounced',
					'email.complaint',
					'contact.subscribed',
					'contact.unsubscribed',
					'campaign.scheduled',
					'workflow.started',
					'workflow.completed',
					'workflow.email.scheduled',
					'transactional.scheduled',
				]),
			)
			.optional()
			.describe('Only these kinds.'),
		contactId: id.optional().describe('Only this contact.'),
		startDate: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('From this time.'),
		endDate: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Up to this time.'),
	}),
	'activity.getStats': z.strictObject({
		startDate: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('From this time.'),
		endDate: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Up to this time.'),
	}),
	'activity.countRecent': z.strictObject({
		minutes: z
			.number()
			.int()
			.min(1)
			.max(60)
			.optional()
			.describe('5 without it.'),
	}),
	'activity.listUpcoming': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many, 50 without it.'),
		daysAhead: z
			.number()
			.int()
			.min(1)
			.max(90)
			.optional()
			.describe('30 without it.'),
	}),
	'emails.getBody': z.strictObject({
		id: segment.describe('Id of the email, from emails.send or activity.list.'),
	}),
	'analytics.getOverview': z.strictObject({
		from: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Start. 30 days before the end without it, at most a year.'),
		to: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('End. Now without it.'),
		tz: z
			.string()
			.optional()
			.describe('Time zone for days and hours, UTC without it.'),
		stream: z
			.enum(['ALL', 'TRANSACTIONAL', 'CAMPAIGN', 'WORKFLOW'])
			.optional()
			.describe('Which emails, all without it.'),
	}),
	'analytics.getTimeseries': z.strictObject({
		from: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Start. 30 days before the end without it, at most a year.'),
		to: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('End. Now without it.'),
		tz: z
			.string()
			.optional()
			.describe('Time zone for days and hours, UTC without it.'),
		stream: z
			.enum(['ALL', 'TRANSACTIONAL', 'CAMPAIGN', 'WORKFLOW'])
			.optional()
			.describe('Which emails, all without it.'),
	}),
	'analytics.getDeliverability': z.strictObject({
		from: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Start. 30 days before the end without it, at most a year.'),
		to: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('End. Now without it.'),
		tz: z
			.string()
			.optional()
			.describe('Time zone for days and hours, UTC without it.'),
		stream: z
			.enum(['ALL', 'TRANSACTIONAL', 'CAMPAIGN', 'WORKFLOW'])
			.optional()
			.describe('Which emails, all without it.'),
	}),
	'analytics.getLeaderboard': z.strictObject({
		from: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Start. 30 days before the end without it, at most a year.'),
		to: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('End. Now without it.'),
		tz: z
			.string()
			.optional()
			.describe('Time zone for days and hours, UTC without it.'),
		stream: z
			.enum(['ALL', 'TRANSACTIONAL', 'CAMPAIGN', 'WORKFLOW'])
			.optional()
			.describe('Which emails, all without it.'),
		kind: z
			.enum(['campaigns', 'templates', 'workflows'])
			.optional()
			.describe('campaigns without it.'),
	}),
	'analytics.getLinks': z.strictObject({
		from: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Start. 30 days before the end without it, at most a year.'),
		to: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('End. Now without it.'),
		tz: z
			.string()
			.optional()
			.describe('Time zone for days and hours, UTC without it.'),
		stream: z
			.enum(['ALL', 'TRANSACTIONAL', 'CAMPAIGN', 'WORKFLOW'])
			.optional()
			.describe('Which emails, all without it.'),
	}),
	'analytics.getHeatmap': z.strictObject({
		from: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Start. 30 days before the end without it, at most a year.'),
		to: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('End. Now without it.'),
		tz: z
			.string()
			.optional()
			.describe('Time zone for days and hours, UTC without it.'),
		stream: z
			.enum(['ALL', 'TRANSACTIONAL', 'CAMPAIGN', 'WORKFLOW'])
			.optional()
			.describe('Which emails, all without it.'),
	}),
	'analytics.getAudience': z.strictObject({
		from: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Start. 30 days before the end without it, at most a year.'),
		to: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('End. Now without it.'),
		tz: z
			.string()
			.optional()
			.describe('Time zone for days and hours, UTC without it.'),
		stream: z
			.enum(['ALL', 'TRANSACTIONAL', 'CAMPAIGN', 'WORKFLOW'])
			.optional()
			.describe('Which emails, all without it.'),
	}),
	'analytics.getTopEvents': z.strictObject({
		from: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Start. 30 days before the end without it, at most a year.'),
		to: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('End. Now without it.'),
		tz: z
			.string()
			.optional()
			.describe('Time zone for days and hours, UTC without it.'),
		stream: z
			.enum(['ALL', 'TRANSACTIONAL', 'CAMPAIGN', 'WORKFLOW'])
			.optional()
			.describe('Which emails, all without it.'),
	}),
	'domains.list': z.strictObject({}),
	'domains.getAuthentication': z.strictObject({}),
	'domains.add': z.strictObject({
		domain: z.string().describe('Such as mail.example.org.'),
	}),
	'domains.verify': z.strictObject({
		id: segment.describe('Id of the domain, from domains.list.'),
	}),
	'domains.delete': z.strictObject({
		id: segment.describe('Id of the domain, from domains.list.'),
	}),
	'project.getSetup': z.strictObject({}),
	'project.getHealth': z.strictObject({}),
	'project.getDeliverability': z.strictObject({}),
	'project.unsubscribeBouncing': z.strictObject({}),
};

export const plunkEndpointOutputSchemas = {
	'contacts.list': z.looseObject({
		data: z.array(contactReply),
		cursor: text.nullish(),
		hasMore: flag.nullish(),
		total: count.nullish(),
	}),
	'contacts.create': z.looseObject({
		id: id,
		email: text.nullish(),
		subscribed: flag.nullish(),
		snoozedUntil: text.nullish(),
		projectId: id.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		data: map.nullish(),
	}),
	'contacts.get': z.looseObject({
		id: id,
		email: text.nullish(),
		subscribed: flag.nullish(),
		snoozedUntil: text.nullish(),
		projectId: id.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		data: map.nullish(),
	}),
	'contacts.update': z.looseObject({
		id: id,
		email: text.nullish(),
		subscribed: flag.nullish(),
		snoozedUntil: text.nullish(),
		projectId: id.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		data: map.nullish(),
	}),
	'contacts.setSubscribed': z.looseObject({
		id: id,
		email: text.nullish(),
		subscribed: flag.nullish(),
		snoozedUntil: text.nullish(),
		projectId: id.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		data: map.nullish(),
	}),
	'contacts.delete': z.null(),
	'contacts.lookup': z.looseObject({
		found: z.array(text),
		notFound: z.array(text),
	}),
	'contacts.listFields': z.looseObject({
		fields: z.array(
			z.looseObject({
				field: text.nullish(),
				type: text.nullish(),
				coverage: count.nullish(),
			}),
		),
		count: count.nullish(),
		pending: flag.nullish(),
	}),
	'contacts.getFieldValues': z.looseObject({
		field: text.nullish(),
		values: z.array(open),
		count: count.nullish(),
		limit: count.nullish(),
	}),
	'contacts.getFieldUsage': z.looseObject({
		usedInSegments: z.array(namedReply).nullish(),
		usedInCampaigns: z.array(namedReply).nullish(),
		contactCount: count.nullish(),
		canDelete: flag.nullish(),
	}),
	'contacts.deleteField': z.looseObject({ deletedFrom: count }),
	'contacts.import': z.looseObject({ jobId: id, message: text.nullish() }),
	'contacts.getImport': z.looseObject({
		id: id.nullish(),
		state: text,
		progress: count.nullish(),
		result: z
			.looseObject({
				totalRows: count.nullish(),
				successCount: count.nullish(),
				createdCount: count.nullish(),
				updatedCount: count.nullish(),
				failureCount: count.nullish(),
				errors: z
					.array(
						z.looseObject({
							row: count.nullish(),
							contactId: id.nullish(),
							email: text.nullish(),
							error: text.nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		failedReason: text.nullish(),
	}),
	'contacts.subscribeMany': z.looseObject({
		jobId: id,
		message: text.nullish(),
	}),
	'contacts.unsubscribeMany': z.looseObject({
		jobId: id,
		message: text.nullish(),
	}),
	'contacts.deleteMany': z.looseObject({ jobId: id, message: text.nullish() }),
	'contacts.getBulkJob': z.looseObject({
		id: id.nullish(),
		state: text,
		progress: count.nullish(),
		result: z
			.looseObject({
				operation: text.nullish(),
				totalRequested: count.nullish(),
				successCount: count.nullish(),
				unchangedCount: count.nullish(),
				failureCount: count.nullish(),
				errors: z
					.array(
						z.looseObject({
							row: count.nullish(),
							contactId: id.nullish(),
							email: text.nullish(),
							error: text.nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		failedReason: text.nullish(),
	}),
	'templates.list': z.looseObject({
		data: z.array(templateReply),
		total: count.nullish(),
		page: count.nullish(),
		pageSize: count.nullish(),
		totalPages: count.nullish(),
	}),
	'templates.create': z.looseObject({
		id: id,
		name: text.nullish(),
		description: text.nullish(),
		subject: text.nullish(),
		body: text.nullish(),
		from: text.nullish(),
		fromName: text.nullish(),
		replyTo: text.nullish(),
		type: text.nullish(),
		projectId: id.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'templates.get': z.looseObject({
		id: id,
		name: text.nullish(),
		description: text.nullish(),
		subject: text.nullish(),
		body: text.nullish(),
		from: text.nullish(),
		fromName: text.nullish(),
		replyTo: text.nullish(),
		type: text.nullish(),
		projectId: id.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'templates.update': z.looseObject({
		id: id,
		name: text.nullish(),
		description: text.nullish(),
		subject: text.nullish(),
		body: text.nullish(),
		from: text.nullish(),
		fromName: text.nullish(),
		replyTo: text.nullish(),
		type: text.nullish(),
		projectId: id.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'templates.updateUsed': z.looseObject({
		id: id,
		name: text.nullish(),
		description: text.nullish(),
		subject: text.nullish(),
		body: text.nullish(),
		from: text.nullish(),
		fromName: text.nullish(),
		replyTo: text.nullish(),
		type: text.nullish(),
		projectId: id.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'templates.delete': z.null(),
	'templates.getUsage': z.looseObject({
		workflowSteps: count.nullish(),
		emailsSent: count.nullish(),
	}),
	'templates.duplicate': z.looseObject({
		id: id,
		name: text.nullish(),
		description: text.nullish(),
		subject: text.nullish(),
		body: text.nullish(),
		from: text.nullish(),
		fromName: text.nullish(),
		replyTo: text.nullish(),
		type: text.nullish(),
		projectId: id.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'templates.deleteMany': z.looseObject({ deleted: count }),
	'segments.list': z.array(segmentReply),
	'segments.create': z.looseObject({
		id: id,
		name: text.nullish(),
		description: text.nullish(),
		type: text.nullish(),
		trackMembership: flag.nullish(),
		memberCount: count.nullish(),
		projectId: id.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		condition: map.nullish(),
	}),
	'segments.get': z.looseObject({
		id: id,
		name: text.nullish(),
		description: text.nullish(),
		type: text.nullish(),
		trackMembership: flag.nullish(),
		memberCount: count.nullish(),
		projectId: id.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		condition: map.nullish(),
	}),
	'segments.update': z.looseObject({
		id: id,
		name: text.nullish(),
		description: text.nullish(),
		type: text.nullish(),
		trackMembership: flag.nullish(),
		memberCount: count.nullish(),
		projectId: id.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		condition: map.nullish(),
	}),
	'segments.configure': z.looseObject({
		id: id,
		name: text.nullish(),
		description: text.nullish(),
		type: text.nullish(),
		trackMembership: flag.nullish(),
		memberCount: count.nullish(),
		projectId: id.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		condition: map.nullish(),
	}),
	'segments.delete': z.null(),
	'segments.listContacts': z.looseObject({
		data: z.array(contactReply),
		total: count.nullish(),
		page: count.nullish(),
		pageSize: count.nullish(),
		totalPages: count.nullish(),
	}),
	'segments.addContacts': z.looseObject({
		added: count,
		created: count.nullish(),
		notFound: z.array(text).nullish(),
	}),
	'segments.removeContacts': z.looseObject({ removed: count }),
	'segments.refresh': z.looseObject({ memberCount: count }),
	'segments.compute': z.looseObject({
		added: count,
		removed: count,
		total: count,
	}),
	'campaigns.list': z.looseObject({
		data: z.array(campaignReply),
		total: count.nullish(),
		page: count.nullish(),
		pageSize: count.nullish(),
		totalPages: count.nullish(),
		archivedCount: count.nullish(),
	}),
	'campaigns.create': z.looseObject({
		success: flag.nullish(),
		data: campaignReply,
	}),
	'campaigns.get': z.looseObject({
		success: flag.nullish(),
		data: campaignReply,
	}),
	'campaigns.update': z.looseObject({
		success: flag.nullish(),
		data: campaignReply,
	}),
	'campaigns.delete': z.looseObject({ success: flag }),
	'campaigns.getStats': z.looseObject({
		success: flag.nullish(),
		data: z.looseObject({
			totalRecipients: count.nullish(),
			sentCount: count.nullish(),
			deliveredCount: count.nullish(),
			openedCount: count.nullish(),
			clickedCount: count.nullish(),
			bouncedCount: count.nullish(),
			complainedCount: count.nullish(),
			unsubscribedCount: count.nullish(),
			openRate: count.nullish(),
			clickRate: count.nullish(),
			bounceRate: count.nullish(),
			deliveryRate: count.nullish(),
			complaintRate: count.nullish(),
			unsubscribeRate: count.nullish(),
		}),
	}),
	'campaigns.listRecipients': z.looseObject({
		success: flag.nullish(),
		data: z.array(
			z.looseObject({
				emailId: id.nullish(),
				contactId: id.nullish(),
				email: text.nullish(),
				occurredAt: text.nullish(),
			}),
		),
		cursor: text.nullish(),
		hasMore: flag.nullish(),
		total: count.nullish(),
	}),
	'campaigns.duplicate': z.looseObject({
		success: flag.nullish(),
		data: campaignReply,
	}),
	'campaigns.archive': z.looseObject({
		success: flag.nullish(),
		data: campaignReply,
	}),
	'campaigns.unarchive': z.looseObject({
		success: flag.nullish(),
		data: campaignReply,
	}),
	'campaigns.setArchivedMany': z.looseObject({ updated: count }),
	'campaigns.deleteMany': z.looseObject({ deleted: count }),
	'campaigns.send': z.looseObject({
		success: flag,
		data: campaignReply,
		message: text.nullish(),
	}),
	'campaigns.cancel': z.looseObject({
		success: flag,
		data: campaignReply,
		revertPending: flag.nullish(),
		message: text.nullish(),
	}),
	'campaigns.sendTest': z.looseObject({
		success: flag,
		message: text.nullish(),
	}),
	'emails.send': z.looseObject({
		success: flag.nullish(),
		data: z.looseObject({
			emails: z
				.array(
					z.looseObject({
						contact: personReply.nullish(),
						email: text.nullish(),
						status: text.nullish(),
						scheduledFor: text.nullish(),
						nextAllowedAt: text.nullish(),
					}),
				)
				.nullish(),
			timestamp: text.nullish(),
		}),
	}),
	'emails.get': z.looseObject({
		id: id,
		status: text.nullish(),
		sourceType: text.nullish(),
		subject: text.nullish(),
		scheduledFor: text.nullish(),
		sentAt: text.nullish(),
		createdAt: text.nullish(),
		contact: personReply.nullish(),
	}),
	'emails.reschedule': z.looseObject({
		id: id,
		status: text.nullish(),
		sourceType: text.nullish(),
		subject: text.nullish(),
		scheduledFor: text.nullish(),
		sentAt: text.nullish(),
		createdAt: text.nullish(),
		contact: personReply.nullish(),
	}),
	'emails.cancel': z.looseObject({
		id: id,
		status: text.nullish(),
		sourceType: text.nullish(),
		subject: text.nullish(),
		scheduledFor: text.nullish(),
		sentAt: text.nullish(),
		createdAt: text.nullish(),
		contact: personReply.nullish(),
	}),
	'emails.verify': z.looseObject({
		success: flag.nullish(),
		data: z.looseObject({
			email: text.nullish(),
			valid: flag.nullish(),
			isDisposable: flag.nullish(),
			isAlias: flag.nullish(),
			isTypo: flag.nullish(),
			isPlusAddressed: flag.nullish(),
			isPersonalEmail: flag.nullish(),
			domainExists: flag.nullish(),
			hasWebsite: flag.nullish(),
			hasMxRecords: flag.nullish(),
			reasons: z.array(text).nullish(),
			suggestedEmail: text.nullish(),
		}),
	}),
	'images.upload': z.looseObject({
		url: text,
		key: text.nullish(),
		filename: text.nullish(),
		contentType: text.nullish(),
		size: count.nullish(),
	}),
	'workflows.list': z.looseObject({
		data: z.array(workflowReply),
		total: count.nullish(),
		page: count.nullish(),
		pageSize: count.nullish(),
		totalPages: count.nullish(),
	}),
	'workflows.create': z.looseObject({
		id: id,
		name: text.nullish(),
		description: text.nullish(),
		enabled: flag.nullish(),
		triggerType: text.nullish(),
		allowReentry: flag.nullish(),
		throttleWindowSeconds: count.nullish(),
		throttleKey: text.nullish(),
		projectId: id.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		steps: z.array(stepReply).nullish(),
		triggerConfig: map.nullish(),
		_count: map.nullish(),
	}),
	'workflows.get': z.looseObject({
		id: id,
		name: text.nullish(),
		description: text.nullish(),
		enabled: flag.nullish(),
		triggerType: text.nullish(),
		allowReentry: flag.nullish(),
		throttleWindowSeconds: count.nullish(),
		throttleKey: text.nullish(),
		projectId: id.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		steps: z.array(stepReply).nullish(),
		triggerConfig: map.nullish(),
		_count: map.nullish(),
	}),
	'workflows.update': z.looseObject({
		id: id,
		name: text.nullish(),
		description: text.nullish(),
		enabled: flag.nullish(),
		triggerType: text.nullish(),
		allowReentry: flag.nullish(),
		throttleWindowSeconds: count.nullish(),
		throttleKey: text.nullish(),
		projectId: id.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		steps: z.array(stepReply).nullish(),
		triggerConfig: map.nullish(),
		_count: map.nullish(),
	}),
	'workflows.configure': z.looseObject({
		id: id,
		name: text.nullish(),
		description: text.nullish(),
		enabled: flag.nullish(),
		triggerType: text.nullish(),
		allowReentry: flag.nullish(),
		throttleWindowSeconds: count.nullish(),
		throttleKey: text.nullish(),
		projectId: id.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		steps: z.array(stepReply).nullish(),
		triggerConfig: map.nullish(),
		_count: map.nullish(),
	}),
	'workflows.delete': z.null(),
	'workflows.listFields': z.looseObject({
		fields: z.array(text),
		typedFields: z
			.array(
				z.looseObject({
					field: text.nullish(),
					type: text.nullish(),
					category: text.nullish(),
				}),
			)
			.nullish(),
		count: count.nullish(),
	}),
	'workflows.duplicate': z.looseObject({
		id: id,
		name: text.nullish(),
		description: text.nullish(),
		enabled: flag.nullish(),
		triggerType: text.nullish(),
		allowReentry: flag.nullish(),
		throttleWindowSeconds: count.nullish(),
		throttleKey: text.nullish(),
		projectId: id.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		steps: z.array(stepReply).nullish(),
		triggerConfig: map.nullish(),
		_count: map.nullish(),
	}),
	'workflows.deleteMany': z.looseObject({ deleted: count }),
	'workflows.addStep': z.looseObject({
		id: id,
		type: text.nullish(),
		name: text.nullish(),
		workflowId: id.nullish(),
		templateId: id.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		outgoingTransitions: z.array(transitionReply).nullish(),
		incomingTransitions: z.array(transitionReply).nullish(),
		position: map.nullish(),
		config: map.nullish(),
		template: map.nullish(),
	}),
	'workflows.insertStep': z.looseObject({
		id: id,
		type: text.nullish(),
		name: text.nullish(),
		workflowId: id.nullish(),
		templateId: id.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		outgoingTransitions: z.array(transitionReply).nullish(),
		incomingTransitions: z.array(transitionReply).nullish(),
		position: map.nullish(),
		config: map.nullish(),
		template: map.nullish(),
	}),
	'workflows.updateStep': z.looseObject({
		id: id,
		type: text.nullish(),
		name: text.nullish(),
		workflowId: id.nullish(),
		templateId: id.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		outgoingTransitions: z.array(transitionReply).nullish(),
		incomingTransitions: z.array(transitionReply).nullish(),
		position: map.nullish(),
		config: map.nullish(),
		template: map.nullish(),
	}),
	'workflows.deleteStep': z.null(),
	'workflows.connectSteps': z.looseObject({
		id: id,
		fromStepId: id.nullish(),
		toStepId: id.nullish(),
		priority: count.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		condition: map.nullish(),
	}),
	'workflows.disconnectSteps': z.null(),
	'workflows.listExecutions': z.looseObject({
		executions: z.array(executionReply),
		total: count.nullish(),
		page: count.nullish(),
		pageSize: count.nullish(),
		totalPages: count.nullish(),
	}),
	'workflows.start': z.looseObject({
		id: id,
		workflowId: id.nullish(),
		contactId: id.nullish(),
		status: text.nullish(),
		currentStepId: id.nullish(),
		exitReason: text.nullish(),
		startedAt: text.nullish(),
		completedAt: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		contact: personReply.nullish(),
		currentStep: stepReply.nullish(),
		context: open.nullish(),
		stepExecutions: z.array(map).nullish(),
		workflow: map.nullish(),
	}),
	'workflows.getExecution': z.looseObject({
		id: id,
		workflowId: id.nullish(),
		contactId: id.nullish(),
		status: text.nullish(),
		currentStepId: id.nullish(),
		exitReason: text.nullish(),
		startedAt: text.nullish(),
		completedAt: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		contact: personReply.nullish(),
		currentStep: stepReply.nullish(),
		context: open.nullish(),
		stepExecutions: z.array(map).nullish(),
		workflow: map.nullish(),
	}),
	'workflows.cancelExecution': z.looseObject({
		id: id,
		workflowId: id.nullish(),
		contactId: id.nullish(),
		status: text.nullish(),
		currentStepId: id.nullish(),
		exitReason: text.nullish(),
		startedAt: text.nullish(),
		completedAt: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		contact: personReply.nullish(),
		currentStep: stepReply.nullish(),
		context: open.nullish(),
		stepExecutions: z.array(map).nullish(),
		workflow: map.nullish(),
	}),
	'workflows.cancelAllExecutions': z.looseObject({ cancelled: count }),
	'events.track': z.looseObject({
		id: id,
		name: text.nullish(),
		projectId: id.nullish(),
		contactId: id.nullish(),
		emailId: id.nullish(),
		createdAt: text.nullish(),
		contact: personReply.nullish(),
		data: open.nullish(),
	}),
	'events.list': z.looseObject({ events: z.array(eventReply) }),
	'events.listByContact': z.looseObject({ events: z.array(eventReply) }),
	'events.getStats': z.array(
		z.looseObject({ name: text.nullish(), count: count.nullish() }),
	),
	'events.listNames': z.looseObject({ eventNames: z.array(text) }),
	'events.getUsage': z.looseObject({
		usedInSegments: z.array(namedReply).nullish(),
		usedInWorkflows: z.array(namedReply).nullish(),
		totalCount: count.nullish(),
		uniqueContacts: count.nullish(),
		canDelete: flag.nullish(),
	}),
	'events.delete': z.looseObject({ deletedCount: count }),
	'activity.list': z.looseObject({
		data: z.array(activityReply),
		cursor: text.nullish(),
		hasMore: flag.nullish(),
	}),
	'activity.getStats': z.looseObject({
		totalEvents: count.nullish(),
		totalEmailsSent: count.nullish(),
		totalEmailsOpened: count.nullish(),
		totalEmailsClicked: count.nullish(),
		totalWorkflowsStarted: count.nullish(),
		openRate: count.nullish(),
		clickRate: count.nullish(),
	}),
	'activity.countRecent': z.looseObject({
		count: count,
		minutes: count.nullish(),
	}),
	'activity.listUpcoming': z.looseObject({
		activities: z.array(activityReply),
	}),
	'emails.getBody': z.looseObject({ body: text }),
	'analytics.getOverview': z.looseObject({
		current: metricsReply,
		previous: metricsReply.nullish(),
		streams: z
			.array(
				z.looseObject({
					stream: text.nullish(),
					sent: count.nullish(),
					delivered: count.nullish(),
					opened: count.nullish(),
					clicked: count.nullish(),
					bounced: count.nullish(),
					complained: count.nullish(),
					unsubscribed: count.nullish(),
					deliveryRate: count.nullish(),
					openRate: count.nullish(),
					clickRate: count.nullish(),
					clickToOpenRate: count.nullish(),
					bounceRate: count.nullish(),
					complaintRate: count.nullish(),
					unsubscribeRate: count.nullish(),
				}),
			)
			.nullish(),
	}),
	'analytics.getTimeseries': z.looseObject({
		granularity: text.nullish(),
		current: z.array(pointReply),
		previous: z.array(pointReply).nullish(),
	}),
	'analytics.getDeliverability': z.looseObject({
		hardBounces: count.nullish(),
		softBounces: count.nullish(),
		complaints: count.nullish(),
		providers: z
			.array(
				z.looseObject({
					domain: text.nullish(),
					sent: count.nullish(),
					deliveryRate: count.nullish(),
					openRate: count.nullish(),
					bounceRate: count.nullish(),
					complaintRate: count.nullish(),
				}),
			)
			.nullish(),
	}),
	'analytics.getLeaderboard': z.looseObject({
		kind: text.nullish(),
		rows: z.array(
			z.looseObject({
				id: id.nullish(),
				name: text.nullish(),
				sentAt: text.nullish(),
				sent: count.nullish(),
				delivered: count.nullish(),
				opened: count.nullish(),
				clicked: count.nullish(),
				bounced: count.nullish(),
				complained: count.nullish(),
				unsubscribed: count.nullish(),
				deliveryRate: count.nullish(),
				openRate: count.nullish(),
				clickRate: count.nullish(),
				clickToOpenRate: count.nullish(),
				bounceRate: count.nullish(),
				complaintRate: count.nullish(),
				unsubscribeRate: count.nullish(),
			}),
		),
	}),
	'analytics.getLinks': z.looseObject({
		totalClicks: count.nullish(),
		links: z.array(
			z.looseObject({
				url: text.nullish(),
				clicks: count.nullish(),
				uniqueClickers: count.nullish(),
			}),
		),
	}),
	'analytics.getHeatmap': z.looseObject({
		cells: z.array(
			z.looseObject({
				day: count.nullish(),
				hour: count.nullish(),
				opens: count.nullish(),
				clicks: count.nullish(),
			}),
		),
	}),
	'analytics.getAudience': z.looseObject({
		totalContacts: count.nullish(),
		subscribedContacts: count.nullish(),
		granularity: text.nullish(),
		current: z.array(audienceReply).nullish(),
		totals: audienceReply.nullish(),
		previousTotals: audienceReply.nullish(),
	}),
	'analytics.getTopEvents': z.looseObject({
		events: z.array(
			z.looseObject({
				name: text.nullish(),
				count: count.nullish(),
				previousCount: count.nullish(),
			}),
		),
	}),
	'domains.list': z.array(domainReply),
	'domains.getAuthentication': z.record(
		z.string(),
		z.looseObject({
			dkim: text.nullish(),
			mailFrom: text.nullish(),
			dmarc: z
				.looseObject({
					status: text.nullish(),
					policy: text.nullish(),
					inheritedFrom: text.nullish(),
				})
				.nullish(),
		}),
	),
	'domains.add': z.looseObject({
		id: id,
		domain: text.nullish(),
		verified: flag.nullish(),
		projectId: id.nullish(),
		dkimTokens: z.array(text).nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		dnsRecords: z
			.array(
				z.looseObject({
					type: text.nullish(),
					name: text.nullish(),
					value: text.nullish(),
					priority: count.nullish(),
				}),
			)
			.nullish(),
	}),
	'domains.verify': z.looseObject({
		domain: text.nullish(),
		tokens: z.array(text).nullish(),
		status: text.nullish(),
		verified: flag,
	}),
	'domains.delete': z.looseObject({ success: flag }),
	'project.getSetup': z.looseObject({
		success: flag.nullish(),
		data: z.looseObject({
			hasSubscription: flag.nullish(),
			hasVerifiedDomain: flag.nullish(),
			contactCount: count.nullish(),
			lastCampaignSentAt: text.nullish(),
			hasEnabledWorkflow: flag.nullish(),
		}),
	}),
	'project.getHealth': z.looseObject({
		success: flag.nullish(),
		data: z.looseObject({
			status: z
				.looseObject({
					projectId: id.nullish(),
					isHealthy: flag.nullish(),
					shouldDisable: flag.nullish(),
					twentyFourHour: z
						.looseObject({
							total: count.nullish(),
							bounces: count.nullish(),
							complaints: count.nullish(),
							bounceRate: count.nullish(),
							complaintRate: count.nullish(),
						})
						.nullish(),
					sevenDay: z
						.looseObject({
							total: count.nullish(),
							bounces: count.nullish(),
							complaints: count.nullish(),
							bounceRate: count.nullish(),
							complaintRate: count.nullish(),
						})
						.nullish(),
					allTime: z
						.looseObject({
							total: count.nullish(),
							bounces: count.nullish(),
							complaints: count.nullish(),
							bounceRate: count.nullish(),
							complaintRate: count.nullish(),
						})
						.nullish(),
					isNewProject: flag.nullish(),
					violations: z.array(text).nullish(),
					warnings: z.array(text).nullish(),
				})
				.nullish(),
			levels: z
				.looseObject({
					bounce7Day: text.nullish(),
					bounceAllTime: text.nullish(),
					complaint7Day: text.nullish(),
					complaintAllTime: text.nullish(),
				})
				.nullish(),
			isDisabled: flag.nullish(),
		}),
	}),
	'project.getDeliverability': z.looseObject({
		success: flag.nullish(),
		data: z.looseObject({
			windowDays: count.nullish(),
			sent: count.nullish(),
			issues: z
				.array(
					z.looseObject({
						cause: text.nullish(),
						count: count.nullish(),
						sources: z
							.array(
								z.looseObject({
									type: text.nullish(),
									id: id.nullish(),
									name: text.nullish(),
									count: count.nullish(),
								}),
							)
							.nullish(),
						providers: z
							.array(
								z.looseObject({ name: text.nullish(), count: count.nullish() }),
							)
							.nullish(),
						example: text.nullish(),
					}),
				)
				.nullish(),
			repeatSoftBounces: count.nullish(),
		}),
	}),
	'project.unsubscribeBouncing': z.looseObject({
		success: flag.nullish(),
		data: z.looseObject({ updated: count.nullish() }),
	}),
};
