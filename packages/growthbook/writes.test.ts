import { createCorsair } from 'corsair/core';
import { growthbookEndpointMeta } from './endpoints';
import { growthbook } from './index';

const key = 'fixture-key';
const api = createCorsair({
	plugins: [growthbook({ key, permissions: { mode: 'open' } })],
}).growthbook.api;

it('projects.create sends the validated POST and enforces the write risk level', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			project: {
				id: 'prj_1',
				name: 'Trial',
				dateCreated: '2026-02-01',
				dateUpdated: '2026-02-02',
			},
		}),
	);
	expect(await api.projects.create({ name: 'Trial' })).toEqual({
		project: {
			id: 'prj_1',
			name: 'Trial',
			dateCreated: '2026-02-01',
			dateUpdated: '2026-02-02',
		},
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.growthbook.io/api/v1/projects');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({ name: 'Trial' });
	expect(growthbookEndpointMeta['projects.create'].riskLevel).toBe('write');
});

it('projects.update sends the validated PUT and enforces the write risk level', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			project: {
				id: 'prj_1',
				name: 'Trial',
				dateCreated: '2026-02-01',
				dateUpdated: '2026-02-02',
			},
		}),
	);
	expect(await api.projects.update({ id: 'prj_1', name: 'Trial' })).toEqual({
		project: {
			id: 'prj_1',
			name: 'Trial',
			dateCreated: '2026-02-01',
			dateUpdated: '2026-02-02',
		},
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.growthbook.io/api/v1/projects/prj_1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({ name: 'Trial' });
	expect(growthbookEndpointMeta['projects.update'].riskLevel).toBe('write');
});

it('projects.delete sends the validated DELETE and enforces the destructive risk level', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ deletedId: 'prj_1' }));
	expect(await api.projects.delete({ id: 'prj_1' })).toEqual({
		deletedId: 'prj_1',
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.growthbook.io/api/v1/projects/prj_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(init?.body).toBeUndefined();
	expect(growthbookEndpointMeta['projects.delete'].riskLevel).toBe(
		'destructive',
	);
});

it('features.create sends the validated POST and enforces the destructive risk level', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			feature: {
				id: 'trial',
				project: 'prj_1',
				valueType: 'boolean',
				archived: false,
				tags: [],
				environments: {},
				revision: { version: 1, date: '2026-02-01' },
				dateCreated: '2026-02-01',
				dateUpdated: '2026-02-02',
			},
		}),
	);
	expect(
		await api.features.create({
			id: 'trial',
			project: 'prj_1',
			valueType: 'boolean',
			defaultValue: 'false',
		}),
	).toEqual({
		feature: {
			id: 'trial',
			project: 'prj_1',
			valueType: 'boolean',
			archived: false,
			tags: [],
			environments: {},
			revision: { version: 1, date: '2026-02-01' },
			dateCreated: '2026-02-01',
			dateUpdated: '2026-02-02',
		},
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.growthbook.io/api/v2/features');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		id: 'trial',
		project: 'prj_1',
		valueType: 'boolean',
		defaultValue: 'false',
	});
	expect(growthbookEndpointMeta['features.create'].riskLevel).toBe(
		'destructive',
	);
});

it('features.update sends the validated POST and enforces the destructive risk level', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			feature: {
				id: 'trial',
				project: 'prj_1',
				valueType: 'boolean',
				archived: false,
				tags: [],
				environments: {},
				revision: { version: 1, date: '2026-02-01' },
				dateCreated: '2026-02-01',
				dateUpdated: '2026-02-02',
			},
		}),
	);
	expect(
		await api.features.update({ id: 'trial', defaultValue: 'false' }),
	).toEqual({
		feature: {
			id: 'trial',
			project: 'prj_1',
			valueType: 'boolean',
			archived: false,
			tags: [],
			environments: {},
			revision: { version: 1, date: '2026-02-01' },
			dateCreated: '2026-02-01',
			dateUpdated: '2026-02-02',
		},
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.growthbook.io/api/v2/features/trial',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({ defaultValue: 'false' });
	expect(growthbookEndpointMeta['features.update'].riskLevel).toBe(
		'destructive',
	);
});

it('features.delete sends the validated DELETE and enforces the destructive risk level', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ deletedId: 'trial' }));
	expect(await api.features.delete({ id: 'trial' })).toEqual({
		deletedId: 'trial',
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.growthbook.io/api/v2/features/trial',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(init?.body).toBeUndefined();
	expect(growthbookEndpointMeta['features.delete'].riskLevel).toBe(
		'destructive',
	);
});

it('blocks writes before transport in readonly mode', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const readonly = createCorsair({
		plugins: [growthbook({ key, permissions: { mode: 'readonly' } })],
	}).growthbook.api;
	await expect(readonly.projects.create({ name: 'Trial' })).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
});
it('rejects unexpected write fields before transport', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const valid: Parameters<typeof api.projects.create>[0] = { name: 'Trial' };
	const args = { ...valid, unexpectedField: true };
	await expect(api.projects.create(args)).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});
it('rejects a malformed success and never replays an ambiguous write', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}))
		.mockRejectedValueOnce(new Error(key));
	await expect(api.projects.create({ name: 'Trial' })).rejects.toThrow(
		/response/,
	);
	await expect(api.projects.create({ name: 'Trial' })).rejects.toThrow(
		/connection failed/,
	);
	expect(wire).toHaveBeenCalledTimes(2);
});

it('reports held changes without claiming deletion or resubmitting', async () => {
	const held = {
		confirmation: {
			id: 'conf_1',
			status: 'pending',
			url: 'https://app.growthbook.io/confirmations/conf_1',
		},
		message: 'Needs approval',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(held, { status: 202 }));
	expect(await api.features.delete({ id: 'flag|trial' })).toEqual(held);
	expect(String(wire.mock.calls[0]?.[0])).toContain('/features/flag%7Ctrial');
	expect(wire).toHaveBeenCalledTimes(1);
});
