import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';
import { HIDDEN, restore } from './hidden';
import { items, record, shape } from './shapes';
import type { Problem, Raw, Route, Target } from './transport';
import { run } from './transport';
import { inTurn } from './turns';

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
		url.pathname.replace(/\/(api(\/.*)?)?$/, '').replace(/\/+$/, '')
	);
}

type Id = keyof typeof routes;
// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, Raw>;

// What the server says in words, and what it means here.
const SAYS: readonly [says: RegExp, meaning: string][] = [
	[
		/Bind for .* failed: port is already allocated|address already in use/i,
		'the port is in use already',
	],
	[
		/volume is in use|is being used by|image is being used|has active endpoints|must be forced/i,
		'it is in use',
	],
	[
		/cannot remove a running container|container is running/i,
		'the container runs. Stop it first, or use force',
	],
	[/is not running/i, 'the container does not run'],
	[/is already paused|is paused/i, 'the container is frozen'],
	[/is not paused/i, 'the container is not frozen'],
	[
		/not a swarm manager|This node is not part of a swarm/i,
		'this environment is no Docker swarm, or not its manager',
	],
	[
		/No such image|manifest (for .* not found|unknown)|not found: manifest/i,
		'there is no such image, or no such version of it. An image has to be on the environment first: see images.pull',
	],
	[
		/pull access denied|unauthorized: |no basic auth credentials|insufficient_scope/i,
		'the registry refused. The image may not exist, or need a sign-in: give registryId',
	],
	[
		/Memory limit should be smaller than already set memoryswap/i,
		'the memory limit is above the limit for memory and swap together. Give MemorySwap too',
	],
	[
		/Conflict\. The container name|already in use by container|already exists|must be unique|already running/i,
		'this name is in use already',
	],
	[
		/deployment is already in progress/i,
		'this stack is being deployed right now',
	],
	[/last (remaining )?admin|another admin/i, 'one administrator has to stay'],
	[
		/password.*(length|strength|requirement)|does not meet/i,
		'the password is too short for the rules of this server',
	],
	[/already (stopped|inactive|active|running)/i, 'it is in that state already'],
	[/not created from git|no Git config/i, 'this stack does not come from Git'],
	[
		/metrics API not available|the server could not find the requested resource \(get .*metrics/i,
		'the cluster has no metrics server',
	],
	[
		/no rollout history|revision not found/i,
		'there is no such earlier revision',
	],
];

// The body of a failed reply can be anything.
function problem(status: number, body: Raw, id: string): Problem {
	const { message, details, error, errorDetail } = Object(body);
	const texts = [message, details, error, Object(errorDetail).message].filter(
		(value) => typeof value === 'string',
	);
	return {
		text:
			SAYS.find(([says]) => texts.some((value) => says.test(value)))?.[1] ??
			(status === 401
				? 'the credentials were refused. Check the access token'
				: status === 403
					? 'the user of this access token may not do this'
					: status === 409 && id.startsWith('containers.')
						? 'the state of the container does not allow this'
						: undefined),
	};
}

const given = (args: Loose) =>
	Object.fromEntries(
		Object.entries(args).filter(([, value]) => value !== undefined),
	);
/** Docker takes its filters as one JSON value. */
const filters = (all: Record<string, Raw[]>) => {
	const used = Object.entries(all).filter(
		([, values]) => values[0] !== undefined,
	);
	return used.length
		? {
				filters: JSON.stringify(
					Object.fromEntries(
						used.map(([name, values]) => [name, values.map(String)]),
					),
				),
			}
		: {};
};
const seconds = (value: Raw) =>
	value === undefined
		? undefined
		: Math.floor(Date.parse(String(value)) / 1000);
const pairs = (value: Raw) =>
	Object.entries(record(value)).map(([name, one]) => ({
		name,
		value: String(one),
	}));
const lines = (value: Raw) =>
	Object.entries(record(value)).map(([name, one]) => `${name}=${one}`);
const policies = (ids: Raw, old: Raw) =>
	Object.fromEntries(
		(ids as number[]).map((id) => [id, record(old)[id] ?? { RoleId: 0 }]),
	);

// The ones Portainer counts as part of the cluster. Its own holds the agent it reaches the cluster through.
const SYSTEM = new Set([
	'kube-system',
	'kube-public',
	'kube-node-lease',
	'portainer',
]);
const TAKES_AWAY =
	/^(kubernetes\.(delete\w+|scaleDeployment)|helm\.uninstall)$/;
// Docker gives a volume without a name a long random one.
const UNNAMED = /^[0-9a-f]{64}$/;

const LINES = 200;

/** Docker sends the output of a program in frames: one byte for the stream, three empty ones, four for the size. */
export function unframe(bytes: Buffer, framed: boolean) {
	if (!framed) return { stdout: bytes.toString('utf8'), stderr: '' };
	const out: Buffer[] = [];
	const err: Buffer[] = [];
	for (let at = 0; at + 8 <= bytes.length; ) {
		const size = bytes.readUInt32BE(at + 4);
		(bytes[at] === 2 ? err : out).push(bytes.subarray(at + 8, at + 8 + size));
		at += 8 + size;
	}
	return {
		stdout: Buffer.concat(out).toString('utf8'),
		stderr: Buffer.concat(err).toString('utf8'),
	};
}
/** Docker names the kind of stream wrongly for commands, so the first frame tells. */
const framed = (bytes: Buffer) =>
	bytes.length >= 8 && bytes[0]! <= 2 && bytes.readUIntBE(1, 3) === 0;

// The transport gives these for a reply of bytes.
type Bytes = { type?: string; bytes: Buffer };

/** One JSON value per line. */
const parts = (id: Id, { bytes }: Bytes) =>
	bytes
		.toString('utf8')
		.split('\n')
		.filter((line) => line.trim())
		.map((line) => {
			try {
				return record(JSON.parse(line));
			} catch {
				throw new Error(
					`Portainer ${id}: a part of the answer could not be read.${id === 'images.pull' ? ' Check the outcome with images.list before retrying.' : ''}`,
				);
			}
		});

const DOCKER = '/endpoints/{environmentId}/docker';
const EXTRA = {
	run: {
		method: 'POST',
		path: `${DOCKER}/exec/{execId}/start`,
		body: 'json',
		reply: 'bytes',
		riskLevel: 'destructive',
		description: 'Starts a command that was prepared.',
	},
	ran: {
		method: 'GET',
		path: `${DOCKER}/exec/{execId}/json`,
		riskLevel: 'read',
		description: 'Reads how a command ended.',
	},
} as const satisfies Record<string, Route>;

export async function send(resolved: string, id: Id, args: Loose) {
	const { baseUrl, key } = JSON.parse(resolved);
	const target: Target = {
		base: `${server(baseUrl)}/api`,
		headers: { 'X-API-KEY': key },
		secrets: [key],
	};
	const call = (sent: Loose, route: Partial<Route> = {}, headers = {}) =>
		run(
			id,
			{ ...routes[id], ...route },
			{ ...target, headers: { ...target.headers, ...headers } },
			sent,
			problem,
		);
	const read = (from: Id, sent: Loose) =>
		run(id, routes[from], target, sent, problem);
	const stop = (why: string): never => {
		throw new Error(`Portainer ${id}: ${why}. Nothing was changed.`);
	};
	/** Reads a record that a change depends on, and makes sure that it is the right one. */
	const before = async (from: Id, sent: Loose, name: string, want: Raw) => {
		const found = record(await read(from, sent));
		if (found[name] !== want) stop('the current values could not be read');
		return found;
	};
	// The file of a stack or template may name them: those are put back from the current one.
	const { content, ...values } = args;
	if (
		routes[id].riskLevel !== 'read' &&
		JSON.stringify(
			id === 'stacks.update' || id === 'customTemplates.update' ? values : args,
		).includes(HIDDEN)
	)
		stop(
			`${HIDDEN} stands for a value that was left out. Give the value itself`,
		);
	const reply = await inTurn(target.base, id, routes[id], args, () =>
		perform(id, args, { call, before, read, stop }),
	);
	return shape(id, reply);
}

type Tools = {
	// The replies are checked by the output schema after `send`.
	call: (
		sent: Loose,
		route?: Partial<Route>,
		headers?: Record<string, string>,
	) => Promise<Raw>;
	before: (from: Id, sent: Loose, name: string, want: Raw) => Promise<Loose>;
	// As above.
	read: (from: Id, sent: Loose) => Promise<Raw>;
	stop: (why: string) => never;
};

/** Puts <hidden> values back from the file the server has. */
function whole(content: Raw, old: Raw, stop: Tools['stop']) {
	if (typeof old !== 'string')
		return stop('the current file could not be read');
	try {
		return typeof content === 'string' ? restore(content, old) : old;
	} catch {
		return stop(
			`${HIDDEN} stands for a value that the current file does not have in that place or has more than once, or one of the two files cannot be read with certainty. Write the values themselves`,
		);
	}
}

/** Docker and Portainer say nothing when a state is reached. Other words could be a refusal. */
function silent(id: Id, reply: Raw) {
	if (typeof reply !== 'object' || Object.keys(reply ?? {}).length)
		throw new Error(
			`Portainer ${id}: the server gave an answer that is not known. Check the outcome before retrying.`,
		);
}

/** Reads a container, and refuses the one Portainer runs in: once that is down, nothing here can start it again. */
async function notItself(
	{ environmentId, containerId }: Loose,
	{ read, stop }: Tools,
) {
	const found = record(
		await read('containers.get', { environmentId, containerId }),
	);
	if (typeof found.Id !== 'string') stop('the container could not be read');
	if (found.IsPortainer === true)
		stop(
			'Portainer itself runs in this container, and nothing here could bring it back. Do this on the machine',
		);
	return found;
}

const SERVICE = 'com.docker.swarm.service.id';
/** A stack or service can hold that container too. Docker marks what belongs to one with these labels. */
async function notAround(
	environmentId: Raw,
	labels: Record<string, Raw>,
	{ read, stop }: Tools,
) {
	const containers = await read('containers.list', {
		environmentId,
		all: true,
	});
	if (!Array.isArray(containers))
		return stop('its containers could not be read');
	const own = containers
		.map(record)
		.filter(({ IsPortainer }) => IsPortainer === true);
	if (
		own.some(({ Labels }) =>
			Object.entries(labels).some(
				([name, value]) => record(Labels)[name] === value,
			),
		)
	)
		stop(
			'Portainer itself runs in it, and nothing here could bring it back. Do this on the machine',
		);
}
async function notItsService(environmentId: Raw, serviceId: Raw, tools: Tools) {
	// Docker takes a name or the start of an id as well.
	const { ID } = record(
		await tools.read('services.get', { environmentId, serviceId }),
	);
	if (typeof ID !== 'string') tools.stop('the service could not be read');
	await notAround(environmentId, { [SERVICE]: ID }, tools);
}

async function perform(id: Id, args: Loose, tools: Tools): Promise<Raw> {
	const { call, before, read, stop } = tools;
	const { environmentId } = args;
	if (TAKES_AWAY.test(id) && SYSTEM.has(String(args.namespace)))
		stop(
			'this namespace belongs to the cluster or to Portainer, and all of it can depend on what is there',
		);
	switch (id) {
		case 'environments.list':
		case 'environments.get':
			return call(
				id === 'environments.list' ? { limit: 100, ...given(args) } : args,
			);
		case 'environments.setAccess': {
			const found = await before(
				'environments.get',
				{ environmentId },
				'Id',
				environmentId,
			);
			return call({
				environmentId,
				UserAccessPolicies: policies(args.userIds, found.UserAccessPolicies),
				TeamAccessPolicies: policies(args.teamIds, found.TeamAccessPolicies),
			});
		}
		case 'docker.listEvents': {
			const { since, until } = args;
			// Up to a later moment the server would wait for it.
			const now = Math.floor(Date.now() / 1000);
			return parts(
				id,
				(await call(
					{
						environmentId,
						since: seconds(since),
						until: Math.min(seconds(until) ?? now, now),
						...filters({ type: [args.type] }),
					},
					{ query: ['since', 'until', 'filters'], reply: 'bytes' },
				)) as Bytes,
			);
		}
		case 'containers.list': {
			const { all, name, status, stack } = args;
			return call(
				{
					environmentId,
					all,
					...filters({
						name: [name],
						status: [status],
						label: [
							stack === undefined
								? undefined
								: `com.docker.compose.project=${stack}`,
						],
					}),
				},
				{ query: ['all', 'filters'] },
			);
		}
		case 'containers.getLogs':
		case 'services.getLogs': {
			const {
				containerId,
				serviceId,
				tail = LINES,
				since,
				until,
				timestamps,
			} = args;
			const { bytes } = (await call(
				{
					environmentId,
					containerId,
					serviceId,
					stdout: true,
					stderr: true,
					tail,
					since: seconds(since),
					until: seconds(until),
					timestamps,
				},
				{
					query: ['stdout', 'stderr', 'tail', 'since', 'until', 'timestamps'],
					reply: 'bytes',
				},
			)) as Bytes;
			return unframe(bytes, framed(bytes));
		}
		case 'kubernetes.getPodLogs': {
			const { bytes } = (await call(
				{ tailLines: LINES, ...given(args) },
				{ reply: 'bytes', accept: '*/*' },
			)) as Bytes;
			return { text: bytes.toString('utf8') };
		}
		case 'containers.kill':
		case 'containers.pause':
		case 'containers.restart':
		case 'containers.rename':
		case 'containers.setLimits':
		case 'containers.delete':
			await notItself(args, tools);
			return call(args);
		case 'containers.recreate': {
			const { acceptEmptyVolumes, ...rest } = args;
			const { HostConfig, Mounts } = await notItself(args, tools);
			if (!HostConfig || !Array.isArray(Mounts))
				stop('the container could not be read');
			if (record(HostConfig).AutoRemove === true)
				stop(
					'this container was started with --rm. Docker deletes it with its unnamed volumes as soon as it stops, and then there is nothing left to recreate. Make a new one with containers.create',
				);
			if (
				acceptEmptyVolumes !== true &&
				items(Mounts).some(
					({ Type, Name }) => Type === 'volume' && UNNAMED.test(String(Name)),
				)
			)
				stop(
					'it keeps data in a volume without a name, which stays behind: the new container starts with an empty one. See mounts of containers.get. Copy the data first, or give acceptEmptyVolumes true',
				);
			return call(rest);
		}
		case 'networks.disconnect':
			try {
				await notItself({ environmentId, containerId: args.Container }, tools);
			} catch (error) {
				// Force is there for a container that is gone.
				if (
					!(
						args.Force === true &&
						error instanceof ApiError &&
						error.status === 404
					)
				)
					throw error;
			}
			return call(args);
		case 'networks.delete': {
			const { networkId } = args;
			const { Id, Name } = record(
				await read('networks.get', { environmentId, networkId }),
			);
			const containers = await read('containers.list', {
				environmentId,
				all: true,
			});
			if (typeof Id !== 'string' || !Array.isArray(containers))
				return stop('the network and its containers could not be read');
			// Docker counts only the running ones, and a stopped one could not start any more.
			const used = containers.some((one) =>
				Object.entries(
					record(record(record(one).NetworkSettings).Networks),
				).some(
					([name, network]) =>
						name === Name || record(network).NetworkID === Id,
				),
			);
			if (used)
				stop(
					'containers are on this network, running or stopped, and could not start without it. See containers.list with all true. Take them off with networks.disconnect first',
				);
			return call(args);
		}
		case 'accessControls.create':
			return control(args, tools);
		case 'containers.stop':
			await notItself(args, tools);
		// falls through
		case 'containers.start':
			try {
				silent(id, await call(args, { empty: true }));
				return { changed: true };
			} catch (error) {
				// Docker answers 304 when the container is in that state already.
				if (error instanceof ApiError && error.status === 304)
					return { changed: false };
				throw error;
			}
		case 'containers.getUsage':
			return call({ ...args, stream: false }, { query: ['stream'] });
		case 'containers.create':
			return create(args, call);
		case 'containers.runCommand':
			await notItself(args, tools);
			return command(args, call);
		case 'images.pull': {
			const { image, registryId } = args;
			const steps = parts(
				id,
				(await call(
					{ environmentId, fromImage: image },
					{ query: ['fromImage'], reply: 'bytes' },
					registryId === undefined
						? {}
						: {
								'X-Registry-Auth': Buffer.from(
									JSON.stringify({ registryId }),
								).toString('base64'),
							},
				)) as Bytes,
			);
			// The server says yes first and what went wrong later.
			const failed = steps.find(
				(step) => step.error !== undefined || step.errorDetail !== undefined,
			);
			if (failed)
				throw new Error(
					`Portainer ${id}: the image was not downloaded: ${problem(0, failed, id).text ?? 'the registry or the disk of the environment had a fault'}.`,
				);
			const last = steps
				.map(({ status }) => String(status ?? ''))
				.filter((status) => status.startsWith('Status: '))
				.at(-1);
			if (!last)
				throw new Error(
					`Portainer ${id}: the download broke off. Check the outcome before retrying.`,
				);
			return { status: last.slice(8), updated: !/up to date/i.test(last) };
		}
		case 'images.deleteUnused':
			return call(
				{ environmentId, ...filters({ dangling: [args.all !== true] }) },
				{ query: ['filters'] },
			);
		case 'volumes.deleteUnused':
			return call(
				{ environmentId, ...filters({ all: [args.all === true] }) },
				{ query: ['filters'] },
			);
		case 'volumes.list':
			return call(
				{
					environmentId,
					...filters({ dangling: [args.unused], name: [args.name] }),
				},
				{ query: ['filters'] },
			);
		case 'services.listTasks':
			return call(
				{
					environmentId,
					...filters({
						service: [args.serviceId],
						'desired-state': [args.running === true ? 'running' : undefined],
					}),
				},
				{ query: ['filters'] },
			);
		case 'networks.create': {
			const { subnet, ...rest } = args;
			return call({
				...rest,
				...(subnet !== undefined && { IPAM: { Config: [{ Subnet: subnet }] } }),
			});
		}
		case 'services.redeploy':
		case 'services.delete':
			await notItsService(
				environmentId,
				args.serviceId ?? args.ServiceID,
				tools,
			);
			return call(args);
		case 'services.scale': {
			const { serviceId, Replicas } = args;
			const found = await before(
				'services.get',
				{ environmentId, serviceId },
				'ID',
				serviceId,
			);
			const spec = record(found.Spec);
			const { Replicated } = record(spec.Mode);
			const version = record(found.Version).Index;
			if (!Replicated)
				stop(
					'this service runs one copy on every machine, so it has no number of copies',
				);
			if (typeof version !== 'number')
				stop('the current values could not be read');
			await notAround(environmentId, { [SERVICE]: serviceId }, tools);
			const reply = await call(
				{
					environmentId,
					serviceId,
					version,
					...spec,
					Mode: { Replicated: { ...record(Replicated), Replicas } },
				},
				{ query: ['version'], empty: true },
			);
			// Docker says yes with its warnings, or null for none.
			return Object.keys(record(reply)).join() === 'Warnings' ? null : reply;
		}
		case 'stacks.list': {
			// The filter of the server itself leaves out the stacks on Swarm and Kubernetes.
			const stacks = await call({});
			return Array.isArray(stacks) && environmentId !== undefined
				? stacks.filter(({ EndpointId }) => EndpointId === environmentId)
				: stacks;
		}
		case 'stacks.create':
		case 'stacks.createOnSwarm':
		case 'stacks.createFromGit': {
			const { variables, ...rest } = args;
			return call(
				{
					endpointId: environmentId,
					...rest,
					environmentId: undefined,
					Env: pairs(variables),
				},
				{ query: ['endpointId'] },
			);
		}
		case 'stacks.createOnKubernetes':
			return call(
				{
					endpointId: environmentId,
					...args,
					environmentId: undefined,
					ComposeFormat: false,
				},
				{ query: ['endpointId'] },
			);
		case 'stacks.update':
		case 'stacks.redeployFromGit':
		case 'stacks.start':
		case 'stacks.stop':
		case 'stacks.delete':
			return change(id, args, tools);
		case 'customTemplates.create':
			return call({ ...args, IsComposeFormat: undefined });
		case 'customTemplates.update': {
			const { templateId, content, ...changes } = given(args);
			const found = await before(
				'customTemplates.get',
				{ templateId },
				'Id',
				templateId,
			);
			if (found.GitConfig || found.Artifact)
				stop(
					'this template comes from Git, and this would cut it off from its repository',
				);
			const { FileContent } = record(
				await read('customTemplates.getFile', { templateId }),
			);
			const old = Object.fromEntries(
				[
					'Title',
					'Description',
					'Note',
					'Logo',
					'Platform',
					'Type',
					'Variables',
					'IsComposeFormat',
					'EdgeTemplate',
				].map((name) => [name, found[name]]),
			);
			return call({
				templateId,
				...given(old),
				...changes,
				FileContent: whole(content, FileContent, stop),
			});
		}
		case 'users.setRole': {
			const { userId, Role } = args;
			return call({ userId, Role });
		}
		case 'kubernetes.createNamespace': {
			const { Name, memory, cpu } = args;
			return call({
				environmentId,
				Name,
				// Without this part the server makes the namespace, crashes and answers with nothing.
				ResourceQuota: {
					enabled: (memory ?? cpu) !== undefined,
					memory: memory ?? '0',
					cpu: cpu ?? '0',
				},
			});
		}
		case 'kubernetes.listApplications':
			return call(
				{ ...args, nodeName: '' },
				{ query: ['namespace', 'nodeName'] },
			);
		case 'kubernetes.listConfigMaps':
		case 'kubernetes.listSecrets':
			return call({ ...args, isUsed: true }, { query: ['isUsed'] });
		case 'registries.update':
			// Without this the server keeps the old sign-in and says nothing.
			return call({
				...args,
				...(args.Username !== undefined && { Authentication: true }),
			});
		case 'kubernetes.deleteNamespaces':
		case 'kubernetes.deleteVolumeClaims':
		case 'kubernetes.deleteJobs':
		case 'kubernetes.deleteCronJobs':
		case 'kubernetes.deleteServices':
		case 'kubernetes.deleteIngresses':
			return remove(id, args, tools);
	}
	return call(args);
}

const LISTS = {
	'kubernetes.deleteNamespaces': 'kubernetes.listNamespaces',
	'kubernetes.deleteVolumeClaims': 'kubernetes.listVolumeClaims',
	'kubernetes.deleteJobs': 'kubernetes.listJobs',
	'kubernetes.deleteCronJobs': 'kubernetes.listCronJobs',
	'kubernetes.deleteServices': 'kubernetes.listServices',
	'kubernetes.deleteIngresses': 'kubernetes.listIngresses',
} as const satisfies Partial<Record<Id, Id>>;
const nameOf = (item: Loose) => String(item.Name ?? item.name);

/** Deletes several things of a cluster. The server passes over a name that is not there and can stop halfway. */
async function remove(
	id: keyof typeof LISTS,
	args: Loose,
	{ call, read, stop }: Tools,
) {
	const { environmentId, namespace } = args;
	const names = [...new Set(args.names as string[])];
	const list = async () => {
		const found =
			(await read(LISTS[id], {
				environmentId,
				...(id === 'kubernetes.deleteJobs' && { includeCronJobChildren: true }),
			})) ?? [];
		if (!Array.isArray(found))
			throw new Error(
				`Portainer ${id}: the current list could not be read. Nothing was changed.`,
			);
		return found
			.map(record)
			.filter(
				(item) =>
					names.includes(nameOf(item)) &&
					(namespace === undefined ||
						(item.Namespace ?? item.namespace) === namespace),
			);
	};
	const found = await list();
	const missing = names.filter(
		(name) => !found.some((item) => nameOf(item) === name),
	);
	if (missing.length) stop(`there is no ${missing.join(', ')}`);
	const body =
		id === 'kubernetes.deleteNamespaces'
			? names
			: id === 'kubernetes.deleteVolumeClaims'
				? names.map((name) => ({ name, namespace }))
				: { [String(namespace)]: names };
	if (id === 'kubernetes.deleteNamespaces') {
		const kept = found.filter(
			(item) =>
				item.IsSystem !== false ||
				item.IsDefault === true ||
				SYSTEM.has(nameOf(item)) ||
				nameOf(item) === 'default',
		);
		if (kept.length)
			stop(
				`${kept.map(nameOf).join(', ')} belongs to the cluster or to Portainer and stays`,
			);
	}
	const jobs = id === 'kubernetes.deleteJobs' ? found.map(({ Id }) => Id) : [];
	if (jobs.some((job) => typeof job !== 'string'))
		stop('the jobs could not be read');
	let reply: Raw;
	try {
		reply = await call({ environmentId, body }, { whole: true });
		if (jobs.length) silent(id, reply);
	} catch (error) {
		// Tells what is left, as some can be gone by now.
		const left = await list().catch(() => undefined);
		const stay = left
			?.filter((item) => record(item.Status).phase !== 'Terminating')
			.map(nameOf);
		const gone = names.filter((name) => stay && !stay.includes(name));
		if (error instanceof Error)
			error.message += !stay
				? ` Some of them can be gone already: see ${LISTS[id]}.`
				: gone.length
					? ` Gone already: ${gone.join(', ')}. Still there: ${stay.join(', ') || 'none'}.`
					: ' All of them are still there.';
		// A new try names only the jobs that are left, so the pods of the others are ended now.
		const over =
			left && found.filter((item) => !left.some(({ Id }) => Id === item.Id));
		if (jobs.length && over?.length && error instanceof Error)
			error.message += await endPods(
				id,
				{ environmentId, namespace, jobs: over.map(({ Id }) => Id) },
				{ call, read },
			).then(
				() => ' The pods of those that are gone were ended too.',
				() => ` ${PODS_LEFT}`,
			);
		throw error;
	}
	if (id === 'kubernetes.deleteNamespaces') {
		// The server repeats the names it took.
		if (
			!Array.isArray(reply) ||
			names.some((name) => !(reply as Raw[]).includes(name))
		)
			throw new Error(
				`Portainer ${id}: the server did not name all of them in its answer. Check the outcome with ${LISTS[id]} before retrying.`,
			);
		return null;
	}
	if (jobs.length)
		await endPods(id, { environmentId, namespace, jobs }, { call, read });
	return reply;
}

const PODS_LEFT =
	'Not all pods of the deleted jobs are gone, and a running one goes on. End them with kubernetes.deletePod: kubernetes.listPods finds them by the label job-name.';
/** Kubernetes keeps the pods of a job that Portainer deletes, and a running one would go on unseen. */
async function endPods(
	id: Id,
	{ environmentId, namespace, jobs }: Loose,
	{ call, read }: Pick<Tools, 'call' | 'read'>,
) {
	try {
		const labelSelector = `controller-uid in (${(jobs as Raw[]).join(',')})`;
		const { items: pods } = record(
			await read('kubernetes.listPods', {
				environmentId,
				namespace,
				labelSelector,
			}),
		);
		if (!Array.isArray(pods)) throw new Error('The pods could not be read.');
		for (const pod of pods.map((one) => record(record(one).metadata).name))
			try {
				silent(
					id,
					await call(
						{ environmentId, namespace, pod },
						{
							...routes['kubernetes.deletePod'],
							body: undefined,
							whole: undefined,
						},
					),
				);
			} catch (error) {
				// A pod that ended by itself is what was asked for.
				if (!(error instanceof ApiError && error.status === 404)) throw error;
			}
	} catch (error) {
		if (error instanceof Error)
			error.message = `Portainer ${id}: the jobs are deleted. ${PODS_LEFT} ${error.message}`;
		throw error;
	}
}

/** The server takes any id for an access control, also one that nothing has. */
async function control(args: Loose, { call, read, stop }: Tools) {
	const { environmentId, ...rest } = args;
	const { ResourceID: id, Type } = rest;
	const one = async (from: Id, sent: Loose, name: string) => {
		try {
			return record(await read(from, { environmentId, ...sent }))[name] === id;
		} catch (error) {
			if (error instanceof ApiError && error.status === 404) return false;
			throw error;
		}
	};
	const there =
		Type === 1
			? await one('containers.get', { containerId: id }, 'Id')
			: Type === 2
				? await one('services.get', { serviceId: id }, 'ID')
				: Type === 4
					? await one('networks.get', { networkId: id }, 'Id')
					: Type === 3
						? items(
								record(await read('volumes.list', { environmentId })).Volumes,
							).some(({ ResourceID }) => ResourceID === id)
						: items(await read('stacks.list', {})).some(
								({ EndpointId, Name, Type: kind }) =>
									EndpointId === environmentId &&
									kind !== 3 &&
									`${EndpointId}_${Name}` === id,
							);
	if (!there)
		stop(
			'nothing on this environment has this ResourceID. A container, service or network takes its full id, a volume its ResourceID from volumes.list, a stack the environment and its name, such as 1_shop',
		);
	return call(rest);
}

async function create(args: Loose, call: Tools['call']) {
	const {
		environmentId,
		name,
		Image,
		Cmd,
		variables,
		ports,
		volumes,
		network,
		restart,
		Memory,
		NanoCpus,
		start,
	} = args;
	const published = (ports ?? []) as {
		container: number;
		host?: number;
		hostIp?: string;
		protocol?: string;
	}[];
	const inside = ({
		container,
		protocol = 'tcp',
	}: (typeof published)[number]) => `${container}/${protocol}`;
	const made = record(
		await call(
			{
				environmentId,
				name,
				Image,
				Cmd,
				Env: lines(variables),
				ExposedPorts: Object.fromEntries(
					published.map((port) => [inside(port), {}]),
				),
				HostConfig: {
					PortBindings: Object.fromEntries(
						published.map((port) => [
							inside(port),
							published
								.filter((other) => inside(other) === inside(port))
								.map(({ host, hostIp }) => ({
									HostIp: hostIp ?? '',
									HostPort: host === undefined ? '' : String(host),
								})),
						]),
					),
					Mounts: (
						(volumes ?? []) as {
							volume: string;
							path: string;
							readOnly?: boolean;
						}[]
					).map(({ volume, path, readOnly }) => ({
						Type: 'volume',
						Source: volume,
						Target: path,
						ReadOnly: readOnly === true,
					})),
					RestartPolicy: { Name: restart ?? 'no' },
					...(network !== undefined && { NetworkMode: network }),
					...given({ Memory, NanoCpus }),
				},
			},
			{ query: ['name'] },
		),
	);
	const { Id, Warnings } = made;
	if (typeof Id !== 'string' || !start)
		return { Id, Warnings: Warnings ?? [], started: false };
	try {
		silent(
			'containers.start',
			await call(
				{ environmentId, containerId: Id },
				{ ...routes['containers.start'], body: undefined, empty: true },
			),
		);
	} catch (error) {
		// The kind of the error says when to try again.
		if (error instanceof Error)
			error.message = `Portainer containers.create: the container ${Id} was created, but nothing shows that it started. ${error.message}`;
		throw error;
	}
	return { Id, Warnings: Warnings ?? [], started: true };
}

async function command(args: Loose, call: Tools['call']) {
	const { environmentId, containerId, command, user, workingDir } = args;
	const { Id: execId } = record(
		await call({
			environmentId,
			containerId,
			AttachStdout: true,
			AttachStderr: true,
			Cmd: command,
			...given({ User: user, WorkingDir: workingDir }),
		}),
	);
	if (typeof execId !== 'string')
		throw new Error(
			'Portainer containers.runCommand: the server did not take the command. Nothing was run.',
		);
	const { bytes } = (await call(
		{ environmentId, execId, Detach: false, Tty: false },
		EXTRA.run,
	)) as Bytes;
	const { ExitCode, Running } = record(
		await call(
			{ environmentId, execId },
			{ ...EXTRA.ran, body: undefined, query: undefined },
		),
	);
	return {
		...unframe(bytes, framed(bytes)),
		exitCode: ExitCode,
		running: Running,
	};
}

/** Changes of a stack go to the environment the stack is on: with another one the server would act on whatever has its name there. */
async function change(id: Id, args: Loose, tools: Tools) {
	const { call, before, read, stop } = tools;
	const {
		stackId,
		content,
		set,
		remove,
		Prune,
		RepullImageAndRedeploy,
		startStopped,
	} = args;
	const found = await before('stacks.get', { stackId }, 'Id', stackId);
	const {
		EndpointId: endpointId,
		Type,
		Name,
		Namespace,
		Status,
		WorkflowID,
	} = found;
	if (typeof endpointId !== 'number')
		stop('the environment of the stack could not be read');
	const git = Boolean(found.GitConfig || WorkflowID);
	const to = { query: ['endpointId'] };
	if (typeof Name !== 'string' || typeof Type !== 'number')
		stop('the stack could not be read');
	if (id !== 'stacks.start' && Type === 3 && SYSTEM.has(String(Namespace)))
		stop(
			'this stack is in a namespace that belongs to the cluster or to Portainer',
		);
	const notMine = async () => {
		if (Type !== 3)
			await notAround(
				endpointId,
				{
					'com.docker.compose.project': Name,
					'com.docker.stack.namespace': Name,
				},
				tools,
			);
	};
	if (id !== 'stacks.update' && id !== 'stacks.redeployFromGit') {
		// Only a stopped stack can be started, and nothing runs in that one.
		if (id !== 'stacks.start') await notMine();
		return call({ stackId, endpointId }, to);
	}
	if (id === 'stacks.update' && git)
		stop(
			'this stack comes from Git, and this would cut it off from its repository. Use stacks.redeployFromGit',
		);
	if (id === 'stacks.redeployFromGit' && !git)
		stop('this stack does not come from Git. Use stacks.update');
	if (typeof Status !== 'number')
		stop('the state of the stack could not be read');
	if (Status === 2 && startStopped !== true)
		stop(
			'this stack is stopped, and a change would start it. Give startStopped true if it may run',
		);
	if (Type === 3 && (set !== undefined || remove !== undefined))
		stop('a Kubernetes stack has no variables here. Change its file');
	// Portainer writes one variable per line, so the rest of the value would be taken for more of them.
	if (
		Type === 2 &&
		Object.values(record(set)).some((value) => /[\r\n]/.test(String(value)))
	)
		stop('a variable of a Compose stack cannot hold a line break');
	// A stack without variables has null here.
	const variables = found.Env === null ? [] : found.Env;
	const old = Array.isArray(variables) ? variables.map(record) : [{}];
	// Sent back without its value, a variable would lose it.
	if (
		old.some(
			({ name, value }) =>
				typeof name !== 'string' || typeof value !== 'string',
		)
	)
		stop('the current variables could not be read');
	const gone = new Set([
		...((remove ?? []) as string[]),
		...Object.keys(record(set)),
	]);
	const missing = ((remove ?? []) as string[]).filter(
		(name) => !old.some((variable) => variable.name === name),
	);
	if (missing.length) stop(`the stack has no variable ${missing.join(', ')}`);
	const Env = [
		...old.filter(({ name }) => !gone.has(String(name))),
		...pairs(set),
	];
	if (id === 'stacks.redeployFromGit') {
		await notMine();
		return call(
			{ stackId, endpointId, Env, ...given({ Prune, RepullImageAndRedeploy }) },
			to,
		);
	}
	const { StackFileContent: file } = record(
		await read('stacks.getFile', { stackId }),
	);
	const StackFileContent = whole(content, file, stop);
	if (Type === 3)
		return call({ stackId, endpointId, StackFileContent, StackName: Name }, to);
	await notMine();
	return call(
		{
			stackId,
			endpointId,
			StackFileContent,
			Env,
			Prune: Prune ?? record(found.Option).Prune === true,
			RepullImageAndRedeploy: RepullImageAndRedeploy === true,
		},
		to,
	);
}
