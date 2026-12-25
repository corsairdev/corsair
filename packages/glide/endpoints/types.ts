import { z } from 'zod';

// IDs appear as numbers in some replies and as text in others. Take either.
const identifier = z.union([z.number(), z.string().min(1)]);
// One path segment. What could lead to another route is refused, encoded or not,
// and encodeURIComponent handles the rest.
const segment = identifier.refine(
	(v) =>
		!['.', '..'].includes(String(v)) &&
		!/[\\/%?#\s\x00-\x1f\x7f]/.test(String(v)),
);
// Below, z.json() and open records stand where the reference gives no fixed shape,
// or where the keys are the customer's own.
// A row holds the columns of the team's own table, by column ID.
const row = z.record(z.string(), z.json());
const stash = z.strictObject({
	$stashID: z.string().regex(/^[a-zA-Z0-9][\w-]{0,255}$/),
});
const rows = z
	.union([z.array(row), stash])
	.describe('The rows, or {"$stashID":"..."} for rows that stashes.put saved.');
const kind = z.enum([
	'string',
	'uri',
	'imageURI',
	'audioURI',
	'markdown',
	'phoneNumber',
	'emailAddress',
	'emoji',
	'date',
	'time',
	'dateTime',
	'duration',
	'number',
	'boolean',
	'json',
]);
const schema = z.strictObject({
	columns: z
		.array(
			z.strictObject({
				id: z.string().min(1).describe('It can never be changed.'),
				displayName: z.string().optional(),
				type: z.union([
					kind,
					z.strictObject({ kind }),
					z.strictObject({
						kind: z.literal('array'),
						items: z.strictObject({ kind }),
					}),
				]),
			}),
		)
		.min(1),
});
const mismatch = z
	.enum(['abort', 'dropColumns', 'updateSchema'])
	.optional()
	.describe(
		'For data that does not fit the columns: abort changes nothing, dropColumns leaves those values out, updateSchema adds or widens columns, for the whole table and every row in it.',
	);
const apps = z
	.array(z.string().min(1))
	.min(1)
	.optional()
	.describe('App IDs to link the table to.');
// Glide reads a version in quotes, as an ETag.
const version = z
	.string()
	.regex(/^"?\d+"?$/)
	.transform((v) => '"' + v.replaceAll('"', '') + '"');
const later = z
	.literal(true)
	.optional()
	.describe(
		'Lets Glide finish a large change in the background. The reply can then hold a jobID for jobs.get.',
	);
const added = z.looseObject({ rowIDs: z.array(z.string()) });
const jobID = z.string();

export const glideEndpointInputSchemas = {
	'tables.list': z.strictObject({}),
	'tables.getVersion': z.strictObject({ tableID: segment }),
	'tables.create': z.strictObject({
		onSchemaError: mismatch,
		asynchronous: later,
		body: z.strictObject({
			name: z.string().min(1),
			schema: schema
				.optional()
				.describe('Glide works it out from the rows if you leave it out.'),
			rows: z.array(row).describe('The rows, or an empty list.'),
			appsToLink: apps,
		}),
	}),
	'tables.createFromStash': z.strictObject({
		onSchemaError: mismatch,
		asynchronous: later,
		body: z.strictObject({
			name: z.string().min(1),
			schema: schema
				.optional()
				.describe('Glide works it out from the rows if you leave it out.'),
			rows: stash,
			appsToLink: apps,
		}),
	}),
	'tables.importFromUrl': z.strictObject({
		onSchemaError: mismatch,
		body: z.strictObject({
			displayName: z.string().min(1).optional(),
			fromUrl: z
				.url({ protocol: /^https$/ })
				.describe('A CSV or TSV file that Glide can open without signing in.'),
			appsToLink: apps,
		}),
	}),
	'tables.overwrite': z.strictObject({
		tableID: segment,
		version: version
			.optional()
			.describe(
				'Version of the table you read. The call fails if it changed since, so nobody else loses work.',
			),
		onSchemaError: mismatch,
		asynchronous: later,
		body: z.strictObject({
			schema: schema
				.optional()
				.describe('Replaces the columns. Without it they stay.'),
			rows,
		}),
	}),
	'rows.list': z.strictObject({
		tableID: segment,
		limit: z
			.number()
			.int()
			.min(1)
			.describe('How many rows at most. Each one counts.'),
		continuation: z
			.string()
			.min(1)
			.optional()
			.describe('continuation of the page before.'),
	}),
	'rows.get': z.strictObject({ tableID: segment, rowID: segment }),
	'rows.add': z.strictObject({
		tableID: segment,
		onSchemaError: mismatch,
		body: z.array(row).min(1),
	}),
	'rows.addFromStash': z.strictObject({
		tableID: segment,
		onSchemaError: mismatch,
		body: stash,
	}),
	'rows.update': z.strictObject({
		tableID: segment,
		rowID: segment,
		version: version
			.optional()
			.describe(
				'Version from rows.get. The call fails if someone changed the row since.',
			),
		onSchemaError: mismatch,
		body: row.refine(
			(v) => Object.keys(v).length > 0,
			'Send at least one column',
		),
	}),
	'rows.delete': z.strictObject({ tableID: segment, rowID: segment }),
	'jobs.get': z.strictObject({ jobID: segment }),
	'stashes.put': z.strictObject({
		stashID: z
			.string()
			.regex(/^[a-zA-Z0-9][\w-]{0,255}$/)
			.describe('A name you make up, such as 20270115-import.'),
		serial: z
			.string()
			.regex(/^[a-zA-Z0-9][\w-]{0,255}$/)
			.describe(
				'Which part this is. Use numbers: the parts are put together in that order. Sending the same one again replaces that part.',
			),
		body: z.array(row).min(1),
	}),
	'stashes.delete': z.strictObject({
		stashID: z.string().regex(/^[a-zA-Z0-9][\w-]{0,255}$/),
	}),
};
export const glideEndpointOutputSchemas = {
	'tables.list': z.looseObject({
		data: z.array(z.looseObject({ id: z.string(), name: z.string() })),
	}),
	'tables.getVersion': z.looseObject({ version: z.string() }),
	'tables.create': z.looseObject({
		data: z.looseObject({
			tableID: z.string(),
			rowIDs: z.array(z.string()).optional(),
			linkedAppIDs: z.array(z.string()).optional(),
			jobID: jobID.optional(),
		}),
	}),
	'tables.createFromStash': z.looseObject({
		data: z.looseObject({
			tableID: z.string(),
			rowIDs: z.array(z.string()).optional(),
			linkedAppIDs: z.array(z.string()).optional(),
			jobID: jobID.optional(),
		}),
	}),
	'tables.importFromUrl': z.looseObject({
		data: z.array(
			z.looseObject({
				tableID: z.string(),
				rowIDs: z.array(z.string()),
				linkedAppIDs: z.array(z.string()).optional(),
			}),
		),
	}),
	'tables.overwrite': z.looseObject({
		data: z.union([added, z.looseObject({ jobID })]),
	}),
	'rows.list': z.looseObject({
		data: z.array(row),
		continuation: z.string().optional(),
		version: z
			.string()
			.optional()
			.describe('Version of the table. It goes up with every change.'),
	}),
	'rows.get': z.looseObject({
		data: row,
		version: z
			.string()
			.optional()
			.describe('Version of the table. It goes up with every change.'),
	}),
	'rows.add': z.looseObject({ data: added }),
	'rows.addFromStash': z.looseObject({ data: added }),
	'rows.update': z.null(),
	'rows.delete': z.null(),
	'jobs.get': z.looseObject({
		data: z.looseObject({
			status: z.string().describe('running, succeeded or failed.'),
			result: z.json().optional(),
			error: z.looseObject({ message: z.string() }).optional(),
		}),
	}),
	'stashes.put': z.null(),
	'stashes.delete': z.null(),
};
