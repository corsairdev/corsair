import { z } from 'zod';

/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Settings and answers differ by the type of field, form and action.
const open = z.json();
// Settings and answers differ by the type of field, form and action.
const map = z.record(z.string(), z.json());

/** WordPress counts its records with whole numbers. */
const whole = z.union([
	z.number().int().min(1),
	z.string().regex(/^[1-9]\d*$/, 'Give a whole number'),
]);
/** The number of a record, or the key Formidable gave it. */
const ref = z.union([
	z.number().int().min(1),
	z.string().regex(/^\S{1,200}$/, 'Give an id or a key'),
]);

const settings = z.record(
	z.string().regex(/^[A-Za-z][A-Za-z0-9_-]*$/, 'Use the name of a setting'),
	// Every add-on has its own settings, so their values stay open.
	z.json(),
);
const looks = z
	.record(z.string(), z.union([z.string(), z.number()]))
	.refine(
		(given) => Object.keys(given).length > 0,
		'Give at least one setting',
	);
/** One number per field, or text when the site writes it so. */
const numbers = z.record(z.string(), z.union([z.number(), z.string()]));

/** Without choices Formidable puts in Option 1 and Option 2. */
function suits(
	field: { type: string; options?: object[] },
	at: (string | number)[],
	ctx: z.core.$RefinementCtx,
) {
	if (
		!field.options &&
		['radio', 'checkbox', 'select', 'dropdown'].includes(field.type)
	)
		ctx.addIssue({
			code: 'custom',
			path: [...at, 'options'],
			message: 'This field needs its choices',
		});
}

const EMAIL = [
	'email_to',
	'cc',
	'bcc',
	'from',
	'reply_to',
	'email_subject',
	'email_message',
	'plain_text',
	'inc_user_info',
];
const CONFIRMATION = [
	'success_action',
	'success_msg',
	'success_url',
	'success_page_id',
	'show_form',
	'open_in_new_tab',
];
const NEEDS = {
	message: 'success_msg',
	redirect: 'success_url',
	page: 'success_page_id',
} as const;
/** Formidable saves values an action does not have, and a confirmation without its text or address. */
function complete(
	action: { type: string; success_action?: keyof typeof NEEDS },
	ctx: z.core.$RefinementCtx,
) {
	const { type, success_action = 'message' } = action;
	const given = new Map(Object.entries(action));
	const say = (name: string, message: string) =>
		ctx.addIssue({ code: 'custom', path: [name], message });
	for (const name of [
		...(type === 'email' ? [] : EMAIL),
		...(type === 'on_submit' ? [] : CONFIRMATION),
	])
		if (given.get(name) !== undefined)
			say(name, `The type ${type} does not have this`);
	const need = NEEDS[success_action];
	if (type === 'on_submit' && given.get(need) === undefined)
		say(need, `A confirmation of the kind ${success_action} needs this`);
}

/** These lists belong together by position. */
function paired(
	options:
		| Partial<
				Record<
					'where' | 'where_is' | 'where_val' | 'order_by' | 'order',
					string[]
				>
		  >
		| undefined,
	ctx: z.core.$RefinementCtx,
) {
	const { where, where_is, where_val, order_by, order } = options ?? {};
	for (const [name, ...lists] of [
		['where', where, where_is, where_val],
		['order_by', order_by, order],
	] as const)
		if (new Set(lists.map((list) => list?.length)).size > 1)
			ctx.addIssue({
				code: 'custom',
				path: ['options', name],
				message: 'Give lists of the same length for this',
			});
}

export const formidableformsEndpointInputSchemas = {
	'site.getAiAccess': z.strictObject({}),
	'forms.list': z.strictObject({
		search: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Only forms with this text in the name, the key or the description',
			),
		page: z.number().int().min(1).optional().describe('Number of the page'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe(
				'Records on one page, up to 200. Left out, 50. A full page can have a next one',
			),
		order_by: z
			.enum(['created_at', 'name', 'id'])
			.optional()
			.describe('Left out, created_at'),
		order: z.enum(['asc', 'desc']).optional().describe('Left out, desc'),
	}),
	'forms.get': z.strictObject({
		id: ref.describe('Id or key of the form, from forms.list'),
	}),
	'forms.getHtml': z.strictObject({
		id: ref.describe('Id or key of the form, from forms.list'),
	}),
	'forms.create': z
		.strictObject({
			name: z.string().min(1).describe('Name of the form'),
			description: z.string().optional().describe('Text above the form'),
			form_key: z
				.string()
				.regex(/^[a-z][a-z0-9_-]*$/, 'Use small letters, digits, _ and -')
				.optional()
				.describe(
					'Key of the form. A key that is taken gets a number behind it',
				),
			status: z
				.enum(['published', 'draft'])
				.optional()
				.describe('A draft does not show on pages. Left out, published'),
			logged_in: z
				.boolean()
				.optional()
				.describe('Only people who are logged in to the site can use the form'),
			editable: z
				.boolean()
				.optional()
				.describe(
					'Lets people change their entry after sending. Needs Formidable Forms Pro',
				),
			options: z
				.strictObject({
					submit_value: z
						.string()
						.min(1)
						.optional()
						.describe('Text on the button'),
					success_action: z
						.enum(['message', 'redirect', 'page'])
						.optional()
						.describe(
							'What happens after sending, for a form without a confirmation in formActions.list: show a text, open another address or show a page of the site',
						),
					success_msg: z
						.string()
						.optional()
						.describe('Text shown after sending, as HTML'),
					success_url: z
						.string()
						.min(1)
						.optional()
						.describe('Address to open, with success_action redirect'),
					success_page_id: whole
						.optional()
						.describe('Id of the page to show, with success_action page'),
					show_form: z
						.boolean()
						.optional()
						.describe('Keeps the form on the page after sending'),
					ajax_submit: z
						.boolean()
						.optional()
						.describe('Sends the form without loading the page again'),
					js_validate: z
						.boolean()
						.optional()
						.describe('Checks the answers in the browser before sending'),
					show_title: z
						.boolean()
						.optional()
						.describe('Shows the name above the form'),
					show_description: z
						.boolean()
						.optional()
						.describe('Shows the description above the form'),
					form_class: z.string().optional().describe('CSS classes of the form'),
					custom_style: whole
						.optional()
						.describe(
							'Id of the style, from styles.list. 1 stands for the default style',
						),
					antispam: z
						.boolean()
						.optional()
						.describe('Protects the form with a hidden check'),
				})
				.optional()
				.describe('Settings of the form'),
			fields: z
				.array(
					z.strictObject({
						type: z
							.string()
							.min(1)
							.describe(
								'Type of the field, such as text, textarea, name, email, phone, number, url, radio, checkbox, select, hidden or html. Dates, files and others need Formidable Forms Pro',
							),
						name: z.string().optional().describe('Name above the field'),
						description: z
							.string()
							.optional()
							.describe(
								'Text below the field. For an html field this is its content',
							),
						required: z
							.boolean()
							.optional()
							.describe('Whether it has to be filled in'),
						field_order: z
							.number()
							.int()
							.min(0)
							.optional()
							.describe(
								'Place in the form. Lower numbers come first, and the other fields keep their numbers',
							),
						default_value: z
							.string()
							.optional()
							.describe(
								'What the field starts with. For a field with choices, the value of one of them',
							),
						placeholder: z
							.string()
							.optional()
							.describe('Text shown while the field is empty'),
						field_key: z
							.string()
							.regex(/^[a-z][a-z0-9_-]*$/, 'Use small letters, digits, _ and -')
							.optional()
							.describe(
								'Key of the field. Entries and emails name the field by it. A key that is taken on the site gets a number behind it',
							),
						options: z
							.array(
								z.strictObject({
									label: z.string().min(1).describe('What the visitor reads'),
									value: z.string().describe('What the entry holds for it'),
									price: z
										.string()
										.regex(/^\d+(\.\d+)?$/, 'Give a number such as 4.50')
										.optional()
										.describe('Price, for the choices of a product field'),
								}),
							)
							.min(1)
							.optional()
							.describe(
								'The choices of a radio, checkbox or select field, in order',
							),
						field_options: z
							.strictObject({
								classes: z
									.string()
									.optional()
									.describe(
										'CSS classes, also for the layout, such as frm_half',
									),
								max: z
									.number()
									.int()
									.min(1)
									.optional()
									.describe('Most characters of a text field'),
								minnum: z
									.number()
									.optional()
									.describe('Smallest value of a number field'),
								maxnum: z
									.number()
									.optional()
									.describe('Largest value of a number field'),
								step: z.number().optional().describe('Step of a number field'),
								format: z
									.string()
									.optional()
									.describe(
										'Format of a phone or text field, such as 999-999-9999',
									),
								blank: z
									.string()
									.min(1)
									.optional()
									.describe(
										'What people read when they leave a required field empty',
									),
								invalid: z
									.string()
									.min(1)
									.optional()
									.describe('What people read when the answer is not valid'),
								autocomplete: z
									.string()
									.optional()
									.describe('What the browser may fill in, such as given-name'),
							})
							.optional()
							.describe('Limits, texts and layout'),
					}),
				)
				.min(1)
				.optional()
				.describe('The fields, in order. The button is added by itself'),
		})
		.superRefine(({ fields }, ctx) => {
			fields?.forEach((field, index) => suits(field, ['fields', index], ctx));
		}),
	'forms.update': z
		.strictObject({
			id: ref.describe('Id or key of the form, from forms.list'),
			name: z.string().min(1).optional().describe('Name of the form'),
			description: z.string().optional().describe('Text above the form'),
			status: z
				.enum(['published', 'draft'])
				.optional()
				.describe('A draft no longer shows on pages'),
			editable: z
				.boolean()
				.optional()
				.describe(
					'Lets people change their entry after sending. Needs Formidable Forms Pro',
				),
			options: z
				.strictObject({
					submit_value: z
						.string()
						.min(1)
						.optional()
						.describe('Text on the button'),
					success_action: z
						.enum(['message', 'redirect', 'page'])
						.optional()
						.describe(
							'What happens after sending, for a form without a confirmation in formActions.list: show a text, open another address or show a page of the site',
						),
					success_msg: z
						.string()
						.optional()
						.describe('Text shown after sending, as HTML'),
					success_url: z
						.string()
						.min(1)
						.optional()
						.describe('Address to open, with success_action redirect'),
					success_page_id: whole
						.optional()
						.describe('Id of the page to show, with success_action page'),
					show_form: z
						.boolean()
						.optional()
						.describe('Keeps the form on the page after sending'),
					ajax_submit: z
						.boolean()
						.optional()
						.describe('Sends the form without loading the page again'),
					js_validate: z
						.boolean()
						.optional()
						.describe('Checks the answers in the browser before sending'),
					show_title: z
						.boolean()
						.optional()
						.describe('Shows the name above the form'),
					show_description: z
						.boolean()
						.optional()
						.describe('Shows the description above the form'),
					form_class: z.string().optional().describe('CSS classes of the form'),
					custom_style: whole
						.optional()
						.describe(
							'Id of the style, from styles.list. 1 stands for the default style',
						),
					antispam: z
						.boolean()
						.optional()
						.describe('Protects the form with a hidden check'),
				})
				.optional()
				.describe('Settings of the form'),
		})
		.refine(
			({ id: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'forms.trash': z.strictObject({
		id: ref.describe('Id or key of the form, from forms.list'),
	}),
	'forms.delete': z.strictObject({
		id: ref.describe('Id or key of the form, from forms.list'),
	}),
	'fields.list': z.strictObject({
		form_id: ref.describe('Id or key of the form, from forms.list'),
	}),
	'fields.create': z
		.strictObject({
			form_id: ref.describe('Id or key of the form, from forms.list'),
			type: z
				.string()
				.min(1)
				.describe(
					'Type of the field, such as text, textarea, name, email, phone, number, url, radio, checkbox, select, hidden or html. Dates, files and others need Formidable Forms Pro',
				),
			name: z.string().optional().describe('Name above the field'),
			description: z
				.string()
				.optional()
				.describe(
					'Text below the field. For an html field this is its content',
				),
			required: z
				.boolean()
				.optional()
				.describe('Whether it has to be filled in'),
			field_order: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe(
					'Place in the form. Lower numbers come first, and the other fields keep their numbers',
				),
			default_value: z
				.string()
				.optional()
				.describe(
					'What the field starts with. For a field with choices, the value of one of them',
				),
			placeholder: z
				.string()
				.optional()
				.describe('Text shown while the field is empty'),
			field_key: z
				.string()
				.regex(/^[a-z][a-z0-9_-]*$/, 'Use small letters, digits, _ and -')
				.optional()
				.describe(
					'Key of the field. Entries and emails name the field by it. A key that is taken on the site gets a number behind it',
				),
			options: z
				.array(
					z.strictObject({
						label: z.string().min(1).describe('What the visitor reads'),
						value: z.string().describe('What the entry holds for it'),
						price: z
							.string()
							.regex(/^\d+(\.\d+)?$/, 'Give a number such as 4.50')
							.optional()
							.describe('Price, for the choices of a product field'),
					}),
				)
				.min(1)
				.optional()
				.describe('The choices of a radio, checkbox or select field, in order'),
			field_options: z
				.strictObject({
					classes: z
						.string()
						.optional()
						.describe('CSS classes, also for the layout, such as frm_half'),
					max: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe('Most characters of a text field'),
					minnum: z
						.number()
						.optional()
						.describe('Smallest value of a number field'),
					maxnum: z
						.number()
						.optional()
						.describe('Largest value of a number field'),
					step: z.number().optional().describe('Step of a number field'),
					format: z
						.string()
						.optional()
						.describe('Format of a phone or text field, such as 999-999-9999'),
					blank: z
						.string()
						.min(1)
						.optional()
						.describe(
							'What people read when they leave a required field empty',
						),
					invalid: z
						.string()
						.min(1)
						.optional()
						.describe('What people read when the answer is not valid'),
					autocomplete: z
						.string()
						.optional()
						.describe('What the browser may fill in, such as given-name'),
				})
				.optional()
				.describe('Limits, texts and layout'),
		})
		.superRefine((field, ctx) => suits(field, [], ctx)),
	'fields.update': z
		.strictObject({
			form_id: ref.describe('Id or key of the form, from forms.list'),
			id: ref.describe('Id or key of the field, from fields.list'),
			type: z
				.string()
				.min(1)
				.optional()
				.describe(
					'A new type for the field. Settings the new type does not have go away',
				),
			name: z.string().optional().describe('Name above the field'),
			description: z
				.string()
				.optional()
				.describe(
					'Text below the field. For an html field this is its content',
				),
			required: z
				.boolean()
				.optional()
				.describe('Whether it has to be filled in'),
			field_order: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe(
					'Place in the form. Lower numbers come first, and the other fields keep their numbers',
				),
			default_value: z
				.string()
				.optional()
				.describe(
					'What the field starts with. For a field with choices, the value of one of them',
				),
			placeholder: z
				.string()
				.optional()
				.describe('Text shown while the field is empty'),
			options: z
				.array(
					z.strictObject({
						label: z.string().min(1).describe('What the visitor reads'),
						value: z.string().describe('What the entry holds for it'),
						price: z
							.string()
							.regex(/^\d+(\.\d+)?$/, 'Give a number such as 4.50')
							.optional()
							.describe('Price, for the choices of a product field'),
					}),
				)
				.min(1)
				.optional()
				.describe(
					'The whole new list of choices, in order. Choices that are not in it are gone',
				),
			field_options: z
				.strictObject({
					classes: z
						.string()
						.optional()
						.describe('CSS classes, also for the layout, such as frm_half'),
					max: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe('Most characters of a text field'),
					minnum: z
						.number()
						.optional()
						.describe('Smallest value of a number field'),
					maxnum: z
						.number()
						.optional()
						.describe('Largest value of a number field'),
					step: z.number().optional().describe('Step of a number field'),
					format: z
						.string()
						.optional()
						.describe('Format of a phone or text field, such as 999-999-9999'),
					blank: z
						.string()
						.min(1)
						.optional()
						.describe(
							'What people read when they leave a required field empty',
						),
					invalid: z
						.string()
						.min(1)
						.optional()
						.describe('What people read when the answer is not valid'),
					autocomplete: z
						.string()
						.optional()
						.describe('What the browser may fill in, such as given-name'),
				})
				.optional()
				.describe('Limits, texts and layout. What you leave out stays'),
		})
		.refine(
			({ form_id: _, id: _t, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'fields.delete': z.strictObject({
		id: ref.describe('Id or key of the field, from fields.list'),
		form_id: ref
			.optional()
			.describe(
				'Id or key of the form. When given, a field of another form is refused',
			),
	}),
	'entries.list': z
		.strictObject({
			form_id: ref
				.optional()
				.describe('Only entries of this form. Left out, those of all forms'),
			status: z
				.enum(['submitted', 'draft', 'spam'])
				.optional()
				.describe(
					'Only entries with this status. Spam needs Formidable Forms 7.1',
				),
			start_date: z.iso.date().optional().describe('First day, in UTC'),
			end_date: z.iso.date().optional().describe('Last day, in UTC'),
			search: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Words to look for in the answers. Needs Formidable Forms Pro, and form_id',
				),
			page: z.number().int().min(1).optional().describe('Number of the page'),
			page_size: z
				.number()
				.int()
				.min(1)
				.max(200)
				.optional()
				.describe(
					'Records on one page, up to 200. Left out, 50. A full page can have a next one',
				),
			order_by: z
				.enum(['created_at', 'updated_at', 'id'])
				.optional()
				.describe('Left out, created_at'),
			order: z.enum(['asc', 'desc']).optional().describe('Left out, desc'),
		})
		.refine(
			({ search, form_id }) => search === undefined || form_id !== undefined,
			{ path: ['form_id'], message: 'A search needs the form' },
		)
		.refine(
			({ start_date, end_date }) =>
				!start_date || !end_date || start_date <= end_date,
			'start_date has to come before end_date',
		),
	'entries.get': z.strictObject({
		id: ref.describe('Id or key of the entry, from entries.list'),
	}),
	'entries.markSpam': z.strictObject({
		id: ref.describe('Id or key of the entry, from entries.list'),
	}),
	'entries.delete': z.strictObject({
		id: ref.describe('Id or key of the entry, from entries.list'),
	}),
	'formActions.list': z.strictObject({
		form_id: ref.describe('Id or key of the form, from forms.list'),
		type: z
			.string()
			.min(1)
			.optional()
			.describe('Only actions of this type, such as email or on_submit'),
		post_status: z
			.enum(['publish', 'draft'])
			.optional()
			.describe('publish is on, draft is off'),
		page: z.number().int().min(1).optional().describe('Number of the page'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe(
				'Records on one page, up to 200. Left out, 200. A full page can have a next one',
			),
	}),
	'formActions.get': z.strictObject({
		id: whole.describe('Id of the action, from formActions.list'),
	}),
	'formActions.create': z
		.strictObject({
			form_id: ref.describe('Id or key of the form, from forms.list'),
			type: z
				.string()
				.min(1)
				.describe(
					'email for an email, on_submit for a confirmation, or a type of an add-on such as api. Formidable also saves types whose add-on is missing, and those never run',
				),
			post_title: z.string().min(1).optional().describe('Name of the action'),
			post_status: z
				.enum(['publish', 'draft'])
				.optional()
				.describe(
					'publish switches it on, draft keeps it off. Left out, publish',
				),
			event: z
				.array(
					z.enum([
						'create',
						'update',
						'draft',
						'delete',
						'import',
						'payment-success',
						'payment-failed',
						'payment-refunded',
						'payment-processing',
						'payment-future-cancel',
						'payment-canceled',
					]),
				)
				.min(1)
				.optional()
				.describe(
					'When it runs. Left out in a new action, create: when someone sends the form. The others need Formidable Forms Pro or a payment action',
				),
			email_to: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Email: who gets it, separated by commas. [default-email] is the administrator, and the key of an email field in square brackets is the address someone typed',
				),
			cc: z.string().optional().describe('Email: who gets a copy'),
			bcc: z.string().optional().describe('Email: who gets a hidden copy'),
			from: z.string().min(1).optional().describe('Email: the sender'),
			reply_to: z.string().optional().describe('Email: where answers go'),
			email_subject: z
				.string()
				.optional()
				.describe(
					'Email: the subject. Can hold the key of a field in square brackets',
				),
			email_message: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Email: the text, as HTML. [default-message] puts in all answers, and the key of a field in square brackets one of them',
				),
			plain_text: z
				.boolean()
				.optional()
				.describe('Email: sends it as plain text'),
			inc_user_info: z
				.boolean()
				.optional()
				.describe('Email: adds the IP address, the browser and the page'),
			success_action: z
				.enum(['message', 'redirect', 'page'])
				.optional()
				.describe(
					'Confirmation: show a text, open another address or show a page of the site',
				),
			success_msg: z
				.string()
				.min(1)
				.optional()
				.describe('Confirmation: the text, as HTML'),
			success_url: z
				.string()
				.min(1)
				.optional()
				.describe('Confirmation: the address to open'),
			success_page_id: whole
				.optional()
				.describe('Confirmation: id of the page to show'),
			show_form: z
				.boolean()
				.optional()
				.describe('Confirmation: keeps the form on the page'),
			open_in_new_tab: z
				.boolean()
				.optional()
				.describe('Confirmation: opens the address in a new tab'),
			other_settings: settings
				.optional()
				.describe(
					'Settings of an action from an add-on. Take their names from formActions.get of such an action. Conditions only work with Formidable Forms Pro: without it, an action that has them never runs',
				),
		})
		.superRefine((action, ctx) => complete(action, ctx)),
	'formActions.update': z
		.strictObject({
			id: whole.describe('Id of the action, from formActions.list'),
			post_title: z.string().min(1).optional().describe('Name of the action'),
			post_status: z
				.enum(['publish', 'draft'])
				.optional()
				.describe('publish switches it on, draft off'),
			event: z
				.array(
					z.enum([
						'create',
						'update',
						'draft',
						'delete',
						'import',
						'payment-success',
						'payment-failed',
						'payment-refunded',
						'payment-processing',
						'payment-future-cancel',
						'payment-canceled',
					]),
				)
				.min(1)
				.optional()
				.describe(
					'When it runs. Left out in a new action, create: when someone sends the form. The others need Formidable Forms Pro or a payment action',
				),
			email_to: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Email: who gets it, separated by commas. [default-email] is the administrator, and the key of an email field in square brackets is the address someone typed',
				),
			cc: z.string().optional().describe('Email: who gets a copy'),
			bcc: z.string().optional().describe('Email: who gets a hidden copy'),
			from: z.string().min(1).optional().describe('Email: the sender'),
			reply_to: z.string().optional().describe('Email: where answers go'),
			email_subject: z
				.string()
				.optional()
				.describe(
					'Email: the subject. Can hold the key of a field in square brackets',
				),
			email_message: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Email: the text, as HTML. [default-message] puts in all answers, and the key of a field in square brackets one of them',
				),
			plain_text: z
				.boolean()
				.optional()
				.describe('Email: sends it as plain text'),
			inc_user_info: z
				.boolean()
				.optional()
				.describe('Email: adds the IP address, the browser and the page'),
			success_action: z
				.enum(['message', 'redirect', 'page'])
				.optional()
				.describe(
					'Confirmation: show a text, open another address or show a page of the site',
				),
			success_msg: z
				.string()
				.min(1)
				.optional()
				.describe('Confirmation: the text, as HTML'),
			success_url: z
				.string()
				.min(1)
				.optional()
				.describe('Confirmation: the address to open'),
			success_page_id: whole
				.optional()
				.describe('Confirmation: id of the page to show'),
			show_form: z
				.boolean()
				.optional()
				.describe('Confirmation: keeps the form on the page'),
			open_in_new_tab: z
				.boolean()
				.optional()
				.describe('Confirmation: opens the address in a new tab'),
			other_settings: settings
				.optional()
				.describe(
					'Settings of an action from an add-on. Take their names from formActions.get of such an action. Conditions only work with Formidable Forms Pro: without it, an action that has them never runs',
				),
		})
		.refine(
			({ id: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'formActions.delete': z.strictObject({
		id: whole.describe('Id of the action, from formActions.list'),
	}),
	'styles.list': z.strictObject({
		page_size: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe(
				'How many styles to list, up to 200. Left out, 20. There is no second page',
			),
	}),
	'styles.get': z.strictObject({
		id: ref.describe(
			'Id of the style, from styles.list, or default for the default style',
		),
	}),
	'styles.update': z
		.strictObject({
			id: ref.describe(
				'Id of the style, from styles.list, or default for the default style',
			),
			name: z.string().min(1).optional().describe('Name of the style'),
			post_content: looks
				.optional()
				.describe(
					'The settings to change, with the names that styles.get shows. Colors are hex values',
				),
		})
		.refine(
			({ id: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'payments.list': z.strictObject({
		form_id: ref.optional().describe('Only payments of this form'),
		status: z
			.enum([
				'authorized',
				'pending',
				'complete',
				'failed',
				'refunded',
				'canceled',
				'processing',
			])
			.optional()
			.describe('Only payments with this status'),
		page: z.number().int().min(1).optional().describe('Number of the page'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe(
				'Records on one page, up to 200. Left out, 50. A full page can have a next one',
			),
		order_by: z
			.enum(['created_at', 'amount', 'status', 'id'])
			.optional()
			.describe('Left out, created_at'),
		order: z.enum(['asc', 'desc']).optional().describe('Left out, desc'),
	}),
	'payments.get': z.strictObject({
		id: whole.describe('Id of the payment, from payments.list'),
	}),
	'payments.refund': z.strictObject({
		id: whole.describe('Id of the payment, from payments.list'),
	}),
	'payments.delete': z.strictObject({
		id: whole.describe('Id of the payment, from payments.list'),
	}),
	'subscriptions.list': z.strictObject({
		form_id: ref.optional().describe('Only subscriptions of this form'),
		status: z
			.enum(['pending', 'active', 'future_cancel', 'canceled', 'void'])
			.optional()
			.describe('Only subscriptions with this status'),
		page: z.number().int().min(1).optional().describe('Number of the page'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe(
				'Records on one page, up to 200. Left out, 50. A full page can have a next one',
			),
		order_by: z
			.enum(['created_at', 'amount', 'status', 'next_bill_date', 'id'])
			.optional()
			.describe('Left out, created_at'),
		order: z.enum(['asc', 'desc']).optional().describe('Left out, desc'),
	}),
	'subscriptions.get': z.strictObject({
		id: whole.describe('Id of the subscription, from subscriptions.list'),
	}),
	'subscriptions.cancel': z.strictObject({
		id: whole.describe('Id of the subscription, from subscriptions.list'),
	}),
	'subscriptions.delete': z.strictObject({
		id: whole.describe('Id of the subscription, from subscriptions.list'),
	}),
	'stats.get': z.strictObject({
		type: z
			.enum([
				'total',
				'count',
				'average',
				'median',
				'star',
				'maximum',
				'minimum',
				'unique',
				'deviation',
			])
			.describe(
				'What to work out. star is the average of a star rating, unique the number of different answers',
			),
		field_ids: z
			.array(ref)
			.min(1)
			.describe('Ids or keys of the fields, from fields.list'),
	}),
	'applications.list': z.strictObject({}),
	'applications.get': z.strictObject({
		application_id: whole.describe(
			'Id of the application, from applications.list',
		),
	}),
	'applications.listItems': z.strictObject({
		application_id: whole.describe(
			'Id of the application, from applications.list',
		),
	}),
	'applications.create': z.strictObject({
		name: z.string().min(1).describe('Name of the application'),
		description: z.string().optional().describe('What it is for'),
	}),
	'views.list': z.strictObject({
		form_id: ref.optional().describe('Only views of this form'),
	}),
	'views.get': z.strictObject({
		id: whole.describe('Id of the view, from views.list'),
	}),
	'views.create': z
		.strictObject({
			form_id: ref.describe('Id or key of the form, from forms.list'),
			name: z.string().min(1).optional().describe('Title of the view'),
			type: z
				.enum(['all', 'grid', 'table'])
				.optional()
				.describe(
					'all repeats a piece of HTML for each entry, grid makes cards and table makes a table. Left out, all',
				),
			table_options: z
				.array(whole)
				.min(1)
				.optional()
				.describe(
					'Fields to use as columns of a table, as ids. Then content is not needed',
				),
			content: z
				.string()
				.optional()
				.describe(
					'What is shown for each entry. For the type all this is HTML with the keys of fields in square brackets. For grid and table it is a JSON list of boxes, such as [{"box":1,"name":"City","content":"[city]"}]',
				),
			before_content: z
				.string()
				.optional()
				.describe('HTML once before the entries, for the type all'),
			after_content: z
				.string()
				.optional()
				.describe('HTML once after the entries, for the type all'),
			detail_content: z
				.string()
				.optional()
				.describe(
					'What the page of a single entry shows, written like content',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Most entries shown in all'),
			options: z
				.strictObject({
					where: z
						.array(z.string())
						.min(1)
						.optional()
						.describe(
							'Fields to filter by, as ids. Goes together with where_is and where_val, one of each per rule',
						),
					where_is: z
						.array(
							z.enum([
								'=',
								'!=',
								'>',
								'<',
								'>=',
								'<=',
								'LIKE',
								'not LIKE',
								'LIKE%',
								'%LIKE',
							]),
						)
						.min(1)
						.optional()
						.describe('How to compare. LIKE means contains'),
					where_val: z
						.array(z.string().min(1, 'Formidable drops a rule without a value'))
						.min(1)
						.optional()
						.describe(
							'What to compare with. A rule whose value comes out empty is dropped, for example a placeholder for the user when nobody is logged in, and the view then shows more entries',
						),
					empty_msg: z
						.string()
						.optional()
						.describe('Text shown when nothing fits'),
					page_size: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe('Entries on one page'),
					order_by: z
						.array(
							z
								.string()
								.regex(
									/^(\d+|id|created_at|updated_at)$/,
									'Give the id of a field, id, created_at or updated_at',
								),
						)
						.min(1)
						.optional()
						.describe(
							'What to sort by: ids of fields, created_at, updated_at or id. A key of a field does not work here',
						),
					order: z
						.array(z.enum(['ASC', 'DESC', 'ASC_numeric', 'DESC_numeric']))
						.min(1)
						.optional()
						.describe(
							'Direction for each entry of order_by. The numeric ones sort the answers as numbers',
						),
				})
				.optional()
				.describe('Filters, order and pages. What you leave out stays'),
		})
		.refine(({ type, table_options }) => !table_options || type === 'table', {
			path: ['table_options'],
			message: 'Only a table has columns',
		})
		.superRefine(({ options }, ctx) => paired(options, ctx)),
	'views.update': z
		.strictObject({
			id: whole.describe('Id of the view, from views.list'),
			title: z.string().min(1).optional().describe('Title of the view'),
			post_status: z
				.enum(['publish', 'private'])
				.optional()
				.describe(
					'publish opens it to everyone. private closes its own address, but a page that has the view on it still shows it',
				),
			content: z
				.string()
				.optional()
				.describe(
					'What is shown for each entry. For the type all this is HTML with the keys of fields in square brackets. For grid and table it is a JSON list of boxes, such as [{"box":1,"name":"City","content":"[city]"}]',
				),
			before_content: z
				.string()
				.optional()
				.describe('HTML once before the entries, for the type all'),
			after_content: z
				.string()
				.optional()
				.describe('HTML once after the entries, for the type all'),
			detail_content: z
				.string()
				.optional()
				.describe(
					'What the page of a single entry shows, written like content',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Most entries shown in all'),
			options: z
				.strictObject({
					where: z
						.array(z.string())
						.min(1)
						.optional()
						.describe(
							'Fields to filter by, as ids. Goes together with where_is and where_val, one of each per rule',
						),
					where_is: z
						.array(
							z.enum([
								'=',
								'!=',
								'>',
								'<',
								'>=',
								'<=',
								'LIKE',
								'not LIKE',
								'LIKE%',
								'%LIKE',
							]),
						)
						.min(1)
						.optional()
						.describe('How to compare. LIKE means contains'),
					where_val: z
						.array(z.string().min(1, 'Formidable drops a rule without a value'))
						.min(1)
						.optional()
						.describe(
							'What to compare with. A rule whose value comes out empty is dropped, for example a placeholder for the user when nobody is logged in, and the view then shows more entries',
						),
					empty_msg: z
						.string()
						.optional()
						.describe('Text shown when nothing fits'),
					page_size: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe('Entries on one page'),
					order_by: z
						.array(
							z
								.string()
								.regex(
									/^(\d+|id|created_at|updated_at)$/,
									'Give the id of a field, id, created_at or updated_at',
								),
						)
						.min(1)
						.optional()
						.describe(
							'What to sort by: ids of fields, created_at, updated_at or id. A key of a field does not work here',
						),
					order: z
						.array(z.enum(['ASC', 'DESC', 'ASC_numeric', 'DESC_numeric']))
						.min(1)
						.optional()
						.describe(
							'Direction for each entry of order_by. The numeric ones sort the answers as numbers',
						),
				})
				.optional()
				.describe('Filters, order and pages. What you leave out stays'),
		})
		.refine(
			({ id: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		)
		.superRefine(({ options }, ctx) => paired(options, ctx)),
};

export const formidableformsEndpointOutputSchemas = {
	'site.getAiAccess': z.looseObject({
		enabled: flag,
		ready: flag.nullish(),
		blocked_reason: text.nullish(),
		can_enable: flag.nullish(),
		settings_url: text.nullish(),
	}),
	'forms.list': z.looseObject({
		forms: z.array(
			z.looseObject({
				id: id.nullish(),
				form_key: text.nullish(),
				name: text.nullish(),
				description: text.nullish(),
				status: text.nullish(),
				created_at: text.nullish(),
			}),
		),
	}),
	'forms.get': z.looseObject({
		id: id,
		form_key: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		status: text.nullish(),
		parent_form_id: id.nullish(),
		logged_in: count.nullish(),
		is_template: count.nullish(),
		options: open.nullish(),
		editable: count.nullish(),
		created_at: text.nullish(),
		link: text.nullish(),
	}),
	'forms.getHtml': z.looseObject({ renderedHtml: text }),
	'forms.create': z.looseObject({
		id: id,
		form_key: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		status: text.nullish(),
		parent_form_id: id.nullish(),
		logged_in: count.nullish(),
		is_template: count.nullish(),
		options: open.nullish(),
		editable: count.nullish(),
		created_at: text.nullish(),
		link: text.nullish(),
	}),
	'forms.update': z.looseObject({
		id: id,
		form_key: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		status: text.nullish(),
		parent_form_id: id.nullish(),
		logged_in: count.nullish(),
		is_template: count.nullish(),
		options: open.nullish(),
		editable: count.nullish(),
		created_at: text.nullish(),
		link: text.nullish(),
	}),
	'forms.trash': z.looseObject({
		id: id,
		form_key: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		status: text.nullish(),
		parent_form_id: id.nullish(),
		logged_in: count.nullish(),
		is_template: count.nullish(),
		options: open.nullish(),
		editable: count.nullish(),
		created_at: text.nullish(),
		link: text.nullish(),
	}),
	'forms.delete': z.looseObject({
		id: id,
		form_key: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		status: text.nullish(),
		parent_form_id: id.nullish(),
		logged_in: count.nullish(),
		is_template: count.nullish(),
		options: open.nullish(),
		editable: count.nullish(),
		created_at: text.nullish(),
		link: text.nullish(),
	}),
	'fields.list': z.looseObject({
		fields: z.array(
			z.looseObject({
				id: id.nullish(),
				field_key: text.nullish(),
				name: text.nullish(),
				description: text.nullish(),
				type: text.nullish(),
				default_value: open.nullish(),
				options: open.nullish(),
				field_order: count.nullish(),
				required: count.nullish(),
				field_options: open.nullish(),
				form_id: id.nullish(),
				created_at: text.nullish(),
			}),
		),
	}),
	'fields.create': z.looseObject({
		id: id,
		field_key: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		type: text.nullish(),
		default_value: open.nullish(),
		options: open.nullish(),
		field_order: count.nullish(),
		required: count.nullish(),
		field_options: open.nullish(),
		form_id: id.nullish(),
		created_at: text.nullish(),
	}),
	'fields.update': z.looseObject({
		id: id,
		field_key: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		type: text.nullish(),
		default_value: open.nullish(),
		options: open.nullish(),
		field_order: count.nullish(),
		required: count.nullish(),
		field_options: open.nullish(),
		form_id: id.nullish(),
		created_at: text.nullish(),
	}),
	'fields.delete': z.looseObject({
		id: id,
		field_key: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		type: text.nullish(),
		default_value: open.nullish(),
		options: open.nullish(),
		field_order: count.nullish(),
		required: count.nullish(),
		field_options: open.nullish(),
		form_id: id.nullish(),
		created_at: text.nullish(),
	}),
	'entries.list': z.looseObject({
		entries: z.array(
			z.looseObject({
				id: id.nullish(),
				item_key: text.nullish(),
				name: text.nullish(),
				ip: text.nullish(),
				meta: open.nullish(),
				form_id: id.nullish(),
				post_id: id.nullish(),
				user_id: id.nullish(),
				parent_item_id: id.nullish(),
				is_draft: count.nullish(),
				updated_by: count.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
			}),
		),
	}),
	'entries.get': z.looseObject({
		id: id,
		item_key: text.nullish(),
		name: text.nullish(),
		ip: text.nullish(),
		meta: open.nullish(),
		form_id: id.nullish(),
		post_id: id.nullish(),
		user_id: id.nullish(),
		parent_item_id: id.nullish(),
		is_draft: count.nullish(),
		updated_by: count.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'entries.markSpam': z.looseObject({
		id: id,
		item_key: text.nullish(),
		name: text.nullish(),
		ip: text.nullish(),
		meta: open.nullish(),
		form_id: id.nullish(),
		post_id: id.nullish(),
		user_id: id.nullish(),
		parent_item_id: id.nullish(),
		is_draft: count.nullish(),
		updated_by: count.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'entries.delete': z.looseObject({
		id: id,
		item_key: text.nullish(),
		name: text.nullish(),
		ip: text.nullish(),
		meta: open.nullish(),
		form_id: id.nullish(),
		post_id: id.nullish(),
		user_id: id.nullish(),
		parent_item_id: id.nullish(),
		is_draft: count.nullish(),
		updated_by: count.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'formActions.list': z.looseObject({
		form_actions: z.array(
			z.looseObject({
				id: id.nullish(),
				type: text.nullish(),
				form_id: id.nullish(),
				post_title: text.nullish(),
				post_status: text.nullish(),
				post_content: open.nullish(),
				created_at: text.nullish(),
				modified_at: text.nullish(),
			}),
		),
	}),
	'formActions.get': z.looseObject({
		id: id,
		type: text.nullish(),
		form_id: id.nullish(),
		post_title: text.nullish(),
		post_status: text.nullish(),
		post_content: open.nullish(),
		created_at: text.nullish(),
		modified_at: text.nullish(),
	}),
	'formActions.create': z.looseObject({
		id: id,
		type: text.nullish(),
		form_id: id.nullish(),
		post_title: text.nullish(),
		post_status: text.nullish(),
		post_content: open.nullish(),
		created_at: text.nullish(),
		modified_at: text.nullish(),
	}),
	'formActions.update': z.looseObject({
		id: id,
		type: text.nullish(),
		form_id: id.nullish(),
		post_title: text.nullish(),
		post_status: text.nullish(),
		post_content: open.nullish(),
		created_at: text.nullish(),
		modified_at: text.nullish(),
	}),
	'formActions.delete': z.looseObject({
		id: id,
		type: text.nullish(),
		form_id: id.nullish(),
		post_title: text.nullish(),
		post_status: text.nullish(),
		post_content: open.nullish(),
		created_at: text.nullish(),
		modified_at: text.nullish(),
	}),
	'styles.list': z.looseObject({
		styles: z.array(
			z.looseObject({
				id: id.nullish(),
				post_name: text.nullish(),
				name: text.nullish(),
				post_content: open.nullish(),
				menu_order: count.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
			}),
		),
	}),
	'styles.get': z.looseObject({
		id: id,
		post_name: text.nullish(),
		name: text.nullish(),
		post_content: open.nullish(),
		menu_order: count.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'styles.update': z.looseObject({
		id: id,
		post_name: text.nullish(),
		name: text.nullish(),
		post_content: open.nullish(),
		menu_order: count.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'payments.list': z.looseObject({
		payments: z.array(
			z.looseObject({
				id: id.nullish(),
				item_id: id.nullish(),
				action_id: id.nullish(),
				receipt_id: text.nullish(),
				invoice_id: text.nullish(),
				sub_id: text.nullish(),
				amount: count.nullish(),
				status: text.nullish(),
				paysys: text.nullish(),
				begin_date: text.nullish(),
				expire_date: text.nullish(),
				created_at: text.nullish(),
				test: flag.nullish(),
			}),
		),
	}),
	'payments.get': z.looseObject({
		id: id,
		item_id: id.nullish(),
		action_id: id.nullish(),
		receipt_id: text.nullish(),
		invoice_id: text.nullish(),
		sub_id: text.nullish(),
		amount: count.nullish(),
		status: text.nullish(),
		paysys: text.nullish(),
		begin_date: text.nullish(),
		expire_date: text.nullish(),
		created_at: text.nullish(),
		test: flag.nullish(),
	}),
	'payments.refund': z.looseObject({
		id: id,
		item_id: id.nullish(),
		action_id: id.nullish(),
		receipt_id: text.nullish(),
		invoice_id: text.nullish(),
		sub_id: text.nullish(),
		amount: count.nullish(),
		status: text.nullish(),
		paysys: text.nullish(),
		begin_date: text.nullish(),
		expire_date: text.nullish(),
		created_at: text.nullish(),
		test: flag.nullish(),
	}),
	'payments.delete': z.looseObject({
		id: id,
		item_id: id.nullish(),
		action_id: id.nullish(),
		receipt_id: text.nullish(),
		invoice_id: text.nullish(),
		sub_id: text.nullish(),
		amount: count.nullish(),
		status: text.nullish(),
		paysys: text.nullish(),
		begin_date: text.nullish(),
		expire_date: text.nullish(),
		created_at: text.nullish(),
		test: flag.nullish(),
	}),
	'subscriptions.list': z.looseObject({
		subscriptions: z.array(
			z.looseObject({
				id: id.nullish(),
				item_id: id.nullish(),
				action_id: id.nullish(),
				sub_id: text.nullish(),
				amount: count.nullish(),
				first_amount: count.nullish(),
				interval_count: count.nullish(),
				time_interval: text.nullish(),
				fail_count: count.nullish(),
				end_count: count.nullish(),
				next_bill_date: text.nullish(),
				status: text.nullish(),
				paysys: text.nullish(),
				created_at: text.nullish(),
				test: flag.nullish(),
			}),
		),
	}),
	'subscriptions.get': z.looseObject({
		id: id,
		item_id: id.nullish(),
		action_id: id.nullish(),
		sub_id: text.nullish(),
		amount: count.nullish(),
		first_amount: count.nullish(),
		interval_count: count.nullish(),
		time_interval: text.nullish(),
		fail_count: count.nullish(),
		end_count: count.nullish(),
		next_bill_date: text.nullish(),
		status: text.nullish(),
		paysys: text.nullish(),
		created_at: text.nullish(),
		test: flag.nullish(),
	}),
	'subscriptions.cancel': z.looseObject({
		id: id,
		item_id: id.nullish(),
		action_id: id.nullish(),
		sub_id: text.nullish(),
		amount: count.nullish(),
		first_amount: count.nullish(),
		interval_count: count.nullish(),
		time_interval: text.nullish(),
		fail_count: count.nullish(),
		end_count: count.nullish(),
		next_bill_date: text.nullish(),
		status: text.nullish(),
		paysys: text.nullish(),
		created_at: text.nullish(),
		test: flag.nullish(),
	}),
	'subscriptions.delete': z.looseObject({
		id: id,
		item_id: id.nullish(),
		action_id: id.nullish(),
		sub_id: text.nullish(),
		amount: count.nullish(),
		first_amount: count.nullish(),
		interval_count: count.nullish(),
		time_interval: text.nullish(),
		fail_count: count.nullish(),
		end_count: count.nullish(),
		next_bill_date: text.nullish(),
		status: text.nullish(),
		paysys: text.nullish(),
		created_at: text.nullish(),
		test: flag.nullish(),
	}),
	'stats.get': numbers,
	'applications.list': z.looseObject({
		applications: z.array(
			z.looseObject({
				id: id.nullish(),
				name: text.nullish(),
				form_count: count.nullish(),
				view_count: count.nullish(),
				page_count: count.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
			}),
		),
	}),
	'applications.get': z.looseObject({
		id: id,
		name: text.nullish(),
		form_count: count.nullish(),
		view_count: count.nullish(),
		page_count: count.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'applications.listItems': z.looseObject({
		application_id: id.nullish(),
		application_name: text.nullish(),
		items: z.array(
			z.looseObject({
				id: id.nullish(),
				name: text.nullish(),
				type: text.nullish(),
			}),
		),
	}),
	'applications.create': z.looseObject({
		id: id,
		name: text.nullish(),
		message: text.nullish(),
	}),
	'views.list': z.looseObject({
		views: z.array(
			z.looseObject({
				id: id.nullish(),
				form_id: id.nullish(),
				title: text.nullish(),
				slug: text.nullish(),
				status: text.nullish(),
				view_type: text.nullish(),
				url: text.nullish(),
				content: open.nullish(),
				before_content: open.nullish(),
				after_content: open.nullish(),
				detail_content: open.nullish(),
				limit: count.nullish(),
				date_field_id: id.nullish(),
				options: open.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
			}),
		),
	}),
	'views.get': z.looseObject({
		id: id,
		form_id: id.nullish(),
		title: text.nullish(),
		slug: text.nullish(),
		status: text.nullish(),
		view_type: text.nullish(),
		url: text.nullish(),
		content: open.nullish(),
		before_content: open.nullish(),
		after_content: open.nullish(),
		detail_content: open.nullish(),
		limit: count.nullish(),
		date_field_id: id.nullish(),
		options: open.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'views.create': z.looseObject({
		id: id,
		form_id: id.nullish(),
		title: text.nullish(),
		slug: text.nullish(),
		status: text.nullish(),
		view_type: text.nullish(),
		url: text.nullish(),
		content: open.nullish(),
		before_content: open.nullish(),
		after_content: open.nullish(),
		detail_content: open.nullish(),
		limit: count.nullish(),
		date_field_id: id.nullish(),
		options: open.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
	'views.update': z.looseObject({
		id: id,
		form_id: id.nullish(),
		title: text.nullish(),
		slug: text.nullish(),
		status: text.nullish(),
		view_type: text.nullish(),
		url: text.nullish(),
		content: open.nullish(),
		before_content: open.nullish(),
		after_content: open.nullish(),
		detail_content: open.nullish(),
		limit: count.nullish(),
		date_field_id: id.nullish(),
		options: open.nullish(),
		created_at: text.nullish(),
		updated_at: text.nullish(),
	}),
};
