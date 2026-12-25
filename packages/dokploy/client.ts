import type { routes } from './endpoints/routes';
import { routes as table } from './endpoints/routes';
import { edit, names } from './env';
import type { Raw } from './hide';
import { HIDDEN, hide, refuseMarks, secretName } from './hide';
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
	if (/^(?:app\.)?dokploy\.com$/.test(url.hostname))
		throw new Error(
			'Invalid server URL: dokploy.com is the hosted Dokploy, and its terms do not allow this use. Give the address of your own Dokploy server.',
		);
	return (
		url.origin +
		url.pathname
			.replace(/\/+$/, '')
			.replace(/\/(dashboard(\/.*)?|api|swagger)$/, '')
	);
}

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, Raw>;
type Id = keyof typeof routes;

// What the server says in words, and what it means here.
const SAYS: readonly [says: RegExp, meaning: string][] = [
	[
		/already been sent/i,
		'there is an open or expired invitation for this address, withdraw it first with members.revokeInvitation',
	],
	[
		/being deployed/i,
		'it is being deployed right now, wait until that is done or cancel it',
	],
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
function problem(_status: number, body: Raw): Problem {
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

const VARIABLES = /^(preview)?_?(env|build_?args|build_?secrets)$/i;
/** Fields that are hidden whole, because a secret can stand anywhere in them. */
const WHOLE =
	/^(composeFile|dockerCompose|traefikConfig|additionalFlags|extraConfig|certificateData|content|script|headers)$/i;
/** An id or the name of an image is no secret, whatever letters are in it. */
const PLAIN = /Ids?$|^(dockerImage|image|appName|containerId)$/;

/** Goes through a reply and its hidden version side by side. */
// Replies have passed no schema yet, so anything can come in.
function shape(raw: Raw, safe: Raw, name = ''): Raw {
	if (raw === null || raw === undefined || raw === '') {
		return VARIABLES.test(name) && raw === '' ? [] : raw;
	}
	if (typeof raw === 'string') {
		if (VARIABLES.test(name)) return names(raw);
		if (WHOLE.test(name)) return HIDDEN;
		// The path of such an address can be its secret.
		if (name === 'endpoint')
			return URL.canParse(raw) ? new URL(raw).origin : HIDDEN;
		return PLAIN.test(name) && !secretName(name) ? raw : safe;
	}
	if (WHOLE.test(name))
		return Array.isArray(raw) ? raw.map(() => HIDDEN) : HIDDEN;
	if (typeof raw !== 'object' || typeof safe !== 'object' || !safe) return safe;
	if (Array.isArray(raw))
		return raw.map((item, n) => shape(item, Object(safe)[n], name));
	return Object.fromEntries(
		Object.entries(raw)
			// A rollback keeps the whole application with all its secrets.
			.filter(([key]) => key !== 'fullContext')
			.map(([key, item]) => [key, shape(item, Object(safe)[key], key)]),
	);
}
/** Leaves the secrets out of a reply. Of environment variables only the names stay. */
const clean = (reply: Raw) => shape(reply, hide(reply));

/** Only the named fields of a record. */
// Replies have passed no schema yet, so anything can come in.
function pick(value: Raw, fields: readonly string[]) {
	return Object.fromEntries(
		Object.entries(Object(value)).filter(([name]) => fields.includes(name)),
	);
}

/** One container as Docker describes it, without its labels, which can hold logins. */
// Docker's answer has passed no schema yet.
function container(raw: Raw) {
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
		command: Array.isArray(Cmd)
			? [hide(Cmd, 'command')].flat().join(' ')
			: undefined,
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
function show(id: Id, reply: Raw): Raw {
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
			return hide(reply);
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
const OWN =
	/^\/?dokploy(-(postgres|redis|traefik(-next|-previous)?|monitoring|vector|forward-auth|agent|cadvisor))?(\.|$)/;
const OWN_IMAGE = /(^|\/)dokploy\/(dokploy|monitoring|agent)([:@]|$)/;
/** Their volumes, under the names of today and of earlier versions. */
const OWN_VOLUME =
	/^(dokploy(-(postgres|redis|docker-config|postgres-database))?|redis-data-volume)$/;

/** What a copy of a service would share with the original, or take from it. */
// The record has passed no schema yet.
function shared(type: string, record: Loose): string[] {
	const {
		appName,
		domains,
		ports,
		mounts,
		externalPort,
		composeFile,
		command,
	} = record;
	// A list that is not there could not be read.
	const some = (list: Raw) => !Array.isArray(list) || list.length > 0;
	const found: string[] = [];
	const own = String(appName);
	for (const mount of Array.isArray(mounts) ? mounts : [undefined]) {
		const { type: kind, volumeName } = Object(mount);
		// Dokploy gives a volume a new name only when it begins with the name of the service.
		const renamed =
			kind === 'volume' &&
			(volumeName === own || String(volumeName).startsWith(`${own}-`));
		if (kind !== 'file' && !renamed)
			found.push(
				kind === 'volume'
					? `the volume ${volumeName}`
					: 'a folder of the server',
			);
	}
	if (KINDS.includes(type)) {
		if (externalPort !== null) found.push('an external port');
		return found;
	}
	if (some(domains)) found.push('domains');
	if (
		record.sourceType === 'github' &&
		(record.autoDeploy !== false || record.isPreviewDeploymentsActive === true)
	)
		found.push('automatic deploys from GitHub');
	if (type === 'application') {
		if (some(ports)) found.push('published ports');
		return found;
	}
	if (command) found.push('a start command of its own');
	if (record.sourceType !== 'raw' || typeof composeFile !== 'string')
		found.push(
			'a compose file in a repository, which cannot be checked from here',
		);
	else found.push(...sharedInFile(composeFile));
	return found;
}
const FOLDER = 'folders of the server';
const UNSURE = 'volumes that cannot be read with certainty';
/** One value on a line of YAML, quoted or not, without what stands for something else. */
function plain(text: string) {
	const [, one, two, bare] =
		/^\s*(?:"([^"\\]*)"|'([^']*)'|([^\s"'#&*!|>%@`{}[\],?][^"'#{}[\]]*?))\s*(?:\s#.*)?$/.exec(
			text,
		) ?? [];
	return one ?? two ?? bare;
}
/** Whether what is mounted belongs to this service alone: a volume of the file, or a folder beside it. */
function mounted(source: string) {
	if (/^\w[\w.-]*$/.test(source)) return undefined;
	if (/^\.\.?(?:\/|$)/.test(source) && !/\.\.|\$/.test(source.slice(2)))
		return undefined;
	return /^[/~$.]/.test(source) ? FOLDER : UNSURE;
}
/** - data:/data, - /data */
function shortVolume(text: string) {
	const value = plain(text);
	if (value === undefined || /:\s/.test(value)) return UNSURE;
	const [source, target] = value.split(':');
	if (target === undefined) return source!.startsWith('/') ? undefined : UNSURE;
	return mounted(source!);
}
/** A line of - type: volume, or of what stands below it. */
function longVolume(text: string) {
	const [, name, rest] = /^\s*(\w+)\s*:(?:\s+(.*))?$/.exec(text) ?? [];
	if (!name) return UNSURE;
	const value = rest?.trim() && !rest.trim().startsWith('#') ? plain(rest) : '';
	if (value === undefined) return UNSURE;
	if (name === 'source' || name === 'src') return mounted(value);
	if (name === 'type')
		return /^(?:volume|bind|tmpfs)$/.test(value) ? undefined : UNSURE;
	return /^(?:target|dst|destination|read_only|consistency|volume|bind|tmpfs|nocopy|subpath|size|mode|propagation|create_host_path|selinux)$/.test(
		name,
	)
		? undefined
		: UNSURE;
}
/** A volume that the file sets up itself: data:, data: {} or driver: local. */
const ownVolume = (text: string) =>
	/^\s*(?:driver\s*:\s*["']?local["']?|(["']?)(?!driver)\w[\w.-]*\1\s*:\s*(?:\{\s*\}|null|~)?)\s*(?:\s#.*)?$/.test(
		text,
	)
		? undefined
		: UNSURE;

/** Every volume that the file names. A line that is written in another way than these is not sure. */
function volumesIn(file: string) {
	// Names can also be written with escapes or a type, and lines can end with other signs.
	if (
		/[\u0085\u2028\u2029]|\r(?!\n)|"[^"\\\n]*\\[^"\n]*"\s*:|(?:^|[\s,{[])\?\s|!!|!</m.test(
			file,
		)
	)
		return [UNSURE];
	const lines = file
		.split(/\r?\n/)
		.map((line) => (/^\s*#/.test(line) ? '' : line));
	const found: (string | undefined)[] = [];
	for (const [n, line] of lines.entries()) {
		if (!/volumes["']?\s*:/.test(line) || /volumes_from/.test(line)) continue;
		const [, indent, , rest] =
			/^( *)(["']?)volumes\2\s*:(.*)$/.exec(line) ?? [];
		if (indent === undefined) {
			found.push(UNSURE);
			continue;
		}
		const value = rest!.replace(/(?:^|\s)#.*$/, '').trim();
		const inline = /^\[([^[\]]*)\]$/.exec(value);
		if (inline) {
			// A comma can stand in quotes.
			const items = inline[1]!.match(/"[^"]*"|'[^']*'|[^\s,"'][^,"']*/g) ?? [];
			const left = inline[1]!.replace(/"[^"]*"|'[^']*'|[^\s,"'][^,"']*/g, '');
			found.push(
				...items.map(shortVolume),
				/[^\s,]/.test(left) ? UNSURE : undefined,
			);
			continue;
		}
		if (value && !/^\{\s*\}$/.test(value)) {
			found.push(UNSURE);
			continue;
		}
		for (const next of lines.slice(n + 1)) {
			if (!next.trim()) continue;
			const own = next.length - next.trimStart().length;
			const item = /^\s*-(?:\s+(.*))?$/.exec(next);
			if (own < indent.length || (own === indent.length && (!item || !indent)))
				break;
			if (!indent) found.push(ownVolume(next));
			else if (item)
				found.push(
					/^\w+\s*:(?:\s|$)/.test(item[1] ?? '')
						? longVolume(item[1]!)
						: shortVolume(item[1] ?? ''),
				);
			else found.push(longVolume(next));
		}
	}
	return found.filter((one) => one !== undefined);
}

/** The parts of a compose file that reach out of the service. Each place that looks like one counts. */
function sharedInFile(file: string) {
	const key = (words: string) =>
		new RegExp(`(^|[\\s{,"'])(${words})["']?\\s*:`, 'm');
	const parts = (
		[
			[key('ports|network_mode'), 'published ports'],
			[
				key('external|name|container_name|volumes_from|extends|include'),
				'fixed names or parts from elsewhere',
			],
			// - /srv/shop:/data, and source: /srv/shop
			[/(^|[\s"'[,])(\/|~|\$|\.\.?\/\S*\.\.)[^\s"',\]]*:\s*["']?[/$]/m, FOLDER],
			[
				/(^|[\s{,"'])(source|device|file|env_file|path)["']?\s*:\s*["']?(\/|~|\$|\.\.?\/\S*\.\.)/m,
				FOLDER,
			],
			[/traefik\./, 'routes in its labels'],
		] as const
	).flatMap(([pattern, what]) => (pattern.test(file) ? [what] : []));
	return [...parts, ...volumesIn(file)];
}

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
	refuseMarks(args);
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
		if (id === 'members.invite' && Object(reply).role !== args.role)
			throw new Error(
				`Dokploy ${id}: the invitation has another role. Check the outcome before retrying.`,
			);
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
	const newest = async (type: string, record: Raw) => {
		const runs = await call('deployments.listByType', { id: record, type });
		if (!Array.isArray(runs))
			throw new Error('The earlier runs could not be read.');
		return Object(runs[0]) as Loose;
	};
	/** The server answers the same whether a backup worked or not, so the run it added is read. */
	const backUp = async (type: string, record: Raw, path?: string) => {
		const before = await newest(type, record).catch(() => {
			throw new Error(
				'The earlier runs could not be read, so no backup was started.',
			);
		});
		await finish(args, path);
		const { status, deploymentId } = await newest(type, record).catch(
			(): Loose => ({}),
		);
		const added =
			typeof deploymentId === 'string' && deploymentId !== before.deploymentId;
		if (!added || status !== 'done')
			throw new Error(
				`Dokploy ${id}: the backup ${added && status === 'error' ? 'failed' : 'did not say that it is done'}. deployments.listByType and deployments.readLogs show why.`,
			);
		return { status, deploymentId };
	};
	/** Whether Docker is set to run copies of a service, on any machine of the swarm. The status in Dokploy is only the result of the last deploy. */
	const runs = async (record: Loose) => {
		const { appName, serverId } = record;
		const tasks = await call(
			'containers.listByService',
			{ appName, ...(typeof serverId === 'string' && { serverId }) },
			'/api/docker.getServiceContainersByAppName',
		).catch(() => undefined);
		if (typeof appName !== 'string' || !Array.isArray(tasks))
			throw new Error(
				'Whether it runs already could not be read, so nothing was started. The person who made the key needs the right to see Docker.',
			);
		return tasks.some((task) =>
			['running', 'ready'].includes(String(Object(task).state)),
		);
	};
	/** Dokploy saves a volume backup also when none of its runs can work. */
	const canWork = async (
		{ serviceType, serviceName, turnOff }: Loose,
		record: Raw,
	) => {
		const type = String(serviceType);
		if (turnOff === true && type === 'compose' && !serviceName)
			throw new Error(
				'To stop a compose service during the backup, Dokploy needs its serviceName. Nothing was saved.',
			);
		if (!KINDS.includes(type)) return;
		if (turnOff === true)
			throw new Error(
				'Dokploy can stop only applications and compose services during a volume backup, so every run of this one would fail. Nothing was saved. For a database use backups.create.',
			);
		const { serverId } = await current('databases.get', `${type}Id`, {
			type,
			databaseId: record,
		});
		if (serverId)
			throw new Error(
				'Dokploy looks for the volume of a database only on its own machine, and this one is on a remote server, so every run would fail. Nothing was saved. Use backups.create.',
			);
	};
	/** Dokploy would share its own address with an application. */
	const elsewhere = (host: Raw) => {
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
			// Someone else gets the project without the services they cannot see.
			const { role } = Object(await call('members.list', {}, '/api/user.get'));
			if (role !== 'owner' && role !== 'admin')
				throw new Error(
					'Only the key of an owner or admin sees every service in a project, so nothing was deleted.',
				);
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
		case 'projects.duplicate': {
			// The input schema has checked the list.
			for (const { id: record, type } of (args.selectedServices ?? []) as {
				id: string;
				type: string;
			}[]) {
				const [name, field, look]: [Id, string, Loose] = KINDS.includes(type)
					? ['databases.get', `${type}Id`, { type, databaseId: record }]
					: [
							type === 'compose' ? 'compose.get' : 'applications.get',
							`${type}Id`,
							{ [`${type}Id`]: record },
						];
				const now = await current(name, field, look);
				if (now.environmentId !== args.sourceEnvironmentId)
					throw new Error(
						`The ${type} service ${now.name} is not in this environment, so nothing was copied.`,
					);
				const found = [...new Set(shared(type, now))];
				if (found.length)
					throw new Error(
						`${now.name} (${record}) has ${found.join(', ')}. The copy would take these over from the original or share them with it, so nothing was copied. Copy it in Dokploy, or leave it out.`,
					);
			}
			break;
		}
		case 'compose.listServices':
			// The other type fetches the repository again, over the files of the running containers.
			return finish(args, '/api/compose.loadServices?type=cache');
		case 'compose.delete': {
			const { composeType } = await current('compose.get', 'composeId');
			if (args.deleteVolumes === true && composeType !== 'docker-compose')
				throw new Error(
					'Dokploy does not delete the volumes of a stack, so nothing was deleted. Delete it with deleteVolumes false, then delete its volumes on the server.',
				);
			break;
		}
		case 'rollbacks.run': {
			const { applicationId, acceptMissing, rollbackId } = args;
			const { mounts, args: parts } = await current(
				'applications.get',
				'applicationId',
			);
			const all = await call('deployments.listByApplication', {
				applicationId,
			});
			if (
				!Array.isArray(all) ||
				!all.some((item) => Object(item).rollbackId === rollbackId)
			)
				throw new Error(
					'This application has no deployment with this rollbackId, so nothing was changed.',
				);
			const missing = [
				...(Array.isArray(mounts) &&
				!mounts.some((mount) => Object(mount).type === 'file')
					? []
					: ['its files from Dokploy (mounts of the type file)']),
				...(Array.isArray(parts) && parts.length
					? ['the arguments of its command']
					: []),
			];
			if (missing.length && acceptMissing !== true)
				throw new Error(
					`Dokploy starts an earlier version without ${missing.join(' and ')}, so nothing was changed. Set acceptMissing to true if it can run without them.`,
				);
			return finish({ rollbackId });
		}
		// A start sets the number of copies to one, so a service that runs is left alone.
		case 'applications.start': {
			const now = await current('applications.get', 'applicationId');
			if (!(await runs(now))) break;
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
			if (!(await runs(now))) break;
			return {
				...pick(clean(now), [`${args.type}Id`, 'name', 'appName']),
				changed: false,
			};
		}
		case 'databases.setRunOptions':
			if (
				args.type === 'redis' &&
				args.command &&
				!/(^|\s)--requirepass\s+[^\s-]/.test(String(args.command))
			)
				throw new Error(
					'Dokploy sets the password of Redis only in its own start command, so this one would run without a password. Nothing was changed. Put --requirepass with a password in the command, or leave it out.',
				);
			break;
		case 'mounts.create':
		case 'mounts.update':
			if (OWN_VOLUME.test(String(args.volumeName)))
				throw new Error(
					'This volume holds the data of Dokploy itself, so nothing was changed.',
				);
			break;
		case 'members.setRole': {
			await finish(args);
			const all = await call('members.list', {});
			const now = (Array.isArray(all) ? all : []).find(
				(item) => Object(item).id === args.memberId,
			);
			if (Object(now).role !== args.role)
				throw new Error(
					`Dokploy ${id}: the member does not have this role now. Check the outcome before retrying.`,
				);
			return true;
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
			if (OWN.test(Name) || OWN_IMAGE.test(Image))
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
		case 'volumeBackups.create':
			await canWork(args, args.serviceId);
			break;
		case 'volumeBackups.update': {
			const now = await current('volumeBackups.get', 'volumeBackupId');
			const next = { ...now, ...args };
			// Switching one off is always possible, a setting that can never work is not.
			if (args.enabled !== false || args.turnOff === true)
				await canWork(next, now[`${now.serviceType}Id`]);
			return finish({
				...pick(now, [
					'name',
					'volumeName',
					'prefix',
					'cronExpression',
					'destinationId',
				]),
				...args,
			});
		}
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
			return backUp(
				'backup',
				args.backupId,
				`/api/backup.manualBackup${route}`,
			);
		}
		case 'volumeBackups.run':
			return backUp('volumeBackup', args.volumeBackupId);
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
	call: (name: Id, sent: Loose) => Promise<Raw>,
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
