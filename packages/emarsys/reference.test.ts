import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { emarsys } from './index';

const base = 'https://api.emarsys.net/api/v3';
const tokenEndpoint = 'https://auth.emarsys.net/oauth2/token';
const options = { clientId: 'mock-client', clientSecret: 'mock-secret' };
const token = (value = 'mock-access') =>
	Response.json({ access_token: value, expires_in: 3600 });
const ok = (data: unknown) =>
	Response.json({ replyCode: 0, replyText: 'OK', data });

it('exchanges Basic client credentials and sends the documented contact fields', async () => {
	const corsair = createCorsair({ plugins: [emarsys(options)] });
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(token())
		.mockResolvedValueOnce(ok({ ids: [42] }))
		.mockResolvedValueOnce(
			ok({
				result: [{ id: 42, '1': 'Jamie', '3': 'jamie@example.com' }],
				errors: [],
			}),
		)
		.mockResolvedValueOnce(ok({ ids: [42] }));
	await expect(
		corsair.emarsys.api.contacts.create({
			key_id: '3',
			fields: { '1': 'Jamie', '3': 'jamie@example.com' },
		}),
	).resolves.toMatchObject({ replyCode: 0, data: { ids: [42] } });
	const { data } = await corsair.emarsys.api.contacts.getData({
		keyId: '3',
		keyValues: ['jamie@example.com'],
		fields: ['1', '3'],
	});
	expect(data).toMatchObject({ result: [{ id: 42, '1': 'Jamie' }] });
	expect(Array.isArray(data?.result) && data.result[0]?.['1']).toBe('Jamie');
	await expect(
		corsair.emarsys.api.contacts.delete({
			key_id: '3',
			identifiers: ['jamie@example.com'],
		}),
	).resolves.toMatchObject({ replyCode: 0 });
	const [authUrl, auth] = mock.mock.calls[0] ?? [];
	expect(authUrl).toBe(tokenEndpoint);
	expect(auth?.method).toBe('POST');
	expect(new Headers(auth?.headers).get('authorization')).toBe(
		`Basic ${Buffer.from('mock-client:mock-secret').toString('base64')}`,
	);
	expect(String(auth?.body)).toBe('grant_type=client_credentials');
	expect(
		mock.mock.calls
			.slice(1)
			.map(([url, init]) => [
				url,
				init?.method,
				new Headers(init?.headers).get('authorization'),
				JSON.parse(String(init?.body)),
			]),
	).toEqual([
		[
			base + '/contact',
			'POST',
			'Bearer mock-access',
			{ key_id: '3', '1': 'Jamie', '3': 'jamie@example.com' },
		],
		[
			base + '/contact/getdata',
			'POST',
			'Bearer mock-access',
			{ keyId: '3', keyValues: ['jamie@example.com'], fields: ['1', '3'] },
		],
		[
			base + '/contact/delete',
			'POST',
			'Bearer mock-access',
			{ key_id: '3', '3': ['jamie@example.com'] },
		],
	]);
});

it.each([0, 200])(
	'preserves a false contact result with provider reply code %s',
	async (replyCode) => {
		const { api } = createCorsair({ plugins: [emarsys(options)] }).emarsys;
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(token())
			.mockResolvedValueOnce(
				Response.json({
					replyCode,
					replyText: 'No contact found',
					data: { result: false },
				}),
			);
		await expect(
			api.contacts.getData({
				keyId: '3',
				keyValues: ['bad-contact-id'],
			}),
		).resolves.toMatchObject({ data: { result: false } });
	},
);

it.each(['', ' '])(
	'preserves the error diagnostic when the field contains %j',
	async (filterValue) => {
		const corsair = createCorsair({ plugins: [emarsys(options)] });
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(token())
			.mockResolvedValueOnce(
				Response.json({ replyCode: 2004, replyText: 'Invalid key field id' }),
			);
		await expect(
			corsair.emarsys.api.contacts.listData({
				return: 3,
				filterFieldId: 7,
				filterValue,
				limit: 1,
				offset: 2,
			}),
		).rejects.toMatchObject({
			status: 422,
			message: 'Emarsys 422: Invalid key field id (2004)',
		});
		const url = new URL(String(mock.mock.calls[1]?.[0]));
		expect(url.origin + url.pathname).toBe(base + '/contact/query/');
		expect(Object.fromEntries(url.searchParams)).toEqual({
			return: '3',
			'7': filterValue,
			limit: '1',
			offset: '2',
		});
	},
);

it('returns successful contact IDs alongside a partial rejection', async () => {
	const corsair = createCorsair({ plugins: [emarsys(options)] });
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(token())
		.mockResolvedValueOnce(
			Response.json({
				replyCode: 2005,
				replyText: 'Partial result',
				data: { ids: [42], errors: {} },
			}),
		);
	await expect(
		corsair.emarsys.api.contacts.create({
			key_id: '3',
			contacts: [{ '3': 'jamie@example.com' }, { '3': 'invalid' }],
		}),
	).resolves.toMatchObject({ replyCode: 2005, data: { ids: [42] } });
});

it('prefers account credentials and issuer over default-tenant options', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'emarsys', 'default');
		const optionEndpoint = 'https://option.accounts.ondemand.com/oauth2/token';
		const savedEndpoint = 'https://saved.accounts.cloud.sap/oauth2/token';
		const corsair = createCorsair({
			plugins: [emarsys({ ...options, tokenEndpoint: optionEndpoint })],
			database: db.db,
			kek: Buffer.alloc(32, 41).toString('base64'),
			multiTenancy: true,
		});
		await corsair.keys.emarsys.issue_new_dek();
		const account = corsair.withTenant('default').emarsys;
		await account.keys.issue_new_dek();
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(token('mock-first'))
			.mockResolvedValueOnce(ok({ customer_id: 1 }))
			.mockResolvedValueOnce(token('mock-second'))
			.mockResolvedValueOnce(ok({ customer_id: 1 }));
		await account.api.accounts.getSettings({});
		await account.keys.set_client_id('mock-stored-client');
		await account.keys.set_client_secret('mock-stored-secret');
		await account.keys.set_token_endpoint(savedEndpoint);
		await account.api.accounts.getSettings({});
		expect(
			mock.mock.calls.map(([url, init]) => [
				url,
				new Headers(init?.headers).get('authorization'),
			]),
		).toEqual([
			[
				optionEndpoint,
				`Basic ${Buffer.from('mock-client:mock-secret').toString('base64')}`,
			],
			[base + '/settings', 'Bearer mock-first'],
			[
				savedEndpoint,
				`Basic ${Buffer.from('mock-stored-client:mock-stored-secret').toString('base64')}`,
			],
			[base + '/settings', 'Bearer mock-second'],
		]);
		await expect(
			corsair.withTenant('other').emarsys.api.accounts.getSettings({}),
		).rejects.toMatchObject({ name: 'AuthMissingError' });
		expect(mock).toHaveBeenCalledTimes(4);
	} finally {
		db.cleanup();
	}
});

it('requests the next page of contact identifiers with the documented query names', async () => {
	const corsair = createCorsair({ plugins: [emarsys(options)] });
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(token())
		.mockResolvedValueOnce(
			Response.json({ value: [42], '@odata.nextLink': '?$skiptoken=1' }),
		)
		.mockResolvedValueOnce(Response.json({ value: [43] }));
	const first = await corsair.emarsys.api.contactLists.listContactIds({
		contactlistId: 18,
		$top: 1,
		$skiptoken: 0,
	});
	expect(first.value).toEqual([42]);
	const page = await corsair.emarsys.api.contactLists.listContactIds({
		contactlistId: 18,
		$top: 1,
		$skiptoken: 1,
	});
	expect(page.value).toEqual([43]);
	expect(
		mock.mock.calls.slice(1).map(([target]) => {
			const url = new URL(String(target));
			return [
				url.origin + url.pathname,
				url.searchParams.get('$skiptoken'),
				url.searchParams.get('$top'),
			];
		}),
	).toEqual([
		[base + '/contactlist/18/contactIds', '0', '1'],
		[base + '/contactlist/18/contactIds', '1', '1'],
	]);
});

it('decodes a documented program reply that is labelled text/html', async () => {
	const corsair = createCorsair({ plugins: [emarsys(options)] });
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(token())
		.mockResolvedValueOnce(
			new Response(
				JSON.stringify({
					replyCode: 0,
					replyText: 'OK',
					data: [{ id: 11, name: 'Welcome' }],
				}),
				{ headers: { 'content-type': 'text/html' } },
			),
		);
	await expect(
		corsair.emarsys.api.programs.listPrograms({}),
	).resolves.toMatchObject({ data: [{ id: 11 }] });
});

it('rejects an unrecognized token endpoint before any network request', async () => {
	const corsair = createCorsair({
		plugins: [
			emarsys({
				...options,
				tokenEndpoint: 'https://unknown.example/oauth2/token',
			}),
		],
	});
	const mock = jest.spyOn(globalThis, 'fetch');
	await expect(corsair.emarsys.api.accounts.getSettings({})).rejects.toThrow(
		'Invalid SAP Emarsys token endpoint',
	);
	expect(mock).not.toHaveBeenCalled();
});

it('coalesces concurrent exchanges for the same credentials and renews an expiring token', async () => {
	const corsair = createCorsair({ plugins: [emarsys(options)] });
	const now = jest.spyOn(Date, 'now').mockReturnValue(2_000_000);
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async (url) => {
			if (url === tokenEndpoint)
				return token(Date.now() === 2_000_000 ? 'first-token' : 'next-token');
			return ok({ country: 'GB' });
		});
	await Promise.all([
		corsair.emarsys.api.accounts.getSettings({}),
		corsair.emarsys.api.accounts.getSettings({}),
	]);
	expect(mock.mock.calls.filter(([url]) => url === tokenEndpoint)).toHaveLength(
		1,
	);
	now.mockReturnValue(2_000_000 + 3_580_000);
	await corsair.emarsys.api.accounts.getSettings({});
	expect(mock.mock.calls.filter(([url]) => url === tokenEndpoint)).toHaveLength(
		2,
	);
	expect(
		new Headers(mock.mock.calls.at(-1)?.[1]?.headers).get('authorization'),
	).toBe('Bearer next-token');
});

it('masks a credential in an unexpected successful write reply', async () => {
	const corsair = createCorsair({ plugins: [emarsys(options)] });
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(token())
		.mockResolvedValueOnce(
			Response.json([{ accessToken: 'mock-leaked-value', id: 9 }], {
				status: 201,
			}),
		);
	await expect(
		corsair.emarsys.api.contacts.create({
			key_id: '3',
			fields: { '3': 'jamie@example.com' },
		}),
	).resolves.toEqual({
		success: true,
		unconfirmedResponse: true,
		rawResponse: [{ id: 9 }],
	});
});

it('redacts an echoed punctuation-only OAuth token', async () => {
	const { api } = createCorsair({ plugins: [emarsys(options)] }).emarsys;
	const secret = '!@#%+';
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(token(secret))
		.mockResolvedValueOnce(
			Response.json(
				{
					replyText: `Invalid credential ${secret}`,
				},
				{ status: 403 },
			),
		);
	await expect(api.accounts.getSettings({})).rejects.toMatchObject({
		status: 403,
		message: expect.stringContaining('Invalid credential [REDACTED]'),
		body: { replyText: 'Invalid credential [REDACTED]' },
	});
});

it('distinguishes unreadable successful writes from provider rejections and empty replies', async () => {
	const { api } = createCorsair({ plugins: [emarsys(options)] }).emarsys;
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(token())
		.mockResolvedValueOnce(new Response('<html>Proxy reply</html>'))
		.mockResolvedValueOnce(
			Response.json({ replyCode: 2004, replyText: 'Invalid key field id' }),
		)
		.mockResolvedValueOnce(new Response(null, { status: 204 }))
		.mockResolvedValueOnce(
			new Response('{', {
				headers: { 'Content-Type': 'application/json' },
			}),
		);
	await expect(
		api.contacts.create({
			key_id: '3',
			fields: { '3': 'jamie@example.com' },
		}),
	).resolves.toEqual({ success: true, unconfirmedResponse: true });
	await expect(api.autoImportProfiles.create({})).rejects.toMatchObject({
		status: 422,
		message: expect.stringContaining('Invalid key field id'),
	});
	await expect(api.accounts.getSettings({})).resolves.toEqual({
		success: true,
	});
	await expect(api.accounts.getSettings({})).rejects.toThrow(/valid JSON body/);
	expect(mock).toHaveBeenCalledTimes(5);
});

it('sends documented date-only metrics and arbitrary wishlist event attributes', async () => {
	const { api } = createCorsair({ plugins: [emarsys(options)] }).emarsys;
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(token())
		.mockResolvedValueOnce(ok({ id: 17 }))
		.mockResolvedValueOnce(ok({}));
	const dates = {
		type: 'opened' as const,
		start_date: '2026-06-19',
		end_date: '2026-06-20',
	};
	const wishlist = {
		key_id: '3',
		events: [
			{
				external_id: 'jamie@example.com',
				event_time: '2026-06-19T00:00:00Z',
				wishlist_content: [{ item_id: 'spring-01' }],
				event_attributes: {
					source: 'web',
					weights: [1, 3],
					context: { signedIn: true },
				},
			},
		],
	};
	await expect(
		api.emailCampaigns.queryEmailResponseMetricsAndDeliverability(dates),
	).resolves.toMatchObject({
		data: { id: 17 },
	});
	await expect(
		api.events.triggerWishlistUpdate(wishlist),
	).resolves.toMatchObject({ replyCode: 0 });
	expect(
		mock.mock.calls
			.slice(1)
			.map(([url, init]) => [url, JSON.parse(String(init?.body))]),
	).toEqual([
		[base + '/email/responses', dates],
		[base + '/wishlist/update', wishlist],
	]);
});

it('lists segments and tracked links without a detail identifier', async () => {
	const corsair = createCorsair({ plugins: [emarsys(options)] });
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(token())
		.mockResolvedValueOnce(ok([{ id: 42, criteriaTypes: ['contact'] }]))
		.mockResolvedValueOnce(
			ok([
				{ id: 1, url: 'https://shop.example/promo?code=SUMMER' },
				{ id: 2, url: 'https://shop.example/signed?sig=mock-signature' },
			]),
		);
	await expect(
		corsair.emarsys.api.segments.listSegments({}),
	).resolves.toMatchObject({ data: [{ criteriaTypes: ['contact'] }] });
	await expect(
		corsair.emarsys.api.trackedLinks.listTrackedLinksInEmailCampaign({
			emailId: 42,
		}),
	).resolves.toMatchObject({
		data: [
			{ url: 'https://shop.example/promo?code=SUMMER' },
			{ url: '[REDACTED]' },
		],
	});
	expect(mock.mock.calls.slice(1).map(([url]) => url)).toEqual([
		base + '/filter',
		base + '/email/42/trackedlinks',
	]);
});

it('sends comma-separated filters and campaign IDs above the batch size', async () => {
	const corsair = createCorsair({ plugins: [emarsys(options)] });
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(token())
		.mockResolvedValueOnce(ok([]))
		.mockResolvedValueOnce(ok([]));
	await corsair.emarsys.api.emailCampaigns.list({
		campaign_type: 'adhoc,recurring',
		email_category: '1,2',
	});
	await corsair.emarsys.api.reporting.requestEmailReportingV2CampaignsResponseSummaryFilter(
		{ campaignIds: [213110] },
	);
	const url = new URL(String(mock.mock.calls[1]?.[0]));
	expect(url.searchParams.get('campaign_type')).toBe('adhoc,recurring');
	expect(url.searchParams.get('email_category')).toBe('1,2');
	expect(JSON.parse(String(mock.mock.calls[2]?.[1]?.body))).toEqual({
		campaignIds: [213110],
	});
});

it('sends a single event or a batch containing an attachment', async () => {
	const corsair = createCorsair({ plugins: [emarsys(options)] });
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(token())
		.mockResolvedValueOnce(ok({}))
		.mockResolvedValueOnce(ok({}));
	const ext = 'fixture@example.test';
	const single = { key_id: 'email', external_id: ext };
	const batch = {
		key_id: 'email',
		contacts: [
			{
				external_id: ext,
				attachment: [{ filename: 'fixture.txt', data: 'dGVzdA==' }],
			},
		],
	};
	await corsair.emarsys.api.events.trigger({ eventId: 7, ...single });
	await corsair.emarsys.api.events.trigger({ eventId: 7, ...batch });
	expect(
		mock.mock.calls.slice(1).map(([, init]) => JSON.parse(String(init?.body))),
	).toEqual([single, batch]);
});

it('retains the status of deeply nested provider errors without unbounded recursion', async () => {
	const corsair = createCorsair({ plugins: [emarsys(options)] });
	const deepError = '{"payload":'.repeat(10_000) + 'null' + '}'.repeat(10_000);
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(token())
		.mockResolvedValueOnce(
			new Response(deepError, {
				status: 400,
				headers: { 'Content-Type': 'application/json' },
			}),
		);
	await expect(
		corsair.emarsys.api.programs.listPrograms({}),
	).rejects.toMatchObject({ status: 400 });
});
