import { z } from 'zod';

/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the API reference leaves open: custom fields and settings that differ per account.
const open = z.json();
// Named values that differ per account.
const map = z.record(z.string(), z.json());

const whole = z.number().int().min(1);
/** A name or id as Docker knows it, and nothing that would leave its place in the path. */
const ref = z
	.string()
	.regex(/^[A-Za-z0-9][A-Za-z0-9_.-]*$/, 'Give an id or a name');
const image = z
	.string()
	.regex(
		/^(sha256:)?[0-9a-f]{12,64}$/,
		'Give the id of the image, from images.list',
	);
const kube = z
	.string()
	.regex(
		/^[a-z0-9]([a-z0-9.-]*[a-z0-9])?$/,
		'Give the name as Kubernetes shows it',
	);
const variable = z
	.string()
	.regex(/^[A-Za-z_][A-Za-z0-9_.-]*$/, 'Not a name for a variable');
/** A value that was hidden when it was read cannot be saved as it is. */
const value = z
	.string()
	.refine(
		(text) => !text.includes('<hidden>'),
		'Give the value itself, not <hidden>',
	);
/** The server wants text, and people write PORT: 8080. */
const setting = z.union(
	[value, z.number(), z.boolean()],
	'Give text, a number or a boolean',
);
/** Portainer writes the variables of a Compose stack one per line. */
const line = setting.refine(
	(one) => !/[\r\n]/.test(String(one)),
	'A variable of a Compose stack cannot hold a line break',
);

export const portainerEndpointInputSchemas = {
	'customTemplates.list': z.strictObject({}),
	'customTemplates.get': z.strictObject({
		templateId: whole.describe('Id of the template, from customTemplates.list'),
	}),
	'customTemplates.update': z
		.strictObject({
			templateId: whole.describe(
				'Id of the template, from customTemplates.list',
			),
			Title: z.string().min(1).optional().describe('Name of the template'),
			Description: z.string().min(1).optional().describe('What it is for'),
			Note: z.string().optional().describe('More for people who use it'),
			content: z
				.string()
				.min(1)
				.optional()
				.describe(
					'The whole new file. Values that say <hidden> stay as they are. Left out, the file stays',
				),
		})
		.refine(
			({ templateId: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'customTemplates.delete': z.strictObject({
		templateId: whole.describe('Id of the template, from customTemplates.list'),
	}),
	'customTemplates.getFile': z.strictObject({
		templateId: whole.describe('Id of the template, from customTemplates.list'),
	}),
	'customTemplates.create': z.strictObject({
		Title: z
			.string()
			.min(1)
			.describe('Name of the template, not used by another one'),
		Description: z.string().min(1).describe('What it is for'),
		Type: z
			.literal([1, 2, 3])
			.describe(
				'1 is a stack on a swarm, 2 a Compose stack, 3 a Kubernetes manifest',
			),
		Platform: z.literal([1, 2]).describe('1 is Linux, 2 Windows'),
		FileContent: value.min(1).describe('The whole Compose file'),
		Note: z.string().min(1).optional().describe('More for people who use it'),
	}),
	'containers.recreate': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		containerId: ref.describe(
			'Id or name of the container, from containers.list',
		),
		PullImage: z
			.boolean()
			.describe('true downloads the newest image of the same name first'),
		acceptEmptyVolumes: z
			.boolean()
			.optional()
			.describe(
				'true goes on although the container keeps data in a volume without a name. The new one starts with an empty volume',
			),
	}),
	'docker.getSummary': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
	}),
	'images.list': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		withUsage: z
			.boolean()
			.optional()
			.describe('true also tells whether a container uses the image'),
	}),
	'environmentGroups.list': z.strictObject({}),
	'environmentGroups.create': z.strictObject({
		Name: z.string().min(1).describe('Name of the group'),
		Description: z.string().min(1).optional().describe('What it is for'),
		TagIDs: z.array(whole).min(0).optional().describe('Tags of the group'),
	}),
	'environmentGroups.update': z
		.strictObject({
			groupId: whole.describe('Id of the group, from environmentGroups.list'),
			Name: z.string().min(1).optional().describe('New name'),
			Description: z.string().optional().describe('What it is for'),
			TagIDs: z
				.array(whole)
				.min(0)
				.optional()
				.describe('All tags. They replace the ones it has'),
		})
		.refine(
			({ groupId: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'environmentGroups.delete': z.strictObject({
		groupId: whole.describe('Id of the group, from environmentGroups.list'),
	}),
	'environmentGroups.addEnvironment': z.strictObject({
		groupId: whole.describe('Id of the group, from environmentGroups.list'),
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
	}),
	'environmentGroups.removeEnvironment': z.strictObject({
		groupId: whole.describe('Id of the group, from environmentGroups.list'),
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
	}),
	'environments.list': z.strictObject({
		start: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Number of the first environment to give, starting at 1'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe(
				'Most environments to give, 100 if left out. For more give start 101, and so on. 0 is not accepted',
			),
		search: z
			.string()
			.min(1)
			.optional()
			.describe('Words in the name, group or tags'),
		groupIds: z
			.array(whole)
			.min(1)
			.optional()
			.describe('Only environments of these groups'),
		status: z
			.array(z.literal([1, 2]))
			.min(1)
			.optional()
			.describe('Only in this state: 1 is up, 2 is down'),
		types: z
			.array(z.number().int().min(1).max(7))
			.min(1)
			.optional()
			.describe(
				'Only of these kinds: 1 Docker, 2 Docker agent, 3 Azure, 4 Edge agent on Docker, 5 Kubernetes, 6 Kubernetes agent, 7 Edge agent on Kubernetes',
			),
		name: z
			.string()
			.min(1)
			.optional()
			.describe('Only the environment with exactly this name'),
	}),
	'environments.get': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
	}),
	'environments.update': z
		.strictObject({
			environmentId: whole.describe(
				'Id of the environment, from environments.list',
			),
			Name: z.string().min(1).optional().describe('Name to show'),
			PublicURL: z
				.string()
				.optional()
				.describe(
					'Address where the published ports of the environment can be reached. An empty text removes it',
				),
			TagIDs: z
				.array(whole)
				.min(0)
				.optional()
				.describe('All tags. They replace the ones it has'),
		})
		.refine(
			({ environmentId: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'environments.setAccess': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		userIds: z
			.array(whole)
			.min(0)
			.describe(
				'All users who get access by themselves. The rest lose that access, but keep what a team or the environment group gives them',
			),
		teamIds: z
			.array(whole)
			.min(0)
			.describe(
				'All teams that get access here. The rest lose that access, but keep what the environment group gives them',
			),
	}),
	'environments.delete': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
	}),
	'services.redeploy': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		ServiceID: ref.describe('Id of the service, from services.list'),
		PullImage: z
			.boolean()
			.describe('true looks for a newer image of the same name'),
	}),
	'helm.listReleases': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		namespace: kube
			.optional()
			.describe('Namespace, from kubernetes.listNamespaces'),
	}),
	'helm.install': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		name: kube.describe('Name of the release'),
		namespace: kube.describe('Namespace that is there already'),
		chart: z.string().min(1).describe('Name of the chart'),
		repo: z
			.url({ protocol: /^https$/ })
			.describe('Address of the chart repository. The server fetches it'),
		version: z
			.string()
			.min(1)
			.optional()
			.describe('Version of the chart. Left out, the newest'),
		values: value
			.optional()
			.describe(
				'Settings for the chart as YAML. In an upgrade they replace all earlier ones; left out or empty, such as {}, the earlier ones stay',
			),
		atomic: z
			.boolean()
			.optional()
			.describe('true takes everything back if it fails'),
	}),
	'helm.getRelease': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		release: kube.describe('Name of the release, from helm.listReleases'),
		namespace: kube.describe('Namespace, from kubernetes.listNamespaces'),
		revision: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Revision, from helm.listRevisions'),
	}),
	'helm.uninstall': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		release: kube.describe('Name of the release, from helm.listReleases'),
		namespace: kube.describe('Namespace, from kubernetes.listNamespaces'),
	}),
	'helm.listRevisions': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		release: kube.describe('Name of the release, from helm.listReleases'),
		namespace: kube.describe('Namespace, from kubernetes.listNamespaces'),
	}),
	'helm.rollback': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		release: kube.describe('Name of the release, from helm.listReleases'),
		namespace: kube.describe('Namespace, from kubernetes.listNamespaces'),
		revision: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Revision, from helm.listRevisions'),
		wait: z.boolean().optional().describe('true waits until everything runs'),
		timeout: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Most seconds to wait, at most 50'),
	}),
	'environments.refresh': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
	}),
	'environments.getSummary': z.strictObject({}),
	'gitSources.list': z.strictObject({}),
	'kubernetes.listApplications': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		namespace: kube.describe('Namespace, from kubernetes.listNamespaces'),
	}),
	'kubernetes.listConfigMaps': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
	}),
	'kubernetes.listCronJobs': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
	}),
	'kubernetes.deleteCronJobs': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		namespace: kube.describe('Namespace they are in'),
		names: z.array(kube).min(1).max(50).describe('Names of the scheduled jobs'),
	}),
	'kubernetes.getSummary': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
	}),
	'kubernetes.listIngresses': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
	}),
	'kubernetes.deleteIngresses': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		namespace: kube.describe('Namespace they are in'),
		names: z.array(kube).min(1).max(50).describe('Names of the ingresses'),
	}),
	'kubernetes.listJobs': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		includeCronJobChildren: z
			.boolean()
			.optional()
			.describe('true also gives jobs that a scheduled job started'),
	}),
	'kubernetes.deleteJobs': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		namespace: kube.describe('Namespace they are in'),
		names: z.array(kube).min(1).max(50).describe('Names of the jobs'),
	}),
	'kubernetes.getNodeUsage': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
	}),
	'kubernetes.listNamespaces': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		withResourceQuota: z
			.boolean()
			.optional()
			.describe(
				'true also gives the limits of each namespace and what it uses of them',
			),
	}),
	'kubernetes.createNamespace': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		Name: kube.describe('Name of the namespace'),
		memory: z
			.string()
			.regex(/^\d+(Mi|Gi|M|G)?$/)
			.optional()
			.describe('Most memory for everything in it'),
		cpu: z
			.string()
			.regex(/^\d+(\.\d+|m)?$/)
			.optional()
			.describe('Most processors for everything in it'),
	}),
	'kubernetes.deleteNamespaces': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		names: z.array(kube).min(1).max(50).describe('Names of the namespaces'),
	}),
	'kubernetes.listDeployments': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		namespace: kube.describe('Namespace, from kubernetes.listNamespaces'),
		labelSelector: z
			.string()
			.min(1)
			.optional()
			.describe('Only with these labels, such as app=web'),
	}),
	'kubernetes.deleteDeployment': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		namespace: kube.describe('Namespace, from kubernetes.listNamespaces'),
		deployment: kube.describe('Name of the deployment'),
	}),
	'kubernetes.rollbackDeployment': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		namespace: kube.describe('Namespace, from kubernetes.listNamespaces'),
		deployment: kube.describe('Name of the deployment'),
		revision: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Revision to go back to. Left out, the one before'),
	}),
	'kubernetes.scaleDeployment': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		namespace: kube.describe('Namespace, from kubernetes.listNamespaces'),
		deployment: kube.describe('Name of the deployment'),
		replicas: z
			.number()
			.int()
			.min(0)
			.max(1000)
			.describe('How many copies should run'),
	}),
	'kubernetes.listEvents': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		namespace: kube.describe('Namespace, from kubernetes.listNamespaces'),
	}),
	'kubernetes.listPods': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		namespace: kube.describe('Namespace, from kubernetes.listNamespaces'),
		labelSelector: z
			.string()
			.min(1)
			.optional()
			.describe('Only with these labels, such as app=web'),
	}),
	'kubernetes.deletePod': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		namespace: kube.describe('Namespace, from kubernetes.listNamespaces'),
		pod: kube.describe('Name of the pod, from kubernetes.listPods'),
	}),
	'kubernetes.getPodLogs': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		namespace: kube.describe('Namespace, from kubernetes.listNamespaces'),
		pod: kube.describe('Name of the pod, from kubernetes.listPods'),
		container: z
			.string()
			.min(1)
			.optional()
			.describe('Container of the pod, if it has more than one'),
		tailLines: z
			.number()
			.int()
			.min(1)
			.max(5000)
			.optional()
			.describe('Number of lines from the end, 200 if left out'),
		sinceSeconds: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Only lines of the last seconds'),
		timestamps: z
			.boolean()
			.optional()
			.describe('true puts the time before each line'),
		previous: z
			.boolean()
			.optional()
			.describe(
				'true gives the lines of the run before, to see why a container crashed',
			),
	}),
	'kubernetes.listNodes': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
	}),
	'kubernetes.listVolumeClaims': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
	}),
	'kubernetes.deleteVolumeClaims': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		namespace: kube.describe('Namespace they are in'),
		names: z.array(kube).min(1).max(50).describe('Names of the claims'),
	}),
	'kubernetes.listSecrets': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
	}),
	'kubernetes.listServices': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
	}),
	'kubernetes.deleteServices': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		namespace: kube.describe('Namespace they are in'),
		names: z.array(kube).min(1).max(50).describe('Names of the services'),
	}),
	'kubernetes.getVersion': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
	}),
	'registries.list': z.strictObject({}),
	'registries.create': z
		.strictObject({
			Name: z.string().min(1).describe('Name to show'),
			Type: z
				.literal([1, 3, 6])
				.describe('1 is Quay.io, 3 any other registry, 6 Docker Hub'),
			URL: z
				.string()
				.regex(
					/^(?!https?:)[A-Za-z0-9.-]+(:\d+)?(\/[\w./-]+)?$/,
					'Give the address without https://',
				)
				.describe('Address without https://. docker.io for Docker Hub'),
			Authentication: z
				.boolean()
				.describe('true signs in with Username and Password'),
			Username: z
				.string()
				.min(1)
				.optional()
				.describe('User name to sign in with'),
			Password: z
				.string()
				.min(1)
				.optional()
				.describe('Password or token to sign in with'),
		})
		.refine(
			(v) =>
				[v.Username, v.Password].every(
					(one) => (one !== undefined) === v.Authentication,
				),
			'With Authentication give Username and Password, without it neither',
		),
	'registries.update': z
		.strictObject({
			registryId: whole.describe('Id of the registry, from registries.list'),
			Name: z.string().min(1).optional().describe('Name to show'),
			Username: z
				.string()
				.min(1)
				.optional()
				.describe('New user name. Give Password too'),
			Password: z
				.string()
				.min(1)
				.optional()
				.describe('New password or token. Give Username too'),
		})
		.refine(
			({ registryId: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(v) => (v.Username === undefined) === (v.Password === undefined),
			'Give Username and Password together',
		),
	'registries.delete': z.strictObject({
		registryId: whole.describe('Id of the registry, from registries.list'),
	}),
	'accessControls.create': z
		.strictObject({
			environmentId: whole.describe(
				'Id of the environment, from environments.list',
			),
			ResourceID: z
				.string()
				.min(1)
				.describe(
					'The full id of a container, service or network; for a volume its ResourceID from volumes.list; for a stack the environment and its name, such as 1_shop',
				),
			Type: z
				.literal([1, 2, 3, 4, 6])
				.describe(
					'1 is a container, 2 a service, 3 a volume, 4 a network, 6 a stack',
				),
			AdministratorsOnly: z
				.boolean()
				.describe(
					'true keeps it for administrators. Leave Users and Teams empty then',
				),
			Public: z
				.boolean()
				.describe(
					'true opens it to everyone who can use the environment. Leave Users and Teams empty then',
				),
			Users: z.array(whole).min(0).optional().describe('Users who may use it'),
			Teams: z.array(whole).min(0).optional().describe('Teams that may use it'),
		})
		.refine(
			(v) =>
				v.AdministratorsOnly ||
				v.Public ||
				Boolean(v.Users?.length || v.Teams?.length),
			'Say who may use it',
		)
		.refine(
			(v) => !(v.AdministratorsOnly && v.Public),
			'Give AdministratorsOnly or Public, not both',
		)
		.refine(
			(v) =>
				!(v.AdministratorsOnly || v.Public) ||
				!(v.Users?.length || v.Teams?.length),
			'With AdministratorsOnly or Public leave Users and Teams empty: they only count when neither is true',
		),
	'accessControls.update': z
		.strictObject({
			controlId: whole.describe(
				'Id of the access control: access.Id of the resource',
			),
			AdministratorsOnly: z
				.boolean()
				.describe(
					'true keeps it for administrators. Leave Users and Teams empty then',
				),
			Public: z
				.boolean()
				.describe(
					'true opens it to everyone who can use the environment. Leave Users and Teams empty then',
				),
			Users: z.array(whole).min(0).describe('All users who may use it'),
			Teams: z.array(whole).min(0).describe('All teams that may use it'),
		})
		.refine(
			(v) =>
				v.AdministratorsOnly || v.Public || v.Users.length + v.Teams.length > 0,
			'Say who may use it',
		)
		.refine(
			(v) => !(v.AdministratorsOnly && v.Public),
			'Give AdministratorsOnly or Public, not both',
		)
		.refine(
			(v) =>
				!(v.AdministratorsOnly || v.Public) ||
				!(v.Users?.length || v.Teams?.length),
			'With AdministratorsOnly or Public leave Users and Teams empty: they only count when neither is true',
		),
	'accessControls.delete': z.strictObject({
		controlId: whole.describe(
			'Id of the access control: access.Id of the resource',
		),
	}),
	'stacks.list': z.strictObject({
		environmentId: whole
			.optional()
			.describe('Id of the environment, from environments.list'),
	}),
	'stacks.get': z.strictObject({
		stackId: whole.describe('Id of the stack, from stacks.list'),
	}),
	'stacks.update': z
		.strictObject({
			stackId: whole.describe('Id of the stack, from stacks.list'),
			content: z
				.string()
				.min(1)
				.optional()
				.describe(
					'The whole new file. Values that say <hidden> stay as they are. Left out, the file stays',
				),
			set: z
				.record(variable, setting)
				.optional()
				.describe('Variables to add or change, by name. The others stay'),
			remove: z
				.array(variable)
				.min(1)
				.optional()
				.describe('Names of variables to take out'),
			Prune: z
				.boolean()
				.optional()
				.describe(
					'true also removes containers of services that are no longer in the file. Left out, it stays as it was',
				),
			RepullImageAndRedeploy: z
				.boolean()
				.optional()
				.describe(
					'true downloads the images again and replaces every container, changed or not',
				),
			startStopped: z
				.boolean()
				.optional()
				.describe(
					'true may start a stack that is stopped. Without it such a stack is refused',
				),
		})
		.refine(
			({ stackId: _0, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'stacks.delete': z.strictObject({
		stackId: whole.describe('Id of the stack, from stacks.list'),
	}),
	'stacks.getFile': z.strictObject({
		stackId: whole.describe('Id of the stack, from stacks.list'),
	}),
	'stacks.redeployFromGit': z.strictObject({
		stackId: whole.describe('Id of the stack, from stacks.list'),
		set: z
			.record(variable, setting)
			.optional()
			.describe('Variables to add or change, by name. The others stay'),
		remove: z
			.array(variable)
			.min(1)
			.optional()
			.describe('Names of variables to take out'),
		Prune: z
			.boolean()
			.optional()
			.describe(
				'true also removes containers of services that are no longer in the file. Left out, it stays as it was',
			),
		RepullImageAndRedeploy: z
			.boolean()
			.optional()
			.describe('true downloads the images again'),
		startStopped: z
			.boolean()
			.optional()
			.describe(
				'true may start a stack that is stopped. Without it such a stack is refused',
			),
	}),
	'stacks.start': z.strictObject({
		stackId: whole.describe('Id of the stack, from stacks.list'),
	}),
	'stacks.stop': z.strictObject({
		stackId: whole.describe('Id of the stack, from stacks.list'),
	}),
	'stacks.createOnKubernetes': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		StackName: z
			.string()
			.regex(/^[a-z0-9][a-z0-9_-]*$/, 'Use small letters, digits, - and _')
			.describe('Name of the stack, not used by another one'),
		Namespace: kube.describe(
			'Namespace for resources whose manifest names none',
		),
		StackFileContent: value.min(1).describe('The whole Kubernetes manifest'),
	}),
	'stacks.createFromGit': z
		.strictObject({
			environmentId: whole.describe(
				'Id of the environment, from environments.list',
			),
			Name: z
				.string()
				.regex(/^[a-z0-9][a-z0-9_-]*$/, 'Use small letters, digits, - and _')
				.describe('Name of the stack, not used by another one'),
			RepositoryURL: z
				.url({ protocol: /^https$/ })
				.optional()
				.describe(
					'Address of a public repository. Leave it out for one with a sign-in and give SourceID',
				),
			SourceID: whole
				.optional()
				.describe(
					'A repository Portainer knows already, with its sign-in, from gitSources.list',
				),
			RepositoryReferenceName: z
				.string()
				.startsWith('refs/')
				.optional()
				.describe('Branch or tag. Left out, the main branch'),
			ComposeFile: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Place of the file in the repository, docker-compose.yml if left out',
				),
			variables: z
				.record(variable, line)
				.optional()
				.describe('Values for the variables the file uses, by name'),
		})
		.refine(
			(v) => (v.RepositoryURL === undefined) !== (v.SourceID === undefined),
			'Give RepositoryURL or SourceID, not both',
		),
	'stacks.create': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		Name: z
			.string()
			.regex(/^[a-z0-9][a-z0-9_-]*$/, 'Use small letters, digits, - and _')
			.describe('Name of the stack, not used by another one'),
		StackFileContent: value.min(1).describe('The whole Compose file'),
		variables: z
			.record(variable, line)
			.optional()
			.describe('Values for the variables the file uses, by name'),
	}),
	'stacks.createOnSwarm': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		Name: z
			.string()
			.regex(/^[a-z0-9][a-z0-9_-]*$/, 'Use small letters, digits, - and _')
			.describe('Name of the stack, not used by another one'),
		SwarmID: ref.describe('Id of the swarm: swarm.swarmId of docker.getInfo'),
		StackFileContent: value.min(1).describe('The whole Compose file'),
		variables: z
			.record(variable, setting)
			.optional()
			.describe('Values for the variables the file uses, by name'),
	}),
	'server.getStatus': z.strictObject({}),
	'tags.list': z.strictObject({}),
	'tags.create': z.strictObject({
		Name: z.string().min(1).describe('Name of the tag'),
	}),
	'tags.delete': z.strictObject({
		tagId: whole.describe('Id of the tag, from tags.list'),
	}),
	'teams.addMember': z.strictObject({
		UserID: whole.describe('Id of the user, from users.list'),
		TeamID: whole.describe('Id of the team, from teams.list'),
		Role: z
			.literal([1, 2])
			.describe('1 leads the team and can add members, 2 is a member'),
	}),
	'teams.removeMember': z.strictObject({
		membershipId: whole.describe(
			'Id of the membership, from teams.listMembers',
		),
	}),
	'teams.list': z.strictObject({}),
	'teams.create': z.strictObject({
		Name: z.string().min(1).describe('Name of the team'),
	}),
	'teams.rename': z.strictObject({
		teamId: whole.describe('Id of the team, from teams.list'),
		Name: z.string().min(1).describe('New name'),
	}),
	'teams.delete': z.strictObject({
		teamId: whole.describe('Id of the team, from teams.list'),
	}),
	'teams.listMembers': z.strictObject({
		teamId: whole.describe('Id of the team, from teams.list'),
	}),
	'appTemplates.list': z.strictObject({}),
	'helm.searchCharts': z.strictObject({
		repo: z
			.url({ protocol: /^https$/ })
			.describe('Address of the chart repository'),
		chart: z
			.string()
			.min(1)
			.optional()
			.describe('Only the chart with this name'),
	}),
	'users.list': z.strictObject({}),
	'users.create': z.strictObject({
		Username: z.string().min(1).describe('Name to sign in with'),
		Password: value
			.min(12)
			.describe(
				'First password, at least 12 characters. Give it to the person over a safe channel',
			),
		Role: z
			.literal([1, 2])
			.describe(
				'1 is an administrator, who controls everything; 2 a standard user',
			),
	}),
	'users.setRole': z.strictObject({
		userId: whole.describe('Id of the user, from users.list'),
		Role: z
			.literal([1, 2])
			.describe(
				'1 is an administrator, who controls everything; 2 a standard user',
			),
	}),
	'users.delete': z.strictObject({
		userId: whole.describe('Id of the user, from users.list'),
	}),
	'users.listAccess': z.strictObject({
		userId: whole.describe('Id of the user, from users.list'),
	}),
	'users.getMe': z.strictObject({}),
	'docker.getInfo': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
	}),
	'docker.listEvents': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		since: z.iso.datetime({ offset: true }).describe('Start of the period'),
		until: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('End of the period, at the latest now'),
		type: z
			.enum([
				'container',
				'image',
				'volume',
				'network',
				'service',
				'node',
				'daemon',
			])
			.optional()
			.describe('Only events of this kind'),
	}),
	'containers.list': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		all: z.boolean().optional().describe('true also gives stopped containers'),
		name: z
			.string()
			.min(1)
			.optional()
			.describe('Part of the name of the container'),
		status: z
			.enum(['running', 'exited', 'created', 'paused', 'restarting', 'dead'])
			.optional()
			.describe('Only in this state. It needs all for stopped ones'),
		stack: z
			.string()
			.min(1)
			.optional()
			.describe('Only containers of this stack, by its name'),
	}),
	'containers.get': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		containerId: ref.describe(
			'Id or name of the container, from containers.list',
		),
	}),
	'containers.getLogs': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		containerId: ref.describe(
			'Id or name of the container, from containers.list',
		),
		tail: z
			.number()
			.int()
			.min(1)
			.max(5000)
			.optional()
			.describe('Number of lines from the end, 200 if left out'),
		since: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Only lines from then on'),
		until: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Only lines before then'),
		timestamps: z
			.boolean()
			.optional()
			.describe('true puts the time before each line'),
	}),
	'containers.getUsage': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		containerId: ref.describe(
			'Id or name of the container, from containers.list',
		),
	}),
	'containers.create': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		name: ref.describe('Name of the container, not used by another one'),
		Image: z
			.string()
			.min(1)
			.describe('Image that is on the environment already, with its version'),
		start: z.boolean().describe('true starts it at once'),
		Cmd: z
			.array(z.string())
			.min(1)
			.optional()
			.describe(
				'Command to run instead of the one of the image, one part per entry',
			),
		variables: z
			.record(variable, setting)
			.optional()
			.describe('Environment variables, by name'),
		ports: z
			.array(
				z.strictObject({
					container: z
						.number()
						.int()
						.min(1)
						.max(65535)
						.describe('Port inside the container'),
					host: z
						.number()
						.int()
						.min(1)
						.max(65535)
						.optional()
						.describe('Port on the machine. Left out, Docker picks a free one'),
					hostIp: z
						.union([z.ipv4(), z.ipv6()])
						.optional()
						.describe(
							'Address on the machine to listen on. 127.0.0.1 keeps it to the machine itself; left out, everyone who reaches the machine can use it',
						),
					protocol: z
						.enum(['tcp', 'udp'])
						.optional()
						.describe('Kind of port, tcp if left out'),
				}),
			)
			.min(1)
			.optional()
			.describe('Ports to publish on the machine'),
		volumes: z
			.array(
				z.strictObject({
					volume: ref.describe(
						'Name of the volume. A new name makes a new volume',
					),
					path: z
						.string()
						.startsWith('/')
						.describe('Where it appears inside the container'),
					readOnly: z
						.boolean()
						.optional()
						.describe('true lets the container only read it'),
				}),
			)
			.min(1)
			.optional()
			.describe('Named volumes to use'),
		network: ref
			.refine(
				(name) => !['host', 'container'].includes(name),
				'host is not possible here',
			)
			.optional()
			.describe('Network to join, by name'),
		restart: z
			.enum(['no', 'always', 'unless-stopped', 'on-failure'])
			.optional()
			.describe('When Docker starts it again, no if left out'),
		Memory: z
			.number()
			.int()
			.min(6291456)
			.optional()
			.describe('Most memory in bytes, at least 6 MB'),
		NanoCpus: z
			.number()
			.int()
			.min(1000000)
			.optional()
			.describe('Most processor time: 1000000000 is one processor'),
	}),
	'containers.start': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		containerId: ref.describe(
			'Id or name of the container, from containers.list',
		),
	}),
	'containers.stop': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		containerId: ref.describe(
			'Id or name of the container, from containers.list',
		),
		t: z
			.number()
			.int()
			.min(0)
			.max(50)
			.optional()
			.describe('Seconds to wait before it is ended by force, 10 if left out'),
	}),
	'containers.restart': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		containerId: ref.describe(
			'Id or name of the container, from containers.list',
		),
		t: z
			.number()
			.int()
			.min(0)
			.max(50)
			.optional()
			.describe('Seconds to wait before it is ended by force, 10 if left out'),
	}),
	'containers.kill': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		containerId: ref.describe(
			'Id or name of the container, from containers.list',
		),
	}),
	'containers.pause': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		containerId: ref.describe(
			'Id or name of the container, from containers.list',
		),
	}),
	'containers.unpause': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		containerId: ref.describe(
			'Id or name of the container, from containers.list',
		),
	}),
	'containers.rename': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		containerId: ref.describe(
			'Id or name of the container, from containers.list',
		),
		name: ref.describe('New name'),
	}),
	'containers.setLimits': z
		.strictObject({
			environmentId: whole.describe(
				'Id of the environment, from environments.list',
			),
			containerId: ref.describe(
				'Id or name of the container, from containers.list',
			),
			Memory: z
				.number()
				.int()
				.min(6291456)
				.optional()
				.describe('Most memory in bytes, at least 6 MB'),
			MemorySwap: z
				.number()
				.int()
				.min(-1)
				.optional()
				.describe(
					'Most memory and swap together in bytes. -1 is without limit',
				),
			NanoCpus: z
				.number()
				.int()
				.min(1000000)
				.optional()
				.describe('Most processor time: 1000000000 is one processor'),
			RestartPolicy: z
				.strictObject({
					Name: z
						.enum(['no', 'always', 'unless-stopped', 'on-failure'])
						.describe('When Docker starts it again'),
					MaximumRetryCount: z
						.number()
						.int()
						.min(0)
						.optional()
						.describe('Most tries for on-failure'),
				})
				.optional(),
		})
		.refine(
			({ environmentId: _0, containerId: _1, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'containers.runCommand': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		containerId: ref.describe(
			'Id or name of the container, from containers.list',
		),
		command: z
			.array(z.string())
			.min(1)
			.describe(
				"The command, one part per entry. For pipes and variables use ['sh', '-c', '...']",
			),
		user: z
			.string()
			.min(1)
			.optional()
			.describe('User to run it as. Left out, the one of the image'),
		workingDir: z
			.string()
			.startsWith('/')
			.optional()
			.describe('Folder to run it in'),
	}),
	'containers.delete': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		containerId: ref.describe(
			'Id or name of the container, from containers.list',
		),
		force: z
			.boolean()
			.optional()
			.describe('true ends a running container first'),
		v: z
			.boolean()
			.optional()
			.describe('true also DELETES THE DATA in its volumes without a name'),
	}),
	'containers.deleteStopped': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
	}),
	'images.pull': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		image: z
			.string()
			.regex(
				/^(?!.*\/\/)[a-z0-9][\w./:@-]*[:@][\w.:-]+$/,
				'Name the version too, such as nginx:1.29-alpine',
			)
			.describe('Image with its version'),
		registryId: whole
			.optional()
			.describe('Registry whose sign-in to use, from registries.list'),
	}),
	'images.delete': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		imageId: image.describe('Id of the image, from images.list'),
		force: z
			.boolean()
			.optional()
			.describe(
				'true also deletes an image with several names, or one that a stopped container uses',
			),
	}),
	'images.deleteUnused': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		all: z
			.boolean()
			.describe(
				'true deletes every image no container uses, false only those without a name',
			),
	}),
	'volumes.list': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		unused: z
			.boolean()
			.optional()
			.describe('true gives only volumes no container uses'),
		name: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Part of the name. Docker reads it as a regular expression, so ^data$ gives only data',
			),
	}),
	'volumes.create': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		Name: ref.describe('Name of the volume'),
	}),
	'volumes.delete': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		volume: ref.describe('Name of the volume, from volumes.list'),
	}),
	'volumes.deleteUnused': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		all: z
			.boolean()
			.describe(
				'true deletes named volumes too, false only those without a name. Docker before version 23 refuses both',
			),
	}),
	'networks.list': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
	}),
	'networks.get': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		networkId: ref.describe('Id or name of the network, from networks.list'),
	}),
	'networks.delete': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		networkId: ref.describe('Id or name of the network, from networks.list'),
	}),
	'networks.create': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		Name: ref.describe('Name of the network'),
		Driver: z
			.enum(['bridge', 'overlay'])
			.optional()
			.describe(
				'bridge for one machine, overlay for a swarm. bridge if left out',
			),
		Internal: z
			.boolean()
			.optional()
			.describe('true keeps its containers off the internet'),
		Attachable: z
			.boolean()
			.optional()
			.describe('true lets single containers join an overlay network'),
		subnet: z.cidrv4().optional().describe('Addresses to use'),
	}),
	'networks.connect': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		networkId: ref.describe('Id or name of the network, from networks.list'),
		Container: ref.describe('Id or name of the container'),
	}),
	'networks.disconnect': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		networkId: ref.describe('Id or name of the network, from networks.list'),
		Container: ref.describe('Id or name of the container'),
		Force: z
			.boolean()
			.optional()
			.describe('true also works for a container that is gone'),
	}),
	'networks.deleteUnused': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
	}),
	'services.list': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
	}),
	'services.get': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		serviceId: ref.describe('Id of the service, from services.list'),
	}),
	'services.delete': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		serviceId: ref.describe('Id of the service, from services.list'),
	}),
	'services.getLogs': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		serviceId: ref.describe('Id of the service, from services.list'),
		tail: z
			.number()
			.int()
			.min(1)
			.max(5000)
			.optional()
			.describe('Number of lines from the end, 200 if left out'),
		since: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Only lines from then on'),
		timestamps: z
			.boolean()
			.optional()
			.describe('true puts the time before each line'),
	}),
	'services.scale': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		serviceId: ref.describe('Id of the service, from services.list'),
		Replicas: z
			.number()
			.int()
			.min(0)
			.max(1000)
			.describe('How many copies should run'),
	}),
	'services.listTasks': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
		serviceId: ref.describe('Id or name of the service, from services.list'),
		running: z
			.boolean()
			.optional()
			.describe('true leaves out copies that stopped or failed'),
	}),
	'services.listNodes': z.strictObject({
		environmentId: whole.describe(
			'Id of the environment, from environments.list',
		),
	}),
};

export const portainerEndpointOutputSchemas = {
	'customTemplates.list': z.array(
		z.looseObject({
			Id: count.nullish(),
			Title: text.nullish(),
			Description: text.nullish(),
			Note: text.nullish(),
			Platform: count.nullish(),
			Type: count.nullish(),
			Logo: text.nullish(),
			CreatedByUserId: count.nullish(),
			IsComposeFormat: flag.nullish(),
			variables: z.array(open).nullish(),
			access: z
				.looseObject({
					Id: count.nullish(),
					Type: count.nullish(),
					Public: flag.nullish(),
					AdministratorsOnly: flag.nullish(),
					userIds: z.array(count).nullish(),
					teamIds: z.array(open).nullish(),
				})
				.nullish(),
		}),
	),
	'customTemplates.get': z.looseObject({
		Id: count.nullish(),
		Title: text.nullish(),
		Description: text.nullish(),
		Note: text.nullish(),
		Platform: count.nullish(),
		Type: count.nullish(),
		Logo: text.nullish(),
		CreatedByUserId: count.nullish(),
		IsComposeFormat: flag.nullish(),
		variables: z.array(open).nullish(),
		access: z
			.looseObject({
				Id: count.nullish(),
				Type: count.nullish(),
				Public: flag.nullish(),
				AdministratorsOnly: flag.nullish(),
				userIds: z.array(count).nullish(),
				teamIds: z.array(open).nullish(),
			})
			.nullish(),
	}),
	'customTemplates.update': z.looseObject({
		Id: count,
		Title: text.nullish(),
		Description: text.nullish(),
		Note: text.nullish(),
		Platform: count.nullish(),
		Type: count.nullish(),
		Logo: text.nullish(),
		CreatedByUserId: count.nullish(),
		IsComposeFormat: flag.nullish(),
		variables: z.array(open).nullish(),
		access: z
			.looseObject({
				Id: count.nullish(),
				Type: count.nullish(),
				Public: flag.nullish(),
				AdministratorsOnly: flag.nullish(),
				userIds: z.array(count).nullish(),
				teamIds: z.array(open).nullish(),
			})
			.nullish(),
	}),
	'customTemplates.delete': z.null(),
	'customTemplates.getFile': z.looseObject({ content: text }),
	'customTemplates.create': z.looseObject({
		Id: count,
		Title: text.nullish(),
		Description: text.nullish(),
		Note: text.nullish(),
		Platform: count.nullish(),
		Type: count.nullish(),
		Logo: text.nullish(),
		CreatedByUserId: count.nullish(),
		IsComposeFormat: flag.nullish(),
		variables: z.array(open).nullish(),
		access: z
			.looseObject({
				Id: count.nullish(),
				Type: count.nullish(),
				Public: flag.nullish(),
				AdministratorsOnly: flag.nullish(),
				userIds: z.array(count).nullish(),
				teamIds: z.array(open).nullish(),
			})
			.nullish(),
	}),
	'containers.recreate': z.looseObject({
		Id: text,
		Name: text.nullish(),
		Created: text.nullish(),
		RestartCount: count.nullish(),
		Platform: text.nullish(),
		image: text.nullish(),
		imageId: text.nullish(),
		state: z
			.looseObject({
				Status: text.nullish(),
				Running: flag.nullish(),
				Paused: flag.nullish(),
				Restarting: flag.nullish(),
				OOMKilled: flag.nullish(),
				Dead: flag.nullish(),
				ExitCode: count.nullish(),
				Error: text.nullish(),
				StartedAt: text.nullish(),
				FinishedAt: text.nullish(),
			})
			.nullish(),
		variableNames: z.array(text).nullish(),
		tty: flag.nullish(),
		user: text.nullish(),
		workingDir: text.nullish(),
		limits: z
			.looseObject({
				Memory: count.nullish(),
				MemorySwap: count.nullish(),
				NanoCpus: count.nullish(),
			})
			.nullish(),
		restartPolicy: z
			.looseObject({ Name: text.nullish(), MaximumRetryCount: count.nullish() })
			.nullish(),
		privileged: flag.nullish(),
		networkMode: text.nullish(),
		ports: z
			.array(
				z.looseObject({
					port: text.nullish(),
					published: z
						.array(
							z.looseObject({
								HostIp: text.nullish(),
								HostPort: text.nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		mounts: z
			.array(
				z.looseObject({
					Type: text.nullish(),
					Name: text.nullish(),
					Source: text.nullish(),
					Destination: text.nullish(),
					RW: flag.nullish(),
				}),
			)
			.nullish(),
		networks: z
			.array(
				z.looseObject({
					name: text.nullish(),
					NetworkID: text.nullish(),
					IPAddress: text.nullish(),
				}),
			)
			.nullish(),
		labelNames: z.array(open).nullish(),
		autoRemove: flag.nullish(),
	}),
	'docker.getSummary': z.looseObject({
		containers: z
			.looseObject({
				running: count.nullish(),
				stopped: count.nullish(),
				healthy: count.nullish(),
				unhealthy: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		services: count.nullish(),
		images: z
			.looseObject({ total: count.nullish(), size: count.nullish() })
			.nullish(),
		volumes: count.nullish(),
		networks: count.nullish(),
		stacks: count.nullish(),
	}),
	'images.list': z.array(
		z.looseObject({
			created: count.nullish(),
			nodeName: text.nullish(),
			id: text.nullish(),
			size: count.nullish(),
			tags: z.array(text).nullish(),
			used: flag.nullish(),
		}),
	),
	'environmentGroups.list': z.array(
		z.looseObject({
			Id: count.nullish(),
			Name: text.nullish(),
			Description: text.nullish(),
			userIds: z.array(open).nullish(),
			teamIds: z.array(open).nullish(),
			TagIds: z.array(count).nullish(),
		}),
	),
	'environmentGroups.create': z.looseObject({
		Id: count,
		Name: text.nullish(),
		Description: text.nullish(),
		TagIds: z.array(count).nullish(),
		userIds: z.array(open).nullish(),
		teamIds: z.array(open).nullish(),
	}),
	'environmentGroups.update': z.looseObject({
		Id: count,
		Name: text.nullish(),
		Description: text.nullish(),
		TagIds: z.array(count).nullish(),
		userIds: z.array(open).nullish(),
		teamIds: z.array(open).nullish(),
	}),
	'environmentGroups.delete': z.null(),
	'environmentGroups.addEnvironment': z.null(),
	'environmentGroups.removeEnvironment': z.null(),
	'environments.list': z.array(
		z.looseObject({
			Id: count.nullish(),
			Name: text.nullish(),
			Type: count.nullish(),
			URL: text.nullish(),
			PublicURL: text.nullish(),
			GroupId: count.nullish(),
			Status: count.nullish(),
			ContainerEngine: text.nullish(),
			LastCheckInDate: count.nullish(),
			userIds: z.array(open).nullish(),
			teamIds: z.array(open).nullish(),
			snapshots: z
				.array(
					z.looseObject({
						Time: count.nullish(),
						DockerVersion: text.nullish(),
						Swarm: flag.nullish(),
						TotalCPU: count.nullish(),
						TotalMemory: count.nullish(),
						RunningContainerCount: count.nullish(),
						StoppedContainerCount: count.nullish(),
						HealthyContainerCount: count.nullish(),
						UnhealthyContainerCount: count.nullish(),
						VolumeCount: count.nullish(),
						ImageCount: count.nullish(),
						ServiceCount: count.nullish(),
						StackCount: count.nullish(),
						NodeCount: count.nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'environments.get': z.looseObject({
		Id: count.nullish(),
		Name: text.nullish(),
		Type: count.nullish(),
		URL: text.nullish(),
		PublicURL: text.nullish(),
		GroupId: count.nullish(),
		Status: count.nullish(),
		ContainerEngine: text.nullish(),
		LastCheckInDate: count.nullish(),
		userIds: z.array(count).nullish(),
		teamIds: z.array(count).nullish(),
		snapshots: z
			.array(
				z.looseObject({
					Time: count.nullish(),
					DockerVersion: text.nullish(),
					Swarm: flag.nullish(),
					TotalCPU: count.nullish(),
					TotalMemory: count.nullish(),
					RunningContainerCount: count.nullish(),
					StoppedContainerCount: count.nullish(),
					HealthyContainerCount: count.nullish(),
					UnhealthyContainerCount: count.nullish(),
					VolumeCount: count.nullish(),
					ImageCount: count.nullish(),
					ServiceCount: count.nullish(),
					StackCount: count.nullish(),
					NodeCount: count.nullish(),
				}),
			)
			.nullish(),
		TagIds: z.array(count).nullish(),
	}),
	'environments.update': z.looseObject({
		Id: count,
		Name: text.nullish(),
		Type: count.nullish(),
		URL: text.nullish(),
		PublicURL: text.nullish(),
		GroupId: count.nullish(),
		Status: count.nullish(),
		TagIds: z.array(count).nullish(),
		ContainerEngine: text.nullish(),
		LastCheckInDate: count.nullish(),
		userIds: z.array(open).nullish(),
		teamIds: z.array(open).nullish(),
		snapshots: z
			.array(
				z.looseObject({
					Time: count.nullish(),
					DockerVersion: text.nullish(),
					Swarm: flag.nullish(),
					TotalCPU: count.nullish(),
					TotalMemory: count.nullish(),
					RunningContainerCount: count.nullish(),
					StoppedContainerCount: count.nullish(),
					HealthyContainerCount: count.nullish(),
					UnhealthyContainerCount: count.nullish(),
					VolumeCount: count.nullish(),
					ImageCount: count.nullish(),
					ServiceCount: count.nullish(),
					StackCount: count.nullish(),
					NodeCount: count.nullish(),
				}),
			)
			.nullish(),
	}),
	'environments.setAccess': z.looseObject({
		Id: count,
		Name: text.nullish(),
		Type: count.nullish(),
		URL: text.nullish(),
		PublicURL: text.nullish(),
		GroupId: count.nullish(),
		Status: count.nullish(),
		TagIds: z.array(count).nullish(),
		ContainerEngine: text.nullish(),
		LastCheckInDate: count.nullish(),
		userIds: z.array(count).nullish(),
		teamIds: z.array(count).nullish(),
		snapshots: z
			.array(
				z.looseObject({
					Time: count.nullish(),
					DockerVersion: text.nullish(),
					Swarm: flag.nullish(),
					TotalCPU: count.nullish(),
					TotalMemory: count.nullish(),
					RunningContainerCount: count.nullish(),
					StoppedContainerCount: count.nullish(),
					HealthyContainerCount: count.nullish(),
					UnhealthyContainerCount: count.nullish(),
					VolumeCount: count.nullish(),
					ImageCount: count.nullish(),
					ServiceCount: count.nullish(),
					StackCount: count.nullish(),
					NodeCount: count.nullish(),
				}),
			)
			.nullish(),
	}),
	'environments.delete': z.null(),
	'services.redeploy': z.looseObject({ Warnings: z.array(text).nullable() }),
	'helm.listReleases': z.array(
		z.looseObject({
			name: text.nullish(),
			namespace: text.nullish(),
			revision: text.nullish(),
			updated: text.nullish(),
			status: text.nullish(),
			appVersion: text.nullish(),
			chart: text.nullish(),
		}),
	),
	'helm.install': z.looseObject({
		name: text,
		namespace: text.nullish(),
		version: count.nullish(),
		chart: z
			.looseObject({
				name: text.nullish(),
				version: text.nullish(),
				appVersion: text.nullish(),
			})
			.nullish(),
	}),
	'helm.getRelease': z.looseObject({
		name: text.nullish(),
		namespace: text.nullish(),
		version: count.nullish(),
		first_deployed: text.nullish(),
		last_deployed: text.nullish(),
		status: text.nullish(),
		description: text.nullish(),
		chart: z
			.looseObject({
				name: text.nullish(),
				version: text.nullish(),
				appVersion: text.nullish(),
			})
			.nullish(),
	}),
	'helm.uninstall': z.null(),
	'helm.listRevisions': z.array(
		z.looseObject({
			name: text.nullish(),
			namespace: text.nullish(),
			version: count.nullish(),
			first_deployed: text.nullish(),
			last_deployed: text.nullish(),
			status: text.nullish(),
			chart: z
				.looseObject({
					name: text.nullish(),
					version: text.nullish(),
					appVersion: text.nullish(),
				})
				.nullish(),
		}),
	),
	'helm.rollback': z.looseObject({
		name: text,
		namespace: text.nullish(),
		version: count.nullish(),
		chart: z
			.looseObject({
				name: text.nullish(),
				version: text.nullish(),
				appVersion: text.nullish(),
			})
			.nullish(),
	}),
	'environments.refresh': z.null(),
	'environments.getSummary': z.looseObject({
		total: count.nullish(),
		up: count.nullish(),
		down: count.nullish(),
		outdated: count.nullish(),
		unassigned: count.nullish(),
		byGroup: z
			.array(
				z.looseObject({
					groupID: count.nullish(),
					groupName: text.nullish(),
					count: count.nullish(),
				}),
			)
			.nullish(),
		byPlatformType: z
			.looseObject({
				docker: count.nullish(),
				kubernetes: count.nullish(),
				azure: count.nullish(),
				podman: count.nullish(),
			})
			.nullish(),
		byHealth: z
			.looseObject({
				down: count.nullish(),
				outdated: count.nullish(),
				up: count.nullish(),
				heartbeat: count.nullish(),
			})
			.nullish(),
	}),
	'gitSources.list': z.array(
		z.looseObject({
			id: count.nullish(),
			name: text.nullish(),
			type: text.nullish(),
			status: text.nullish(),
			lastSync: count.nullish(),
			usedBy: count.nullish(),
			url: text.nullish(),
		}),
	),
	'kubernetes.listApplications': z.array(
		z.looseObject({
			Id: text.nullish(),
			Name: text.nullish(),
			Image: text.nullish(),
			Kind: text.nullish(),
			Status: text.nullish(),
			StackName: text.nullish(),
			ApplicationType: text.nullish(),
			DeploymentType: text.nullish(),
			CreationDate: text.nullish(),
			TotalPodsCount: count.nullish(),
			RunningPodsCount: count.nullish(),
			namespace: text.nullish(),
		}),
	),
	'kubernetes.listConfigMaps': z.array(
		z.looseObject({
			Name: text.nullish(),
			Namespace: text.nullish(),
			CreationDate: text.nullish(),
			IsUsed: flag.nullish(),
		}),
	),
	'kubernetes.listCronJobs': z.array(
		z.looseObject({
			Id: text.nullish(),
			Name: text.nullish(),
			Namespace: text.nullish(),
			IsSystem: flag.nullish(),
			Schedule: text.nullish(),
			Timezone: text.nullish(),
			Suspend: flag.nullish(),
			jobs: z.array(open).nullish(),
		}),
	),
	'kubernetes.deleteCronJobs': z.null(),
	'kubernetes.getSummary': z.looseObject({
		namespacesCount: count.nullish(),
		applicationsCount: count.nullish(),
		servicesCount: count.nullish(),
		ingressesCount: count.nullish(),
		configMapsCount: count.nullish(),
		secretsCount: count.nullish(),
		volumesCount: count.nullish(),
	}),
	'kubernetes.listIngresses': z.array(
		z.looseObject({
			Name: text.nullish(),
			Namespace: text.nullish(),
			CreationDate: text.nullish(),
			ClassName: text.nullish(),
			Hosts: z.array(text).nullish(),
			paths: z
				.array(
					z.looseObject({
						Host: text.nullish(),
						Path: text.nullish(),
						PathType: text.nullish(),
						ServiceName: text.nullish(),
						Port: count.nullish(),
						HasService: flag.nullish(),
					}),
				)
				.nullish(),
			tlsHosts: z.array(open).nullish(),
		}),
	),
	'kubernetes.deleteIngresses': z.null(),
	'kubernetes.listJobs': z.array(
		z.looseObject({
			Id: text.nullish(),
			Name: text.nullish(),
			Namespace: text.nullish(),
			IsSystem: flag.nullish(),
			PodName: text.nullish(),
			Status: text.nullish(),
			Completions: count.nullish(),
			BackoffLimit: count.nullish(),
			StartTime: text.nullish(),
			FinishTime: text.nullish(),
			Duration: text.nullish(),
			FailedReason: text.nullish(),
			image: text.nullish(),
		}),
	),
	'kubernetes.deleteJobs': z.null(),
	'kubernetes.getNodeUsage': z.array(
		z.looseObject({
			name: text.nullish(),
			creationTimestamp: text.nullish(),
			timestamp: text.nullish(),
			window: text.nullish(),
			usage: map.nullish(),
		}),
	),
	'kubernetes.listNamespaces': z.array(
		z.looseObject({
			Id: text.nullish(),
			Name: text.nullish(),
			CreationDate: text.nullish(),
			UnhealthyEventCount: count.nullish(),
			NamespaceOwner: text.nullish(),
			IsSystem: flag.nullish(),
			IsDefault: flag.nullish(),
			phase: text.nullish(),
			quota: map.nullish(),
			used: map.nullish(),
		}),
	),
	'kubernetes.createNamespace': z.looseObject({
		metadata: z.looseObject({
			name: text.nullish(),
			creationTimestamp: text.nullish(),
		}),
		status: z.looseObject({ phase: text.nullish() }).nullish(),
	}),
	'kubernetes.deleteNamespaces': z.null(),
	'kubernetes.listDeployments': z.array(
		z.looseObject({
			name: text.nullish(),
			namespace: text.nullish(),
			creationTimestamp: text.nullish(),
			revision: text.nullish(),
			replicas: count.nullish(),
			readyReplicas: count.nullish(),
			updatedReplicas: count.nullish(),
			availableReplicas: count.nullish(),
			containers: z
				.array(
					z.looseObject({
						name: text.nullish(),
						image: text.nullish(),
						resources: open.nullish(),
						variableNames: z.array(text).nullish(),
					}),
				)
				.nullish(),
			conditions: z
				.array(
					z.looseObject({
						type: text.nullish(),
						status: text.nullish(),
						reason: text.nullish(),
						message: text.nullish(),
						lastTransitionTime: text.nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'kubernetes.deleteDeployment': z.null(),
	'kubernetes.rollbackDeployment': z.looseObject({
		name: text,
		namespace: text.nullish(),
		creationTimestamp: text.nullish(),
		revision: text.nullish(),
		replicas: count,
		readyReplicas: count.nullish(),
		updatedReplicas: count.nullish(),
		availableReplicas: count.nullish(),
		containers: z
			.array(
				z.looseObject({
					name: text.nullish(),
					image: text.nullish(),
					resources: open.nullish(),
					variableNames: z.array(text).nullish(),
				}),
			)
			.nullish(),
		conditions: z
			.array(
				z.looseObject({
					type: text.nullish(),
					status: text.nullish(),
					reason: text.nullish(),
					message: text.nullish(),
					lastTransitionTime: text.nullish(),
				}),
			)
			.nullish(),
		unavailableReplicas: count.nullish(),
	}),
	'kubernetes.scaleDeployment': z.looseObject({
		name: text,
		namespace: text.nullish(),
		creationTimestamp: text.nullish(),
		revision: text.nullish(),
		replicas: count,
		readyReplicas: count.nullish(),
		updatedReplicas: count.nullish(),
		availableReplicas: count.nullish(),
		containers: z
			.array(
				z.looseObject({
					name: text.nullish(),
					image: text.nullish(),
					resources: open.nullish(),
					variableNames: z.array(text).nullish(),
				}),
			)
			.nullish(),
		conditions: z
			.array(
				z.looseObject({
					type: text.nullish(),
					status: text.nullish(),
					reason: text.nullish(),
					message: text.nullish(),
					lastTransitionTime: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'kubernetes.listEvents': z.array(
		z.looseObject({
			type: text.nullish(),
			reason: text.nullish(),
			message: text.nullish(),
			namespace: text.nullish(),
			count: count.nullish(),
			firstTimestamp: text.nullish(),
			lastTimestamp: text.nullish(),
			about: z
				.looseObject({
					kind: text.nullish(),
					name: text.nullish(),
					namespace: text.nullish(),
				})
				.nullish(),
		}),
	),
	'kubernetes.listPods': z.array(
		z.looseObject({
			name: text.nullish(),
			namespace: text.nullish(),
			creationTimestamp: text.nullish(),
			phase: text.nullish(),
			startTime: text.nullish(),
			node: text.nullish(),
			owner: z
				.array(z.looseObject({ kind: text.nullish(), name: text.nullish() }))
				.nullish(),
			containers: z
				.array(
					z.looseObject({
						name: text.nullish(),
						image: text.nullish(),
						ready: flag.nullish(),
						restartCount: count.nullish(),
						state: z
							.looseObject({
								waiting: z.looseObject({ reason: text.nullish() }).nullish(),
								running: z.looseObject({ startedAt: text.nullish() }).nullish(),
							})
							.nullish(),
						lastState: map.nullish(),
					}),
				)
				.nullish(),
			podIP: text.nullish(),
		}),
	),
	'kubernetes.deletePod': z.null(),
	'kubernetes.getPodLogs': open,
	'kubernetes.listNodes': z.array(
		z.looseObject({
			name: text.nullish(),
			creationTimestamp: text.nullish(),
			roles: z.array(text).nullish(),
			unschedulable: flag.nullish(),
			capacity: z
				.looseObject({
					cpu: text.nullish(),
					memory: text.nullish(),
					pods: text.nullish(),
				})
				.nullish(),
			kubeletVersion: text.nullish(),
			osImage: text.nullish(),
			architecture: text.nullish(),
			containerRuntimeVersion: text.nullish(),
			conditions: z
				.array(
					z.looseObject({
						type: text.nullish(),
						status: text.nullish(),
						reason: text.nullish(),
						message: text.nullish(),
						lastTransitionTime: text.nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'kubernetes.listVolumeClaims': z.array(
		z.looseObject({
			id: text.nullish(),
			name: text.nullish(),
			namespace: text.nullish(),
			creationDate: text.nullish(),
			phase: text.nullish(),
			storageRequest: text.nullish(),
			accessModes: z.array(text).nullish(),
			storageClass: text.nullish(),
			volumeName: text.nullish(),
			volumeMode: text.nullish(),
			allowVolumeExpansion: flag.nullish(),
		}),
	),
	'kubernetes.deleteVolumeClaims': z.null(),
	'kubernetes.listSecrets': z.array(
		z.looseObject({
			Name: text.nullish(),
			Namespace: text.nullish(),
			CreationDate: text.nullish(),
			IsUsed: flag.nullish(),
			SecretType: text.nullish(),
		}),
	),
	'kubernetes.listServices': z.array(
		z.looseObject({
			Name: text.nullish(),
			Namespace: text.nullish(),
			CreationDate: text.nullish(),
			Type: text.nullish(),
			ClusterIPs: z.array(text).nullish(),
			ports: z
				.array(
					z.looseObject({
						Name: text.nullish(),
						Port: count.nullish(),
						TargetPort: text.nullish(),
						NodePort: count.nullish(),
						Protocol: text.nullish(),
					}),
				)
				.nullish(),
			Selector: map.nullish(),
		}),
	),
	'kubernetes.deleteServices': z.null(),
	'kubernetes.getVersion': z.looseObject({
		major: text.nullish(),
		minor: text.nullish(),
		emulationMajor: text.nullish(),
		emulationMinor: text.nullish(),
		minCompatibilityMajor: text.nullish(),
		minCompatibilityMinor: text.nullish(),
		gitVersion: text.nullish(),
		gitCommit: text.nullish(),
		gitTreeState: text.nullish(),
		buildDate: text.nullish(),
		goVersion: text.nullish(),
		compiler: text.nullish(),
		platform: text.nullish(),
		supportsPodRestart: flag.nullish(),
	}),
	'registries.list': z.array(
		z.looseObject({
			Id: count.nullish(),
			Type: count.nullish(),
			Name: text.nullish(),
			URL: text.nullish(),
			BaseURL: text.nullish(),
			Authentication: flag.nullish(),
			Username: text.nullish(),
		}),
	),
	'registries.create': z.looseObject({
		Id: count,
		Type: count.nullish(),
		Name: text.nullish(),
		URL: text.nullish(),
		BaseURL: text.nullish(),
		Authentication: flag.nullish(),
		Username: text.nullish(),
	}),
	'registries.update': z.looseObject({
		Id: count,
		Type: count.nullish(),
		Name: text.nullish(),
		URL: text.nullish(),
		BaseURL: text.nullish(),
		Authentication: flag.nullish(),
		Username: text.nullish(),
	}),
	'registries.delete': z.null(),
	'accessControls.create': z.looseObject({
		Id: count,
		Type: count.nullish(),
		Public: flag.nullish(),
		AdministratorsOnly: flag.nullish(),
		userIds: z.array(count).nullish(),
		teamIds: z.array(open).nullish(),
	}),
	'accessControls.update': z.looseObject({
		Id: count,
		Type: count.nullish(),
		Public: flag.nullish(),
		AdministratorsOnly: flag.nullish(),
		userIds: z.array(open).nullish(),
		teamIds: z.array(count).nullish(),
	}),
	'accessControls.delete': z.null(),
	'stacks.list': z.array(
		z.looseObject({
			Id: count.nullish(),
			Name: text.nullish(),
			Type: count.nullish(),
			EndpointId: count.nullish(),
			SwarmId: text.nullish(),
			Namespace: text.nullish(),
			Status: count.nullish(),
			EntryPoint: text.nullish(),
			CreationDate: count.nullish(),
			CreatedBy: text.nullish(),
			UpdateDate: count.nullish(),
			UpdatedBy: text.nullish(),
			FromAppTemplate: flag.nullish(),
			variableNames: z.array(text).nullish(),
			deployment: z
				.array(
					z.looseObject({ Status: count.nullish(), Time: count.nullish() }),
				)
				.nullish(),
			access: z
				.looseObject({
					Id: count.nullish(),
					Type: count.nullish(),
					Public: flag.nullish(),
					AdministratorsOnly: flag.nullish(),
					userIds: z.array(open).nullish(),
					teamIds: z.array(open).nullish(),
				})
				.nullish(),
		}),
	),
	'stacks.get': z.looseObject({
		Id: count.nullish(),
		Name: text.nullish(),
		Type: count.nullish(),
		EndpointId: count.nullish(),
		SwarmId: text.nullish(),
		Namespace: text.nullish(),
		Status: count.nullish(),
		EntryPoint: text.nullish(),
		CreationDate: count.nullish(),
		CreatedBy: text.nullish(),
		UpdateDate: count.nullish(),
		UpdatedBy: text.nullish(),
		FromAppTemplate: flag.nullish(),
		variableNames: z.array(text).nullish(),
		deployment: z
			.array(z.looseObject({ Status: count.nullish(), Time: count.nullish() }))
			.nullish(),
		git: z
			.looseObject({
				url: text.nullish(),
				ReferenceName: text.nullish(),
				ConfigFilePath: text.nullish(),
				ConfigHash: text.nullish(),
			})
			.nullish(),
		access: z
			.looseObject({
				Id: count.nullish(),
				Type: count.nullish(),
				Public: flag.nullish(),
				AdministratorsOnly: flag.nullish(),
				userIds: z.array(open).nullish(),
				teamIds: z.array(open).nullish(),
			})
			.nullish(),
	}),
	'stacks.update': z.looseObject({
		Id: count,
		Name: text.nullish(),
		Type: count.nullish(),
		EndpointId: count.nullish(),
		SwarmId: text.nullish(),
		Namespace: text.nullish(),
		Status: count.nullish(),
		EntryPoint: text.nullish(),
		CreationDate: count.nullish(),
		CreatedBy: text.nullish(),
		UpdateDate: count.nullish(),
		UpdatedBy: text.nullish(),
		FromAppTemplate: flag.nullish(),
		variableNames: z.array(text).nullish(),
		deployment: z
			.array(z.looseObject({ Status: count.nullish(), Time: count.nullish() }))
			.nullish(),
	}),
	'stacks.delete': z.null(),
	'stacks.getFile': z.looseObject({ content: text }),
	'stacks.redeployFromGit': z.looseObject({
		Id: count,
		Name: text.nullish(),
		Type: count.nullish(),
		EndpointId: count.nullish(),
		SwarmId: text.nullish(),
		Namespace: text.nullish(),
		Status: count.nullish(),
		EntryPoint: text.nullish(),
		CreationDate: count.nullish(),
		CreatedBy: text.nullish(),
		UpdateDate: count.nullish(),
		UpdatedBy: text.nullish(),
		FromAppTemplate: flag.nullish(),
		variableNames: z.array(text).nullish(),
		deployment: z
			.array(z.looseObject({ Status: count.nullish(), Time: count.nullish() }))
			.nullish(),
		git: z
			.looseObject({
				url: text.nullish(),
				ReferenceName: text.nullish(),
				ConfigFilePath: text.nullish(),
				ConfigHash: text.nullish(),
			})
			.nullish(),
	}),
	'stacks.start': z.looseObject({
		Id: count,
		Name: text.nullish(),
		Type: count.nullish(),
		EndpointId: count.nullish(),
		SwarmId: text.nullish(),
		Namespace: text.nullish(),
		Status: count.nullish(),
		EntryPoint: text.nullish(),
		CreationDate: count.nullish(),
		CreatedBy: text.nullish(),
		UpdateDate: count.nullish(),
		UpdatedBy: text.nullish(),
		FromAppTemplate: flag.nullish(),
		variableNames: z.array(text).nullish(),
		deployment: z
			.array(z.looseObject({ Status: count.nullish(), Time: count.nullish() }))
			.nullish(),
		git: z
			.looseObject({
				url: text.nullish(),
				ReferenceName: text.nullish(),
				ConfigFilePath: text.nullish(),
				ConfigHash: text.nullish(),
			})
			.nullish(),
		access: z
			.looseObject({
				Id: count.nullish(),
				Type: count.nullish(),
				Public: flag.nullish(),
				AdministratorsOnly: flag.nullish(),
				userIds: z.array(open).nullish(),
				teamIds: z.array(open).nullish(),
			})
			.nullish(),
	}),
	'stacks.stop': z.looseObject({
		Id: count,
		Name: text.nullish(),
		Type: count.nullish(),
		EndpointId: count.nullish(),
		SwarmId: text.nullish(),
		Namespace: text.nullish(),
		Status: count.nullish(),
		EntryPoint: text.nullish(),
		CreationDate: count.nullish(),
		CreatedBy: text.nullish(),
		UpdateDate: count.nullish(),
		UpdatedBy: text.nullish(),
		FromAppTemplate: flag.nullish(),
		variableNames: z.array(text).nullish(),
		deployment: z
			.array(z.looseObject({ Status: count.nullish(), Time: count.nullish() }))
			.nullish(),
		git: z
			.looseObject({
				url: text.nullish(),
				ReferenceName: text.nullish(),
				ConfigFilePath: text.nullish(),
				ConfigHash: text.nullish(),
			})
			.nullish(),
		access: z
			.looseObject({
				Id: count.nullish(),
				Type: count.nullish(),
				Public: flag.nullish(),
				AdministratorsOnly: flag.nullish(),
				userIds: z.array(open).nullish(),
				teamIds: z.array(open).nullish(),
			})
			.nullish(),
	}),
	'stacks.createOnKubernetes': z.looseObject({ output: text }),
	'stacks.createFromGit': z.looseObject({
		Id: count,
		Name: text.nullish(),
		Type: count.nullish(),
		EndpointId: count.nullish(),
		SwarmId: text.nullish(),
		Namespace: text.nullish(),
		Status: count.nullish(),
		EntryPoint: text.nullish(),
		CreationDate: count.nullish(),
		CreatedBy: text.nullish(),
		UpdateDate: count.nullish(),
		UpdatedBy: text.nullish(),
		FromAppTemplate: flag.nullish(),
		variableNames: z.array(text).nullish(),
		deployment: z
			.array(z.looseObject({ Status: count.nullish(), Time: count.nullish() }))
			.nullish(),
		git: z
			.looseObject({
				url: text.nullish(),
				ReferenceName: text.nullish(),
				ConfigFilePath: text.nullish(),
				ConfigHash: text.nullish(),
			})
			.nullish(),
		access: z
			.looseObject({
				Id: count.nullish(),
				Type: count.nullish(),
				Public: flag.nullish(),
				AdministratorsOnly: flag.nullish(),
				userIds: z.array(open).nullish(),
				teamIds: z.array(open).nullish(),
			})
			.nullish(),
	}),
	'stacks.create': z.looseObject({
		Id: count,
		Name: text.nullish(),
		Type: count.nullish(),
		EndpointId: count.nullish(),
		SwarmId: text.nullish(),
		Namespace: text.nullish(),
		Status: count.nullish(),
		EntryPoint: text.nullish(),
		CreationDate: count.nullish(),
		CreatedBy: text.nullish(),
		UpdateDate: count.nullish(),
		UpdatedBy: text.nullish(),
		FromAppTemplate: flag.nullish(),
		variableNames: z.array(text).nullish(),
		deployment: z
			.array(z.looseObject({ Status: count.nullish(), Time: count.nullish() }))
			.nullish(),
		access: z
			.looseObject({
				Id: count.nullish(),
				Type: count.nullish(),
				Public: flag.nullish(),
				AdministratorsOnly: flag.nullish(),
				userIds: z.array(open).nullish(),
				teamIds: z.array(open).nullish(),
			})
			.nullish(),
	}),
	'stacks.createOnSwarm': z.looseObject({
		Id: count,
		Name: text.nullish(),
		Type: count.nullish(),
		EndpointId: count.nullish(),
		SwarmId: text.nullish(),
		Namespace: text.nullish(),
		Status: count.nullish(),
		EntryPoint: text.nullish(),
		CreationDate: count.nullish(),
		CreatedBy: text.nullish(),
		UpdateDate: count.nullish(),
		UpdatedBy: text.nullish(),
		FromAppTemplate: flag.nullish(),
		variableNames: z.array(open).nullish(),
		deployment: z
			.array(z.looseObject({ Status: count.nullish(), Time: count.nullish() }))
			.nullish(),
		access: z
			.looseObject({
				Id: count.nullish(),
				Type: count.nullish(),
				Public: flag.nullish(),
				AdministratorsOnly: flag.nullish(),
				userIds: z.array(open).nullish(),
				teamIds: z.array(open).nullish(),
			})
			.nullish(),
	}),
	'server.getStatus': z.looseObject({
		Version: text.nullish(),
		InstanceID: text.nullish(),
	}),
	'tags.list': z.array(
		z.looseObject({
			ID: count.nullish(),
			Name: text.nullish(),
			Endpoints: map.nullish(),
			EndpointGroups: map.nullish(),
		}),
	),
	'tags.create': z.looseObject({
		ID: count,
		Name: text.nullish(),
		Endpoints: map.nullish(),
		EndpointGroups: map.nullish(),
	}),
	'tags.delete': z.null(),
	'teams.addMember': z.looseObject({
		Id: count,
		UserID: count.nullish(),
		TeamID: count.nullish(),
		Role: count.nullish(),
	}),
	'teams.removeMember': z.null(),
	'teams.list': z.array(
		z.looseObject({
			Id: count.nullish(),
			Name: text.nullish(),
			DenyPortainerAccess: flag.nullish(),
		}),
	),
	'teams.create': z.looseObject({
		Id: count,
		Name: text.nullish(),
		DenyPortainerAccess: flag.nullish(),
	}),
	'teams.rename': z.looseObject({ Id: count, Name: text.nullish() }),
	'teams.delete': z.null(),
	'teams.listMembers': z.array(
		z.looseObject({
			Id: count.nullish(),
			UserID: count.nullish(),
			TeamID: count.nullish(),
			Role: count.nullish(),
		}),
	),
	'appTemplates.list': z.array(
		z.looseObject({
			id: count.nullish(),
			title: text.nullish(),
			type: count.nullish(),
			description: text.nullish(),
			categories: z.array(text).nullish(),
			platform: text.nullish(),
			image: text.nullish(),
			repository: z
				.looseObject({ url: text.nullish(), stackfile: text.nullish() })
				.nullish(),
			variables: z
				.array(
					z.looseObject({
						name: text.nullish(),
						label: text.nullish(),
						description: text.nullish(),
					}),
				)
				.nullish(),
			ports: z.array(text).nullish(),
			name: text.nullish(),
		}),
	),
	'helm.searchCharts': z.looseObject({
		charts: z.array(
			z.looseObject({
				name: text.nullish(),
				versionCount: count.nullish(),
				versions: z
					.array(
						z.looseObject({
							version: text.nullish(),
							appVersion: text.nullish(),
							description: text.nullish(),
							deprecated: flag.nullish(),
							created: text.nullish(),
						}),
					)
					.nullish(),
			}),
		),
	}),
	'users.list': z.array(
		z.looseObject({
			Id: count.nullish(),
			Username: text.nullish(),
			Role: count.nullish(),
		}),
	),
	'users.create': z.looseObject({
		Id: count,
		Username: text.nullish(),
		Role: count.nullish(),
	}),
	'users.setRole': z.looseObject({
		Id: count,
		Username: text.nullish(),
		Role: count,
	}),
	'users.delete': z.null(),
	'users.listAccess': z.array(open),
	'users.getMe': z.looseObject({
		Id: count.nullish(),
		Username: text.nullish(),
		Role: count.nullish(),
	}),
	'docker.getInfo': z.looseObject({
		ID: text.nullish(),
		Name: text.nullish(),
		ServerVersion: text.nullish(),
		OperatingSystem: text.nullish(),
		OSType: text.nullish(),
		Architecture: text.nullish(),
		KernelVersion: text.nullish(),
		NCPU: count.nullish(),
		MemTotal: count.nullish(),
		Driver: text.nullish(),
		Containers: count.nullish(),
		ContainersRunning: count.nullish(),
		ContainersPaused: count.nullish(),
		ContainersStopped: count.nullish(),
		Images: count.nullish(),
		SystemTime: text.nullish(),
		Warnings: z.array(text).nullish(),
		swarm: z
			.looseObject({
				LocalNodeState: text.nullish(),
				NodeID: text.nullish(),
				ControlAvailable: flag.nullish(),
				Nodes: count.nullish(),
				Managers: count.nullish(),
				swarmId: text.nullish(),
			})
			.nullish(),
	}),
	'docker.listEvents': open,
	'containers.list': z.array(
		z.looseObject({
			Id: text.nullish(),
			Names: z.array(text).nullish(),
			Image: text.nullish(),
			ImageID: text.nullish(),
			Created: count.nullish(),
			State: text.nullish(),
			Status: text.nullish(),
			ports: z
				.array(
					z.looseObject({
						IP: text.nullish(),
						PrivatePort: count.nullish(),
						PublicPort: count.nullish(),
						Type: text.nullish(),
					}),
				)
				.nullish(),
			mounts: z
				.array(
					z.looseObject({
						Type: text.nullish(),
						Name: text.nullish(),
						Source: text.nullish(),
						Destination: text.nullish(),
						RW: flag.nullish(),
					}),
				)
				.nullish(),
			networks: z.array(text).nullish(),
			labelNames: z.array(text).nullish(),
			access: z
				.looseObject({
					Id: count.nullish(),
					Type: count.nullish(),
					Public: flag.nullish(),
					AdministratorsOnly: flag.nullish(),
					userIds: z.array(count).nullish(),
					teamIds: z.array(open).nullish(),
				})
				.nullish(),
		}),
	),
	'containers.get': z.looseObject({
		Id: text.nullish(),
		Name: text.nullish(),
		Created: text.nullish(),
		RestartCount: count.nullish(),
		Platform: text.nullish(),
		image: text.nullish(),
		imageId: text.nullish(),
		state: z
			.looseObject({
				Status: text.nullish(),
				Running: flag.nullish(),
				Paused: flag.nullish(),
				Restarting: flag.nullish(),
				OOMKilled: flag.nullish(),
				Dead: flag.nullish(),
				ExitCode: count.nullish(),
				Error: text.nullish(),
				StartedAt: text.nullish(),
				FinishedAt: text.nullish(),
			})
			.nullish(),
		variableNames: z.array(text).nullish(),
		tty: flag.nullish(),
		user: text.nullish(),
		workingDir: text.nullish(),
		limits: z
			.looseObject({
				Memory: count.nullish(),
				MemorySwap: count.nullish(),
				NanoCpus: count.nullish(),
			})
			.nullish(),
		restartPolicy: z
			.looseObject({ Name: text.nullish(), MaximumRetryCount: count.nullish() })
			.nullish(),
		privileged: flag.nullish(),
		networkMode: text.nullish(),
		ports: z
			.array(
				z.looseObject({
					port: text.nullish(),
					published: z
						.array(
							z.looseObject({
								HostIp: text.nullish(),
								HostPort: text.nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		mounts: z
			.array(
				z.looseObject({
					Type: text.nullish(),
					Name: text.nullish(),
					Source: text.nullish(),
					Destination: text.nullish(),
					RW: flag.nullish(),
				}),
			)
			.nullish(),
		networks: z
			.array(
				z.looseObject({
					name: text.nullish(),
					NetworkID: text.nullish(),
					IPAddress: text.nullish(),
				}),
			)
			.nullish(),
		labelNames: z.array(open).nullish(),
		access: z
			.looseObject({
				Id: count.nullish(),
				Type: count.nullish(),
				Public: flag.nullish(),
				AdministratorsOnly: flag.nullish(),
				userIds: z.array(count).nullish(),
				teamIds: z.array(open).nullish(),
			})
			.nullish(),
		autoRemove: flag.nullish(),
	}),
	'containers.getLogs': open,
	'containers.getUsage': z.looseObject({
		read: text.nullish(),
		name: text.nullish(),
		cpuPercent: count.nullish(),
		memoryBytes: count.nullish(),
		memoryLimitBytes: count.nullish(),
		networkReceivedBytes: count.nullish(),
		networkSentBytes: count.nullish(),
		diskReadBytes: count.nullish(),
		diskWrittenBytes: count.nullish(),
		processes: count.nullish(),
	}),
	'containers.create': z.looseObject({
		Id: text,
		Warnings: z.array(open).nullish(),
		started: flag,
	}),
	'containers.start': z.looseObject({ changed: flag }),
	'containers.stop': z.looseObject({ changed: flag }),
	'containers.restart': z.null(),
	'containers.kill': z.null(),
	'containers.pause': z.null(),
	'containers.unpause': z.null(),
	'containers.rename': z.null(),
	'containers.setLimits': z.looseObject({ Warnings: z.array(text).nullable() }),
	'containers.runCommand': z.looseObject({
		stdout: text,
		stderr: text,
		exitCode: count.nullish(),
		running: flag,
	}),
	'containers.delete': z.null(),
	'containers.deleteStopped': z.looseObject({
		ContainersDeleted: z.array(text),
		SpaceReclaimed: count.nullish(),
	}),
	'images.pull': z.looseObject({ status: text, updated: flag }),
	'images.delete': z.array(
		z.looseObject({ Untagged: text.nullish(), Deleted: text.nullish() }),
	),
	'images.deleteUnused': z.looseObject({
		ImagesDeleted: z.array(
			z.looseObject({ Untagged: text.nullish(), Deleted: text.nullish() }),
		),
		SpaceReclaimed: count.nullish(),
	}),
	'volumes.list': z.array(
		z.looseObject({
			Name: text.nullish(),
			Driver: text.nullish(),
			Mountpoint: text.nullish(),
			CreatedAt: text.nullish(),
			Scope: text.nullish(),
			optionNames: z.array(open).nullish(),
			labelNames: z.array(text).nullish(),
			ResourceID: text.nullish(),
			access: z
				.looseObject({
					Id: count.nullish(),
					Type: count.nullish(),
					Public: flag.nullish(),
					AdministratorsOnly: flag.nullish(),
					userIds: z.array(count).nullish(),
					teamIds: z.array(open).nullish(),
				})
				.nullish(),
			stack: text.nullish(),
		}),
	),
	'volumes.create': z.looseObject({
		Name: text,
		Driver: text.nullish(),
		Mountpoint: text.nullish(),
		CreatedAt: text.nullish(),
		Scope: text.nullish(),
		optionNames: z.array(open).nullish(),
		labelNames: z.array(open).nullish(),
		access: z
			.looseObject({
				Id: count.nullish(),
				Type: count.nullish(),
				Public: flag.nullish(),
				AdministratorsOnly: flag.nullish(),
				userIds: z.array(count).nullish(),
				teamIds: z.array(open).nullish(),
			})
			.nullish(),
		ResourceID: text.nullish(),
	}),
	'volumes.delete': z.null(),
	'volumes.deleteUnused': z.looseObject({
		VolumesDeleted: z.array(text),
		SpaceReclaimed: count.nullish(),
	}),
	'networks.list': z.array(
		z.looseObject({
			Id: text.nullish(),
			Name: text.nullish(),
			Driver: text.nullish(),
			Scope: text.nullish(),
			Created: text.nullish(),
			Internal: flag.nullish(),
			Attachable: flag.nullish(),
			Ingress: flag.nullish(),
			EnableIPv6: flag.nullish(),
			subnets: z
				.array(
					z.looseObject({ Subnet: text.nullish(), Gateway: text.nullish() }),
				)
				.nullish(),
			labelNames: z.array(open).nullish(),
			access: z
				.looseObject({
					Id: count.nullish(),
					Type: count.nullish(),
					Public: flag.nullish(),
					AdministratorsOnly: flag.nullish(),
					userIds: z.array(count).nullish(),
					teamIds: z.array(open).nullish(),
				})
				.nullish(),
			containers: z.array(open).nullish(),
		}),
	),
	'networks.get': z.looseObject({
		Id: text.nullish(),
		Name: text.nullish(),
		Driver: text.nullish(),
		Scope: text.nullish(),
		Created: text.nullish(),
		Internal: flag.nullish(),
		Attachable: flag.nullish(),
		Ingress: flag.nullish(),
		EnableIPv6: flag.nullish(),
		subnets: z
			.array(z.looseObject({ Subnet: text.nullish(), Gateway: text.nullish() }))
			.nullish(),
		containers: z
			.array(
				z.looseObject({
					id: text.nullish(),
					Name: text.nullish(),
					IPv4Address: text.nullish(),
					IPv6Address: text.nullish(),
				}),
			)
			.nullish(),
		labelNames: z.array(open).nullish(),
		access: z
			.looseObject({
				Id: count.nullish(),
				Type: count.nullish(),
				Public: flag.nullish(),
				AdministratorsOnly: flag.nullish(),
				userIds: z.array(count).nullish(),
				teamIds: z.array(open).nullish(),
			})
			.nullish(),
	}),
	'networks.delete': z.null(),
	'networks.create': z.looseObject({
		Id: text,
		Portainer: z
			.looseObject({
				ResourceControl: z
					.looseObject({
						Id: count.nullish(),
						ResourceId: text.nullish(),
						SubResourceIds: z.array(open).nullish(),
						Type: count.nullish(),
						UserAccesses: z
							.array(
								z.looseObject({
									UserId: count.nullish(),
									AccessLevel: count.nullish(),
								}),
							)
							.nullish(),
						TeamAccesses: z.array(open).nullish(),
						Public: flag.nullish(),
						AdministratorsOnly: flag.nullish(),
						System: flag.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		Warning: text.nullish(),
	}),
	'networks.connect': z.null(),
	'networks.disconnect': z.null(),
	'networks.deleteUnused': z.looseObject({ NetworksDeleted: z.array(text) }),
	'services.list': z.array(
		z.looseObject({
			ID: text.nullish(),
			CreatedAt: text.nullish(),
			UpdatedAt: text.nullish(),
			Name: text.nullish(),
			image: text.nullish(),
			mode: text.nullish(),
			Replicas: count.nullish(),
			variableNames: z.array(text).nullish(),
			mounts: z.array(open).nullish(),
			secretNames: z.array(open).nullish(),
			ports: z.array(open).nullish(),
			restartPolicy: map.nullish(),
			stack: text.nullish(),
			labelNames: z.array(text).nullish(),
			access: z
				.looseObject({
					Id: count.nullish(),
					Type: count.nullish(),
					Public: flag.nullish(),
					AdministratorsOnly: flag.nullish(),
					userIds: z.array(open).nullish(),
					teamIds: z.array(open).nullish(),
				})
				.nullish(),
		}),
	),
	'services.get': z.looseObject({
		ID: text.nullish(),
		CreatedAt: text.nullish(),
		UpdatedAt: text.nullish(),
		Name: text.nullish(),
		image: text.nullish(),
		mode: text.nullish(),
		Replicas: count.nullish(),
		variableNames: z.array(text).nullish(),
		mounts: z.array(open).nullish(),
		secretNames: z.array(open).nullish(),
		ports: z.array(open).nullish(),
		restartPolicy: map.nullish(),
		stack: text.nullish(),
		labelNames: z.array(text).nullish(),
		access: z
			.looseObject({
				Id: count.nullish(),
				Type: count.nullish(),
				Public: flag.nullish(),
				AdministratorsOnly: flag.nullish(),
				userIds: z.array(open).nullish(),
				teamIds: z.array(open).nullish(),
			})
			.nullish(),
	}),
	'services.delete': z.null(),
	'services.getLogs': open,
	'services.scale': z.null(),
	'services.listTasks': z.array(
		z.looseObject({
			ID: text.nullish(),
			ServiceID: text.nullish(),
			NodeID: text.nullish(),
			Slot: count.nullish(),
			CreatedAt: text.nullish(),
			UpdatedAt: text.nullish(),
			DesiredState: text.nullish(),
			State: text.nullish(),
			Message: text.nullish(),
			Timestamp: text.nullish(),
			image: text.nullish(),
			containerId: text.nullish(),
		}),
	),
	'services.listNodes': z.array(
		z.looseObject({
			ID: text.nullish(),
			Role: text.nullish(),
			Availability: text.nullish(),
			state: text.nullish(),
			address: text.nullish(),
			hostname: text.nullish(),
			engine: text.nullish(),
			NanoCPUs: count.nullish(),
			MemoryBytes: count.nullish(),
			leader: flag.nullish(),
		}),
	),
};
