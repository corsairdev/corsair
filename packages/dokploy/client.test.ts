import { send, server } from './client';
import type { routes } from './endpoints/routes';
import type { Raw } from './hide';
import { dokployEndpointInputSchemas as inputs } from './index';

const options = JSON.stringify({
	baseUrl: 'https://dokploy.example.org',
	key: 'fixture',
});
type Id = keyof typeof routes;
// Each test checks its own body.
let calls: { method?: string; url: string; body: Raw }[];
let replies: Response[];
// Some replies are broken on purpose.
const json = (body: Raw, status = 200) =>
	new Response(JSON.stringify(body), { status });
const empty = () => new Response('');
const failure = async (call: Promise<Raw>): Promise<Error> =>
	call.then(
		() => {
			throw new Error('The call was expected to fail');
		},
		(error) => error,
	);

beforeEach(() => {
	calls = [];
	replies = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
		calls.push({
			method: init?.method,
			url: String(url).replace('https://dokploy.example.org/api/', ''),
			body: typeof init?.body === 'string' ? JSON.parse(init.body) : init?.body,
		});
		const reply = replies.shift();
		if (!reply) throw new Error('No reply was prepared for this request');
		return reply;
	});
});
afterEach(() => {
	expect(replies).toHaveLength(0);
	jest.restoreAllMocks();
});
const paths = () => calls.map(({ method, url }) => `${method} ${url}`);

test.each([
	['https://dokploy.example.org', 'https://dokploy.example.org'],
	['dokploy.example.org/', 'https://dokploy.example.org'],
	[
		'https://dokploy.example.org/dashboard/projects',
		'https://dokploy.example.org',
	],
	['https://dokploy.example.org/api', 'https://dokploy.example.org'],
	[
		'https://dokploy.example.org:3000/swagger',
		'https://dokploy.example.org:3000',
	],
	['http://localhost:3000', 'http://localhost:3000'],
])('reads the server address %s', (raw, expected) => {
	expect(server(raw)).toBe(expected);
});

test.each([
	'http://dokploy.example.org',
	'https://user:pass@dokploy.example.org',
	'https://dokploy.example.org\\@evil.example',
	'ftp://dokploy.example.org',
	'https://',
	'https://app.dokploy.com/dashboard',
	'app.dokploy.com',
])('refuses the server address %s', (raw) => {
	expect(() => server(raw)).toThrow('Invalid server URL');
});

test.each([
	[401, { message: 'Unauthorized' }, 'credentials were not accepted'],
	[
		403,
		{ message: 'You are not authorized to access private', code: 'FORBIDDEN' },
		'has no right to this',
	],
	[
		404,
		{ message: 'Application private not found', code: 'NOT_FOUND' },
		'no such record',
	],
	[400, { message: 'No running container found for private' }, 'not running'],
	[
		400,
		{ message: 'private', code: 'BAD_REQUEST', issues: [{ path: ['host'] }] },
		'Check host.',
	],
	[
		400,
		{ message: 'login attempt to http://private failed' },
		'did not accept this login',
	],
	[429, { message: 'Rate limit exceeded. private' }, 'too many requests'],
	[500, { message: 'Error private' }, 'the server had a fault'],
	[500, 'private', 'the server had a fault'],
])('explains a %i', async (status, body, words) => {
	replies = [json(body, status)];
	const error = await failure(
		send(options, 'applications.get', { applicationId: 'a1' }),
	);
	expect(error).toMatchObject({ status });
	expect(error.message).toContain(words);
	expect(error.message).not.toContain('private');
});

test('no secret of an application comes back', async () => {
	replies = [
		json({
			applicationId: 'a1',
			customGitSSHKeyId: 'k1',
			env: 'DB=postgres://u:hunter2@db/x\nLOG=info',
			previewEnv: 'P=hunter2',
			buildArgs: 'NPM_TOKEN=hunter2',
			buildSecrets: null,
			password: 'hunter2',
			refreshToken: 'hunter2',
			customGitUrl: 'https://sam:hunter2@git.example.org/a.git?token=hunter2',
			command:
				'run --password hunter2 --url https://a:hunter2@h.example TOKEN=hunter2 -v',
			security: [{ securityId: 's1', username: 'kim', password: 'hunter2' }],
			mounts: [{ mountId: 'm1', filePath: 'a.conf', content: 'hunter2' }],
			registry: { registryId: 'r1', password: 'hunter2' },
			deployments: [
				{
					errorMessage: 'https://a:hunter2@h.example failed',
					rollback: { rollbackId: 'b1', fullContext: { env: 'hunter2' } },
				},
			],
			server: {
				sshKey: { privateKey: 'hunter2', publicKey: 'ssh-ed25519 AAAA' },
			},
			composeFile: 'PW: hunter2',
			additionalFlags: ['--pw=hunter2'],
			args: ['--requirepass', 'hunter2', '--port', '80'],
			healthCheckSwarm: {
				Test: [
					'CMD-SHELL',
					'curl -H "Authorization: Bearer hunter2" http://localhost',
				],
				Retries: 3,
			},
			labelsSwarm: {
				'traefik.http.middlewares.a.basicauth.users':
					'kim:$apr1$abc$hunter2hunter2',
			},
			previewLabels: ['API_TOKEN=hunter2'],
			dockerImage: 'acme/token-service:1.2',
			title: 'uses token=hunter2',
			previewBuildArgs: '',
		}),
	];
	const app = await send(options, 'applications.get', { applicationId: 'a1' });
	expect(JSON.stringify(app)).not.toContain('hunter2');
	expect(app).toMatchObject({
		customGitSSHKeyId: 'k1',
		env: ['DB', 'LOG'],
		previewEnv: ['P'],
		buildArgs: ['NPM_TOKEN'],
		buildSecrets: null,
		additionalFlags: ['[hidden]'],
		previewBuildArgs: [],
		customGitUrl: 'https://[hidden]@git.example.org/a.git?token=[hidden]',
		args: ['--requirepass', '[hidden]', '--port', '80'],
		dockerImage: 'acme/token-service:1.2',
		security: [{ username: 'kim', password: '[hidden]' }],
		mounts: [{ filePath: 'a.conf', content: '[hidden]' }],
		server: { sshKey: { publicKey: 'ssh-ed25519 AAAA' } },
	});
});

test('of a notification only the host of its address comes back', async () => {
	replies = [
		json([
			{
				slack: {
					slackId: 's1',
					webhookUrl: 'https://hooks.example/hunter2',
					channel: '#a',
				},
			},
			{
				custom: {
					endpoint: 'https://a:hunter2@h.example/hunter2?k=hunter2',
					headers: { k: 'hunter2' },
				},
			},
			{ telegram: { botToken: 'hunter2', chatId: '5' } },
			{ pushover: { userKey: 'hunter2', apiToken: 'hunter2' } },
		]),
	];
	const list = await send(options, 'notifications.list', {});
	expect(JSON.stringify(list)).not.toContain('hunter2');
	expect(list).toMatchObject([
		{ slack: { slackId: 's1', channel: '#a' } },
		{ custom: { endpoint: 'https://h.example' } },
		{ telegram: { chatId: '5' } },
		{ pushover: { userKey: '[hidden]' } },
	]);
});

test('an invitation comes back without the id that lets people in', async () => {
	const invitation = {
		id: 'hunter2',
		email: 'kim@example.org',
		role: 'member',
		status: 'pending',
	};
	replies = [json(invitation), json([invitation])];
	const { id: _, ...shown } = invitation;
	expect(
		await send(options, 'members.invite', {
			email: 'kim@example.org',
			role: 'member',
		}),
	).toEqual(shown);
	expect(await send(options, 'members.listInvitations', {})).toEqual([shown]);
});

test('withdraws only the open invitations of one address', async () => {
	replies = [
		json([
			{ id: 'i1', email: 'Kim@example.org', status: 'pending' },
			{ id: 'i2', email: 'kim@example.org', status: 'canceled' },
			{ id: 'i3', email: 'lee@example.org', status: 'pending' },
		]),
		json([]),
	];
	expect(
		await send(options, 'members.revokeInvitation', {
			email: 'kim@example.org',
		}),
	).toEqual({ withdrawn: 1 });
	expect(calls[1]?.body).toEqual({ invitationId: 'i1' });

	calls = [];
	replies = [json([])];
	await failure(
		send(options, 'members.revokeInvitation', { email: 'kim@example.org' }),
	);
	expect(calls).toHaveLength(1);
});

test('a container comes back without its values and labels', async () => {
	replies = [
		json({
			Id: 'c1',
			State: { Status: 'running', Pid: 5 },
			Config: {
				Image: 'nginx',
				Env: ['PW=hunter2', 'A=1'],
				Cmd: ['run', '--token', 'hunter2'],
				Labels: { auth: 'hunter2' },
			},
			HostConfig: { Memory: 0 },
		}),
		empty(),
	];
	const shown = await send(options, 'containers.get', { containerId: 'c1' });
	expect(JSON.stringify(shown)).not.toContain('hunter2');
	expect(shown).toMatchObject({
		Id: 'c1',
		image: 'nginx',
		variables: ['PW', 'A'],
		command: 'run --token [hidden]',
	});
	const error = await failure(
		send(options, 'containers.get', { containerId: 'zz' }),
	);
	expect(error.message).toContain('no such container');
});

test('a secret of several words is hidden whole in the command of a container', async () => {
	const Cmd = [
		'server',
		'--password',
		'made up secret',
		'--api-key=made up secret',
		'-v',
	];
	replies = [
		json({ Id: 'c1', Config: { Cmd: ['sh', '-c', 'run --token "made up"'] } }),
		json({ Id: 'c1', Config: { Cmd } }),
	];
	expect(
		await send(options, 'containers.get', { containerId: 'c1' }),
	).toMatchObject({ command: 'sh -c run --token "[hidden]"' });
	const { command } = Object(
		await send(options, 'containers.get', { containerId: 'c1' }),
	);
	expect(command).toBe('server --password [hidden] --api-key=[hidden] -v');
});

test.each([
	['PASSWORD="made\nup" ok', 'PASSWORD="[hidden]" ok'],
	["--token 'made\nup' ok", "--token '[hidden]' ok"],
	[
		`password${' '.repeat(40)}= made ok`,
		`password${' '.repeat(40)}= [hidden] ok`,
	],
	['PASSWORD="made\nnext line', 'PASSWORD="[hidden]'],
])('hides the whole value in %j', async (log, shown) => {
	replies = [json(log)];
	expect(
		await send(options, 'deployments.readLogs', { deploymentId: 'd1' }),
	).toBe(shown);
});

test('a login in an address is taken out of a log', async () => {
	replies = [json('Cloning https://sam:hunter2@git.example.org/a.git\ndone')];
	expect(
		await send(options, 'deployments.readLogs', { deploymentId: 'd1' }),
	).toBe('Cloning https://[hidden]@git.example.org/a.git\ndone');
});

test('a hidden value is never saved', async () => {
	const error = await failure(
		send(options, 'applications.setRunOptions', {
			applicationId: 'a1',
			command: 'run --token [hidden]',
		}),
	);
	expect(error.message).toContain('Nothing was changed');
	expect(calls).toHaveLength(0);
});

const app = {
	applicationId: 'a1',
	appName: 'web-1',
	env: '# note\nA=1\nPW=hunter2',
	buildArgs: 'B=2',
	buildSecrets: null,
	createEnvFile: true,
	dockerfile: 'Dockerfile',
	buildPath: '/',
	customGitBuildPath: '/api',
	watchPaths: ['api/**'],
	enableSubmodules: true,
	triggerType: 'tag',
	publishDirectory: null,
};

test('changing a variable sends the others back untouched and shows no value', async () => {
	replies = [json(app), json(true)];
	expect(
		await send(options, 'applications.setVariables', {
			applicationId: 'a1',
			set: { A: 'x y' },
			remove: [],
		}),
	).toEqual({ variables: ['A', 'PW'] });
	expect(paths()).toEqual([
		'GET application.one?applicationId=a1',
		'POST application.saveEnvironment',
	]);
	expect(calls[1]?.body).toEqual({
		applicationId: 'a1',
		env: '# note\nA=x y\nPW=hunter2',
		buildArgs: 'B=2',
		buildSecrets: null,
		createEnvFile: true,
	});

	calls = [];
	replies = [json(app), json(true)];
	await send(options, 'applications.setVariables', {
		applicationId: 'a1',
		where: 'buildSecrets',
		set: { S: '1' },
	});
	expect(calls[1]?.body).toMatchObject({
		env: app.env,
		buildArgs: 'B=2',
		buildSecrets: 'S=1',
	});
});

test.each([
	['projects.setVariables', { projectId: 'x1' }, 'project'],
	['environments.setVariables', { environmentId: 'x1' }, 'environment'],
	['compose.setVariables', { composeId: 'x1' }, 'compose'],
	['databases.setVariables', { type: 'redis', databaseId: 'x1' }, 'redis'],
] as const)('%s keeps the other variables', async (id, args, router) => {
	const field = `${router}Id`;
	replies = [json({ [field]: 'x1', env: 'A=1' }), json(true)];
	expect(await send(options, id, { ...args, set: { B: '2' } })).toEqual({
		variables: ['A', 'B'],
	});
	expect(calls[0]?.url).toBe(`${router}.one?${field}=x1`);
	expect(calls[1]?.body).toEqual({ [field]: 'x1', env: 'A=1\nB=2' });

	// Without a good look at what is there, nothing is written.
	for (const reply of [
		json({ [field]: 'other', env: 'A=1' }),
		json({ [field]: 'x1' }),
		json(null),
		json({ message: 'x' }, 500),
	]) {
		calls = [];
		replies = [reply];
		await failure(send(options, id, { ...args, set: { B: '2' } }));
		expect(calls).toHaveLength(1);
	}
});

const none = { applications: [], compose: [], postgres: [] };
test('deletes only a project without services', async () => {
	const args = { projectId: 'p1' };
	const admin = { role: 'admin' };
	replies = [
		json(admin),
		json({ ...args, environments: [none, none] }),
		json({ ...args }),
	];
	await send(options, 'projects.delete', args);
	expect(paths()).toEqual([
		'GET user.get',
		'GET project.one?projectId=p1',
		'POST project.remove',
	]);

	// Others get the project without the services they cannot see.
	for (const reply of [{ role: 'member' }, {}, null]) {
		calls = [];
		replies = [json(reply)];
		expect(
			(await failure(send(options, 'projects.delete', args))).message,
		).toContain('owner or admin');
		expect(calls).toHaveLength(1);
	}

	for (const reply of [
		{ ...args, environments: [none, { ...none, redis: [{ redisId: 'r1' }] }] },
		{ ...args, environments: [{ ...none, applications: { length: 0 } }] },
		args,
		{ projectId: 'p2', environments: [] },
		null,
	]) {
		calls = [];
		replies = [json(admin), json(reply)];
		const error = await failure(send(options, 'projects.delete', args));
		expect(error.message).toMatch(/othing was|could not be read/);
		expect(calls).toHaveLength(2);
	}
});

test.each([
	[
		'applications.reload',
		{ applicationId: 'a1' },
		app,
		{ applicationId: 'a1', appName: 'web-1' },
	],
	[
		'databases.restart',
		{ type: 'mysql', databaseId: 'm1' },
		{ mysqlId: 'm1', appName: 'db-1' },
		{ mysqlId: 'm1', appName: 'db-1' },
	],
	[
		'applications.setBuild',
		{ applicationId: 'a1', buildType: 'static', publishDirectory: 'dist' },
		app,
		{
			applicationId: 'a1',
			buildType: 'static',
			publishDirectory: 'dist',
			dockerfile: 'Dockerfile',
		},
	],
	[
		'applications.setGitRepository',
		{
			applicationId: 'a1',
			customGitUrl: 'https://git.example.org/a.git',
			enableSubmodules: false,
		},
		app,
		{
			applicationId: 'a1',
			customGitUrl: 'https://git.example.org/a.git',
			enableSubmodules: false,
			customGitBuildPath: '/api',
			watchPaths: ['api/**'],
		},
	],
	[
		'applications.setGithubRepository',
		{ applicationId: 'a1', watchPaths: null },
		app,
		{
			applicationId: 'a1',
			watchPaths: null,
			buildPath: '/',
			enableSubmodules: true,
			triggerType: 'tag',
		},
	],
	[
		'domains.update',
		{ domainId: 'd1', port: 80 },
		{ domainId: 'd1', host: 'a.example', port: 1 },
		{ domainId: 'd1', host: 'a.example', port: 80 },
	],
	[
		'schedules.update',
		{ scheduleId: 's1', enabled: false },
		{
			scheduleId: 's1',
			scheduleType: 'compose',
			name: 'n',
			cronExpression: '@daily',
			command: 'c',
			script: 'no',
		},
		{
			scheduleId: 's1',
			enabled: false,
			name: 'n',
			cronExpression: '@daily',
			command: 'c',
		},
	],
	[
		'backups.update',
		{ backupId: 'b1', keepLatestCount: null },
		{
			backupId: 'b1',
			databaseType: 'mongo',
			schedule: '@daily',
			enabled: true,
			prefix: '/',
			destinationId: 'd',
			database: 'x',
			keepLatestCount: 3,
			serviceName: null,
			metadata: null,
			mongoId: 'm',
		},
		{
			backupId: 'b1',
			databaseType: 'mongo',
			schedule: '@daily',
			enabled: true,
			prefix: '/',
			destinationId: 'd',
			database: 'x',
			keepLatestCount: null,
			serviceName: null,
			metadata: null,
		},
	],
	[
		'volumeBackups.update',
		{ volumeBackupId: 'v1', prefix: 'b/' },
		{
			volumeBackupId: 'v1',
			serviceType: 'application',
			name: 'n',
			volumeName: 'vol',
			prefix: 'a/',
			cronExpression: '@daily',
			destinationId: 'd',
			enabled: true,
		},
		{
			volumeBackupId: 'v1',
			prefix: 'b/',
			name: 'n',
			volumeName: 'vol',
			cronExpression: '@daily',
			destinationId: 'd',
		},
	],
] as [Id, Record<string, Raw>, Record<string, Raw>, Record<string, Raw>][])(
	'%s fills in what it was not given, after reading the right record',
	async (id, args, record, body) => {
		replies = [json(record), json(true)];
		await send(options, id, args);
		expect(calls[1]?.body).toEqual(body);

		for (const reply of [
			json({
				...record,
				...Object.fromEntries(
					Object.keys(record)
						.filter((name) => name.endsWith('Id'))
						.map((name) => [name, 'other']),
				),
			}),
			json(null),
			json({ message: 'x' }, 404),
		]) {
			calls = [];
			replies = [reply];
			await failure(send(options, id, args));
			expect(calls).toHaveLength(1);
		}
	},
);

test.each([
	[
		'schedules.update',
		{ scheduleId: 's1', enabled: true },
		{ scheduleId: 's1', scheduleType: 'dokploy-server' },
		'server itself',
	],
	[
		'backups.update',
		{ backupId: 'b1', enabled: true },
		{ backupId: 'b1', databaseType: 'web-server' },
		'Dokploy itself',
	],
	[
		'schedules.run',
		{ scheduleId: 's1' },
		{ scheduleId: 's1', scheduleType: 'server' },
		'server itself',
	],
	[
		'schedules.delete',
		{ scheduleId: 's1' },
		{ scheduleId: 's1', scheduleType: 'dokploy-server' },
		'server itself',
	],
	[
		'backups.run',
		{ backupId: 'b1' },
		{ backupId: 'b1', databaseType: 'web-server' },
		'cannot run a backup',
	],
	[
		'backups.delete',
		{ backupId: 'b1' },
		{ backupId: 'b1', databaseType: 'web-server' },
		'Dokploy itself',
	],
	[
		'domains.update',
		{ domainId: 'd1', host: 'dokploy.example.org' },
		{ domainId: 'd1', host: 'a.example' },
		'Dokploy itself',
	],
	[
		'containers.stop',
		{ containerId: 'c1' },
		{ Name: '/dokploy-postgres.1.x2y', Config: { Image: 'postgres:16' } },
		'Dokploy itself',
	],
	[
		'containers.remove',
		{ containerId: 'c1' },
		{ Name: '/dokploy.1.x2y', Config: { Image: 'dokploy/dokploy:v0.32.0' } },
		'Dokploy itself',
	],
	[
		'containers.restart',
		{ containerId: 'c1' },
		{ Name: '/dokploy-traefik', Config: { Image: 'traefik:v3' } },
		'Dokploy itself',
	],
	[
		'containers.start',
		{ containerId: 'c1' },
		{ Name: '/main', Config: { Image: 'dokploy/dokploy' } },
		'Dokploy itself',
	],
	[
		'containers.start',
		{ containerId: 'c1' },
		{ Name: '/main', Config: { Image: 'docker.io/dokploy/dokploy:v0.32.0' } },
		'Dokploy itself',
	],
	[
		'containers.stop',
		{ containerId: 'c1' },
		{ Name: '/dokploy-traefik-previous', Config: { Image: 'traefik:v3' } },
		'Dokploy itself',
	],
	[
		'containers.stop',
		{ containerId: 'c1' },
		{ Name: '/dokploy-forward-auth', Config: { Image: 'x' } },
		'Dokploy itself',
	],
	[
		'compose.delete',
		{ composeId: 'c1', deleteVolumes: true },
		{ composeId: 'c1', composeType: 'stack' },
		'volumes of a stack',
	],
	[
		'volumeBackups.update',
		{ volumeBackupId: 'v1', turnOff: true },
		{ volumeBackupId: 'v1', serviceType: 'postgres', postgresId: 'p1' },
		'would fail',
	],
	[
		'volumeBackups.update',
		{ volumeBackupId: 'v1', enabled: false, turnOff: true },
		{ volumeBackupId: 'v1', serviceType: 'postgres', postgresId: 'p1' },
		'would fail',
	],
	[
		'volumeBackups.update',
		{ volumeBackupId: 'v1', turnOff: true },
		{ volumeBackupId: 'v1', serviceType: 'compose', serviceName: null },
		'serviceName',
	],
	[
		'volumeBackups.create',
		{ serviceType: 'mysql', serviceId: 'm1', turnOff: false },
		{ mysqlId: 'm1', serverId: 's1' },
		'remote server',
	],
	['containers.stop', { containerId: 'c1' }, null, 'no such container'],
] as const)(
	'%s leaves the server itself alone',
	async (id, args, record, words) => {
		replies = [json(record)];
		const error = await failure(send(options, id, args));
		expect(error.message).toContain(words);
		expect(calls).toHaveLength(1);
	},
);

test('the address of Dokploy is not given to an application', async () => {
	replies = [];
	const args = {
		applicationId: 'a1',
		host: 'Dokploy.example.org',
		https: true,
		certificateType: 'none',
	};
	expect(
		(await failure(send(options, 'domains.create', args))).message,
	).toContain('Dokploy itself');
	expect(calls).toHaveLength(0);
});

test.each([
	...(['restart', 'start', 'stop', 'remove'] as const).map((what) => [
		`containers.${what}`,
		{ containerId: 'c1' },
		{ Name: '/dokploy-shop-x1.1.a', Config: { Image: 'nginx' } },
		null,
		'GET docker.getConfig?containerId=c1',
	]),
	[
		'schedules.run',
		{ scheduleId: 's1' },
		{ scheduleId: 's1', scheduleType: 'application' },
		{ status: 'done', deploymentId: 'd1' },
		'GET schedule.one?scheduleId=s1',
	],
	[
		'schedules.delete',
		{ scheduleId: 's1' },
		{ scheduleId: 's1', scheduleType: 'compose' },
		true,
		'GET schedule.one?scheduleId=s1',
	],
	[
		'backups.delete',
		{ backupId: 'b1' },
		{ backupId: 'b1', databaseType: 'postgres' },
		{ backupId: 'b1' },
		'GET backup.one?backupId=b1',
	],
] as [Id, Record<string, Raw>, Raw, Raw, string][])(
	'%s looks first and then does it',
	async (id, args, record, reply, look) => {
		replies = [json(record), json(reply)];
		await send(options, id, args);
		expect(paths()[0]).toBe(look);
		expect(calls[1]).toMatchObject({ method: 'POST', body: args });
	},
);

test('a backup is done only when the run it added says so', async () => {
	const old = { status: 'done', deploymentId: 'd1' };
	replies = [
		json({ backupId: 'b1', databaseType: 'mysql' }),
		json([old]),
		json(true),
		json([{ status: 'done', deploymentId: 'd2' }, old]),
	];
	expect(await send(options, 'backups.run', { backupId: 'b1' })).toEqual({
		status: 'done',
		deploymentId: 'd2',
	});
	expect(paths()).toEqual([
		'GET backup.one?backupId=b1',
		'GET deployment.allByType?id=b1&type=backup',
		'POST backup.manualBackupMySql',
		'GET deployment.allByType?id=b1&type=backup',
	]);

	// The last one is a run from before.
	for (const runs of [
		[{ status: 'error', deploymentId: 'd2' }, old],
		[old],
		[],
		null,
	]) {
		replies = [json([old]), empty(), json(runs)];
		const error = await failure(
			send(options, 'volumeBackups.run', { volumeBackupId: 'v1' }),
		);
		expect(error.message).toContain('the backup');
	}
	replies = [json([]), json(false)];
	expect(
		(
			await failure(
				send(options, 'volumeBackups.run', { volumeBackupId: 'v1' }),
			)
		).message,
	).toContain('did not work');
	replies = [json(null)];
	expect(
		(
			await failure(
				send(options, 'volumeBackups.run', { volumeBackupId: 'v1' }),
			)
		).message,
	).toContain('no backup was started');
});

const plain = {
	environmentId: 'e1',
	appName: 'web-1',
	name: 'Web',
	mounts: [{ type: 'volume', volumeName: 'web-1-data' }, { type: 'file' }],
};
const web = {
	...plain,
	applicationId: 'a1',
	domains: [],
	ports: [],
	sourceType: 'docker',
	autoDeploy: true,
};
const stack = {
	...plain,
	composeId: 'c1',
	domains: [],
	sourceType: 'raw',
	command: '',
};
const file =
	'services:\n  web:\n    image: nginx:1.29\n    command: /bin/run http://x/y\n    volumes:\n      - keep:/data\n      - ../files/a:/a\nvolumes:\n  keep: {}\n';
const orders = { ...plain, postgresId: 'p1', externalPort: null };
const copy = (type: string, id: string) => ({
	sourceEnvironmentId: 'e1',
	name: 'Copy',
	selectedServices: [{ type, id }],
});

test('copies services that share nothing with the original', async () => {
	const made = { environmentId: 'e9', name: 'production' };
	const args = {
		sourceEnvironmentId: 'e1',
		name: 'Copy',
		selectedServices: [
			...copy('application', 'a1').selectedServices,
			...copy('compose', 'c1').selectedServices,
			...copy('postgres', 'p1').selectedServices,
		],
	};
	expect(inputs['projects.duplicate'].safeParse(args).error).toBeUndefined();
	replies = [
		json(web),
		json({ ...stack, composeFile: file }),
		json(orders),
		json(made),
	];
	expect(await send(options, 'projects.duplicate', args)).toEqual(made);
	expect(paths()).toEqual([
		'GET application.one?applicationId=a1',
		'GET compose.one?composeId=c1',
		'GET postgres.one?postgresId=p1',
		'POST project.duplicate',
	]);
	expect(calls[3]?.body).toEqual({ ...args, includeServices: true });
});

test.each([
	'      - "keep:/my data:ro"',
	"      - 'keep:/data' # the orders",
	'      - "./my files:/a"',
	'      - ../files/my own/a.conf:/a',
	'      - /cache',
	'      - type: volume\n        source: keep\n        target: /data\n        read_only: true\n        volume:\n          nocopy: true',
	'      - type: bind\n        source: "./my files"\n        target: /a\n      # more\n\n      - keep:/b',
	'      - type: tmpfs\n        target: /run\n    environment:\n      A: "/srv/x y"',
])('copies a compose service with volumes of its own: %s', async (lines) => {
	const composeFile = `services:\r\n  web:\n    image: nginx:1.29\n    volumes:\n${lines}\n  other:\n    image: x\n    volumes: [keep:/data, "keep:/b c"]\nvolumes:\n  keep:\n  "more": {}\n  third:\n    driver: local\nnetworks:\n  a: {}\n`;
	replies = [json({ ...stack, composeFile }), json({ environmentId: 'e9' })];
	await send(options, 'projects.duplicate', copy('compose', 'c1'));
	expect(calls).toHaveLength(2);
});

test.each([
	[
		'application',
		'a1',
		{ ...web, domains: [{ host: 'a.example' }] },
		'domains',
	],
	['application', 'a1', { ...web, domains: undefined }, 'domains'],
	[
		'application',
		'a1',
		{ ...web, ports: [{ publishedPort: 81 }] },
		'published ports',
	],
	['application', 'a1', { ...web, sourceType: 'github' }, 'automatic deploys'],
	[
		'application',
		'a1',
		{
			...web,
			sourceType: 'github',
			autoDeploy: false,
			isPreviewDeploymentsActive: true,
		},
		'automatic deploys',
	],
	[
		'application',
		'a1',
		{ ...web, mounts: [{ type: 'volume', volumeName: 'web-12' }] },
		'the volume web-12',
	],
	[
		'application',
		'a1',
		{ ...web, mounts: [{ type: 'bind', hostPath: '/srv' }] },
		'a folder of the server',
	],
	['application', 'a1', { ...web, mounts: null }, 'a folder of the server'],
	[
		'application',
		'a1',
		{ ...web, environmentId: 'e2' },
		'not in this environment',
	],
	['postgres', 'p1', { ...orders, externalPort: 5433 }, 'an external port'],
	[
		'postgres',
		'p1',
		{ ...orders, mounts: [{ type: 'volume', volumeName: 'shared' }] },
		'the volume shared',
	],
	[
		'compose',
		'c1',
		{ ...stack, composeFile: file, domains: [{ host: 'a.example' }] },
		'domains',
	],
	[
		'compose',
		'c1',
		{ ...stack, composeFile: file, command: 'compose -p shop up' },
		'command of its own',
	],
	[
		'compose',
		'c1',
		{ ...stack, sourceType: 'git', composeFile: '' },
		'in a repository',
	],
	...[
		'    ports: ["80:80"]',
		"    'ports':\n      - 80:80",
		'    network_mode: host',
		'    volumes:\n      - /srv/a:/a',
		'    volumes: ["/srv/a:/a"]',
		'    volumes:\n      - ~/a:/a',
		'    volumes:\n      - ../../x:/a',
		'    volumes:\n      - ${DIR}/a:/a',
		'    volumes:\n      - type: bind\n        source: /srv/a',
		'    volumes: ["/srv/shop data:/data"]',
		'    volumes:\n      - "/srv/shop data:/data"',
		"    volumes:\n      - '/srv/shop data:/data'",
		'    volumes:\n      - /srv/shop data:/data',
		'    volumes: ["a:/a", \'./a/../../my data:/data\']',
		'    volumes:\n      - type: bind\n        source: "/srv/shop data"',
		'    volumes:\n      - type: bind\n        source: >-\n          /srv/shop',
		'    volumes:\n      - >-\n        /srv/shop:/data',
		'    volumes:\n      - "\\x2fsrv/shop:/data"',
		'    volumes:\n      - *shop',
		'    volumes: *shop',
		'    volumes:\n    - {type: bind, source: "/srv", target: /a}',
		'    volumes:\n      [ "/srv/shop data:/data" ]',
		'    volumes: ["/srv/shop data:/data",\n      "a:/a"]',
		'    "vol\\x75mes":\n      - "/srv/shop data:/data"',
		'    ? volumes\n    : - "/srv/shop data:/data"',
		'  two: {image: x, volumes: ["/srv/shop data:/data"]}',
		'x-a: &a\n  volumes:\n    - "/srv/shop data:/data"',
		'volumes:\n  data:\n    driver_opts: {type: nfs, o: "addr=10.0.0.1", device: ":/shop"}',
		'volumes:\n  data:\n    driver: nfs',
		'    container_name: shop',
		'volumes:\n  keep:\n    external: true',
		'volumes:\n  keep:\n    name: shop',
		'    labels:\n      - traefik.http.routers.a.rule=Host(`a.example`)',
	].map((more) => [
		'compose',
		'c1',
		{
			...stack,
			composeFile: /^\w/.test(more)
				? `${file}${more}\n`
				: `services:\n  web:\n    image: nginx:1.29\n${more}\n`,
		},
		'',
	]),
] as [string, string, Record<string, Raw>, string][])(
	'does not copy %s %s with %j',
	async (type, id, record, words) => {
		replies = [json(record)];
		const error = await failure(
			send(options, 'projects.duplicate', copy(type, id)),
		);
		expect(error.message).toContain('nothing was copied');
		expect(error.message).toContain(words);
		expect(calls).toHaveLength(1);
	},
);

test('deletes the volumes of a compose service, but not those of a stack', async () => {
	for (const [composeType, deleteVolumes] of [
		['docker-compose', true],
		['stack', false],
	] as const) {
		calls = [];
		replies = [
			json({ composeId: 'c1', composeType }),
			json({ composeId: 'c1' }),
		];
		await send(options, 'compose.delete', { composeId: 'c1', deleteVolumes });
		expect(calls[1]).toMatchObject({
			url: 'compose.delete',
			body: { composeId: 'c1', deleteVolumes },
		});
	}
});

test('a rollback that leaves something out needs a yes', async () => {
	const args = { applicationId: 'a1', rollbackId: 'b1' };
	const list = [{ rollbackId: null }, { rollbackId: 'b1' }];
	replies = [
		json({ applicationId: 'a1', mounts: [{ type: 'volume' }], args: null }),
		json(list),
		empty(),
	];
	expect(await send(options, 'rollbacks.run', args)).toBeNull();
	expect(calls[2]).toMatchObject({
		url: 'rollback.rollback',
		body: { rollbackId: 'b1' },
	});

	for (const [record, words] of [
		[{ mounts: [{ type: 'file' }], args: [] }, 'type file'],
		[{ mounts: [], args: ['--port'] }, 'arguments'],
		[{}, 'type file'],
	] as const) {
		calls = [];
		replies = [json({ applicationId: 'a1', ...record }), json(list)];
		expect(
			(await failure(send(options, 'rollbacks.run', args))).message,
		).toContain(words);
		expect(calls).toHaveLength(2);
		replies = [json({ applicationId: 'a1', ...record }), json(list), empty()];
		await send(options, 'rollbacks.run', { ...args, acceptMissing: true });
	}
	replies = [
		json({ applicationId: 'a1', mounts: [], args: null }),
		json([{ rollbackId: 'b2' }]),
	];
	expect(
		(await failure(send(options, 'rollbacks.run', args))).message,
	).toContain('no deployment with this rollbackId');
});

test('Redis does not get a command that leaves it without a password', async () => {
	const args = { type: 'redis', databaseId: 'r1' };
	for (const command of [
		'redis-server --maxmemory 256mb',
		'redis-server --requirepass',
		'redis-server --requirepass --port 1',
	])
		expect(
			(
				await failure(
					send(options, 'databases.setRunOptions', { ...args, command }),
				)
			).message,
		).toContain('without a password');
	expect(calls).toHaveLength(0);
	for (const command of ['redis-server --requirepass made-up', null]) {
		replies = [json({ redisId: 'r1' })];
		await send(options, 'databases.setRunOptions', { ...args, command });
	}
});

test('the volumes of Dokploy itself are not mounted', async () => {
	for (const volumeName of ['dokploy', 'dokploy-postgres', 'dokploy-redis'])
		for (const [id, more] of [
			['mounts.create', { type: 'volume' }],
			['mounts.update', { mountId: 'm1' }],
		] as const)
			expect(
				(await failure(send(options, id, { ...more, volumeName }))).message,
			).toContain('Dokploy itself');
	expect(calls).toHaveLength(0);
});

test('a role counts only when the member has it', async () => {
	const args = { memberId: 'm1', role: 'member' };
	replies = [
		json(true),
		json([
			{ id: 'm2', role: 'member' },
			{ id: 'm1', role: 'member' },
		]),
	];
	expect(await send(options, 'members.setRole', args)).toBe(true);
	for (const list of [[{ id: 'm1', role: 'admin' }], [], null]) {
		replies = [json(true), json(list)];
		expect(
			(await failure(send(options, 'members.setRole', args))).message,
		).toContain('does not have this role');
	}
	replies = [
		json({ status: 'pending', email: 'kim@example.org', role: 'admin' }),
	];
	expect(
		(
			await failure(
				send(options, 'members.invite', {
					email: 'kim@example.org',
					role: 'member',
				}),
			)
		).message,
	).toContain('another role');
});

test('an answer of false is not a success', async () => {
	replies = [
		json({ scheduleId: 's1', scheduleType: 'application' }),
		json(false),
	];
	const error = await failure(
		send(options, 'schedules.delete', { scheduleId: 's1' }),
	);
	expect(error.message).toContain('Check the outcome');
});

test('each kind of database has its own route', async () => {
	replies = [json([]), json({ mongoId: 'm1' })];
	await send(options, 'databases.readLogs', {
		type: 'mariadb',
		databaseId: 'm1',
		tail: 5,
	});
	await send(options, 'databases.setExternalPort', {
		type: 'mongo',
		databaseId: 'm1',
		externalPort: null,
	});
	expect(paths()).toEqual([
		'GET mariadb.readLogs?tail=5&mariadbId=m1',
		'POST mongo.saveExternalPort',
	]);
	expect(calls[1]?.body).toEqual({ mongoId: 'm1', externalPort: null });
});

test.each([
	['projects.update', { projectId: 'p1' }],
	['databases.update', { type: 'redis', databaseId: 'r1' }],
	['applications.setVariables', { applicationId: 'a1' }],
	['applications.setVariables', { applicationId: 'a1', set: {} }],
	['applications.setVariables', { applicationId: 'a1', set: { 'A B': '1' } }],
	['compose.delete', { composeId: 'c1' }],
	[
		'domains.create',
		{ https: true, certificateType: 'none', host: 'a.example' },
	],
	[
		'domains.create',
		{
			https: true,
			certificateType: 'none',
			host: 'a.example',
			composeId: 'c1',
		},
	],
	[
		'domains.create',
		{
			https: true,
			certificateType: 'none',
			host: 'https://a.example/x',
			applicationId: 'a1',
		},
	],
	[
		'mounts.create',
		{ type: 'file', mountPath: '/a', serviceType: 'redis', serviceId: 'r1' },
	],
	[
		'notifications.createSlack',
		{ name: 'a', channel: '#a', webhookUrl: 'https://hooks.example/a' },
	],
	[
		'notifications.createCustom',
		{ name: 'a', endpoint: 'http://hooks.example/a', appDeploy: true },
	],
	[
		'databases.changePassword',
		{ type: 'mysql', databaseId: 'm1', password: "a'; drop" },
	],
	[
		'applications.setGitRepository',
		{
			applicationId: 'a1',
			customGitUrl: 'https://a:b@git.example.org/a',
			customGitBranch: 'main',
			customGitSSHKeyId: null,
		},
	],
	[
		'schedules.create',
		{
			name: 'a',
			applicationId: 'a1',
			command: 'c',
			enabled: true,
			cronExpression: 'daily',
		},
	],
	['applications.setRunOptions', { applicationId: 'a1', memoryLimit: '512m' }],
	['applications.setRunOptions', { applicationId: 'a1', replicas: -1 }],
	['containers.remove', { containerId: 'a; rm' }],
	['containers.remove', { containerId: '' }],
	['databases.get', { type: 'libsql', databaseId: 'x' }],
	['applications.stop', { applicationId: '' }],
	['maintenance.cleanVolumes', { serverId: '' }],
] as [Id, Record<string, Raw>][])('%s does not take %j', (id, args) => {
	expect(inputs[id].safeParse(args).success).toBe(false);
});

test.each([
	'server --password "made up secret" -v',
	"server --password 'made up secret' -v",
	'PASSWORD="made up secret" server -v',
	"API_KEY=' made up secret' server -v",
	'TOKEN="made \\" up secret" server -v',
	'server --token "made up secret',
])('hides the whole quoted secret in %s', async (command) => {
	replies = [json({ applicationId: 'a1', command })];
	const { command: shown } = Object(
		await send(options, 'applications.get', { applicationId: 'a1' }),
	);
	expect(shown).toContain('[hidden]');
	expect(shown).not.toMatch(/made|up|secret/);
	expect(shown).toContain('server');
});

test.each([
	[
		'applications.start',
		{ applicationId: 'a1' },
		{ applicationId: 'a1', name: 'Web', appName: 'web-1' },
	],
	[
		'databases.start',
		{ type: 'mysql', databaseId: 'm1' },
		{ mysqlId: 'm1', name: 'Shop', appName: 'db-1' },
	],
] as const)('%s leaves a service that runs alone', async (id, args, record) => {
	// The status in Dokploy says how the last deploy went, not whether the service runs.
	replies = [
		json({ ...record, applicationStatus: 'error' }),
		json([{ state: 'shutdown' }, { state: 'running' }]),
	];
	expect(await send(options, id, args)).toEqual({ ...record, changed: false });
	expect(calls).toHaveLength(2);
	expect(calls[1]?.url).toBe(
		`docker.getServiceContainersByAppName?appName=${record.appName}`,
	);

	replies = [
		json({ ...record, applicationStatus: 'done' }),
		json([{ state: 'shutdown' }]),
		json({ ...record, applicationStatus: 'done' }),
	];
	expect(await send(options, id, args)).toEqual(record);
	expect(calls).toHaveLength(5);

	replies = [json(record), json({ message: 'x' }, 403)];
	expect((await failure(send(options, id, args))).message).toContain(
		'nothing was started',
	);
});

test('a database change is done only when the reply shows that database', async () => {
	for (const reply of [
		{ mysqlId: 'other' },
		{ name: 'x' },
		{ status: 'rejected' },
	]) {
		replies = [json(reply)];
		const error = await failure(
			send(options, 'databases.stop', { type: 'mysql', databaseId: 'm1' }),
		);
		expect(error.message).toContain('Check the outcome before retrying.');
	}
});

test('an invitation is made only when the reply shows it open', async () => {
	replies = [json({ status: 'rejected' })];
	const error = await failure(
		send(options, 'members.invite', {
			email: 'kim@example.org',
			role: 'member',
		}),
	);
	expect(error.message).toContain('Check the outcome before retrying.');
});

const git = {
	customGitUrl: 'https://git.example.org/a.git',
	customGitBranch: 'main',
	customGitSSHKeyId: null,
};
const github = {
	githubId: 'g1',
	owner: 'acme',
	repository: 'shop',
	branch: 'main',
};
const runs = [{ status: 'done', deploymentId: 'd2' }];
const source = {
	applicationId: 'a1',
	customGitBuildPath: '/',
	watchPaths: null,
	enableSubmodules: false,
	buildPath: '/',
	triggerType: 'push',
};
const times = {
	schedule: '@daily',
	cronExpression: '@daily',
	prefix: '/',
	destinationId: 'd1',
};
const backup = {
	backupId: 'b1',
	databaseType: 'mongo',
	enabled: true,
	database: 'shop',
	keepLatestCount: 3,
	serviceName: null,
	metadata: null,
	...times,
};
// The reply of the server to each change, as it was seen on a real one.
test.each([
	[
		'applications.setGitRepository',
		{ applicationId: 'a1', ...git },
		[source, true],
		true,
	],
	[
		'applications.setGithubRepository',
		{ applicationId: 'a1', ...github },
		[source, true],
		true,
	],
	[
		'applications.setBuild',
		{ applicationId: 'a1', buildType: 'static' },
		[
			{
				applicationId: 'a1',
				dockerfile: null,
				dockerContextPath: null,
				dockerBuildStage: null,
				publishDirectory: null,
				isStaticSpa: false,
				herokuVersion: '24',
				railpackVersion: '0.15.4',
			},
			true,
		],
		true,
	],
	[
		'domains.update',
		{ domainId: 'd1', port: 80 },
		[{ domainId: 'd1', host: 'a.example' }, { domainId: 'd1' }],
		{ domainId: 'd1' },
	],
	[
		'schedules.update',
		{ scheduleId: 's1', enabled: false },
		[
			{
				scheduleId: 's1',
				scheduleType: 'compose',
				name: 'n',
				command: 'c',
				...times,
			},
			{ scheduleId: 's1' },
		],
		{ scheduleId: 's1' },
	],
	['backups.update', { backupId: 'b1', enabled: true }, [backup, null], null],
	[
		'volumeBackups.update',
		{ volumeBackupId: 'v1', enabled: true },
		[
			{
				volumeBackupId: 'v1',
				serviceType: 'application',
				name: 'n',
				volumeName: 'data',
				...times,
			},
			{ volumeBackupId: 'v1' },
		],
		{ volumeBackupId: 'v1' },
	],
	[
		'backups.run',
		{ backupId: 'b1' },
		[{ backupId: 'b1', databaseType: 'mysql' }, [], true, runs],
		runs[0],
	],
	['volumeBackups.run', { volumeBackupId: 'v1' }, [[], null, runs], runs[0]],
	[
		'volumeBackups.create',
		{
			serviceType: 'postgres',
			serviceId: 'p1',
			name: 'n',
			volumeName: 'data',
			prefix: '/',
			cronExpression: '@daily',
			destinationId: 'd1',
			enabled: true,
			turnOff: false,
			keepLatestCount: 3,
		},
		[{ postgresId: 'p1', serverId: null }, { volumeBackupId: 'v1' }],
		{ volumeBackupId: 'v1' },
	],
	[
		'projects.duplicate',
		{ sourceEnvironmentId: 'e1', name: 'Copy' },
		[{ environmentId: 'e9' }],
		{ environmentId: 'e9' },
	],
	[
		'compose.delete',
		{ composeId: 'c1', deleteVolumes: true },
		[{ composeId: 'c1', composeType: 'docker-compose' }, { composeId: 'c1' }],
		{ composeId: 'c1' },
	],
	[
		'rollbacks.run',
		{ applicationId: 'a1', rollbackId: 'b1' },
		[
			{ applicationId: 'a1', mounts: [], args: null },
			[{ rollbackId: 'b1' }],
			null,
		],
		null,
	],
	[
		'members.setRole',
		{ memberId: 'm1', role: 'admin' },
		[true, [{ id: 'm1', role: 'admin' }]],
		true,
	],
	[
		'databases.restart',
		{ type: 'mysql', databaseId: 'm1' },
		[{ mysqlId: 'm1', appName: 'db-1' }, true],
		true,
	],
	[
		'databases.setVariables',
		{ type: 'mysql', databaseId: 'm1', set: { A: '1' } },
		[{ mysqlId: 'm1', env: 'B=2' }, true],
		{ variables: ['B', 'A'] },
	],
] as const)(
	'%s runs from the first look to the last reply',
	async (id, args, answers, result) => {
		expect(inputs[id].safeParse(args).error).toBeUndefined();
		replies = answers.map((answer) => json(answer));
		expect(await send(options, id, args)).toEqual(result);
		expect(calls).toHaveLength(answers.length);
	},
);

test('hides secrets in a very long text without delay', async () => {
	const long = `${'pass-'.repeat(60_000)} ${'a.'.repeat(60_000)} token=made`;
	replies = [json(long)];
	const started = Date.now();
	const shown = String(
		await send(options, 'deployments.readLogs', { deploymentId: 'd1' }),
	);
	expect(Date.now() - started).toBeLessThan(3000);
	expect(shown.endsWith('token=[hidden]')).toBe(true);
});

test('reads a very long part of a command without delay', async () => {
	replies = [
		json({
			Id: 'c1',
			Config: { Cmd: [`${'key'.repeat(16_000)}!`, '--password', 'made up'] },
		}),
	];
	const started = Date.now();
	const { command } = Object(
		await send(options, 'containers.get', { containerId: 'c1' }),
	);
	expect(Date.now() - started).toBeLessThan(500);
	expect(command.endsWith('--password [hidden]')).toBe(true);
});
