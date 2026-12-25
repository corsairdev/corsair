import { z } from 'zod';

// The parts Dittofeed builds segments, journeys and messages from, as its own
// types have them: packages/isomorphic-lib/src/types.ts in
// https://github.com/dittofeed/dittofeed

const id = z.string().min(1);
const value = z.union([z.string(), z.number()]);
const compare = [
	z.strictObject({ type: z.literal('Equals'), value }),
	z.strictObject({ type: z.literal('NotEquals'), value }),
	z.strictObject({ type: z.literal('Exists') }),
	z.strictObject({
		type: z.literal('GreaterThanOrEqual'),
		value: z.number(),
	}),
	z.strictObject({ type: z.literal('LessThan'), value: z.number() }),
] as const;
const operator = z.discriminatedUnion('type', [
	...compare,
	z.strictObject({ type: z.literal('NotExists') }),
	z.strictObject({ type: z.literal('Within'), windowSeconds: z.number() }),
	z.strictObject({
		type: z.literal('AbsoluteTimestamp'),
		absoluteTimestamp: z.string(),
		direction: z.enum(['after', 'before']),
	}),
	z.strictObject({
		type: z.literal('HasBeen'),
		comparator: z.enum(['GTE', 'LT']),
		value,
		windowSeconds: z.number(),
	}),
]);
const property = z.strictObject({ path: z.string(), operator });
const times = {
	times: z.number().int().min(0).optional(),
	timesOperator: z.enum(['=', '>=', '<']).optional(),
};
const MESSAGE_EVENTS = [
	'DFInternalMessageSent',
	'DFEmailDropped',
	'DFEmailDelivered',
	'DFEmailOpened',
	'DFEmailClicked',
	'DFEmailBounced',
	'DFEmailMarkedSpam',
] as const;

const conditions = [
	z.strictObject({ type: z.literal('Trait'), id, path: z.string(), operator }),
	z.strictObject({ type: z.literal('And'), id, children: z.array(id).min(1) }),
	z.strictObject({ type: z.literal('Or'), id, children: z.array(id).min(1) }),
	z.strictObject({
		type: z.literal('Performed'),
		id,
		event: z.string(),
		...times,
		timeOperator: z
			.enum(['Within', 'AfterAbsolute', 'BeforeAbsolute'])
			.optional(),
		withinSeconds: z.number().optional(),
		absoluteTimestamp: z.string().optional(),
		properties: z.array(property).optional(),
	}),
	z.strictObject({
		type: z.literal('LastPerformed'),
		id,
		event: z.string(),
		whereProperties: z.array(property).optional(),
		hasProperties: z.array(property).optional(),
	}),
	z.strictObject({
		type: z.literal('Email'),
		id,
		event: z.enum(MESSAGE_EVENTS),
		times: z.number().int().min(0).optional(),
		templateId: id,
	}),
	z.strictObject({ type: z.literal('Broadcast'), id }),
	z.strictObject({
		type: z.literal('SubscriptionGroup'),
		id,
		subscriptionGroupId: id,
		subscriptionGroupType: z.enum(['OptIn', 'OptOut']),
	}),
	z.strictObject({
		type: z.literal('RandomBucket'),
		id,
		percent: z.number().min(0).max(1),
	}),
	z.strictObject({
		type: z.literal('Includes'),
		id,
		path: z.string(),
		item: z.string(),
	}),
] as const;

type Node = { id: string; type: string; children?: string[] };
/**
 * Dittofeed drops a condition it cannot find and goes on with the others, so a
 * typo would let more people in.
 */
function whole({ entryNode, nodes }: { entryNode: Node; nodes: Node[] }) {
	const all = [entryNode, ...nodes];
	const known = new Map(all.map((one) => [one.id, one]));
	const parents = new Map(all.map((one) => [one.id, 0]));
	if (known.size !== all.length) return false;
	for (const child of all.flatMap((one) => one.children ?? [])) {
		const count = parents.get(child);
		if (count === undefined) return false;
		parents.set(child, count + 1);
	}
	// A node is taken once all its parents are. Those in a loop, or behind one, never are.
	const free = all.filter((one) => !parents.get(one.id));
	if (free.length !== 1 || free[0] !== entryNode) return false;
	for (const one of free)
		for (const child of one.children ?? []) {
			const left = (parents.get(child) ?? 0) - 1;
			parents.set(child, left);
			const next = known.get(child);
			if (!left && next) free.push(next);
		}
	return free.length === all.length;
}

const conditionsOf = z.strictObject({
	entryNode: z.discriminatedUnion('type', [
		...conditions,
		z.strictObject({
			type: z.literal('Manual'),
			id,
			version: z.number().int(),
		}),
		z.strictObject({ type: z.literal('Everyone'), id }),
		z.strictObject({
			type: z.literal('KeyedPerformed'),
			id,
			event: z.string(),
			key: z.string(),
			...times,
			properties: z
				.array(
					z.strictObject({
						path: z.string(),
						operator: z.discriminatedUnion('type', compare),
					}),
				)
				.optional(),
		}),
	]),
	nodes: z.array(z.discriminatedUnion('type', conditions)),
});
export const segmentDefinition = conditionsOf.refine(
	whole,
	'Each id in children has to be the id of one of nodes, each of nodes has to be in children, no id can come twice, and none can lead back to itself',
);

const matching = z
	.array(
		z.strictObject({
			path: z.string(),
			operator: z.strictObject({
				type: z.literal('Equals'),
				value: z.string(),
			}),
		}),
	)
	.optional();
const sources = [
	z.strictObject({
		type: z.literal('Trait'),
		id: id.optional(),
		path: z.string(),
	}),
	z.strictObject({
		type: z.literal('Performed'),
		id: id.optional(),
		event: z.string(),
		path: z.string(),
		skipReCompute: z.boolean().optional(),
		properties: matching,
	}),
	z.strictObject({
		type: z.literal('KeyedPerformed'),
		id: id.optional(),
		event: z.string(),
		path: z.string(),
		key: z.string(),
		properties: matching,
	}),
	z.strictObject({
		type: z.literal('File'),
		id: id.optional(),
		name: z.string(),
		skipReCompute: z.boolean().optional(),
	}),
] as const;

export const userPropertyDefinition = z.discriminatedUnion('type', [
	...sources,
	z.strictObject({
		type: z.literal('Group'),
		entry: id,
		nodes: z.array(
			z.discriminatedUnion('type', [
				...sources,
				z.strictObject({ type: z.literal('AnyOf'), id, children: z.array(id) }),
			]),
		),
	}),
	z.strictObject({
		type: z.literal('PerformedMany'),
		id: id.optional(),
		or: z.array(z.strictObject({ event: z.string() })).min(1),
	}),
]);

const email = {
	type: z.literal('Email'),
	from: z.string().min(1),
	subject: z.string(),
	replyTo: z.string().optional(),
	cc: z.string().optional(),
	bcc: z.string().optional(),
	name: z.string().optional(),
	headers: z
		.array(z.strictObject({ name: z.string(), value: z.string() }))
		.optional(),
	attachmentUserProperties: z.array(z.string()).optional(),
};

const emails = [
	z.strictObject({
		...email,
		emailContentsType: z.literal('Code').optional(),
		body: z.string(),
	}),
	z.strictObject({
		...email,
		emailContentsType: z.literal('LowCode'),
		// The document of Dittofeed's visual editor, which nests freely.
		body: z.record(z.string(), z.unknown()),
	}),
] as const;
/** Sending in one go is only built for email in Dittofeed. */
export const emailDefinition = z.union(emails);
export const templateDefinition = z.union([
	...emails,
	z.strictObject({ type: z.literal('Sms'), body: z.string() }),
	z.strictObject({
		type: z.literal('MobilePush'),
		title: z.string().optional(),
		body: z.string().optional(),
		imageUrl: z.string().optional(),
		android: z
			.strictObject({
				notification: z.strictObject({ channelId: z.string().optional() }),
			})
			.optional(),
	}),
	z.strictObject({
		type: z.literal('Webhook'),
		identifierKey: z.string().min(1),
		body: z.string(),
	}),
]);

export const EMAIL_PROVIDERS = [
	'SendGrid',
	'AmazonSes',
	'Resend',
	'PostMark',
	'Smtp',
	'Test',
	'MailChimp',
] as const;
const phone = z.strictObject({
	type: z.literal('PhoneNumber'),
	phone: z.string(),
});
const service = z.strictObject({
	type: z.literal('MessageSid'),
	messagingServiceSid: z.string(),
});
const sms = [
	z.strictObject({
		type: z.literal('Sms'),
		providerOverride: z.literal('Twilio'),
		senderOverride: z.discriminatedUnion('type', [service, phone]).nullish(),
	}),
	z.strictObject({
		type: z.literal('Sms'),
		providerOverride: z.literal('SignalWire'),
		senderOverride: phone.nullish(),
	}),
	z.strictObject({
		type: z.literal('Sms'),
		providerOverride: z.literal('Test').nullish(),
		senderOverride: z.null().optional(),
	}),
] as const;
const message = z.union([
	z.strictObject({
		type: z.literal('Email'),
		templateId: id,
		providerOverride: z.enum(EMAIL_PROVIDERS).optional(),
	}),
	z.strictObject({
		type: z.literal('MobilePush'),
		templateId: id,
		providerOverride: z.enum(['Firebase', 'Test']).optional(),
	}),
	sms[0].extend({ templateId: id }),
	sms[1].extend({ templateId: id }),
	sms[2].extend({ templateId: id }),
	z.strictObject({ type: z.literal('Webhook'), templateId: id }),
]);

const seconds = z.number().min(0);
export const journeyDefinition = z.strictObject({
	entryNode: z.discriminatedUnion('type', [
		z.strictObject({
			type: z.literal('EntryNode'),
			segment: id,
			child: id,
			reEnter: z.boolean().optional(),
		}),
		z.strictObject({
			type: z.literal('EventEntryNode'),
			event: z.string().min(1),
			key: z.string().optional(),
			child: id,
		}),
	]),
	exitNode: z.strictObject({ type: z.literal('ExitNode') }),
	nodes: z.array(
		z.discriminatedUnion('type', [
			z.strictObject({
				type: z.literal('MessageNode'),
				id,
				name: z.string().optional(),
				subscriptionGroupId: id.optional(),
				variant: message,
				child: id,
				syncProperties: z.boolean().optional(),
				skipOnFailure: z.boolean().optional(),
				retryCount: z.number().int().min(0).optional(),
			}),
			z.strictObject({
				type: z.literal('DelayNode'),
				id,
				variant: z.discriminatedUnion('type', [
					z.strictObject({ type: z.literal('Second'), seconds }),
					z.strictObject({
						type: z.literal('LocalTime'),
						minute: z.number().int().min(0).max(59).optional(),
						hour: z.number().int().min(0).max(23),
						allowedDaysOfWeek: z
							.array(z.number().int().min(0).max(6))
							.optional(),
						defaultTimezone: z.string().optional(),
					}),
					z.strictObject({
						type: z.literal('UserProperty'),
						userProperty: z.string(),
						offsetSeconds: seconds.optional(),
						offsetDirection: z.enum(['after', 'before']).optional(),
					}),
				]),
				child: id,
			}),
			z.strictObject({
				type: z.literal('SegmentSplitNode'),
				id,
				name: z.string().optional(),
				variant: z.strictObject({
					type: z.literal('Boolean'),
					segment: id,
					trueChild: id,
					falseChild: id,
				}),
			}),
			z.strictObject({
				type: z.literal('WaitForNode'),
				id,
				timeoutSeconds: seconds,
				timeoutChild: id,
				segmentChildren: z.array(z.strictObject({ id, segmentId: id })),
			}),
			z.strictObject({
				type: z.literal('RandomCohortNode'),
				id,
				children: z.array(
					z.strictObject({ id, percent: z.number(), name: z.string() }),
				),
			}),
		]),
	),
});

/** With a zone it does not know, Dittofeed sends nothing and says Completed. */
function zone(name: string) {
	try {
		return Boolean(new Intl.DateTimeFormat('en', { timeZone: name }));
	} catch {
		return false;
	}
}
export const broadcastConfig = z.strictObject({
	type: z.literal('V2'),
	message: z.union([
		z.strictObject({
			type: z.literal('Email'),
			providerOverride: z.enum([...EMAIL_PROVIDERS, 'Gmail']).optional(),
		}),
		...sms,
		z.strictObject({ type: z.literal('Webhook') }),
	]),
	// Dittofeed cancels a broadcast with a limit of 0.
	rateLimit: z.number().positive().optional(),
	batchSize: z.number().int().min(1).optional(),
	defaultTimezone: z.string().refine(zone, 'No such time zone').optional(),
	errorHandling: z.enum(['PauseOnError', 'SkipOnError']).optional(),
});

// Sent as text either way.
const ownId = z.union([id, z.number()]);
const who = {
	userId: ownId.optional(),
	anonymousId: ownId.optional(),
	messageId: ownId.optional(),
	timestamp: z.string().optional(),
	// Traits, properties and context hold whatever the customer sends.
	context: z.record(z.string(), z.unknown()).optional(),
};
// Whatever the customer sends.
const own = z.record(z.string(), z.unknown()).optional();
export const EVENT = /^(?!DF[A-Z][a-z])/;
const page = { name: z.string().optional(), properties: own };
export const batchItem = z
	.discriminatedUnion('type', [
		z.strictObject({ type: z.literal('identify'), ...who, traits: own }),
		z.strictObject({
			type: z.literal('track'),
			...who,
			event: z.string().min(1).regex(EVENT),
			properties: own,
		}),
		z.strictObject({ type: z.literal('page'), ...who, ...page }),
		z.strictObject({ type: z.literal('screen'), ...who, ...page }),
		z.strictObject({
			type: z.literal('group'),
			...who,
			groupId: ownId,
			assigned: z.boolean().optional(),
			traits: own,
		}),
	])
	.refine(
		({ userId, anonymousId }) =>
			(userId === undefined) !== (anonymousId === undefined),
		'Give userId or anonymousId',
	);
