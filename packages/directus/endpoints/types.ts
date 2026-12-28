import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';
import { asks, deeds, narrow } from '../filter';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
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
// Values the API reference leaves open: custom fields and settings that differ per account.
const open = z.json();

/** The tables Directus keeps for itself have operations of their own. */
const collection = z
	.string()
	.regex(
		/^[^\s\\/%?#.\u0000-\u001f]{1,64}$/,
		'Give a name from collections.list',
	)
	.refine(
		(name) => !/^directus_/i.test(name),
		'This belongs to Directus itself. Users, files and the others have operations of their own',
	);
const newCollection = collection.regex(
	/^[a-z][a-z0-9_]*$/,
	'Use small letters, numbers and _, starting with a letter',
);
const field = z
	.string()
	.regex(/^[A-Za-z_][\w-]{0,63}$/, 'Give the name of a field');
const guid = z.guid();
/** A name in the address of a preview. main and published stand for the item itself. */
const versionKey = z
	.string()
	.regex(/^[A-Za-z0-9][\w-]{0,63}$/, 'Use letters, numbers, - and _')
	.refine(
		(key) => !/^(main|published)$/i.test(key),
		'main and published stand for the item itself',
	);
const names = z
	.array(
		z
			.string()
			.max(255)
			.regex(/^[\w$*.:-]+$/, 'Give a field, such as title or author.last_name'),
	)
	.min(1)
	.max(100);
const sorting = z
	.string()
	.max(500)
	.refine(
		(sort) =>
			sort.split(',').every((part) => /^-?[A-Za-z_$][\w$.-]*$/.test(part)),
		'Give a field, such as -date_created',
	);
const countable = z
	.string()
	.regex(/^([A-Za-z_][\w-]*|\*)$/, 'Give a field, or * for the items');
const some = z
	.array(z.string().regex(/^[A-Za-z_][\w-]*$/, 'Give a field'))
	.min(1)
	.optional();
const filter = z
	.record(z.string(), z.json())
	.refine(
		(where) => narrow(where),
		'Every condition needs a test and a value, such as {"title":{"_contains":"summer"}}. Directus reads an empty one, and % alone, as everything',
	)
	.refine(
		(where) => !asks(where, 'auth_data'),
		'auth_data holds keys people sign in with',
	)
	.refine(
		(where) => !asks(where, '$FOLLOW'),
		'$FOLLOW leads to tables Directus keeps for itself, with messages and keys. Follow the fields of the collection',
	);
/** Fields of an item, by the names they have in Directus. */
const content = z
	.record(z.string().min(1), z.json())
	.refine((data) => Object.keys(data).length > 0, 'Give at least one field');
const person = z.looseObject({
	id: text.nullish(),
	first_name: text.nullish(),
	last_name: text.nullish(),
	email: text.nullish(),
});
const version = z.looseObject({
	id: z.string(),
	key: z.string(),
	name: text.nullish(),
	collection: z.string(),
	item: text.nullish(),
	date_created: text.nullish(),
	date_updated: text.nullish(),
	user_created: text.nullish(),
	user_updated: text.nullish(),
});

export const directusEndpointInputSchemas = {
	'account.getMe': z.strictObject({}),
	'items.list': z.strictObject({
		collection: collection.describe(
			'Name of the collection, from collections.list',
		),
		search: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Words to look for in the text fields. Before Directus 11.17 it is refused where it could look into hidden values',
			),
		sort: sorting
			.optional()
			.describe(
				'Field to sort by, with - in front for the other way round, such as -date_created. Several are split by commas. Hidden values, lists and objects are refused',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records on one page. Left out, 50'),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		where: filter
			.optional()
			.describe(
				'Conditions, such as {"status":{"_eq":"published"}}. Several fields must all match; _and and _or take lists of conditions. Tests: _eq, _neq, _in, _nin, _lt, _lte, _gt, _gte, _between, _null, _nnull, _empty, _nempty, _contains, _icontains, _ncontains, _starts_with, _ends_with. A linked record is reached by its field, such as {"author":{"last_name":{"_eq":"Example"}}}, and $NOW(-7 days) is a date',
			),
		fields: names
			.optional()
			.describe(
				'Only these fields. A field of a linked record is written author.last_name, and all of them author.*. Left out, every field, with linked records as ids',
			),
	}),
	'items.aggregate': z.strictObject({
		collection: collection.describe(
			'Name of the collection, from collections.list',
		),
		search: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Words to look for in the text fields. Before Directus 11.17 it is refused where it could look into hidden values',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('The most groups. Left out, 100'),
		aggregate: z
			.object({
				count: z.array(countable).min(1).optional(),
				countDistinct: some,
				sum: some,
				avg: some,
				min: some,
				max: some,
			})
			.refine(
				(what) => Object.values(what).some(Boolean),
				'Give something to work out',
			)
			.describe(
				'What to work out, each with its fields, such as {"count":["*"],"sum":["price"]}',
			),
		groupBy: z
			.array(
				z
					.string()
					.regex(
						/^([A-Za-z_][\w-]*|(year|month|week|day|weekday|hour)\([A-Za-z_][\w-]*\))$/,
						'Give a field, or year(field), month(field), week(field), day(field), weekday(field) or hour(field)',
					),
			)
			.min(1)
			.max(5)
			.optional()
			.describe(
				'Work it out for each value of these fields. A date can be grouped as month(date_created)',
			),
		where: filter
			.optional()
			.describe(
				'Conditions, such as {"status":{"_eq":"published"}}. Several fields must all match; _and and _or take lists of conditions. Tests: _eq, _neq, _in, _nin, _lt, _lte, _gt, _gte, _between, _null, _nnull, _empty, _nempty, _contains, _icontains, _ncontains, _starts_with, _ends_with. A linked record is reached by its field, such as {"author":{"last_name":{"_eq":"Example"}}}, and $NOW(-7 days) is a date',
			),
	}),
	'singletons.get': z.strictObject({
		collection: collection.describe(
			'Name of the collection, from collections.list',
		),
		fields: names
			.optional()
			.describe(
				'Only these fields. A field of a linked record is written author.last_name, and all of them author.*. Left out, every field, with linked records as ids',
			),
	}),
	'items.create': z.strictObject({
		collection: collection.describe(
			'Name of the collection, from collections.list',
		),
		data: content.describe(
			'Fields of the item. A link to one record takes its id. A list of records that belong to this one takes new ones as objects, such as {"tags":[{"tags_id":3}]}',
		),
	}),
	'items.createMany': z.strictObject({
		collection: collection.describe(
			'Name of the collection, from collections.list',
		),
		items: z
			.array(content)
			.min(1)
			.max(100)
			.describe(
				'Fields of each item. A link to one record takes its id. A list of records that belong to this one takes new ones as objects, such as {"tags":[{"tags_id":3}]}',
			),
	}),
	'items.createLive': z.strictObject({
		collection: collection.describe(
			'Name of the collection, from collections.list',
		),
		items: z
			.array(content)
			.min(1)
			.max(100)
			.describe(
				'Fields of each item. A link to one record takes its id. A list of records that belong to this one takes new ones as objects, such as {"tags":[{"tags_id":3}]}',
			),
	}),
	'items.updateMany': z.strictObject({
		collection: collection.describe(
			'Name of the collection, from collections.list',
		),
		ids: z
			.array(id)
			.min(1)
			.max(100)
			.describe('Ids of the items, up to 100, from items.list'),
		data: content.describe(
			'Fields to change in all of them. A link to one record takes its id. A list of records that belong to this one takes only additions, as {"create":[{"tags_id":3}]}; change or delete the others with items.update and items.delete',
		),
	}),
	'singletons.update': z.strictObject({
		collection: collection.describe(
			'Name of the collection, from collections.list',
		),
		data: content.describe(
			'Fields to change. A link to one record takes its id. A list of records that belong to this one takes only additions, as {"create":[{"tags_id":3}]}; change or delete the others with items.update and items.delete',
		),
	}),
	'items.deleteMany': z.strictObject({
		collection: collection.describe(
			'Name of the collection, from collections.list',
		),
		ids: z
			.array(id)
			.min(1)
			.max(100)
			.describe('Ids of the items, up to 100, from items.list'),
	}),
	'items.get': z.strictObject({
		collection: collection.describe(
			'Name of the collection, from collections.list',
		),
		id: segment.describe('Id of the item'),
		fields: names
			.optional()
			.describe(
				'Only these fields. A field of a linked record is written author.last_name, and all of them author.*. Left out, every field, with linked records as ids',
			),
		version: versionKey
			.optional()
			.describe(
				'Key of a version, such as draft, to read the item with the changes kept in it',
			),
	}),
	'items.update': z.strictObject({
		collection: collection.describe(
			'Name of the collection, from collections.list',
		),
		id: segment.describe('Id of the item'),
		data: content.describe(
			'Fields to change. A link to one record takes its id. A list of records that belong to this one takes only additions, as {"create":[{"tags_id":3}]}; change or delete the others with items.update and items.delete',
		),
	}),
	'items.updateLive': z.strictObject({
		collection: collection.describe(
			'Name of the collection, from collections.list',
		),
		id: segment.describe('Id of the item'),
		data: content.describe(
			'Fields to change. A link to one record takes its id. A list of records that belong to this one takes only additions, as {"create":[{"tags_id":3}]}; change or delete the others with items.update and items.delete',
		),
	}),
	'items.delete': z.strictObject({
		collection: collection.describe(
			'Name of the collection, from collections.list',
		),
		id: segment.describe('Id of the item'),
	}),
	'versions.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records on one page. Left out, 50'),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		collection: collection.describe('Name of the collection'),
		id: id.describe('Id of the item'),
	}),
	'versions.create': z.strictObject({
		collection: collection.describe('Name of the collection'),
		id: id.describe('Id of the item'),
		key: versionKey.describe(
			'Short name used in addresses, such as draft or spring-sale',
		),
		name: z.string().min(1).max(255).optional().describe('Name people see'),
	}),
	'versions.compare': z.strictObject({
		id: guid.describe('Id of the version, from versions.list'),
	}),
	'versions.save': z.strictObject({
		id: guid.describe('Id of the version, from versions.list'),
		data: content.describe(
			'Fields to change. A link to one record takes its id. A list of records that belong to this one takes only additions, as {"create":[{"tags_id":3}]}; change or delete the others with items.update and items.delete',
		),
	}),
	'versions.promote': z.strictObject({
		id: guid.describe('Id of the version, from versions.list'),
		mainHash: z
			.string()
			.min(1)
			.describe(
				'mainHash from versions.compare. When the item changed since, nothing happens',
			),
	}),
	'versions.delete': z.strictObject({
		id: guid.describe('Id of the version, from versions.list'),
	}),
	'revisions.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records on one page. Left out, 50'),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		collection: collection.describe('Name of the collection'),
		id: id.describe('Id of the item'),
	}),
	'revisions.get': z.strictObject({
		id: segment.describe('Id of the revision, from revisions.list'),
	}),
	'revisions.restore': z.strictObject({
		id: segment.describe('Id of the revision, from revisions.list'),
	}),
	'files.list': z.strictObject({
		search: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Words to look for in title, description and file name. Each has to be in one of them',
			),
		sort: sorting
			.optional()
			.describe(
				'Field to sort by, with - in front for the other way round, such as -date_created. Several are split by commas. Hidden values, lists and objects are refused',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records on one page. Left out, 50'),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		where: filter
			.optional()
			.describe(
				'Conditions, such as {"status":{"_eq":"published"}}. Several fields must all match; _and and _or take lists of conditions. Tests: _eq, _neq, _in, _nin, _lt, _lte, _gt, _gte, _between, _null, _nnull, _empty, _nempty, _contains, _icontains, _ncontains, _starts_with, _ends_with. A linked record is reached by its field, such as {"author":{"last_name":{"_eq":"Example"}}}, and $NOW(-7 days) is a date',
			),
		folder: guid
			.optional()
			.describe('Only files in this folder, not in the ones below it'),
	}),
	'files.upload': z.strictObject({
		title: z.string().min(1).max(255).optional().describe('Title'),
		description: z
			.string()
			.max(5000)
			.optional()
			.describe(
				'What the file shows. Many sites use it as the text for a picture',
			),
		tags: z
			.array(z.string().min(1).max(100))
			.max(50)
			.optional()
			.describe('Tags'),
		folder: guid.optional().describe('Id of the folder, from folders.list'),
		file: FileInputSchema.describe('The file'),
	}),
	'files.get': z.strictObject({ id: guid.describe('Id of the file') }),
	'files.update': z
		.strictObject({
			id: guid.describe('Id of the file'),
			title: z.string().min(1).max(255).optional().describe('Title'),
			description: z
				.string()
				.max(5000)
				.optional()
				.describe(
					'What the file shows. Many sites use it as the text for a picture',
				),
			tags: z
				.array(z.string().min(1).max(100))
				.max(50)
				.optional()
				.describe('Tags'),
			folder: guid
				.nullable()
				.optional()
				.describe('Id of the folder, or null for none'),
			filename_download: z
				.string()
				.min(1)
				.max(255)
				.regex(/^[^\\/]+$/, 'Give a file name')
				.optional()
				.describe('Name the file is saved under when somebody downloads it'),
		})
		.refine(
			({ id, ...change }) => Object.keys(change).length > 0,
			'Give at least one field to change',
		),
	'files.replace': z.strictObject({
		id: guid.describe('Id of the file'),
		file: FileInputSchema.describe('The new file'),
	}),
	'files.delete': z.strictObject({ id: guid.describe('Id of the file') }),
	'files.download': z.strictObject({ id: guid.describe('Id of the file') }),
	'folders.list': z.strictObject({
		search: z
			.string()
			.min(1)
			.optional()
			.describe('Words to look for in the name'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records on one page. Left out, 50'),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
	}),
	'folders.create': z.strictObject({
		name: z.string().min(1).max(255).describe('Name'),
		parent: guid
			.optional()
			.describe('Id of the folder it goes in. Left out, the top'),
	}),
	'folders.update': z
		.strictObject({
			id: guid.describe('Id of the folder'),
			name: z.string().min(1).max(255).optional().describe('New name'),
			parent: guid
				.nullable()
				.optional()
				.describe('Id of the folder to move it into, or null for the top'),
		})
		.refine(
			({ name, parent }) => name !== undefined || parent !== undefined,
			'Give a name or a parent',
		),
	'folders.delete': z.strictObject({ id: guid.describe('Id of the folder') }),
	'collections.list': z.strictObject({}),
	'collections.create': z.strictObject({
		collection: newCollection.describe(
			'Name, in small letters, such as opening_hours',
		),
		note: z.string().min(1).max(500).optional().describe('What it is for'),
		singleton: z
			.boolean()
			.optional()
			.describe('true for one that holds a single item, such as settings'),
		uuid: z
			.boolean()
			.optional()
			.describe(
				'true gives items random ids. Left out, they are counted from 1',
			),
		status: z
			.boolean()
			.optional()
			.describe(
				'true adds a field status with draft, published and archived. New items are drafts',
			),
		versioning: z
			.boolean()
			.optional()
			.describe('true switches on content versioning, see versions.create'),
		fields: z
			.array(
				z
					.object({
						field: field.describe('Name of the field, such as subtitle'),
						type: z
							.enum([
								'string',
								'text',
								'integer',
								'bigInteger',
								'float',
								'decimal',
								'boolean',
								'date',
								'dateTime',
								'time',
								'timestamp',
								'json',
								'csv',
								'uuid',
								'hash',
							])
							.describe(
								'string is one line, text is long, timestamp a moment with time zone, dateTime one without, csv a list of words, hash a value nobody can read back',
							),
						note: z
							.string()
							.min(1)
							.max(500)
							.optional()
							.describe('Hint people see below the field'),
						required: z
							.boolean()
							.optional()
							.describe(
								'Whether people have to fill it in, in the app. Directus takes items without it from anywhere else',
							),
						default: z
							.union([z.string(), z.number(), z.boolean()])
							.optional()
							.describe('Value when none is given'),
						choices: z
							.array(z.string().min(1).max(255))
							.min(1)
							.max(100)
							.optional()
							.describe(
								'Values to choose from in the app. Directus does not refuse others',
							),
					})
					.strict(),
			)
			.max(50)
			.optional()
			.describe('Its fields. The id is made by itself'),
	}),
	'collections.get': z.strictObject({
		collection: collection.describe(
			'Name of the collection, from collections.list',
		),
	}),
	'collections.delete': z.strictObject({
		collection: collection.describe(
			'Name of the collection, from collections.list',
		),
	}),
	'fields.create': z.strictObject({
		collection: collection.describe(
			'Name of the collection, from collections.list',
		),
		field: field.describe('Name of the field, such as subtitle'),
		type: z
			.enum([
				'string',
				'text',
				'integer',
				'bigInteger',
				'float',
				'decimal',
				'boolean',
				'date',
				'dateTime',
				'time',
				'timestamp',
				'json',
				'csv',
				'uuid',
				'hash',
			])
			.describe(
				'string is one line, text is long, timestamp a moment with time zone, dateTime one without, csv a list of words, hash a value nobody can read back',
			),
		note: z
			.string()
			.min(1)
			.max(500)
			.optional()
			.describe('Hint people see below the field'),
		required: z
			.boolean()
			.optional()
			.describe(
				'Whether people have to fill it in, in the app. Directus takes items without it from anywhere else',
			),
		default: z
			.union([z.string(), z.number(), z.boolean()])
			.optional()
			.describe('Value when none is given'),
		choices: z
			.array(z.string().min(1).max(255))
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Values to choose from in the app. Directus does not refuse others',
			),
	}),
	'fields.createLink': z.strictObject({
		collection: collection.describe(
			'Name of the collection that gets the field',
		),
		field: field.describe('Name of the field, such as author'),
		to: z
			.union([collection, z.enum(['directus_users', 'directus_files'])])
			.describe(
				'Collection it points to. directus_users for people, directus_files for files',
			),
		note: z
			.string()
			.min(1)
			.max(500)
			.optional()
			.describe('Hint people see below the field'),
		required: z
			.boolean()
			.optional()
			.describe(
				'Whether people have to fill it in, in the app. Directus takes items without it from anywhere else',
			),
	}),
	'fields.update': z
		.strictObject({
			collection: collection.describe(
				'Name of the collection, from collections.list',
			),
			field: field.describe('Name of the field'),
			note: z
				.string()
				.max(500)
				.nullable()
				.optional()
				.describe('Hint people see below the field, or null for none'),
			required: z
				.boolean()
				.optional()
				.describe(
					'Whether people have to fill it in, in the app. Directus takes items without it from anywhere else',
				),
			hidden: z.boolean().optional().describe('true hides it in the app'),
			readonly: z
				.boolean()
				.optional()
				.describe('true stops people from changing it in the app'),
			choices: z
				.array(z.string().min(1).max(255))
				.min(1)
				.max(100)
				.optional()
				.describe(
					'All values to choose from in the app. Directus does not refuse others',
				),
		})
		.refine(
			({ collection, field, ...change }) => Object.keys(change).length > 0,
			'Give at least one thing to change',
		),
	'fields.delete': z.strictObject({
		collection: collection.describe(
			'Name of the collection, from collections.list',
		),
		field: field.describe('Name of the field'),
	}),
	'users.list': z.strictObject({
		search: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Words to look for in names and email addresses. Each has to be in one of them',
			),
		sort: sorting
			.optional()
			.describe(
				'Field to sort by, with - in front for the other way round, such as -date_created. Several are split by commas. Hidden values, lists and objects are refused',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records on one page. Left out, 50'),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		where: filter
			.optional()
			.describe(
				'Conditions, such as {"status":{"_eq":"published"}}. Several fields must all match; _and and _or take lists of conditions. Tests: _eq, _neq, _in, _nin, _lt, _lte, _gt, _gte, _between, _null, _nnull, _empty, _nempty, _contains, _icontains, _ncontains, _starts_with, _ends_with. A linked record is reached by its field, such as {"author":{"last_name":{"_eq":"Example"}}}, and $NOW(-7 days) is a date',
			),
	}),
	'users.create': z.strictObject({
		email: z.email().describe('Email address to sign in with'),
		password: z.string().min(8).describe('Password to sign in with'),
		role: guid
			.optional()
			.describe(
				'Id of the role, from roles.list. It decides what the person may do. Left out, nothing',
			),
		administrator: z
			.boolean()
			.optional()
			.describe(
				'true when the role is meant to make an administrator, who may see and change everything. Without it such a role is refused',
			),
		first_name: z.string().max(255).optional().describe('First name'),
		last_name: z.string().max(255).optional().describe('Last name'),
		title: z.string().max(255).optional().describe('Job title'),
		location: z.string().max(255).optional().describe('Place'),
		description: z.string().max(5000).optional().describe('About the person'),
		language: z
			.string()
			.regex(/^[a-z]{2,3}(-[A-Za-z]{2,4})?$/, 'Give a code such as en-US')
			.optional()
			.describe('Language of the app for them, such as de-DE'),
	}),
	'users.get': z.strictObject({
		id: guid.describe('Id of the user, from users.list'),
	}),
	'users.update': z
		.strictObject({
			id: guid.describe('Id of the user, from users.list'),
			email: z.email().optional().describe('New email address to sign in with'),
			password: z.string().min(8).optional().describe('New password'),
			role: guid
				.nullable()
				.optional()
				.describe(
					'Id of the role, from roles.list. It decides what the person may do. null takes the role away',
				),
			status: z
				.enum(['active', 'suspended', 'archived'])
				.optional()
				.describe('active, or one of the two that cannot sign in'),
			administrator: z
				.boolean()
				.optional()
				.describe(
					'true when the role is meant to make an administrator, or when an administrator gets a new password or email. Without it both are refused, and so is a new password or email where the token may not see the policies of the user',
				),
			first_name: z.string().max(255).optional().describe('First name'),
			last_name: z.string().max(255).optional().describe('Last name'),
			title: z.string().max(255).optional().describe('Job title'),
			location: z.string().max(255).optional().describe('Place'),
			description: z.string().max(5000).optional().describe('About the person'),
			language: z
				.string()
				.regex(/^[a-z]{2,3}(-[A-Za-z]{2,4})?$/, 'Give a code such as en-US')
				.optional()
				.describe('Language of the app for them, such as de-DE'),
		})
		.refine(
			({ id, administrator, ...change }) => Object.keys(change).length > 0,
			'Give at least one field to change',
		),
	'users.delete': z.strictObject({
		id: guid.describe('Id of the user, from users.list'),
	}),
	'users.invite': z.strictObject({
		email: z.email().describe('Email address'),
		role: guid.describe(
			'Id of the role, from roles.list. It decides what the person may do',
		),
		administrator: z
			.boolean()
			.optional()
			.describe(
				'true when the role is meant to make an administrator, who may see and change everything. Without it such a role is refused',
			),
	}),
	'roles.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records on one page. Left out, 50'),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
	}),
	'comments.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records on one page. Left out, 50'),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		collection: collection.describe('Name of the collection'),
		id: id.describe('Id of the item'),
	}),
	'comments.create': z.strictObject({
		collection: collection.describe('Name of the collection'),
		id: id.describe('Id of the item'),
		comment: z
			.string()
			.min(1)
			.max(10000)
			.refine(
				(text) => !/@[0-9a-f]{8}-/i.test(text),
				'A mention would email the person. Use notifications.send for that',
			)
			.describe('Text of the comment'),
	}),
	'notifications.send': z
		.strictObject({
			recipient: guid.describe('Id of the user, from users.list'),
			subject: z.string().min(1).max(255).describe('Subject'),
			message: z
				.string()
				.min(1)
				.max(10000)
				.optional()
				.describe('Text, in Markdown'),
			collection: collection
				.optional()
				.describe('Collection of the item it is about'),
			item: id.optional().describe('Id of the item it is about'),
		})
		.refine(
			({ collection, item }) =>
				(collection === undefined) === (item === undefined),
			'Give collection and item together',
		),
	'activity.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records on one page. Left out, 50'),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		where: filter
			.refine(
				(where) => deeds(where),
				'Only action, collection, item, timestamp and user can be asked for, and of the user id, first_name, last_name and email',
			)
			.optional()
			.describe(
				'Conditions on action, collection, item, timestamp and user, such as {"action":{"_eq":"delete"}}. Several fields must all match; _and and _or take lists of conditions. Tests: _eq, _neq, _in, _nin, _lt, _lte, _gt, _gte, _between, _null, _nnull, _empty, _nempty, _contains, _icontains, _ncontains, _starts_with, _ends_with. A linked record is reached by its field, such as {"author":{"last_name":{"_eq":"Example"}}}, and $NOW(-7 days) is a date',
			),
	}),
	'flows.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records on one page. Left out, 50'),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
	}),
	'flows.run': z.strictObject({
		id: guid.describe('Id of the automation, from flows.list'),
		collection: collection
			.optional()
			.describe(
				'For a manual automation: the collection it is started in, one of its collections',
			),
		ids: z
			.array(id)
			.min(1)
			.max(100)
			.optional()
			.describe('For a manual automation: ids of the items it is started for'),
		data: z
			.record(z.string().min(1), z.json())
			.optional()
			.describe(
				'Values it is given. For a manual automation, the answers to what it asks',
			),
	}),
};

export const directusEndpointOutputSchemas = {
	'account.getMe': z.looseObject({
		user: z.looseObject({ id: z.string() }),
		admin_access: flag.nullish(),
		app_access: flag.nullish(),
	}),
	'items.list': z.looseObject({
		items: z.array(z.looseObject({})),
		total: count.nullish(),
	}),
	'items.aggregate': z.looseObject({ groups: z.array(z.looseObject({})) }),
	'singletons.get': z.looseObject({ item: z.looseObject({}).nullable() }),
	'items.create': z.looseObject({
		item: z.looseObject({}).nullable(),
		notInReply: z.array(z.string()).optional(),
	}),
	'items.createMany': z.looseObject({
		items: z.array(z.looseObject({})).nullable(),
		notInReply: z.array(z.string()).optional(),
	}),
	'items.createLive': z.looseObject({
		items: z.array(z.looseObject({})).nullable(),
		notInReply: z.array(z.string()).optional(),
	}),
	'items.updateMany': z.looseObject({
		items: z.array(z.looseObject({})).nullable(),
		notInReply: z.array(z.string()).optional(),
	}),
	'singletons.update': z.looseObject({
		item: z.looseObject({}).nullable(),
		notInReply: z.array(z.string()).optional(),
	}),
	'items.deleteMany': z.looseObject({ deleted: z.array(id) }),
	'items.get': z.looseObject({ item: z.looseObject({}).nullable() }),
	'items.update': z.looseObject({
		item: z.looseObject({}).nullable(),
		notInReply: z.array(z.string()).optional(),
	}),
	'items.updateLive': z.looseObject({
		item: z.looseObject({}).nullable(),
		notInReply: z.array(z.string()).optional(),
	}),
	'items.delete': z.looseObject({ deleted: z.array(id) }),
	'versions.list': z.looseObject({
		versions: z.array(version),
		total: count.nullish(),
	}),
	'versions.create': z.looseObject({ version: version.nullable() }),
	'versions.compare': z.looseObject({
		outdated: z.boolean(),
		mainHash: z.string().nullable(),
		changes: z.looseObject({}),
		main: z.looseObject({}).nullable(),
	}),
	'versions.save': z.looseObject({ version: version.nullable() }),
	'versions.promote': z.looseObject({ collection: z.string(), id }),
	'versions.delete': z.looseObject({ deleted: z.literal(true) }),
	'revisions.list': z.looseObject({
		revisions: z.array(
			z.looseObject({
				id,
				collection: z.string(),
				item: z.string(),
				version: text.nullish(),
				activity: z
					.looseObject({
						action: text.nullish(),
						timestamp: text.nullish(),
						user: person.nullish(),
					})
					.nullish(),
			}),
		),
		total: count.nullish(),
	}),
	'revisions.get': z.looseObject({
		id,
		collection: z.string(),
		item: z.string(),
		version: text.nullish(),
		activity: z
			.looseObject({
				action: text.nullish(),
				timestamp: text.nullish(),
				user: person.nullish(),
			})
			.nullish(),
		data: z.looseObject({}).nullable(),
		delta: z.looseObject({}).nullable(),
	}),
	'revisions.restore': z.looseObject({
		item: z.looseObject({}).nullable(),
		restored: z.array(z.string()),
	}),
	'files.list': z.looseObject({
		files: z.array(z.looseObject({ id: z.string() })),
		total: count.nullish(),
	}),
	'files.upload': z.looseObject({
		file: z.looseObject({ id: z.string() }).nullable(),
	}),
	'files.get': z.looseObject({
		file: z.looseObject({ id: z.string() }).nullable(),
	}),
	'files.update': z.looseObject({
		file: z.looseObject({ id: z.string() }).nullable(),
	}),
	'files.replace': z.looseObject({
		file: z.looseObject({ id: z.string() }).nullable(),
	}),
	'files.delete': z.looseObject({ deleted: z.literal(true) }),
	'files.download': FileOutputSchema,
	'folders.list': z.looseObject({
		folders: z.array(
			z.looseObject({
				id: z.string(),
				name: text.nullish(),
				parent: text.nullish(),
			}),
		),
		total: count.nullish(),
	}),
	'folders.create': z.looseObject({
		folder: z
			.looseObject({
				id: z.string(),
				name: text.nullish(),
				parent: text.nullish(),
			})
			.nullable(),
	}),
	'folders.update': z.looseObject({
		folder: z
			.looseObject({
				id: z.string(),
				name: text.nullish(),
				parent: text.nullish(),
			})
			.nullable(),
	}),
	'folders.delete': z.looseObject({ deleted: z.literal(true) }),
	'collections.list': z.looseObject({
		collections: z.array(
			z.looseObject({
				collection: z.string(),
				note: text.nullish(),
				folder: flag.nullish(),
				singleton: flag.nullish(),
				hidden: flag.nullish(),
				versioning: flag.nullish(),
				archive_field: text.nullish(),
				archive_value: text.nullish(),
				unarchive_value: text.nullish(),
				sort_field: text.nullish(),
			}),
		),
	}),
	'collections.create': z.looseObject({
		collection: z.string(),
		note: text.nullish(),
		folder: flag.nullish(),
		singleton: flag.nullish(),
		hidden: flag.nullish(),
		versioning: flag.nullish(),
		archive_field: text.nullish(),
		archive_value: text.nullish(),
		unarchive_value: text.nullish(),
		sort_field: text.nullish(),
	}),
	'collections.get': z.looseObject({
		collection: z.string(),
		note: text.nullish(),
		folder: flag.nullish(),
		singleton: flag.nullish(),
		hidden: flag.nullish(),
		versioning: flag.nullish(),
		archive_field: text.nullish(),
		archive_value: text.nullish(),
		unarchive_value: text.nullish(),
		sort_field: text.nullish(),
		public: z.boolean(),
		fields: z.array(
			z.looseObject({
				field: z.string(),
				type: text.nullish(),
				note: text.nullish(),
				primary: flag.nullish(),
				required: flag.nullish(),
				unique: flag.nullish(),
				readonly: flag.nullish(),
				default: open.nullish(),
				choices: z.array(open).nullish(),
				link: z
					.looseObject({
						kind: z.enum(['one', 'many', 'any']),
						collection: text.nullish(),
						field: text.nullish(),
						collections: z.array(z.string()).nullish(),
					})
					.nullish(),
			}),
		),
	}),
	'collections.delete': z.looseObject({ deleted: z.literal(true) }),
	'fields.create': z.looseObject({
		field: z
			.looseObject({
				collection: z.string(),
				field: z.string(),
				type: text.nullish(),
			})
			.nullable(),
	}),
	'fields.createLink': z.looseObject({
		field: z
			.looseObject({
				collection: z.string(),
				field: z.string(),
				type: text.nullish(),
			})
			.nullable(),
	}),
	'fields.update': z.looseObject({
		field: z
			.looseObject({
				collection: z.string(),
				field: z.string(),
				type: text.nullish(),
			})
			.nullable(),
	}),
	'fields.delete': z.looseObject({ deleted: z.literal(true) }),
	'users.list': z.looseObject({
		users: z.array(z.looseObject({ id: z.string() })),
		total: count.nullish(),
	}),
	'users.create': z.looseObject({
		user: z.looseObject({ id: z.string() }).nullable(),
	}),
	'users.get': z.looseObject({
		user: z.looseObject({ id: z.string() }).nullable(),
	}),
	'users.update': z.looseObject({
		user: z.looseObject({ id: z.string() }).nullable(),
	}),
	'users.delete': z.looseObject({ deleted: z.literal(true) }),
	'users.invite': z.looseObject({ invited: z.literal(true) }),
	'roles.list': z.looseObject({
		roles: z.array(
			z.looseObject({
				id: z.string(),
				name: text.nullish(),
				admin_access: flag.nullish(),
			}),
		),
		total: count.nullish(),
	}),
	'comments.list': z.looseObject({
		comments: z.array(
			z.looseObject({ id: z.string(), comment: text.nullish() }),
		),
		total: count.nullish(),
	}),
	'comments.create': z.looseObject({
		comment: z.looseObject({ id: z.string() }).nullable(),
	}),
	'notifications.send': z.looseObject({ sent: z.literal(true) }),
	'activity.list': z.looseObject({
		activity: z.array(
			z.looseObject({
				id,
				action: text.nullish(),
				timestamp: text.nullish(),
				collection: text.nullish(),
				item: text.nullish(),
				user: person.nullish(),
			}),
		),
		total: count.nullish(),
	}),
	'flows.list': z.looseObject({
		flows: z.array(
			z.looseObject({
				id: z.string(),
				name: text.nullish(),
				description: text.nullish(),
				status: text.nullish(),
				trigger: text.nullish(),
				collections: z.array(z.string()).nullish(),
				scope: z.array(z.string()).nullish(),
				method: text.nullish(),
				schedule: text.nullish(),
			}),
		),
		total: count.nullish(),
	}),
	'flows.run': z.looseObject({
		started: z.literal(true),
		result: open.nullish(),
	}),
};
