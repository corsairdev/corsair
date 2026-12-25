import type { Route } from '../transport';

// https://docs.portainer.io/api/docs
export const routes = {
	'customTemplates.list': {
		method: 'GET',
		path: '/custom_templates',
		riskLevel: 'read',
		description:
			'Lists the templates that people of this Portainer made for stacks.',
	},
	'customTemplates.get': {
		method: 'GET',
		path: '/custom_templates/{templateId}',
		riskLevel: 'read',
		description:
			'Gives one template with its variables. Default values are not shown, because they can hold passwords.',
	},
	'customTemplates.update': {
		method: 'PUT',
		path: '/custom_templates/{templateId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes a template. Only what you give is changed, and values shown as <hidden> stay as they are. If someone else changes it at the same moment, that change can be undone. Stacks made from it stay as they are. A template from Git is refused.',
	},
	'customTemplates.delete': {
		method: 'DELETE',
		path: '/custom_templates/{templateId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a template. Stacks made from it stay.',
	},
	'customTemplates.getFile': {
		method: 'GET',
		path: '/custom_templates/{templateId}/file',
		riskLevel: 'read',
		description:
			'Gives the file of a template. Values of environment variables, build arguments, secrets and ConfigMaps, and passwords inside addresses, are replaced by <hidden>.',
	},
	'customTemplates.create': {
		method: 'POST',
		path: '/custom_templates/create/string',
		body: 'json',
		riskLevel: 'write',
		description:
			'Creates a template for stacks from a Compose or Kubernetes file. Nothing is deployed.',
	},
	'containers.recreate': {
		method: 'POST',
		path: '/docker/{environmentId}/containers/{containerId}/recreate',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Replaces a container with a new one that has the same settings, for example after a new version of its image was pulled, and starts it, also if it was stopped. Files it wrote outside its volumes are lost, and its id changes. Data in a volume without a name stays behind in the old volume, and the new container starts with an EMPTY one, so that needs acceptEmptyVolumes; volumes.deleteUnused then deletes the old volume for good. One started with --rm is refused, because Docker would delete it with its data before the new one is made, and so is the container Portainer itself runs in.',
	},
	'docker.getSummary': {
		method: 'GET',
		path: '/docker/{environmentId}/dashboard',
		riskLevel: 'read',
		description:
			'Counts the containers, images, volumes, networks, services and stacks of a Docker environment.',
	},
	'images.list': {
		method: 'GET',
		path: '/docker/{environmentId}/images',
		query: ['withUsage'],
		riskLevel: 'read',
		description:
			'Lists the images on a Docker environment with their size and whether a container uses them.',
	},
	'environmentGroups.list': {
		method: 'GET',
		path: '/endpoint_groups',
		riskLevel: 'read',
		description:
			'Lists the groups of environments with their tags and the people and teams that may use them.',
	},
	'environmentGroups.create': {
		method: 'POST',
		path: '/endpoint_groups',
		body: 'json',
		riskLevel: 'write',
		description: 'Creates an empty group of environments.',
	},
	'environmentGroups.update': {
		method: 'PUT',
		path: '/endpoint_groups/{groupId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the name, description or tags of a group. The tags replace the ones it has, and they decide which edge stacks run on its environments. Only what you give is changed.',
	},
	'environmentGroups.delete': {
		method: 'DELETE',
		path: '/endpoint_groups/{groupId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a group. Its environments move to the group Unassigned, and access that came from the group ends. The tags of the group no longer count for them, which can stop edge stacks there.',
	},
	'environmentGroups.addEnvironment': {
		method: 'PUT',
		path: '/endpoint_groups/{groupId}/endpoints/{environmentId}',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Moves an environment into a group. The people and teams of that group get access to it, and those of the old group lose theirs. The tags of the group count for it too, and decide which edge stacks run on it.',
	},
	'environmentGroups.removeEnvironment': {
		method: 'DELETE',
		path: '/endpoint_groups/{groupId}/endpoints/{environmentId}',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Moves an environment back to the group Unassigned. Access that came from the group ends.',
	},
	'environments.list': {
		method: 'GET',
		path: '/endpoints',
		query: ['start', 'limit', 'search', 'groupIds', 'status', 'types', 'name'],
		comma: ['groupIds', 'status', 'types'],
		riskLevel: 'read',
		description:
			'Lists the environments: the Docker hosts, swarms and Kubernetes clusters that Portainer manages. Other operations need their ids. Gives 100 unless limit says otherwise, and the next ones with start 101.',
	},
	'environments.get': {
		method: 'GET',
		path: '/endpoints/{environmentId}',
		riskLevel: 'read',
		description:
			'Gives one environment with its state, group, tags, and the people and teams that may use it.',
	},
	'environments.update': {
		method: 'PUT',
		path: '/endpoints/{environmentId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the name, public address or tags of an environment. The tags replace the ones it has, and they decide which edge stacks run on it. Only what you give is changed. For another group see environmentGroups.addEnvironment.',
	},
	'environments.setAccess': {
		method: 'PUT',
		path: '/endpoints/{environmentId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Sets which users and teams may use an environment. The two lists replace the ones it has here. Access from the environment group stays, and administrators always have access.',
	},
	'environments.delete': {
		method: 'DELETE',
		path: '/endpoints/{environmentId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Takes an environment out of Portainer, with its settings and access rights. What runs on it goes on running.',
	},
	'services.redeploy': {
		method: 'PUT',
		path: '/endpoints/{environmentId}/forceupdateservice',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Starts every copy of a swarm service anew, with a fresh download of the image if PullImage is true. The one Portainer itself runs in is refused.',
	},
	'helm.listReleases': {
		method: 'GET',
		path: '/endpoints/{environmentId}/kubernetes/helm',
		query: ['namespace'],
		riskLevel: 'read',
		description: 'Lists the Helm releases on a cluster.',
	},
	'helm.install': {
		method: 'POST',
		path: '/endpoints/{environmentId}/kubernetes/helm',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Installs a Helm chart, or upgrades the release if one with this name is there. A chart can create anything in the cluster. An upgrade with values uses only those; without values, or with an empty {}, it keeps the earlier ones.',
	},
	'helm.getRelease': {
		method: 'GET',
		path: '/endpoints/{environmentId}/kubernetes/helm/{release}',
		query: ['namespace', 'revision'],
		riskLevel: 'read',
		description:
			'Gives one Helm release with its state and chart. Its values and manifest are not shown, because they can hold passwords.',
	},
	'helm.uninstall': {
		method: 'DELETE',
		path: '/endpoints/{environmentId}/kubernetes/helm/{release}',
		query: ['namespace'],
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Uninstalls a Helm release and deletes what its chart made. Storage claims of the chart go too, and with most storage classes their DATA. Namespaces of the cluster and of Portainer are refused.',
	},
	'helm.listRevisions': {
		method: 'GET',
		path: '/endpoints/{environmentId}/kubernetes/helm/{release}/history',
		query: ['namespace'],
		riskLevel: 'read',
		description: 'Lists the revisions of a Helm release.',
	},
	'helm.rollback': {
		method: 'POST',
		path: '/endpoints/{environmentId}/kubernetes/helm/{release}/rollback',
		query: ['namespace', 'revision', 'wait', 'timeout'],
		riskLevel: 'destructive',
		description:
			'Puts a Helm release back to an earlier revision, the one before unless you name it.',
	},
	'environments.refresh': {
		method: 'POST',
		path: '/endpoints/{environmentId}/snapshot',
		empty: true,
		riskLevel: 'write',
		description:
			'Reads the state of an environment again, so that its counts are up to date.',
	},
	'environments.getSummary': {
		method: 'GET',
		path: '/endpoints/summary',
		riskLevel: 'read',
		description: 'Counts the environments by state and platform.',
	},
	'gitSources.list': {
		method: 'GET',
		path: '/gitops/sources',
		riskLevel: 'read',
		description:
			'Lists the Git repositories Portainer knows. Passwords are not shown.',
	},
	'kubernetes.listApplications': {
		method: 'GET',
		path: '/kubernetes/{environmentId}/applications',
		query: ['namespace'],
		riskLevel: 'read',
		description:
			'Lists the applications of a namespace with their image, kind and number of running copies.',
	},
	'kubernetes.listConfigMaps': {
		method: 'GET',
		path: '/kubernetes/{environmentId}/configmaps',
		riskLevel: 'read',
		description:
			'Lists the ConfigMaps of a cluster and whether an application uses them. Values are not shown, because they can hold passwords.',
	},
	'kubernetes.listCronJobs': {
		method: 'GET',
		path: '/kubernetes/{environmentId}/cron_jobs',
		riskLevel: 'read',
		description:
			'Lists the scheduled jobs of a cluster with their schedule. Commands are not shown.',
	},
	'kubernetes.deleteCronJobs': {
		method: 'POST',
		path: '/kubernetes/{environmentId}/cron_jobs/delete',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes scheduled jobs of a namespace with the jobs they started and the pods of those. One that runs right now ends. If one of the names is not there, or the namespace belongs to the cluster or to Portainer, nothing is deleted. If the server fails halfway, the error says which are gone, or that the list has to be read again.',
	},
	'kubernetes.getSummary': {
		method: 'GET',
		path: '/kubernetes/{environmentId}/dashboard',
		riskLevel: 'read',
		description:
			'Counts the applications, namespaces, services, volumes and settings of a cluster.',
	},
	'kubernetes.listIngresses': {
		method: 'GET',
		path: '/kubernetes/{environmentId}/ingresses',
		riskLevel: 'read',
		description:
			'Lists the ingresses of a cluster: which host names lead to which service.',
	},
	'kubernetes.deleteIngresses': {
		method: 'POST',
		path: '/kubernetes/{environmentId}/ingresses/delete',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes ingresses of a namespace. Their host names no longer lead to an application. If one of the names is not there, or the namespace belongs to the cluster or to Portainer, nothing is deleted. If the server fails halfway, the error says which are gone, or that the list has to be read again.',
	},
	'kubernetes.listJobs': {
		method: 'GET',
		path: '/kubernetes/{environmentId}/jobs',
		query: ['includeCronJobChildren'],
		riskLevel: 'read',
		description:
			'Lists the jobs of a cluster with their state. Commands are not shown.',
	},
	'kubernetes.deleteJobs': {
		method: 'POST',
		path: '/kubernetes/{environmentId}/jobs/delete',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes jobs of a namespace, and then their pods with the logs. A running job ends. If one of the names is not there, or the namespace belongs to the cluster or to Portainer, nothing is deleted. If the server fails halfway, the error says which are gone, or that the list has to be read again.',
	},
	'kubernetes.getNodeUsage': {
		method: 'GET',
		path: '/kubernetes/{environmentId}/metrics/nodes',
		riskLevel: 'read',
		description:
			'Gives the processor and memory use of the machines right now. The cluster needs a metrics server.',
	},
	'kubernetes.listNamespaces': {
		method: 'GET',
		path: '/kubernetes/{environmentId}/namespaces',
		query: ['withResourceQuota'],
		riskLevel: 'read',
		description: 'Lists the namespaces of a cluster.',
	},
	'kubernetes.createNamespace': {
		method: 'POST',
		path: '/kubernetes/{environmentId}/namespaces',
		body: 'json',
		riskLevel: 'write',
		description:
			'Creates a namespace, with limits for its memory and processors if you give them.',
	},
	'kubernetes.deleteNamespaces': {
		method: 'DELETE',
		path: '/kubernetes/{environmentId}/namespaces',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'DELETES NAMESPACES WITH EVERYTHING IN THEM: applications, settings, secrets and volumes with their data. Stacks deployed there leave Portainer too. If one of the names is not there, or is default or a namespace of the cluster or of Portainer, nothing is deleted. If the server fails halfway, the error says which are gone, or that the list has to be read again. The cluster goes on deleting after the answer: see kubernetes.listNamespaces.',
	},
	'kubernetes.listDeployments': {
		method: 'GET',
		path: '/kubernetes/{environmentId}/namespaces/{namespace}/deployments',
		query: ['labelSelector'],
		riskLevel: 'read',
		description:
			'Lists the deployments of a namespace with their images and state. Environment variables are shown by name only.',
	},
	'kubernetes.deleteDeployment': {
		method: 'DELETE',
		path: '/kubernetes/{environmentId}/namespaces/{namespace}/deployments/{deployment}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a deployment and its pods. Services and volumes stay. Namespaces of the cluster and of Portainer are refused.',
	},
	'kubernetes.rollbackDeployment': {
		method: 'POST',
		path: '/kubernetes/{environmentId}/namespaces/{namespace}/deployments/{deployment}/rollback',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Puts a deployment back to an earlier revision, the one before unless you name it. Its pods are replaced.',
	},
	'kubernetes.scaleDeployment': {
		method: 'PUT',
		path: '/kubernetes/{environmentId}/namespaces/{namespace}/deployments/{deployment}/scale',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes how many copies of a deployment run. 0 takes it offline. Namespaces of the cluster and of Portainer are refused.',
	},
	'kubernetes.listEvents': {
		method: 'GET',
		path: '/kubernetes/{environmentId}/namespaces/{namespace}/events',
		riskLevel: 'read',
		description:
			'Lists recent events of a namespace, such as failed starts and missing images.',
	},
	'kubernetes.listPods': {
		method: 'GET',
		path: '/kubernetes/{environmentId}/namespaces/{namespace}/pods',
		query: ['labelSelector'],
		riskLevel: 'read',
		description:
			'Lists the pods of a namespace with their state, restarts and the reason if a container does not start.',
	},
	'kubernetes.deletePod': {
		method: 'DELETE',
		path: '/kubernetes/{environmentId}/namespaces/{namespace}/pods/{pod}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a pod. A deployment starts a new one in its place; a pod on its own is gone. Files outside its volumes are lost. Namespaces of the cluster and of Portainer are refused.',
	},
	'kubernetes.getPodLogs': {
		method: 'GET',
		path: '/kubernetes/{environmentId}/namespaces/{namespace}/pods/{pod}/log',
		query: ['container', 'tailLines', 'sinceSeconds', 'timestamps', 'previous'],
		riskLevel: 'read',
		description:
			'Gives the last lines a pod wrote, 200 unless tailLines says otherwise. Logs can hold personal data and passwords.',
	},
	'kubernetes.listNodes': {
		method: 'GET',
		path: '/kubernetes/{environmentId}/nodes',
		riskLevel: 'read',
		description:
			'Lists the machines of a cluster with their state, role and size.',
	},
	'kubernetes.listVolumeClaims': {
		method: 'GET',
		path: '/kubernetes/{environmentId}/persistent_volume_claims',
		riskLevel: 'read',
		description:
			'Lists the storage that applications of a cluster asked for, with its size and state.',
	},
	'kubernetes.deleteVolumeClaims': {
		method: 'POST',
		path: '/kubernetes/{environmentId}/persistent_volume_claims/delete',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'DELETES STORAGE OF A NAMESPACE. With most storage classes the data is gone too. If one of the names is not there, or the namespace belongs to the cluster or to Portainer, nothing is deleted. If the server fails halfway, the error says which are gone, or that the list has to be read again.',
	},
	'kubernetes.listSecrets': {
		method: 'GET',
		path: '/kubernetes/{environmentId}/secrets',
		riskLevel: 'read',
		description:
			'Lists the secrets of a cluster by name. Neither their keys nor their values are shown.',
	},
	'kubernetes.listServices': {
		method: 'GET',
		path: '/kubernetes/{environmentId}/services',
		riskLevel: 'read',
		description:
			'Lists the services of a cluster with their addresses and ports.',
	},
	'kubernetes.deleteServices': {
		method: 'POST',
		path: '/kubernetes/{environmentId}/services/delete',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes services of a namespace. Whoever reaches an application through one can no longer do so. If one of the names is not there, or the namespace belongs to the cluster or to Portainer, nothing is deleted. If the server fails halfway, the error says which are gone, or that the list has to be read again.',
	},
	'kubernetes.getVersion': {
		method: 'GET',
		path: '/kubernetes/{environmentId}/version',
		riskLevel: 'read',
		description: 'Gives the version of a cluster.',
	},
	'registries.list': {
		method: 'GET',
		path: '/registries',
		riskLevel: 'read',
		description:
			'Lists the image registries with their address and user name. Passwords are not shown.',
	},
	'registries.create': {
		method: 'POST',
		path: '/registries',
		body: 'json',
		riskLevel: 'write',
		description:
			'Adds an image registry with its sign-in. Portainer keeps the password and never shows it again.',
	},
	'registries.update': {
		method: 'PUT',
		path: '/registries/{registryId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the name or the sign-in of a registry. A wrong password stops every download from it. The address cannot change here, because the saved password would go to the new one.',
	},
	'registries.delete': {
		method: 'DELETE',
		path: '/registries/{registryId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a registry with its saved sign-in. Environments can no longer download private images from it.',
	},
	'accessControls.create': {
		method: 'POST',
		path: '/resource_controls',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Sets who may see and manage one container, service, volume, network or stack that has no access control yet. A resource that is not on the environment is refused.',
	},
	'accessControls.update': {
		method: 'PUT',
		path: '/resource_controls/{controlId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes who may see and manage a resource. The lists replace the ones it has, and whoever is missing loses access.',
	},
	'accessControls.delete': {
		method: 'DELETE',
		path: '/resource_controls/{controlId}',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Removes the access control of a resource. Only administrators can use it afterwards, unless the stack or service it belongs to has an access control that lets others in.',
	},
	'stacks.list': {
		method: 'GET',
		path: '/stacks',
		query: ['environmentId'],
		riskLevel: 'read',
		description:
			'Lists the stacks: groups of containers or Kubernetes resources deployed from one file. Status 1 runs, 2 is stopped, 3 is being deployed, 4 failed. Environment variables are shown by name only.',
	},
	'stacks.get': {
		method: 'GET',
		path: '/stacks/{stackId}',
		riskLevel: 'read',
		description:
			'Gives one stack with its state, and the message if its deployment failed. Status 1 runs, 2 is stopped, 3 is being deployed, 4 failed. Environment variables are shown by name only.',
	},
	'stacks.update': {
		method: 'PUT',
		path: '/stacks/{stackId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			"Changes the file or the environment variables of a stack and deploys it again. Its containers are replaced where something changed. Values shown as <hidden> stay as they are, and so do variables you don't name. A stopped stack would be started by this, so it is refused without startStopped. A Docker stack answers before the deployment is done: see Status of stacks.get. If that fails, the old file comes back, but the new variables stay. On Kubernetes, what you take out of the file stays in the cluster. A change someone else makes at the same moment can be undone. A stack from Git is refused, because this would cut it off from its repository. So is the one Portainer itself runs in.",
	},
	'stacks.delete': {
		method: 'DELETE',
		path: '/stacks/{stackId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a stack with its containers, networks and file. Volumes of Docker stacks stay. For a Kubernetes stack everything in its manifest is deleted, and that can include volumes with their data. If the manifest holds a Namespace, EVERYTHING in that namespace goes, also what other stacks put there. The one Portainer itself runs in is refused.',
	},
	'stacks.getFile': {
		method: 'GET',
		path: '/stacks/{stackId}/file',
		riskLevel: 'read',
		description:
			'Gives the Compose or Kubernetes file of a stack. Values of environment variables, build arguments, secrets and ConfigMaps, and passwords inside addresses, are replaced by <hidden>. Other parts, such as commands, come as they are.',
	},
	'stacks.redeployFromGit': {
		method: 'PUT',
		path: '/stacks/{stackId}/git/redeploy',
		body: 'json',
		riskLevel: 'destructive',
		description:
			"Fetches the file of a stack from its Git repository again and deploys it. EVERY container of a Docker stack is replaced, changed or not. Variables you don't name stay as they are. A stopped stack would be started by this, so it is refused without startStopped. A Docker stack answers before the deployment is done: see Status of stacks.get. A change someone else makes to the variables at the same moment can be undone. The one Portainer itself runs in is refused.",
	},
	'stacks.start': {
		method: 'POST',
		path: '/stacks/{stackId}/start',
		riskLevel: 'write',
		description: 'Starts a stopped stack from the file Portainer keeps.',
	},
	'stacks.stop': {
		method: 'POST',
		path: '/stacks/{stackId}/stop',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Stops a stack by removing its containers and networks. Files the containers wrote outside their volumes are lost. Volumes with a name and the file of the stack stay. Data in volumes without a name stays behind there, and the stack starts with EMPTY ones again. The one Portainer itself runs in is refused.',
	},
	'stacks.createOnKubernetes': {
		method: 'POST',
		path: '/stacks/create/kubernetes/string',
		query: ['environmentId'],
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Applies a Kubernetes manifest to a cluster and keeps it as a stack, which stacks.list gives with its id. The manifest can create or change anything in the cluster, so read it first.',
	},
	'stacks.createFromGit': {
		method: 'POST',
		path: '/stacks/create/standalone/repository',
		query: ['environmentId'],
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Creates a stack from a Compose file in a Git repository and starts it. The file can run any image, build one on the host and use folders of the host, so read it first. It answers before the deployment is done: see Status of stacks.get.',
	},
	'stacks.create': {
		method: 'POST',
		path: '/stacks/create/standalone/string',
		query: ['environmentId'],
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Creates a stack from a Compose file and starts it. The file can run any image, build one on the host, publish ports and use folders of the host, so read it first. It answers before the deployment is done: see Status of stacks.get.',
	},
	'stacks.createOnSwarm': {
		method: 'POST',
		path: '/stacks/create/swarm/string',
		query: ['environmentId'],
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Creates a stack from a Compose file on a Docker swarm and starts it. The file can run any image and use folders of the machines, so read it first. It answers before the deployment is done: see Status of stacks.get.',
	},
	'server.getStatus': {
		method: 'GET',
		path: '/system/status',
		riskLevel: 'read',
		description:
			'Gives the version of Portainer and the id of this installation.',
	},
	'tags.list': {
		method: 'GET',
		path: '/tags',
		riskLevel: 'read',
		description: 'Lists the tags for environments.',
	},
	'tags.create': {
		method: 'POST',
		path: '/tags',
		body: 'json',
		riskLevel: 'write',
		description: 'Creates a tag for environments.',
	},
	'tags.delete': {
		method: 'DELETE',
		path: '/tags/{tagId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a tag and takes it off every environment and group. Edge groups that asked for it no longer do: their edge stacks can then run on more environments, or on none if it was the only tag.',
	},
	'teams.addMember': {
		method: 'POST',
		path: '/team_memberships',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Adds a user to a team. They get every right of the team.',
	},
	'teams.removeMember': {
		method: 'DELETE',
		path: '/team_memberships/{membershipId}',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Takes a user out of a team. They lose the rights they had through it.',
	},
	'teams.list': {
		method: 'GET',
		path: '/teams',
		riskLevel: 'read',
		description: 'Lists the teams.',
	},
	'teams.create': {
		method: 'POST',
		path: '/teams',
		body: 'json',
		riskLevel: 'write',
		description: 'Creates a team without members.',
	},
	'teams.rename': {
		method: 'PUT',
		path: '/teams/{teamId}',
		body: 'json',
		riskLevel: 'write',
		description: 'Changes the name of a team.',
	},
	'teams.delete': {
		method: 'DELETE',
		path: '/teams/{teamId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a team. Its members lose the rights they had through it.',
	},
	'teams.listMembers': {
		method: 'GET',
		path: '/teams/{teamId}/memberships',
		riskLevel: 'read',
		description:
			'Lists the members of a team by the id of the user, with their role in the team.',
	},
	'appTemplates.list': {
		method: 'GET',
		path: '/templates',
		riskLevel: 'read',
		description:
			'Lists the app templates this Portainer offers, such as databases and web servers. Default values of variables are not shown.',
	},
	'helm.searchCharts': {
		method: 'GET',
		path: '/templates/helm',
		query: ['repo', 'chart'],
		riskLevel: 'read',
		description:
			'Lists the charts of a repository with their ten newest versions. The server fetches the address.',
	},
	'users.list': {
		method: 'GET',
		path: '/users',
		riskLevel: 'read',
		description: 'Lists the users with their role.',
	},
	'users.create': {
		method: 'POST',
		path: '/users',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Creates a user who can sign in with the password you give. An administrator controls every environment and user.',
	},
	'users.setRole': {
		method: 'PUT',
		path: '/users/{userId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Makes a user an administrator, who controls every environment and user, or a standard user again.',
	},
	'users.delete': {
		method: 'DELETE',
		path: '/users/{userId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a user with their access tokens, team memberships and rights. What they deployed stays.',
	},
	'users.listAccess': {
		method: 'GET',
		path: '/users/{userId}/effective-access',
		riskLevel: 'read',
		description:
			'Lists the environments a user can reach and where the right comes from.',
	},
	'users.getMe': {
		method: 'GET',
		path: '/users/me',
		riskLevel: 'read',
		description: 'Gives the user whose access token this is.',
	},
	'docker.getInfo': {
		method: 'GET',
		path: '/endpoints/{environmentId}/docker/info',
		riskLevel: 'read',
		description:
			'Gives the version of Docker, the system, processors, memory and swarm state of a Docker environment.',
	},
	'docker.listEvents': {
		method: 'GET',
		path: '/endpoints/{environmentId}/docker/events',
		query: ['since', 'until', 'type'],
		riskLevel: 'read',
		description:
			'Lists what happened on a Docker environment in a period, such as containers that started, stopped or died. Docker keeps the last 256 events. Commands are not shown.',
	},
	'containers.list': {
		method: 'GET',
		path: '/endpoints/{environmentId}/docker/containers/json',
		query: ['all', 'name', 'status', 'stack'],
		riskLevel: 'read',
		description:
			'Lists the containers of a Docker environment. Only running ones unless all is true. isPortainer marks the one Portainer itself runs in. Commands, environment variables and label values are not shown.',
	},
	'containers.get': {
		method: 'GET',
		path: '/endpoints/{environmentId}/docker/containers/{containerId}/json',
		riskLevel: 'read',
		description:
			'Gives one container: state, exit code, health, image, ports, mounts, networks, limits and access. autoRemove true means that it was started with --rm. Environment variables are shown by name only, and the command is left out, because both can hold passwords.',
	},
	'containers.getLogs': {
		method: 'GET',
		path: '/endpoints/{environmentId}/docker/containers/{containerId}/logs',
		query: ['tail', 'since', 'until', 'timestamps'],
		riskLevel: 'read',
		description:
			'Gives the last lines a container wrote, 200 unless tail says otherwise. Logs can hold personal data and passwords.',
	},
	'containers.getUsage': {
		method: 'GET',
		path: '/endpoints/{environmentId}/docker/containers/{containerId}/stats',
		riskLevel: 'read',
		description:
			'Gives the processor, memory, network and disk use of a running container right now.',
	},
	'containers.create': {
		method: 'POST',
		path: '/endpoints/{environmentId}/docker/containers/create',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Creates a container from an image that is on the environment already, and starts it if start is true. The image can run any code. Volumes are named ones only: folders of the host, extra rights and host networking are not possible here.',
	},
	'containers.start': {
		method: 'POST',
		path: '/endpoints/{environmentId}/docker/containers/{containerId}/start',
		riskLevel: 'write',
		description:
			'Starts a stopped container. One that runs already goes on, and changed is false.',
	},
	'containers.stop': {
		method: 'POST',
		path: '/endpoints/{environmentId}/docker/containers/{containerId}/stop',
		query: ['t'],
		riskLevel: 'destructive',
		description:
			'Stops a container. What it serves is offline until it starts again. One started with --rm is DELETED by this, with the data in its volumes without a name: see autoRemove of containers.get. For one that is stopped already changed is false. The container Portainer itself runs in is refused.',
	},
	'containers.restart': {
		method: 'POST',
		path: '/endpoints/{environmentId}/docker/containers/{containerId}/restart',
		query: ['t'],
		empty: true,
		riskLevel: 'destructive',
		description:
			'Stops a container and starts it again. What it serves is offline for a moment. The container Portainer itself runs in is refused.',
	},
	'containers.kill': {
		method: 'POST',
		path: '/endpoints/{environmentId}/docker/containers/{containerId}/kill',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Ends a container at once, without time to save. Data it had not written yet is lost. One started with --rm is DELETED by this, with the data in its volumes without a name. Use containers.stop first. The container Portainer itself runs in is refused.',
	},
	'containers.pause': {
		method: 'POST',
		path: '/endpoints/{environmentId}/docker/containers/{containerId}/pause',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Freezes a container. It answers nobody until containers.unpause. The container Portainer itself runs in is refused.',
	},
	'containers.unpause': {
		method: 'POST',
		path: '/endpoints/{environmentId}/docker/containers/{containerId}/unpause',
		empty: true,
		riskLevel: 'write',
		description: 'Lets a frozen container go on.',
	},
	'containers.rename': {
		method: 'POST',
		path: '/endpoints/{environmentId}/docker/containers/{containerId}/rename',
		query: ['name'],
		empty: true,
		riskLevel: 'destructive',
		description:
			'Changes the name of a container. Other containers that reach it by the old name no longer find it. The container Portainer itself runs in is refused.',
	},
	'containers.setLimits': {
		method: 'POST',
		path: '/endpoints/{environmentId}/docker/containers/{containerId}/update',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the memory limit, processor limit or restart policy of a container while it runs. Too little memory gets it killed. Only what you give is changed. The container Portainer itself runs in is refused.',
	},
	'containers.runCommand': {
		method: 'POST',
		path: '/endpoints/{environmentId}/docker/containers/{containerId}/exec',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Runs a command inside a running container and gives its output and exit code. The command can change or delete anything the container can reach. It waits up to a minute; a longer command goes on running without its output. The container Portainer itself runs in is refused.',
	},
	'containers.delete': {
		method: 'DELETE',
		path: '/endpoints/{environmentId}/docker/containers/{containerId}',
		query: ['force', 'v'],
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a container. Files it wrote outside its volumes are lost. A running one is refused unless force is true, and the one Portainer itself runs in always.',
	},
	'containers.deleteStopped': {
		method: 'POST',
		path: '/endpoints/{environmentId}/docker/containers/prune',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes every stopped container of an environment, also those somebody means to start again. Files they wrote outside their volumes are lost.',
	},
	'images.pull': {
		method: 'POST',
		path: '/endpoints/{environmentId}/docker/images/create',
		query: ['image', 'registryId'],
		riskLevel: 'write',
		description:
			'Downloads an image, or a newer version of it, from a registry. Containers that run keep their old version until they are recreated. It waits up to a minute; a larger image may need a second call.',
	},
	'images.delete': {
		method: 'DELETE',
		path: '/endpoints/{environmentId}/docker/images/{imageId}',
		query: ['force'],
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an image. One that a container uses is refused. An image that was built there and is in no registry cannot be downloaded again.',
	},
	'images.deleteUnused': {
		method: 'POST',
		path: '/endpoints/{environmentId}/docker/images/prune',
		query: ['all'],
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes unused images of an environment: with all false only those without a name, with all true every image that no container uses. Images that are in no registry are lost.',
	},
	'volumes.list': {
		method: 'GET',
		path: '/endpoints/{environmentId}/docker/volumes',
		query: ['unused', 'name'],
		riskLevel: 'read',
		description:
			'Lists the volumes of a Docker environment, or only those that no container uses. Option values are not shown, because they can hold passwords. ResourceID is the id that accessControls.create takes.',
	},
	'volumes.create': {
		method: 'POST',
		path: '/endpoints/{environmentId}/docker/volumes/create',
		body: 'json',
		riskLevel: 'write',
		description:
			'Creates an empty volume on the disk of a Docker environment. For a name that is there already it gives that volume.',
	},
	'volumes.delete': {
		method: 'DELETE',
		path: '/endpoints/{environmentId}/docker/volumes/{volume}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'DELETES A VOLUME WITH ALL DATA IN IT. One that a container uses is refused.',
	},
	'volumes.deleteUnused': {
		method: 'POST',
		path: '/endpoints/{environmentId}/docker/volumes/prune',
		query: ['all'],
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'DELETES THE DATA in the volumes that no container uses: with all false only volumes without a name, with all true named ones too. That includes the data of stacks that are stopped right now.',
	},
	'networks.list': {
		method: 'GET',
		path: '/endpoints/{environmentId}/docker/networks',
		riskLevel: 'read',
		description: 'Lists the networks of a Docker environment.',
	},
	'networks.get': {
		method: 'GET',
		path: '/endpoints/{environmentId}/docker/networks/{networkId}',
		riskLevel: 'read',
		description:
			'Gives one network with the running containers on it and their addresses. Stopped ones are not listed.',
	},
	'networks.delete': {
		method: 'DELETE',
		path: '/endpoints/{environmentId}/docker/networks/{networkId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a network. One with containers on it is refused, stopped ones included, because they could not start without it.',
	},
	'networks.create': {
		method: 'POST',
		path: '/endpoints/{environmentId}/docker/networks/create',
		body: 'json',
		riskLevel: 'write',
		description: 'Creates a network on a Docker environment.',
	},
	'networks.connect': {
		method: 'POST',
		path: '/endpoints/{environmentId}/docker/networks/{networkId}/connect',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Connects a container to a network. It and the containers there can reach each other from then on.',
	},
	'networks.disconnect': {
		method: 'POST',
		path: '/endpoints/{environmentId}/docker/networks/{networkId}/disconnect',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Takes a container off a network. Open connections break. The container Portainer itself runs in is refused.',
	},
	'networks.deleteUnused': {
		method: 'POST',
		path: '/endpoints/{environmentId}/docker/networks/prune',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes every network that no RUNNING container uses. A stopped container that was on one cannot start any more, so look with containers.list and all true first.',
	},
	'services.list': {
		method: 'GET',
		path: '/endpoints/{environmentId}/docker/services',
		riskLevel: 'read',
		description:
			'Lists the services of a Docker swarm with their image, ports and number of copies.',
	},
	'services.get': {
		method: 'GET',
		path: '/endpoints/{environmentId}/docker/services/{serviceId}',
		riskLevel: 'read',
		description:
			'Gives one swarm service. Environment variables are shown by name only.',
	},
	'services.delete': {
		method: 'DELETE',
		path: '/endpoints/{environmentId}/docker/services/{serviceId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a swarm service and stops its copies. Volumes stay. The one Portainer itself runs in is refused.',
	},
	'services.getLogs': {
		method: 'GET',
		path: '/endpoints/{environmentId}/docker/services/{serviceId}/logs',
		query: ['tail', 'since', 'timestamps'],
		riskLevel: 'read',
		description:
			'Gives the last lines that each copy of a swarm service wrote, 200 per copy unless tail says otherwise. Logs can hold personal data and passwords.',
	},
	'services.scale': {
		method: 'POST',
		path: '/endpoints/{environmentId}/docker/services/{serviceId}/update',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Changes how many copies of a swarm service run. 0 takes it offline. The one Portainer itself runs in is refused.',
	},
	'services.listTasks': {
		method: 'GET',
		path: '/endpoints/{environmentId}/docker/tasks',
		query: ['serviceId', 'running'],
		riskLevel: 'read',
		description:
			'Lists the copies of a swarm service: where each one runs, its state and why one failed.',
	},
	'services.listNodes': {
		method: 'GET',
		path: '/endpoints/{environmentId}/docker/nodes',
		riskLevel: 'read',
		description:
			'Lists the machines of a Docker swarm with their role and state.',
	},
} as const satisfies Record<string, Route>;
