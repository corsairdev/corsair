import { downloadPublicFile } from 'corsair/http';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	downloadPublicFile: jest.fn(),
}));

import { FINMO_API_BASE } from './client';
import { finmoEndpointsNested } from './endpoints/catalog';
import { finmoDefinitions, finmoOperations } from './endpoints/manifest';
import { queryValue } from './endpoints/operations';
import type { FinmoContext } from './index';

// Every call goes through the real client and core transport; only fetch is fake.

type Captured = {
	url: string;
	method: string;
	headers: Record<string, string>;
	// `unknown` because the sent body is a JSON string.
	body: unknown;
};

let calls: Captured[] = [];

function reply(
	status: number,
	// `unknown` because each case answers its own JSON body.
	body: unknown,
	contentType = 'application/json',
) {
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(async (input, init) => {
			const headers: Record<string, string> = {};
			new Headers(init?.headers).forEach((value, key) => {
				headers[key] = value;
			});
			calls.push({
				url: String(input),
				method: init?.method ?? 'GET',
				headers,
				body: init?.body,
			});
			const payload =
				body instanceof Uint8Array
					? body
					: body === undefined
						? null
						: typeof body === 'string' && contentType !== 'application/json'
							? body
							: JSON.stringify(body);
			return new Response(payload, {
				status,
				headers: body === undefined ? {} : { 'content-type': contentType },
			});
		});
}

// jest-yaml-transform turns the yaml into a plain object.
const docs = require('./plugin-docs.yaml') as {
	// `unknown` because example args are free-form YAML values.
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};

const KEY = Buffer.from('mock-finmo-access:mock-finmo-secret').toString(
	'base64',
);

function ctx(options: Record<string, string> = {}): FinmoContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as FinmoContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: FinmoContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = finmoEndpointsNested;
	for (const part of id.split('.')) {
		node = (node as Record<string, unknown>)[part];
	}
	if (typeof node !== 'function') throw new Error(`no endpoint ${id}`);
	return node as AnyEndpoint;
}

// `unknown` because the schema is raw JSON Schema from the manifest.
function resolveSchema(schema: unknown): Record<string, unknown> {
	let current = schema as Record<string, unknown> | undefined;
	for (let i = 0; i < 10 && typeof current?.$ref === 'string'; i++) {
		current = finmoDefinitions[current.$ref];
	}
	return current ?? {};
}

beforeEach(() => {
	calls = [];
});

afterEach(() => {
	jest.restoreAllMocks();
});

describe('every operation', () => {
	it.each(finmoOperations.map((o) => [o.id, o] as const))(
		'%s sends its documented method, route and auth',
		async (id, operation) => {
			const output = resolveSchema(operation.output);
			if (operation.response === 'file') {
				reply(200, {
					data: {
						download_url: 'https://documents.finmo.net/memo.pdf?signature=mock',
					},
				});
				jest.mocked(downloadPublicFile).mockResolvedValueOnce({
					bytes: Buffer.from('%PDF-1.6'),
					contentType: 'application/pdf',
					url: 'https://documents.finmo.net/memo.pdf',
				});
			} else {
				reply(
					200,
					output.type === 'array'
						? []
						: output.type === 'string'
							? 'ok'
							: output.type === 'integer' || output.type === 'number'
								? 1
								: output.type === 'boolean'
									? true
									: {},
				);
			}
			const args = docs.apiExamples[id]?.args ?? {};
			await endpointFor(id)(ctx(), args);
			expect(calls).toHaveLength(1);
			const url = new URL(String(calls[0]?.url));
			const base = new URL(FINMO_API_BASE);
			const properties = (operation.input.properties ?? {}) as Record<
				string,
				// `unknown` because property schemas are raw JSON Schema documents.
				Record<string, unknown>
			>;
			const byWire = new Map(
				Object.entries(properties).map(([name, schema]) => [
					(schema['x-corsair-name'] as string | undefined) ?? name,
					name,
				]),
			);
			const route = operation.path.replace(/\{(\w+)\}/g, (_, wire: string) =>
				encodeURIComponent(String(args[byWire.get(wire) ?? wire])),
			);
			expect(url.host).toBe(base.host);
			expect(decodeURIComponent(url.pathname)).toBe(
				decodeURIComponent(`${base.pathname.replace(/\/$/, '')}${route}`),
			);
			expect(calls[0]?.method).toBe(operation.method);
			expect(calls[0]?.headers['authorization']).toBe(`Basic ${KEY}`);
			if (operation.request === 'json' && !operation.bodyField) {
				const body = JSON.parse(String(calls[0]?.body ?? '{}'));
				for (const [name, value] of Object.entries(args)) {
					const where = properties[name]?.['x-corsair-in'] ?? 'body';
					const wire =
						(properties[name]?.['x-corsair-name'] as string | undefined) ??
						name;
					if (where === 'body') {
						// Every body field of the example goes out as sent.
						expect([wire, body[wire]]).toEqual([wire, value]);
					} else {
						expect(body).not.toHaveProperty(name);
					}
				}
			}
			if (operation.request === 'json' && operation.bodyField) {
				const body = JSON.parse(String(calls[0]?.body ?? 'null'));
				expect(body).toEqual(args[operation.bodyField]);
			}
			// Every query field of the example reaches the URL.
			for (const [name, value] of Object.entries(args)) {
				if (properties[name]?.['x-corsair-in'] !== 'query') continue;
				// Maps go out as name[key]=value; vendor tests check those.
				if (
					typeof value === 'object' &&
					value !== null &&
					!Array.isArray(value)
				)
					continue;
				const wire =
					(properties[name]?.['x-corsair-name'] as string | undefined) ?? name;
				const join = properties[name]?.['x-corsair-join'] as string | undefined;
				const sent = queryValue(value, join);
				expect([wire, url.searchParams.getAll(wire)]).toEqual([
					wire,
					(Array.isArray(sent) ? sent : [sent]).map(String),
				]);
			}
		},
	);
});

it('lists two wallet pages using literal query names and Basic authentication', async () => {
	const wallet = {
		wallet_id: 'wallet_c039f71c9d51423caf75f2c8b9333460',
		currency: 'AUD',
		category: 'GENERAL',
	};
	reply(200, {
		success: true,
		status_code: 200,
		status_text: 'OK',
		data: [wallet],
	});
	expect(
		await finmoEndpointsNested.wallets.list(ctx(), { page: 1, limit: 1 }),
	).toMatchObject({ data: [wallet] });
	reply(200, { success: true, data: [] });
	await finmoEndpointsNested.wallets.list(ctx(), { page: 2, limit: 1 });
	for (const [i, page] of [1, 2].entries()) {
		const call = calls[i];
		expect(call).toMatchObject({
			method: 'GET',
			headers: {
				authorization: `Basic ${Buffer.from('mock-finmo-access:mock-finmo-secret').toString('base64')}`,
			},
		});
		const url = new URL(call?.url ?? '');
		expect(url.origin + url.pathname).toBe('https://api.finmo.net/v1/wallet');
		expect(Object.fromEntries(url.searchParams)).toEqual({
			page: String(page),
			limit: '1',
		});
	}
});

it('posts an FX quote to the versioned host with the documented environment header', async () => {
	reply(201, {
		success: true,
		status_code: 201,
		data: { fx_rate_id: 'fx_rate_67f8abcde' },
	});
	await finmoEndpointsNested.fxRates.quote(ctx(), {
		source_currency: 'AUD',
		target_currency: 'SGD',
		source_amount: 25,
		target_amount: null,
		environment: 'sandbox',
	});
	expect(calls[0]).toMatchObject({
		url: 'https://api.finmo.net/v1/fx-rate',
		method: 'POST',
		headers: { 'content-type': 'application/json', 'x-env': 'sandbox' },
	});
	expect(JSON.parse(String(calls[0]?.body))).toEqual({
		source_currency: 'AUD',
		target_currency: 'SGD',
		source_amount: 25,
		target_amount: null,
	});
});

it('sends a customer DELETE and accepts the documented success envelope', async () => {
	const id = 'customer_530312a1e38f4362bb896ac834bd31e7';
	reply(200, {
		success: true,
		status_code: 200,
		status_text: 'OK',
		data: { customer_id: id, is_deleted: true },
	});
	expect(
		await finmoEndpointsNested.customers.delete(ctx(), { customer_id: id }),
	).toMatchObject({ success: true });
	expect(calls[0]).toMatchObject({
		url: 'https://api.finmo.net/v1/customer/customer_530312a1e38f4362bb896ac834bd31e7',
		method: 'DELETE',
	});
});

it('keeps the error reason and ignores empty secret and text values', async () => {
	reply(406, {
		status_code: 406,
		status_text: 'NOT ACCEPTABLE',
		success: false,
	});
	await expect(
		endpointFor('wallets.create')(ctx(), {
			currency: 'AUD',
			description: '',
		}),
	).rejects.toMatchObject({
		status: 406,
		message: 'Finmo 406: NOT ACCEPTABLE',
	});
	reply(406, {
		message: 'The payout has an invalid beneficiary.',
		code: 'INVALID_BENEFICIARY',
	});
	await expect(
		endpointFor('payins.create')(ctx(), {
			amount: 22,
			currency: 'AUD',
			payin_method_name: 'au_bank_npp',
			payin_method_param: { token: '', description: ' ' },
		}),
	).rejects.toMatchObject({
		message:
			'Finmo 406: The payout has an invalid beneficiary. (INVALID_BENEFICIARY)',
	});
});

it('redacts raw credential values and never waits more than the Retry-After budget', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(
				'{"message":"Limit exceeded for mock-finmo-secret and mock-finmo-access"}',
				{ status: 429, headers: { 'Retry-After': '120' } },
			),
		);
	await expect(
		finmoEndpointsNested.wallets.list(ctx(), {}),
	).rejects.toMatchObject({
		status: 429,
		retryAfter: 120000,
		message: 'Finmo 429: Limit exceeded for [REDACTED] and [REDACTED]',
	});
	expect(globalThis.fetch).toHaveBeenCalledTimes(1);
});

it('retrieves a PDF memo through the public downloader and keeps signed URLs out of errors', async () => {
	const id = 'payin_dfc929a4d23a49db9ef7703ddcbfd68d';
	const link = 'https://documents.finmo.net/memo.pdf?X-Amz-Signature=mock';
	reply(200, { success: true, data: { download_url: link } });
	jest
		.mocked(downloadPublicFile)
		.mockRejectedValueOnce(
			new Error(`Could not download the file (403) at ${link}`),
		);
	await expect(
		finmoEndpointsNested.payins.downloadMemo(ctx(), { payin_id: id }),
	).rejects.toThrow('Could not download the file (403) at [REDACTED]');
	expect(calls[0]).toMatchObject({
		url: 'https://api.finmo.net/v1/payin/payin_dfc929a4d23a49db9ef7703ddcbfd68d/get-payin-pdf',
		method: 'GET',
	});
	expect(downloadPublicFile).toHaveBeenCalledWith(
		link,
		expect.objectContaining({ timeoutMs: 60_000 }),
	);
});

it('masks payment details on a 2xx write even if its body shape changes', async () => {
	reply(202, [
		{
			id: 'evt_123456',
			iban: 'sensitive',
			headers: { 'x-security-token': 'sensitive' },
		},
	]);
	await expect(
		finmoEndpointsNested.wallets.create(ctx(), { currency: 'AUD' }),
	).resolves.toEqual({
		ok: true,
		status: 202,
		response: [{ id: 'evt_123456' }],
	});
});

it('returns a usable checkout link without masking IDs containing short credentials', async () => {
	const id = 'checkout_a21a9950c49343de87e04f98cd777333';
	const checkoutUrl =
		'https://checkout.finmo.net/checkout?token=merchant-session';
	reply(201, {
		data: {
			checkout_id: id,
			checkout_url: checkoutUrl,
			checkout_token: 'merchant-session',
		},
	});
	const result = await endpointFor('checkouts.create')(ctx(), {
		amount: 22,
		currency: 'AUD',
		country: 'AU',
		redirect_url: 'https://merchant.example/return?code=a',
	});
	expect(result).toMatchObject({
		data: { checkout_id: id, checkout_url: checkoutUrl },
	});
	expect(result).not.toHaveProperty('data.checkout_token');
});

it('preserves structural provider field names when reading customer requirements', async () => {
	const requirements = {
		type: 'object',
		properties: {
			registration_number: { type: 'string' },
			dob: { type: 'string' },
		},
		required: ['registration_number', 'dob'],
	};
	reply(200, { data: requirements });
	await expect(
		endpointFor('customers.getFields')(ctx(), { type: 'company' }),
	).resolves.toMatchObject({ data: requirements });
});

it('accepts the documented full refund without amount and currency', async () => {
	reply(201, {
		success: true,
		data: { refund_id: 'refund_34593b1a03614ede87fc655311726bd9' },
	});
	await endpointFor('refunds.create')(ctx(), {
		payin_id: 'payin_34593b1a03614ede87fc655311726bd9',
	});
	expect(JSON.parse(String(calls[0]?.body))).toEqual({
		payin_id: 'payin_34593b1a03614ede87fc655311726bd9',
	});
});

it('checks the correct wire type for multi-currency customer status', async () => {
	reply(200, {
		data: {
			customer_id: 'customer_530312a1e38f4362bb896ac834bd31e7',
			is_gca_enabled: false,
		},
	});
	await expect(
		endpointFor('customers.get')(ctx(), {
			customer: 'customer_530312a1e38f4362bb896ac834bd31e7',
		}),
	).resolves.toMatchObject({ data: { is_gca_enabled: false } });
});
