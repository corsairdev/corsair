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
// Yes and no come back as 1 and 0, or as true and false, by section.
const flag = z.union([z.boolean(), z.number()]);
const yes = z.union([z.boolean(), z.literal(0), z.literal(1)]);
const stamp = z.number().int().min(0);
// 2026-02-30 would quietly become March 2.
const exists = (v: string) => {
	const day = new Date(v + 'T00:00:00Z');
	return !Number.isNaN(day.getTime()) && day.toISOString().startsWith(v);
};
// A day as YYYY-MM-DD, or Unix seconds. 0 clears it.
const day = z.union([
	z
		.string()
		.regex(/^\d{4}-\d\d-\d\d$/)
		.refine(exists, 'Use a date that exists'),
	stamp,
]);
const failed = z.array(
	z.object({
		index: z.number().optional().describe('Its place in your list, from 0.'),
		code: z.number(),
		reason: z.string(),
		ref: z.string().optional(),
	}),
);
const batch = <T extends z.ZodType>(item: T) =>
	z.object({ done: z.array(item), failed });
const page = <T extends z.ZodType>(item: T) =>
	z.object({
		items: z.array(item),
		count: z.number(),
		total: numeric.optional(),
	});
const range = {
	before: stamp.optional(),
	after: stamp.optional(),
	id: identifier.optional(),
	start: z.number().int().min(0).optional(),
	num: z.number().int().min(1).max(1000).optional(),
};
const gone = z.looseObject({ id: reference });
const deletedAt = z.looseObject({
	id: reference,
	deleted: numeric.optional(),
	stamp: numeric.optional(),
});
const taskFields = {
	title: z.string().min(1).max(255).optional(),
	folder: identifier.optional(),
	context: identifier.optional(),
	goal: identifier.optional(),
	location: identifier.optional(),
	tag: z.string().max(250).optional(),
	startdate: day.optional(),
	duedate: day.optional(),
	duedatemod: z.number().int().min(0).max(3).optional(),
	starttime: stamp.optional(),
	duetime: stamp.optional(),
	remind: z.number().int().min(0).optional(),
	repeat: z.string().optional(),
	status: z.number().int().min(0).max(10).optional(),
	star: yes.optional(),
	priority: z.number().int().min(-1).max(3).optional(),
	length: z.number().int().min(0).optional(),
	note: z.string().optional(),
	parent: identifier.optional(),
	completed: day.optional(),
};
const task = z.looseObject({
	id: reference,
	title: z.string().nullish(),
	modified: numeric.nullish(),
	completed: numeric.nullish(),
	folder: reference.nullish(),
	context: reference.nullish(),
	goal: reference.nullish(),
	location: reference.nullish(),
	tag: z.string().nullish(),
	startdate: numeric.nullish(),
	duedate: numeric.nullish(),
	starttime: numeric.nullish(),
	duetime: numeric.nullish(),
	repeat: z.string().nullish(),
	status: numeric.nullish(),
	star: numeric.nullish(),
	priority: numeric.nullish(),
	length: numeric.nullish(),
	note: z.string().nullish(),
	parent: reference.nullish(),
});
const folder = z.looseObject({
	id: reference,
	name: z.string(),
	private: flag.nullish(),
	archived: flag.nullish(),
	ord: numeric.nullish(),
});
const context = z.looseObject({
	id: reference,
	name: z.string(),
	private: flag.nullish(),
});
const goal = z.looseObject({
	id: reference,
	name: z.string(),
	level: numeric.nullish(),
	archived: flag.nullish(),
	contributes: reference.nullish(),
	private: flag.nullish(),
	note: z.string().nullish(),
});
const location = z.looseObject({
	id: reference,
	name: z.string(),
	description: z.string().nullish(),
	lat: numeric.nullish(),
	lon: numeric.nullish(),
});
const note = z.looseObject({
	id: reference,
	title: z.string().nullish(),
	modified: numeric.nullish(),
	added: numeric.nullish(),
	folder: reference.nullish(),
	private: flag.nullish(),
	text: z.string().nullish(),
});
// Nodes hold more nodes, to any depth.
const outline = z.looseObject({
	id: reference,
	title: z.string().nullish(),
	outline: z
		.looseObject({
			children: z.array(z.json()).optional(),
			count: numeric.nullish(),
		})
		.nullish(),
	version: numeric.nullish(),
	added: numeric.nullish(),
	modified: numeric.nullish(),
	hidden: flag.nullish(),
	note: z.string().nullish(),
	keywords: z.string().nullish(),
});
const column = z.looseObject({
	id: reference.optional(),
	title: z.string().nullish(),
	type: numeric.nullish(),
	sort: numeric.nullish(),
	width: numeric.nullish(),
});
const list = z.looseObject({
	id: reference,
	title: z.string().nullish(),
	cols: z.array(column).nullish(),
	version: numeric.nullish(),
	added: numeric.nullish(),
	modified: numeric.nullish(),
	note: z.string().nullish(),
	keywords: z.string().nullish(),
	rows: numeric.nullish(),
});
// Cell keys are c1, c2 and so on, and the value depends on the column.
const cells = z.record(z.string().regex(/^c\d+$/), z.json());
const row = z.looseObject({
	id: reference,
	list: reference.nullish(),
	version: numeric.nullish(),
	added: numeric.nullish(),
	modified: numeric.nullish(),
	cells: cells.nullish(),
});
const version = z.union([z.number(), z.string()]);
const about = {
	title: z.string().min(1).max(100).optional(),
	keywords: z.string().max(200).optional(),
	note: z.string().max(2000).optional(),
};
const ref = z.string().min(1);

export const toodledoEndpointInputSchemas = {
	'account.get': z.strictObject({}),
	'tasks.list': z.strictObject({
		...range,
		comp: z.union([z.literal(-1), z.literal(0), z.literal(1)]).optional(),
		fields: z
			.array(
				z.enum([
					'folder',
					'context',
					'goal',
					'location',
					'tag',
					'startdate',
					'duedate',
					'duedatemod',
					'starttime',
					'duetime',
					'remind',
					'repeat',
					'status',
					'star',
					'priority',
					'length',
					'timer',
					'added',
					'note',
					'parent',
					'children',
					'order',
					'previous',
					'attachment',
					'shared',
					'addedby',
					'via',
				]),
			)
			.min(1)
			.default([
				'folder',
				'context',
				'goal',
				'location',
				'tag',
				'startdate',
				'duedate',
				'starttime',
				'duetime',
				'repeat',
				'status',
				'star',
				'priority',
				'length',
				'note',
			]),
	}),
	'tasks.listDeleted': z.strictObject({ after: stamp.optional() }),
	'tasks.listSavedSearches': z.strictObject({}),
	'tasks.create': z.strictObject({
		tasks: z
			.array(
				z.strictObject({
					...taskFields,
					title: z.string().min(1).max(255),
					ref: z.string().optional(),
				}),
			)
			.min(1)
			.max(50),
		fields: z
			.array(
				z.enum([
					'folder',
					'context',
					'goal',
					'location',
					'tag',
					'startdate',
					'duedate',
					'duedatemod',
					'starttime',
					'duetime',
					'remind',
					'repeat',
					'status',
					'star',
					'priority',
					'length',
					'timer',
					'added',
					'note',
					'parent',
					'children',
					'order',
					'previous',
					'attachment',
					'shared',
					'addedby',
					'via',
				]),
			)
			.min(1)
			.default([
				'folder',
				'context',
				'goal',
				'location',
				'tag',
				'startdate',
				'duedate',
				'starttime',
				'duetime',
				'repeat',
				'status',
				'star',
				'priority',
				'length',
				'note',
			]),
	}),
	'tasks.update': z.strictObject({
		tasks: z
			.array(
				z.strictObject({
					id: identifier,
					...taskFields,
					reschedule: yes.optional(),
				}),
			)
			.min(1)
			.max(50),
		fields: z
			.array(
				z.enum([
					'folder',
					'context',
					'goal',
					'location',
					'tag',
					'startdate',
					'duedate',
					'duedatemod',
					'starttime',
					'duetime',
					'remind',
					'repeat',
					'status',
					'star',
					'priority',
					'length',
					'timer',
					'added',
					'note',
					'parent',
					'children',
					'order',
					'previous',
					'attachment',
					'shared',
					'addedby',
					'via',
				]),
			)
			.min(1)
			.default([
				'folder',
				'context',
				'goal',
				'location',
				'tag',
				'startdate',
				'duedate',
				'starttime',
				'duetime',
				'repeat',
				'status',
				'star',
				'priority',
				'length',
				'note',
			]),
	}),
	'tasks.delete': z.strictObject({ tasks: z.array(identifier).min(1).max(50) }),
	'folders.list': z.strictObject({}),
	'folders.create': z.strictObject({
		name: z.string().min(1).max(64),
		private: z
			.union([z.literal(true), z.literal(1)])
			.optional()
			.describe('Hide it from people you share with.'),
	}),
	'folders.update': z.strictObject({
		id: identifier,
		name: z.string().min(1).max(64).optional(),
		archived: yes.optional(),
	}),
	'folders.setPrivate': z.strictObject({ id: identifier, private: yes }),
	'folders.delete': z.strictObject({ id: identifier }),
	'contexts.list': z.strictObject({}),
	'contexts.create': z.strictObject({
		name: z.string().min(1).max(64),
		private: z
			.union([z.literal(true), z.literal(1)])
			.optional()
			.describe('Hide it from people you share with.'),
	}),
	'contexts.update': z.strictObject({
		id: identifier,
		name: z.string().min(1).max(64),
	}),
	'contexts.setPrivate': z.strictObject({ id: identifier, private: yes }),
	'contexts.delete': z.strictObject({ id: identifier }),
	'goals.list': z.strictObject({}),
	'goals.create': z.strictObject({
		name: z.string().min(1).max(250),
		level: z.number().int().min(0).max(2).optional(),
		contributes: identifier.optional(),
		note: z.string().optional(),
		private: z
			.union([z.literal(true), z.literal(1)])
			.optional()
			.describe('Hide it from people you share with.'),
	}),
	'goals.update': z.strictObject({
		id: identifier,
		name: z.string().min(1).max(250).optional(),
		level: z.number().int().min(0).max(2).optional(),
		contributes: identifier.optional(),
		note: z.string().optional(),
		archived: yes.optional(),
	}),
	'goals.setPrivate': z.strictObject({ id: identifier, private: yes }),
	'goals.delete': z.strictObject({ id: identifier }),
	'locations.list': z.strictObject({}),
	'locations.create': z.strictObject({
		name: z.string().min(1).max(64),
		description: z.string().max(255).optional(),
		lat: z.number().min(-90).max(90).optional(),
		lon: z.number().min(-180).max(180).optional(),
	}),
	'locations.update': z.strictObject({
		id: identifier,
		name: z.string().min(1).max(64).optional(),
		description: z.string().max(255).optional(),
		lat: z.number().min(-90).max(90).optional(),
		lon: z.number().min(-180).max(180).optional(),
	}),
	'locations.delete': z.strictObject({ id: identifier }),
	'notes.list': z.strictObject({ ...range }),
	'notes.listDeleted': z.strictObject({ after: stamp.optional() }),
	'notes.create': z.strictObject({
		notes: z
			.array(
				z.strictObject({
					title: z.string().min(1).max(255),
					text: z.string().optional(),
					folder: identifier.optional(),
					private: yes.optional(),
					ref: z.string().optional(),
				}),
			)
			.min(1)
			.max(50),
	}),
	'notes.update': z.strictObject({
		notes: z
			.array(
				z.strictObject({
					id: identifier,
					title: z.string().min(1).max(255).optional(),
					text: z.string().optional(),
					folder: identifier.optional(),
					private: yes.optional(),
				}),
			)
			.min(1)
			.max(50),
	}),
	'notes.delete': z.strictObject({ notes: z.array(identifier).min(1).max(50) }),
	'outlines.list': z.strictObject({ ...range }),
	'outlines.listDeleted': z.strictObject({ after: stamp.optional() }),
	'outlines.create': z.strictObject({
		outlines: z
			.array(
				z.strictObject({
					...about,
					title: z.string().min(1).max(100),
					ref,
					hidden: yes.optional(),
					outline: z.looseObject({ children: z.array(z.json()) }).optional(),
				}),
			)
			.min(1)
			.max(50),
	}),
	'outlines.update': z.strictObject({
		outlines: z
			.array(
				z.strictObject({
					id: identifier,
					version,
					...about,
					hidden: yes.optional(),
				}),
			)
			.min(1)
			.max(50),
	}),
	'outlines.replaceNodes': z.strictObject({
		outlines: z
			.array(
				z.strictObject({
					id: identifier,
					version,
					outline: z.looseObject({ children: z.array(z.json()) }),
				}),
			)
			.min(1)
			.max(50),
	}),
	'outlines.delete': z.strictObject({
		outlines: z.array(identifier).min(1).max(50),
	}),
	'lists.list': z.strictObject({ ...range }),
	'lists.listDeleted': z.strictObject({ after: stamp.optional() }),
	'lists.create': z.strictObject({
		lists: z
			.array(
				z.strictObject({
					...about,
					title: z.string().min(1).max(100),
					ref,
					cols: z
						.array(
							z.strictObject({
								id: identifier.optional(),
								title: z.string().min(1),
								type: z.number(),
								sort: z.number().int().min(-3).max(3).optional(),
								width: z.number().int().min(50).optional(),
							}),
						)
						.min(1)
						.optional(),
				}),
			)
			.min(1)
			.max(50),
	}),
	'lists.update': z.strictObject({
		lists: z
			.array(z.strictObject({ id: identifier, version, ...about }))
			.min(1)
			.max(50),
	}),
	'lists.setColumns': z.strictObject({
		lists: z
			.array(
				z.strictObject({
					id: identifier,
					version,
					cols: z
						.array(
							z.strictObject({
								id: identifier.optional(),
								title: z.string().min(1),
								type: z.number(),
								sort: z.number().int().min(-3).max(3).optional(),
								width: z.number().int().min(50).optional(),
							}),
						)
						.min(1),
				}),
			)
			.min(1)
			.max(50),
	}),
	'lists.delete': z.strictObject({ lists: z.array(identifier).min(1).max(50) }),
	'rows.list': z.strictObject({ ...range, list: identifier }),
	'rows.listDeleted': z.strictObject({
		list: identifier,
		after: stamp.optional(),
	}),
	'rows.create': z.strictObject({
		rows: z
			.array(z.strictObject({ list: identifier, cells, ref }))
			.min(1)
			.max(50),
	}),
	'rows.update': z.strictObject({
		rows: z
			.array(
				z.strictObject({ id: identifier, list: identifier, version, cells }),
			)
			.min(1)
			.max(50),
	}),
	'rows.delete': z.strictObject({
		rows: z
			.array(z.strictObject({ list: identifier, row: identifier }))
			.min(1)
			.max(50),
	}),
};
export const toodledoEndpointOutputSchemas = {
	'account.get': z.looseObject({
		userid: reference,
		alias: z.string().nullish(),
		email: z.string().nullish(),
		pro: numeric.nullish(),
		timezone: numeric.nullish(),
		lastedit_task: numeric.nullish(),
		lastdelete_task: numeric.nullish(),
		lastedit_note: numeric.nullish(),
		lastedit_folder: numeric.nullish(),
	}),
	'tasks.list': page(task),
	'tasks.listDeleted': page(deletedAt),
	'tasks.listSavedSearches': z.array(
		z.looseObject({
			id: reference,
			name: z.string(),
			bool: z.string().nullish(),
			search: z.record(z.string(), z.array(z.json())).nullish(),
		}),
	),
	'tasks.create': batch(task),
	'tasks.update': batch(task),
	'tasks.delete': batch(gone),
	'folders.list': z.array(folder),
	'folders.create': folder,
	'folders.update': folder,
	'folders.setPrivate': folder,
	'folders.delete': z.looseObject({ deleted: reference }),
	'contexts.list': z.array(context),
	'contexts.create': context,
	'contexts.update': context,
	'contexts.setPrivate': context,
	'contexts.delete': z.looseObject({ deleted: reference }),
	'goals.list': z.array(goal),
	'goals.create': goal,
	'goals.update': goal,
	'goals.setPrivate': goal,
	'goals.delete': z.looseObject({ deleted: reference }),
	'locations.list': z.array(location),
	'locations.create': location,
	'locations.update': location,
	'locations.delete': z.looseObject({ deleted: reference }),
	'notes.list': page(note),
	'notes.listDeleted': page(deletedAt),
	'notes.create': batch(note),
	'notes.update': batch(note),
	'notes.delete': batch(gone),
	'outlines.list': page(outline),
	'outlines.listDeleted': page(deletedAt),
	'outlines.create': batch(outline),
	'outlines.update': batch(outline),
	'outlines.replaceNodes': batch(outline),
	'outlines.delete': batch(gone),
	'lists.list': page(list),
	'lists.listDeleted': page(deletedAt),
	'lists.create': batch(list),
	'lists.update': batch(list),
	'lists.setColumns': batch(list),
	'lists.delete': batch(gone),
	'rows.list': page(row),
	'rows.listDeleted': page(deletedAt),
	'rows.create': batch(row),
	'rows.update': batch(row),
	'rows.delete': batch(gone),
};
