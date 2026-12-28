import { z } from 'zod';

/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// An answer and the rules of a property differ by the type of field.
const open = z.json();

/** WordPress counts forms, fields and entries with whole numbers. */
const whole = z.union([
	z.number().int().min(1),
	z.string().regex(/^[1-9]\d*$/, 'Give a whole number'),
]);

const TEXT = ['placeholder', 'default_value'];
/** What each type of field has besides a label, a description, a size and being required. WPForms drops the rest without a word. */
const HAS: Record<string, readonly string[]> = {
	text: TEXT,
	textarea: TEXT,
	email: TEXT,
	number: TEXT,
	phone: TEXT,
	name: [],
	'date-time': [],
	select: ['choices', 'style'],
	radio: ['choices', 'input_columns'],
	checkbox: ['choices', 'input_columns'],
	'file-upload': [
		'extensions',
		'min_size',
		'max_size',
		'max_file_number',
		'media_library',
		'style',
	],
};
const SOME = new Set(Object.values(HAS).flat());
/** Refuses a property the type does not have. Types of add-ons are left to WPForms. */
function suits(
	field: { type: string },
	at: (string | number)[],
	ctx: z.core.$RefinementCtx,
) {
	const has = Object.hasOwn(HAS, field.type) ? HAS[field.type] : undefined;
	for (const [name, value] of Object.entries(field))
		if (has && value !== undefined && SOME.has(name) && !has.includes(name))
			ctx.addIssue({
				code: 'custom',
				path: [...at, name],
				message: `A ${field.type} field does not have this`,
			});
}

export const wpformsEndpointInputSchemas = {
	'forms.list': z.strictObject({
		status: z
			.enum(['publish', 'draft', 'trash'])
			.optional()
			.describe('Left out, publish: the forms that are in use'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on one page, up to 100. Left out, 20'),
		offset: z.number().int().min(0).optional().describe('How many to skip'),
	}),
	'forms.get': z.strictObject({
		form_id: whole.describe('Id of the form, from forms.list'),
		include_fields: z
			.boolean()
			.optional()
			.describe('false leaves the fields out'),
	}),
	'forms.getStats': z.strictObject({
		form_id: whole.describe('Id of the form, from forms.list'),
	}),
	'forms.create': z
		.strictObject({
			title: z.string().min(1).describe('Title of the form. HTML is taken out'),
			fields: z
				.array(
					z.strictObject({
						type: z
							.string()
							.min(1)
							.describe('Type of the field, from fields.listTypes'),
						label: z
							.string()
							.optional()
							.describe('Name above the field. HTML is taken out'),
						description: z.string().optional().describe('Text below the field'),
						required: z
							.boolean()
							.optional()
							.describe('Whether it has to be filled in'),
						size: z
							.enum(['small', 'medium', 'large'])
							.optional()
							.describe('Width'),
						label_hide: z.boolean().optional().describe('true hides the label'),
						placeholder: z
							.string()
							.optional()
							.describe(
								'Text shown while a text, textarea, email, number or phone field is empty',
							),
						default_value: z
							.string()
							.optional()
							.describe(
								'What a text, textarea, email, number or phone field starts with. An email field takes an address or a smart tag such as {user_email}. Anything else is saved as empty there',
							),
						choices: z
							.array(
								z.strictObject({
									label: z.string().min(1).describe('What the visitor reads'),
									value: z
										.string()
										.optional()
										.describe(
											'A value of its own. An entry holds the label until "Show values" is switched on for the field in the form builder',
										),
								}),
							)
							.min(1)
							.optional()
							.describe(
								'The choices of a select, radio or checkbox field, in order. Left out, WPForms puts in three samples such as First Choice. They cannot be read back here',
							),
						input_columns: z
							.enum(['', 'inline', '2', '3'])
							.optional()
							.describe(
								'Layout of radio and checkbox choices: 2 or 3 columns, inline for one line, or empty for one below the other',
							),
						style: z
							.enum(['classic', 'modern'])
							.optional()
							.describe('Look of a select or file-upload field'),
						extensions: z
							.string()
							.min(1)
							.optional()
							.describe(
								'File types a file-upload field takes, separated by commas',
							),
						max_size: z
							.number()
							.int()
							.min(1)
							.optional()
							.describe('Largest file of a file-upload field, in MB'),
						min_size: z
							.number()
							.min(0.01)
							.optional()
							.describe(
								'Smallest file of a file-upload field, in MB. Needs a recent WPForms',
							),
						max_file_number: z
							.number()
							.int()
							.min(1)
							.optional()
							.describe('How many files a file-upload field takes'),
					}),
				)
				.min(1)
				.optional()
				.describe('The fields, in order'),
			settings: z
				.strictObject({
					form_title: z
						.string()
						.min(1)
						.optional()
						.describe('Title of the form'),
					form_desc: z
						.string()
						.optional()
						.describe(
							'Text above the form. Simple HTML is kept. Empty takes it away',
						),
					submit_text: z
						.string()
						.min(1)
						.optional()
						.describe('Text on the button'),
				})
				.optional()
				.describe('Texts of the form. A form_title here wins over title'),
		})
		.superRefine(({ fields }, ctx) => {
			fields?.forEach((field, index) => suits(field, ['fields', index], ctx));
		}),
	'forms.updateSettings': z
		.strictObject({
			form_id: whole.describe('Id of the form, from forms.list'),
			settings: z
				.strictObject({
					form_title: z
						.string()
						.min(1)
						.optional()
						.describe('Title of the form'),
					form_desc: z
						.string()
						.optional()
						.describe(
							'Text above the form. Simple HTML is kept. Empty takes it away',
						),
					submit_text: z
						.string()
						.min(1)
						.optional()
						.describe('Text on the button'),
				})
				.describe('What to change'),
		})
		.refine(
			({ settings }) =>
				Object.values(settings).some((value) => value !== undefined),
			{ path: ['settings'], message: 'Give at least one value to change' },
		),
	'fields.listTypes': z.strictObject({}),
	'fields.add': z
		.strictObject({
			form_id: whole.describe('Id of the form, from forms.list'),
			type: z
				.string()
				.min(1)
				.describe('Type of the field, from fields.listTypes'),
			label: z
				.string()
				.optional()
				.describe('Name above the field. HTML is taken out'),
			description: z.string().optional().describe('Text below the field'),
			required: z
				.boolean()
				.optional()
				.describe('Whether it has to be filled in'),
			size: z.enum(['small', 'medium', 'large']).optional().describe('Width'),
			label_hide: z.boolean().optional().describe('true hides the label'),
			placeholder: z
				.string()
				.optional()
				.describe(
					'Text shown while a text, textarea, email, number or phone field is empty',
				),
			default_value: z
				.string()
				.optional()
				.describe(
					'What a text, textarea, email, number or phone field starts with. An email field takes an address or a smart tag such as {user_email}. Anything else is saved as empty there',
				),
			choices: z
				.array(
					z.strictObject({
						label: z.string().min(1).describe('What the visitor reads'),
						value: z
							.string()
							.optional()
							.describe(
								'A value of its own. An entry holds the label until "Show values" is switched on for the field in the form builder',
							),
					}),
				)
				.min(1)
				.optional()
				.describe(
					'The choices of a select, radio or checkbox field, in order. Left out, WPForms puts in three samples such as First Choice. They cannot be read back here',
				),
			input_columns: z
				.enum(['', 'inline', '2', '3'])
				.optional()
				.describe(
					'Layout of radio and checkbox choices: 2 or 3 columns, inline for one line, or empty for one below the other',
				),
			style: z
				.enum(['classic', 'modern'])
				.optional()
				.describe('Look of a select or file-upload field'),
			extensions: z
				.string()
				.min(1)
				.optional()
				.describe('File types a file-upload field takes, separated by commas'),
			max_size: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Largest file of a file-upload field, in MB'),
			min_size: z
				.number()
				.min(0.01)
				.optional()
				.describe(
					'Smallest file of a file-upload field, in MB. Needs a recent WPForms',
				),
			max_file_number: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('How many files a file-upload field takes'),
			media_library: z
				.boolean()
				.optional()
				.describe(
					'true puts the files of a file-upload field into the media library, where anyone with the address of a file can open it',
				),
		})
		.superRefine((field, ctx) => suits(field, [], ctx)),
	'fields.update': z
		.strictObject({
			form_id: whole.describe('Id of the form, from forms.list'),
			field_id: whole.describe('Id of the field, from forms.get'),
			label: z
				.string()
				.optional()
				.describe('Name above the field. HTML is taken out'),
			description: z.string().optional().describe('Text below the field'),
			required: z
				.boolean()
				.optional()
				.describe('Whether it has to be filled in'),
			size: z.enum(['small', 'medium', 'large']).optional().describe('Width'),
			label_hide: z.boolean().optional().describe('true hides the label'),
			placeholder: z
				.string()
				.optional()
				.describe(
					'Text shown while a text, textarea, email, number or phone field is empty',
				),
			default_value: z
				.string()
				.optional()
				.describe(
					'What a text, textarea, email, number or phone field starts with. An email field takes an address or a smart tag such as {user_email}. Anything else is saved as empty there',
				),
			choices: z
				.array(
					z.strictObject({
						label: z.string().min(1).describe('What the visitor reads'),
						value: z
							.string()
							.optional()
							.describe(
								'A value of its own. An entry holds the label until "Show values" is switched on for the field in the form builder',
							),
					}),
				)
				.min(1)
				.optional()
				.describe(
					'The whole new list of choices, in order. WPForms goes by place in the list: a choice keeps the picture, the preselection and the rules of the one that was at its place, a value left out becomes empty, and choices beyond the end of the list are gone. When choices were deleted in the form builder before, the places no longer match, so look at the pictures and the preselection in WordPress afterwards',
				),
			input_columns: z
				.enum(['', 'inline', '2', '3'])
				.optional()
				.describe(
					'Layout of radio and checkbox choices: 2 or 3 columns, inline for one line, or empty for one below the other',
				),
			style: z
				.enum(['classic', 'modern'])
				.optional()
				.describe('Look of a select or file-upload field'),
			extensions: z
				.string()
				.min(1)
				.optional()
				.describe('File types a file-upload field takes, separated by commas'),
			max_size: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Largest file of a file-upload field, in MB'),
			min_size: z
				.number()
				.min(0.01)
				.optional()
				.describe(
					'Smallest file of a file-upload field, in MB. Needs a recent WPForms',
				),
			max_file_number: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('How many files a file-upload field takes'),
			media_library: z
				.boolean()
				.optional()
				.describe(
					'true puts the files of a file-upload field into the media library, where anyone with the address of a file can open it',
				),
		})
		.refine(
			({ form_id: _, field_id: _t, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'entries.list': z.strictObject({
		form_id: whole.describe('Id of the form, from forms.list'),
		status: z
			.enum(['partial', 'abandoned', 'spam', 'trash'])
			.optional()
			.describe(
				'Entries that are unfinished, spam or in the trash. Left out, only completed ones',
			),
		type: z
			.enum(['read', 'unread', 'starred'])
			.optional()
			.describe('Only these'),
		include_fields: z
			.boolean()
			.optional()
			.describe('true gives the answers as well'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records on one page, up to 100. Left out, 20'),
		offset: z.number().int().min(0).optional().describe('How many to skip'),
	}),
	'entries.get': z.strictObject({
		entry_id: whole.describe(
			'Id of the entry, from entries.list or entries.search',
		),
		include_fields: z
			.boolean()
			.optional()
			.describe('false leaves the answers out'),
	}),
	'entries.search': z
		.strictObject({
			form_id: whole
				.optional()
				.describe('Only entries of this form, from forms.list'),
			search: z
				.string()
				.min(1)
				.optional()
				.describe('Words to look for in all answers'),
			field_id: whole
				.optional()
				.describe('Only look at the answer to this field, with field_value'),
			field_value: z.string().min(1).optional().describe('The exact answer'),
			date_from: z.iso.date().optional().describe('First day'),
			date_to: z.iso.date().optional().describe('Last day'),
			status: z
				.enum(['partial', 'abandoned', 'spam', 'trash'])
				.optional()
				.describe(
					'Entries that are unfinished, spam or in the trash. Left out, only completed ones',
				),
			type: z
				.enum(['read', 'unread', 'starred'])
				.optional()
				.describe('Only these'),
			include_fields: z
				.boolean()
				.optional()
				.describe('false leaves the answers out'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe('Records on one page, up to 100. Left out, 20'),
			page: z.number().int().min(1).optional().describe('Number of the page'),
			orderby: z
				.enum(['entry_id', 'date', 'status'])
				.optional()
				.describe('Left out, date'),
			order: z
				.enum(['ASC', 'DESC'])
				.optional()
				.describe('Left out, DESC: the newest first'),
		})
		.refine(
			({ field_id, field_value }) =>
				(field_id === undefined) === (field_value === undefined),
			'Give field_id and field_value together',
		)
		.refine(
			({ date_from, date_to }) =>
				!date_from || !date_to || date_from <= date_to,
			'date_from has to come before date_to',
		),
};

export const wpformsEndpointOutputSchemas = {
	'forms.list': z.looseObject({
		forms: z.array(
			z.looseObject({
				id: id.nullish(),
				title: text.nullish(),
				status: text.nullish(),
				created: text.nullish(),
				modified: text.nullish(),
				author: count.nullish(),
			}),
		),
		total: count.nullish(),
	}),
	'forms.get': z.looseObject({
		id: id,
		title: text.nullish(),
		status: text.nullish(),
		created: text.nullish(),
		modified: text.nullish(),
		author: count.nullish(),
		settings: z
			.looseObject({
				form_title: text.nullish(),
				form_desc: text.nullish(),
				submit_text: text.nullish(),
				ajax_submit: flag.nullish(),
				honeypot: flag.nullish(),
				antispam: flag.nullish(),
			})
			.nullish(),
		fields: z
			.array(
				z.looseObject({
					id: id.nullish(),
					type: text.nullish(),
					label: text.nullish(),
					description: text.nullish(),
					required: flag.nullish(),
					size: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'forms.getStats': z.looseObject({
		form_id: id,
		total_entries: count.nullish(),
		unread_entries: count.nullish(),
		starred_entries: count.nullish(),
		entries_available: flag,
		message: text.nullish(),
	}),
	'forms.create': z.looseObject({
		form_id: id,
		fields: z
			.array(z.looseObject({ id: id.nullish(), type: text.nullish() }))
			.nullish(),
	}),
	'forms.updateSettings': z.looseObject({
		form_id: id,
		updated: z.array(text),
		ignored: z.array(text).nullish(),
	}),
	'fields.listTypes': z.looseObject({
		field_types: z.array(
			z.looseObject({
				type: text.nullish(),
				label: text.nullish(),
				properties: z
					.array(z.looseObject({ key: text.nullish(), schema: open.nullish() }))
					.nullish(),
				required_props: z.array(text).nullish(),
			}),
		),
		form_settings: z.array(
			z.looseObject({
				key: text.nullish(),
				schema: open.nullish(),
				description: text.nullish(),
			}),
		),
	}),
	'fields.add': z.looseObject({
		form_id: id,
		field_id: id,
		type: text.nullish(),
	}),
	'fields.update': z.looseObject({
		form_id: id,
		field_id: id,
		updated: z.array(text),
		ignored: z.array(text).nullish(),
	}),
	'entries.list': z.looseObject({
		entries: z.array(
			z.looseObject({
				id: id.nullish(),
				form_id: id.nullish(),
				date: text.nullish(),
				modified: text.nullish(),
				status: text.nullish(),
				viewed: flag.nullish(),
				starred: flag.nullish(),
				ip_address: text.nullish(),
				fields: z
					.array(
						z.looseObject({
							id: id.nullish(),
							name: text.nullish(),
							value: open.nullish(),
							type: text.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		total: count.nullish(),
		form_id: id.nullish(),
	}),
	'entries.get': z.looseObject({
		id: id,
		form_id: id.nullish(),
		date: text.nullish(),
		modified: text.nullish(),
		status: text.nullish(),
		viewed: flag.nullish(),
		starred: flag.nullish(),
		ip_address: text.nullish(),
		fields: z
			.array(
				z.looseObject({
					id: id.nullish(),
					name: text.nullish(),
					value: open.nullish(),
					type: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'entries.search': z.looseObject({
		entries: z.array(
			z.looseObject({
				id: id.nullish(),
				form_id: id.nullish(),
				date: text.nullish(),
				modified: text.nullish(),
				status: text.nullish(),
				viewed: flag.nullish(),
				starred: flag.nullish(),
				ip_address: text.nullish(),
				fields: z
					.array(
						z.looseObject({
							id: id.nullish(),
							name: text.nullish(),
							value: open.nullish(),
							type: text.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		total: count.nullish(),
		total_pages: count.nullish(),
		page: count.nullish(),
		limit: count.nullish(),
	}),
};
