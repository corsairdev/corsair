import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { server, write } from './client';
import { documents } from './documents';
import { saleor } from './index';

const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const key = 'abcDEF123456';
const { api } = createCorsair({
	plugins: [
		saleor({
			baseUrl: 'https://shop.example.org/graphql/',
			key,
			permissions: { mode: 'open' },
		}),
	],
}).saleor;
// Replies differ per operation.
const answers = (data: unknown, errors?: object[], status = 200) =>
	mock.mockResolvedValueOnce(Response.json({ data, errors }, { status }));
const fault = (
	message: string,
	code: string,
	...path: (string | number)[]
) => ({
	message,
	path: path.length ? path : undefined,
	extensions: { exception: { code } },
});
const denied = (...path: (string | number)[]) =>
	fault(
		'To access this path, you need one of the following permissions: MANAGE_ORDERS, MANAGE_STAFF',
		'PermissionDenied',
		...path,
	);
// Only the failure is looked at, so any reply counts.
const caught = (promise: Promise<unknown>) =>
	promise.then(
		() => new Error('no failure'),
		(error: Error) => error,
	);
const id = 'T3JkZXI6MTIz';

it.each([
	['shop.example.org', 'https://shop.example.org'],
	['https://shop.example.org/', 'https://shop.example.org'],
	['https://shop.example.org/graphql/', 'https://shop.example.org'],
	['https://example.org/dashboard/orders?asc=1', 'https://example.org'],
	['https://example.org/shop/graphql', 'https://example.org/shop'],
	['http://localhost:8000/graphql/', 'http://localhost:8000'],
])('reads the server address %s', (raw, base) => {
	expect(server(raw)).toBe(base);
});

it.each([
	'http://shop.example.org',
	'https://a:b@shop.example.org',
	'ftp://shop.example.org',
	'https://',
	'https:\\\\shop.example.org',
])('refuses the server address %s', (raw) => {
	expect(() => server(raw)).toThrow('Invalid server URL');
});

it('names only the arguments that were given', () => {
	expect(write(documents['orders.list'], ['first'])).toMatch(
		/^query\(\$first: Int\) { orders\(first: \$first\) { totalCount/,
	);
	// Saleor 3.21 and 3.22 require this id, and newer versions take either.
	expect(write(documents['products.updateChannels'], ['id', 'input'])).toMatch(
		/^mutation\(\$id: ID!, /,
	);
	expect(write(documents['apps.getCurrent'], [])).toMatch(/^query { app { id /);
	expect(write(documents['webhooks.listDeliveries'], ['id', 'first'])).toMatch(
		/^query\(\$id: ID!, \$first: Int\) { webhook\(id: \$id\) { eventDeliveries\(first: \$first\) {/,
	);
});

it('says that a token is not accepted, although Saleor answers 200', async () => {
	answers({ app: null }, [denied('app')]);
	const error = await caught(api.apps.getCurrent({}));
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({ status: 401 });
	answers(null, [fault('Signature has expired', 'ExpiredSignatureError')]);
	expect(await caught(api.orders.list({}))).toMatchObject({ status: 401 });
});

it('names the permission that is missing', async () => {
	answers({ orders: null }, [denied('orders')]);
	const error = await caught(api.orders.list({}));
	expect(error).toMatchObject({ status: 403 });
	expect(error.message).toContain('MANAGE_ORDERS, MANAGE_STAFF');
});

it.each([
	["Couldn't resolve to a node: T3JkZXI6MTIz", 404, 'no such record'],
	['Invalid ID: abc. Expected: Order.', 422, 'another kind of record'],
	[
		'The query exceeds the maximum cost of 50000. Actual cost: 60000',
		422,
		'fewer at a time',
	],
	['Something with abcDEF123456 inside', 422, 'not accepted'],
	['Internal Server Error', 500, 'fault'],
])('turns "%s" into words', async (says, status, words) => {
	answers({ order: null }, [fault(says, 'GraphQLError', 'order')]);
	const error = await caught(api.orders.get({ id }));
	expect(error).toMatchObject({ status });
	expect(error.message).toContain(words);
	expect(error.message).not.toMatch(/abcDEF|T3JkZXI6|50000/);
});

it('reads why a request was refused with status 400', async () => {
	answers(
		undefined,
		[
			fault(
				'Variable "$where" got invalid value {"statusx": 1}. In field "statusx": Unknown field.',
				'GraphQLError',
			),
		],
		400,
	);
	const error = await caught(api.orders.list({}));
	expect(error).toMatchObject({ status: 400 });
	expect(error.message).toContain('Saleor version');
	expect(error.message).toContain('Check statusx.');
});

it('refuses a record that is not there', async () => {
	answers({ order: null });
	expect(await caught(api.orders.get({ id }))).toMatchObject({ status: 404 });
	mock.mockResolvedValueOnce(Response.json({ data: {} }));
	expect((await caught(api.orders.get({ id }))).message).toContain('shape');
	answers({ webhook: null });
	expect(await caught(api.webhooks.listDeliveries({ id }))).toMatchObject({
		status: 404,
	});
});

it('turns the errors of a change into a refusal', async () => {
	const orderCancel = {
		order: { id, number: '7' },
		errors: [
			{
				field: 'order',
				message: `This order cannot be canceled ${key}`,
				code: 'CANNOT_CANCEL_ORDER',
			},
		],
	};
	answers({ orderCancel });
	const error = await caught(api.orders.cancel({ id }));
	expect(error).toMatchObject({ status: 422 });
	expect(error.message).toContain('CANNOT_CANCEL_ORDER');
	expect(error.message).toContain('Check order.');
	expect(error.message).not.toContain('abcDEF');
	answers({
		orderCancel: { order: null, errors: [{ field: 'id', code: 'NOT_FOUND' }] },
	});
	expect(await caught(api.orders.cancel({ id }))).toMatchObject({
		status: 404,
	});
	answers({ orderCancel: null }, [denied('orderCancel')]);
	expect(await caught(api.orders.cancel({ id }))).toMatchObject({
		status: 403,
	});
});

it('tells a change that failed for some rows from one that failed for all', async () => {
	const stocks = [
		{ variantId: id, warehouseId: id, quantity: 1 },
		{ variantId: id, warehouseId: id, quantity: 2 },
	];
	const bad = {
		stock: null,
		errors: [{ field: 'variantId', message: 'x', code: 'NOT_FOUND' }],
	};
	answers({
		stockBulkUpdate: {
			count: 1,
			results: [{ stock: { id, quantity: 1 }, errors: [] }, bad],
			errors: [],
		},
	});
	expect(await api.stocks.bulkSet({ stocks })).toEqual({
		count: 1,
		results: [{ stock: { id, quantity: 1 }, errors: [] }, bad],
	});
	answers({ stockBulkUpdate: { count: 0, results: [bad], errors: [] } });
	const error = await caught(api.stocks.bulkSet({ stocks }));
	expect(error).toMatchObject({ status: 404 });
	expect(error.message).toContain('Check 0.variantId.');
});

it('says so when a change worked and a part of the reply cannot be read', async () => {
	answers(
		{ orderCancel: { order: { id, number: '7', user: null }, errors: [] } },
		[denied('orderCancel', 'order', 'user')],
	);
	expect(await api.orders.cancel({ id })).toMatchObject({
		order: { id },
		unreadable: ['order.user'],
	});
	answers({ orders: { edges: [{ node: { id, user: null } }] } }, [
		denied('orders', 'edges', 0, 'node', 'user'),
		denied('orders', 'edges', 0, 'node', key),
		{ message: 'x' },
	]);
	expect(await api.orders.list({})).toMatchObject({
		nodes: [{ id }],
		unreadable: ['nodes.0.user', '2 more that are not named here'],
	});
});

it('calls a change done when nothing is left to tell', async () => {
	answers({ webhookDelete: { webhook: null, errors: [] } });
	expect(await api.webhooks.delete({ id })).toEqual({ webhook: null });
	mock.mockResolvedValueOnce(new Response('<html>', { status: 200 }));
	expect((await caught(api.webhooks.delete({ id }))).message).toContain(
		'Check the outcome before retrying',
	);
});

it('shows no secret that is saved in Saleor, and never saves the mark', async () => {
	const webhook = {
		id,
		targetUrl: 'https://a:b@hooks.example.org/x?token=t0p',
		customHeaders: '{"Authorization":"Bearer t0p"}',
	};
	answers({ webhook });
	expect(await api.webhooks.get({ id })).toEqual({
		id,
		targetUrl: 'https://[set]@hooks.example.org/[set]',
		customHeaders: '[set]',
	});
	await expect(
		api.webhooks.update({
			id,
			input: { targetUrl: 'https://hooks.example.org/x?token=[set]' },
		}),
	).rejects.toThrow('[set]');
	await expect(
		api.plugins.update({
			id: 'x',
			input: { configuration: [{ name: 'Key', value: '[set]' }] },
		}),
	).rejects.toThrow('[set]');
	expect(mock).toHaveBeenCalledTimes(1);
	// A name may hold the same text.
	answers({ webhookUpdate: { webhook: { id }, errors: [] } });
	await api.webhooks.update({ id, input: { name: '[set] launch' } });
	const configuration = [
		{ name: 'Key', type: 'SECRET', value: '0p12' },
		{ name: 'Live', type: 'BOOLEAN', value: 'true' },
	];
	answers({
		plugin: { id: 'x', globalConfiguration: { active: true, configuration } },
	});
	const shown = JSON.stringify(await api.plugins.get({ id: 'x' }));
	expect(shown).not.toContain('0p12');
	expect(shown).toContain('"value":"true"');
});

describe('refunds.send', () => {
	const args = {
		id,
		orderId: id,
		grantedRefundId: 'T3JkZXJHcmFudGVkUmVmdW5kOjE=',
	};
	const order = (amount?: number) =>
		answers({
			order: {
				id,
				grantedRefunds: [
					{ id: 'other', amount: { amount: 9, currency: 'EUR' } },
					{ id: args.grantedRefundId, amount: { amount, currency: 'EUR' } },
				],
			},
		});
	const sent = (call: number) =>
		JSON.parse(String(mock.mock.calls[call]![1]?.body));

	it('looks the refund up before it is paid out', async () => {
		order(12.5);
		answers({
			transactionRequestRefundForGrantedRefund: {
				transaction: { id },
				errors: [],
			},
		});
		expect(await api.refunds.send(args)).toEqual({ transaction: { id } });
		expect(sent(0).variables).toEqual({ id });
		expect(sent(1).query).toContain(
			'transactionRequestRefundForGrantedRefund(',
		);
		expect(sent(1).variables).toEqual({
			id,
			grantedRefundId: args.grantedRefundId,
		});
	});

	it('says so when the refund grew between the check and the payout', async () => {
		const event = (type: string, createdAt: string, amount: number) => ({
			type,
			createdAt,
			amount: { amount, currency: 'EUR' },
		});
		const paid = (amount: number) => {
			order(12.5);
			const transaction = {
				id,
				events: [
					event('REFUND_REQUEST', '2026-01-02T00:00:00Z', amount),
					event('CHARGE_SUCCESS', '2026-01-03T00:00:00Z', 90),
					event('REFUND_REQUEST', '2026-01-01T00:00:00Z', 40),
				],
			};
			answers({
				transactionRequestRefundForGrantedRefund: { transaction, errors: [] },
			});
			return api.refunds.send(args);
		};
		expect(await paid(12.5)).toMatchObject({ transaction: { id } });
		// Saleor asks for less when less than the refund is left.
		expect(await paid(10)).toMatchObject({ transaction: { id } });
		const { message } = await caught(paid(90));
		expect(message).toContain('asked for 90, but the refund said 12.5');
		expect(message).toContain('Check the outcome before retrying.');
		expect(sent(0).query).toBe(
			'query($id: ID) { order(id: $id) { id grantedRefunds{id amount{amount currency}} } }',
		);
	});

	// Saleor pays out the whole charge for 0.
	it.each([0, undefined, -3])(
		'never pays out a refund of %s',
		async (amount) => {
			order(amount);
			const error = await caught(api.refunds.send(args));
			expect(error).toMatchObject({ status: 422 });
			expect(error.message).toContain('whole charge');
			expect(mock).toHaveBeenCalledTimes(1);
		},
	);

	it('refuses a refund that is not on the order, or that it may not see', async () => {
		answers({ order: { id, grantedRefunds: [] } });
		expect(await caught(api.refunds.send(args))).toMatchObject({ status: 404 });
		answers({ order: { id, grantedRefunds: null } }, [
			denied('order', 'grantedRefunds'),
		]);
		expect((await caught(api.refunds.send(args))).message).toContain(
			'MANAGE_ORDERS',
		);
		expect(mock).toHaveBeenCalledTimes(2);
	});

	it('does not say that nothing was saved when Saleor refuses', async () => {
		order(12.5);
		answers({
			transactionRequestRefundForGrantedRefund: {
				transaction: null,
				errors: [{ code: 'MISSING_TRANSACTION_ACTION_REQUEST_WEBHOOK' }],
			},
		});
		const { message } = await caught(api.refunds.send(args));
		expect(message).toContain('failed event');
		expect(message).not.toContain('nothing was saved');
	});
});

it('gives a translated name its own name back', async () => {
	answers({
		translation: {
			id,
			translation: { id, translatedName: 'Kleur' },
		},
	});
	expect(
		await api.translations.get({ id, kind: 'ATTRIBUTE', languageCode: 'NL' }),
	).toEqual({ id, translation: { id, name: 'Kleur' } });
});

it('sends a file beside the request', async () => {
	const file = {
		base64: 'SGVsbG8=',
		filename: 'shirt.png',
		contentType: 'image/png',
	};
	const uploadedFile = { url: 'https://media.example.org/shirt.png' };
	answers({ fileUpload: { uploadedFile, errors: [] } });
	expect(await api.files.upload({ file })).toEqual({ uploadedFile });
	const [address, init] = mock.mock.calls[0]!;
	expect(String(address)).toBe('https://shop.example.org/graphql/');
	const form = init?.body as FormData;
	expect([...form.keys()]).toEqual(['operations', 'map', 'upload']);
	expect(JSON.parse(String(form.get('operations')))).toMatchObject({
		query: expect.stringContaining('mutation($file: Upload!) { fileUpload('),
		variables: { file: null },
	});
	expect(JSON.parse(String(form.get('map')))).toEqual({
		upload: ['variables.file'],
	});
	const sent = form.get('upload') as File;
	expect([sent.name, sent.type, await sent.text()]).toEqual([
		'shirt.png',
		'image/png',
		'Hello',
	]);

	answers({ categoryUpdate: { category: { id }, errors: [] } });
	await api.categories.update({
		id,
		input: { name: 'Shirts', backgroundImage: file },
	});
	const second = mock.mock.calls[1]![1]?.body as FormData;
	expect(JSON.parse(String(second.get('operations'))).variables).toEqual({
		id,
		input: { name: 'Shirts', backgroundImage: null },
	});
	expect(JSON.parse(String(second.get('map')))).toEqual({
		upload: ['variables.input.backgroundImage'],
	});

	answers({ categoryUpdate: { category: { id }, errors: [] } });
	await api.categories.update({ id, input: { backgroundImage: null } });
	expect(JSON.parse(String(mock.mock.calls[2]![1]?.body)).variables).toEqual({
		id,
		input: { backgroundImage: null },
	});
});
