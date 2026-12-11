import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { sendspark } from './index';

const base = 'https://api-gw.sendspark.com/v1';
const options = { key: 'mock-inline-key', apiSecret: 'mock-inline-secret' };
const api = () =>
	createCorsair({ plugins: [sendspark(options)] }).sendspark.api;
const workspaceId = 'workspace-demo';
const dynamicId = 'campaign-demo';

it('reads the workspace id and pages through its dynamic campaigns', async () => {
	const client = api();
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ workspaceId }))
		.mockResolvedValueOnce(Response.json({ dynamics: [{ id: 'campaign-a' }] }))
		.mockResolvedValueOnce(Response.json({ dynamics: [{ id: 'campaign-b' }] }));
	const workspace = await client.workspaces.getIdentifier({});
	expect(workspace.workspaceId).toBe(workspaceId);
	for (const [offset, id] of [
		[0, 'campaign-a'],
		[1, 'campaign-b'],
	] as const) {
		await expect(
			client.campaigns.list({ workspaceId, offset, limit: 1 }),
		).resolves.toMatchObject({ dynamics: [{ id }] });
	}
	expect(
		fetch.mock.calls.map(([url, init]) => {
			const parsed = new URL(String(url));
			const headers = new Headers(init?.headers);
			return [
				parsed.pathname,
				Object.fromEntries(parsed.searchParams),
				headers.get('x-api-key'),
				headers.get('x-api-secret'),
			];
		}),
	).toEqual([
		['/v1/workspaces/identifier', {}, options.key, options.apiSecret],
		[
			'/v1/workspaces/workspace-demo/dynamics',
			{ offset: '0', limit: '1' },
			options.key,
			options.apiSecret,
		],
		[
			'/v1/workspaces/workspace-demo/dynamics',
			{ offset: '1', limit: '1' },
			options.key,
			options.apiSecret,
		],
	]);
});

it('sends a prospect with explicit charge authorization', async () => {
	const client = api();
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ success: true }));
	const prospect = {
		contactName: 'Jamie Parker',
		contactEmail: 'jamie@example.com',
		backgroundUrl: 'https://example.com/',
	};
	await client.prospects.add({
		workspaceId,
		dynamicId,
		prospect,
		processAndAuthorizeCharge: true,
	});
	const [url, request] = fetch.mock.calls[0] ?? [];
	expect(url).toBe(
		base + '/workspaces/workspace-demo/dynamics/campaign-demo/prospect',
	);
	expect(request?.method).toBe('POST');
	expect(JSON.parse(String(request?.body))).toEqual({
		prospect,
		processAndAuthorizeCharge: true,
	});
	await expect(
		client.prospects.add({
			workspaceId,
			dynamicId,
			prospect,
			processAndAuthorizeCharge: false as true,
		}),
	).rejects.toThrow('Invalid input');
	expect(fetch).toHaveBeenCalledTimes(1);
});

it.each(['', ' '])(
	'preserves the provider diagnostic for a blank prospect name %j',
	async (contactName) => {
		const client = api();
		const fetch = jest.spyOn(globalThis, 'fetch').mockImplementation(async () =>
			Response.json(
				{
					statusCode: 400,
					code: 'S400-AHVE',
					message: 'Invalid request payload input',
					extraHeaders: [options.apiSecret],
				},
				{ status: 400 },
			),
		);
		const error = await client.prospects
			.add({
				workspaceId,
				dynamicId,
				processAndAuthorizeCharge: true,
				prospect: {
					contactName,
					contactEmail: 'jamie@example.com',
					backgroundUrl: 'https://example.com/',
				},
			})
			.catch((caught: unknown) => caught);
		expect(error).toMatchObject({
			status: 400,
			message: expect.stringContaining('Invalid request payload input'),
		});
		expect(JSON.stringify(error)).not.toContain(options.apiSecret);
		expect(fetch).toHaveBeenCalledTimes(1);
	},
);

it('redacts free-form prospect field names and values from provider errors', async () => {
	const client = api();
	const field = 'Customer renewal forecast';
	const contents = 'Entire private lookup value';
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				message: `Unknown field "${field}"`,
				errors: {
					[field]: `Invalid: ${contents}`,
					'[REDACTED]#0': 'Provider detail',
				},
			},
			{ status: 400 },
		),
	);
	try {
		await client.prospects.add({
			workspaceId,
			dynamicId,
			processAndAuthorizeCharge: true,
			prospect: {
				contactName: 'Jamie Parker',
				contactEmail: 'jamie@example.com',
				backgroundUrl: 'https://example.com/',
				fields: { [field]: contents },
			},
		});
		throw new Error('Expected Sendspark to reject the request');
	} catch (error) {
		expect(error).toMatchObject({
			status: 400,
			message: 'Sendspark 400: Unknown field "[REDACTED]"',
			body: {
				errors: {
					'[REDACTED]#0': 'Provider detail',
					'[REDACTED]#1': 'Invalid: [REDACTED]',
				},
			},
		});
		const serialized = JSON.stringify(error);
		expect(serialized).not.toContain(field);
		expect(serialized).not.toContain(contents);
	}
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('keeps the diagnostic when a custom field shares the provider message key', async () => {
	const customValue = 'Private pipeline value';
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ message: `Campaign unavailable for ${customValue}` },
				{ status: 400 },
			),
		);
	await expect(
		api().prospects.add({
			workspaceId,
			dynamicId,
			processAndAuthorizeCharge: true,
			prospect: {
				contactName: 'Jamie Parker',
				contactEmail: 'jamie@example.com',
				backgroundUrl: 'https://example.com/',
				fields: { message: customValue },
			},
		}),
	).rejects.toMatchObject({
		status: 400,
		message: 'Sendspark 400: Campaign unavailable for [REDACTED]',
		body: { '[REDACTED]#0': 'Campaign unavailable for [REDACTED]' },
	});
});

it('downloads WebVTT and rejects a redirected subtitle fetch', async () => {
	const client = api();
	const subtitle =
		'WEBVTT\n\n1\n00:00:00.779 --> 00:00:06.259\nThanks for taking a look.\n';
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(subtitle, {
				headers: { 'content-type': 'text/vtt; charset=utf-8' },
			}),
		)
		.mockResolvedValueOnce(
			new Response(null, {
				status: 302,
				headers: { Location: 'https://example.com/file' },
			}),
		);
	const args = { workspaceId, campaignId: dynamicId, format: 'vtt' as const };
	await expect(client.transcripts.get(args)).resolves.toMatchObject({
		contentType: 'text/vtt',
		filename: 'sendspark-transcript.vtt',
		text: subtitle,
	});
	await expect(client.transcripts.get(args)).rejects.toMatchObject({
		status: 302,
	});
	expect(fetch.mock.calls[0]?.[0]).toBe(
		base +
			'/workspaces/workspace-demo/campaigns/campaign-demo/transcript?format=vtt',
	);
	expect(fetch.mock.calls[1]?.[1]?.redirect).toBe('manual');
	expect(fetch).toHaveBeenCalledTimes(2);
});

it('prefers each stored credential and limits factory defaults to the default tenant', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'sendspark', 'default');
		const corsair = createCorsair({
			plugins: [sendspark(options)],
			database: db.db,
			kek: Buffer.alloc(32, 43).toString('base64'),
			multiTenancy: true,
		});
		await corsair.keys.sendspark.issue_new_dek();
		const account = corsair.withTenant('default').sendspark;
		await account.keys.issue_new_dek();
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => Response.json({ workspaceId }));
		await account.api.workspaces.getIdentifier({});
		await account.keys.set_api_key('mock-saved-key');
		await account.api.workspaces.getIdentifier({});
		await account.keys.set_api_secret('mock-saved-secret');
		await account.api.workspaces.getIdentifier({});
		expect(
			fetch.mock.calls.map(([, init]) => {
				const headers = new Headers(init?.headers);
				return [headers.get('x-api-key'), headers.get('x-api-secret')];
			}),
		).toEqual([
			[options.key, options.apiSecret],
			['mock-saved-key', options.apiSecret],
			['mock-saved-key', 'mock-saved-secret'],
		]);
		await expect(
			corsair.withTenant('other').sendspark.api.workspaces.getIdentifier({}),
		).rejects.toMatchObject({ name: 'AuthMissingError' });
		expect(fetch).toHaveBeenCalledTimes(3);
	} finally {
		db.cleanup();
	}
});

it('rejects a generic media response that is not the requested subtitle format', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response('<html>fixture</html>', {
				headers: { 'Content-Type': 'application/octet-stream' },
			}),
		)
		.mockResolvedValueOnce(
			new Response('1\n00:00:00,000 --> 00:00:01,000\nExample\n', {
				headers: { 'Content-Type': 'application/octet-stream' },
			}),
		);
	const args = { workspaceId, campaignId: dynamicId, format: 'srt' as const };
	await expect(api().transcripts.get(args)).rejects.toThrow(
		/unexpected subtitle format/,
	);
	await expect(api().transcripts.get(args)).resolves.toMatchObject({
		filename: 'sendspark-transcript.srt',
	});
});

it('rejects invalid minute additions and oversized imports before transport', async () => {
	const client = api();
	const mock = jest.spyOn(globalThis, 'fetch');
	await expect(
		client.videoMinutes.addMinutes({
			workspaceId,
			bundleId: 'fixture-bundle',
			addMinutes: 0,
		}),
	).rejects.toThrow(/Invalid input/);
	await expect(
		client.prospects.addBulk({
			workspaceId,
			dynamicId,
			processAndAuthorizeCharge: true,
			prospectList: new Array(10_001),
		}),
	).rejects.toThrow(/10000 entries/);
	expect(mock).not.toHaveBeenCalled();
});

it('distinguishes an empty success from a null JSON read', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(null))
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const workspace = api().workspaces;
	await expect(workspace.getIdentifier({})).rejects.toThrow(/valid JSON body/);
	await expect(workspace.getIdentifier({})).resolves.toEqual({ success: true });
});

it('does not use the acknowledgment schema to accept an invalid provider result', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ success: true, workspaceId: 123 }));
	await expect(api().workspaces.getIdentifier({})).rejects.toThrow(
		/documented schema/,
	);
});
