// Literal requests and responses for the Carta API Platform. Routes and bodies follow
// Carta's API reference (docs.carta.com/api-platform/reference) and guides (client
// credentials, error codes, rate limits, booking capital calls); the answers below are
// copied from the reference's examples. No Carta account was used (build-only batch).
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { CARTA_SCOPES } from './auth';
import { isSecretKey } from './client';
import { cartaEndpointsNested } from './endpoints/catalog';
import { documentDownload } from './endpoints/hand';
import type { CartaOperationId } from './endpoints/operation-types';
import type { CartaContext } from './index';
import { carta } from './index';

const API = 'https://api.carta.com';
const TOKEN_URL = 'https://login.app.carta.com/o/access_token/';
// Not real credentials: shaped like the values Carta issues.
const CLIENT_ID = 'Q6r8b2nVt4K9xZp1Lm3Sd7Fg';
const CLIENT_SECRET = 'cs_7Hk2mN9pQ4rT6vX8zB1dF3gJ5lP0wY';
const TOKEN = 'mFqgGbQ9nXc4V2eT7yK1pR8sW3zL6uJ';
const FIRM = '186fb573-a22d-4c82-8ad3-3186f9095a41';
const FUND = '4b6a4f7b-e79d-42d2-9dc9-d35fb0df6a07';

type Sent = { url: string; method: string; headers: Headers; body: unknown };
let sent: Sent[] = [];

/** Answers every call with the next reply ([status, body, headers]). */
function respond(replies: Array<[number, unknown, Record<string, string>?]>) {
	let call = 0;
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const request = input instanceof Request ? input : undefined;
		sent.push({
			url: String(request?.url ?? input),
			method: String(init?.method ?? request?.method ?? 'GET'),
			headers: new Headers(init?.headers ?? request?.headers),
			body: init?.body,
		});
		const reply = replies[call++];
		if (!reply) throw new Error('more calls than the test expected');
		const [status, body, headers] = reply;
		if (body === undefined) return new Response(null, { status, headers });
		if (typeof body === 'string')
			return new Response(body, { status, headers });
		return new Response(JSON.stringify(body), {
			status,
			headers: { 'content-type': 'application/json', ...headers },
		});
	});
}

beforeEach(() => {
	sent = [];
	documentDownload.deps = {};
});

function context(key = TOKEN): CartaContext {
	return {
		key,
		tenantId: 'default',
		options: {},
		keys: {},
		db: {},
		$getAccountId: async () => '',
	} as unknown as CartaContext;
}

/** Calls an operation through the plugin's own endpoint tree (hand-written steps included). */
async function run<Id extends CartaOperationId>(
	id: Id,
	input: unknown,
	ctx: CartaContext = context(),
) {
	const [group, action] = id.split('.') as [string, string];
	// `unknown` because the tree is indexed by a runtime id; each endpoint checks its own input.
	const endpoint = (
		cartaEndpointsNested as unknown as Record<
			string,
			Record<string, (ctx: unknown, input: unknown) => Promise<unknown>>
		>
	)[group]?.[action];
	if (!endpoint) throw new Error(`no endpoint ${id}`);
	return endpoint(ctx, input);
}

function jsonBody(index = 0): unknown {
	const body = sent[index]?.body;
	return typeof body === 'string' ? JSON.parse(body) : body;
}

/** Carta's own example input for an operation (its API reference). */
function exampleArgs(id: string): Record<string, unknown> {
	const fixtures = require('./__fixtures__/spec-examples.json') as Record<
		string,
		// `unknown` because example args are free-form JSON from the reference.
		{ args: Record<string, unknown> }[]
	>;
	const args = fixtures[id]?.[0]?.args;
	if (!args) throw new Error(`no example for ${id}`);
	return structuredClone(args);
}

// `unknown` because the key builder is read off the plugin object without its generics.
type KeyBuilder = (ctx: unknown, source: string) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof carta>): KeyBuilder {
	return plugin.keyBuilder as unknown as KeyBuilder;
}

type Stored = Partial<Record<'api_key' | 'client_id' | 'scopes', string>>;

function stored(values: Stored, tenantId: string): Record<string, unknown> {
	const get = (name: keyof Stored) => async () => values[name] ?? null;
	return {
		authType: 'api_key',
		tenantId,
		keys: {
			get_api_key: get('api_key'),
			get_client_id: get('client_id'),
			get_scopes: get('scopes'),
		},
	};
}

const tokenAnswer = (token: string) =>
	[
		200,
		{
			access_token: token,
			expires_in: 3600,
			scope: 'read_issuer_info',
			token_type: 'Bearer',
		},
	] as [number, unknown];

describe('client credentials sign-in', () => {
	it("asks for a token with HTTP Basic and Carta's CLIENT_CREDENTIALS grant, then reuses it", async () => {
		respond([tokenAnswer(TOKEN)]);
		const build = keyBuilderOf(carta());
		const ctx = stored(
			{
				api_key: CLIENT_SECRET,
				client_id: CLIENT_ID,
				scopes: 'read_issuer_info, read_issuer_stakeholders',
			},
			'harbor',
		);
		await expect(build(ctx, 'endpoint')).resolves.toBe(TOKEN);
		expect(sent[0]?.url).toBe(TOKEN_URL);
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.headers.get('authorization')).toBe(
			`Basic ${Buffer.from(`${CLIENT_ID}:${CLIENT_SECRET}`).toString('base64')}`,
		);
		expect(sent[0]?.headers.get('content-type')).toBe(
			'application/x-www-form-urlencoded',
		);
		expect(
			Object.fromEntries(new URLSearchParams(String(sent[0]?.body))),
		).toEqual({
			grant_type: 'CLIENT_CREDENTIALS',
			scope: 'read_issuer_info read_issuer_stakeholders',
		});
		await expect(build(ctx, 'endpoint')).resolves.toBe(TOKEN);
		expect(sent).toHaveLength(1);
	});

	it('asks for every documented scope when the account names none', async () => {
		respond([tokenAnswer(TOKEN)]);
		await keyBuilderOf(carta())(
			stored({ api_key: CLIENT_SECRET, client_id: CLIENT_ID }, 'harbor'),
			'endpoint',
		);
		const scope = new URLSearchParams(String(sent[0]?.body)).get('scope');
		expect(scope?.split(' ')).toEqual(CARTA_SCOPES);
		expect(CARTA_SCOPES).toHaveLength(41);
	});

	it("keeps Carta's reason when the token is refused, without the client id (Y75)", async () => {
		respond([
			[
				400,
				{
					error: 'invalid_scope',
					error_description: `Client ${CLIENT_ID} is not allowed scope readwrite_investor_capitalcalls`,
				},
			],
		]);
		const error = (await keyBuilderOf(carta())(
			stored({ api_key: CLIENT_SECRET, client_id: CLIENT_ID }, 'harbor'),
			'endpoint',
		).catch((caught: unknown) => caught)) as Error;
		expect(error).toBeInstanceOf(AuthMissingError);
		expect(error.message).toContain(
			'Carta: Client [client id] is not allowed scope readwrite_investor_capitalcalls (invalid_scope)',
		);
		expect(error.message).not.toContain(CLIENT_ID);
	});

	it("uses a named tenant's stored app, never the plugin options (X19)", async () => {
		respond([tokenAnswer('tenant-token-aaaa')]);
		const build = keyBuilderOf(
			carta({ clientId: 'options-client', clientSecret: 'options-secret' }),
		);
		await build(
			stored({ api_key: CLIENT_SECRET, client_id: CLIENT_ID }, 'harbor'),
			'endpoint',
		);
		expect(sent[0]?.headers.get('authorization')).toBe(
			`Basic ${Buffer.from(`${CLIENT_ID}:${CLIENT_SECRET}`).toString('base64')}`,
		);
	});

	it('asks the account to connect when the client id or secret is missing', async () => {
		respond([]);
		await expect(
			keyBuilderOf(carta())(
				stored({ client_id: CLIENT_ID }, 'harbor'),
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
		expect(sent).toHaveLength(0);
	});

	it("signs users in at Carta's authorize and token endpoints", () => {
		const plugin = carta();
		expect(plugin.oauthConfig?.authUrl).toBe(
			'https://login.app.carta.com/o/authorize/',
		);
		expect(plugin.oauthConfig?.tokenUrl).toBe(TOKEN_URL);
	});
});

describe('reads and writes', () => {
	it('lists the stakeholders of an issuer with the page size and token', async () => {
		respond([
			[
				200,
				{
					stakeholders: [
						{ id: '12', fullName: 'Jane Doe', email: 'jane@example.com' },
					],
					nextPageToken: 'ODMxMw==',
				},
			],
		]);
		const page = (await run('issuers.listStakeholders', {
			issuerId: '611',
			pageSize: 50,
			pageToken: 'NzQ1',
		})) as { nextPageToken: string };
		expect(sent[0]?.url).toBe(
			`${API}/v1alpha1/issuers/611/stakeholders?pageSize=50&pageToken=NzQ1`,
		);
		expect(sent[0]?.headers.get('authorization')).toBe(`Bearer ${TOKEN}`);
		expect(page.nextPageToken).toBe('ODMxMw==');
	});

	it("books a draft capital call with Carta's documented body", async () => {
		respond([
			[
				200,
				{
					capitalCall: {
						id: '5d2f6b1a-3c4e-4f5a-8b6c-7d8e9f0a1b2c',
						status: 'CAPITAL_CALL_STATUS_DRAFT',
					},
				},
			],
		]);
		await run('investors.createCapitalCall', {
			firmId: FIRM,
			fundId: FUND,
			externalReferenceId: 'CALL-2031-Q1-0001',
			sourceSystem: 'external-capital-call-engine',
			dueDate: { value: '2031-03-31' },
			amount: { value: '1000000.00' },
			purpose: 'Investment in portfolio company',
			postAsDraft: true,
		});
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe(
			`${API}/v1alpha1/investors/firms/${FIRM}/funds/${FUND}/capitalCalls`,
		);
		expect(jsonBody()).toEqual({
			externalReferenceId: 'CALL-2031-Q1-0001',
			sourceSystem: 'external-capital-call-engine',
			dueDate: { value: '2031-03-31' },
			amount: { value: '1000000.00' },
			purpose: 'Investment in portfolio company',
			postAsDraft: true,
		});
	});

	it("keeps a custom method's colon in the path and refuses a path value that climbs", async () => {
		respond([[200, { file: { id: 'e3b8b6e0-9a9b-4b3a-8b0a-5b2b8a5b2b8a' } }]]);
		await run('files.uploadFile', {
			file: {
				filePayload: 'JVBERi0xLjQK',
				uploadDetails: { name: 'board-consent.pdf' },
			},
		});
		expect(sent[0]?.url).toBe(`${API}/v1alpha1/files:upload`);
		expect(jsonBody()).toEqual({
			file: {
				filePayload: 'JVBERi0xLjQK',
				uploadDetails: { name: 'board-consent.pdf' },
			},
		});
		await expect(
			run('issuers.getStakeholder', { issuerId: '..', id: '12' }),
		).rejects.toThrow('Invalid Carta path value');
	});

	it("leaves a draft issuer's EIN out of the answer (Y100)", async () => {
		respond([
			[
				200,
				{
					draftIssuer: {
						id: '42',
						details: {
							name: 'XYZ Widget Company',
							employerIdentificationNumber: '123456789',
							website: 'http://www.example.com/XYZwidget',
						},
					},
				},
			],
		]);
		const answer = (await run('draftIssuers.getDraftIssuer', { id: '42' })) as {
			draftIssuer: { details: Record<string, unknown> };
		};
		expect(answer.draftIssuer.details).toEqual({
			name: 'XYZ Widget Company',
			website: 'http://www.example.com/XYZwidget',
		});
	});

	it("leaves a fund's bank account number out of its cash balances, keeping the account id and bank (Y100)", async () => {
		respond([
			[
				200,
				{
					cashBalances: [
						{
							firmId: FIRM,
							fundId: FUND,
							fundName: 'Krakatoa Ventures Fund IV, L.P.',
							accountId: '32ee2824-c93d-4d22-a5b9-5d0d5666b340',
							institutionName: 'Silicon Valley Bank',
							accountType: 'ACCOUNT_TYPE_BANK',
							accountNumber: '182745361099',
							settledBalance: {
								currency_code: 'USD',
								amount: { value: '8000.00' },
							},
						},
					],
				},
			],
		]);
		const answer = (await run('investors.listCashBalances', {
			firmId: FIRM,
			fundId: '-',
		})) as { cashBalances: Record<string, unknown>[] };
		expect(answer.cashBalances[0]).toEqual({
			firmId: FIRM,
			fundId: FUND,
			fundName: 'Krakatoa Ventures Fund IV, L.P.',
			accountId: '32ee2824-c93d-4d22-a5b9-5d0d5666b340',
			institutionName: 'Silicon Valley Bank',
			accountType: 'ACCOUNT_TYPE_BANK',
			settledBalance: { currency_code: 'USD', amount: { value: '8000.00' } },
		});
		expect(JSON.stringify(answer)).not.toContain('182745361099');
	});

	it('masks a signed link and a secret-named field in an answer (Y101)', async () => {
		respond([
			[
				200,
				{
					id: '611',
					legalName: 'MangoCart, Inc.',
					website:
						'https://www.example.com/mangocart?token=Xk29fQpL7mZ0aWv3&ref=carta',
					integrationApiKey: 'k3y-7d1c9e2a0b4f',
				},
			],
		]);
		await expect(run('issuers.getIssuer', { id: '611' })).resolves.toEqual({
			id: '611',
			legalName: 'MangoCart, Inc.',
			website: 'https://www.example.com/mangocart?token=[REDACTED]&ref=carta',
			integrationApiKey: '[REDACTED]',
		});
	});
});

describe('fund investment documents (Y20, Y54)', () => {
	const LINK =
		'https://s3.amazonaws.com/carta.public/api-platform/capital_call_document_2021_01_01.pdf?X-Amz-Signature=abc123&X-Amz-Expires=300';

	it('downloads the document through its link and never returns the link', async () => {
		respond([
			[
				200,
				{
					portfolioId: '9',
					documentId: '4',
					documentName: 'Capital Call Notice',
					downloadUrl: LINK,
					downloadUrlExpirationTime: '2034-01-15T01:00:00.00Z',
				},
			],
		]);
		const fetched: string[] = [];
		documentDownload.deps = {
			resolve: async () => ['52.217.0.1'],
			transport: async (url) => {
				fetched.push(url.toString());
				return {
					status: 200,
					headers: { 'content-type': 'application/pdf' },
					body: (async function* () {
						yield new TextEncoder().encode('%PDF-1.4 capital call');
					})(),
				};
			},
		};
		const file = (await run('portfolios.downloadFundInvestmentDocument', {
			portfolioId: '9',
			documentId: '4',
		})) as { contentType: string; byteLength: number; filename?: string };
		expect(sent[0]?.url).toBe(
			`${API}/v1alpha1/portfolios/9/fundInvestmentDocuments/4:download`,
		);
		expect(fetched).toEqual([LINK]);
		expect(file.contentType).toBe('application/pdf');
		expect(file.byteLength).toBe(21);
		expect(JSON.stringify(file)).not.toContain('X-Amz-Signature');
	});

	it('says why the download failed, without the link', async () => {
		respond([
			[
				200,
				{
					portfolioId: '9',
					documentId: '4',
					documentName: 'Capital Call Notice',
					downloadUrl: LINK,
					downloadUrlExpirationTime: '2034-01-15T01:00:00.00Z',
				},
			],
		]);
		documentDownload.deps = {
			resolve: async () => ['52.217.0.1'],
			transport: async () => ({
				status: 403,
				headers: { 'content-type': 'application/xml' },
				body: (async function* () {
					yield new TextEncoder().encode(
						'<Error><Code>AccessDenied</Code></Error>',
					);
				})(),
			}),
		};
		const error = (await run('portfolios.downloadFundInvestmentDocument', {
			portfolioId: '9',
			documentId: '4',
		}).catch((caught: unknown) => caught)) as Error;
		expect(error.message).toContain(
			'Could not download fund investment document 4',
		);
		expect(error.message).not.toContain('X-Amz');
	});

	it('refuses a link that is not https', async () => {
		respond([
			[
				200,
				{
					portfolioId: '9',
					documentId: '4',
					documentName: 'Notice',
					downloadUrl: 'http://s3.amazonaws.com/carta.public/notice.pdf',
					downloadUrlExpirationTime: '2034-01-15T01:00:00.00Z',
				},
			],
		]);
		await expect(
			run('portfolios.downloadFundInvestmentDocument', {
				portfolioId: '9',
				documentId: '4',
			}),
		).rejects.toThrow('not https');
	});
});

describe('errors and limits', () => {
	it("keeps Carta's gRPC status, reason code and field violations", async () => {
		respond([
			[
				403,
				{
					code: 7,
					message: 'Access to resource denied',
					details: [
						{
							'@type':
								'type.googleapis.com/carta.proto.publicapi.errors.v1alpha1.ErrorInfo',
							reason: 'INSUFFICIENT_SCOPE',
							metadata: {},
						},
					],
				},
			],
		]);
		const error = (await run('issuers.listStakeholders', {
			issuerId: '611',
		}).catch((caught: unknown) => caught)) as ApiError;
		expect(error).toBeInstanceOf(ApiError);
		expect(error.status).toBe(403);
		expect(error.message).toBe(
			'Carta 403: INSUFFICIENT_SCOPE Access to resource denied',
		);
		expect(JSON.stringify(error.request)).not.toContain(TOKEN);

		respond([
			[
				400,
				{
					code: 3,
					message: 'Invalid capital call',
					details: [
						{
							'@type': 'type.googleapis.com/google.rpc.BadRequest',
							fieldViolations: [
								{ field: 'amount', description: 'must be greater than zero' },
								{
									field: 'paymentDetailsId',
									description:
										'no payment account is configured for Krakatoa Fund IV',
								},
							],
						},
					],
				},
			],
		]);
		const invalid = (await run('investors.createCapitalCall', {
			firmId: FIRM,
			fundId: FUND,
			externalReferenceId: 'CALL-1',
			sourceSystem: 'Krakatoa Fund IV',
			dueDate: { value: '2031-03-31' },
			amount: { value: '0' },
			postAsDraft: false,
		}).catch((caught: unknown) => caught)) as ApiError;
		expect(invalid.message).toBe(
			'Carta 400: Invalid capital call (amount: must be greater than zero; paymentDetailsId: no payment account is configured for [REDACTED])',
		);
		expect(invalid.request.body).toBe('[REDACTED]');
	});

	it('leaves the reason whole when a sent value has no letter or digit (Y106)', async () => {
		const message =
			"Stakeholder name ' - ' is not valid - group '   ' (tier 2 - 3)";
		respond([[400, { code: 3, message }]]);
		const draft = exampleArgs('draftIssuers.createDraftIssuer') as {
			draftIssuer: { details: Record<string, unknown> };
		};
		draft.draftIssuer.details.name = ' - ';
		draft.draftIssuer.details.doingBusinessAs = '   ';
		const error = (await run('draftIssuers.createDraftIssuer', draft).catch(
			(caught: unknown) => caught,
		)) as ApiError;
		expect(error.message).toBe(`Carta 400: ${message}`);
	});

	it('retries a 429 after RateLimit-Reset, and returns a wait past a minute at once (Y64)', async () => {
		jest.useFakeTimers({ doNotFake: ['nextTick'] });
		try {
			respond([
				[
					429,
					{ message: 'API rate limit exceeded' },
					{ 'ratelimit-reset': '1' },
				],
				[200, { issuers: [] }],
			]);
			const pending = run('issuers.listIssuers', {});
			await jest.advanceTimersByTimeAsync(1_000);
			await expect(pending).resolves.toEqual({ issuers: [] });
			expect(sent).toHaveLength(2);

			sent = [];
			respond([
				[
					429,
					{ message: 'API rate limit exceeded' },
					{ 'ratelimit-reset': '120' },
				],
			]);
			const error = (await run('issuers.listIssuers', {}).catch(
				(caught: unknown) => caught,
			)) as ApiError;
			expect(error.status).toBe(429);
			expect(error.retryAfter).toBe(120_000);
			expect(error.message).toBe('Carta 429: API rate limit exceeded');
			expect(sent).toHaveLength(1);
		} finally {
			jest.useRealTimers();
		}
	});

	it('reports a write that landed with an unexpected answer as done, and an empty 2xx as success (Y90, Y105)', async () => {
		respond([
			[200, '<html><body>OK</body></html>', { 'content-type': 'text/html' }],
		]);
		await expect(
			run(
				'draftIssuers.createDraftIssuer',
				exampleArgs('draftIssuers.createDraftIssuer'),
			),
		).resolves.toEqual({
			success: true,
			status: 200,
			note: 'Carta draftIssuers.createDraftIssuer answered with an HTML page, not JSON',
			// Text can't go through the redactor, so only its type and size come back.
			body: '[a text/html answer of 28 bytes, left out]',
		});
		respond([[200, undefined]]);
		await expect(run('issuers.getIssuer', { id: '611' })).resolves.toEqual({
			success: true,
			status: 200,
		});
	});

	it('drops the cached token after a 401, and gives core a refresh that mints a new one (Y63)', async () => {
		const build = keyBuilderOf(carta());
		const ctx = stored(
			{ api_key: CLIENT_SECRET, client_id: CLIENT_ID },
			'harbor',
		);
		respond([
			tokenAnswer('first-token-aaaa'),
			[
				401,
				{
					code: 16,
					message: 'Unauthorized',
					details: [
						{ reason: 'MISSING_OR_INVALID_ACCESS_TOKEN', metadata: {} },
					],
				},
			],
			tokenAnswer('second-token-bbbb'),
			tokenAnswer('third-token-cccc'),
		]);
		const first = await build(ctx, 'endpoint');
		expect(first).toBe('first-token-aaaa');
		await expect(
			run('issuers.listIssuers', {}, context(first)),
		).rejects.toThrow(
			'Carta 401: MISSING_OR_INVALID_ACCESS_TOKEN Unauthorized',
		);
		await expect(build(ctx, 'endpoint')).resolves.toBe('second-token-bbbb');
		const refresh = ctx._refreshAuth as () => Promise<string>;
		await expect(refresh()).resolves.toBe('third-token-cccc');
	});

	it('matches secret keys on whole key words only (Y78)', () => {
		expect(isSecretKey('clientSecret')).toBe(true);
		expect(isSecretKey('apiKey')).toBe(true);
		expect(isSecretKey('nextPageToken')).toBe(false);
		expect(isSecretKey('pageToken')).toBe(false);
		expect(isSecretKey('keyword')).toBe(false);
	});
});

describe('review follow-ups', () => {
	it('sends the client id and secret as HTTP Basic on the code exchange and refresh', () => {
		const plugin = carta();
		expect(plugin.oauthConfig?.tokenAuthMethod).toBe('basic');
	});

	it('asks core to send grant_type=AUTHORIZATION_CODE on the code exchange', () => {
		expect(carta().oauthConfig?.codeExchangeParams).toEqual({
			grant_type: 'AUTHORIZATION_CODE',
		});
	});

	it('honors a scopes option on the default tenant with stored credentials', async () => {
		respond([tokenAnswer(TOKEN)]);
		await keyBuilderOf(carta({ scopes: 'read_issuer_info' }))(
			stored(
				{
					api_key: CLIENT_SECRET,
					client_id: CLIENT_ID,
					scopes: 'read_issuer_stakeholders',
				},
				'default',
			),
			'endpoint',
		);
		expect(new URLSearchParams(String(sent[0]?.body)).get('scope')).toBe(
			'read_issuer_info',
		);
	});

	it('rejects a stock-split answer that does not match, though it is sent as POST', async () => {
		respond([[200, { splitOccurredSince: 'yes', asOf: 3 }]]);
		await expect(
			run('issuers.getStockSplitAssetChanges', {
				issuerId: '611',
				securities: [{ securityType: 'certificate', securityId: '12345' }],
				since: { value: '2026-01-01T00:00:00Z' },
			}),
		).rejects.toThrow(/did not match its documented schema/);
	});

	it('leaves a late 401 for a replaced token alone', async () => {
		const build = keyBuilderOf(carta());
		const ctx = stored(
			{ api_key: CLIENT_SECRET, client_id: CLIENT_ID },
			'harbor',
		);
		respond([
			tokenAnswer('first-token-aaaa'),
			tokenAnswer('second-token-bbbb'),
			[401, { code: 16, message: 'Unauthorized' }],
		]);
		await expect(build(ctx, 'endpoint')).resolves.toBe('first-token-aaaa');
		const refresh = ctx._refreshAuth as () => Promise<string>;
		await expect(refresh()).resolves.toBe('second-token-bbbb');
		// The first token is refused after the second replaced it.
		await expect(
			run('issuers.listIssuers', {}, context('first-token-aaaa')),
		).rejects.toThrow(/401/);
		await expect(build(ctx, 'endpoint')).resolves.toBe('second-token-bbbb');
		expect(sent).toHaveLength(3);
	});
});
