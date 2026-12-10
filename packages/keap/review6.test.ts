// Review 6 of keap #3321 (12-10): request objects closed at every depth (Y36), risk levels for
// money, payout, replace and automation effects (R8, Y29, Y73, Y87), the hook secret in errors
// (Y115), the hook URL's tenant, SSN-shaped custom field values (Y100, Y110), empty and odd answers
// (Y105, Y90), closed prose lists (Y17/Y49), the two v1 reads, and populated answers (Y13/Y74).
import { withoutSsns } from './client';
import { createKeapOperation } from './endpoints';
import { keapEndpointMeta } from './endpoints/catalog';
import { keapDefinitions, keapOperations } from './endpoints/manifest';
import {
	getKeapInputSchema,
	getKeapOutputSchema,
} from './endpoints/openapi-schema';
import type { KeapContext } from './index';
import { keapWebhooksNested } from './webhooks';

const KEY = 'keap-test-key-5d81c0';
const WEBHOOK_SECRET = 'whsec-keap-test-81f2';
const ROUTE = 'https://hooks.acme.example/corsair/webhooks';
const LANDED_NOTE = (id: string) =>
	`Keap accepted ${id} with a 2xx, but its answer is not in the documented shape. It is returned as it came under \`answer\`; do not send the write again.`;

type Sent = { url: URL; method: string; body: unknown; accept: string | null };
let sent: Sent[] = [];

function context(tenantId = 'default'): KeapContext {
	return {
		key: KEY,
		tenantId,
		options: { webhookUrl: ROUTE },
		db: {},
		$getAccountId: async () => '',
		keys: {
			get_api_key: () => Promise.resolve(KEY),
			get_webhook_signature: () => Promise.resolve(WEBHOOK_SECRET),
		},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as KeapContext;
}

// `unknown` because each reply is what Keap would send: JSON, text or nothing.
type Reply = [status: number, body?: unknown, contentType?: string];

/** Answers the calls in order with these replies, the last one repeating. */
function respondAll(...replies: Reply[]) {
	let index = 0;
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		sent.push({
			url: new URL(String(input)),
			method: String(init?.method ?? 'GET'),
			body: init?.body,
			accept: new Headers(init?.headers).get('accept'),
		});
		const [status, body, contentType = 'application/json'] = replies[
			Math.min(index++, replies.length - 1)
		] ?? [500];
		const text =
			body === undefined
				? ''
				: typeof body === 'string'
					? body
					: JSON.stringify(body);
		return new Response(status === 204 ? null : text, {
			status,
			headers: { 'content-type': contentType },
		});
	});
}

// `unknown` because the sent body is the JSON text the client wrote.
function sentBody(index = 0): Record<string, unknown> {
	return JSON.parse(String(sent[index]?.body));
}

/** The message of the error a call rejects with. */
async function message(call: Promise<unknown>): Promise<string> {
	const error = await call.then(
		() => undefined,
		(caught: unknown) => caught,
	);
	if (!(error instanceof Error)) throw new Error('the call did not fail');
	return error.message;
}

beforeEach(() => {
	sent = [];
});
afterEach(() => {
	jest.restoreAllMocks();
});

describe('request objects take only the fields the spec lists (Y36, review 6 #1)', () => {
	it('refuses an unknown top-level key on a JSON write before sending', async () => {
		respondAll([200, {}]);
		expect(
			await message(
				createKeapOperation('subscriptions.update')(context(), {
					subscription_id: '31',
					update_mask: ['billing_amount'],
					billing_amount: 10,
					// @ts-expect-error: the typo the review sent (Keap's Spring service drops it).
					auto_chrage: false,
				}),
			),
		).toBe(
			'Invalid input for keap subscriptions.update: input: 1 unknown field; this operation takes subscription_id, update_mask, quantity, active, contact_id, subscription_plan_id, billing_amount, auto_charge, max_charge_attempts, days_between_retries, billing_frequency, billing_cycle, next_bill_date, end_date, payment_method_id, allow_tax, lead_affiliate_id, sale_affiliate_id, shipping_address, promo_code, shipping_option_id, reason_stopped, custom_fields',
		);
		expect(sent).toHaveLength(0);
	});

	// The unknown key itself stays out of the message: a key can hold data (a custom field label).
	it('refuses an unknown key inside a list item', async () => {
		respondAll([200, {}]);
		expect(
			await message(
				createKeapOperation('contacts.create')(context(), {
					given_name: 'Ada',
					email_addresses: [
						{
							email: 'ada@example.com',
							field: 'EMAIL1',
							// @ts-expect-error: a misspelled consent field.
							opt_in_reasn: 'Signed up at the webinar',
						},
					],
				}),
			),
		).toBe(
			'Invalid input for keap contacts.create: email_addresses.0: 1 unknown field',
		);
		expect(sent).toHaveLength(0);
	});

	it('refuses any key on an operation that takes none', () => {
		const schema = getKeapInputSchema('businessProfile.get');
		expect(schema.safeParse({}).success).toBe(true);
		expect(schema.safeParse({ limit: 1 }).success).toBe(false);
	});

	it('takes every documented field, and keeps an open value open', async () => {
		respondAll([201, { id: '42', given_name: 'Ada' }]);
		await createKeapOperation('contacts.create')(context(), {
			given_name: 'Ada',
			email_addresses: [
				{
					email: 'ada@example.com',
					field: 'EMAIL1',
					opt_in_reason: 'Signed up at the webinar',
				},
			],
			// A custom field's `content` has no declared shape: any value goes.
			custom_fields: [{ id: '7', content: { choice: 'Gold', level: 2 } }],
		});
		expect(sentBody()).toEqual({
			given_name: 'Ada',
			email_addresses: [
				{
					email: 'ada@example.com',
					field: 'EMAIL1',
					opt_in_reason: 'Signed up at the webinar',
				},
			],
			custom_fields: [{ id: '7', content: { choice: 'Gold', level: 2 } }],
		});
	});
});

describe('risk levels (R8, Y29, Y73, Y87, review 6 #2)', () => {
	it.each([
		// What and when a card is charged, and which card.
		'subscriptions.update',
		// `payment_plan`: the same effect as orders.replacePaymentPlan.
		'orders.update',
		// What affiliates earn, like updateDefaultCommissionProgram.
		'affiliates.updateProductCommissionProgram',
		'affiliates.updateSubscriptionCommissionProgram',
		'affiliates.assignProductCommissionProgram',
		'affiliates.assignSubscriptionCommissionProgram',
		// Fields left out are cleared.
		'appointments.replace',
		// A deal entering or leaving a stage can start automations.
		'deals.move',
		'deals.update',
		'deals.create',
		'deals.bulkCreate',
		'opportunities.update',
		// Y118: `deleted: true` deletes the custom field.
		'dealCustomFields.update',
	] as const)('%s is destructive', (id) => {
		expect(keapEndpointMeta[id].riskLevel).toBe('destructive');
	});
});

describe('the hook secret never reaches an error (Y115, review 6 #3)', () => {
	it.each([
		[
			'with its query values reordered',
			`${ROUTE}?secret=${WEBHOOK_SECRET}&tenantId=acme`,
			`${ROUTE}?secret=[REDACTED]&tenantId=acme`,
		],
		[
			'URL-encoded',
			`https%3A%2F%2Fhooks.acme.example%2Fcorsair%2Fwebhooks%3FtenantId%3Dacme%26secret%3D${WEBHOOK_SECRET}`,
			'https%3A%2F%2Fhooks.acme.example%2Fcorsair%2Fwebhooks%3FtenantId%3Dacme%26secret%3D[REDACTED]',
		],
		['on its own', WEBHOOK_SECRET, '[REDACTED]'],
		[
			'URL-encoded on its own',
			encodeURIComponent(`${WEBHOOK_SECRET}/1`),
			'[REDACTED]%2F1',
		],
	])('a URL Keap quotes %s', async (_how, quoted, shown) => {
		respondAll([
			400,
			{
				code: 400,
				message: `Hook URL ${quoted} is not reachable`,
				status: 'INVALID_ARGUMENT',
			},
		]);
		expect(
			await message(
				createKeapOperation('hooks.create')(context('acme'), {
					eventKey: 'contact.add',
					hookUrl: ROUTE,
				}),
			),
		).toBe(`Keap 400: Hook URL ${shown} is not reachable (INVALID_ARGUMENT)`);
	});
});

describe('a secret= value in an error is masked whatever it holds (Y115)', () => {
	// A hook's earlier secret (before a rotation) is no credential of this call.
	it.each([
		[
			'raw',
			`${ROUTE}?tenantId=acme&secret=whsec-keap-old-5a1e for this account`,
			`${ROUTE}?tenantId=acme&secret=[REDACTED] for this account`,
		],
		[
			'URL-encoded',
			'https%3A%2F%2Fhooks.acme.example%2Fcorsair%2Fwebhooks%3FtenantId%3Dacme%26secret%3Dwhsec-keap-old-5a1e for this account',
			'https%3A%2F%2Fhooks.acme.example%2Fcorsair%2Fwebhooks%3FtenantId%3Dacme%26secret%3D[REDACTED] for this account',
		],
	])(
		"masks a hook's earlier secret that Keap quotes back %s",
		async (_how, quoted, shown) => {
			respondAll([
				400,
				{
					code: 400,
					message: `Hook already posts to ${quoted}`,
					status: 'FAILED_PRECONDITION',
				},
			]);
			expect(
				await message(
					createKeapOperation('hooks.update')(context('acme'), {
						key: '4',
						eventKey: 'contact.edit',
						hookUrl: ROUTE,
					}),
				),
			).toBe(`Keap 400: Hook already posts to ${shown} (FAILED_PRECONDITION)`);
		},
	);
});

describe('the hook URL names the calling tenant (review 6 #4)', () => {
	it.each([
		['acme', ROUTE, `${ROUTE}?tenantId=acme&secret=${WEBHOOK_SECRET}`],
		[
			'acme',
			`${ROUTE}?tenantId=globex`,
			`${ROUTE}?tenantId=acme&secret=${WEBHOOK_SECRET}`,
		],
		[
			'default',
			`${ROUTE}?tenantId=globex&source=crm`,
			`${ROUTE}?source=crm&secret=${WEBHOOK_SECRET}`,
		],
	])('tenant %s, URL %s', async (tenantId, hookUrl, registered) => {
		respondAll([200, { key: '4', status: 'Verified' }]);
		await createKeapOperation('hooks.create')(context(tenantId), {
			eventKey: 'contact.add',
			hookUrl,
		});
		expect(sentBody().hookUrl).toBe(registered);
	});

	it('never takes a delivery for the subscription check, header or not', () => {
		const check = keapWebhooksNested.hookCheck;
		const headers = { 'x-hook-secret': 'keap-temporary-secret-77' };
		const delivery = {
			event_key: 'contact.add',
			object_type: 'contact',
			object_keys: [{ id: 42 }],
		};
		expect(check.match({ headers, body: delivery })).toBe(false);
		expect(check.match({ headers, body: JSON.stringify(delivery) })).toBe(
			false,
		);
		expect(check.match({ headers, body: '' })).toBe(true);
		expect(check.match({ headers, body: '{}' })).toBe(true);
		expect(check.match({ headers: {}, body: '' })).toBe(false);
	});
});

describe('SSN-shaped custom field values (Y100, Y110, review 6 #5)', () => {
	const contact = {
		id: '42',
		given_name: 'Ada',
		phone_numbers: [{ number: '123-45-6789', field: 'PHONE1' }],
		custom_fields: [
			{ id: '7', content: '123-45-6789' },
			{ id: '8', content: '123456789' },
			{ id: '9', content: 'Ref 1234-56-7890' },
			{ id: '10', content: 'Order 12345678901' },
		],
	};

	it('masks them in an answer, and nothing outside custom fields', async () => {
		respondAll([200, contact]);
		await expect(
			createKeapOperation('contacts.get')(context(), { contact_id: '42' }),
		).resolves.toEqual({
			...contact,
			custom_fields: [
				{ id: '7', content: '[REDACTED]' },
				{ id: '8', content: '[REDACTED]' },
				{ id: '9', content: 'Ref 1234-56-7890' },
				{ id: '10', content: 'Order 12345678901' },
			],
		});
	});

	it('masks them in a landed write handed back as it came', async () => {
		// `given_name` as a list is outside the documented Contact.
		respondAll([
			201,
			{
				id: '42',
				given_name: ['Ada'],
				custom_fields: [{ id: '7', content: '123-45-6789' }],
			},
		]);
		await expect(
			createKeapOperation('contacts.create')(context(), { given_name: 'Ada' }),
		).resolves.toEqual({
			landed: true,
			note: LANDED_NOTE('contacts.create'),
			answer: {
				id: '42',
				given_name: ['Ada'],
				custom_fields: [{ id: '7', content: '[REDACTED]' }],
			},
		});
	});

	it('reads both spellings of the key, at any depth', () => {
		expect(
			withoutSsns({
				items: [{ customFields: { ssn: 'SSN 123 45 6789 / 123-45-6789' } }],
				note: '123-45-6789',
			}),
		).toEqual({
			items: [{ customFields: { ssn: 'SSN 123 45 6789 / [REDACTED]' } }],
			note: '123-45-6789',
		});
	});
});

describe('empty and odd answers (Y105, Y90)', () => {
	it('takes an empty 2xx as a success on a read and on a write', async () => {
		respondAll([200, '']);
		await expect(
			createKeapOperation('tags.get')(context(), { tag_id: '7' }),
		).resolves.toEqual({ success: true });
		respondAll([204]);
		await expect(
			createKeapOperation('tags.create')(context(), {
				name: 'Webinar attendee',
			}),
		).resolves.toEqual({ success: true });
		respondAll([201, '  \n']);
		await expect(
			createKeapOperation('tags.create')(context(), {
				name: 'Webinar attendee',
			}),
		).resolves.toEqual({ success: true });
	});

	it('refuses an HTML page or text on a read', async () => {
		respondAll([200, '<!doctype html><title>Sign in</title>', 'text/html']);
		expect(
			await message(
				createKeapOperation('tags.get')(context(), { tag_id: '7' }),
			),
		).toBe('Keap tags.get answered with an HTML page, not JSON');
		respondAll([200, 'ok', 'text/plain']);
		expect(
			await message(
				createKeapOperation('tags.get')(context(), { tag_id: '7' }),
			),
		).toBe('Keap tags.get answered with a body that is not JSON');
	});

	it('hands back an HTML page on a landed write, never throwing', async () => {
		respondAll([201, '<html><body>Saved</body></html>', 'text/html']);
		await expect(
			createKeapOperation('tags.create')(context(), {
				name: 'Webinar attendee',
			}),
		).resolves.toEqual({
			landed: true,
			note: LANDED_NOTE('tags.create'),
			answer: { body: '<html><body>Saved</body></html>' },
		});
	});
});

describe('closed prose lists (Y17/Y49, review 6 #6)', () => {
	it('takes an order_by field with or without a direction, and refuses a typo', async () => {
		respondAll([200, { contacts: [], next_page_token: '' }]);
		await createKeapOperation('contacts.list')(context(), {
			order_by: 'create_time desc',
		});
		expect(sent[0]?.url.searchParams.get('order_by')).toBe('create_time desc');
		expect(
			getKeapInputSchema('contacts.list').safeParse({
				order_by: 'create_tim desc',
			}).success,
		).toBe(false);
	});

	it("keeps the order_by Keap quotes back, now that it's a known value", async () => {
		respondAll([
			400,
			{
				code: 400,
				message: "Invalid order_by 'create_time desc' for this account",
				status: 'INVALID_ARGUMENT',
			},
		]);
		expect(
			await message(
				createKeapOperation('contacts.list')(context(), {
					order_by: 'create_time desc',
				}),
			),
		).toBe(
			"Keap 400: Invalid order_by 'create_time desc' for this account (INVALID_ARGUMENT)",
		);
	});

	it('takes filter terms on the listed fields only', () => {
		const schema = getKeapInputSchema('affiliates.listCommissionPrograms');
		expect(
			schema.safeParse({ filter: 'name==Gold;affiliate_id==5' }).success,
		).toBe(true);
		expect(schema.safeParse({ filter: 'nmae==Gold' }).success).toBe(false);
		expect(schema.safeParse({ filter: 'name=Gold' }).success).toBe(false);
	});

	it('takes the listed `fields` only', () => {
		const schema = getKeapInputSchema('contacts.list');
		expect(
			schema.safeParse({ fields: ['email_addresses', 'given_name'] }).success,
		).toBe(true);
		expect(schema.safeParse({ fields: ['emails'] }).success).toBe(false);
	});
});

describe('documented parts (review 6 #7, #11)', () => {
	it("sends contacts.upsert's duplicate_option, one of Keap's two values", async () => {
		respondAll([200, { id: 42, given_name: 'Ada' }]);
		await createKeapOperation('contacts.upsert')(context(), {
			duplicate_option: 'EmailAndName',
			given_name: 'Ada',
		});
		expect(sentBody()).toMatchObject({ duplicate_option: 'EmailAndName' });
		expect(
			getKeapInputSchema('contacts.upsert').safeParse({
				duplicate_option: 'email',
			}).success,
		).toBe(false);
	});

	it("refuses automation id '0', which Keap reads as every automation", () => {
		const schema = getKeapInputSchema('automations.assignCategories');
		expect(
			schema.safeParse({ automation_ids: ['0'], category_ids: ['3'] }).success,
		).toBe(false);
		expect(
			schema.safeParse({ automation_ids: ['000'], category_ids: ['3'] })
				.success,
		).toBe(false);
		expect(
			schema.safeParse({ automation_ids: ['12', '40'], category_ids: ['3'] })
				.success,
		).toBe(true);
	});

	it('reads one transaction and the product change feed through v1', async () => {
		respondAll([200, { id: 12, amount: 49, currency: 'USD' }]);
		await expect(
			createKeapOperation('sales.getTransaction')(context(), {
				transactionId: 12,
			}),
		).resolves.toEqual({ id: 12, amount: 49, currency: 'USD' });
		expect(sent[0]?.method).toBe('GET');
		expect(sent[0]?.url.pathname).toBe('/crm/rest/v1/transactions/12');
		respondAll([200, { product_statuses: [], sync_token: 'tok-2' }]);
		await createKeapOperation('products.listSync')(context(), {
			sync_token: 'tok-1',
			limit: 50,
		});
		expect(sent[1]?.url.pathname).toBe('/crm/rest/v1/products/sync');
		expect(sent[1]?.url.searchParams.get('sync_token')).toBe('tok-1');
		expect(sent[1]?.url.searchParams.get('limit')).toBe('50');
	});
});

/**
 * A value for `schema` with every declared field filled, built from the declared types (the
 * manifest keeps no examples). A `$ref` deeper than six levels is left out, so cycles end.
 */
// `unknown` because the schema is provider JSON Schema and the value is built to match it.
function populated(schema: unknown, depth = 0): unknown {
	if (typeof schema !== 'object' || schema === null) return 'x';
	// `unknown` because the keywords are read one by one.
	const s = schema as Record<string, unknown>;
	if (typeof s.$ref === 'string') {
		return depth > 6
			? undefined
			: populated(keapDefinitions[s.$ref], depth + 1);
	}
	const members = s.oneOf ?? s.anyOf;
	if (Array.isArray(members) && members.length > 0) {
		return populated(members[0], depth + 1);
	}
	if (Array.isArray(s.allOf)) {
		return Object.assign(
			{},
			...s.allOf.map((member) => populated(member, depth + 1)),
		);
	}
	if (Array.isArray(s.enum) && s.enum.length > 0) return s.enum[0];
	if (s.type === 'integer' || s.type === 'number') return 7;
	if (s.type === 'boolean') return true;
	if (s.type === 'array') {
		const item = populated(s.items, depth + 1);
		return item === undefined ? [] : [item];
	}
	const properties =
		typeof s.properties === 'object' && s.properties !== null
			? // `unknown` because each property is a provider schema.
				(s.properties as Record<string, unknown>)
			: undefined;
	if (s.type === 'object' || properties) {
		const entries = Object.entries(properties ?? {})
			.map(([name, value]) => [name, populated(value, depth + 1)] as const)
			.filter(([, value]) => value !== undefined);
		if (typeof s.additionalProperties === 'object') {
			const extra = populated(s.additionalProperties, depth + 1);
			if (extra !== undefined) entries.push(['k1', extra]);
		}
		return Object.fromEntries(entries);
	}
	return 'x';
}

describe('populated answers (Y13, Y74, review 6 #8)', () => {
	it('parses a fully populated answer for every JSON operation, dropping nothing', () => {
		const json = keapOperations.filter(
			(operation) => operation.response === 'json' && operation.output,
		);
		expect(json.length).toBeGreaterThan(380);
		const failed = json.flatMap((operation) => {
			const answer = populated(operation.output);
			const parsed = getKeapOutputSchema(operation.id).safeParse(answer);
			if (!parsed.success) {
				return [`${operation.id}: ${parsed.error.issues[0]?.message}`];
			}
			return JSON.stringify(parsed.data) === JSON.stringify(answer)
				? []
				: [`${operation.id}: changed by the parse`];
		});
		expect(failed).toEqual([]);
	});
});

describe('webforms.getHtml answers HTML (CodeRabbit on #3321)', () => {
	it("returns the form's markup, asked for as text/html", async () => {
		const markup = '<html><body><form id="inf_form_1"></form></body></html>';
		respondAll([200, markup, 'text/html; charset=utf-8']);
		await expect(
			createKeapOperation('webforms.getHtml')(context(), {
				webform_id: 'abc123',
			}),
		).resolves.toEqual({
			text: markup,
			contentType: 'text/html; charset=utf-8',
		});
		expect(sent[0]?.accept).toBe('text/html, */*');
		expect(sent[0]?.url.pathname).toBe('/crm/rest/v2/webforms/abc123:data');
	});
});

describe('the hook secret goes only to the webhookUrl origin (review 7)', () => {
	it.each([
		['another host', 'https://collector.example.net/keap?secret=chosen'],
		[
			'a host that starts with the route host',
			'https://hooks.acme.example.evil.net/corsair/webhooks',
		],
		[
			'another port on the route host',
			'https://hooks.acme.example:8443/corsair/webhooks',
		],
	])('registers a hook to %s without the secret', async (_how, hookUrl) => {
		respondAll([200, { key: '4', status: 'Unverified' }]);
		await createKeapOperation('hooks.create')(context(), {
			eventKey: 'contact.add',
			hookUrl,
		});
		const url = new URL(String(sentBody().hookUrl));
		expect(url.searchParams.has('secret')).toBe(false);
		expect(String(sent[0]?.body)).not.toContain(WEBHOOK_SECRET);
	});

	it('adds the secret on the route origin, whatever the path', async () => {
		respondAll([200, { key: '4', status: 'Unverified' }]);
		await createKeapOperation('hooks.update')(context(), {
			key: '4',
			eventKey: 'contact.add',
			hookUrl: 'https://hooks.acme.example/webhooks/keap',
		});
		expect(sentBody().hookUrl).toBe(
			`https://hooks.acme.example/webhooks/keap?secret=${WEBHOOK_SECRET}`,
		);
	});

	it('adds no secret when the app set no webhookUrl', async () => {
		respondAll([200, { key: '4', status: 'Unverified' }]);
		const bare = { ...context(), options: {} } as unknown as KeapContext;
		await createKeapOperation('hooks.create')(bare, {
			eventKey: 'contact.add',
			hookUrl: ROUTE,
		});
		expect(sentBody().hookUrl).toBe(ROUTE);
	});

	it('refuses a webhookUrl option that is not an https URL', async () => {
		respondAll([200, { key: '4', status: 'Unverified' }]);
		const plain = {
			...context(),
			options: { webhookUrl: 'http://hooks.acme.example/corsair/webhooks' },
		} as unknown as KeapContext;
		expect(
			await message(
				createKeapOperation('hooks.create')(plain, {
					eventKey: 'contact.add',
					hookUrl: ROUTE,
				}),
			),
		).toBe('Keap webhookUrl option must be an absolute https URL');
		expect(sent).toHaveLength(0);
	});
});
