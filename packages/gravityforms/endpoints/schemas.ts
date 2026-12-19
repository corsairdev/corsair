import { z } from 'zod';

export const id = z.union([z.int().positive(), z.string().regex(/^[1-9]\d*$/)]);
export const ids = z.array(id).min(1);
const numberOrText = z.union([z.string(), z.number()]);
const toggle = z.union([z.boolean(), numberOrText]);
export const form = z.strictObject({ formId: id });
export const entry = z.strictObject({ entryId: id });
const field = z.looseObject({
	id: numberOrText,
	type: z.string(),
	label: z.string().nullish(),
	isRequired: toggle.nullish(),
	adminLabel: z.string().nullish(),
});
const summary = z.looseObject({
	id,
	title: z.string(),
	entries: numberOrText.nullish(),
	is_active: toggle.nullish(),
	is_trash: toggle.nullish(),
	fields: z.array(field).nullish(),
});
export const fullForm = summary.extend({
	fields: z.array(field),
	description: z.string().nullish(),
	version: z.string().nullish(),
});
export const forms = z.union([
	z.record(z.string().regex(/^\d+$/), summary),
	z.array(summary),
]);
export function deleted<T extends z.ZodType>(previous: T) {
	return z.looseObject({ deleted: z.literal(true), previous });
}
const fieldInput = z
	.object({
		id,
		type: z.string().min(1),
		label: z.string().optional(),
		isRequired: toggle.optional(),
	})
	.catchall(z.json());
// Keep WordPress routing and method override fields out of extensible bodies.
const reserved = {
	_method: z.never().optional(),
	rest_route: z.never().optional(),
	_wpnonce: z.never().optional(),
};
export const replacement = z
	.object({
		...reserved,
		id: id.optional(),
		title: z.string().min(1),
		description: z.string().nullish(),
		fields: z.array(fieldInput),
	})
	.catchall(z.json());
export const definition = replacement.extend({ id: z.never().optional() });

const filter = z.looseObject({
	key: numberOrText.nullish(),
	text: z.string().nullish(),
	operators: z.array(z.string()).nullish(),
});
export const filters = z.union([
	z.array(filter),
	z.record(z.string(), z.union([filter, z.array(filter)])),
]);
const counts = z.union([
	// Field values vary by form and add-on, and empty maps may arrive as arrays.
	z.record(z.string(), z.unknown()),
	z.array(z.unknown()),
]);
export const results = z.looseObject({
	entry_count: numberOrText,
	field_data: counts,
	status: z.string().nullish(),
	timestamp: numberOrText.nullish(),
	labels: counts.nullish(),
});
export const search = z
	.strictObject({
		status: z.enum(['active', 'spam', 'trash']).optional(),
		start_date: z.string().optional(),
		end_date: z.string().optional(),
		mode: z.enum(['any', 'all']).optional(),
		field_filters: z
			.array(
				z.strictObject({
					key: numberOrText,
					value: z.union([numberOrText, z.array(numberOrText)]),
					operator: z
						.string()
						.regex(/^(=|is|contains|is ?not|<>|like|not ?in|in)$/i)
						.optional(),
					is_numeric: z.boolean().optional(),
				}),
			)
			.min(1)
			.optional(),
	})
	.refine((v) => !v.mode || v.field_filters !== undefined);
export const projection = {
	fields: z
		.array(z.string().regex(/^[\w.-]+$/))
		.min(1)
		.optional(),
	labels: z.boolean().optional(),
};
export const list = z.strictObject({
	...projection,
	include: ids.optional(),
	search: search.optional(),
	sorting: z
		.strictObject({
			key: numberOrText.optional(),
			direction: z.enum(['ASC', 'DESC', 'RAND']).optional(),
			is_numeric: z.boolean().optional(),
		})
		.optional(),
	paging: z
		.strictObject({
			page_size: z.int().positive().optional(),
			current_page: z.int().positive().optional(),
			offset: z.int().nonnegative().optional(),
		})
		.refine((v) => v.current_page === undefined || v.offset === undefined)
		.optional(),
});
const entryFields = {
	date_created: z.string().nullish(),
	date_updated: z.string().nullish(),
	created_by: numberOrText.nullish(),
	status: z.string().nullish(),
	is_read: toggle.nullish(),
	is_starred: toggle.nullish(),
	payment_status: z.string().nullish(),
	payment_amount: numberOrText.nullish(),
	currency: z.string().nullish(),
};
export const row = z.looseObject({
	...entryFields,
	id: id.optional(),
	form_id: id.optional(),
});
export const saved = row.extend({ id, form_id: id });
export const page = z.looseObject({
	total_count: numberOrText,
	entries: z.array(row),
});
export const entryData = z
	.object({ ...reserved, ...entryFields, id: id.optional(), form_id: id })
	.catchall(z.json());
export const newEntry = entryData.extend({
	id: z.never().optional(),
	form_id: z.never().optional(),
});
export const notifications = entry.extend({
	event: z.string().min(1).optional(),
	notificationIds: z
		.array(z.string().regex(/^[\w-]+$/))
		.min(1)
		.optional(),
});
export const submission = form.extend({
	inputs: z.record(z.string().regex(/^input_\d+(?:_\d+)*(?:\[\])?$/), z.json()),
	field_values: z.record(z.string(), z.json()).optional(),
	source_page: z.int().positive().optional(),
	target_page: z.int().nonnegative().optional(),
});
export const receipt = z.looseObject({
	is_valid: z.boolean(),
	validation_messages: counts.nullish(),
	page_number: numberOrText.nullish(),
	source_page_number: numberOrText.nullish(),
	confirmation_message: z.string().nullish(),
	confirmation_redirect: z.string().nullish(),
	confirmation_type: z.string().nullish(),
	is_spam: z.boolean().nullish(),
	entry_id: numberOrText.nullish(),
});

export const feed = z.strictObject({ feedId: id });
export const feedList = z.strictObject({
	include: ids.optional(),
	addon: z.string().min(1).optional(),
});
export const feedUpdate = feed
	.extend({
		is_active: z.boolean().optional(),
		feed_order: z.int().nonnegative().optional(),
	})
	.refine((v) => v.is_active !== undefined || v.feed_order !== undefined);
// A feed may contain arbitrary add-on secrets, header arrays and signed receiver URLs.
export const feedRecord = z.object({
	id,
	form_id: numberOrText,
	addon_slug: z.string(),
	is_active: toggle.nullish(),
	feed_order: numberOrText.nullish(),
	meta: z
		.union([
			z.object({ feedName: z.string().nullish() }),
			// Field values vary by form and add-on, and empty maps may arrive as arrays.
			z
				.array(z.unknown())
				.length(0),
		])
		.nullish(),
});
