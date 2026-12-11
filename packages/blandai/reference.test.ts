import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { resolveBlandaiBaseUrl } from './client';
import { blandaiEndpointMeta } from './endpoints/catalog';
import { blandaiOperations } from './endpoints/manifest';
import { blandai } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const KEY = 'org_test_bland_key_0001';
const api = createCorsair({ plugins: [blandai({ key: KEY })] }).blandai.api;
const BASE = 'https://api.bland.ai';
// The call id in Bland's "Call Details" example.
const CALL = 'c5f6b7e8-1a2b-4c3d-9e8f-0a1b2c3d4e5f';

afterEach(() => jest.restoreAllMocks());

function expectCall(
	method: string,
	url: string,
	response: Response,
	check?: (body: unknown, headers: Headers) => void,
) {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(async (input, init) => {
			const actual = new URL(String(input));
			const expected = new URL(url);
			actual.searchParams.sort();
			expected.searchParams.sort();
			expect(actual.href).toBe(expected.href);
			expect(init?.method).toBe(method);
			const headers = new Headers(init?.headers);
			check?.(
				typeof init?.body === 'string' ? JSON.parse(init.body) : init?.body,
				headers,
			);
			return response;
		});
}

async function failure(promise: Promise<unknown>): Promise<ApiError> {
	try {
		await promise;
	} catch (error) {
		if (error instanceof ApiError) return error;
		throw error;
	}
	throw new Error('expected the call to fail');
}

const sent = {
	status: 'success',
	message: 'Call successfully queued.',
	call_id: CALL,
	batch_id: null,
};

// API reference "Authentication": the key goes in `Authorization` as is; only
// OAuth client-credentials tokens take `Bearer`.
it('sends a call with the raw key in Authorization', async () => {
	expectCall(
		'POST',
		`${BASE}/v1/calls`,
		Response.json(sent),
		(body, headers) => {
			expect(headers.get('Authorization')).toBe(KEY);
			expect(body).toEqual({
				phone_number: '+14155550100',
				task: 'Confirm the appointment for tomorrow at 10am.',
				voice: 'maya',
				max_duration: 5,
			});
		},
	);
	await expect(
		api.calls.send({
			phone_number: '+14155550100',
			task: 'Confirm the appointment for tomorrow at 10am.',
			voice: 'maya',
			max_duration: 5,
		}),
	).resolves.toEqual(sent);
});

// A 429 on Send Call can mean the plan's daily cap is spent: one attempt, no
// waiting. A read is retried.
it('sends a call once on a 429 and retries a read', async () => {
	const limited = () =>
		Response.json(
			{ status: 'error', message: 'Daily call limit reached' },
			{ status: 429 },
		);
	const fetch = jest.spyOn(globalThis, 'fetch');
	fetch.mockImplementationOnce(async () => limited());
	const error = await failure(
		api.calls.send({ phone_number: '+14155550100', task: 'Hello' }),
	);
	expect(error.status).toBe(429);
	expect(error.message).toBe('Bland 429: Daily call limit reached');
	expect(fetch).toHaveBeenCalledTimes(1);

	fetch.mockReset();
	fetch
		.mockImplementationOnce(async () => limited())
		.mockImplementationOnce(async () => Response.json({ vectors: [] }));
	await expect(api.vectorStores.list({})).resolves.toEqual({ vectors: [] });
	expect(fetch).toHaveBeenCalledTimes(2);
});

// X59: a Retry-After past 60 s (an hourly or daily cap) is not waited out.
it('fails at once on a 429 whose Retry-After is over a minute', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () =>
			Response.json(
				{ status: 'error', message: 'Rate limit exceeded' },
				{ status: 429, headers: { 'Retry-After': '3600' } },
			),
		);
	fetch.mockClear();
	const error = await failure(api.vectorStores.list({}));
	expect(error.status).toBe(429);
	expect(error.retryAfter).toBe(3_600_000);
	expect(fetch).toHaveBeenCalledTimes(1);
});

// X64: emails and phone numbers stay out of errors, sent by this call or not.
it('removes emails and phone numbers from error messages', async () => {
	expectCall(
		'GET',
		`${BASE}/v1/calls/${CALL}`,
		Response.json(
			{
				status: 'error',
				message:
					'Call to +14155550123 blocked; owner ops@example.com, (415) 555-0199',
			},
			{ status: 403 },
		),
	);
	const error = await failure(api.calls.get({ call_id: CALL }));
	expect(error.message).toBe(
		'Bland 403: Call to [REDACTED] blocked; owner [REDACTED], [REDACTED]',
	);
	expect(JSON.stringify(error.body)).not.toMatch(/555|example\.com/);
});

// The contact scan is linear: a long body with a stray `@` can't stall the error path.
it('scans a long error body for contacts in linear time', async () => {
	const filler = 'a'.repeat(200_000);
	expectCall(
		'GET',
		`${BASE}/v1/calls/${CALL}`,
		Response.json(
			{ status: 'error', message: `${filler}@ ${filler} x@y` },
			{ status: 403 },
		),
	);
	const started = Date.now();
	const error = await failure(api.calls.get({ call_id: CALL }));
	expect(Date.now() - started).toBeLessThan(process.env.CI ? 10_000 : 2000);
	expect(error.status).toBe(403);
});

// X31: a 5xx is retried on reads only; sip.generatePassword is a GET that makes a new password.
it('retries a 5xx on a read but not on a GET that makes something', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	fetch.mockClear();
	fetch
		.mockImplementationOnce(async () =>
			Response.json({ status: 'error', message: 'Internal' }, { status: 500 }),
		)
		.mockImplementationOnce(async () => Response.json({ prompts: [] }));
	await expect(api.prompts.list({})).resolves.toEqual({ prompts: [] });
	expect(fetch).toHaveBeenCalledTimes(2);

	fetch.mockReset();
	fetch.mockImplementation(async () =>
		Response.json({ status: 'error', message: 'Internal' }, { status: 500 }),
	);
	await expect(api.sip.generatePassword({})).rejects.toThrow('Bland 500');
	expect(fetch).toHaveBeenCalledTimes(1);
});

// API reference "Call Details": GET /v1/calls/{call_id}; `encrypted_key` is a header.
it('reads a call, sending encrypted_key as a header', async () => {
	const call = {
		call_id: CALL,
		call_length: 1.2,
		completed: true,
		status: 'completed',
		to: '+14155550100',
		from: '+14155550199',
		transcripts: [
			{
				id: 1,
				created_at: '2026-12-08T10:00:01Z',
				text: 'Hello',
				user: 'assistant',
				c_id: CALL,
			},
		],
	};
	expectCall(
		'GET',
		`${BASE}/v1/calls/${CALL}`,
		Response.json(call),
		(body, headers) => {
			expect(body).toBeUndefined();
			expect(headers.get('encrypted_key')).toBe('twilio-key-ref');
		},
	);
	await expect(
		api.calls.get({ call_id: CALL, encrypted_key: 'twilio-key-ref' }),
	).resolves.toEqual(call);
});

// #3227 review: a header value the call sent (`encrypted_key`, a Twilio key
// reference) quoted back in an error body is scrubbed like body values.
it('scrubs a sent header value that an error body quotes back', async () => {
	expectCall(
		'GET',
		`${BASE}/v1/calls/${CALL}`,
		Response.json(
			{
				status: 'error',
				message: 'encrypted_key twilio-key-ref-7f3a9c is not valid',
			},
			{ status: 403 },
		),
	);
	const error = await failure(
		api.calls.get({ call_id: CALL, encrypted_key: 'twilio-key-ref-7f3a9c' }),
	);
	expect(error.status).toBe(403);
	expect(error.message).toBe(
		'Bland 403: encrypted_key [REDACTED] is not valid',
	);
	expect(JSON.stringify(error.body)).not.toContain('twilio-key-ref-7f3a9c');
});

it('sends idempotency_key, include_text and org_id as Bland header names', async () => {
	const accepted = {
		data: {
			status: 'processing',
			message: 'Message accepted',
			conversation_id: 'conv_1',
		},
		errors: null,
	};
	expectCall(
		'POST',
		`${BASE}/v1/sms/send`,
		Response.json(accepted),
		(body, headers) => {
			expect(headers.get('idempotency-key')).toBe('retry-1');
			expect(body).toEqual({
				user_number: '+14155550100',
				agent_number: '+14155550199',
				agent_message: 'Your order shipped.',
			});
		},
	);
	await expect(
		api.sms.send({
			idempotency_key: 'retry-1',
			user_number: '+14155550100',
			agent_number: '+14155550199',
			agent_message: 'Your order shipped.',
		}),
	).resolves.toEqual(accepted);

	expectCall(
		'GET',
		`${BASE}/v1/knowledgebases`,
		Response.json({ vectors: [] }),
		(_, headers) => {
			expect(headers.get('include-text')).toBe('true');
		},
	);
	await api.vectorStores.list({ include_text: true });

	expectCall(
		'GET',
		`${BASE}/v1/calls/active`,
		Response.json({ data: [] }),
		(_, headers) => {
			expect(headers.get('x-bland-org-id')).toBe('org_1');
		},
	);
	await api.calls.listActive({ org_id: 'org_1' });
});

// v2 errors: `{ data: null, errors: [{ error, message }] }`; v1: `{ status, message }`.
it("keeps Bland's error message and v2 error code", async () => {
	expectCall(
		'GET',
		`${BASE}/v2/tools`,
		Response.json(
			{
				data: null,
				errors: [{ error: 'NOT_FOUND', message: 'Tool not found' }],
			},
			{ status: 404 },
		),
	);
	const v2 = await failure(api.tools.list({}));
	expect(v2.status).toBe(404);
	expect(v2.message).toBe('Bland 404: Tool not found (NOT_FOUND)');

	expectCall(
		'GET',
		`${BASE}/v1/calls/${CALL}`,
		Response.json(
			{ status: 'error', message: 'Call not found' },
			{ status: 404 },
		),
	);
	const v1 = await failure(api.calls.get({ call_id: CALL }));
	expect(v1.message).toBe('Bland 404: Call not found');
	// The key never reaches the error.
	expect(JSON.stringify(v1)).not.toContain(KEY);
});

// "Delete Alarm" answers `204 No Content`.
it('returns success for a 204 delete', async () => {
	expectCall(
		'DELETE',
		`${BASE}/v1/alarms/alarm_1`,
		new Response(null, { status: 204 }),
	);
	await expect(api.alarms.delete({ id: 'alarm_1' })).resolves.toEqual({
		success: true,
	});
});

// "Audio Recording": GET /v1/recordings/{call_id} returns the WAV file.
it('returns a recording as a file', async () => {
	const wav = new Uint8Array([0x52, 0x49, 0x46, 0x46, 0x24, 0, 0, 0]);
	expectCall(
		'GET',
		`${BASE}/v1/recordings/${CALL}`,
		new Response(wav, { headers: { 'content-type': 'audio/wav' } }),
	);
	const file = await api.calls.getRecording({ call_id: CALL });
	expect(file).toMatchObject({
		contentType: 'audio/wav',
		byteLength: wav.byteLength,
	});
});

// Live 2026-12-08: GET /v1/pathway answers a bare JSON array (`[]` on a new
// account); the page's fields describe one pathway.
it('lists pathways as an array', async () => {
	expectCall('GET', `${BASE}/v1/pathway`, Response.json([]));
	await expect(api.pathways.list({})).resolves.toEqual([]);
	const pathway = {
		name: 'corsair-plugin-test',
		description: null,
		nodes: [
			{ id: '1', type: 'Default', data: { name: 'Start', isStart: true } },
		],
		edges: [],
	};
	expectCall('GET', `${BASE}/v1/pathway`, Response.json([pathway]));
	await expect(api.pathways.list({})).resolves.toEqual([pathway]);
});

// Live 2026-12-08: block rule ids are UUID strings (the pages show numbers).
it('creates and deletes a block rule with a string id', async () => {
	const BLOCK = '7c1e2d3f-4a5b-4c6d-8e9f-0a1b2c3d4e5f';
	const rule = {
		id: BLOCK,
		blocked_number: '+12025550143',
		is_global: true,
		inbound_number: null,
		org_id: '9f8e7d6c-5b4a-4321-8fed-cba987654321',
		reason: 'corsair-plugin-test',
		is_active: true,
		created_at: '2026-12-09T00:05:00.000Z',
		updated_at: '2026-12-09T00:05:00.000Z',
	};
	const created = { data: { blocks: [rule] }, errors: null };
	expectCall('POST', `${BASE}/v1/blocked_numbers`, Response.json(created));
	await expect(
		api.blockedNumbers.create({
			numbers: ['+12025550143'],
			is_global: true,
			reason: 'corsair-plugin-test',
		}),
	).resolves.toEqual(created);
	// Edit Block Rule needs is_active (live 400 without it): refused before sending.
	const fetch = jest.spyOn(globalThis, 'fetch').mockImplementation(async () => {
		throw new Error('no request expected');
	});
	fetch.mockClear();
	await expect(
		api.blockedNumbers.update({ block_id: BLOCK, reason: 'paused' } as never),
	).rejects.toThrow('is_active');
	expect(fetch).not.toHaveBeenCalled();
	fetch.mockRestore();
	expectCall(
		'POST',
		`${BASE}/v1/blocked_numbers/${BLOCK}/edit`,
		Response.json({ data: { ...rule, is_active: false }, errors: null }),
		(body) => expect(body).toEqual({ reason: 'paused', is_active: false }),
	);
	await api.blockedNumbers.update({
		block_id: BLOCK,
		reason: 'paused',
		is_active: false,
	});
	const deleted = {
		data: {
			message: 'Block rule deleted successfully',
			deleted_block_id: BLOCK,
		},
		errors: null,
	};
	expectCall(
		'DELETE',
		`${BASE}/v1/blocked_numbers/${BLOCK}`,
		Response.json(deleted),
	);
	await expect(api.blockedNumbers.delete({ block_id: BLOCK })).resolves.toEqual(
		deleted,
	);
});

describe('regions', () => {
	const region = (tenantId: string, options: object, stored?: string) =>
		resolveBlandaiBaseUrl({
			key: KEY,
			tenantId,
			options,
			keys: { get_region: async () => stored },
		});

	it('sends the default tenant to its region option', async () => {
		const eu = createCorsair({
			plugins: [blandai({ key: KEY, region: 'eu' })],
		}).blandai.api;
		expectCall(
			'GET',
			'https://eu.api.bland.ai/v1/prompts',
			Response.json({ prompts: [] }),
		);
		await eu.prompts.list({});
	});

	it("uses another tenant's stored region, not the default tenant's option", async () => {
		await expect(region('acme', { region: 'eu' }, 'asia')).resolves.toBe(
			'https://asia.api.bland.ai',
		);
		await expect(region('acme', { region: 'eu' })).resolves.toBe(BASE);
		await expect(region('default', {}, 'CA')).resolves.toBe(
			'https://ca.api.bland.ai',
		);
	});

	it("refuses a region that is not one of Bland's", async () => {
		await expect(region('acme', {}, 'evil.example.com')).rejects.toThrow(
			'Bland stored region must be us, eu, ca or asia',
		);
		await expect(region('default', { region: 'mars' })).rejects.toThrow(
			'Bland region option must be us, eu, ca or asia',
		);
	});

	it('ignores the baseUrl option for other tenants', async () => {
		await expect(
			region('acme', { baseUrl: 'https://proxy.example.com' }),
		).resolves.toBe(BASE);
		await expect(
			region('default', { baseUrl: 'https://proxy.example.com/' }),
		).resolves.toBe('https://proxy.example.com');
	});
});

describe('operations', () => {
	const ids = new Set(blandaiOperations.map((o) => o.id));
	const routes = new Set(blandaiOperations.map((o) => `${o.method} ${o.path}`));

	it('covers the API reference, without the routes left out', () => {
		expect(ids.size).toBe(452);
		for (const route of [
			'POST /v1/agent/onboarding/start',
			'GET /v1/agent/onboarding/poll',
			'POST /v1/sms/toggle',
			'POST /v2/agents/migrate/stream',
			// Retired: 404 or 403 DEPRECATED_FINAL live (2026-12-08).
			'GET /v1/campaigns',
			'GET /v1/subaccounts',
			'GET /v1/outbound',
		]) {
			expect(routes.has(route)).toBe(false);
		}
	});

	it.each([
		'calls.send',
		'calls.stop',
		'calls.analyze',
		'sms.send',
		'sms.sendBatch',
		'batches.create',
		'numbers.purchase',
		'dialingPools.list',
		'sip.generatePassword',
		'tts.synthesize',
		// X63: they point a live number's or agent's events at a caller's URL.
		'numbers.update',
		'sms.updateWebhook',
		'webAgents.update',
	])('marks %s destructive (sends, spends or reveals a secret)', (id) => {
		expect(
			blandaiEndpointMeta[id as keyof typeof blandaiEndpointMeta]?.riskLevel,
		).toBe('destructive');
	});

	// apiKeys.list returns each key's first 14 characters only (live 2026-12-08).
	it.each([
		'contacts.find',
		'evalRuns.estimate',
		'calls.list',
		'calls.get',
		'apiKeys.list',
	])('marks %s read', (id) => {
		expect(
			blandaiEndpointMeta[id as keyof typeof blandaiEndpointMeta]?.riskLevel,
		).toBe('read');
	});
});

it('uses the plugin key for the default tenant and the stored key for others', async () => {
	const plugin = blandai({
		key: 'factory-key',
		webhookSecret: 'option-secret',
	});
	const build = plugin.keyBuilder;
	if (!build) throw new Error('blandai has no keyBuilder');
	type BuilderContext = Parameters<typeof build>[0];
	// A key-builder context carries only what keyBuilder reads.
	const stored = (tenantId: string) =>
		({
			tenantId,
			options: plugin.options,
			keys: {
				get_api_key: async () => 'stored-key',
				get_webhook_signature: async () => 'stored-secret',
			},
		}) as unknown as BuilderContext;
	await expect(build(stored('default'), 'endpoint')).resolves.toBe(
		'factory-key',
	);
	await expect(build(stored('acme'), 'endpoint')).resolves.toBe('stored-key');
	await expect(build(stored('default'), 'webhook')).resolves.toBe(
		'option-secret',
	);
	await expect(build(stored('acme'), 'webhook')).resolves.toBe('stored-secret');
});
