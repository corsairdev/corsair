import { z } from 'zod';

/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Answers differ by the type of field, and a change gives back what was sent.
const open = z.json();
// Answers differ by the type of field, and a change gives back what was sent.
const map = z.record(z.string(), z.json());

/** WordPress counts forms, fields, actions and submissions with whole numbers. */
const whole = z.union([
	z.number().int().min(1),
	z.string().regex(/^[1-9]\d*$/, 'Give a whole number'),
]);

const answers = z.record(
	z.string().regex(/^[1-9]\d*$/, 'Name each answer by the id of its field'),
	z.union([z.string(), z.number(), z.array(z.string())]),
);

const PERSON = /^(?:[^\s@,;<>{}]+@[^\s@,;<>{}]+|\{[a-z_]+:[A-Za-z0-9_]+\})$/;
const recipients = z
	.string()
	.refine(
		(text) => text.split(',').every((one) => PERSON.test(one.trim())),
		'Give addresses separated by commas, or a placeholder such as {wp:admin_email}',
	);

/** A number, an answer or a calculation, or one sign, with the spaces around it. */
const PART =
	/\s*(?:\{(?:field|calc|form):[A-Za-z0-9_]+\}|\d+(?:\.\d+)?|\.\d+|([-+*/()]))\s*/y;
/**
 * Whether Ninja Forms can work this out. It checks only the signs of a new formula. Later it runs two numbers
 * together when no sign is between them, and takes a minus before a bracket for the one number after it.
 */
function solvable(text: string) {
	let at = 0;
	let open = 0;
	let last = '(';
	let negative = false;
	while (at < text.length) {
		PART.lastIndex = at;
		const part = PART.exec(text);
		if (!part) return false;
		at = PART.lastIndex;
		const sign = part[1] ?? 'value';
		const ended = last === 'value' || last === ')';
		if (sign === 'value' && last === 'value') return false;
		if (/[*/)]/.test(sign) && !ended) return false;
		if (/[-(]/.test(sign) && !ended && negative) return false;
		if (sign === '(') open++;
		if (sign === ')' && --open < 0) return false;
		// A plus in front of a number changes nothing.
		if (sign !== '+' || ended) negative = sign === '-' && !ended;
		last = sign;
	}
	return open === 0 && (last === 'value' || last === ')');
}
const formula = z
	.string()
	.refine(
		solvable,
		'Use numbers, {field:KEY} and {calc:NAME} with + - * / between them, and brackets. For a minus before a bracket write 0 - (...)',
	);

const CHOICES = ['listselect', 'listradio', 'listcheckbox', 'listmultiselect'];
/** Refuses what would give a field nobody can use. */
function suits(
	field: { type: string; options?: object[]; number_of_stars?: number },
	at: (string | number)[],
	ctx: z.core.$RefinementCtx,
) {
	const say = (name: string, message: string) =>
		ctx.addIssue({ code: 'custom', path: [...at, name], message });
	if (field.options && !field.type.startsWith('list'))
		say('options', 'Only a list field has options');
	if (field.options && field.type === 'listcountry')
		say(
			'options',
			'This field always shows the countries that Ninja Forms knows',
		);
	if (!field.options && CHOICES.includes(field.type))
		say('options', 'This field needs its choices');
	if ((field.type === 'starrating') !== (field.number_of_stars !== undefined))
		say('number_of_stars', 'This goes with a starrating field, which needs it');
}

const NEEDS = {
	email: ['to', 'subject', 'message'],
	redirect: ['redirect_url'],
	successmessage: ['success_msg'],
	save: [],
} as const;
const MAY: readonly string[] = [
	'from_name',
	'from_address',
	'reply_to',
	'cc',
	'bcc',
];
/** Each type of action has its own values. Without them Ninja Forms saves one that does nothing. */
function complete(
	action: { type: keyof typeof NEEDS; label?: string; active?: boolean },
	at: (string | number)[],
	ctx: z.core.$RefinementCtx,
) {
	const { type, label: _, active: _active, ...values } = action;
	const given = new Map(Object.entries(values));
	const needs: readonly string[] = NEEDS[type];
	const say = (name: string, message: string) =>
		ctx.addIssue({ code: 'custom', path: [...at, name], message });
	for (const name of needs)
		if (given.get(name) === undefined) say(name, `The type ${type} needs this`);
	for (const [name, value] of given)
		if (
			value !== undefined &&
			name !== 'form_id' &&
			!needs.includes(name) &&
			!(type === 'email' && MAY.includes(name))
		)
			say(name, `The type ${type} does not have this`);
}

export const ninjaformsEndpointInputSchemas = {
	'forms.list': z.strictObject({
		title: z
			.string()
			.min(1)
			.optional()
			.describe('Only forms with this text in the title'),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many at most. Left out, all of them'),
	}),
	'forms.get': z.strictObject({
		form_id: whole.describe('Id of the form, from forms.list'),
		include_fields: z
			.boolean()
			.optional()
			.describe('false leaves the fields out'),
		include_actions: z
			.boolean()
			.optional()
			.describe('false leaves the actions out'),
		include_calculations: z
			.boolean()
			.optional()
			.describe('false leaves the calculations out'),
	}),
	'forms.create': z
		.strictObject({
			title: z.string().min(1).describe('Title of the form'),
			fields: z
				.array(
					z.strictObject({
						type: z
							.string()
							.min(1)
							.describe(
								'Type of the field, from fields.listTypes, such as textbox, textarea, email, number, listselect or listradio',
							),
						label: z
							.string()
							.min(1)
							.optional()
							.describe('Name above the field'),
						key: z
							.string()
							.regex(
								/^[a-z][a-z0-9_]*$/,
								'Use small letters, digits and underscores',
							)
							.optional()
							.describe(
								'Name of the field in formulas and emails. Ninja Forms adds a number to it, so read the final one with forms.get. Give one when the label has accents',
							),
						required: z
							.boolean()
							.optional()
							.describe('Whether it has to be filled in'),
						placeholder: z
							.string()
							.optional()
							.describe('Text shown while the field is empty'),
						default_value: z
							.string()
							.optional()
							.describe(
								'What the field starts with. For an html field this is its content',
							),
						help_text: z
							.string()
							.optional()
							.describe('Text behind the question mark next to the label'),
						admin_label: z
							.string()
							.optional()
							.describe('Name shown to administrators instead of the label'),
						personally_identifiable: z
							.boolean()
							.optional()
							.describe(
								'Marks answers as personal data for the export and erase tools of WordPress. Set it for names, addresses, emails and phone numbers',
							),
						number_of_stars: z
							.number()
							.int()
							.min(1)
							.max(10)
							.optional()
							.describe(
								'How many stars a starrating field has. Such a field needs it',
							),
						options: z
							.array(
								z.strictObject({
									label: z.string().min(1).describe('What the visitor reads'),
									value: z
										.string()
										.describe(
											'What a submission holds for this choice. Can be empty for a line such as "Choose one"',
										),
									calc: z
										.string()
										.regex(/^-?\d+(\.\d+)?$/)
										.optional()
										.describe('What the choice counts in a calculation'),
								}),
							)
							.min(1)
							.optional()
							.describe('The choices of a list field, in order'),
					}),
				)
				.min(1)
				.optional()
				.describe(
					'The fields, in order. A button to send the form is added by itself',
				),
			submit_label: z.string().min(1).optional().describe('Text on the button'),
			actions: z
				.array(
					z.strictObject({
						type: z
							.enum(['email', 'redirect', 'successmessage', 'save'])
							.describe(
								'email sends an email, redirect sends the visitor to another page, successmessage shows a text, save stores the submission',
							),
						label: z.string().min(1).optional().describe('Name of the action'),
						active: z
							.boolean()
							.optional()
							.describe(
								'false keeps the action without running it. While the save action is off, submissions are not stored',
							),
						to: recipients
							.optional()
							.describe(
								'Who gets the email: addresses separated by commas, {wp:admin_email} for the administrator, or {field:KEY} for the address a visitor typed into the field with that key',
							),
						subject: z
							.string()
							.min(1)
							.optional()
							.describe('Subject of the email. Can hold {field:KEY}'),
						message: z
							.string()
							.min(1)
							.optional()
							.describe(
								'Text of the email, as HTML. {fields_table} puts in all answers, {field:KEY} one of them and {calc:NAME} a calculation. Leave a space before and after each',
							),
						from_name: z.string().optional().describe('Name of the sender.'),
						from_address: z
							.email()
							.optional()
							.describe(
								'Address of the sender. It has to be one the site may send from.',
							),
						reply_to: z.email().optional().describe('Where answers go.'),
						cc: recipients.optional().describe('Who gets a copy.'),
						bcc: recipients.optional().describe('Who gets a hidden copy.'),
						redirect_url: z
							.url({ protocol: /^https?$/ })
							.regex(/^[^{}\s]+$/, 'Give an address without placeholders')
							.optional()
							.describe('Where a redirect action sends the visitor'),
						success_msg: z
							.string()
							.min(1)
							.optional()
							.describe(
								'What a successmessage action shows, as HTML. Can hold {field:KEY}',
							),
					}),
				)
				.min(1)
				.optional()
				.describe(
					'What happens after someone sends the form. Storing the submission and a thank-you text are added when they are not in the list',
				),
			success_message: z
				.string()
				.min(1)
				.optional()
				.describe(
					'What visitors read after sending. For a form without a successmessage action',
				),
			show_title: z
				.boolean()
				.optional()
				.describe('Shows the title above the form'),
			form_title_heading_level: z
				.enum(['1', '2', '3', '4', '5', '6'])
				.optional()
				.describe('Size of the title, 1 is the largest'),
			default_label_pos: z
				.enum(['above', 'below', 'left', 'right', 'hidden'])
				.optional()
				.describe('Where labels stand'),
			clear_complete: z
				.boolean()
				.optional()
				.describe('Empties the form after it was sent'),
			hide_complete: z
				.boolean()
				.optional()
				.describe('Hides the form after it was sent'),
			logged_in: z
				.boolean()
				.optional()
				.describe('Only people who are logged in to the site can use the form'),
			wrapper_class: z
				.string()
				.optional()
				.describe('CSS class around the form'),
			element_class: z
				.string()
				.optional()
				.describe('CSS class of the form itself'),
			currency: z
				.string()
				.regex(/^[A-Z]{3}$/)
				.optional()
				.describe('Currency of the form, as three capitals'),
			not_logged_in_msg: z
				.string()
				.min(1)
				.optional()
				.describe('What people read who are not logged in'),
			sub_limit_number: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('The form closes after this many submissions'),
			sub_limit_msg: z
				.string()
				.min(1)
				.optional()
				.describe('What people read once the form is closed'),
			honeypot_enabled: z
				.boolean()
				.optional()
				.describe('Adds a hidden trap against spam'),
		})
		.superRefine(({ fields, actions }, ctx) => {
			fields?.forEach((field, index) => suits(field, ['fields', index], ctx));
			actions?.forEach((action, index) =>
				complete(action, ['actions', index], ctx),
			);
		}),
	'forms.update': z
		.strictObject({
			form_id: whole.describe('Id of the form, from forms.list'),
			title: z.string().min(1).optional().describe('Title of the form'),
			show_title: z
				.boolean()
				.optional()
				.describe('Shows the title above the form'),
			form_title_heading_level: z
				.enum(['1', '2', '3', '4', '5', '6'])
				.optional()
				.describe('Size of the title, 1 is the largest'),
			default_label_pos: z
				.enum(['above', 'below', 'left', 'right', 'hidden'])
				.optional()
				.describe('Where labels stand'),
			clear_complete: z
				.boolean()
				.optional()
				.describe('Empties the form after it was sent'),
			hide_complete: z
				.boolean()
				.optional()
				.describe('Hides the form after it was sent'),
			logged_in: z
				.boolean()
				.optional()
				.describe('Only people who are logged in to the site can use the form'),
			wrapper_class: z
				.string()
				.optional()
				.describe('CSS class around the form'),
			element_class: z
				.string()
				.optional()
				.describe('CSS class of the form itself'),
			currency: z
				.string()
				.regex(/^[A-Z]{3}$/)
				.optional()
				.describe('Currency of the form, as three capitals'),
		})
		.refine(
			({ form_id: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'forms.duplicate': z.strictObject({
		form_id: whole.describe('Id of the form, from forms.list'),
		new_title: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Title of the copy. Left out, the old one with "copy" behind it',
			),
	}),
	'forms.delete': z.strictObject({
		form_id: whole.describe('Id of the form, from forms.list'),
	}),
	'forms.setPublicLink': z.strictObject({
		form_id: whole.describe('Id of the form, from forms.list'),
		enable: z
			.boolean()
			.describe('true gives the form a public address, false takes it away'),
	}),
	'forms.export': z.strictObject({
		form_id: whole.describe('Id of the form, from forms.list'),
	}),
	'forms.import': z.strictObject({
		content: z
			.string()
			.min(1)
			.describe('The text of the .nff file, as forms.export gives it'),
	}),
	'fields.listTypes': z.strictObject({}),
	'fields.add': z
		.strictObject({
			form_id: whole.describe('Id of the form, from forms.list'),
			type: z
				.string()
				.min(1)
				.describe(
					'Type of the field, from fields.listTypes, such as textbox, textarea, email, number, listselect or listradio',
				),
			label: z.string().min(1).optional().describe('Name above the field'),
			key: z
				.string()
				.regex(/^[a-z][a-z0-9_]*$/, 'Use small letters, digits and underscores')
				.optional()
				.describe(
					'Name of the field in formulas and emails. Ninja Forms adds a number to it, so read the final one with forms.get. Give one when the label has accents',
				),
			required: z
				.boolean()
				.optional()
				.describe('Whether it has to be filled in'),
			placeholder: z
				.string()
				.optional()
				.describe('Text shown while the field is empty'),
			default_value: z
				.string()
				.optional()
				.describe(
					'What the field starts with. For an html field this is its content',
				),
			help_text: z
				.string()
				.optional()
				.describe('Text behind the question mark next to the label'),
			admin_label: z
				.string()
				.optional()
				.describe('Name shown to administrators instead of the label'),
			personally_identifiable: z
				.boolean()
				.optional()
				.describe(
					'Marks answers as personal data for the export and erase tools of WordPress. Set it for names, addresses, emails and phone numbers',
				),
			number_of_stars: z
				.number()
				.int()
				.min(1)
				.max(10)
				.optional()
				.describe(
					'How many stars a starrating field has. Such a field needs it',
				),
			options: z
				.array(
					z.strictObject({
						label: z.string().min(1).describe('What the visitor reads'),
						value: z
							.string()
							.describe(
								'What a submission holds for this choice. Can be empty for a line such as "Choose one"',
							),
						calc: z
							.string()
							.regex(/^-?\d+(\.\d+)?$/)
							.optional()
							.describe('What the choice counts in a calculation'),
					}),
				)
				.min(1)
				.optional()
				.describe('The choices of a list field, in order'),
			order: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Place in the form, 1 is the first'),
		})
		.superRefine((field, ctx) => suits(field, [], ctx)),
	'fields.update': z
		.strictObject({
			form_id: whole.describe('Id of the form, from forms.list'),
			field_id: whole.describe('Id of the field, from forms.get'),
			label: z.string().optional().describe('Name above the field'),
			key: z
				.string()
				.regex(/^[a-z][a-z0-9_]*$/, 'Use small letters, digits and underscores')
				.optional()
				.describe(
					'Name of the field in formulas and emails. Those that use the old one stop working',
				),
			required: z
				.boolean()
				.optional()
				.describe('Whether it has to be filled in'),
			placeholder: z
				.string()
				.optional()
				.describe('Text shown while the field is empty'),
			default_value: z
				.string()
				.optional()
				.describe(
					'What the field starts with. For an html field this is its content',
				),
			help_text: z
				.string()
				.optional()
				.describe('Text behind the question mark next to the label'),
			admin_label: z
				.string()
				.optional()
				.describe('Name shown to administrators instead of the label'),
			options: z
				.array(
					z.strictObject({
						label: z.string().min(1).describe('What the visitor reads'),
						value: z
							.string()
							.describe(
								'What a submission holds for this choice. Can be empty for a line such as "Choose one"',
							),
						calc: z
							.string()
							.regex(/^(-?\d+(\.\d+)?)?$/, 'Give a number')
							.optional()
							.describe(
								'What the choice counts in a calculation. Needed for a choice that has one now, empty takes it away',
							),
					}),
				)
				.min(1)
				.optional()
				.describe(
					'The whole new list of choices of a list field, in order. Choices that are not in it are gone, and no choice is selected beforehand any more',
				),
		})
		.refine(
			({ form_id: _, field_id: _t, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'fields.reorder': z
		.strictObject({
			form_id: whole.describe('Id of the form, from forms.list'),
			field_ids: z
				.array(whole)
				.min(1)
				.describe(
					'Ids of all fields of the form in their new order, the button too, from forms.get',
				),
		})
		.refine(
			({ field_ids }) =>
				new Set(field_ids.map(String)).size === field_ids.length,
			{ path: ['field_ids'], message: 'Give each field once' },
		),
	'fields.remove': z.strictObject({
		form_id: whole.describe('Id of the form, from forms.list'),
		field_id: whole.describe('Id of the field, from forms.get'),
		answers_to_delete: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'How many submissions lose their answer, as the refusal says. Save them with submissions.export first',
			),
	}),
	'actions.list': z.strictObject({
		form_id: whole.describe('Id of the form, from forms.list'),
	}),
	'actions.add': z
		.strictObject({
			form_id: whole.describe('Id of the form, from forms.list'),
			type: z
				.enum(['email', 'redirect', 'successmessage', 'save'])
				.describe(
					'email sends an email, redirect sends the visitor to another page, successmessage shows a text, save stores the submission',
				),
			label: z.string().min(1).optional().describe('Name of the action'),
			active: z
				.boolean()
				.optional()
				.describe(
					'false keeps the action without running it. While the save action is off, submissions are not stored',
				),
			to: recipients
				.optional()
				.describe(
					'Who gets the email: addresses separated by commas, {wp:admin_email} for the administrator, or {field:KEY} for the address a visitor typed into the field with that key',
				),
			subject: z
				.string()
				.min(1)
				.optional()
				.describe('Subject of the email. Can hold {field:KEY}'),
			message: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Text of the email, as HTML. {fields_table} puts in all answers, {field:KEY} one of them and {calc:NAME} a calculation. Leave a space before and after each',
				),
			from_name: z.string().optional().describe('Name of the sender.'),
			from_address: z
				.email()
				.optional()
				.describe(
					'Address of the sender. It has to be one the site may send from.',
				),
			reply_to: z.email().optional().describe('Where answers go.'),
			cc: recipients.optional().describe('Who gets a copy.'),
			bcc: recipients.optional().describe('Who gets a hidden copy.'),
			redirect_url: z
				.url({ protocol: /^https?$/ })
				.regex(/^[^{}\s]+$/, 'Give an address without placeholders')
				.optional()
				.describe('Where a redirect action sends the visitor'),
			success_msg: z
				.string()
				.min(1)
				.optional()
				.describe(
					'What a successmessage action shows, as HTML. Can hold {field:KEY}',
				),
		})
		.superRefine((action, ctx) => complete(action, [], ctx)),
	'actions.update': z
		.strictObject({
			form_id: whole.describe('Id of the form, from forms.list'),
			action_id: whole.describe('Id of the action, from actions.list'),
			label: z.string().min(1).optional().describe('Name of the action'),
			active: z
				.boolean()
				.optional()
				.describe(
					'false keeps the action without running it. While the save action is off, submissions are not stored',
				),
			to: recipients
				.optional()
				.describe(
					'Who gets the email: addresses separated by commas, {wp:admin_email} for the administrator, or {field:KEY} for the address a visitor typed into the field with that key',
				),
			subject: z
				.string()
				.min(1)
				.optional()
				.describe('Subject of the email. Can hold {field:KEY}'),
			message: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Text of the email, as HTML. {fields_table} puts in all answers, {field:KEY} one of them and {calc:NAME} a calculation. Leave a space before and after each',
				),
			from_name: z
				.string()
				.optional()
				.describe('Name of the sender. Empty takes it away'),
			from_address: z
				.union([z.literal(''), z.email()])
				.optional()
				.describe(
					'Address of the sender. It has to be one the site may send from. Empty takes it away',
				),
			reply_to: z
				.union([z.literal(''), z.email()])
				.optional()
				.describe('Where answers go. Empty takes it away'),
			cc: z
				.union([z.literal(''), recipients])
				.optional()
				.describe('Who gets a copy. Empty takes it away'),
			bcc: z
				.union([z.literal(''), recipients])
				.optional()
				.describe('Who gets a hidden copy. Empty takes it away'),
			redirect_url: z
				.url({ protocol: /^https?$/ })
				.regex(/^[^{}\s]+$/, 'Give an address without placeholders')
				.optional()
				.describe('Where a redirect action sends the visitor'),
			success_msg: z
				.string()
				.min(1)
				.optional()
				.describe(
					'What a successmessage action shows, as HTML. Can hold {field:KEY}',
				),
		})
		.refine(
			({ form_id: _, action_id: _t, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'actions.delete': z.strictObject({
		form_id: whole.describe('Id of the form, from forms.list'),
		action_id: whole.describe('Id of the action, from actions.list'),
	}),
	'calculations.list': z.strictObject({
		form_id: whole.describe('Id of the form, from forms.list'),
	}),
	'calculations.add': z.strictObject({
		form_id: whole.describe('Id of the form, from forms.list'),
		name: z
			.string()
			.regex(/^[A-Za-z0-9_]+$/, 'Use letters, digits and underscores')
			.describe(
				'Name of the calculation. Texts show the result with {calc:NAME}',
			),
		formula: formula.describe(
			'Numbers, + - / and brackets, with {field:KEY} for an answer and {calc:NAME} for another calculation. forms.get shows the keys',
		),
		decimal_places: z
			.number()
			.int()
			.min(0)
			.max(20)
			.optional()
			.describe('Digits behind the point'),
		decimal_point: z
			.string()
			.min(1)
			.max(1)
			.optional()
			.describe('Sign before the decimals'),
		thousands_sep: z
			.string()
			.max(1)
			.optional()
			.describe('Sign between thousands. Empty for none'),
	}),
	'calculations.update': z
		.strictObject({
			form_id: whole.describe('Id of the form, from forms.list'),
			name: z
				.string()
				.regex(/^[A-Za-z0-9_]+$/, 'Use letters, digits and underscores')
				.describe(
					'Name of the calculation. Texts show the result with {calc:NAME}',
				),
			formula: formula
				.optional()
				.describe(
					'Numbers, + - / and brackets, with {field:KEY} for an answer and {calc:NAME} for another calculation. forms.get shows the keys',
				),
			decimal_places: z
				.number()
				.int()
				.min(0)
				.max(20)
				.optional()
				.describe('Digits behind the point'),
			decimal_point: z
				.string()
				.min(1)
				.max(1)
				.optional()
				.describe('Sign before the decimals'),
			thousands_sep: z
				.string()
				.max(1)
				.optional()
				.describe('Sign between thousands. Empty for none'),
		})
		.refine(
			({ form_id: _, name: _t, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'calculations.delete': z.strictObject({
		form_id: whole.describe('Id of the form, from forms.list'),
		name: z
			.string()
			.regex(/^[A-Za-z0-9_]+$/, 'Use letters, digits and underscores')
			.describe(
				'Name of the calculation. Texts show the result with {calc:NAME}',
			),
	}),
	'submissions.list': z.strictObject({
		form_id: whole.describe('Id of the form, from forms.list'),
		where: answers
			.optional()
			.describe(
				'Only submissions with exactly these answers, as field id and answer',
			),
		submission_ids: z
			.array(whole)
			.min(1)
			.optional()
			.describe('Only these submissions'),
	}),
	'submissions.get': z.strictObject({
		submission_id: whole.describe(
			'Id of the submission, from submissions.list',
		),
	}),
	'submissions.getAnswers': z.strictObject({
		submission_id: whole.describe(
			'Id of the submission, from submissions.list',
		),
	}),
	'submissions.export': z.strictObject({
		form_id: whole.describe('Id of the form, from forms.list'),
		format: z.enum(['csv', 'json']).optional().describe('Left out, csv'),
		submission_ids: z
			.array(whole)
			.min(1)
			.optional()
			.describe('Only these submissions'),
	}),
	'submissions.update': z
		.strictObject({
			submission_id: whole.describe(
				'Id of the submission, from submissions.list',
			),
			field_values: answers.describe(
				'The new answers, as field id and answer. A field with several choices takes a list',
			),
		})
		.refine(({ field_values }) => Object.keys(field_values).length > 0, {
			path: ['field_values'],
			message: 'Give at least one answer',
		}),
	'submissions.trash': z.strictObject({
		submission_id: whole.describe(
			'Id of the submission, from submissions.list',
		),
	}),
	'submissions.delete': z.strictObject({
		submission_id: whole.describe(
			'Id of the submission, from submissions.list',
		),
	}),
	'pages.find': z
		.strictObject({
			form_id: whole.describe('Id of the form, from forms.list'),
			post_id: whole.optional().describe('Id of the page or post in WordPress'),
			post_title: z
				.string()
				.min(1)
				.optional()
				.describe('Its exact title, when you do not have the id'),
			post_type: z
				.enum(['page', 'post'])
				.optional()
				.describe('Whether it is a page or a blog post. Left out, page'),
		})
		.refine(
			({ post_id, post_title }) =>
				(post_id === undefined) !== (post_title === undefined),
			'Give post_id or post_title',
		),
	'pages.embedForm': z
		.strictObject({
			form_id: whole.describe('Id of the form, from forms.list'),
			post_id: whole.describe('Id of the page or post, from pages.find'),
			embed_method: z
				.enum(['block', 'shortcode', 'metabox'])
				.optional()
				.describe(
					'Left out, block. shortcode suits the classic editor. metabox shows the form below the content, instead of one that was set that way before',
				),
			placement: z
				.enum(['at_beginning', 'at_end', 'before', 'after'])
				.optional()
				.describe('Where the form goes. Left out, at_end'),
			block_index: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe(
					'With before or after: the index of the block, from pages.find',
				),
		})
		.refine(
			({ placement, block_index }) =>
				(placement === 'before' || placement === 'after') ===
				(block_index !== undefined),
			'Give block_index together with placement before or after',
		)
		.refine(
			({ embed_method, placement }) => embed_method !== 'metabox' || !placement,
			'A metabox has no placement',
		),
	'pages.create': z.strictObject({
		form_id: whole.describe('Id of the form, from forms.list'),
		post_title: z
			.string()
			.min(1)
			.regex(/^[^\\]*$/, 'Ninja Forms would take the backslashes out')
			.describe(
				'Title of the new page. It must not be taken yet. If someone takes it at the same moment, the form goes on that page',
			),
		post_status: z
			.enum(['draft', 'pending', 'private', 'publish'])
			.describe('draft keeps it to the people who edit the site'),
		post_content: z
			.string()
			.min(1)
			.regex(/^[^\\]*$/, 'Ninja Forms would take the backslashes out')
			.optional()
			.describe(
				'Text above the form, as HTML or blocks, without scripts and backslashes',
			),
		post_type: z
			.enum(['page', 'post'])
			.optional()
			.describe('Whether it is a page or a blog post. Left out, page'),
		embed_method: z
			.enum(['block', 'shortcode', 'metabox'])
			.optional()
			.describe(
				'Left out, block. shortcode suits the classic editor. metabox shows the form below the content, instead of one that was set that way before',
			),
	}),
	'settings.get': z.strictObject({}),
	'settings.update': z
		.strictObject({
			date_format: z
				.string()
				.min(1)
				.optional()
				.describe(
					'How dates are written, in the signs of the PHP function date',
				),
			currency: z
				.string()
				.regex(/^[A-Z]{3}$/)
				.optional()
				.describe('Currency for forms without their own, as three capitals'),
			opinionated_styles: z
				.enum(['', 'light', 'dark'])
				.optional()
				.describe(
					'Look Ninja Forms gives its forms. Empty leaves it to the theme of the site',
				),
			recaptcha_theme: z
				.enum(['light', 'dark'])
				.optional()
				.describe('Look of reCAPTCHA'),
			recaptcha_lang: z
				.string()
				.regex(/^[A-Za-z]{2,3}(-[A-Za-z0-9]{2,8})?$/)
				.optional()
				.describe('Language of reCAPTCHA'),
			hcaptcha_theme: z
				.enum(['light', 'dark'])
				.optional()
				.describe('Look of hCaptcha'),
			hcaptcha_size: z
				.enum(['normal', 'compact'])
				.optional()
				.describe('Size of hCaptcha'),
			turnstile_theme: z
				.enum(['light', 'dark', 'auto'])
				.optional()
				.describe('Look of Turnstile'),
			turnstile_size: z
				.enum(['normal', 'compact'])
				.optional()
				.describe('Size of Turnstile'),
		})
		.refine(
			(args) => Object.values(args).some((value) => value !== undefined),
			'Give at least one value to change',
		),
};

export const ninjaformsEndpointOutputSchemas = {
	'forms.list': z.looseObject({
		success: flag.nullish(),
		message: text.nullish(),
		forms: z.array(
			z.looseObject({
				id: id.nullish(),
				title: text.nullish(),
				created_at: text.nullish(),
				field_count: count.nullish(),
				action_count: count.nullish(),
			}),
		),
		count: count.nullish(),
	}),
	'forms.get': z.looseObject({
		success: flag.nullish(),
		message: text.nullish(),
		form: z.looseObject({
			id: id.nullish(),
			title: text.nullish(),
			created_at: text.nullish(),
			settings: z
				.looseObject({
					title: text.nullish(),
					show_title: text.nullish(),
					form_title_heading_level: text.nullish(),
					default_label_pos: text.nullish(),
					clear_complete: text.nullish(),
					hide_complete: text.nullish(),
					ajax_submit: text.nullish(),
					logged_in: text.nullish(),
					not_logged_in_msg: text.nullish(),
					allow_public_link: text.nullish(),
					sub_limit_number: text.nullish(),
					sub_limit_msg: text.nullish(),
					wrapper_class: text.nullish(),
					element_class: text.nullish(),
					currency: text.nullish(),
				})
				.nullish(),
			fields: z
				.array(
					z.looseObject({
						id: id.nullish(),
						type: text.nullish(),
						label: text.nullish(),
						key: text.nullish(),
						order: text.nullish(),
						required: text.nullish(),
						settings: open.nullish(),
					}),
				)
				.nullish(),
			field_count: count.nullish(),
			actions: z
				.array(
					z.looseObject({
						id: id.nullish(),
						type: text.nullish(),
						label: text.nullish(),
						active: text.nullish(),
						order: text.nullish(),
						to: text.nullish(),
						email_subject: text.nullish(),
						redirect_url: text.nullish(),
						success_msg: text.nullish(),
					}),
				)
				.nullish(),
			action_count: count.nullish(),
			calculations: z
				.array(
					z.looseObject({
						name: text.nullish(),
						eq: text.nullish(),
						dec: count.nullish(),
						dec_point: text.nullish(),
						thousands_sep: text.nullish(),
					}),
				)
				.nullish(),
			calculation_count: count.nullish(),
		}),
	}),
	'forms.create': z.looseObject({
		success: flag,
		message: text.nullish(),
		form_id: id,
		field_count: count.nullish(),
	}),
	'forms.update': z.looseObject({
		success: flag,
		message: text.nullish(),
		form_id: id,
		updated: open,
	}),
	'forms.duplicate': z.looseObject({
		success: flag,
		message: text.nullish(),
		form_id: id.nullish(),
		new_form_id: id,
		title: text.nullish(),
	}),
	'forms.delete': z.looseObject({
		success: flag,
		message: text.nullish(),
		form_id: id,
	}),
	'forms.setPublicLink': z.looseObject({
		success: flag,
		message: text.nullish(),
		public_link: text.nullish(),
		public_link_key: text.nullish(),
		enabled: flag,
	}),
	'forms.export': z.looseObject({
		success: flag.nullish(),
		message: text.nullish(),
		form_id: id.nullish(),
		form_title: text.nullish(),
		content: text,
		filename: text.nullish(),
	}),
	'forms.import': z.looseObject({
		success: flag,
		message: text.nullish(),
		form_id: id,
		form_title: text.nullish(),
	}),
	'fields.listTypes': z.looseObject({
		success: flag.nullish(),
		message: text.nullish(),
		field_types: z.array(
			z.looseObject({
				name: text.nullish(),
				nicename: text.nullish(),
				section: text.nullish(),
				icon: text.nullish(),
				default_label: text.nullish(),
			}),
		),
		count: count.nullish(),
	}),
	'fields.add': z.looseObject({
		success: flag,
		message: text.nullish(),
		form_id: id,
		field_id: id,
		type: text.nullish(),
		order: count.nullish(),
	}),
	'fields.update': z.looseObject({
		success: flag,
		message: text.nullish(),
		form_id: id.nullish(),
		field_id: id,
		updated: open,
	}),
	'fields.reorder': z.looseObject({
		success: flag,
		message: text.nullish(),
		form_id: id.nullish(),
		reordered: count,
		field_order: open.nullish(),
	}),
	'fields.remove': z.looseObject({
		success: flag,
		message: text.nullish(),
		form_id: id.nullish(),
		field_id: id,
		submissions_affected: count.nullish(),
	}),
	'actions.list': z.looseObject({
		success: flag.nullish(),
		message: text.nullish(),
		form_id: id.nullish(),
		count: count.nullish(),
		actions: z.array(
			z.looseObject({
				id: id.nullish(),
				type: text.nullish(),
				label: text.nullish(),
				active: text.nullish(),
				order: text.nullish(),
				to: text.nullish(),
				email_subject: text.nullish(),
				redirect_url: text.nullish(),
				success_msg: text.nullish(),
			}),
		),
	}),
	'actions.add': z.looseObject({
		success: flag,
		message: text.nullish(),
		form_id: id.nullish(),
		action_id: id,
		type: text.nullish(),
	}),
	'actions.update': z.looseObject({
		success: flag,
		message: text.nullish(),
		form_id: id.nullish(),
		action_id: id,
		updated: count,
	}),
	'actions.delete': z.looseObject({
		success: flag,
		message: text.nullish(),
		form_id: id.nullish(),
		action_id: id,
	}),
	'calculations.list': z.looseObject({
		success: flag.nullish(),
		message: text.nullish(),
		form_id: id.nullish(),
		count: count.nullish(),
		calculations: z.array(
			z.looseObject({
				name: text.nullish(),
				eq: text.nullish(),
				dec: count.nullish(),
				dec_point: text.nullish(),
				thousands_sep: text.nullish(),
			}),
		),
	}),
	'calculations.add': z.looseObject({
		success: flag,
		message: text.nullish(),
		form_id: id.nullish(),
		name: text,
		calculation: z
			.looseObject({
				name: text.nullish(),
				eq: text.nullish(),
				dec: count.nullish(),
				dec_point: text.nullish(),
				thousands_sep: text.nullish(),
			})
			.nullish(),
	}),
	'calculations.update': z.looseObject({
		success: flag,
		message: text.nullish(),
		form_id: id.nullish(),
		name: text,
		updated: count,
	}),
	'calculations.delete': z.looseObject({
		success: flag,
		message: text.nullish(),
		form_id: id.nullish(),
		name: text,
	}),
	'submissions.list': z.looseObject({
		success: flag.nullish(),
		message: text.nullish(),
		form_id: id.nullish(),
		count: count.nullish(),
		submissions: z.array(
			z.looseObject({
				id: id.nullish(),
				form_id: id.nullish(),
				seq_num: count.nullish(),
				date: text.nullish(),
				modified: text.nullish(),
				status: text.nullish(),
				user_id: id.nullish(),
				field_values: open.nullish(),
			}),
		),
	}),
	'submissions.get': z.looseObject({
		success: flag.nullish(),
		message: text.nullish(),
		submission: z.looseObject({
			id: id.nullish(),
			form_id: id.nullish(),
			form_title: text.nullish(),
			seq_num: count.nullish(),
			date: text.nullish(),
			modified: text.nullish(),
			status: text.nullish(),
			user_id: id.nullish(),
			user_name: text.nullish(),
			field_values: open.nullish(),
		}),
	}),
	'submissions.getAnswers': z.looseObject({
		success: flag.nullish(),
		message: text.nullish(),
		submission_id: id.nullish(),
		form_id: id.nullish(),
		fields: z.array(
			z.looseObject({
				field_id: id.nullish(),
				field_key: text.nullish(),
				field_label: text.nullish(),
				field_type: text.nullish(),
				value: open.nullish(),
			}),
		),
	}),
	'submissions.export': z.looseObject({
		success: flag.nullish(),
		message: text.nullish(),
		form_id: id.nullish(),
		format: text,
		count: count.nullish(),
		content: text.nullish(),
		submissions: z
			.array(
				z.looseObject({
					id: id.nullish(),
					form_id: id.nullish(),
					seq_num: count.nullish(),
					date: text.nullish(),
					modified: text.nullish(),
					status: text.nullish(),
					user_id: id.nullish(),
					field_values: open.nullish(),
				}),
			)
			.nullish(),
	}),
	'submissions.update': z.looseObject({
		success: flag,
		message: text.nullish(),
		submission_id: id,
		form_id: id.nullish(),
		updated: count,
	}),
	'submissions.trash': z.looseObject({
		success: flag,
		message: text.nullish(),
		submission_id: id,
		form_id: id.nullish(),
		permanent: flag.nullish(),
	}),
	'submissions.delete': z.looseObject({
		success: flag,
		message: text.nullish(),
		submission_id: id,
		form_id: id.nullish(),
		permanent: flag.nullish(),
	}),
	'pages.find': z.looseObject({
		success: flag.nullish(),
		message: text.nullish(),
		page_found: flag.nullish(),
		post_id: id,
		post_title: text.nullish(),
		post_content: text.nullish(),
		content_blocks: z
			.array(
				z.looseObject({
					index: count.nullish(),
					type: text.nullish(),
					preview: text.nullish(),
				}),
			)
			.nullish(),
		available_methods: z.array(text).nullish(),
	}),
	'pages.embedForm': z.looseObject({
		success: flag,
		message: text.nullish(),
		post_id: id,
		post_title: text.nullish(),
		permalink: text.nullish(),
	}),
	'pages.create': z.looseObject({
		success: flag,
		message: text.nullish(),
		post_id: id,
		post_title: text.nullish(),
		permalink: text.nullish(),
	}),
	'settings.get': z.looseObject({
		success: flag.nullish(),
		message: text.nullish(),
		settings: z.looseObject({
			version: text.nullish(),
			date_format: text.nullish(),
			currency: text.nullish(),
			currency_symbol: text.nullish(),
			opinionated_styles: text.nullish(),
			recaptcha_site_key: text.nullish(),
			recaptcha_site_key_3: text.nullish(),
			recaptcha_theme: text.nullish(),
			recaptcha_lang: text.nullish(),
			hcaptcha_site_key: text.nullish(),
			hcaptcha_theme: text.nullish(),
			hcaptcha_size: text.nullish(),
			turnstile_site_key: text.nullish(),
			turnstile_theme: text.nullish(),
			turnstile_size: text.nullish(),
		}),
	}),
	'settings.update': z.looseObject({
		success: flag,
		message: text.nullish(),
		updated: open,
	}),
};
