import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { optimizely } from './index';
import { webhookContract as contract } from './webhooks';

// Default-format example from https://docs.optimizely.com/feature-experimentation/docs/configure-webhooks
// Digest computed separately using the vendor's Python procedure.
const rawBody =
	'{\n  "project_id": 1234,\n  "timestamp": 1468447113,\n  "event": "project.datafile_updated",\n  "data": {\n    "revision": 1,\n    "origin_url": "https://optimizely.s3.amazonaws.com/json/1234.json",\n    "cdn_url": "https://cdn.optimizely.com/json/1234.json",\n    "environment": "Production"\n  }\n}';
const secret = 'fixture-signing';
const headers = {
	'X-Hub-Signature': 'sha1=9919e05dc488127f830c929b4d2cce0a47078e17',
};
const request = {
	headers,
	rawBody,
	url: 'https://example.org/hooks/one',
	query: {},
};
const ctx = { key: 'fixture' };
const input = { target: request.url, resource: '1234', secret };
afterEach(() => jest.restoreAllMocks());
it('authenticates the exact body before user code and routes the datafile event', async () => {
	expect(contract.verify(request, secret)).toBe(true);
	expect(contract.verify({ ...request, rawBody: rawBody + ' ' }, secret)).toBe(
		false,
	);
	expect(contract.verify(request, 'other')).toBe(false);
	expect(contract.eventName(request)).toBe('projects.changed');
	const before = jest.fn((ctx, args) => ({
		ctx,
		args: {
			...args,
			payload: { ...args.payload, data: { ...args.payload.data, revision: 2 } },
		},
		continue: true,
	}));
	const after = jest.fn();
	const client = createCorsair({
		plugins: [
			optimizely({
				webhookSecret: secret,
				webhookHooks: { projects: { changed: { before, after } } },
			}),
		],
	});
	expect(
		(await processWebhook(client, headers, rawBody)).response?.success,
	).toBe(true);
	expect(after.mock.calls[0][1].data).toMatchObject({
		project_id: 1234,
		revision: 2,
	});
	await processWebhook(client, headers, rawBody + ' ');
	expect(before).toHaveBeenCalledTimes(1);
	expect(after).toHaveBeenCalledTimes(1);
});
it('recognizes the change history delivery', () => {
	expect(
		contract.eventName({
			...request,
			rawBody: JSON.stringify({
				project_id: 1234,
				timestamp: 1719500691,
				event: 'project.ruleset_updated',
				data: [{ change_type: 'update', project_id: 1234, id: 41933132 }],
			}),
		}),
	).toBe('projects.changed');
});
it('conservatively handles a beta creation without a one-time secret', async () => {
	const spy = jest.spyOn(globalThis, 'fetch');
	spy
		.mockResolvedValueOnce(Response.json([]))
		.mockResolvedValueOnce(Response.json({ id: 7 }))
		.mockImplementationOnce(async () =>
			Response.json({
				id: 7,
				...JSON.parse(String(spy.mock.calls[1]![1]?.body)),
			}),
		)
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await expect(contract.subscribe(ctx, input)).rejects.toMatchObject({
		code: 'not_supported',
		scope: undefined,
		message: expect.stringContaining('requires dashboard setup'),
	});
	expect(spy.mock.calls[3]![1]?.method).toBe('DELETE');
});
it('reuses a subscription only with the same URL, owner and event', async () => {
	const other = { project_id: 1234, id: 9, url: input.target, name: 'other' };
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json([other]))
		.mockResolvedValueOnce(Response.json({ id: 7, secret: 'generated' }));
	const current = await contract.subscribe(ctx, input);
	expect(current).toEqual({ vendorId: '7', secret: 'generated' });
	const body = JSON.parse(String(spy.mock.calls[1]![1]?.body));
	expect(body.events).toEqual(['project.datafile_updated']);
	spy
		.mockResolvedValueOnce(Response.json([{ id: 7, ...body }]))
		.mockResolvedValueOnce(Response.json(other));
	await expect(contract.subscribe(ctx, { ...input, current })).resolves.toEqual(
		{ vendorId: '7' },
	);
	await expect(
		contract.unsubscribe(ctx, { vendorId: '9', resource: '1234' }),
	).rejects.toThrow('unrelated');
	expect(spy.mock.calls.some(([, i]) => i?.method === 'DELETE')).toBe(false);
});
it('classifies missing permissions and handles an absent webhook', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 403 }))
		.mockResolvedValueOnce(new Response(null, { status: 404 }));
	await expect(contract.subscribe(ctx, input)).rejects.toMatchObject({
		code: 'missing_scope',
		scope: undefined,
		message: 'Project webhook management permission required',
	});
	await expect(
		contract.unsubscribe(ctx, { vendorId: '7', resource: '1234' }),
	).resolves.toBeUndefined();
});
it('distinguishes an orphan from a retained registration before rotating credentials', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json([]))
		.mockResolvedValueOnce(Response.json({ id: 8, secret: 'first' }));
	await contract.subscribe(ctx, input);
	const orphan = { id: 8, ...JSON.parse(String(spy.mock.calls[1]![1]?.body)) };
	spy
		.mockResolvedValueOnce(Response.json([orphan]))
		.mockResolvedValueOnce(Response.json({ id: 9, secret: 'next' }))
		.mockResolvedValueOnce(Response.json(orphan))
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await expect(contract.subscribe(ctx, input)).resolves.toEqual({
		vendorId: '9',
		secret: 'next',
	});
	expect(spy.mock.calls.slice(2).map(([, init]) => init?.method)).toEqual([
		'GET',
		'POST',
		'GET',
		'DELETE',
	]);
});

it('verifies the published Optimizely test vector', () => {
	expect(
		contract.verify(
			{
				...request,
				headers: {
					'X-Hub-Signature': 'sha1=b2493723c6ea6973fbda41573222c8ecb1c82666',
				},
				rawBody:
					'{"timestamp": 1558138293, "project_id": 11387641093, "data": {"cdn_url": "https://cdn.optimizely.com/datafiles/QMVJcUKEJZFg8pQ2jhAybK.json", "environment": "Production", "origin_url": "https://optimizely.s3.amazonaws.com/datafiles/QMVJcUKEJZFg8pQ2jhAybK.json", "revision": 13}, "event": "project.datafile_updated"}',
			},
			'yIRFMTpsBcAKKRjJPCIykNo6EkNxJn_nq01-_r3S8i4',
		),
	).toBe(true);
});
it('rejects noncanonical project IDs before registering and keeps a new secret when cleanup fails', async () => {
	const spy = jest.spyOn(globalThis, 'fetch');
	await expect(
		contract.subscribe(ctx, { ...input, resource: '01234' }),
	).rejects.toMatchObject({
		code: 'not_supported',
		scope: undefined,
		message: 'Provide a project ID as resource',
	});
	expect(spy).not.toHaveBeenCalled();
	spy
		.mockResolvedValueOnce(Response.json([]))
		.mockResolvedValueOnce(Response.json({ id: 4, secret: 'old' }));
	await contract.subscribe(ctx, input);
	const orphan = { id: 4, ...JSON.parse(String(spy.mock.calls[1]![1]?.body)) };
	spy
		.mockResolvedValueOnce(Response.json([orphan]))
		.mockResolvedValueOnce(Response.json({ id: 5, secret: 'new' }))
		.mockResolvedValueOnce(new Response(null, { status: 500 }));
	await expect(contract.subscribe(ctx, input)).resolves.toEqual({
		vendorId: '5',
		secret: 'new',
	});
});
