import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { send } from './client';
import { endpointMeta } from './endpoints';
import { seventeentrack } from './index';

const key = randomBytes(24).toString('hex');
const plugin = seventeentrack({ key, permissions: { mode: 'open' } });
const api = createCorsair({ plugins: [plugin] }).seventeentrack.api;
// Vendor cURL examples and responses for all 18 routes, plus a metadata-only changeinfo.
type Case = {
	id: keyof typeof endpointMeta;
	args: object;
	url: string;
	body: object;
	response: object;
	risk: string;
};
const cases: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire-cases.json'), 'utf8'),
);
const mock = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('offline'));
afterEach(() => mock.mockReset().mockRejectedValue(new Error('offline')));
afterAll(() => mock.mockRestore());
it('covers all operations', () =>
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(endpointMeta).sort(),
	));
it.each(cases)(
	'$id sends the documented request and returns the vendor example',
	async (c) => {
		const [group, name] = c.id.split('.');
		mock.mockResolvedValueOnce(Response.json(c.response));
		const result = await Reflect.get(Reflect.get(api, group!), name!)(c.args);
		expect(result).toEqual(c.response);
		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
		const [url, init] = mock.mock.calls[0]!;
		expect(url).toBe(c.url);
		expect(new URL(String(url)).search).toBe('');
		expect(init?.method).toBe('POST');
		expect(init?.redirect).toBe('manual');
		const headers = new Headers(init?.headers);
		expect(headers.get('17token')).toBe(key);
		expect(headers.get('accept')).toBe('application/json');
		expect(headers.get('content-type')).toBe('application/json');
		expect(JSON.parse(String(init?.body))).toEqual(c.body);
	},
);
it('keeps the successful items when another tracking number is rejected', async () => {
	const data = {
		accepted: [{ number: 'RR123456789CN', carrier: 3011 }],
		rejected: [
			{
				number: '21213123123230',
				error: { code: -18019903, message: 'Carrier cannot be detected.' },
			},
		],
	};
	mock.mockResolvedValueOnce(Response.json({ code: 0, data }));
	await expect(
		api.tracking.register({
			items: [{ number: 'RR123456789CN' }, { number: '21213123123230' }],
		}),
	).resolves.toEqual({ code: 0, data });
	expect(mock).toHaveBeenCalledTimes(1);
});
it('preserves all parcel reasons in a processed batch with zero accepted', async () => {
	const items = [{ number: 'RR123456789CN' }, { number: 'RR123456780CN' }];
	const rejected = items.map((item, i) => ({
		...item,
		error: {
			code: i === 0 ? -18019903 : -18010018,
			message:
				i === 0 ? 'Carrier cannot be detected.' : 'Postal code required.',
		},
	}));
	const reply = { code: 0, data: { accepted: [], rejected } };
	mock.mockResolvedValueOnce(Response.json(reply));
	await expect(api.tracking.register({ items })).resolves.toEqual(reply);
	expect(mock).toHaveBeenCalledTimes(1);
});
it('does not treat validation or authentication errors as successful', async () => {
	for (const data of [
		{ errors: [{ code: -18010002, message: key }] },
		{
			accepted: [],
			rejected: [
				{ number: 'RR123456789CN', error: { code: -18010002, message: key } },
			],
		},
	]) {
		mock.mockResolvedValueOnce(Response.json({ code: 0, data }));
		await expect(
			send(key, 'tracking.register', { items: [] }),
		).rejects.toMatchObject({
			status: 401,
			message: '17TRACK tracking.register (401) -18010002',
		});
	}
	mock.mockResolvedValueOnce(
		new Response(key, { status: 429, headers: { 'Retry-After': '2' } }),
	);
	await expect(send(key, 'account.getQuota', {})).rejects.toMatchObject({
		status: 429,
		retryAfter: 2000,
	});
});
it('does not replay registrations or reveal request contents on connection errors', async () => {
	mock.mockRejectedValueOnce(new Error(key));
	await expect(
		api.tracking.register({ items: [{ number: 'RR123456789CN' }] }),
	).rejects.toThrow(
		'17TRACK connection failed. Check the outcome before retrying.',
	);
	expect(mock).toHaveBeenCalledTimes(1);
});
it('rejects malformed keys and disallows fallback outside the default account', async () => {
	for (const flags of [
		{ tenantId: 'default' },
		{ tenantId: 'other', hasExplicitAccount: false },
		{ tenantId: 'default', hasExplicitAccount: true },
	]) {
		await expect(
			plugin.keyBuilder!(
				{ ...flags, keys: { get_api_key: async () => null } } as never,
				'endpoint',
			),
		).rejects.toThrow();
	}
	await expect(send('broken\n' + key, 'account.getQuota', {})).rejects.toThrow(
		/api_key/,
	);
	expect(mock).not.toHaveBeenCalled();
});
it('checks the stored account, ahead of the default option', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'seventeentrack');
		const account = createCorsair({
			plugins: [plugin],
			database: db,
			kek: randomBytes(32).toString('base64'),
		}).seventeentrack;
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key + 'saved');
		mock.mockResolvedValueOnce(
			Response.json({ code: 0, data: { quota_remain: 0 } }),
		);
		expect((await account.api.account.getQuota({})).data.quota_remain).toBe(0);
		expect(new Headers(mock.mock.calls[0]?.[1]?.headers).get('17token')).toBe(
			key + 'saved',
		);
	} finally {
		cleanup();
	}
});
it('round trips tags and page numbers without permitting paid translation through edit', async () => {
	const number = 'RR123456789CN';
	const tag =
		'https://example.com/reset-password/{{token}}?token=abc your verification code is 123456';
	const custom = {
		token: 'one',
		secret: 'two',
		authorization: 'three',
		webhook_url: 'four',
	};
	const data = { accepted: [{ number, tag, custom }] };
	mock.mockResolvedValueOnce(
		Response.json({ code: 0, data, page: { page_no: 1, page_total: 2 } }),
	);
	const first = await api.tracking.list({});
	expect(first.data.accepted[0]?.custom).toEqual(custom);
	mock.mockResolvedValueOnce(Response.json({ code: 0, data }));
	await api.tracking.edit({
		items: [{ number, items: { tag: first.data.accepted[0]!.tag } }],
	});
	expect(JSON.parse(String(mock.mock.calls[1]?.[1]?.body))[0].items.tag).toBe(
		tag,
	);
	await expect(
		api.tracking.edit({
			items: [{ number, items: { translation_mode: 'UseThirdPartyServices' } }],
		} as never),
	).rejects.toThrow();
	mock.mockResolvedValueOnce(
		Response.json({
			code: 0,
			data: { accepted: [] },
			page: { page_no: 2, page_total: 2 },
		}),
	);
	await api.tracking.list({ page_no: first.page.page_no + 1 });
	expect(JSON.parse(String(mock.mock.calls[2]?.[1]?.body))).toEqual({
		page_no: 2,
	});
	mock.mockResolvedValueOnce(Response.json({}));
	await expect(api.tracking.list({})).rejects.toThrow(/Invalid/);
});
it.each(['', ' '])(
	'rejects a blank top-level status for an empty batch %#',
	async (code) => {
		mock.mockResolvedValueOnce(
			Response.json({ code, data: { accepted: [], rejected: [] } }),
		);
		await expect(send(key, 'tracking.list', {})).rejects.toThrow();
	},
);
it('checks air waybill and flight fields against the carrier reply', async () => {
	const example = cases.find((c) => c.id === 'airCargo.get')!;
	mock.mockResolvedValueOnce(Response.json(example.response));
	const result = await api.airCargo.get({
		items: [{ number: '172-56846414' }],
	});
	const details = result.data.accepted[0]?.track_info;
	const flight: string | null | undefined =
		details?.active?.latest_flight?.flight_no;
	const pieces = details?.shipment?.awb_info?.pieces;
	expect([flight, pieces]).toEqual(['TK1751', 26]);
	const invalid = JSON.parse(JSON.stringify(example.response));
	invalid.data.accepted[0].track_info.shipment.awb_info.pieces = {};
	mock.mockResolvedValueOnce(Response.json(invalid));
	await expect(
		api.airCargo.get({ items: [{ number: '172-56846414' }] }),
	).rejects.toThrow(/Invalid/);
});
