import { EventEmitter } from 'node:events';
import { exchangeCodeForTokens } from 'corsair/core';
import { connect } from './connect-test-helper';
import { host } from './host';
import { checkfront } from './index';

afterEach(() => {
	jest.restoreAllMocks();
});
const NEW = 'your-company.manage.na1.bookingplatform.app';

test.each([
	['your-company.checkfront.com', 'your-company.checkfront.com'],
	[
		'https://your-company.checkfront.com/dashboard/?a=b#c',
		'your-company.checkfront.com',
	],
	[`https://${NEW}/manage/`, NEW],
])('reads the address %s', (raw, name) => {
	expect(host(raw)).toBe(name);
});

test.each([
	'http://your-company.checkfront.com',
	'https://user:pass@your-company.checkfront.com',
	'https://your-company.checkfront.com:8443',
	'https://www.checkfront.com',
	'https://your-company.checkfront.com.example.org',
	'https://example.org',
	'your company',
])('refuses the address %s', (raw) => {
	expect(() => host(raw)).toThrow('such as your-company.checkfront.com');
});

it('exchanges a code at the address of the company, with Basic credentials', async () => {
	expect(checkfront().oauthConfig).toBeUndefined();
	const config = checkfront({ host: 'your-company.checkfront.com' })
		.oauthConfig!;
	expect(config.authUrl).toBe('https://your-company.checkfront.com/oauth/');
	const write = jest.fn();
	const request = jest.spyOn(
		require('node:https') as typeof import('node:https'),
		'request',
	);
	request.mockImplementation(((
		_options: object,
		callback: (res: EventEmitter) => void,
	) => {
		const res = Object.assign(new EventEmitter(), { statusCode: 200 });
		callback(res);
		return Object.assign(new EventEmitter(), {
			write,
			end() {
				res.emit('data', JSON.stringify({ access_token: 'issued' }));
				res.emit('end');
			},
		});
		// Only the parts of a request that core uses are here.
	}) as unknown as typeof import('node:https').request);
	expect(
		await exchangeCodeForTokens(
			'a-code',
			'client',
			'private',
			config,
			'https://example.org/callback',
		),
	).toMatchObject({ access_token: 'issued' });
	expect(request.mock.calls[0]![0]).toMatchObject({
		hostname: 'your-company.checkfront.com',
		path: '/oauth/token/',
		headers: {
			Authorization: `Basic ${Buffer.from('client:private').toString('base64')}`,
		},
	});
	expect(
		Object.fromEntries(new URLSearchParams(write.mock.calls[0]![0])),
	).toEqual({
		grant_type: 'authorization_code',
		code: 'a-code',
		redirect_uri: 'https://example.org/callback',
	});
});

it('renews a refused token once at the stored address and saves the new refresh token', async () => {
	const app = await connect({ host: 'your-company.checkfront.com' });
	// The stored address wins over the option.
	await app.checkfront.keys.set_host(NEW);
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ error: 'invalid_token' }, { status: 401 }),
		)
		.mockResolvedValueOnce(
			Response.json({
				access_token: 'next',
				refresh_token: 'rotated',
				expires_in: 14000,
			}),
		)
		.mockResolvedValueOnce(Response.json({ company: {} }));
	await app.checkfront.api.company.get({});
	expect(mock.mock.calls.map(([url]) => String(url))).toEqual([
		`https://${NEW}/api/3.0/company`,
		`https://${NEW}/oauth/token/`,
		`https://${NEW}/api/3.0/company`,
	]);
	expect(
		new Headers(mock.mock.calls[2]![1]?.headers).get('Authorization'),
	).toBe('Bearer next');
	expect(await app.checkfront.keys.get_refresh_token()).toBe('rotated');
});

it('needs a sign-in and an address', async () => {
	const plugin = checkfront();
	const keys = {
		get_integration_credentials: async () => ({
			client_id: null,
			client_secret: null,
		}),
		get_access_token: async () => 'granted',
		get_refresh_token: async () => null,
		get_expires_at: async () => null,
	};
	const hub = {
		apiUrl: 'https://hub.test',
		projectApiKey: 'fixture',
		signingSecret: 'fixture',
	};
	const build = (ctx: object) =>
		plugin.keyBuilder!(
			{ authType: 'oauth_2', tenantId: 'default', hub, keys, ...ctx } as never,
			'endpoint',
		);
	await expect(build({})).rejects.toThrow('host');
	await expect(build({ keys: undefined })).rejects.toThrow('oauth_2');
	expect(
		JSON.parse(
			await build({
				keys: { ...keys, get_host: async () => 'your-company.checkfront.com' },
			}),
		),
	).toEqual({ host: 'your-company.checkfront.com', token: 'granted' });
});

it('says where a company has moved, and sends no token there', async () => {
	const app = await connect({ host: 'your-company.checkfront.com' });
	const mock = jest.spyOn(globalThis, 'fetch');
	for (const [location, words] of [
		[`https://${NEW}/api/3.0/company`, `moved to another address, ${NEW}.`],
		['https://example.org/x', 'moved to another address.'],
	] as const) {
		mock
			.mockReset()
			.mockResolvedValue(
				new Response(null, { status: 301, headers: { Location: location } }),
			);
		await expect(app.checkfront.api.company.get({})).rejects.toThrow(words);
		expect(mock).toHaveBeenCalledTimes(1);
	}
});

it('reads a refusal in the request part of a reply', async () => {
	const app = await connect({ host: 'your-company.checkfront.com' });
	jest.spyOn(globalThis, 'fetch').mockImplementation(async () =>
		Response.json({
			request: {
				status: 'ERROR',
				error: { id: 'form_error', details: 'Ann Example' },
			},
		}),
	);
	const failed = app.checkfront.api.company.get({});
	await expect(failed).rejects.toThrow('reports an error form_error');
	await expect(failed).rejects.not.toThrow('Ann');
});

it('renews a refused token once for a change, and repeats only that change', async () => {
	const app = await connect({
		host: 'your-company.checkfront.com',
		permissions: { mode: 'open' },
	});
	const refused = () =>
		Response.json({ error: 'invalid_token' }, { status: 401 });
	const renewed = () =>
		Response.json({
			access_token: 'next',
			refresh_token: 'two',
			expires_in: 14000,
		});
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(refused())
		.mockResolvedValueOnce(renewed())
		.mockResolvedValueOnce(Response.json({ request: { status: 'OK' } }));
	const { bookings } = app.checkfront.api;
	const change = { booking_id: 'PVCA-050314', status_id: 'VOID' };
	await bookings.setStatus(change);
	const [first, , again] = mock.mock.calls;
	expect(mock).toHaveBeenCalledTimes(3);
	expect(String(again![0])).toBe(String(first![0]));
	expect(String(again![1]?.body)).toBe(String(first![1]?.body));
	expect(new Headers(again![1]?.headers).get('Authorization')).toBe(
		'Bearer next',
	);
	// A second refusal is final.
	mock
		.mockReset()
		.mockResolvedValueOnce(refused())
		.mockResolvedValueOnce(renewed())
		.mockResolvedValueOnce(refused());
	await expect(bookings.setStatus(change)).rejects.toMatchObject({
		status: 401,
	});
	expect(mock).toHaveBeenCalledTimes(3);
});
