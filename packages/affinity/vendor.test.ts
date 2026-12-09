// Literal requests and responses from Affinity's API v2 reference (developer.affinity.co,
// version 2026-09-17): methods, URLs, bodies and example payloads copied from the docs.
import { ApiError } from 'corsair/http';
import { AFFINITY_UPLOAD_MAX_BYTES } from './client';
import { createAffinityOperation } from './endpoints';
import { affinityEndpointMeta } from './endpoints/catalog';
import type { AffinityContext } from './index';

const KEY = 'aff-test-key-7f3c2a';

type Sent = { url: string; method: string; headers: Headers; body: unknown };
let sent: Sent[] = [];

function context(): AffinityContext {
	return {
		key: KEY,
		options: {},
		db: {},
		$getAccountId: async () => '',
	} as unknown as AffinityContext;
}

function respond(
	...replies: Array<[number, unknown, Record<string, string>?]>
) {
	let call = 0;
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const request = input instanceof Request ? input : undefined;
		sent.push({
			url: String(request?.url ?? input),
			method: String(init?.method ?? request?.method ?? 'GET'),
			headers: new Headers(init?.headers ?? request?.headers),
			body: init?.body,
		});
		const [status, body, headers = {}] = replies[
			Math.min(call++, replies.length - 1)
		] ?? [204, undefined];
		return body === undefined
			? new Response(null, { status, headers })
			: new Response(JSON.stringify(body), {
					status,
					headers: { 'content-type': 'application/json', ...headers },
				});
	});
}

beforeEach(() => {
	sent = [];
});
afterEach(() => jest.restoreAllMocks());

describe('Affinity API v2, literal docs examples', () => {
	it('sends the key as a Bearer token and pins the API version', async () => {
		respond([
			200,
			{
				grant: {
					createdAt: '2023-01-01T00:00:00Z',
					scopes: ['api'],
					type: 'api-key',
				},
				user: {
					id: 1,
					firstName: 'John',
					lastName: 'Smith',
					emailAddress: 'john.smith@contoso.com',
				},
				tenant: { id: 1, name: 'Contoso Ltd.', subdomain: 'contoso' },
			},
		]);
		await createAffinityOperation('auth.getCurrentUser')(context(), {});
		expect(sent).toHaveLength(1);
		expect(sent[0]?.method).toBe('GET');
		expect(sent[0]?.url).toBe('https://api.affinity.co/v2/auth/whoami');
		expect(sent[0]?.headers.get('authorization')).toBe(`Bearer ${KEY}`);
		expect(sent[0]?.headers.get('x-affinity-api-version')).toBe('2026-09-17');
	});

	it('follows the cursor from pagination.nextUrl to the next page of persons', async () => {
		respond(
			[
				200,
				{
					data: [
						{
							id: 1,
							firstName: 'Jane',
							lastName: 'Smith',
							primaryEmailAddress: 'jane.smith@northpointvc.com',
							emailAddresses: ['jane.smith@northpointvc.com'],
							type: 'internal',
							fields: [],
						},
					],
					pagination: {
						prevUrl: null,
						nextUrl:
							'https://api.affinity.co/v2/persons?cursor=ICAgICAgIGFmdGVyOjo6NA',
					},
				},
			],
			[
				200,
				{
					data: [
						{
							id: 2,
							firstName: 'Michael',
							lastName: 'Torres',
							primaryEmailAddress: 'm.torres@northpointvc.com',
							emailAddresses: ['m.torres@northpointvc.com'],
							type: 'external',
							fields: [],
						},
					],
					pagination: {
						prevUrl:
							'https://api.affinity.co/v2/persons?cursor=ICAgICAgYmVmb3JlOjo6Nw',
						nextUrl: null,
					},
				},
			],
		);
		const list = createAffinityOperation('persons.list');
		const first = await list(context(), { limit: 1 });
		const next = new URL(String(first.pagination?.nextUrl)).searchParams.get(
			'cursor',
		);
		expect(next).toBe('ICAgICAgIGFmdGVyOjo6NA');
		const second = await list(context(), { limit: 1, cursor: next as string });
		expect(sent.map((call) => call.url)).toEqual([
			'https://api.affinity.co/v2/persons?limit=1',
			'https://api.affinity.co/v2/persons?cursor=ICAgICAgIGFmdGVyOjo6NA&limit=1',
		]);
		expect(second.data?.[0]?.lastName).toBe('Torres');
		expect(second.pagination?.nextUrl).toBeNull();
	});

	it('repeats fieldIds as separate query keys', async () => {
		respond([200, { data: [], pagination: { prevUrl: null, nextUrl: null } }]);
		await createAffinityOperation('companies.list')(context(), {
			fieldIds: ['field-1234', 'affinity-data-location'],
		});
		expect(sent[0]?.url).toBe(
			'https://api.affinity.co/v2/companies?fieldIds=field-1234&fieldIds=affinity-data-location',
		);
	});

	it('creates a person with the documented body', async () => {
		const person = {
			id: 12345,
			firstName: 'Jane',
			lastName: 'Smith',
			primaryEmailAddress: 'jane.smith@northpointvc.com',
			emailAddresses: ['jane.smith@northpointvc.com'],
			type: 'external',
		};
		respond([201, person]);
		const created = await createAffinityOperation('persons.create')(context(), {
			firstName: 'Jane',
			lastName: 'Smith',
			primaryEmailAddress: 'jane.smith@northpointvc.com',
		});
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe('https://api.affinity.co/v2/persons');
		expect(sent[0]?.headers.get('content-type')).toBe('application/json');
		expect(JSON.parse(String(sent[0]?.body))).toEqual({
			firstName: 'Jane',
			lastName: 'Smith',
			primaryEmailAddress: 'jane.smith@northpointvc.com',
		});
		expect(created).toEqual(person);
	});

	it('deletes a person with DELETE and reads the 204 as success', async () => {
		respond([204, undefined]);
		const result = await createAffinityOperation('persons.delete')(context(), {
			personId: 12345,
		});
		expect(sent[0]?.method).toBe('DELETE');
		expect(sent[0]?.url).toBe('https://api.affinity.co/v2/persons/12345');
		expect(result).toEqual({ success: true });
	});

	it('keeps the documented not-found message and status', async () => {
		respond([
			404,
			{
				errors: [{ code: 'not-found', message: 'Person 999999 not found' }],
			},
		]);
		const error = await createAffinityOperation('persons.get')(context(), {
			personId: 999999,
		}).catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(404);
		// The id the call sent is scrubbed; Affinity's own reason stays.
		expect((error as ApiError).message).toBe(
			'Affinity 404: Person [REDACTED] not found',
		);
	});

	it('names the field in a documented validation error', async () => {
		respond([
			400,
			{
				errors: [
					{
						code: 'validation',
						message: 'must be less than or equal to 100',
						param: 'limit',
					},
				],
			},
		]);
		const error = await createAffinityOperation('persons.list')(context(), {
			limit: 100,
		}).catch((caught: unknown) => caught);
		expect((error as ApiError).status).toBe(400);
		expect((error as ApiError).message).toContain(
			'must be less than or equal to 100',
		);
	});

	it('uploads a file with company[id] as its own form field', async () => {
		// The `file` example of the files.File response (201).
		respond([
			201,
			{
				id: 1,
				name: 'pitch-deck.pdf',
				size: 245760,
				type: 'application/pdf',
				creator: { id: 1 },
				person: null,
				company: { id: 1 },
				opportunity: null,
				downloadUrl:
					'https://user-files.affinity.co/deal-files/abc123?signature=xyz',
				createdAt: '2026-01-01T00:00:00Z',
				updatedAt: null,
			},
		]);
		const uploaded = await createAffinityOperation('files.upload')(context(), {
			fileBinary: {
				base64: Buffer.from('Intro call notes').toString('base64'),
				filename: 'intro-call-notes.txt',
				contentType: 'text/plain',
			},
			company: { id: 12345 },
		});
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe('https://api.affinity.co/v2/files');
		const form = sent[0]?.body as FormData;
		expect(form.get('company[id]')).toBe('12345');
		const file = form.get('fileBinary') as File;
		expect(file.name).toBe('intro-call-notes.txt');
		expect(await file.text()).toBe('Intro call notes');
		expect(uploaded).toMatchObject({
			id: 1,
			downloadUrl:
				'https://user-files.affinity.co/deal-files/abc123?signature=xyz',
		});
	});

	it('checks a field value against the variant its type names', async () => {
		// The FloatValue example ({ type: 'number', data: 100 }) inside a Field.
		const field = (value: unknown) => ({
			id: 'field-14',
			name: 'Deal size',
			type: 'global',
			enrichmentSource: null,
			value,
		});
		const read = () =>
			createAffinityOperation('persons.fieldValues.get')(context(), {
				personId: 1,
				fieldId: 'field-14',
			});
		respond([200, field({ type: 'number', data: 100 })]);
		await expect(read()).resolves.toMatchObject({
			value: { type: 'number', data: 100 },
		});
		// A number tag with text data matches no variant, though DateValue takes a string.
		respond([200, field({ type: 'number', data: 'not a number' })]);
		await expect(read()).rejects.toThrow('did not match its documented schema');
		// A tag this API version doesn't list still parses (lenient outputs).
		respond([200, field({ type: 'rating', data: 'not a number' })]);
		await expect(read()).resolves.toMatchObject({ value: { type: 'rating' } });
	});

	it('drops a one-letter value the call sent when Affinity quotes it', async () => {
		respond([
			400,
			{
				errors: [
					{ code: 'validation', message: 'Q is too short', param: 'lastName' },
				],
			},
		]);
		const error = await createAffinityOperation('persons.create')(context(), {
			firstName: 'Alex',
			lastName: 'Q',
			primaryEmailAddress: null,
		}).catch((caught: unknown) => caught);
		expect((error as ApiError).status).toBe(400);
		expect((error as ApiError).message).toContain('[REDACTED] is too short');
		expect(JSON.stringify((error as ApiError).body)).not.toContain('"Q ');
	});

	it('drops a small number from the body when Affinity quotes it back', async () => {
		// A field value is customer data at any size; Affinity can echo it as a
		// number and in its message.
		respond([
			400,
			{
				errors: [
					{
						code: 'validation',
						message: 'Value 7500 is above the field maximum',
						param: 'value',
						value: 7500,
					},
				],
			},
		]);
		const error = await createAffinityOperation('companies.fieldValues.update')(
			context(),
			{
				companyId: 12345,
				fieldId: 'field-14',
				value: { type: 'number', data: 7500 },
			},
		).catch((caught: unknown) => caught);
		expect((error as ApiError).status).toBe(400);
		expect((error as ApiError).message).toContain('Value [REDACTED] is above');
		expect(JSON.stringify((error as ApiError).body)).not.toContain('7500');
	});

	it('lets files up to the documented 100 MB through the local size check', () => {
		expect(AFFINITY_UPLOAD_MAX_BYTES).toBe(100 * 1024 * 1024);
	});

	it("names the status itself, never the provider's status line", async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response(null, {
				status: 404,
				statusText: 'No person alex.rivera@horizontech.com',
			}),
		);
		const error = await createAffinityOperation('persons.get')(context(), {
			personId: 1,
		}).catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).statusText).toBe('Not Found');
		expect(JSON.stringify(error)).not.toContain('alex.rivera@horizontech.com');
		expect((error as ApiError).message).not.toContain(
			'alex.rivera@horizontech.com',
		);
	});
	// developer.affinity.co, Rate Limits: the six documented headers, the reset
	// counted in seconds left; error body per the RateLimitError schema and the
	// 429 row of the error codes table.
	const rateLimited = {
		errors: [
			{
				code: 'rate-limit',
				message: 'Too Many Requests — You have exceeded the rate limit.',
			},
		],
	};

	it('waits out the per-minute reset, then retries a 429', async () => {
		jest.useFakeTimers();
		try {
			respond(
				[
					429,
					rateLimited,
					{
						'x-ratelimit-limit-user': '900',
						'x-ratelimit-limit-user-remaining': '0',
						'x-ratelimit-limit-user-reset': '12',
						'x-ratelimit-limit-org': '100000',
						'x-ratelimit-limit-org-remaining': '41250',
						'x-ratelimit-limit-org-reset': '1987200',
					},
				],
				[200, { data: [], pagination: { prevUrl: null, nextUrl: null } }],
			);
			const pending = createAffinityOperation('persons.list')(context(), {
				limit: 1,
			});
			await jest.advanceTimersByTimeAsync(11_999);
			expect(sent).toHaveLength(1);
			await jest.advanceTimersByTimeAsync(1);
			const page = await pending;
			expect(sent).toHaveLength(2);
			expect(sent[1]?.url).toBe('https://api.affinity.co/v2/persons?limit=1');
			expect(page.data).toEqual([]);
		} finally {
			jest.useRealTimers();
		}
	});

	it('does not retry once the monthly allowance is spent', async () => {
		respond([
			429,
			rateLimited,
			{
				'x-ratelimit-limit-user': '900',
				'x-ratelimit-limit-user-remaining': '512',
				'x-ratelimit-limit-user-reset': '41',
				'x-ratelimit-limit-org': '100000',
				'x-ratelimit-limit-org-remaining': '0',
				'x-ratelimit-limit-org-reset': '1987200',
			},
		]);
		const error = await createAffinityOperation('persons.list')(context(), {
			limit: 1,
		}).catch((caught: unknown) => caught);
		expect(sent).toHaveLength(1);
		expect((error as ApiError).status).toBe(429);
		expect((error as ApiError).rateLimitRemaining).toBe(0);
		expect((error as ApiError).rateLimitLimit).toBe(100000);
		expect((error as ApiError).message).toContain(
			'You have exceeded the rate limit.',
		);
	});

	it('asks approval for files.get: its downloadUrl opens the file for anyone (X68)', () => {
		expect(affinityEndpointMeta['files.get'].riskLevel).toBe('destructive');
		expect(affinityEndpointMeta['files.get'].description).toContain(
			'so the call needs approval',
		);
	});

	it('keeps the Beta notice table out of every description', () => {
		const mangled = Object.entries(affinityEndpointMeta)
			.filter(([, meta]) => /currently in BETA|\|--\|/.test(meta.description))
			.map(([id]) => id);
		expect(mangled).toEqual([]);
	});
});
