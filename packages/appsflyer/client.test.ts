import { createCorsair } from 'corsair/core';
import { appsflyer } from './index';

const app = (extra: object = {}) =>
	createCorsair({
		plugins: [
			appsflyer({ key: 'main', permissions: { mode: 'open' }, ...extra }),
		],
	}).appsflyer.api;
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const span = { app_id: 'com.a', from: '2026-12-01', to: '2026-12-02' };
const moved = (to: string, body: ReadableStream | null = null) =>
	new Response(body, { status: 302, headers: { Location: to } });

it('follows a report to its file without the sign-in', async () => {
	mock.mockResolvedValueOnce(moved('https://files.example/report.csv?s=1'));
	mock.mockResolvedValueOnce(new Response('a,b\n1,2\n'));
	const file = await app().reports.daily(span);
	expect(file).toMatchObject({ byteLength: 8 });
	const [place, init] = mock.mock.calls[1]!;
	expect(String(place)).toBe('https://files.example/report.csv?s=1');
	expect(new Headers(init?.headers).has('Authorization')).toBe(false);
	expect(init?.redirect).toBe('error');
});

it('keeps the sign-in on the same server and refuses plain http', async () => {
	mock.mockResolvedValueOnce(moved('/api/file'));
	mock.mockResolvedValueOnce(new Response('a'));
	await app().reports.daily(span);
	expect(
		new Headers(mock.mock.calls[1]![1]?.headers).get('Authorization'),
	).toBe('Bearer main');
	mock.mockResolvedValueOnce(moved('http://files.example/a'));
	await expect(app().reports.daily(span)).rejects.toThrow('no answer');
	expect(mock).toHaveBeenCalledTimes(3);
});

it.each([
	'https://127.0.0.1/a',
	'https://2130706433/a',
	'https://[::1]/a',
	'https://localhost/a',
	'https://files.internal/a',
])('does not fetch a report from %s', async (place) => {
	mock.mockResolvedValueOnce(moved(place));
	await expect(app().reports.daily(span)).rejects.toThrow('no answer');
	expect(mock).toHaveBeenCalledTimes(1);
});

it.each(['https://files.example/a', 'http://files.example/a'])(
	'lets go of the redirect to %s before it goes on',
	async (to) => {
		const cancel = jest.fn();
		const body = new ReadableStream({ cancel });
		mock.mockResolvedValueOnce(moved(to, body));
		mock.mockResolvedValueOnce(new Response('a'));
		await app()
			.reports.daily(span)
			.catch(() => undefined);
		expect(cancel).toHaveBeenCalledTimes(1);
	},
);

it('names no customer in an error about a name', async () => {
	const wrong: Error = await app({ onelinkKey: 'x' })
		.links.create({
			onelink_id: 'a',
			// A name nobody documented, with a value of the wrong kind.
			data: { pid: 'p', 'sam@example.org': {} } as never,
		})
		.then(
			() => new Error('no failure'),
			(e) => e,
		);
	expect(wrong.message).toContain('input at data.…');
	expect(wrong.message).not.toContain('sam');
	expect(mock).not.toHaveBeenCalled();
});

it('takes a cost upload with no answer about it for no result', async () => {
	mock.mockResolvedValueOnce(Response.json(null));
	await expect(
		app().costs.getUpload({ app_id: 'com.a', job_id: 'b' }),
	).rejects.toThrow('shape this operation does not know, at the top level');
});

it('names the key an operation needs', async () => {
	await expect(app().links.getQuota({ account_id: 'a' })).rejects.toThrow(
		'needs the OneLink API key',
	);
	await expect(
		app().events.getInstallData({ app_id: 'a', device_id: 'b' }),
	).rejects.toThrow('needs the dev key');
	await expect(
		app().events.sendInApp({
			app_id: 'a',
			appsflyer_id: 'b',
			eventName: 'c',
			eventValue: {},
		}),
	).rejects.toThrow('needs the S2S key');
	expect(mock).not.toHaveBeenCalled();
	mock.mockResolvedValueOnce(new Response(null, { status: 401 }));
	await expect(
		app({ onelinkKey: 'x' }).links.getQuota({ account_id: 'a' }),
	).rejects.toThrow('check the OneLink API key');
});

it('hides secrets in addresses and settings, and does not save the mark', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			endpoints: [
				{ url: 'https://me:pass@a.example/in?token=t1', enabled: true },
			],
		}),
	);
	const shown = await app().pushApi.get({ app_id: 'com.a' });
	expect(shown).toEqual({
		endpoints: [{ url: 'https://a.example/[set]', enabled: true }],
	});
	const endpoints = [
		{
			method: 'POST' as const,
			url: 'https://a.example/[set]',
			event_types: ['install' as const],
			enabled: true,
			attributing_entity: 'appsflyer' as const,
		},
	];
	await expect(
		app().pushApi.update({ app_id: 'com.a', endpoints }),
	).rejects.toThrow('[set] stands for');
	mock.mockResolvedValueOnce(
		Response.json([
			{ general_params: { gp_referrer_decryption_key: 'k1', lookback: '7d' } },
		]),
	);
	expect(await app().integrations.getSettings({ app_id: 'com.a' })).toEqual([
		{ general_params: { gp_referrer_decryption_key: '[set]', lookback: '7d' } },
	]);
	await expect(
		app().integrations.copy({
			pid: 'p',
			copy_from_app_id: 'a',
			copy_to_app_id: 'b',
			general_params: { gp_referrer_decryption_key: '[set]' },
		}),
	).rejects.toThrow('[set] stands for');
	expect(mock).toHaveBeenCalledTimes(2);
});

it('leaves the signed address of a cost upload out', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			status: 'Validation error',
			Uploaded_request_url: 'https://s3.example/f?X-Amz-Signature=1',
			error: { af_error_code: 'ic232', error_message: 'Bad row' },
		}),
	);
	expect(await app().costs.getUpload({ app_id: 'a', job_id: 'b' })).toEqual({
		status: 'Validation error',
		error: { af_error_code: 'ic232', error_message: 'Bad row' },
	});
});

it('gives access to every app only when asked', async () => {
	const user = {
		email: 'sam@example.org',
		username: 'Sam',
		role: 'Marketer',
		allow_access_to_all_future_apps: false,
	};
	mock.mockResolvedValue(Response.json({ data: [] }));
	await app().users.create({ users: [{ ...user, app_ids: 'all' }] });
	expect(JSON.parse(String(mock.mock.calls[0]![1]?.body))).toEqual([user]);
	await expect(
		// The schema refuses a person without apps.
		app().users.create({ users: [user as never] }),
	).rejects.toThrow('app_ids');
});

it('refuses link data AppsFlyer would not take', async () => {
	const data = { pid: 'email', c: 'x'.repeat(3000) };
	await expect(
		app({ onelinkKey: 'x' }).links.create({ onelink_id: 'a', data }),
	).rejects.toThrow('3000');
	await expect(
		app({ onelinkKey: 'x' }).links.create({
			onelink_id: 'a',
			data: { c: 'x' },
		}),
	).rejects.toThrow('pid');
	expect(mock).not.toHaveBeenCalled();
});

it('tells what AppsFlyer documents about a refusal, and nothing else', async () => {
	mock.mockResolvedValueOnce(
		Response.json(
			{ message: 'Audience name already exists under your account: Sam' },
			{ status: 400 },
		),
	);
	const error: Error = await app()
		.audiences.create({ audience_name: 'Sam', platform: 'ios' })
		.then(
			() => new Error('no failure'),
			(e) => e,
		);
	expect(error.message).toContain('an audience with this name exists');
	expect(error.message).not.toContain('Sam');
});

const event = {
	app_id: 'com.a',
	appsflyer_id: 'b',
	eventName: 'c',
	eventValue: {},
};
// The bodies as AppsFlyer sends them, without the quotes of JSON.
const quiet = [
	[
		'events.sendInApp',
		() => app({ s2sKey: 's' }).events.sendInApp(event),
		['OK', 'ok\n'],
	],
	[
		'links.delete',
		() =>
			app({ onelinkKey: 'x' }).links.delete({
				onelink_id: 'a',
				shortlink_id: 'b',
			}),
		['ok', 'OK'],
	],
	[
		'privacy.cancelRequest',
		() => app().privacy.cancelRequest({ subject_request_id: 'a' }),
		['Accepted', 'Request was cancelled'],
	],
] as const;
it.each(quiet)(
	'takes the plain answer of %s as done',
	async (_, run, bodies) => {
		for (const body of bodies) {
			mock.mockResolvedValueOnce(new Response(body));
			expect(String(await run()).trim()).toBe(body.trim());
		}
		for (const body of ['', '{}']) {
			mock.mockResolvedValueOnce(new Response(body));
			expect(await run()).toBeNull();
		}
	},
);
it.each(quiet)('takes no other answer of %s as done', async (id, run) => {
	const bodies = ['{"status":"rejected"}', 'false', '0', '<html>OK</html>'];
	// AppsFlyer does not say which words a cancelled request comes back with.
	if (id !== 'privacy.cancelRequest')
		bodies.push('Failed', '"Failed"', 'not ok');
	for (const body of bodies) {
		mock.mockResolvedValueOnce(new Response(body));
		await expect(run()).rejects.toThrow('Check the outcome before retrying.');
	}
});

it('writes the parts of an event the way AppsFlyer reads them', async () => {
	mock.mockImplementation(async () => new Response('OK'));
	const { events } = app({ s2sKey: 's' });
	await events.sendInApp({ ...event, custom_data: { a: 'b' } });
	await events.sendInApp({ ...event, eventValue: { af_content_id: '1' } });
	const bodies = mock.mock.calls.map(([, init]) =>
		JSON.parse(String(init?.body)),
	);
	expect(bodies[0]).toMatchObject({ eventValue: '', custom_data: '{"a":"b"}' });
	expect(bodies[1].eventValue).toEqual({ af_content_id: '1' });
	expect(bodies[1]).not.toHaveProperty('custom_data');
});

it('sends both IDs of a user, the unknown one empty', async () => {
	mock.mockResolvedValueOnce(new Response(null));
	const attributes = [{ attribute_key: 'score', attribute_value: 5 }];
	const one = { app_ids: ['com.a'], attributes };
	await app().audiences.setUserAttributes({
		import_key: 'k',
		attributes_values: [
			{ ...one, customer_id: '7' },
			{ ...one, device_id: 'd', customer_id: '' },
		],
	});
	expect(
		JSON.parse(String(mock.mock.calls[0]![1]?.body)).attributes_values,
	).toEqual([
		{ ...one, device_id: '', customer_id: '7' },
		{ ...one, device_id: 'd', customer_id: '' },
	]);
});

it('takes all keys from one account', async () => {
	const key = await appsflyer({ key: 'main', s2sKey: 'other' }).keyBuilder!(
		{
			tenantId: 'default',
			authType: 'api_key',
			hasExplicitAccount: false,
			keys: {
				get_api_key: async () => 'stored',
				get_s2s_key: async () => null,
			},
		} as never,
		'endpoint',
	);
	expect(JSON.parse(String(key)).key).toBe('stored');
	expect(String(key)).not.toContain('other');
});
