import { resolveApiKey } from './client';

// JavaScript allows non-Error rejections. Only inspect an error after this check.
function rejection(reason: unknown) {
	if (!(reason instanceof Error)) throw reason;
	return reason;
}

import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { bexio } from './index';
import { smoke } from './smoke';

const key = 'stored+/?&';
const fixture = [
	{ id: 41, contact_type_id: 1, name_1: 'Example', owner_id: 3, user_id: 3 },
];
const api = createCorsair({ plugins: [bexio({ key })] }).bexio.api;
it('runs the stored-account smoke path', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await smoke(key)).toMatchObject(fixture);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(init?.redirect).toBe('manual');
	expect(url.protocol).toBe('https:');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
});
it.each([false, true])(
	'isolates selected accounts with storage %s',
	async (storage) => {
		const db = storage ? createTestDatabase() : undefined;
		try {
			if (db) await createIntegrationAndAccount(db.db, 'bexio');
			const plugin = bexio({ key: 'configured' });
			const client = createCorsair({
				plugins: [plugin],
				multiTenancy: true,
				multiAccount: true,
				...(db
					? { database: db.db, kek: Buffer.alloc(32, 7).toString('base64') }
					: {}),
			});
			const wire = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(Response.json(fixture));
			const account = client.withTenant('default', {
				accounts: { bexio: 'bexio-account' },
				connectLinks: false,
			}).bexio;
			const api = account.api;
			if (db) await account.keys.issue_new_dek();
			await expect(
				api.contacts.list({ limit: 10, offset: 0, order_by: 'name_1' }),
			).rejects.toBeInstanceOf(AuthMissingError);
			expect(wire).not.toHaveBeenCalled();
			if (db) {
				await account.keys.set_api_key(key);
				await expect(
					api.contacts.list({ limit: 10, offset: 0, order_by: 'name_1' }),
				).resolves.toMatchObject(fixture);
				const [target, init] = wire.mock.calls[0]!;
				const url = new URL(String(target));
				expect(init?.redirect).toBe('manual');
				expect(url.protocol).toBe('https:');
				expect(new Headers(init?.headers).get('Authorization')).toBe(
					'Bearer ' + key,
				);
				expect(url.toString()).not.toContain(encodeURIComponent(key));
			}
		} finally {
			db?.cleanup();
		}
	},
);
it.each([undefined, { get_api_key: async () => '' }])(
	'fails closed on older SDKs and other tenants',
	async (keys) => {
		const scope = { tenantId: 'default', keys };
		for (const ctx of [
			scope,
			{ ...scope, hasExplicitAccount: true },
			{ ...scope, hasExplicitAccount: false, tenantId: 'other' },
		]) {
			await expect(resolveApiKey(ctx, key)).rejects.toBeInstanceOf(
				AuthMissingError,
			);
		}
		await expect(
			resolveApiKey({ ...scope, hasExplicitAccount: false }, key),
		).resolves.toBe(key);
	},
);
it.each(['123', '!?%', 'secret+/?&'])(
	'keeps status and Retry-After without echoing the URL or location (%#)',
	async (secret) => {
		const api = createCorsair({ plugins: [bexio({ key: secret })] }).bexio.api;
		const echo =
			secret + ' ' + encodeURIComponent(secret) + ' 40.71281,-74.00602';
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json(
					{ error: echo, message: 'Monthly quota exceeded ' + echo },
					{ status: 429, headers: { 'Retry-After': '17' } },
				),
			);
		const error = await api.contacts
			.list({ limit: 10, offset: 0, order_by: 'name_1' })
			.catch(rejection);
		expect(error).toMatchObject({ status: 429, retryAfter: 17000 });
		for (const value of [
			secret,
			encodeURIComponent(secret),
			'40.71281',
			'-74.00602',
		])
			expect(String(error) + JSON.stringify(error)).not.toContain(value);
		expect(wire).toHaveBeenCalledTimes(1);
	},
);
it('preserves a documented reason alongside empty fields', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ key: '', note: '', error: 'invalid request' },
				{ status: 400 },
			),
		);
	await expect(
		api.contacts.list({ limit: 10, offset: 0, order_by: 'name_1' }),
	).rejects.toThrow('Invalid request');
});
it('rejects empty and malformed successful responses', async () => {
	for (const body of [null, '', '{}', '{', '{"error":"sensitive"}']) {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
		await expect(
			api.contacts.list({ limit: 10, offset: 0, order_by: 'name_1' }),
		).rejects.toThrow(/response/);
	}
});
it('bounds diagnostics and hides transport exceptions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response('x'.repeat(80000), { status: 400 }));
	await expect(
		api.contacts.list({ limit: 10, offset: 0, order_by: 'name_1' }),
	).rejects.toThrow('connection failed');
	const start = performance.now();
	await expect(
		api.contacts.list({ limit: 10, offset: 0, order_by: 'name_1' }),
	).rejects.toThrow('Invalid request');
	expect(performance.now() - start).toBeLessThan(process.env.CI ? 10000 : 100);
});
it('rejects invalid fields before sending requests', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(api.contacts.list({ limit: 2001 })).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});
it('rejects a 200 error envelope even alongside result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			...fixture,
			success: false,
			error: { code: 400, type: 'request_failed', info: key },
		}),
	);
	const error = await api.contacts
		.list({ limit: 10, offset: 0, order_by: 'name_1' })
		.catch(rejection);
	expect(String(error)).toContain('API response');
	expect(String(error)).not.toContain(key);
});
it('does not follow a redirect carrying account credentials', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(null, {
			status: 302,
			headers: { location: 'https://example.org' },
		}),
	);
	await expect(
		api.contacts.list({ limit: 10, offset: 0, order_by: 'name_1' }),
	).rejects.toMatchObject({ status: 302 });
	expect(wire).toHaveBeenCalledTimes(1);
});
it('prefers stored credentials in the default scope', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');

	await expect(
		resolveApiKey(
			{
				tenantId: 'default',
				hasExplicitAccount: false,
				keys: { get_api_key: async () => 'stored' },
			},
			key,
		),
	).resolves.toBe('stored');
	expect(wire).not.toHaveBeenCalled();
});

it('handles an empty archive and preserves the archive filter', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json([]));
	expect(await api.contacts.list({ show_archived: true, offset: 100 })).toEqual(
		[],
	);
	expect(
		new URL(String(wire.mock.calls[0]?.[0])).searchParams.get('show_archived'),
	).toBe('true');
});
it('rejects a relationship missing the linked contact', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ id: 5, contact_id: 2 }));
	await expect(api.relations.get({ contact_relation_id: 5 })).rejects.toThrow(
		/response/,
	);
});

it.each([
	[{ 'Retry-After': '2' }, 2000],
	[{ 'RateLimit-Reset': '20' }, 20000],
	[{ 'RateLimit-Reset': '6', 'Retry-After': '2' }, 6000],
	[{ 'RateLimit-Reset': '2', 'Retry-After': '6' }, 6000],
	[{ 'RateLimit-Reset': 'invalid' }, 1000],
] as const)(
	'waits until the indicated retry window before replaying a read (%#)',
	async (headers, delay) => {
		jest.useFakeTimers();
		try {
			const wire = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(
					Response.json(
						{ message: 'Too many requests' },
						{ status: 429, headers },
					),
				)
				.mockResolvedValueOnce(Response.json(fixture));
			const pending = api.contacts.list({
				limit: 10,
				offset: 0,
				order_by: 'name_1',
			});
			await jest.advanceTimersByTimeAsync(delay - 1);
			expect(wire).toHaveBeenCalledTimes(1);
			await jest.advanceTimersByTimeAsync(1);
			expect(await pending).toEqual(fixture);
			expect(wire).toHaveBeenCalledTimes(2);
			expect(String(wire.mock.calls[1]?.[0])).toBe(
				String(wire.mock.calls[0]?.[0]),
			);
		} finally {
			jest.useRealTimers();
		}
	},
);
it('stops after three retries and returns the final rate limit', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(
			async () =>
				new Response(null, { status: 429, headers: { 'Retry-After': '0' } }),
		);
	await expect(
		api.contacts.list({ limit: 10, offset: 0, order_by: 'name_1' }),
	).rejects.toMatchObject({
		status: 429,
		retryAfter: 0,
	});
	expect(wire).toHaveBeenCalledTimes(4);
});
it.each([
	['Daily limit reached', '0'],
	['Too many requests', '90'],
	['x'.repeat(17000), '0'],
])(
	'does not retry exhausted, long or unclassified limits (%#)',
	async (message, wait) => {
		const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response(message, {
				status: 429,
				headers: { 'Retry-After': wait },
			}),
		);
		await expect(
			api.contacts.list({ limit: 10, offset: 0, order_by: 'name_1' }),
		).rejects.toMatchObject({
			status: 429,
			retryAfter: Number(wait) * 1000,
		});
		expect(wire).toHaveBeenCalledTimes(1);
	},
);

it('keeps timeout classification without exposing the transport error', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValueOnce(new DOMException(key, 'TimeoutError'));
	const error = await api.contacts.list({}).catch(rejection);
	expect(error).toMatchObject({
		name: 'TimeoutError',
		message: 'Bexio connection failed or timed out',
	});
	expect(String(error)).not.toContain(key);
});
it('keeps documented contact details and strips unrecognized fields', async () => {
	const contact = {
		...fixture[0],
		phone_fixed: '044 123',
		phone_fixed_second: null,
		phone_mobile: '079 123',
		mail_second: 'second@example.test',
		salutation_form: 1,
		title_id: null,
		contact_group_ids: '1,2',
		birthday: null,
		remarks: '',
	};
	const detail = { ...contact, profile_image: 'YWJj' };
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json([{ ...contact, unknown_field: true }]))
		.mockResolvedValueOnce(Response.json(detail));
	expect(await api.contacts.list({})).toEqual([contact]);
	expect(await api.contacts.get({ contact_id: 41 })).toEqual(detail);
});
it('rejects malformed phone fields', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ ...fixture[0], phone_mobile: 123 }));
	await expect(api.contacts.get({ contact_id: 41 })).rejects.toThrow(
		/response/,
	);
});
it('accepts either null contact reference on list and get', async () => {
	const left = { id: 8, contact_id: null, contact_sub_id: 41 };
	const right = { id: 9, contact_id: 41, contact_sub_id: null };
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json([left, right]))
		.mockResolvedValueOnce(Response.json(right));
	expect(await api.relations.list({})).toEqual([left, right]);
	expect(await api.relations.get({ contact_relation_id: 9 })).toEqual(right);
});
it('requires positive relationship request IDs', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(api.relations.get({ contact_relation_id: 0 })).rejects.toThrow(
		/Invalid/,
	);
	expect(wire).not.toHaveBeenCalled();
});

it('returns the reset delay without replaying a request beyond the wait budget', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockImplementation(
		async () =>
			new Response('Too many requests', {
				status: 429,
				headers: { 'RateLimit-Reset': '60' },
			}),
	);
	jest.useFakeTimers();
	try {
		const pending = api.contacts.list({}).catch(rejection);
		await jest.advanceTimersByTimeAsync(7000);
		expect(wire).toHaveBeenCalledTimes(1);
		expect(await pending).toMatchObject({ status: 429, retryAfter: 60000 });
	} finally {
		jest.useRealTimers();
	}
});
