import { createCorsair } from 'corsair/core';
import { redirectpizzaEndpointMeta } from './endpoints';
import { redirectpizza } from './index';

const key = 'mock +/?&';
const api = createCorsair({
	plugins: [redirectpizza({ key, permissions: { mode: 'open' } })],
}).redirectpizza.api;
it('redirects.list sends GET with read permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: [], meta: { total: 0 } }));
	expect(await api.redirects.list({ page: 1, per_page: 10 })).toEqual({
		data: [],
		meta: { total: 0 },
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://redirect.pizza/api/v1/redirects?page=1&per_page=10',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(redirectpizzaEndpointMeta['redirects.list'].riskLevel).toBe('read');
});
it('redirects.list rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.redirects.list({ page: 1, per_page: 10 })).rejects.toThrow(
		/response/,
	);
});
it('redirects.create sends POST with destructive permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: {
				id: 42,
				destination: 'https://example.org',
				redirect_type: 'permanent',
			},
		}),
	);
	expect(
		await api.redirects.create({
			sources: ['old.example.org'],
			destination: 'https://example.org',
			redirect_type: 'permanent',
		}),
	).toEqual({
		data: {
			id: 42,
			destination: 'https://example.org',
			redirect_type: 'permanent',
		},
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://redirect.pizza/api/v1/redirects');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		sources: ['old.example.org'],
		destination: 'https://example.org',
		redirect_type: 'permanent',
	});
	expect(redirectpizzaEndpointMeta['redirects.create'].riskLevel).toBe(
		'destructive',
	);
});
it('redirects.create rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.redirects.create({
			sources: ['old.example.org'],
			destination: 'https://example.org',
			redirect_type: 'permanent',
		}),
	).rejects.toThrow(/response/);
});
it('redirects.importRows sends POST with destructive permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ data: { id: 42, status: 'pending' } }),
		);
	expect(
		await api.redirects.importRows({
			rows: [
				{
					source: 'old.example.org',
					destination: 'https://example.org',
					redirect_type: 'permanent',
				},
			],
		}),
	).toEqual({ data: { id: 42, status: 'pending' } });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://redirect.pizza/api/v1/redirects/import');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		rows: [
			{
				source: 'old.example.org',
				destination: 'https://example.org',
				redirect_type: 'permanent',
			},
		],
	});
	expect(redirectpizzaEndpointMeta['redirects.importRows'].riskLevel).toBe(
		'destructive',
	);
});
it('redirects.importRows rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.redirects.importRows({
			rows: [
				{
					source: 'old.example.org',
					destination: 'https://example.org',
					redirect_type: 'permanent',
				},
			],
		}),
	).rejects.toThrow(/response/);
});
it('redirects.getImport sends GET with read permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: { id: 42, total_rows: 1 } }));
	expect(await api.redirects.getImport({ id: 42 })).toEqual({
		data: { id: 42, total_rows: 1 },
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://redirect.pizza/api/v1/redirects/imports/42',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(redirectpizzaEndpointMeta['redirects.getImport'].riskLevel).toBe(
		'read',
	);
});
it('redirects.getImport rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.redirects.getImport({ id: 42 })).rejects.toThrow(/response/);
});
it('redirects.get sends GET with read permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: { id: 42, sources: [{ id: 15, url: 'old.example.org' }] },
		}),
	);
	expect(await api.redirects.get({ id: 42 })).toEqual({
		data: { id: 42, sources: [{ id: 15, url: 'old.example.org' }] },
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://redirect.pizza/api/v1/redirects/42');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(redirectpizzaEndpointMeta['redirects.get'].riskLevel).toBe('read');
});
it('redirects.get rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.redirects.get({ id: 42 })).rejects.toThrow(/response/);
});
it('redirects.update sends PUT with destructive permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: { id: 42 } }));
	expect(
		await api.redirects.update({
			id: 42,
			sources: ['old.example.org'],
			destination: 'https://example.org',
			redirect_type: 'permanent',
		}),
	).toEqual({ data: { id: 42 } });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://redirect.pizza/api/v1/redirects/42');
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		sources: ['old.example.org'],
		destination: 'https://example.org',
		redirect_type: 'permanent',
	});
	expect(redirectpizzaEndpointMeta['redirects.update'].riskLevel).toBe(
		'destructive',
	);
});
it('redirects.update rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.redirects.update({
			id: 42,
			sources: ['old.example.org'],
			destination: 'https://example.org',
			redirect_type: 'permanent',
		}),
	).rejects.toThrow(/response/);
});
it('redirects.delete sends DELETE with destructive permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await api.redirects.delete({ id: 42 })).toEqual({ status: 204 });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://redirect.pizza/api/v1/redirects/42');
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(redirectpizzaEndpointMeta['redirects.delete'].riskLevel).toBe(
		'destructive',
	);
});
it('redirects.delete rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.redirects.delete({ id: 42 })).rejects.toThrow(/response/);
});
it('redirects.pause sends POST with write permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await api.redirects.pause({ id: 42 })).toEqual({ status: 204 });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://redirect.pizza/api/v1/redirects/42/pause',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(redirectpizzaEndpointMeta['redirects.pause'].riskLevel).toBe('write');
});
it('redirects.pause rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.redirects.pause({ id: 42 })).rejects.toThrow(/response/);
});
it('redirects.resume sends POST with write permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await api.redirects.resume({ id: 42 })).toEqual({ status: 204 });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://redirect.pizza/api/v1/redirects/42/resume',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(redirectpizzaEndpointMeta['redirects.resume'].riskLevel).toBe('write');
});
it('redirects.resume rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.redirects.resume({ id: 42 })).rejects.toThrow(/response/);
});
it('redirects.pauseSource sends POST with write permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(
		await api.redirects.pauseSource({ redirect_id: 42, source_id: 15 }),
	).toEqual({ status: 204 });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://redirect.pizza/api/v1/redirects/42/sources/15/pause',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(redirectpizzaEndpointMeta['redirects.pauseSource'].riskLevel).toBe(
		'write',
	);
});
it('redirects.pauseSource rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.redirects.pauseSource({ redirect_id: 42, source_id: 15 }),
	).rejects.toThrow(/response/);
});
it('redirects.resumeSource sends POST with write permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(
		await api.redirects.resumeSource({ redirect_id: 42, source_id: 15 }),
	).toEqual({ status: 204 });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://redirect.pizza/api/v1/redirects/42/sources/15/resume',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(redirectpizzaEndpointMeta['redirects.resumeSource'].riskLevel).toBe(
		'write',
	);
});
it('redirects.resumeSource rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.redirects.resumeSource({ redirect_id: 42, source_id: 15 }),
	).rejects.toThrow(/response/);
});
it('emailForwards.list sends GET with read permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: [] }));
	expect(await api.emailForwards.list({ page: 2 })).toEqual({ data: [] });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://redirect.pizza/api/v1/email-forwards?page=2',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(redirectpizzaEndpointMeta['emailForwards.list'].riskLevel).toBe(
		'read',
	);
});
it('emailForwards.list rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.emailForwards.list({ page: 2 })).rejects.toThrow(/response/);
});
it('emailForwards.create sends POST with destructive permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ data: { id: 42, alias: 'orders' } }),
		);
	expect(
		await api.emailForwards.create({
			alias: 'orders',
			domain: 'example.org',
			destination: 'team@example.org',
		}),
	).toEqual({ data: { id: 42, alias: 'orders' } });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://redirect.pizza/api/v1/email-forwards');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		alias: 'orders',
		domain: 'example.org',
		destination: 'team@example.org',
	});
	expect(redirectpizzaEndpointMeta['emailForwards.create'].riskLevel).toBe(
		'destructive',
	);
});
it('emailForwards.create rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.emailForwards.create({
			alias: 'orders',
			domain: 'example.org',
			destination: 'team@example.org',
		}),
	).rejects.toThrow(/response/);
});
it('emailForwards.get sends GET with read permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: { id: 42 } }));
	expect(await api.emailForwards.get({ id: 42 })).toEqual({ data: { id: 42 } });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://redirect.pizza/api/v1/email-forwards/42',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(redirectpizzaEndpointMeta['emailForwards.get'].riskLevel).toBe('read');
});
it('emailForwards.get rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.emailForwards.get({ id: 42 })).rejects.toThrow(/response/);
});
it('emailForwards.update sends PUT with destructive permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: { id: 42 } }));
	expect(
		await api.emailForwards.update({ id: 42, destination: 'team@example.org' }),
	).toEqual({ data: { id: 42 } });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://redirect.pizza/api/v1/email-forwards/42',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		destination: 'team@example.org',
	});
	expect(redirectpizzaEndpointMeta['emailForwards.update'].riskLevel).toBe(
		'destructive',
	);
});
it('emailForwards.update rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.emailForwards.update({ id: 42, destination: 'team@example.org' }),
	).rejects.toThrow(/response/);
});
it('emailForwards.delete sends DELETE with destructive permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await api.emailForwards.delete({ id: 42 })).toEqual({ status: 204 });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://redirect.pizza/api/v1/email-forwards/42',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(redirectpizzaEndpointMeta['emailForwards.delete'].riskLevel).toBe(
		'destructive',
	);
});
it('emailForwards.delete rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.emailForwards.delete({ id: 42 })).rejects.toThrow(
		/response/,
	);
});
it('emailForwards.logs sends GET with read permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ data: [], meta: { next_cursor: null } }),
		);
	expect(
		await api.emailForwards.logs({ cursor: 'sample', per_page: 10 }),
	).toEqual({ data: [], meta: { next_cursor: null } });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://redirect.pizza/api/v1/email-forwards/logs?cursor=sample&per_page=10',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(redirectpizzaEndpointMeta['emailForwards.logs'].riskLevel).toBe(
		'read',
	);
});
it('emailForwards.logs rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.emailForwards.logs({ cursor: 'sample', per_page: 10 }),
	).rejects.toThrow(/response/);
});
it('analytics.hits sends GET with read permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: { count: 12 } }));
	expect(
		await api.analytics.hits({ start: '2026-01-01', end: '2026-02-01' }),
	).toEqual({ data: { count: 12 } });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://redirect.pizza/api/v1/analytics/hits?start=2026-01-01&end=2026-02-01',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(redirectpizzaEndpointMeta['analytics.hits'].riskLevel).toBe('read');
});
it('analytics.hits rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.analytics.hits({ start: '2026-01-01', end: '2026-02-01' }),
	).rejects.toThrow(/response/);
});
it('analytics.timeSeries sends GET with read permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ data: [{ key: '2026-01-01', count: 12 }] }),
		);
	expect(await api.analytics.timeSeries({ query: 'redirect:42' })).toEqual({
		data: [{ key: '2026-01-01', count: 12 }],
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://redirect.pizza/api/v1/analytics/time-series?query=redirect%3A42',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(redirectpizzaEndpointMeta['analytics.timeSeries'].riskLevel).toBe(
		'read',
	);
});
it('analytics.timeSeries rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.analytics.timeSeries({ query: 'redirect:42' }),
	).rejects.toThrow(/response/);
});
it('analytics.dimensions sends GET with read permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: [{ key: 'US', count: 7 }] }));
	expect(
		await api.analytics.dimensions({ dimension: 'countries', page: 1 }),
	).toEqual({ data: [{ key: 'US', count: 7 }] });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://redirect.pizza/api/v1/analytics/dimensions/countries?page=1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(redirectpizzaEndpointMeta['analytics.dimensions'].riskLevel).toBe(
		'read',
	);
});
it('analytics.dimensions rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.analytics.dimensions({ dimension: 'countries', page: 1 }),
	).rejects.toThrow(/response/);
});
it('analytics.raw sends GET with read permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: [] }));
	expect(await api.analytics.raw({ cursor: 'sample' })).toEqual({ data: [] });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://redirect.pizza/api/v1/analytics/raw?cursor=sample',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(redirectpizzaEndpointMeta['analytics.raw'].riskLevel).toBe('read');
});
it('analytics.raw rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.analytics.raw({ cursor: 'sample' })).rejects.toThrow(
		/response/,
	);
});
it('domains.list sends GET with read permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: [] }));
	expect(await api.domains.list({ query: 'example.org' })).toEqual({
		data: [],
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://redirect.pizza/api/v1/domains?query=example.org',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(redirectpizzaEndpointMeta['domains.list'].riskLevel).toBe('read');
});
it('domains.list rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.domains.list({ query: 'example.org' })).rejects.toThrow(
		/response/,
	);
});
it('domains.get sends GET with read permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ data: { id: 42, fqdn: 'example.org' } }),
		);
	expect(await api.domains.get({ id: 42 })).toEqual({
		data: { id: 42, fqdn: 'example.org' },
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://redirect.pizza/api/v1/domains/42');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(redirectpizzaEndpointMeta['domains.get'].riskLevel).toBe('read');
});
it('domains.get rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.domains.get({ id: 42 })).rejects.toThrow(/response/);
});
it('domains.update sends PATCH with destructive permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: { id: 42 } }));
	expect(
		await api.domains.update({ id: 42, hsts: { status: 'enabled' } }),
	).toEqual({ data: { id: 42 } });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://redirect.pizza/api/v1/domains/42');
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		hsts: { status: 'enabled' },
	});
	expect(redirectpizzaEndpointMeta['domains.update'].riskLevel).toBe(
		'destructive',
	);
});
it('domains.update rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.domains.update({ id: 42, hsts: { status: 'enabled' } }),
	).rejects.toThrow(/response/);
});
it('domains.delete sends DELETE with destructive permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await api.domains.delete({ id: 42 })).toEqual({ status: 204 });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://redirect.pizza/api/v1/domains/42');
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(redirectpizzaEndpointMeta['domains.delete'].riskLevel).toBe(
		'destructive',
	);
});
it('domains.delete rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.domains.delete({ id: 42 })).rejects.toThrow(/response/);
});
it('domains.checkDns sends POST with write permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: { id: 42 } }));
	expect(await api.domains.checkDns({ id: 42 })).toEqual({ data: { id: 42 } });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://redirect.pizza/api/v1/domains/42/check-dns',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(redirectpizzaEndpointMeta['domains.checkDns'].riskLevel).toBe('write');
});
it('domains.checkDns rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.domains.checkDns({ id: 42 })).rejects.toThrow(/response/);
});
it('domains.configureDns sends POST with destructive permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ successful: true }));
	expect(await api.domains.configureDns({ id: 42 })).toEqual({
		successful: true,
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://redirect.pizza/api/v1/domains/42/automatic-dns',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(redirectpizzaEndpointMeta['domains.configureDns'].riskLevel).toBe(
		'destructive',
	);
});
it('domains.configureDns rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.domains.configureDns({ id: 42 })).rejects.toThrow(
		/response/,
	);
});
it('team.get sends GET with read permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: { id: 42, name: 'Studio' } }));
	expect(await api.team.get({})).toEqual({ data: { id: 42, name: 'Studio' } });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://redirect.pizza/api/v1/team');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(redirectpizzaEndpointMeta['team.get'].riskLevel).toBe('read');
});
it('team.get rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.team.get({})).rejects.toThrow(/response/);
});
it('team.update sends PATCH with destructive permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: { id: 42 } }));
	expect(await api.team.update({ summary_frequency: 'weekly' })).toEqual({
		data: { id: 42 },
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://redirect.pizza/api/v1/team');
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		summary_frequency: 'weekly',
	});
	expect(redirectpizzaEndpointMeta['team.update'].riskLevel).toBe(
		'destructive',
	);
});
it('team.update rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.team.update({ summary_frequency: 'weekly' }),
	).rejects.toThrow(/response/);
});
it('tools.test sends GET with read permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			url: 'https://example.org',
			status_code: 200,
			status: 'ok',
		}),
	);
	expect(await api.tools.test({ url: 'https://example.org' })).toEqual({
		url: 'https://example.org',
		status_code: 200,
		status: 'ok',
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://redirect.pizza/api/v1/tester?url=https%3A%2F%2Fexample.org',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(redirectpizzaEndpointMeta['tools.test'].riskLevel).toBe('read');
});
it('tools.test rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.tools.test({ url: 'https://example.org' })).rejects.toThrow(
		/response/,
	);
});
it('tools.qr sends GET with read permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ url: 'https://example.org', image: 'image-data' }),
		);
	expect(
		await api.tools.qr({ url: 'https://example.org', format: 'json' }),
	).toEqual({ url: 'https://example.org', image: 'image-data' });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://redirect.pizza/api/v1/qr?url=https%3A%2F%2Fexample.org&format=json',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(redirectpizzaEndpointMeta['tools.qr'].riskLevel).toBe('read');
});
it('tools.qr rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.tools.qr({ url: 'https://example.org', format: 'json' }),
	).rejects.toThrow(/response/);
});
it('users.list sends GET with read permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: [] }));
	expect(await api.users.list({ page: 1 })).toEqual({ data: [] });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://redirect.pizza/api/v1/users?page=1');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(redirectpizzaEndpointMeta['users.list'].riskLevel).toBe('read');
});
it('users.list rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.users.list({ page: 1 })).rejects.toThrow(/response/);
});
it('users.invite sends POST with destructive permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: { id: 42 } }));
	expect(
		await api.users.invite({ email: 'team@example.org', role: 'member' }),
	).toEqual({ data: { id: 42 } });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://redirect.pizza/api/v1/users');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		email: 'team@example.org',
		role: 'member',
	});
	expect(redirectpizzaEndpointMeta['users.invite'].riskLevel).toBe(
		'destructive',
	);
});
it('users.invite rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.users.invite({ email: 'team@example.org', role: 'member' }),
	).rejects.toThrow(/response/);
});
it('users.update sends PATCH with destructive permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: { id: 42 } }));
	expect(
		await api.users.update({ id: 42, role: 'readonly', access_type: 'all' }),
	).toEqual({ data: { id: 42 } });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://redirect.pizza/api/v1/users/42');
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		role: 'readonly',
		access_type: 'all',
	});
	expect(redirectpizzaEndpointMeta['users.update'].riskLevel).toBe(
		'destructive',
	);
});
it('users.update rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.users.update({ id: 42, role: 'readonly', access_type: 'all' }),
	).rejects.toThrow(/response/);
});
it('users.delete sends DELETE with destructive permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await api.users.delete({ id: 42 })).toEqual({ status: 204 });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://redirect.pizza/api/v1/users/42');
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(redirectpizzaEndpointMeta['users.delete'].riskLevel).toBe(
		'destructive',
	);
});
it('users.delete rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.users.delete({ id: 42 })).rejects.toThrow(/response/);
});

it('rejects changes on readonly accounts before transport', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const client = createCorsair({
		plugins: [redirectpizza({ key, permissions: { mode: 'readonly' } })],
	});
	await expect(
		client.redirectpizza.api.redirects.create({
			sources: ['old.example.org'],
			destination: 'https://example.org',
			redirect_type: 'permanent',
		}),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
});
it('does not replay a mutation on server failure', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 503 }));
	await expect(
		api.redirects.create({
			sources: ['old.example.org'],
			destination: 'https://example.org',
			redirect_type: 'permanent',
		}),
	).rejects.toMatchObject({ status: 503 });
	expect(wire).toHaveBeenCalledTimes(1);
});
it('rejects unexpected fields before transport', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const valid: Parameters<typeof api.redirects.create>[0] = {
		sources: ['old.example.org'],
		destination: 'https://example.org',
		redirect_type: 'permanent',
	};
	const input = { ...valid, unexpected: true };
	await expect(api.redirects.create(input)).rejects.toThrow(/input/);
	expect(wire).not.toHaveBeenCalled();
});
it('validates source, date and page bounds before fetching', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.redirects.create({
			sources: [],
			redirect_type: 'temporary',
			destination: 'https://example.org',
		}),
	).rejects.toThrow(/input/);
	await expect(
		api.analytics.hits({ start: '2026-02-01', end: '2026-01-01' }),
	).rejects.toThrow(/input/);
	await expect(api.domains.list({ per_page: 101 })).rejects.toThrow(/input/);
	expect(wire).not.toHaveBeenCalled();
});
it('retains the exact digits of a large hit ID', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response('{"data":[{"id":7530912458910376001}]}'),
		);
	expect((await api.analytics.raw({})).data[0]?.id).toBe('7530912458910376001');
});
it('accepts numeric pagination links and nullable tester results', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ data: [], meta: { links: [{ page: 1, url: null }] } }),
		)
		.mockResolvedValueOnce(
			Response.json({
				url: 'https://example.org',
				status_code: null,
				next_test_url: null,
				redirect: null,
				probe: null,
				duration: null,
				error: 'timeout',
			}),
		);
	expect((await api.redirects.list({})).meta?.links?.[0]?.page).toBe(1);
	expect(
		(await api.tools.test({ url: 'https://example.org' })).status_code,
	).toBeNull();
});

it('rejects an escaped quota error without retrying or exposing the body', async () => {
	const body = String.raw`{"error":{"message":"\u004donthly \u0071uota exceeded private-account"}}`;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(body, { status: 429, headers: { 'Retry-After': '0' } }),
		);
	const result = api.redirects.list({});
	await expect(result).rejects.toMatchObject({ status: 429, retryAfter: 0 });
	await expect(result).rejects.not.toThrow(/private-account/);
	expect(wire).toHaveBeenCalledTimes(1);
});

it.each([null, 'https://target.example.org'])(
	'keeps custom tester response headers with redirect %s',
	async (redirect) => {
		const url = 'https://example.org';
		const response = {
			url,
			redirect,
			status_code: 301,
			headers: {
				'Cache-Control': 'no-store',
				'X-Route': 'demo',
				Location: 'https://target.example.org',
			},
		};
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(response));
		await expect(api.tools.test({ url })).resolves.toEqual(response);
	},
);
