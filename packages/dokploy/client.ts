import type { routes } from './endpoints/routes';
import { routes as table } from './endpoints/routes';
import { edit, names } from './env';
import type { Problem, Route } from './transport';
import { run } from './transport';

/** Accepts the address as people copy it, and returns it without a trailing slash or the page they were on. */
export function server(raw: string) {
	let url: URL;
	try {
		url = new URL(raw.includes('://') ? raw : `https://${raw}`);
	} catch {
		throw new Error('Invalid server URL');
	}
	const local =
		url.protocol === 'http:' &&
		['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (
		url.username ||
		url.password ||
		raw.includes('\\') ||
		(url.protocol !== 'https:' && !local)
	)
		throw new Error('Invalid server URL');
	return (
		url.origin +
		url.pathname
			.replace(/\/+$/, '')
			.replace(/\/(dashboard(\/.*)?|api|swagger)$/, '')
	);
}

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;

// What the server says in words, and what it means here.
const SAYS: readonly [says: RegExp, meaning: string][] = [
	[/Rate limit/i, 'too many requests with this key, wait before the next one'],
	[/read-only/i, 'this key can only read, make one that can also write'],
	[
		/no such container|No running container/i,
		'there is no such container, or it is not running',
	],
	[/is not running/i, 'it is not running any more'],
	[
		/default environment|environment named/i,
		'the first environment of a project has a fixed name and stays',
	],
	[/active services/i, 'there are services in it, move or delete them first'],
	[
		/own role|organization owner|instance owner|owner role|root account/i,
		'the role of the owner and of yourself cannot be changed here',
	],
	[/already a member/i, 'this person is in the organization already'],
	[/already (exists|in use|allocated)/i, 'the name or port is in use already'],
	[/does not belong to the service/i, 'this volume is not one of that service'],
	[
		/no such host|dial tcp|could not resolve|connection refused/i,
		'the server could not reach that address',
	],
	[
		/docker login|unauthorized: |login attempt/i,
		'the registry did not accept this login',
	],
	[
		/not found|not a member|No such/i,
		'there is no such record, or this key cannot see it',
	],
	[
		/not authorized|don't have|not allowed|permission|FORBIDDEN|Your role/i,
		'the person who made the key has no right to this',
	],
	[/licen[cs]e|enterprise/i, 'this needs a Dokploy licence on the server'],
];

// The body of a failed reply can be anything: {message, code, data, issues: [{path}]}.
function problem(_status: number, body: unknown): Problem {
	const { message, code, issues } = Object(body);
	return {
		text: SAYS.find(([says]) => says.test(String(message ?? '')))?.[1],
		code: typeof code === 'string' && /^[A-Z_]+$/.test(code) ? code : undefined,
		fields: (Array.isArray(issues) ? issues : [])
			.map((issue) => Object(issue).path)
			.map((path) => (Array.isArray(path) ? path.join('.') : undefined))
			.filter(Boolean),
	};
}

const HIDDEN = '[hidden]';
// The same names the server hides in its own audit log, without the ids.
const SECRET =
	/(pass(word|phrase|wd)?|secret|token|api_?key|access_?key|private_?key|authorization|cookie|credentials?|webhook_?url|connection_?string|dsn|otp|backup_?codes|compose_?file|docker_?compose|traefik_?config|additional_?flags|extra_?config|encryption_?key|certificate_?data)$|^(key|content|headers|script)$/i;
const VARIABLES = /^(preview)?_?(env|build_?args|build_?secrets)$/i;
const ID = /(Id|Ids)$/;
const COMMAND =
	/^(command|cmd|args|entrypoint|errorMessage|error|description|title)$/i;

/** Takes logins and queries out of addresses, and secrets out of the text of a command. */
const redact = (text: string) =>
	text
		.replace(
			/-----BEGIN [A-Z ]{0,40}PRIVATE KEY-----[\s\S]*?(?:-----END [A-Z ]{0,40}PRIVATE KEY-----|$)/g,
			HIDDEN,
		)
		.replace(/\b([a-z][a-z0-9+.-]{0,30}:\/\/)[^\s/@]+@/gi, `$1${HIDDEN}@`)
		.replace(/(\bBearer\s+)\S+/gi, `$1${HIDDEN}`)
		// A name is read once from its start, so that a long log takes no longer than its length.
		// A quoted value can go over several lines.
		.replace(
			/(?<![\w-])([\w-]{0,200}?(?:pass(?:word|wd|phrase)?|secret|token|(?:api|access|private)[-_]?key)[\w-]{0,200}(?:\\?["'])?\s*[=:]\s*)(\\["'].*?\\["']|"(?:\\[\s\S]|[^"\\]){0,4000}"|'(?:\\[\s\S]|[^'\\]){0,4000}'|"(?:\\.|[^"\\\n])*|'(?:\\.|[^'\\\n])*|[^\s"']+)/gi,
			`$1${HIDDEN}`,
		)
		.replace(
			/(--[\w-]{0,200}?(?:pass(?:word|wd|phrase)?|secret|token|key)[\w-]{0,200}\s+)(\\["'].*?\\["']|"(?:\\[\s\S]|[^"\\]){0,4000}"|'(?:\\[\s\S]|[^'\\]){0,4000}'|"(?:\\.|[^"\\\n])*|'(?:\\.|[^'\\\n])*|\S+)/gi,
			`$1${HIDDEN}`,
		);
const address = (text: string) => {
	try {
		const url = new URL(text);
		url.username = '';
		url.password = '';
		url.search = '';
		url.hash = '';
		return String(url);
	} catch {
		return HIDDEN;
	}
};

/** Leaves the secrets out of a reply. Of environment variables only the names stay. */
// Replies have passed no schema yet, so anything can come in.
function clean(value: unknown, name = ''): unknown {
	if (VARIABLES.test(name) && typeof value === 'string') return names(value);
	if (value === null || value === undefined || value === '') return value;
	if (SECRET.test(name) && !ID.test(name) && typeof value !== 'boolean')
		return Array.isArray(value) ? value.map(() => HIDDEN) : HIDDEN;
	if (Array.isArray(value)) return value.map((item) => clean(item, name));
	if (typeof value === 'string') {
		if (name === 'endpoint')
			return URL.canParse(value) ? new URL(value).origin : HIDDEN;
		if (COMMAND.test(name)) return redact(value);
		return /^[a-z][a-z0-9+.-]*:\/\//i.test(value) ? address(value) : value;
	}
	if (typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			// A rollback keeps the whole application with all its secrets.
			.filter(([key]) => key !== 'fullContext')
			.map(([key, item]) => [key, clean(item, key)]),
	);
}

/** Only the named fields of a record. */
// Replies have passed no schema yet, so anything can come in.
function pick(value: unknown, fields: readonly string[]) {
	return Object.fromEntries(
		Object.entries(Object(value)).filter(([name]) => fields.includes(name)),
	);
}

const NAMED =
	'-{0,2}[\\w-]*(?:pass(?:word|wd|phrase)?|secret|token|key)[\\w-]*';
const OPTION = new RegExp(`^${NAMED}$`, 'i');
const ASSIGNED = new RegExp(`^(${NAMED}=)[^]+$`, 'i');
/** The parts of a command in one line. A part behind a name such as --password is hidden whole. */
const commandOf = (parts: readonly unknown[]) =>
	parts
		.map((part, n) =>
			OPTION.test(String(parts[n - 1] ?? ''))
				? HIDDEN
				: redact(String(part).replace(ASSIGNED, `$1${HIDDEN}`)),
		)
		.join(' ');

/** One container as Docker describes it, without its labels, which can hold logins. */
// Docker's answer has passed no schema yet.
function container(raw: unknown) {
	const { Config, HostConfig, NetworkSettings, Mounts, State } = Object(raw);
	const { Env, Cmd, Image, WorkingDir, ExposedPorts } = Object(Config);
	return {
		...pick(raw, ['Id', 'Name', 'Created', 'RestartCount']),
		image: Image,
		state: pick(State, [
			'Status',
			'Running',
			'ExitCode',
			'OOMKilled',
			'StartedAt',
			'FinishedAt',
			'Restarting',
		]),
		health: Object(Object(State).Health).Status,
		command: Array.isArray(Cmd) ? commandOf(Cmd) : undefined,
		workingDir: WorkingDir,
		variables: (Array.isArray(Env) ? Env : []).map(
			(entry) => String(entry).split('=')[0],
		),
		ports: Object.keys(Object(ExposedPorts)),
		mounts: (Array.isArray(Mounts) ? Mounts : []).map((mount) =>
			pick(mount, ['Type', 'Name', 'Source', 'Destination', 'RW']),
		),
		networks: Object.keys(Object(Object(NetworkSettings).Networks)),
		memoryLimit: Object(HostConfig).Memory,
		cpuLimit: Object(HostConfig).NanoCpus,
	};
}

const INVITATION = ['email', 'role', 'status', 'expiresAt'];
// The reply has passed no schema yet.
function show(id: Id, reply: unknown): unknown {
	switch (id) {
		case 'containers.get':
			// The server answers with nothing when Docker knows no such container.
			if (reply === null)
				throw new Error('There is no such container on this server.');
			return container(reply);
		case 'applications.readLogs':
		case 'compose.readLogs':
		case 'databases.readLogs':
		case 'deployments.readLogs':
			return typeof reply === 'string' ? redact(reply) : reply;
		case 'compose.readFile':
			return { composeFile: Object(reply).composeFile };
		case 'members.invite':
			if (Object(reply).status !== 'pending')
				throw new Error(
					'Dokploy members.invite: the reply shows no open invitation. Check the outcome before retrying.',
				);
			return pick(reply, INVITATION);
		case 'schedules.run':
			if (Object(reply).status !== 'done')
				throw new Error(
					'Dokploy schedules.run: the server did not say that the command is done. Check the outcome before retrying.',
				);
			break;
		case 'applications.start':
		case 'applications.stop':
		case 'databases.start':
		case 'databases.stop': {
			// The server read this record before the change, so its state is the old one.
			const { applicationStatus: _, ...record } = Object(clean(reply));
			return record;
		}
		case 'members.listInvitations':
			return Array.isArray(reply)
				? reply.map((item) => pick(item, INVITATION))
				: reply;
		case 'gitProviders.listGithubRepositories':
			return Array.isArray(reply)
				? reply.map((item) => ({
						...pick(item, [
							'id',
							'name',
							'full_name',
							'private',
							'default_branch',
							'description',
							'pushed_at',
						]),
						owner: pick(Object(item).owner, ['login']),
					}))
				: reply;
		case 'gitProviders.listGithubBranches':
			return Array.isArray(reply)
				? reply.map((item) => pick(item, ['name', 'protected']))
				: reply;
		case 'compose.listTemplates':
			return Array.isArray(reply)
				? reply.map((item) =>
						pick(item, ['id', 'name', 'version', 'description', 'tags']),
					)
				: reply;
	}
	return clean(reply);
}

const KINDS = ['postgres', 'mysql', 'mariadb', 'mongo', 'redis', 'libsql'];
const EVENTS = [
	'appDeploy',
	'appBuildError',
	'databaseBackup',
	'volumeBackup',
	'dokployBackup',
	'dokployRestart',
	'dockerCleanup',
	'serverThreshold',
];

/** The containers Dokploy itself consists of. */
const OWN = /^\/?dokploy(-(postgres|redis|traefik|monitoring))?(\.|$)/;

/** The databases operations are one route per kind of database. */
function database(
	route: Route,
	{ type, databaseId, ...rest }: Loose,
): [Route, Loose] {
	const field = `${type}Id`;
	return [
		{
			...route,
			path: route.path.replace('/postgres.', `/${type}.`),
			...(route.query && {
				query: route.query
					.filter((name) => name !== 'type')
					.map((name) => (name === 'databaseId' ? field : name)),
			}),
		},
		databaseId === undefined ? rest : { ...rest, [field]: databaseId },
	];
}

export async function send(resolved: string, id: Id, args: Loose) {
	const { baseUrl, key } = JSON.parse(resolved);
	if (JSON.stringify(args).includes(HIDDEN))
		throw new Error(
			`${HIDDEN} stands for a value this plugin does not show, so it cannot be saved.`,
		);
	const target = {
		base: server(baseUrl),
		headers: { 'x-api-key': key },
		secrets: [key, args.password, args.secretAccessKey, args.accessKey].filter(
			(value) => typeof value === 'string',
		),
	};
	const call = (name: Id, sent: Loose, path?: string) => {
		const route: Route = path ? { ...table[name], path } : table[name];
		const [there, body] =
			name.startsWith('databases.') && sent.type
				? database(route, sent)
				: [route, sent];
		return run(id, there, target, body, problem);
	};
	/** Reads the record that is about to change, and makes sure that it is the right one. */
	const current = async (
		name: Id,
		field: string,
		look: Loose = { [field]: args[field] },
	) => {
		const record = Object(await call(name, look)) as Loose;
		if (record[field] !== (look[field] ?? look.databaseId))
			throw new Error('The record could not be read, so nothing was changed.');
		return record;
	};
	const finish = async (sent: Loose, path?: string) => {
		const reply = await call(id, sent, path);
		// Some routes answer false when they could not do it.
		if (reply === false)
			throw new Error(
				`Dokploy ${id}: the server says that it did not work. Check the outcome before retrying.`,
			);
		if (
			id.startsWith('databases.') &&
			table[id].riskLevel !== 'read' &&
			reply !== true &&
			args.databaseId !== undefined &&
			Object(reply)[`${args.type}Id`] !== args.databaseId
		)
			throw new Error(
				`Dokploy ${id}: the reply does not show the database. Check the outcome before retrying.`,
			);
		return show(id, reply);
	};
	/** The server answers the same whether a backup worked or not, so its last run is read. */
	const outcome = async (type: string, record: unknown) => {
		const runs = await call('deployments.listByType', { id: record, type });
		const { status, deploymentId } = Object(
			Array.isArray(runs) ? runs[0] : undefined,
		);
		if (status !== 'done')
			throw new Error(
				`Dokploy ${id}: the backup ${status === 'error' ? 'failed' : 'did not say that it is done'}. deployments.listByType and deployments.readLogs show why.`,
			);
		return { status, deploymentId };
	};
	/** Dokploy would share its own address with an application. */
	const elsewhere = (host: unknown) => {
		if (String(host).toLowerCase() === new URL(target.base).hostname)
			throw new Error(
				'This is the host name of Dokploy itself, so nothing was changed.',
			);
	};
	switch (id) {
		case 'projects.setVariables':
		case 'environments.setVariables':
		case 'applications.setVariables':
		case 'compose.setVariables':
		case 'databases.setVariables':
			return setVariables(id, args, current, call);
		case 'projects.delete': {
			const { environments } = await current('projects.get', 'projectId');
			if (!Array.isArray(environments))
				throw new Error(
					'The project could not be read, so nothing was deleted.',
				);
			const busy = environments.some((environment) =>
				['applications', 'compose', ...KINDS].some((kind) => {
					const services = Object(environment)[kind];
					return (
						services !== undefined &&
						!(Array.isArray(services) && !services.length)
					);
				}),
			);
			if (busy)
				throw new Error(
					'The project still has services, and Dokploy would forget them while they keep running. Nothing was deleted. Delete the services first.',
				);
			break;
		}
		case 'applications.reload': {
			const { appName } = await current('applications.get', 'applicationId');
			return finish({ ...args, appName });
		}
		case 'databases.restart': {
			const { appName } = await current('databases.get', `${args.type}Id`, {
				type: args.type,
				databaseId: args.databaseId,
			});
			return finish({ ...args, appName });
		}
		// A start sets the number of copies to one, so a service that runs is left alone.
		case 'applications.start': {
			const now = await current('applications.get', 'applicationId');
			if (now.applicationStatus !== 'done') break;
			return {
				...pick(clean(now), ['applicationId', 'name', 'appName']),
				changed: false,
			};
		}
		case 'databases.start': {
			const now = await current('databases.get', `${args.type}Id`, {
				type: args.type,
				databaseId: args.databaseId,
			});
			if (now.applicationStatus !== 'done') break;
			return {
				...pick(clean(now), [`${args.type}Id`, 'name', 'appName']),
				changed: false,
			};
		}
		case 'applications.setBuild':
			return finish({
				...pick(await current('applications.get', 'applicationId'), [
					'dockerfile',
					'dockerContextPath',
					'dockerBuildStage',
					'publishDirectory',
					'isStaticSpa',
					'herokuVersion',
					'railpackVersion',
				]),
				...args,
			});
		case 'applications.setGitRepository':
			return finish({
				...pick(await current('applications.get', 'applicationId'), [
					'customGitBuildPath',
					'watchPaths',
					'enableSubmodules',
				]),
				...args,
			});
		case 'applications.setGithubRepository':
			return finish({
				...pick(await current('applications.get', 'applicationId'), [
					'buildPath',
					'watchPaths',
					'enableSubmodules',
					'triggerType',
				]),
				...args,
			});
		// These would cut the connection off, or stop Dokploy for everyone.
		case 'containers.restart':
		case 'containers.start':
		case 'containers.stop':
		case 'containers.remove': {
			const { Name, Config } = Object(
				await call('containers.get', args),
			) as Loose;
			const { Image } = Object(Config);
			if (typeof Name !== 'string' || typeof Image !== 'string')
				throw new Error(
					'There is no such container on this server, so nothing was changed.',
				);
			if (OWN.test(Name) || /^dokploy\/dokploy([:@]|$)/.test(Image))
				throw new Error(
					'This container belongs to Dokploy itself, so nothing was changed. Do it on the server.',
				);
			break;
		}
		case 'domains.create':
			elsewhere(args.host);
			break;
		case 'domains.update': {
			const { host } = await current('domains.get', 'domainId');
			if (args.host !== undefined) elsewhere(args.host);
			return finish({ host, ...args });
		}
		case 'backups.delete':
			if (
				!KINDS.includes(
					String((await current('backups.get', 'backupId')).databaseType),
				)
			)
				throw new Error(
					'This is the backup of Dokploy itself, so it was not deleted. Delete it in Dokploy.',
				);
			break;
		case 'schedules.update':
		case 'schedules.run':
		case 'schedules.delete': {
			const now = await current('schedules.get', 'scheduleId');
			if (now.scheduleType !== 'application' && now.scheduleType !== 'compose')
				throw new Error(
					'This schedule runs on the server itself, not in a container, so nothing was done. Use Dokploy for it.',
				);
			if (id !== 'schedules.update') break;
			return finish({
				...pick(now, ['name', 'cronExpression', 'command']),
				...args,
			});
		}
		case 'backups.update': {
			const now = await current('backups.get', 'backupId');
			if (!KINDS.includes(String(now.databaseType)))
				throw new Error(
					'This is a backup of Dokploy itself, with all its secrets, so nothing was changed. Change it in Dokploy.',
				);
			return finish({
				...pick(now, [
					'schedule',
					'enabled',
					'prefix',
					'destinationId',
					'database',
					'keepLatestCount',
					'serviceName',
					'metadata',
					'databaseType',
				]),
				...args,
			});
		}
		case 'volumeBackups.update':
			return finish({
				...pick(await current('volumeBackups.get', 'volumeBackupId'), [
					'name',
					'volumeName',
					'prefix',
					'cronExpression',
					'destinationId',
				]),
				...args,
			});
		case 'backups.run': {
			const { databaseType, composeId } = await current(
				'backups.get',
				'backupId',
			);
			const route = composeId
				? 'Compose'
				: {
						postgres: 'Postgres',
						mysql: 'MySql',
						mariadb: 'Mariadb',
						mongo: 'Mongo',
					}[String(databaseType)];
			if (!route)
				throw new Error(
					'This plugin cannot run a backup of this kind. Run it in Dokploy.',
				);
			await finish(args, `/api/backup.manualBackup${route}`);
			return outcome('backup', args.backupId);
		}
		case 'volumeBackups.run':
			await finish(args);
			return outcome('volumeBackup', args.volumeBackupId);
		case 'members.revokeInvitation': {
			const all = await call('members.listInvitations', {});
			const wanted = String(args.email).toLowerCase();
			const open = (Array.isArray(all) ? all : []).filter(
				(item) =>
					Object(item).status === 'pending' &&
					String(Object(item).email).toLowerCase() === wanted,
			);
			if (!open.length)
				throw new Error('There is no open invitation for this address.');
			for (const { id: invitationId } of open)
				if (!Array.isArray(await call(id, { invitationId })))
					throw new Error(
						'Dokploy members.revokeInvitation: the server did not say that it is withdrawn. Check the outcome before retrying.',
					);
			return { withdrawn: open.length };
		}
	}
	return finish(prepare(id, args));
}

/** Changes single variables in the one text Dokploy keeps, so that no value has to be shown or sent again. */
async function setVariables(
	id:
		| 'projects.setVariables'
		| 'environments.setVariables'
		| 'applications.setVariables'
		| 'compose.setVariables'
		| 'databases.setVariables',
	{ set, remove, where = 'env', ...record }: Loose,
	current: (name: Id, field: string, look: Loose) => Promise<Loose>,
	call: (name: Id, sent: Loose) => Promise<unknown>,
) {
	const group = id.slice(0, id.indexOf('.')) as
		| 'projects'
		| 'environments'
		| 'applications'
		| 'compose'
		| 'databases';
	const field = {
		projects: 'projectId',
		environments: 'environmentId',
		applications: 'applicationId',
		compose: 'composeId',
		databases: `${record.type}Id`,
	}[group];
	const now = await current(`${group}.get`, field, record);
	const place = String(where);
	const before = now[place];
	if (before !== null && typeof before !== 'string')
		throw new Error('The variables could not be read, so nothing was changed.');
	// The input schema has checked both.
	const text = edit(
		before ?? '',
		(set ?? {}) as Record<string, string>,
		(remove ?? []) as string[],
	);
	const reply = await call(id, {
		...record,
		// Dokploy replaces all of these together.
		...(group === 'applications' &&
			pick(now, ['env', 'buildArgs', 'buildSecrets', 'createEnvFile'])),
		[place]: text,
	});
	if (reply !== true && Object(reply)[field] !== now[field])
		throw new Error(
			`Dokploy ${id}: the server did not say that it is saved. Check the outcome before retrying.`,
		);
	return { variables: names(text) };
}

function prepare(id: Id, args: Loose): Loose {
	switch (id) {
		case 'compose.create':
		case 'compose.setFile':
			return { ...args, sourceType: 'raw' };
		case 'compose.setGitRepository':
			return { ...args, sourceType: 'git' };
		case 'compose.setGithubRepository':
			return { ...args, sourceType: 'github' };
		case 'projects.duplicate':
			return { ...args, includeServices: args.selectedServices !== undefined };
		case 'domains.create':
			return {
				path: '/',
				internalPath: '/',
				stripPath: false,
				...args,
				domainType: args.composeId === undefined ? 'application' : 'compose',
			};
		case 'schedules.create':
			return {
				...args,
				scheduleType: args.composeId === undefined ? 'application' : 'compose',
			};
		case 'backups.create': {
			const { type, databaseId, ...rest } = args;
			return {
				...rest,
				databaseType: type,
				backupType: 'database',
				[`${type}Id`]: databaseId,
			};
		}
		case 'volumeBackups.create': {
			const { serviceId, ...rest } = args;
			return { ...rest, [`${args.serviceType}Id`]: serviceId };
		}
		case 'destinations.create':
			return { ...args, additionalFlags: [] };
		case 'registries.create':
			return { imagePrefix: null, ...args, registryType: 'cloud' };
		case 'notifications.createSlack':
		case 'notifications.createDiscord':
		case 'notifications.createCustom':
			return {
				...Object.fromEntries(EVENTS.map((name) => [name, false])),
				...(id === 'notifications.createDiscord' && { decoration: false }),
				...args,
			};
	}
	return args;
}
