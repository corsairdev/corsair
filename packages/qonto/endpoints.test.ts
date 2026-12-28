import { readFileSync } from 'node:fs';
import type { ApiError } from 'corsair/http';
import type { z } from 'zod';
import {
	endpointMeta,
	endpointSchemas,
	endpoints as endpointTree,
} from './endpoints';
import type { Route } from './endpoints/routes';
import { routes } from './endpoints/routes';
import { errorHandlers } from './error-handlers';

// Requests and replies differ by operation. Each one goes through its own schema.
type Value = z.infer<ReturnType<typeof z.json>>;
type Json = Record<string, Value>;
type Case = {
	id: string;
	method: string;
	url: string;
	args: Json;
	response: Value;
	/** Set when the plugin leaves a credential out of the reply. */
	result?: Value;
	/** The least that a finished change answers. */
	plain?: Json;
	status?: number;
	headers?: Record<string, string>;
	body?: Value;
	/** What the operation looks up before its change. */
	before?: { method: string; url: string; response: Value }[];
	/** What it reads again after its change. */
	after?: { method: string; url: string; response: Value }[];
};
const load = (file: string) =>
	JSON.parse(readFileSync(__dirname + '/' + file, 'utf8'));
const cases: Case[] = load('wire.json');
const examples: { requests: [string, Json][]; replies: [string, Value][] } =
	load('examples.json');
const key = 'mock-access';
const reply = (body: Value, init?: ResponseInit) =>
	body === null
		? new Response(null, { status: 204, ...init })
		: Response.json(body, init);

function call(id: string, args: Json, ctx: object = { key }): Promise<Value> {
	const [group, action] = id.split('.') as [string, string];
	// The fixture names the operation, so its input type is only known at run time.
	const tree = endpointTree as unknown as Record<
		string,
		Record<string, (ctx: object, args: Json) => Promise<Value>>
	>;
	return tree[group]![action]!(ctx, args);
}
const mock = () => jest.spyOn(globalThis, 'fetch');
const byId: Record<string, Route> = routes;
const byRisk = (risk: string) =>
	cases.find((c) => byId[c.id]!.riskLevel === risk && !c.before)!;
// Lets every look-up before a change succeed, then answers the change itself.
function answer(c: Case, response: Response) {
	// A refused change reads nothing afterwards. Its answers would stay in the queue.
	const spy = mock().mockReset();
	for (const look of c.before ?? [])
		spy.mockResolvedValueOnce(reply(look.response));
	spy.mockResolvedValueOnce(response);
	for (const look of c.after ?? [])
		spy.mockResolvedValueOnce(reply(look.response));
	return spy;
}
// Resolves with the refusal, so its fields can be checked.
const refusal = (c: Case): Promise<ApiError> =>
	call(c.id, c.args).then(
		() => {
			throw new Error(c.id + ' was not refused');
		},
		(error: ApiError) => error,
	);

it('has a request fixture for every route', () => {
	expect(cases.map((c) => c.id).sort()).toEqual(Object.keys(routes).sort());
	expect(Object.keys(endpointMeta).sort()).toEqual(
		Object.keys(endpointSchemas).sort(),
	);
});

it.each(cases)('$id sends $method and reads the reply', async (c) => {
	const spy = answer(
		c,
		reply(c.response, c.status ? { status: c.status } : undefined),
	);
	expect(await call(c.id, c.args)).toEqual(
		byId[c.id]!.empty ? null : (c.result ?? c.response),
	);
	const calls = spy.mock.calls.map(([url, init]) => [
		init?.method,
		String(url),
	]);
	const own = c.before?.length ?? 0;
	expect(calls.slice(0, own)).toEqual(
		(c.before ?? []).map((look) => [look.method, look.url]),
	);
	expect(calls.slice(own + 1)).toEqual(
		(c.after ?? []).map((look) => [look.method, look.url]),
	);
	const [url, init] = spy.mock.calls[own]!;
	expect(String(url)).toBe(c.url);
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	expect(headers.get('Accept')).toBe(
		byId[c.id]!.binary ? '*/*' : 'application/json',
	);
	expect(headers.get('Content-Type')).toBe(
		c.method === 'GET' || byId[c.id]!.form ? null : 'application/json',
	);
	for (const [name, value] of Object.entries(c.headers ?? {}))
		expect(headers.get(name)).toBe(value);
	const sent =
		init?.body instanceof FormData
			? Object.fromEntries(init.body)
			: init?.body && JSON.parse(String(init.body));
	expect(sent ?? undefined).toEqual(c.body);
});

it('takes the request examples in the reference', () => {
	expect(examples.requests.length).toBeGreaterThan(0);
	for (const [id, args] of examples.requests) {
		const { input } = endpointSchemas[id as keyof typeof endpointSchemas];
		expect([id, input.safeParse(args).error?.issues]).toEqual([id, undefined]);
	}
});
it('takes the reply examples in the reference', () => {
	expect(examples.replies.length).toBeGreaterThan(0);
	for (const [id, body] of examples.replies) {
		const { output } = endpointSchemas[id as keyof typeof endpointSchemas];
		expect([id, output.safeParse(body).error?.issues]).toEqual([id, undefined]);
	}
});

it('refuses a malformed token before a request and never repeats it', async () => {
	const spy = mock();
	const c = byRisk('read');
	for (const bad of ['bad key', 'bad\nkey', 'clé', '']) {
		const error = await call(c.id, c.args, { key: bad }).catch((e) => e);
		expect(error).toBeInstanceOf(Error);
		if (bad) expect(String(error)).not.toContain(bad);
	}
	expect(spy).not.toHaveBeenCalled();
});
it('keeps path values inside their segment', async () => {
	const spy = mock();
	const bad = [
		...['', '.', '..', '%2e%2e', '%252e%252e', '%2E.', 'a/b', '../a', 'a\\b'],
		...['a%2Fb', 'a%252Fb', 'a%5Cb', 'a?b=1', 'a#b', ' ', 'a\tb', 'a\nb', ' a'],
	];
	const paths: [string, Json, string][] = [
		...cases.map((c): [string, Json, string] => [
			c.id,
			c.args,
			byId[c.id]!.path,
		]),
		// These have a file of their own.
		...([
			[
				'transactions.uploadAttachment',
				{
					id: '4d5418bb-bd0d-4df4-865c-c07afab8bb48',
					file: 'https://example.org/invoice.pdf',
					idempotency_key: 'b1e0c1a4-6f0e-4a53-9f3c-0d9a3a1f6c11',
				},
				'/v2/transactions/{id}/attachments',
			],
			[
				'bankAccounts.downloadIbanCertificate',
				{ id: '4d5418bb-bd0d-4df4-865c-c07afab8bb48', locale: 'en' },
				'/v2/bank_accounts/{id}/iban_certificate',
			],
			[
				'creditNotes.download',
				{ id: '4d5418bb-bd0d-4df4-865c-c07afab8bb48' },
				'/v2/credit_notes/{id}/file',
			],
			[
				'sepaTransfers.downloadProof',
				{ id: '4d5418bb-bd0d-4df4-865c-c07afab8bb48' },
				'/v2/sepa/transfers/{id}/download_proof',
			],
		] as [string, Json, string][]),
	];
	let checked = 0;
	for (const [id, args, path] of paths)
		for (const [, field] of path.matchAll(/\{(\w+)\}/g))
			for (const value of bad) {
				checked++;
				await expect(call(id, { ...args, [field!]: value })).rejects.toThrow(
					'input at ' + field,
				);
			}
	expect(checked).toBeGreaterThan(0);
	expect(spy).not.toHaveBeenCalled();
});
const transfer = cases.find((c) => c.id === 'sepaTransfers.create')!;
it('hands back the token when the person has to confirm a payment', async () => {
	const spy = answer(
		transfer,
		Response.json(
			{
				message: 'SCA required',
				code: 'sca_required',
				sca_session_token: 'sca_1',
			},
			{ status: 428 },
		),
	);
	expect(await call(transfer.id, transfer.args)).toMatchObject({
		sca_required: true,
		sca_session_token: 'sca_1',
		next: expect.stringContaining('Nothing was done yet'),
	});
	const first = spy.mock.calls.at(-1)![1]!;
	expect(new Headers(first.headers).has('X-Qonto-Sca-Session-Token')).toBe(
		false,
	);
	answer(transfer, reply(transfer.response));
	const again = {
		...transfer.args,
		sca_session_token: 'sca_1',
		sca_method: 'passkey',
	};
	expect(await call(transfer.id, again)).toEqual(transfer.response);
	const second = spy.mock.calls.at(-1)![1]!;
	const headers = new Headers(second.headers);
	expect(headers.get('X-Qonto-Sca-Session-Token')).toBe('sca_1');
	expect(headers.get('X-Qonto-2fa-Preference')).toBe('passkey');
	expect(headers.get('X-Qonto-Idempotency-Key')).toBe(
		transfer.args.idempotency_key,
	);
	expect(second.body).toBe(first.body);
});
it('says that a phone has to be set up when there is no token', async () => {
	for (const c of [transfer, cases.find((x) => x.id === 'cards.create')!]) {
		answer(
			c,
			Response.json(
				{ errors: [{ code: 'sca_not_enabled', detail: 'private' }] },
				{ status: 428 },
			),
		);
		const { status, message } = await refusal(c);
		expect(status).toBe(428);
		expect(message).toContain('confirm this in the Qonto app');
		expect(message).toContain('(sca_not_enabled)');
		expect(message).not.toContain('private');
	}
});
it('names the field Qonto points at', async () => {
	answer(
		transfer,
		Response.json(
			{
				errors: [
					{
						code: 'invalid',
						detail: 'private',
						source: { pointer: '/transfer/amount' },
					},
				],
			},
			{ status: 422 },
		),
	);
	const { message } = await refusal(transfer);
	expect(message).toContain('(invalid). Fields: transfer.amount.');
	expect(message).not.toContain('private');
});
it('leaves the end out when a transfer or a direct debit has none', async () => {
	const spy = mock();
	const none: [string, string, string][] = [
		['recurringTransfers.create', 'recurring_transfer', 'last_execution_date'],
		[
			'directDebitSubscriptions.create',
			'direct_debit_subscription',
			'schedule_total_collection_count',
		],
	];
	for (const [id, group, field] of none) {
		const c = cases.find((x) => x.id === id)!;
		const body = c.args.body as Record<string, Json>;
		const saved = (c.response as Record<string, Json>)[group];
		answer(
			c,
			reply(
				{ [group]: { ...saved, [field]: null } },
				{ status: c.status ?? 200 },
			),
		);
		await call(id, {
			...c.args,
			body: { ...body, [group]: { ...body[group], [field]: null } },
		});
		const sent = JSON.parse(String(spy.mock.calls.at(-1)![1]?.body));
		expect(sent[group]).not.toHaveProperty(field);
	}
	const c = cases.find((x) => x.id === 'requests.createTransfer')!;
	const asked = (c.args.body as Record<string, Json>).request_transfer!;
	for (const last_recurrence_date of [null, '2097-06-30']) {
		const { request_transfer: made } = c.response as Record<string, Json>;
		answer(
			c,
			reply({
				request_transfer: {
					...made,
					scheduled_date: '2097-01-31',
					recurrence: 'monthly',
					last_recurrence_date,
				},
			}),
		);
		await call(c.id, {
			...c.args,
			body: {
				request_transfer: {
					...asked,
					scheduled_date: '2097-01-31',
					recurrence: 'monthly',
					last_recurrence_date,
				},
			},
		});
		const { request_transfer } = JSON.parse(
			String(spy.mock.calls.at(-1)![1]?.body),
		);
		expect(request_transfer).toEqual({
			...asked,
			scheduled_date: '2097-01-31',
			recurrence: 'monthly',
			...(last_recurrence_date && { last_recurrence_date }),
		});
	}
});
it('keeps public and signing links out of every plain read', async () => {
	const invoice = {
		id: 'i1',
		status: 'unpaid',
		invoice_url: 'https://pay.example.org/private',
	};
	const quote = {
		id: 'q1',
		quote_url: 'private',
		electronic_signature_url: 'private',
	};
	for (const [id, args, body] of [
		['clientInvoices.get', { id: 'i1' }, { client_invoice: invoice }],
		['clientInvoices.finalize', { id: 'i1' }, { client_invoice: invoice }],
		['clientInvoices.list', {}, { client_invoices: [invoice], meta: {} }],
		['quotes.get', { id: 'q1' }, { quote }],
		['quotes.list', {}, { quotes: [quote], meta: {} }],
		[
			'creditNotes.get',
			{ id: 'n1' },
			{ credit_note: { id: 'n1', credit_note_url: 'private' } },
		],
		[
			'directDebitMandates.get',
			{ direct_debit_mandate_id: 'm1' },
			{ direct_debit_mandate: { id: 'm1', sign_url: 'private' } },
		],
		[
			'directDebitSubscriptions.list',
			{},
			{
				direct_debit_subscriptions: [{ id: 's1', sign_url: 'private' }],
				meta: {},
			},
		],
	] as [string, Json, Json][]) {
		mock().mockResolvedValueOnce(Response.json(body));
		expect([id, JSON.stringify(await call(id, args))]).toEqual([
			id,
			expect.not.stringContaining('private'),
		]);
	}
	mock().mockResolvedValueOnce(Response.json({ client_invoice: invoice }));
	expect(await call('clientInvoices.revealUrl', { id: 'i1' })).toEqual({
		client_invoice: invoice,
	});
});
it('writes each kind of list the way Qonto reads it', async () => {
	const spy = mock().mockImplementation(async () =>
		Response.json({
			cards: [],
			quotes: [],
			transfers: [],
			beneficiaries: [],
			clients: [],
			supplier_invoices: [],
			transactions: [],
			meta: {},
		}),
	);
	const asked = async (id: string, args: Json) => {
		await call(id, args);
		return decodeURIComponent(
			new URL(String(spy.mock.calls.at(-1)![0])).search,
		);
	};
	expect(await asked('cards.list', { statuses: ['live', 'paused'] })).toBe(
		'?statuses[]=live&statuses[]=paused',
	);
	expect(
		await asked('beneficiaries.list', {
			iban: ['FR7616798000010000005663951'],
		}),
	).toBe('?iban[]=FR7616798000010000005663951');
	expect(
		await asked('sepaTransfers.list', {
			status: ['settled'],
			beneficiary_ids: ['b1'],
		}),
	).toBe('?status[]=settled&beneficiary_ids[]=b1');
	expect(await asked('quotes.list', { status: ['approved', 'canceled'] })).toBe(
		'?filter[status]=approved,canceled',
	);
	expect(
		await asked('international.listTransfers', {
			status: ['pending', 'settled'],
		}),
	).toBe('?status=pending&status=settled');
	expect(await asked('clients.list', { name: 'Acme' })).toBe(
		'?filter[name]=Acme',
	);
	expect(
		await asked('supplierInvoices.list', {
			attachment_id: ['a1'],
			status: 'to_pay',
		}),
	).toBe('?filter[status]=to_pay&filter[attachment_id][]=a1');
});
it('sends what a saved supplier reads as', async () => {
	const supplier = {
		name: 'ACME SAS',
		currency: 'EUR',
		default_vat_rate: 20,
		tax_identifiers: { vat_number: 'FR12345678901', tin_number: '123456789' },
		address: {
			street_address: '1 rue de la Paix',
			zip_code: '75002',
			city: 'Paris',
			country_code: 'FR',
		},
		payment_details: { iban: 'FR7630006000011234567890189' },
	};
	const spy = mock().mockResolvedValueOnce(
		Response.json({ supplier: { id: 's1', ...supplier } }),
	);
	await call('suppliers.replace', { id: 's1', body: { supplier } });
	expect(JSON.parse(String(spy.mock.calls[0]![1]?.body))).toEqual({ supplier });
});
it('gives the token when the bank of the payee does not answer, and says so', async () => {
	const verify = cases.find((c) => c.id === 'payees.verify')!;
	const meta = { proof_token: { token: 'proof_1' } };
	for (const [status, code] of [
		[400, 'BAD_REQUEST_ERROR_RESPONDING_BANK_NOT_AVAILABLE'],
		[503, 'GATEWAY_TIMEOUT_ERROR_RESPONDING_BANK'],
	] as const) {
		mock().mockResolvedValueOnce(
			Response.json({ errors: [{ code, meta }] }, { status }),
		);
		expect(await call(verify.id, verify.args)).toMatchObject({
			match_result: 'NAME_NOT_CHECKED',
			proof_token: { token: 'proof_1' },
			warning: expect.stringContaining('the name was NOT checked'),
		});
	}
	// A mistake in the request is one, also with a token beside it.
	mock().mockResolvedValueOnce(
		Response.json(
			{ errors: [{ code: 'BAD_REQUEST_ERROR_FORMAT', meta }] },
			{ status: 400 },
		),
	);
	expect(await refusal(verify)).toMatchObject({ status: 400 });
});
it('says which scope is missing, and when a confirmation ran out', async () => {
	const forbidden = () =>
		Response.json(
			{ errors: [{ code: 'forbidden', detail: 'insufficient scopes' }] },
			{ status: 403 },
		);
	answer(transfer, forbidden());
	expect((await refusal(transfer)).message).toContain(
		'has to have the scope payment.write. Add it to your Qonto app',
	);
	const late = Response.json({ message: 'private' }, { status: 412 });
	answer(transfer, late);
	const again = {
		...transfer,
		args: { ...transfer.args, sca_session_token: 'sca_1' },
	};
	const { message } = await refusal(again);
	expect(message).toBe(
		'Qonto sepaTransfers.create failed with 412. This call did nothing, but an earlier one with this token may have. Look at the list first, then start again without the token, with the same key.',
	);
	// Not every request that a person confirms has a key.
	const limits = cases.find((c) => c.id === 'cards.updateLimits')!;
	answer(limits, Response.json({}, { status: 412 }));
	expect(
		(
			await refusal({
				...limits,
				args: { ...limits.args, sca_session_token: 'sca_1' },
			})
		).message,
	).toMatch(/then start again without the token\.$/);
	answer(transfer, Response.json({ message: 'private' }, { status: 412 }));
	expect((await refusal(transfer)).message).toContain(
		'not in a state that allows this',
	);
});
it('sends a second approval for abroad to the Qonto app', async () => {
	const abroad = cases.find((c) => c.id === 'international.createTransfer')!;
	for (const [c, text] of [
		[abroad, 'send it again in the Qonto app'],
		[transfer, 'use requests.createTransfer'],
	] as const) {
		answer(
			c,
			Response.json(
				{ errors: [{ code: 'payment_policy_approval_required' }] },
				{ status: 422 },
			),
		);
		expect((await refusal(c)).message).toContain(text);
	}
});
it('leaves trusting and approving to a person', () => {
	const names = Object.keys(endpointMeta);
	expect(names).not.toContain('beneficiaries.trust');
	expect(names).not.toContain('requests.approve');
	expect(
		Object.values(byId).filter(({ path }) => /\/(trust|approve)$/.test(path)),
	).toEqual([]);
});
it('names an unknown field without sending it', async () => {
	const spy = mock();
	const c = byRisk('read');
	await expect(call(c.id, { ...c.args, unknownField: 1 })).rejects.toThrow(
		'Invalid Qonto',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('reports the status, code and wait of a throttled read', async () => {
	const c = byRisk('read');
	mock().mockResolvedValueOnce(
		Response.json(
			{
				errors: [{ code: 'too_many_requests', detail: 'private' }],
				trace_id: '6f1a2b3c',
			},
			{
				status: 429,
				headers: { 'Retry-After': '4' },
			},
		),
	);
	const error = await refusal(c);
	expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
	// Our own sentence, never the words of the vendor.
	expect(error.body).toEqual({ message: error.message });
	expect(error.message).toContain('too_many_requests');
	expect(error.message).not.toContain('private');
	expect(await errorHandlers.RATE_LIMIT.handler(error)).toMatchObject({
		maxRetries: 3,
		headersRetryAfterMs: 4000,
	});
});
it('keeps the status and the wait of an error whose text breaks off', async () => {
	const broken = new ReadableStream({
		start: (stream) => stream.error(new Error('private')),
	});
	mock().mockResolvedValueOnce(
		new Response(broken, { status: 429, headers: { 'Retry-After': '4' } }),
	);
	const error = await refusal(byRisk('read'));
	expect(error).toMatchObject({ status: 429, retryAfter: 4000 });
	expect(error.message).not.toContain('private');
});
it('names the refused fields and keeps their messages out', async () => {
	mock().mockResolvedValueOnce(
		Response.json(
			{ error: { fields: { 'items.4.name': ['private'], 'a b': [] } } },
			{ status: 422 },
		),
	);
	const { message } = await refusal(byRisk('destructive'));
	expect(message).toContain('Fields: items.4.name.');
	expect(message).not.toContain('private');
});
it('does not take an empty answer or a refused token for a working sign-in', async () => {
	const check = cases.find((c) => c.id === 'memberships.getMine')!;
	mock()
		.mockResolvedValueOnce(new Response(''))
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(
			Response.json(
				{
					errors: [{ code: 'unauthorized', detail: 'Invalid credentials' }],
					trace_id: '72cf683bff20f6991423b6db2e25d76d',
				},
				{ status: 401 },
			),
		);
	for (let i = 0; i < 2; i++)
		await expect(call(check.id, check.args)).rejects.toThrow(
			'Invalid or empty',
		);
	expect(await refusal(check)).toMatchObject({ status: 401 });
});
it('never reports a finished change as failed', async () => {
	const change = cases.find(
		(c) => byId[c.id]!.riskLevel !== 'read' && !byId[c.id]!.empty && !c.before,
	)!;
	// One reply is not what the reference shows, the others can't be read at all.
	const replies: [string, string][] = [
		['"text"', 'odd reply at'],
		['{"id":', "but its reply couldn't be read"],
		['<html>', "but its reply couldn't be read"],
	];
	for (const [body, text] of replies) {
		mock().mockResolvedValueOnce(new Response(body));
		const { message } = await refusal(change);
		expect(message).toContain('Qonto accepted ' + change.id);
		expect(message).toContain(text);
		expect(message).toMatch(/Check the outcome before retrying|It may be done/);
	}
});
it('does not return a refusal inside a 200 as a record', async () => {
	const some = cases.filter((c) => !byId[c.id]!.accept && !byId[c.id]!.binary);
	const write = some.find(
		(c) => byId[c.id]!.riskLevel !== 'read' && !byId[c.id]!.empty && !c.before,
	)!;
	const read = some.find((c) => byId[c.id]!.riskLevel === 'read')!;
	for (const c of [write, read])
		for (const [body, status] of [
			[{ status: 422, success: false, message: 'private' }, 422],
			[{ success: false }, 400],
			[{ error: { code: 'no_stock', message: 'private' } }, 400],
		] as const) {
			mock().mockResolvedValueOnce(Response.json(body));
			const error = await refusal(c);
			expect(error).toMatchObject({ status });
			expect(error.message).toContain(c.id + ' failed with ' + status);
			expect(error.message).not.toContain('private');
		}
});
it('takes only the documented answer to a change for done', async () => {
	const changes = cases.filter((c) => byId[c.id]!.riskLevel !== 'read');
	expect(changes.length).toBeGreaterThan(0);
	for (const c of changes) {
		const { empty, mayBeEmpty } = byId[c.id]!;
		const words = [
			'{"status":"rejected"}',
			'{"message":"Not saved"}',
			'{"status":"error","message":"private"}',
		];
		if (empty) words.push('false', '0', '"Failed"', '["x"]');
		else if (!mayBeEmpty) words.push('{}');
		for (const body of words) {
			answer(c, new Response(body));
			const { message } = await refusal(c);
			expect(message).toContain(c.id);
			expect(message).toMatch(
				/Check the outcome before retrying|It may be done/,
			);
			expect(message).not.toContain('private');
		}
	}
});
it('takes a reply with only the ID or another proof for done, and no empty record', async () => {
	const saved = cases.filter((c) => byId[c.id]!.tells);
	expect(saved.length).toBeGreaterThan(0);
	for (const c of saved) {
		answer(c, Response.json(c.plain!));
		await expect(call(c.id, c.args)).resolves.toBeTruthy();
		const fields = byId[c.id]!.tells!.map((path) => path.split('.')[0]!);
		for (const body of [
			Object.fromEntries(fields.map((name) => [name, {}])),
			{
				errorMessage: 'private',
				workflowError: 'private',
				failureReason: 'private',
			},
		]) {
			answer(c, Response.json(body));
			const { message } = await refusal(c);
			// A documented field for errors has a sentence of its own.
			if (!byId[c.id]!.fault)
				expect(message).toMatch(
					/Check the outcome before retrying|It may be done/,
				);
			expect(message).not.toContain('private');
		}
	}
});
it('keeps a saved record whose own status is a failure', async () => {
	const saved = cases.filter(
		(c) => byId[c.id]!.tells && !Array.isArray(c.response),
	);
	expect(saved.length).toBeGreaterThan(0);
	for (const c of saved) {
		// Every reply here is an object, which the filter above can't tell TypeScript.
		const { status: _, ...record } = c.response as Json;
		answer(c, Response.json({ ...record, state: 'failed' }));
		await expect(call(c.id, c.args)).resolves.toBeTruthy();
	}
});
it('hides every part of a saved address but its host', async () => {
	const c = cases.find((x) => byId[x.id]!.maskUrls)!;
	const field = byId[c.id]!.maskUrls![0]!.split('.').at(-1)!;
	for (const [saved, shown] of [
		['https://example.org', 'https://example.org'],
		['https://example.org/', 'https://example.org'],
		['https://example.org/private/..', 'https://example.org/***'],
		['https://example.org/private/%2e%2e/', 'https://example.org/***'],
		['https://user:private@example.org/', 'https://example.org/***'],
		['https://example.org/?key=private', 'https://example.org/***'],
		['https://example.org/#private', 'https://example.org/***'],
		['private', '***'],
	]) {
		const body = JSON.parse(JSON.stringify(c.response), (name, item) =>
			name === field && item ? saved : item,
		);
		answer(c, Response.json(body));
		const text = JSON.stringify(await call(c.id, c.args));
		expect(text).toContain(JSON.stringify(field) + ':' + JSON.stringify(shown));
		expect(text).not.toContain('private');
	}
});

// Each of these publishes, shares, or replaces or removes something saved.
it.each([
	'bankAccounts.create',
	'bankAccounts.close',
	'sepaTransfers.create',
	'sepaTransfers.cancel',
	'recurringTransfers.create',
	'bulkTransfers.create',
	'internalTransfers.create',
	'beneficiaries.create',
	'beneficiaries.update',
	'suppliers.create',
	'international.createTransfer',
	'international.createBeneficiary',
	'requests.decline',
	'requests.createTransfer',
	'cards.create',
	'cards.createMany',
	'cards.lock',
	'cards.updateLimits',
	'paymentLinks.create',
	'terminals.createPayment',
	'directDebitMandates.create',
	'directDebitMandates.revealSignUrl',
	'directDebitSubscriptions.create',
	'clientInvoices.issue',
	'clientInvoices.finalize',
	'clientInvoices.send',
	'clientInvoices.revealUrl',
	'quotes.revealUrl',
	'creditNotes.create',
	'recurringInvoices.create',
	'recurringInvoices.replace',
	'reminders.set',
	'invoicingSettings.update',
	'suppliers.replace',
	'memberships.invite',
	'webhookSubscriptions.create',
] as const)('%s needs approval', (id) => {
	expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it.each<[string, Json, string]>([
	[
		'sepaTransfers.create',
		{
			payee_name: 'Acme',
			match_result: 'MATCH_RESULT_MATCH',
			body: {
				vop_proof_token: 'p',
				transfer: {
					bank_account_id: 'b1',
					reference: 'a',
					amount: '10.00',
					beneficiary_id: 'x1',
				},
			},
		},
		'idempotency_key',
	],
	[
		'sepaTransfers.create',
		{
			idempotency_key: 'b1e0c1a4-6f0e-4a53-9f3c-0d9a3a1f6c11',
			payee_name: 'Acme',
			match_result: 'MATCH_RESULT_MATCH',
			body: {
				vop_proof_token: 'p',
				transfer: { bank_account_id: 'b1', reference: 'a', amount: '10.00' },
			},
		},
		'body.transfer.beneficiary_id',
	],
	[
		'sepaTransfers.create',
		{
			idempotency_key: 'b1e0c1a4-6f0e-4a53-9f3c-0d9a3a1f6c11',
			payee_name: 'Acme',
			match_result: 'MATCH_RESULT_MATCH',
			body: {
				vop_proof_token: 'p',
				transfer: {
					bank_account_id: 'b1',
					reference: 'a',
					amount: '10.00',
					beneficiary_id: 'x1',
					beneficiary: { name: 'a', iban: 'DE91100000000123456789' },
				},
			},
		},
		'body.transfer.beneficiary_id',
	],
	[
		'sepaTransfers.create',
		{
			idempotency_key: 'b1e0c1a4-6f0e-4a53-9f3c-0d9a3a1f6c11',
			payee_name: 'Acme',
			match_result: 'MATCH_RESULT_MATCH',
			body: {
				vop_proof_token: 'p',
				transfer: {
					bank_account_id: 'b1',
					reference: 'a',
					amount: '10.00',
					beneficiary: { name: 'a', iban: 'DEXXXXXXXXXXXXXXXXXXXX' },
				},
			},
		},
		'body.transfer.beneficiary.iban',
	],
	[
		'sepaTransfers.create',
		{
			idempotency_key: 'b1e0c1a4-6f0e-4a53-9f3c-0d9a3a1f6c11',
			payee_name: 'Acme',
			match_result: 'MATCH_RESULT_MATCH',
			body: {
				vop_proof_token: 'p',
				transfer: {
					bank_account_id: 'b1',
					reference: 'a',
					amount: '0.00',
					beneficiary_id: 'x1',
				},
			},
		},
		'body.transfer.amount',
	],
	[
		'sepaTransfers.create',
		{
			idempotency_key: 'b1e0c1a4-6f0e-4a53-9f3c-0d9a3a1f6c11',
			payee_name: 'Acme',
			match_result: 'MATCH_RESULT_MATCH',
			body: {
				vop_proof_token: 'p',
				transfer: {
					bank_account_id: 'b1',
					reference: 'a',
					amount: '10.005',
					beneficiary_id: 'x1',
				},
			},
		},
		'body.transfer.amount',
	],
	[
		'sepaTransfers.create',
		{
			idempotency_key: 'b1e0c1a4-6f0e-4a53-9f3c-0d9a3a1f6c11',
			payee_name: 'Acme',
			match_result: 'MATCH_RESULT_MATCH',
			body: {
				vop_proof_token: 'p',
				transfer: {
					bank_account_id: 'b1',
					reference: 'a',
					amount: '10.00',
					beneficiary_id: 'x1',
					scheduled_date: '2027-02-30',
				},
			},
		},
		'body.transfer.scheduled_date',
	],
	[
		'sepaTransfers.create',
		{
			idempotency_key: 'b1e0c1a4-6f0e-4a53-9f3c-0d9a3a1f6c11',
			payee_name: 'Acme',
			match_result: 'MATCH_RESULT_MATCH',
			body: {
				transfer: {
					bank_account_id: 'b1',
					reference: 'a',
					amount: '10.00',
					beneficiary_id: 'x1',
				},
			},
		},
		'body.vop_proof_token',
	],
	[
		'sepaTransfers.create',
		{
			idempotency_key: 'b1e0c1a4-6f0e-4a53-9f3c-0d9a3a1f6c11',
			match_result: 'MATCH_RESULT_MATCH',
			body: {
				vop_proof_token: 'p',
				transfer: {
					bank_account_id: 'b1',
					reference: 'a',
					amount: '10.00',
					beneficiary_id: 'x1',
				},
			},
		},
		'payee_name',
	],
	[
		'sepaTransfers.create',
		{
			idempotency_key: 'b1e0c1a4-6f0e-4a53-9f3c-0d9a3a1f6c11',
			payee_name: 'Acme',
			body: {
				vop_proof_token: 'p',
				transfer: {
					bank_account_id: 'b1',
					reference: 'a',
					amount: '10.00',
					beneficiary_id: 'x1',
				},
			},
		},
		'match_result',
	],
	[
		'sepaTransfers.create',
		{
			idempotency_key: 'b1e0c1a4-6f0e-4a53-9f3c-0d9a3a1f6c11',
			payee_name: 'Acme',
			match_result: 'MATCH_RESULT_MATCH',
			body: {
				vop_proof_token: 'p',
				transfer: {
					bank_account_id: 'b1',
					reference: 'a',
					amount: '10.00',
					beneficiary: { name: 'a', iban: 'FR76XXXXXXXXXXXXXXXXXXXXXXX' },
				},
			},
		},
		'body.transfer.beneficiary.iban',
	],
	[
		'sepaTransfers.create',
		{
			idempotency_key: 'b1e0c1a4-6f0e-4a53-9f3c-0d9a3a1f6c11',
			payee_name: 'Acme',
			match_result: 'MATCH_RESULT_MATCH',
			body: {
				vop_proof_token: 'p',
				transfer: {
					bank_account_id: 'b1',
					reference: 'a',
					amount: '10.00',
					beneficiary: { name: 'a', iban: 'FR7730006000011234567890189' },
				},
			},
		},
		'body.transfer.beneficiary.iban',
	],
	[
		'recurringTransfers.create',
		{
			idempotency_key: 'b1e0c1a4-6f0e-4a53-9f3c-0d9a3a1f6c11',
			payee_name: 'Acme',
			match_result: 'MATCH_RESULT_MATCH',
			body: {
				vop_proof_token: 'p',
				recurring_transfer: {
					bank_account_id: 'b1',
					reference: 'a',
					amount: '10.00',
					beneficiary_id: 'x1',
					frequency: 'monthly',
					first_execution_date: '2027-02-01',
				},
			},
		},
		'body.recurring_transfer.last_execution_date',
	],
	[
		'bulkTransfers.create',
		{
			idempotency_key: 'b1e0c1a4-6f0e-4a53-9f3c-0d9a3a1f6c11',
			body: { vop_proof_token: 'p', bank_account_id: 'b1', bulk_transfers: [] },
		},
		'body.bulk_transfers',
	],
	[
		'bulkTransfers.create',
		{
			idempotency_key: 'b1e0c1a4-6f0e-4a53-9f3c-0d9a3a1f6c11',
			body: {
				vop_proof_token: 'p',
				bank_account_id: 'b1',
				is_aggregated: true,
				bulk_transfers: [
					{
						beneficiary_id: 'x1',
						reference: 'a',
						amount: '1',
						client_transfer_id: 't1',
						payee_name: 'Acme',
						match_result: 'MATCH_RESULT_MATCH',
					},
				],
			},
		},
		'body.reference',
	],
	[
		'bulkTransfers.create',
		{
			idempotency_key: 'b1e0c1a4-6f0e-4a53-9f3c-0d9a3a1f6c11',
			body: {
				vop_proof_token: 'p',
				bank_account_id: 'b1',
				bulk_transfers: [
					{
						beneficiary_id: 'x1',
						reference: 'a',
						amount: '1',
						client_transfer_id: 't1',
					},
				],
			},
		},
		'body.bulk_transfers.0.payee_name',
	],
	[
		'internalTransfers.create',
		{
			idempotency_key: 'b1e0c1a4-6f0e-4a53-9f3c-0d9a3a1f6c11',
			body: {
				internal_transfer: {
					debit_iban: 'FR7630006000011234567890189',
					credit_iban: 'FR7630006000011234567890189',
					reference: 'a',
					amount: '-5',
					currency: 'EUR',
				},
			},
		},
		'body.internal_transfer.amount',
	],
	['beneficiaries.untrust', { body: { ids: [] } }, 'body.ids'],
	[
		'directDebitSubscriptions.create',
		{
			body: {
				direct_debit_subscription: {
					client_id: 'c1',
					bank_account_id: 'b1',
					initial_collection_date: '2027-02-01',
					amount: { value: '10.00', currency: 'EUR' },
					reference: 'a',
					notify_client: true,
					schedule_type: 'monthly',
					send_mandate_signature_email: true,
				},
			},
		},
		'body.direct_debit_subscription.schedule_total_collection_count',
	],
	[
		'directDebitSubscriptions.create',
		{
			body: {
				direct_debit_subscription: {
					client_id: 'c1',
					bank_account_id: 'b1',
					initial_collection_date: '2027-02-01',
					amount: { value: '10.00', currency: 'EUR' },
					reference: 'a',
					notify_client: true,
					schedule_type: 'monthly',
					schedule_total_collection_count: null,
				},
			},
		},
		'body.direct_debit_subscription.send_mandate_signature_email',
	],
	[
		'directDebitSubscriptions.create',
		{
			body: {
				direct_debit_subscription: {
					client_id: 'c1',
					bank_account_id: 'b1',
					initial_collection_date: '2027-02-01',
					amount: { value: '10.00', currency: 'EUR' },
					reference: 'a',
					notify_client: true,
					schedule_type: 'custom',
					schedule_total_collection_count: null,
					send_mandate_signature_email: true,
				},
			},
		},
		'body.direct_debit_subscription.schedule_custom_interval',
	],
	[
		'directDebitSubscriptions.create',
		{
			body: {
				direct_debit_subscription: {
					client_id: 'c1',
					bank_account_id: 'b1',
					initial_collection_date: '2027-02-01',
					amount: { value: '10.00', currency: 'EUR' },
					reference: 'a',
					notify_client: true,
					schedule_type: 'one_off',
					schedule_total_collection_count: 5,
					send_mandate_signature_email: true,
				},
			},
		},
		'body.direct_debit_subscription.schedule_total_collection_count',
	],
	[
		'directDebitSubscriptions.create',
		{
			body: {
				direct_debit_subscription: {
					client_id: 'c1',
					bank_account_id: 'b1',
					initial_collection_date: '2027-02-01',
					amount: { value: '10.00', currency: 'EUR' },
					reference: 'a',
					notify_client: true,
					schedule_type: 'monthly',
					schedule_total_collection_count: null,
					send_mandate_signature_email: true,
					schedule_custom_interval: 2,
				},
			},
		},
		'body.direct_debit_subscription.schedule_custom_interval',
	],
	[
		'cards.create',
		{ idempotency_key: 'b1e0c1a4-6f0e-4a53-9f3c-0d9a3a1f6c11' },
		'body',
	],
	['cards.createMany', { body: { cards: [{}] } }, 'body.cards.0'],
	[
		'cards.updateLimits',
		{ id: '4d5418bb-bd0d-4df4-865c-c07afab8bb48', body: { card: {} } },
		'body.card',
	],
	[
		'cards.updateLimits',
		{
			id: '4d5418bb-bd0d-4df4-865c-c07afab8bb48',
			body: { card: { payment_daily_limit: 50 } },
		},
		'body.card',
	],
	[
		'cards.updateLimits',
		{
			id: '4d5418bb-bd0d-4df4-865c-c07afab8bb48',
			body: {
				card: { payment_daily_limit: 50, payment_daily_limit_option: false },
			},
		},
		'body.card',
	],
	[
		'cards.updateLimits',
		{
			id: '4d5418bb-bd0d-4df4-865c-c07afab8bb48',
			body: {
				card: {
					payment_transaction_limit: -5,
					payment_transaction_limit_option: true,
				},
			},
		},
		'body',
	],
	[
		'terminals.createPayment',
		{
			idempotency_key: 'b1e0c1a4-6f0e-4a53-9f3c-0d9a3a1f6c11',
			id: '4d5418bb-bd0d-4df4-865c-c07afab8bb48',
			body: { amount: { value: '5000000', currency: 'EUR' } },
		},
		'body.amount.value',
	],
	[
		'paymentLinks.create',
		{
			body: {
				payment_link: {
					potential_payment_methods: ['credit_card'],
					reusable: false,
					items: [
						{
							title: 'a',
							quantity: 1,
							unit_price: { value: 'abc', currency: 'USD' },
							vat_rate: '0.2',
						},
					],
				},
			},
		},
		'body',
	],
	[
		'paymentLinks.create',
		{
			body: {
				payment_link: {
					potential_payment_methods: [],
					reusable: false,
					items: [
						{
							title: 'a',
							quantity: 1,
							unit_price: { value: '1.00', currency: 'EUR' },
							vat_rate: '0.2',
						},
					],
				},
			},
		},
		'body',
	],
	[
		'requests.createFlashCard',
		{
			body: {
				request_flash_card: {
					payment_lifespan_limit: '-5 pounds',
					pre_expires_at: '2027-02-01T00:00:00Z',
				},
			},
		},
		'body.request_flash_card.payment_lifespan_limit',
	],
	[
		'requests.createTransfer',
		{
			idempotency_key: 'b1e0c1a4-6f0e-4a53-9f3c-0d9a3a1f6c11',
			body: {
				request_transfer: {
					note: 'a',
					credit_iban: 'FR7630006000011234567890189',
					credit_account_name: 'a',
					credit_account_currency: 'EUR',
					amount: '10',
					currency: 'EUR',
					reference: 'a',
					recurrence: 'monthly',
					scheduled_date: '2027-02-01',
				},
			},
		},
		'body.request_transfer.last_recurrence_date',
	],
	[
		'requests.createTransfer',
		{
			idempotency_key: 'b1e0c1a4-6f0e-4a53-9f3c-0d9a3a1f6c11',
			body: {
				request_transfer: {
					note: 'a',
					credit_iban: 'FR7630006000011234567890189',
					credit_account_name: 'a',
					credit_account_currency: 'EUR',
					amount: '10',
					currency: 'EUR',
					reference: 'a',
					recurrence: 'monthly',
					last_recurrence_date: null,
				},
			},
		},
		'body.request_transfer.scheduled_date',
	],
	[
		'suppliers.replace',
		{
			id: '4d5418bb-bd0d-4df4-865c-c07afab8bb48',
			body: {
				supplier: {
					name: 'a',
					tax_identifiers: { vat_number: 'FR*******8901' },
				},
			},
		},
		'body.supplier.tax_identifiers.vat_number',
	],
	[
		'clientInvoices.createDraft',
		{
			body: {
				client_id: 'c1',
				issue_date: '2027-01-15',
				due_date: '2027-02-15',
				payment_methods: { iban: 'FR7630006000011234567890189' },
				items: [
					{
						title: 'a',
						quantity: '1',
						unit_price: { value: '1.00', currency: 'EUR' },
						vat_rate: '0.2',
					},
				],
				status: 'unpaid',
			},
		},
		'body',
	],
	[
		'clientInvoices.issue',
		{
			body: {
				client_id: 'c1',
				issue_date: '2027-01-15',
				due_date: '2027-02-15',
				payment_methods: { iban: 'FR7630006000011234567890189' },
				items: [
					{
						title: 'a',
						quantity: '1',
						unit_price: { value: '1.00', currency: 'EUR' },
						vat_rate: '0.2',
					},
				],
				status: 'draft',
			},
		},
		'body',
	],
	[
		'clientInvoices.updateDraft',
		{ id: '4d5418bb-bd0d-4df4-865c-c07afab8bb48', body: {} },
		'body',
	],
	[
		'clientInvoices.send',
		{
			id: '4d5418bb-bd0d-4df4-865c-c07afab8bb48',
			body: { send_to: [], email_title: 'a' },
		},
		'body.send_to',
	],
	[
		'recurringInvoices.create',
		{
			body: {
				client_id: '5c1f4e3a-9b7d-4a1e-8f2c-3d6b8a0e7f11',
				start_date: '2030-01-01',
				frequency: { value: 1, recurrence: 'monthly' },
				payment_terms_days: 30,
				bank_account: { iban: 'FR7630006000011234567890189' },
				items: [
					{
						title: 'Consulting',
						quantity: '1',
						unit_price: { value: '100.00', currency: 'EUR' },
						vat_rate: '0.2',
					},
				],
			},
		},
		'body.invoice_status',
	],
	[
		'recurringInvoices.create',
		{
			body: {
				client_id: '5c1f4e3a-9b7d-4a1e-8f2c-3d6b8a0e7f11',
				start_date: '2030-01-01',
				frequency: { value: 1, recurrence: 'monthly' },
				payment_terms_days: 30,
				invoice_status: 'unpaid',
				bank_account: { iban: 'FR7630006000011234567890189' },
				items: [
					{
						title: 'Consulting',
						quantity: '1',
						unit_price: { value: '100.00', currency: 'EUR' },
						vat_rate: '0.2',
					},
				],
			},
		},
		'body.email_template',
	],
	[
		'reminders.set',
		{
			body: {
				client_id: 'c1',
				send_to: ['a@example.org'],
				rules: [{ operator: 'before', email_title: 'a' }],
			},
		},
		'body.rules',
	],
	[
		'cashFlowTargets.delete',
		{ category_id: 'c1', year: 2027, month: 13 },
		'month',
	],
	[
		'suppliers.replace',
		{
			id: '4d5418bb-bd0d-4df4-865c-c07afab8bb48',
			body: {
				supplier: { name: 'a', payment_details: { iban: 'FR76****0189' } },
			},
		},
		'body.supplier.payment_details.iban',
	],
	[
		'webhookSubscriptions.create',
		{ body: { callback_url: 'http://example.org', types: ['v1/cards'] } },
		'body.callback_url',
	],
	[
		'webhookSubscriptions.replace',
		{
			id: '4d5418bb-bd0d-4df4-865c-c07afab8bb48',
			body: { callback_url: 'https://example.org/***', types: ['v1/cards'] },
		},
		'body.callback_url',
	],
	[
		'cards.updateOptions',
		{
			id: '4d5418bb-bd0d-4df4-865c-c07afab8bb48',
			body: { card: { atm_option: true } },
		},
		'body.card.nfc_option',
	],
])('%s refuses %j', async (id, args, place) => {
	const spy = mock();
	await expect(call(id, args)).rejects.toThrow('input at ' + place + '.');
	expect(spy).not.toHaveBeenCalled();
});

it('takes a blank answer where the reply says nothing', async () => {
	const change = cases.find((c) => byId[c.id]!.empty && !c.before)!;
	for (const body of ['', ' ', '{}', 'true', 'null']) {
		mock().mockResolvedValueOnce(new Response(body));
		expect(await call(change.id, change.args)).toBeNull();
	}
	for (const body of ['false', '0', '"Failed"']) {
		mock().mockResolvedValueOnce(new Response(body));
		expect((await refusal(change)).message).toContain(
			'in a way it does not document. Check the outcome before retrying',
		);
	}
	for (const body of ['<html>', '{"id":']) {
		mock().mockResolvedValueOnce(new Response(body));
		expect((await refusal(change)).message).toContain(
			'accepted ' + change.id + ", but its reply couldn't be read",
		);
	}
	mock().mockResolvedValueOnce(
		Response.json({ error: { message: 'private' } }),
	);
	const { message } = await refusal(change);
	expect(message).toContain(change.id + ' failed with 400');
	expect(message).not.toContain('private');
});

it.each([
	[
		{ errors: [{ code: 'payment_policy_approval_required' }] },
		'A second person has to approve this amount: use requests.createTransfer',
	],
	[
		{ errors: [{ code: 'attachment_required' }] },
		'Add attachment_ids: a transfer of EUR 30,000 or more needs one',
	],
])('explains %j', async (body, text) => {
	mock().mockResolvedValueOnce(Response.json(body, { status: 403 }));
	const { message } = await refusal(byRisk('destructive'));
	expect(message).toContain(text);
});
it('never retries a throttled write and warns after an uncertain one', async () => {
	const c = byRisk('destructive');
	mock()
		.mockResolvedValueOnce(Response.json({}, { status: 429 }))
		.mockRejectedValueOnce(new Error('private'))
		.mockResolvedValueOnce(Response.json({}, { status: 502 }));
	const error = await refusal(c);
	expect(await errorHandlers.RATE_LIMIT.handler(error)).toEqual({
		maxRetries: 0,
	});
	for (let i = 0; i < 2; i++)
		await expect(call(c.id, c.args)).rejects.toThrow(
			/Check the outcome before retrying|It may be done/,
		);
});
it('renews a refused write once and gives up on the second refusal', async () => {
	const c = byRisk('destructive');
	const fresh = 'fresh';
	const refresh = jest.fn(async () => fresh);
	const spy = mock().mockImplementation(async () =>
		Response.json({}, { status: 401 }),
	);
	await expect(
		call(c.id, c.args, { key, _refreshAuth: refresh }),
	).rejects.toMatchObject({ status: 401 });
	expect(refresh).toHaveBeenCalledTimes(1);
	expect(spy).toHaveBeenCalledTimes(2);
	expect(new Headers(spy.mock.calls[1]![1]?.headers).get('Authorization')).toBe(
		'Bearer fresh',
	);
});
