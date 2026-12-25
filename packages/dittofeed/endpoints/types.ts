import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';
import {
	batchItem,
	broadcastConfig,
	EVENT,
	emailDefinition,
	journeyDefinition,
	segmentDefinition,
	templateDefinition,
	userPropertyDefinition,
} from './definitions';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) =>
			!/^\.{1,2}$|[\\/%?#;\s\u0000-\u001f\u007f]|\[set\]/i.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the customer defines: traits, properties and definitions.
const open = z.json();
// Named values the customer defines.
const map = z.record(z.string(), z.json());

const userPropertyReply = z.looseObject({
	id: id.nullish(),
	workspaceId: id.nullish(),
	name: text.nullish(),
	exampleValue: text.nullish(),
	lastRecomputed: count.nullish(),
	status: text.nullish(),
	definitionUpdatedAt: count.nullish(),
	createdAt: count.nullish(),
	updatedAt: count.nullish(),
	definition: map.nullish(),
});
const segmentReply = z.looseObject({
	id: id.nullish(),
	workspaceId: id.nullish(),
	name: text.nullish(),
	subscriptionGroupId: id.nullish(),
	lastRecomputed: count.nullish(),
	resourceType: text.nullish(),
	status: text.nullish(),
	definitionUpdatedAt: count.nullish(),
	createdAt: count.nullish(),
	updatedAt: count.nullish(),
	definition: map.nullish(),
});
const journeyReply = z.looseObject({
	id: id.nullish(),
	workspaceId: id.nullish(),
	name: text.nullish(),
	status: text.nullish(),
	canRunMultiple: flag.nullish(),
	createdAt: count.nullish(),
	updatedAt: count.nullish(),
	definition: map.nullish(),
	draft: map.nullish(),
});
const templateReply = z.looseObject({
	id: id.nullish(),
	workspaceId: id.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	createdAt: count.nullish(),
	updatedAt: count.nullish(),
	definition: map.nullish(),
	draft: map.nullish(),
});
const subscriptionGroupReply = z.looseObject({
	id: id.nullish(),
	workspaceId: id.nullish(),
	name: text.nullish(),
	channel: text.nullish(),
	type: text.nullish(),
	segmentId: id.nullish(),
	unsubscribedSegmentId: id.nullish(),
	createdAt: count.nullish(),
	updatedAt: count.nullish(),
});
const broadcastReply = z.looseObject({
	id: id.nullish(),
	workspaceId: id.nullish(),
	name: text.nullish(),
	status: text.nullish(),
	version: text.nullish(),
	segmentId: id.nullish(),
	messageTemplateId: id.nullish(),
	subscriptionGroupId: id.nullish(),
	journeyId: id.nullish(),
	scheduledAt: text.nullish(),
	archived: flag.nullish(),
	triggeredAt: count.nullish(),
	createdAt: count.nullish(),
	updatedAt: count.nullish(),
	config: map.nullish(),
});

export const dittofeedEndpointInputSchemas = {
	'users.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many, 10 without it.'),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('nextCursor or previousCursor of the last reply.'),
		direction: z
			.enum(['after', 'before'])
			.optional()
			.describe('before goes back from the cursor.'),
		userIds: z.array(id).min(1).optional().describe('Only these users.'),
		segmentFilter: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('Only users in all of these segments, by id.'),
		subscriptionGroupFilter: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('Only users subscribed to these groups, by id.'),
		userPropertyFilter: z
			.array(z.strictObject({ id: id, values: z.array(z.string()).min(1) }))
			.min(1)
			.optional()
			.describe('Only users with one of these values.'),
		includeSubscriptions: z
			.boolean()
			.optional()
			.describe('Also give the subscription groups of each user.'),
		sortBy: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Id of a user property that has an index. The user id without it.',
			),
		sortOrder: z.enum(['asc', 'desc']).optional(),
		exclusiveCursor: z
			.boolean()
			.optional()
			.describe('Leave out the user at the cursor when going back.'),
	}),
	'users.count': z.strictObject({
		userIds: z.array(id).min(1).optional().describe('Only these users.'),
		segmentFilter: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('Only users in all of these segments, by id.'),
		subscriptionGroupFilter: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('Only users subscribed to these groups, by id.'),
		userPropertyFilter: z
			.array(z.strictObject({ id: id, values: z.array(z.string()).min(1) }))
			.min(1)
			.optional()
			.describe('Only users with one of these values.'),
	}),
	'users.listSubscriptions': z.strictObject({
		userId: id.describe('Id of the user.'),
	}),
	'users.delete': z.strictObject({
		userIds: z.array(id).min(1).max(100).describe('Ids of the users.'),
	}),
	'events.list': z.strictObject({
		userId: id.optional().describe('Only events of this user.'),
		event: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Only events with one of these names.'),
		eventType: z
			.enum(['identify', 'track', 'page', 'screen', 'group'])
			.optional(),
		searchTerm: z
			.string()
			.min(1)
			.optional()
			.describe('Part of a user id, event name or message id.'),
		messageId: id.optional().describe('Only the event with this id.'),
		broadcastId: id.optional().describe('Only events of this broadcast.'),
		journeyId: id.optional().describe('Only events of this journey.'),
		startDate: z
			.number()
			.int()
			.min(1000000000000)
			.max(10000000000000)
			.optional()
			.describe('From this time, in milliseconds since 1970.'),
		endDate: z
			.number()
			.int()
			.min(1000000000000)
			.max(10000000000000)
			.optional()
			.describe('Until this time, in milliseconds since 1970.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many, 100 without it.'),
		offset: z.number().int().min(0).optional().describe('How many to skip.'),
	}),
	'events.listTraits': z.strictObject({}),
	'events.listProperties': z.strictObject({}),
	'events.identify': z
		.strictObject({
			userId: id.optional().describe('Your own id of the person.'),
			anonymousId: id
				.optional()
				.describe('Id of a visitor who is not signed in.'),
			messageId: id
				.optional()
				.describe('Your own id for this event. A new one is made without it.'),
			timestamp: z
				.string()
				.optional()
				.describe(
					'When it happened, such as 2026-12-24T09:00:00Z. Now without it.',
				),
			traits: map.optional().describe('Values such as email and firstName.'),
			context: map
				.optional()
				.describe('More about the circumstances, such as the device.'),
		})
		.refine(
			({ userId, anonymousId }) =>
				(userId === undefined) !== (anonymousId === undefined),
			'Give userId or anonymousId',
		),
	'events.track': z
		.strictObject({
			userId: id.optional().describe('Your own id of the person.'),
			anonymousId: id
				.optional()
				.describe('Id of a visitor who is not signed in.'),
			messageId: id
				.optional()
				.describe('Your own id for this event. A new one is made without it.'),
			timestamp: z
				.string()
				.optional()
				.describe(
					'When it happened, such as 2026-12-24T09:00:00Z. Now without it.',
				),
			event: z
				.string()
				.min(1)
				.regex(EVENT)
				.describe(
					'Name of the event. Names of events of Dittofeed itself, such as DFSubscriptionChange, are refused.',
				),
			properties: map.optional().describe('Values of the event.'),
			context: map
				.optional()
				.describe('More about the circumstances, such as the device.'),
		})
		.refine(
			({ userId, anonymousId }) =>
				(userId === undefined) !== (anonymousId === undefined),
			'Give userId or anonymousId',
		),
	'events.group': z
		.strictObject({
			userId: id.optional().describe('Your own id of the person.'),
			anonymousId: id
				.optional()
				.describe('Id of a visitor who is not signed in.'),
			messageId: id
				.optional()
				.describe('Your own id for this event. A new one is made without it.'),
			timestamp: z
				.string()
				.optional()
				.describe(
					'When it happened, such as 2026-12-24T09:00:00Z. Now without it.',
				),
			groupId: id.describe('Your own id of the group.'),
			assigned: z
				.boolean()
				.optional()
				.describe('false takes the user out of the group.'),
			traits: map.optional().describe('Values of the group.'),
			context: map
				.optional()
				.describe('More about the circumstances, such as the device.'),
		})
		.refine(
			({ userId, anonymousId }) =>
				(userId === undefined) !== (anonymousId === undefined),
			'Give userId or anonymousId',
		),
	'events.batch': z.strictObject({
		batch: z.array(batchItem).min(1).max(100).describe('The events.'),
	}),
	'userProperties.list': z.strictObject({}),
	'userProperties.create': z.strictObject({
		name: z.string().min(1),
		definition: userPropertyDefinition.describe(
			'Where the value comes from. For a trait: {"type": "Trait", "path": "plan"}.',
		),
		exampleValue: z
			.string()
			.optional()
			.describe('An example as JSON text, for previews, such as "\\"pro\\"".'),
	}),
	'userProperties.update': z
		.strictObject({
			id: id.describe('Id of the user property, from userProperties.list.'),
			name: z.string().min(1).optional(),
			definition: userPropertyDefinition
				.optional()
				.describe(
					'Takes the place of the old one. For a trait: {"type": "Trait", "path": "plan"}.',
				),
			exampleValue: z.string().optional().describe('An example as JSON text.'),
		})
		.refine(
			({ id: _, ...rest }) => Object.values(rest).some((v) => v !== undefined),
			'Give at least one value to change',
		),
	'userProperties.delete': z.strictObject({
		id: id.describe('Id of the user property, from userProperties.list.'),
	}),
	'userProperties.setStatus': z.strictObject({
		id: id.describe('Id of the user property, from userProperties.list.'),
		status: z.enum(['Running', 'Paused']),
	}),
	'segments.list': z.strictObject({
		ids: z.array(id).min(1).optional().describe('Only these.'),
		resourceType: z
			.enum(['Declarative', 'Internal'])
			.optional()
			.describe('Internal ones are made by Dittofeed itself.'),
	}),
	'segments.create': z.strictObject({
		name: z.string().min(1),
		definition: segmentDefinition.describe(
			'Who is in it. entryNode is the condition, and nodes has the conditions that And and Or name in children. For users on the plan pro: {"entryNode": {"type": "Trait", "id": "1", "path": "plan", "operator": {"type": "Equals", "value": "pro"}}, "nodes": []}. A list you fill yourself has {"type": "Manual", "id": "1", "version": 1} as its entryNode.',
		),
	}),
	'segments.update': z
		.strictObject({
			id: id.describe('Id of the segment, from segments.list.'),
			name: z.string().min(1).optional(),
			definition: segmentDefinition
				.optional()
				.describe(
					'Takes the place of the old one. entryNode is the condition, and nodes has the conditions that And and Or name in children. For users on the plan pro: {"entryNode": {"type": "Trait", "id": "1", "path": "plan", "operator": {"type": "Equals", "value": "pro"}}, "nodes": []}. A list you fill yourself has {"type": "Manual", "id": "1", "version": 1} as its entryNode.',
				),
		})
		.refine(
			({ id: _, ...rest }) => Object.values(rest).some((v) => v !== undefined),
			'Give at least one value to change',
		),
	'segments.setStatus': z.strictObject({
		id: id.describe('Id of the segment, from segments.list.'),
		status: z.enum(['Running', 'Paused']),
	}),
	'segments.addUsers': z.strictObject({
		segmentId: id.describe('Id of a Manual segment, from segments.list.'),
		userIds: z.array(id).min(1).max(1000).describe('Ids of the users.'),
		sync: z
			.boolean()
			.optional()
			.describe(
				'Answer only once it is done. Without it the answer comes at once, and users.count with segmentFilter shows when it is.',
			),
	}),
	'segments.replaceUsers': z.strictObject({
		segmentId: id.describe('Id of a Manual segment, from segments.list.'),
		userIds: z
			.array(id)
			.min(1)
			.max(1000)
			.describe('Ids of all users it should have.'),
		sync: z
			.boolean()
			.optional()
			.describe(
				'Answer only once it is done. Without it the answer comes at once, and users.count with segmentFilter shows when it is.',
			),
	}),
	'segments.importUsers': z.strictObject({
		segmentId: id.describe('Id of a Manual segment, from segments.list.'),
		file: FileInputSchema.describe('The CSV file.'),
		keep: z
			.boolean()
			.describe(
				'true keeps the users who are in it. false takes everyone out who is not in the file.',
			),
	}),
	'segments.clear': z.strictObject({
		segmentId: id.describe('Id of a Manual segment, from segments.list.'),
	}),
	'segments.getManualStatus': z.strictObject({
		segmentId: id.describe('Id of a Manual segment, from segments.list.'),
	}),
	'segments.export': z.strictObject({}),
	'segments.delete': z.strictObject({
		id: id.describe('Id of the segment, from segments.list.'),
	}),
	'journeys.list': z.strictObject({
		ids: z.array(id).min(1).optional().describe('Only these.'),
		resourceType: z
			.enum(['Declarative', 'Internal'])
			.optional()
			.describe('Internal ones are made by Dittofeed itself.'),
		getPartial: z.boolean().optional().describe('Leave out the steps.'),
	}),
	'journeys.create': z.strictObject({
		name: z.string().min(1),
		definition: journeyDefinition.describe(
			'The steps. entryNode starts it with a segment (EntryNode) or an event (EventEntryNode). child names the id of the next node, and ExitNode ends it.',
		),
		canRunMultiple: z
			.boolean()
			.optional()
			.describe('Whether one user can be in it more than once at a time.'),
	}),
	'journeys.update': z
		.strictObject({
			id: id.describe('Id of the journey, from journeys.list.'),
			name: z.string().min(1).optional(),
			definition: journeyDefinition
				.optional()
				.describe(
					'Takes the place of all old steps. entryNode starts it with a segment (EntryNode) or an event (EventEntryNode). child names the id of the next node, and ExitNode ends it.',
				),
			canRunMultiple: z
				.boolean()
				.optional()
				.describe('Whether one user can be in it more than once at a time.'),
			ignoreSubscriptions: z
				.boolean()
				.optional()
				.describe(
					'Has to be true when definition has a message step without subscriptionGroupId while the journey runs, also one that was there before, as they also write to people who unsubscribed.',
				),
		})
		.refine(
			({ id: _, ...rest }) => Object.values(rest).some((v) => v !== undefined),
			'Give at least one value to change',
		),
	'journeys.setStatus': z.strictObject({
		id: id.describe('Id of the journey, from journeys.list.'),
		status: z.enum(['Running', 'Paused']),
		ignoreSubscriptions: z
			.boolean()
			.optional()
			.describe(
				'Has to be true to start a journey with steps without subscriptionGroupId, which also write to people who unsubscribed.',
			),
	}),
	'journeys.delete': z.strictObject({
		id: id.describe('Id of the journey, from journeys.list.'),
	}),
	'journeys.getStats': z.strictObject({
		journeyIds: z.array(id).min(1).optional().describe('Only these journeys.'),
	}),
	'templates.list': z.strictObject({
		ids: z.array(id).min(1).optional().describe('Only these.'),
		resourceType: z
			.enum(['Declarative', 'Internal'])
			.optional()
			.describe('Internal ones are made by Dittofeed itself.'),
	}),
	'templates.create': z.strictObject({
		name: z.string().min(1),
		definition: templateDefinition.describe(
			'The message. For an email: {"type": "Email", "from": "team@example.org", "subject": "Hi {{ user.firstName }}", "body": " ... "}. The body of a Webhook template is JSON text with config and secret. Refer to keys as {{ secrets.name }} there, as others can read the template.',
		),
	}),
	'templates.update': z
		.strictObject({
			id: id.describe('Id of the template, from templates.list.'),
			name: z.string().min(1).optional(),
			definition: templateDefinition
				.optional()
				.describe(
					'Takes the place of the old one. For an email: {"type": "Email", "from": "team@example.org", "subject": "Hi {{ user.firstName }}", "body": " ... "}. The body of a Webhook template is JSON text with config and secret. Refer to keys as {{ secrets.name }} there, as others can read the template.',
				),
			draft: templateDefinition
				.nullable()
				.optional()
				.describe('A change to try first. null drops the draft.'),
		})
		.refine(
			({ id: _, ...rest }) => Object.values(rest).some((v) => v !== undefined),
			'Give at least one value to change',
		),
	'templates.delete': z.strictObject({
		id: id.describe('Id of the template, from templates.list.'),
		type: z
			.enum(['Email', 'MobilePush', 'Sms', 'Webhook'])
			.describe('Channel of the template.'),
	}),
	'templates.render': z.strictObject({
		channel: z.enum(['Email', 'MobilePush', 'Sms', 'Webhook']),
		contents: z
			.record(
				z.string(),
				z.strictObject({
					type: z.enum(['PlainText', 'Mjml']),
					value: z.string(),
				}),
			)
			.describe('The texts, each under a name of your choice.'),
		userProperties: map.describe('Values of the user, such as firstName.'),
		subscriptionGroupId: id
			.optional()
			.describe('For the unsubscribe link, from subscriptionGroups.list.'),
	}),
	'templates.sendTest': z.strictObject({
		templateId: id.describe('Id of the template, from templates.list.'),
		channel: z.enum(['Email', 'MobilePush', 'Sms', 'Webhook']),
		userProperties: map.describe(
			'Values of the user. Needs the address: email, phone or deviceToken.',
		),
		provider: z
			.enum([
				'SendGrid',
				'AmazonSes',
				'Resend',
				'PostMark',
				'Smtp',
				'Test',
				'MailChimp',
				'Gmail',
				'Twilio',
				'SignalWire',
			])
			.optional()
			.describe(
				'The provider to send with, in place of the default one. Test sends nothing.',
			),
	}),
	'templates.send': z
		.strictObject({
			templateId: id.describe('Id of the template, from templates.list.'),
			channel: z.enum(['Email', 'Sms', 'Webhook']),
			subscriptionGroupId: id
				.optional()
				.describe(
					'Group that decides who may get it, from subscriptionGroups.list.',
				),
			ignoreSubscriptions: z
				.boolean()
				.optional()
				.describe('Has to be true to send without subscriptionGroupId.'),
			users: z
				.array(
					z.strictObject({
						id: id,
						properties: map.optional(),
						messageId: id.optional(),
						context: map.optional(),
					}),
				)
				.min(1)
				.max(100)
				.describe('Who gets it.'),
			context: map.optional().describe('Kept with each message.'),
			provider: z
				.enum([
					'SendGrid',
					'AmazonSes',
					'Resend',
					'PostMark',
					'Smtp',
					'Test',
					'MailChimp',
					'Gmail',
					'Twilio',
					'SignalWire',
				])
				.optional()
				.describe(
					'The provider to send with, in place of the default one. Test sends nothing.',
				),
		})
		.refine(
			(v) =>
				Boolean(v.subscriptionGroupId) !== (v.ignoreSubscriptions === true),
			'Give subscriptionGroupId, or set ignoreSubscriptions to true',
		),
	'subscriptionGroups.list': z.strictObject({}),
	'subscriptionGroups.create': z.strictObject({
		name: z.string().min(1),
		type: z
			.enum(['OptIn', 'OptOut'])
			.describe(
				'OptIn: only who subscribed gets messages. OptOut: everyone who did not unsubscribe.',
			),
		channel: z.enum(['Email', 'MobilePush', 'Sms', 'Webhook']),
	}),
	'subscriptionGroups.update': z
		.strictObject({
			id: id.describe(
				'Id of the subscription group, from subscriptionGroups.list.',
			),
			name: z.string().min(1).optional(),
			type: z
				.enum(['OptIn', 'OptOut'])
				.optional()
				.describe(
					'OptIn: only who subscribed gets messages. OptOut: everyone who did not unsubscribe.',
				),
		})
		.refine(
			({ id: _, ...rest }) => Object.values(rest).some((v) => v !== undefined),
			'Give at least one value to change',
		),
	'subscriptionGroups.delete': z.strictObject({
		id: id.describe(
			'Id of the subscription group, from subscriptionGroups.list.',
		),
	}),
	'subscriptionGroups.setSubscriptions': z.strictObject({
		userUpdates: z
			.array(
				z.strictObject({
					userId: id,
					changes: z.record(z.string(), z.boolean()),
				}),
			)
			.min(1)
			.max(100),
	}),
	'subscriptionGroups.importUsers': z.strictObject({
		subscriptionGroupId: id.describe(
			'Id of the group, from subscriptionGroups.list.',
		),
		file: FileInputSchema.describe('The CSV file.'),
	}),
	'broadcasts.list': z.strictObject({
		ids: z.array(id).min(1).optional().describe('Only these.'),
	}),
	'broadcasts.create': z.strictObject({
		name: z.string().min(1),
		segmentId: id.optional().describe('Who gets it, from segments.list.'),
		messageTemplateId: id
			.optional()
			.describe('What they get, from templates.list.'),
		subscriptionGroupId: id.describe(
			'Only people subscribed to this group get it, from subscriptionGroups.list.',
		),
		config: broadcastConfig
			.optional()
			.describe(
				'How it is sent. For an email: {"type": "V2", "message": {"type": "Email"}}. rateLimit is messages a second, above 0. scheduledAt needs defaultTimezone, such as Europe/Paris.',
			),
		scheduledAt: z
			.string()
			.regex(/^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}(:\d{2})?$/)
			.optional()
			.describe(
				'Local time in defaultTimezone to send it at once it is started, such as 2099-01-15T09:00:00. A time that has passed is refused at the start.',
			),
	}),
	'broadcasts.update': z
		.strictObject({
			id: id.describe('Id of the broadcast, from broadcasts.list.'),
			name: z.string().min(1).optional(),
			segmentId: id
				.nullable()
				.optional()
				.describe('Who gets it, from segments.list.'),
			messageTemplateId: id
				.nullable()
				.optional()
				.describe('What they get, from templates.list.'),
			subscriptionGroupId: id
				.nullable()
				.optional()
				.describe(
					'Only people subscribed to this group get it, from subscriptionGroups.list.',
				),
			config: broadcastConfig
				.optional()
				.describe(
					'How it is sent. For an email: {"type": "V2", "message": {"type": "Email"}}. rateLimit is messages a second, above 0. scheduledAt needs defaultTimezone, such as Europe/Paris.',
				),
			scheduledAt: z
				.string()
				.regex(/^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}(:\d{2})?$/)
				.nullable()
				.optional()
				.describe(
					'Local time in defaultTimezone to send it at once it is started, such as 2099-01-15T09:00:00. A time that has passed is refused at the start.',
				),
		})
		.refine(
			({ id: _, ...rest }) => Object.values(rest).some((v) => v !== undefined),
			'Give at least one value to change',
		),
	'broadcasts.start': z.strictObject({
		broadcastId: id.describe('Id of the broadcast, from broadcasts.list.'),
		everyone: z
			.boolean()
			.optional()
			.describe(
				'Has to be true to send a broadcast without a segment, which goes to everyone in the subscription group.',
			),
	}),
	'broadcasts.pause': z.strictObject({
		broadcastId: id.describe('Id of the broadcast, from broadcasts.list.'),
	}),
	'broadcasts.resume': z.strictObject({
		broadcastId: id.describe('Id of the broadcast, from broadcasts.list.'),
		everyone: z
			.boolean()
			.optional()
			.describe(
				'Has to be true when the broadcast has no segment, as the rest then goes to everyone in the subscription group.',
			),
	}),
	'broadcasts.cancel': z.strictObject({
		broadcastId: id.describe('Id of the broadcast, from broadcasts.list.'),
	}),
	'broadcasts.archive': z.strictObject({
		broadcastId: id.describe('Id of the broadcast, from broadcasts.list.'),
		archived: z.boolean(),
	}),
	'broadcasts.recomputeSegment': z.strictObject({
		broadcastId: id.describe('Id of the broadcast, from broadcasts.list.'),
	}),
	'broadcasts.execute': z
		.strictObject({
			broadcastName: z.string().min(1),
			segmentDefinition: segmentDefinition.describe(
				'Who gets it. entryNode is the condition, and nodes has the conditions that And and Or name in children. For users on the plan pro: {"entryNode": {"type": "Trait", "id": "1", "path": "plan", "operator": {"type": "Equals", "value": "pro"}}, "nodes": []}. A list you fill yourself has {"type": "Manual", "id": "1", "version": 1} as its entryNode.',
			),
			messageTemplateDefinition: emailDefinition.describe(
				'What they get. For example: {"type": "Email", "from": "team@example.org", "subject": "Hi {{ user.firstName }}", "body": " ... "}.',
			),
			subscriptionGroupId: id.describe(
				'Only people subscribed to this group get it, from subscriptionGroups.list.',
			),
			everyone: z
				.boolean()
				.optional()
				.describe('Has to be true for a segment of the type Everyone.'),
		})
		.refine(
			(v) =>
				(v.segmentDefinition.entryNode.type === 'Everyone') ===
				(v.everyone === true),
			'Set everyone to true for a segment of the type Everyone, and only for that',
		),
	'deliveries.list': z.strictObject({
		userId: z
			.array(id)
			.min(1)
			.optional()
			.describe('Only messages to these users.'),
		channels: z
			.array(z.enum(['Email', 'MobilePush', 'Sms', 'Webhook']))
			.min(1)
			.optional(),
		statuses: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe(
				'Such as DFInternalMessageSent, DFEmailDelivered, DFEmailOpened, DFEmailClicked, DFEmailBounced, DFSmsFailed or DFMessageFailure.',
			),
		to: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('Only to these addresses.'),
		from: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('Only from these addresses.'),
		journeyId: id.optional(),
		broadcastId: id.optional(),
		templateIds: z.array(id).min(1).optional(),
		groupId: z
			.array(id)
			.min(1)
			.optional()
			.describe('Only to users in these groups.'),
		startDate: z.string().optional().describe('From this time.'),
		endDate: z.string().optional().describe('Until this time.'),
		sortBy: z
			.enum(['from', 'to', 'status', 'sentAt'])
			.optional()
			.describe('sentAt without it.'),
		sortDirection: z
			.enum(['Asc', 'Desc'])
			.optional()
			.describe('Desc without it.'),
		triggeringProperties: z
			.array(
				z.strictObject({
					key: z.string().min(1),
					value: z.union([z.string(), z.number()]),
				}),
			)
			.min(1)
			.optional()
			.describe('Only messages started by an event with these properties.'),
		contextValues: z
			.array(
				z.strictObject({
					key: z.string().min(1),
					value: z.union([z.string(), z.number()]),
				}),
			)
			.min(1)
			.optional()
			.describe(
				'Only messages with these context values. Together with triggeringProperties, one of the two is enough.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many, 20 without it.'),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('cursor or previousCursor of the last reply.'),
	}),
	'deliveries.count': z.strictObject({
		userId: z
			.array(id)
			.min(1)
			.optional()
			.describe('Only messages to these users.'),
		channels: z
			.array(z.enum(['Email', 'MobilePush', 'Sms', 'Webhook']))
			.min(1)
			.optional(),
		statuses: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe(
				'Such as DFInternalMessageSent, DFEmailDelivered, DFEmailOpened, DFEmailClicked, DFEmailBounced, DFSmsFailed or DFMessageFailure.',
			),
		to: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('Only to these addresses.'),
		from: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('Only from these addresses.'),
		journeyId: id.optional(),
		broadcastId: id.optional(),
		templateIds: z.array(id).min(1).optional(),
		groupId: z
			.array(id)
			.min(1)
			.optional()
			.describe('Only to users in these groups.'),
		startDate: z.string().optional().describe('From this time.'),
		endDate: z.string().optional().describe('Until this time.'),
		triggeringProperties: z
			.array(
				z.strictObject({
					key: z.string().min(1),
					value: z.union([z.string(), z.number()]),
				}),
			)
			.min(1)
			.optional()
			.describe('Only messages started by an event with these properties.'),
		contextValues: z
			.array(
				z.strictObject({
					key: z.string().min(1),
					value: z.union([z.string(), z.number()]),
				}),
			)
			.min(1)
			.optional()
			.describe(
				'Only messages with these context values. Together with triggeringProperties, one of the two is enough.',
			),
	}),
	'deliveries.export': z.strictObject({
		userId: z
			.array(id)
			.min(1)
			.optional()
			.describe('Only messages to these users.'),
		channels: z
			.array(z.enum(['Email', 'MobilePush', 'Sms']))
			.min(1)
			.optional()
			.describe('All three without it.'),
		statuses: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe(
				'Such as DFInternalMessageSent, DFEmailDelivered, DFEmailOpened, DFEmailClicked, DFEmailBounced, DFSmsFailed or DFMessageFailure.',
			),
		to: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('Only to these addresses.'),
		from: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('Only from these addresses.'),
		journeyId: id.optional(),
		broadcastId: id.optional(),
		templateIds: z.array(id).min(1).optional(),
		groupId: z
			.array(id)
			.min(1)
			.optional()
			.describe('Only to users in these groups.'),
		startDate: z.string().optional().describe('From this time.'),
		endDate: z.string().optional().describe('Until this time.'),
		sortBy: z
			.enum(['from', 'to', 'status', 'sentAt'])
			.optional()
			.describe('sentAt without it.'),
		sortDirection: z
			.enum(['Asc', 'Desc'])
			.optional()
			.describe('Desc without it.'),
		triggeringProperties: z
			.array(
				z.strictObject({
					key: z.string().min(1),
					value: z.union([z.string(), z.number()]),
				}),
			)
			.min(1)
			.optional()
			.describe('Only messages started by an event with these properties.'),
		contextValues: z
			.array(
				z.strictObject({
					key: z.string().min(1),
					value: z.union([z.string(), z.number()]),
				}),
			)
			.min(1)
			.optional()
			.describe(
				'Only messages with these context values. Together with triggeringProperties, one of the two is enough.',
			),
	}),
	'groups.listUsers': z.strictObject({
		groupId: id.describe('Your own id of the group.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many, 100 without it.'),
		offset: z.number().int().min(0).optional().describe('How many to skip.'),
	}),
	'groups.listByUser': z.strictObject({
		userId: id.describe('Id of the user.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many, 100 without it.'),
		offset: z.number().int().min(0).optional().describe('How many to skip.'),
	}),
	'computedProperties.listPeriods': z.strictObject({
		step: z
			.enum(['ComputeState', 'ComputeAssignments', 'ProcessAssignments'])
			.describe('ProcessAssignments is the last step.'),
	}),
	'computedProperties.recompute': z.strictObject({}),
	'analysis.getChart': z.strictObject({
		startDate: z.string().describe('From this time.'),
		endDate: z.string().describe('Until this time.'),
		granularity: z
			.enum([
				'auto',
				'30second',
				'1minute',
				'5minutes',
				'10minutes',
				'30minutes',
				'1hour',
				'6hours',
				'12hours',
				'1day',
				'7days',
				'30days',
			])
			.optional()
			.describe('auto without it.'),
		groupBy: z
			.enum([
				'journey',
				'broadcast',
				'messageTemplate',
				'channel',
				'provider',
				'messageState',
			])
			.optional(),
		filters: z
			.strictObject({
				journeyIds: z.array(id).min(1).optional(),
				broadcastIds: z.array(id).min(1).optional(),
				templateIds: z.array(id).min(1).optional(),
				userIds: z.array(id).min(1).optional(),
				providers: z.array(z.string().min(1)).min(1).optional(),
				messageStates: z.array(z.string().min(1)).min(1).optional(),
				channels: z
					.array(z.enum(['Email', 'MobilePush', 'Sms', 'Webhook']))
					.min(1)
					.optional(),
			})
			.optional()
			.describe('Only messages that match all of these.'),
	}),
	'analysis.getSummary': z.strictObject({
		startDate: z.string().describe('From this time.'),
		endDate: z.string().describe('Until this time.'),
		filters: z
			.strictObject({
				journeyIds: z.array(id).min(1).optional(),
				broadcastIds: z.array(id).min(1).optional(),
				templateIds: z.array(id).min(1).optional(),
				userIds: z.array(id).min(1).optional(),
				providers: z.array(z.string().min(1)).min(1).optional(),
				messageStates: z.array(z.string().min(1)).min(1).optional(),
				channel: z.enum(['Email', 'MobilePush', 'Sms', 'Webhook']).optional(),
			})
			.optional()
			.describe('Only messages that match all of these.'),
	}),
	'analysis.getJourneyStats': z.strictObject({
		journeyId: id.describe('Id of the journey, from journeys.list.'),
		startDate: z.string().describe('From this time.'),
		endDate: z.string().describe('Until this time.'),
	}),
	'writeKeys.list': z.strictObject({}),
	'writeKeys.create': z.strictObject({ writeKeyName: z.string().min(1) }),
	'writeKeys.delete': z.strictObject({
		writeKeyName: z.string().min(1).describe('Name from writeKeys.list.'),
	}),
	'settings.setDefaultEmailProvider': z.strictObject({
		emailProvider: z.enum([
			'SendGrid',
			'AmazonSes',
			'Resend',
			'PostMark',
			'Smtp',
			'Test',
			'MailChimp',
		]),
		fromAddress: z
			.string()
			.nullable()
			.describe('Address new templates start with. null for none.'),
	}),
};

export const dittofeedEndpointOutputSchemas = {
	'users.list': z.looseObject({
		users: z.array(
			z.looseObject({
				id: id.nullish(),
				properties: z
					.record(
						z.string(),
						z.looseObject({ name: text.nullish(), value: open.nullish() }),
					)
					.nullish(),
				segments: z
					.array(z.looseObject({ id: id.nullish(), name: text.nullish() }))
					.nullish(),
				subscriptions: z
					.array(
						z.looseObject({
							id: id.nullish(),
							name: text.nullish(),
							subscribed: flag.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		nextCursor: text.nullish(),
		previousCursor: text.nullish(),
		userCount: count.nullish(),
	}),
	'users.count': z.looseObject({ userCount: count }),
	'users.listSubscriptions': z.looseObject({
		workspaceId: id.nullish(),
		userId: id.nullish(),
		subscriptionGroups: z.array(
			z.looseObject({
				id: id.nullish(),
				name: text.nullish(),
				isSubscribed: flag.nullish(),
				channel: text.nullish(),
			}),
		),
	}),
	'users.delete': z.null(),
	'events.list': z.looseObject({
		events: z.array(
			z.looseObject({
				messageId: id.nullish(),
				eventType: text.nullish(),
				event: text.nullish(),
				userId: text.nullish(),
				anonymousId: text.nullish(),
				processingTime: text.nullish(),
				eventTime: text.nullish(),
				traits: text.nullish(),
			}),
		),
		count: count,
	}),
	'events.listTraits': z.looseObject({ traits: z.array(text) }),
	'events.listProperties': z.looseObject({
		properties: z.record(z.string(), z.array(text)),
	}),
	'events.identify': z.null(),
	'events.track': z.null(),
	'events.group': z.null(),
	'events.batch': z.null(),
	'userProperties.list': z.looseObject({
		userProperties: z.array(userPropertyReply),
	}),
	'userProperties.create': z.looseObject({
		id: id,
		workspaceId: id.nullish(),
		name: text.nullish(),
		exampleValue: text.nullish(),
		lastRecomputed: count.nullish(),
		status: text.nullish(),
		definitionUpdatedAt: count.nullish(),
		createdAt: count.nullish(),
		updatedAt: count.nullish(),
		definition: map.nullish(),
	}),
	'userProperties.update': z.looseObject({
		id: id,
		workspaceId: id.nullish(),
		name: text.nullish(),
		exampleValue: text.nullish(),
		lastRecomputed: count.nullish(),
		status: text.nullish(),
		definitionUpdatedAt: count.nullish(),
		createdAt: count.nullish(),
		updatedAt: count.nullish(),
		definition: map.nullish(),
	}),
	'userProperties.delete': z.null(),
	'userProperties.setStatus': z.looseObject({
		id: id,
		workspaceId: id.nullish(),
		name: text.nullish(),
		exampleValue: text.nullish(),
		lastRecomputed: count.nullish(),
		status: text.nullish(),
		definitionUpdatedAt: count.nullish(),
		createdAt: count.nullish(),
		updatedAt: count.nullish(),
		definition: map.nullish(),
	}),
	'segments.list': z.looseObject({ segments: z.array(segmentReply) }),
	'segments.create': z.looseObject({
		id: id,
		workspaceId: id.nullish(),
		name: text.nullish(),
		subscriptionGroupId: id.nullish(),
		lastRecomputed: count.nullish(),
		resourceType: text.nullish(),
		status: text.nullish(),
		definitionUpdatedAt: count.nullish(),
		createdAt: count.nullish(),
		updatedAt: count.nullish(),
		definition: map.nullish(),
	}),
	'segments.update': z.looseObject({
		id: id,
		workspaceId: id.nullish(),
		name: text.nullish(),
		subscriptionGroupId: id.nullish(),
		lastRecomputed: count.nullish(),
		resourceType: text.nullish(),
		status: text.nullish(),
		definitionUpdatedAt: count.nullish(),
		createdAt: count.nullish(),
		updatedAt: count.nullish(),
		definition: map.nullish(),
	}),
	'segments.setStatus': z.looseObject({
		id: id,
		workspaceId: id.nullish(),
		name: text.nullish(),
		subscriptionGroupId: id.nullish(),
		lastRecomputed: count.nullish(),
		resourceType: text.nullish(),
		status: text.nullish(),
		definitionUpdatedAt: count.nullish(),
		createdAt: count.nullish(),
		updatedAt: count.nullish(),
		definition: map.nullish(),
	}),
	'segments.addUsers': z.null(),
	'segments.replaceUsers': z.null(),
	'segments.importUsers': z.null(),
	'segments.clear': z.null(),
	'segments.getManualStatus': z.looseObject({
		lastComputedAt: text.nullable(),
	}),
	'segments.export': FileOutputSchema,
	'segments.delete': z.null(),
	'journeys.list': z.looseObject({ journeys: z.array(journeyReply) }),
	'journeys.create': z.looseObject({
		id: id,
		workspaceId: id.nullish(),
		name: text.nullish(),
		status: text.nullish(),
		canRunMultiple: flag.nullish(),
		createdAt: count.nullish(),
		updatedAt: count.nullish(),
		definition: map.nullish(),
		draft: map.nullish(),
	}),
	'journeys.update': z.looseObject({
		id: id,
		workspaceId: id.nullish(),
		name: text.nullish(),
		status: text.nullish(),
		canRunMultiple: flag.nullish(),
		createdAt: count.nullish(),
		updatedAt: count.nullish(),
		definition: map.nullish(),
		draft: map.nullish(),
	}),
	'journeys.setStatus': z.looseObject({
		id: id,
		workspaceId: id.nullish(),
		name: text.nullish(),
		status: text.nullish(),
		canRunMultiple: flag.nullish(),
		createdAt: count.nullish(),
		updatedAt: count.nullish(),
		definition: map.nullish(),
		draft: map.nullish(),
	}),
	'journeys.delete': z.null(),
	'journeys.getStats': z.array(
		z.looseObject({
			journeyId: id.nullish(),
			workspaceId: id.nullish(),
			nodeStats: map.nullish(),
		}),
	),
	'templates.list': z.looseObject({ templates: z.array(templateReply) }),
	'templates.create': z.looseObject({
		id: id,
		workspaceId: id.nullish(),
		name: text.nullish(),
		type: text.nullish(),
		createdAt: count.nullish(),
		updatedAt: count.nullish(),
		definition: map.nullish(),
		draft: map.nullish(),
	}),
	'templates.update': z.looseObject({
		id: id,
		workspaceId: id.nullish(),
		name: text.nullish(),
		type: text.nullish(),
		createdAt: count.nullish(),
		updatedAt: count.nullish(),
		definition: map.nullish(),
		draft: map.nullish(),
	}),
	'templates.delete': z.null(),
	'templates.render': z.looseObject({
		contents: z.record(
			z.string(),
			z.looseObject({
				type: text.nullish(),
				value: text.nullish(),
				err: text.nullish(),
			}),
		),
	}),
	'templates.sendTest': z.looseObject({
		type: text,
		value: map.nullish(),
		err: z
			.looseObject({
				suggestions: z.array(text).nullish(),
				responseData: text.nullish(),
			})
			.nullish(),
	}),
	'templates.send': z.looseObject({
		results: z.array(
			z.looseObject({
				userId: id.nullish(),
				type: text.nullish(),
				messageId: id.nullish(),
				reason: text.nullish(),
				error: map.nullish(),
			}),
		),
	}),
	'subscriptionGroups.list': z.array(subscriptionGroupReply),
	'subscriptionGroups.create': z.looseObject({
		id: id,
		workspaceId: id.nullish(),
		name: text.nullish(),
		channel: text.nullish(),
		type: text.nullish(),
		segmentId: id.nullish(),
		unsubscribedSegmentId: id.nullish(),
		createdAt: count.nullish(),
		updatedAt: count.nullish(),
	}),
	'subscriptionGroups.update': z.looseObject({
		id: id,
		workspaceId: id.nullish(),
		name: text.nullish(),
		channel: text.nullish(),
		type: text.nullish(),
		segmentId: id.nullish(),
		unsubscribedSegmentId: id.nullish(),
		createdAt: count.nullish(),
		updatedAt: count.nullish(),
	}),
	'subscriptionGroups.delete': z.null(),
	'subscriptionGroups.setSubscriptions': z.null(),
	'subscriptionGroups.importUsers': z.null(),
	'broadcasts.list': z.array(broadcastReply),
	'broadcasts.create': z.looseObject({
		id: id,
		workspaceId: id.nullish(),
		name: text.nullish(),
		status: text.nullish(),
		version: text.nullish(),
		segmentId: id.nullish(),
		messageTemplateId: id.nullish(),
		subscriptionGroupId: id.nullish(),
		journeyId: id.nullish(),
		scheduledAt: text.nullish(),
		archived: flag.nullish(),
		triggeredAt: count.nullish(),
		createdAt: count.nullish(),
		updatedAt: count.nullish(),
		config: map.nullish(),
	}),
	'broadcasts.update': z.looseObject({
		id: id,
		workspaceId: id.nullish(),
		name: text.nullish(),
		status: text.nullish(),
		version: text.nullish(),
		segmentId: id.nullish(),
		messageTemplateId: id.nullish(),
		subscriptionGroupId: id.nullish(),
		journeyId: id.nullish(),
		scheduledAt: text.nullish(),
		archived: flag.nullish(),
		triggeredAt: count.nullish(),
		createdAt: count.nullish(),
		updatedAt: count.nullish(),
		config: map.nullish(),
	}),
	'broadcasts.start': z.looseObject({ message: text }),
	'broadcasts.pause': z.looseObject({ message: text }),
	'broadcasts.resume': z.looseObject({ message: text }),
	'broadcasts.cancel': z.looseObject({ message: text }),
	'broadcasts.archive': z.looseObject({ message: text }),
	'broadcasts.recomputeSegment': z.null(),
	'broadcasts.execute': z.looseObject({
		broadcastId: id,
		broadcastName: text.nullish(),
	}),
	'deliveries.list': z.looseObject({
		workspaceId: id.nullish(),
		items: z.array(
			z.looseObject({
				status: text.nullish(),
				variant: map.nullish(),
				sentAt: text.nullish(),
				updatedAt: text.nullish(),
				journeyId: text.nullish(),
				broadcastId: text.nullish(),
				userId: text.nullish(),
				isAnonymous: flag.nullish(),
				originMessageId: text.nullish(),
				triggeringMessageId: text.nullish(),
				templateId: text.nullish(),
			}),
		),
		cursor: text.nullish(),
		previousCursor: text.nullish(),
	}),
	'deliveries.count': z.looseObject({ count: count }),
	'deliveries.export': FileOutputSchema,
	'groups.listUsers': z.looseObject({ users: z.array(text) }),
	'groups.listByUser': z.looseObject({ groups: z.array(text) }),
	'computedProperties.listPeriods': z.looseObject({
		periods: z.array(
			z.looseObject({
				id: id.nullish(),
				workspaceId: id.nullish(),
				type: text.nullish(),
				lastRecomputed: text.nullish(),
			}),
		),
	}),
	'computedProperties.recompute': z.null(),
	'analysis.getChart': z.looseObject({
		data: z.array(
			z.looseObject({
				timestamp: text.nullish(),
				count: count.nullish(),
				groupKey: text.nullish(),
				groupLabel: text.nullish(),
			}),
		),
		granularity: text.nullish(),
	}),
	'analysis.getSummary': z.looseObject({
		summary: z.looseObject({
			deliveries: count.nullish(),
			sent: count.nullish(),
			opens: count.nullish(),
			clicks: count.nullish(),
			bounces: count.nullish(),
		}),
	}),
	'analysis.getJourneyStats': z.looseObject({
		nodeStats: z.record(z.string(), map),
	}),
	'writeKeys.list': z.array(
		z.looseObject({
			writeKeyName: text.nullish(),
			secretId: id.nullish(),
			workspaceId: id.nullish(),
		}),
	),
	'writeKeys.create': z.null(),
	'writeKeys.delete': z.null(),
	'settings.setDefaultEmailProvider': z.null(),
};
