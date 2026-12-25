import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { portainer, portainerEndpointSchemas } from './index';
import type { Route } from './transport';

type Id = keyof typeof portainerEndpointSchemas;
type Case = {
	id: Id;
	// Arguments differ per operation.
	args: Record<string, unknown>;
	method: string;
	url: string;
	// Request and reply bodies differ per operation.
	body: unknown;
	encode: string;
	accept: string;
	status: number;
	// Request and reply bodies differ per operation.
	response: unknown;
	// Set when the plugin leaves something out of the reply on purpose.
	expected?: unknown;
	risk: string;
	/** Every request of an operation that takes several or builds its own. The case itself shows the one that counts. */
	steps?: Step[];
};
type Step = Pick<Case, 'method' | 'url' | 'body' | 'accept' | 'status'> & {
	// Reply bodies differ per operation. A reply that is no JSON is text, or bytes as base64.
	response?: unknown;
	text?: string;
	base64?: string;
	headers?: Record<string, string>;
};
// wire.json is made from the API reference, not from the plugin's routes.
const every: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire.json'), 'utf8'),
);
const wire = every.filter((c) => !c.steps);
// Request and reply bodies differ per operation.
const examples: { id: Id; input?: unknown; output?: unknown }[] = JSON.parse(
	readFileSync(join(__dirname, 'examples.json'), 'utf8'),
);
const options = { baseUrl: 'https://portainer.example.org', key: 'fixture' };
const plugin = portainer({ ...options, permissions: { mode: 'open' } });
// The cases name operations as text, so the typed tree is read by name.
const api = createCorsair({ plugins: [plugin] }).portainer
	.api as unknown as Record<
	string,
	Record<string, (args: unknown) => Promise<unknown>>
>;
// The cases name operations as text, so the typed tree is read by name.
const call = (id: string, args: unknown) => {
	const [group, verb] = id.split('.');
	return api[group!]![verb!]!(args);
};
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});

async function sent(init: RequestInit | undefined) {
	const body = init?.body;
	if (body === undefined || body === null) return null;
	if (typeof body === 'string') {
		try {
			return JSON.parse(body);
		} catch {
			return body;
		}
	}
	if (body instanceof URLSearchParams) return [...body];
	if (body instanceof FormData)
		return Promise.all(
			[...body].map(async ([name, value]) => [
				name,
				typeof value === 'string'
					? value
					: [value.name, value.type, await value.text()],
			]),
		);
	return Buffer.from(body as Uint8Array).toString('utf8');
}
// How a form carries one value, by the rules in the API reference.
// Form values differ per operation, and each part is a name with its text or file.
function form(name: string, value: unknown): unknown[] {
	if (value === null || value === undefined) return [];
	if (Array.isArray(value)) return value.flatMap((v) => form(`${name}[]`, v));
	if (typeof value !== 'object') return [[name, String(value)]];
	const file = value as {
		base64?: string;
		filename: string;
		contentType: string;
	};
	if (file.base64)
		return [
			[
				name,
				[
					file.filename,
					file.contentType,
					Buffer.from(file.base64, 'base64').toString('utf8'),
				],
			],
		];
	return Object.entries(value).flatMap(([k, v]) => form(`${name}[${k}]`, v));
}

const isPlain = (c: Pick<Case, 'accept' | 'response'>) =>
	typeof c.response === 'string' && c.accept !== 'application/json';
const answer = (c: Case | Step) =>
	new Response(
		'base64' in c
			? Buffer.from(String(c.base64), 'base64')
			: 'text' in c
				? c.text
				: c.response === null
					? null
					: 'risk' in c && isPlain(c)
						? String(c.response)
						: JSON.stringify(c.response),
		{
			status: c.status,
			headers: 'headers' in c ? c.headers : { 'Content-Type': c.accept },
		},
	);

it.each(wire)('$id sends $method $url', async (c) => {
	const plain = isPlain(c);
	mock.mockResolvedValueOnce(answer(c));
	const reply = await call(c.id, c.args);
	expect(mock).toHaveBeenCalledTimes(1);
	const [address, init] = mock.mock.calls[0]!;
	const url = new URL(String(address));
	const wanted = new URL(c.url);
	expect(url.origin + url.pathname).toBe(wanted.origin + wanted.pathname);
	expect([...url.searchParams].sort()).toEqual([...wanted.searchParams].sort());
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('error');
	const headers = new Headers(init?.headers);
	for (const [name, value] of Object.entries({ 'X-API-KEY': 'fixture' }))
		expect(headers.get(name)).toBe(value);
	expect(headers.get('Accept')).toBe(c.accept);
	expect(headers.get('Content-Type')).toBe(
		c.encode === 'json' ? 'application/json' : null,
	);
	expect(await sent(init)).toEqual(
		['form', 'multipart'].includes(c.encode)
			? Object.entries(c.body as object).flatMap(([k, v]) => form(k, v))
			: c.body,
	);
	if (plain && !c.expected && typeof reply === 'object')
		expect(reply).toMatchObject({ byteLength: 5, contentType: c.accept });
	else expect(reply).toEqual(c.expected ?? c.response);
	expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
});

it('covers every operation', () => {
	expect(every.map((c) => c.id).sort()).toEqual(
		Object.keys(portainerEndpointSchemas).sort(),
	);
});

it.each(every.filter((c) => c.steps))(
	'$id sends its requests in order',
	async (c) => {
		const steps = c.steps!;
		// The time and the waits between two requests are fixed here.
		const now = globalThis.setTimeout;
		const fixed = [
			jest.spyOn(Date, 'now').mockReturnValue(1_800_000_000_000),
			jest
				.spyOn(globalThis, 'setTimeout')
				.mockImplementation((then: () => void) => now(then, 0)),
		];
		for (const step of steps) mock.mockResolvedValueOnce(answer(step));
		try {
			const reply = await call(c.id, c.args);
			expect(reply).toEqual(c.expected);
		} finally {
			for (const one of fixed) one.mockRestore();
		}
		expect(
			await Promise.all(
				mock.mock.calls.map(async ([url, init]) => ({
					method: init?.method,
					url: String(url),
					body: await sent(init),
					accept: new Headers(init?.headers).get('Accept'),
				})),
			),
		).toEqual(
			steps.map(({ method, url, body, accept }) => ({
				method,
				url,
				body,
				accept,
			})),
		);
		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
	},
);

it('accepts every example in the API reference', () => {
	for (const example of examples) {
		const io = 'input' in example ? 'input' : 'output';
		// Read as plain schemas: the union of every operation is too large to infer.
		const schema: z.ZodType = portainerEndpointSchemas[example.id][io];
		const parsed = schema.safeParse(example[io]);
		if (!parsed.success)
			throw new Error(
				`${example.id} ${io}: ${JSON.stringify(parsed.error.issues[0])}`,
			);
	}
});

it('refuses an unknown argument and a path that leaves its place', async () => {
	for (const c of every) {
		await expect(call(c.id, { ...c.args, notAField: 1 })).rejects.toThrow(
			'notAField',
		);
		for (const name of Object.keys(c.args).filter((n) =>
			PATHS[c.id]?.includes(n),
		))
			for (const bad of [
				'..',
				'.',
				'a/b',
				'a\\b',
				'',
				'a\nb',
				'a%2Fb',
				'a%252Fb',
				'a?b',
				'a#b',
				'a b',
			])
				await expect(call(c.id, { ...c.args, [name]: bad })).rejects.toThrow(
					name,
				);
	}
	expect(mock).not.toHaveBeenCalled();
});

it('takes a change without an answer as done, and says when it cannot read one', async () => {
	const quiet = wire.filter(
		(c) => c.risk !== 'read' && (routes[c.id] as Route).empty,
	);
	expect(quiet.length).toBeGreaterThan(0);
	for (const c of quiet) {
		for (const body of ['', ' \n', '{}', '[]', 'null']) {
			mock.mockResolvedValueOnce(new Response(body));
			await expect(call(c.id, c.args)).resolves.toBeDefined();
		}
		for (const [body, words] of [
			['<html></html>', 'its reply could not be read'],
			['{"id":', 'its reply could not be read'],
			...[
				'false',
				'true',
				'0',
				'["done"]',
				'{"status":"rejected"}',
				'{"message":"Not saved"}',
			].map((odd) => [odd, 'its reply has a shape'] as const),
			['"Failed"', 'its reply has a shape'],
			['{"error":"private"}', 'the answer reports an error'],
		] as const) {
			mock.mockResolvedValueOnce(new Response(body));
			const error: Error = await call(c.id, c.args).then(
				() => new Error('no failure'),
				(e) => e,
			);
			expect(error.message).toContain(words);
			expect(error.message).toContain('Check the outcome before retrying.');
			expect(error.message).not.toContain('private');
		}
	}
});

it('takes no odd answer to a change for its result', async () => {
	const odd = [
		{},
		{ status: 'rejected' },
		{ message: 'Not saved' },
		false,
		0,
		'Failed',
	];
	for (const c of every.filter((v) => v.risk !== 'read')) {
		// Read as plain schemas: the union of every operation is too large to infer.
		const schema: z.ZodType = portainerEndpointSchemas[c.id].output;
		expect(odd.filter((body) => schema.safeParse(body).success)).toEqual([]);
	}
	for (const c of wire.filter(
		(v) => v.risk !== 'read' && !(routes[v.id] as Route).empty,
	))
		for (const body of odd) {
			mock.mockResolvedValueOnce(Response.json(body));
			await expect(call(c.id, c.args)).rejects.toThrow(
				'Check the outcome before retrying.',
			);
		}
});

it('says what went wrong without repeating the reply', async () => {
	const c = wire.find((v) => v.risk !== 'read') ?? wire[0]!;
	for (const [status, words] of [
		[401, 'credentials'],
		[404, 'no such record'],
		[503, 'server had a fault'],
	] as const) {
		mock.mockResolvedValueOnce(
			new Response('private customer text', { status }),
		);
		const error = await call(c.id, c.args).then(
			() => undefined,
			(e: Error) => e,
		);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, body: undefined });
		expect(error!.message).toContain(words);
		expect(error!.message).not.toContain('private');
	}
});

it('takes no refusal inside a good status for a result', async () => {
	for (const c of wire) {
		const route: Route = routes[c.id];
		for (const body of [
			{ success: false },
			{ ok: false },
			...(route.mixed ? [] : [{ error: 'private' }, { errors: ['private'] }]),
		]) {
			mock.mockResolvedValueOnce(Response.json(body));
			const error: Error = await call(c.id, c.args).then(
				() => new Error('no failure'),
				(e) => e,
			);
			expect(error.message).toContain('the answer reports an error');
			expect(error.message).not.toContain('private');
		}
	}
});

it('warns about an unclear write and hides the cause', async () => {
	for (const c of wire.filter((v) => v.risk !== 'read')) {
		mock.mockRejectedValueOnce(new Error('private address'));
		const error: Error = await call(c.id, c.args).then(
			() => new Error('no failure'),
			(e) => e,
		);
		expect(error.message).toContain('Check the outcome before retrying.');
		expect(error.message).not.toContain('private');
	}
});

const build = (ctx: object) =>
	Promise.resolve(
		plugin.keyBuilder!(
			{ tenantId: 'default', authType: 'api_key', ...ctx } as never,
			'endpoint',
		),
	);
it('uses options only for the default account and refuses a broken key', async () => {
	const stored = await build({
		hasExplicitAccount: false,
		keys: {
			get_base_url: async () => 'https://a.example',
			get_api_key: async () => 'stored',
		},
	});
	expect(JSON.parse(String(stored))).toMatchObject({ key: 'stored' });
	for (const scope of [
		{},
		{ hasExplicitAccount: true },
		{ hasExplicitAccount: false, tenantId: 'other' },
	])
		await expect(build(scope)).rejects.toThrow();
	// The address is good here, so only the key can be at fault.
	await expect(
		build({
			hasExplicitAccount: false,
			keys: {
				get_base_url: async () => 'https://a.example',
				get_api_key: async () => 'a\nb',
			},
		}),
	).rejects.toThrow('api_key');
	expect(mock).not.toHaveBeenCalled();
});

const PATHS: Partial<Record<Id, readonly string[]>> = {
	'customTemplates.get': ['templateId'],
	'customTemplates.update': ['templateId'],
	'customTemplates.delete': ['templateId'],
	'customTemplates.getFile': ['templateId'],
	'containers.recreate': ['environmentId', 'containerId'],
	'docker.getSummary': ['environmentId'],
	'images.list': ['environmentId'],
	'environmentGroups.update': ['groupId'],
	'environmentGroups.delete': ['groupId'],
	'environmentGroups.addEnvironment': ['groupId', 'environmentId'],
	'environmentGroups.removeEnvironment': ['groupId', 'environmentId'],
	'environments.get': ['environmentId'],
	'environments.update': ['environmentId'],
	'environments.setAccess': ['environmentId'],
	'environments.delete': ['environmentId'],
	'services.redeploy': ['environmentId'],
	'helm.listReleases': ['environmentId'],
	'helm.install': ['environmentId'],
	'helm.getRelease': ['environmentId', 'release'],
	'helm.uninstall': ['environmentId', 'release'],
	'helm.listRevisions': ['environmentId', 'release'],
	'helm.rollback': ['environmentId', 'release'],
	'environments.refresh': ['environmentId'],
	'kubernetes.listApplications': ['environmentId'],
	'kubernetes.listConfigMaps': ['environmentId'],
	'kubernetes.listCronJobs': ['environmentId'],
	'kubernetes.deleteCronJobs': ['environmentId'],
	'kubernetes.getSummary': ['environmentId'],
	'kubernetes.listIngresses': ['environmentId'],
	'kubernetes.deleteIngresses': ['environmentId'],
	'kubernetes.listJobs': ['environmentId'],
	'kubernetes.deleteJobs': ['environmentId'],
	'kubernetes.getNodeUsage': ['environmentId'],
	'kubernetes.listNamespaces': ['environmentId'],
	'kubernetes.createNamespace': ['environmentId'],
	'kubernetes.deleteNamespaces': ['environmentId'],
	'kubernetes.listDeployments': ['environmentId', 'namespace'],
	'kubernetes.deleteDeployment': ['environmentId', 'namespace', 'deployment'],
	'kubernetes.rollbackDeployment': ['environmentId', 'namespace', 'deployment'],
	'kubernetes.scaleDeployment': ['environmentId', 'namespace', 'deployment'],
	'kubernetes.listEvents': ['environmentId', 'namespace'],
	'kubernetes.listPods': ['environmentId', 'namespace'],
	'kubernetes.deletePod': ['environmentId', 'namespace', 'pod'],
	'kubernetes.getPodLogs': ['environmentId', 'namespace', 'pod'],
	'kubernetes.listNodes': ['environmentId'],
	'kubernetes.listVolumeClaims': ['environmentId'],
	'kubernetes.deleteVolumeClaims': ['environmentId'],
	'kubernetes.listSecrets': ['environmentId'],
	'kubernetes.listServices': ['environmentId'],
	'kubernetes.deleteServices': ['environmentId'],
	'kubernetes.getVersion': ['environmentId'],
	'registries.update': ['registryId'],
	'registries.delete': ['registryId'],
	'accessControls.update': ['controlId'],
	'accessControls.delete': ['controlId'],
	'stacks.get': ['stackId'],
	'stacks.update': ['stackId'],
	'stacks.delete': ['stackId'],
	'stacks.getFile': ['stackId'],
	'stacks.redeployFromGit': ['stackId'],
	'stacks.start': ['stackId'],
	'stacks.stop': ['stackId'],
	'tags.delete': ['tagId'],
	'teams.removeMember': ['membershipId'],
	'teams.rename': ['teamId'],
	'teams.delete': ['teamId'],
	'teams.listMembers': ['teamId'],
	'users.setRole': ['userId'],
	'users.delete': ['userId'],
	'users.listAccess': ['userId'],
	'docker.getInfo': ['environmentId'],
	'docker.listEvents': ['environmentId'],
	'containers.list': ['environmentId'],
	'containers.get': ['environmentId', 'containerId'],
	'containers.getLogs': ['environmentId', 'containerId'],
	'containers.getUsage': ['environmentId', 'containerId'],
	'containers.create': ['environmentId'],
	'containers.start': ['environmentId', 'containerId'],
	'containers.stop': ['environmentId', 'containerId'],
	'containers.restart': ['environmentId', 'containerId'],
	'containers.kill': ['environmentId', 'containerId'],
	'containers.pause': ['environmentId', 'containerId'],
	'containers.unpause': ['environmentId', 'containerId'],
	'containers.rename': ['environmentId', 'containerId'],
	'containers.setLimits': ['environmentId', 'containerId'],
	'containers.runCommand': ['environmentId', 'containerId'],
	'containers.delete': ['environmentId', 'containerId'],
	'containers.deleteStopped': ['environmentId'],
	'images.pull': ['environmentId'],
	'images.delete': ['environmentId', 'imageId'],
	'images.deleteUnused': ['environmentId'],
	'volumes.list': ['environmentId'],
	'volumes.create': ['environmentId'],
	'volumes.delete': ['environmentId', 'volume'],
	'volumes.deleteUnused': ['environmentId'],
	'networks.list': ['environmentId'],
	'networks.get': ['environmentId', 'networkId'],
	'networks.delete': ['environmentId', 'networkId'],
	'networks.create': ['environmentId'],
	'networks.connect': ['environmentId', 'networkId'],
	'networks.disconnect': ['environmentId', 'networkId'],
	'networks.deleteUnused': ['environmentId'],
	'services.list': ['environmentId'],
	'services.get': ['environmentId', 'serviceId'],
	'services.delete': ['environmentId', 'serviceId'],
	'services.getLogs': ['environmentId', 'serviceId'],
	'services.scale': ['environmentId', 'serviceId'],
	'services.listTasks': ['environmentId'],
	'services.listNodes': ['environmentId'],
};
