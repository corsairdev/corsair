import { hide } from './hidden';

// What the server sends has passed no schema yet, and it holds more than an agent may see:
// variables, commands, labels and options can hold passwords. Only named parts go on.
type Loose = Record<string, unknown>;
export const record = (value: unknown): Loose =>
	value && typeof value === 'object' && !Array.isArray(value)
		? (value as Loose)
		: {};
export const items = (value: unknown) =>
	Array.isArray(value) ? value.map(record) : [];
const keys = (value: unknown) => Object.keys(record(value)).sort();
const text = (value: unknown) =>
	typeof value === 'string' ? value : undefined;
/** The named fields that have a value. */
const take = (value: unknown, names: string): Loose =>
	Object.fromEntries(
		names
			.split(' ')
			.map((name) => [name, record(value)[name]])
			.filter(([, found]) => found !== undefined && found !== null),
	);
/** The server writes an empty list as null. What is no list goes on to the schema, which refuses it. */
const each = (value: unknown, shape: (item: Loose) => Loose) =>
	Array.isArray(value)
		? value.map((item) => shape(record(item)))
		: value === null
			? []
			: value;

/** Names of variables, from NAME=value lines or { name, value } pairs. */
const variables = (value: unknown) =>
	(Array.isArray(value) ? value : [])
		.map((item) =>
			typeof item === 'string' ? item.split('=')[0] : text(record(item).name),
		)
		.filter((name) => name);
/** An address without the sign-in some people put in it. */
const address = (value: unknown) =>
	text(value)?.replace(/\/\/[^/?#@\s]*@/, '//');

const belongs = (labels: unknown) => {
	const {
		[`com.docker.compose.project`]: project,
		[`com.docker.stack.namespace`]: swarm,
		[`com.docker.compose.service`]: service,
	} = record(labels);
	return {
		...((project ?? swarm) !== undefined && { stack: project ?? swarm }),
		...(service !== undefined && { service }),
		labelNames: keys(labels),
	};
};
const access = (value: unknown) => {
	const control = record(record(value).ResourceControl ?? value);
	return control.Id === undefined
		? undefined
		: {
				...take(control, 'Id Type Public AdministratorsOnly'),
				userIds: items(control.UserAccesses).map(({ UserId }) => UserId),
				teamIds: items(control.TeamAccesses).map(({ TeamId }) => TeamId),
			};
};
const controlled = (value: unknown) => {
	const control = access(value);
	return control ? { access: control } : {};
};
const ids = (value: unknown) => keys(value).map(Number);

/** Portainer marks the container it runs in. */
const itself = (item: Loose) =>
	item.IsPortainer === true ? { isPortainer: true } : {};

const mount = (item: Loose) => take(item, 'Type Name Source Destination RW');
const container = (item: Loose): Loose => ({
	...take(item, 'Id Names Image ImageID Created State Status'),
	...itself(item),
	ports: items(item.Ports).map((port) =>
		take(port, 'IP PrivatePort PublicPort Type'),
	),
	mounts: items(item.Mounts).map(mount),
	networks: keys(record(item.NetworkSettings).Networks),
	...belongs(item.Labels),
	...controlled(item.Portainer),
});
const inspected = (item: Loose): Loose => {
	const { Config, HostConfig, State, NetworkSettings } = item;
	const { Labels, Env, Image, Tty, User, WorkingDir } = record(Config);
	const { Health } = record(State);
	return {
		...take(item, 'Id Name Created RestartCount Platform'),
		...itself(item),
		image: Image,
		imageId: item.Image,
		state: {
			...take(
				State,
				'Status Running Paused Restarting OOMKilled Dead ExitCode Error StartedAt FinishedAt',
			),
			...(Health !== undefined && { health: record(Health).Status }),
		},
		variableNames: variables(Env),
		...take(
			{ tty: Tty, user: User, workingDir: WorkingDir },
			'tty user workingDir',
		),
		limits: take(HostConfig, 'Memory MemorySwap NanoCpus PidsLimit'),
		restartPolicy: take(
			record(HostConfig).RestartPolicy,
			'Name MaximumRetryCount',
		),
		...take(
			{
				privileged: record(HostConfig).Privileged,
				networkMode: record(HostConfig).NetworkMode,
				autoRemove: record(HostConfig).AutoRemove,
			},
			'privileged networkMode autoRemove',
		),
		ports: Object.entries(record(record(NetworkSettings).Ports)).map(
			([port, hosts]) => ({
				port,
				published: items(hosts).map((host) => take(host, 'HostIp HostPort')),
			}),
		),
		mounts: items(item.Mounts).map(mount),
		networks: Object.entries(record(record(NetworkSettings).Networks)).map(
			([name, network]) => ({
				name,
				...take(network, 'NetworkID IPAddress Aliases'),
			}),
		),
		...belongs(Labels),
		...controlled(item.Portainer),
	};
};

const usage = (item: Loose): Loose => {
	const {
		cpu_stats,
		precpu_stats,
		memory_stats,
		networks,
		blkio_stats,
		pids_stats,
	} = item;
	const number = (value: unknown) => (typeof value === 'number' ? value : 0);
	const total = (stats: unknown) =>
		number(record(record(stats).cpu_usage).total_usage);
	const system = (stats: unknown) => number(record(stats).system_cpu_usage);
	const spent = total(cpu_stats) - total(precpu_stats);
	const passed = system(cpu_stats) - system(precpu_stats);
	const cached = number(record(record(memory_stats).stats).inactive_file);
	const net = Object.values(record(networks)).map(record);
	const disk = items(record(blkio_stats).io_service_bytes_recursive);
	const sum = (list: Loose[], name: string) =>
		list.reduce((all, one) => all + number(one[name]), 0);
	return {
		...take(item, 'read name'),
		cpuPercent:
			passed > 0
				? Math.round(
						(spent / passed) * number(record(cpu_stats).online_cpus) * 10000,
					) / 100
				: 0,
		memoryBytes: Math.max(0, number(record(memory_stats).usage) - cached),
		memoryLimitBytes: number(record(memory_stats).limit),
		networkReceivedBytes: sum(net, 'rx_bytes'),
		networkSentBytes: sum(net, 'tx_bytes'),
		diskReadBytes: sum(
			disk.filter(({ op }) => /^read$/i.test(String(op))),
			'value',
		),
		diskWrittenBytes: sum(
			disk.filter(({ op }) => /^write$/i.test(String(op))),
			'value',
		),
		processes: number(record(pids_stats).current),
	};
};

const volume = (item: Loose): Loose => ({
	...take(item, 'Name Driver Mountpoint CreatedAt Scope ResourceID'),
	optionNames: keys(item.Options),
	...belongs(item.Labels),
	...controlled(item.Portainer),
});
const network = (item: Loose): Loose => ({
	...take(
		item,
		'Id Name Driver Scope Created Internal Attachable Ingress EnableIPv6',
	),
	subnets: items(record(item.IPAM).Config).map((net) =>
		take(net, 'Subnet Gateway'),
	),
	// A list of networks leaves the containers out.
	...(item.Containers !== undefined &&
		item.Containers !== null && {
			containers: Object.entries(record(item.Containers)).map(
				([id, found]) => ({
					id,
					...take(found, 'Name IPv4Address IPv6Address'),
				}),
			),
		}),
	...belongs(item.Labels),
	...controlled(item.Portainer),
});
const service = (item: Loose): Loose => {
	const spec = record(item.Spec);
	const template = record(spec.TaskTemplate);
	const inside = record(template.ContainerSpec);
	return {
		...take(item, 'ID CreatedAt UpdatedAt'),
		...take(spec, 'Name'),
		image: inside.Image,
		mode: keys(spec.Mode)[0],
		...take(record(record(spec.Mode).Replicated), 'Replicas'),
		variableNames: variables(inside.Env),
		mounts: items(inside.Mounts).map((found) =>
			take(found, 'Type Source Target ReadOnly'),
		),
		secretNames: items(inside.Secrets).map(({ SecretName }) => SecretName),
		ports: items(record(item.Endpoint).Ports).map((port) =>
			take(port, 'Protocol TargetPort PublishedPort PublishMode'),
		),
		restartPolicy: take(template.RestartPolicy, 'Condition Delay MaxAttempts'),
		...(item.UpdateStatus !== undefined && {
			update: take(item.UpdateStatus, 'State StartedAt CompletedAt Message'),
		}),
		...belongs(spec.Labels),
		...controlled(item.Portainer),
	};
};
const task = (item: Loose): Loose => ({
	...take(item, 'ID ServiceID NodeID Slot CreatedAt UpdatedAt DesiredState'),
	...take(item.Status, 'State Message Err Timestamp'),
	image: record(record(item.Spec).ContainerSpec).Image,
	containerId: record(record(item.Status).ContainerStatus).ContainerID,
});
const machine = (item: Loose): Loose => ({
	...take(item, 'ID'),
	...take(item.Spec, 'Role Availability'),
	state: record(item.Status).State,
	address: record(item.Status).Addr,
	hostname: record(item.Description).Hostname,
	engine: record(record(item.Description).Engine).EngineVersion,
	...take(record(item.Description).Resources, 'NanoCPUs MemoryBytes'),
	...(item.ManagerStatus !== undefined && {
		leader: record(item.ManagerStatus).Leader === true,
	}),
});

const environment = (item: Loose): Loose => ({
	...take(
		item,
		'Id Name Type URL PublicURL GroupId Status TagIds ContainerEngine LastCheckInDate',
	),
	userIds: ids(item.UserAccessPolicies),
	teamIds: ids(item.TeamAccessPolicies),
	snapshots: items(item.Snapshots).map((shot) =>
		take(
			shot,
			'Time DockerVersion Swarm TotalCPU TotalMemory RunningContainerCount StoppedContainerCount HealthyContainerCount UnhealthyContainerCount VolumeCount ImageCount ServiceCount StackCount NodeCount',
		),
	),
});
const group = (item: Loose): Loose => ({
	...take(item, 'Id Name Description TagIds'),
	userIds: ids(item.UserAccessPolicies),
	teamIds: ids(item.TeamAccessPolicies),
});

const stack = (item: Loose): Loose => {
	const { GitConfig, AutoUpdate } = item;
	return {
		...take(
			item,
			'Id Name Type EndpointId SwarmId Namespace Status EntryPoint AdditionalFiles CreationDate CreatedBy UpdateDate UpdatedBy FromAppTemplate',
		),
		variableNames: variables(item.Env),
		...(items(item.DeploymentStatus).length > 0 && {
			deployment: items(item.DeploymentStatus).map((step) =>
				take(step, 'Status Time Message'),
			),
		}),
		...(GitConfig !== undefined &&
			GitConfig !== null && {
				git: {
					url: address(record(GitConfig).URL),
					...take(GitConfig, 'ReferenceName ConfigFilePath ConfigHash'),
					...take(AutoUpdate, 'Interval'),
				},
			}),
		...controlled(item.ResourceControl),
	};
};
const file = (value: unknown, name: string) => {
	const content = record(value)[name];
	if (typeof content !== 'string') return value;
	try {
		return { content: hide(content) };
	} catch {
		throw new Error(
			'Portainer: this file cannot be read as YAML, so its passwords cannot be hidden, and it is not shown.',
		);
	}
};
const template = (item: Loose): Loose => ({
	...take(
		item,
		'Id Title Description Note Platform Type Logo CreatedByUserId IsComposeFormat',
	),
	variables: items(item.Variables ?? item.variables).map((variable) =>
		take(variable, 'name label description'),
	),
	...((item.GitConfig ?? item.Artifact) ? { fromGit: true } : {}),
	...controlled(item.ResourceControl),
});
const offered = (item: Loose): Loose => ({
	...take(item, 'id type title description categories platform image'),
	name: item.name,
	...(item.repository !== undefined && {
		repository: {
			url: address(record(item.repository).url),
			...take(item.repository, 'stackfile'),
		},
	}),
	variables: items(item.env).map((variable) =>
		take(variable, 'name label description'),
	),
	ports: item.ports,
});
const source = (item: Loose): Loose => {
	const git = record(item.git ?? item.Git ?? item.gitConfig ?? item);
	return {
		...take(
			item,
			'id ID name Name type Type status Status error lastSync usedBy provider',
		),
		url: address(item.url ?? git.url ?? git.URL),
	};
};
const registry = (item: Loose): Loose =>
	take(item, 'Id Type Name URL BaseURL Authentication Username');
const user = (item: Loose): Loose => take(item, 'Id Username Role');

const at = (item: Loose) =>
	take(item.metadata, 'name namespace creationTimestamp');
const conditions = (value: unknown) =>
	items(record(value).conditions).map((condition) =>
		take(condition, 'type status reason message lastTransitionTime'),
	);
const deployment = (item: Loose): Loose => ({
	...at(item),
	revision: record(record(item.metadata).annotations)[
		'deployment.kubernetes.io/revision'
	],
	replicas: record(item.spec).replicas,
	...take(
		item.status,
		'readyReplicas updatedReplicas availableReplicas unavailableReplicas',
	),
	containers: items(
		record(record(record(item.spec).template).spec).containers,
	).map((inside) => ({
		...take(inside, 'name image ports resources'),
		variableNames: variables(inside.env),
	})),
	conditions: conditions(item.status),
});
const phase = (value: unknown) =>
	Object.fromEntries(
		Object.entries(record(value)).map(([name, details]) => [
			name,
			take(details, 'reason message exitCode startedAt finishedAt'),
		]),
	);
const pod = (item: Loose): Loose => ({
	...at(item),
	...take(item.status, 'phase podIP startTime reason message'),
	node: record(item.spec).nodeName,
	owner: items(record(item.metadata).ownerReferences).map((owner) =>
		take(owner, 'kind name'),
	),
	containers: items(record(item.status).containerStatuses).map((inside) => ({
		...take(inside, 'name image ready restartCount'),
		state: phase(inside.state),
		lastState: phase(inside.lastState),
	})),
});
const node = (item: Loose): Loose => ({
	...at(item),
	roles: keys(record(item.metadata).labels)
		.filter((name) => name.startsWith('node-role.kubernetes.io/'))
		.map((name) => name.split('/')[1]),
	unschedulable: record(item.spec).unschedulable === true,
	capacity: take(record(item.status).capacity, 'cpu memory pods'),
	...take(
		record(item.status).nodeInfo,
		'kubeletVersion osImage architecture containerRuntimeVersion',
	),
	conditions: conditions(item.status),
});
const measured = (item: Loose): Loose => ({
	...at(item),
	...take(item, 'timestamp window'),
	usage: take(item.usage, 'cpu memory'),
});
const application = (item: Loose): Loose => ({
	...take(
		item,
		'Id Name Image Kind Status StackName ApplicationType DeploymentType CreationDate TotalPodsCount RunningPodsCount',
	),
	namespace: item.ResourcePool,
});
const lower = 'id name namespace creationDate';
const upper = 'Name Namespace CreationDate IsSystem IsUsed';
const claim = (item: Loose): Loose =>
	take(
		item,
		`${lower} phase storageRequest accessModes storageClass volumeName volumeMode allowVolumeExpansion`,
	);
const exposed = (item: Loose): Loose => ({
	...take(item, `${upper} Type ClusterIPs ExternalIPs ExternalName Selector`),
	ports: items(item.Ports).map((port) =>
		take(port, 'Name Port TargetPort NodePort Protocol'),
	),
});
const ingress = (item: Loose): Loose => ({
	...take(item, `${upper} ClassName Hosts`),
	paths: items(item.Paths).map((path) =>
		take(path, 'Host Path PathType ServiceName Port HasService'),
	),
	tlsHosts: items(item.TLS).flatMap(({ hosts }) =>
		Array.isArray(hosts) ? hosts : [],
	),
});
// The commands stay here: people put tokens in them.
const job = (item: Loose): Loose => ({
	...take(
		item,
		`Id ${upper} PodName Status Completions BackoffLimit StartTime FinishTime Duration FailedReason`,
	),
	image: record(item.Container).image,
});
const scheduled = (item: Loose): Loose => ({
	...take(item, `Id ${upper} Schedule Timezone Suspend`),
	jobs: items(item.Jobs).map(job),
});
const reported = (item: Loose): Loose => ({
	...take(
		item,
		'type reason message namespace count firstTimestamp lastTimestamp',
	),
	about: take(item.involvedObject, 'kind name namespace'),
});
const namespace = (item: Loose): Loose => ({
	...take(
		item,
		'Id Name CreationDate UnhealthyEventCount NamespaceOwner IsSystem IsDefault',
	),
	phase: record(item.Status).phase,
	quota: take(
		record(record(item.ResourceQuota).status).hard,
		'limits.cpu limits.memory requests.cpu requests.memory',
	),
	used: take(
		record(record(item.ResourceQuota).status).used,
		'limits.cpu limits.memory requests.cpu requests.memory',
	),
});
const release = (item: Loose): Loose => {
	const { info, chart } = item;
	return {
		...take(
			item,
			'name namespace revision updated status appVersion version description',
		),
		...take(info, 'first_deployed last_deployed status description'),
		chart:
			typeof chart === 'string'
				? chart
				: take(record(chart).metadata, 'name version appVersion description'),
	};
};
const happened = (item: Loose): Loose => ({
	...take(item, 'Type time scope'),
	// The name of an exec event carries the command after a colon.
	action: text(item.Action)?.replace(/^(exec_\w+):.*$/s, '$1'),
	id: record(item.Actor).ID,
	...take(
		record(item.Actor).Attributes,
		'name image exitCode signal container',
	),
});

/** Docker writes null when it removed none. Without the list nothing shows what happened. */
const removed = (reply: unknown, name: string) => {
	const { [name]: list, SpaceReclaimed } = record(reply);
	return {
		[name]: list === null ? [] : list,
		...(SpaceReclaimed !== undefined && { SpaceReclaimed }),
	};
};

const shapes: Record<string, (reply: unknown) => unknown> = {
	'environments.list': (reply) => each(reply, environment),
	'environmentGroups.list': (reply) => each(reply, group),
	'docker.listEvents': (reply) => each(reply, happened),
	'docker.getInfo': (reply) => {
		const swarm = record(record(reply).Swarm);
		return {
			...take(
				reply,
				'ID Name ServerVersion OperatingSystem OSType Architecture KernelVersion NCPU MemTotal Driver Containers ContainersRunning ContainersPaused ContainersStopped Images SystemTime Warnings',
			),
			swarm: {
				...take(swarm, 'LocalNodeState NodeID ControlAvailable Nodes Managers'),
				swarmId: record(swarm.Cluster).ID,
			},
		};
	},
	'containers.list': (reply) => each(reply, container),
	'volumes.list': (reply) => each(record(reply).Volumes, volume),
	'networks.list': (reply) => each(reply, network),
	'services.list': (reply) => each(reply, service),
	'services.listTasks': (reply) => each(reply, task),
	'services.listNodes': (reply) => each(reply, machine),
	'stacks.list': (reply) => each(reply, stack),
	'stacks.getFile': (reply) => file(reply, 'StackFileContent'),
	'gitSources.list': (reply) => each(reply, source),
	'customTemplates.list': (reply) => each(reply, template),
	'customTemplates.getFile': (reply) => file(reply, 'FileContent'),
	'appTemplates.list': (reply) => each(record(reply).templates, offered),
	'registries.list': (reply) => each(reply, registry),
	'users.list': (reply) => each(reply, user),
	'kubernetes.listDeployments': (reply) =>
		each(record(reply).items, deployment),
	'kubernetes.listPods': (reply) => each(record(reply).items, pod),
	'kubernetes.listNodes': (reply) => each(reply, node),
	'kubernetes.getNodeUsage': (reply) => each(record(reply).items, measured),
	'kubernetes.listApplications': (reply) => each(reply, application),
	'kubernetes.listConfigMaps': (reply) =>
		each(reply, (item) => take(item, upper)),
	'kubernetes.listSecrets': (reply) =>
		each(reply, (item) => take(item, `${upper} SecretType`)),
	'kubernetes.listVolumeClaims': (reply) => each(reply, claim),
	'kubernetes.listServices': (reply) => each(reply, exposed),
	'kubernetes.listIngresses': (reply) => each(reply, ingress),
	'kubernetes.listJobs': (reply) => each(reply, job),
	'kubernetes.listCronJobs': (reply) => each(reply, scheduled),
	'kubernetes.listEvents': (reply) => each(reply, reported),
	'kubernetes.listNamespaces': (reply) => each(reply, namespace),
	'networks.deleteUnused': (reply) => removed(reply, 'NetworksDeleted'),
	'containers.deleteStopped': (reply) => removed(reply, 'ContainersDeleted'),
	'images.deleteUnused': (reply) => removed(reply, 'ImagesDeleted'),
	'volumes.deleteUnused': (reply) => removed(reply, 'VolumesDeleted'),
	// Some repositories hold hundreds of versions of each chart.
	'helm.searchCharts': (reply) => {
		// An empty repository leaves it out or says null. Anything else is a fault, which the schema refuses.
		const entries = record(reply).entries ?? {};
		if (typeof entries !== 'object' || Array.isArray(entries))
			return { charts: null };
		return {
			charts: Object.entries(entries).map(([name, versions]) => ({
				name,
				versionCount: Array.isArray(versions) ? versions.length : undefined,
				versions: Array.isArray(versions)
					? versions
							.slice(0, 10)
							.map((version) =>
								take(
									version,
									'version appVersion description deprecated created',
								),
							)
					: versions,
			})),
		};
	},
	'helm.listReleases': (reply) => each(reply, release),
	'helm.listRevisions': (reply) => each(reply, release),
};
// Operations whose reply is one of these records.
const ONE: readonly [ids: RegExp, shape: (item: Loose) => Loose][] = [
	[/^(containers\.get|containers\.recreate)$/, inspected],
	[/^(containers\.getUsage)$/, usage],
	[/^(volumes\.create)$/, volume],
	[/^(networks\.get)$/, network],
	[/^(services\.get)$/, service],
	[
		/^(kubernetes\.scaleDeployment|kubernetes\.rollbackDeployment)$/,
		deployment,
	],
	[/^(helm\.getRelease|helm\.install|helm\.rollback)$/, release],
	[/^environments\.(get|update|setAccess)$/, environment],
	[/^environmentGroups\.(create|update)$/, group],
	// The server answers with what Kubernetes said, and not with the stack.
	[/^stacks\.createOnKubernetes$/, ({ Output }) => ({ output: Output })],
	[
		/^stacks\.(get|create|createOnSwarm|createFromGit|update|redeployFromGit|start|stop)$/,
		stack,
	],
	[/^customTemplates\.(get|create|update)$/, template],
	[/^registries\.(create|update)$/, registry],
	[/^users\.(getMe|create|setRole)$/, user],
	[/^accessControls\.(create|update)$/, (item) => record(access(item))],
];

/** The same without the fields that have no value: some schemas take only what JSON can say. */
const whole = (value: unknown): unknown => JSON.parse(JSON.stringify(value));

/** Keeps the parts of a reply that an agent may see. */
export function shape(id: string, reply: unknown) {
	const one = ONE.find(([ids]) => ids.test(id))?.[1] ?? shapes[id];
	// Only a list may be null. Text, numbers and nothing stay as they are, and the schema refuses them.
	if (!one || (typeof reply !== 'object' && reply !== null)) return reply;
	if (Array.isArray(reply) || reply === null)
		return shapes[id] ? whole(shapes[id](reply)) : reply;
	return whole(one(record(reply)));
}
