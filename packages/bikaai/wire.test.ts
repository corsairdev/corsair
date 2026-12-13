import { createCorsair } from 'corsair/core';
import { bikaai } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [bikaai({ key })] }).bikaai.api;
const openApi = createCorsair({
	plugins: [bikaai({ permissions: { mode: 'open' }, key })],
}).bikaai.api;

it('spaces.list sends the documented GET request', async () => {
	const fixture = {
		success: true,
		code: 200,
		data: [{ id: 'spcOperations', name: 'Operations' }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.spaces.list({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://bika.ai/api/openapi/bika/v1/spaces',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('spaces.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.spaces.list({})).rejects.toThrow(/response/);
});

it('spaces.get sends the documented GET request', async () => {
	const fixture = {
		success: true,
		code: 200,
		data: {
			id: 'spcOperations',
			name: 'Operations',
			logo: { type: 'COLOR', color: '#abcdef' },
			settings: { watermark: true },
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.spaces.get({ spaceId: 'spcOperations' })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://bika.ai/api/openapi/bika/v1/spaces/spcOperations',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('spaces.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.spaces.get({ spaceId: 'spcOperations' })).rejects.toThrow(
		/response/,
	);
});

it('teams.list sends the documented GET request', async () => {
	const fixture = {
		success: true,
		code: 200,
		data: {
			teams: [{ id: 'directoryId', name: 'Operations' }],
			pageNo: 1,
			pageSize: 10,
			total: 1,
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.teams.list({ spaceId: 'spcOperations', pageNo: 1, pageSize: 10 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://bika.ai/api/openapi/bika/v1/spaces/spcOperations/teams',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		pageNo: '1',
		pageSize: '10',
	});
	expect(init?.body).toBeUndefined();
});
it('teams.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.teams.list({ spaceId: 'spcOperations', pageNo: 1, pageSize: 10 }),
	).rejects.toThrow(/response/);
});

it('roles.list sends the documented GET request', async () => {
	const fixture = {
		success: true,
		code: 200,
		data: {
			roles: [
				{
					id: 'directoryId',
					name: 'Operations',
					permissions: ['member', 'resource'],
				},
			],
			pageNo: 1,
			pageSize: 10,
			total: 1,
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.roles.list({ spaceId: 'spcOperations', pageNo: 1, pageSize: 10 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://bika.ai/api/openapi/bika/v1/spaces/spcOperations/roles',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		pageNo: '1',
		pageSize: '10',
	});
	expect(init?.body).toBeUndefined();
});
it('roles.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.roles.list({ spaceId: 'spcOperations', pageNo: 1, pageSize: 10 }),
	).rejects.toThrow(/response/);
});

it('records.list sends the documented GET request', async () => {
	const fixture = {
		success: true,
		code: 200,
		data: {
			hasMore: false,
			records: [
				{
					id: 'recExample',
					fields: { Stage: 'Review' },
					createdAt: '2026-01-01T00:00:00Z',
				},
			],
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.records.list({
			spaceId: 'spcOperations',
			databaseId: 'datIntake',
			pageSize: 20,
			filter: 'Stage=="Review"',
			offset: 'opaque+/=',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://bika.ai/api/openapi/bika/v2/spaces/spcOperations/resources/databases/datIntake/records',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		pageSize: '20',
		filter: 'Stage=="Review"',
		offset: 'opaque+/=',
	});
	expect(init?.body).toBeUndefined();
});
it('records.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.records.list({
			spaceId: 'spcOperations',
			databaseId: 'datIntake',
			pageSize: 20,
			filter: 'Stage=="Review"',
			offset: 'opaque+/=',
		}),
	).rejects.toThrow(/response/);
});

it('records.get sends the documented GET request', async () => {
	const fixture = {
		success: true,
		code: 200,
		data: {
			id: 'recExample',
			fields: { Stage: 'Review' },
			createdAt: '2026-01-01T00:00:00Z',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.records.get({
			spaceId: 'spcOperations',
			databaseId: 'datIntake',
			recordId: 'recExample',
			fieldKey: 'name',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://bika.ai/api/openapi/bika/v2/spaces/spcOperations/resources/databases/datIntake/records/recExample',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({ fieldKey: 'name' });
	expect(init?.body).toBeUndefined();
});
it('records.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.records.get({
			spaceId: 'spcOperations',
			databaseId: 'datIntake',
			recordId: 'recExample',
			fieldKey: 'name',
		}),
	).rejects.toThrow(/response/);
});

it('records.create sends the documented POST request', async () => {
	const fixture = {
		success: true,
		code: 200,
		data: {
			records: [
				{
					id: 'recExample',
					fields: { Stage: 'Review' },
					createdAt: '2026-01-01T00:00:00Z',
				},
			],
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await openApi.records.create({
			spaceId: 'spcOperations',
			databaseId: 'datIntake',
			fieldKey: 'name',
			records: [{ fields: { Stage: 'Review' } }],
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://bika.ai/api/openapi/bika/v2/spaces/spcOperations/resources/databases/datIntake/records',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({
		fieldKey: 'name',
		records: [{ fields: { Stage: 'Review' } }],
	});
});
it('records.create rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		openApi.records.create({
			spaceId: 'spcOperations',
			databaseId: 'datIntake',
			fieldKey: 'name',
			records: [{ fields: { Stage: 'Review' } }],
		}),
	).rejects.toThrow(/response/);
});

it.each(['', 'teamOps'])(
	'sends the parent team selector %j unchanged',
	async (parentTeamId) => {
		const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			Response.json({
				success: true,
				code: 200,
				data: { teams: [], pageNo: 1, pageSize: 10, total: 0 },
			}),
		);
		await api.teams.list({ spaceId: 'spcOperations', parentTeamId });
		expect(
			new URL(String(wire.mock.calls[0]![0])).searchParams.get('parentTeamId'),
		).toBe(parentTeamId);
	},
);
