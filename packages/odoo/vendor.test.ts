import { ApiError } from 'corsair/http';
import { createOdooOperation } from './endpoints';
import { customerMapKeys, odooOperationFor } from './endpoints/openapi-schema';
import type {
	OdooDomainInput,
	OdooOperationId,
} from './endpoints/operation-types';
import type { OdooContext } from './index';

// Hand-written contract tests: literal methods, URLs, headers, bodies and
// response bodies from Odoo's External JSON-2 API reference
// (https://www.odoo.com/documentation/19.0/developer/reference/external_api.html),
// sent through the real client and core transport with only fetch faked.

type Sent = {
	url: string;
	method: string;
	headers: Record<string, string>;
	body: string | undefined;
};

let sent: Sent[] = [];

function answer(
	...replies: Array<{
		status: number;
		// `unknown` because each reply is a literal JSON body from the docs.
		body: unknown;
	}>
) {
	let i = 0;
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const headers: Record<string, string> = {};
		new Headers(init?.headers).forEach((value, key) => {
			headers[key] = value;
		});
		sent.push({
			url: String(input),
			method: init?.method ?? 'GET',
			headers,
			body: typeof init?.body === 'string' ? init.body : undefined,
		});
		const reply = replies[Math.min(i++, replies.length - 1)];
		return new Response(JSON.stringify(reply?.body), {
			status: reply?.status ?? 200,
			headers: { 'content-type': 'application/json; charset=utf-8' },
		});
	});
}

// The key the reference uses in its request example.
const KEY = '6578616d706c65206a736f6e20617069206b6579';

function ctx(
	stored: { url?: string | null; database?: string | null } = {
		url: 'https://mycompany.example.com',
		database: 'mycompany',
	},
	options: Record<string, string> = {},
): OdooContext {
	return {
		key: KEY,
		options,
		tenantId: 'acme',
		keys: {
			get_api_key: () => Promise.resolve(KEY),
			get_url: () => Promise.resolve(stored.url ?? null),
			get_database: () => Promise.resolve(stored.database ?? null),
		},
		db: {},
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		// `unknown` because a test context fills only the fields endpoints read.
	} as unknown as OdooContext;
}

beforeEach(() => {
	sent = [];
});

afterEach(() => {
	jest.restoreAllMocks();
});

it('sends the documented search_read request and reads its response', async () => {
	// "Request" example: POST /json/2/res.partner/search_read, and its "Response".
	answer({ status: 200, body: [{ id: 25, name: 'Deco Addict' }] });
	const partners = await createOdooOperation('contacts.list')(ctx(), {
		context: { lang: 'en_US' },
		domain: [
			['name', 'ilike', '%deco%'],
			['is_company', '=', true],
		],
		fields: ['name'],
	});
	expect(sent).toHaveLength(1);
	expect(sent[0]?.method).toBe('POST');
	expect(sent[0]?.url).toBe(
		'https://mycompany.example.com/json/2/res.partner/search_read',
	);
	expect(sent[0]?.headers['x-odoo-database']).toBe('mycompany');
	expect(sent[0]?.headers.authorization).toBe(`bearer ${KEY}`);
	expect(sent[0]?.headers['content-type']).toBe('application/json');
	expect(JSON.parse(String(sent[0]?.body))).toEqual({
		context: { lang: 'en_US' },
		domain: [
			['name', 'ilike', '%deco%'],
			['is_company', '=', true],
		],
		fields: ['name'],
	});
	expect(partners).toEqual([{ id: 25, name: 'Deco Addict' }]);
});

it('searches ids, then reads them, as the Python example does', async () => {
	// res.partner/search with the same domain, then res.partner/read with the ids.
	answer(
		{ status: 200, body: [25] },
		{ status: 200, body: [{ id: 25, name: 'Deco Addict' }] },
	);
	const ids = await createOdooOperation('records.search')(ctx(), {
		model: 'res.partner',
		context: { lang: 'en_US' },
		domain: [
			['name', 'ilike', '%deco%'],
			['is_company', '=', true],
		],
	});
	const names = await createOdooOperation('contacts.getMany')(ctx(), {
		ids: ids as number[],
		context: { lang: 'en_US' },
		fields: ['name'],
	});
	expect(sent.map((call) => call.url)).toEqual([
		'https://mycompany.example.com/json/2/res.partner/search',
		'https://mycompany.example.com/json/2/res.partner/read',
	]);
	expect(JSON.parse(String(sent[1]?.body))).toEqual({
		ids: [25],
		context: { lang: 'en_US' },
		fields: ['name'],
	});
	expect(names).toEqual([{ id: 25, name: 'Deco Addict' }]);
});

it('reports the documented 401 without the traceback, and does not retry it', async () => {
	// The reference's error example, with its `debug` traceback.
	answer({
		status: 401,
		body: {
			name: 'werkzeug.exceptions.Unauthorized',
			message: 'Invalid apikey',
			arguments: ['Invalid apikey', 401],
			context: {},
			debug:
				'Traceback (most recent call last):\n  File "/opt/Odoo/community/odoo/http.py", line 2212, in _transactioning\n    return service_model.retrying(func, env=self.env)\nwerkzeug.exceptions.Unauthorized: 401 Unauthorized: Invalid apikey\n',
		},
	});
	const result = createOdooOperation('contacts.count')(ctx(), { domain: [] });
	await expect(result).rejects.toBeInstanceOf(ApiError);
	const error = (await result.catch((e: unknown) => e)) as ApiError;
	expect(error.status).toBe(401);
	expect(error.message).toBe('Odoo 401 Unauthorized: Invalid apikey');
	expect(error.body).toEqual({
		name: 'werkzeug.exceptions.Unauthorized',
		message: 'Invalid apikey',
	});
	expect(JSON.stringify(error)).not.toContain(KEY);
	expect(error.url).toBe(
		'https://mycompany.example.com/json/2/res.partner/search_count',
	);
	expect(sent).toHaveLength(1);
});

it('sends a custom model through records.* and keeps it out of the error URL', async () => {
	// A Studio model has no dot in its name (x_<name>).
	answer({ status: 200, body: [7, 8] });
	await createOdooOperation('records.createMany')(ctx(), {
		model: 'x_vendor_ledger',
		vals_list: [{ x_name: 'Q4 freight' }, { x_name: 'Q4 customs' }],
	});
	expect(sent[0]?.url).toBe(
		'https://mycompany.example.com/json/2/x_vendor_ledger/create',
	);
	expect(JSON.parse(String(sent[0]?.body))).toEqual({
		vals_list: [{ x_name: 'Q4 freight' }, { x_name: 'Q4 customs' }],
	});
	await expect(
		createOdooOperation('records.createMany')(ctx(), {
			model: '../web/session',
			vals_list: [{}],
		}),
	).rejects.toThrow(/Invalid input/);
	expect(sent).toHaveLength(1);
});

it('leaves out X-Odoo-Database when the account stores none (an odoo.com address)', async () => {
	answer({ status: 200, body: 3 });
	await createOdooOperation('leads.count')(
		ctx({ url: 'https://acme.odoo.com', database: null }),
		{ domain: [['type', '=', 'opportunity']] },
	);
	expect(sent[0]?.url).toBe(
		'https://acme.odoo.com/json/2/crm.lead/search_count',
	);
	expect(sent[0]?.headers['x-odoo-database']).toBeUndefined();
});

it("sends a named tenant's call to its stored address and database, not the factory options", async () => {
	answer({ status: 200, body: [] });
	await createOdooOperation('products.list')(
		ctx(
			{ url: 'https://erp.globex.example', database: 'globex_prod' },
			{ url: 'https://factory-default.odoo.com', database: 'factory' },
		),
		{ fields: ['name', 'list_price'], limit: 5 },
	);
	expect(sent[0]?.url).toBe(
		'https://erp.globex.example/json/2/product.template/search_read',
	);
	expect(sent[0]?.headers['x-odoo-database']).toBe('globex_prod');
});

it('refuses an address that is not https before sending the key', async () => {
	answer({ status: 200, body: [] });
	await expect(
		createOdooOperation('contacts.list')(
			ctx({ url: 'http://mycompany.example.com', database: 'mycompany' }),
			{ fields: ['name'] },
		),
	).rejects.toThrow('https');
	expect(sent).toHaveLength(0);
});

it('refuses a credential, government-id or share-link field in a typed domain or sort order, before sending (X36)', async () => {
	answer({ status: 200, body: 0 });
	const refused: Array<[OdooOperationId, Record<string, unknown>]> = [
		// A count on an SSN prefix would read it one character at a time.
		['employees.count', { domain: [['ssnid', '=like', '1%']] }],
		// Every model links to its creator, and res.users holds the TOTP secret.
		['contacts.count', { domain: [['create_uid.totp_secret', '!=', false]] }],
		// `any` takes a domain on the linked model (a contact's employees).
		[
			'contacts.list',
			{
				fields: ['name'],
				domain: [['employee_ids', 'any', [['ssnid', '=like', '1%']]]],
			},
		],
		['employees.list', { fields: ['name'], order: 'name asc, ssnid desc' }],
		[
			'saleOrders.count',
			{ domain: ['|', ['access_token', '=like', 'a%'], ['id', '=', 1]] },
		],
		[
			'users.list',
			{ fields: ['login'], domain: [['l10n_be_ssn', '!=', false]] },
		],
	];
	for (const [id, input] of refused) {
		await expect(
			// `never` because each case builds the input of a different operation.
			createOdooOperation(id)(ctx(), input as never),
		).rejects.toThrow(/refuses `/);
	}
	await expect(
		createOdooOperation('saleOrders.list')(ctx(), {
			fields: ['name', 'access_token'],
		}),
	).rejects.toThrow(/Invalid input/);
	expect(sent).toHaveLength(0);
});

it('still searches a name that is only secret on other models, and any field through records.*', async () => {
	answer({ status: 200, body: 2 });
	// `barcode` is an employee's badge id but a product's own barcode.
	await createOdooOperation('products.count')(ctx(), {
		domain: [['barcode', '=', '601647855631']],
	});
	// records.count needs approval (destructive), so it may.
	await createOdooOperation('records.count')(ctx(), {
		model: 'hr.employee',
		domain: [['ssnid', '=like', '1%']],
	});
	expect(sent.map((call) => call.url)).toEqual([
		'https://mycompany.example.com/json/2/product.template/search_count',
		'https://mycompany.example.com/json/2/hr.employee/search_count',
	]);
});

it.each([
	['no context', undefined, 'AccessError'],
	// A caller value equal to the exception type must not hide it from the
	// check; the label itself is then scrubbed, as the caller sent it.
	['AccessError in the context', { note: 'AccessError' }, '[REDACTED]'],
])(
	'keeps the user and record names of an AccessError out of the error (%s)',
	async (_case, context, label) => {
		// The record rule message of Odoo 19 (odoo/addons/base/models/ir_rule.py).
		answer({
			status: 403,
			body: {
				name: 'odoo.exceptions.AccessError',
				message:
					"Uh-oh! Looks like you have stumbled upon some top-secret records.\n\nSorry, Mitchell Admin (id=2) doesn't have 'read' access to:\n- Contact, Azure Interior (res.partner: 14)",
				arguments: [],
				context: {},
				debug: 'Traceback (most recent call last): ...',
			},
		});
		const error = (await createOdooOperation('contacts.getMany')(ctx(), {
			ids: [14],
			fields: ['name'],
			...(context ? { context } : {}),
		}).catch((e: unknown) => e)) as ApiError;
		expect(error).toBeInstanceOf(ApiError);
		expect(error.status).toBe(403);
		expect(error.message).toBe(
			`Odoo 403 ${label}: An access right or record rule refused this for the API user (the user and record names Odoo sends are left out)`,
		);
		const text = JSON.stringify(error);
		expect(text).not.toContain('Mitchell Admin');
		expect(text).not.toContain('Azure Interior');
	},
);

it('refuses values JSON cannot carry and incomplete domains before sending', async () => {
	answer({ status: 200, body: 0 });
	const update = createOdooOperation('records.updateMany');
	for (const price of [Number.NaN, Number.POSITIVE_INFINITY]) {
		await expect(
			update(ctx(), {
				model: 'sale.order.line',
				ids: [7],
				vals: { price_unit: price },
			}),
		).rejects.toThrow('Invalid input for odoo records.updateMany');
	}
	const count = createOdooOperation('activities.count');
	const incomplete: OdooDomainInput[] = [
		['&'],
		['|', ['res_model', '=', 'crm.lead']],
		['!'],
		[['user_id', 'any', ['&', ['active', '=', true]]]],
	];
	for (const domain of incomplete) {
		await expect(count(ctx(), { domain })).rejects.toThrow(
			'is missing an operand',
		);
	}
	expect(sent).toHaveLength(0);
	// Complete domains still go out: empty, implicit "and", prefix operators.
	const complete: OdooDomainInput[] = [
		[],
		[
			['res_model', '=', 'crm.lead'],
			['date_deadline', '<', '2026-12-31'],
		],
		[
			'|',
			'!',
			['res_model', '=', 'crm.lead'],
			['user_id', 'any', [['active', '=', true]]],
			['summary', 'ilike', 'call'],
		],
	];
	for (const domain of complete) {
		await count(ctx(), { domain });
	}
	expect(sent).toHaveLength(3);
});

it('reads purchaseOrders.cancelMany as JSON null and refuses a text answer', async () => {
	answer({ status: 200, body: null });
	await expect(
		createOdooOperation('purchaseOrders.cancelMany')(ctx(), { ids: [10] }),
	).resolves.toBeNull();
	jest.restoreAllMocks();
	jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		new Response('Cancelled', {
			status: 200,
			headers: { 'content-type': 'text/plain' },
		}),
	);
	await expect(
		createOdooOperation('purchaseOrders.cancelMany')(ctx(), { ids: [10] }),
	).rejects.toThrow('did not match its documented schema');
});

it('collects the keys of a very wide context without overflowing the stack', () => {
	const context: Record<string, string> = {};
	for (let i = 0; i < 150_000; i++) context[`x_key_${i}`] = 'v';
	const keys = customerMapKeys(odooOperationFor('contacts.list').input, {
		fields: ['name'],
		context,
	});
	expect(keys).toHaveLength(150_000);
});
