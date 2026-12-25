import type { Route } from '../transport';

// https://docs.dokploy.com/docs/api
export const routes = {
	'applications.create': {
		method: 'POST',
		path: '/api/application.create',
		body: 'json',
		riskLevel: 'write',
		description:
			'Adds an application without a source. Nothing runs until it has one and is deployed.',
	},
	'applications.get': {
		method: 'GET',
		path: '/api/application.one',
		query: ['applicationId'],
		riskLevel: 'read',
		description:
			'Gives one application with its source, build settings, domains, ports, mounts, redirects and last deployments. Environment variables show their names only.',
	},
	'applications.reload': {
		method: 'POST',
		path: '/api/application.reload',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Restarts the application with its saved settings, without a new build. It can be away for a moment, and one that is stopped starts. What the container kept outside of the mounts set in Dokploy is lost.',
	},
	'applications.delete': {
		method: 'POST',
		path: '/api/application.delete',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the application for good: its container, code, files, routing, previews, schedules, volume backup schedules and deployment logs. Its domains stop working. Volumes stay on the server. Dokploy does not tell when a part of the clean-up fails: containers.list shows what still runs.',
	},
	'applications.stop': {
		method: 'POST',
		path: '/api/application.stop',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Stops the application. People get an error until it is started. What the container kept outside of the mounts set in Dokploy is lost. Dokploy says yes also when Docker could not stop it: containers.listByService shows it.',
	},
	'applications.start': {
		method: 'POST',
		path: '/api/application.start',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Starts a stopped application with one copy, also when it had more. One that Docker already runs stays as it is, and changed is false.',
	},
	'applications.redeploy': {
		method: 'POST',
		path: '/api/application.redeploy',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Queues a rebuild from the source that was fetched last, and replaces the running version. What the old container kept outside of the mounts set in Dokploy is lost. The answer comes before it is done.',
	},
	'applications.setVariables': {
		method: 'POST',
		path: '/api/application.saveEnvironment',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes single environment variables. The others stay. The running app gets the change at its next deploy. The old values cannot be read back.',
	},
	'applications.setBuild': {
		method: 'POST',
		path: '/api/application.saveBuildType',
		body: 'json',
		riskLevel: 'write',
		description:
			'Chooses how the image is built. Fields left out stay. It counts from the next deploy.',
	},
	'applications.setGithubRepository': {
		method: 'POST',
		path: '/api/application.saveGithubProvider',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Makes a repository of a connected GitHub account the source, in place of the one before. With automatic deploys on, the next push deploys it.',
	},
	'applications.setImage': {
		method: 'POST',
		path: '/api/application.saveDockerProvider',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Makes a Docker image the source, in place of the repository or image before. It counts from the next deploy.',
	},
	'applications.setGitRepository': {
		method: 'POST',
		path: '/api/application.saveGitProvider',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Makes a Git repository the source, in place of the one before. It counts from the next deploy, whose build runs the code in it.',
	},
	'applications.update': {
		method: 'POST',
		path: '/api/application.update',
		body: 'json',
		riskLevel: 'write',
		description: 'Changes the name or description Dokploy shows.',
	},
	'applications.setRunOptions': {
		method: 'POST',
		path: '/api/application.update',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes how the application runs: copies, command, memory, CPU and automatic deploys. Copies, command, memory and CPU count from the next deploy or reload. Fields left out stay.',
	},
	'applications.deploy': {
		method: 'POST',
		path: '/api/application.deploy',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Queues a deploy: fetches the source again, builds it and replaces the running version. What the old container kept outside of the mounts set in Dokploy is lost. The answer comes before the deploy is done.',
	},
	'applications.cancelQueued': {
		method: 'POST',
		path: '/api/application.cleanQueues',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Takes waiting deploys of the application out of the queue. One that runs goes on.',
	},
	'applications.cancelBuild': {
		method: 'POST',
		path: '/api/application.killBuild',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Stops the build that is running. The version that runs stays.',
	},
	'applications.move': {
		method: 'POST',
		path: '/api/application.move',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Moves the application to another environment. Who can see it and which shared variables it gets change with that.',
	},
	'applications.search': {
		method: 'GET',
		path: '/api/application.search',
		query: [
			'q',
			'name',
			'appName',
			'description',
			'repository',
			'owner',
			'dockerImage',
			'projectId',
			'environmentId',
			'limit',
			'offset',
		],
		riskLevel: 'read',
		description:
			'Finds applications by name, repository, image, project or environment.',
	},
	'applications.readLogs': {
		method: 'GET',
		path: '/api/application.readLogs',
		query: ['applicationId', 'tail', 'since', 'search'],
		riskLevel: 'read',
		description:
			'Reads the last lines the application wrote, without the secrets that can be recognised.',
	},
	'backups.create': {
		method: 'POST',
		path: '/api/backup.create',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Saves a schedule that copies a database to a storage again and again. Older files beyond keepLatestCount are deleted.',
	},
	'backups.get': {
		method: 'GET',
		path: '/api/backup.one',
		query: ['backupId'],
		riskLevel: 'read',
		description:
			'Gives one database backup with its times and storage. deployments.listByType with the type backup gives its runs.',
	},
	'backups.update': {
		method: 'POST',
		path: '/api/backup.update',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Changes the schedule, storage or folder of a database backup. Fields left out stay.',
	},
	'backups.delete': {
		method: 'POST',
		path: '/api/backup.remove',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a backup schedule. The files in the storage stay. The backup of Dokploy itself is refused.',
	},
	'backups.run': {
		method: 'POST',
		path: '/api/backup.manualBackupPostgres',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Copies the database to its storage now. Files beyond the number to keep are deleted, as in every run.',
	},
	'backups.listFiles': {
		method: 'GET',
		path: '/api/backup.listBackupFiles',
		query: ['destinationId', 'search', 'serverId'],
		riskLevel: 'read',
		description:
			'Lists the files and folders in a storage under a path. Only the first 100 are given, so a file that is not in the list can still be there: look in a deeper folder.',
	},
	'compose.create': {
		method: 'POST',
		path: '/api/compose.create',
		body: 'json',
		riskLevel: 'write',
		description:
			'Adds a compose service from a file you give. Nothing runs until it is deployed.',
	},
	'compose.get': {
		method: 'GET',
		path: '/api/compose.one',
		query: ['composeId'],
		riskLevel: 'read',
		description:
			'Gives one compose service with its source, domains, mounts and last deployments. Environment variables show their names only, and the compose file is left out.',
	},
	'compose.readFile': {
		method: 'GET',
		path: '/api/compose.one',
		query: ['composeId'],
		riskLevel: 'destructive',
		description:
			'Shows the whole Docker Compose file, with every password that is written in it.',
	},
	'compose.update': {
		method: 'POST',
		path: '/api/compose.update',
		body: 'json',
		riskLevel: 'write',
		description: 'Changes the name or description Dokploy shows.',
	},
	'compose.setOptions': {
		method: 'POST',
		path: '/api/compose.update',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes automatic deploys, the command that starts it or the paths that set off a deploy. Fields left out stay.',
	},
	'compose.setFile': {
		method: 'POST',
		path: '/api/compose.update',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Replaces the whole Docker Compose file and makes it the source, in place of a repository. It counts from the next deploy.',
	},
	'compose.setGitRepository': {
		method: 'POST',
		path: '/api/compose.update',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Makes a Git repository the source, in place of the one before. It counts from the next deploy.',
	},
	'compose.setGithubRepository': {
		method: 'POST',
		path: '/api/compose.update',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Makes a repository of a connected GitHub account the source, in place of the one before. With automatic deploys on, the next push deploys it.',
	},
	'compose.setVariables': {
		method: 'POST',
		path: '/api/compose.saveEnvironment',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes single environment variables. The others stay. The running services get the change at the next deploy. The old values cannot be read back.',
	},
	'compose.delete': {
		method: 'POST',
		path: '/api/compose.delete',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the compose service for good: its containers, its folder with everything in ../files, and its deployment logs. Its Docker volumes go only with deleteVolumes. Dokploy does not tell when a part of the clean-up fails: containers.list shows what still runs.',
	},
	'compose.cancelQueued': {
		method: 'POST',
		path: '/api/compose.cleanQueues',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Takes waiting deploys of the compose service out of the queue. One that runs goes on.',
	},
	'compose.cancelBuild': {
		method: 'POST',
		path: '/api/compose.killBuild',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description: 'Stops the build that is running.',
	},
	'compose.listServices': {
		method: 'GET',
		path: '/api/compose.loadServices',
		query: ['composeId'],
		riskLevel: 'read',
		description:
			'Lists the services in the compose file as it was fetched last. It does not fetch the repository again.',
	},
	'compose.deploy': {
		method: 'POST',
		path: '/api/compose.deploy',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Queues a deploy: fetches the source again, builds it and replaces the containers that changed. What they kept outside of their volumes is lost. The answer comes before the deploy is done.',
	},
	'compose.redeploy': {
		method: 'POST',
		path: '/api/compose.redeploy',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Queues a deploy from the source that was fetched last, and replaces the containers that changed. What they kept outside of their volumes is lost. The answer comes before it is done.',
	},
	'compose.stop': {
		method: 'POST',
		path: '/api/compose.stop',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Stops its containers. The data in volumes stays. A stack is taken off the swarm until the next deploy.',
	},
	'compose.start': {
		method: 'POST',
		path: '/api/compose.start',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Starts the containers of the compose service.',
	},
	'compose.createFromTemplate': {
		method: 'POST',
		path: '/api/compose.deployTemplate',
		body: 'json',
		riskLevel: 'write',
		description:
			'Adds a compose service from a template, with made-up passwords and a host name of its own. Nothing runs until compose.deploy.',
	},
	'compose.listTemplates': {
		method: 'GET',
		path: '/api/compose.templates',
		riskLevel: 'read',
		description:
			'Lists the ready-made templates of Dokploy, such as databases, analytics and chat tools.',
	},
	'compose.move': {
		method: 'POST',
		path: '/api/compose.move',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Moves the compose service to another environment. Who can see it and which shared variables it gets change with that.',
	},
	'compose.search': {
		method: 'GET',
		path: '/api/compose.search',
		query: [
			'q',
			'name',
			'appName',
			'description',
			'projectId',
			'environmentId',
			'limit',
			'offset',
		],
		riskLevel: 'read',
		description:
			'Finds Docker Compose services by name, project or environment.',
	},
	'compose.readLogs': {
		method: 'GET',
		path: '/api/compose.readLogs',
		query: ['composeId', 'containerId', 'tail', 'since', 'search'],
		riskLevel: 'read',
		description:
			'Reads the last lines one container of the compose service wrote, without the secrets that can be recognised.',
	},
	'deployments.listByApplication': {
		method: 'GET',
		path: '/api/deployment.all',
		query: ['applicationId'],
		riskLevel: 'read',
		description:
			'Lists the deployments of an application, the newest first, with their state and error.',
	},
	'deployments.listByCompose': {
		method: 'GET',
		path: '/api/deployment.allByCompose',
		query: ['composeId'],
		riskLevel: 'read',
		description:
			'Lists the deployments of a compose service, the newest first, with their state and error.',
	},
	'deployments.listRecent': {
		method: 'GET',
		path: '/api/deployment.allCentralized',
		riskLevel: 'read',
		description:
			'Lists the last deployments of all applications and compose services.',
	},
	'deployments.listQueue': {
		method: 'GET',
		path: '/api/deployment.queueList',
		riskLevel: 'read',
		description: 'Lists the deploys that wait or run right now.',
	},
	'deployments.listByType': {
		method: 'GET',
		path: '/api/deployment.allByType',
		query: ['id', 'type'],
		riskLevel: 'read',
		description:
			'Lists the runs of a schedule, a backup, a volume backup, a preview or a server, the newest first.',
	},
	'deployments.readLogs': {
		method: 'GET',
		path: '/api/deployment.readLogs',
		query: ['deploymentId', 'tail'],
		riskLevel: 'read',
		description:
			'Reads the last lines of the log of one deployment, which show why a build failed, with secrets it could not recognise.',
	},
	'destinations.create': {
		method: 'POST',
		path: '/api/destination.create',
		body: 'json',
		riskLevel: 'write',
		description:
			'Adds an S3 storage for backups. Nothing is checked or copied yet.',
	},
	'destinations.list': {
		method: 'GET',
		path: '/api/destination.all',
		riskLevel: 'read',
		description: 'Lists the S3 storages for backups. Keys are not shown.',
	},
	'destinations.delete': {
		method: 'POST',
		path: '/api/destination.remove',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a storage from Dokploy together with every backup schedule that uses it, also the one of Dokploy itself. The files in it stay.',
	},
	'containers.list': {
		method: 'GET',
		path: '/api/docker.getContainers',
		query: ['serverId'],
		riskLevel: 'read',
		description:
			'Lists all containers on the server, also those Dokploy did not make.',
	},
	'containers.restart': {
		method: 'POST',
		path: '/api/docker.restartContainer',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Restarts a container. It is away for a moment. Containers of Dokploy itself are refused.',
	},
	'containers.start': {
		method: 'POST',
		path: '/api/docker.startContainer',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Starts a stopped container. Containers of Dokploy itself are refused.',
	},
	'containers.stop': {
		method: 'POST',
		path: '/api/docker.stopContainer',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Stops a container. Containers of Dokploy itself are refused. One that belongs to an application is started again by the swarm, use applications.stop for that.',
	},
	'containers.remove': {
		method: 'POST',
		path: '/api/docker.removeContainer',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a container by force, also a running one. What it kept outside of volumes is lost. Containers of Dokploy itself are refused.',
	},
	'containers.get': {
		method: 'GET',
		path: '/api/docker.getConfig',
		query: ['containerId', 'serverId'],
		empty: true,
		riskLevel: 'read',
		description:
			'Gives the state, image, mounts and networks of a container. Environment variables show their names only.',
	},
	'containers.listByService': {
		method: 'GET',
		path: '/api/docker.getContainersByAppNameMatch',
		query: ['appType', 'appName', 'serverId'],
		riskLevel: 'read',
		description:
			'Lists the containers of one application, compose service or database.',
	},
	'domains.create': {
		method: 'POST',
		path: '/api/domain.create',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Points a host name at an application or compose service, which makes it public. For an application it works at once, for a compose service from its next deploy.',
	},
	'domains.listByApplication': {
		method: 'GET',
		path: '/api/domain.byApplicationId',
		query: ['applicationId'],
		riskLevel: 'read',
		description: 'Lists the domains of an application.',
	},
	'domains.listByCompose': {
		method: 'GET',
		path: '/api/domain.byComposeId',
		query: ['composeId'],
		riskLevel: 'read',
		description: 'Lists the domains of a compose service.',
	},
	'domains.suggestHost': {
		method: 'POST',
		path: '/api/domain.generateDomain',
		body: 'json',
		riskLevel: 'read',
		description:
			'Makes up a free host name that already points at the server. Nothing is saved, use it in domains.create.',
	},
	'domains.update': {
		method: 'POST',
		path: '/api/domain.update',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes a domain. For an application it works at once, for a compose service from its next deploy. Fields left out stay.',
	},
	'domains.get': {
		method: 'GET',
		path: '/api/domain.one',
		query: ['domainId'],
		riskLevel: 'read',
		description: 'Gives one domain with its settings.',
	},
	'domains.delete': {
		method: 'POST',
		path: '/api/domain.delete',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Takes a domain away. For an application the address stops working at once, for a compose service at its next deploy.',
	},
	'domains.checkDns': {
		method: 'POST',
		path: '/api/domain.validateDomain',
		body: 'json',
		mixed: true,
		riskLevel: 'read',
		description:
			'Looks up whether the DNS of a host name points at the server. isValid is true also when it points elsewhere: then ipMismatch is true and error says where.',
	},
	'gitProviders.list': {
		method: 'GET',
		path: '/api/gitProvider.getAll',
		riskLevel: 'read',
		description:
			'Lists the connected GitHub, GitLab, Gitea and Bitbucket accounts. Tokens are not shown.',
	},
	'gitProviders.listGithubRepositories': {
		method: 'GET',
		path: '/api/github.getGithubRepositories',
		query: ['githubId'],
		riskLevel: 'read',
		description: 'Lists the repositories a connected GitHub account can use.',
	},
	'gitProviders.listGithubBranches': {
		method: 'GET',
		path: '/api/github.getGithubBranches',
		query: ['repo', 'owner', 'githubId'],
		riskLevel: 'read',
		description: 'Lists the branches of a GitHub repository.',
	},
	'databases.createMariadb': {
		method: 'POST',
		path: '/api/mariadb.create',
		body: 'json',
		riskLevel: 'write',
		description:
			'Adds a MariaDB database with a volume. It runs after databases.deploy.',
	},
	'databases.createMongo': {
		method: 'POST',
		path: '/api/mongo.create',
		body: 'json',
		riskLevel: 'write',
		description:
			'Adds a MongoDB database with a volume. It runs after databases.deploy.',
	},
	'mounts.create': {
		method: 'POST',
		path: '/api/mounts.create',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Gives a service a volume, a file or a folder of the server. The file is written at once, the service gets the mount at its next deploy. The volumes of Dokploy itself are refused.',
	},
	'mounts.delete': {
		method: 'POST',
		path: '/api/mounts.remove',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Takes a mount away. A file is deleted on the server at once. A volume stays on the server with its data, but from the next deploy on the service comes up without it.',
	},
	'mounts.update': {
		method: 'POST',
		path: '/api/mounts.update',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes a mount. Fields left out stay. The text of a file changes at once, also for the running service, the rest at the next deploy. With a new path or volume the service comes up without its data.',
	},
	'mounts.list': {
		method: 'GET',
		path: '/api/mounts.listByServiceId',
		query: ['serviceType', 'serviceId'],
		riskLevel: 'read',
		description:
			'Lists the volumes, files and folders a service has. The text of files is not shown.',
	},
	'databases.createMysql': {
		method: 'POST',
		path: '/api/mysql.create',
		body: 'json',
		riskLevel: 'write',
		description:
			'Adds a MySQL database with a volume. It runs after databases.deploy.',
	},
	'notifications.createSlack': {
		method: 'POST',
		path: '/api/notification.createSlack',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Sends messages about the chosen events to a Slack channel from now on.',
	},
	'notifications.createDiscord': {
		method: 'POST',
		path: '/api/notification.createDiscord',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Sends messages about the chosen events to a Discord channel from now on.',
	},
	'notifications.delete': {
		method: 'POST',
		path: '/api/notification.remove',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Deletes a notification. No more messages go there.',
	},
	'notifications.list': {
		method: 'GET',
		path: '/api/notification.all',
		riskLevel: 'read',
		description:
			'Lists where Dokploy sends its messages and about what. Addresses with a token in them are not shown.',
	},
	'notifications.createCustom': {
		method: 'POST',
		path: '/api/notification.createCustom',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Sends the chosen events to your own address from now on. Dokploy does not sign them.',
	},
	'ports.create': {
		method: 'POST',
		path: '/api/port.create',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Opens a port of the server that leads straight to the application. It counts from the next deploy or reload.',
	},
	'ports.delete': {
		method: 'POST',
		path: '/api/port.delete',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Closes a port from the next deploy or reload on.',
	},
	'databases.createPostgres': {
		method: 'POST',
		path: '/api/postgres.create',
		body: 'json',
		riskLevel: 'write',
		description:
			'Adds a PostgreSQL database with a volume. It runs after databases.deploy.',
	},
	'databases.get': {
		method: 'GET',
		path: '/api/postgres.one',
		query: ['type', 'databaseId'],
		riskLevel: 'read',
		description:
			'Gives one database with its image, limits, mounts and backups. Passwords are not shown.',
	},
	'databases.start': {
		method: 'POST',
		path: '/api/postgres.start',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Starts a stopped database. One that Docker already runs stays as it is, and changed is false.',
	},
	'databases.stop': {
		method: 'POST',
		path: '/api/postgres.stop',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Stops the database. Apps that use it fail until it is started. The data stays.',
	},
	'databases.setExternalPort': {
		method: 'POST',
		path: '/api/postgres.saveExternalPort',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Opens the database to the internet on a port of the server, or closes it. The database restarts at once, and one that is stopped starts.',
	},
	'databases.deploy': {
		method: 'POST',
		path: '/api/postgres.deploy',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Starts the database, or restarts it with its saved settings. The data stays.',
	},
	'databases.delete': {
		method: 'POST',
		path: '/api/postgres.remove',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the database from Dokploy with its container and backup schedules. The volume with the data stays on the server until maintenance.cleanVolumes, but Dokploy no longer shows it.',
	},
	'databases.setVariables': {
		method: 'POST',
		path: '/api/postgres.saveEnvironment',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes single environment variables of a database. The others stay. It counts from the next databases.deploy. The old values cannot be read back.',
	},
	'databases.restart': {
		method: 'POST',
		path: '/api/postgres.reload',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Stops the database and starts it again. One that is stopped starts. The data stays.',
	},
	'databases.update': {
		method: 'POST',
		path: '/api/postgres.update',
		body: 'json',
		riskLevel: 'write',
		description: 'Changes the name or description Dokploy shows.',
	},
	'databases.setRunOptions': {
		method: 'POST',
		path: '/api/postgres.update',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the image, command, memory or CPU of a database. It counts from the next databases.deploy. Fields left out stay. A Redis command without --requirepass is refused, because the database would run without a password.',
	},
	'databases.changePassword': {
		method: 'POST',
		path: '/api/postgres.changePassword',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the password of the database user in the running database. Apps with the old one can no longer sign in. In MySQL and MariaDB the root user stays as it is. For Redis run databases.deploy afterwards: until then a restart brings the old password back.',
	},
	'databases.move': {
		method: 'POST',
		path: '/api/postgres.move',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Moves the database to another environment. Who can see it and which shared variables it gets change with that.',
	},
	'databases.rebuild': {
		method: 'POST',
		path: '/api/postgres.rebuild',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'DELETES ALL DATA of the database and starts it again empty. Every volume it has in Dokploy goes, also an extra or shared one. Dokploy calls this a rebuild.',
	},
	'databases.search': {
		method: 'GET',
		path: '/api/postgres.search',
		query: [
			'q',
			'name',
			'appName',
			'description',
			'projectId',
			'environmentId',
			'limit',
			'offset',
			'type',
		],
		riskLevel: 'read',
		description: 'Finds databases of one kind by name, project or environment.',
	},
	'databases.readLogs': {
		method: 'GET',
		path: '/api/postgres.readLogs',
		query: ['tail', 'since', 'search', 'type', 'databaseId'],
		riskLevel: 'read',
		description:
			'Reads the last lines the database wrote, without the secrets that can be recognised.',
	},
	'previews.list': {
		method: 'GET',
		path: '/api/previewDeployment.all',
		query: ['applicationId'],
		riskLevel: 'read',
		description:
			'Lists the preview deployments that pull requests made for an application.',
	},
	'previews.delete': {
		method: 'POST',
		path: '/api/previewDeployment.delete',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a preview with its container, volumes, domain and logs. The pull request stays.',
	},
	'previews.redeploy': {
		method: 'POST',
		path: '/api/previewDeployment.redeploy',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Queues a rebuild of a preview. The answer comes before it is done.',
	},
	'projects.create': {
		method: 'POST',
		path: '/api/project.create',
		body: 'json',
		riskLevel: 'write',
		description: 'Adds an empty project with an environment called production.',
	},
	'projects.get': {
		method: 'GET',
		path: '/api/project.one',
		query: ['projectId'],
		riskLevel: 'read',
		description:
			'Gives one project with its environments and services. Environment variables show their names only.',
	},
	'projects.list': {
		method: 'GET',
		path: '/api/project.all',
		riskLevel: 'read',
		description:
			'Lists the projects with their environments and the services in them.',
	},
	'projects.delete': {
		method: 'POST',
		path: '/api/project.remove',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an empty project. It takes the key of an owner or admin, because others do not see every service. One that still has services is refused, because Dokploy would forget them while their containers keep running.',
	},
	'projects.update': {
		method: 'POST',
		path: '/api/project.update',
		body: 'json',
		riskLevel: 'write',
		description: 'Changes the name or description of a project.',
	},
	'projects.setVariables': {
		method: 'POST',
		path: '/api/project.update',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes variables that every service in the project can use. The others stay. Running services get the change at their next deploy. The old values cannot be read back.',
	},
	'projects.duplicate': {
		method: 'POST',
		path: '/api/project.duplicate',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Copies chosen services with their settings and environment variables into a new project. Nothing is deployed, and data, schedules and the variables of the project are not copied. A database keeps its backup schedules, which run for the copy too. Refused, by name: a service with domains, published ports, automatic deploys from GitHub, or a volume or folder that the copy would share, and a compose service from a repository.',
	},
	'redirects.create': {
		method: 'POST',
		path: '/api/redirects.create',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Sends visitors of an application to another address. It works at once.',
	},
	'redirects.delete': {
		method: 'POST',
		path: '/api/redirects.delete',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Takes a redirect away. It stops at once.',
	},
	'databases.createRedis': {
		method: 'POST',
		path: '/api/redis.create',
		body: 'json',
		riskLevel: 'write',
		description:
			'Adds a Redis database with a volume. It runs after databases.deploy.',
	},
	'registries.create': {
		method: 'POST',
		path: '/api/registry.create',
		body: 'json',
		riskLevel: 'write',
		description:
			'Saves the login of a Docker registry and signs the server in to it.',
	},
	'registries.delete': {
		method: 'POST',
		path: '/api/registry.remove',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the login of a registry and signs the server out. Private images from it can no longer be fetched.',
	},
	'registries.list': {
		method: 'GET',
		path: '/api/registry.all',
		riskLevel: 'read',
		description: 'Lists the Docker registries. Passwords are not shown.',
	},
	'logins.create': {
		method: 'POST',
		path: '/api/security.create',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Puts a login in front of an application. It works at once, and visitors without it are shut out.',
	},
	'logins.delete': {
		method: 'POST',
		path: '/api/security.delete',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Takes a login away. Without another one, everybody can open the application at once.',
	},
	'servers.get': {
		method: 'GET',
		path: '/api/server.one',
		query: ['serverId'],
		riskLevel: 'read',
		description: 'Gives one remote server. Its SSH key is not shown.',
	},
	'servers.list': {
		method: 'GET',
		path: '/api/server.all',
		riskLevel: 'read',
		description:
			'Lists the remote servers with their address, state and number of services.',
	},
	'maintenance.cleanImages': {
		method: 'POST',
		path: '/api/settings.cleanUnusedImages',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes every image no container uses, on the whole server. Stopped applications have to fetch or build theirs again.',
	},
	'maintenance.cleanVolumes': {
		method: 'POST',
		path: '/api/settings.cleanUnusedVolumes',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'DELETES THE DATA in every volume no container uses, on the whole server. That includes the data of databases and applications that are stopped right now.',
	},
	'maintenance.cleanContainers': {
		method: 'POST',
		path: '/api/settings.cleanStoppedContainers',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes every stopped container on the whole server, also those Dokploy did not make. When the router of Dokploy is stopped, Dokploy skips it and still says yes.',
	},
	'maintenance.cleanBuildCache': {
		method: 'POST',
		path: '/api/settings.cleanDockerBuilder',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the build cache. The next builds take longer.',
	},
	'server.getDiskUsage': {
		method: 'GET',
		path: '/api/settings.getDockerDiskUsage',
		riskLevel: 'read',
		description:
			'Gives the disk space that images, containers, volumes and build cache use.',
	},
	'server.getVersion': {
		method: 'GET',
		path: '/api/settings.getDokployVersion',
		riskLevel: 'read',
		description: 'Gives the version of Dokploy.',
	},
	'server.getHealth': {
		method: 'GET',
		path: '/api/settings.checkInfrastructureHealth',
		riskLevel: 'read',
		description:
			'Tells whether the database and the router of Dokploy itself work.',
	},
	'sshKeys.list': {
		method: 'GET',
		path: '/api/sshKey.allForApps',
		riskLevel: 'read',
		description:
			'Lists the names and ids of the SSH keys. The keys themselves are not shown.',
	},
	'nodes.list': {
		method: 'GET',
		path: '/api/swarm.getNodes',
		query: ['serverId'],
		riskLevel: 'read',
		description:
			'Lists the machines of the Docker swarm with their role and state.',
	},
	'containers.getStats': {
		method: 'GET',
		path: '/api/swarm.getContainerStats',
		query: ['serverId'],
		riskLevel: 'read',
		description:
			'Gives the CPU, memory and network use of each running container.',
	},
	'members.list': {
		method: 'GET',
		path: '/api/user.all',
		riskLevel: 'read',
		description:
			'Lists the people in the organization with their role and permissions.',
	},
	'members.remove': {
		method: 'POST',
		path: '/api/user.remove',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the account of a person from the server for good, for every organization on it.',
	},
	'members.invite': {
		method: 'POST',
		path: '/api/organization.inviteMember',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Invites a person to the organization for 48 hours. On your own server no mail is sent. The link is not shown here, because whoever has it gets the role: copy it in Dokploy under Settings > Users.',
	},
	'members.listInvitations': {
		method: 'GET',
		path: '/api/organization.allInvitations',
		riskLevel: 'read',
		description:
			'Lists the invitations. Their ids are not shown, because whoever has one can use it to sign up.',
	},
	'members.revokeInvitation': {
		method: 'POST',
		path: '/api/organization.removeInvitation',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Withdraws the open invitation for an email address. Its link stops working.',
	},
	'members.setRole': {
		method: 'POST',
		path: '/api/organization.updateMemberRole',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the role of a member, and reads it again. An admin can manage everything, other members too.',
	},
	'schedules.create': {
		method: 'POST',
		path: '/api/schedule.create',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Saves a command that runs again and again in the container of an application or compose service.',
	},
	'schedules.update': {
		method: 'POST',
		path: '/api/schedule.update',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes a scheduled command. Fields left out stay. Schedules that run on the server itself are refused here.',
	},
	'schedules.delete': {
		method: 'POST',
		path: '/api/schedule.delete',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a schedule with the logs of its runs. It no longer runs. Schedules of the server itself are refused.',
	},
	'schedules.list': {
		method: 'GET',
		path: '/api/schedule.list',
		query: ['id', 'scheduleType'],
		riskLevel: 'read',
		description:
			'Lists the scheduled commands of an application, a compose service or a server.',
	},
	'schedules.get': {
		method: 'GET',
		path: '/api/schedule.one',
		query: ['scheduleId'],
		riskLevel: 'read',
		description: 'Gives one scheduled command.',
	},
	'schedules.run': {
		method: 'POST',
		path: '/api/schedule.runManually',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Runs a scheduled command now, and answers when it is done. Schedules of the server itself are refused.',
	},
	'rollbacks.run': {
		method: 'POST',
		path: '/api/rollback.rollback',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Puts the application back to the version of an earlier deployment, at once, with the variables, settings and number of copies it had then, so one that is stopped starts. What the container kept outside of the mounts set in Dokploy is lost. Dokploy leaves out files (mounts of the type file) and arguments: an app that has them is refused unless acceptMissing is true.',
	},
	'volumeBackups.list': {
		method: 'GET',
		path: '/api/volumeBackups.list',
		query: ['id', 'volumeBackupType'],
		riskLevel: 'read',
		description: 'Lists the volume backups of a service.',
	},
	'volumeBackups.create': {
		method: 'POST',
		path: '/api/volumeBackups.create',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Saves a schedule that copies a volume to a storage again and again. With turnOff the service stops each time. Backups that Dokploy saves but can never run are refused: turnOff for a database, and a database on a remote server.',
	},
	'volumeBackups.get': {
		method: 'GET',
		path: '/api/volumeBackups.one',
		query: ['volumeBackupId'],
		riskLevel: 'read',
		description:
			'Gives one volume backup with its times and storage. deployments.listByType with the type volumeBackup gives its runs.',
	},
	'volumeBackups.delete': {
		method: 'POST',
		path: '/api/volumeBackups.delete',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a volume backup schedule. The files in the storage stay.',
	},
	'volumeBackups.update': {
		method: 'POST',
		path: '/api/volumeBackups.update',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Changes a volume backup. Fields left out stay.',
	},
	'volumeBackups.run': {
		method: 'POST',
		path: '/api/volumeBackups.runManually',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Copies the volume to its storage now. With turnOff the service stops for that time.',
	},
	'environments.create': {
		method: 'POST',
		path: '/api/environment.create',
		body: 'json',
		riskLevel: 'write',
		description: 'Adds an environment to a project, such as staging.',
	},
	'environments.get': {
		method: 'GET',
		path: '/api/environment.one',
		query: ['environmentId'],
		riskLevel: 'read',
		description:
			'Gives one environment with its services. Environment variables show their names only.',
	},
	'environments.list': {
		method: 'GET',
		path: '/api/environment.byProjectId',
		query: ['projectId'],
		riskLevel: 'read',
		description:
			'Lists the environments of a project with the services in them.',
	},
	'environments.delete': {
		method: 'POST',
		path: '/api/environment.remove',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an environment without services. The first one of a project cannot be deleted.',
	},
	'environments.update': {
		method: 'POST',
		path: '/api/environment.update',
		body: 'json',
		riskLevel: 'write',
		description: 'Changes the name or description of an environment.',
	},
	'environments.setVariables': {
		method: 'POST',
		path: '/api/environment.update',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes variables that every service in the environment can use. The others stay. Running services get the change at their next deploy. The old values cannot be read back.',
	},
	'tags.create': {
		method: 'POST',
		path: '/api/tag.create',
		body: 'json',
		riskLevel: 'write',
		description: 'Adds a tag for projects.',
	},
	'tags.list': {
		method: 'GET',
		path: '/api/tag.all',
		riskLevel: 'read',
		description: 'Lists the tags for projects.',
	},
	'tags.delete': {
		method: 'POST',
		path: '/api/tag.remove',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Deletes a tag and takes it off every project. The projects stay.',
	},
	'tags.assign': {
		method: 'POST',
		path: '/api/tag.assignToProject',
		body: 'json',
		riskLevel: 'write',
		description: 'Puts a tag on a project.',
	},
	'tags.unassign': {
		method: 'POST',
		path: '/api/tag.removeFromProject',
		body: 'json',
		riskLevel: 'write',
		description: 'Takes a tag off a project.',
	},
} as const satisfies Record<string, Route>;
