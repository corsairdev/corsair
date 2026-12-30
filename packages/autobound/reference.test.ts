import { createCorsair } from 'corsair/core';
import { ApiError, downloadPublicFile } from 'corsair/http';
import { autoboundEndpointsNested } from './endpoints/catalog';
import { getAutoboundOutputSchema } from './endpoints/openapi-schema';
import type { AutoboundContext } from './index';
import { autobound } from './index';
import responseFixtures from './response-fixtures.json';
import wireFixtures from './wire-fixtures.json';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	downloadPublicFile: jest.fn(),
}));

const BASE = 'https://signals.autobound.ai';
const KEY = 'mock-autobound-key';
const corsair = createCorsair({ plugins: [autobound({ key: KEY })] });

function reply(
	body: unknown,
	status = 200,
	headers: Record<string, string> = {},
) {
	const payload = body === undefined ? null : JSON.stringify(body);
	return new Response(payload, {
		status,
		headers: { 'content-type': 'application/json', ...headers },
	});
}

function endpoint(id: string) {
	let candidate: unknown = autoboundEndpointsNested;
	for (const part of id.split('.'))
		candidate = (candidate as Record<string, unknown>)[part];
	expect(typeof candidate).toBe('function');
	return candidate as (
		ctx: AutoboundContext,
		args: unknown,
	) => Promise<unknown>;
}

it.each(wireFixtures)(
	'$id sends the route and fields from the Signal API reference',
	async (fixture) => {
		const transport = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(reply(fixture.response, fixture.status));
		const context = {
			key: KEY,
			options: {},
			$getAccountId: async () => 'mock-account',
		} as AutoboundContext;
		const output = await endpoint(fixture.id)(context, fixture.args);
		expect(output).toEqual(fixture.response);
		expect(transport).toHaveBeenCalledTimes(1);
		const [input, init] = transport.mock.calls[0] ?? [];
		const url = new URL(String(input));
		expect(url.origin).toBe(BASE);
		expect(url.pathname).toBe(fixture.route);
		expect(Object.fromEntries(url.searchParams)).toEqual(
			Object.fromEntries(
				Object.entries(fixture.query).map(([key, value]) => [
					key,
					String(value),
				]),
			),
		);
		expect(init?.method).toBe(fixture.method);
		expect(new Headers(init?.headers).get('x-api-key')).toBe(
			fixture.route === '/health' ? null : KEY,
		);
		expect(init?.body ? JSON.parse(String(init.body)) : null).toEqual(
			fixture.body,
		);
	},
);

it.each(Object.entries(responseFixtures))(
	'parses every documented 2xx example for %s',
	(id, examples) => {
		expect(examples.length).toBeGreaterThan(0);
		for (const example of examples)
			expect(getAutoboundOutputSchema(id).safeParse(example).success).toBe(
				true,
			);
	},
);

it('follows the documented alert cursor using after and returns the trace header', async () => {
	const request = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			reply({
				signals: [],
				cursor: '2026-11-21T13:00:04.112Z',
				has_more: true,
			}),
		)
		.mockResolvedValueOnce(
			reply({ signals: [], has_more: false }, 200, {
				'x-request-id': 'acme-run-42',
			}),
		);
	const first = await corsair.autobound.api.alerts.listSignals({
		id: 'al_7c6e0da7',
		limit: 100,
	});
	if (!first.cursor) throw new Error('Expected an alert cursor');
	const second = await corsair.autobound.api.alerts.listSignals({
		id: 'al_7c6e0da7',
		after: first.cursor,
		limit: 100,
		requestId: 'acme-run-42',
	});
	expect(String(request.mock.calls[0]?.[0])).toBe(
		`${BASE}/v1/alerts/al_7c6e0da7/signals?limit=100`,
	);
	const secondUrl = new URL(String(request.mock.calls[1]?.[0]));
	expect(secondUrl.pathname).toBe('/v1/alerts/al_7c6e0da7/signals');
	expect(secondUrl.searchParams.get('after')).toBe('2026-11-21T13:00:04.112Z');
	expect(
		new Headers(request.mock.calls[1]?.[1]?.headers).get('x-request-id'),
	).toBe('acme-run-42');
	expect(second).toEqual({
		signals: [],
		has_more: false,
		responseHeaders: { requestId: 'acme-run-42' },
	});
});

it('creates an alert with a strict nested JSON body and deletes it via its returned id', async () => {
	const request = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply({ alert: { id: 'al_7c6e0da7' } }, 201))
		.mockResolvedValueOnce(reply({ ok: true, id: 'al_7c6e0da7' }));
	const input = {
		name: 'Funding at my accounts',
		target: { kind: 'domains' as const, domains: ['stripe.com', 'ramp.com'] },
		choices: ['money-funding'],
		schedule: {
			cadence: 'daily' as const,
			time: '08:00',
			timeZone: 'America/New_York',
		},
		channels: { api: { on: true } },
	};
	const created = await corsair.autobound.api.alerts.create(input);
	const id = 'alert' in created ? created.alert?.id : undefined;
	if (!id) throw new Error('Expected an alert id');
	expect(await corsair.autobound.api.alerts.delete({ id })).toEqual({
		ok: true,
		id,
	});
	expect(String(request.mock.calls[0]?.[0])).toBe(`${BASE}/v1/alerts`);
	expect(request.mock.calls[0]?.[1]?.method).toBe('POST');
	expect(JSON.parse(String(request.mock.calls[0]?.[1]?.body))).toEqual(input);
	expect(String(request.mock.calls[1]?.[0])).toBe(
		`${BASE}/v1/alerts/al_7c6e0da7`,
	);
	expect(request.mock.calls[1]?.[1]?.method).toBe('DELETE');
	expect(request.mock.calls[1]?.[1]?.body).toBeUndefined();
});

it('blocks nested unknown alert fields and reports the field path', async () => {
	const input = {
		name: 'Funding at my accounts',
		target: { kind: 'domains', domains: ['stripe.com'] },
		schedule: { cadence: 'daily', time: '08:00', timeZone: 'America/New_York' },
		channels: { api: { on: true, typo: true } },
	};
	await expect(
		endpoint('alerts.create')({ key: KEY } as AutoboundContext, input),
	).rejects.toThrow(/channels\.api.*unknown field/);
});

it('keeps the documented auth error status and reason', async () => {
	const request = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		reply(
			{
				error: 'unauthorized',
				message: 'Missing API key. Provide x-api-key header or Bearer token.',
				code: 401,
			},
			401,
		),
	);
	await expect(corsair.autobound.api.account.get({})).rejects.toMatchObject({
		status: 401,
		message:
			'Autobound HTTP 401: Missing API key. Provide x-api-key header or Bearer token. (unauthorized)',
	});
	expect(String(request.mock.calls[0]?.[0])).toBe(`${BASE}/v1/account`);
	expect(
		new Headers(request.mock.calls[0]?.[1]?.headers).get('x-api-key'),
	).toBe(KEY);
});

it('keeps bulk email validation paths from the documented error and masks addresses', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		reply(
			{
				error: 'invalid_request',
				message: 'Invalid request body',
				details: [
					{
						code: 'invalid_string',
						validation: 'email',
						message: 'Each entry must be a valid email address',
						path: ['emails', 1],
					},
				],
				code: 400,
			},
			400,
		),
	);
	await expect(
		corsair.autobound.api.emails.verifyMany({
			emails: ['jane@example.com', 'sam@example.com'],
		}),
	).rejects.toMatchObject({
		body: {
			error: 'invalid_request',
			details: [
				{
					code: 'invalid_string',
					path: 'emails.1',
					message: 'Each entry must be a valid email address',
				},
			],
		},
	});
});

it('keeps vendor text unchanged when sent values are empty or punctuation', async () => {
	const message = 'Invalid filters: provide a value for query, or omit it.';
	const transport = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply({ error: 'invalid_request', message }, 400))
		.mockResolvedValueOnce(reply({ error: 'invalid_request', message }, 400));
	await expect(
		corsair.autobound.api.companies.search({ query: '', requestId: '' }),
	).rejects.toThrow(`Autobound HTTP 400: ${message} (invalid_request)`);
	await expect(
		corsair.autobound.api.companies.search({ query: '...', requestId: '-' }),
	).rejects.toThrow(`Autobound HTTP 400: ${message} (invalid_request)`);
	expect(transport).toHaveBeenCalledTimes(2);
});

it.each(['autobound.ai', '!!!'])(
	'masks the credential %s even in protected vendor text',
	async (key) => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			reply(
				{
					error: 'invalid_request',
					message: `Contact support@autobound.ai. Echoed credential: ${key}. Invalid industry: Financial Services.`,
				},
				400,
			),
		);
		const call = createCorsair({ plugins: [autobound({ key })] });
		await expect(
			call.autobound.api.companies.search({
				industries: ['Financial Services'],
			}),
		).rejects.toThrow(
			key === 'autobound.ai'
				? 'Contact support@[REDACTED]. Echoed credential: [REDACTED].'
				: 'Contact support@autobound.ai. Echoed credential: [REDACTED].',
		);
	},
);

it('keeps vendor domains and redacts other personal data in diagnostics', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		reply(
			{
				error: 'invalid_filter_value',
				message:
					'Invalid value: Northwind.autobound.ai.invalid. Contact support@autobound.ai. Other address: other@example.com.',
			},
			400,
		),
	);
	await expect(
		corsair.autobound.api.companies.search({
			query: 'Northwind.autobound.ai.invalid',
		}),
	).rejects.toThrow(
		'Invalid value: [REDACTED]. Contact support@autobound.ai. Other address: [REDACTED].',
	);
});

it('returns actual per-request credit headers', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		reply({ companies: [] }, 200, {
			'x-credits-action-cost': '2',
			'x-credits-remaining': '994',
			'x-credits-charged': '0',
		}),
	);
	await expect(
		corsair.autobound.api.companies.search({ signal_types: ['hiring-trends'] }),
	).resolves.toEqual({
		companies: [],
		responseHeaders: {
			creditsActionCost: 2,
			creditsRemaining: 994,
			creditsCharged: 0,
		},
	});
});

it('does not retry a documented daily buyer-intent budget response', async () => {
	const request = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		reply(
			{
				error: 'daily_byte_budget_exceeded',
				message:
					'This account has exceeded its daily buyer-intent query budget. It resets at 00:00 UTC.',
				code: 429,
			},
			429,
			{ 'retry-after': '3600' },
		),
	);
	await expect(
		corsair.autobound.api.buyerIntent.listTopics({ q: 'kubernetes' }),
	).rejects.toBeInstanceOf(ApiError);
	expect(request).toHaveBeenCalledTimes(1);
});

it('retries the minute quota if the wait fits the budget and refuses longer waits', async () => {
	const error = {
		error: 'rate_limit_exceeded',
		message:
			'Rate limit of 300 requests/minute exceeded. Please retry after the window resets.',
	};
	const request = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(error, 429, { 'retry-after': '0' }))
		.mockResolvedValueOnce(reply({ customer_id: 'cust_abc123' }))
		.mockResolvedValueOnce(reply(error, 429, { 'retry-after': '61' }));
	await expect(corsair.autobound.api.account.get({})).resolves.toMatchObject({
		customer_id: 'cust_abc123',
	});
	await expect(corsair.autobound.api.account.get({})).rejects.toMatchObject({
		status: 429,
		retryAfter: 61_000,
	});
	expect(request).toHaveBeenCalledTimes(3);
});

it('returns empty successes without making another request', async () => {
	const request = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(undefined))
		.mockResolvedValueOnce(reply(undefined, 204));
	await expect(corsair.autobound.api.account.get({})).resolves.toMatchObject({
		ok: true,
		status: 200,
	});
	await expect(
		corsair.autobound.api.alerts.delete({ id: 'al_7c6e0da7' }),
	).resolves.toMatchObject({ ok: true, status: 204 });
	expect(request).toHaveBeenCalledTimes(2);
});

it('returns a sanitized acknowledgement for an accepted write with an unexpected result', async () => {
	const request = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		reply(
			[
				{
					api_key: KEY,
					webhookUrl: 'https://hooks.slack.com/services/private/test',
				},
			],
			202,
		),
	);
	await expect(
		corsair.autobound.api.alerts.update({ id: 'al_7c6e0da7', on: false }),
	).resolves.toMatchObject({ ok: true, status: 202, response: [{}] });
	expect(request).toHaveBeenCalledTimes(1);
});

it('polls without exposing the signed URL and downloads through the public file helper', async () => {
	const exportId = 'exp_a1b2c3d4e5f6';
	const downloadUrl =
		'https://storage.googleapis.com/autobound-api-exports/intent/output.jsonl?X-Goog-Signature=mock';
	const ready = {
		export_id: exportId,
		status: 'ready',
		download_url: downloadUrl,
	};
	const transport = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(ready))
		.mockResolvedValueOnce(reply(ready));
	const download = jest.mocked(downloadPublicFile).mockResolvedValueOnce({
		bytes: new TextEncoder().encode('{"score":90}\n'),
		contentType: 'application/octet-stream',
		url: downloadUrl,
	});
	await expect(
		corsair.autobound.api.buyerIntent.getExport({ exportId }),
	).resolves.toEqual({ export_id: exportId, status: 'ready' });
	await expect(
		corsair.autobound.api.buyerIntent.downloadExport({ exportId }),
	).resolves.toMatchObject({
		filename: 'autobound-export.jsonl',
		contentType: 'application/x-ndjson',
		byteLength: 13,
	});
	expect(download).toHaveBeenCalledWith(downloadUrl);
	expect(transport.mock.calls.map(([url]) => String(url))).toEqual([
		`${BASE}/v1/buyer-intent/exports/${exportId}`,
		`${BASE}/v1/buyer-intent/exports/${exportId}`,
	]);
});

it('sends a partial alert schedule, a legacy signal alias and a buyer-intent limit', async () => {
	const request = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply({ alert: { id: 'al_7c6e0da7' } }))
		.mockResolvedValueOnce(reply({ type: 'sec-8k' }))
		.mockResolvedValueOnce(reply({ contacts: [] }));
	await corsair.autobound.api.alerts.update({
		id: 'al_7c6e0da7',
		schedule: { time: '10:00' },
	});
	await corsair.autobound.api.signals.getTypeHistory({ type: '8k' });
	await corsair.autobound.api.buyerIntent.searchContacts({
		topic_ids: ['b2b_2990'],
		limit: 5,
	});
	expect(JSON.parse(String(request.mock.calls[0]?.[1]?.body))).toEqual({
		schedule: { time: '10:00' },
	});
	expect(String(request.mock.calls[1]?.[0])).toBe(
		`${BASE}/v1/signals/types/8k/history`,
	);
	expect(JSON.parse(String(request.mock.calls[2]?.[1]?.body))).toEqual({
		topic_ids: ['b2b_2990'],
		limit: 5,
	});
});

it('sends explicit empty signal types to no-signal company search', async () => {
	const request = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply({ companies: [] }))
		.mockResolvedValueOnce(reply({ results: [] }));
	await corsair.autobound.api.companies.search({ signal_types: [] });
	await corsair.autobound.api.companies.previewSearch({ signal_types: [] });
	expect(
		request.mock.calls.map(([, init]) => JSON.parse(String(init?.body))),
	).toEqual([{ signal_types: [] }, { signal_types: [] }]);
});

it('does not retry the daily preview quota', async () => {
	const request = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		reply(
			{
				error: 'preview_rate_limited',
				message: 'Preview limit reached for this workspace today.',
			},
			429,
		),
	);
	await expect(
		corsair.autobound.api.companies.previewSearch({ signal_types: ['news'] }),
	).rejects.toMatchObject({ status: 429 });
	expect(request).toHaveBeenCalledTimes(1);
});

it('returns company IDs, ticker details and counted signal freshness', async () => {
	const ticker = { symbol: 'AAPL', exchange: 'NASDAQ', status: 'active' };
	const newest = '2026-12-11T00:00:00Z';
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply({ companies: [{ id: 'company_example' }] }))
		.mockResolvedValueOnce(reply({ ticker, signals: [] }))
		.mockResolvedValueOnce(
			reply({
				signal_types: [{ type: 'news', count: 1, newest_detected_at: newest }],
			}),
		);
	const companies = await corsair.autobound.api.companies.search({
		signal_types: [],
	});
	expect(companies.companies?.[0]?.id).toBe('company_example');
	await expect(
		corsair.autobound.api.companies.enrich({ ticker: 'AAPL' }),
	).resolves.toMatchObject({ ticker });
	await expect(
		corsair.autobound.api.signals.listTypes({
			include_counts: 'true',
			include_freshness: 'true',
		}),
	).resolves.toMatchObject({ signal_types: [{ newest_detected_at: newest }] });
});

it('accepts array and raw string forms on buyer-intent contact results', async () => {
	const contacts = [
		{
			contact: {
				skills: ['Example skill'],
				education: [{ name: 'Example school' }],
			},
		},
		{ contact: { skills: 'Example skill', education: null } },
	];
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(reply({ contacts }));
	await expect(
		corsair.autobound.api.buyerIntent.searchContacts({
			topic_ids: ['topic-example'],
		}),
	).resolves.toMatchObject({ contacts });
});

it('allows paging options when a search body is reused for counts', async () => {
	const transport = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply({ counts: {} }))
		.mockResolvedValueOnce(reply({ counts: {} }));
	const args = {
		limit: 20,
		offset: 40,
		cursor: 'opaque',
		include_total: true,
		signals_per_entity: 2,
		view: 'classic',
	};
	await corsair.autobound.api.companies.countSearch(args);
	await corsair.autobound.api.contacts.countSearch(args);
	expect(
		transport.mock.calls.map(([, options]) =>
			JSON.parse(String(options?.body)),
		),
	).toEqual([args, args]);
});

it('keeps provider retry information and rejects a failed response stream', async () => {
	const unreadable = reply({ contacts: [] });
	jest
		.spyOn(unreadable, 'text')
		.mockRejectedValue(new Error('Synthetic read failure'));
	const transport = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(unreadable)
		.mockResolvedValueOnce(
			reply({ message: 'Service unavailable' }, 503, { 'Retry-After': '20' }),
		);
	await expect(
		corsair.autobound.api.buyerIntent.searchContacts({
			topic_ids: ['topic-example'],
		}),
	).rejects.toThrow('response body could not be read');
	await expect(
		corsair.autobound.api.buyerIntent.searchContacts({
			topic_ids: ['topic-example'],
		}),
	).rejects.toMatchObject({ status: 503, retryAfter: 20000 });
	expect(transport).toHaveBeenCalledTimes(2);
});

it('masks a numeric API key echoed as a numeric result field', async () => {
	const client = createCorsair({ plugins: [autobound({ key: '792101' })] });
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply({ remaining: 100, echo: 792101 }));
	await expect(client.autobound.api.account.get({})).resolves.toMatchObject({
		echo: '[REDACTED]',
	});
});
