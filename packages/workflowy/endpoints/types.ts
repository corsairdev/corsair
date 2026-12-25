import { z } from 'zod';

// IDs appear as numbers in some replies and as text in others. Take either.
const identifier = z.union([z.number(), z.string().min(1)]);
// The same in replies, where an empty text means that there is none.
const reference = z.union([z.number(), z.string()]);
// One path segment. encodeURIComponent handles the rest.
const segment = identifier.refine(
	(v) =>
		!['.', '..'].includes(String(v)) && !/[\\/\x00-\x1f\x7f]/.test(String(v)),
);
// Amounts and counts come back as numbers or as decimal text.
const numeric = z.union([z.number(), z.string()]);
// Below, z.json() and open records stand where the reference gives no fixed shape,
// or where the keys are the customer's own.
// A pasted address of a node, such as https://workflowy.com/#/d8754237b505, names
// it by the last part.
const nodeId = z
	.string()
	.transform(
		(v) =>
			/^https:\/\/(?:beta\.)?workflowy\.com\/#\/([\w-]+)/.exec(v)?.[1] ?? v,
	)
	.pipe(
		z
			.string()
			.min(1)
			.refine((v) => !/^\.{1,2}$|[\\/\x00-\x1f\x7f]/.test(v)),
	);
const target = z
	.string()
	.min(1)
	.describe(
		'A node ID, its address, a shortcut, inbox, today, tomorrow, next_week, a date such as 2027-01-15, or None for the top level.',
	);
const position = z
	.union([z.enum(['top', 'bottom']), z.number().int().min(0)])
	.optional()
	.describe('top if you leave it out, bottom, or a place counted from 0.');
const layoutMode = z
	.enum(['bullets', 'todo', 'h1', 'h2', 'h3', 'code-block', 'quote-block'])
	.optional();
const node = z.looseObject({
	id: z.string(),
	parent_id: z.string().nullish(),
	name: z.string().nullish(),
	note: z.string().nullish(),
	priority: z.number().nullish(),
	completed: z.boolean().nullish(),
	data: z
		.looseObject({
			layoutMode: z.string().nullish(),
			mirror: z
				.looseObject({
					origin_id: z.string().nullish(),
					mirror_ids: z.array(z.string()).nullish(),
				})
				.nullish(),
		})
		.nullish(),
	createdAt: z.number().nullish().describe('Unix time in seconds.'),
	modifiedAt: z.number().nullish(),
	completedAt: z.number().nullish(),
});
const done = z.looseObject({ status: z.string() });

export const workflowyEndpointInputSchemas = {
	'nodes.list': z.strictObject({ parent_id: target.optional() }),
	'nodes.get': z.strictObject({ id: nodeId }),
	'nodes.export': z.strictObject({}),
	'nodes.create': z.strictObject({
		body: z.strictObject({
			parent_id: target.optional(),
			name: z.string(),
			note: z.string().optional(),
			layoutMode,
			position,
		}),
	}),
	'nodes.update': z.strictObject({
		id: nodeId,
		body: z
			.strictObject({
				name: z.string().optional(),
				note: z.string().optional(),
				layoutMode,
			})
			.refine(
				(v) => Object.values(v).some((x) => x !== undefined),
				'Send something to change',
			),
	}),
	'nodes.move': z.strictObject({
		id: nodeId,
		body: z.strictObject({ parent_id: target, position }),
	}),
	'nodes.complete': z.strictObject({ id: nodeId }),
	'nodes.uncomplete': z.strictObject({ id: nodeId }),
	'nodes.mirror': z.strictObject({
		id: nodeId,
		body: z.strictObject({
			parent_id: z
				.guid()
				.describe(
					'The full ID of a node. Words such as inbox do not work here.',
				),
			position: z.enum(['top', 'bottom']).optional(),
		}),
	}),
	'nodes.deleteMirror': z.strictObject({ id: nodeId }),
	'nodes.delete': z.strictObject({ id: nodeId }),
	'targets.list': z.strictObject({}),
};
export const workflowyEndpointOutputSchemas = {
	'nodes.list': z.looseObject({ nodes: z.array(node) }),
	'nodes.get': z.looseObject({ node }),
	'nodes.export': z.looseObject({ nodes: z.array(node) }),
	'nodes.create': z.looseObject({ item_id: z.string() }),
	'nodes.update': done,
	'nodes.move': done,
	'nodes.complete': done,
	'nodes.uncomplete': done,
	'nodes.mirror': z.looseObject({ item_id: z.string(), origin_id: z.string() }),
	'nodes.deleteMirror': done,
	'nodes.delete': done,
	'targets.list': z.looseObject({
		targets: z.array(
			z.looseObject({
				key: z.string(),
				type: z.string(),
				name: z.string().nullish(),
			}),
		),
	}),
};
