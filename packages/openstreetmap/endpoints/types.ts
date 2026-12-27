import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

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
// Ids go up to 64 bits, so a long one can come as text.
const osmId = z.union([
	z.number().int().positive(),
	z.string().regex(/^[1-9]\d{0,18}$/),
]);
const newId = z
	.number()
	.int()
	.negative()
	.describe(
		'A number of your own below 0, to name a new element in the same upload.',
	);
const anyId = z.union([osmId, newId]);
const kind = z
	.enum(['node', 'way', 'relation'])
	.describe(
		'node is a point, way a line or an area, relation a group such as a bus route.',
	);
const lat = z.number().min(-90).max(90);
const lon = z.number().min(-180).max(180);
// XML cannot hold control characters.
const short = z
	.string()
	.max(255)
	.refine(
		(v) => !/[\x00-\x08\x0b\x0c\x0e-\x1f\ufffe\uffff]/.test(v),
		'It holds a control character',
	);
const tags = z
	.record(short.min(1), short.min(1))
	.describe(
		'Such as {"amenity":"cafe","name":"Blue Door"}. The wiki of OpenStreetMap says which tags mean what.',
	);
const nodeRefs = (id: typeof osmId | typeof anyId) =>
	z
		.array(id)
		.min(1)
		.max(2000)
		.describe(
			'The nodes in their order. An area ends with the node it starts with.',
		);
const memberList = (id: typeof osmId | typeof anyId) =>
	z
		.array(z.strictObject({ type: kind, ref: id, role: short.optional() }))
		.min(1)
		.max(32000);
// A change replaces the whole element, so nothing can be left out of it.
const whole =
	'The whole list as it should be. What is missing is taken off the map.';
const elementToCreate = z.union([
	z.strictObject({ type: z.literal('node'), lat, lon, tags: tags.optional() }),
	z.strictObject({ type: z.literal('way'), nodes: nodeRefs(osmId), tags }),
	z.strictObject({
		type: z.literal('relation'),
		members: memberList(osmId),
		tags,
	}),
]);
const version = z
	.number()
	.int()
	.positive()
	.describe(
		'The version you read. If somebody changed it since, nothing is changed.',
	);
const elementToChange = z.union([
	z.strictObject({
		type: z.literal('node'),
		id: osmId,
		version,
		lat,
		lon,
		tags: tags.describe(whole),
	}),
	z.strictObject({
		type: z.literal('way'),
		id: osmId,
		version,
		nodes: nodeRefs(osmId),
		tags: tags.describe(whole),
	}),
	z.strictObject({
		type: z.literal('relation'),
		id: osmId,
		version,
		members: memberList(osmId),
		tags: tags.describe(whole),
	}),
]);
const elementToDelete = z.union([
	z.strictObject({ type: z.literal('node'), id: osmId, version, lat, lon }),
	z.strictObject({ type: z.enum(['way', 'relation']), id: osmId, version }),
]);
const uploadCreate = z.union([
	z.strictObject({
		type: z.literal('node'),
		id: newId,
		lat,
		lon,
		tags: tags.optional(),
	}),
	z.strictObject({
		type: z.literal('way'),
		id: newId,
		nodes: nodeRefs(anyId),
		tags,
	}),
	z.strictObject({
		type: z.literal('relation'),
		id: newId,
		members: memberList(anyId),
		tags,
	}),
]);
const uploadChange = z.union([
	z.strictObject({
		type: z.literal('node'),
		id: osmId,
		version,
		lat,
		lon,
		tags: tags.describe(whole),
	}),
	z.strictObject({
		type: z.literal('way'),
		id: osmId,
		version,
		nodes: nodeRefs(anyId),
		tags: tags.describe(whole),
	}),
	z.strictObject({
		type: z.literal('relation'),
		id: osmId,
		version,
		members: memberList(anyId),
		tags: tags.describe(whole),
	}),
]);
const box = z
	.strictObject({ west: lon, south: lat, east: lon, north: lat })
	.refine(
		(b) => b.west < b.east && b.south < b.north,
		'west has to be below east, and south below north',
	);
type Box = z.infer<typeof box>;
const sized = (most: number) => (b: Box) =>
	(b.east - b.west) * (b.north - b.south) <= most;
const smallBox = box
	.refine(sized(0.25), 'At most 0.25 square degrees')
	.describe(
		'An area in degrees, at most 0.25 square degrees. A few streets are about 0.01 wide.',
	);
const noteBox = box
	.refine(sized(25), 'At most 25 square degrees')
	.describe('An area in degrees, at most 25 square degrees.');
const attributed = {
	attribution: z.string().optional(),
	license: z.string().optional(),
	copyright: z.string().optional(),
};
const mapElement = z.looseObject({
	type: z.string(),
	id: z.number(),
	lat: z.number().optional(),
	lon: z.number().optional(),
	version: z.number().optional(),
	visible: z.boolean().optional(),
	changeset: z.number().optional(),
	timestamp: z.string().optional(),
	user: z.string().optional(),
	uid: z.number().optional(),
	tags: z.record(z.string(), z.string()).optional(),
	nodes: z.array(z.number()).optional(),
	members: z
		.array(
			z.looseObject({ type: z.string(), ref: z.number(), role: z.string() }),
		)
		.optional(),
});
const elementsReply = z.looseObject({
	...attributed,
	elements: z.array(mapElement),
});
const comment = z.looseObject({
	id: z.number().optional(),
	date: z.string().optional(),
	uid: z.number().optional(),
	user: z.string().optional(),
	text: z.string().optional(),
});
const changesetRecord = z.looseObject({
	id: z.number(),
	created_at: z.string().optional(),
	closed_at: z.string().optional(),
	open: z.boolean().optional(),
	user: z.string().optional(),
	uid: z.number().optional(),
	changes_count: z.number().optional(),
	comments_count: z.number().optional(),
	tags: z.record(z.string(), z.string()).optional(),
	comments: z.array(comment).optional(),
});
const noteRecord = z.looseObject({
	type: z.literal('Feature'),
	geometry: z.looseObject({ coordinates: z.array(z.number()) }),
	properties: z.looseObject({
		id: z.number(),
		status: z.string(),
		date_created: z.string().optional(),
		closed_at: z.string().nullish(),
		comments: z.array(
			z.looseObject({
				date: z.string().optional(),
				user: z.string().optional(),
				action: z.string().optional(),
				text: z.string().nullish(),
			}),
		),
	}),
});
const userRecord = z.looseObject({
	id: z.number(),
	display_name: z.string(),
	account_created: z.string().optional(),
	description: z.string().nullish(),
	changesets: z.looseObject({ count: z.number() }).optional(),
});
const traceRecord = z.looseObject({
	id: z.number(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	visibility: z.string().optional(),
	pending: z.boolean().optional(),
	timestamp: z.string().optional(),
	user: z.string().optional(),
});
const when = z
	.string()
	.regex(
		/^\d{4}-\d\d-\d\d(T([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?(Z|[+-]\d\d:\d\d)?)?$/,
		'Use a date such as 2027-01-31 or 2027-01-31T09:00:00Z',
	)
	.refine(exists, 'Use a date that exists');
// The examples in the docs stand in for words of the person, and are never sent.
const own = (v: string) => !/^\s*<[^<>]*>\s*$/.test(v);
const said = short.min(1).refine(own, 'Put your own words here');
const longText = z
	.string()
	.trim()
	.min(1)
	.max(2000)
	.refine(own, 'Put your own words here');

const mapGetAreaInput = z.strictObject({ bbox: smallBox });
const elementsGetInput = z.strictObject({ type: kind, id: osmId });
const elementsGetFullInput = z.strictObject({
	type: z.enum(['way', 'relation']),
	id: osmId,
});
const elementsGetNodesInput = z.strictObject({
	nodes: z.array(osmId).min(1).max(200),
});
const elementsGetWaysInput = z.strictObject({
	ways: z.array(osmId).min(1).max(200),
});
const elementsGetRelationsInput = z.strictObject({
	relations: z.array(osmId).min(1).max(200),
});
const elementsGetVersionInput = z.strictObject({
	type: kind,
	id: osmId,
	version: z.number().int().positive(),
});
const elementsGetHistoryInput = z.strictObject({ type: kind, id: osmId });
const elementsListRelationsInput = z.strictObject({ type: kind, id: osmId });
const elementsListWaysInput = z.strictObject({ id: osmId });
const changesetsListInput = z
	.strictObject({
		bbox: box.optional(),
		user: osmId.optional(),
		display_name: z.string().min(1).optional(),
		from: when.optional().describe('Opened at or after this time.'),
		to: when.optional().describe('Opened before this time. Only beside from.'),
		open: z.literal(true).optional(),
		closed: z.literal(true).optional(),
		changesets: z
			.array(osmId)
			.min(1)
			.max(100)
			.optional()
			.describe('Only these.'),
		order: z.enum(['newest', 'oldest']).optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'100 when it is left out. For more, take the created_at of the last one as to, with an early from.',
			),
	})
	.refine((v) => v.to === undefined || v.from !== undefined, {
		path: ['from'],
		message: 'Give from beside to, or to has no effect',
	})
	.refine((v) => v.user === undefined || v.display_name === undefined, {
		path: ['display_name'],
		message: 'Give user or display_name, not both',
	})
	.refine((v) => !v.open || !v.closed, {
		path: ['closed'],
		message: 'open and closed exclude each other',
	});
const changesetsGetInput = z.strictObject({
	changeset_id: osmId,
	include_discussion: z.boolean().optional(),
});
const changesetsGetChangesInput = z.strictObject({ changeset_id: osmId });
const changesetsListCommentsInput = z
	.strictObject({
		display_name: z.string().min(1).optional(),
		user: osmId.optional(),
		from: when.optional(),
		to: when.optional().describe('Only beside from.'),
	})
	.refine((v) => v.to === undefined || v.from !== undefined, {
		path: ['from'],
		message: 'Give from beside to, or to has no effect',
	})
	.refine((v) => v.user === undefined || v.display_name === undefined, {
		path: ['display_name'],
		message: 'Give user or display_name, not both',
	});
const changesetsOpenInput = z
	.strictObject({
		comment: said,
		source: said
			.optional()
			.describe(
				'Such as survey, local knowledge or the name of an aerial photo. Never another map: that is not allowed.',
			),
		tags: tags.optional(),
	})
	.refine(
		(v) =>
			!Object.keys(v.tags ?? {}).some((name) =>
				['comment', 'source', 'created_by'].includes(name),
			),
		{
			path: ['tags'],
			message:
				'comment and source have fields of their own, and created_by is set for you',
		},
	);
const changesetsCloseInput = z.strictObject({ changeset_id: osmId });
const changesetsUploadInput = z
	.strictObject({
		changeset_id: osmId,
		create: z.array(uploadCreate).min(1).optional(),
		modify: z.array(uploadChange).min(1).optional(),
		delete: z.array(elementToDelete).min(1).optional(),
		skip_used: z
			.boolean()
			.optional()
			.describe(
				'Leave out deletes of elements that others still use or that are gone already. The reply marks them with skipped. Without it the whole upload is refused.',
			),
	})
	.refine((v) => [v.create, v.modify, v.delete].some((x) => x?.length), {
		path: ['create'],
		message: 'Give something to create, modify or delete',
	})
	.refine(
		(v) =>
			(v.create?.length ?? 0) +
				(v.modify?.length ?? 0) +
				(v.delete?.length ?? 0) <=
			50,
		{ path: ['create'], message: 'At most 50 elements in one upload' },
	)
	.refine(
		(v) =>
			new Set((v.create ?? []).map((x) => x.id)).size ===
			(v.create ?? []).length,
		{ path: ['create'], message: 'Each new element needs an ID of its own' },
	);
const changesetsCommentInput = z.strictObject({
	changeset_id: osmId,
	body: z.strictObject({ text: longText }),
});
const changesetsSubscribeInput = z.strictObject({ changeset_id: osmId });
const changesetsUnsubscribeInput = z.strictObject({ changeset_id: osmId });
const elementsCreateInput = z.strictObject({
	changeset_id: osmId.describe('Your open changeset, from changesets.open.'),
	element: elementToCreate,
});
const elementsUpdateInput = z.strictObject({
	changeset_id: osmId.describe('Your open changeset, from changesets.open.'),
	element: elementToChange,
});
const elementsDeleteInput = z.strictObject({
	changeset_id: osmId.describe('Your open changeset, from changesets.open.'),
	element: elementToDelete,
});
const notesListInput = z.strictObject({
	bbox: noteBox,
	limit: z
		.number()
		.int()
		.min(1)
		.max(10000)
		.optional()
		.describe('100 when it is left out.'),
	closed: z
		.number()
		.int()
		.min(-1)
		.optional()
		.describe(
			'How many days a note may be closed: 0 for open ones only, -1 for all. The default is 7.',
		),
});
const notesGetInput = z.strictObject({ note_id: osmId });
const notesSearchInput = z
	.strictObject({
		q: z.string().min(1).optional(),
		display_name: z.string().min(1).optional(),
		user: osmId.optional(),
		bbox: noteBox.optional(),
		from: when.optional(),
		to: when.optional().describe('Only beside from.'),
		sort: z
			.enum(['created_at', 'updated_at'])
			.optional()
			.describe('Also the time that from and to look at.'),
		order: z.enum(['newest', 'oldest']).optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.max(10000)
			.optional()
			.describe('100 when it is left out.'),
		closed: z
			.number()
			.int()
			.min(-1)
			.optional()
			.describe(
				'How many days a note may be closed: 0 for open ones only, -1 for all. The default is 7.',
			),
	})
	.refine((v) => v.to === undefined || v.from !== undefined, {
		path: ['from'],
		message: 'Give from beside to, or to has no effect',
	})
	.refine((v) => v.user === undefined || v.display_name === undefined, {
		path: ['display_name'],
		message: 'Give user or display_name, not both',
	});
const notesCreateInput = z.strictObject({
	body: z.strictObject({
		lat,
		lon,
		text: longText.describe(
			'What is wrong, in the words of the person. Name the app it comes from.',
		),
	}),
});
const notesCommentInput = z.strictObject({
	note_id: osmId,
	text: longText.describe("Public. It can't be deleted."),
});
const notesCloseInput = z.strictObject({
	note_id: osmId,
	text: longText.optional().describe('Public: what was done.'),
});
const notesReopenInput = z.strictObject({
	note_id: osmId,
	text: longText.optional().describe('Public: what is still wrong.'),
});
const notesSubscribeInput = z.strictObject({ note_id: osmId });
const notesUnsubscribeInput = z.strictObject({ note_id: osmId });
const tracesListPointsInput = z.strictObject({
	bbox: smallBox,
	page: z
		.number()
		.int()
		.min(0)
		.default(0)
		.describe('From 0, which is the default. Go on until no points come.'),
});
const tracesGetInput = z.strictObject({ trace_id: osmId });
const tracesDownloadInput = z.strictObject({ trace_id: osmId });
const tracesListMineInput = z.strictObject({});
const tracesUploadInput = z.strictObject({
	body: z.strictObject({
		file: FileInputSchema,
		description: said,
		tags: short.optional().describe('Words with commas between them.'),
		visibility: z.enum(['identifiable', 'trackable']),
	}),
});
const tracesDeleteInput = z.strictObject({ trace_id: osmId });
const usersGetInput = z.strictObject({ user_id: osmId });
const usersListInput = z.strictObject({
	users: z.array(osmId).min(1).max(100),
});
const usersGetMeInput = z.strictObject({});
const usersListMyBlocksInput = z.strictObject({});
const serverGetPermissionsInput = z.strictObject({});
const serverGetCapabilitiesInput = z.strictObject({});
export const openstreetmapEndpointInputSchemas: {
	'map.getArea': typeof mapGetAreaInput;
	'elements.get': typeof elementsGetInput;
	'elements.getFull': typeof elementsGetFullInput;
	'elements.getNodes': typeof elementsGetNodesInput;
	'elements.getWays': typeof elementsGetWaysInput;
	'elements.getRelations': typeof elementsGetRelationsInput;
	'elements.getVersion': typeof elementsGetVersionInput;
	'elements.getHistory': typeof elementsGetHistoryInput;
	'elements.listRelations': typeof elementsListRelationsInput;
	'elements.listWays': typeof elementsListWaysInput;
	'changesets.list': typeof changesetsListInput;
	'changesets.get': typeof changesetsGetInput;
	'changesets.getChanges': typeof changesetsGetChangesInput;
	'changesets.listComments': typeof changesetsListCommentsInput;
	'changesets.open': typeof changesetsOpenInput;
	'changesets.close': typeof changesetsCloseInput;
	'changesets.upload': typeof changesetsUploadInput;
	'changesets.comment': typeof changesetsCommentInput;
	'changesets.subscribe': typeof changesetsSubscribeInput;
	'changesets.unsubscribe': typeof changesetsUnsubscribeInput;
	'elements.create': typeof elementsCreateInput;
	'elements.update': typeof elementsUpdateInput;
	'elements.delete': typeof elementsDeleteInput;
	'notes.list': typeof notesListInput;
	'notes.get': typeof notesGetInput;
	'notes.search': typeof notesSearchInput;
	'notes.create': typeof notesCreateInput;
	'notes.comment': typeof notesCommentInput;
	'notes.close': typeof notesCloseInput;
	'notes.reopen': typeof notesReopenInput;
	'notes.subscribe': typeof notesSubscribeInput;
	'notes.unsubscribe': typeof notesUnsubscribeInput;
	'traces.listPoints': typeof tracesListPointsInput;
	'traces.get': typeof tracesGetInput;
	'traces.download': typeof tracesDownloadInput;
	'traces.listMine': typeof tracesListMineInput;
	'traces.upload': typeof tracesUploadInput;
	'traces.delete': typeof tracesDeleteInput;
	'users.get': typeof usersGetInput;
	'users.list': typeof usersListInput;
	'users.getMe': typeof usersGetMeInput;
	'users.listMyBlocks': typeof usersListMyBlocksInput;
	'server.getPermissions': typeof serverGetPermissionsInput;
	'server.getCapabilities': typeof serverGetCapabilitiesInput;
} = {
	'map.getArea': mapGetAreaInput,
	'elements.get': elementsGetInput,
	'elements.getFull': elementsGetFullInput,
	'elements.getNodes': elementsGetNodesInput,
	'elements.getWays': elementsGetWaysInput,
	'elements.getRelations': elementsGetRelationsInput,
	'elements.getVersion': elementsGetVersionInput,
	'elements.getHistory': elementsGetHistoryInput,
	'elements.listRelations': elementsListRelationsInput,
	'elements.listWays': elementsListWaysInput,
	'changesets.list': changesetsListInput,
	'changesets.get': changesetsGetInput,
	'changesets.getChanges': changesetsGetChangesInput,
	'changesets.listComments': changesetsListCommentsInput,
	'changesets.open': changesetsOpenInput,
	'changesets.close': changesetsCloseInput,
	'changesets.upload': changesetsUploadInput,
	'changesets.comment': changesetsCommentInput,
	'changesets.subscribe': changesetsSubscribeInput,
	'changesets.unsubscribe': changesetsUnsubscribeInput,
	'elements.create': elementsCreateInput,
	'elements.update': elementsUpdateInput,
	'elements.delete': elementsDeleteInput,
	'notes.list': notesListInput,
	'notes.get': notesGetInput,
	'notes.search': notesSearchInput,
	'notes.create': notesCreateInput,
	'notes.comment': notesCommentInput,
	'notes.close': notesCloseInput,
	'notes.reopen': notesReopenInput,
	'notes.subscribe': notesSubscribeInput,
	'notes.unsubscribe': notesUnsubscribeInput,
	'traces.listPoints': tracesListPointsInput,
	'traces.get': tracesGetInput,
	'traces.download': tracesDownloadInput,
	'traces.listMine': tracesListMineInput,
	'traces.upload': tracesUploadInput,
	'traces.delete': tracesDeleteInput,
	'users.get': usersGetInput,
	'users.list': usersListInput,
	'users.getMe': usersGetMeInput,
	'users.listMyBlocks': usersListMyBlocksInput,
	'server.getPermissions': serverGetPermissionsInput,
	'server.getCapabilities': serverGetCapabilitiesInput,
};
const mapGetAreaOutput = elementsReply;
const elementsGetOutput = elementsReply;
const elementsGetFullOutput = elementsReply;
const elementsGetNodesOutput = elementsReply;
const elementsGetWaysOutput = elementsReply;
const elementsGetRelationsOutput = elementsReply;
const elementsGetVersionOutput = elementsReply;
const elementsGetHistoryOutput = elementsReply;
const elementsListRelationsOutput = elementsReply;
const elementsListWaysOutput = elementsReply;
const changesetsListOutput = z.looseObject({
	...attributed,
	changesets: z.array(changesetRecord),
});
const changesetsGetOutput = z.looseObject({
	...attributed,
	changeset: changesetRecord,
});
const changesetsGetChangesOutput = z.string().describe('XML');
const changesetsListCommentsOutput = z.looseObject({
	...attributed,
	comments: z.array(comment),
});
const changesetsOpenOutput = z.strictObject({
	changeset_id: z.number().int().positive(),
});
const changesetsCloseOutput = z.null();
const changesetsUploadOutput = z.strictObject({
	results: z
		.array(
			z.looseObject({
				type: z.string(),
				old_id: z.number().optional(),
				new_id: z.number().optional(),
				new_version: z.number().optional(),
				skipped: z.literal(true).optional(),
			}),
		)
		.min(1),
});
const changesetsCommentOutput = z.looseObject({ changeset: changesetRecord });
const changesetsSubscribeOutput = z.looseObject({}).nullable();
const changesetsUnsubscribeOutput = z.looseObject({}).nullable();
const elementsCreateOutput = z.strictObject({
	id: z.number().int().positive(),
});
const elementsUpdateOutput = z.strictObject({
	version: z.number().int().positive(),
});
const elementsDeleteOutput = z.strictObject({
	version: z.number().int().positive(),
});
const notesListOutput = z.looseObject({
	type: z.literal('FeatureCollection'),
	features: z.array(noteRecord),
});
const notesGetOutput = noteRecord;
const notesSearchOutput = z.looseObject({
	type: z.literal('FeatureCollection'),
	features: z.array(noteRecord),
});
const notesCreateOutput = noteRecord;
const notesCommentOutput = noteRecord;
const notesCloseOutput = noteRecord;
const notesReopenOutput = noteRecord;
const notesSubscribeOutput = z.null();
const notesUnsubscribeOutput = z.null();
const tracesListPointsOutput = z.string().describe('GPX, an XML document');
const tracesGetOutput = z.looseObject({ trace: traceRecord });
const tracesDownloadOutput = FileOutputSchema;
const tracesListMineOutput = z.looseObject({ traces: z.array(traceRecord) });
const tracesUploadOutput = z.strictObject({
	trace_id: z.number().int().positive(),
});
const tracesDeleteOutput = z.null();
const usersGetOutput = z.looseObject({ user: userRecord });
const usersListOutput = z.looseObject({
	users: z.array(z.looseObject({ user: userRecord })),
});
const usersGetMeOutput = z.looseObject({ user: userRecord });
const usersListMyBlocksOutput = z.looseObject({
	user_blocks: z.array(
		z.looseObject({
			id: z.number(),
			ends_at: z.string().optional(),
			needs_view: z.boolean().optional(),
		}),
	),
});
const serverGetPermissionsOutput = z.looseObject({
	permissions: z.array(z.string()),
});
const serverGetCapabilitiesOutput = z.looseObject({
	api: z.looseObject({ status: z.looseObject({ api: z.string() }).optional() }),
});
export const openstreetmapEndpointOutputSchemas: {
	'map.getArea': typeof mapGetAreaOutput;
	'elements.get': typeof elementsGetOutput;
	'elements.getFull': typeof elementsGetFullOutput;
	'elements.getNodes': typeof elementsGetNodesOutput;
	'elements.getWays': typeof elementsGetWaysOutput;
	'elements.getRelations': typeof elementsGetRelationsOutput;
	'elements.getVersion': typeof elementsGetVersionOutput;
	'elements.getHistory': typeof elementsGetHistoryOutput;
	'elements.listRelations': typeof elementsListRelationsOutput;
	'elements.listWays': typeof elementsListWaysOutput;
	'changesets.list': typeof changesetsListOutput;
	'changesets.get': typeof changesetsGetOutput;
	'changesets.getChanges': typeof changesetsGetChangesOutput;
	'changesets.listComments': typeof changesetsListCommentsOutput;
	'changesets.open': typeof changesetsOpenOutput;
	'changesets.close': typeof changesetsCloseOutput;
	'changesets.upload': typeof changesetsUploadOutput;
	'changesets.comment': typeof changesetsCommentOutput;
	'changesets.subscribe': typeof changesetsSubscribeOutput;
	'changesets.unsubscribe': typeof changesetsUnsubscribeOutput;
	'elements.create': typeof elementsCreateOutput;
	'elements.update': typeof elementsUpdateOutput;
	'elements.delete': typeof elementsDeleteOutput;
	'notes.list': typeof notesListOutput;
	'notes.get': typeof notesGetOutput;
	'notes.search': typeof notesSearchOutput;
	'notes.create': typeof notesCreateOutput;
	'notes.comment': typeof notesCommentOutput;
	'notes.close': typeof notesCloseOutput;
	'notes.reopen': typeof notesReopenOutput;
	'notes.subscribe': typeof notesSubscribeOutput;
	'notes.unsubscribe': typeof notesUnsubscribeOutput;
	'traces.listPoints': typeof tracesListPointsOutput;
	'traces.get': typeof tracesGetOutput;
	'traces.download': typeof tracesDownloadOutput;
	'traces.listMine': typeof tracesListMineOutput;
	'traces.upload': typeof tracesUploadOutput;
	'traces.delete': typeof tracesDeleteOutput;
	'users.get': typeof usersGetOutput;
	'users.list': typeof usersListOutput;
	'users.getMe': typeof usersGetMeOutput;
	'users.listMyBlocks': typeof usersListMyBlocksOutput;
	'server.getPermissions': typeof serverGetPermissionsOutput;
	'server.getCapabilities': typeof serverGetCapabilitiesOutput;
} = {
	'map.getArea': mapGetAreaOutput,
	'elements.get': elementsGetOutput,
	'elements.getFull': elementsGetFullOutput,
	'elements.getNodes': elementsGetNodesOutput,
	'elements.getWays': elementsGetWaysOutput,
	'elements.getRelations': elementsGetRelationsOutput,
	'elements.getVersion': elementsGetVersionOutput,
	'elements.getHistory': elementsGetHistoryOutput,
	'elements.listRelations': elementsListRelationsOutput,
	'elements.listWays': elementsListWaysOutput,
	'changesets.list': changesetsListOutput,
	'changesets.get': changesetsGetOutput,
	'changesets.getChanges': changesetsGetChangesOutput,
	'changesets.listComments': changesetsListCommentsOutput,
	'changesets.open': changesetsOpenOutput,
	'changesets.close': changesetsCloseOutput,
	'changesets.upload': changesetsUploadOutput,
	'changesets.comment': changesetsCommentOutput,
	'changesets.subscribe': changesetsSubscribeOutput,
	'changesets.unsubscribe': changesetsUnsubscribeOutput,
	'elements.create': elementsCreateOutput,
	'elements.update': elementsUpdateOutput,
	'elements.delete': elementsDeleteOutput,
	'notes.list': notesListOutput,
	'notes.get': notesGetOutput,
	'notes.search': notesSearchOutput,
	'notes.create': notesCreateOutput,
	'notes.comment': notesCommentOutput,
	'notes.close': notesCloseOutput,
	'notes.reopen': notesReopenOutput,
	'notes.subscribe': notesSubscribeOutput,
	'notes.unsubscribe': notesUnsubscribeOutput,
	'traces.listPoints': tracesListPointsOutput,
	'traces.get': tracesGetOutput,
	'traces.download': tracesDownloadOutput,
	'traces.listMine': tracesListMineOutput,
	'traces.upload': tracesUploadOutput,
	'traces.delete': tracesDeleteOutput,
	'users.get': usersGetOutput,
	'users.list': usersListOutput,
	'users.getMe': usersGetMeOutput,
	'users.listMyBlocks': usersListMyBlocksOutput,
	'server.getPermissions': serverGetPermissionsOutput,
	'server.getCapabilities': serverGetCapabilitiesOutput,
};
