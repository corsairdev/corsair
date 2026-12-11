import { FileInputSchema } from 'corsair/http';
import { z } from 'zod';

export const segment = z
	.string()
	.min(1)
	.regex(/^[\w-]+$/);
export const text = z.string();
export const locale = z
	.string()
	.min(1)
	.regex(/^[\w-]+$/);
export const localeList = z.array(locale).min(1);
export const item = z.looseObject({
	uid: z.string().nullish(),
	title: z.string().nullish(),
	_version: z.number().nullish(),
});
export const resource = (field: string) =>
	z.looseObject({ [field]: item.nullish() });
export const collection = (field: string) =>
	z.looseObject({
		[field]: z.array(item).nullish(),
		count: z.number().nullish(),
	});
export const acknowledgement = z.looseObject({ notice: z.string().nullish() });
export const queryFilter = z.record(z.string(), z.json());
const fields = z
	.record(z.string().min(1), z.json())
	.refine(
		(value) => Object.keys(value).length > 0,
		'Provide at least one field.',
	);
// Entry field IDs and their nested values come from the caller's content type.
export const entryInput = fields;
const contentField = z.strictObject({
	display_name: z.string().min(1),
	uid: segment,
	data_type: z.enum([
		'text',
		'number',
		'isodate',
		'boolean',
		'file',
		'link',
		'reference',
		'group',
		'blocks',
		'json',
		'global_field',
		'taxonomy',
		'extension',
	]),
	field_metadata: z.record(z.string(), z.json()).optional(),
	reference_to: z.union([segment, z.array(segment)]).optional(),
	unique: z.boolean().optional(),
	mandatory: z.boolean().optional(),
	multiple: z.boolean().optional(),
	non_localizable: z.boolean().optional(),
});
export const contentTypeInput = z.strictObject({
	uid: segment,
	title: z.string().min(1),
	description: text.optional(),
	schema: z.array(contentField).min(1),
	options: z
		.strictObject({
			title: segment.optional(),
			is_page: z.boolean().optional(),
			publishable: z.boolean().optional(),
			singleton: z.boolean().optional(),
			sub_title: z.array(segment).optional(),
			url_pattern: text.optional(),
			url_prefix: text.optional(),
		})
		.optional(),
});
export const fieldInput = contentTypeInput.omit({ options: true });
export const publishTarget = z.strictObject({
	environments: z.array(segment).min(1),
	locales: localeList,
});
export const entryPublishTarget = publishTarget.extend({
	variants: z
		.array(
			z.strictObject({ uid: segment, version: z.int().positive().optional() }),
		)
		.min(1)
		.optional(),
	variant_rules: z
		.strictObject({
			publish_latest_base: z.boolean().optional(),
			publish_latest_base_conditionally: z.boolean().optional(),
		})
		.optional(),
});
export const assetInfo = z
	.strictObject({
		title: text.optional(),
		description: text.optional(),
		parent_uid: segment.nullable().optional(),
		tags: z.array(text).optional(),
	})
	.refine(
		(data) => Object.keys(data).length > 0,
		'Provide at least one asset field.',
	);
export const folderInput = z.strictObject({
	name: z.string().min(1),
	parent_uid: segment.nullable().optional(),
});
export const folderUpdate = folderInput
	.partial()
	.refine(
		(data) => Object.keys(data).length > 0,
		'Provide a name or parent folder.',
	);
export const upload = z.strictObject({
	file: FileInputSchema,
	title: text.optional(),
	description: text.optional(),
	parent_uid: segment.optional(),
	tags: text.optional(),
});
export const localeInput = z.strictObject({
	name: z.string().min(1),
	code: locale,
	fallback_locale: locale.optional(),
});
export const localeUpdate = localeInput
	.omit({ code: true })
	.partial()
	.refine(
		(data) => Object.keys(data).length > 0,
		'Provide a name or fallback locale.',
	);
export const environmentInput = z.strictObject({
	name: segment,
	urls: z
		.array(z.strictObject({ locale, url: z.url({ protocol: /^https?$/ }) }))
		.optional(),
	deploy_content: z.boolean().optional(),
});
export const environmentUpdate = environmentInput
	.partial()
	.refine(
		(data) => Object.keys(data).length > 0,
		'Provide at least one environment field.',
	);
