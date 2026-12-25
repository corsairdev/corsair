import { send, server } from './client';
import type { routes } from './endpoints/routes';
import {
	portainerEndpointInputSchemas as inputs,
	portainerEndpointOutputSchemas as outputs,
} from './index';

const ORIGIN = 'https://portainer.example.org';
const options = JSON.stringify({ baseUrl: ORIGIN, key: 'fixture' });
type Id = keyof typeof routes;
// Each test checks its own body.
let calls: { method?: string; url: string; body: unknown }[];
let replies: Response[];
// Some replies are broken on purpose.
const json = (body: unknown, status = 200) =>
	new Response(JSON.stringify(body), { status });
const done = () => new Response(null, { status: 204 });
const failure = async (call: Promise<unknown>): Promise<Error> =>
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
		let read: unknown = body;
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
const plain: [Id, object, string, object, unknown][] = [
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
			variables: { A: 'b' },
		},
		'POST /api/stacks/create/standalone/string',
		{ endpointId: '1' },
		{
			Name: 'shop',
			StackFileContent: 'services: {}',
			Env: [{ name: 'A', value: 'b' }],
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
		{ Name: 'shop' },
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
const REPLIES: Partial<Record<Id, unknown>> = {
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
		Id: 'u1',
		Name: 'shop',
		Status: { phase: 'Active' },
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
				: { Name: name, Namespace: namespace };
		replies = [
			json([item('a'), item('b'), item('c')]),
			kind === 'Namespaces' ? json(['a', 'b']) : done(),
		];
		expect(await run(id, args)).toBeNull();
		expect(calls[0]!.url.split('?')[0]).toBe(`/api/kubernetes/2/${list}`);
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
	expect(calls).toEqual([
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
	replies = [json({})];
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
	expect(error.message).toContain('c2 was created but did not start');
	expect(error).toHaveProperty('status', 500);
	expect(error.message).toContain('the port is in use already');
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
	const answers = jest.mocked(fetch);
	for (const id of ['containers.start', 'containers.stop'] as const) {
		answers.mockResolvedValueOnce({
			ok: false,
			status: 304,
			headers: new Headers(),
			body: null,
		} as Response);
		expect(await run(id, { environmentId: 1, containerId: 'web' })).toEqual({
			changed: false,
		});
		replies = [done()];
		expect(await run(id, { environmentId: 1, containerId: 'web' })).toEqual({
			changed: true,
		});
		for (const odd of [{ message: 'Not saved' }, false, 'Failed', ['x']]) {
			replies = [json(odd)];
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
	// Without an end the server would never finish its answer.
	expect(Number(query(calls[0]!.url).until)).toBeGreaterThan(1_700_000_000);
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
	replies = [json(service), json({ Warnings: null })];
	expect(
		await run('services.scale', {
			environmentId: 1,
			serviceId: 'abc',
			Replicas: 0,
		}),
	).toBeNull();
	expect(calls[1]).toEqual({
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

const FILE =
	'services:\n  web:\n    image: nginx:1\n    environment:\n      TOKEN: fixture-token\n';
const stack = {
	Id: 4,
	Name: 'shop',
	Type: 2,
	EndpointId: 9,
	Env: [
		{ name: 'A', value: 'one' },
		{ name: 'B', value: 'two' },
	],
	Option: { Prune: true },
};
test('a stack keeps the variables and hidden values nobody names', async () => {
	replies = [
		json(stack),
		json({ StackFileContent: FILE }),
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
	expect(calls[2]).toEqual({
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
	replies = [json(stack), json({ StackFileContent: FILE }), json(stack)];
	await run('stacks.update', { stackId: 4, set: { A: 'x' }, Prune: false });
	expect(calls[2]!.body).toMatchObject({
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

test('a stack from Git keeps its repository', async () => {
	const git = {
		...stack,
		GitConfig: { URL: 'https://sam:private@example.org/a' },
		AutoUpdate: { Interval: '5m', Webhook: 'private' },
	};
	replies = [json(git), json(git)];
	const reply = await run('stacks.redeployFromGit', {
		stackId: 4,
		set: { A: 'x' },
	});
	expect(calls[1]).toEqual({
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

test.each<[string, Id, object, unknown[]]>([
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
		[{ ...stack, Type: 3 }, { StackFileContent: 'kind: Pod' }],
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
		replies = [json(stack), id === 'stacks.delete' ? done() : json(stack)];
		await run(id, { stackId: 4 });
		expect(`${calls[1]!.method} ${calls[1]!.url}`).toBe(`${call}?endpointId=9`);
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
	const cases: [Id, object, unknown][] = [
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
	replies = [json(body, status)];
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
	expect(
		inputs['registries.create'].safeParse({
			Name: 'a',
			Type: 3,
			URL: 'x.org',
			Authentication: true,
		}).success,
	).toBe(false);
	expect(
		inputs['accessControls.update'].safeParse({
			controlId: 1,
			AdministratorsOnly: false,
			Public: false,
			Users: [],
			Teams: [],
		}).success,
	).toBe(false);
});

test('two changes of one stack wait for each other', async () => {
	const file = json({ StackFileContent: FILE });
	replies = [
		json(stack),
		file.clone(),
		json(stack),
		json(stack),
		file,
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
		'PUT',
		'GET',
		'GET',
		'PUT',
	]);
});

test('nothing to remove and no charts are answers, and an odd list of charts is not', async () => {
	replies = [json({ NetworksDeleted: null })];
	expect(await run('networks.deleteUnused', { environmentId: 1 })).toEqual({
		NetworksDeleted: [],
	});
	const search = async (body: unknown) => {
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
