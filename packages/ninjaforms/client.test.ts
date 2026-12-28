import { send } from './client';
import type { routes } from './endpoints/routes';
import { ninjaformsEndpointInputSchemas as inputs } from './index';
import { siteRoot } from './site';

const ORIGIN = 'https://bakery.example.org';
const options = JSON.stringify({
	siteUrl: `${ORIGIN}/wp-admin/`,
	username: 'robin',
	key: 'fixt ure',
});
type Id = keyof typeof routes;
// What an ability is asked and what it answers differs per test.
type Input = Record<string, any>;
type Answer = object | ((input: Input) => object | Promise<object>);

const mock = jest.spyOn(globalThis, 'fetch');
afterAll(() => mock.mockRestore());

/** Every ability the site was asked to run, in order. */
let ran: [string, Input][] = [];
/** A site that answers per ability; one without an answer is offline. */
function site(
	answers: Record<string, Answer>,
	open: boolean | string | null = true,
) {
	ran = [];
	mock.mockReset().mockImplementation(async (url, init) => {
		const { pathname } = new URL(String(url));
		if (!pathname.endsWith('/run'))
			return Response.json({ meta: { mcp: { public: open } } });
		const name = pathname.split('/').at(-2)!;
		const { input } = JSON.parse(String(init?.body));
		ran.push([name, input]);
		const answer = answers[name];
		if (!answer) throw new Error('offline');
		const reply = typeof answer === 'function' ? await answer(input) : answer;
		return reply instanceof Response ? reply : Response.json(reply);
	});
}
const call = (id: Id, args: object) => send(options, id, { ...args });
const fails = (id: Id, args: object) =>
	call(id, args).then(
		() => 'no failure',
		(error: Error) => error.message,
	);
/** What kind of error it is: a status says that nothing ran, so an approval is given back. */
const status = (id: Id, args: object) =>
	call(id, args).then(
		() => 'no failure',
		(error: object) => ('status' in error ? error.status : 'none'),
	);
const refusal = (status: number, code?: string, message = 'private words') =>
	Response.json({ code, message, data: { status } }, { status });
const last = () => ran.at(-1)!;
const names = () => ran.map(([name]) => name);

const FORM = {
	id: 7,
	title: 'Bread order',
	fields: [
		{ id: 1, type: 'textbox', label: 'Name' },
		{ id: 2, type: 'listselect', label: 'Bread' },
	],
	actions: [
		{ id: 3, type: 'save', label: 'Store' },
		{ id: 4, type: 'email', label: 'Email' },
	],
};
const BASE = {
	'get-form': { success: true, form: FORM },
	'list-field-types': {
		success: true,
		field_types: [
			{ name: 'textbox' },
			{ name: 'html' },
			{ name: 'listselect' },
		],
	},
};
const DONE = { success: true, message: 'Done' };

it.each([
	['https://bakery.example.org/', ORIGIN],
	['bakery.example.org', ORIGIN],
	['https://bakery.example.org/wp-admin/admin.php?page=ninja-forms', ORIGIN],
	['https://bakery.example.org/wp-login.php', ORIGIN],
	['https://example.org/shop/wp-json/', 'https://example.org/shop'],
	['http://localhost:8080/', 'http://localhost:8080'],
	['https://bücher.example/wp-admin/', 'https://xn--bcher-kva.example'],
])('reads the site address %s', (given, root) => {
	expect(siteRoot(given)).toBe(root);
});

it.each([
	'http://bakery.example.org',
	'https://robin:secret@bakery.example.org',
	'https://bakery.example.org\\@evil.example',
	'ftp://bakery.example.org',
	'https://',
])('refuses the site address %s', (given) => {
	expect(() => siteRoot(given)).toThrow(
		'Use the address of your WordPress site',
	);
});

it.each([false, null, 'true'])(
	'does not run what the site keeps from AI assistants (%s)',
	async (open) => {
		site(
			{
				...BASE,
				'delete-form': DONE,
				'get-submissions': DONE,
				'update-form': DONE,
				'list-forms': { forms: [] },
			},
			open,
		);
		for (const [id, args] of [
			['forms.delete', { form_id: 7 }],
			['forms.update', { form_id: 7, title: 'Rolls' }],
			['submissions.list', { form_id: 7 }],
		] as const)
			expect(await fails(id, args)).toContain('switched off for AI assistants');
		expect(ran).toEqual([]);
		// Reading forms holds no personal data and takes no extra call.
		await call('forms.list', {});
		expect(names()).toEqual(['list-forms']);
	},
);

it('reads a submission before a change only when the site lets assistants read it', async () => {
	site({
		...BASE,
		'get-submission': { submission: { form_id: 7 } },
		'update-submission': DONE,
	});
	const answer = mock.getMockImplementation()!;
	mock.mockImplementation(async (url, init) =>
		String(url).includes('get-submission?')
			? Response.json({ meta: { mcp: { public: false } } })
			: answer(url, init),
	);
	const message = await fails('submissions.update', {
		submission_id: 5,
		field_values: { 1: 'x' },
	});
	expect(message).toContain(
		'this needs submissions.get, which is switched off for AI assistants',
	);
	expect(ran).toEqual([]);
});

it('explains what the site refused, without its words', async () => {
	const answer = (message: string) => ({ success: false, message });
	for (const [id, args, ability, reply, words] of [
		[
			'forms.get',
			{ form_id: 7 },
			'get-form',
			refusal(500, 'ability_invalid_output'),
			'no form with this id',
		],
		[
			'forms.list',
			{},
			'list-forms',
			refusal(404, 'rest_no_route'),
			'WordPress 6.9',
		],
		[
			'forms.list',
			{},
			'list-forms',
			refusal(404, 'rest_ability_not_found'),
			'Ninja Forms 3.14',
		],
		[
			'forms.list',
			{},
			'list-forms',
			refusal(401, 'rest_forbidden'),
			'application password',
		],
		[
			'forms.list',
			{},
			'list-forms',
			refusal(403, 'rest_forbidden'),
			'WordPress user may not',
		],
		[
			'forms.list',
			{},
			'list-forms',
			new Response('<html>', { status: 404 }),
			'no WordPress at this address',
		],
		[
			'forms.list',
			{},
			'list-forms',
			new Response(null, {
				status: 301,
				headers: { Location: 'https://other.example' },
			}),
			'with or without www',
		],
		[
			'forms.list',
			{},
			'list-forms',
			refusal(400, 'constructor'),
			'the request was not accepted',
		],
		[
			'submissions.get',
			{ submission_id: 5 },
			'get-submission',
			answer('Submission with ID 5 not found. private'),
			'no submission with this id',
		],
		[
			'pages.find',
			{ form_id: 7, post_id: 5 },
			'embed-form',
			answer('Post with ID 5 not found. private'),
			'no such page or post',
		],
		[
			'calculations.update',
			{ form_id: 7, name: 'a', formula: '1' },
			'update-calculation',
			answer('Calculation "a" not found private'),
			'no calculation with this name',
		],
		[
			'forms.import',
			{
				content: JSON.stringify({
					settings: { title: 'x' },
					fields: [],
					actions: [],
				}),
			},
			'import-form',
			answer('private words'),
			'Check the outcome before retrying',
		],
	] as const) {
		site({ ...BASE, [ability]: reply });
		const message = await fails(id, args);
		expect(message).toContain(words);
		expect(message).not.toContain('private');
	}
});

it('changes nothing for a form that does not exist', async () => {
	const changes: Partial<Record<Id, object>> = {
		'forms.update': { title: 'Rolls' },
		'forms.duplicate': {},
		'forms.delete': {},
		'fields.add': { type: 'textbox', label: 'Phone' },
		'fields.update': { field_id: 1, label: 'Phone' },
		'fields.reorder': { field_ids: [1, 2] },
		'fields.remove': { field_id: 1 },
		'actions.add': { type: 'save' },
		'actions.update': { action_id: 4, label: 'x' },
		'actions.delete': { action_id: 4 },
		'actions.list': {},
		'calculations.list': {},
		'calculations.update': { name: 'a', formula: '1' },
		'calculations.delete': { name: 'a' },
		'submissions.list': {},
		'submissions.export': { format: 'csv' },
	};
	for (const [id, args] of Object.entries(changes)) {
		site({ ...BASE, 'get-form': () => refusal(500, 'ability_invalid_output') });
		expect(await fails(id as Id, { form_id: 9, ...args })).toContain(
			'there is no form with this id',
		);
		expect(names().filter((name) => name !== 'list-field-types')).toEqual([
			'get-form',
		]);
	}
});

it('refuses a field, an action or an answer that is not part of the form', async () => {
	for (const [id, args, words] of [
		['fields.update', { field_id: 99, label: 'x' }, 'no field with the id 99'],
		['fields.remove', { field_id: 99 }, 'no field with the id 99'],
		['fields.reorder', { field_ids: [2, 1, 99] }, 'no field with the id 99'],
		['fields.reorder', { field_ids: [2] }, 'Missing: 1'],
		[
			'fields.update',
			{ field_id: 1, options: [{ label: 'x', value: 'x' }] },
			'only a list field has options',
		],
		[
			'fields.add',
			{ type: 'nonsense', label: 'x' },
			'does not have this type of field.',
		],
		[
			'actions.update',
			{ action_id: 99, label: 'x' },
			'no action with the id 99',
		],
		['actions.delete', { action_id: 99 }, 'no action with the id 99'],
		[
			'actions.add',
			{ type: 'save' },
			'already has an action that stores submissions',
		],
		['submissions.list', { where: { 99: 'x' } }, 'no field with the id 99'],
	] as const) {
		site(BASE);
		expect(await fails(id, { form_id: 7, ...args })).toContain(words);
		expect(
			names().every((name) => ['get-form', 'list-field-types'].includes(name)),
		).toBe(true);
	}
	site({
		...BASE,
		'get-submission': { success: true, submission: { id: 5, form_id: 7 } },
	});
	expect(
		await fails('submissions.update', {
			submission_id: 5,
			field_values: { 99: 'x' },
		}),
	).toContain('no field with the id 99');
	expect(names()).toEqual(['get-submission', 'get-form']);
	site(BASE);
	expect(
		await fails('forms.create', {
			title: 'x',
			fields: [
				{ type: 'textbox', label: 'a' },
				{ type: 'nonsense', label: 'b' },
			],
		}),
	).toContain('this type of field (field 2)');
	expect(names()).toEqual(['list-field-types']);
});

it('sends the order of all fields as positions', async () => {
	site({ ...BASE, 'reorder-fields': DONE });
	await call('fields.reorder', { form_id: 7, field_ids: ['2', 1] });
	expect(last()).toEqual([
		'reorder-fields',
		{ form_id: 7, field_order: { 2: 1, 1: 2 } },
	]);
});

it('keeps a 0 and HTML as the default of a field', async () => {
	site({ ...BASE, 'add-field': DONE, 'create-form': DONE });
	await call('fields.add', {
		form_id: 7,
		type: 'html',
		label: 'Note',
		default_value: '<b>0</b>',
	});
	expect(last()[1]).toEqual({
		form_id: 7,
		type: 'html',
		label: 'Note',
		default: '<b>0</b>',
	});
	await call('forms.create', {
		title: 'x',
		fields: [{ type: 'textbox', label: 'a', default_value: '0' }],
	});
	expect(last()[1]).toEqual({
		title: 'x',
		fields: [{ type: 'textbox', label: 'a', default: '0' }],
	});
});

it('sends every email as HTML, since Ninja Forms sends the others empty', async () => {
	site({
		...BASE,
		'add-action': DONE,
		'update-action': DONE,
		'create-form': DONE,
	});
	const email = {
		type: 'email',
		to: 'baker@example.org',
		subject: 'Bread',
		message: '<p>Hello</p>',
	};
	await call('actions.add', { form_id: 7, active: false, ...email });
	expect(last()[1]).toMatchObject({ active: 0, email_format: 'html' });
	await call('actions.update', {
		form_id: 7,
		action_id: 4,
		message: '<p>Hi</p>',
	});
	expect(last()[1]).toMatchObject({ email_format: 'html' });
	await call('actions.update', { form_id: 7, action_id: 4, active: true });
	expect(last()[1]).toEqual({ form_id: 7, action_id: 4, active: 1 });
	await call('forms.create', {
		title: 'x',
		actions: [email, { type: 'redirect', redirect_url: 'https://example.org' }],
	});
	expect(last()[1].actions).toEqual([
		{
			type: 'email',
			settings: {
				to: email.to,
				email_subject: 'Bread',
				email_message: email.message,
				email_format: 'html',
			},
		},
		{ type: 'redirect', settings: { redirect_url: 'https://example.org' } },
	]);
});

it('removes a field with answers only when their number is given', async () => {
	const phrase = 'DELETE NAME DATA FROM 12 SUBMISSIONS';
	site({
		...BASE,
		'remove-field': ({ user_confirmation_phrase: said }) =>
			said?.toUpperCase() === phrase
				? DONE
				: refusal(500, 'invalid_confirmation', `Type exactly: ${phrase}`),
	});
	const field = { form_id: 7, field_id: 1 };
	expect(await fails('fields.remove', field)).toContain(
		'12 submissions hold an answer',
	);
	expect(last()[1]).toEqual({ ...field, export_completed: true });
	expect(
		await fails('fields.remove', { ...field, answers_to_delete: 11 }),
	).toContain('answers_to_delete 12');
	// Its message says a backup was made, which nobody checked.
	await expect(
		call('fields.remove', { ...field, answers_to_delete: 12 }),
	).resolves.toEqual({ success: true });
});

it('imports a form with its letters intact and without its public link', async () => {
	const twice = (text: string) => Buffer.from(text, 'utf8').toString('latin1');
	const form = (title: string) =>
		JSON.stringify({
			settings: {
				title,
				public_link: 'x',
				public_link_key: 'y',
				allow_public_link: 1,
			},
			fields: [],
			actions: [],
		});
	for (const [content, title, decode_utf8] of [
		[form(twice('Brötchen 🍞')), twice('Brötchen 🍞'), true],
		[form('Bread'), 'Bread', true],
		[`\uFEFF${form('Größe')}`, 'Größe', false],
		[form('パン'), 'パン', false],
	] as const) {
		site({ 'import-form': DONE });
		await call('forms.import', { content });
		expect(last()[1].decode_utf8).toBe(decode_utf8);
		expect(JSON.parse(last()[1].file_content)).toEqual({
			settings: { title },
			fields: [],
			actions: [],
		});
	}
	site({ 'import-form': DONE });
	for (const content of [
		'nope',
		'null',
		'[]',
		'{"settings":{"title":"x"}}',
		'{"settings":{},"fields":[],"actions":[]}',
	])
		expect(await fails('forms.import', { content })).toContain(
			'not an exported form',
		);
	expect(ran).toEqual([]);
});

it('leaves secret keys out of the settings', async () => {
	const settings = {
		currency: 'EUR',
		recaptcha_site_key: 'open',
		recaptcha_secret_key: 'hidden',
		turnstile_secret_key: 'hidden',
		addon_api_key: 'hidden',
	};
	site({
		'get-plugin-settings': {
			success: true,
			settings,
			settings_by_group: { recaptcha: settings },
		},
	});
	await expect(call('settings.get', {})).resolves.toEqual({
		success: true,
		settings: { currency: 'EUR', recaptcha_site_key: 'open' },
	});
});

it('makes a page only when its title is free', async () => {
	const page = {
		form_id: 7,
		post_title: 'Order',
		post_type: 'page',
		post_status: 'draft',
	};
	const look = { form_id: 7, post_title: 'Order', post_type: 'page' };
	// One ability both looks for the page and makes it.
	const embed = (found: object) => ({
		'embed-form': ({ confirm_create }: Input) =>
			confirm_create ? DONE : found,
	});
	site(embed({ success: true, post_id: 44 }));
	expect(await fails('pages.create', page)).toContain('with the id 44');
	// When it is not clear whether the title is free, nothing is made either.
	site({ 'embed-form': () => refusal(500, 'odd') });
	expect(await fails('pages.create', page)).toContain('failed (500');
	expect(ran).toEqual([['embed-form', look]]);
	site(embed({ success: false, message: "No page titled 'Order' found." }));
	await call('pages.create', page);
	expect(ran).toEqual([
		['embed-form', look],
		['embed-form', { ...page, embed_method: 'block', confirm_create: true }],
	]);
});

it('puts a form next to a block only when the page has it', async () => {
	const page = { form_id: 7, post_id: 44, placement: 'after' };
	site({
		'embed-form': ({ embed_method }) =>
			embed_method
				? DONE
				: {
						success: true,
						post_content: '<p>Hello</p>',
						content_blocks: [{ index: 0 }, { index: 2 }],
					},
	});
	expect(await fails('pages.embedForm', { ...page, block_index: 1 })).toContain(
		'no block with the index 1',
	);
	expect(ran).toEqual([['embed-form', { form_id: 7, post_id: 44 }]]);
	await call('pages.embedForm', { ...page, block_index: 0 });
	expect(last()).toEqual([
		'embed-form',
		{ ...page, embed_method: 'block', placement_reference: 'block_0' },
	]);
});

it('changes a page only when the rest of it stays as it is', async () => {
	const page = { form_id: 7, post_id: 44 };
	const look = ['embed-form', page];
	const beside = { placement: 'before', block_index: 0 };
	const block = (settings: string) =>
		`<!-- wp:my/box ${settings} --><p>A & B</p><!-- /wp:my/box -->`;
	const backslash = 'the page holds a backslash';
	const sign = 'a sign such as & or <';
	for (const [post_content, more, words] of [
		[block('{"n":1}'), {}, ''],
		[block('{"n":1}'), beside, ''],
		[block('{"q":"a \\u003c b"}'), {}, backslash],
		[block('{"q":"a \\u003c b"}'), { embed_method: 'shortcode' }, backslash],
		['<p>C:\\new</p>', beside, backslash],
		[block('{"q":"A & B"}'), {}, ''],
		[block('{"q":"A & B"}'), beside, sign],
		[block('{"color":"var(--wp)"}'), beside, sign],
		[undefined, {}, 'the page could not be read'],
	] as const) {
		site({
			'embed-form': ({ embed_method }) =>
				embed_method
					? DONE
					: { success: true, post_content, content_blocks: [{ index: 0 }] },
		});
		const change = ['pages.embedForm', { ...page, ...more }] as const;
		if (words) {
			expect(await fails(...change)).toContain(words);
			expect(await status(...change)).toBe(400);
			expect(ran).toEqual([look, look]);
		} else {
			await call(...change);
			expect(ran[0]).toEqual(look);
			expect(last()[1]).toMatchObject({ ...page, embed_method: 'block' });
		}
	}
	// This one is stored beside the page.
	site({ 'embed-form': DONE });
	await call('pages.embedForm', { ...page, embed_method: 'metabox' });
	expect(ran).toEqual([['embed-form', { ...page, embed_method: 'metabox' }]]);
});

it('keeps the numbers of choices and the backslashes of answers', async () => {
	const fields = [
		{
			id: 1,
			type: 'listselect',
			settings: {
				options: [
					{ label: 'Rye', value: 'rye', calc: '3' },
					{ label: 'Oat', value: 'oat', calc: '' },
					{ label: 'Any', value: 'any' },
				],
			},
		},
		{ id: 2, type: 'listimage' },
		{ id: 3, type: 'listcountry' },
		{ id: 4, type: 'liststate' },
	];
	const form = { success: true, form: { ...FORM, fields } };
	const rye = { label: 'Rye bread', value: 'rye' };
	const others = [
		{ label: 'Oat', value: 'oat' },
		{ label: 'Spelt', value: 'spelt' },
	];
	for (const [field_id, options, words] of [
		[1, [...others, rye], 'choice 3 counts in calculations'],
		[1, [...others, { ...rye, calc: '3.5' }], ''],
		[1, [...others, { ...rye, calc: '' }], ''],
		[1, others, ''],
		[2, others, 'the choices of this field are pictures'],
		[3, others, 'always shows the countries'],
		[4, others, ''],
	] as const) {
		site({ ...BASE, 'get-form': form, 'update-field': DONE });
		const change = { form_id: 7, field_id, options };
		if (words) {
			expect(await fails('fields.update', change)).toContain(words);
			expect(names()).toEqual(['get-form']);
		} else {
			await call('fields.update', change);
			expect(last()).toEqual(['update-field', change]);
		}
		await call('fields.update', { form_id: 7, field_id, label: 'x' });
	}
	site({
		...BASE,
		'list-field-types': { success: true, field_types: [{ name: 'listimage' }] },
	});
	expect(
		await fails('fields.add', { form_id: 7, type: 'listimage', label: 'x' }),
	).toContain('needs pictures');
	expect(
		await fails('forms.create', {
			title: 'x',
			fields: [{ type: 'listimage', label: 'x' }],
		}),
	).toContain('needs pictures');
	site({
		...BASE,
		'get-form': form,
		'get-submission': { success: true, submission: { id: 5, form_id: 7 } },
		'update-submission': DONE,
	});
	await call('submissions.update', {
		submission_id: 5,
		field_values: { 1: 'C:\\new', 2: ['a\\b', 'c'], 3: 4 },
	});
	expect(last()[1]).toEqual({
		submission_id: 5,
		field_values: { 1: 'C:\\\\new', 2: ['a\\\\b', 'c'], 3: 4 },
	});
});

it('changes nothing when the form cannot be read', async () => {
	const change = [
		'fields.add',
		{ form_id: 7, type: 'textbox', label: 'Phone' },
	] as const;
	for (const reply of [
		{ success: true },
		{ success: true, form: { ...FORM, id: null } },
	]) {
		site({ ...BASE, 'get-form': reply, 'add-field': DONE });
		expect(await fails(...change)).toContain(
			'could not be read. Nothing was changed',
		);
		expect(await status(...change)).toBe(400);
		expect(names()).not.toContain('add-field');
	}
});

it('trashes or deletes a submission, never the other one', async () => {
	site({ 'delete-submission': DONE });
	await call('submissions.trash', { submission_id: 5 });
	await call('submissions.delete', { submission_id: 5 });
	expect(ran.map(([, input]) => input)).toEqual([
		{ submission_id: 5, permanent: false },
		{ submission_id: 5, permanent: true },
	]);
});

it('says when it is not clear whether a change was made', async () => {
	const change = [
		'fields.update',
		{ form_id: 7, field_id: 1, label: 'x' },
	] as const;
	for (const reply of [
		undefined,
		() => new Response('<html>', { status: 200 }),
		() => new Response('busy', { status: 503 }),
		() => Response.json({ success: false, message: 'private words' }),
	]) {
		site({ ...BASE, ...(reply && { 'update-field': reply }) });
		const message = await fails(...change);
		expect(message).toContain('Check the outcome before retrying');
		expect(message).not.toContain('private');
		expect(names()).toEqual(['get-form', 'update-field']);
	}
	// The change itself was never sent when the look before it failed.
	site({ ...BASE, 'get-form': () => new Response('busy', { status: 400 }) });
	expect(await fails(...change)).not.toContain('Check the outcome');
	for (const [reply, code] of [
		[() => new Response('busy', { status: 503 }), 400],
		[() => new Response('<html>'), 400],
		[() => refusal(401, 'rest_forbidden'), 401],
	] as const) {
		site({ ...BASE, 'get-form': reply, 'update-field': DONE });
		expect(await status(...change)).toBe(code);
		expect(names()).not.toContain('update-field');
	}
	// Once it is out, only a refusal of the site says that nothing ran.
	site({ ...BASE, 'update-field': { success: false, message: 'x' } });
	expect(await status(...change)).toBe('none');
});

it('refuses what Ninja Forms would take and get wrong', () => {
	const refused: [Id, object][] = [
		['forms.update', { form_id: 7 }],
		['fields.update', { form_id: 7, field_id: 1 }],
		['actions.update', { form_id: 7, action_id: 4 }],
		['settings.update', {}],
		['forms.get', { form_id: 0 }],
		['forms.get', { form_id: '1e3' }],
		['fields.add', { form_id: 7, type: 'listselect', label: 'Bread' }],
		['fields.add', { form_id: 7, type: 'starrating', label: 'Rate us' }],
		['actions.add', { form_id: 7, type: 'email', to: 'baker@example.org' }],
		['actions.add', { form_id: 7, type: 'redirect' }],
		...[
			'',
			' ',
			'(((',
			')(',
			'(1))',
			'1 +',
			'()',
			'* 2',
			'(* 2)',
			'2 * / 3',
			'1 --- 2',
			'.',
			'1.',
			'1.2.3',
			'1 2',
			'1,5',
			'2 ^ 3',
			'{field:a} {field:b}',
			'2{calc:a}',
			'{field:a b}',
			'-(1 + 2)',
			'3 * -(2)',
			'-+(2)',
		].flatMap((formula): [Id, object][] => [
			['calculations.add', { form_id: 7, name: 'a', formula }],
			['calculations.update', { form_id: 7, name: 'a', formula }],
		]),
		['submissions.update', { submission_id: 5, field_values: {} }],
		[
			'fields.add',
			{
				form_id: 7,
				type: 'listcountry',
				label: 'Land',
				options: [{ label: 'x', value: 'x' }],
			},
		],
		[
			'fields.add',
			{
				form_id: 7,
				type: 'listselect',
				label: 'x',
				options: [{ label: 'x', value: 'x', calc: '' }],
			},
		],
		[
			'fields.update',
			{
				form_id: 7,
				field_id: 1,
				options: [{ label: 'x', value: 'x', calc: 'x' }],
			},
		],
		[
			'pages.create',
			{
				form_id: 7,
				post_title: 'x',
				post_status: 'draft',
				post_content: 'C:\\new',
			},
		],
	];
	expect(
		refused.filter(([id, args]) => inputs[id].safeParse(args).success),
	).toEqual([]);
	for (const formula of [
		'1',
		'-1',
		'.5 * 2',
		'1.25',
		'2 - -3',
		'2 + +3',
		'-+3',
		'0 - (1 + 2)',
		'2(3)',
		'(2)(3)',
		'((1 + 2) * {field:how_many_1798408569193}) / {calc:Total_2}',
		' {form:id} * 3 ',
	])
		expect([
			formula,
			inputs['calculations.update'].safeParse({
				form_id: 7,
				name: 'a',
				formula,
			}).success,
		]).toEqual([formula, true]);
});

it('sends the changes of one form one after another, and those of two forms at once', async () => {
	let open = 0;
	const seen: string[] = [];
	site({
		...BASE,
		'add-field': async ({ form_id, label }) => {
			seen.push(`${form_id} ${label} ${++open}`);
			await new Promise((done) => setTimeout(done, 10));
			open--;
			return label === 'b' ? refusal(500, 'field_order_unverified') : DONE;
		},
	});
	const add = (form_id: number | string, label: string) =>
		call('fields.add', { form_id, type: 'textbox', label });
	const all = await Promise.allSettled([
		add(7, 'a'),
		add('7', 'b'),
		add(8, 'c'),
		add(7, 'd'),
	]);
	expect(all.map(({ status }) => status)).toEqual([
		'fulfilled',
		'rejected',
		'fulfilled',
		'fulfilled',
	]);
	expect(
		seen.filter((row) => row.startsWith('7')).map((row) => row.slice(0, 3)),
	).toEqual(['7 a', '7 b', '7 d']);
	expect(seen.slice(0, 2)).toEqual(['7 a 1', '8 c 2']);
});
