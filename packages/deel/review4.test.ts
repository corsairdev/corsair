// BATCH-Y review 4 (Y55-Y76) on Deel: which calls a 5xx may repeat, the
// Idempotency-Key kept and returned, the organization lookup's errors, signed
// links by Deel's own words, replace-style updates, JSON inside strings, and
// the 429 wait from Deel's real rate headers.
import { ApiError } from 'corsair/http';
import { sampleAnswer } from './__fixtures__/sample-answer';
import { createDeelTenantLinkResolver } from './auth';
import {
	DEEL_API_BASE,
	DEEL_MAX_TOTAL_RETRY_WAIT_MS,
	deelRetryWaitMs,
	makeDeelRequest,
} from './client';
import { createDeelOperation } from './endpoints';
import { deelEndpointMeta } from './endpoints/catalog';
import { deelDefinitions, deelOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import type { DeelContext } from './index';
import { sensitiveOptionsFor, withoutSensitive } from './sensitive';

const KEY = 'deel-test-token-8f2c71';
const context = {
	key: KEY,
	authType: 'api_key',
	options: {},
	db: {},
	$getAccountId: async () => '',
	// `unknown` because a test context fills only the fields the endpoints read.
} as unknown as DeelContext;

afterEach(() => jest.restoreAllMocks());

function operation(id: string) {
	const found = deelOperations.find((candidate) => candidate.id === id);
	if (!found) throw new Error(`no operation ${id}`);
	return found;
}

function serverError(id: string): ApiError {
	const { method, path } = operation(id);
	return new ApiError(
		{ method, url: path },
		{
			url: `${DEEL_API_BASE}${path}`,
			ok: false,
			status: 503,
			statusText: 'Service Unavailable',
			body: {},
		},
		'Service Unavailable',
	);
}

describe('5xx retries are a per-operation flag (Y61, Y67)', () => {
	it.each([
		['people.list', 2],
		['eorHiring.calculateCost', 2],
		['timeOffs.validate', 2],
		['intents.createEorHire', 2],
		['payments.payStatement', 2],
		['adjustments.create', 0],
		['adjustments.delete', 0],
		['webhooks.create', 0],
	])('%s: %i retries', async (id, retries) => {
		const error = serverError(id);
		expect(errorHandlers.SERVER_ERROR.match(error)).toBe(true);
		await expect(errorHandlers.SERVER_ERROR.handler(error)).resolves.toEqual(
			expect.objectContaining({ maxRetries: retries }),
		);
	});
});

describe('Idempotency-Key (Y70)', () => {
	const id = 'intents.cancelChildAccountOnboarding';
	const input = () => ({ intent_id: 'intent-5c2e' });

	function keySent(call: jest.SpyInstance): string | null {
		const init = call.mock.calls.at(-1)?.[1] as RequestInit | undefined;
		return new Headers(init?.headers).get('idempotency-key');
	}

	function failWith(status: number, body: unknown) {
		return jest.spyOn(globalThis, 'fetch').mockImplementation(
			async () =>
				new Response(JSON.stringify(body), {
					status,
					headers: { 'content-type': 'application/json' },
				}),
		);
	}

	it('keeps one key for retries of the same call and makes a new one per call', async () => {
		const fetchMock = failWith(503, { errors: [{ message: 'Try again' }] });
		const run = createDeelOperation(id);
		const same = input();
		await run(context, same as never).catch(() => undefined);
		const first = keySent(fetchMock);
		await run(context, same as never).catch(() => undefined);
		expect(keySent(fetchMock)).toBe(first);
		await run(context, input() as never).catch(() => undefined);
		expect(keySent(fetchMock)).not.toBe(first);
		expect(first).toMatch(/^[0-9a-f-]{36}$/);
	});

	it('sends the caller key as given', async () => {
		const fetchMock = failWith(503, { errors: [{ message: 'Try again' }] });
		await createDeelOperation(id)(context, {
			...input(),
			idempotency_key: 'hire-7a1c',
		} as never).catch(() => undefined);
		expect(keySent(fetchMock)).toBe('hire-7a1c');
	});

	it('names the key in an error after the send, and next to a landed answer', async () => {
		failWith(503, { errors: [{ message: 'Try again' }] });
		const failed = await createDeelOperation(id)(context, {
			...input(),
			idempotency_key: 'hire-7a1c',
		} as never).catch((error: unknown) => error);
		expect(failed).toBeInstanceOf(ApiError);
		expect((failed as Error).message).toContain('Idempotency-Key hire-7a1c');
		expect(failed).toHaveProperty('idempotencyKey', 'hire-7a1c');

		// A 2xx of another shape landed: it comes back with the key, not as an error (Y90).
		jest.restoreAllMocks();
		failWith(200, { data: 'not an intent' });
		const landed = await createDeelOperation(id)(context, {
			...input(),
			idempotency_key: 'hire-7a1c',
		} as never);
		expect(landed).toMatchObject({
			landed: true,
			status: '2xx',
			answer: { data: 'not an intent' },
			idempotency_key: 'hire-7a1c',
		});
	});

	it('returns the key it sent next to the answer', async () => {
		const body = sampleAnswer(operation(id).output);
		const fetchMock = jest.spyOn(globalThis, 'fetch').mockImplementation(
			async () =>
				new Response(JSON.stringify(body), {
					status: 200,
					headers: { 'content-type': 'application/json' },
				}),
		);
		const answer = await createDeelOperation(id)(context, input() as never);
		expect(answer).toHaveProperty('idempotency_key', keySent(fetchMock));
	});

	it('documents the key in each answer it comes back in', () => {
		for (const idempotent of [
			'intents.cancelChildAccountOnboarding',
			'intents.createChildAccountOnboarding',
			'intents.createEorHire',
			'intents.runChildAccountOnboardingAction',
			'payments.payStatement',
		]) {
			const ref = String(
				(operation(idempotent).output as { $ref?: string }).$ref,
			);
			const answer = deelDefinitions[ref.split('/').pop() ?? ''] as {
				properties?: Record<string, unknown>;
			};
			expect(Object.keys(answer.properties ?? {})).toContain('idempotency_key');
		}
	});
});

describe('organization lookup after sign-in (Y75)', () => {
	function answers(...responses: Response[]) {
		const fetchMock = jest.spyOn(globalThis, 'fetch');
		for (const response of responses) fetchMock.mockResolvedValueOnce(response);
		return fetchMock;
	}
	const json = (status: number, body: unknown) =>
		new Response(JSON.stringify(body), {
			status,
			headers: { 'content-type': 'application/json' },
		});

	it('tries a 503 again, then links the organization', async () => {
		const fetchMock = answers(
			json(503, { errors: [{ message: 'Unavailable' }] }),
			json(200, { data: [{ id: 'org-41b7' }] }),
		);
		await expect(
			createDeelTenantLinkResolver(
				'deel-client-id',
				[0, 0],
			)({
				access_token: 'fresh-access',
			} as never),
		).resolves.toEqual({ linkType: 'organization_id', externalId: 'org-41b7' });
		expect(fetchMock).toHaveBeenCalledTimes(2);
	});

	it("throws Deel's status and reason once the tries run out", async () => {
		answers(
			json(503, { error: 'Service unavailable' }),
			json(503, { error: 'Service unavailable' }),
			json(503, { error: 'Service unavailable' }),
		);
		await expect(
			createDeelTenantLinkResolver(
				'deel-client-id',
				[0, 0],
			)({
				access_token: 'fresh-access',
			} as never),
		).rejects.toThrow('Deel organization lookup 503: Service unavailable');
	});

	it('keeps an OAuth error code and description', async () => {
		answers(
			json(401, {
				error: 'invalid_token',
				error_description: 'The access token expired',
			}),
		);
		await expect(
			createDeelTenantLinkResolver(
				'deel-client-id',
				[0, 0],
			)({
				access_token: 'fresh-access',
			} as never),
		).rejects.toThrow(
			'Deel organization lookup 401: The access token expired (invalid_token)',
		);
	});
});

describe('signed links found by what Deel calls them (Y62, Y32, Y54)', () => {
	const signed =
		'https://deel-files.s3.amazonaws.com/a.pdf?X-Amz-Signature=3f9a&X-Amz-Expires=300';

	// Review 5, item 7: the link leaves the answer, signed or not (Deel calls
	// each one short-lived or time-limited), the read stays a read, and a
	// download op returns the file (transfers.test.ts, review8.test.ts).
	const plain = 'https://files.example.com/d/7f3c2a/file.pdf';
	it.each([
		[
			'eorHiring.listBenefits',
			{ data: [{ providers: [{ attachments: [{ id: 'a-1', url: plain }] }] }] },
			{ data: [{ providers: [{ attachments: [{ id: 'a-1' }] }] }] },
		],
		[
			'immigration.getRightToWorkDocument',
			{ data: { document: { id: 'd-1', download_link: [plain] } } },
			{ data: { document: { id: 'd-1' } } },
		],
		[
			'immigration.listWorkerDocuments',
			{ data: { identity_document: { id: 'd-2', download_link: [plain] } } },
			{ data: { identity_document: { id: 'd-2' } } },
		],
		[
			'timeTrackingTimesheets.get',
			{ data: { file_data: { file_name: 'week.csv', download_url: plain } } },
			{ data: { file_data: { file_name: 'week.csv' } } },
		],
		[
			'invoiceAdjustments.get',
			{ data: { attachment: { filename: 'r.pdf', download_url: plain } } },
			{ data: { attachment: { filename: 'r.pdf' } } },
		],
		[
			'invoiceAdjustments.list',
			{ data: [{ attachment: { filename: 'r.pdf', download_url: plain } }] },
			{ data: [{ attachment: { filename: 'r.pdf' } }] },
		],
		[
			'timesheets.list',
			{ data: [{ attachment: { filename: 't.pdf', download_url: plain } }] },
			{ data: [{ attachment: { filename: 't.pdf' } }] },
		],
		[
			'timesheets.listForContract',
			{ data: [{ attachment: { filename: 't.pdf', download_url: plain } }] },
			{ data: [{ attachment: { filename: 't.pdf' } }] },
		],
		[
			'atsAttachments.list',
			{ data: [{ id: 'f-1', file_name: 'cv.pdf', url: plain }] },
			{ data: [{ id: 'f-1', file_name: 'cv.pdf' }] },
		],
	])('%s drops its file link and stays a read', (id, answer, kept) => {
		expect(withoutSensitive(answer, sensitiveOptionsFor(id))).toEqual(kept);
		expect(
			deelEndpointMeta[id as keyof typeof deelEndpointMeta].riskLevel,
		).toBe('read');
	});

	it('keeps a plain `url` where it is no file link', () => {
		expect(
			withoutSensitive(
				{ data: [{ id: 'j-1', url: plain }] },
				sensitiveOptionsFor('atsJobs.list'),
			),
		).toEqual({ data: [{ id: 'j-1', url: plain }] });
	});

	it('drops the same link from any other answer', () => {
		expect(
			withoutSensitive(
				{ data: { url: signed, id: 'c-1' } },
				sensitiveOptionsFor('contracts.get'),
			),
		).toEqual({ data: { id: 'c-1' } });
	});
});

describe('updates that replace a set need approval (Y73, Y29)', () => {
	it.each([
		'atsCandidates.setTags',
		'contractCustomFields.setForContract',
		'workerRelations.setChild',
		'workerRelations.setChildByExternalId',
		'positions.applyChanges',
		'people.setDepartment',
	])('%s is destructive', (id) => {
		expect(
			deelEndpointMeta[id as keyof typeof deelEndpointMeta].riskLevel,
		).toBe('destructive');
	});
});

describe('the personal data filter (Y42, Y66)', () => {
	it('checks JSON sent as text and writes it back as text', () => {
		const form = JSON.stringify({
			answers: [{ ssn: '123-45-6789', name: 'Lena' }],
		});
		const cleaned = withoutSensitive(
			{
				data: { referral_form_submission: { form_builder_stringified: form } },
			},
			{},
		) as {
			data: { referral_form_submission: { form_builder_stringified: string } };
		};
		const text = cleaned.data.referral_form_submission.form_builder_stringified;
		expect(typeof text).toBe('string');
		expect(JSON.parse(text)).toEqual({ answers: [{ name: 'Lena' }] });
	});

	it('leaves other text alone', () => {
		expect(withoutSensitive({ value: '[not json' }, {})).toEqual({
			value: '[not json',
		});
		expect(withoutSensitive({ value: '{"a": 1}' }, {})).toEqual({
			value: '{"a": 1}',
		});
	});

	it('refuses an answer nested too deep to check', () => {
		let nested: Record<string, unknown> = { ssn: '123-45-6789' };
		for (let level = 0; level < 70; level++) nested = { inner: nested };
		expect(() => withoutSensitive(nested, {})).toThrow(
			'nested more than 64 levels deep',
		);
	});
});

describe('429 waits (Y64, Y72)', () => {
	function limited(retryAfter?: number) {
		return new ApiError(
			{ method: 'GET', url: '/people' },
			{
				url: `${DEEL_API_BASE}/people`,
				ok: false,
				status: 429,
				statusText: 'Too Many Requests',
				body: {},
			},
			'Too Many Requests',
			retryAfter === undefined ? undefined : { retryAfter },
		);
	}

	it('keeps all of one call’s waits within a minute', () => {
		expect(DEEL_MAX_TOTAL_RETRY_WAIT_MS).toBe(60_000);
		expect(deelRetryWaitMs(limited(40_000), 2, 40_000)).toBeUndefined();
		expect(deelRetryWaitMs(limited(), 3, 3_000)).toBe(4_000);
		expect(deelRetryWaitMs(limited(), 3, 57_000)).toBeUndefined();
	});

	it('waits seconds, not years, on Deel’s epoch x-ratelimit-reset', async () => {
		const waits: number[] = [];
		jest.spyOn(globalThis, 'setTimeout').mockImplementation(((
			done: () => void,
			ms?: number,
		) => {
			waits.push(ms ?? 0);
			done();
			return 0;
		}) as never);
		const reset = String(Math.floor(Date.now() / 1000) + 2);
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				new Response(
					JSON.stringify({ errors: [{ message: 'Too many requests' }] }),
					{
						status: 429,
						headers: {
							'content-type': 'application/json',
							'x-ratelimit-limit': '5',
							'x-ratelimit-remaining': '0',
							'x-ratelimit-reset': reset,
						},
					},
				),
			)
			.mockResolvedValueOnce(
				new Response(JSON.stringify({ data: [] }), {
					status: 200,
					headers: { 'content-type': 'application/json' },
				}),
			);
		await makeDeelRequest({ key: KEY, options: {} }, {
			method: 'GET',
			path: '/people',
			headers: {},
		} as never);
		const retryWaits = waits.filter((ms) => ms > 0);
		expect(retryWaits).toHaveLength(1);
		expect(retryWaits[0]).toBeGreaterThan(0);
		expect(retryWaits[0]).toBeLessThanOrEqual(3_000);
	});
});

describe('secret-looking answer fields (Y27 addendum)', () => {
	// otp, pin, passcode, password, signature, and names ending in key, token or
	// secret, at any depth and in every union member.
	const SECRET_NAME =
		/(^|_)(otp|pin|passcode|password|signature)($|_)|(key|token|secret)s?$/i;
	// None of these is a credential. The *_signature fields hold the signer's
	// typed name. `one_time_secret` is the claim handle of the caller's own
	// upload, which adjustments, imports and registration documents take
	// (files.upload). `pin_lock_removal` is a device check, the keys are form,
	// policy and grouping field names, and `idempotency_key` is the key the
	// plugin sent.
	const KNOWN = [
		'category_key',
		'client_signature',
		'compare_key',
		'contractor_signature',
		'display_key',
		'employee_signature',
		'eor_signature',
		'grouping_key',
		'idempotency_key',
		'key',
		'left_field_key',
		'missing_keys',
		'one_time_secret',
		'pin_lock_removal',
		'right_field_key',
		'signature',
		'worker_signature',
	];

	it('finds only the known non-secret fields in any answer', () => {
		const found = new Set<string>();
		// `unknown` because the schema is a raw JSON Schema node.
		const visit = (node: unknown, seen: readonly string[]) => {
			if (typeof node !== 'object' || node === null) return;
			const schema = node as Record<string, unknown>;
			if (typeof schema.$ref === 'string') {
				const name = schema.$ref.split('/').pop() ?? '';
				if (seen.includes(name)) return;
				visit(deelDefinitions[name], [...seen, name]);
				return;
			}
			for (const key of ['allOf', 'anyOf', 'oneOf'] as const) {
				const members = schema[key];
				if (Array.isArray(members)) {
					for (const member of members) visit(member, seen);
				}
			}
			const properties = schema.properties;
			if (typeof properties === 'object' && properties !== null) {
				for (const [name, inner] of Object.entries(properties)) {
					if (SECRET_NAME.test(name)) found.add(name);
					visit(inner, seen);
				}
			}
			visit(schema.items, seen);
			visit(schema.additionalProperties, seen);
		};
		for (const answer of deelOperations) visit(answer.output, []);
		expect([...found].sort()).toEqual(KNOWN);
	});
});
