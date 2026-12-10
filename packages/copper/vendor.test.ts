import { createCopperOperation } from './endpoints';
import { errorHandlers } from './error-handlers';
import type { CopperContext } from './index';
import {
	copperWebhooksNested,
	matchCopperTenant,
	matchCopperWebhook,
} from './webhooks';

const ctx = {
	key: 'fixture-key:fixture@example.test',
	options: {},
	$getAccountId: async () => '',
} as CopperContext;
const base = 'https://api.copper.com/developer_api/v1';
afterEach(() => jest.restoreAllMocks());

it('reads the account with all three required Copper headers', async () => {
	const account = { id: 1, name: 'Sample account' };
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(account));
	expect(await createCopperOperation('account.get')(ctx, {})).toEqual(account);
	expect(fetcher).toHaveBeenCalledWith(
		`${base}/account`,
		expect.objectContaining({ method: 'GET' }),
	);
	const headers = new Headers(fetcher.mock.calls[0]?.[1]?.headers);
	expect(headers.get('x-pw-accesstoken')).toBe('fixture-key');
	expect(headers.get('x-pw-useremail')).toBe('fixture@example.test');
	expect(headers.get('x-pw-application')).toBe('developer_api');
});

it('passes both page_number and page_size in successive search bodies', async () => {
	const result = [{ id: 6, name: 'Jim Halpert (sample2)' }];
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(result))
		.mockResolvedValueOnce(Response.json([]));
	const search = createCopperOperation('leads.search');
	expect(await search(ctx, { page_number: 1, page_size: 1 })).toEqual(result);
	expect(await search(ctx, { page_number: 2, page_size: 1 })).toEqual([]);
	for (const [index, [url, init]] of fetcher.mock.calls.entries()) {
		expect(url).toBe(`${base}/leads/search`);
		expect(init?.method).toBe('POST');
		expect(JSON.parse(String(init?.body))).toEqual({
			page_number: index + 1,
			page_size: 1,
		});
	}
});

it('creates a lead with the requested CRM fields', async () => {
	const lead = { id: 8900677, name: 'Taylor Jordan' };
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(lead));
	expect(
		await createCopperOperation('leads.create')(ctx, { name: 'Taylor Jordan' }),
	).toEqual(lead);
	expect(fetcher).toHaveBeenCalledWith(
		`${base}/leads`,
		expect.objectContaining({ method: 'POST' }),
	);
	expect(JSON.parse(String(fetcher.mock.calls[0]?.[1]?.body))).toEqual({
		name: 'Taylor Jordan',
	});
});

it('deletes a lead by ID and returns the documented deletion envelope', async () => {
	const result = { id: 8900677, is_deleted: true };
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(result));
	expect(
		await createCopperOperation('leads.delete')(ctx, { lead_id: 8900677 }),
	).toEqual(result);
	expect(fetcher).toHaveBeenCalledWith(
		`${base}/leads/8900677`,
		expect.objectContaining({ method: 'DELETE' }),
	);
	expect(fetcher.mock.calls[0]?.[1]?.body).toBeUndefined();
});

it('maps a missing lead to the not-found error handler', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(
			Response.json({ message: 'Record not found' }, { status: 404 }),
		);
	const failure = await createCopperOperation('leads.get')(ctx, {
		lead_id: 8900677,
	}).catch((error: unknown) => error);
	expect(fetcher).toHaveBeenCalledWith(
		`${base}/leads/8900677`,
		expect.objectContaining({ method: 'GET' }),
	);
	expect(failure).toMatchObject({
		status: 404,
		message: 'Record not found (Copper HTTP 404)',
		body: {},
	});
	expect(errorHandlers.NOT_FOUND_ERROR.match(failure as Error)).toBe(true);
});

describe.each(Object.entries(copperWebhooksNested))(
	'Copper %s notifications',
	(type, hooks) => {
		it.each(['new', 'update', 'delete'] as const)(
			'routes and verifies %s by subscription',
			async (event) => {
				const data = {
					type,
					event,
					ids: [123],
					subscription_id: 1,
					timestamp: '2021-12-13T19:18:22.084Z',
					...(event === 'update'
						? { updated_attributes: { custom_fields: { '1': [[1], [1, 2]] } } }
						: {}),
				};
				const headers = { Authorization: 'Bearer fixture-webhook-key' };
				const rawBody = JSON.stringify(data);
				const request = { headers, rawBody, payload: data };
				expect(matchCopperWebhook({ headers, body: rawBody })).toBe(true);
				expect(matchCopperTenant({ headers, body: rawBody })).toEqual({
					linkType: 'subscription_id',
					externalId: '1',
				});
				expect(hooks[event].match({ headers, body: rawBody })).toBe(true);
				expect(
					await hooks[event].handler(
						{ ...ctx, key: 'Bearer fixture-webhook-key' },
						request,
					),
				).toEqual({ success: true, data });
				expect(await hooks[event].handler(ctx, request)).toMatchObject({
					success: false,
					statusCode: 401,
				});
			},
		);
	},
);
