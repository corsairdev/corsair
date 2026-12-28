import { send } from './client';
import type { routes } from './endpoints/routes';
import { formidableformsEndpointInputSchemas as inputs } from './index';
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

/** Everything the site was asked, in order: an ability it ran, or a path it looked up. */
let ran: [string, Input][] = [];
/** A site that answers per ability or path; one without an answer does not exist there. */
function site(answers: Record<string, Answer>) {
	ran = [];
	mock.mockReset().mockImplementation(async (url, init) => {
		const { pathname, searchParams } = new URL(String(url));
		const name = pathname
			.replace('/wp-json/wp-abilities/v1/', '')
			.replace(/^abilities\/formidable-forms\/(.+)\/run$/, '$1');
		const input = init?.body
			? JSON.parse(String(init.body)).input
			: Object.fromEntries(searchParams);
		ran.push([name, input]);
		const answer = answers[name] ?? refusal(404, 'rest_ability_not_found');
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
const DONE = { id: 7 };

it.each([
	['https://bakery.example.org/', ORIGIN],
	['bakery.example.org', ORIGIN],
	['https://bakery.example.org/wp-admin/admin.php?page=formidable', ORIGIN],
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

it('says what the site is missing', async () => {
	const status = 'get-ai-status';
	const category = 'categories/formidable-forms';
	const off =
		'Turn on "Enable AI access" in WordPress under Formidable > Global Settings > MCP';
	const denied = () => refusal(401, 'rest_ability_cannot_execute');
	for (const [id, args, answers, words] of [
		[
			'forms.list',
			{},
			{ [status]: { enabled: false } },
			`AI access is switched off on the site. ${off}`,
		],
		['forms.list', {}, {}, 'needs Formidable Forms 7.0 or later'],
		[
			'forms.list',
			{},
			{ [status]: { enabled: true } },
			'needs a newer version of Formidable Forms',
		],
		[
			'site.getAiAccess',
			{},
			{ [category]: { slug: 'formidable-forms' } },
			'needs Formidable Forms 7.1 or later',
		],
		[
			'entries.markSpam',
			{ id: 5 },
			{ [category]: { slug: 'formidable-forms' } },
			'needs Formidable Forms 7.1 or later',
		],
		[
			'stats.get',
			{ type: 'total', field_ids: [12] },
			{ [status]: { enabled: true } },
			'needs Formidable Forms Pro, with a license',
		],
		[
			'applications.create',
			{ name: 'x' },
			{ [category]: {} },
			'needs Formidable Forms Pro, with a license',
		],
		[
			'views.update',
			{ id: 4, limit: 5 },
			{ [status]: { enabled: true } },
			'needs the Formidable Views add-on, 5.13 or later',
		],
		// A wrong password has to look like one, whatever else is missing.
		[
			'forms.list',
			{},
			{ [status]: denied },
			'failed (401 rest_ability_cannot_execute): WordPress did not accept the credentials',
		],
		[
			'forms.list',
			{},
			{ [category]: () => refusal(401, 'rest_forbidden') },
			'failed (401 rest_forbidden): WordPress did not accept the credentials',
		],
		[
			'forms.trash',
			{ id: 7 },
			{ [status]: () => refusal(403, 'rest_ability_cannot_execute') },
			'the WordPress user may not do this',
		],
	] as [Id, object, Record<string, Answer>, string][]) {
		site(answers);
		const message = await fails(id, args);
		expect(message).toContain(words);
		// Nothing was changed, so there is nothing to check.
		expect(message).not.toContain('Check the outcome');
		expect(message).not.toContain('private');
	}
});

it('explains what the site refused, without its words', async () => {
	const change = { id: 7, name: 'Rolls' };
	const same =
		'Formidable also says this when everything was like that already';
	for (const [id, args, ability, reply, words] of [
		[
			'forms.get',
			{ id: 7 },
			'get-form',
			refusal(404, 'frm_form_not_found'),
			'no form with this id or key',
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
			refusal(403, 'rest_ability_cannot_execute'),
			'Global Settings > Permissions',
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
			'must not be set to Plain',
		],
		[
			'forms.list',
			{},
			'list-forms',
			refusal(400, 'constructor'),
			'the request was not accepted',
		],
		[
			'forms.create',
			{ name: 'x' },
			'create-form',
			refusal(400, 'frm_field_missing_form_select'),
			'The form is there already',
		],
		[
			'fields.create',
			{ form_id: 7, type: 'divider' },
			'create-field',
			refusal(400, 'frm_field_missing_form_select'),
			'needs a form of its own',
		],
		[
			'payments.refund',
			{ id: 7 },
			'refund-payment',
			refusal(500, 'frm_payment_refund_failed'),
			'did not confirm the refund. Look at the payment there. Check the outcome before retrying',
		],
		[
			'subscriptions.cancel',
			{ id: 7 },
			'cancel-subscription',
			refusal(500, 'frm_subscription_cancel_failed'),
			'Check the outcome before retrying',
		],
		[
			'forms.update',
			change,
			'update-form',
			refusal(500, 'frm_form_update_failed'),
			same,
		],
		[
			'forms.update',
			change,
			'update-form',
			new Response('busy', { status: 503 }),
			'Check the outcome before retrying',
		],
		[
			'forms.update',
			change,
			'update-form',
			new Response('<html>'),
			'Check the outcome before retrying',
		],
	] as const) {
		site({ [ability]: reply });
		const message = await fails(id, args);
		expect(message).toContain(words);
		expect(message).not.toContain('private');
		expect(names()).toEqual([ability]);
	}
});

it('asks for lists the way WordPress takes them', async () => {
	site({ 'list-forms': {}, 'list-entries': {} });
	await call('forms.list', { search: undefined });
	expect(last()).toEqual(['list-forms', { 'input[]': '' }]);
	await call('entries.list', { form_id: 'bread', page_size: 5 });
	expect(last()).toEqual([
		'list-entries',
		{ 'input[form_id]': 'bread', 'input[page_size]': '5' },
	]);
	for (const [status, is_draft] of [
		['submitted', '0'],
		['draft', '1'],
		['spam', '4'],
	]) {
		await call('entries.list', { status });
		expect(last()[1]).toEqual({ 'input[is_draft]': is_draft });
	}
});

it('gives lists in the order that was asked for', async () => {
	const row = (id: number, created_at: string, amount = 1, more = {}) => ({
		id,
		created_at,
		amount,
		...more,
	});
	const rows = {
		3: row(3, '2026-12-03', 5),
		1: row(1, '2026-12-05', 12.5),
		2: row(2, '2026-12-05', 7),
	};
	const ids = async (id: Id, args: object = {}) =>
		Object.values(
			Object(await call(id, args)) as Record<string, { id: number }[]>,
		)[0]!.map((one) => one.id);
	site({
		'list-payments': rows,
		'list-fields': {
			a: row(4, '', 0, { field_order: 10 }),
			b: row(9, '', 0, { field_order: 9 }),
			c: row(5, '', 0, { field_order: 9 }),
		},
		'list-styles': {
			1: row(1, '', 0, { name: 'Wide' }),
			2: row(2, '', 0, { name: 'Bakery' }),
		},
	});
	expect(await ids('payments.list')).toEqual([2, 1, 3]);
	expect(await ids('payments.list', { order: 'asc' })).toEqual([3, 1, 2]);
	expect(await ids('payments.list', { order_by: 'amount' })).toEqual([1, 2, 3]);
	expect(await ids('payments.list', { order_by: 'id', order: 'asc' })).toEqual([
		1, 2, 3,
	]);
	expect(await ids('fields.list', { form_id: 7 })).toEqual([5, 9, 4]);
	expect(await ids('styles.list')).toEqual([2, 1]);
	// A site can send its numbers as text.
	const text = (id: string, more: object) => ({
		id,
		created_at: '2026-12-05',
		...more,
	});
	site({
		'list-payments': {
			2: text('2', { amount: '3.00' }),
			9: text('9', { amount: '12.50' }),
			10: text('10', { amount: '12.50' }),
		},
		'list-fields': {
			a: text('4', { field_order: '10' }),
			b: text('10', { field_order: '9' }),
			c: text('9', { field_order: '9' }),
		},
	});
	expect(await ids('payments.list', { order_by: 'amount' })).toEqual([
		'10',
		'9',
		'2',
	]);
	expect(await ids('payments.list', { order: 'asc' })).toEqual([
		'2',
		'9',
		'10',
	]);
	expect(await ids('payments.list', { order_by: 'id', order: 'asc' })).toEqual([
		'2',
		'9',
		'10',
	]);
	expect(await ids('fields.list', { form_id: 7 })).toEqual(['9', '10', '4']);
	// This one comes as a list, in the order of the site.
	site({ 'list-views': [{ id: 9 }, { id: 2 }] });
	expect(await ids('views.list')).toEqual([9, 2]);
});

it('takes a form whose key looks like a failure', async () => {
	site({
		'list-forms': { error: { id: 7, form_key: 'error' }, errors: { id: 8 } },
	});
	await expect(call('forms.list', { order: 'asc' })).resolves.toEqual({
		forms: [{ id: 7, form_key: 'error' }, { id: 8 }],
	});
	for (const reply of ['Failed', 0, false]) {
		site({ 'list-forms': () => Response.json(reply) });
		await expect(call('forms.list', {})).resolves.not.toHaveProperty('forms');
	}
});

it('searches in entries only where the site can', async () => {
	const look = 'abilities/formidable-forms/list-entries';
	const search = { form_id: 7, search: 'rye' };
	site({
		[look]: { input_schema: { properties: { form_id: {} } } },
		'list-entries': {},
	});
	expect(await fails('entries.list', search)).toContain(
		'needs Formidable Forms Pro to search',
	);
	expect(ran).toEqual([[look, { _fields: 'input_schema' }]]);
	site({
		[look]: { input_schema: { properties: { form_id: {}, search: {} } } },
		'list-entries': {},
	});
	await expect(call('entries.list', search)).resolves.toEqual({ entries: [] });
	expect(last()).toEqual([
		'list-entries',
		{ 'input[form_id]': '7', 'input[search]': 'rye' },
	]);
	// Without access the reason is the switch, not the search.
	site({ 'get-ai-status': { enabled: false } });
	expect(await fails('entries.list', search)).toContain(
		'AI access is switched off',
	);
});

it('puts what was given where Formidable looks for it', async () => {
	site({
		'create-form': DONE,
		'create-field': DONE,
		'get-form': { renderedHtml: '' },
		'get-stats': {},
		'create-view': DONE,
	});
	await call('forms.create', {
		name: 'x',
		logged_in: false,
		options: { custom_style: 1, ajax_submit: false },
		fields: [
			{ type: 'text', placeholder: 'a', field_options: { max: 5 } },
			{ type: 'text' },
		],
	});
	expect(last()[1]).toEqual({
		name: 'x',
		logged_in: false,
		options: { on_submit_migrated: 1, custom_style: 1, ajax_submit: 0 },
		fields: [
			{ type: 'text', field_options: { max: 5, placeholder: 'a' } },
			{ type: 'text' },
		],
	});
	await call('fields.create', { form_id: 7, type: 'text', placeholder: '' });
	expect(last()[1]).toEqual({
		form_id: 7,
		type: 'text',
		field_options: { placeholder: '' },
	});
	// Formidable would move this text into a confirmation later. The mark would keep it from that.
	await call('forms.create', { name: 'x', options: { success_msg: 'Thanks' } });
	expect(last()[1]).toEqual({ name: 'x', options: { success_msg: 'Thanks' } });
	await call('forms.getHtml', { id: 7 });
	expect(last()).toEqual([
		'get-form',
		{ 'input[id]': '7', 'input[return]': 'html' },
	]);
	await call('stats.get', { type: 'total', field_ids: [12, 'many'] });
	expect(last()[1]).toEqual({
		'input[type]': 'total',
		'input[field_id]': '12,many',
	});
	// A new view never opens entries to visitors.
	await call('views.create', { form_id: 7 });
	expect(last()[1]).toEqual({ form_id: 7, status: 'private' });
});

it('packs the settings of an action and leaves the others alone', async () => {
	site({
		'create-form-action': DONE,
		'get-form-action': {
			...DONE,
			post_title: 'Copy',
			post_content: { email_to: '[mail]' },
		},
		'update-form-action': DONE,
	});
	await call('formActions.create', {
		form_id: 7,
		type: 'email',
		post_status: 'draft',
		email_to: 'a@example.org',
		plain_text: false,
		event: ['create'],
		other_settings: { email_style: 'x' },
	});
	expect(last()[1]).toEqual({
		form_id: 7,
		type: 'email',
		post_status: 'draft',
		post_content: {
			email_style: 'x',
			email_to: 'a@example.org',
			plain_text: 0,
			event: ['create'],
		},
	});
	await call('formActions.update', { id: 4, post_status: 'publish' });
	expect(last()[1]).toEqual({ id: 4, post_status: 'publish' });
});

it('keeps the logins and addresses of add-ons to itself', async () => {
	const action = (type: string, post_content: object) => ({
		id: 4,
		type,
		post_content,
	});
	const hidden = 'https://hooks.example.org/(hidden)';
	for (const [url, shown] of [
		['https://hooks.example.org/secret/abc?key=1', hidden],
		['https://hooks.example.org/secret/..', hidden],
		['https://robin:secret@hooks.example.org/', hidden],
		['https://hooks.example.org', hidden],
		['secret [12]', '(hidden)'],
		['', ''],
	]) {
		const row = action('api', {
			url,
			api_key: 'secret',
			basic_auth: 'secret',
			token: 'secret',
			headers: 'secret',
			method: 'POST',
			data: [{ key: 'Authorization', value: 'secret' }],
			conditions: { any_all: 'any' },
		});
		site({
			'get-form-action': row,
			'list-form-actions': { 4: row },
			'update-form-action': row,
		});
		const open = action('api', {
			url: shown,
			method: 'POST',
			data: '(hidden)',
			conditions: { any_all: 'any' },
		});
		await expect(call('formActions.get', { id: 4 })).resolves.toEqual(open);
		await expect(call('formActions.list', { form_id: 7 })).resolves.toEqual({
			form_actions: [open],
		});
		await expect(
			call('formActions.update', { id: 4, post_status: 'draft' }),
		).resolves.toEqual(open);
	}
	for (const [name, value, shown] of [
		['webhook', 'https://hooks.example.org/T0/B0/secret', hidden],
		['endpoint', 'hooks.example.org/secret', '(hidden)'],
		['callback', 'https://hooks.example.org/secret', hidden],
		[
			'note',
			'Send to https://robin:secret@hooks.example.org/a?b=secret now',
			`Send to ${hidden} now`,
		],
		['list_id', '42', '42'],
		...[
			'apikey',
			'apiKey',
			'clientSecret',
			'accessToken',
			'access_key_id',
			'mc_api_key2',
		].map((name) => [name, 'secret', undefined]),
	] as [string, string, string | undefined][]) {
		site({ 'get-form-action': action('api', { [name]: value }) });
		await expect(call('formActions.get', { id: 4 })).resolves.toEqual(
			action('api', shown === undefined ? {} : { [name]: shown }),
		);
	}
	// What was hidden is never saved back over the real address.
	site({ 'update-form-action': DONE });
	expect(
		await fails('formActions.update', {
			id: 4,
			other_settings: { url: hidden },
		}),
	).toContain('Leave that setting out to keep it');
	expect(ran).toEqual([]);
	// Where visitors go is no secret.
	const thanks = action('on_submit', {
		success_url: 'https://bakery.example.org/thanks',
	});
	site({ 'get-form-action': thanks });
	await expect(call('formActions.get', { id: 4 })).resolves.toEqual(thanks);
});

it('changes a style only by settings it has', async () => {
	site({
		'get-style': { id: 48, post_content: { submit_bg_color: 'fff' } },
		'update-style': { id: 48 },
	});
	expect(
		await fails('styles.update', {
			id: 48,
			post_content: { submit_bg_color: '000', button: '1' },
		}),
	).toContain('does not have one of these settings');
	expect(names()).toEqual(['get-style']);
	await call('styles.update', {
		id: 48,
		post_content: { submit_bg_color: '000' },
	});
	expect(last()).toEqual([
		'update-style',
		{ id: 48, post_content: { submit_bg_color: '000' } },
	]);
	site({
		'get-style': refusal(404, 'frm_style_invalid_id'),
		'update-style': { id: 48 },
	});
	expect(await fails('styles.update', { id: 9, name: 'x' })).toContain(
		'no style with this id',
	);
	expect(names()).toEqual(['get-style']);
});

it('keeps a draft a draft and trash in the trash', async () => {
	for (const status of ['draft', 'trash', 'published']) {
		site({
			'get-form': { id: 7, status, options: { submit_value: 'Send' } },
			'update-form': DONE,
		});
		await call('forms.update', {
			id: 7,
			options: { submit_value: 'Go', show_title: false },
		});
		expect(last()).toEqual([
			'update-form',
			{ id: 7, status, options: { submit_value: 'Go', show_title: 0 } },
		]);
	}
	await call('forms.update', {
		id: 7,
		status: 'draft',
		options: { submit_value: 'Go' },
	});
	expect(last()[1]).toEqual({
		id: 7,
		status: 'draft',
		options: { submit_value: 'Go' },
	});
	await call('forms.update', { id: 7, name: 'Rolls' });
	expect(names().slice(-2)).toEqual(['update-form', 'update-form']);
	// The daily clean-up goes by this time, and deletes a form without it at once.
	await call('forms.trash', { id: 7 });
	const [, { options, ...rest }] = last();
	expect(rest).toEqual({ id: 7, status: 'trash' });
	expect(Math.abs(options.trash_time - Date.now() / 1000)).toBeLessThan(5);
});

it('adds a first confirmation only where that publishes nothing', async () => {
	const thanks = { form_id: 7, type: 'on_submit', success_msg: 'Thanks' };
	for (const [form, ok] of [
		[{ status: 'published', options: {} }, true],
		[{ status: 'draft', options: { on_submit_migrated: 1 } }, true],
		[{ status: 'draft', options: { on_submit_migrated: '0' } }, false],
		[{ status: 'trash', options: {} }, false],
		[{ status: 'published', options: { form_class: 'a\\b' } }, false],
	] as const) {
		site({ 'get-form': form, 'create-form-action': DONE });
		expect(await status('formActions.create', thanks)).toBe(
			ok ? 'no failure' : 400,
		);
		expect(names()).toEqual(
			ok ? ['get-form', 'create-form-action'] : ['get-form'],
		);
	}
});

it('keeps the backslashes of what it changes and of the rest', async () => {
	const css = '.a:before{content:"\\201C"}';
	const twice = '.a:before{content:"\\\\201C"}';
	const kept = { deep: [css, { css }], plain: 'x' };
	const sent = { deep: [twice, { css: twice }] };
	site({
		'get-form': {
			status: 'draft',
			options: { before_html: css, form_class: 'x', ...kept },
		},
		'list-fields': {
			loaf: {
				id: 12,
				field_key: 'loaf',
				field_options: { custom_html: css, ...kept },
			},
		},
		'get-form-action': {
			post_title: css,
			post_content: { email_message: css, ...kept },
		},
		'get-style': {
			name: css,
			post_content: { custom_css: css, submit_bg_color: 'fff' },
		},
		'create-form': DONE,
		'update-form': DONE,
		'create-field': DONE,
		'update-field': DONE,
		'create-form-action': DONE,
		'update-form-action': DONE,
		'update-style': DONE,
	});
	for (const [id, args, input] of [
		[
			'forms.create',
			{
				name: css,
				options: { show_form: true },
				fields: [{ type: 'text', name: css }],
			},
			{
				name: twice,
				options: { show_form: 1 },
				fields: [{ type: 'text', name: twice }],
			},
		],
		[
			'forms.update',
			{ id: 7, options: { success_msg: css } },
			{
				id: 7,
				status: 'draft',
				options: { before_html: twice, ...sent, success_msg: twice },
			},
		],
		[
			'fields.create',
			{ form_id: 7, type: 'text', placeholder: css },
			{ form_id: 7, type: 'text', field_options: { placeholder: twice } },
		],
		[
			'fields.update',
			{ form_id: 7, id: 'loaf', name: 'Bread' },
			{
				id: 'loaf',
				name: 'Bread',
				field_options: { custom_html: twice, ...sent },
			},
		],
		[
			'formActions.create',
			{ form_id: 7, type: 'email', email_message: css },
			{ form_id: 7, type: 'email', post_content: { email_message: twice } },
		],
		[
			'formActions.update',
			{ id: 4, post_status: 'draft' },
			{
				id: 4,
				post_status: 'draft',
				post_title: twice,
				post_content: { email_message: twice, ...sent },
			},
		],
		[
			'formActions.update',
			{ id: 4, post_title: 'Mail', email_message: 'x' },
			{
				id: 4,
				post_title: 'Mail',
				post_content: { email_message: 'x', ...sent },
			},
		],
		[
			'styles.update',
			{ id: 48, post_content: { submit_bg_color: '000' } },
			{
				id: 48,
				name: twice,
				post_content: { custom_css: twice, submit_bg_color: '000' },
			},
		],
	] as [Id, object, Input][]) {
		await call(id, args);
		expect(last()[1]).toEqual(input);
	}
});

it('changes choices only where nothing else hangs on them', async () => {
	const rye = { label: 'Rye', value: 'Rye' };
	const own = [{ label: 'Rye bread', value: 'rye' }];
	const change = (more: object) => ({ form_id: 7, id: 12, ...more });
	for (const [options, ok] of [
		[[{ ...rye, image: 0, limit: '' }, 'Wheat'], true],
		[[{ ...rye, image: 77 }], false],
		[[{ ...rye, limit: '3' }], false],
		[{ 0: rye, other_1: 'Other' }, false],
	] as const) {
		site({
			'list-fields': {
				loaf: { id: 12, field_key: 'loaf', options, field_options: {} },
			},
			'update-field': DONE,
		});
		expect(await status('fields.update', change({ options: [rye] }))).toBe(
			ok ? 'no failure' : 400,
		);
		if (ok) expect(last()[1]).toEqual({ id: 12, options: [rye] });
		else expect(names()).toEqual(['list-fields']);
		// Everything else can change.
		await call('fields.update', change({ name: 'Bread' }));
		expect(last()[1]).toEqual({ id: 12, name: 'Bread' });
	}
	site({
		'list-fields': { loaf: { id: 12, field_key: 'loaf', options: [] } },
		'update-field': DONE,
	});
	// Without this switch, entries hold the label.
	await call('fields.update', change({ options: own }));
	expect(last()[1]).toEqual({
		id: 12,
		options: own,
		field_options: { separate_value: 1 },
	});
	await call(
		'fields.update',
		change({ options: own, field_options: { separate_value: false } }),
	);
	expect(last()[1]).toEqual({
		id: 12,
		options: own,
		field_options: { separate_value: false },
	});
	expect(
		await fails('fields.update', { form_id: 7, id: 13, name: 'x' }),
	).toContain('no field with this id or key');
	expect(last()[0]).toBe('list-fields');
});

it('changes the filters of a view only when they stand alone', async () => {
	const options = { where: ['12'], where_is: ['='], where_val: ['x'] };
	for (const [old, ok] of [
		[{}, true],
		[{ where_or: ['0', ''], where_group: { 0: 0 } }, true],
		[{ where_or: ['1'] }, false],
		[{ where_group: { 0: '2' } }, false],
		[{ where_group_or: [1] }, false],
	] as const) {
		site({ 'get-view': { id: 4, options: old }, 'update-view': DONE });
		expect(await status('views.update', { id: 4, options })).toBe(
			ok ? 'no failure' : 400,
		);
		expect(last()[0]).toBe(ok ? 'update-view' : 'get-view');
		await call('views.update', { id: 4, options: { page_size: 5 } });
		// Without rules there is nothing to look up.
		expect(names().filter((name) => name === 'get-view')).toHaveLength(1);
		expect(last()).toEqual([
			'update-view',
			{ id: 4, options: { page_size: 5 } },
		]);
	}
});

it('gives an error a status only when nothing ran', async () => {
	const style = [
		'styles.update',
		{ id: 48, post_content: { button: '1' } },
	] as const;
	for (const [reply, code, words] of [
		[{ id: 48, post_content: {} }, 400, 'does not have one of these settings'],
		[() => new Response('busy', { status: 503 }), 400, 'Nothing was changed.'],
		[
			() => refusal(401, 'rest_forbidden'),
			401,
			'did not accept the credentials',
		],
	] as const) {
		site({ 'get-style': reply, 'update-style': { id: 48 } });
		expect(await status(...style)).toBe(code);
		expect(await fails(...style)).toContain(words);
		expect(names()).not.toContain('update-style');
	}
	// This form is there, without the field that was refused.
	site({ 'create-form': () => refusal(400, 'frm_field_missing_form_select') });
	expect(await status('forms.create', { name: 'x' })).toBe('none');
	site({ 'create-form': () => refusal(400, 'ability_invalid_input') });
	expect(await status('forms.create', { name: 'x' })).toBe(400);
	// Formidable or what it needs is missing, and nobody can say what.
	site({ 'get-ai-status': () => new Response('busy', { status: 503 }) });
	expect(await status('forms.trash', { id: 7 })).toBe(404);
});

it('gives the preview address of a form as one that opens', async () => {
	site({
		'get-form': {
			id: 7,
			link: `${ORIGIN}/?action=preview&#038;form=a&amp;b=1`,
		},
	});
	await expect(call('forms.get', { id: 7 })).resolves.toEqual({
		id: 7,
		link: `${ORIGIN}/?action=preview&form=a&b=1`,
	});
});

it('refuses what Formidable would take and get wrong', () => {
	const refused: [Id, object][] = [
		['forms.update', { id: 7 }],
		['fields.update', { form_id: 7, id: 7 }],
		['fields.update', { id: 7, name: 'x' }],
		['formActions.update', { id: 7 }],
		['styles.update', { id: 7 }],
		['styles.update', { id: 7, post_content: {} }],
		['views.update', { id: 7 }],
		['payments.refund', { id: '12abc' }],
		['payments.refund', { id: 0 }],
		['fields.create', { form_id: 7, type: 'radio' }],
		[
			'forms.create',
			{ name: 'x', fields: [{ type: 'text' }, { type: 'select' }] },
		],
		['entries.list', { start_date: '2026-02-30' }],
		['entries.list', { start_date: '2026-12-02', end_date: '2026-12-01' }],
		['entries.list', { search: 'rye' }],
		['payments.list', { order_by: 'updated_at' }],
		['formActions.create', { form_id: 7, type: 'email', success_msg: 'x' }],
		[
			'formActions.create',
			{
				form_id: 7,
				type: 'on_submit',
				success_msg: 'x',
				email_to: 'a@example.org',
			},
		],
		['formActions.create', { form_id: 7, type: 'on_submit' }],
		[
			'formActions.create',
			{
				form_id: 7,
				type: 'on_submit',
				success_action: 'redirect',
				success_msg: 'x',
			},
		],
		['views.create', { form_id: 7, table_options: [12] }],
		['views.update', { id: 7, options: { where: ['12'], where_is: ['='] } }],
		[
			'views.update',
			{ id: 7, options: { where: ['12'], where_is: ['='], where_val: [''] } },
		],
		[
			'views.update',
			{ id: 7, options: { order_by: ['12', 'id'], order: ['ASC'] } },
		],
		[
			'views.update',
			{ id: 7, options: { order_by: ['loaf'], order: ['ASC'] } },
		],
	];
	expect(
		refused.filter(([id, args]) => inputs[id].safeParse(args).success),
	).toEqual([]);
	const taken: [Id, object][] = [
		['payments.refund', { id: '12' }],
		[
			'formActions.create',
			{
				form_id: 'bread',
				type: 'on_submit',
				success_action: 'page',
				success_page_id: 3,
			},
		],
		[
			'views.update',
			{
				id: 7,
				options: {
					where: ['12'],
					where_is: ['='],
					where_val: ['x'],
					order_by: ['id'],
					order: ['ASC_numeric'],
				},
			},
		],
	];
	expect(
		taken.filter(([id, args]) => !inputs[id].safeParse(args).success),
	).toEqual([]);
});

it('sends the changes of one kind one after another', async () => {
	let open = 0;
	const most: Record<string, number> = {};
	const slow = (name: string, reply: () => object) => async () => {
		most[name] = Math.max(most[name] ?? 0, ++open);
		await new Promise((done) => setTimeout(done, 5));
		open--;
		return reply();
	};
	site({
		'create-field': slow('change', () =>
			ran.length === 2 ? refusal(400, 'frm_field_no_type') : DONE,
		),
		'get-form': slow('read', () => DONE),
	});
	const add = () => call('fields.create', { form_id: 7, type: 'text' });
	const all = await Promise.allSettled([add(), add(), add()]);
	expect(all.map(({ status }) => status)).toEqual([
		'fulfilled',
		'rejected',
		'fulfilled',
	]);
	await Promise.all([1, 2, 3].map((id) => call('forms.get', { id })));
	expect(most).toEqual({ change: 1, read: 3 });
});

it('does not publish a form that goes to the trash at the same time', async () => {
	// What Formidable does: a first confirmation also saves the form, as published.
	let form = { id: 7, status: 'published', options: {} };
	const wait = () => new Promise((done) => setTimeout(done, 5));
	site({
		'get-form': async () => {
			const now = { ...form };
			await wait();
			return now;
		},
		'update-form': async ({ status }) => {
			await wait();
			form = { ...form, status };
			return DONE;
		},
		'create-form-action': async () => {
			await wait();
			form = { ...form, status: 'published' };
			return DONE;
		},
		'create-field': DONE,
	});
	const thanks = { form_id: 7, type: 'on_submit', success_msg: 'Thanks' };
	await Promise.all([
		call('formActions.create', thanks),
		call('forms.trash', { id: 7 }),
	]);
	expect(form.status).toBe('trash');
	form = { ...form, status: 'published' };
	const [trash, action, field] = await Promise.all([
		call('forms.trash', { id: 7 }),
		status('formActions.create', thanks),
		call('fields.create', { form_id: 7, type: 'text' }),
	]);
	expect([Boolean(trash), action, Boolean(field)]).toEqual([true, 400, true]);
	expect(form.status).toBe('trash');
	expect(names().slice(-4)).toEqual([
		'get-form',
		'update-form',
		'get-form',
		'create-field',
	]);
});

it('does not repeat an unknown type of action', () => {
	const given = inputs['formActions.create'].safeParse({
		form_id: 7,
		type: 'kim@example.org',
		email_to: 'a@example.org',
	});
	expect(given.error?.issues[0]?.message).toBe(
		'This type of action does not have this',
	);
});
