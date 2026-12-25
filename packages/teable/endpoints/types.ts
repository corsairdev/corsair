import { z } from 'zod';

// z.json() stands where the reference gives no shape, or where people choose the
// names of the fields themselves.

// IDs appear as numbers in some replies and as text in others. Take either.
const identifier = z.union([z.number(), z.string().min(1)]);
// The same in replies, where an empty text means that there is none.
const reference = z.union([z.number(), z.string()]);
// One part of a path. Anything that could lead to another route is refused, also
// when it is encoded already. The client encodes the rest once.
export const segment = identifier.refine(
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
const moment = z
	.string()
	.regex(
		/^\d{4}-\d\d-\d\dT([01]\d|2[0-3]):[0-5]\d(:[0-5]\d(\.\d+)?)?(Z|[+-]([01]\d|2[0-3]):?[0-5]\d)?$/,
	)
	.refine(
		(v) => exists(v) && !Number.isNaN(Date.parse(v)),
		'Use a date that exists',
	);
// A masked address such as a***@***.*** is refused, so it can't be saved back.
const email = z.string().regex(/^[^\s@*]+@[^\s@*.]+(\.[^\s@*.]+)+$/);
// What a cell holds depends on the type of its field, so its shape stays open.
const cells = z
	.record(z.string(), z.json())
	.describe(
		'Field names or IDs with their values. Text, number, date and select fields take plain values, a link takes {"id":"rec…"}, a user {"id":"usr…"}. null clears a cell.',
	);
const keyType = z
	.enum(['name', 'id', 'dbFieldName'])
	.optional()
	.describe(
		'How fields are named in the request and the reply. The default is name.',
	);
const typecast = z
	.boolean()
	.optional()
	.describe(
		'Convert values to the type of the field, such as "5" to 5. It also adds select options that do not exist yet.',
	);
const position = {
	anchorId: z.string().min(1).describe('The one to place it next to.'),
	position: z.enum(['before', 'after']),
};
const order = z
	.strictObject({ viewId: z.string().min(1), ...position })
	.optional()
	.describe('Where to place it in a view.');
const operator = z.enum([
	'is',
	'isNot',
	'contains',
	'doesNotContain',
	'isEmpty',
	'isNotEmpty',
	'isGreater',
	'isGreaterEqual',
	'isLess',
	'isLessEqual',
	'isAnyOf',
	'isNoneOf',
	'hasAnyOf',
	'hasAllOf',
	'isNotExactly',
	'hasNoneOf',
	'isExactly',
	'isWithIn',
	'isBefore',
	'isAfter',
	'isOnOrBefore',
	'isOnOrAfter',
]);
const conjunction = z.enum(['and', 'or']);
const condition = z
	.strictObject({
		fieldId: z.string().min(1).describe('Field ID, from fields.list.'),
		operator,
		value: z
			.json()
			.optional()
			.describe(
				'null or left out for isEmpty and isNotEmpty. A date takes {"mode":"exactDate","exactDate":"2026-12-01T00:00:00Z","timeZone":"UTC"} or a mode such as today.',
			),
		isSymbol: z.boolean().optional(),
	})
	.refine(
		(v) => {
			// Teable drops a condition it can't read, and then returns or shows every record.
			if (v.operator === 'isEmpty' || v.operator === 'isNotEmpty') return true;
			if (v.value === null)
				return v.operator === 'is' || v.operator === 'isNot';
			return (
				v.value !== undefined && !(Array.isArray(v.value) && !v.value.length)
			);
		},
		{ path: ['value'], message: 'Send a value for this operator' },
	);
const filter = z
	.strictObject({
		conjunction,
		filterSet: z
			.array(
				z.union([
					condition,
					z.strictObject({
						conjunction,
						filterSet: z
							.array(
								z.union([
									condition,
									z.strictObject({
										conjunction,
										filterSet: z.array(condition).min(1),
									}),
								]),
							)
							.min(1),
					}),
				]),
			)
			.min(1),
	})
	.describe(
		'Conditions on fields, such as {"conjunction":"and","filterSet":[{"fieldId":"fld…","operator":"is","value":"Done"}]}. Groups can be nested twice. Teable ignores a condition on a field that does not exist.',
	);
const sortBy = z.array(
	z.strictObject({
		fieldId: z.string().min(1),
		order: z.enum(['asc', 'desc']),
	}),
);
const search = z
	.array(z.string().min(1))
	.min(1)
	.max(3)
	.optional()
	.describe(
		'Text to find, then optionally the field ID to look in, then "true" to return only the matches, such as ["mug","fld…","true"].',
	);
const view = z
	.string()
	.min(1)
	.optional()
	.describe('Use the filter, sort and visible fields of this view.');
const tql = z
	.string()
	.min(1)
	.optional()
	.describe(
		"A filter written as text, such as {Status} = 'Done' AND {Amount} > 5.",
	);
const ignoreView = z
	.boolean()
	.optional()
	.describe('Ignore the filter and sort of the view.');
const skip = z.number().int().min(0).optional().describe('How many to skip.');
const fieldType = z.enum([
	'singleLineText',
	'longText',
	'user',
	'attachment',
	'checkbox',
	'multipleSelect',
	'singleSelect',
	'date',
	'number',
	'rating',
	'formula',
	'rollup',
	'conditionalRollup',
	'link',
	'createdTime',
	'lastModifiedTime',
	'createdBy',
	'lastModifiedBy',
	'autoNumber',
	'button',
]);
// Each field type has settings of its own, 20 shapes in all. Teable checks them.
const fieldBody = {
	type: fieldType,
	name: z.string().min(1).optional(),
	description: z.string().optional(),
	unique: z
		.boolean()
		.optional()
		.describe('Refuse a value that another record has.'),
	notNull: z.boolean().optional().describe('Refuse an empty value.'),
	isLookup: z
		.boolean()
		.optional()
		.describe('Show a field of a linked table. It needs lookupOptions.'),
	lookupOptions: z
		.strictObject({
			foreignTableId: z.string().min(1),
			linkFieldId: z.string().min(1).describe('The link field in this table.'),
			lookupFieldId: z
				.string()
				.min(1)
				.describe('The field to show from the other table.'),
		})
		.optional(),
	options: z
		.record(z.string(), z.json())
		.optional()
		.describe(
			'Settings for the type, such as {"choices":[{"name":"Todo"},{"name":"Done"}]} for a select, {"expression":"{fld…} * 2"} for a formula, or {"relationship":"manyOne","foreignTableId":"tbl…"} for a link.',
		),
};
// Without them the options of a select disappear from every record, and the others lose their setup.
const needsOptions = [
	'singleSelect',
	'multipleSelect',
	'link',
	'formula',
	'rollup',
	'conditionalRollup',
];
const viewType = z.enum(['grid', 'calendar', 'kanban', 'form', 'gallery']);
const role = z.enum(['owner', 'creator', 'editor', 'commenter', 'viewer']);
const name = z.string().min(1);
const day_time = moment.optional();
const comment = z
	.array(
		z.union([
			z.strictObject({
				type: z.literal('p'),
				children: z.array(
					z.union([
						z.strictObject({ type: z.literal('span'), value: z.string() }),
						z.strictObject({
							type: z.literal('a'),
							url: z.url(),
							title: z.string(),
						}),
						z.strictObject({
							type: z.literal('mention'),
							value: z
								.string()
								.min(1)
								.describe('User ID, from bases.listUsers.'),
						}),
					]),
				),
			}),
		]),
	)
	.min(1)
	.describe(
		'Paragraphs, such as [{"type":"p","children":[{"type":"span","value":"Looks good"}]}].',
	);
const some = <T extends z.ZodRawShape>(shape: T) =>
	z
		.strictObject(shape)
		.refine(
			(v) => Object.values(v).some((x) => x !== undefined),
			'Send at least one field',
		);
export const record = z.looseObject({
	id: z.string(),
	name: z.string().nullish(),
	fields: z.record(z.string(), z.json()),
	autoNumber: z.number().nullish(),
	createdTime: z.string().nullish(),
	lastModifiedTime: z.string().nullish(),
	createdBy: z.string().nullish(),
	lastModifiedBy: z.string().nullish(),
});
const step = z.looseObject({
	id: z.string().nullish(),
	type: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
});
const automation = z.looseObject({
	id: z.string(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	isActive: z.boolean().nullish(),
	hasDraft: z.boolean().nullish(),
	nodes: z.array(step).nullish(),
});

export const teableEndpointInputSchemas = {
	'account.get': z.strictObject({}),
	'bases.list': z.strictObject({
		orderBy: z.enum(['space', 'personal']).optional(),
	}),
	'bases.listInSpace': z.strictObject({ spaceId: segment }),
	'bases.get': z.strictObject({ baseId: segment }),
	'bases.create': z.strictObject({
		body: z.strictObject({
			spaceId: z.string().min(1).describe('From bases.list or spaces.list.'),
			name,
			icon: z.string().optional().describe('One emoji.'),
		}),
	}),
	'bases.update': z.strictObject({
		baseId: segment,
		body: some({
			name: name.optional(),
			icon: z.string().optional().describe('One emoji.'),
		}),
	}),
	'bases.duplicate': z.strictObject({
		body: z.strictObject({
			fromBaseId: z.string().min(1),
			spaceId: z.string().min(1).describe('The space for the copy.'),
			withRecords: z.boolean().optional().describe('Copy the records too.'),
			name: name.optional(),
		}),
	}),
	'bases.delete': z.strictObject({ baseId: segment }),
	'bases.listCollaborators': z.strictObject({
		baseId: segment,
		skip: skip,
		take: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return. The default is 50.'),
		search: z.string().optional(),
		type: z.enum(['user', 'department']).optional(),
		includeSystem: z.boolean().optional().describe('Include bot users.'),
	}),
	'bases.listUsers': z.strictObject({
		baseId: segment,
		search: z.string().optional(),
		skip: skip,
		take: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return. The default is 50.'),
	}),
	'bases.getPermissions': z.strictObject({ baseId: segment }),
	'nodes.list': z.strictObject({ baseId: segment }),
	'nodes.get': z.strictObject({ baseId: segment, nodeId: segment }),
	'nodes.move': z.strictObject({
		baseId: segment,
		nodeId: segment,
		body: some({
			parentId: z
				.string()
				.nullable()
				.optional()
				.describe('The folder node. null is the top level.'),
			anchorId: z.string().min(1).optional(),
			position: z.enum(['before', 'after']).optional(),
		}).refine(
			(v) => (v.anchorId === undefined) === (v.position === undefined),
			{ path: ['anchorId'], message: 'Send anchorId and position together' },
		),
	}),
	'folders.create': z.strictObject({
		baseId: segment,
		body: z.strictObject({ name }),
	}),
	'folders.rename': z.strictObject({
		baseId: segment,
		folderId: segment,
		body: z.strictObject({ name }),
	}),
	'folders.delete': z.strictObject({ baseId: segment, folderId: segment }),
	'tables.list': z.strictObject({ baseId: segment }),
	'tables.get': z.strictObject({ baseId: segment, tableId: segment }),
	'tables.create': z.strictObject({
		baseId: segment,
		body: z.strictObject({
			name: name.optional(),
			description: z.string().optional(),
			icon: z.string().optional().describe('One emoji.'),
			fields: z
				.array(z.strictObject(fieldBody))
				.optional()
				.describe('The first one becomes the primary field.'),
			views: z
				.array(z.strictObject({ name: name.optional(), type: viewType }))
				.optional(),
			records: z.array(z.strictObject({ fields: cells })).optional(),
			fieldKeyType: keyType,
		}),
	}),
	'tables.rename': z.strictObject({
		baseId: segment,
		tableId: segment,
		body: z.strictObject({ name }),
	}),
	'tables.setDescription': z.strictObject({
		baseId: segment,
		tableId: segment,
		body: z.strictObject({ description: z.string().nullable() }),
	}),
	'tables.setIcon': z.strictObject({
		baseId: segment,
		tableId: segment,
		body: z.strictObject({
			icon: z.string().nullable().describe('One emoji.'),
		}),
	}),
	'tables.duplicate': z.strictObject({
		baseId: segment,
		tableId: segment,
		body: z.strictObject({ name, includeRecords: z.boolean() }),
	}),
	'tables.listDependents': z.strictObject({
		baseId: segment,
		tableId: segment,
	}),
	'tables.delete': z.strictObject({ baseId: segment, tableId: segment }),
	'tables.getPermissions': z.strictObject({
		baseId: segment,
		tableId: segment,
	}),
	'fields.list': z.strictObject({
		tableId: segment,
		viewId: z
			.string()
			.min(1)
			.optional()
			.describe('Only the fields of this view.'),
		filterHidden: z
			.boolean()
			.optional()
			.describe('Leave out fields the view hides.'),
	}),
	'fields.get': z.strictObject({ tableId: segment, fieldId: segment }),
	'fields.create': z.strictObject({
		tableId: segment,
		body: z.strictObject(fieldBody),
	}),
	'fields.update': z.strictObject({
		tableId: segment,
		fieldId: segment,
		body: some({
			name: name.optional(),
			description: z.string().nullable().optional(),
		}),
	}),
	'fields.convert': z.strictObject({
		tableId: segment,
		fieldId: segment,
		body: z
			.strictObject(fieldBody)
			.refine(
				(v) =>
					v.isLookup ||
					v.options !== undefined ||
					!needsOptions.includes(v.type),
				{ path: ['options'], message: 'Send the options of this type' },
			),
	}),
	'fields.duplicate': z.strictObject({
		tableId: segment,
		fieldId: segment,
		body: z.strictObject({ name, viewId: z.string().min(1).optional() }),
	}),
	'fields.listDependents': z.strictObject({
		tableId: segment,
		fieldIds: z.array(z.string().min(1)).min(1),
	}),
	'fields.delete': z.strictObject({ tableId: segment, fieldId: segment }),
	'fields.fillWithAi': z.strictObject({
		tableId: segment,
		fieldId: segment,
		body: z.strictObject({
			mode: z.enum(['all', 'emptyOnly']),
			viewId: z
				.string()
				.min(1)
				.optional()
				.describe('Only the records of this view.'),
		}),
	}),
	'fields.stopFill': z.strictObject({ tableId: segment, fieldId: segment }),
	'views.list': z.strictObject({ tableId: segment }),
	'views.get': z.strictObject({ tableId: segment, viewId: segment }),
	'views.create': z.strictObject({
		tableId: segment,
		body: z.strictObject({
			type: viewType,
			name: name.optional(),
			description: z.string().optional(),
			filter: filter.optional(),
			sort: z.strictObject({ sortObjs: sortBy }).optional(),
			group: sortBy.optional(),
			options: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Settings for the type, such as {"stackFieldId":"fld…"} for a board.',
				),
		}),
	}),
	'views.rename': z.strictObject({
		tableId: segment,
		viewId: segment,
		body: z.strictObject({ name }),
	}),
	'views.setDescription': z.strictObject({
		tableId: segment,
		viewId: segment,
		body: z.strictObject({ description: z.string() }),
	}),
	'views.setFilter': z.strictObject({
		tableId: segment,
		viewId: segment,
		body: z.strictObject({ filter: filter.nullable() }),
	}),
	'views.setSort': z.strictObject({
		tableId: segment,
		viewId: segment,
		body: z.strictObject({
			sort: z.strictObject({ sortObjs: sortBy }).nullable(),
		}),
	}),
	'views.setGrouping': z.strictObject({
		tableId: segment,
		viewId: segment,
		body: z.strictObject({ group: sortBy.nullable() }),
	}),
	'views.setColumns': z.strictObject({
		tableId: segment,
		viewId: segment,
		body: z
			.array(
				z.strictObject({
					fieldId: z.string().min(1),
					columnMeta: some({
						order: z.number().optional(),
						width: z.number().optional().describe('Grid view.'),
						hidden: z.boolean().optional().describe('Grid view.'),
						visible: z
							.boolean()
							.optional()
							.describe('Form, board, gallery and calendar views.'),
						required: z.boolean().optional().describe('Form view.'),
					}),
				}),
			)
			.min(1),
	}),
	'views.setLocked': z.strictObject({
		tableId: segment,
		viewId: segment,
		body: z.strictObject({ isLocked: z.boolean() }),
	}),
	'views.duplicate': z.strictObject({ tableId: segment, viewId: segment }),
	'views.share': z.strictObject({ tableId: segment, viewId: segment }),
	'views.updateShare': z.strictObject({
		tableId: segment,
		viewId: segment,
		body: some({
			allowCopy: z.boolean().optional(),
			allowEdit: z
				.boolean()
				.optional()
				.describe('People with the link can change records.'),
			includeHiddenField: z.boolean().optional(),
			includeRecords: z
				.boolean()
				.optional()
				.describe('Form view: show the records too.'),
			password: z
				.string()
				.min(6)
				.regex(/^(?!hashed-share-password:)/)
				.nullable()
				.optional()
				.describe(
					'A new password of at least 6 characters. null removes it, and then anyone with the link can open the view.',
				),
			submit: z
				.strictObject({
					requireLogin: z
						.boolean()
						.describe('Form view: whether people have to sign in to send it.'),
				})
				.optional(),
		}),
	}),
	'views.refreshShare': z.strictObject({ tableId: segment, viewId: segment }),
	'views.unshare': z.strictObject({ tableId: segment, viewId: segment }),
	'views.delete': z.strictObject({ tableId: segment, viewId: segment }),
	'records.list': z.strictObject({
		tableId: segment,
		projection: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('Only these fields, named as fieldKeyType says.'),
		cellFormat: z.enum(['json', 'text']).optional(),
		fieldKeyType: keyType,
		viewId: view,
		filter: filter.optional(),
		filterByTql: tql,
		search: search,
		ignoreViewQuery: ignoreView,
		orderBy: sortBy.optional(),
		selectedRecordIds: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('Only these records.'),
		take: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many to return. The default is 100.'),
		skip: skip,
		cursor: z
			.string()
			.optional()
			.describe(
				'nextCursor of the page before, with the same filter and sort. Not together with skip.',
			),
	}),
	'records.get': z.strictObject({
		tableId: segment,
		recordId: segment,
		projection: z.array(z.string().min(1)).min(1).optional(),
		cellFormat: z.enum(['json', 'text']).optional(),
		fieldKeyType: keyType,
	}),
	'records.create': z.strictObject({
		tableId: segment,
		body: z.strictObject({
			records: z
				.array(z.strictObject({ fields: cells }))
				.min(1)
				.max(1000),
			fieldKeyType: keyType,
			typecast,
			order,
		}),
	}),
	'records.update': z.strictObject({
		tableId: segment,
		recordId: segment,
		body: z.strictObject({
			record: z.strictObject({ fields: cells }),
			fieldKeyType: keyType,
			typecast,
			order,
		}),
	}),
	'records.updateMany': z.strictObject({
		tableId: segment,
		body: z.strictObject({
			records: z
				.array(z.strictObject({ id: z.string().min(1), fields: cells }))
				.min(1)
				.max(1000),
			fieldKeyType: keyType,
			typecast,
			order,
		}),
	}),
	'records.upsert': z.strictObject({
		tableId: segment,
		body: z.strictObject({
			matchField: z
				.string()
				.min(1)
				.describe('ID of a field that is set to unique.'),
			onConflict: z.enum(['error', 'ignore', 'update']),
			records: z
				.array(z.strictObject({ fields: cells }))
				.min(1)
				.max(1000),
			fieldKeyType: keyType,
			typecast,
		}),
	}),
	'records.duplicate': z.strictObject({
		tableId: segment,
		recordId: segment,
		body: z
			.strictObject({ viewId: z.string().min(1), ...position })
			.optional()
			.describe('Where to place the copy in a view.'),
	}),
	'records.submitForm': z.strictObject({
		tableId: segment,
		body: z.strictObject({
			viewId: z.string().min(1).describe('The form view.'),
			fields: cells,
			typecast,
		}),
	}),
	'records.clickButton': z.strictObject({
		tableId: segment,
		recordId: segment,
		fieldId: segment,
	}),
	'records.resetButton': z.strictObject({
		tableId: segment,
		recordId: segment,
		fieldId: segment,
	}),
	'records.fillWithAi': z.strictObject({
		tableId: segment,
		recordId: segment,
		fieldId: segment,
	}),
	'records.getHistory': z.strictObject({
		tableId: segment,
		recordId: segment,
		startDate: day_time,
		endDate: day_time,
		fieldIds: z.array(z.string().min(1)).min(1).optional(),
		createdByIds: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('Changes by these users.'),
		cursor: z.string().optional(),
	}),
	'records.listHistory': z.strictObject({
		tableId: segment,
		startDate: day_time,
		endDate: day_time,
		fieldIds: z.array(z.string().min(1)).min(1).optional(),
		createdByIds: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('Changes by these users.'),
		cursor: z.string().optional(),
	}),
	'records.listFieldUsers': z.strictObject({
		tableId: segment,
		fieldId: z.string().min(1),
		skip: skip,
		take: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return. The default is 50.'),
		search: z.string().optional(),
	}),
	'records.delete': z.strictObject({ tableId: segment, recordId: segment }),
	'records.deleteMany': z.strictObject({
		tableId: segment,
		recordIds: z
			.array(z.string().min(1))
			.min(1)
			.max(200)
			.describe('Up to 200, because they go in the address of the request.'),
	}),
	'totals.get': z.strictObject({
		tableId: segment,
		viewId: view,
		filter: filter.optional(),
		filterByTql: tql,
		search: search,
		ignoreViewQuery: ignoreView,
		field: z
			.record(z.string(), z.array(z.string().min(1)))
			.optional()
			.describe(
				'Function names with field IDs, such as {"sum":["fld…"],"average":["fld…"]}. Others are count, empty, filled, unique, max, min, percentFilled, earliestDate and latestDate.',
			),
		groupBy: sortBy.optional(),
	}),
	'totals.countRecords': z.strictObject({
		tableId: segment,
		viewId: view,
		filter: filter.optional(),
		filterByTql: tql,
		search: search,
		ignoreViewQuery: ignoreView,
	}),
	'totals.countByGroup': z.strictObject({
		tableId: segment,
		viewId: view,
		filter: filter.optional(),
		search: search,
		ignoreViewQuery: ignoreView,
		groupBy: sortBy,
	}),
	'comments.list': z.strictObject({
		tableId: segment,
		recordId: segment,
		take: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return. The default is 20.'),
		cursor: z.string().optional(),
		direction: z.enum(['forward', 'backward']).optional(),
	}),
	'comments.count': z.strictObject({
		tableId: segment,
		body: z.strictObject({ recordIds: z.array(z.string().min(1)).min(1) }),
	}),
	'comments.create': z.strictObject({
		tableId: segment,
		recordId: segment,
		body: z.strictObject({
			content: comment,
			quoteId: z.string().min(1).optional().describe('The comment you answer.'),
		}),
	}),
	'comments.update': z.strictObject({
		tableId: segment,
		recordId: segment,
		commentId: segment,
		body: z.strictObject({ content: comment }),
	}),
	'comments.delete': z.strictObject({
		tableId: segment,
		recordId: segment,
		commentId: segment,
	}),
	'comments.addReaction': z.strictObject({
		tableId: segment,
		recordId: segment,
		commentId: segment,
		body: z.strictObject({
			reaction: z.string().min(1).describe('One emoji.'),
		}),
	}),
	'comments.removeReaction': z.strictObject({
		tableId: segment,
		recordId: segment,
		commentId: segment,
		body: z.strictObject({ reaction: z.string().min(1) }),
	}),
	'comments.follow': z.strictObject({ tableId: segment, recordId: segment }),
	'comments.unfollow': z.strictObject({ tableId: segment, recordId: segment }),
	'trash.listItems': z.strictObject({
		resourceId: z.string().min(1).describe('Project or table ID.'),
		resourceType: z.enum(['base', 'table']),
		cursor: z.string().optional(),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(20)
			.optional()
			.describe('How many to return. The default is 20.'),
	}),
	'trash.listRecords': z.strictObject({
		trashId: segment,
		tableId: z.string().min(1),
		cursor: z.string().optional(),
		take: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'How many to return. Teable does not name its default, so send it.',
			),
	}),
	'trash.restore': z.strictObject({
		trashId: segment,
		tableId: z
			.string()
			.min(1)
			.optional()
			.describe('Needed for records, fields and views of a table.'),
	}),
	'dashboards.list': z.strictObject({ baseId: segment }),
	'dashboards.get': z.strictObject({ baseId: segment, id: segment }),
	'dashboards.create': z.strictObject({
		baseId: segment,
		body: z.strictObject({ name }),
	}),
	'dashboards.rename': z.strictObject({
		baseId: segment,
		dashboardId: segment,
		body: z.strictObject({ name }),
	}),
	'dashboards.delete': z.strictObject({ baseId: segment, id: segment }),
	'automations.list': z.strictObject({ baseId: segment }),
	'automations.get': z.strictObject({ baseId: segment, workflowId: segment }),
	'automations.setActive': z.strictObject({
		baseId: segment,
		workflowId: segment,
		body: z.strictObject({ method: z.enum(['activate', 'deactivate']) }),
	}),
	'automations.listRuns': z.strictObject({
		baseId: segment,
		workflowId: segment,
		status: z
			.enum(['success', 'failed', 'running', 'canceled', 'pending'])
			.optional(),
		skip: skip,
		take: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'How many to return. Teable does not name its default, so send it.',
			),
		createdTimeStart: day_time,
		createdTimeEnd: day_time,
		cursor: z.string().optional(),
	}),
	'automations.getRun': z.strictObject({
		baseId: segment,
		workflowId: segment,
		runId: segment,
	}),
	'automations.rerun': z.strictObject({
		baseId: segment,
		workflowId: segment,
		runId: segment,
		body: z.strictObject({
			resumeFromNodeId: z
				.string()
				.min(1)
				.optional()
				.describe('Start at this step.'),
		}),
	}),
	'automations.delete': z.strictObject({
		baseId: segment,
		workflowId: segment,
	}),
	'routines.list': z.strictObject({ baseId: segment }),
	'routines.get': z.strictObject({ baseId: segment, routineId: segment }),
	'routines.listRuns': z.strictObject({
		baseId: segment,
		routineId: segment,
		status: z
			.enum(['pending', 'running', 'success', 'failed', 'canceled'])
			.optional(),
		createdTimeStart: day_time,
		createdTimeEnd: day_time,
		take: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'How many to return. Teable does not name its default, so send it.',
			),
		cursor: z.string().optional(),
	}),
	'routines.getRun': z.strictObject({
		baseId: segment,
		routineId: segment,
		runId: segment,
	}),
	'routines.activate': z.strictObject({ baseId: segment, routineId: segment }),
	'routines.pause': z.strictObject({ baseId: segment, routineId: segment }),
	'routines.runNow': z.strictObject({ baseId: segment, routineId: segment }),
	'spaces.list': z.strictObject({}),
	'spaces.search': z.strictObject({
		spaceId: segment,
		search: z.string().min(1),
		type: z
			.enum([
				'space',
				'base',
				'table',
				'view',
				'field',
				'record',
				'workflow',
				'app',
			])
			.optional(),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('How many to return. The default is 10.'),
		cursor: z.string().optional(),
	}),
	'spaces.listCollaborators': z.strictObject({
		spaceId: segment,
		skip: skip,
		take: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return. The default is 50.'),
		search: z.string().optional(),
		type: z.enum(['user', 'department']).optional(),
	}),
	'spaces.create': z.strictObject({ body: z.strictObject({ name }) }),
	'spaces.rename': z.strictObject({
		spaceId: segment,
		body: z.strictObject({ name }),
	}),
	'spaces.invite': z.strictObject({
		spaceId: segment,
		body: z.strictObject({ emails: z.array(email).min(1), role }),
	}),
	'spaces.setRole': z.strictObject({
		spaceId: segment,
		body: z.strictObject({
			principalId: z.string().min(1),
			principalType: z.enum(['user', 'department']),
			role,
		}),
	}),
	'spaces.removeCollaborator': z.strictObject({
		spaceId: segment,
		principalId: z.string().min(1),
		principalType: z.enum(['user', 'department']),
	}),
	'spaces.delete': z.strictObject({ spaceId: segment }),
	'notifications.send': z.strictObject({
		body: z.strictObject({
			externalId: z
				.string()
				.regex(/^[\w.:-]{1,128}$/)
				.describe(
					'Your own ID. Sending the same one again does not notify twice.',
				),
			text: z.string().min(1).max(500),
			url: z
				.url({ protocol: /^https$/ })
				.optional()
				.describe(
					'Its host must be the homepage or a callback host of the OAuth app.',
				),
		}),
	}),
};
export const teableEndpointOutputSchemas = {
	'account.get': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		avatar: z.string().nullish(),
		email: z.string().nullish(),
	}),
	'bases.list': z.array(
		z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			spaceId: reference.nullish(),
			icon: z.string().nullish(),
			role: z.string().nullish(),
			collaboratorType: z.string().nullish(),
			restrictedAuthority: z.boolean().nullish(),
			enabledAuthority: z.boolean().nullish(),
			lastModifiedTime: z.string().nullish(),
			createdTime: z.string().nullish(),
			createdBy: z.string().nullish(),
			personalOrder: numeric.nullish(),
			template: z.json().nullish(),
			createdUser: z
				.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					avatar: z.string().nullish(),
				})
				.nullish(),
			isCanary: z.boolean().nullish(),
			v2Status: z.json().nullish(),
			isShared: z.boolean().nullish(),
		}),
	),
	'bases.listInSpace': z.array(
		z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			spaceId: reference.nullish(),
			icon: z.string().nullish(),
			role: z.string().nullish(),
			collaboratorType: z.string().nullish(),
			restrictedAuthority: z.boolean().nullish(),
			enabledAuthority: z.boolean().nullish(),
			lastModifiedTime: z.string().nullish(),
			createdTime: z.string().nullish(),
			createdBy: z.string().nullish(),
			personalOrder: numeric.nullish(),
			template: z.json().nullish(),
			createdUser: z
				.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					avatar: z.string().nullish(),
				})
				.nullish(),
			isCanary: z.boolean().nullish(),
			v2Status: z.json().nullish(),
			isShared: z.boolean().nullish(),
		}),
	),
	'bases.get': z.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
		spaceId: reference.nullish(),
		icon: z.string().nullish(),
		role: z.string().nullish(),
		collaboratorType: z.string().nullish(),
		restrictedAuthority: z.boolean().nullish(),
		enabledAuthority: z.boolean().nullish(),
		lastModifiedTime: z.string().nullish(),
		createdTime: z.string().nullish(),
		createdBy: z.string().nullish(),
		personalOrder: numeric.nullish(),
		template: z.json().nullish(),
		createdUser: z
			.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				avatar: z.string().nullish(),
			})
			.nullish(),
		isCanary: z.boolean().nullish(),
		v2Status: z.json().nullish(),
		isShared: z.boolean().nullish(),
	}),
	'bases.create': z.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
		spaceId: reference.nullish(),
	}),
	'bases.update': z.looseObject({
		spaceId: reference.nullish(),
		name: z.string().nullish(),
		icon: z.string().nullish(),
	}),
	'bases.duplicate': z.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
		spaceId: reference.nullish(),
	}),
	'bases.delete': z.null(),
	'bases.listCollaborators': z.looseObject({
		collaborators: z.array(
			z.union([
				z.looseObject({
					userId: reference.nullish(),
					userName: z.string().nullish(),
					email: z.string().nullish(),
					role: z.string().nullish(),
					avatar: z.string().nullish(),
					createdTime: z.string().nullish(),
					lastSignTime: z.string().nullish(),
					type: z.string().nullish(),
					resourceType: z.string().nullish(),
					isSystem: z.boolean().nullish(),
					billable: z.boolean().nullish(),
					base: z
						.looseObject({
							id: reference.nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
				}),
				z.looseObject({
					departmentId: reference.nullish(),
					departmentName: z.string().nullish(),
					role: z.string().nullish(),
					createdTime: z.string().nullish(),
					type: z.string().nullish(),
					resourceType: z.string().nullish(),
					base: z
						.looseObject({
							id: reference.nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
				}),
			]),
		),
		total: numeric.nullish(),
	}),
	'bases.listUsers': z.looseObject({
		users: z.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				email: z.string().nullish(),
				avatar: z.string().nullish(),
			}),
		),
		total: numeric.nullish(),
	}),
	'bases.getPermissions': z.record(z.string(), z.json()),
	'nodes.list': z.array(
		z.union([
			z.looseObject({
				id: reference.nullish(),
				parentId: reference.nullish(),
				resourceId: reference.nullish(),
				order: numeric.nullish(),
				defaultUrl: z.string().nullish(),
				parent: z.json().nullish(),
				children: z.json().nullish(),
				resourceType: z.string().nullish(),
				resourceMeta: z
					.looseObject({
						name: z.string().nullish(),
						icon: z.string().nullish(),
						createdByUser: z
							.looseObject({
								id: reference.nullish(),
								name: z.string().nullish(),
								avatar: z.string().nullish(),
								email: z.string().nullish(),
							})
							.nullish(),
						createdTime: z.string().nullish(),
						lastModifiedByUser: z
							.looseObject({
								id: reference.nullish(),
								name: z.string().nullish(),
								avatar: z.string().nullish(),
								email: z.string().nullish(),
							})
							.nullish(),
						lastModifiedTime: z.string().nullish(),
						defaultViewId: reference.nullish(),
						loginAppId: reference.nullish(),
						loginApps: z.json().nullish(),
					})
					.nullish(),
			}),
			z.looseObject({
				id: reference.nullish(),
				parentId: reference.nullish(),
				resourceId: reference.nullish(),
				order: numeric.nullish(),
				defaultUrl: z.string().nullish(),
				parent: z.json().nullish(),
				children: z.json().nullish(),
				resourceType: z.string().nullish(),
				resourceMeta: z
					.looseObject({
						name: z.string().nullish(),
						icon: z.string().nullish(),
						createdByUser: z
							.looseObject({
								id: reference.nullish(),
								name: z.string().nullish(),
								avatar: z.string().nullish(),
								email: z.string().nullish(),
							})
							.nullish(),
						createdTime: z.string().nullish(),
						lastModifiedByUser: z
							.looseObject({
								id: reference.nullish(),
								name: z.string().nullish(),
								avatar: z.string().nullish(),
								email: z.string().nullish(),
							})
							.nullish(),
						lastModifiedTime: z.string().nullish(),
					})
					.nullish(),
			}),
			z.looseObject({
				id: reference.nullish(),
				parentId: reference.nullish(),
				resourceId: reference.nullish(),
				order: numeric.nullish(),
				defaultUrl: z.string().nullish(),
				parent: z.json().nullish(),
				children: z.json().nullish(),
				resourceType: z.string().nullish(),
				resourceMeta: z
					.looseObject({
						name: z.string().nullish(),
						icon: z.string().nullish(),
						createdByUser: z
							.looseObject({
								id: reference.nullish(),
								name: z.string().nullish(),
								avatar: z.string().nullish(),
								email: z.string().nullish(),
							})
							.nullish(),
						createdTime: z.string().nullish(),
						lastModifiedByUser: z
							.looseObject({
								id: reference.nullish(),
								name: z.string().nullish(),
								avatar: z.string().nullish(),
								email: z.string().nullish(),
							})
							.nullish(),
						lastModifiedTime: z.string().nullish(),
						isActive: z.boolean().nullish(),
					})
					.nullish(),
			}),
			z.looseObject({
				id: reference.nullish(),
				parentId: reference.nullish(),
				resourceId: reference.nullish(),
				order: numeric.nullish(),
				defaultUrl: z.string().nullish(),
				parent: z.json().nullish(),
				children: z.json().nullish(),
				resourceType: z.string().nullish(),
				resourceMeta: z
					.looseObject({
						name: z.string().nullish(),
						icon: z.string().nullish(),
						createdByUser: z
							.looseObject({
								id: reference.nullish(),
								name: z.string().nullish(),
								avatar: z.string().nullish(),
								email: z.string().nullish(),
							})
							.nullish(),
						createdTime: z.string().nullish(),
						lastModifiedByUser: z
							.looseObject({
								id: reference.nullish(),
								name: z.string().nullish(),
								avatar: z.string().nullish(),
								email: z.string().nullish(),
							})
							.nullish(),
						lastModifiedTime: z.string().nullish(),
						publicUrl: z.string().nullish(),
						publishedVersion: numeric.nullish(),
					})
					.nullish(),
			}),
			z.looseObject({
				id: reference.nullish(),
				parentId: reference.nullish(),
				resourceId: reference.nullish(),
				order: numeric.nullish(),
				defaultUrl: z.string().nullish(),
				parent: z.json().nullish(),
				children: z.json().nullish(),
				resourceType: z.string().nullish(),
				resourceMeta: z
					.looseObject({
						name: z.string().nullish(),
						icon: z.string().nullish(),
						createdByUser: z
							.looseObject({
								id: reference.nullish(),
								name: z.string().nullish(),
								avatar: z.string().nullish(),
								email: z.string().nullish(),
							})
							.nullish(),
						createdTime: z.string().nullish(),
						lastModifiedByUser: z
							.looseObject({
								id: reference.nullish(),
								name: z.string().nullish(),
								avatar: z.string().nullish(),
								email: z.string().nullish(),
							})
							.nullish(),
						lastModifiedTime: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
			}),
		]),
	),
	'nodes.get': z.union([
		z.looseObject({
			id: reference.nullish(),
			parentId: reference.nullish(),
			resourceId: reference.nullish(),
			order: numeric.nullish(),
			defaultUrl: z.string().nullish(),
			parent: z.json().nullish(),
			children: z.json().nullish(),
			resourceType: z.string().nullish(),
			resourceMeta: z
				.looseObject({
					name: z.string().nullish(),
					icon: z.string().nullish(),
					createdByUser: z
						.looseObject({
							id: reference.nullish(),
							name: z.string().nullish(),
							avatar: z.string().nullish(),
							email: z.string().nullish(),
						})
						.nullish(),
					createdTime: z.string().nullish(),
					lastModifiedByUser: z
						.looseObject({
							id: reference.nullish(),
							name: z.string().nullish(),
							avatar: z.string().nullish(),
							email: z.string().nullish(),
						})
						.nullish(),
					lastModifiedTime: z.string().nullish(),
					defaultViewId: reference.nullish(),
					loginAppId: reference.nullish(),
					loginApps: z.json().nullish(),
				})
				.nullish(),
		}),
		z.looseObject({
			id: reference.nullish(),
			parentId: reference.nullish(),
			resourceId: reference.nullish(),
			order: numeric.nullish(),
			defaultUrl: z.string().nullish(),
			parent: z.json().nullish(),
			children: z.json().nullish(),
			resourceType: z.string().nullish(),
			resourceMeta: z
				.looseObject({
					name: z.string().nullish(),
					icon: z.string().nullish(),
					createdByUser: z
						.looseObject({
							id: reference.nullish(),
							name: z.string().nullish(),
							avatar: z.string().nullish(),
							email: z.string().nullish(),
						})
						.nullish(),
					createdTime: z.string().nullish(),
					lastModifiedByUser: z
						.looseObject({
							id: reference.nullish(),
							name: z.string().nullish(),
							avatar: z.string().nullish(),
							email: z.string().nullish(),
						})
						.nullish(),
					lastModifiedTime: z.string().nullish(),
				})
				.nullish(),
		}),
		z.looseObject({
			id: reference.nullish(),
			parentId: reference.nullish(),
			resourceId: reference.nullish(),
			order: numeric.nullish(),
			defaultUrl: z.string().nullish(),
			parent: z.json().nullish(),
			children: z.json().nullish(),
			resourceType: z.string().nullish(),
			resourceMeta: z
				.looseObject({
					name: z.string().nullish(),
					icon: z.string().nullish(),
					createdByUser: z
						.looseObject({
							id: reference.nullish(),
							name: z.string().nullish(),
							avatar: z.string().nullish(),
							email: z.string().nullish(),
						})
						.nullish(),
					createdTime: z.string().nullish(),
					lastModifiedByUser: z
						.looseObject({
							id: reference.nullish(),
							name: z.string().nullish(),
							avatar: z.string().nullish(),
							email: z.string().nullish(),
						})
						.nullish(),
					lastModifiedTime: z.string().nullish(),
					isActive: z.boolean().nullish(),
				})
				.nullish(),
		}),
		z.looseObject({
			id: reference.nullish(),
			parentId: reference.nullish(),
			resourceId: reference.nullish(),
			order: numeric.nullish(),
			defaultUrl: z.string().nullish(),
			parent: z.json().nullish(),
			children: z.json().nullish(),
			resourceType: z.string().nullish(),
			resourceMeta: z
				.looseObject({
					name: z.string().nullish(),
					icon: z.string().nullish(),
					createdByUser: z
						.looseObject({
							id: reference.nullish(),
							name: z.string().nullish(),
							avatar: z.string().nullish(),
							email: z.string().nullish(),
						})
						.nullish(),
					createdTime: z.string().nullish(),
					lastModifiedByUser: z
						.looseObject({
							id: reference.nullish(),
							name: z.string().nullish(),
							avatar: z.string().nullish(),
							email: z.string().nullish(),
						})
						.nullish(),
					lastModifiedTime: z.string().nullish(),
					publicUrl: z.string().nullish(),
					publishedVersion: numeric.nullish(),
				})
				.nullish(),
		}),
		z.looseObject({
			id: reference.nullish(),
			parentId: reference.nullish(),
			resourceId: reference.nullish(),
			order: numeric.nullish(),
			defaultUrl: z.string().nullish(),
			parent: z.json().nullish(),
			children: z.json().nullish(),
			resourceType: z.string().nullish(),
			resourceMeta: z
				.looseObject({
					name: z.string().nullish(),
					icon: z.string().nullish(),
					createdByUser: z
						.looseObject({
							id: reference.nullish(),
							name: z.string().nullish(),
							avatar: z.string().nullish(),
							email: z.string().nullish(),
						})
						.nullish(),
					createdTime: z.string().nullish(),
					lastModifiedByUser: z
						.looseObject({
							id: reference.nullish(),
							name: z.string().nullish(),
							avatar: z.string().nullish(),
							email: z.string().nullish(),
						})
						.nullish(),
					lastModifiedTime: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
		}),
	]),
	'nodes.move': z.union([
		z.looseObject({
			id: reference.nullish(),
			parentId: reference.nullish(),
			resourceId: reference.nullish(),
			order: numeric.nullish(),
			defaultUrl: z.string().nullish(),
			parent: z.json().nullish(),
			children: z.json().nullish(),
			resourceType: z.string().nullish(),
			resourceMeta: z
				.looseObject({
					name: z.string().nullish(),
					icon: z.string().nullish(),
					createdByUser: z
						.looseObject({
							id: reference.nullish(),
							name: z.string().nullish(),
							avatar: z.string().nullish(),
							email: z.string().nullish(),
						})
						.nullish(),
					createdTime: z.string().nullish(),
					lastModifiedByUser: z
						.looseObject({
							id: reference.nullish(),
							name: z.string().nullish(),
							avatar: z.string().nullish(),
							email: z.string().nullish(),
						})
						.nullish(),
					lastModifiedTime: z.string().nullish(),
					defaultViewId: reference.nullish(),
					loginAppId: reference.nullish(),
					loginApps: z.json().nullish(),
				})
				.nullish(),
		}),
		z.looseObject({
			id: reference.nullish(),
			parentId: reference.nullish(),
			resourceId: reference.nullish(),
			order: numeric.nullish(),
			defaultUrl: z.string().nullish(),
			parent: z.json().nullish(),
			children: z.json().nullish(),
			resourceType: z.string().nullish(),
			resourceMeta: z
				.looseObject({
					name: z.string().nullish(),
					icon: z.string().nullish(),
					createdByUser: z
						.looseObject({
							id: reference.nullish(),
							name: z.string().nullish(),
							avatar: z.string().nullish(),
							email: z.string().nullish(),
						})
						.nullish(),
					createdTime: z.string().nullish(),
					lastModifiedByUser: z
						.looseObject({
							id: reference.nullish(),
							name: z.string().nullish(),
							avatar: z.string().nullish(),
							email: z.string().nullish(),
						})
						.nullish(),
					lastModifiedTime: z.string().nullish(),
				})
				.nullish(),
		}),
		z.looseObject({
			id: reference.nullish(),
			parentId: reference.nullish(),
			resourceId: reference.nullish(),
			order: numeric.nullish(),
			defaultUrl: z.string().nullish(),
			parent: z.json().nullish(),
			children: z.json().nullish(),
			resourceType: z.string().nullish(),
			resourceMeta: z
				.looseObject({
					name: z.string().nullish(),
					icon: z.string().nullish(),
					createdByUser: z
						.looseObject({
							id: reference.nullish(),
							name: z.string().nullish(),
							avatar: z.string().nullish(),
							email: z.string().nullish(),
						})
						.nullish(),
					createdTime: z.string().nullish(),
					lastModifiedByUser: z
						.looseObject({
							id: reference.nullish(),
							name: z.string().nullish(),
							avatar: z.string().nullish(),
							email: z.string().nullish(),
						})
						.nullish(),
					lastModifiedTime: z.string().nullish(),
					isActive: z.boolean().nullish(),
				})
				.nullish(),
		}),
		z.looseObject({
			id: reference.nullish(),
			parentId: reference.nullish(),
			resourceId: reference.nullish(),
			order: numeric.nullish(),
			defaultUrl: z.string().nullish(),
			parent: z.json().nullish(),
			children: z.json().nullish(),
			resourceType: z.string().nullish(),
			resourceMeta: z
				.looseObject({
					name: z.string().nullish(),
					icon: z.string().nullish(),
					createdByUser: z
						.looseObject({
							id: reference.nullish(),
							name: z.string().nullish(),
							avatar: z.string().nullish(),
							email: z.string().nullish(),
						})
						.nullish(),
					createdTime: z.string().nullish(),
					lastModifiedByUser: z
						.looseObject({
							id: reference.nullish(),
							name: z.string().nullish(),
							avatar: z.string().nullish(),
							email: z.string().nullish(),
						})
						.nullish(),
					lastModifiedTime: z.string().nullish(),
					publicUrl: z.string().nullish(),
					publishedVersion: numeric.nullish(),
				})
				.nullish(),
		}),
		z.looseObject({
			id: reference.nullish(),
			parentId: reference.nullish(),
			resourceId: reference.nullish(),
			order: numeric.nullish(),
			defaultUrl: z.string().nullish(),
			parent: z.json().nullish(),
			children: z.json().nullish(),
			resourceType: z.string().nullish(),
			resourceMeta: z
				.looseObject({
					name: z.string().nullish(),
					icon: z.string().nullish(),
					createdByUser: z
						.looseObject({
							id: reference.nullish(),
							name: z.string().nullish(),
							avatar: z.string().nullish(),
							email: z.string().nullish(),
						})
						.nullish(),
					createdTime: z.string().nullish(),
					lastModifiedByUser: z
						.looseObject({
							id: reference.nullish(),
							name: z.string().nullish(),
							avatar: z.string().nullish(),
							email: z.string().nullish(),
						})
						.nullish(),
					lastModifiedTime: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
		}),
	]),
	'folders.create': z.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
	}),
	'folders.rename': z.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
	}),
	'folders.delete': z.null(),
	'tables.list': z.array(
		z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			dbTableName: z.string().nullish(),
			description: z.string().nullish(),
			icon: z.string().nullish(),
			order: numeric.nullish(),
			lastModifiedTime: z.string().nullish(),
			defaultViewId: reference.nullish(),
		}),
	),
	'tables.get': z.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
		dbTableName: z.string().nullish(),
		description: z.string().nullish(),
		icon: z.string().nullish(),
		order: numeric.nullish(),
		lastModifiedTime: z.string().nullish(),
		defaultViewId: reference.nullish(),
	}),
	'tables.create': z.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
		dbTableName: z.string().nullish(),
		description: z.string().nullish(),
		icon: z.string().nullish(),
		fields: z.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
				description: z.string().nullish(),
				options: z.json().nullish(),
				meta: z.json().nullish(),
				aiConfig: z.json().nullish(),
				isLookup: z.boolean().nullish(),
				isConditionalLookup: z.boolean().nullish(),
				lookupOptions: z.json().nullish(),
				notNull: z.boolean().nullish(),
				unique: z.boolean().nullish(),
				isPrimary: z.boolean().nullish(),
				isComputed: z.boolean().nullish(),
				isPending: z.boolean().nullish(),
				computeMeta: z
					.looseObject({
						status: z.string().nullish(),
						estimatedComplexity: numeric.nullish(),
						estimatedDirtyRecords: numeric.nullish(),
						startedAt: z.string().nullish(),
						lastDurationMs: numeric.nullish(),
						lastError: z
							.looseObject({
								code: z.string().nullish(),
								message: z.string().nullish(),
								context: z.record(z.string(), z.json()).nullish(),
							})
							.nullish(),
					})
					.nullish(),
				hasError: z.boolean().nullish(),
				cellValueType: z.string().nullish(),
				isMultipleCellValue: z.boolean().nullish(),
				dbFieldType: z.string().nullish(),
				dbFieldName: z.string().nullish(),
				recordRead: z.boolean().nullish(),
				recordCreate: z.boolean().nullish(),
			}),
		),
		views: z.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
				description: z.string().nullish(),
				order: numeric.nullish(),
				options: z.json().nullish(),
				sort: z.json().nullish(),
				filter: z.json().nullish(),
				group: z.json().nullish(),
				isLocked: z.boolean().nullish(),
				shareId: reference.nullish(),
				enableShare: z.boolean().nullish(),
				shareMeta: z
					.looseObject({
						allowCopy: z.boolean().nullish(),
						includeHiddenField: z.boolean().nullish(),
						password: z.string().nullish(),
						includeRecords: z.boolean().nullish(),
						submit: z
							.looseObject({ requireLogin: z.boolean().nullish() })
							.nullish(),
						allowEdit: z.boolean().nullish(),
					})
					.nullish(),
				createdBy: z.string().nullish(),
				lastModifiedBy: z.string().nullish(),
				createdTime: z.string().nullish(),
				lastModifiedTime: z.string().nullish(),
				columnMeta: z.json().nullish(),
				pluginId: reference.nullish(),
			}),
		),
		records: z.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				fields: z.record(z.string(), z.json()).nullish(),
				autoNumber: numeric.nullish(),
				createdTime: z.string().nullish(),
				lastModifiedTime: z.string().nullish(),
				createdBy: z.string().nullish(),
				lastModifiedBy: z.string().nullish(),
				permissions: z.json().nullish(),
				undeletable: z.boolean().nullish(),
			}),
		),
		order: numeric.nullish(),
		lastModifiedTime: z.string().nullish(),
		defaultViewId: reference.nullish(),
	}),
	'tables.rename': z.null(),
	'tables.setDescription': z.null(),
	'tables.setIcon': z.null(),
	'tables.duplicate': z.looseObject({
		id: z.string().nullish(),
		name: z.string().nullish(),
	}),
	'tables.listDependents': z.looseObject({
		dependentFields: z.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
				source: z
					.looseObject({
						id: reference.nullish(),
						name: z.string().nullish(),
						icon: z.string().nullish(),
						base: z
							.looseObject({
								id: reference.nullish(),
								name: z.string().nullish(),
								icon: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
			}),
		),
	}),
	'tables.delete': z.null(),
	'tables.getPermissions': z.looseObject({
		table: z.record(z.string(), z.boolean()).nullish(),
		view: z.record(z.string(), z.boolean()).nullish(),
		record: z.record(z.string(), z.boolean()).nullish(),
		field: z.record(z.string(), z.boolean()).nullish(),
		recordReadFilter: z.json().nullish(),
	}),
	'fields.list': z.array(
		z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			type: z.string().nullish(),
			description: z.string().nullish(),
			options: z.json().nullish(),
			meta: z.json().nullish(),
			aiConfig: z.json().nullish(),
			isLookup: z.boolean().nullish(),
			isConditionalLookup: z.boolean().nullish(),
			lookupOptions: z.json().nullish(),
			notNull: z.boolean().nullish(),
			unique: z.boolean().nullish(),
			isPrimary: z.boolean().nullish(),
			isComputed: z.boolean().nullish(),
			isPending: z.boolean().nullish(),
			computeMeta: z
				.looseObject({
					status: z.string().nullish(),
					estimatedComplexity: numeric.nullish(),
					estimatedDirtyRecords: numeric.nullish(),
					startedAt: z.string().nullish(),
					lastDurationMs: numeric.nullish(),
					lastError: z
						.looseObject({
							code: z.string().nullish(),
							message: z.string().nullish(),
							context: z.record(z.string(), z.json()).nullish(),
						})
						.nullish(),
				})
				.nullish(),
			hasError: z.boolean().nullish(),
			cellValueType: z.string().nullish(),
			isMultipleCellValue: z.boolean().nullish(),
			dbFieldType: z.string().nullish(),
			dbFieldName: z.string().nullish(),
			recordRead: z.boolean().nullish(),
			recordCreate: z.boolean().nullish(),
		}),
	),
	'fields.get': z.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
		type: z.string().nullish(),
		description: z.string().nullish(),
		options: z.json().nullish(),
		meta: z.json().nullish(),
		aiConfig: z.json().nullish(),
		isLookup: z.boolean().nullish(),
		isConditionalLookup: z.boolean().nullish(),
		lookupOptions: z.json().nullish(),
		notNull: z.boolean().nullish(),
		unique: z.boolean().nullish(),
		isPrimary: z.boolean().nullish(),
		isComputed: z.boolean().nullish(),
		isPending: z.boolean().nullish(),
		computeMeta: z
			.looseObject({
				status: z.string().nullish(),
				estimatedComplexity: numeric.nullish(),
				estimatedDirtyRecords: numeric.nullish(),
				startedAt: z.string().nullish(),
				lastDurationMs: numeric.nullish(),
				lastError: z
					.looseObject({
						code: z.string().nullish(),
						message: z.string().nullish(),
						context: z.record(z.string(), z.json()).nullish(),
					})
					.nullish(),
			})
			.nullish(),
		hasError: z.boolean().nullish(),
		cellValueType: z.string().nullish(),
		isMultipleCellValue: z.boolean().nullish(),
		dbFieldType: z.string().nullish(),
		dbFieldName: z.string().nullish(),
		recordRead: z.boolean().nullish(),
		recordCreate: z.boolean().nullish(),
	}),
	'fields.create': z.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
		type: z.string().nullish(),
		description: z.string().nullish(),
		options: z.json().nullish(),
		meta: z.json().nullish(),
		aiConfig: z.json().nullish(),
		isLookup: z.boolean().nullish(),
		isConditionalLookup: z.boolean().nullish(),
		lookupOptions: z.json().nullish(),
		notNull: z.boolean().nullish(),
		unique: z.boolean().nullish(),
		isPrimary: z.boolean().nullish(),
		isComputed: z.boolean().nullish(),
		isPending: z.boolean().nullish(),
		computeMeta: z
			.looseObject({
				status: z.string().nullish(),
				estimatedComplexity: numeric.nullish(),
				estimatedDirtyRecords: numeric.nullish(),
				startedAt: z.string().nullish(),
				lastDurationMs: numeric.nullish(),
				lastError: z
					.looseObject({
						code: z.string().nullish(),
						message: z.string().nullish(),
						context: z.record(z.string(), z.json()).nullish(),
					})
					.nullish(),
			})
			.nullish(),
		hasError: z.boolean().nullish(),
		cellValueType: z.string().nullish(),
		isMultipleCellValue: z.boolean().nullish(),
		dbFieldType: z.string().nullish(),
		dbFieldName: z.string().nullish(),
		recordRead: z.boolean().nullish(),
		recordCreate: z.boolean().nullish(),
	}),
	'fields.update': z.null(),
	'fields.convert': z.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
		type: z.string().nullish(),
		description: z.string().nullish(),
		options: z.json().nullish(),
		meta: z.json().nullish(),
		aiConfig: z.json().nullish(),
		isLookup: z.boolean().nullish(),
		isConditionalLookup: z.boolean().nullish(),
		lookupOptions: z.json().nullish(),
		notNull: z.boolean().nullish(),
		unique: z.boolean().nullish(),
		isPrimary: z.boolean().nullish(),
		isComputed: z.boolean().nullish(),
		isPending: z.boolean().nullish(),
		computeMeta: z
			.looseObject({
				status: z.string().nullish(),
				estimatedComplexity: numeric.nullish(),
				estimatedDirtyRecords: numeric.nullish(),
				startedAt: z.string().nullish(),
				lastDurationMs: numeric.nullish(),
				lastError: z
					.looseObject({
						code: z.string().nullish(),
						message: z.string().nullish(),
						context: z.record(z.string(), z.json()).nullish(),
					})
					.nullish(),
			})
			.nullish(),
		hasError: z.boolean().nullish(),
		cellValueType: z.string().nullish(),
		isMultipleCellValue: z.boolean().nullish(),
		dbFieldType: z.string().nullish(),
		dbFieldName: z.string().nullish(),
		recordRead: z.boolean().nullish(),
		recordCreate: z.boolean().nullish(),
	}),
	'fields.duplicate': z.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
		type: z.string().nullish(),
		description: z.string().nullish(),
		options: z.json().nullish(),
		meta: z.json().nullish(),
		aiConfig: z.json().nullish(),
		isLookup: z.boolean().nullish(),
		isConditionalLookup: z.boolean().nullish(),
		lookupOptions: z.json().nullish(),
		notNull: z.boolean().nullish(),
		unique: z.boolean().nullish(),
		isPrimary: z.boolean().nullish(),
		isComputed: z.boolean().nullish(),
		isPending: z.boolean().nullish(),
		computeMeta: z
			.looseObject({
				status: z.string().nullish(),
				estimatedComplexity: numeric.nullish(),
				estimatedDirtyRecords: numeric.nullish(),
				startedAt: z.string().nullish(),
				lastDurationMs: numeric.nullish(),
				lastError: z
					.looseObject({
						code: z.string().nullish(),
						message: z.string().nullish(),
						context: z.record(z.string(), z.json()).nullish(),
					})
					.nullish(),
			})
			.nullish(),
		hasError: z.boolean().nullish(),
		cellValueType: z.string().nullish(),
		isMultipleCellValue: z.boolean().nullish(),
		dbFieldType: z.string().nullish(),
		dbFieldName: z.string().nullish(),
		recordRead: z.boolean().nullish(),
		recordCreate: z.boolean().nullish(),
	}),
	'fields.listDependents': z.record(
		z.string(),
		z.looseObject({
			workflowNodes: z
				.array(
					z.looseObject({
						id: z.string(),
						name: z.string().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
			authorityMatrixRoles: z
				.array(z.looseObject({ id: z.string(), name: z.string().nullish() }))
				.nullish(),
		}),
	),
	'fields.delete': z.null(),
	'fields.fillWithAi': z.looseObject({
		taskId: reference.nullish(),
		rowCount: numeric.nullish(),
		processedCount: numeric.nullish(),
		isLimited: z.boolean().nullish(),
	}),
	'fields.stopFill': z.null(),
	'views.list': z.array(
		z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			type: z.string().nullish(),
			description: z.string().nullish(),
			order: numeric.nullish(),
			options: z.json().nullish(),
			sort: z.json().nullish(),
			filter: z.json().nullish(),
			group: z.json().nullish(),
			isLocked: z.boolean().nullish(),
			shareId: reference.nullish(),
			enableShare: z.boolean().nullish(),
			shareMeta: z
				.looseObject({
					allowCopy: z.boolean().nullish(),
					includeHiddenField: z.boolean().nullish(),
					password: z.string().nullish(),
					includeRecords: z.boolean().nullish(),
					submit: z
						.looseObject({ requireLogin: z.boolean().nullish() })
						.nullish(),
					allowEdit: z.boolean().nullish(),
				})
				.nullish(),
			createdBy: z.string().nullish(),
			lastModifiedBy: z.string().nullish(),
			createdTime: z.string().nullish(),
			lastModifiedTime: z.string().nullish(),
			columnMeta: z.json().nullish(),
			pluginId: reference.nullish(),
		}),
	),
	'views.get': z.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
		type: z.string().nullish(),
		description: z.string().nullish(),
		order: numeric.nullish(),
		options: z.json().nullish(),
		sort: z.json().nullish(),
		filter: z.json().nullish(),
		group: z.json().nullish(),
		isLocked: z.boolean().nullish(),
		shareId: reference.nullish(),
		enableShare: z.boolean().nullish(),
		shareMeta: z
			.looseObject({
				allowCopy: z.boolean().nullish(),
				includeHiddenField: z.boolean().nullish(),
				password: z.string().nullish(),
				includeRecords: z.boolean().nullish(),
				submit: z
					.looseObject({ requireLogin: z.boolean().nullish() })
					.nullish(),
				allowEdit: z.boolean().nullish(),
			})
			.nullish(),
		createdBy: z.string().nullish(),
		lastModifiedBy: z.string().nullish(),
		createdTime: z.string().nullish(),
		lastModifiedTime: z.string().nullish(),
		columnMeta: z.json().nullish(),
		pluginId: reference.nullish(),
	}),
	'views.create': z.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
		type: z.string().nullish(),
		description: z.string().nullish(),
		order: numeric.nullish(),
		options: z.json().nullish(),
		sort: z.json().nullish(),
		filter: z.json().nullish(),
		group: z.json().nullish(),
		isLocked: z.boolean().nullish(),
		shareId: reference.nullish(),
		enableShare: z.boolean().nullish(),
		shareMeta: z
			.looseObject({
				allowCopy: z.boolean().nullish(),
				includeHiddenField: z.boolean().nullish(),
				password: z.string().nullish(),
				includeRecords: z.boolean().nullish(),
				submit: z
					.looseObject({ requireLogin: z.boolean().nullish() })
					.nullish(),
				allowEdit: z.boolean().nullish(),
			})
			.nullish(),
		createdBy: z.string().nullish(),
		lastModifiedBy: z.string().nullish(),
		createdTime: z.string().nullish(),
		lastModifiedTime: z.string().nullish(),
		columnMeta: z.json().nullish(),
		pluginId: reference.nullish(),
	}),
	'views.rename': z.null(),
	'views.setDescription': z.null(),
	'views.setFilter': z.null(),
	'views.setSort': z.null(),
	'views.setGrouping': z.null(),
	'views.setColumns': z.null(),
	'views.setLocked': z.null(),
	'views.duplicate': z.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
		type: z.string().nullish(),
		description: z.string().nullish(),
		order: numeric.nullish(),
		options: z.json().nullish(),
		sort: z.json().nullish(),
		filter: z.json().nullish(),
		group: z.json().nullish(),
		isLocked: z.boolean().nullish(),
		shareId: reference.nullish(),
		enableShare: z.boolean().nullish(),
		shareMeta: z
			.looseObject({
				allowCopy: z.boolean().nullish(),
				includeHiddenField: z.boolean().nullish(),
				password: z.string().nullish(),
				includeRecords: z.boolean().nullish(),
				submit: z
					.looseObject({ requireLogin: z.boolean().nullish() })
					.nullish(),
				allowEdit: z.boolean().nullish(),
			})
			.nullish(),
		createdBy: z.string().nullish(),
		lastModifiedBy: z.string().nullish(),
		createdTime: z.string().nullish(),
		lastModifiedTime: z.string().nullish(),
		columnMeta: z.json().nullish(),
		pluginId: reference.nullish(),
	}),
	'views.share': z.looseObject({ shareId: reference.nullish() }),
	'views.updateShare': z.null(),
	'views.refreshShare': z.looseObject({ shareId: reference.nullish() }),
	'views.unshare': z.null(),
	'views.delete': z.null(),
	'records.list': z.looseObject({
		records: z.array(record),
		extra: z.looseObject({ nextCursor: z.string().nullish() }).nullish(),
	}),
	'records.get': record,
	'records.create': z.looseObject({ records: z.array(record) }),
	'records.update': record,
	'records.updateMany': z.array(record),
	'records.upsert': z.looseObject({
		results: z.array(
			z.looseObject({
				index: z.number(),
				status: z.string(),
				recordId: z.string().nullish(),
				record: record.nullish(),
			}),
		),
		summary: z
			.looseObject({
				requested: z.number().nullish(),
				created: z.number().nullish(),
				updated: z.number().nullish(),
				unchanged: z.number().nullish(),
				skipped: z.number().nullish(),
			})
			.nullish(),
	}),
	'records.duplicate': z.looseObject({
		records: z.array(record).nullish(),
		id: z.string().nullish(),
	}),
	'records.submitForm': record,
	'records.clickButton': z.looseObject({
		runId: z.string().nullish(),
		tableId: z.string().nullish(),
		fieldId: z.string().nullish(),
		record: record.nullish(),
	}),
	'records.resetButton': record,
	'records.fillWithAi': z.looseObject({ status: z.string().nullish() }),
	'records.getHistory': z.looseObject({
		historyList: z.array(
			z.looseObject({
				id: reference.nullish(),
				tableId: reference.nullish(),
				recordId: reference.nullish(),
				fieldId: reference.nullish(),
				before: z.json().nullish(),
				after: z.json().nullish(),
				createdTime: z.string().nullish(),
				createdBy: z.string().nullish(),
			}),
		),
		userMap: z.json().nullish(),
		nextCursor: z.string().nullish(),
	}),
	'records.listHistory': z.looseObject({
		historyList: z.array(
			z.looseObject({
				id: reference.nullish(),
				tableId: reference.nullish(),
				recordId: reference.nullish(),
				fieldId: reference.nullish(),
				before: z.json().nullish(),
				after: z.json().nullish(),
				createdTime: z.string().nullish(),
				createdBy: z.string().nullish(),
			}),
		),
		userMap: z.json().nullish(),
		nextCursor: z.string().nullish(),
	}),
	'records.listFieldUsers': z.array(
		z.looseObject({
			userId: reference.nullish(),
			userName: z.string().nullish(),
			email: z.string().nullish(),
			avatar: z.string().nullish(),
		}),
	),
	'records.delete': z.null(),
	'records.deleteMany': z.null(),
	'totals.get': z.array(
		z.looseObject({
			aggregations: z
				.array(
					z.looseObject({
						fieldId: reference.nullish(),
						total: z
							.looseObject({
								value: z.json().nullish(),
								aggFunc: z.string().nullish(),
							})
							.nullish(),
						group: z.json().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'totals.countRecords': z.looseObject({ rowCount: numeric.nullish() }),
	'totals.countByGroup': z
		.array(
			z.union([
				z.looseObject({
					id: reference.nullish(),
					type: numeric.nullish(),
					depth: numeric.nullish(),
					value: z.json().nullish(),
					isCollapsed: z.boolean().nullish(),
				}),
				z.looseObject({ type: numeric.nullish(), count: numeric.nullish() }),
			]),
		)
		.nullable(),
	'comments.list': z.looseObject({
		comments: z.array(
			z.looseObject({
				id: reference.nullish(),
				content: z
					.array(
						z.union([
							z.looseObject({
								type: z.string().nullish(),
								value: z.json().nullish(),
								children: z.json().nullish(),
							}),
							z.looseObject({
								type: z.string().nullish(),
								value: z.json().nullish(),
								path: z.string().nullish(),
								width: numeric.nullish(),
								url: z.string().nullish(),
							}),
						]),
					)
					.nullish(),
				createdBy: z
					.looseObject({
						id: reference.nullish(),
						name: z.string().nullish(),
						avatar: z.string().nullish(),
					})
					.nullish(),
				reaction: z
					.array(
						z.looseObject({
							reaction: z.string().nullish(),
							user: z
								.array(
									z.looseObject({
										id: reference.nullish(),
										name: z.string().nullish(),
										avatar: z.string().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
				createdTime: z.string().nullish(),
				lastModifiedTime: z.string().nullish(),
				quoteId: reference.nullish(),
				deletedTime: z.string().nullish(),
			}),
		),
		nextCursor: z.string().nullish(),
	}),
	'comments.count': z.array(
		z.looseObject({ recordId: reference.nullish(), count: numeric.nullish() }),
	),
	'comments.create': z.null(),
	'comments.update': z.null(),
	'comments.delete': z.null(),
	'comments.addReaction': z.null(),
	'comments.removeReaction': z.null(),
	'comments.follow': z.null(),
	'comments.unfollow': z.null(),
	'trash.listItems': z.looseObject({
		trashItems: z.array(
			z.union([
				z.looseObject({
					id: reference.nullish(),
					resourceId: reference.nullish(),
					resourceType: z.string().nullish(),
					deletedTime: z.string().nullish(),
					deletedBy: z.string().nullish(),
				}),
				z.looseObject({
					id: reference.nullish(),
					resourceIds: z.array(z.string()).nullish(),
					totalResourceCount: numeric.nullish(),
					resourceType: z.string().nullish(),
					deletedTime: z.string().nullish(),
					deletedBy: z.string().nullish(),
				}),
			]),
		),
		userMap: z.json().nullish(),
		resourceMap: z.json().nullish(),
		nextCursor: z.string().nullish(),
	}),
	'trash.listRecords': z.looseObject({
		items: z.array(
			z.looseObject({
				id: reference.nullish(),
				recordId: reference.nullish(),
				record: z
					.looseObject({
						id: reference.nullish(),
						name: z.string().nullish(),
						fields: z.record(z.string(), z.json()).nullish(),
						autoNumber: numeric.nullish(),
						createdTime: z.string().nullish(),
						lastModifiedTime: z.string().nullish(),
						createdBy: z.string().nullish(),
						lastModifiedBy: z.string().nullish(),
						permissions: z.json().nullish(),
						undeletable: z.boolean().nullish(),
					})
					.nullish(),
				deletedTime: z.string().nullish(),
				deletedBy: z.string().nullish(),
				recordCreatedTime: z.string().nullish(),
				recordCreatedBy: z.string().nullish(),
				recordLastModifiedTime: z.string().nullish(),
				recordLastModifiedBy: z.string().nullish(),
			}),
		),
		userMap: z.json().nullish(),
		nextCursor: z.string().nullish(),
	}),
	'trash.restore': z.null(),
	'dashboards.list': z.array(
		z.union([
			z.looseObject({ id: z.string(), name: z.string().nullish() }),
			z.array(z.looseObject({ id: z.string(), name: z.string().nullish() })),
		]),
	),
	'dashboards.get': z.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
		layout: z
			.array(
				z.looseObject({
					pluginInstallId: reference.nullish(),
					x: numeric.nullish(),
					y: numeric.nullish(),
					w: numeric.nullish(),
					h: numeric.nullish(),
				}),
			)
			.nullish(),
		pluginMap: z
			.record(
				z.string(),
				z.looseObject({
					id: reference.nullish(),
					pluginInstallId: reference.nullish(),
					name: z.string().nullish(),
					url: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'dashboards.create': z.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
	}),
	'dashboards.rename': z.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
	}),
	'dashboards.delete': z.null(),
	'automations.list': z.array(automation),
	'automations.get': automation,
	'automations.setActive': z.null(),
	'automations.listRuns': z.looseObject({
		rowCount: numeric.nullish(),
		runs: z.array(
			z.looseObject({
				id: reference.nullish(),
				status: z.string().nullish(),
				errorMsg: z.json().nullish(),
				spent: numeric.nullish(),
				createdTime: z.string().nullish(),
				retryOfRunId: reference.nullish(),
				snapshotId: reference.nullish(),
			}),
		),
		nextCursor: z.string().nullish(),
	}),
	'automations.getRun': z.array(
		z.looseObject({
			id: reference.nullish(),
			status: z.string().nullish(),
			nodeId: reference.nullish(),
			nodeType: z.string().nullish(),
			nodeName: z.string().nullish(),
			nodeCategory: z.string().nullish(),
			createdTime: z.string().nullish(),
			testedTime: z.string().nullish(),
			spent: numeric.nullish(),
			outputRaw: z.json().nullish(),
			outputVariables: z.json().nullish(),
			errorMsg: z.json().nullish(),
		}),
	),
	'automations.rerun': z.looseObject({ newRunId: reference.nullish() }),
	'automations.delete': z.null(),
	'routines.list': z.array(
		z.looseObject({
			id: reference.nullish(),
			baseId: reference.nullish(),
			name: z.string().nullish(),
			status: z.string().nullish(),
			currentSnapshotId: reference.nullish(),
			config: z.json().nullish(),
			hasDraft: z.boolean().nullish(),
			createdBy: z.string().nullish(),
			createdTime: z.string().nullish(),
			lastModifiedBy: z.string().nullish(),
			lastModifiedTime: z.string().nullish(),
			nextRunAt: z.string().nullish(),
			alertContact: z
				.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					email: z.string().nullish(),
					avatar: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'routines.get': z.looseObject({
		id: reference.nullish(),
		baseId: reference.nullish(),
		name: z.string().nullish(),
		status: z.string().nullish(),
		currentSnapshotId: reference.nullish(),
		config: z.json().nullish(),
		hasDraft: z.boolean().nullish(),
		createdBy: z.string().nullish(),
		createdTime: z.string().nullish(),
		lastModifiedBy: z.string().nullish(),
		lastModifiedTime: z.string().nullish(),
		nextRunAt: z.string().nullish(),
		alertContact: z
			.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				email: z.string().nullish(),
				avatar: z.string().nullish(),
			})
			.nullish(),
	}),
	'routines.listRuns': z.looseObject({
		runs: z.array(
			z.looseObject({
				id: reference.nullish(),
				routineId: reference.nullish(),
				snapshotId: reference.nullish(),
				chatId: reference.nullish(),
				status: z.string().nullish(),
				errorMsg: z.json().nullish(),
				plannedAt: z.string().nullish(),
				startedAt: z.string().nullish(),
				finishedAt: z.string().nullish(),
				spent: numeric.nullish(),
				createdTime: z.string().nullish(),
			}),
		),
		nextCursor: z.string().nullish(),
	}),
	'routines.getRun': z.looseObject({
		id: reference.nullish(),
		routineId: reference.nullish(),
		snapshotId: reference.nullish(),
		chatId: reference.nullish(),
		status: z.string().nullish(),
		errorMsg: z.json().nullish(),
		plannedAt: z.string().nullish(),
		startedAt: z.string().nullish(),
		finishedAt: z.string().nullish(),
		spent: numeric.nullish(),
		createdTime: z.string().nullish(),
		lastAssistantText: z.string().nullish(),
	}),
	'routines.activate': z.looseObject({
		id: reference.nullish(),
		baseId: reference.nullish(),
		name: z.string().nullish(),
		status: z.string().nullish(),
		currentSnapshotId: reference.nullish(),
		config: z.json().nullish(),
		hasDraft: z.boolean().nullish(),
		createdBy: z.string().nullish(),
		createdTime: z.string().nullish(),
		lastModifiedBy: z.string().nullish(),
		lastModifiedTime: z.string().nullish(),
		nextRunAt: z.string().nullish(),
		alertContact: z
			.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				email: z.string().nullish(),
				avatar: z.string().nullish(),
			})
			.nullish(),
	}),
	'routines.pause': z.looseObject({
		id: reference.nullish(),
		baseId: reference.nullish(),
		name: z.string().nullish(),
		status: z.string().nullish(),
		currentSnapshotId: reference.nullish(),
		config: z.json().nullish(),
		hasDraft: z.boolean().nullish(),
		createdBy: z.string().nullish(),
		createdTime: z.string().nullish(),
		lastModifiedBy: z.string().nullish(),
		lastModifiedTime: z.string().nullish(),
		nextRunAt: z.string().nullish(),
		alertContact: z
			.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				email: z.string().nullish(),
				avatar: z.string().nullish(),
			})
			.nullish(),
	}),
	'routines.runNow': z.looseObject({ runId: reference.nullish() }),
	'spaces.list': z.array(
		z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			avatar: z.string().nullish(),
			role: z.string().nullish(),
			organization: z
				.looseObject({ id: reference.nullish(), name: z.string().nullish() })
				.nullish(),
			dataDb: z.json().nullish(),
		}),
	),
	'spaces.search': z.looseObject({
		list: z.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
				icon: z.string().nullish(),
				baseId: reference.nullish(),
				baseName: z.string().nullish(),
				createdTime: z.string().nullish(),
				createdUser: z
					.looseObject({
						id: reference.nullish(),
						name: z.string().nullish(),
						avatar: z.string().nullish(),
					})
					.nullish(),
			}),
		),
		total: numeric.nullish(),
		nextCursor: z.string().nullish(),
	}),
	'spaces.listCollaborators': z.looseObject({
		collaborators: z.array(
			z.union([
				z.looseObject({
					userId: reference.nullish(),
					userName: z.string().nullish(),
					email: z.string().nullish(),
					role: z.string().nullish(),
					avatar: z.string().nullish(),
					createdTime: z.string().nullish(),
					lastSignTime: z.string().nullish(),
					type: z.string().nullish(),
					resourceType: z.string().nullish(),
					isSystem: z.boolean().nullish(),
					billable: z.boolean().nullish(),
					base: z
						.looseObject({
							id: reference.nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
				}),
				z.looseObject({
					departmentId: reference.nullish(),
					departmentName: z.string().nullish(),
					role: z.string().nullish(),
					createdTime: z.string().nullish(),
					type: z.string().nullish(),
					resourceType: z.string().nullish(),
					base: z
						.looseObject({
							id: reference.nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
				}),
			]),
		),
		uniqTotal: numeric.nullish(),
		total: numeric.nullish(),
	}),
	'spaces.create': z.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
	}),
	'spaces.rename': z.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
	}),
	'spaces.invite': z.record(z.string(), z.json()),
	'spaces.setRole': z.null(),
	'spaces.removeCollaborator': z.null(),
	'spaces.delete': z.null(),
	'notifications.send': z.looseObject({ status: z.string().nullish() }),
};
