import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash, "..", or either of them encoded. */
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
// Settings and answers have the shape of their block, which Youform does not list.
const open = z.json();
// The API reference does not say what comes back. false, 0 or a word is not taken for a finished change.
const done = z.union([
	z.record(z.string(), z.json()),
	z.array(z.json()),
	z.literal(true),
]);

const hookAddress = z.url({
	protocol: /^https$/,
	error: 'Give a public https address',
});
/** The code of a form or submission page. */
const paged = <T extends z.ZodType>(row: T) =>
	z.looseObject({
		data: z.looseObject({
			current_page: count,
			data: z.array(row),
			per_page: count.nullish(),
			last_page: count.nullish(),
			total: count.nullish(),
			next_page_url: text.nullish(),
		}),
	});
/** Each type of block has settings of its own. A form that was edited a lot can hold its blocks by number in place of a list. */
const block = z.looseObject({
	id: text,
	type: text,
	title: text.nullish(),
	question: text.nullish(),
	description: text.nullish(),
	position: count.nullish(),
	required: flag.nullish(),
	options: open.nullish(),
});
const blocks = z.looseObject({
	blocks: z.union([z.array(block), z.record(z.string(), block)]).nullish(),
});
const form = z.looseObject({
	id: text,
	slug: z.string().min(1),
	name: text.nullish(),
	description: text.nullish(),
	custom_url: text.nullish(),
	closed: open.nullish(),
	default_language: text.nullish(),
	submissions_count: count.nullish(),
	hidden_fields: open.nullish(),
	settings: open.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
});
/** Answers stand under the id of their block, and what an answer holds depends on the block. */
const submission = z.looseObject({
	id: text,
	uid: text.nullish(),
	form_id: text.nullish(),
	data: open,
	is_complete: flag.nullish(),
	completed_at: text.nullish(),
	created_at: text.nullish(),
	updated_at: text.nullish(),
	refill_link_enabled: flag.nullish(),
});
/** The help center does not show the reply of this change. A yes or the changed record counts as done, a bare message does not. */
const changed = z.union([
	z.looseObject({ success: z.literal(true) }),
	z.looseObject({
		data: z.looseObject({ id: z.union([z.string().min(1), z.number()]) }),
	}),
	z.null(),
]);

export const youformEndpointInputSchemas = {
	'account.get': z.strictObject({}),
	'forms.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
	}),
	'forms.get': z.strictObject({
		form_slug: segment.describe(
			'The code in the link of the form, such as kyir3qrg: slug in forms.list. The number in id does not work.',
		),
	}),
	'forms.rename': z.strictObject({
		form_slug: segment.describe(
			'The code in the link of the form, such as kyir3qrg: slug in forms.list. The number in id does not work.',
		),
		name: z.string().min(1).describe('New name of the form.'),
	}),
	'forms.publish': z.strictObject({
		form_slug: segment.describe(
			'The code in the link of the form, such as kyir3qrg: slug in forms.list. The number in id does not work.',
		),
	}),
	'forms.revertDraft': z.strictObject({
		form_slug: segment.describe(
			'The code in the link of the form, such as kyir3qrg: slug in forms.list. The number in id does not work.',
		),
	}),
	'blocks.duplicate': z.strictObject({
		form_slug: segment.describe(
			'The code in the link of the form, such as kyir3qrg: slug in forms.list. The number in id does not work.',
		),
		block_id: segment.describe(
			'The id of a block in draft_fields, from forms.get.',
		),
	}),
	'blocks.delete': z.strictObject({
		form_slug: segment.describe(
			'The code in the link of the form, such as kyir3qrg: slug in forms.list. The number in id does not work.',
		),
		block_id: segment.describe(
			'The id of a block in draft_fields, from forms.get.',
		),
	}),
	'submissions.list': z.strictObject({
		form_slug: segment.describe(
			'The code in the link of the form, such as kyir3qrg: slug in forms.list. The number in id does not work.',
		),
		is_complete: z
			.boolean()
			.optional()
			.describe(
				'true for finished submissions, false for partial ones. Only for Pro plans and higher: on a lower plan leave it out, and only finished ones come back.',
			),
		sort_by: z
			.enum(['created_at', 'completed_at', 'id'])
			.optional()
			.describe('What to sort by. Left out, Youform uses id.'),
		sort_by_order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('desc for the newest first. Left out, Youform uses asc.'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Submissions per page, up to 100. Left out, Youform uses 20.'),
		page: z.number().int().min(1).optional().describe('Page number, from 1.'),
	}),
	'submissions.getLatest': z.strictObject({
		form_slug: segment.describe(
			'The code in the link of the form, such as kyir3qrg: slug in forms.list. The number in id does not work.',
		),
	}),
	'submissions.setRefillLink': z.strictObject({
		id: segment.describe(
			'The number in id of a submission, from submissions.list.',
		),
		enable: z.boolean().describe('true turns the link on, false turns it off.'),
	}),
	'webhooks.create': z.strictObject({
		form_id: id.describe(
			'The code in the link of the form: slug in forms.list.',
		),
		webhook_url: hookAddress.describe(
			'Public https address that takes the submissions.',
		),
		signing_secret: z
			.string()
			.min(16)
			.optional()
			.describe(
				'A secret of your own. Youform signs each delivery with it, in the Signature header. Without it nothing is signed, and Corsair takes no events from this webhook. Corsair keeps one secret per account, so give the same one for every form.',
			),
	}),
	'webhooks.delete': z.strictObject({
		id: segment.describe('The id webhooks.create gave.'),
	}),
};

export const youformEndpointOutputSchemas = {
	'account.get': z.looseObject({
		data: z.looseObject({
			id: text,
			first_name: text.nullish(),
			last_name: text.nullish(),
			email: text.nullish(),
		}),
	}),
	'forms.list': paged(form),
	'forms.get': z.looseObject({
		data: form.extend({
			fields: blocks.nullish(),
			draft_fields: blocks.nullish(),
		}),
	}),
	'forms.rename': changed.nullable(),
	'forms.publish': changed.nullable(),
	'forms.revertDraft': changed.nullable(),
	'blocks.duplicate': changed.nullable(),
	'blocks.delete': changed.nullable(),
	'submissions.list': paged(submission),
	'submissions.getLatest': z.looseObject({
		data: z.union([
			z.array(open).max(0),
			z.looseObject({
				submission_id: text,
				form_id: text.nullish(),
				form_name: text.nullish(),
				started_at: text.nullish(),
				completed_at: text.nullish(),
				fields: z
					.array(
						z.looseObject({
							id: text,
							question: text.nullish(),
							type: text.nullish(),
							answer: open.nullish(),
							answer_id: open.nullish(),
							position: count.nullish(),
						}),
					)
					.nullish(),
				answers: open.nullish(),
			}),
		]),
	}),
	'submissions.setRefillLink': z
		.union([changed, z.looseObject({ message: z.string().min(1) })])
		.nullable(),
	'webhooks.create': z.looseObject({
		success: z.literal(true),
		data: z.looseObject({ id: text }),
	}),
	'webhooks.delete': z.looseObject({ success: z.literal(true) }),
};
