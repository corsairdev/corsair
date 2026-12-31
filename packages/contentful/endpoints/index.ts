import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { call } from '../client';
import type { ContentfulContext } from '../index';
import { inputError } from './input-error';

const text = z.string().trim().min(1);
const id = z
	.string()
	.regex(/^[a-zA-Z0-9._-]{1,64}$/)
	.refine((v) => v !== '.' && v !== '..');
const locale = z.string().regex(/^[a-zA-Z0-9_-]+$/);
const version = z.int().positive();
const number = z.union([z.number(), z.string().regex(/^\d+$/)]);
const sys = z.looseObject({
	id: text,
	type: text,
	version: number.nullish(),
	updatedAt: z.string().nullish(),
	publishedVersion: number.nullish(),
});
const resource = z.looseObject({ sys });
function model<T extends string>(type: T) {
	return resource.extend({ sys: sys.extend({ type: z.literal(type) }) });
}
// The space defines localized fields and tag references separately for each content type.
const fields = z.record(z.string(), z.unknown());
const entry = model('Entry').extend({ fields });
const asset = model('Asset').extend({ fields });
const contentType = model('ContentType').extend({
	name: z.string().nullish(),
	fields: z.array(z.looseObject({ id: text })).nullish(),
});
const tag = model('Tag').extend({ name: z.string() });
const space = model('Space').extend({ name: z.string().nullish() });
const language = model('Locale').extend({
	code: text,
	name: z.string().nullish(),
});
// Status-change examples in the CMA reference omit all or part of sys.
const changed = z.looseObject({
	fields,
	metadata: z.looseObject({ tags: z.array(z.unknown()).nullish() }).optional(),
	sys: sys.partial().optional(),
});
// Contentful's management SDK defines filters as a comparison or its negation.
const documentField = z.strictObject({
	doc: z.enum([
		'sys.id',
		'sys.contentType.sys.id',
		'sys.environment.sys.id',
		'sys.createdBy.sys.id',
		'sys.updatedBy.sys.id',
		'sys.updated.sys.id',
		'sys.deletedBy.sys.id',
	]),
});
const comparison = z.union([
	z.strictObject({ equals: z.tuple([documentField, text]) }),
	z.strictObject({ in: z.tuple([documentField, z.array(text).min(1)]) }),
	z.strictObject({
		regexp: z.tuple([documentField, z.strictObject({ pattern: z.string() })]),
	}),
]);
const webhookFilters = z.array(
	z.union([comparison, z.strictObject({ not: comparison })]),
);
const hook = z.object({
	filters: webhookFilters.nullish(),
	sys: z.object({
		id: text,
		type: z.literal('WebhookDefinition'),
		version: number.nullish(),
	}),
	active: z.boolean(),
	name: z.string(),
	topics: z.array(z.string()),
});
function collection<T extends z.ZodType>(item: T) {
	return z.looseObject({
		items: z.array(item),
		limit: number,
		skip: number,
		total: number,
		includes: z
			.looseObject({
				Entry: z.array(entry).optional(),
				Asset: z.array(asset).optional(),
			})
			.optional(),
	});
}
const pagination = {
	skip: z.int().nonnegative().optional(),
	limit: z.int().positive().max(1000).optional(),
};
const search = {
	...pagination,
	query: text.optional(),
	order: text.optional(),
	content_type: id.optional(),
};
const filters = z
	.record(
		z
			.string()
			.regex(
				/^(?:fields|sys|metadata)\.[A-Za-z0-9_.-]+(?:\[(?:in|nin|exists|ne|gt|gte|lt|lte|match|all|near|within)\])?$/,
			),
		z.union([text, z.boolean(), z.number()]),
	)
	.optional();
const localFields = z.record(text, z.record(locale, z.json()));
const metadata = z
	.strictObject({
		tags: z
			.array(
				z.strictObject({
					sys: z.strictObject({
						id,
						type: z.literal('Link'),
						linkType: z.literal('Tag'),
					}),
				}),
			)
			.optional(),
		concepts: z
			.array(
				z.strictObject({
					sys: z.strictObject({
						id,
						type: z.literal('Link'),
						linkType: z.literal('TaxonomyConcept'),
					}),
				}),
			)
			.optional(),
	})
	.optional();
const localized = z.strictObject({ fields: localFields, metadata });
const receiver = z.url({ protocol: /^https$/ }).refine((value) => {
	if (!URL.canParse(value)) return false;
	const target = new URL(value);
	return !target.username && !target.password && !target.hash;
});
const assetFile = z.union([
	z.strictObject({ fileName: text, contentType: text, upload: receiver }),
	z.strictObject({
		fileName: text,
		contentType: text,
		uploadFrom: z.strictObject({
			sys: z.strictObject({
				type: z.literal('Link'),
				linkType: z.literal('Upload'),
				id,
			}),
		}),
	}),
	z.strictObject({
		fileName: text,
		contentType: text,
		url: z
			.string()
			.regex(/^(?:https:)?\/\/[a-z0-9.-]+\.ctfassets\.net\/[^\s]+$/i),
		details: z.record(text, z.json()).optional(),
	}),
]);
const assetInput = z.strictObject({
	fields: z.strictObject({
		title: z.record(locale, text),
		description: z.record(locale, z.string()).optional(),
		file: z.record(locale, assetFile),
	}),
	metadata,
});
const subscription = z.strictObject({
	filters: webhookFilters.optional(),
	name: text,
	url: receiver,
	topics: z
		.array(
			z.enum([
				'Entry.create',
				'Entry.save',
				'Entry.publish',
				'Entry.unpublish',
				'Entry.delete',
				'Entry.auto_save',
				'Entry.archive',
				'Entry.unarchive',
				'Asset.create',
				'Asset.save',
				'Asset.publish',
				'Asset.unpublish',
				'Asset.delete',
				'Asset.auto_save',
				'Asset.archive',
				'Asset.unarchive',
				'ContentType.create',
				'ContentType.save',
				'ContentType.publish',
				'ContentType.unpublish',
				'ContentType.delete',
			]),
		)
		.min(1),
	active: z.boolean(),
});
const fieldDefinition = z.strictObject({
	id,
	name: text,
	type: z.enum([
		'Symbol',
		'Text',
		'RichText',
		'Integer',
		'Number',
		'Date',
		'Boolean',
		'Object',
		'Location',
		'Link',
		'Array',
	]),
	required: z.boolean().optional(),
	localized: z.boolean().optional(),
	disabled: z.boolean().optional(),
	omitted: z.boolean().optional(),
	linkType: z.enum(['Entry', 'Asset']).optional(),
	items: z.record(text, z.json()).optional(),
	validations: z.array(z.record(text, z.json())).optional(),
	defaultValue: z.record(locale, z.json()).optional(),
});
const definition = z.strictObject({
	name: text,
	description: z.string().optional(),
	displayField: id.optional(),
	fields: z.array(fieldDefinition),
});
const continuation = z.url({ protocol: /^https$/ }).refine((value) => {
	if (!URL.canParse(value)) return false;
	const url = new URL(value);
	return (
		!url.username &&
		!url.password &&
		!url.hash &&
		['cdn.contentful.com', 'cdn.eu.contentful.com'].includes(url.host) &&
		!!url.searchParams.get('sync_token') &&
		!url.searchParams.has('access_token')
	);
});
const sync = z
	.object({
		items: z.array(resource),
		nextPageUrl: continuation.optional(),
		nextSyncUrl: continuation.optional(),
	})
	.refine((v) => Boolean(v.nextPageUrl) !== Boolean(v.nextSyncUrl));

function operation<I extends z.ZodType, O extends z.ZodType>(
	input: I,
	output: O,
	description: string,
	// A transport can return arbitrary JSON. The output schema for this operation checks it before returning.
	run: (key: string, args: z.output<I>) => Promise<unknown>,
	riskLevel: 'read' | 'write' | 'destructive' = 'read',
) {
	const endpoint: CorsairEndpoint<
		ContentfulContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) throw inputError('Contentful', input, parsed.error);
		const result = output.safeParse(await run(ctx.key, parsed.data));
		if (!result.success)
			throw new Error(
				'Invalid Contentful response. Check the account before resubmitting a change.',
			);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel };
}

const operations = {
	'connection.check': operation(
		z.strictObject({}),
		z.union([model('User'), space]),
		'Verify the management user or the selected delivery space.',
		(key, _args) => call(key, `/users/me`),
		'read',
	),
	'spaces.list': operation(
		z.strictObject({ ...pagination }),
		collection(space),
		'List spaces available to the management account.',
		(key, query) => call(key, `/spaces`, { query }),
		'read',
	),
	'spaces.get': operation(
		z.strictObject({ spaceId: id }),
		space,
		'Read space settings.',
		(key, { spaceId }) => call(key, `/spaces/${spaceId}`),
		'read',
	),
	'delivery.space': operation(
		z.strictObject({ spaceId: id }),
		space,
		'Read the delivery space and available locales.',
		(key, { spaceId }) => call(key, `/spaces/${spaceId}`, { delivery: true }),
		'read',
	),
	'environments.list': operation(
		z.strictObject({ spaceId: id, ...pagination }),
		collection(model('Environment')),
		'List environments in a space.',
		(key, { spaceId, ...query }) =>
			call(key, `/spaces/${spaceId}/environments`, { query }),
		'read',
	),
	'environments.get': operation(
		z.strictObject({ spaceId: id, environmentId: id }),
		model('Environment'),
		'Read environment status and aliases.',
		(key, { spaceId, environmentId }) =>
			call(key, `/spaces/${spaceId}/environments/${environmentId}`),
		'read',
	),
	'organizations.list': operation(
		z.strictObject({ ...pagination }),
		collection(model('Organization')),
		'List organizations for this account.',
		(key, query) => call(key, `/organizations`, { query }),
		'read',
	),
	'entries.list': operation(
		z.strictObject({ spaceId: id, environmentId: id, ...search, filters }),
		collection(entry),
		'List entries in the management environment.',
		(key, { spaceId, environmentId, filters, ...query }) =>
			call(key, `/spaces/${spaceId}/environments/${environmentId}/entries`, {
				query: { ...query, ...filters },
			}),
		'read',
	),
	'entries.get': operation(
		z.strictObject({ spaceId: id, environmentId: id, entryId: id }),
		entry,
		'Get a management entry by ID.',
		(key, { spaceId, environmentId, entryId }) =>
			call(
				key,
				`/spaces/${spaceId}/environments/${environmentId}/entries/${entryId}`,
			),
		'read',
	),
	'delivery.entries': operation(
		z.strictObject({
			spaceId: id,
			environmentId: id,
			...search,
			filters,
			locale: text.optional(),
			include: z.int().min(0).max(10).optional(),
		}),
		collection(entry),
		'List published entries from the CDN.',
		(key, { spaceId, environmentId, filters, ...query }) =>
			call(key, `/spaces/${spaceId}/environments/${environmentId}/entries`, {
				delivery: true,
				query: { ...query, ...filters },
			}),
		'read',
	),
	'delivery.entry': operation(
		z.strictObject({
			spaceId: id,
			environmentId: id,
			entryId: id,
			locale: text.optional(),
		}),
		entry,
		'Read one published entry from the CDN.',
		(key, { spaceId, environmentId, entryId, ...query }) =>
			call(
				key,
				`/spaces/${spaceId}/environments/${environmentId}/entries/${entryId}`,
				{ delivery: true, query },
			),
		'read',
	),
	'entries.create': operation(
		z.strictObject({
			spaceId: id,
			environmentId: id,
			body: localized,
			contentType: id,
		}),
		entry,
		'Create a draft entry with an automatically generated ID.',
		(key, { spaceId, environmentId, body, contentType }) =>
			call(key, `/spaces/${spaceId}/environments/${environmentId}/entries`, {
				method: 'POST',
				body,
				contentType,
			}),
		'write',
	),
	'entries.update': operation(
		z.strictObject({
			spaceId: id,
			environmentId: id,
			entryId: id,
			body: localized,
			version: version,
		}),
		entry,
		'Replace a entry using its current sys.version. Include all fields and locales.',
		(key, { spaceId, environmentId, entryId, body, version }) =>
			call(
				key,
				`/spaces/${spaceId}/environments/${environmentId}/entries/${entryId}`,
				{ method: 'PUT', body, version },
			),
		'destructive',
	),
	'entries.publish': operation(
		z.strictObject({
			spaceId: id,
			environmentId: id,
			entryId: id,
			version: version,
		}),
		changed,
		'Publish a entry at the specified version.',
		(key, { spaceId, environmentId, entryId, version }) =>
			call(
				key,
				`/spaces/${spaceId}/environments/${environmentId}/entries/${entryId}/published`,
				{ method: 'PUT', version },
			),
		'destructive',
	),
	'entries.unpublish': operation(
		z.strictObject({
			spaceId: id,
			environmentId: id,
			entryId: id,
			version: version,
		}),
		changed,
		'Unpublish a entry at the specified version.',
		(key, { spaceId, environmentId, entryId, version }) =>
			call(
				key,
				`/spaces/${spaceId}/environments/${environmentId}/entries/${entryId}/published`,
				{ method: 'DELETE', version },
			),
		'destructive',
	),
	'entries.archive': operation(
		z.strictObject({
			spaceId: id,
			environmentId: id,
			entryId: id,
			version: version,
		}),
		changed,
		'Archive a entry at the specified version.',
		(key, { spaceId, environmentId, entryId, version }) =>
			call(
				key,
				`/spaces/${spaceId}/environments/${environmentId}/entries/${entryId}/archived`,
				{ method: 'PUT', version },
			),
		'destructive',
	),
	'entries.unarchive': operation(
		z.strictObject({
			spaceId: id,
			environmentId: id,
			entryId: id,
			version: version,
		}),
		changed,
		'Unarchive a entry at the specified version.',
		(key, { spaceId, environmentId, entryId, version }) =>
			call(
				key,
				`/spaces/${spaceId}/environments/${environmentId}/entries/${entryId}/archived`,
				{ method: 'DELETE', version },
			),
		'destructive',
	),
	'entries.delete': operation(
		z.strictObject({
			spaceId: id,
			environmentId: id,
			entryId: id,
			version: version,
		}),
		z.object({ status: z.literal(204) }),
		'Permanently delete the entry.',
		(key, { spaceId, environmentId, entryId, version }) =>
			call(
				key,
				`/spaces/${spaceId}/environments/${environmentId}/entries/${entryId}`,
				{ method: 'DELETE', version, emptyStatus: 204 },
			),
		'destructive',
	),
	'assets.list': operation(
		z.strictObject({
			spaceId: id,
			environmentId: id,
			...pagination,
			query: text.optional(),
			order: text.optional(),
			filters,
		}),
		collection(asset),
		'List assets in the management environment.',
		(key, { spaceId, environmentId, filters, ...query }) =>
			call(key, `/spaces/${spaceId}/environments/${environmentId}/assets`, {
				query: { ...query, ...filters },
			}),
		'read',
	),
	'assets.get': operation(
		z.strictObject({ spaceId: id, environmentId: id, assetId: id }),
		asset,
		'Get a management asset by ID.',
		(key, { spaceId, environmentId, assetId }) =>
			call(
				key,
				`/spaces/${spaceId}/environments/${environmentId}/assets/${assetId}`,
			),
		'read',
	),
	'delivery.assets': operation(
		z.strictObject({
			spaceId: id,
			environmentId: id,
			...pagination,
			query: text.optional(),
			order: text.optional(),
			filters,
			locale: text.optional(),
			include: z.int().min(0).max(10).optional(),
		}),
		collection(asset),
		'List published assets from the CDN.',
		(key, { spaceId, environmentId, filters, ...query }) =>
			call(key, `/spaces/${spaceId}/environments/${environmentId}/assets`, {
				delivery: true,
				query: { ...query, ...filters },
			}),
		'read',
	),
	'delivery.asset': operation(
		z.strictObject({
			spaceId: id,
			environmentId: id,
			assetId: id,
			locale: text.optional(),
		}),
		asset,
		'Read one published asset from the CDN.',
		(key, { spaceId, environmentId, assetId, ...query }) =>
			call(
				key,
				`/spaces/${spaceId}/environments/${environmentId}/assets/${assetId}`,
				{ delivery: true, query },
			),
		'read',
	),
	'assets.create': operation(
		z.strictObject({ spaceId: id, environmentId: id, body: assetInput }),
		asset,
		'Create a draft asset with an automatically generated ID.',
		(key, { spaceId, environmentId, body }) =>
			call(key, `/spaces/${spaceId}/environments/${environmentId}/assets`, {
				method: 'POST',
				body,
			}),
		'write',
	),
	'assets.update': operation(
		z.strictObject({
			spaceId: id,
			environmentId: id,
			assetId: id,
			body: assetInput,
			version: version,
		}),
		asset,
		'Replace a asset using its current sys.version. Include all fields and locales.',
		(key, { spaceId, environmentId, assetId, body, version }) =>
			call(
				key,
				`/spaces/${spaceId}/environments/${environmentId}/assets/${assetId}`,
				{ method: 'PUT', body, version },
			),
		'destructive',
	),
	'assets.publish': operation(
		z.strictObject({
			spaceId: id,
			environmentId: id,
			assetId: id,
			version: version,
		}),
		changed,
		'Publish a asset at the specified version.',
		(key, { spaceId, environmentId, assetId, version }) =>
			call(
				key,
				`/spaces/${spaceId}/environments/${environmentId}/assets/${assetId}/published`,
				{ method: 'PUT', version },
			),
		'destructive',
	),
	'assets.unpublish': operation(
		z.strictObject({
			spaceId: id,
			environmentId: id,
			assetId: id,
			version: version,
		}),
		changed,
		'Unpublish a asset at the specified version.',
		(key, { spaceId, environmentId, assetId, version }) =>
			call(
				key,
				`/spaces/${spaceId}/environments/${environmentId}/assets/${assetId}/published`,
				{ method: 'DELETE', version },
			),
		'destructive',
	),
	'assets.archive': operation(
		z.strictObject({
			spaceId: id,
			environmentId: id,
			assetId: id,
			version: version,
		}),
		changed,
		'Archive a asset at the specified version.',
		(key, { spaceId, environmentId, assetId, version }) =>
			call(
				key,
				`/spaces/${spaceId}/environments/${environmentId}/assets/${assetId}/archived`,
				{ method: 'PUT', version },
			),
		'destructive',
	),
	'assets.unarchive': operation(
		z.strictObject({
			spaceId: id,
			environmentId: id,
			assetId: id,
			version: version,
		}),
		changed,
		'Unarchive a asset at the specified version.',
		(key, { spaceId, environmentId, assetId, version }) =>
			call(
				key,
				`/spaces/${spaceId}/environments/${environmentId}/assets/${assetId}/archived`,
				{ method: 'DELETE', version },
			),
		'destructive',
	),
	'assets.delete': operation(
		z.strictObject({
			spaceId: id,
			environmentId: id,
			assetId: id,
			version: version,
		}),
		z.object({ status: z.literal(204) }),
		'Permanently delete the asset.',
		(key, { spaceId, environmentId, assetId, version }) =>
			call(
				key,
				`/spaces/${spaceId}/environments/${environmentId}/assets/${assetId}`,
				{ method: 'DELETE', version, emptyStatus: 204 },
			),
		'destructive',
	),
	'contentTypes.list': operation(
		z.strictObject({ spaceId: id, environmentId: id, ...pagination }),
		collection(contentType),
		'List content types in the management environment.',
		(key, { spaceId, environmentId, ...query }) =>
			call(
				key,
				`/spaces/${spaceId}/environments/${environmentId}/contentTypes`,
				{ query },
			),
		'read',
	),
	'contentTypes.get': operation(
		z.strictObject({ spaceId: id, environmentId: id, contentTypeId: id }),
		contentType,
		'Get a management content type by ID.',
		(key, { spaceId, environmentId, contentTypeId }) =>
			call(
				key,
				`/spaces/${spaceId}/environments/${environmentId}/contentTypes/${contentTypeId}`,
			),
		'read',
	),
	'delivery.contentTypes': operation(
		z.strictObject({ spaceId: id, environmentId: id, ...pagination }),
		collection(contentType),
		'List published content types from the CDN.',
		(key, { spaceId, environmentId, ...query }) =>
			call(
				key,
				`/spaces/${spaceId}/environments/${environmentId}/contentTypes`,
				{ delivery: true, query },
			),
		'read',
	),
	'delivery.contentType': operation(
		z.strictObject({ spaceId: id, environmentId: id, contentTypeId: id }),
		contentType,
		'Read one published content type from the CDN.',
		(key, { spaceId, environmentId, contentTypeId }) =>
			call(
				key,
				`/spaces/${spaceId}/environments/${environmentId}/contentTypes/${contentTypeId}`,
				{ delivery: true },
			),
		'read',
	),
	'contentTypes.create': operation(
		z.strictObject({ spaceId: id, environmentId: id, body: definition }),
		contentType,
		'Create a draft content type with an automatically generated ID.',
		(key, { spaceId, environmentId, body }) =>
			call(
				key,
				`/spaces/${spaceId}/environments/${environmentId}/contentTypes`,
				{ method: 'POST', body },
			),
		'write',
	),
	'contentTypes.update': operation(
		z.strictObject({
			spaceId: id,
			environmentId: id,
			contentTypeId: id,
			body: definition,
			version: version,
		}),
		contentType,
		'Replace a content type using its current sys.version. Include all fields and locales.',
		(key, { spaceId, environmentId, contentTypeId, body, version }) =>
			call(
				key,
				`/spaces/${spaceId}/environments/${environmentId}/contentTypes/${contentTypeId}`,
				{ method: 'PUT', body, version },
			),
		'destructive',
	),
	'contentTypes.activate': operation(
		z.strictObject({
			spaceId: id,
			environmentId: id,
			contentTypeId: id,
			version: version,
		}),
		contentType,
		'Activate a content type at the specified version.',
		(key, { spaceId, environmentId, contentTypeId, version }) =>
			call(
				key,
				`/spaces/${spaceId}/environments/${environmentId}/contentTypes/${contentTypeId}/published`,
				{ method: 'PUT', version },
			),
		'destructive',
	),
	'contentTypes.deactivate': operation(
		z.strictObject({
			spaceId: id,
			environmentId: id,
			contentTypeId: id,
			version: version,
		}),
		contentType,
		'Deactivate a content type at the specified version.',
		(key, { spaceId, environmentId, contentTypeId, version }) =>
			call(
				key,
				`/spaces/${spaceId}/environments/${environmentId}/contentTypes/${contentTypeId}/published`,
				{ method: 'DELETE', version },
			),
		'destructive',
	),
	'contentTypes.delete': operation(
		z.strictObject({
			spaceId: id,
			environmentId: id,
			contentTypeId: id,
			version: version,
		}),
		z.object({ status: z.literal(204) }),
		'Permanently delete the content type.',
		(key, { spaceId, environmentId, contentTypeId, version }) =>
			call(
				key,
				`/spaces/${spaceId}/environments/${environmentId}/contentTypes/${contentTypeId}`,
				{ method: 'DELETE', version, emptyStatus: 204 },
			),
		'destructive',
	),
	'locales.list': operation(
		z.strictObject({ spaceId: id, environmentId: id, ...pagination }),
		collection(language),
		'List locales in the management environment.',
		(key, { spaceId, environmentId, ...query }) =>
			call(key, `/spaces/${spaceId}/environments/${environmentId}/locales`, {
				query,
			}),
		'read',
	),
	'locales.get': operation(
		z.strictObject({ spaceId: id, environmentId: id, localeId: id }),
		language,
		'Get a management locale by ID.',
		(key, { spaceId, environmentId, localeId }) =>
			call(
				key,
				`/spaces/${spaceId}/environments/${environmentId}/locales/${localeId}`,
			),
		'read',
	),
	'delivery.locales': operation(
		z.strictObject({ spaceId: id, environmentId: id, ...pagination }),
		collection(language),
		'List published locales from the CDN.',
		(key, { spaceId, environmentId, ...query }) =>
			call(key, `/spaces/${spaceId}/environments/${environmentId}/locales`, {
				delivery: true,
				query,
			}),
		'read',
	),
	'tags.list': operation(
		z.strictObject({ spaceId: id, environmentId: id, ...pagination }),
		collection(tag),
		'List tags in the management environment.',
		(key, { spaceId, environmentId, ...query }) =>
			call(key, `/spaces/${spaceId}/environments/${environmentId}/tags`, {
				query,
			}),
		'read',
	),
	'tags.get': operation(
		z.strictObject({ spaceId: id, environmentId: id, tagId: id }),
		tag,
		'Get a management tag by ID.',
		(key, { spaceId, environmentId, tagId }) =>
			call(
				key,
				`/spaces/${spaceId}/environments/${environmentId}/tags/${tagId}`,
			),
		'read',
	),
	'tags.delete': operation(
		z.strictObject({
			spaceId: id,
			environmentId: id,
			tagId: id,
			version: version,
		}),
		z.object({ status: z.literal(204) }),
		'Permanently delete the tag.',
		(key, { spaceId, environmentId, tagId, version }) =>
			call(
				key,
				`/spaces/${spaceId}/environments/${environmentId}/tags/${tagId}`,
				{ method: 'DELETE', version, emptyStatus: 204 },
			),
		'destructive',
	),
	'assets.process': operation(
		z.strictObject({
			spaceId: id,
			environmentId: id,
			assetId: id,
			locale: locale,
			version: version,
		}),
		z.object({ status: z.literal(204) }),
		'Start processing a previously uploaded asset file for one locale.',
		(key, { spaceId, environmentId, assetId, locale, version }) =>
			call(
				key,
				`/spaces/${spaceId}/environments/${environmentId}/assets/${assetId}/files/${locale}/process`,
				{ method: 'PUT', version, emptyStatus: 204 },
			),
		'destructive',
	),
	'tags.create': operation(
		z.strictObject({
			spaceId: id,
			environmentId: id,
			tagId: id,
			body: z.strictObject({ name: text }),
			visibility: z.enum(['public', 'private']),
		}),
		tag,
		'Create a public or private tag with a stable ID.',
		(key, { spaceId, environmentId, tagId, body, visibility }) =>
			call(
				key,
				`/spaces/${spaceId}/environments/${environmentId}/tags/${tagId}`,
				{ method: 'PUT', body, visibility },
			),
		'write',
	),
	'delivery.sync': operation(
		z
			.strictObject({
				spaceId: id,
				environmentId: id,
				initial: z.literal(true).optional(),
				sync_token: text.optional(),
				limit: z.int().positive().max(1000).optional(),
				type: z
					.enum(['Entry', 'Asset', 'Deletion', 'DeletedEntry', 'DeletedAsset'])
					.optional(),
				content_type: id.optional(),
			})
			.refine((v) =>
				v.sync_token
					? !v.initial && !v.limit && !v.type && !v.content_type
					: !!v.initial && (!v.content_type || v.type === 'Entry'),
			),
		sync,
		'Start synchronization or supply a sync_token from the preceding page or delta URL.',
		(key, { spaceId, environmentId, ...query }) =>
			call(key, `/spaces/${spaceId}/environments/${environmentId}/sync`, {
				delivery: true,
				query,
			}),
		'read',
	),
	'webhooks.list': operation(
		z.strictObject({ spaceId: id, ...pagination }),
		collection(hook),
		'List subscriptions without credentials or destination URLs.',
		(key, { spaceId, ...query }) =>
			call(key, `/spaces/${spaceId}/webhook_definitions`, { query }),
		'read',
	),
	'webhooks.get': operation(
		z.strictObject({ spaceId: id, webhookId: id }),
		hook,
		'Read webhook topics and activation state.',
		(key, { spaceId, webhookId }) =>
			call(key, `/spaces/${spaceId}/webhook_definitions/${webhookId}`),
		'read',
	),
	'webhooks.create': operation(
		z.strictObject({ spaceId: id, body: subscription }),
		hook,
		'Subscribe an HTTPS receiver to selected content changes. Enable space signing before subscribing.',
		(key, { spaceId, body }) =>
			call(key, `/spaces/${spaceId}/webhook_definitions`, {
				method: 'POST',
				body,
			}),
		'destructive',
	),
	'webhooks.replace': operation(
		z.strictObject({
			spaceId: id,
			webhookId: id,
			body: subscription,
			version: version,
		}),
		hook,
		'Replace a subscription and its filters with the supplied configuration.',
		(key, { spaceId, webhookId, body, version }) =>
			call(key, `/spaces/${spaceId}/webhook_definitions/${webhookId}`, {
				method: 'PUT',
				body,
				version,
			}),
		'destructive',
	),
	'webhooks.delete': operation(
		z.strictObject({ spaceId: id, webhookId: id, version: version }),
		z.object({ status: z.literal(204) }),
		'Remove a subscription from this space.',
		(key, { spaceId, webhookId, version }) =>
			call(key, `/spaces/${spaceId}/webhook_definitions/${webhookId}`, {
				method: 'DELETE',
				version,
				emptyStatus: 204,
			}),
		'destructive',
	),
};
export const contentfulEndpoints = {
	connection: { check: operations['connection.check'].endpoint },
	spaces: {
		list: operations['spaces.list'].endpoint,
		get: operations['spaces.get'].endpoint,
	},
	delivery: {
		space: operations['delivery.space'].endpoint,
		entries: operations['delivery.entries'].endpoint,
		entry: operations['delivery.entry'].endpoint,
		assets: operations['delivery.assets'].endpoint,
		asset: operations['delivery.asset'].endpoint,
		contentTypes: operations['delivery.contentTypes'].endpoint,
		contentType: operations['delivery.contentType'].endpoint,
		locales: operations['delivery.locales'].endpoint,
		sync: operations['delivery.sync'].endpoint,
	},
	environments: {
		list: operations['environments.list'].endpoint,
		get: operations['environments.get'].endpoint,
	},
	organizations: { list: operations['organizations.list'].endpoint },
	entries: {
		list: operations['entries.list'].endpoint,
		get: operations['entries.get'].endpoint,
		create: operations['entries.create'].endpoint,
		update: operations['entries.update'].endpoint,
		publish: operations['entries.publish'].endpoint,
		unpublish: operations['entries.unpublish'].endpoint,
		archive: operations['entries.archive'].endpoint,
		unarchive: operations['entries.unarchive'].endpoint,
		delete: operations['entries.delete'].endpoint,
	},
	assets: {
		list: operations['assets.list'].endpoint,
		get: operations['assets.get'].endpoint,
		create: operations['assets.create'].endpoint,
		update: operations['assets.update'].endpoint,
		publish: operations['assets.publish'].endpoint,
		unpublish: operations['assets.unpublish'].endpoint,
		archive: operations['assets.archive'].endpoint,
		unarchive: operations['assets.unarchive'].endpoint,
		delete: operations['assets.delete'].endpoint,
		process: operations['assets.process'].endpoint,
	},
	contentTypes: {
		list: operations['contentTypes.list'].endpoint,
		get: operations['contentTypes.get'].endpoint,
		create: operations['contentTypes.create'].endpoint,
		update: operations['contentTypes.update'].endpoint,
		activate: operations['contentTypes.activate'].endpoint,
		deactivate: operations['contentTypes.deactivate'].endpoint,
		delete: operations['contentTypes.delete'].endpoint,
	},
	locales: {
		list: operations['locales.list'].endpoint,
		get: operations['locales.get'].endpoint,
	},
	tags: {
		list: operations['tags.list'].endpoint,
		get: operations['tags.get'].endpoint,
		delete: operations['tags.delete'].endpoint,
		create: operations['tags.create'].endpoint,
	},
	webhooks: {
		list: operations['webhooks.list'].endpoint,
		get: operations['webhooks.get'].endpoint,
		create: operations['webhooks.create'].endpoint,
		replace: operations['webhooks.replace'].endpoint,
		delete: operations['webhooks.delete'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the relationship between each ID and its field.
// Each projection keeps the original ID and reads only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// Preserve each ID's exact input/output pair after Object.fromEntries widens the keys.
// The input map defines the complete operation set. Each entry joins the
// input and output at the same key, a relationship fromEntries cannot infer.
export const contentfulEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const contentfulEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const contentfulEndpointInputSchemas = project('input');
export const contentfulEndpointOutputSchemas = project('output');
