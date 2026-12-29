import { FileInputSchema } from 'corsair/http';
import { z } from 'zod';

const uuid = z.string().regex(/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i);
const name = z.string().regex(/^[A-Za-z_][\w-]*$/);
const type = z
	.string()
	.max(255)
	.refine((v) => v.split('--').every((part) => /^[\w-]+$/.test(part)))
	.refine(
		(s) =>
			s.split('--').length === 2 &&
			!/^(oauth2_token|consumer|key|key_config_override|oauth2_client|simple_oauth_client)--/.test(
				s,
			),
	);
const object = z.record(z.string(), z.json());
const ref = z.strictObject({
	type,
	id: z.union([uuid, z.literal('virtual')]),
	meta: object.optional(),
});
const link = z.union([ref, z.array(ref), z.null()]);
const relations = z.record(name, z.strictObject({ data: link }));
const lang = {
	langCode: z
		.string()
		.regex(/^[\w-]+$/)
		.optional(),
};
const fields = {
	...lang,
	includeFallback: z.boolean().optional(),
	include: z
		.array(z.string().regex(/^[\w.-]+$/))
		.min(1)
		.optional(),
	fields: z.record(type, z.array(name)).optional(),
};
const collection = {
	...fields,
	limit: z.int().min(1).max(50).optional(),
	offset: z.int().nonnegative().optional(),
	filter: object.optional(),
	sort: z
		.array(z.string().regex(/^-?[\w.]+$/))
		.min(1)
		.optional(),
};
const item = {
	...fields,
	resourceVersion: z
		.string()
		.regex(/^(?:rel:(?:latest-version|working-copy)|id:\d+)$/)
		.optional(),
};
const payload = {
	attributes: object.optional(),
	relationships: relations.optional(),
};
const changed = (v: { attributes?: object; relationships?: object }) =>
	Object.keys(v.attributes ?? {}).length +
		Object.keys(v.relationships ?? {}).length >
	0;
const node = {
	bundle: name,
	title: z.string().trim().min(1),
	body: z
		.strictObject({
			value: z.string(),
			format: z.string().min(1),
			summary: z.string().optional(),
		})
		.optional(),
};
const upload = { field: name, file: FileInputSchema };
const discovered = z.looseObject({
	links: object,
	meta: z.looseObject({
		links: z.looseObject({
			me: z.looseObject({
				meta: z.looseObject({ id: uuid }),
				href: z.string().optional(),
			}),
		}),
	}),
});
// Drupal sites define their own field names and relationship metadata.
const resource = z.looseObject({
	type: z.string().min(1),
	id: uuid,
	attributes: object.nullish(),
	relationships: object.nullish(),
});
const envelope = {
	included: z.array(resource).nullish(),
	links: object.nullish(),
	meta: object.nullish(),
};
const one = z.looseObject({ data: resource, ...envelope });
const many = z.looseObject({ data: z.array(resource), ...envelope });
const related = z.looseObject({
	data: z.union([z.array(resource), resource, z.null()]),
	...envelope,
});
const identifier = z.looseObject({
	type: z.string().min(1),
	id: z.union([uuid, z.literal('virtual'), z.literal('missing')]),
});
const linkage = z.looseObject({
	data: z.union([identifier, z.array(identifier), z.null()]),
	...envelope,
});
const relationshipReceipt = z.union([
	linkage,
	z.null(),
	z.looseObject({ meta: object, data: z.never().optional() }),
	z.looseObject({ links: object, data: z.never().optional() }),
]);
const acknowledgement = z.union([
	z.null(),
	related,
	z.looseObject({ meta: object, data: z.never().optional() }),
	z.looseObject({ links: object, data: z.never().optional() }),
]);
export const drupalEndpointInputSchemas = {
	'site.discover': z.strictObject({}),
	'resources.list': z.strictObject({ type, ...collection }),
	'resources.get': z.strictObject({ type, id: uuid, ...item }),
	'resources.create': z
		.strictObject({ type, id: uuid.optional(), ...payload, ...lang })
		.refine(changed),
	'resources.update': z
		.strictObject({ type, id: uuid, ...payload, ...lang })
		.refine(changed),
	'resources.delete': z.strictObject({ type, id: uuid }),
	'nodes.list': z.strictObject({ bundle: name, ...collection }),
	'nodes.get': z.strictObject({ bundle: name, id: uuid, ...item }),
	'terms.list': z.strictObject({ bundle: name, ...collection }),
	'terms.get': z.strictObject({ bundle: name, id: uuid, ...item }),
	'media.list': z.strictObject({ bundle: name, ...collection }),
	'media.get': z.strictObject({ bundle: name, id: uuid, ...item }),
	'comments.list': z.strictObject({ bundle: name, ...collection }),
	'comments.get': z.strictObject({ bundle: name, id: uuid, ...item }),
	'users.list': z.strictObject({ ...collection }),
	'users.get': z.strictObject({ id: uuid, ...item }),
	'files.list': z.strictObject({ ...collection }),
	'files.get': z.strictObject({ id: uuid, ...item }),
	'nodes.createDraft': z.strictObject({
		...node,
		moderationState: z.literal('draft').optional(),
		...lang,
	}),
	'nodes.publish': z.strictObject({
		moderationState: z.literal('published').optional(),
		bundle: name,
		id: uuid,
		...lang,
	}),
	'nodes.unpublish': z.strictObject({
		moderationState: name
			.refine((x) => !['published', 'draft'].includes(x))
			.optional(),
		bundle: name,
		id: uuid,
		...lang,
	}),
	'relationships.get': z.strictObject({ type, id: uuid, field: name, ...item }),
	'relationships.related': z.strictObject({
		type,
		id: uuid,
		field: name,
		...collection,
	}),
	'relationships.add': z.strictObject({
		type,
		id: uuid,
		field: name,
		...lang,
		data: z.array(ref).min(1),
	}),
	'relationships.replace': z.strictObject({
		type,
		id: uuid,
		field: name,
		...lang,
		data: link,
	}),
	'relationships.remove': z.strictObject({
		type,
		id: uuid,
		field: name,
		...lang,
		data: z.array(ref).min(1),
	}),
	'files.upload': z.strictObject({ type, ...upload }),
	'files.uploadToEntity': z.strictObject({ type, ...upload, id: uuid }),
};
export const drupalEndpointOutputSchemas = {
	'site.discover': discovered,
	'resources.list': many,
	'resources.get': one,
	'resources.create': one,
	'resources.update': acknowledgement,
	'resources.delete': acknowledgement,
	'nodes.list': many,
	'nodes.get': one,
	'terms.list': many,
	'terms.get': one,
	'media.list': many,
	'media.get': one,
	'comments.list': many,
	'comments.get': one,
	'users.list': many,
	'users.get': one,
	'files.list': many,
	'files.get': one,
	'nodes.createDraft': one,
	'nodes.publish': acknowledgement,
	'nodes.unpublish': z.object({
		receipt: acknowledgement,
		livePublished: z.boolean().nullable(),
		publicationCheck: z.string(),
	}),
	'relationships.get': linkage,
	'relationships.related': related,
	'relationships.add': relationshipReceipt,
	'relationships.replace': relationshipReceipt,
	'relationships.remove': relationshipReceipt,
	'files.upload': one,
	'files.uploadToEntity': related,
};
