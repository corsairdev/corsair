import { createCorsair } from 'corsair/core';
import { ohdearEndpointMeta } from './endpoints';
import { ohdear } from './index';

const key = 'fixture-key';
const api = createCorsair({
	plugins: [ohdear({ key, permissions: { mode: 'open' } })],
}).ohdear.api;

it('monitors.create sends the validated POST and enforces the write risk level', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ id: 1, type: 'http', team_id: 12 }));
	expect(
		await api.monitors.create({
			url: 'https://example.org/',
			team_id: 12,
			type: 'http',
		}),
	).toEqual({ id: 1, type: 'http', team_id: 12 });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://ohdear.app/api/monitors');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		url: 'https://example.org/',
		team_id: 12,
		type: 'http',
	});
	expect(ohdearEndpointMeta['monitors.create'].riskLevel).toBe('write');
});

it('monitors.update sends the validated PUT and enforces the write risk level', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ id: 1, type: 'http', team_id: 12, tags: ['test'] }),
		);
	expect(await api.monitors.update({ monitorId: 1, tags: ['test'] })).toEqual({
		id: 1,
		type: 'http',
		team_id: 12,
		tags: ['test'],
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://ohdear.app/api/monitors/1');
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({ tags: ['test'] });
	expect(ohdearEndpointMeta['monitors.update'].riskLevel).toBe('write');
});

it('monitors.delete sends the validated DELETE and enforces the destructive risk level', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await api.monitors.delete({ monitorId: 1 })).toEqual({ status: 204 });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://ohdear.app/api/monitors/1');
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(init?.body).toBeUndefined();
	expect(ohdearEndpointMeta['monitors.delete'].riskLevel).toBe('destructive');
});

it('blocks writes before transport in readonly mode', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const readonly = createCorsair({
		plugins: [ohdear({ key, permissions: { mode: 'readonly' } })],
	}).ohdear.api;
	await expect(
		readonly.monitors.create({
			url: 'https://example.org/',
			team_id: 12,
			type: 'http',
		}),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
});
it('rejects unexpected write fields before transport', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const valid: Parameters<typeof api.monitors.create>[0] = {
		url: 'https://example.org/',
		team_id: 12,
		type: 'http',
	};
	const args = { ...valid, unexpectedField: true };
	await expect(api.monitors.create(args)).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});
it('rejects a malformed success and never replays an ambiguous write', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}))
		.mockRejectedValueOnce(new Error(key));
	await expect(
		api.monitors.create({
			url: 'https://example.org/',
			team_id: 12,
			type: 'http',
		}),
	).rejects.toThrow(/response/);
	await expect(
		api.monitors.create({
			url: 'https://example.org/',
			team_id: 12,
			type: 'http',
		}),
	).rejects.toThrow(/connection failed/);
	expect(wire).toHaveBeenCalledTimes(2);
});

describe('transient throttling', () => {
	beforeEach(() => {
		jest.useFakeTimers();
	});
	afterEach(() => {
		jest.useRealTimers();
	});
	const limited = (seconds: number) =>
		Response.json(
			{ message: 'Too many requests' },
			{ status: 429, headers: { 'Retry-After': String(seconds) } },
		);
	const input = { monitorId: 1, tags: ['test'] };
	it('retries a transient 429 with the original method and JSON body', async () => {
		const result = { id: 1, type: 'http', team_id: 12, tags: ['test'] };
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(limited(2))
			.mockResolvedValueOnce(Response.json(result));
		const op = api.monitors.update(input);
		await jest.advanceTimersByTimeAsync(1999);
		expect(wire).toHaveBeenCalledTimes(1);
		await jest.advanceTimersByTimeAsync(1);
		await expect(op).resolves.toEqual(result);
		expect(wire).toHaveBeenCalledTimes(2);
		for (const [, init] of wire.mock.calls)
			expect(init).toMatchObject({
				method: 'PUT',
				body: JSON.stringify({ tags: input.tags }),
			});
	});
	it.each([
		[1, 4],
		[16, 2],
	])('bounds retries with a %i second wait', async (seconds, count) => {
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => limited(seconds));
		const check = expect(api.monitors.update(input)).rejects.toMatchObject({
			status: 429,
			retryAfter: seconds * 1000,
		});
		await jest.advanceTimersByTimeAsync(31000);
		await check;
		expect(wire).toHaveBeenCalledTimes(count);
	});
});
