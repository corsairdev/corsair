// CodeRabbit on #3305 (05:31 and 06:52 passes), each finding checked against Deel's docs first:
// the OAuth lookup's errors, secrets sent in headers, record numbers and sent addresses in the echo scrub,
// a draft Deel is still making (task_id), the upload handle checked before any bytes, an idempotency key
// per sent body, the download size cap while reading, a body that breaks off, the CSV report as a file,
// landed text answers (Y110), parent lookups on inherited names, the optional Idempotency-Key on three
// more routes, and descriptions that promise links or approvals the plugin doesn't give (Y25).
import { createDeelTenantLinkResolver } from './auth';
import { createDeelOperation } from './endpoints';
import { deelEndpointMeta } from './endpoints/catalog';
import type { DeelContext } from './index';
import { sensitiveOptionsFor, withoutSensitive } from './sensitive';
import {
	DEEL_DOWNLOAD_MAX_BYTES,
	DEEL_LINK_DOWNLOADS,
	readSignedFile,
} from './transfers';

const KEY = 'deel-test-token-41c9e2';
const SIGNED =
	'https://deel-docs.s3.amazonaws.com/drafts/agreement.pdf?X-Amz-Signature=9b1f';
const PDF = new Uint8Array([37, 80, 68, 70, 45, 49, 46, 55]);

function context(onSigningKey?: (key: unknown) => void): DeelContext {
	return {
		key: KEY,
		authType: 'api_key',
		options: onSigningKey ? { onSigningKey } : {},
		db: {},
		$getAccountId: async () => '',
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as DeelContext;
}

// `unknown` because each reply is a JSON body, text or file bytes.
type Reply = [number, unknown, Record<string, string>?];
let sent: { url: string; headers: Headers; body: unknown }[] = [];

function inOrder(...replies: Reply[]) {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async (input, init) => {
			const request = input instanceof Request ? input : undefined;
			sent.push({
				url: String(request?.url ?? input),
				headers: new Headers(init?.headers ?? request?.headers),
				body: init?.body,
			});
			const [status, body, headers = {}] = replies[sent.length - 1] ?? [
				500,
				{ message: 'unexpected call' },
			];
			if (body instanceof Uint8Array || typeof body === 'string') {
				return new Response(body, { status, headers });
			}
			return new Response(body === undefined ? null : JSON.stringify(body), {
				status,
				headers: { 'content-type': 'application/json', ...headers },
			});
		});
}

// `unknown` because a rejection can carry any value.
async function failure(promise: Promise<unknown>): Promise<Error> {
	try {
		await promise;
	} catch (error) {
		if (error instanceof Error) return error;
		throw error;
	}
	throw new Error('expected the call to fail');
}

// `unknown` because each operation takes its own input.
function run(id: string, input: unknown, ctx: DeelContext = context()) {
	return createDeelOperation(id as Parameters<typeof createDeelOperation>[0])(
		ctx,
		input as never,
	);
}

beforeEach(() => {
	sent = [];
});
afterEach(() => jest.restoreAllMocks());

describe('the organization lookup after sign-in keeps people and tokens out of its errors', () => {
	const tokens = { access_token: 'oauth-access-7d2e' } as never;

	it("replaces an email in Deel's reason and the access token if Deel quotes it", async () => {
		inOrder([
			403,
			{
				errors: [
					{
						message:
							'User maria.lopez@acme.example cannot read the organization with token oauth-access-7d2e',
						code: 'FORBIDDEN',
					},
				],
			},
		]);
		const error = await failure(
			createDeelTenantLinkResolver('deel-client-id', [])(tokens),
		);
		expect(error.message).toBe(
			'Deel organization lookup 403: User [email] cannot read the organization with token [REDACTED] (FORBIDDEN)',
		);
	});

	it('gives a fixed reason for a network failure and a timeout', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockRejectedValueOnce(
				new TypeError('fetch failed: connect ECONNREFUSED 10.0.0.7:443'),
			);
		expect(
			(
				await failure(
					createDeelTenantLinkResolver('deel-client-id', [])(tokens),
				)
			).message,
		).toBe('Deel organization lookup could not be reached (network error)');
		const timeout = new Error('The operation was aborted due to timeout');
		timeout.name = 'TimeoutError';
		jest.spyOn(globalThis, 'fetch').mockRejectedValueOnce(timeout);
		expect(
			(
				await failure(
					createDeelTenantLinkResolver('deel-client-id', [])(tokens),
				)
			).message,
		).toBe('Deel organization lookup did not answer within 10 seconds');
	});
});

describe('the echo scrub', () => {
	it('scrubs a file claim secret sent in the x-one-time-secret header', async () => {
		inOrder([
			400,
			{
				errors: [
					{
						message: 'One-time secret ots_6e2a9f1c is not valid for this file',
					},
				],
			},
		]);
		const error = await failure(
			run('files.getStatus', {
				fileid: 'f_93b7c2',
				one_time_secret: 'ots_6e2a9f1c',
			}),
		);
		expect(sent[0]?.headers.get('x-one-time-secret')).toBe('ots_6e2a9f1c');
		expect(error.message).toBe(
			'Deel 400: One-time secret [REDACTED] is not valid for this file',
		);
		expect(JSON.stringify(error)).not.toContain('ots_6e2a9f1c');
	});

	it('scrubs an employee number like an id, and keeps an amount the call sent', async () => {
		inOrder([
			404,
			{
				errors: [
					{ message: 'Employee 4821 has no grants' },
					{ message: 'limit must be at most 40, got 50' },
				],
			},
		]);
		const error = await failure(
			run('equity.listAmortizations', { employee_number: '4821', limit: 50 }),
		);
		expect(error.message).toBe(
			'Deel 404: Employee [REDACTED] has no grants; limit must be at most 40, got 50',
		);
	});

	it("scrubs an address the call sent on Deel's own domain and keeps Deel's support address", async () => {
		inOrder([
			409,
			{
				errors: [
					{
						message:
							'A candidate with email jane.recruit@deel.com already exists; write to support@deel.com to merge them',
					},
				],
			},
		]);
		const error = await failure(
			run('atsCandidates.create', {
				data: {
					first_name: 'Jane',
					last_name: 'Okafor',
					email: 'jane.recruit@deel.com',
				},
			}),
		);
		expect(error.message).toBe(
			'Deel 409: A candidate with email [email] already exists; write to support@deel.com to merge them',
		);
	});
});

describe('a draft Deel is still making answers its task_id', () => {
	const id = 'eorContracts.previewEmployeeAgreement';

	it('answers the task to poll with, then reads the file on the call that passes it', async () => {
		inOrder([200, { data: { is_processing: true, task_id: 'tsk_8d21' } }]);
		expect(await run(id, { contract_id: 'm7q2v8d' })).toEqual({
			is_processing: true,
			task_id: 'tsk_8d21',
			note: 'Deel is preparing the file: call eorContracts.previewEmployeeAgreement again with task_id "tsk_8d21" in a minute. A call without it starts a new file.',
		});
		sent = [];
		jest.restoreAllMocks();
		inOrder(
			[
				200,
				{ data: { is_processing: false, task_id: 'tsk_8d21', url: SIGNED } },
			],
			[200, PDF, { 'content-type': 'application/pdf' }],
		);
		const file = await run(id, { contract_id: 'm7q2v8d', task_id: 'tsk_8d21' });
		expect(new URL(sent[0]?.url ?? '').searchParams.get('task_id')).toBe(
			'tsk_8d21',
		);
		expect(sent[1]?.url).toBe(SIGNED);
		expect(file).toMatchObject({
			contentType: 'application/pdf',
			contentBase64: Buffer.from(PDF).toString('base64'),
		});
	});

	it('refuses a processing answer without a task_id', async () => {
		inOrder([200, { data: { is_processing: true } }]);
		expect((await failure(run(id, { contract_id: 'm7q2v8d' }))).message).toBe(
			'Deel eorContracts.previewEmployeeAgreement: Deel is preparing the file but answered without a task_id; call eorContracts.previewEmployeeAgreement again',
		);
	});
});

describe('uploads check the handle before sending the file', () => {
	it('files.upload sends no bytes when the register answer has no file_id', async () => {
		inOrder([
			201,
			{
				data: {
					one_time_secret: 'ots_6e2a9f',
					upload_parts: [
						{
							url: 'https://deel-uploads.s3.amazonaws.com/',
							fields: { key: 'k' },
						},
					],
				},
			},
		]);
		const error = await failure(
			run('files.upload', {
				file: {
					base64: Buffer.from('a,b\n1,2\n').toString('base64'),
					filename: 'a.csv',
				},
				filename: 'a.csv',
			}),
		);
		expect(error.message).toBe(
			'Deel files.upload answered without a file handle (file_id and one_time_secret); nothing was uploaded',
		);
		expect(sent).toHaveLength(1);
	});

	it('files.upload names the empty handle when the form refuses the file', async () => {
		inOrder(
			[
				201,
				{
					data: {
						file_id: 'f_93b7c2',
						one_time_secret: 'ots_6e2a9f',
						upload_parts: [
							{
								url: 'https://deel-uploads.s3.amazonaws.com/',
								fields: { key: 'k' },
							},
						],
					},
				},
			],
			[403, undefined],
		);
		const error = await failure(
			run('files.upload', {
				file: {
					base64: Buffer.from('a,b\n1,2\n').toString('base64'),
					filename: 'a.csv',
				},
				filename: 'a.csv',
			}),
		);
		expect(error.message).toBe(
			'Deel files.upload: the upload form answered 403. Deel registered file f_93b7c2, which holds no file: call files.upload again for a new handle',
		);
		expect(error.message).not.toContain('ots_6e2a9f');
	});
});

describe('a generated Idempotency-Key belongs to one sent body', () => {
	it('keeps the key for a retry of the same input and makes a new one when the input changes', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch').mockImplementation(
			async () =>
				new Response(JSON.stringify({ errors: [{ message: 'Try again' }] }), {
					status: 503,
					headers: { 'content-type': 'application/json' },
				}),
		);
		const keyOf = () =>
			new Headers(
				(fetchMock.mock.calls.at(-1)?.[1] as RequestInit | undefined)?.headers,
			).get('idempotency-key');
		const input = { intent_id: 'intent-5c2e' };
		await run('intents.cancelChildAccountOnboarding', input).catch(
			() => undefined,
		);
		const first = keyOf();
		await run('intents.cancelChildAccountOnboarding', input).catch(
			() => undefined,
		);
		expect(keyOf()).toBe(first);
		input.intent_id = 'intent-77ab';
		await run('intents.cancelChildAccountOnboarding', input).catch(
			() => undefined,
		);
		expect(keyOf()).not.toBe(first);
	});

	it.each([
		[
			'payrollGroups.create',
			{
				data: {
					name: 'Ireland monthly',
					team_id: 'bbe25ff6-5595-5b7d-846a-480fb2706ba6',
					legal_entity_id: '69c6841c-74a3-5e30-ae73-732711d4d052',
					employee_pay_date: 'LAST_DAY_OF_CYCLE',
					regular_cycle_cadence: 'WEEKLY',
					first_pay_period_start_date: '2026-04-09',
				},
			},
		],
		[
			'intents.signEorHireQuote',
			{
				contract_id: 'm7q2v8d',
				data: { client_signature: 'Priya Raman' },
			},
		],
		[
			'intents.inviteEorHireWorker',
			{
				contract_id: 'm7q2v8d',
				data: { email: 'jane.doe@example.com' },
			},
		],
	])('%s sends the idempotency_key it is given', async (id, input) => {
		inOrder([500, { errors: [{ message: 'stop here' }] }]);
		await run(id, { ...input, idempotency_key: 'retry-2f8a' }).catch(
			() => undefined,
		);
		expect(sent[0]?.headers.get('idempotency-key')).toBe('retry-2f8a');
	});
});

describe('signed downloads', () => {
	it('stops reading past the 100 MB cap without a declared length', async () => {
		const chunk = new Uint8Array(8 * 1024 * 1024);
		let pulls = 0;
		let cancelled = false;
		const body = new ReadableStream<Uint8Array>({
			pull(controller) {
				pulls += 1;
				controller.enqueue(chunk);
			},
			cancel() {
				cancelled = true;
			},
		});
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(new Response(body, { status: 200 }));
		const error = await failure(readSignedFile('invoices.download', SIGNED));
		expect(error.message).toBe(
			'Deel invoices.download: the file is larger than the plugin reads (100 MB)',
		);
		expect(cancelled).toBe(true);
		expect(pulls).toBeLessThanOrEqual(
			Math.ceil(DEEL_DOWNLOAD_MAX_BYTES / chunk.byteLength) + 2,
		);
	});

	it('names the op when the body breaks off', async () => {
		let started = false;
		const body = new ReadableStream<Uint8Array>({
			pull(controller) {
				if (!started) {
					started = true;
					controller.enqueue(PDF);
				} else {
					controller.error(new TypeError('terminated'));
				}
			},
		});
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(new Response(body, { status: 200 }));
		expect(
			(await failure(readSignedFile('invoices.download', SIGNED))).message,
		).toBe(
			'Deel invoices.download: the file link broke off while sending the file (network error); call invoices.download again',
		);
	});
});

describe('the gross-to-net CSV report', () => {
	it('comes back as a CSV file (core hands text files back as text)', async () => {
		const csv = 'employee,gross,net\nE-1,5200.00,3911.40\n';
		inOrder([200, csv, { 'content-type': 'text/csv' }]);
		const file = await run('payrollReports.downloadGrossToNet', {
			id: '2a12e83a-b54d-5f65-a30e-2436c7f40a89',
		});
		expect(file).toMatchObject({
			text: csv,
			contentType: 'text/csv',
			filename: 'deel-payroll-reports-download-gross-to-net.csv',
		});
	});
});

describe('a landed write answered with text passes the masks first (Y110)', () => {
	const input = {
		url: 'https://hooks.example.com/deel',
		name: 'Payroll events',
		events: ['contract.created'],
		status: 'enabled',
		api_version: 'v2',
	};

	it('leaves out text that is not JSON', async () => {
		inOrder([
			200,
			'signing_key=whsec_live_7c1e93',
			{ 'content-type': 'text/plain' },
		]);
		const answer = (await run('webhooks.create', input)) as Record<
			string,
			unknown
		>;
		expect(answer).toMatchObject({ landed: true, answer: null });
		expect(String(answer.note)).toContain(
			"The answer was text (29 characters), left out because it can't be checked for secrets.",
		);
		expect(JSON.stringify(answer)).not.toContain('whsec_live_7c1e93');
	});

	it('parses JSON sent as text: the signing key goes to onSigningKey, never the answer', async () => {
		const onSigningKey = jest.fn();
		inOrder([
			200,
			JSON.stringify({
				// `events` as text, not a list: off the documented shape, so the write lands (Y90).
				data: {
					id: 'wh_51d0',
					signing_key: 'whsec_live_7c1e93',
					url: input.url,
					events: 'contract.created',
				},
			}),
			{ 'content-type': 'text/plain' },
		]);
		const answer = await run('webhooks.create', input, context(onSigningKey));
		expect(onSigningKey).toHaveBeenCalledWith({
			webhookId: 'wh_51d0',
			signingKey: 'whsec_live_7c1e93',
		});
		expect(answer).toMatchObject({
			landed: true,
			answer: {
				data: { id: 'wh_51d0', url: input.url, events: 'contract.created' },
			},
		});
		expect(JSON.stringify(answer)).not.toContain('whsec_live_7c1e93');
	});
});

describe('parent lookups ignore inherited names', () => {
	it.each(['constructor', 'toString', '__proto__', 'hasOwnProperty'])(
		'an answer with a %s key passes through',
		(name) => {
			const answer = JSON.parse(
				`{"data":{"${name}":{"url":"https://example.com/x","value":"ok"}}}`,
			);
			expect(() => withoutSensitive(answer)).not.toThrow();
			expect(() =>
				withoutSensitive(answer, sensitiveOptionsFor('atsAttachments.list')),
			).not.toThrow();
		},
	);
});

describe('descriptions say what the plugin returns (Y25)', () => {
	const text = (id: string) =>
		(deelEndpointMeta as Record<string, { description?: string }>)[id]
			?.description ?? '';

	it.each([...DEEL_LINK_DOWNLOADS])(
		'%s promises the file, not a link',
		(id) => {
			expect(text(id)).not.toMatch(
				/(download|presigned|pre-signed|time-limited) (URL|link) (for|to)|URL expires|returned URL/i,
			);
			expect(text(id)).toContain('returns the file itself, never the link');
		},
	);

	it('no description promises approval, a fresh link or values the answer drops', () => {
		for (const [id, meta] of Object.entries(
			deelEndpointMeta as Record<string, { description?: string }>,
		)) {
			expect([id, meta.description]).not.toEqual([
				id,
				expect.stringMatching(
					/waits for approval|call this endpoint again for (a )?fresh|returned record can be used/i,
				),
			]);
		}
		expect(text('contracts.getAdditionalInfo')).toContain(
			'are left out of the answer',
		);
		expect(text('eorContracts.listBenefits')).toContain(
			'leaves that link (`worker_benefits_link`) out of the answer',
		);
	});
});
