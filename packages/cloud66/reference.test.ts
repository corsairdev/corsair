import { ApiError } from 'corsair/http';
import { cloud66EndpointsNested as api } from './endpoints/catalog';
import { getCloud66OutputSchema } from './endpoints/openapi-schema';
import { errorHandlers } from './error-handlers';
import type { Cloud66Context } from './index';
import fixtures from './reference-fixtures.json';

const stack = '5999b763474b0eafa5fafb64bff0ba80';
const base = 'https://app.cloud66.com/api/3';
const token = 'cloud66-test-token';
const context = {
	key: token,
	options: {},
	$getAccountId: async () => 'cloud66-account',
} as Cloud66Context;

function reply(body: unknown, status = 200) {
	return jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(JSON.stringify(body), {
			status,
			headers: { 'content-type': 'application/json' },
		}),
	);
}

test.each(Object.entries(fixtures))(
	'parses the documented %s response',
	(id, body) => {
		expect(getCloud66OutputSchema(id).safeParse(body).success).toBe(true);
	},
);

test('follows stack pagination and uses bearer auth', async () => {
	const page = {
		...fixtures['stacks.list'],
		pagination: { ...fixtures['stacks.list'].pagination, next: 2 },
	};
	const fetcher = reply(page).mockResolvedValueOnce(
		Response.json(fixtures['stacks.list']),
	);
	const first = await api.stacks.list(context, {});
	expect(first).toMatchObject({ pagination: { next: 2 } });
	await expect(api.stacks.list(context, { page: 2 })).resolves.toMatchObject({
		response: [{ name: 'Awesome App', uid: stack }],
	});
	expect(fetcher).toHaveBeenNthCalledWith(
		1,
		base + '/stacks',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(fetcher).toHaveBeenNthCalledWith(
		2,
		base + '/stacks?page=2',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(
		new Headers(fetcher.mock.calls[0]?.[1]?.headers).get('authorization'),
	).toBe('Bearer ' + token);
});

test('deploys only the named Docker services using the Go SDK JSON contract', async () => {
	const fetcher = reply(fixtures['deployments.start']);
	await expect(
		api.deployments.start(context, {
			stack_id: stack,
			services: ['api'],
			git_ref: 'fig',
		}),
	).resolves.toMatchObject({ response: { id: 108, queued: true } });
	expect(fetcher).toHaveBeenCalledWith(
		base + '/stacks/' + stack + '/deployments',
		expect.objectContaining({
			method: 'POST',
			body: '{"git_ref":"fig","services":["api"]}',
		}),
	);
});

test('cancels one deployment', async () => {
	const fetcher = reply(fixtures['deployments.cancel']);
	await expect(
		api.deployments.cancel(context, { stack_id: stack, deployment_id: 107 }),
	).resolves.toMatchObject({ response: { ok: true } });
	expect(fetcher).toHaveBeenCalledWith(
		base + '/stacks/' + stack + '/deployments/107',
		expect.objectContaining({ method: 'DELETE', body: undefined }),
	);
});

test.each(['', ' ', '-'])('keeps the provider error for %j', async (value) => {
	const fetcher = reply(
		{
			error: 'invalid_request',
			error_description: 'The request could not be completed',
			details: 'Invalid Git reference',
		},
		400,
	);
	await expect(
		api.deployments.start(context, { stack_id: stack, git_ref: value }),
	).rejects.toThrow('Cloud66 400: Invalid Git reference (invalid_request)');
	expect(fetcher).toHaveBeenCalledTimes(1);
});

test('maps an hourly throttle without resending the request', async () => {
	const fetcher = reply(
		{ error: 'throttled', error_description: 'Rate limit exceeded' },
		503,
	);
	const error = await api.stacks
		.list(context, {})
		.catch((reason: unknown) => reason);
	expect(error).toBeInstanceOf(ApiError);
	expect(errorHandlers.RATE_LIMIT_ERROR.match(error as Error)).toBe(true);
	expect(fetcher).toHaveBeenCalledTimes(1);
});

test('refuses an extra property inside a tag update', async () => {
	const operation = {
		op: 'add' as const,
		tags: ['production'],
		mistyped: true,
	};
	await expect(
		api.tags.update(context, {
			entity_type: 'loadbalancer',
			entity_id: '17823',
			operations: [operation],
		}),
	).rejects.toThrow(/operations/);
});

test('removes a redeploy hook on read', async () => {
	const example = fixtures['stacks.get'];
	reply({
		...example,
		response: {
			...example.response,
			redeploy_hook: 'https://hooks.cloud66.com/stacks/redeploy/mock-access',
		},
	});
	const result = await api.stacks.get(context, { id: stack });
	expect(result).toMatchObject({ response: { uid: stack } });
	expect(result).not.toHaveProperty('response.redeploy_hook');
});

test('retains the account identifier when parsing a resource with an HTTP status field', () => {
	const record = { ok: true, user_id: 1, status: 200 };
	expect(getCloud66OutputSchema('account.verify').parse(record)).toMatchObject(
		record,
	);
});
