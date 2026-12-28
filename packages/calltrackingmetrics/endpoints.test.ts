import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import {
	calltrackingmetrics,
	calltrackingmetricsEndpointSchemas as schemas,
} from './index';

type Id = keyof typeof schemas;
// The fixtures span different operations. Each uses its own schema below.
type Sample = {
	id: Id;
	args: Record<string, unknown>;
	response: unknown;
	url: string;
	method: string;
	status: number;
	risk: string;
};
const wire: Sample[] = JSON.parse(
	readFileSync(join(__dirname, 'wire.json'), 'utf8'),
);
const examples: Sample[] = JSON.parse(
	readFileSync(join(__dirname, 'examples.json'), 'utf8'),
);
const opts = {
	key: 'fixture',
	secretKey: 'fixture-secret',
	accountId: '12345',
};
const plugin = calltrackingmetrics({ ...opts, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// Each operation has a distinct signature. Dynamic lookup is limited to the test harness.
const api = app.calltrackingmetrics.api as unknown as Record<
	string,
	Record<string, (args: object) => Promise<unknown>>
>;
function call(id: Id, args: object) {
	const [g, v] = id.split('.');
	return api[g!]![v!]!(args);
}
function intercept() {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('unexpected request'));

	return mock;
}
it('covers each registered operation once', () =>
	expect(wire.map((t) => t.id).sort()).toEqual(Object.keys(schemas).sort()));
// Some operations fix a field, such as where a transfer goes.
function sent(t: Sample) {
	const route = routes[t.id];
	return 'preset' in route
		? { ...(t.args.body as object), ...route.preset }
		: t.args.body;
}
// Text, file and status-only routes have their own tests.
const special = ['sms.send', 'geoRouters.runCommands', 'contactLists.contains'];
it.each(wire.filter((t) => !special.includes(t.id)))(
	'$id sends the documented request',
	async (t) => {
		const mock = intercept();
		mock.mockResolvedValueOnce(
			t.response === null
				? new Response(null, { status: t.status })
				: Response.json(t.response, { status: t.status }),
		);
		const result = await call(t.id, t.args);
		// The path of an address people gave is hidden in a reply.
		const hidden = JSON.stringify(t.response)
			.replaceAll(
				'https://test.example.com/hooks/',
				'https://test.example.com/***',
			)
			.replaceAll('https://example.com/hello', 'https://example.com/***');
		expect(result).toEqual(JSON.parse(hidden));
		expect(endpointMeta[t.id].riskLevel).toBe(t.risk);
		const [url, init] = mock.mock.calls.at(-1)!;
		expect(String(url)).toBe(t.url);
		expect(init).toMatchObject({ method: t.method, redirect: 'error' });
		const headers = new Headers(init?.headers);
		expect(headers.get('accept')).toBe('application/json');
		expect(headers.get('content-type')).toBe(
			t.args.body === undefined ? null : 'application/json',
		);
		expect(headers.get('authorization')).toBe(
			'Basic ' + Buffer.from('fixture:fixture-secret').toString('base64'),
		);
		expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
			sent(t),
		);
	},
);
it('parses the published request and response examples', () => {
	const failures: string[] = [];
	for (const t of examples) {
		const r = t.args
			? schemas[t.id].input.safeParse(t.args)
			: schemas[t.id].output.safeParse(t.response);
		if (!r.success)
			failures.push(
				t.id +
					' ' +
					(t.args ? 'input' : 'output') +
					' ' +
					r.error.issues.map((e) => e.path.join('.') + ' ' + e.code).join(','),
			);
	}
	expect(failures).toEqual([]);
});
const first = wire.find((t) => t.id === 'accounts.getStatus')!;
it('does not turn malformed lists into empty accounts', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json({}));
	await expect(call(first.id, {})).rejects.toThrow();
});
it('keeps the status and retry delay without echoing the error body', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{ status: 'error', reason: 'private' },
			{ status: 429, headers: { 'Retry-After': '90' } },
		),
	);
	// A rejection can be anything, so it stays unknown until the check that follows.
	const e: unknown = await call(first.id, {}).catch((err: unknown) => err);
	if (!(e instanceof ApiError)) throw new Error('Expected an ApiError');
	expect(e).toMatchObject({ status: 429, retryAfter: 90000 });
	expect(e.message).toContain('rate limit reached');
	expect(e.message).not.toContain('private');
});
it('does not replay or expose an ambiguous change', async () => {
	const mock = intercept();
	const t = wire.find((x) => x.risk !== 'read')!;
	mock.mockRejectedValueOnce(new Error('private'));
	await expect(call(t.id, t.args)).rejects.toThrow(
		/check the outcome before retrying/i,
	);
	expect(mock.mock.calls.filter(([url]) => String(url) === t.url)).toHaveLength(
		1,
	);
});
it('honors stored fields and permits per-field fallback only in confirmed default scope', async () => {
	const build = plugin.keyBuilder!;
	const keys = {
		get_api_key: async () => 'stored',
		get_secret_key: async () => null,
		get_account_id: async () => null,
	};
	const ctx = {
		tenantId: 'default',
		hasExplicitAccount: false,
		keys,
		authType: 'api_key',
	};
	expect(JSON.parse(await build(ctx as never, 'endpoint'))).toMatchObject({
		...opts,
		key: 'stored',
	});
	for (const c of [
		{ tenantId: 'default' },
		{ tenantId: 'default', hasExplicitAccount: true },
		{ tenantId: 'other', hasExplicitAccount: false },
	]) {
		await expect(build(c as never, 'endpoint')).rejects.toThrow();
	}
	for (const key of ['', '\nprivate', 'é', 'has space']) {
		await expect(
			build(
				{ ...ctx, keys: { ...keys, get_api_key: async () => key } } as never,
				'endpoint',
			),
		).rejects.toThrow();
	}
});
const reply = (...responses: Response[]) => {
	const mock = intercept();
	for (const r of responses) mock.mockResolvedValueOnce(r);
	return mock;
};
const ctm = app.calltrackingmetrics.api;
const accepts = (id: Id, args: object) =>
	schemas[id].input.safeParse(args).success;
it('uses the connected account unless another one is named', async () => {
	const mock = reply(
		Response.json({ calls: [] }),
		Response.json({ calls: [] }),
	);
	await ctm.calls.list({ direction: ['inbound', 'form'], after: 't' });
	await ctm.calls.list({ account_id: 777 });
	expect(
		mock.mock.calls.map(([url]) => decodeURIComponent(String(url))),
	).toEqual([
		'https://api.calltrackingmetrics.com/api/v1/accounts/12345/calls?direction[]=inbound&direction[]=form&after=t',
		'https://api.calltrackingmetrics.com/api/v1/accounts/777/calls',
	]);
});
it('wants the account by name before it stops, cancels or renames one', () => {
	for (const id of [
		'accounts.cancel',
		'accounts.stop',
		'accounts.pause',
		'accounts.start',
		'accounts.resume',
	] as Id[]) {
		expect([id, accepts(id, {})]).toEqual([id, false]);
		expect([id, accepts(id, { account_id: 777 })]).toEqual([id, true]);
	}
	expect(accepts('accounts.update', { body: { account: { name: 'a' } } })).toBe(
		false,
	);
});
it('treats every change that can start automations that way', () => {
	// How to switch triggers off is not documented well enough to rely on
	expect(endpointMeta['calls.update'].riskLevel).toBe('destructive');
	expect(accepts('calls.update', { call_id: 1, body: { triggers: 0 } })).toBe(
		false,
	);
	for (const id of [
		'calls.update',
		'calls.addTag',
		'calls.addComment',
		'calls.updateComment',
		'calls.markSpam',
		'calls.unmarkSpam',
	] as Id[])
		expect(endpointMeta[id].description).toMatch(/message/);
	expect(endpointMeta['callSettings.update'].description).toMatch(
		/texts every caller/,
	);
});
it('reads from the status whether a number is on a list', async () => {
	const ask = (status: number) => {
		reply(
			status === 204
				? new Response(null, { status })
				: Response.json({ error: 'x' }, { status }),
		);
		return ctm.contactLists
			.contains({ contact_list_id: 'CL1', phone_number: '+13214005002' })
			.finally(() => jest.restoreAllMocks());
	};
	expect(await ask(204)).toEqual({ contains: true });
	expect(await ask(404)).toEqual({ contains: false });
	await expect(ask(401)).rejects.toMatchObject({ status: 401 });
	await expect(ask(500)).rejects.toMatchObject({ status: 500 });
});
it('sends a text as a form, with its picture and contact fields', async () => {
	const mock = reply(Response.json({ status: 'success', id: 1 }));
	await ctm.sms.send({
		body: {
			from: 'TPN1',
			to: '+14105551212',
			msg: 'Hi',
			fields: { name: 'Jane' },
			message_media: {
				base64: 'aGk=',
				filename: 'a.png',
				contentType: 'image/png',
			},
		},
	});
	const init = mock.mock.calls[0]![1]!;
	const form = init.body as FormData;
	expect(new Headers(init.headers).get('content-type')).toBeNull();
	expect([
		form.get('from'),
		form.get('to'),
		form.get('msg'),
		form.get('fields[name]'),
	]).toEqual(['TPN1', '+14105551212', 'Hi', 'Jane']);
	expect(form.get('message_media')).toMatchObject({
		name: 'a.png',
		type: 'image/png',
		size: 2,
	});
});
it('sends geo router commands as plain text', async () => {
	const mock = reply(Response.json({ status: 'queued' }));
	await ctm.geoRouters.runCommands({
		geo_router_id: 'GEO1',
		body: 'mark +15555553232\npurge log',
	});
	const [url, init] = mock.mock.calls[0]!;
	expect([
		String(url),
		init?.method,
		init?.body,
		new Headers(init?.headers).get('content-type'),
	]).toEqual([
		'https://api.calltrackingmetrics.com/api/v1/accounts/12345/geo_routes/GEO1/batch',
		'PUT',
		'mark +15555553232\npurge log',
		'text/plain',
	]);
});
it('never returns the password or the keys in the address of a webhook', async () => {
	reply(
		Response.json({
			webhooks: [
				{
					id: 7,
					weburl: 'https://example.org/hook?token=private',
					username: 'u',
					password: 'private',
				},
			],
		}),
	);
	const said = JSON.stringify(await ctm.webhooks.list({}));
	expect(said).not.toContain('private');
	expect(said).toContain('https://example.org/***?token=***');
});
it('hides a path that is gone once the address is read', async () => {
	for (const saved of [
		'https://example.org/private/..',
		'https://example.org/private/%2e%2e/',
		'https://example.org\\private\\..',
	]) {
		reply(Response.json({ webhooks: [{ id: 7, weburl: saved }] }));
		expect(await ctm.webhooks.list({})).toMatchObject({
			webhooks: [{ weburl: 'https://example.org/***' }],
		});
	}
});
it('refuses a hidden address, so it can not replace the working one', async () => {
	reply(
		Response.json({
			id: 'NCF1',
			post_back_url: 'https://user:private@example.org/p?key=private',
		}),
	);
	const { post_back_url } = (await ctm.callSettings.get({
		call_setting_id: 'NCF1',
	})) as { post_back_url: string };
	expect(post_back_url).not.toContain('private');
	for (const bad of [
		post_back_url,
		'https://example.org/p?label=100%25&token=***',
		'https://hooks.example.org/***',
		'https://example.org/hook?token=***',
		'https://example.org/hook?token=%2A%2A%2A',
		'https://u:***@example.org/',
	]) {
		expect(
			accepts('webhooks.update', {
				webhook_id: 7,
				body: { weburl: bad, position: 'end' },
			}),
		).toBe(false);
		expect(accepts('webhooks.create', { body: { weburl: bad } })).toBe(false);
		expect(
			accepts('changeNotifications.create', {
				body: {
					change_notification: {
						name: 'a',
						delivery_type: 'webhook',
						deliver_to: bad,
						included_data: ['CustomField'],
					},
				},
			}),
		).toBe(false);
		expect(
			accepts('callSettings.update', {
				call_setting_id: 1,
				body: { post_back_url: bad },
			}),
		).toBe(false);
	}
	expect(
		accepts('webhooks.update', {
			webhook_id: 7,
			body: { weburl: 'https://example.org/hook?token=real*key' },
		}),
	).toBe(true);
});
it('reads lists the reference only shows empty, whatever they hold', () => {
	const entries = [{ id: 1, at: '2026-12-01' }, 325713, 'a'];
	for (const id of ['calls.get', 'calls.update'] as Id[])
		for (const field of [
			'transfers',
			'callbacks',
			'emails',
			'spotted',
			'tag_list',
		]) {
			const call = { id: 629, [field]: entries };
			expect([
				id,
				field,
				schemas[id].output.safeParse(
					id === 'calls.get' ? call : { status: true, call },
				).success,
			]).toEqual([id, field, true]);
		}
	expect(
		schemas['calls.list'].output.safeParse({
			calls: [{ id: 1, transfers: entries, emails: entries }],
		}).success,
	).toBe(true);
	expect(
		schemas['users.list'].output.safeParse({
			users: [{ id: 'USR1', live_calls: entries }],
		}).success,
	).toBe(true);
	expect(
		schemas['agents.getUtilization'].output.safeParse({
			excluded_users: entries,
			included_users: [1],
			events: [],
		}).success,
	).toBe(true);
});
it('takes back what a read returned where the whole list has to be sent', () => {
	expect(
		accepts('trackingScript.updateSettings', {
			body: {
				exclusion_rules: [{ id: 7, rule: 'contains' }],
				blockips: ['1.1.1.1'],
			},
		}),
	).toBe(true);
	expect(
		accepts('voiceMenus.update', {
			voice_menu_id: 1,
			body: {
				voice_menu: {
					items: [
						{
							id: 1,
							keypress: '1',
							created_at: '2026-12-01',
							voice_action_type: 'message',
						},
					],
				},
			},
		}),
	).toBe(true);
	expect(
		accepts('triggers.update', {
			trigger_id: 1,
			body: {
				automator: {
					routing_rules: [
						{ id: 1, conditions: [], actions: [{ id: 2, type: 'tag' }] },
					],
				},
			},
		}),
	).toBe(true);
});
it('sees a failure in a reply that came with 200, and leaves a failed call alone', async () => {
	reply(Response.json({ status: 'error', reason: 'private text' }));
	// A rejection can be anything, so it stays unknown until the check that follows.
	const e: unknown = await ctm.numbers
		.buy({ body: { phone_number: '+14102051558' } })
		.catch((err: unknown) => err);
	expect(e).toMatchObject({ status: 400 });
	expect(String(e)).not.toContain('private text');
	jest.restoreAllMocks();
	reply(Response.json({ id: 629, status: 'error', error: 'line busy' }));
	expect(await ctm.calls.get({ call_id: 629 })).toMatchObject({
		id: 629,
		status: 'error',
	});
});
it('keeps live routing, legal consent and card details out of plain writes', () => {
	const refused: [Id, object][] = [
		[
			'voiceMenus.create',
			{ body: { voice_menu: { name: 'a', tracking_numbers: ['TPN1'] } } },
		],
		[
			'smartRouters.create',
			{
				body: {
					conditional_router: { name: 'a' },
					virtual_phone_number_ids: ['TPN1'],
				},
			},
		],
		[
			'numbers.update',
			{ tracking_number_id: 'TPN1', body: { dial_route: 'number' } },
		],
		[
			'callSettings.create',
			{ body: { name: 'a', virtual_phone_number_ids: ['TPN1'] } },
		],
		['dialers.start', { dialer_id: 'D', body: {} }],
		[
			'dialers.start',
			{
				dialer_id: 'D',
				body: { I_Accept_Outbound_Call_and_Text_Compliance: false },
			},
		],
		['dialers.create', { body: { name: 'a', dialer_mode: 'progressive' } }],
		['calls.removeRecording', { call_id: 1, body: {} }],
		['users.create', { body: { first_name: 'a', last_name: 'b', email: 'c' } }],
		[
			'accounts.create',
			{ body: { billing_type: 'new', account: { name: 'a' } } },
		],
		[
			'numbers.setRoute',
			{
				tracking_number_id: 'T',
				body: {
					dial_route: 'number',
					numbers: ['8665552222'],
					country_codes: [],
				},
			},
		],
		[
			'formReactors.submit',
			{ unique_form_id: 'a', body: { phone_number: '1', color: 'blue' } },
		],
	];
	refused.push(
		// An empty list could mean everyone or every call
		['accessGroups.create', { body: { name: 'a', tracking_numbers: [] } }],
		['accessGroups.update', { access_group_id: 1, body: { users: [] } }],
		[
			'smartRouters.update',
			{
				conditional_router_id: 1,
				body: {
					conditional_router: {
						name: 'a',
						routing_rules: [{ conditions: [] }],
					},
				},
			},
		],
		[
			'priceSettings.update',
			{ price_setting_id: 1, body: { price_setting: { accounts: [] } } },
		],
		// Any value of test may count as a test
		['numbers.buy', { body: { phone_number: '+14102051558', test: false } }],
		['numbers.buyByAreaCode', { body: { area_code: '410', test: false } }],
		[
			'dialers.update',
			{
				dialer_id: 'D',
				body: { name: 'a', dialer_mode: 'predictive', contact_list_id: 'CL1' },
			},
		],
		// Milliseconds where seconds are meant
		[
			'agents.listEvents',
			{ start_time: 1592798400000, end_time: 1592884740000 },
		],
	);
	for (const [id, args] of refused)
		expect([id, accepts(id, args)]).toEqual([id, false]);
	expect(
		accepts('formReactors.submit', {
			unique_form_id: 'a',
			body: { phone_number: '1', custom_color: 'blue' },
		}),
	).toBe(true);
	expect(
		accepts('numbers.setRoute', {
			tracking_number_id: 'T',
			body: {
				dial_route: 'number',
				numbers: ['8665552222'],
				country_codes: ['US'],
			},
		}),
	).toBe(true);
	expect(
		accepts('dialers.update', {
			dialer_id: 'D',
			body: {
				name: 'a',
				dialer_mode: 'predictive',
				contact_list_id: 'CL1',
				I_Accept_Outbound_Call_and_Text_Compliance: true,
			},
		}),
	).toBe(true);
});
it('checks dates, phone numbers and clock times before it sends them', () => {
	for (const [start_date, good] of [
		['2026-12-31', true],
		['2026-02-30', false],
		['31/12/2026', false],
	] as const)
		expect(accepts('calls.list', { start_date })).toBe(good);
	for (const [to_number, good] of [
		['+18885551212', true],
		['8885551212', false],
	] as const)
		expect(
			accepts('calls.transferToNumber', { call_id: 1, body: { to_number } }),
		).toBe(good);
});
it('reads custom fields of any type after an update that worked', async () => {
	for (const custom_fields of [
		{ modelo: 7, vip: true, tags: ['a'], none: null },
		[],
		{ modelo: false },
	]) {
		const mock = reply(
			Response.json({ status: true, call: { id: 629, custom_fields } }),
		);
		expect(
			await ctm.calls.update({
				call_id: 629,
				body: { custom_fields: { modelo: 7 } },
			}),
		).toMatchObject({ call: { custom_fields } });
		mock.mockRestore();
	}
});

it('reports a refused key on the connection check as 401, and an empty reply as a failure', async () => {
	const check = wire.find((t) => t.id === 'accounts.getStatus')!;
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json({ authentication: 'failed' }, { status: 401 }),
	);
	await expect(call(check.id, check.args)).rejects.toMatchObject({
		status: 401,
	});
	mock.mockResolvedValueOnce(new Response('', { status: 200 }));
	await expect(call(check.id, check.args)).rejects.toThrow('unreadable');
});
it('names an unexpected field in an error, but never an address or a sentence', async () => {
	const check = wire.find((t) => t.id === 'accounts.getStatus')!;
	const said = (extra: object) =>
		call(check.id, { ...check.args, ...extra }).then(
			() => '',
			(e: Error) => e.message,
		);
	expect(await said({ pageCount: 1 })).toContain('pageCount');
	expect(await said({ 'jane@example.org': 1 })).toMatch(/^Invalid /);
	for (const key of ['jane@example.org', 'Call Jane Doe'])
		expect(await said({ [key]: 1 })).not.toContain(key);
});

it('treats an undefined field as left out, everywhere', async () => {
	for (const t of wire.filter(
		(t) =>
			t.risk !== 'read' &&
			t.args.body &&
			typeof t.args.body === 'object' &&
			!Array.isArray(t.args.body),
	)) {
		const plain = schemas[t.id].input.safeParse(t.args);
		const mock = intercept();
		mock.mockResolvedValue(new Response('', { status: 500 }));
		await call(t.id, {
			...t.args,
			nothing: undefined,
			body: { ...(t.args.body as object), nothing: undefined },
		}).catch(() => {});
		expect([t.id, plain.success, mock.mock.calls.length]).toEqual([
			t.id,
			true,
			1,
		]);
		expect(
			String(mock.mock.calls[0]![0]) + String(mock.mock.calls[0]![1]?.body),
		).not.toContain('nothing');
		mock.mockRestore();
	}
});

it('keeps a finished change apart from a failed one, whatever the reply looks like', async () => {
	const reply = async (t: Sample, body: string) => {
		const mock = intercept();

		mock.mockResolvedValueOnce(new Response(body, { status: 200 }));
		return call(t.id, t.args).finally(() => mock.mockRestore());
	};
	const writes = wire.filter((t) => t.risk !== 'read');
	// Cut off or not JSON: the change may have gone through.
	for (const t of writes)
		for (const body of ['<html>', '{"id":'])
			await expect(reply(t, body)).rejects.toThrow(
				/ accepted .+, but its reply couldn't be read\. Check the outcome before retrying/,
			);
	// Readable, but not what the reference describes.
	for (const t of writes.filter(
		(t) =>
			![
				'agents.setStatus',
				'agents.assignCall',
				'agents.unassignCall',
				'calls.addTag',
				'calls.removeTag',
				'calls.setSale',
				'calls.removeSale',
				'calls.markSpam',
				'calls.unmarkSpam',
				'calls.start',
				'calls.end',
				'calls.startRecording',
				'calls.stopRecording',
				'calls.transferToNumber',
				'calls.transferToAgent',
				'calls.blockCaller',
				'calls.unblockCaller',
				'blockedNumbers.add',
				'blockedNumbers.remove',
				'doNotCall.add',
				'doNotCall.remove',
				'contactLists.addContact',
				'contactLists.removeContacts',
				'contactLists.clear',
				'customFields.create',
				'customFields.update',
				'customFields.setOptions',
				'customFields.remove',
				'customPanels.save',
				'dialers.create',
				'dialers.update',
				'dialers.start',
				'dialers.stop',
				'dialers.addNumbers',
				'dialers.importContactList',
				'dialers.removeNumbers',
				'dialers.clear',
				'dialers.removeFromAll',
				'formReactors.submit',
				'formReactors.grantConsent',
				'geoRouters.create',
				'geoRouters.update',
				'geoRouters.runCommands',
				'geoRouters.pauseNumber',
				'geoRouters.resumeNumber',
				'googleAnalytics.sendEvent',
				'numbers.buy',
				'numbers.buyByAreaCode',
				'numbers.update',
				'numbers.setRoute',
				'numbers.setMenuOrAgentRoute',
				'numbers.addReceivingNumber',
				'numbers.removeReceivingNumber',
				'numbers.enableSms',
				'numbers.disableSms',
				'numbers.release',
				'numbers.setAddress',
				'numbers.addTargetNumber',
				'numbers.removeTargetNumber',
				'addresses.create',
				'addresses.remove',
				'receivingNumbers.create',
				'receivingNumbers.update',
				'receivingNumbers.remove',
				'targetNumbers.create',
				'targetNumbers.remove',
				'priceSchedules.create',
				'priceSchedules.update',
				'priceSchedules.remove',
				'priceSchedules.addAccount',
				'priceSchedules.removeAccount',
				'priceSettings.create',
				'priceSettings.update',
				'priceSettings.remove',
				'queues.create',
				'sms.send',
				'smsOptOuts.add',
				'smsOptOuts.remove',
				'schedules.create',
				'schedules.remove',
				'smartRouters.create',
				'smartRouters.update',
				'smartRouters.remove',
				'sources.create',
				'sources.update',
				'sources.pause',
				'sources.unpause',
				'sources.addNumber',
				'sources.removeNumber',
				'sources.remove',
				'triggers.create',
				'triggers.update',
				'triggers.remove',
				'userGroups.remove',
				'voiceMenus.create',
				'voiceMenus.update',
				'voiceMenus.remove',
				'voiceMenuItems.create',
				'voiceMenuItems.update',
				'voiceMenuItems.remove',
				'webhooks.update',
				'webhooks.remove',
				'leadReactors.create',
				'leadReactors.update',
				'leadReactors.remove',
				'leadReactors.addTask',
				'leadReactors.updateTask',
				'leadReactors.removeTask',
			].includes(t.id),
	))
		await expect(reply(t, '[[]]')).rejects.toThrow(
			/ accepted .+Check the outcome before retrying/,
		);
	// Outseta-style: a blank reply is fine, and JSON is passed on.
	for (const t of writes.filter((t) =>
		[
			'agents.setStatus',
			'agents.assignCall',
			'agents.unassignCall',
			'calls.addTag',
			'calls.removeTag',
			'calls.setSale',
			'calls.removeSale',
			'calls.markSpam',
			'calls.unmarkSpam',
			'calls.start',
			'calls.end',
			'calls.startRecording',
			'calls.stopRecording',
			'calls.transferToNumber',
			'calls.transferToAgent',
			'calls.blockCaller',
			'calls.unblockCaller',
			'blockedNumbers.add',
			'blockedNumbers.remove',
			'doNotCall.add',
			'doNotCall.remove',
			'contactLists.addContact',
			'contactLists.removeContacts',
			'contactLists.clear',
			'customFields.create',
			'customFields.update',
			'customFields.setOptions',
			'customFields.remove',
			'customPanels.save',
			'dialers.create',
			'dialers.update',
			'dialers.start',
			'dialers.stop',
			'dialers.addNumbers',
			'dialers.importContactList',
			'dialers.removeNumbers',
			'dialers.clear',
			'dialers.removeFromAll',
			'formReactors.submit',
			'formReactors.grantConsent',
			'geoRouters.create',
			'geoRouters.update',
			'geoRouters.runCommands',
			'geoRouters.pauseNumber',
			'geoRouters.resumeNumber',
			'googleAnalytics.sendEvent',
			'numbers.buy',
			'numbers.buyByAreaCode',
			'numbers.update',
			'numbers.setRoute',
			'numbers.setMenuOrAgentRoute',
			'numbers.addReceivingNumber',
			'numbers.removeReceivingNumber',
			'numbers.enableSms',
			'numbers.disableSms',
			'numbers.release',
			'numbers.setAddress',
			'numbers.addTargetNumber',
			'numbers.removeTargetNumber',
			'addresses.create',
			'addresses.remove',
			'receivingNumbers.create',
			'receivingNumbers.update',
			'receivingNumbers.remove',
			'targetNumbers.create',
			'targetNumbers.remove',
			'priceSchedules.create',
			'priceSchedules.update',
			'priceSchedules.remove',
			'priceSchedules.addAccount',
			'priceSchedules.removeAccount',
			'priceSettings.create',
			'priceSettings.update',
			'priceSettings.remove',
			'queues.create',
			'sms.send',
			'smsOptOuts.add',
			'smsOptOuts.remove',
			'schedules.create',
			'schedules.remove',
			'smartRouters.create',
			'smartRouters.update',
			'smartRouters.remove',
			'sources.create',
			'sources.update',
			'sources.pause',
			'sources.unpause',
			'sources.addNumber',
			'sources.removeNumber',
			'sources.remove',
			'triggers.create',
			'triggers.update',
			'triggers.remove',
			'userGroups.remove',
			'voiceMenus.create',
			'voiceMenus.update',
			'voiceMenus.remove',
			'voiceMenuItems.create',
			'voiceMenuItems.update',
			'voiceMenuItems.remove',
			'webhooks.update',
			'webhooks.remove',
			'leadReactors.create',
			'leadReactors.update',
			'leadReactors.remove',
			'leadReactors.addTask',
			'leadReactors.updateTask',
			'leadReactors.removeTask',
		].includes(t.id),
	))
		expect(await reply(t, '')).toBeNull();
});
