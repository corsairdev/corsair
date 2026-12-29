import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { appwriteEndpointMeta } from './endpoints';
import { appwrite } from './index';

const key = 'fixture-key';
const api = createCorsair({
	plugins: [
		appwrite({
			region: 'fra',
			projectId: 'demo',
			key,
			permissions: { mode: 'open' },
		}),
	],
}).appwrite.api;

it('databases.list sends GET and enforces the read risk level', async () => {
	const fixture = {
		total: 1,
		databases: [
			{ $id: 'item_1', name: 'Sample', enabled: true, status: 'active' },
		],
	};
	const args: Parameters<typeof api.databases.list>[0] = {
		queries: ['{"method":"limit","values":[10]}'],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.databases.list(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb?queries%5B0%5D=%7B%22method%22%3A%22limit%22%2C%22values%22%3A%5B10%5D%7D',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['databases.list'].riskLevel).toBe('read');
});
it('databases.list rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.databases.list({ queries: ['{"method":"limit","values":[10]}'] }),
	).rejects.toThrow(/response/);
});

it('databases.create sends POST and enforces the write risk level', async () => {
	const fixture = {
		$id: 'item_1',
		name: 'Sample',
		enabled: true,
		status: 'active',
	};
	const args: Parameters<typeof api.databases.create>[0] = {
		body: { databaseId: 'main', name: 'Sample' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 201 }));
	expect(await api.databases.create(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://fra.cloud.appwrite.io/v1/tablesdb');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['databases.create'].riskLevel).toBe('write');
});
it('databases.create rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.databases.create({ body: { databaseId: 'main', name: 'Sample' } }),
	).rejects.toThrow(/response/);
});

it('functions.list sends GET and enforces the read risk level', async () => {
	const fixture = {
		total: 1,
		functions: [{ $id: 'item_1', name: 'Sample', enabled: true }],
	};
	const args: Parameters<typeof api.functions.list>[0] = {
		queries: ['{"method":"limit","values":[10]}'],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.functions.list(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/functions?queries%5B0%5D=%7B%22method%22%3A%22limit%22%2C%22values%22%3A%5B10%5D%7D',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['functions.list'].riskLevel).toBe('read');
});
it('functions.list rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.functions.list({ queries: ['{"method":"limit","values":[10]}'] }),
	).rejects.toThrow(/response/);
});

it('functions.create sends POST and enforces the destructive risk level', async () => {
	const fixture = { $id: 'item_1', name: 'Sample', enabled: true };
	const args: Parameters<typeof api.functions.create>[0] = {
		body: { functionId: 'worker', name: 'Sample', runtime: 'node-22' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 201 }));
	expect(await api.functions.create(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://fra.cloud.appwrite.io/v1/functions');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['functions.create'].riskLevel).toBe(
		'destructive',
	);
});
it('functions.create rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.functions.create({
			body: { functionId: 'worker', name: 'Sample', runtime: 'node-22' },
		}),
	).rejects.toThrow(/response/);
});

it('functions.listRuntimes sends GET and enforces the read risk level', async () => {
	const fixture = { total: 1, runtimes: [{ $id: 'item_1', name: 'Sample' }] };
	const args: Parameters<typeof api.functions.listRuntimes>[0] = {};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.functions.listRuntimes(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/functions/runtimes',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['functions.listRuntimes'].riskLevel).toBe('read');
});
it('functions.listRuntimes rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.functions.listRuntimes({})).rejects.toThrow(/response/);
});

it('functions.get sends GET and enforces the read risk level', async () => {
	const fixture = { $id: 'item_1', name: 'Sample', enabled: true };
	const args: Parameters<typeof api.functions.get>[0] = {
		functionId: 'worker',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.functions.get(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/functions/worker',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['functions.get'].riskLevel).toBe('read');
});
it('functions.get rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.functions.get({ functionId: 'worker' })).rejects.toThrow(
		/response/,
	);
});

it('functions.update sends PUT and enforces the destructive risk level', async () => {
	const fixture = { $id: 'item_1', name: 'Sample', enabled: true };
	const args: Parameters<typeof api.functions.update>[0] = {
		functionId: 'worker',
		body: { name: 'Sample' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.functions.update(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/functions/worker',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['functions.update'].riskLevel).toBe(
		'destructive',
	);
});
it('functions.update rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.functions.update({ functionId: 'worker', body: { name: 'Sample' } }),
	).rejects.toThrow(/response/);
});

it('functions.delete sends DELETE and enforces the destructive risk level', async () => {
	const fixture = { status: 204 };
	const args: Parameters<typeof api.functions.delete>[0] = {
		functionId: 'worker',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await api.functions.delete(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/functions/worker',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['functions.delete'].riskLevel).toBe(
		'destructive',
	);
});
it('functions.delete rejects an unexpected acknowledgement', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 202 }));
	await expect(api.functions.delete({ functionId: 'worker' })).rejects.toThrow(
		/response/,
	);
});

it('functions.updateFunctionDeployment sends PATCH and enforces the destructive risk level', async () => {
	const fixture = { $id: 'item_1', name: 'Sample', enabled: true };
	const args: Parameters<typeof api.functions.updateFunctionDeployment>[0] = {
		functionId: 'worker',
		body: { deploymentId: 'build_1' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.functions.updateFunctionDeployment(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/functions/worker/deployment',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(
		appwriteEndpointMeta['functions.updateFunctionDeployment'].riskLevel,
	).toBe('destructive');
});
it('functions.updateFunctionDeployment rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.functions.updateFunctionDeployment({
			functionId: 'worker',
			body: { deploymentId: 'build_1' },
		}),
	).rejects.toThrow(/response/);
});

it('functions.listDeployments sends GET and enforces the read risk level', async () => {
	const fixture = {
		total: 1,
		deployments: [{ $id: 'item_1', status: 'active' }],
	};
	const args: Parameters<typeof api.functions.listDeployments>[0] = {
		functionId: 'worker',
		queries: ['{"method":"limit","values":[10]}'],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.functions.listDeployments(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/functions/worker/deployments?queries%5B0%5D=%7B%22method%22%3A%22limit%22%2C%22values%22%3A%5B10%5D%7D',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['functions.listDeployments'].riskLevel).toBe(
		'read',
	);
});
it('functions.listDeployments rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.functions.listDeployments({
			functionId: 'worker',
			queries: ['{"method":"limit","values":[10]}'],
		}),
	).rejects.toThrow(/response/);
});

it('functions.getDeployment sends GET and enforces the read risk level', async () => {
	const fixture = { $id: 'item_1', status: 'active' };
	const args: Parameters<typeof api.functions.getDeployment>[0] = {
		functionId: 'worker',
		deploymentId: 'build_1',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.functions.getDeployment(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/functions/worker/deployments/build_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['functions.getDeployment'].riskLevel).toBe(
		'read',
	);
});
it('functions.getDeployment rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.functions.getDeployment({
			functionId: 'worker',
			deploymentId: 'build_1',
		}),
	).rejects.toThrow(/response/);
});

it('functions.deleteDeployment sends DELETE and enforces the destructive risk level', async () => {
	const fixture = { status: 204 };
	const args: Parameters<typeof api.functions.deleteDeployment>[0] = {
		functionId: 'worker',
		deploymentId: 'build_1',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await api.functions.deleteDeployment(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/functions/worker/deployments/build_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['functions.deleteDeployment'].riskLevel).toBe(
		'destructive',
	);
});
it('functions.deleteDeployment rejects an unexpected acknowledgement', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 202 }));
	await expect(
		api.functions.deleteDeployment({
			functionId: 'worker',
			deploymentId: 'build_1',
		}),
	).rejects.toThrow(/response/);
});

it('executions.list sends GET and enforces the read risk level', async () => {
	const fixture = {
		total: 1,
		executions: [{ $id: 'item_1', status: 'active' }],
	};
	const args: Parameters<typeof api.executions.list>[0] = {
		functionId: 'worker',
		queries: ['{"method":"limit","values":[10]}'],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.executions.list(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/functions/worker/executions?queries%5B0%5D=%7B%22method%22%3A%22limit%22%2C%22values%22%3A%5B10%5D%7D',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['executions.list'].riskLevel).toBe('read');
});
it('executions.list rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.executions.list({
			functionId: 'worker',
			queries: ['{"method":"limit","values":[10]}'],
		}),
	).rejects.toThrow(/response/);
});

it('executions.create sends POST and enforces the destructive risk level', async () => {
	const fixture = { $id: 'item_1', status: 'active' };
	const args: Parameters<typeof api.executions.create>[0] = {
		functionId: 'worker',
		body: { async: true },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 201 }));
	expect(await api.executions.create(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/functions/worker/executions',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['executions.create'].riskLevel).toBe(
		'destructive',
	);
});
it('executions.create rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.executions.create({ functionId: 'worker', body: { async: true } }),
	).rejects.toThrow(/response/);
});

it('executions.get sends GET and enforces the read risk level', async () => {
	const fixture = { $id: 'item_1', status: 'active' };
	const args: Parameters<typeof api.executions.get>[0] = {
		functionId: 'worker',
		executionId: 'item_1',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.executions.get(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/functions/worker/executions/item_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['executions.get'].riskLevel).toBe('read');
});
it('executions.get rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.executions.get({ functionId: 'worker', executionId: 'item_1' }),
	).rejects.toThrow(/response/);
});

it('executions.delete sends DELETE and enforces the destructive risk level', async () => {
	const fixture = { status: 204 };
	const args: Parameters<typeof api.executions.delete>[0] = {
		functionId: 'worker',
		executionId: 'item_1',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await api.executions.delete(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/functions/worker/executions/item_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['executions.delete'].riskLevel).toBe(
		'destructive',
	);
});
it('executions.delete rejects an unexpected acknowledgement', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 202 }));
	await expect(
		api.executions.delete({ functionId: 'worker', executionId: 'item_1' }),
	).rejects.toThrow(/response/);
});

it('buckets.list sends GET and enforces the read risk level', async () => {
	const fixture = {
		total: 1,
		buckets: [{ $id: 'item_1', name: 'Sample', enabled: true }],
	};
	const args: Parameters<typeof api.buckets.list>[0] = {
		queries: ['{"method":"limit","values":[10]}'],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.buckets.list(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/storage/buckets?queries%5B0%5D=%7B%22method%22%3A%22limit%22%2C%22values%22%3A%5B10%5D%7D',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['buckets.list'].riskLevel).toBe('read');
});
it('buckets.list rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.buckets.list({ queries: ['{"method":"limit","values":[10]}'] }),
	).rejects.toThrow(/response/);
});

it('buckets.create sends POST and enforces the destructive risk level', async () => {
	const fixture = { $id: 'item_1', name: 'Sample', enabled: true };
	const args: Parameters<typeof api.buckets.create>[0] = {
		body: { bucketId: 'assets', name: 'Sample' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 201 }));
	expect(await api.buckets.create(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/storage/buckets',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['buckets.create'].riskLevel).toBe('destructive');
});
it('buckets.create rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.buckets.create({ body: { bucketId: 'assets', name: 'Sample' } }),
	).rejects.toThrow(/response/);
});

it('buckets.get sends GET and enforces the read risk level', async () => {
	const fixture = { $id: 'item_1', name: 'Sample', enabled: true };
	const args: Parameters<typeof api.buckets.get>[0] = { bucketId: 'assets' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.buckets.get(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/storage/buckets/assets',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['buckets.get'].riskLevel).toBe('read');
});
it('buckets.get rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.buckets.get({ bucketId: 'assets' })).rejects.toThrow(
		/response/,
	);
});

it('buckets.update sends PUT and enforces the destructive risk level', async () => {
	const fixture = { $id: 'item_1', name: 'Sample', enabled: true };
	const args: Parameters<typeof api.buckets.update>[0] = {
		bucketId: 'assets',
		body: { name: 'Sample' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.buckets.update(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/storage/buckets/assets',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['buckets.update'].riskLevel).toBe('destructive');
});
it('buckets.update rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.buckets.update({ bucketId: 'assets', body: { name: 'Sample' } }),
	).rejects.toThrow(/response/);
});

it('buckets.delete sends DELETE and enforces the destructive risk level', async () => {
	const fixture = { status: 204 };
	const args: Parameters<typeof api.buckets.delete>[0] = { bucketId: 'assets' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await api.buckets.delete(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/storage/buckets/assets',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['buckets.delete'].riskLevel).toBe('destructive');
});
it('buckets.delete rejects an unexpected acknowledgement', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 202 }));
	await expect(api.buckets.delete({ bucketId: 'assets' })).rejects.toThrow(
		/response/,
	);
});

it('files.list sends GET and enforces the read risk level', async () => {
	const fixture = { total: 1, files: [{ $id: 'item_1', name: 'Sample' }] };
	const args: Parameters<typeof api.files.list>[0] = {
		bucketId: 'assets',
		queries: ['{"method":"limit","values":[10]}'],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.files.list(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/storage/buckets/assets/files?queries%5B0%5D=%7B%22method%22%3A%22limit%22%2C%22values%22%3A%5B10%5D%7D',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['files.list'].riskLevel).toBe('read');
});
it('files.list rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.files.list({
			bucketId: 'assets',
			queries: ['{"method":"limit","values":[10]}'],
		}),
	).rejects.toThrow(/response/);
});

it('files.get sends GET and enforces the read risk level', async () => {
	const fixture = { $id: 'item_1', name: 'Sample' };
	const args: Parameters<typeof api.files.get>[0] = {
		bucketId: 'assets',
		fileId: 'item_1',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.files.get(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/storage/buckets/assets/files/item_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['files.get'].riskLevel).toBe('read');
});
it('files.get rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.files.get({ bucketId: 'assets', fileId: 'item_1' }),
	).rejects.toThrow(/response/);
});

it('files.update sends PUT and enforces the destructive risk level', async () => {
	const fixture = { $id: 'item_1', name: 'Sample' };
	const args: Parameters<typeof api.files.update>[0] = {
		bucketId: 'assets',
		fileId: 'item_1',
		body: { name: 'logo.png' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.files.update(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/storage/buckets/assets/files/item_1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['files.update'].riskLevel).toBe('destructive');
});
it('files.update rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.files.update({
			bucketId: 'assets',
			fileId: 'item_1',
			body: { name: 'logo.png' },
		}),
	).rejects.toThrow(/response/);
});

it('files.delete sends DELETE and enforces the destructive risk level', async () => {
	const fixture = { status: 204 };
	const args: Parameters<typeof api.files.delete>[0] = {
		bucketId: 'assets',
		fileId: 'item_1',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await api.files.delete(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/storage/buckets/assets/files/item_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['files.delete'].riskLevel).toBe('destructive');
});
it('files.delete rejects an unexpected acknowledgement', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 202 }));
	await expect(
		api.files.delete({ bucketId: 'assets', fileId: 'item_1' }),
	).rejects.toThrow(/response/);
});

it('transactions.list sends GET and enforces the read risk level', async () => {
	const fixture = {
		total: 1,
		transactions: [{ $id: 'item_1', status: 'active' }],
	};
	const args: Parameters<typeof api.transactions.list>[0] = {
		queries: ['{"method":"limit","values":[10]}'],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.transactions.list(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/transactions?queries%5B0%5D=%7B%22method%22%3A%22limit%22%2C%22values%22%3A%5B10%5D%7D',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['transactions.list'].riskLevel).toBe('read');
});
it('transactions.list rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.transactions.list({ queries: ['{"method":"limit","values":[10]}'] }),
	).rejects.toThrow(/response/);
});

it('transactions.create sends POST and enforces the write risk level', async () => {
	const fixture = { $id: 'item_1', status: 'active' };
	const args: Parameters<typeof api.transactions.create>[0] = { body: {} };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 201 }));
	expect(await api.transactions.create(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/transactions',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['transactions.create'].riskLevel).toBe('write');
});
it('transactions.create rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.transactions.create({ body: {} })).rejects.toThrow(
		/response/,
	);
});

it('transactions.get sends GET and enforces the read risk level', async () => {
	const fixture = { $id: 'item_1', status: 'active' };
	const args: Parameters<typeof api.transactions.get>[0] = {
		transactionId: 'item_1',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.transactions.get(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/transactions/item_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['transactions.get'].riskLevel).toBe('read');
});
it('transactions.get rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.transactions.get({ transactionId: 'item_1' }),
	).rejects.toThrow(/response/);
});

it('transactions.update sends PATCH and enforces the destructive risk level', async () => {
	const fixture = { $id: 'item_1', status: 'active' };
	const args: Parameters<typeof api.transactions.update>[0] = {
		transactionId: 'item_1',
		body: { commit: true },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.transactions.update(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/transactions/item_1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['transactions.update'].riskLevel).toBe(
		'destructive',
	);
});
it('transactions.update rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.transactions.update({
			transactionId: 'item_1',
			body: { commit: true },
		}),
	).rejects.toThrow(/response/);
});

it('transactions.delete sends DELETE and enforces the destructive risk level', async () => {
	const fixture = { status: 204 };
	const args: Parameters<typeof api.transactions.delete>[0] = {
		transactionId: 'item_1',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await api.transactions.delete(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/transactions/item_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['transactions.delete'].riskLevel).toBe(
		'destructive',
	);
});
it('transactions.delete rejects an unexpected acknowledgement', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 202 }));
	await expect(
		api.transactions.delete({ transactionId: 'item_1' }),
	).rejects.toThrow(/response/);
});

it('databases.get sends GET and enforces the read risk level', async () => {
	const fixture = {
		$id: 'item_1',
		name: 'Sample',
		enabled: true,
		status: 'active',
	};
	const args: Parameters<typeof api.databases.get>[0] = { databaseId: 'main' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.databases.get(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://fra.cloud.appwrite.io/v1/tablesdb/main');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['databases.get'].riskLevel).toBe('read');
});
it('databases.get rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.databases.get({ databaseId: 'main' })).rejects.toThrow(
		/response/,
	);
});

it('databases.update sends PUT and enforces the write risk level', async () => {
	const fixture = {
		$id: 'item_1',
		name: 'Sample',
		enabled: true,
		status: 'active',
	};
	const args: Parameters<typeof api.databases.update>[0] = {
		databaseId: 'main',
		body: { name: 'Sample' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.databases.update(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://fra.cloud.appwrite.io/v1/tablesdb/main');
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['databases.update'].riskLevel).toBe('write');
});
it('databases.update rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.databases.update({ databaseId: 'main', body: { name: 'Sample' } }),
	).rejects.toThrow(/response/);
});

it('databases.delete sends DELETE and enforces the destructive risk level', async () => {
	const fixture = { status: 204 };
	const args: Parameters<typeof api.databases.delete>[0] = {
		databaseId: 'main',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await api.databases.delete(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://fra.cloud.appwrite.io/v1/tablesdb/main');
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['databases.delete'].riskLevel).toBe(
		'destructive',
	);
});
it('databases.delete rejects an unexpected acknowledgement', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 202 }));
	await expect(api.databases.delete({ databaseId: 'main' })).rejects.toThrow(
		/response/,
	);
});

it('tables.list sends GET and enforces the read risk level', async () => {
	const fixture = {
		total: 1,
		tables: [{ $id: 'item_1', name: 'Sample', enabled: true }],
	};
	const args: Parameters<typeof api.tables.list>[0] = {
		databaseId: 'main',
		queries: ['{"method":"limit","values":[10]}'],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.tables.list(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables?queries%5B0%5D=%7B%22method%22%3A%22limit%22%2C%22values%22%3A%5B10%5D%7D',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['tables.list'].riskLevel).toBe('read');
});
it('tables.list rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.tables.list({
			databaseId: 'main',
			queries: ['{"method":"limit","values":[10]}'],
		}),
	).rejects.toThrow(/response/);
});

it('tables.create sends POST and enforces the write risk level', async () => {
	const fixture = { $id: 'item_1', name: 'Sample', enabled: true };
	const args: Parameters<typeof api.tables.create>[0] = {
		databaseId: 'main',
		body: { tableId: 'tasks', name: 'Sample' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 201 }));
	expect(await api.tables.create(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['tables.create'].riskLevel).toBe('write');
});
it('tables.create rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.tables.create({
			databaseId: 'main',
			body: { tableId: 'tasks', name: 'Sample' },
		}),
	).rejects.toThrow(/response/);
});

it('tables.get sends GET and enforces the read risk level', async () => {
	const fixture = { $id: 'item_1', name: 'Sample', enabled: true };
	const args: Parameters<typeof api.tables.get>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.tables.get(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['tables.get'].riskLevel).toBe('read');
});
it('tables.get rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.tables.get({ databaseId: 'main', tableId: 'tasks' }),
	).rejects.toThrow(/response/);
});

it('tables.update sends PUT and enforces the destructive risk level', async () => {
	const fixture = { $id: 'item_1', name: 'Sample', enabled: true };
	const args: Parameters<typeof api.tables.update>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		body: { name: 'Sample' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.tables.update(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['tables.update'].riskLevel).toBe('destructive');
});
it('tables.update rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.tables.update({
			databaseId: 'main',
			tableId: 'tasks',
			body: { name: 'Sample' },
		}),
	).rejects.toThrow(/response/);
});

it('tables.delete sends DELETE and enforces the destructive risk level', async () => {
	const fixture = { status: 204 };
	const args: Parameters<typeof api.tables.delete>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await api.tables.delete(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['tables.delete'].riskLevel).toBe('destructive');
});
it('tables.delete rejects an unexpected acknowledgement', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 202 }));
	await expect(
		api.tables.delete({ databaseId: 'main', tableId: 'tasks' }),
	).rejects.toThrow(/response/);
});

it('columns.list sends GET and enforces the read risk level', async () => {
	const fixture = {
		total: 1,
		columns: [
			{ key: 'title', type: 'string', status: 'available', required: false },
		],
	};
	const args: Parameters<typeof api.columns.list>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		queries: ['{"method":"limit","values":[10]}'],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.columns.list(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/columns?queries%5B0%5D=%7B%22method%22%3A%22limit%22%2C%22values%22%3A%5B10%5D%7D',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['columns.list'].riskLevel).toBe('read');
});
it('columns.list rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.columns.list({
			databaseId: 'main',
			tableId: 'tasks',
			queries: ['{"method":"limit","values":[10]}'],
		}),
	).rejects.toThrow(/response/);
});

it('columns.createBigInt sends POST and enforces the write risk level', async () => {
	const fixture = {
		key: 'title',
		type: 'string',
		status: 'available',
		required: false,
	};
	const args: Parameters<typeof api.columns.createBigInt>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		body: { key: 'title', required: false },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 202 }));
	expect(await api.columns.createBigInt(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/columns/bigint',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['columns.createBigInt'].riskLevel).toBe('write');
});
it('columns.createBigInt rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.columns.createBigInt({
			databaseId: 'main',
			tableId: 'tasks',
			body: { key: 'title', required: false },
		}),
	).rejects.toThrow(/response/);
});

it('columns.updateBigInt sends PATCH and enforces the destructive risk level', async () => {
	const fixture = {
		key: 'title',
		type: 'string',
		status: 'available',
		required: false,
	};
	const args: Parameters<typeof api.columns.updateBigInt>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		key: 'title',
		body: { required: false, default: null },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.columns.updateBigInt(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/columns/bigint/title',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['columns.updateBigInt'].riskLevel).toBe(
		'destructive',
	);
});
it('columns.updateBigInt rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.columns.updateBigInt({
			databaseId: 'main',
			tableId: 'tasks',
			key: 'title',
			body: { required: false, default: null },
		}),
	).rejects.toThrow(/response/);
});

it('columns.createBoolean sends POST and enforces the write risk level', async () => {
	const fixture = {
		key: 'title',
		type: 'string',
		status: 'available',
		required: false,
	};
	const args: Parameters<typeof api.columns.createBoolean>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		body: { key: 'title', required: false },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 202 }));
	expect(await api.columns.createBoolean(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/columns/boolean',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['columns.createBoolean'].riskLevel).toBe('write');
});
it('columns.createBoolean rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.columns.createBoolean({
			databaseId: 'main',
			tableId: 'tasks',
			body: { key: 'title', required: false },
		}),
	).rejects.toThrow(/response/);
});

it('columns.updateBoolean sends PATCH and enforces the destructive risk level', async () => {
	const fixture = {
		key: 'title',
		type: 'string',
		status: 'available',
		required: false,
	};
	const args: Parameters<typeof api.columns.updateBoolean>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		key: 'title',
		body: { required: false, default: null },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.columns.updateBoolean(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/columns/boolean/title',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['columns.updateBoolean'].riskLevel).toBe(
		'destructive',
	);
});
it('columns.updateBoolean rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.columns.updateBoolean({
			databaseId: 'main',
			tableId: 'tasks',
			key: 'title',
			body: { required: false, default: null },
		}),
	).rejects.toThrow(/response/);
});

it('columns.createDatetime sends POST and enforces the write risk level', async () => {
	const fixture = {
		key: 'title',
		type: 'string',
		status: 'available',
		required: false,
	};
	const args: Parameters<typeof api.columns.createDatetime>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		body: { key: 'title', required: false },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 202 }));
	expect(await api.columns.createDatetime(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/columns/datetime',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['columns.createDatetime'].riskLevel).toBe(
		'write',
	);
});
it('columns.createDatetime rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.columns.createDatetime({
			databaseId: 'main',
			tableId: 'tasks',
			body: { key: 'title', required: false },
		}),
	).rejects.toThrow(/response/);
});

it('columns.updateDatetime sends PATCH and enforces the destructive risk level', async () => {
	const fixture = {
		key: 'title',
		type: 'string',
		status: 'available',
		required: false,
	};
	const args: Parameters<typeof api.columns.updateDatetime>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		key: 'title',
		body: { required: false, default: null },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.columns.updateDatetime(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/columns/datetime/title',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['columns.updateDatetime'].riskLevel).toBe(
		'destructive',
	);
});
it('columns.updateDatetime rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.columns.updateDatetime({
			databaseId: 'main',
			tableId: 'tasks',
			key: 'title',
			body: { required: false, default: null },
		}),
	).rejects.toThrow(/response/);
});

it('columns.createEmail sends POST and enforces the write risk level', async () => {
	const fixture = {
		key: 'title',
		type: 'string',
		status: 'available',
		required: false,
	};
	const args: Parameters<typeof api.columns.createEmail>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		body: { key: 'title', required: false },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 202 }));
	expect(await api.columns.createEmail(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/columns/email',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['columns.createEmail'].riskLevel).toBe('write');
});
it('columns.createEmail rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.columns.createEmail({
			databaseId: 'main',
			tableId: 'tasks',
			body: { key: 'title', required: false },
		}),
	).rejects.toThrow(/response/);
});

it('columns.updateEmail sends PATCH and enforces the destructive risk level', async () => {
	const fixture = {
		key: 'title',
		type: 'string',
		status: 'available',
		required: false,
	};
	const args: Parameters<typeof api.columns.updateEmail>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		key: 'title',
		body: { required: false, default: null },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.columns.updateEmail(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/columns/email/title',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['columns.updateEmail'].riskLevel).toBe(
		'destructive',
	);
});
it('columns.updateEmail rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.columns.updateEmail({
			databaseId: 'main',
			tableId: 'tasks',
			key: 'title',
			body: { required: false, default: null },
		}),
	).rejects.toThrow(/response/);
});

it('columns.createEnum sends POST and enforces the write risk level', async () => {
	const fixture = {
		key: 'title',
		type: 'string',
		status: 'available',
		required: false,
	};
	const args: Parameters<typeof api.columns.createEnum>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		body: { key: 'title', elements: ['low', 'high'], required: false },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 202 }));
	expect(await api.columns.createEnum(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/columns/enum',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['columns.createEnum'].riskLevel).toBe('write');
});
it('columns.createEnum rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.columns.createEnum({
			databaseId: 'main',
			tableId: 'tasks',
			body: { key: 'title', elements: ['low', 'high'], required: false },
		}),
	).rejects.toThrow(/response/);
});

it('columns.updateEnum sends PATCH and enforces the destructive risk level', async () => {
	const fixture = {
		key: 'title',
		type: 'string',
		status: 'available',
		required: false,
	};
	const args: Parameters<typeof api.columns.updateEnum>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		key: 'title',
		body: { elements: ['low', 'high'], required: false, default: null },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.columns.updateEnum(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/columns/enum/title',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['columns.updateEnum'].riskLevel).toBe(
		'destructive',
	);
});
it('columns.updateEnum rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.columns.updateEnum({
			databaseId: 'main',
			tableId: 'tasks',
			key: 'title',
			body: { elements: ['low', 'high'], required: false, default: null },
		}),
	).rejects.toThrow(/response/);
});

it('columns.createFloat sends POST and enforces the write risk level', async () => {
	const fixture = {
		key: 'title',
		type: 'string',
		status: 'available',
		required: false,
	};
	const args: Parameters<typeof api.columns.createFloat>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		body: { key: 'title', required: false },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 202 }));
	expect(await api.columns.createFloat(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/columns/float',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['columns.createFloat'].riskLevel).toBe('write');
});
it('columns.createFloat rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.columns.createFloat({
			databaseId: 'main',
			tableId: 'tasks',
			body: { key: 'title', required: false },
		}),
	).rejects.toThrow(/response/);
});

it('columns.updateFloat sends PATCH and enforces the destructive risk level', async () => {
	const fixture = {
		key: 'title',
		type: 'string',
		status: 'available',
		required: false,
	};
	const args: Parameters<typeof api.columns.updateFloat>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		key: 'title',
		body: { required: false, default: null },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.columns.updateFloat(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/columns/float/title',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['columns.updateFloat'].riskLevel).toBe(
		'destructive',
	);
});
it('columns.updateFloat rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.columns.updateFloat({
			databaseId: 'main',
			tableId: 'tasks',
			key: 'title',
			body: { required: false, default: null },
		}),
	).rejects.toThrow(/response/);
});

it('columns.createInteger sends POST and enforces the write risk level', async () => {
	const fixture = {
		key: 'title',
		type: 'string',
		status: 'available',
		required: false,
	};
	const args: Parameters<typeof api.columns.createInteger>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		body: { key: 'title', required: false },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 202 }));
	expect(await api.columns.createInteger(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/columns/integer',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['columns.createInteger'].riskLevel).toBe('write');
});
it('columns.createInteger rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.columns.createInteger({
			databaseId: 'main',
			tableId: 'tasks',
			body: { key: 'title', required: false },
		}),
	).rejects.toThrow(/response/);
});

it('columns.updateInteger sends PATCH and enforces the destructive risk level', async () => {
	const fixture = {
		key: 'title',
		type: 'string',
		status: 'available',
		required: false,
	};
	const args: Parameters<typeof api.columns.updateInteger>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		key: 'title',
		body: { required: false, default: null },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.columns.updateInteger(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/columns/integer/title',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['columns.updateInteger'].riskLevel).toBe(
		'destructive',
	);
});
it('columns.updateInteger rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.columns.updateInteger({
			databaseId: 'main',
			tableId: 'tasks',
			key: 'title',
			body: { required: false, default: null },
		}),
	).rejects.toThrow(/response/);
});

it('columns.createIp sends POST and enforces the write risk level', async () => {
	const fixture = {
		key: 'title',
		type: 'string',
		status: 'available',
		required: false,
	};
	const args: Parameters<typeof api.columns.createIp>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		body: { key: 'title', required: false },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 202 }));
	expect(await api.columns.createIp(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/columns/ip',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['columns.createIp'].riskLevel).toBe('write');
});
it('columns.createIp rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.columns.createIp({
			databaseId: 'main',
			tableId: 'tasks',
			body: { key: 'title', required: false },
		}),
	).rejects.toThrow(/response/);
});

it('columns.updateIp sends PATCH and enforces the destructive risk level', async () => {
	const fixture = {
		key: 'title',
		type: 'string',
		status: 'available',
		required: false,
	};
	const args: Parameters<typeof api.columns.updateIp>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		key: 'title',
		body: { required: false, default: null },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.columns.updateIp(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/columns/ip/title',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['columns.updateIp'].riskLevel).toBe(
		'destructive',
	);
});
it('columns.updateIp rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.columns.updateIp({
			databaseId: 'main',
			tableId: 'tasks',
			key: 'title',
			body: { required: false, default: null },
		}),
	).rejects.toThrow(/response/);
});

it('columns.createLine sends POST and enforces the write risk level', async () => {
	const fixture = {
		key: 'title',
		type: 'string',
		status: 'available',
		required: false,
	};
	const args: Parameters<typeof api.columns.createLine>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		body: { key: 'title', required: false },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 202 }));
	expect(await api.columns.createLine(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/columns/line',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['columns.createLine'].riskLevel).toBe('write');
});
it('columns.createLine rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.columns.createLine({
			databaseId: 'main',
			tableId: 'tasks',
			body: { key: 'title', required: false },
		}),
	).rejects.toThrow(/response/);
});

it('columns.updateLine sends PATCH and enforces the destructive risk level', async () => {
	const fixture = {
		key: 'title',
		type: 'string',
		status: 'available',
		required: false,
	};
	const args: Parameters<typeof api.columns.updateLine>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		key: 'title',
		body: { required: false },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.columns.updateLine(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/columns/line/title',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['columns.updateLine'].riskLevel).toBe(
		'destructive',
	);
});
it('columns.updateLine rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.columns.updateLine({
			databaseId: 'main',
			tableId: 'tasks',
			key: 'title',
			body: { required: false },
		}),
	).rejects.toThrow(/response/);
});

it('columns.createLongtext sends POST and enforces the write risk level', async () => {
	const fixture = {
		key: 'title',
		type: 'string',
		status: 'available',
		required: false,
	};
	const args: Parameters<typeof api.columns.createLongtext>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		body: { key: 'title', required: false },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 202 }));
	expect(await api.columns.createLongtext(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/columns/longtext',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['columns.createLongtext'].riskLevel).toBe(
		'write',
	);
});
it('columns.createLongtext rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.columns.createLongtext({
			databaseId: 'main',
			tableId: 'tasks',
			body: { key: 'title', required: false },
		}),
	).rejects.toThrow(/response/);
});

it('columns.updateLongtext sends PATCH and enforces the destructive risk level', async () => {
	const fixture = {
		key: 'title',
		type: 'string',
		status: 'available',
		required: false,
	};
	const args: Parameters<typeof api.columns.updateLongtext>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		key: 'title',
		body: { required: false, default: null },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.columns.updateLongtext(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/columns/longtext/title',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['columns.updateLongtext'].riskLevel).toBe(
		'destructive',
	);
});
it('columns.updateLongtext rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.columns.updateLongtext({
			databaseId: 'main',
			tableId: 'tasks',
			key: 'title',
			body: { required: false, default: null },
		}),
	).rejects.toThrow(/response/);
});

it('columns.createMediumtext sends POST and enforces the write risk level', async () => {
	const fixture = {
		key: 'title',
		type: 'string',
		status: 'available',
		required: false,
	};
	const args: Parameters<typeof api.columns.createMediumtext>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		body: { key: 'title', required: false },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 202 }));
	expect(await api.columns.createMediumtext(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/columns/mediumtext',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['columns.createMediumtext'].riskLevel).toBe(
		'write',
	);
});
it('columns.createMediumtext rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.columns.createMediumtext({
			databaseId: 'main',
			tableId: 'tasks',
			body: { key: 'title', required: false },
		}),
	).rejects.toThrow(/response/);
});

it('columns.updateMediumtext sends PATCH and enforces the destructive risk level', async () => {
	const fixture = {
		key: 'title',
		type: 'string',
		status: 'available',
		required: false,
	};
	const args: Parameters<typeof api.columns.updateMediumtext>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		key: 'title',
		body: { required: false, default: null },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.columns.updateMediumtext(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/columns/mediumtext/title',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['columns.updateMediumtext'].riskLevel).toBe(
		'destructive',
	);
});
it('columns.updateMediumtext rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.columns.updateMediumtext({
			databaseId: 'main',
			tableId: 'tasks',
			key: 'title',
			body: { required: false, default: null },
		}),
	).rejects.toThrow(/response/);
});

it('columns.createPoint sends POST and enforces the write risk level', async () => {
	const fixture = {
		key: 'title',
		type: 'string',
		status: 'available',
		required: false,
	};
	const args: Parameters<typeof api.columns.createPoint>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		body: { key: 'title', required: false },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 202 }));
	expect(await api.columns.createPoint(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/columns/point',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['columns.createPoint'].riskLevel).toBe('write');
});
it('columns.createPoint rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.columns.createPoint({
			databaseId: 'main',
			tableId: 'tasks',
			body: { key: 'title', required: false },
		}),
	).rejects.toThrow(/response/);
});

it('columns.updatePoint sends PATCH and enforces the destructive risk level', async () => {
	const fixture = {
		key: 'title',
		type: 'string',
		status: 'available',
		required: false,
	};
	const args: Parameters<typeof api.columns.updatePoint>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		key: 'title',
		body: { required: false },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.columns.updatePoint(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/columns/point/title',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['columns.updatePoint'].riskLevel).toBe(
		'destructive',
	);
});
it('columns.updatePoint rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.columns.updatePoint({
			databaseId: 'main',
			tableId: 'tasks',
			key: 'title',
			body: { required: false },
		}),
	).rejects.toThrow(/response/);
});

it('columns.createPolygon sends POST and enforces the write risk level', async () => {
	const fixture = {
		key: 'title',
		type: 'string',
		status: 'available',
		required: false,
	};
	const args: Parameters<typeof api.columns.createPolygon>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		body: { key: 'title', required: false },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 202 }));
	expect(await api.columns.createPolygon(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/columns/polygon',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['columns.createPolygon'].riskLevel).toBe('write');
});
it('columns.createPolygon rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.columns.createPolygon({
			databaseId: 'main',
			tableId: 'tasks',
			body: { key: 'title', required: false },
		}),
	).rejects.toThrow(/response/);
});

it('columns.updatePolygon sends PATCH and enforces the destructive risk level', async () => {
	const fixture = {
		key: 'title',
		type: 'string',
		status: 'available',
		required: false,
	};
	const args: Parameters<typeof api.columns.updatePolygon>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		key: 'title',
		body: { required: false },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.columns.updatePolygon(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/columns/polygon/title',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['columns.updatePolygon'].riskLevel).toBe(
		'destructive',
	);
});
it('columns.updatePolygon rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.columns.updatePolygon({
			databaseId: 'main',
			tableId: 'tasks',
			key: 'title',
			body: { required: false },
		}),
	).rejects.toThrow(/response/);
});

it('columns.createRelationship sends POST and enforces the write risk level', async () => {
	const fixture = {
		key: 'title',
		type: 'string',
		status: 'available',
		required: false,
	};
	const args: Parameters<typeof api.columns.createRelationship>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		body: { relatedTableId: 'projects', type: 'manyToOne' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 202 }));
	expect(await api.columns.createRelationship(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/columns/relationship',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['columns.createRelationship'].riskLevel).toBe(
		'write',
	);
});
it('columns.createRelationship rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.columns.createRelationship({
			databaseId: 'main',
			tableId: 'tasks',
			body: { relatedTableId: 'projects', type: 'manyToOne' },
		}),
	).rejects.toThrow(/response/);
});

it('columns.updateRelationship sends PATCH and enforces the destructive risk level', async () => {
	const fixture = {
		key: 'title',
		type: 'string',
		status: 'available',
		required: false,
	};
	const args: Parameters<typeof api.columns.updateRelationship>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		key: 'title',
		body: { newKey: 'owner' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.columns.updateRelationship(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/columns/relationship/title',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['columns.updateRelationship'].riskLevel).toBe(
		'destructive',
	);
});
it('columns.updateRelationship rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.columns.updateRelationship({
			databaseId: 'main',
			tableId: 'tasks',
			key: 'title',
			body: { newKey: 'owner' },
		}),
	).rejects.toThrow(/response/);
});

it('columns.createText sends POST and enforces the write risk level', async () => {
	const fixture = {
		key: 'title',
		type: 'string',
		status: 'available',
		required: false,
	};
	const args: Parameters<typeof api.columns.createText>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		body: { key: 'title', required: false },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 202 }));
	expect(await api.columns.createText(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/columns/text',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['columns.createText'].riskLevel).toBe('write');
});
it('columns.createText rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.columns.createText({
			databaseId: 'main',
			tableId: 'tasks',
			body: { key: 'title', required: false },
		}),
	).rejects.toThrow(/response/);
});

it('columns.updateText sends PATCH and enforces the destructive risk level', async () => {
	const fixture = {
		key: 'title',
		type: 'string',
		status: 'available',
		required: false,
	};
	const args: Parameters<typeof api.columns.updateText>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		key: 'title',
		body: { required: false, default: null },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.columns.updateText(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/columns/text/title',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['columns.updateText'].riskLevel).toBe(
		'destructive',
	);
});
it('columns.updateText rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.columns.updateText({
			databaseId: 'main',
			tableId: 'tasks',
			key: 'title',
			body: { required: false, default: null },
		}),
	).rejects.toThrow(/response/);
});

it('columns.createUrl sends POST and enforces the write risk level', async () => {
	const fixture = {
		key: 'title',
		type: 'string',
		status: 'available',
		required: false,
	};
	const args: Parameters<typeof api.columns.createUrl>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		body: { key: 'title', required: false },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 202 }));
	expect(await api.columns.createUrl(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/columns/url',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['columns.createUrl'].riskLevel).toBe('write');
});
it('columns.createUrl rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.columns.createUrl({
			databaseId: 'main',
			tableId: 'tasks',
			body: { key: 'title', required: false },
		}),
	).rejects.toThrow(/response/);
});

it('columns.updateUrl sends PATCH and enforces the destructive risk level', async () => {
	const fixture = {
		key: 'title',
		type: 'string',
		status: 'available',
		required: false,
	};
	const args: Parameters<typeof api.columns.updateUrl>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		key: 'title',
		body: { required: false, default: null },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.columns.updateUrl(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/columns/url/title',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['columns.updateUrl'].riskLevel).toBe(
		'destructive',
	);
});
it('columns.updateUrl rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.columns.updateUrl({
			databaseId: 'main',
			tableId: 'tasks',
			key: 'title',
			body: { required: false, default: null },
		}),
	).rejects.toThrow(/response/);
});

it('columns.createVarchar sends POST and enforces the write risk level', async () => {
	const fixture = {
		key: 'title',
		type: 'string',
		status: 'available',
		required: false,
	};
	const args: Parameters<typeof api.columns.createVarchar>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		body: { key: 'title', size: 120, required: false },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 202 }));
	expect(await api.columns.createVarchar(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/columns/varchar',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['columns.createVarchar'].riskLevel).toBe('write');
});
it('columns.createVarchar rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.columns.createVarchar({
			databaseId: 'main',
			tableId: 'tasks',
			body: { key: 'title', size: 120, required: false },
		}),
	).rejects.toThrow(/response/);
});

it('columns.updateVarchar sends PATCH and enforces the destructive risk level', async () => {
	const fixture = {
		key: 'title',
		type: 'string',
		status: 'available',
		required: false,
	};
	const args: Parameters<typeof api.columns.updateVarchar>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		key: 'title',
		body: { required: false, default: null },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.columns.updateVarchar(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/columns/varchar/title',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['columns.updateVarchar'].riskLevel).toBe(
		'destructive',
	);
});
it('columns.updateVarchar rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.columns.updateVarchar({
			databaseId: 'main',
			tableId: 'tasks',
			key: 'title',
			body: { required: false, default: null },
		}),
	).rejects.toThrow(/response/);
});

it('columns.get sends GET and enforces the read risk level', async () => {
	const fixture = {
		key: 'title',
		type: 'string',
		status: 'available',
		required: false,
	};
	const args: Parameters<typeof api.columns.get>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		key: 'title',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.columns.get(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/columns/title',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['columns.get'].riskLevel).toBe('read');
});
it('columns.get rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.columns.get({ databaseId: 'main', tableId: 'tasks', key: 'title' }),
	).rejects.toThrow(/response/);
});

it('columns.delete sends DELETE and enforces the destructive risk level', async () => {
	const fixture = { status: 204 };
	const args: Parameters<typeof api.columns.delete>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		key: 'title',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await api.columns.delete(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/columns/title',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['columns.delete'].riskLevel).toBe('destructive');
});
it('columns.delete rejects an unexpected acknowledgement', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 202 }));
	await expect(
		api.columns.delete({ databaseId: 'main', tableId: 'tasks', key: 'title' }),
	).rejects.toThrow(/response/);
});

it('indexes.list sends GET and enforces the read risk level', async () => {
	const fixture = { total: 1, indexes: [{ $id: 'item_1', status: 'active' }] };
	const args: Parameters<typeof api.indexes.list>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		queries: ['{"method":"limit","values":[10]}'],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.indexes.list(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/indexes?queries%5B0%5D=%7B%22method%22%3A%22limit%22%2C%22values%22%3A%5B10%5D%7D',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['indexes.list'].riskLevel).toBe('read');
});
it('indexes.list rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.indexes.list({
			databaseId: 'main',
			tableId: 'tasks',
			queries: ['{"method":"limit","values":[10]}'],
		}),
	).rejects.toThrow(/response/);
});

it('indexes.create sends POST and enforces the write risk level', async () => {
	const fixture = { $id: 'item_1', status: 'active' };
	const args: Parameters<typeof api.indexes.create>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		body: { key: 'title', type: 'key', columns: ['title'] },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 202 }));
	expect(await api.indexes.create(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/indexes',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['indexes.create'].riskLevel).toBe('write');
});
it('indexes.create rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.indexes.create({
			databaseId: 'main',
			tableId: 'tasks',
			body: { key: 'title', type: 'key', columns: ['title'] },
		}),
	).rejects.toThrow(/response/);
});

it('indexes.get sends GET and enforces the read risk level', async () => {
	const fixture = { $id: 'item_1', status: 'active' };
	const args: Parameters<typeof api.indexes.get>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		key: 'title',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.indexes.get(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/indexes/title',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['indexes.get'].riskLevel).toBe('read');
});
it('indexes.get rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.indexes.get({ databaseId: 'main', tableId: 'tasks', key: 'title' }),
	).rejects.toThrow(/response/);
});

it('indexes.delete sends DELETE and enforces the destructive risk level', async () => {
	const fixture = { status: 204 };
	const args: Parameters<typeof api.indexes.delete>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		key: 'title',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await api.indexes.delete(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/indexes/title',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['indexes.delete'].riskLevel).toBe('destructive');
});
it('indexes.delete rejects an unexpected acknowledgement', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 202 }));
	await expect(
		api.indexes.delete({ databaseId: 'main', tableId: 'tasks', key: 'title' }),
	).rejects.toThrow(/response/);
});

it('rows.list sends GET and enforces the read risk level', async () => {
	const fixture = {
		total: 1,
		rows: [
			{
				$id: 'task_1',
				$databaseId: 'main',
				$tableId: 'tasks',
				title: 'Welcome',
			},
		],
	};
	const args: Parameters<typeof api.rows.list>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		queries: ['{"method":"limit","values":[10]}'],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.rows.list(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/rows?queries%5B0%5D=%7B%22method%22%3A%22limit%22%2C%22values%22%3A%5B10%5D%7D',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['rows.list'].riskLevel).toBe('read');
});
it('rows.list rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.rows.list({
			databaseId: 'main',
			tableId: 'tasks',
			queries: ['{"method":"limit","values":[10]}'],
		}),
	).rejects.toThrow(/response/);
});

it('rows.create sends POST and enforces the write risk level', async () => {
	const fixture = {
		$id: 'task_1',
		$databaseId: 'main',
		$tableId: 'tasks',
		title: 'Welcome',
	};
	const args: Parameters<typeof api.rows.create>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		body: { rowId: 'task_1', data: { title: 'Welcome' } },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 201 }));
	expect(await api.rows.create(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/rows',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['rows.create'].riskLevel).toBe('write');
});
it('rows.create rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.rows.create({
			databaseId: 'main',
			tableId: 'tasks',
			body: { rowId: 'task_1', data: { title: 'Welcome' } },
		}),
	).rejects.toThrow(/response/);
});

it('rows.upsertMany sends PUT and enforces the destructive risk level', async () => {
	const fixture = {
		total: 1,
		rows: [
			{
				$id: 'task_1',
				$databaseId: 'main',
				$tableId: 'tasks',
				title: 'Welcome',
			},
		],
	};
	const args: Parameters<typeof api.rows.upsertMany>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		body: { rows: [{ $id: 'task_1', title: 'Welcome' }] },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 201 }));
	expect(await api.rows.upsertMany(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/rows',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['rows.upsertMany'].riskLevel).toBe('destructive');
});
it('rows.upsertMany rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.rows.upsertMany({
			databaseId: 'main',
			tableId: 'tasks',
			body: { rows: [{ $id: 'task_1', title: 'Welcome' }] },
		}),
	).rejects.toThrow(/response/);
});

it('rows.updateMany sends PATCH and enforces the destructive risk level', async () => {
	const fixture = {
		total: 1,
		rows: [
			{
				$id: 'task_1',
				$databaseId: 'main',
				$tableId: 'tasks',
				title: 'Welcome',
			},
		],
	};
	const args: Parameters<typeof api.rows.updateMany>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		body: {
			data: { title: 'Welcome' },
			queries: ['{"method":"equal","attribute":"title","values":["Old"]}'],
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.rows.updateMany(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/rows',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['rows.updateMany'].riskLevel).toBe('destructive');
});
it('rows.updateMany rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.rows.updateMany({
			databaseId: 'main',
			tableId: 'tasks',
			body: {
				data: { title: 'Welcome' },
				queries: ['{"method":"equal","attribute":"title","values":["Old"]}'],
			},
		}),
	).rejects.toThrow(/response/);
});

it('rows.deleteMany sends DELETE and enforces the destructive risk level', async () => {
	const fixture = {
		total: 1,
		rows: [
			{
				$id: 'task_1',
				$databaseId: 'main',
				$tableId: 'tasks',
				title: 'Welcome',
			},
		],
	};
	const args: Parameters<typeof api.rows.deleteMany>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		queries: ['{"method":"equal","attribute":"title","values":["Welcome"]}'],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.rows.deleteMany(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/rows?queries%5B0%5D=%7B%22method%22%3A%22equal%22%2C%22attribute%22%3A%22title%22%2C%22values%22%3A%5B%22Welcome%22%5D%7D',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['rows.deleteMany'].riskLevel).toBe('destructive');
});
it('rows.deleteMany rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.rows.deleteMany({
			databaseId: 'main',
			tableId: 'tasks',
			queries: ['{"method":"equal","attribute":"title","values":["Welcome"]}'],
		}),
	).rejects.toThrow(/response/);
});

it('rows.query sends POST and enforces the read risk level', async () => {
	const fixture = {
		total: 1,
		rows: [
			{
				$id: 'task_1',
				$databaseId: 'main',
				$tableId: 'tasks',
				title: 'Welcome',
			},
		],
	};
	const args: Parameters<typeof api.rows.query>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		body: { queries: ['{"method":"limit","values":[10]}'] },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.rows.query(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/rows/query',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['rows.query'].riskLevel).toBe('read');
});
it('rows.query rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.rows.query({
			databaseId: 'main',
			tableId: 'tasks',
			body: { queries: ['{"method":"limit","values":[10]}'] },
		}),
	).rejects.toThrow(/response/);
});

it('rows.get sends GET and enforces the read risk level', async () => {
	const fixture = {
		$id: 'task_1',
		$databaseId: 'main',
		$tableId: 'tasks',
		title: 'Welcome',
	};
	const args: Parameters<typeof api.rows.get>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		rowId: 'task_1',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.rows.get(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/rows/task_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['rows.get'].riskLevel).toBe('read');
});
it('rows.get rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.rows.get({ databaseId: 'main', tableId: 'tasks', rowId: 'task_1' }),
	).rejects.toThrow(/response/);
});

it('rows.upsert sends PUT and enforces the write risk level', async () => {
	const fixture = {
		$id: 'task_1',
		$databaseId: 'main',
		$tableId: 'tasks',
		title: 'Welcome',
	};
	const args: Parameters<typeof api.rows.upsert>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		rowId: 'task_1',
		body: { data: { title: 'Welcome' } },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 201 }));
	expect(await api.rows.upsert(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/rows/task_1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['rows.upsert'].riskLevel).toBe('write');
});
it('rows.upsert rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.rows.upsert({
			databaseId: 'main',
			tableId: 'tasks',
			rowId: 'task_1',
			body: { data: { title: 'Welcome' } },
		}),
	).rejects.toThrow(/response/);
});

it('rows.update sends PATCH and enforces the write risk level', async () => {
	const fixture = {
		$id: 'task_1',
		$databaseId: 'main',
		$tableId: 'tasks',
		title: 'Welcome',
	};
	const args: Parameters<typeof api.rows.update>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		rowId: 'task_1',
		body: { data: { title: 'Welcome' } },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.rows.update(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/rows/task_1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['rows.update'].riskLevel).toBe('write');
});
it('rows.update rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.rows.update({
			databaseId: 'main',
			tableId: 'tasks',
			rowId: 'task_1',
			body: { data: { title: 'Welcome' } },
		}),
	).rejects.toThrow(/response/);
});

it('rows.delete sends DELETE and enforces the destructive risk level', async () => {
	const fixture = { status: 204 };
	const args: Parameters<typeof api.rows.delete>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		rowId: 'task_1',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await api.rows.delete(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/rows/task_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['rows.delete'].riskLevel).toBe('destructive');
});
it('rows.delete rejects an unexpected acknowledgement', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 202 }));
	await expect(
		api.rows.delete({ databaseId: 'main', tableId: 'tasks', rowId: 'task_1' }),
	).rejects.toThrow(/response/);
});

it('rows.decrement sends PATCH and enforces the destructive risk level', async () => {
	const fixture = {
		$id: 'task_1',
		$databaseId: 'main',
		$tableId: 'tasks',
		title: 'Welcome',
	};
	const args: Parameters<typeof api.rows.decrement>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		rowId: 'task_1',
		column: 'count',
		body: {},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.rows.decrement(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/rows/task_1/count/decrement',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['rows.decrement'].riskLevel).toBe('destructive');
});
it('rows.decrement rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.rows.decrement({
			databaseId: 'main',
			tableId: 'tasks',
			rowId: 'task_1',
			column: 'count',
			body: {},
		}),
	).rejects.toThrow(/response/);
});

it('rows.increment sends PATCH and enforces the destructive risk level', async () => {
	const fixture = {
		$id: 'task_1',
		$databaseId: 'main',
		$tableId: 'tasks',
		title: 'Welcome',
	};
	const args: Parameters<typeof api.rows.increment>[0] = {
		databaseId: 'main',
		tableId: 'tasks',
		rowId: 'task_1',
		column: 'count',
		body: {},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.rows.increment(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/tablesdb/main/tables/tasks/rows/task_1/count/increment',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['rows.increment'].riskLevel).toBe('destructive');
});
it('rows.increment rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.rows.increment({
			databaseId: 'main',
			tableId: 'tasks',
			rowId: 'task_1',
			column: 'count',
			body: {},
		}),
	).rejects.toThrow(/response/);
});

it('teams.list sends GET and enforces the read risk level', async () => {
	const fixture = { total: 1, teams: [{ $id: 'item_1', name: 'Sample' }] };
	const args: Parameters<typeof api.teams.list>[0] = {
		queries: ['{"method":"limit","values":[10]}'],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.teams.list(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/teams?queries%5B0%5D=%7B%22method%22%3A%22limit%22%2C%22values%22%3A%5B10%5D%7D',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['teams.list'].riskLevel).toBe('read');
});
it('teams.list rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.teams.list({ queries: ['{"method":"limit","values":[10]}'] }),
	).rejects.toThrow(/response/);
});

it('teams.create sends POST and enforces the write risk level', async () => {
	const fixture = { $id: 'item_1', name: 'Sample' };
	const args: Parameters<typeof api.teams.create>[0] = {
		body: { teamId: 'editors', name: 'Sample' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 201 }));
	expect(await api.teams.create(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://fra.cloud.appwrite.io/v1/teams');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['teams.create'].riskLevel).toBe('write');
});
it('teams.create rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.teams.create({ body: { teamId: 'editors', name: 'Sample' } }),
	).rejects.toThrow(/response/);
});

it('teams.get sends GET and enforces the read risk level', async () => {
	const fixture = { $id: 'item_1', name: 'Sample' };
	const args: Parameters<typeof api.teams.get>[0] = { teamId: 'editors' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.teams.get(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://fra.cloud.appwrite.io/v1/teams/editors');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['teams.get'].riskLevel).toBe('read');
});
it('teams.get rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.teams.get({ teamId: 'editors' })).rejects.toThrow(
		/response/,
	);
});

it('teams.updateName sends PUT and enforces the write risk level', async () => {
	const fixture = { $id: 'item_1', name: 'Sample' };
	const args: Parameters<typeof api.teams.updateName>[0] = {
		teamId: 'editors',
		body: { name: 'Sample' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.teams.updateName(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://fra.cloud.appwrite.io/v1/teams/editors');
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['teams.updateName'].riskLevel).toBe('write');
});
it('teams.updateName rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.teams.updateName({ teamId: 'editors', body: { name: 'Sample' } }),
	).rejects.toThrow(/response/);
});

it('teams.delete sends DELETE and enforces the destructive risk level', async () => {
	const fixture = { status: 204 };
	const args: Parameters<typeof api.teams.delete>[0] = { teamId: 'editors' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await api.teams.delete(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://fra.cloud.appwrite.io/v1/teams/editors');
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['teams.delete'].riskLevel).toBe('destructive');
});
it('teams.delete rejects an unexpected acknowledgement', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 202 }));
	await expect(api.teams.delete({ teamId: 'editors' })).rejects.toThrow(
		/response/,
	);
});

it('memberships.list sends GET and enforces the read risk level', async () => {
	const fixture = { total: 1, memberships: [{ $id: 'item_1' }] };
	const args: Parameters<typeof api.memberships.list>[0] = {
		teamId: 'editors',
		queries: ['{"method":"limit","values":[10]}'],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.memberships.list(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/teams/editors/memberships?queries%5B0%5D=%7B%22method%22%3A%22limit%22%2C%22values%22%3A%5B10%5D%7D',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['memberships.list'].riskLevel).toBe('read');
});
it('memberships.list rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.memberships.list({
			teamId: 'editors',
			queries: ['{"method":"limit","values":[10]}'],
		}),
	).rejects.toThrow(/response/);
});

it('memberships.create sends POST and enforces the destructive risk level', async () => {
	const fixture = { $id: 'item_1' };
	const args: Parameters<typeof api.memberships.create>[0] = {
		teamId: 'editors',
		body: { userId: 'user_1', roles: ['editor'] },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 201 }));
	expect(await api.memberships.create(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/teams/editors/memberships',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['memberships.create'].riskLevel).toBe(
		'destructive',
	);
});
it('memberships.create rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.memberships.create({
			teamId: 'editors',
			body: { userId: 'user_1', roles: ['editor'] },
		}),
	).rejects.toThrow(/response/);
});

it('memberships.get sends GET and enforces the read risk level', async () => {
	const fixture = { $id: 'item_1' };
	const args: Parameters<typeof api.memberships.get>[0] = {
		teamId: 'editors',
		membershipId: 'member_1',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.memberships.get(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/teams/editors/memberships/member_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['memberships.get'].riskLevel).toBe('read');
});
it('memberships.get rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.memberships.get({ teamId: 'editors', membershipId: 'member_1' }),
	).rejects.toThrow(/response/);
});

it('memberships.update sends PATCH and enforces the destructive risk level', async () => {
	const fixture = { $id: 'item_1' };
	const args: Parameters<typeof api.memberships.update>[0] = {
		teamId: 'editors',
		membershipId: 'member_1',
		body: { roles: ['editor'] },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.memberships.update(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/teams/editors/memberships/member_1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['memberships.update'].riskLevel).toBe(
		'destructive',
	);
});
it('memberships.update rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.memberships.update({
			teamId: 'editors',
			membershipId: 'member_1',
			body: { roles: ['editor'] },
		}),
	).rejects.toThrow(/response/);
});

it('memberships.delete sends DELETE and enforces the destructive risk level', async () => {
	const fixture = { status: 204 };
	const args: Parameters<typeof api.memberships.delete>[0] = {
		teamId: 'editors',
		membershipId: 'member_1',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await api.memberships.delete(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/teams/editors/memberships/member_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['memberships.delete'].riskLevel).toBe(
		'destructive',
	);
});
it('memberships.delete rejects an unexpected acknowledgement', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 202 }));
	await expect(
		api.memberships.delete({ teamId: 'editors', membershipId: 'member_1' }),
	).rejects.toThrow(/response/);
});

it('users.list sends GET and enforces the read risk level', async () => {
	const fixture = { total: 1, users: [{ $id: 'item_1', status: true }] };
	const args: Parameters<typeof api.users.list>[0] = {
		queries: ['{"method":"limit","values":[10]}'],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.users.list(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/users?queries%5B0%5D=%7B%22method%22%3A%22limit%22%2C%22values%22%3A%5B10%5D%7D',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['users.list'].riskLevel).toBe('read');
});
it('users.list rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.users.list({ queries: ['{"method":"limit","values":[10]}'] }),
	).rejects.toThrow(/response/);
});

it('users.create sends POST and enforces the write risk level', async () => {
	const fixture = { $id: 'item_1', status: true };
	const args: Parameters<typeof api.users.create>[0] = {
		body: { userId: 'user_1', name: 'Sample' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 201 }));
	expect(await api.users.create(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://fra.cloud.appwrite.io/v1/users');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['users.create'].riskLevel).toBe('write');
});
it('users.create rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.users.create({ body: { userId: 'user_1', name: 'Sample' } }),
	).rejects.toThrow(/response/);
});

it('users.get sends GET and enforces the read risk level', async () => {
	const fixture = { $id: 'item_1', status: true };
	const args: Parameters<typeof api.users.get>[0] = { userId: 'user_1' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.users.get(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://fra.cloud.appwrite.io/v1/users/user_1');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['users.get'].riskLevel).toBe('read');
});
it('users.get rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.users.get({ userId: 'user_1' })).rejects.toThrow(/response/);
});

it('users.delete sends DELETE and enforces the destructive risk level', async () => {
	const fixture = { status: 204 };
	const args: Parameters<typeof api.users.delete>[0] = { userId: 'user_1' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await api.users.delete(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://fra.cloud.appwrite.io/v1/users/user_1');
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['users.delete'].riskLevel).toBe('destructive');
});
it('users.delete rejects an unexpected acknowledgement', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 202 }));
	await expect(api.users.delete({ userId: 'user_1' })).rejects.toThrow(
		/response/,
	);
});

it('users.updateLabels sends PUT and enforces the write risk level', async () => {
	const fixture = { $id: 'item_1', status: true };
	const args: Parameters<typeof api.users.updateLabels>[0] = {
		userId: 'user_1',
		body: { labels: ['member'] },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.users.updateLabels(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/users/user_1/labels',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['users.updateLabels'].riskLevel).toBe('write');
});
it('users.updateLabels rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.users.updateLabels({ userId: 'user_1', body: { labels: ['member'] } }),
	).rejects.toThrow(/response/);
});

it('users.listMemberships sends GET and enforces the read risk level', async () => {
	const fixture = { total: 1, memberships: [{ $id: 'item_1' }] };
	const args: Parameters<typeof api.users.listMemberships>[0] = {
		userId: 'user_1',
		queries: ['{"method":"limit","values":[10]}'],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.users.listMemberships(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/users/user_1/memberships?queries%5B0%5D=%7B%22method%22%3A%22limit%22%2C%22values%22%3A%5B10%5D%7D',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['users.listMemberships'].riskLevel).toBe('read');
});
it('users.listMemberships rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.users.listMemberships({
			userId: 'user_1',
			queries: ['{"method":"limit","values":[10]}'],
		}),
	).rejects.toThrow(/response/);
});

it('users.updateName sends PATCH and enforces the write risk level', async () => {
	const fixture = { $id: 'item_1', status: true };
	const args: Parameters<typeof api.users.updateName>[0] = {
		userId: 'user_1',
		body: { name: 'Sample' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.users.updateName(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/users/user_1/name',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['users.updateName'].riskLevel).toBe('write');
});
it('users.updateName rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.users.updateName({ userId: 'user_1', body: { name: 'Sample' } }),
	).rejects.toThrow(/response/);
});

it('users.updateStatus sends PATCH and enforces the destructive risk level', async () => {
	const fixture = { $id: 'item_1', status: true };
	const args: Parameters<typeof api.users.updateStatus>[0] = {
		userId: 'user_1',
		body: { status: true },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.users.updateStatus(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/users/user_1/status',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['users.updateStatus'].riskLevel).toBe(
		'destructive',
	);
});
it('users.updateStatus rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.users.updateStatus({ userId: 'user_1', body: { status: true } }),
	).rejects.toThrow(/response/);
});

it('webhooks.list sends GET and enforces the read risk level', async () => {
	const fixture = {
		total: 1,
		webhooks: [{ $id: 'item_1', name: 'Sample', enabled: true }],
	};
	const args: Parameters<typeof api.webhooks.list>[0] = {
		queries: ['{"method":"limit","values":[10]}'],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.webhooks.list(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/webhooks?queries%5B0%5D=%7B%22method%22%3A%22limit%22%2C%22values%22%3A%5B10%5D%7D',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['webhooks.list'].riskLevel).toBe('read');
});
it('webhooks.list rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.webhooks.list({ queries: ['{"method":"limit","values":[10]}'] }),
	).rejects.toThrow(/response/);
});

it('registers a webhook with the account signing key without returning it', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'appwrite');
		const app = createCorsair({
			plugins: [appwrite({ permissions: { mode: 'open' } })],
			database: db,
			kek: Buffer.alloc(32, 9).toString('base64'),
		}).appwrite;
		await app.keys.issue_new_dek();
		await app.keys.set_api_key(key);
		await app.keys.set_project_id('demo');
		await app.keys.set_region('fra');
		const body = {
			webhookId: 'events',
			name: 'Changes',
			events: ['users.*.update'],
			url: 'https://example.org/changes',
		};
		const secret = Buffer.alloc(32, 3).toString('hex');
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({ $id: 'events', secret, authPassword: 'private' }),
			)
			.mockResolvedValueOnce(Response.json({}));
		await expect(app.api.webhooks.create({ body })).rejects.toThrow();
		expect(wire).not.toHaveBeenCalled();
		await app.keys.set_webhook_signature(secret);
		expect(await app.api.webhooks.create({ body })).toEqual({ $id: 'events' });
		const [target, init] = wire.mock.calls[0]!;
		expect(String(target)).toBe('https://fra.cloud.appwrite.io/v1/webhooks');
		expect(init?.method).toBe('POST');
		expect(JSON.parse(String(init?.body))).toEqual({ ...body, secret });
		await expect(app.api.webhooks.create({ body })).rejects.toThrow(/response/);
	} finally {
		cleanup();
	}
});
it('webhooks.get sends GET and enforces the read risk level', async () => {
	const fixture = { $id: 'item_1', name: 'Sample', enabled: true };
	const args: Parameters<typeof api.webhooks.get>[0] = { webhookId: 'events' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.webhooks.get(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/webhooks/events',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['webhooks.get'].riskLevel).toBe('read');
});
it('webhooks.get rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.webhooks.get({ webhookId: 'events' })).rejects.toThrow(
		/response/,
	);
});

it('webhooks.update sends PUT and enforces the destructive risk level', async () => {
	const fixture = { $id: 'item_1', name: 'Sample', enabled: true };
	const args: Parameters<typeof api.webhooks.update>[0] = {
		webhookId: 'events',
		body: {
			name: 'Sample',
			url: 'https://example.org/events',
			events: ['users.*.update'],
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.webhooks.update(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/webhooks/events',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(appwriteEndpointMeta['webhooks.update'].riskLevel).toBe('destructive');
});
it('webhooks.update rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.webhooks.update({
			webhookId: 'events',
			body: {
				name: 'Sample',
				url: 'https://example.org/events',
				events: ['users.*.update'],
			},
		}),
	).rejects.toThrow(/response/);
});

it('webhooks.delete sends DELETE and enforces the destructive risk level', async () => {
	const fixture = { status: 204 };
	const args: Parameters<typeof api.webhooks.delete>[0] = {
		webhookId: 'events',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await api.webhooks.delete(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://fra.cloud.appwrite.io/v1/webhooks/events',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-Appwrite-Key')).toBe(key);
	expect(headers.get('X-Appwrite-Project')).toBe('demo');
	expect(init?.body).toBeUndefined();
	expect(appwriteEndpointMeta['webhooks.delete'].riskLevel).toBe('destructive');
});
it('webhooks.delete rejects an unexpected acknowledgement', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 202 }));
	await expect(api.webhooks.delete({ webhookId: 'events' })).rejects.toThrow(
		/response/,
	);
});

it('blocks mutations in readonly mode before transport', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const readonly = createCorsair({
		plugins: [
			appwrite({
				region: 'fra',
				projectId: 'demo',
				key,
				permissions: { mode: 'readonly' },
			}),
		],
	}).appwrite.api;
	await expect(
		readonly.databases.create({ body: { databaseId: 'main', name: 'Sample' } }),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
});
it('rejects unexpected fields without sending requests', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const valid: Parameters<typeof api.databases.create>[0] = {
		body: { databaseId: 'main', name: 'Sample' },
	};
	const bad = { ...valid, unexpected: true };
	await expect(api.databases.create(bad)).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});
it('does not replay an ambiguous write', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 503 }))
		.mockRejectedValueOnce(new Error(key));
	await expect(
		api.databases.create({ body: { databaseId: 'main', name: 'Sample' } }),
	).rejects.toMatchObject({ status: 503 });
	await expect(
		api.databases.create({ body: { databaseId: 'main', name: 'Sample' } }),
	).rejects.toThrow(/connection failed/);
	expect(wire).toHaveBeenCalledTimes(2);
});
it('retries temporary throttling using Retry-After', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(null, { status: 429, headers: { 'Retry-After': '0' } }),
		)
		.mockResolvedValueOnce(
			Response.json({
				total: 1,
				databases: [
					{ $id: 'item_1', name: 'Sample', enabled: true, status: 'active' },
				],
			}),
		);
	await expect(
		api.databases.list({ queries: ['{"method":"limit","values":[10]}'] }),
	).resolves.toEqual({
		total: 1,
		databases: [
			{ $id: 'item_1', name: 'Sample', enabled: true, status: 'active' },
		],
	});
	expect(wire).toHaveBeenCalledTimes(2);
});

it('keeps application columns named error and success after HTTP success', async () => {
	const result = {
		$id: 'row_1',
		$databaseId: 'main',
		$tableId: 'runs',
		error: 'check failed',
		success: false,
	};
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(result));
	expect(
		await api.rows.get({ databaseId: 'main', tableId: 'runs', rowId: 'row_1' }),
	).toEqual(result);
});
it('disallows an unfiltered batch delete before transport', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.rows.deleteMany({ databaseId: 'main', tableId: 'runs', queries: [] }),
	).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});
it('projects safe user and webhook fields from successful responses', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				$id: 'u',
				password: 'private',
				email: 'private',
				status: true,
			}),
		)
		.mockResolvedValueOnce(
			Response.json({
				$id: 'w',
				secret: 'private',
				url: 'private',
				authPassword: 'private',
				enabled: true,
			}),
		);
	expect(await api.users.get({ userId: 'u' })).toEqual({
		$id: 'u',
		status: true,
	});
	expect(await api.webhooks.get({ webhookId: 'w' })).toEqual({
		$id: 'w',
		enabled: true,
	});
});

const table = { databaseId: 'main', tableId: 'tasks' };
const limitQuery = JSON.stringify({ method: 'limit', values: [5] });
const titleFilter = {
	method: 'equal',
	attribute: 'title',
	values: ['example'],
};
it.each(
	[
		[limitQuery],
		['not-json'],
		[
			JSON.stringify(titleFilter),
			JSON.stringify({ method: 'or', values: [titleFilter, 'not-json'] }),
		],
		['{}'],
		['{"method":"equal","attribute":"title","values":[]}'],
		['{"method":"isNull"}'],
		[
			JSON.stringify({
				method: 'or',
				values: [titleFilter, { method: 'limit', values: [1] }],
			}),
		],
		[
			'select',
			'cursorBefore',
			'cursorAfter',
			'orderAsc',
			'orderDesc',
			'orderRandom',
			'offset',
		].map((method) =>
			JSON.stringify({ method, attribute: 'title', values: [1] }),
		),
	].map((queries) => ({ queries })),
)(
	'blocks unfiltered bulk mutations before dispatch (%#)',
	async ({ queries }) => {
		const wire = jest.spyOn(globalThis, 'fetch');
		await expect(
			api.rows.updateMany({
				...table,
				body: { data: { title: 'new' }, queries },
			}),
		).rejects.toThrow(/input/);
		await expect(api.rows.deleteMany({ ...table, queries })).rejects.toThrow(
			/input/,
		);
		expect(wire).not.toHaveBeenCalled();
	},
);
it('allows a limit alongside a compound row filter', async () => {
	const compound = JSON.stringify({
		method: 'and',
		values: [titleFilter, { method: 'isNull', attribute: 'done' }],
	});
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ total: 0, rows: [] }));
	await api.rows.deleteMany({ ...table, queries: [limitQuery, compound] });
	expect(
		new URL(String(wire.mock.calls[0]?.[0])).searchParams.get('queries[1]'),
	).toBe(compound);
});
it('preserves exact row integers at the JSON boundary', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(
				'{"$id":"one","$databaseId":"main","$tableId":"tasks","id":9007199254740993,"safe":9007199254740991,"nested":[-9223372036854775808,9223372036854775807],"text":"9007199254740992"}',
			),
		);
	await expect(api.rows.get({ ...table, rowId: 'one' })).resolves.toMatchObject(
		{
			id: '9007199254740993',
			safe: 9007199254740991,
			nested: ['-9223372036854775808', '9223372036854775807'],
			text: '9007199254740992',
		},
	);
});
it('preserves documented column settings and strips unknown response properties', async () => {
	const columns = [
		{
			key: 'title',
			type: 'varchar',
			status: 'available',
			default: 'draft',
			encrypt: true,
			size: 40,
		},
		{
			key: 'link',
			type: 'relationship',
			status: 'available',
			relatedTable: 'owners',
			relationType: 'oneToMany',
			onDelete: 'cascade',
			twoWay: true,
			twoWayKey: 'tasks',
			side: 'parent',
		},
		{
			key: 'amount',
			type: 'double',
			status: 'available',
			min: 0,
			max: 9.9,
			default: 1.2,
		},
		{ key: 'shape', type: 'point', status: 'available', default: [1, 2] },
		{
			key: 'role',
			type: 'string',
			format: 'enum',
			status: 'available',
			elements: ['a', 'b'],
			default: 'a',
		},
	];
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			total: columns.length,
			columns: columns.map((c) => ({ ...c, undocumented: true })),
		}),
	);
	await expect(api.columns.list(table)).resolves.toEqual({
		total: columns.length,
		columns,
	});
});
it('returns bucket permissions and image settings', async () => {
	const settings = {
		$id: 'demo',
		$permissions: ['read("any")'],
		compression: 'gzip',
		stripMetadata: true,
		transformations: false,
		totalSize: 21,
	};
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ ...settings, unexpected: true }));
	await expect(api.buckets.get({ bucketId: 'demo' })).resolves.toEqual(
		settings,
	);
});
it('cancels unexpected acknowledgements and keeps the status error if cleanup fails', async () => {
	const cancel = jest.fn().mockRejectedValue(new Error('cleanup failure'));
	const body = new ReadableStream<Uint8Array>({ cancel });
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(body, { status: 200 }));
	await expect(api.rows.delete({ ...table, rowId: 'one' })).rejects.toThrow(
		'Invalid Appwrite response status',
	);
	expect(cancel).toHaveBeenCalledTimes(1);
});

it.each(['and', 'or'])(
	'sends serialized %s filter children unchanged on both bulk mutations',
	async (method) => {
		const queries = [
			JSON.stringify({
				method,
				values: [
					JSON.stringify(titleFilter),
					JSON.stringify({
						method: 'or',
						values: [
							titleFilter,
							JSON.stringify({ method: 'isNull', attribute: 'done' }),
						],
					}),
				],
			}),
		];
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ total: 0, rows: [] }))
			.mockResolvedValueOnce(Response.json({ total: 0, rows: [] }));
		await api.rows.deleteMany({ ...table, queries });
		await api.rows.updateMany({
			...table,
			body: { data: { title: 'new' }, queries },
		});
		expect(
			new URL(String(wire.mock.calls[0]?.[0])).searchParams.get('queries[0]'),
		).toBe(queries[0]);
		expect(JSON.parse(String(wire.mock.calls[1]?.[1]?.body))).toEqual({
			data: { title: 'new' },
			queries,
		});
	},
);
it.each([
	'bad json',
	limitQuery,
	'null',
	JSON.stringify(JSON.stringify(titleFilter)),
])(
	'rejects invalid or nonfiltering serialized children (%#)',
	async (child) => {
		const queries = [
			JSON.stringify({
				method: 'or',
				values: [JSON.stringify(titleFilter), child],
			}),
		];
		const wire = jest.spyOn(globalThis, 'fetch');
		await expect(api.rows.deleteMany({ ...table, queries })).rejects.toThrow(
			/input/,
		);
		await expect(
			api.rows.updateMany({
				...table,
				body: { data: { title: 'new' }, queries },
			}),
		).rejects.toThrow(/input/);
		expect(wire).not.toHaveBeenCalled();
	},
);

it.each(['list', 'query'])(
	'preserves projected and aggregate results on rows.%s',
	async (method) => {
		const page = {
			total: 3,
			rows: [
				{ title: 'Welcome' },
				{ $id: 'one', count: 2 },
				{ 'author.name': 'Casey' },
			],
		};
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(page));
		const queries = [
			JSON.stringify({ method: 'distinct', attribute: 'title' }),
		];
		const result =
			method === 'list'
				? await api.rows.list({ ...table, queries })
				: await api.rows.query({ ...table, body: { queries } });
		expect(result).toEqual(page);
	},
);
it('keeps metadata mandatory for single rows and validates supplied projected IDs', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ title: 'Welcome' }))
		.mockResolvedValueOnce(
			Response.json({ total: 1, rows: [{ $id: false, title: 'Welcome' }] }),
		);
	await expect(api.rows.get({ ...table, rowId: 'one' })).rejects.toThrow(
		/response/,
	);
	await expect(api.rows.list(table)).rejects.toThrow(/response/);
});
it.each(['create', 'update'])(
	'sends exact signed int64 numbers on %s without converting descriptions',
	async (method) => {
		const min = '-9223372036854775808',
			max = '9223372036854775807';
		const body = {
			required: false,
			min,
			max,
			default: '9007199254740993',
			description: '9223372036854775807',
		};
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				new Response(
					'{"key":"count","type":"bigint","status":"available","min":-9223372036854775808,"max":9223372036854775807,"default":9007199254740993}',
				),
			);
		const result =
			method === 'create'
				? await api.columns.createBigInt({
						...table,
						body: { ...body, key: 'count' },
					})
				: await api.columns.updateBigInt({ ...table, key: 'count', body });
		expect(result).toMatchObject({ min, max, default: body.default });
		const sent = String(wire.mock.calls[0]?.[1]?.body);
		expect(sent).toContain('"min":-9223372036854775808');
		expect(sent).toContain('"max":9223372036854775807');
		expect(sent).toContain('"default":9007199254740993');
		expect(sent).toContain('"description":"9223372036854775807"');
	},
);
it('keeps safe integer and null settings, without treating ordinary row fields as integers', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ key: 'count', type: 'bigint', status: 'available' }),
		)
		.mockResolvedValueOnce(
			Response.json({ $id: 'one', $databaseId: 'main', $tableId: 'tasks' }),
		);
	const body = {
		required: false,
		min: null,
		max: Number.MAX_SAFE_INTEGER,
		default: null,
	};
	await api.columns.updateBigInt({ ...table, key: 'count', body });
	const data = { max: '9223372036854775807', default: '42' };
	await api.rows.create({ ...table, body: { rowId: 'one', data } });
	expect(JSON.parse(String(wire.mock.calls[0]?.[1]?.body))).toEqual(body);
	expect(JSON.parse(String(wire.mock.calls[1]?.[1]?.body)).data).toEqual(data);
});
it.each([
	'9223372036854775808',
	'-9223372036854775809',
	'01',
	'1e6',
	'3.5',
	'1,"min":1',
	'1\n',
	'',
	Number.MAX_SAFE_INTEGER + 1,
])(
	'rejects out-of-range or malformed BigInt settings before dispatch (%#)',
	async (value) => {
		const wire = jest.spyOn(globalThis, 'fetch');
		const body = { required: false, min: value, max: value, default: value };
		await expect(
			api.columns.createBigInt({ ...table, body: { ...body, key: 'count' } }),
		).rejects.toThrow(/input/);
		await expect(
			api.columns.updateBigInt({ ...table, key: 'count', body }),
		).rejects.toThrow(/input/);
		expect(wire).not.toHaveBeenCalled();
	},
);
