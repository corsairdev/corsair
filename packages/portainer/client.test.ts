import { send, server } from './client';
import type { routes } from './endpoints/routes';
import {
	portainerEndpointInputSchemas as inputs,
	portainerEndpointOutputSchemas as outputs,
} from './index';
import type { Raw } from './transport';

const ORIGIN = 'https://portainer.example.org';
const options = JSON.stringify({ baseUrl: ORIGIN, key: 'fixture' });
type Id = keyof typeof routes;
// Each test checks its own body.
let calls: { method?: string; url: string; body: Raw }[];
let replies: Response[];
// Some replies are broken on purpose.
const json = (body: Raw, status = 200) =>
	new Response(JSON.stringify(body), { status });
const done = () => new Response(null, { status: 204 });
const failure = async (call: Promise<Raw>): Promise<Error> =>
	call.then(
		() => {
			throw new Error('The call was expected to fail');
		},
		(error) => error,
	);
const run = (id: Id, args: object) => send(options, id, { ...args });

beforeEach(() => {
	calls = [];
	replies = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
		const { body } = init ?? {};
		let read: Raw = body;
		if (typeof body === 'string')
			try {
				read = JSON.parse(body);
			} catch {}
		calls.push({
			method: init?.method,
			url: String(url).replace(ORIGIN, ''),
			body: read,
		});
		return replies.shift() ?? Promise.reject(new Error('offline'));
	});
});
afterEach(() => jest.restoreAllMocks());

const HOME = '/api/endpoints/1/docker';
/** Output of a program, as Docker frames it. */
const frame = (stream: number, text: string) => {
	const head = Buffer.alloc(8);
	head[0] = stream;
	head.writeUInt32BE(Buffer.byteLength(text), 4);
	return Buffer.concat([head, Buffer.from(text)]);
};
const bytes = (...parts: Buffer[]) =>
	new Response(new Uint8Array(Buffer.concat(parts)));
const query = (url: string) =>
	Object.fromEntries(new URL(url, ORIGIN).searchParams);

test.each([
	['https://portainer.example.org', 'https://portainer.example.org'],
	['portainer.example.org/', 'https://portainer.example.org'],
	['https://portainer.example.org/#!/home', 'https://portainer.example.org'],
	[
		'https://portainer.example.org:9443/#!/1/docker/containers',
		'https://portainer.example.org:9443',
	],
	['https://example.org/portainer/api/', 'https://example.org/portainer'],
	['http://localhost:9000', 'http://localhost:9000'],
])('reads the server address %s', (raw, expected) => {
	expect(server(raw)).toBe(expected);
});

test.each([
	'http://portainer.example.org',
	'https://user:pass@portainer.example.org',
	'https://portainer.example.org\\@evil.example',
	'ftp://portainer.example.org',
	'https://',
])('refuses the server address %s', (raw) => {
	expect(() => server(raw)).toThrow('Invalid server URL');
});

// One call each: what the agent gives, and what the server gets.
const plain: [Id, object, string, object, Raw][] = [
	[
		'containers.list',
		{ environmentId: 1, all: true, name: 'web', stack: 'shop' },
		`GET ${HOME}/containers/json`,
		{
			all: 'true',
			filters: '{"name":["web"],"label":["com.docker.compose.project=shop"]}',
		},
		undefined,
	],
	[
		'containers.list',
		{ environmentId: 1 },
		`GET ${HOME}/containers/json`,
		{},
		undefined,
	],
	[
		'containers.getUsage',
		{ environmentId: 1, containerId: 'web' },
		`GET ${HOME}/containers/web/stats`,
		{ stream: 'false' },
		undefined,
	],
	[
		'images.deleteUnused',
		{ environmentId: 1, all: false },
		`POST ${HOME}/images/prune`,
		{ filters: '{"dangling":["true"]}' },
		undefined,
	],
	[
		'images.deleteUnused',
		{ environmentId: 1, all: true },
		`POST ${HOME}/images/prune`,
		{ filters: '{"dangling":["false"]}' },
		undefined,
	],
	[
		'volumes.deleteUnused',
		{ environmentId: 1, all: false },
		`POST ${HOME}/volumes/prune`,
		{ filters: '{"all":["false"]}' },
		undefined,
	],
	[
		'volumes.deleteUnused',
		{ environmentId: 1, all: true },
		`POST ${HOME}/volumes/prune`,
		{ filters: '{"all":["true"]}' },
		undefined,
	],
	[
		'volumes.list',
		{ environmentId: 1, unused: true },
		`GET ${HOME}/volumes`,
		{ filters: '{"dangling":["true"]}' },
		undefined,
	],
	[
		'services.listTasks',
		{ environmentId: 1, serviceId: 'abc', running: true },
		`GET ${HOME}/tasks`,
		{ filters: '{"service":["abc"],"desired-state":["running"]}' },
		undefined,
	],
	[
		'networks.create',
		{ environmentId: 1, Name: 'shop', subnet: '10.2.0.0/24' },
		`POST ${HOME}/networks/create`,
		{},
		{ Name: 'shop', IPAM: { Config: [{ Subnet: '10.2.0.0/24' }] } },
	],
	['customTemplates.list', {}, 'GET /api/custom_templates', {}, undefined],
	[
		'environments.list',
		{ search: 'a' },
		'GET /api/endpoints',
		{ limit: '100', search: 'a' },
		undefined,
	],
	[
		'stacks.create',
		{
			environmentId: 1,
			Name: 'shop',
			StackFileContent: 'services: {}',
			variables: { A: 'b', PORT: 8080, DEBUG: false },
		},
		'POST /api/stacks/create/standalone/string',
		{ endpointId: '1' },
		{
			Name: 'shop',
			StackFileContent: 'services: {}',
			Env: [
				{ name: 'A', value: 'b' },
				{ name: 'PORT', value: '8080' },
				{ name: 'DEBUG', value: 'false' },
			],
		},
	],
	[
		'stacks.createOnSwarm',
		{
			environmentId: 1,
			Name: 'shop',
			SwarmID: 'x',
			StackFileContent: 'services: {}',
		},
		'POST /api/stacks/create/swarm/string',
		{ endpointId: '1' },
		{ Name: 'shop', SwarmID: 'x', StackFileContent: 'services: {}', Env: [] },
	],
	[
		'stacks.createFromGit',
		{ environmentId: 1, Name: 'shop', RepositoryURL: 'https://example.org/a' },
		'POST /api/stacks/create/standalone/repository',
		{ endpointId: '1' },
		{ Name: 'shop', RepositoryURL: 'https://example.org/a', Env: [] },
	],
	[
		'stacks.createOnKubernetes',
		{
			environmentId: 2,
			StackName: 'shop',
			Namespace: 'shop',
			StackFileContent: 'kind: Pod',
		},
		'POST /api/stacks/create/kubernetes/string',
		{ endpointId: '2' },
		{
			StackName: 'shop',
			Namespace: 'shop',
			StackFileContent: 'kind: Pod',
			ComposeFormat: false,
		},
	],
	[
		'kubernetes.createNamespace',
		{ environmentId: 2, Name: 'shop', memory: '1Gi' },
		'POST /api/kubernetes/2/namespaces',
		{},
		{ Name: 'shop', ResourceQuota: { enabled: true, memory: '1Gi', cpu: '0' } },
	],
	[
		'kubernetes.createNamespace',
		{ environmentId: 2, Name: 'shop' },
		'POST /api/kubernetes/2/namespaces',
		{},
		{ Name: 'shop', ResourceQuota: { enabled: false, memory: '0', cpu: '0' } },
	],
	[
		'kubernetes.listApplications',
		{ environmentId: 2, namespace: 'shop' },
		'GET /api/kubernetes/2/applications',
		{ namespace: 'shop', nodeName: '' },
		undefined,
	],
	[
		'kubernetes.listSecrets',
		{ environmentId: 2 },
		'GET /api/kubernetes/2/secrets',
		{ isUsed: 'true' },
		undefined,
	],
	[
		'kubernetes.listConfigMaps',
		{ environmentId: 2 },
		'GET /api/kubernetes/2/configmaps',
		{ isUsed: 'true' },
		undefined,
	],
	[
		'registries.update',
		{ registryId: 3, Username: 'kim', Password: 'made-up' },
		'PUT /api/registries/3',
		{},
		{ Username: 'kim', Password: 'made-up', Authentication: true },
	],
	[
		'registries.update',
		{ registryId: 3, Name: 'Team' },
		'PUT /api/registries/3',
		{},
		{ Name: 'Team' },
	],
];
// Replies as the server gives them. The rest are lists.
const REPLIES: Partial<Record<Id, Raw>> = {
	'containers.list': [
		{
			Id: 'c1',
			Names: ['/web'],
			Image: 'nginx:1',
			State: 'running',
			Status: 'Up 2 hours',
		},
	],
	'containers.getUsage': {
		id: 'c1',
		name: '/web',
		memory_stats: { usage: 5_000_000, limit: 100_000_000 },
	},
	'images.deleteUnused': {
		ImagesDeleted: [{ Deleted: 'sha256:0f1e' }],
		SpaceReclaimed: 100,
	},
	'volumes.deleteUnused': { VolumesDeleted: ['old'], SpaceReclaimed: 100 },
	'volumes.list': {
		Volumes: [{ Name: 'shop_data', Driver: 'local' }],
		Warnings: null,
	},
	'services.listTasks': [
		{
			ID: 't1',
			ServiceID: 'abc',
			DesiredState: 'running',
			Status: { State: 'running' },
		},
	],
	'networks.create': { Id: 'n1', Warning: '' },
	'environments.list': [{ Id: 1, Name: 'workshop', Type: 1, Status: 1 }],
	'customTemplates.list': [
		{ Id: 2, Title: 'Web server', Type: 2, Platform: 1 },
	],
	'stacks.create': { Id: 4, Name: 'shop', Type: 2, EndpointId: 1, Status: 3 },
	'stacks.createOnSwarm': {
		Id: 5,
		Name: 'shop',
		Type: 1,
		EndpointId: 1,
		Status: 3,
	},
	'stacks.createFromGit': {
		Id: 6,
		Name: 'shop',
		Type: 2,
		EndpointId: 1,
		Status: 3,
	},
	'stacks.createOnKubernetes': { Output: '' },
	'kubernetes.createNamespace': {
		metadata: { name: 'shop' },
		status: { phase: 'Active' },
	},
	'kubernetes.listApplications': [
		{
			Id: 'a1',
			Name: 'web',
			ResourcePool: 'shop',
			Image: 'nginx:1',
			RunningPodsCount: 1,
			TotalPodsCount: 1,
		},
	],
	'kubernetes.listSecrets': [
		{ Name: 'shop', Namespace: 'shop', SecretType: 'Opaque' },
	],
	'kubernetes.listConfigMaps': [{ Name: 'shop', Namespace: 'shop' }],
	'registries.update': {
		Id: 3,
		Name: 'Team',
		Type: 3,
		URL: 'registry.example.org',
		Authentication: true,
		Username: 'kim',
	},
};
test.each(plain)('%s sends %j', async (id, args, call, asked, body) => {
	replies = [json(REPLIES[id] ?? [])];
	expect(inputs[id].safeParse(args).error).toBeUndefined();
	expect(outputs[id].safeParse(await run(id, args)).error).toBeUndefined();
	expect(calls).toHaveLength(1);
	const [{ method, url, body: sent }] = calls as [(typeof calls)[number]];
	expect(`${method} ${url.split('?')[0]}`).toBe(call);
	expect(query(url)).toEqual(asked);
	expect(sent).toEqual(body);
});

const removals = [
	['Jobs', 'jobs', '/api/kubernetes/2/jobs/delete', { shop: ['a', 'b'] }],
	[
		'CronJobs',
		'cron_jobs',
		'/api/kubernetes/2/cron_jobs/delete',
		{ shop: ['a', 'b'] },
	],
	[
		'Services',
		'services',
		'/api/kubernetes/2/services/delete',
		{ shop: ['a', 'b'] },
	],
	[
		'Ingresses',
		'ingresses',
		'/api/kubernetes/2/ingresses/delete',
		{ shop: ['a', 'b'] },
	],
	[
		'VolumeClaims',
		'persistent_volume_claims',
		'/api/kubernetes/2/persistent_volume_claims/delete',
		[
			{ name: 'a', namespace: 'shop' },
			{ name: 'b', namespace: 'shop' },
		],
	],
	['Namespaces', 'namespaces', '/api/kubernetes/2/namespaces', ['a', 'b']],
] as const;
test.each(removals)(
	'deletes %s of a cluster only when all of them are there',
	async (kind, list, url, body) => {
		const id = `kubernetes.delete${kind}` as const;
		const args = {
			environmentId: 2,
			...(kind !== 'Namespaces' && { namespace: 'shop' }),
			names: ['a', 'b'],
		};
		expect(inputs[id].safeParse(args).error).toBeUndefined();
		const item = (name: string, namespace = 'shop') =>
			kind === 'VolumeClaims'
				? { name, namespace }
				: {
						Id: `${name}-uid`,
						Name: name,
						Namespace: namespace,
						IsSystem: false,
					};
		replies = [
			json([item('a'), item('b'), item('c')]),
			kind === 'Namespaces' ? json(['a', 'b']) : done(),
			json({ items: [] }),
		];
		// A name given twice is one thing.
		expect(await run(id, { ...args, names: ['a', 'b', 'a'] })).toBeNull();
		expect(calls).toHaveLength(kind === 'Jobs' ? 3 : 2);
		expect(calls[0]!.url).toBe(
			`/api/kubernetes/2/${list}${kind === 'Jobs' ? '?includeCronJobChildren=true' : ''}`,
		);
		expect(calls[1]).toEqual({
			method: kind === 'Namespaces' ? 'DELETE' : 'POST',
			url,
			body,
		});
		const other = kind === 'Namespaces' ? [] : [item('b', 'other')];
		for (const there of [[item('a'), ...other], [], null, {}]) {
			calls = [];
			replies = [json(there), done()];
			expect((await failure(run(id, args))).message).toContain(
				'Nothing was changed',
			);
			expect(calls).toHaveLength(1);
		}
		// The server stops at the first fault, and some are gone by then.
		for (const [left, words] of [
			[[item('b')], 'Gone already: a. Still there: b.'],
			[[], 'Gone already: a, b. Still there: none.'],
			[[item('a'), item('b')], 'All of them are still there.'],
			[{}, `see kubernetes.list${kind}`],
		] as const) {
			replies = [
				json([item('a'), item('b')]),
				json({ message: 'private' }, 500),
				json(left),
			];
			const error = await failure(run(id, args));
			expect(error).toMatchObject({ status: 500 });
			expect(error.message).toContain(words);
			expect(error.message).not.toContain('private');
		}
		if (kind === 'Namespaces') return;
		for (const namespace of ['kube-system', 'portainer']) {
			calls = [];
			expect(
				(await failure(run(id, { ...args, namespace }))).message,
			).toContain('belongs to the cluster or to Portainer');
			expect(calls).toEqual([]);
		}
	},
);

test('namespaces of the cluster stay, and the server has to name the ones it took', async () => {
	const args = { environmentId: 2, names: ['shop', 'other'] };
	const shop = { Name: 'shop', IsSystem: false, IsDefault: false };
	for (const other of [
		{ IsSystem: true },
		{ IsSystem: undefined },
		{ IsSystem: false, IsDefault: true },
		{ Name: 'portainer', IsSystem: false },
		{ Name: 'default', IsSystem: false },
	]) {
		calls = [];
		const second = { Name: 'other', ...other };
		replies = [json([shop, second]), json([])];
		expect(
			(
				await failure(
					run('kubernetes.deleteNamespaces', {
						...args,
						names: ['shop', second.Name],
					}),
				)
			).message,
		).toContain(
			`${second.Name} belongs to the cluster or to Portainer and stays. Nothing was changed`,
		);
		expect(calls).toHaveLength(1);
	}
	for (const odd of [['shop'], [], {}, null]) {
		replies = [json([shop, { ...shop, Name: 'other' }]), json(odd)];
		expect(
			(await failure(run('kubernetes.deleteNamespaces', args))).message,
		).toContain('Check the outcome with kubernetes.listNamespaces');
	}
	// One that is on its way out counts as gone.
	replies = [
		json([shop, { ...shop, Name: 'other' }]),
		json({}, 500),
		json([
			{ ...shop, Status: { phase: 'Terminating' } },
			{ ...shop, Name: 'other' },
		]),
	];
	expect(
		(await failure(run('kubernetes.deleteNamespaces', args))).message,
	).toContain('Gone already: shop. Still there: other.');
});

test('deleting a job ends its pods', async () => {
	const args = { environmentId: 2, namespace: 'shop', names: ['import'] };
	const jobs = [{ Id: 'uid-1', Name: 'import', Namespace: 'shop' }];
	const pods = {
		items: [
			{ metadata: { name: 'import-a' } },
			{ metadata: { name: 'import-b' } },
		],
	};
	const status = { kind: 'Status', status: 'Success' };
	replies = [
		json(jobs),
		done(),
		json(pods),
		done(),
		json({ message: 'not found' }, 404),
	];
	expect(await run('kubernetes.deleteJobs', args)).toBeNull();
	expect(
		calls
			.slice(2)
			.map(({ method, url }) => [
				method,
				decodeURIComponent(url).replaceAll('+', ' '),
			]),
	).toEqual([
		[
			'GET',
			'/api/kubernetes/2/namespaces/shop/pods?labelSelector=controller-uid in (uid-1)',
		],
		['DELETE', '/api/kubernetes/2/namespaces/shop/pods/import-a'],
		['DELETE', '/api/kubernetes/2/namespaces/shop/pods/import-b'],
	]);
	for (const [reply, words] of [
		[json({ items: 'private' }), 'could not be read'],
		[json({ message: 'private' }, 500), 'kubernetes.deletePod'],
	] as const) {
		replies = [json(jobs), done(), reply];
		const error = await failure(run('kubernetes.deleteJobs', args));
		expect(error.message).toContain(
			'the jobs are deleted. Not all pods of the deleted jobs are gone',
		);
		expect(error.message).toContain(words);
		expect(error.message).not.toContain('private');
	}
	calls = [];
	replies = [json(jobs), json(status)];
	expect((await failure(run('kubernetes.deleteJobs', args))).message).toContain(
		'not known',
	);
	replies = [json([{ ...jobs[0], Id: undefined }])];
	expect((await failure(run('kubernetes.deleteJobs', args))).message).toContain(
		'Nothing was changed',
	);
});

test('when only some jobs could be deleted, the pods of those are ended', async () => {
	const args = {
		environmentId: 2,
		namespace: 'shop',
		names: ['import', 'export'],
	};
	const [gone, left] = [
		{ Id: 'uid-1', Name: 'import', Namespace: 'shop' },
		{ Id: 'uid-2', Name: 'export', Namespace: 'shop' },
	];
	const pods = { items: [{ metadata: { name: 'import-a' } }] };
	const busy = () =>
		new Response(null, { status: 429, headers: { 'Retry-After': '7' } });
	replies = [json([gone, left]), busy(), json([left]), json(pods), done()];
	const error = await failure(run('kubernetes.deleteJobs', args));
	expect(error).toMatchObject({
		name: 'ApiError',
		status: 429,
		retryAfter: 7000,
	});
	expect(error.message).toContain(
		'Gone already: import. Still there: export. The pods of those that are gone were ended too.',
	);
	expect(
		calls
			.slice(3)
			.map(({ method, url }) => [
				method,
				decodeURIComponent(url).replaceAll('+', ' '),
			]),
	).toEqual([
		[
			'GET',
			'/api/kubernetes/2/namespaces/shop/pods?labelSelector=controller-uid in (uid-1)',
		],
		['DELETE', '/api/kubernetes/2/namespaces/shop/pods/import-a'],
	]);
	replies = [
		json([gone, left]),
		busy(),
		json([left]),
		json({ message: 'private' }, 500),
	];
	const half = await failure(run('kubernetes.deleteJobs', args));
	expect(half).toMatchObject({ status: 429, retryAfter: 7000 });
	expect(half.message).toContain('Not all pods of the deleted jobs are gone');
	expect(half.message).not.toContain('private');
	// So they are when the answer to the deletion says something else.
	calls = [];
	replies = [
		json([gone]),
		json({ status: 'Success' }),
		json([]),
		json(pods),
		done(),
	];
	const { message } = await failure(
		run('kubernetes.deleteJobs', { ...args, names: ['import'] }),
	);
	expect(message).toContain('not known');
	expect(message).toContain('were ended too');
	expect(calls.at(-1)!.method).toBe('DELETE');
	for (const list of [json([gone, left]), json({}, 500)]) {
		calls = [];
		replies = [json([gone, left]), json({}, 500), list];
		await failure(run('kubernetes.deleteJobs', args));
		expect(calls).toHaveLength(3);
	}
});

const MINE = 'the container Portainer runs in';
const web = {
	Id: 'c1',
	IsPortainer: false,
	HostConfig: { AutoRemove: false },
	Mounts: [
		{ Type: 'volume', Name: 'data' },
		{ Type: 'bind', Source: '/srv' },
	],
};
const itself = { ...web, IsPortainer: true };
const NAMELESS = 'a'.repeat(64);
test.each<[Id, object, string]>([
	['containers.stop', {}, 'POST /containers/web/stop'],
	['containers.kill', {}, 'POST /containers/web/kill'],
	['containers.pause', {}, 'POST /containers/web/pause'],
	['containers.restart', {}, 'POST /containers/web/restart'],
	['containers.rename', { name: 'shop' }, 'POST /containers/web/rename'],
	['containers.setLimits', { Memory: 16777216 }, 'POST /containers/web/update'],
	['containers.delete', { force: true }, 'DELETE /containers/web'],
	['containers.runCommand', { command: ['ls'] }, 'POST /containers/web/exec'],
	['containers.recreate', { PullImage: false }, 'POST recreate'],
	[
		'networks.disconnect',
		{ networkId: 'shop' },
		'POST /networks/shop/disconnect',
	],
])(`%s leaves ${MINE} alone`, async (id, more, sent) => {
	const args = {
		environmentId: 1,
		...(id === 'networks.disconnect'
			? { Container: 'web' }
			: { containerId: 'web' }),
		...more,
	};
	expect(inputs[id].safeParse(args).error).toBeUndefined();
	replies = [json(itself)];
	expect((await failure(run(id, args))).message).toContain(
		'Portainer itself runs in this container',
	);
	for (const odd of [null, {}, []]) {
		replies = [json(odd)];
		expect((await failure(run(id, args))).message).toContain(
			'Nothing was changed',
		);
	}
	expect(
		calls.every(
			({ method, url }) =>
				method === 'GET' && url === `${HOME}/containers/web/json`,
		),
	).toBe(true);
	calls = [];
	const nothing = /kill|pause|restart|rename|delete|disconnect/.test(id);
	replies = [json(web), nothing ? done() : json({ message: 'stop here' }, 500)];
	if (nothing) expect(await run(id, args)).toBeNull();
	else await failure(run(id, args));
	const url = calls[1]!.url.split('?')[0]!;
	expect(
		`${calls[1]!.method} ${url.endsWith('/recreate') ? 'recreate' : url.replace(HOME, '')}`,
	).toBe(sent);
});

test('a container that is gone can be taken off a network only with force', async () => {
	const args = { environmentId: 1, networkId: 'shop', Container: 'web' };
	replies = [json({ message: 'No such container' }, 404)];
	expect(await failure(run('networks.disconnect', args))).toMatchObject({
		status: 404,
	});
	replies = [json({ message: 'No such container' }, 404), done()];
	expect(await run('networks.disconnect', { ...args, Force: true })).toBeNull();
	replies = [json({ message: 'private' }, 500)];
	expect(
		await failure(run('networks.disconnect', { ...args, Force: true })),
	).toMatchObject({ status: 500 });
	expect(calls).toHaveLength(4);
});

test('a container is recreated only when no data is lost by surprise', async () => {
	const args = { environmentId: 1, containerId: 'web', PullImage: false };
	const nameless = {
		...web,
		Mounts: [...web.Mounts, { Type: 'volume', Name: NAMELESS }],
	};
	for (const [found, more, words] of [
		[nameless, {}, 'acceptEmptyVolumes'],
		[
			{ ...web, HostConfig: { AutoRemove: true } },
			{ acceptEmptyVolumes: true },
			'started with --rm',
		],
		[{ ...web, HostConfig: undefined }, {}, 'could not be read'],
		[{ ...web, Mounts: undefined }, {}, 'could not be read'],
	] as const) {
		calls = [];
		replies = [json(found), json(web)];
		const error = await failure(
			run('containers.recreate', { ...args, ...more }),
		);
		expect(error.message).toContain(words);
		expect(error.message).toContain('Nothing was changed');
		expect(calls).toHaveLength(1);
	}
	for (const [found, more] of [
		[web, {}],
		[nameless, { acceptEmptyVolumes: true }],
	] as const) {
		calls = [];
		replies = [json(found), json({ ...web, Id: 'c2' })];
		expect(
			await run('containers.recreate', { ...args, ...more }),
		).toMatchObject({ Id: 'c2' });
		expect(calls[1]).toMatchObject({
			method: 'POST',
			body: { PullImage: false },
		});
	}
});

test('a network that a container needs stays, also when that container is stopped', async () => {
	const args = { environmentId: 1, networkId: 'n1' };
	const network = { Id: 'n1', Name: 'shop', Containers: {} };
	const on = (networks: object) => [
		{ Id: 'c1', State: 'exited', NetworkSettings: { Networks: networks } },
	];
	for (const [read, containers] of [
		[network, on({ shop: { NetworkID: 'n1' } })],
		// A container that never started has the name only.
		[network, on({ shop: { NetworkID: '' } })],
		[network, on({ other: { NetworkID: 'n1' } })],
		[network, null],
		[{}, []],
	] as const) {
		calls = [];
		replies = [json(read), json(containers), done()];
		expect((await failure(run('networks.delete', args))).message).toContain(
			'Nothing was changed',
		);
		expect(calls.map(({ method, url }) => `${method} ${url}`)).toEqual([
			`GET ${HOME}/networks/n1`,
			`GET ${HOME}/containers/json?all=true`,
		]);
	}
	replies = [json(network), json(on({ bridge: { NetworkID: 'n2' } })), done()];
	expect(await run('networks.delete', args)).toBeNull();
	expect(calls.at(-1)).toMatchObject({
		method: 'DELETE',
		url: `${HOME}/networks/n1`,
	});
});

test.each<[string, number, string, string, Raw, Raw]>([
	[
		'container',
		1,
		'c1',
		`${HOME}/containers/c1/json`,
		web,
		{ ...web, Id: 'c1-long' },
	],
	['service', 2, 's1', `${HOME}/services/s1`, { ID: 's1' }, { ID: 's2' }],
	[
		'volume',
		3,
		'data_docker',
		`${HOME}/volumes`,
		{ Volumes: [{ Name: 'data', ResourceID: 'data_docker' }] },
		{ Volumes: [{ Name: 'data_docker', ResourceID: 'x' }] },
	],
	['network', 4, 'n1', `${HOME}/networks/n1`, { Id: 'n1' }, {}],
	[
		'stack',
		6,
		'1_shop',
		'/api/stacks',
		[{ Name: 'shop', EndpointId: 1, Type: 2 }],
		[{ Name: 'shop', EndpointId: 2, Type: 2 }],
	],
])(
	'access to a %s is set only when it is there',
	async (_, Type, ResourceID, url, found, other) => {
		const args = {
			environmentId: 1,
			ResourceID,
			Type,
			AdministratorsOnly: false,
			Public: false,
			Users: [3],
		};
		expect(
			inputs['accessControls.create'].safeParse(args).error,
		).toBeUndefined();
		const { environmentId: __, ...body } = args;
		replies = [
			json(found),
			json({ Id: 9, Type, UserAccesses: [{ UserId: 3 }] }),
		];
		expect(await run('accessControls.create', args)).toMatchObject({
			Id: 9,
			userIds: [3],
		});
		expect(calls).toEqual([
			{ method: 'GET', url, body: undefined },
			{ method: 'POST', url: '/api/resource_controls', body },
		]);
		calls = [];
		for (const reply of [json(other), json(null)]) {
			replies = [reply, done()];
			expect(
				(await failure(run('accessControls.create', args))).message,
			).toContain('nothing on this environment has this ResourceID. ');
		}
		if (Type !== 3 && Type !== 6) {
			replies = [json({ message: 'No such thing' }, 404)];
			expect(
				(await failure(run('accessControls.create', args))).message,
			).toContain('Nothing was changed');
		}
		expect(calls.every(({ method }) => method === 'GET')).toBe(true);
	},
);

test('takes no hidden value for a real one', async () => {
	const file = 'services: { a: { environment: { KEY: <hidden> } } }';
	for (const [id, args] of [
		[
			'stacks.create',
			{ environmentId: 1, Name: 'shop', StackFileContent: file },
		],
		['stacks.update', { stackId: 4, content: file, set: { KEY: '<hidden>' } }],
		['customTemplates.update', { templateId: 2, Note: '<hidden>' }],
		[
			'containers.runCommand',
			{ environmentId: 1, containerId: 'web', command: ['login', '<hidden>'] },
		],
		[
			'registries.update',
			{ registryId: 3, Username: 'kim', Password: '<hidden>' },
		],
	] as const)
		expect((await failure(run(id, args))).message).toContain(
			'Give the value itself',
		);
	expect(calls).toEqual([]);
});

test('lists the stacks of every kind on one environment', async () => {
	const all = [
		{ Id: 1, Type: 1, EndpointId: 1 },
		{ Id: 2, Type: 3, EndpointId: 2 },
		{ Id: 3, Type: 2, EndpointId: 1 },
	];
	replies = [json(all), json(all), json(null)];
	expect(await run('stacks.list', { environmentId: 1 })).toMatchObject([
		{ Id: 1 },
		{ Id: 3 },
	]);
	expect(await run('stacks.list', {})).toHaveLength(3);
	expect(await run('stacks.list', { environmentId: 1 })).toEqual([]);
	expect(calls[0]).toEqual({
		method: 'GET',
		url: '/api/stacks',
		body: undefined,
	});
});

test('takes the output of a program apart', async () => {
	replies = [
		bytes(frame(1, 'hello\n'), frame(2, 'oops\n'), frame(1, 'grün\n')),
		new Response('from a terminal\n'),
		new Response(''),
	];
	const args = { environmentId: 1, containerId: 'web' };
	expect(
		await run('containers.getLogs', { ...args, since: '2026-12-25T00:00:00Z' }),
	).toEqual({ stdout: 'hello\ngrün\n', stderr: 'oops\n' });
	expect(query(calls[0]!.url)).toEqual({
		stdout: 'true',
		stderr: 'true',
		tail: '200',
		since: '1798156800',
	});
	expect(await run('containers.getLogs', { ...args, tail: 5 })).toEqual({
		stdout: 'from a terminal\n',
		stderr: '',
	});
	expect(query(calls[1]!.url)).toMatchObject({ tail: '5' });
	expect(
		await run('services.getLogs', { environmentId: 1, serviceId: 'abc' }),
	).toEqual({ stdout: '', stderr: '' });
	replies = [new Response('line\n')];
	expect(
		await run('kubernetes.getPodLogs', {
			environmentId: 2,
			namespace: 'shop',
			pod: 'web',
		}),
	).toEqual({ text: 'line\n' });
	expect(calls[3]!.url).toBe(
		'/api/kubernetes/2/namespaces/shop/pods/web/log?tailLines=200',
	);
});

test('runs a command and gives its output and exit code', async () => {
	replies = [
		json(web),
		json({ Id: 'e1' }, 201),
		bytes(frame(1, 'hi\n')),
		json({
			ExitCode: 3,
			Running: false,
			ProcessConfig: { arguments: ['private'] },
		}),
	];
	expect(
		await run('containers.runCommand', {
			environmentId: 1,
			containerId: 'web',
			command: ['ls'],
			user: 'app',
		}),
	).toEqual({ stdout: 'hi\n', stderr: '', exitCode: 3, running: false });
	expect(calls.slice(1)).toEqual([
		{
			method: 'POST',
			url: `${HOME}/containers/web/exec`,
			body: {
				AttachStdout: true,
				AttachStderr: true,
				Cmd: ['ls'],
				User: 'app',
			},
		},
		{
			method: 'POST',
			url: `${HOME}/exec/e1/start`,
			body: { Detach: false, Tty: false },
		},
		{ method: 'GET', url: `${HOME}/exec/e1/json`, body: undefined },
	]);
	replies = [json(web), json({})];
	expect(
		(
			await failure(
				run('containers.runCommand', {
					environmentId: 1,
					containerId: 'web',
					command: ['ls'],
				}),
			)
		).message,
	).toContain('Nothing was run');
});

test('creates a container without rights on the host, and starts it on request', async () => {
	replies = [json({ Id: 'c1', Warnings: null }, 201), done()];
	const args = {
		environmentId: 1,
		name: 'web',
		Image: 'nginx:1',
		start: true,
		variables: { A: 'b=c' },
		ports: [
			{ container: 80, host: 8080, hostIp: '127.0.0.1' },
			{ container: 80, host: 8081 },
			{ container: 53, protocol: 'udp' },
		],
		volumes: [{ volume: 'data', path: '/data' }],
		network: 'shop',
		restart: 'always',
		Memory: 6291456,
	};
	expect(inputs['containers.create'].safeParse(args).error).toBeUndefined();
	expect(await run('containers.create', args)).toEqual({
		Id: 'c1',
		Warnings: [],
		started: true,
	});
	expect(calls[0]).toEqual({
		method: 'POST',
		url: `${HOME}/containers/create?name=web`,
		body: {
			Image: 'nginx:1',
			Env: ['A=b=c'],
			ExposedPorts: { '80/tcp': {}, '53/udp': {} },
			HostConfig: {
				PortBindings: {
					'80/tcp': [
						{ HostIp: '127.0.0.1', HostPort: '8080' },
						{ HostIp: '', HostPort: '8081' },
					],
					'53/udp': [{ HostIp: '', HostPort: '' }],
				},
				Mounts: [
					{ Type: 'volume', Source: 'data', Target: '/data', ReadOnly: false },
				],
				RestartPolicy: { Name: 'always' },
				NetworkMode: 'shop',
				Memory: 6291456,
			},
		},
	});
	expect(calls[1]).toMatchObject({
		method: 'POST',
		url: `${HOME}/containers/c1/start`,
		body: undefined,
	});
	replies = [
		json({ Id: 'c2' }, 201),
		json(
			{
				message:
					'driver failed: Bind for 0.0.0.0:80 failed: port is already allocated',
			},
			500,
		),
	];
	const error = await failure(run('containers.create', args));
	expect(error.message).toContain(
		'c2 was created, but nothing shows that it started',
	);
	expect(error).toHaveProperty('status', 500);
	expect(error.message).toContain('the port is in use already');
	replies = [json({ Id: 'c3' }, 201), json({ message: 'Not started' })];
	expect((await failure(run('containers.create', args))).message).toContain(
		'c3 was created, but nothing shows that it started',
	);
	const free = {
		environmentId: 1,
		name: 'web',
		Image: 'nginx:1',
		start: false,
	};
	for (const odd of [
		{ network: 'host' },
		{ network: 'container:db' },
		{ volumes: [{ volume: '/etc', path: '/etc' }] },
		{ volumes: [{ volume: '../x', path: '/x' }] },
		{ HostConfig: { Privileged: true } },
		{ variables: { A: '<hidden>' } },
	])
		expect(
			inputs['containers.create'].safeParse({ ...free, ...odd }).success,
		).toBe(false);
});

test('a container that is in the state already is no fault', async () => {
	for (const id of ['containers.start', 'containers.stop'] as const) {
		const first = id === 'containers.stop' ? [json(web)] : [];
		replies = [
			...first.map((one) => one.clone()),
			{
				ok: false,
				status: 304,
				headers: new Headers(),
				body: null,
			} as Response,
		];
		expect(await run(id, { environmentId: 1, containerId: 'web' })).toEqual({
			changed: false,
		});
		replies = [...first.map((one) => one.clone()), done()];
		expect(await run(id, { environmentId: 1, containerId: 'web' })).toEqual({
			changed: true,
		});
		for (const odd of [{ message: 'Not saved' }, false, 'Failed', ['x']]) {
			replies = [...first.map((one) => one.clone()), json(odd)];
			expect(
				(await failure(run(id, { environmentId: 1, containerId: 'web' })))
					.message,
			).toContain('Check the outcome before retrying');
		}
	}
	replies = [json({ message: 'No such container: private' }, 404)];
	expect(
		await failure(
			run('containers.stop', { environmentId: 1, containerId: 'web' }),
		),
	).toMatchObject({ status: 404 });
});

test('a download that fails later than its first yes is a failure', async () => {
	const args = { environmentId: 1, image: 'a/b:1', registryId: 3 };
	replies = [
		new Response(
			'{"status":"Pulling"}\n{"status":"Status: Downloaded newer image for a/b:1"}\n',
		),
	];
	expect(await run('images.pull', args)).toEqual({
		status: 'Downloaded newer image for a/b:1',
		updated: true,
	});
	expect(calls[0]!.url).toBe(`${HOME}/images/create?fromImage=a%2Fb%3A1`);
	const [, init] = jest.mocked(fetch).mock.calls[0]!;
	expect(
		Buffer.from(
			String(new Headers(init?.headers).get('X-Registry-Auth')),
			'base64',
		).toString(),
	).toBe('{"registryId":3}');
	for (const [body, words] of [
		[
			'{"status":"Pulling"}\n{"errorDetail":{"message":"manifest unknown"},"error":"manifest unknown"}\n',
			'no such image',
		],
		['{"error":"private disk"}\n', 'was not downloaded'],
		['{"status":"Downloading"}\n', 'broke off'],
		['', 'broke off'],
	] as const) {
		replies = [new Response(body)];
		const error = await failure(run('images.pull', args));
		expect(error.message).toContain(words);
		expect(error.message).not.toContain('private');
	}
	for (const image of ['nginx', 'https://x/y:1', 'a b:1', 'a:1&x=1'])
		expect(
			inputs['images.pull'].safeParse({ environmentId: 1, image }).success,
		).toBe(false);
});

test('a line that cannot be read is a failure, and is not shown', async () => {
	const lines = (...all: string[]) => bytes(Buffer.from(all.join('\n')));
	replies = [lines('{"Type":"container"}', 'fixture-secret')];
	const events = await failure(
		run('docker.listEvents', {
			environmentId: 1,
			since: '2026-01-01T00:00:00Z',
		}),
	);
	replies = [
		lines('{"status":"Status: Image is up to date for nginx:1"}', '{"status":'),
	];
	const pull = await failure(
		run('images.pull', { environmentId: 1, image: 'nginx:1' }),
	);
	for (const { message } of [events, pull])
		expect(message).toContain('could not be read');
	expect(events.message).not.toContain('fixture');
	expect(pull.message).toContain('Check the outcome');
});

test('events name no commands and keep the period', async () => {
	replies = [
		new Response(
			'{"Type":"container","Action":"exec_create: sh -c private","Actor":{"ID":"c1","Attributes":{"name":"web","secret":"private"}},"time":5}\n',
		),
	];
	expect(
		await run('docker.listEvents', {
			environmentId: 1,
			since: '2026-12-25T00:00:00Z',
		}),
	).toEqual([
		{
			Type: 'container',
			time: 5,
			action: 'exec_create',
			id: 'c1',
			name: 'web',
		},
	]);
	// Without an end, or with a later one, the server would not finish its answer.
	expect(Number(query(calls[0]!.url).until)).toBeGreaterThan(1_700_000_000);
	replies = [new Response(''), new Response('')];
	await run('docker.listEvents', {
		environmentId: 1,
		since: '2026-12-25T00:00:00Z',
		until: '2999-01-01T00:00:00Z',
	});
	await run('docker.listEvents', {
		environmentId: 1,
		since: '2026-12-25T00:00:00Z',
		until: '2026-12-25T01:00:00Z',
	});
	expect(Number(query(calls[1]!.url).until)).toBeLessThanOrEqual(
		Date.now() / 1000,
	);
	expect(query(calls[2]!.url).until).toBe('1798160400');
});

const service = {
	ID: 'abc',
	Version: { Index: 7 },
	Spec: {
		Name: 'api',
		TaskTemplate: { ContainerSpec: { Env: ['A=private'] } },
		Mode: { Replicated: { Replicas: 1 } },
	},
};
test('scaling a service sends the rest of it back', async () => {
	replies = [json(service), json([web]), json({ Warnings: null })];
	expect(
		await run('services.scale', {
			environmentId: 1,
			serviceId: 'abc',
			Replicas: 0,
		}),
	).toBeNull();
	expect(calls[2]).toEqual({
		method: 'POST',
		url: `${HOME}/services/abc/update?version=7`,
		body: { ...service.Spec, Mode: { Replicated: { Replicas: 0 } } },
	});
	for (const reply of [
		{},
		null,
		{ ...service, ID: 'other' },
		{ ...service, Version: {} },
		{ ...service, Spec: { ...service.Spec, Mode: { Global: {} } } },
	]) {
		calls = [];
		replies = [json(reply), done()];
		expect(
			(
				await failure(
					run('services.scale', {
						environmentId: 1,
						serviceId: 'abc',
						Replicas: 2,
					}),
				)
			).message,
		).toContain('Nothing was changed');
		expect(calls).toHaveLength(1);
	}
});

test('limits and services of others are changed', async () => {
	replies = [json(web), json({ Warnings: null })];
	expect(
		await run('containers.setLimits', {
			environmentId: 1,
			containerId: 'web',
			Memory: 33554432,
		}),
	).toEqual({ Warnings: null });
	expect(calls[1]).toEqual({
		method: 'POST',
		url: `${HOME}/containers/web/update`,
		body: { Memory: 33554432 },
	});
	replies = [json(service), json([web]), json({ Warnings: null })];
	expect(
		await run('services.redeploy', {
			environmentId: 1,
			ServiceID: 'api',
			PullImage: true,
		}),
	).toEqual({ Warnings: null });
	expect(calls[4]).toEqual({
		method: 'PUT',
		url: '/api/endpoints/1/forceupdateservice',
		body: { ServiceID: 'api', PullImage: true },
	});
	replies = [json(service), json([web]), done()];
	expect(
		await run('services.delete', { environmentId: 1, serviceId: 'api' }),
	).toBeNull();
	expect(calls[7]).toMatchObject({
		method: 'DELETE',
		url: `${HOME}/services/api`,
	});
});

const FILE =
	'services:\n  web:\n    image: nginx:1\n    environment:\n      TOKEN: fixture-token\n';
const stack = {
	Id: 4,
	Name: 'shop',
	Type: 2,
	EndpointId: 9,
	Status: 1,
	Env: [
		{ name: 'A', value: 'one' },
		{ name: 'B', value: 'two' },
	],
	Option: { Prune: true },
};
const around = (label: string, value: string) => [
	web,
	{ ...itself, Id: 'c2', Labels: { [label]: value } },
];
test.each<[Id, object, string, string, Raw[]]>([
	[
		'services.scale',
		{ serviceId: 'abc', Replicas: 0 },
		'com.docker.swarm.service.id',
		'abc',
		[service],
	],
	[
		'services.redeploy',
		{ ServiceID: 'api', PullImage: false },
		'com.docker.swarm.service.id',
		'abc',
		[service],
	],
	[
		'services.delete',
		{ serviceId: 'api' },
		'com.docker.swarm.service.id',
		'abc',
		[service],
	],
	...(
		['com.docker.compose.project', 'com.docker.stack.namespace'] as const
	).flatMap((label) => [
		[
			'stacks.update',
			{ stackId: 4, set: { A: 'x' } },
			label,
			'shop',
			[stack, { StackFileContent: FILE }],
		] as [Id, object, string, string, Raw[]],
		[
			'stacks.redeployFromGit',
			{ stackId: 4 },
			label,
			'shop',
			[{ ...stack, GitConfig: {} }],
		] as [Id, object, string, string, Raw[]],
		['stacks.stop', { stackId: 4 }, label, 'shop', [stack]] as [
			Id,
			object,
			string,
			string,
			Raw[],
		],
		['stacks.delete', { stackId: 4 }, label, 'shop', [stack]] as [
			Id,
			object,
			string,
			string,
			Raw[],
		],
	]),
])(
	'%s with %j leaves the one alone that Portainer runs in: %s',
	async (id, more, label, value, reads) => {
		const args = {
			...(id.startsWith('services.') && { environmentId: 1 }),
			...more,
		};
		expect(inputs[id].safeParse(args).error).toBeUndefined();
		const sent = async (containers: Raw) => {
			calls = [];
			replies = [...reads, containers].map((body) => json(body));
			const { message } = await failure(run(id, args));
			return { message, methods: calls.map(({ method }) => method).join() };
		};
		const only = [...reads, 0].map(() => 'GET').join();
		const own = await sent(around(label, value));
		expect(own.message).toContain('Portainer itself runs in it');
		expect(own.message).toContain('Nothing was changed');
		expect(own.methods).toBe(only);
		for (const odd of [null, {}])
			expect(await sent(odd)).toMatchObject({
				message: expect.stringContaining('Nothing was changed'),
				methods: only,
			});
		// Another one is changed, also when Portainer runs next to it.
		for (const other of [
			[],
			around(label, 'other'),
			[{ ...web, Labels: { [label]: value } }],
		])
			expect((await sent(other)).methods).toMatch(/^(GET,)+(POST|PUT|DELETE)$/);
	},
);

test('a stack keeps the variables and hidden values nobody names', async () => {
	replies = [
		json(stack),
		json({ StackFileContent: FILE }),
		json([web]),
		json({ ...stack, Status: 3 }),
	];
	const reply = await run('stacks.update', {
		stackId: 4,
		content: FILE.replace('nginx:1', 'nginx:2').replace(
			'fixture-token',
			'<hidden>',
		),
		set: { B: 'new', C: 'three' },
		remove: ['A'],
	});
	expect(calls[2]!.url).toBe(
		'/api/endpoints/9/docker/containers/json?all=true',
	);
	expect(calls[3]).toEqual({
		method: 'PUT',
		// The environment the stack is on, not one the caller names.
		url: '/api/stacks/4?endpointId=9',
		body: {
			StackFileContent: FILE.replace('nginx:1', 'nginx:2').replace(
				'fixture-token',
				'"fixture-token"',
			),
			Env: [
				{ name: 'B', value: 'new' },
				{ name: 'C', value: 'three' },
			],
			Prune: true,
			RepullImageAndRedeploy: false,
		},
	});
	expect(reply).toEqual({
		Id: 4,
		Name: 'shop',
		Type: 2,
		EndpointId: 9,
		Status: 3,
		variableNames: ['A', 'B'],
	});
	calls = [];
	replies = [
		json(stack),
		json({ StackFileContent: FILE }),
		json([]),
		json(stack),
	];
	await run('stacks.update', { stackId: 4, set: { A: 'x' }, Prune: false });
	expect(calls[3]!.body).toMatchObject({
		StackFileContent: FILE,
		Prune: false,
		Env: [
			{ name: 'B', value: 'two' },
			{ name: 'A', value: 'x' },
		],
	});
	calls = [];
	replies = [
		json({ ...stack, Type: 3, Env: null }),
		json({ StackFileContent: 'kind: Pod' }),
		json(stack),
	];
	await run('stacks.update', { stackId: 4, content: 'kind: Job' });
	expect(calls[2]!.body).toEqual({
		StackFileContent: 'kind: Job',
		StackName: 'shop',
	});
});

test('a stopped stack starts only on request, and Swarm keeps a value of several lines', async () => {
	replies = [
		json({ ...stack, Status: 2 }),
		json({ StackFileContent: FILE }),
		json([]),
		json(stack),
	];
	await run('stacks.update', { stackId: 4, set: { A: 1 }, startStopped: true });
	expect(calls[3]!.body).toMatchObject({
		Env: [
			{ name: 'B', value: 'two' },
			{ name: 'A', value: '1' },
		],
	});
	expect(calls[3]!.body).not.toHaveProperty('startStopped');
	replies = [
		json({ ...stack, Type: 1 }),
		json({ StackFileContent: FILE }),
		json([]),
		json(stack),
	];
	await run('stacks.update', { stackId: 4, set: { A: 'x\ny' } });
	expect(calls[7]!.body).toMatchObject({
		Env: [
			{ name: 'B', value: 'two' },
			{ name: 'A', value: 'x\ny' },
		],
	});
	const create = {
		environmentId: 1,
		Name: 'shop',
		StackFileContent: 'services: {}',
		variables: { A: 'x\ny' },
	};
	expect(inputs['stacks.create'].safeParse(create).success).toBe(false);
	expect(
		inputs['stacks.createOnSwarm'].safeParse({ ...create, SwarmID: 'x' })
			.success,
	).toBe(true);
	for (const value of [null, ['a'], { a: 1 }])
		expect(
			inputs['stacks.createOnSwarm'].safeParse({
				...create,
				SwarmID: 'x',
				variables: { A: value },
			}).success,
		).toBe(false);
});

test('a stack from Git keeps its repository', async () => {
	const git = {
		...stack,
		GitConfig: { URL: 'https://sam:private@example.org/a' },
		AutoUpdate: { Interval: '5m', Webhook: 'private' },
	};
	replies = [json(git), json([web]), json(git)];
	const reply = await run('stacks.redeployFromGit', {
		stackId: 4,
		set: { A: 'x' },
	});
	expect(calls[2]).toEqual({
		method: 'PUT',
		url: '/api/stacks/4/git/redeploy?endpointId=9',
		body: {
			Env: [
				{ name: 'B', value: 'two' },
				{ name: 'A', value: 'x' },
			],
		},
	});
	expect(reply).toMatchObject({
		git: { url: 'https://example.org/a', Interval: '5m' },
	});
	expect(JSON.stringify(reply)).not.toContain('private');
});

test.each<[string, Id, object, Raw[]]>([
	[
		'a stack from Git through its file',
		'stacks.update',
		{ content: FILE },
		[{ ...stack, WorkflowID: 2 }],
	],
	['a stack that is not from Git', 'stacks.redeployFromGit', {}, [stack]],
	[
		'after an odd read of the variables',
		'stacks.update',
		{ set: { A: 'x' } },
		[{ ...stack, Env: { A: 'one' } }],
	],
	[
		'a stack from Git after an odd read of the variables',
		'stacks.redeployFromGit',
		{},
		[{ ...stack, GitConfig: {}, Env: ['A=one'] }],
	],
	['a variable that is not there', 'stacks.update', { remove: ['Z'] }, [stack]],
	[
		'a hidden value it does not know',
		'stacks.update',
		{ content: FILE.replace('TOKEN: fixture-token', 'KEY: <hidden>') },
		[stack, { StackFileContent: FILE }],
	],
	[
		'after an odd read of the file',
		'stacks.update',
		{ set: { A: 'x' } },
		[stack, {}],
	],
	['after a read of another stack', 'stacks.stop', {}, [{ ...stack, Id: 5 }]],
	[
		'after a read without environment',
		'stacks.delete',
		{},
		[{ ...stack, EndpointId: undefined }],
	],
	['after an empty read', 'stacks.delete', {}, [null]],
	[
		'variables of a Kubernetes stack',
		'stacks.update',
		{ set: { A: 'x' } },
		[{ ...stack, Type: 3 }],
	],
	[
		'variables of a Kubernetes stack from Git',
		'stacks.redeployFromGit',
		{ remove: ['A'] },
		[{ ...stack, Type: 3, GitConfig: {} }],
	],
	...(['stacks.update', 'stacks.redeployFromGit'] as const).flatMap((id) => {
		const read = {
			...stack,
			...(id === 'stacks.redeployFromGit' && { GitConfig: {} }),
		};
		const kinds: [string, object][] = [
			['no state', { Status: undefined }],
			['an odd state', { Status: 'stopped' }],
			['no list of variables', { Env: undefined }],
			['a variable without a value', { Env: [{ name: 'A' }] }],
			[
				'a variable with a value of null',
				{ Env: [{ name: 'A', value: null }] },
			],
			['a variable without a name', { Env: [{ value: 'fixture' }] }],
		];
		// Also when the caller allows a start or names other variables.
		return kinds.map(([what, odd]): [string, Id, object, Raw[]] => [
			`a stack read with ${what}, by ${id}`,
			id,
			{ set: { C: 'x' }, startStopped: true },
			[{ ...read, ...odd }],
		]);
	}),
	[
		'a stack without a kind',
		'stacks.delete',
		{},
		[{ ...stack, Type: undefined }],
	],
	[
		'a stack in a namespace of the cluster',
		'stacks.delete',
		{},
		[{ ...stack, Type: 3, Namespace: 'kube-system' }],
	],
	[
		'a stack in the namespace of Portainer',
		'stacks.update',
		{ content: FILE },
		[{ ...stack, Type: 3, Namespace: 'portainer' }],
	],
	[
		'a stopped stack',
		'stacks.update',
		{ set: { A: 'x' } },
		[{ ...stack, Status: 2 }],
	],
	[
		'a stopped stack from Git',
		'stacks.redeployFromGit',
		{},
		[{ ...stack, Status: 2, GitConfig: {} }],
	],
	[
		'a variable of a Compose stack into two',
		'stacks.update',
		{ set: { A: 'x\nADMIN=1' } },
		[stack],
	],
])('does not change %s', async (_, id, args, reads) => {
	replies = [...reads.map((read) => json(read)), done()];
	const error = await failure(run(id, { stackId: 4, ...args }));
	expect(error.message).toContain('Nothing was changed');
	expect(error.message).not.toContain('fixture');
	expect(calls.map(({ method }) => method)).toEqual(reads.map(() => 'GET'));
});

test('stopping, starting and deleting go to the environment of the stack', async () => {
	for (const [id, call] of [
		['stacks.start', 'POST /api/stacks/4/start'],
		['stacks.stop', 'POST /api/stacks/4/stop'],
		['stacks.delete', 'DELETE /api/stacks/4'],
	] as const) {
		calls = [];
		replies = [
			json(stack),
			...(id === 'stacks.start' ? [] : [json([web])]),
			id === 'stacks.delete' ? done() : json(stack),
		];
		await run(id, { stackId: 4 });
		expect(`${calls.at(-1)!.method} ${calls.at(-1)!.url}`).toBe(
			`${call}?endpointId=9`,
		);
	}
});

test('a template keeps what nobody names', async () => {
	const template = {
		Id: 2,
		Title: 'Web',
		Description: 'd',
		Note: 'n',
		Logo: '',
		Platform: 1,
		Type: 2,
		Variables: [{ name: 'a', defaultValue: 'private' }],
		EdgeTemplate: false,
		IsComposeFormat: false,
	};
	replies = [json(template), json({ FileContent: FILE }), json(template)];
	const reply = await run('customTemplates.update', {
		templateId: 2,
		Title: 'Server',
	});
	const { Id: _, ...rest } = template;
	expect(calls[2]).toEqual({
		method: 'PUT',
		url: '/api/custom_templates/2',
		body: { ...rest, Title: 'Server', FileContent: FILE },
	});
	expect(JSON.stringify(reply)).not.toContain('private');
	replies = [json({ ...template, GitConfig: { URL: 'x' } })];
	expect(
		(
			await failure(
				run('customTemplates.update', { templateId: 2, Title: 'x' }),
			)
		).message,
	).toContain('comes from Git');
});

test('access keeps the roles people have', async () => {
	replies = [
		json({ Id: 1, UserAccessPolicies: { 3: { RoleId: 2 }, 4: { RoleId: 1 } } }),
		json({ Id: 1 }),
	];
	await run('environments.setAccess', {
		environmentId: 1,
		userIds: [3, 5],
		teamIds: [],
	});
	expect(calls[1]).toEqual({
		method: 'PUT',
		url: '/api/endpoints/1',
		body: {
			UserAccessPolicies: { 3: { RoleId: 2 }, 5: { RoleId: 0 } },
			TeamAccessPolicies: {},
		},
	});
});

test('shows names, and not the values that can be passwords', async () => {
	const secret = 'private';
	const env = [{ name: 'KEY', value: secret }];
	const object = {
		metadata: {
			name: 'web',
			namespace: 'shop',
			annotations: { 'last-applied': secret },
		},
		spec: {
			template: {
				spec: {
					containers: [{ name: 'web', image: 'a', command: [secret], env }],
				},
			},
		},
		status: {},
	};
	const cases: [Id, object, Raw][] = [
		[
			'containers.get',
			{ environmentId: 1, containerId: 'web' },
			{
				Id: 'c1',
				Args: [secret],
				Config: {
					Env: [`KEY=${secret}`],
					Cmd: [secret],
					Labels: { a: secret },
					Healthcheck: { Test: [secret] },
				},
				State: { Health: { Status: 'healthy', Log: [{ Output: secret }] } },
				HostConfig: {},
				NetworkSettings: {},
			},
		],
		[
			'containers.list',
			{ environmentId: 1 },
			[{ Id: 'c1', Command: secret, Labels: { a: secret } }],
		],
		[
			'volumes.list',
			{ environmentId: 1 },
			{ Volumes: [{ Name: 'v', Options: { o: secret } }] },
		],
		[
			'services.get',
			{ environmentId: 1, serviceId: 'abc' },
			{ ...service, Spec: { ...service.Spec, Labels: { a: secret } } },
		],
		[
			'stacks.getFile',
			{ stackId: 4 },
			{
				StackFileContent: 'services: { a: { environment: { KEY: private } } }',
			},
		],
		[
			'registries.list',
			{},
			[
				{
					Id: 1,
					Password: secret,
					AccessToken: secret,
					ManagementConfiguration: { Password: secret },
				},
			],
		],
		['users.list', {}, [{ Id: 1, Password: secret }]],
		[
			'environments.get',
			{ environmentId: 1 },
			{
				Id: 1,
				EdgeKey: secret,
				AzureCredentials: { AuthenticationKey: secret },
			},
		],
		[
			'kubernetes.listDeployments',
			{ environmentId: 2, namespace: 'shop' },
			{ items: [object] },
		],
		[
			'kubernetes.listConfigMaps',
			{ environmentId: 2 },
			[{ Name: 'a', Data: { KEY: secret } }],
		],
		[
			'kubernetes.listSecrets',
			{ environmentId: 2 },
			[{ Name: 'a', Annotations: { a: secret }, Data: { KEY: secret } }],
		],
		[
			'kubernetes.listJobs',
			{ environmentId: 2 },
			[{ Name: 'a', Command: secret, Container: { env, command: [secret] } }],
		],
		[
			'kubernetes.listCronJobs',
			{ environmentId: 2 },
			[{ Name: 'a', Command: secret, Jobs: [{ Command: secret }] }],
		],
		[
			'kubernetes.listServices',
			{ environmentId: 2 },
			[{ Name: 'a', Annotations: { a: secret }, Applications: [object] }],
		],
		[
			'kubernetes.listIngresses',
			{ environmentId: 2 },
			[{ Name: 'a', Annotations: { a: secret } }],
		],
		[
			'helm.getRelease',
			{ environmentId: 2, namespace: 'shop', release: 'web' },
			{
				name: 'web',
				manifest: secret,
				config: { KEY: secret },
				values: { userSuppliedValues: secret },
				chart: { metadata: { name: 'a' }, values: { KEY: secret } },
				info: { notes: secret },
			},
		],
		[
			'appTemplates.list',
			{},
			{
				templates: [
					{ id: 1, env: [{ name: 'KEY', default: secret, preset: true }] },
				],
			},
		],
	];
	for (const [id, args, reply] of cases) {
		replies = [json(reply)];
		const shown = JSON.stringify(await run(id, args));
		expect([id, shown.includes(secret)]).toEqual([id, false]);
		expect(shown.length).toBeGreaterThan(5);
	}
});

test.each([
	[401, { message: 'private' }, 'credentials were refused'],
	[
		403,
		{ message: 'Access denied to resource', details: 'private' },
		'user of this access token may not do this',
	],
	[
		409,
		{
			message:
				'cannot remove container "private": container is running: stop the container before removing or force remove',
		},
		'the container runs',
	],
])('explains a %i', async (status, body, words) => {
	replies = [json(web), json(body, status)];
	const error = await failure(
		run('containers.delete', { environmentId: 1, containerId: 'web' }),
	);
	expect(error).toMatchObject({ status });
	expect(error.message).toContain(words);
	expect(error.message).not.toContain('private');
});

test('ids and names stay in their place', () => {
	for (const containerId of ['', '..', 'a/b', 'a?b', 'a%2Fb', '-x'])
		expect(
			inputs['containers.delete'].safeParse({ environmentId: 1, containerId })
				.success,
		).toBe(false);
	for (const environmentId of [0, '1', 1.5, -1])
		expect(
			inputs['containers.delete'].safeParse({
				environmentId,
				containerId: 'web',
			}).success,
		).toBe(false);
	expect(
		inputs['registries.create'].safeParse({
			Name: 'a',
			Type: 3,
			URL: 'https://x.org',
			Authentication: false,
		}).success,
	).toBe(false);
	for (const [Authentication, given, right] of [
		[true, {}, false],
		[true, { Username: 'kim' }, false],
		[true, { Password: 'x' }, false],
		[true, { Username: 'kim', Password: 'x' }, true],
		[false, {}, true],
		[false, { Username: 'kim' }, false],
		[false, { Password: 'x' }, false],
		[false, { Username: 'kim', Password: 'x' }, false],
	] as const)
		expect([
			Authentication,
			given,
			inputs['registries.create'].safeParse({
				Name: 'a',
				Type: 3,
				URL: 'x.org',
				Authentication,
				...given,
			}).success,
		]).toEqual([Authentication, given, right]);
	expect(
		inputs['accessControls.update'].safeParse({
			controlId: 1,
			AdministratorsOnly: false,
			Public: false,
			Users: [],
			Teams: [],
		}).success,
	).toBe(false);
	expect(
		inputs['accessControls.update'].safeParse({
			controlId: 1,
			AdministratorsOnly: true,
			Public: false,
			Users: [3],
			Teams: [],
		}).success,
	).toBe(false);
});

test('volumes show the id that access control takes, and containers which one is Portainer', async () => {
	replies = [
		json({ Volumes: [{ Name: 'data', ResourceID: 'data_docker' }] }),
		json([
			{ Id: 'c1', IsPortainer: true },
			{ Id: 'c2', IsPortainer: false },
		]),
		json({ ...itself, HostConfig: { AutoRemove: true } }),
	];
	expect(await run('volumes.list', { environmentId: 1 })).toMatchObject([
		{ ResourceID: 'data_docker' },
	]);
	const listed = await run('containers.list', { environmentId: 1 });
	expect(listed).toMatchObject([{ isPortainer: true }, { Id: 'c2' }]);
	expect(JSON.stringify(listed).match(/isPortainer/g)).toHaveLength(1);
	expect(
		await run('containers.get', { environmentId: 1, containerId: 'web' }),
	).toMatchObject({ isPortainer: true, autoRemove: true });
});

test('two changes of one stack wait for each other', async () => {
	const file = json({ StackFileContent: FILE });
	replies = [
		json(stack),
		file.clone(),
		json([]),
		json(stack),
		json(stack),
		file,
		json([]),
		json(stack),
	];
	await Promise.all(
		['A', 'B'].map((name) =>
			run('stacks.update', { stackId: 4, set: { [name]: 'x' } }),
		),
	);
	expect(calls.map(({ method }) => method)).toEqual([
		'GET',
		'GET',
		'GET',
		'PUT',
		'GET',
		'GET',
		'GET',
		'PUT',
	]);
});

test('nothing to remove and no charts are answers, and an odd list of charts is not', async () => {
	for (const [id, name] of [
		['networks.deleteUnused', 'NetworksDeleted'],
		['containers.deleteStopped', 'ContainersDeleted'],
		['images.deleteUnused', 'ImagesDeleted'],
		['volumes.deleteUnused', 'VolumesDeleted'],
	] as const) {
		replies = [json({ [name]: null }), json({ message: 'Not done' })];
		const args = {
			environmentId: 1,
			...(/images|volumes/.test(id) && { all: false }),
		};
		expect(await run(id, args)).toEqual({ [name]: [] });
		expect(outputs[id].safeParse(await run(id, args)).success).toBe(false);
	}
	const search = async (body: Raw) => {
		replies = [json(body)];
		return outputs['helm.searchCharts'].safeParse(
			await run('helm.searchCharts', { repo: 'https://example.org/charts' }),
		).success;
	};
	expect(await search({ entries: {} })).toBe(true);
	expect(await search({ entries: null })).toBe(true);
	for (const entries of ['invalid', [], { web: 'invalid' }])
		expect([entries, await search({ entries })]).toEqual([entries, false]);
});
