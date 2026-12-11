import { ApiError } from 'corsair/http';
import { motherduckEndpointsNested as api } from './endpoints/catalog';
import type { MotherDuckContext } from './index';
import { motherduck } from './index';

const origin = 'https://api.motherduck.com';
const account = 'analytics_reader';
const token = 'mock-motherduck-access';
const context = {
	key: token,
	options: {},
	$getAccountId: async () => 'mock-account',
} as MotherDuckContext;

function reply(body: unknown, status = 200) {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(body, { status }));
}

test('lists service accounts and uses the returned cursor for another page', async () => {
	const fetcher = reply({
		users: [{ id: 'service-1', username: account, is_service_account: true }],
		total_count: 2,
		next_page_token: 'reader-next',
	}).mockResolvedValueOnce(
		Response.json({
			users: [
				{
					id: 'service-2',
					username: 'analytics_builder',
					is_service_account: true,
				},
			],
			total_count: 2,
			next_page_token: null,
		}),
	);
	const first = await api.users.list(context, {
		limit: 1,
		is_service_account: true,
	});
	expect(first).toMatchObject({
		users: [{ username: account, is_service_account: true }],
		next_page_token: 'reader-next',
	});
	await expect(
		api.users.list(context, {
			limit: 1,
			is_service_account: true,
			page_token:
				'next_page_token' in first
					? (first.next_page_token ?? undefined)
					: undefined,
		}),
	).resolves.toMatchObject({
		users: [{ username: 'analytics_builder' }],
		next_page_token: null,
	});
	expect(fetcher).toHaveBeenNthCalledWith(
		1,
		origin + '/v1/users?limit=1&is_service_account=true',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(fetcher).toHaveBeenNthCalledWith(
		2,
		origin + '/v1/users?limit=1&page_token=reader-next&is_service_account=true',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(
		new Headers(fetcher.mock.calls[0]?.[1]?.headers).get('authorization'),
	).toBe('Bearer ' + token);
});

test('sets both Duckling configurations in the exact config envelope', async () => {
	const config = {
		read_write: { instance_size: 'pulse' as const, cooldown_seconds: 60 },
		read_scaling: { instance_size: 'pulse' as const, flock_size: 1 },
	};
	const fetcher = reply(config);
	await expect(
		api.ducklings.update(context, { username: account, config }),
	).resolves.toMatchObject(config);
	expect(fetcher.mock.calls[0]?.[0]).toBe(
		origin + '/v1/users/analytics_reader/instances',
	);
	expect(fetcher.mock.calls[0]?.[1]?.method).toBe('PUT');
	expect(JSON.parse(String(fetcher.mock.calls[0]?.[1]?.body))).toEqual({
		config,
	});
});

test('revokes a token by ID with DELETE', async () => {
	const tokenId = '20ec933a-b1ec-46ce-9937-dc76dfe37208';
	const fetcher = reply({});
	await expect(
		api.tokens.revoke(context, { username: account, token_id: tokenId }),
	).resolves.toEqual({});
	expect(fetcher).toHaveBeenCalledWith(
		origin +
			'/v1/users/analytics_reader/tokens/20ec933a-b1ec-46ce-9937-dc76dfe37208',
		expect.objectContaining({ method: 'DELETE', body: undefined }),
	);
});

test.each(['', ' ', '-'])(
	'keeps the published validation reason when description is %j',
	async (description) => {
		const body = {
			message: 'Username must start with an alphabetic character',
			code: 'BAD_REQUEST',
			issues: [
				{
					code: 'invalid_string',
					message: 'Username must start with an alphabetic character',
					path: ['username'],
				},
			],
		};
		const fetcher = reply(body, 400);
		const error = await api.users
			.createServiceAccount(context, { username: account, description })
			.catch((reason: unknown) => reason);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status: 400, body });
		expect(String(error)).toContain(
			'Username must start with an alphabetic character',
		);
		expect(String(error)).toContain('BAD_REQUEST');
		expect(fetcher).toHaveBeenCalledTimes(1);
	},
);

test('refuses a nested misspelling in a Duckling configuration', async () => {
	const config = {
		read_write: { instance_size: 'pulse' as const, cooldown: 60 },
		read_scaling: { instance_size: 'pulse' as const, flock_size: 1 },
	};
	await expect(
		api.ducklings.update(context, { username: account, config }),
	).rejects.toThrow(/config.read_write/);
});

test('names must start with a letter, including Unicode letters', async () => {
	await expect(
		api.users.createServiceAccount(context, { username: '1reader' }),
	).rejects.toThrow(/username/);
	reply({ username: 'Équipe_2026' });
	await expect(
		api.users.createServiceAccount(context, { username: 'Équipe_2026' }),
	).resolves.toEqual({ username: 'Équipe_2026' });
});

test('preserves a minted token only on a mint operation', async () => {
	const minted = 'mock-issued-token';
	reply({ token: minted, expire_at: '2026-12-12T10:00:00Z' });
	await expect(
		api.tokens.createShortLived(context, { token_type: 'read_scaling' }),
	).resolves.toHaveProperty('token', minted);
	reply({
		tokens: [{ name: 'Read access', token: minted, api_key: 'mock-key' }],
	});
	await expect(
		api.tokens.list(context, { username: account }),
	).resolves.toEqual({ tokens: [{ name: 'Read access' }] });
	expect(
		motherduck().endpointMeta?.['tokens.createShortLived']?.riskLevel,
	).toBe('destructive');
	expect(
		motherduck().endpointMeta?.['dives.createEmbedSession']?.riskLevel,
	).toBe('destructive');
});

test('omits context field names when the provider quotes them', async () => {
	reply(
		{
			detail: [
				{
					loc: ['body', 'context', 'custom_acme'],
					msg: 'custom_acme is invalid',
				},
			],
		},
		400,
	);
	const err = await api.tokens
		.createShortLived(context, {
			token_type: 'read_scaling',
			context: { custom_acme: 'sample' },
		})
		.catch((error: unknown) => error);
	expect(err).toMatchObject({
		status: 400,
		message: expect.not.stringContaining('custom_acme'),
	});
	expect(JSON.stringify(err)).not.toContain('custom_acme');
});

test('validates session context before sending and acknowledges a mint missing its credential', async () => {
	const fetcher = reply({ token: 42, secret: 'hide-me' });
	await expect(
		api.tokens.createShortLived(context, {
			token_type: 'read_scaling',
			context: { name: '-sales' },
		}),
	).rejects.toThrow(/context name/);
	expect(fetcher).not.toHaveBeenCalled();
	await expect(
		api.tokens.createShortLived(context, { token_type: 'read_scaling' }),
	).resolves.toEqual({ ok: true, status: 200, response: {} });
});
