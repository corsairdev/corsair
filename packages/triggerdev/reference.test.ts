import { ApiError } from 'corsair/http';
import { createTriggerDevOperation } from './endpoints';
import { errorHandlers } from './error-handlers';
import type { TriggerDevContext } from './index';

const context = {
	key: 'fixture-environment-key',
	options: { key: 'unused-key' },
	$getAccountId: async () => 'fixture',
} as TriggerDevContext;
function reply(status: number, body?: unknown) {
	return new Response(body === undefined ? null : JSON.stringify(body), {
		status,
		headers:
			body === undefined ? undefined : { 'content-type': 'application/json' },
	});
}
function check(
	fetch: jest.SpyInstance,
	index: number,
	method: string,
	url: string,
	body?: unknown,
) {
	const call = fetch.mock.calls[index];
	expect(String(call?.[0])).toBe(url);
	expect(call?.[1]?.method).toBe(method);
	expect(new Headers(call?.[1]?.headers).get('authorization')).toBe(
		'Bearer fixture-environment-key',
	);
	if (body === undefined) expect(call?.[1]?.body).toBeUndefined();
	else expect(JSON.parse(String(call?.[1]?.body))).toEqual(body);
}
afterEach(() => jest.restoreAllMocks());

it('uses the returned run cursor as the next page[after] parameter', async () => {
	const first = {
		data: [],
		pagination: { next: 'run_1234' },
		appliedFilters: {},
	};
	const last = { data: [], pagination: {}, appliedFilters: {} };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(200, first))
		.mockResolvedValueOnce(reply(200, last));
	const list = createTriggerDevOperation('runs.list');
	const page = await list(context, { page: { size: 10 } });
	expect(page).toEqual(first);
	if (!page.pagination?.next)
		throw new Error('Expected the published next-run cursor');
	await expect(
		list(context, { page: { size: 10, after: page.pagination.next } }),
	).resolves.toEqual(last);
	check(
		fetch,
		0,
		'GET',
		'https://api.trigger.dev/api/v1/runs?page%5Bsize%5D=10',
	);
	check(
		fetch,
		1,
		'GET',
		'https://api.trigger.dev/api/v1/runs?page%5Bsize%5D=10&page%5Bafter%5D=run_1234',
	);
});

it('authenticates the environment-scoped run list from the resolved key', async () => {
	const value = { data: [], pagination: {}, appliedFilters: {} };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(200, value));
	await expect(
		createTriggerDevOperation('runs.list')(context, {}),
	).resolves.toEqual(value);
	check(fetch, 0, 'GET', 'https://api.trigger.dev/api/v1/runs');
});

it('maps a documented unauthorized response without losing its reason', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(401, { error: 'Invalid API key' }));
	const error = await createTriggerDevOperation('runs.list')(context, {}).catch(
		(error: unknown) => error,
	);
	expect(error).toBeInstanceOf(ApiError);
	if (!(error instanceof ApiError)) throw error;
	expect(error).toMatchObject({
		status: 401,
		message: 'Trigger.dev 401: Invalid API key',
	});
	expect(errorHandlers.AUTH_ERROR.match(error)).toBe(true);
	check(fetch, 0, 'GET', 'https://api.trigger.dev/api/v1/runs');
});

it('triggers the documented task URL with the provided JSON payload', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(200, { id: 'run_1234' }));
	await expect(
		createTriggerDevOperation('tasks.trigger')(context, {
			taskIdentifier: 'process-order',
			payload: { orderId: 'order_123' },
		}),
	).resolves.toEqual({ id: 'run_1234' });
	check(
		fetch,
		0,
		'POST',
		'https://api.trigger.dev/api/v1/tasks/process-order/trigger',
		{ payload: { orderId: 'order_123' } },
	);
});

it('deletes a schedule with the documented path and empty success body', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(200));
	await expect(
		createTriggerDevOperation('schedules.delete')(context, {
			schedule_id: 'sched_current',
		}),
	).resolves.toEqual({ success: true });
	check(
		fetch,
		0,
		'DELETE',
		'https://api.trigger.dev/api/v1/schedules/sched_current',
	);
});
