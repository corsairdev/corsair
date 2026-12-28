import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';
import { short, understood } from '../filter';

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

/** The name of a collection or a global. */
const slug = z
	.string()
	.regex(/^[A-Za-z0-9_][\w-]*$/, 'Give a name from site.listCollections');
/** The records Payload keeps for itself are not for changing by hand. */
const collection = slug.refine(
	(name) => !/^(payload-(?!folders$).*|globals|access|graphql.*)$/i.test(name),
	'This belongs to Payload itself',
);
const locale = z
	.string()
	.regex(/^[A-Za-z0-9][\w-]*$/, 'Give the code of a language, such as en');
/** A text is saved in one language. */
const language = locale.refine((code) => code !== 'all', 'Give one language');
const names = z
	.array(
		z
			.string()
			.regex(
				/^[A-Za-z_][\w-]*(\.[\w-]+)*$/,
				'Give a field, such as title or seo.title',
			),
	)
	.min(1)
	.max(50);
const filter = z
	.record(z.string(), z.json())
	.refine(
		(where) => understood(where),
		'Give conditions such as {"title":{"equals":"News"}}. Payload would read a part it does not know as everything',
	)
	.refine(
		short,
		'Give at most 200 values in all, since longer filters do not reach the site whole',
	);
/** What a document holds. Publishing and the trash have operations of their own. */
const content = z
	.record(z.string().min(1), z.json())
	.refine((data) => Object.keys(data).length > 0, 'Give at least one field')
	.refine(
		(data) => !('_status' in data || 'deletedAt' in data),
		'_status and deletedAt are changed by documents.publish, unpublish, moveToTrash and restoreFromTrash',
	);
/** true, false, or some: only for certain records. */
const right = z.union([z.boolean(), z.literal('some')]);
const saved = z.looseObject({
	doc: z.looseObject({ id }),
	notInReply: z.array(z.string()).nullish(),
});

export const payloadcmsEndpointInputSchemas = {
	'account.getMe': z.strictObject({}),
	'site.listCollections': z.strictObject({}),
	'site.getCollection': z.strictObject({
		collection: slug.describe(
			'Name of the collection, from site.listCollections',
		),
	}),
	'documents.count': z.strictObject({
		collection: slug.describe(
			'Name of the collection, from site.listCollections',
		),
		trash: z
			.boolean()
			.optional()
			.describe('true also gives documents in the trash. They have deletedAt'),
		locale: locale
			.optional()
			.describe(
				'Language the texts in the filter are in. Left out, the main one',
			),
		where: filter
			.optional()
			.describe(
				'Conditions, such as {"title":{"like":"summer"}}. Several fields must all match; and and or take lists of conditions. Tests: equals, not_equals, in, not_in, all, exists, greater_than, greater_than_equal, less_than, less_than_equal, like (every word), not_like, contains, near. A field in a group is written seo.title, and one of a related document author.name',
			),
	}),
	'documents.find': z.strictObject({
		collection: slug.describe(
			'Name of the collection, from site.listCollections',
		),
		sort: z
			.string()
			.max(500)
			.refine(
				(sort) => sort.split(',').every((part) => /^-?\w[\w.-]*$/.test(part)),
				'Give a field, such as -createdAt',
			)
			.optional()
			.describe(
				'Field to sort by, with - in front for the other way round, such as -createdAt. Several are split by commas',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on one page. Left out, 10'),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		depth: z
			.number()
			.int()
			.min(0)
			.max(5)
			.optional()
			.describe(
				'How many levels of related records to put in place of their ids. Left out, 0: only ids',
			),
		draft: z
			.boolean()
			.optional()
			.describe(
				'true reads the newest draft where there is one. Left out, what is saved as the document itself',
			),
		trash: z
			.boolean()
			.optional()
			.describe('true also gives documents in the trash. They have deletedAt'),
		locale: locale
			.optional()
			.describe(
				'Language to read, as the site names it, such as en, or all for every language at once. Left out, or with a code the site does not have, the main language',
			),
		where: filter
			.optional()
			.describe(
				'Conditions, such as {"title":{"like":"summer"}}. Several fields must all match; and and or take lists of conditions. Tests: equals, not_equals, in, not_in, all, exists, greater_than, greater_than_equal, less_than, less_than_equal, like (every word), not_like, contains, near. A field in a group is written seo.title, and one of a related document author.name',
			),
		fields: names
			.optional()
			.describe(
				'Only these fields, to keep the reply small. A field in a group is written seo.title. The id always comes',
			),
	}),
	'documents.createDraft': z.strictObject({
		collection: collection.describe(
			'Name of the collection, from site.listCollections',
		),
		locale: language
			.optional()
			.describe(
				'Language of the texts in data, as the site names it, such as de. Left out, the main language. Fields that are not kept per language change for all of them',
			),
		data: content.describe('Fields of the document'),
	}),
	'documents.create': z.strictObject({
		collection: collection.describe(
			'Name of the collection, from site.listCollections',
		),
		locale: language
			.optional()
			.describe(
				'Language of the texts in data, as the site names it, such as de. Left out, the main language. Fields that are not kept per language change for all of them',
			),
		data: content.describe(
			'Fields of the document. id only where the site uses ids of its own',
		),
	}),
	'files.upload': z.strictObject({
		collection: collection.describe(
			'Name of the collection, from site.listCollections',
		),
		locale: language
			.optional()
			.describe(
				'Language of the texts in data, as the site names it, such as de. Left out, the main language. Fields that are not kept per language change for all of them',
			),
		file: FileInputSchema.describe('The file'),
		data: content
			.optional()
			.describe(
				'Other fields of the file, such as alt for the text that describes a picture',
			),
	}),
	'users.create': z.strictObject({
		collection: collection
			.optional()
			.describe('Collection of the user. Left out, the one of the connection'),
		email: z
			.email()
			.optional()
			.describe('Email address. Needed unless the site uses names to sign in'),
		username: z
			.string()
			.min(1)
			.optional()
			.describe('Name to sign in with, on sites that use one'),
		password: z.string().min(8).describe('Password to sign in with'),
		data: content
			.optional()
			.describe(
				'Other fields, such as name and roles. Roles decide what the person may do',
			),
	}),
	'documents.updateMany': z.strictObject({
		collection: collection.describe(
			'Name of the collection, from site.listCollections',
		),
		locale: language
			.optional()
			.describe(
				'Language of the texts in data, as the site names it, such as de. Left out, the main language. Fields that are not kept per language change for all of them',
			),
		where: filter.describe(
			'Conditions, such as {"title":{"like":"summer"}}. Several fields must all match; and and or take lists of conditions. Tests: equals, not_equals, in, not_in, all, exists, greater_than, greater_than_equal, less_than, less_than_equal, like (every word), not_like, contains, near. A field in a group is written seo.title, and one of a related document author.name',
		),
		max: z
			.number()
			.int()
			.min(1)
			.max(100)
			.describe(
				'The most documents this may change. When the filter matches more, nothing happens',
			),
		data: content.describe(
			'Fields to change in all of them. A list you give replaces the whole list; in a group only the fields you name change',
		),
	}),
	'documents.deleteMany': z.strictObject({
		collection: collection.describe(
			'Name of the collection, from site.listCollections',
		),
		where: filter.describe(
			'Conditions, such as {"title":{"like":"summer"}}. Several fields must all match; and and or take lists of conditions. Tests: equals, not_equals, in, not_in, all, exists, greater_than, greater_than_equal, less_than, less_than_equal, like (every word), not_like, contains, near. A field in a group is written seo.title, and one of a related document author.name',
		),
		max: z
			.number()
			.int()
			.min(1)
			.max(100)
			.describe(
				'The most documents this may delete. When the filter matches more, nothing happens',
			),
	}),
	'documents.get': z.strictObject({
		collection: slug.describe(
			'Name of the collection, from site.listCollections',
		),
		id: segment.describe('Id of the document'),
		depth: z
			.number()
			.int()
			.min(0)
			.max(5)
			.optional()
			.describe(
				'How many levels of related records to put in place of their ids. Left out, 0: only ids',
			),
		draft: z
			.boolean()
			.optional()
			.describe(
				'true reads the newest draft where there is one. Left out, what is saved as the document itself',
			),
		trash: z
			.boolean()
			.optional()
			.describe('true also gives documents in the trash. They have deletedAt'),
		locale: locale
			.optional()
			.describe(
				'Language to read, as the site names it, such as en, or all for every language at once. Left out, or with a code the site does not have, the main language',
			),
		fields: names
			.optional()
			.describe(
				'Only these fields, to keep the reply small. A field in a group is written seo.title. The id always comes',
			),
	}),
	'files.download': z.strictObject({
		collection: slug.describe(
			'Name of the collection, from site.listCollections',
		),
		id: segment.describe('Id of the document'),
		size: z
			.string()
			.min(1)
			.optional()
			.describe(
				'One of the smaller pictures Payload made, by its name under sizes in documents.get, such as thumbnail',
			),
	}),
	'documents.updateDraft': z.strictObject({
		collection: collection.describe(
			'Name of the collection, from site.listCollections',
		),
		id: segment.describe('Id of the document'),
		locale: language
			.optional()
			.describe(
				'Language of the texts in data, as the site names it, such as de. Left out, the main language. Fields that are not kept per language change for all of them',
			),
		data: content.describe(
			'Fields to change. A list you give replaces the whole list; in a group only the fields you name change',
		),
	}),
	'documents.update': z.strictObject({
		collection: collection.describe(
			'Name of the collection, from site.listCollections',
		),
		id: segment.describe('Id of the document'),
		locale: language
			.optional()
			.describe(
				'Language of the texts in data, as the site names it, such as de. Left out, the main language. Fields that are not kept per language change for all of them',
			),
		data: content.describe(
			'Fields to change. A list you give replaces the whole list; in a group only the fields you name change',
		),
	}),
	'documents.publish': z.strictObject({
		collection: collection.describe(
			'Name of the collection, from site.listCollections',
		),
		id: segment.describe('Id of the document'),
		updatedAt: z
			.string()
			.optional()
			.describe(
				'updatedAt of the draft you read. When it changed since, nothing is published. This is checked just before, so an edit in the same moment can still slip in',
			),
	}),
	'documents.unpublish': z.strictObject({
		collection: collection.describe(
			'Name of the collection, from site.listCollections',
		),
		id: segment.describe('Id of the document'),
	}),
	'documents.moveToTrash': z.strictObject({
		collection: collection.describe(
			'Name of the collection, from site.listCollections',
		),
		id: segment.describe('Id of the document'),
	}),
	'documents.restoreFromTrash': z.strictObject({
		collection: collection.describe(
			'Name of the collection, from site.listCollections',
		),
		id: segment.describe('Id of the document'),
	}),
	'files.replace': z.strictObject({
		collection: collection.describe(
			'Name of the collection, from site.listCollections',
		),
		id: segment.describe('Id of the document'),
		file: FileInputSchema.describe('The new file'),
		data: content
			.optional()
			.describe(
				'Other fields of the file, such as alt for the text that describes a picture',
			),
	}),
	'users.update': z
		.strictObject({
			collection: collection
				.optional()
				.describe(
					'Collection of the user. Left out, the one of the connection',
				),
			id: segment.describe('Id of the document'),
			email: z.email().optional().describe('New email address'),
			username: z
				.string()
				.min(1)
				.optional()
				.describe('New name to sign in with'),
			password: z.string().min(8).optional().describe('New password'),
			data: content
				.optional()
				.describe(
					'Other fields to change, such as name and roles. A list you give replaces the whole list; in a group only the fields you name change',
				),
		})
		.refine(
			({ email, username, password, data }) =>
				email ?? username ?? password ?? data,
			'Give at least one field to change',
		),
	'documents.delete': z.strictObject({
		collection: collection.describe(
			'Name of the collection, from site.listCollections',
		),
		id: segment.describe('Id of the document'),
	}),
	'users.delete': z.strictObject({
		collection: collection
			.optional()
			.describe('Collection of the user. Left out, the one of the connection'),
		id: segment.describe('Id of the document'),
	}),
	'documents.duplicate': z.strictObject({
		collection: collection.describe(
			'Name of the collection, from site.listCollections',
		),
		id: segment.describe('Id of the document'),
	}),
	'versions.list': z.strictObject({
		collection: slug.describe(
			'Name of the collection, from site.listCollections',
		),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on one page. Left out, 10'),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
		id: segment.describe('Id of the document'),
	}),
	'versions.get': z.strictObject({
		collection: slug.describe(
			'Name of the collection, from site.listCollections',
		),
		versionId: segment.describe('Id of the version'),
		locale: locale
			.optional()
			.describe(
				'Language to read, as the site names it, such as en, or all for every language at once. Left out, or with a code the site does not have, the main language',
			),
	}),
	'versions.restoreAsDraft': z.strictObject({
		collection: collection.describe(
			'Name of the collection, from site.listCollections',
		),
		versionId: segment.describe('Id of the version'),
	}),
	'versions.restore': z.strictObject({
		collection: collection.describe(
			'Name of the collection, from site.listCollections',
		),
		versionId: segment.describe('Id of the version'),
	}),
	'globals.get': z.strictObject({
		global: slug.describe('Name of the global, from site.listCollections'),
		depth: z
			.number()
			.int()
			.min(0)
			.max(5)
			.optional()
			.describe(
				'How many levels of related records to put in place of their ids. Left out, 0: only ids',
			),
		draft: z
			.boolean()
			.optional()
			.describe(
				'true reads the newest draft where there is one. Left out, what is saved as the document itself',
			),
		locale: locale
			.optional()
			.describe(
				'Language to read, as the site names it, such as en, or all for every language at once. Left out, or with a code the site does not have, the main language',
			),
		fields: names
			.optional()
			.describe(
				'Only these fields, to keep the reply small. A field in a group is written seo.title. The id always comes',
			),
	}),
	'globals.updateDraft': z.strictObject({
		global: slug.describe('Name of the global, from site.listCollections'),
		locale: language
			.optional()
			.describe(
				'Language of the texts in data, as the site names it, such as de. Left out, the main language. Fields that are not kept per language change for all of them',
			),
		data: content.describe(
			'Fields to change. A list you give replaces the whole list; in a group only the fields you name change',
		),
	}),
	'globals.update': z.strictObject({
		global: slug.describe('Name of the global, from site.listCollections'),
		locale: language
			.optional()
			.describe(
				'Language of the texts in data, as the site names it, such as de. Left out, the main language. Fields that are not kept per language change for all of them',
			),
		data: content.describe(
			'Fields to change. A list you give replaces the whole list; in a group only the fields you name change',
		),
	}),
	'globals.publish': z.strictObject({
		global: slug.describe('Name of the global, from site.listCollections'),
		updatedAt: z
			.string()
			.optional()
			.describe(
				'updatedAt of the draft you read. When it changed since, nothing is published. This is checked just before, so an edit in the same moment can still slip in',
			),
	}),
	'globals.listVersions': z.strictObject({
		global: slug.describe('Name of the global, from site.listCollections'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on one page. Left out, 10'),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
	}),
	'globals.getVersion': z.strictObject({
		global: slug.describe('Name of the global, from site.listCollections'),
		versionId: segment.describe('Id of the version'),
		locale: locale
			.optional()
			.describe(
				'Language to read, as the site names it, such as en, or all for every language at once. Left out, or with a code the site does not have, the main language',
			),
	}),
	'globals.restoreVersion': z.strictObject({
		global: slug.describe('Name of the global, from site.listCollections'),
		versionId: segment.describe('Id of the version'),
	}),
	'users.unlock': z
		.strictObject({
			collection: collection
				.optional()
				.describe(
					'Collection of the user. Left out, the one of the connection',
				),
			email: z.email().optional().describe('Email address of the user'),
			username: z
				.string()
				.min(1)
				.optional()
				.describe('Or the name they sign in with'),
		})
		.refine(
			({ email, username }) =>
				(email === undefined) !== (username === undefined),
			'Give email or username',
		),
	'users.sendPasswordReset': z
		.strictObject({
			collection: collection
				.optional()
				.describe(
					'Collection of the user. Left out, the one of the connection',
				),
			email: z.email().optional().describe('Email address of the user'),
			username: z
				.string()
				.min(1)
				.optional()
				.describe('Or the name they sign in with'),
		})
		.refine(
			({ email, username }) =>
				(email === undefined) !== (username === undefined),
			'Give email or username',
		),
};

export const payloadcmsEndpointOutputSchemas = {
	'account.getMe': z.looseObject({
		user: z.looseObject({ id }),
		collection: text,
	}),
	'site.listCollections': z.looseObject({
		collections: z.array(
			z.looseObject({
				slug: z.string(),
				create: right,
				read: right,
				update: right,
				delete: right,
				readVersions: right,
			}),
		),
		globals: z.array(
			z.looseObject({
				slug: z.string(),
				read: right,
				update: right,
				readVersions: right,
			}),
		),
	}),
	'site.getCollection': z.looseObject({
		collection: z.string(),
		documents: z.number(),
		drafts: z.boolean(),
		trash: z.boolean(),
		files: z.boolean(),
		users: z.boolean(),
	}),
	'documents.count': z.looseObject({ totalDocs: z.number() }),
	'documents.find': z.looseObject({
		docs: z.array(z.looseObject({ id })),
		totalDocs: count,
		limit: count.nullish(),
		page: count.nullish(),
		totalPages: count.nullish(),
		hasNextPage: flag.nullish(),
		hasPrevPage: flag.nullish(),
		nextPage: count.nullish(),
		prevPage: count.nullish(),
		pagingCounter: count.nullish(),
	}),
	'documents.createDraft': saved,
	'documents.create': saved,
	'files.upload': saved,
	'users.create': saved,
	'documents.updateMany': z.looseObject({
		changed: z.array(id),
		failed: z.array(z.looseObject({ id: id.nullish(), reason: z.string() })),
	}),
	'documents.deleteMany': z.looseObject({
		deleted: z.array(id),
		failed: z.array(z.looseObject({ id: id.nullish(), reason: z.string() })),
	}),
	'documents.get': z.looseObject({ id }),
	'files.download': FileOutputSchema,
	'documents.updateDraft': saved,
	'documents.update': saved,
	'documents.publish': saved,
	'documents.unpublish': saved,
	'documents.moveToTrash': saved,
	'documents.restoreFromTrash': saved,
	'files.replace': saved,
	'users.update': saved,
	'documents.delete': saved,
	'users.delete': saved,
	'documents.duplicate': saved,
	'versions.list': z.looseObject({
		docs: z.array(
			z.looseObject({
				id,
				parent: open.nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
				latest: flag.nullish(),
				autosave: flag.nullish(),
				status: text.nullish(),
			}),
		),
		totalDocs: count,
		totalPages: count.nullish(),
		page: count.nullish(),
		hasNextPage: flag.nullish(),
		nextPage: count.nullish(),
	}),
	'versions.get': z.looseObject({
		id,
		parent: open.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		latest: flag.nullish(),
		autosave: flag.nullish(),
		version: z.looseObject({}),
	}),
	'versions.restoreAsDraft': saved,
	'versions.restore': saved,
	'globals.get': z.looseObject({}),
	'globals.updateDraft': z.looseObject({
		global: z.looseObject({}),
		notInReply: z.array(z.string()).nullish(),
	}),
	'globals.update': z.looseObject({
		global: z.looseObject({}),
		notInReply: z.array(z.string()).nullish(),
	}),
	'globals.publish': z.looseObject({
		global: z.looseObject({}),
		notInReply: z.array(z.string()).nullish(),
	}),
	'globals.listVersions': z.looseObject({
		docs: z.array(
			z.looseObject({
				id,
				parent: open.nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
				latest: flag.nullish(),
				autosave: flag.nullish(),
				status: text.nullish(),
			}),
		),
		totalDocs: count,
		totalPages: count.nullish(),
		page: count.nullish(),
		hasNextPage: flag.nullish(),
		nextPage: count.nullish(),
	}),
	'globals.getVersion': z.looseObject({
		id,
		parent: open.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		latest: flag.nullish(),
		autosave: flag.nullish(),
		version: z.looseObject({}),
	}),
	'globals.restoreVersion': z.looseObject({ version: z.looseObject({}) }),
	'users.unlock': z.looseObject({ unlocked: z.literal(true) }),
	'users.sendPasswordReset': z.looseObject({ requested: z.literal(true) }),
};
