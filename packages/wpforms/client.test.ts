import { send } from './client';
import type { routes } from './endpoints/routes';
import { wpformsEndpointInputSchemas as inputs } from './index';
import { siteRoot } from './site';

const ORIGIN = 'https://bakery.example.org';
const RUN = `${ORIGIN}/wp-json/wp-abilities/v1/abilities/wpforms`;
const options = JSON.stringify({
	siteUrl: `${ORIGIN}/wp-admin/`,
	username: 'robin',
	key: 'fixt ure',
});
type Id = keyof typeof routes;
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => mock.mockRestore());
// Each test gives its own arguments and reply.
const fails = (id: Id, args: object, reply: Response) => {
	mock.mockResolvedValueOnce(reply);
	return send(options, id, { ...args }).then(
		() => 'no failure',
		(error: Error) => error.message,
	);
};
const refusal = (status: number, code?: string) =>
	Response.json(
		{ code, message: 'private words', data: { status } },
		{ status },
	);

it.each([
	['https://bakery.example.org/', ORIGIN],
	['bakery.example.org', ORIGIN],
	[
		'https://bakery.example.org/wp-admin/admin.php?page=wpforms-overview',
		ORIGIN,
	],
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

it('puts what a read asks for under input, and an empty input when it asks for nothing', async () => {
	mock.mockResolvedValueOnce(Response.json({ entries: [] }));
	await send(options, 'entries.search', {
		form_id: '5',
		search: 'a&b=c',
		include_fields: false,
	});
	mock.mockResolvedValueOnce(Response.json({ forms: [] }));
	await send(options, 'forms.list', {});
	const [search, list] = mock.mock.calls.map(([url]) => new URL(String(url)));
	expect([...search!.searchParams]).toEqual([
		['input[form_id]', '5'],
		['input[search]', 'a&b=c'],
		['input[include_fields]', 'false'],
	]);
	expect(String(list)).toBe(`${RUN}/list-forms/run?input%5B%5D=`);
});

it('explains what the site refused, without its words', async () => {
	const form = { form_id: 7 };
	const change = { ...form, field_id: 2, label: 'Bread' };
	for (const [id, args, reply, words] of [
		[
			'fields.update',
			change,
			refusal(403, 'wpforms_writes_disabled'),
			'Enable MCP Write Access',
		],
		[
			'fields.update',
			change,
			refusal(404, 'wpforms_field_not_found'),
			'no field with this id',
		],
		[
			'fields.update',
			change,
			refusal(404, 'rest_ability_not_found'),
			'WPForms 1.10.2',
		],
		[
			'forms.get',
			form,
			refusal(404, 'wpforms_form_not_found'),
			'no form with this id',
		],
		['forms.get', form, refusal(404, 'rest_no_route'), 'WordPress 6.9'],
		[
			'forms.get',
			form,
			refusal(404, 'rest_ability_not_found'),
			'WPForms 1.9.9',
		],
		[
			'entries.list',
			form,
			refusal(404, 'rest_ability_not_found'),
			'WPForms Pro',
		],
		[
			'fields.add',
			{ ...form, type: 'phone' },
			refusal(422, 'wpforms_field_type_unavailable'),
			'fields.listTypes',
		],
		[
			'forms.list',
			{},
			refusal(401, 'wpforms_forbidden'),
			'application password',
		],
		[
			'forms.list',
			{},
			refusal(403, 'wpforms_forbidden'),
			'WordPress user may not',
		],
		[
			'forms.list',
			{},
			new Response('<html>', { status: 404 }),
			'no WordPress at this address',
		],
		[
			'forms.list',
			{},
			new Response(null, {
				status: 301,
				headers: { Location: 'https://other.example' },
			}),
			'must not be set to Plain',
		],
		[
			'forms.list',
			{},
			refusal(400, 'constructor'),
			'the request was not accepted',
		],
	] as const) {
		const message = await fails(id, args, reply);
		expect(message).toContain(words);
		expect(message).not.toContain('private');
	}
	expect(
		mock.mock.calls.every(([url]) => new URL(String(url)).origin === ORIGIN),
	).toBe(true);
});

it('says so when a change left the field as it was', async () => {
	const same = {
		form_id: 7,
		field_id: 2,
		updated: [],
		ignored: ['placeholder'],
	};
	expect(
		await fails(
			'fields.update',
			{ form_id: 7, field_id: 2, placeholder: 'Rye' },
			Response.json(same),
		),
	).toBe(
		'WPForms fields.update: nothing was changed, because this type of field does not have placeholder.',
	);
	const part = { ...same, updated: ['label'] };
	mock.mockResolvedValueOnce(Response.json(part));
	await expect(
		send(options, 'fields.update', {
			form_id: 7,
			field_id: 2,
			label: 'Bread',
			placeholder: 'Rye',
		}),
	).resolves.toEqual(part);
});

it('refuses a property that WPForms would drop without a word', () => {
	const add = (field: object) =>
		inputs['fields.add'].safeParse({ form_id: 7, ...field });
	const create = (...fields: object[]) =>
		inputs['forms.create'].safeParse({ title: 'Bread', fields });
	expect(
		add({ type: 'select', placeholder: 'Rye' }).error?.issues,
	).toMatchObject([
		{ path: ['placeholder'], message: 'A select field does not have this' },
	]);
	expect(
		create({ type: 'text' }, { type: 'name', choices: [{ label: 'Rye' }] })
			.error?.issues,
	).toMatchObject([
		{
			path: ['fields', 1, 'choices'],
			message: 'A name field does not have this',
		},
	]);
	for (const field of [
		{ type: 'text', placeholder: 'Rye', size: 'large' },
		{ type: 'radio', choices: [{ label: 'Rye' }], input_columns: '' },
		{ type: 'file-upload', extensions: 'pdf', style: 'modern' },
		// Types of add-ons are not known here, also when they are called like something every object has.
		{ type: 'rating', placeholder: 'Rye' },
		{ type: 'constructor', placeholder: 'Rye' },
	]) {
		expect(add(field).success).toBe(true);
		expect(create(field).success).toBe(true);
	}
	// Files in the media library are open to anyone with their address, so a new form does not get this quietly.
	expect(create({ type: 'file-upload', media_library: true }).success).toBe(
		false,
	);
});

it('refuses a change without a value and half a search', () => {
	for (const [id, args] of [
		['fields.update', { form_id: 7, field_id: 2 }],
		['forms.updateSettings', { form_id: 7, settings: {} }],
		['entries.search', { field_id: 2 }],
		['entries.search', { field_value: 'Rye' }],
		['entries.search', { date_from: '2026-03-01', date_to: '2026-02-01' }],
		['forms.get', { form_id: 0 }],
		['forms.get', { form_id: '1e3' }],
	] as const)
		expect(inputs[id].safeParse(args).success).toBe(false);
});

it('sends the changes of one form one after another, and those of two forms at once', async () => {
	let open = 0;
	const seen: string[] = [];
	mock.mockImplementation(async (_, init) => {
		const { form_id, label } = JSON.parse(String(init?.body)).input;
		seen.push(`${form_id} ${label} ${++open}`);
		await new Promise((done) => setTimeout(done, 5));
		open--;
		if (label === 'b') throw new Error('offline');
		return Response.json({ form_id, field_id: 1 });
	});
	const add = (form_id: number | string, label: string) =>
		send(options, 'fields.add', { form_id, type: 'text', label });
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
	expect(seen).toEqual([
		'7 a 1',
		'8 c 2',
		expect.stringMatching(/^7 b [12]$/),
		'7 d 1',
	]);
});
