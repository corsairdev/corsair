import { z } from 'zod';

// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the API reference leaves open: custom fields and settings that differ per account.
const open = z.json();

/** A schedule in cron form: five fields, or one of the names cron knows. */
const cron = z
	.string()
	.regex(
		/^(@(yearly|annually|monthly|weekly|daily|hourly)|\S+( \S+){4})$/,
		'Write it as five fields, such as 0 3 * * *',
	);
/** The name of an environment variable. */
const variable = z
	.string()
	.regex(/^[\w.-]+$/, 'Only letters, digits, _, . and -');
/** Dokploy keeps sizes as text: bytes for memory, billionths of a processor for CPU. */
const amount = z.string().regex(/^[1-9]\d*$/, 'A whole number as text');

export const dokployEndpointInputSchemas = {
	'applications.create': z.strictObject({
		name: z.string().min(1).describe('Name to show'),
		environmentId: z
			.string()
			.min(1)
			.describe('Environment it goes into, from environments.list'),
		appName: z
			.string()
			.regex(/^[a-z][a-z0-9-]{0,40}$/, 'Small letters, digits and -')
			.optional()
			.describe(
				'Start of the name of its container. Dokploy adds some letters',
			),
		description: z.string().min(1).optional().describe('What it is'),
		serverId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Remote server, from servers.list. Left out, the machine Dokploy runs on',
			),
	}),
	'applications.get': z.strictObject({
		applicationId: z
			.string()
			.min(1)
			.describe('Application, from applications.search'),
	}),
	'applications.reload': z.strictObject({
		applicationId: z
			.string()
			.min(1)
			.describe('Application, from applications.search'),
	}),
	'applications.delete': z.strictObject({
		applicationId: z
			.string()
			.min(1)
			.describe('Application, from applications.search'),
	}),
	'applications.stop': z.strictObject({
		applicationId: z
			.string()
			.min(1)
			.describe('Application, from applications.search'),
	}),
	'applications.start': z.strictObject({
		applicationId: z
			.string()
			.min(1)
			.describe('Application, from applications.search'),
	}),
	'applications.redeploy': z.strictObject({
		applicationId: z
			.string()
			.min(1)
			.describe('Application, from applications.search'),
		title: z
			.string()
			.min(1)
			.optional()
			.describe('Title in the list of deployments'),
		description: z
			.string()
			.min(1)
			.optional()
			.describe('Note in the list of deployments'),
	}),
	'applications.setVariables': z
		.strictObject({
			applicationId: z
				.string()
				.min(1)
				.describe('Application, from applications.search'),
			where: z
				.enum(['env', 'buildArgs', 'buildSecrets'])
				.optional()
				.describe(
					'env is there while the app runs, buildArgs and buildSecrets only while it is built. Left out, env',
				),
			set: z
				.record(variable, z.string())
				.optional()
				.describe(
					'Variables to add or change, as names with values. A value can span several lines',
				),
			remove: z
				.array(variable)
				.min(1)
				.optional()
				.describe('Names of variables to take away'),
		})
		.refine(
			(v) => Object.keys(v.set ?? {}).length > 0 || v.remove !== undefined,
			'Give a variable to set or to remove',
		),
	'applications.setBuild': z.strictObject({
		applicationId: z
			.string()
			.min(1)
			.describe('Application, from applications.search'),
		buildType: z
			.enum([
				'nixpacks',
				'railpack',
				'dockerfile',
				'static',
				'heroku_buildpacks',
				'paketo_buildpacks',
			])
			.describe('How the image is built'),
		dockerfile: z
			.string()
			.min(1)
			.nullable()
			.optional()
			.describe('Path of the Dockerfile, for dockerfile'),
		dockerContextPath: z
			.string()
			.min(1)
			.nullable()
			.optional()
			.describe('Folder the Dockerfile works in, for dockerfile'),
		dockerBuildStage: z
			.string()
			.min(1)
			.nullable()
			.optional()
			.describe('Stage to stop at, for dockerfile'),
		publishDirectory: z
			.string()
			.min(1)
			.nullable()
			.optional()
			.describe('Folder with the finished site, for nixpacks and static'),
		isStaticSpa: z
			.boolean()
			.nullable()
			.optional()
			.describe('Send unknown paths to index.html, for static'),
		herokuVersion: z
			.string()
			.min(1)
			.nullable()
			.optional()
			.describe('Version of the Heroku builder, for heroku_buildpacks'),
		railpackVersion: z
			.string()
			.min(1)
			.nullable()
			.optional()
			.describe('Version of Railpack, for railpack'),
	}),
	'applications.setGithubRepository': z.strictObject({
		applicationId: z
			.string()
			.min(1)
			.describe('Application, from applications.search'),
		githubId: z
			.string()
			.min(1)
			.describe('Connected GitHub account, from gitProviders.list'),
		owner: z.string().min(1).describe('Owner of the repository'),
		repository: z
			.string()
			.min(1)
			.describe('Name of the repository, without the owner'),
		branch: z.string().min(1).describe('Branch'),
		buildPath: z
			.string()
			.min(1)
			.optional()
			.describe('Folder in the repository that is built. Left out, it stays'),
		triggerType: z
			.enum(['push', 'tag'])
			.optional()
			.describe('push deploys on a push to the branch, tag on a new tag'),
		watchPaths: z
			.array(z.string().min(1))
			.min(1)
			.nullable()
			.optional()
			.describe(
				'Paths that set off a deploy when a push changes them. null means every push does',
			),
		enableSubmodules: z
			.boolean()
			.optional()
			.describe('Fetch the submodules too'),
	}),
	'applications.setImage': z.strictObject({
		applicationId: z
			.string()
			.min(1)
			.describe('Application, from applications.search'),
		dockerImage: z.string().min(1).describe('Image and version'),
		registryUrl: z
			.string()
			.min(1)
			.nullable()
			.describe('Registry the image comes from. null means Docker Hub'),
		username: z
			.string()
			.min(1)
			.nullable()
			.describe('User for a private image. null for a public one'),
		password: z
			.string()
			.min(1)
			.nullable()
			.describe('Password for a private image. null for a public one'),
	}),
	'applications.setGitRepository': z.strictObject({
		applicationId: z
			.string()
			.min(1)
			.describe('Application, from applications.search'),
		customGitUrl: z
			.string()
			.regex(
				/^(https:\/\/[^\s@]+|(ssh:\/\/)?[\w.-]+@[\w.-]+[:/]\S+)$/,
				'Give an https address without a login in it, or an SSH address',
			)
			.describe('Address of the repository, over HTTPS or SSH'),
		customGitBranch: z.string().min(1).describe('Branch'),
		customGitSSHKeyId: z
			.string()
			.min(1)
			.nullable()
			.describe(
				'SSH key for a private repository, from sshKeys.list. null means none',
			),
		customGitBuildPath: z
			.string()
			.min(1)
			.optional()
			.describe('Folder in the repository that is built. Left out, it stays'),
		watchPaths: z
			.array(z.string().min(1))
			.min(1)
			.nullable()
			.optional()
			.describe(
				'Paths that set off a deploy when a push changes them. null means every push does',
			),
		enableSubmodules: z
			.boolean()
			.optional()
			.describe('Fetch the submodules too'),
	}),
	'applications.update': z
		.strictObject({
			applicationId: z
				.string()
				.min(1)
				.describe('Application, from applications.search'),
			name: z.string().min(1).optional().describe('New name to show'),
			description: z
				.string()
				.min(1)
				.nullable()
				.optional()
				.describe('New description. null clears it'),
		})
		.refine(
			({ applicationId: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'applications.setRunOptions': z
		.strictObject({
			applicationId: z
				.string()
				.min(1)
				.describe('Application, from applications.search'),
			replicas: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('How many copies run. 0 runs none'),
			command: z
				.string()
				.min(1)
				.nullable()
				.optional()
				.describe(
					'Command to start with, in place of the entrypoint of the image. It is split at every space, and quotes do not count: put parts with spaces in args. null uses the one of the image',
				),
			args: z
				.array(z.string().min(1))
				.min(1)
				.nullable()
				.optional()
				.describe('Arguments of the command. null means none'),
			memoryLimit: amount
				.nullable()
				.optional()
				.describe(
					'Most memory it can use, in bytes as text. null means no limit',
				),
			memoryReservation: amount
				.nullable()
				.optional()
				.describe('Memory kept free for it, in bytes as text. null keeps none'),
			cpuLimit: amount
				.nullable()
				.optional()
				.describe(
					'Most CPU it can use, as text in billionths of one processor, so 1000000000 is one. null means no limit',
				),
			cpuReservation: amount
				.nullable()
				.optional()
				.describe(
					'CPU kept free for it, as text in billionths of one processor. null keeps none',
				),
			autoDeploy: z
				.boolean()
				.optional()
				.describe('Deploy by itself when the repository or image changes'),
			cleanCache: z
				.boolean()
				.optional()
				.describe('Build without the cache of earlier builds'),
			rollbackActive: z
				.boolean()
				.optional()
				.describe(
					'Keep an image of each deploy to roll back to. Needs rollbackRegistryId',
				),
			rollbackRegistryId: z
				.string()
				.min(1)
				.nullable()
				.optional()
				.describe(
					'Registry the images to roll back to are kept in, from registries.list. null takes it away',
				),
			watchPaths: z
				.array(z.string().min(1))
				.min(1)
				.nullable()
				.optional()
				.describe(
					'Paths that set off a deploy when a push changes them. null means every push does',
				),
		})
		.refine(
			({ applicationId: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'applications.deploy': z.strictObject({
		applicationId: z
			.string()
			.min(1)
			.describe('Application, from applications.search'),
		title: z
			.string()
			.min(1)
			.optional()
			.describe('Title in the list of deployments'),
		description: z
			.string()
			.min(1)
			.optional()
			.describe('Note in the list of deployments'),
	}),
	'applications.cancelQueued': z.strictObject({
		applicationId: z
			.string()
			.min(1)
			.describe('Application, from applications.search'),
	}),
	'applications.cancelBuild': z.strictObject({
		applicationId: z
			.string()
			.min(1)
			.describe('Application, from applications.search'),
	}),
	'applications.move': z.strictObject({
		applicationId: z
			.string()
			.min(1)
			.describe('Application, from applications.search'),
		targetEnvironmentId: z
			.string()
			.min(1)
			.describe('Environment to move it to, from environments.list'),
	}),
	'applications.search': z.strictObject({
		q: z
			.string()
			.min(1)
			.optional()
			.describe('Part of the name, container name or description'),
		name: z.string().min(1).optional().describe('Part of the name'),
		appName: z
			.string()
			.min(1)
			.optional()
			.describe(
				'The appName of the service, which is also the name of its container',
			),
		description: z
			.string()
			.min(1)
			.optional()
			.describe('Part of the description'),
		repository: z
			.string()
			.min(1)
			.optional()
			.describe('Part of the repository name'),
		owner: z
			.string()
			.min(1)
			.optional()
			.describe('Part of the owner of the repository'),
		dockerImage: z
			.string()
			.min(1)
			.optional()
			.describe('Part of the image name'),
		projectId: z
			.string()
			.min(1)
			.optional()
			.describe('Project, from projects.list'),
		environmentId: z
			.string()
			.min(1)
			.optional()
			.describe('Environment, from environments.list'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Most to give, up to 100. Left out, 20'),
		offset: z.number().int().min(0).optional().describe('How many to skip'),
	}),
	'applications.readLogs': z.strictObject({
		applicationId: z
			.string()
			.min(1)
			.describe('Application, from applications.search'),
		tail: z
			.number()
			.int()
			.min(1)
			.max(10000)
			.optional()
			.describe(
				'How many of the last lines to give, up to 10000. Left out, 100',
			),
		since: z
			.string()
			.regex(/^(all|\d+[smhd])$/, 'all, or a number with s, m, h or d')
			.optional()
			.describe('How far back: all, or a length such as 15m, 2h or 1d'),
		search: z
			.string()
			.regex(/^[\w .-]{1,500}$/, 'Only letters, digits, spaces, dots, _ and -')
			.optional()
			.describe('Only lines with this text'),
	}),
	'backups.create': z.strictObject({
		type: z
			.enum(['postgres', 'mysql', 'mariadb', 'mongo'])
			.describe(
				'Kind of database. Redis has no database backup, use volumeBackups.create',
			),
		databaseId: z.string().min(1).describe('Database, from databases.search'),
		destinationId: z
			.string()
			.min(1)
			.describe('Storage for the files, from destinations.list'),
		schedule: cron.describe('When it runs, in cron form'),
		prefix: z.string().min(1).describe('Folder in the storage'),
		database: z
			.string()
			.min(1)
			.describe('Name of the database inside the server'),
		enabled: z.boolean().describe('false saves it without starting it'),
		keepLatestCount: z
			.number()
			.int()
			.min(1)
			.nullable()
			.describe(
				'How many files to keep. After each run older ones are deleted from the storage. null keeps all',
			),
	}),
	'backups.get': z.strictObject({
		backupId: z
			.string()
			.min(1)
			.describe('Backup, from the backups of databases.get'),
	}),
	'backups.update': z
		.strictObject({
			backupId: z
				.string()
				.min(1)
				.describe('Backup, from the backups of databases.get'),
			destinationId: z
				.string()
				.min(1)
				.optional()
				.describe('Storage for the files, from destinations.list'),
			schedule: cron.optional().describe('New times, in cron form'),
			prefix: z.string().min(1).optional().describe('Folder in the storage'),
			database: z
				.string()
				.min(1)
				.optional()
				.describe('Name of the database inside the server'),
			enabled: z
				.boolean()
				.optional()
				.describe('false stops it without deleting it'),
			keepLatestCount: z
				.number()
				.int()
				.min(1)
				.nullable()
				.optional()
				.describe(
					'How many files to keep. After each run older ones are deleted from the storage. null keeps all',
				),
		})
		.refine(
			({ backupId: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'backups.delete': z.strictObject({
		backupId: z
			.string()
			.min(1)
			.describe('Backup, from the backups of databases.get'),
	}),
	'backups.run': z.strictObject({
		backupId: z
			.string()
			.min(1)
			.describe('Backup, from the backups of databases.get'),
	}),
	'backups.listFiles': z.strictObject({
		destinationId: z
			.string()
			.min(1)
			.describe('Storage, from destinations.list'),
		search: z
			.string()
			.min(0)
			.describe('Path in the storage to look in. An empty text gives the top'),
		serverId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Remote server, from servers.list. Left out, the machine Dokploy runs on',
			),
	}),
	'compose.create': z.strictObject({
		name: z.string().min(1).describe('Name to show'),
		environmentId: z
			.string()
			.min(1)
			.describe('Environment it goes into, from environments.list'),
		composeFile: z.string().min(1).describe('The whole Docker Compose file'),
		composeType: z
			.enum(['docker-compose', 'stack'])
			.optional()
			.describe(
				'docker-compose runs it on one machine, stack on the swarm. Left out, docker-compose',
			),
		description: z.string().min(1).optional().describe('What it is'),
		serverId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Remote server, from servers.list. Left out, the machine Dokploy runs on',
			),
	}),
	'compose.get': z.strictObject({
		composeId: z
			.string()
			.min(1)
			.describe('Compose service, from compose.search'),
	}),
	'compose.readFile': z.strictObject({
		composeId: z
			.string()
			.min(1)
			.describe('Compose service, from compose.search'),
	}),
	'compose.update': z
		.strictObject({
			composeId: z
				.string()
				.min(1)
				.describe('Compose service, from compose.search'),
			name: z.string().min(1).optional().describe('New name to show'),
			description: z
				.string()
				.min(1)
				.nullable()
				.optional()
				.describe('New description. null clears it'),
		})
		.refine(
			({ composeId: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'compose.setOptions': z
		.strictObject({
			composeId: z
				.string()
				.min(1)
				.describe('Compose service, from compose.search'),
			autoDeploy: z
				.boolean()
				.optional()
				.describe('Deploy by itself when the repository changes'),
			command: z
				.string()
				.min(0)
				.optional()
				.describe(
					'Your own docker compose command. An empty text goes back to the usual one',
				),
			watchPaths: z
				.array(z.string().min(1))
				.min(1)
				.nullable()
				.optional()
				.describe(
					'Paths that set off a deploy when a push changes them. null means every push does',
				),
		})
		.refine(
			({ composeId: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'compose.setFile': z.strictObject({
		composeId: z
			.string()
			.min(1)
			.describe('Compose service, from compose.search'),
		composeFile: z
			.string()
			.min(1)
			.describe('The whole new Docker Compose file'),
	}),
	'compose.setGitRepository': z.strictObject({
		composeId: z
			.string()
			.min(1)
			.describe('Compose service, from compose.search'),
		customGitUrl: z
			.string()
			.regex(
				/^(https:\/\/[^\s@]+|(ssh:\/\/)?[\w.-]+@[\w.-]+[:/]\S+)$/,
				'Give an https address without a login in it, or an SSH address',
			)
			.describe('Address of the repository, over HTTPS or SSH'),
		customGitBranch: z.string().min(1).describe('Branch'),
		customGitSSHKeyId: z
			.string()
			.min(1)
			.nullable()
			.describe(
				'SSH key for a private repository, from sshKeys.list. null means none',
			),
		composePath: z
			.string()
			.min(1)
			.describe('Path of the compose file in the repository'),
	}),
	'compose.setGithubRepository': z.strictObject({
		composeId: z
			.string()
			.min(1)
			.describe('Compose service, from compose.search'),
		githubId: z
			.string()
			.min(1)
			.describe('Connected GitHub account, from gitProviders.list'),
		owner: z.string().min(1).describe('Owner of the repository'),
		repository: z
			.string()
			.min(1)
			.describe('Name of the repository, without the owner'),
		branch: z.string().min(1).describe('Branch'),
		composePath: z
			.string()
			.min(1)
			.describe('Path of the compose file in the repository'),
		triggerType: z
			.enum(['push', 'tag'])
			.optional()
			.describe('push deploys on a push to the branch, tag on a new tag'),
	}),
	'compose.setVariables': z
		.strictObject({
			composeId: z
				.string()
				.min(1)
				.describe('Compose service, from compose.search'),
			set: z
				.record(variable, z.string())
				.optional()
				.describe(
					'Variables to add or change, as names with values. A value can span several lines',
				),
			remove: z
				.array(variable)
				.min(1)
				.optional()
				.describe('Names of variables to take away'),
		})
		.refine(
			(v) => Object.keys(v.set ?? {}).length > 0 || v.remove !== undefined,
			'Give a variable to set or to remove',
		),
	'compose.delete': z.strictObject({
		composeId: z
			.string()
			.min(1)
			.describe('Compose service, from compose.search'),
		deleteVolumes: z
			.boolean()
			.describe(
				'true deletes its Docker volumes with their data too, and is refused for a stack, whose volumes Dokploy never deletes. false leaves the Docker volumes on the server. The files next to the compose file, such as ../files, are deleted either way',
			),
	}),
	'compose.cancelQueued': z.strictObject({
		composeId: z
			.string()
			.min(1)
			.describe('Compose service, from compose.search'),
	}),
	'compose.cancelBuild': z.strictObject({
		composeId: z
			.string()
			.min(1)
			.describe('Compose service, from compose.search'),
	}),
	'compose.listServices': z.strictObject({
		composeId: z
			.string()
			.min(1)
			.describe('Compose service, from compose.search'),
	}),
	'compose.deploy': z.strictObject({
		composeId: z
			.string()
			.min(1)
			.describe('Compose service, from compose.search'),
		title: z
			.string()
			.min(1)
			.optional()
			.describe('Title in the list of deployments'),
		description: z
			.string()
			.min(1)
			.optional()
			.describe('Note in the list of deployments'),
	}),
	'compose.redeploy': z.strictObject({
		composeId: z
			.string()
			.min(1)
			.describe('Compose service, from compose.search'),
		title: z
			.string()
			.min(1)
			.optional()
			.describe('Title in the list of deployments'),
		description: z
			.string()
			.min(1)
			.optional()
			.describe('Note in the list of deployments'),
	}),
	'compose.stop': z.strictObject({
		composeId: z
			.string()
			.min(1)
			.describe('Compose service, from compose.search'),
	}),
	'compose.start': z.strictObject({
		composeId: z
			.string()
			.min(1)
			.describe('Compose service, from compose.search'),
	}),
	'compose.createFromTemplate': z.strictObject({
		environmentId: z
			.string()
			.min(1)
			.describe('Environment it goes into, from environments.list'),
		id: z.string().min(1).describe('Template, from compose.listTemplates'),
		serverId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Remote server, from servers.list. Left out, the machine Dokploy runs on',
			),
	}),
	'compose.listTemplates': z.strictObject({}),
	'compose.move': z.strictObject({
		composeId: z
			.string()
			.min(1)
			.describe('Compose service, from compose.search'),
		targetEnvironmentId: z
			.string()
			.min(1)
			.describe('Environment to move it to, from environments.list'),
	}),
	'compose.search': z.strictObject({
		q: z
			.string()
			.min(1)
			.optional()
			.describe('Part of the name, container name or description'),
		name: z.string().min(1).optional().describe('Part of the name'),
		appName: z
			.string()
			.min(1)
			.optional()
			.describe(
				'The appName of the service, which is also the name of its container',
			),
		description: z
			.string()
			.min(1)
			.optional()
			.describe('Part of the description'),
		projectId: z
			.string()
			.min(1)
			.optional()
			.describe('Project, from projects.list'),
		environmentId: z
			.string()
			.min(1)
			.optional()
			.describe('Environment, from environments.list'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Most to give, up to 100. Left out, 20'),
		offset: z.number().int().min(0).optional().describe('How many to skip'),
	}),
	'compose.readLogs': z.strictObject({
		composeId: z
			.string()
			.min(1)
			.describe('Compose service, from compose.search'),
		containerId: z
			.string()
			.regex(/^[\w.-]+$/, 'The id or name of a container')
			.describe('Container, from containers.listByService'),
		tail: z
			.number()
			.int()
			.min(1)
			.max(10000)
			.optional()
			.describe(
				'How many of the last lines to give, up to 10000. Left out, 100',
			),
		since: z
			.string()
			.regex(/^(all|\d+[smhd])$/, 'all, or a number with s, m, h or d')
			.optional()
			.describe('How far back: all, or a length such as 15m, 2h or 1d'),
		search: z
			.string()
			.regex(/^[\w .-]{1,500}$/, 'Only letters, digits, spaces, dots, _ and -')
			.optional()
			.describe('Only lines with this text'),
	}),
	'deployments.listByApplication': z.strictObject({
		applicationId: z
			.string()
			.min(1)
			.describe('Application, from applications.search'),
	}),
	'deployments.listByCompose': z.strictObject({
		composeId: z
			.string()
			.min(1)
			.describe('Compose service, from compose.search'),
	}),
	'deployments.listRecent': z.strictObject({}),
	'deployments.listQueue': z.strictObject({}),
	'deployments.listByType': z.strictObject({
		id: z.string().min(1).describe('Id of the record the runs belong to'),
		type: z
			.enum([
				'application',
				'compose',
				'server',
				'schedule',
				'previewDeployment',
				'backup',
				'volumeBackup',
			])
			.describe('Kind of record'),
	}),
	'deployments.readLogs': z.strictObject({
		deploymentId: z
			.string()
			.min(1)
			.describe('Deployment, from deployments.listByApplication'),
		tail: z
			.number()
			.int()
			.min(1)
			.max(10000)
			.optional()
			.describe(
				'How many of the last lines to give, up to 10000. Left out, 100',
			),
	}),
	'destinations.create': z.strictObject({
		name: z.string().min(1).describe('Name'),
		provider: z
			.string()
			.min(1)
			.describe('Kind of S3 storage, by its rclone name'),
		bucket: z.string().min(1).describe('Bucket'),
		region: z.string().min(1).describe('Region'),
		endpoint: z.url({ protocol: /^https$/ }).describe('Address of the storage'),
		accessKey: z.string().min(1).describe('Access key'),
		secretAccessKey: z.string().min(1).describe('Secret key'),
	}),
	'destinations.list': z.strictObject({}),
	'destinations.delete': z.strictObject({
		destinationId: z
			.string()
			.min(1)
			.describe('Storage, from destinations.list'),
	}),
	'containers.list': z.strictObject({
		serverId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Remote server, from servers.list. Left out, the machine Dokploy runs on',
			),
	}),
	'containers.restart': z.strictObject({
		containerId: z
			.string()
			.regex(/^[\w.-]+$/, 'The id or name of a container')
			.describe('Container, from containers.list or containers.listByService'),
		serverId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Remote server, from servers.list. Left out, the machine Dokploy runs on',
			),
	}),
	'containers.start': z.strictObject({
		containerId: z
			.string()
			.regex(/^[\w.-]+$/, 'The id or name of a container')
			.describe('Container, from containers.list or containers.listByService'),
		serverId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Remote server, from servers.list. Left out, the machine Dokploy runs on',
			),
	}),
	'containers.stop': z.strictObject({
		containerId: z
			.string()
			.regex(/^[\w.-]+$/, 'The id or name of a container')
			.describe('Container, from containers.list or containers.listByService'),
		serverId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Remote server, from servers.list. Left out, the machine Dokploy runs on',
			),
	}),
	'containers.remove': z.strictObject({
		containerId: z
			.string()
			.regex(/^[\w.-]+$/, 'The id or name of a container')
			.describe('Container, from containers.list or containers.listByService'),
		serverId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Remote server, from servers.list. Left out, the machine Dokploy runs on',
			),
	}),
	'containers.get': z.strictObject({
		containerId: z
			.string()
			.regex(/^[\w.-]+$/, 'The id or name of a container')
			.describe('Container, from containers.listByService'),
		serverId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Remote server, from servers.list. Left out, the machine Dokploy runs on',
			),
	}),
	'containers.listByService': z.strictObject({
		appType: z
			.enum(['stack', 'docker-compose'])
			.optional()
			.describe(
				'stack for a compose service on the swarm, docker-compose for one on a single machine, left out for applications and databases',
			),
		appName: z
			.string()
			.min(1)
			.describe('The appName of the service, from its search or get'),
		serverId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Remote server, from servers.list. Left out, the machine Dokploy runs on',
			),
	}),
	'domains.create': z
		.strictObject({
			applicationId: z
				.string()
				.min(1)
				.optional()
				.describe('Application that answers, from applications.search'),
			composeId: z
				.string()
				.min(1)
				.optional()
				.describe('Compose service that answers, from compose.search'),
			serviceName: z
				.string()
				.min(1)
				.optional()
				.describe('Service in the compose file that answers, with composeId'),
			host: z
				.string()
				.regex(
					/^[\w.*-]+\.[a-z0-9-]+$/i,
					'Only the host name, without https:// or a path',
				)
				.describe('Host name whose DNS points at the server'),
			path: z.string().min(1).optional().describe('Path under the host'),
			port: z
				.number()
				.int()
				.min(1)
				.max(65535)
				.optional()
				.describe('Port the app listens on inside its container'),
			https: z.boolean().describe('Serve it over HTTPS'),
			certificateType: z
				.enum(['letsencrypt', 'none', 'custom'])
				.describe(
					"letsencrypt asks Let's Encrypt for a certificate, none uses no certificate of its own, custom uses customCertResolver",
				),
			customCertResolver: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Name of your own certificate resolver in Traefik, for the type custom',
				),
			internalPath: z
				.string()
				.min(1)
				.optional()
				.describe('Path inside the app the requests go to'),
			stripPath: z
				.boolean()
				.optional()
				.describe('Take path off before the request reaches the app'),
			middlewares: z
				.array(z.string().min(1))
				.min(0)
				.optional()
				.describe('Traefik middlewares to use'),
		})
		.refine(
			(v) => (v.applicationId === undefined) !== (v.composeId === undefined),
			'Give applicationId or composeId, not both',
		)
		.refine(
			(v) =>
				v.composeId === undefined
					? v.serviceName === undefined
					: v.serviceName !== undefined,
			'A compose service needs serviceName, an application has none',
		),
	'domains.listByApplication': z.strictObject({
		applicationId: z
			.string()
			.min(1)
			.describe('Application, from applications.search'),
	}),
	'domains.listByCompose': z.strictObject({
		composeId: z
			.string()
			.min(1)
			.describe('Compose service, from compose.search'),
	}),
	'domains.suggestHost': z.strictObject({
		appName: z
			.string()
			.min(1)
			.describe('The appName of the application or compose service'),
		serverId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Remote server, from servers.list. Left out, the machine Dokploy runs on',
			),
	}),
	'domains.update': z
		.strictObject({
			domainId: z
				.string()
				.min(1)
				.describe(
					'Domain, from domains.listByApplication or domains.listByCompose',
				),
			host: z
				.string()
				.regex(
					/^[\w.*-]+\.[a-z0-9-]+$/i,
					'Only the host name, without https:// or a path',
				)
				.optional()
				.describe('Host name whose DNS points at the server'),
			path: z.string().min(1).optional().describe('Path under the host'),
			port: z
				.number()
				.int()
				.min(1)
				.max(65535)
				.optional()
				.describe('Port the app listens on inside its container'),
			https: z.boolean().optional().describe('Serve it over HTTPS'),
			certificateType: z
				.enum(['letsencrypt', 'none', 'custom'])
				.optional()
				.describe(
					"letsencrypt asks Let's Encrypt for a certificate, none uses no certificate of its own, custom uses customCertResolver",
				),
			customCertResolver: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Name of your own certificate resolver in Traefik, for the type custom',
				),
			internalPath: z
				.string()
				.min(1)
				.optional()
				.describe('Path inside the app the requests go to'),
			stripPath: z
				.boolean()
				.optional()
				.describe('Take path off before the request reaches the app'),
			middlewares: z
				.array(z.string().min(1))
				.min(0)
				.optional()
				.describe('Traefik middlewares to use'),
			enabled: z
				.boolean()
				.optional()
				.describe('false turns it off without deleting it'),
		})
		.refine(
			({ domainId: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'domains.get': z.strictObject({
		domainId: z.string().min(1).describe('Domain'),
	}),
	'domains.delete': z.strictObject({
		domainId: z
			.string()
			.min(1)
			.describe(
				'Domain, from domains.listByApplication or domains.listByCompose',
			),
	}),
	'domains.checkDns': z.strictObject({
		domain: z.string().min(1).describe('Host name to look up'),
		serverId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Remote server, from servers.list. Left out, the machine Dokploy runs on',
			),
	}),
	'gitProviders.list': z.strictObject({}),
	'gitProviders.listGithubRepositories': z.strictObject({
		githubId: z
			.string()
			.min(1)
			.describe('Connected GitHub account, from gitProviders.list'),
	}),
	'gitProviders.listGithubBranches': z.strictObject({
		repo: z.string().min(1).describe('Name of the repository'),
		owner: z.string().min(1).describe('Part of the owner of the repository'),
		githubId: z
			.string()
			.min(1)
			.optional()
			.describe('Connected GitHub account, from gitProviders.list'),
	}),
	'databases.createMariadb': z.strictObject({
		name: z.string().min(1).describe('Name to show'),
		environmentId: z
			.string()
			.min(1)
			.describe('Environment it goes into, from environments.list'),
		description: z.string().min(1).optional().describe('What it is for'),
		dockerImage: z.string().min(1).describe('Docker image and version'),
		databaseName: z.string().min(1).describe('Name of the first database'),
		databaseUser: z.string().min(1).describe('User to make'),
		databasePassword: z
			.string()
			.regex(
				/^[A-Za-z0-9]{12,}$/,
				'At least 12 letters and digits, no other signs',
			)
			.describe(
				'Password of that user, which you choose. Keep it, because no reply shows it',
			),
		databaseRootPassword: z
			.string()
			.regex(
				/^[A-Za-z0-9]{12,}$/,
				'At least 12 letters and digits, no other signs',
			)
			.describe('Password of the root user, which you choose'),
		serverId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Remote server, from servers.list. Left out, the machine Dokploy runs on',
			),
	}),
	'databases.createMongo': z.strictObject({
		name: z.string().min(1).describe('Name to show'),
		environmentId: z
			.string()
			.min(1)
			.describe('Environment it goes into, from environments.list'),
		description: z.string().min(1).optional().describe('What it is for'),
		dockerImage: z.string().min(1).describe('Docker image and version'),
		databaseUser: z.string().min(1).describe('User to make'),
		databasePassword: z
			.string()
			.regex(
				/^[A-Za-z0-9]{12,}$/,
				'At least 12 letters and digits, no other signs',
			)
			.describe(
				'Password of that user, which you choose. Keep it, because no reply shows it',
			),
		serverId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Remote server, from servers.list. Left out, the machine Dokploy runs on',
			),
	}),
	'mounts.create': z
		.strictObject({
			serviceType: z
				.enum([
					'application',
					'compose',
					'postgres',
					'mysql',
					'mariadb',
					'mongo',
					'redis',
				])
				.describe('Kind of service'),
			serviceId: z.string().min(1).describe('Id of that service'),
			type: z
				.enum(['volume', 'file', 'bind'])
				.describe(
					'volume keeps data in a Docker volume, file puts a text file in the container, bind shows a folder of the server',
				),
			mountPath: z
				.string()
				.min(1)
				.describe(
					'Path in the container. For a file of a compose service it is not used',
				),
			volumeName: z
				.string()
				.min(1)
				.optional()
				.describe('Name of the volume, for volume'),
			filePath: z
				.string()
				.min(1)
				.optional()
				.describe('Name of the file, for file'),
			content: z
				.string()
				.min(1)
				.optional()
				.describe('Text of the file, for file'),
			hostPath: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Folder of the server, for bind. The container can read and change everything in it',
				),
		})
		.refine(
			(v) =>
				({
					volume: v.volumeName,
					file: v.filePath && v.content !== undefined,
					bind: v.hostPath,
				})[v.type],
			'volume needs volumeName, file needs filePath and content, bind needs hostPath',
		),
	'mounts.delete': z.strictObject({
		mountId: z.string().min(1).describe('Mount, from mounts.list'),
	}),
	'mounts.update': z
		.strictObject({
			mountId: z.string().min(1).describe('Mount, from mounts.list'),
			mountPath: z
				.string()
				.min(1)
				.optional()
				.describe(
					'New path in the container. The service no longer finds its data at the old path',
				),
			volumeName: z
				.string()
				.min(1)
				.optional()
				.describe(
					'New volume. The data stays in the old one, so the service starts with what is in the new one',
				),
			filePath: z.string().min(1).optional().describe('New name of the file'),
			content: z
				.string()
				.min(1)
				.optional()
				.describe('The whole new text of the file'),
		})
		.refine(
			({ mountId: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'mounts.list': z.strictObject({
		serviceType: z
			.enum([
				'application',
				'compose',
				'postgres',
				'mysql',
				'mariadb',
				'mongo',
				'redis',
			])
			.describe('Kind of service'),
		serviceId: z.string().min(1).describe('Id of that service'),
	}),
	'databases.createMysql': z.strictObject({
		name: z.string().min(1).describe('Name to show'),
		environmentId: z
			.string()
			.min(1)
			.describe('Environment it goes into, from environments.list'),
		description: z.string().min(1).optional().describe('What it is for'),
		dockerImage: z.string().min(1).describe('Docker image and version'),
		databaseName: z.string().min(1).describe('Name of the first database'),
		databaseUser: z.string().min(1).describe('User to make'),
		databasePassword: z
			.string()
			.regex(
				/^[A-Za-z0-9]{12,}$/,
				'At least 12 letters and digits, no other signs',
			)
			.describe(
				'Password of that user, which you choose. Keep it, because no reply shows it',
			),
		databaseRootPassword: z
			.string()
			.regex(
				/^[A-Za-z0-9]{12,}$/,
				'At least 12 letters and digits, no other signs',
			)
			.describe('Password of the root user, which you choose'),
		serverId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Remote server, from servers.list. Left out, the machine Dokploy runs on',
			),
	}),
	'notifications.createSlack': z
		.strictObject({
			name: z.string().min(1).describe('Name'),
			webhookUrl: z
				.url({ protocol: /^https$/ })
				.describe('Address of the incoming webhook'),
			channel: z.string().min(1).describe('Channel'),
			appDeploy: z
				.boolean()
				.optional()
				.describe('Tell about a finished deploy'),
			appBuildError: z
				.boolean()
				.optional()
				.describe('Tell about a failed build'),
			databaseBackup: z
				.boolean()
				.optional()
				.describe('Tell about a database backup'),
			volumeBackup: z
				.boolean()
				.optional()
				.describe('Tell about a volume backup'),
			dokployBackup: z
				.boolean()
				.optional()
				.describe('Tell about a backup of Dokploy itself'),
			dokployRestart: z
				.boolean()
				.optional()
				.describe('Tell when Dokploy restarts'),
			dockerCleanup: z
				.boolean()
				.optional()
				.describe('Tell about a Docker cleanup'),
			serverThreshold: z
				.boolean()
				.optional()
				.describe('Tell when a server uses too much memory or CPU'),
		})
		.refine(
			(v) =>
				v.appDeploy ||
				v.appBuildError ||
				v.databaseBackup ||
				v.volumeBackup ||
				v.dokployBackup ||
				v.dokployRestart ||
				v.dockerCleanup ||
				v.serverThreshold,
			'Set at least one event to true',
		),
	'notifications.createDiscord': z
		.strictObject({
			name: z.string().min(1).describe('Name'),
			webhookUrl: z
				.url({ protocol: /^https$/ })
				.describe('Address of the webhook'),
			decoration: z.boolean().optional().describe('Use emoji in the messages'),
			appDeploy: z
				.boolean()
				.optional()
				.describe('Tell about a finished deploy'),
			appBuildError: z
				.boolean()
				.optional()
				.describe('Tell about a failed build'),
			databaseBackup: z
				.boolean()
				.optional()
				.describe('Tell about a database backup'),
			volumeBackup: z
				.boolean()
				.optional()
				.describe('Tell about a volume backup'),
			dokployBackup: z
				.boolean()
				.optional()
				.describe('Tell about a backup of Dokploy itself'),
			dokployRestart: z
				.boolean()
				.optional()
				.describe('Tell when Dokploy restarts'),
			dockerCleanup: z
				.boolean()
				.optional()
				.describe('Tell about a Docker cleanup'),
			serverThreshold: z
				.boolean()
				.optional()
				.describe('Tell when a server uses too much memory or CPU'),
		})
		.refine(
			(v) =>
				v.appDeploy ||
				v.appBuildError ||
				v.databaseBackup ||
				v.volumeBackup ||
				v.dokployBackup ||
				v.dokployRestart ||
				v.dockerCleanup ||
				v.serverThreshold,
			'Set at least one event to true',
		),
	'notifications.delete': z.strictObject({
		notificationId: z
			.string()
			.min(1)
			.describe('Notification, from notifications.list'),
	}),
	'notifications.list': z.strictObject({}),
	'notifications.createCustom': z
		.strictObject({
			name: z.string().min(1).describe('Name'),
			endpoint: z
				.url({ protocol: /^https$/ })
				.describe('Address that gets a POST with JSON for each event'),
			headers: z
				.record(z.string(), z.string())
				.optional()
				.describe('Headers to send along'),
			appDeploy: z
				.boolean()
				.optional()
				.describe('Tell about a finished deploy'),
			appBuildError: z
				.boolean()
				.optional()
				.describe('Tell about a failed build'),
			databaseBackup: z
				.boolean()
				.optional()
				.describe('Tell about a database backup'),
			volumeBackup: z
				.boolean()
				.optional()
				.describe('Tell about a volume backup'),
			dokployBackup: z
				.boolean()
				.optional()
				.describe('Tell about a backup of Dokploy itself'),
			dokployRestart: z
				.boolean()
				.optional()
				.describe('Tell when Dokploy restarts'),
			dockerCleanup: z
				.boolean()
				.optional()
				.describe('Tell about a Docker cleanup'),
			serverThreshold: z
				.boolean()
				.optional()
				.describe('Tell when a server uses too much memory or CPU'),
		})
		.refine(
			(v) =>
				v.appDeploy ||
				v.appBuildError ||
				v.databaseBackup ||
				v.volumeBackup ||
				v.dokployBackup ||
				v.dokployRestart ||
				v.dockerCleanup ||
				v.serverThreshold,
			'Set at least one event to true',
		),
	'ports.create': z.strictObject({
		applicationId: z
			.string()
			.min(1)
			.describe('Application, from applications.search'),
		publishedPort: z
			.number()
			.int()
			.min(1)
			.max(65535)
			.describe('Port on the server'),
		targetPort: z
			.number()
			.int()
			.min(1)
			.max(65535)
			.describe('Port in the container'),
		protocol: z.enum(['tcp', 'udp']).describe('Protocol'),
		publishMode: z
			.enum(['ingress', 'host'])
			.describe(
				'ingress opens it on every machine of the swarm, host only where the container runs',
			),
	}),
	'ports.delete': z.strictObject({
		portId: z
			.string()
			.min(1)
			.describe('Port, from the ports of applications.get'),
	}),
	'databases.createPostgres': z.strictObject({
		name: z.string().min(1).describe('Name to show'),
		environmentId: z
			.string()
			.min(1)
			.describe('Environment it goes into, from environments.list'),
		description: z.string().min(1).optional().describe('What it is for'),
		dockerImage: z.string().min(1).describe('Docker image and version'),
		databaseName: z.string().min(1).describe('Name of the first database'),
		databaseUser: z.string().min(1).describe('User to make'),
		databasePassword: z
			.string()
			.regex(
				/^[A-Za-z0-9]{12,}$/,
				'At least 12 letters and digits, no other signs',
			)
			.describe(
				'Password of that user, which you choose. Keep it, because no reply shows it',
			),
		serverId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Remote server, from servers.list. Left out, the machine Dokploy runs on',
			),
	}),
	'databases.get': z.strictObject({
		type: z
			.enum(['postgres', 'mysql', 'mariadb', 'mongo', 'redis'])
			.describe('Kind of record'),
		databaseId: z.string().min(1).describe('Database, from databases.search'),
	}),
	'databases.start': z.strictObject({
		type: z
			.enum(['postgres', 'mysql', 'mariadb', 'mongo', 'redis'])
			.describe('Kind of database'),
		databaseId: z.string().min(1).describe('Database, from databases.search'),
	}),
	'databases.stop': z.strictObject({
		type: z
			.enum(['postgres', 'mysql', 'mariadb', 'mongo', 'redis'])
			.describe('Kind of database'),
		databaseId: z.string().min(1).describe('Database, from databases.search'),
	}),
	'databases.setExternalPort': z.strictObject({
		type: z
			.enum(['postgres', 'mysql', 'mariadb', 'mongo', 'redis'])
			.describe('Kind of database'),
		databaseId: z.string().min(1).describe('Database, from databases.search'),
		externalPort: z
			.number()
			.int()
			.min(1024)
			.max(65535)
			.nullable()
			.describe(
				'Port on the server that leads to the database. null closes it',
			),
	}),
	'databases.deploy': z.strictObject({
		type: z
			.enum(['postgres', 'mysql', 'mariadb', 'mongo', 'redis'])
			.describe('Kind of database'),
		databaseId: z.string().min(1).describe('Database, from databases.search'),
	}),
	'databases.delete': z.strictObject({
		type: z
			.enum(['postgres', 'mysql', 'mariadb', 'mongo', 'redis'])
			.describe('Kind of database'),
		databaseId: z.string().min(1).describe('Database, from databases.search'),
	}),
	'databases.setVariables': z
		.strictObject({
			type: z
				.enum(['postgres', 'mysql', 'mariadb', 'mongo', 'redis'])
				.describe('Kind of database'),
			databaseId: z.string().min(1).describe('Database, from databases.search'),
			set: z
				.record(variable, z.string())
				.optional()
				.describe(
					'Variables to add or change, as names with values. A value can span several lines',
				),
			remove: z
				.array(variable)
				.min(1)
				.optional()
				.describe('Names of variables to take away'),
		})
		.refine(
			(v) => Object.keys(v.set ?? {}).length > 0 || v.remove !== undefined,
			'Give a variable to set or to remove',
		),
	'databases.restart': z.strictObject({
		type: z
			.enum(['postgres', 'mysql', 'mariadb', 'mongo', 'redis'])
			.describe('Kind of database'),
		databaseId: z.string().min(1).describe('Database, from databases.search'),
	}),
	'databases.update': z
		.strictObject({
			type: z
				.enum(['postgres', 'mysql', 'mariadb', 'mongo', 'redis'])
				.describe('Kind of database'),
			databaseId: z.string().min(1).describe('Database, from databases.search'),
			name: z.string().min(1).optional().describe('New name to show'),
			description: z
				.string()
				.min(1)
				.nullable()
				.optional()
				.describe('New description. null clears it'),
		})
		.refine(
			({ type: _t, databaseId: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'databases.setRunOptions': z
		.strictObject({
			type: z
				.enum(['postgres', 'mysql', 'mariadb', 'mongo', 'redis'])
				.describe('Kind of database'),
			databaseId: z.string().min(1).describe('Database, from databases.search'),
			dockerImage: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Docker image and version. A newer main version may not read the data of the old one',
				),
			command: z
				.string()
				.min(1)
				.nullable()
				.optional()
				.describe(
					'Command to start with, in place of the entrypoint of the image, split at every space. The official images need their entrypoint first, as in the example. For Redis it has to hold --requirepass with a password. null uses the one of the image',
				),
			memoryLimit: amount
				.nullable()
				.optional()
				.describe(
					'Most memory it can use, in bytes as text. null means no limit',
				),
			memoryReservation: amount
				.nullable()
				.optional()
				.describe('Memory kept free for it, in bytes as text. null keeps none'),
			cpuLimit: amount
				.nullable()
				.optional()
				.describe(
					'Most CPU it can use, as text in billionths of one processor, so 1000000000 is one. null means no limit',
				),
			cpuReservation: amount
				.nullable()
				.optional()
				.describe(
					'CPU kept free for it, as text in billionths of one processor. null keeps none',
				),
		})
		.refine(
			({ type: _t, databaseId: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'databases.changePassword': z.strictObject({
		type: z
			.enum(['postgres', 'mysql', 'mariadb', 'mongo', 'redis'])
			.describe('Kind of database'),
		databaseId: z.string().min(1).describe('Database, from databases.search'),
		password: z
			.string()
			.regex(
				/^[A-Za-z0-9]{12,}$/,
				'At least 12 letters and digits, no other signs',
			)
			.describe(
				'New password, which you choose. Keep it, because no reply shows it',
			),
	}),
	'databases.move': z.strictObject({
		type: z
			.enum(['postgres', 'mysql', 'mariadb', 'mongo', 'redis'])
			.describe('Kind of database'),
		databaseId: z.string().min(1).describe('Database, from databases.search'),
		targetEnvironmentId: z
			.string()
			.min(1)
			.describe('Environment to move it to, from environments.list'),
	}),
	'databases.rebuild': z.strictObject({
		type: z
			.enum(['postgres', 'mysql', 'mariadb', 'mongo', 'redis'])
			.describe('Kind of database'),
		databaseId: z.string().min(1).describe('Database, from databases.search'),
	}),
	'databases.search': z.strictObject({
		q: z
			.string()
			.min(1)
			.optional()
			.describe('Part of the name, container name or description'),
		name: z.string().min(1).optional().describe('Part of the name'),
		appName: z
			.string()
			.min(1)
			.optional()
			.describe(
				'The appName of the service, which is also the name of its container',
			),
		description: z
			.string()
			.min(1)
			.optional()
			.describe('Part of the description'),
		projectId: z
			.string()
			.min(1)
			.optional()
			.describe('Project, from projects.list'),
		environmentId: z
			.string()
			.min(1)
			.optional()
			.describe('Environment, from environments.list'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Most to give, up to 100. Left out, 20'),
		offset: z.number().int().min(0).optional().describe('How many to skip'),
		type: z
			.enum(['postgres', 'mysql', 'mariadb', 'mongo', 'redis'])
			.describe('Kind of record'),
	}),
	'databases.readLogs': z.strictObject({
		tail: z
			.number()
			.int()
			.min(1)
			.max(10000)
			.optional()
			.describe(
				'How many of the last lines to give, up to 10000. Left out, 100',
			),
		since: z
			.string()
			.regex(/^(all|\d+[smhd])$/, 'all, or a number with s, m, h or d')
			.optional()
			.describe('How far back: all, or a length such as 15m, 2h or 1d'),
		search: z
			.string()
			.regex(/^[\w .-]{1,500}$/, 'Only letters, digits, spaces, dots, _ and -')
			.optional()
			.describe('Only lines with this text'),
		type: z
			.enum(['postgres', 'mysql', 'mariadb', 'mongo', 'redis'])
			.describe('Kind of record'),
		databaseId: z.string().min(1).describe('Database, from databases.search'),
	}),
	'previews.list': z.strictObject({
		applicationId: z
			.string()
			.min(1)
			.describe('Application, from applications.search'),
	}),
	'previews.delete': z.strictObject({
		previewDeploymentId: z
			.string()
			.min(1)
			.describe('Preview, from previews.list'),
	}),
	'previews.redeploy': z.strictObject({
		previewDeploymentId: z
			.string()
			.min(1)
			.describe('Preview, from previews.list'),
		title: z
			.string()
			.min(1)
			.optional()
			.describe('Title in the list of deployments'),
		description: z
			.string()
			.min(1)
			.optional()
			.describe('Note in the list of deployments'),
	}),
	'projects.create': z.strictObject({
		name: z.string().min(1).describe('Name'),
		description: z.string().min(1).optional().describe('What it is for'),
	}),
	'projects.get': z.strictObject({
		projectId: z.string().min(1).describe('Project, from projects.list'),
	}),
	'projects.list': z.strictObject({}),
	'projects.delete': z.strictObject({
		projectId: z.string().min(1).describe('Project, from projects.list'),
	}),
	'projects.update': z
		.strictObject({
			projectId: z.string().min(1).describe('Project, from projects.list'),
			name: z.string().min(1).optional().describe('New name'),
			description: z
				.string()
				.min(1)
				.nullable()
				.optional()
				.describe('New description. null clears it'),
		})
		.refine(
			({ projectId: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'projects.setVariables': z
		.strictObject({
			projectId: z.string().min(1).describe('Project, from projects.list'),
			set: z
				.record(variable, z.string())
				.optional()
				.describe(
					'Variables to add or change, as names with values. A value can span several lines',
				),
			remove: z
				.array(variable)
				.min(1)
				.optional()
				.describe('Names of variables to take away'),
		})
		.refine(
			(v) => Object.keys(v.set ?? {}).length > 0 || v.remove !== undefined,
			'Give a variable to set or to remove',
		),
	'projects.duplicate': z.strictObject({
		sourceEnvironmentId: z
			.string()
			.min(1)
			.describe('Environment the services are in, from environments.list'),
		name: z.string().min(1).describe('Name of the new project'),
		description: z.string().min(1).optional().describe('What it is for'),
		selectedServices: z
			.array(
				z.strictObject({
					id: z.string().min(1).describe('Id of the service'),
					type: z
						.enum([
							'application',
							'compose',
							'mariadb',
							'mongo',
							'mysql',
							'postgres',
							'redis',
						])
						.describe('Kind of service'),
				}),
			)
			.min(1)
			.optional()
			.describe(
				'Services to copy. Left out, nothing but the empty project is made',
			),
	}),
	'redirects.create': z.strictObject({
		applicationId: z
			.string()
			.min(1)
			.describe('Application, from applications.search'),
		regex: z.string().min(1).describe('Pattern for the whole address'),
		replacement: z
			.string()
			.min(1)
			.describe('Address to send people to, with ${1} for the first group'),
		permanent: z
			.boolean()
			.describe(
				'true for a lasting redirect (308), which browsers remember, false for 307',
			),
	}),
	'redirects.delete': z.strictObject({
		redirectId: z
			.string()
			.min(1)
			.describe('Redirect, from the redirects of applications.get'),
	}),
	'databases.createRedis': z.strictObject({
		name: z.string().min(1).describe('Name to show'),
		environmentId: z
			.string()
			.min(1)
			.describe('Environment it goes into, from environments.list'),
		description: z.string().min(1).optional().describe('What it is for'),
		dockerImage: z.string().min(1).describe('Docker image and version'),
		databasePassword: z
			.string()
			.regex(
				/^[A-Za-z0-9]{12,}$/,
				'At least 12 letters and digits, no other signs',
			)
			.describe(
				'Password of that user, which you choose. Keep it, because no reply shows it',
			),
		serverId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Remote server, from servers.list. Left out, the machine Dokploy runs on',
			),
	}),
	'registries.create': z.strictObject({
		registryName: z.string().min(1).describe('Name'),
		username: z.string().min(1).describe('User'),
		password: z.string().min(1).describe('Password or token'),
		registryUrl: z
			.string()
			.min(1)
			.describe('Address of the registry, without https://'),
		imagePrefix: z
			.string()
			.min(1)
			.nullable()
			.optional()
			.describe('Name put before the image names, such as your account'),
	}),
	'registries.delete': z.strictObject({
		registryId: z.string().min(1).describe('Registry, from registries.list'),
	}),
	'registries.list': z.strictObject({}),
	'logins.create': z.strictObject({
		applicationId: z
			.string()
			.min(1)
			.describe('Application, from applications.search'),
		username: z.string().min(1).describe('User name'),
		password: z.string().min(1).describe('Password'),
	}),
	'logins.delete': z.strictObject({
		securityId: z
			.string()
			.min(1)
			.describe('Login, from the security of applications.get'),
	}),
	'servers.get': z.strictObject({
		serverId: z.string().min(1).describe('Remote server, from servers.list'),
	}),
	'servers.list': z.strictObject({}),
	'maintenance.cleanImages': z.strictObject({
		serverId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Remote server, from servers.list. Left out, the machine Dokploy runs on',
			),
	}),
	'maintenance.cleanVolumes': z.strictObject({
		serverId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Remote server, from servers.list. Left out, the machine Dokploy runs on',
			),
	}),
	'maintenance.cleanContainers': z.strictObject({
		serverId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Remote server, from servers.list. Left out, the machine Dokploy runs on',
			),
	}),
	'maintenance.cleanBuildCache': z.strictObject({
		serverId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Remote server, from servers.list. Left out, the machine Dokploy runs on',
			),
	}),
	'server.getDiskUsage': z.strictObject({}),
	'server.getVersion': z.strictObject({}),
	'server.getHealth': z.strictObject({}),
	'sshKeys.list': z.strictObject({}),
	'nodes.list': z.strictObject({
		serverId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Remote server, from servers.list. Left out, the machine Dokploy runs on',
			),
	}),
	'containers.getStats': z.strictObject({
		serverId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Remote server, from servers.list. Left out, the machine Dokploy runs on',
			),
	}),
	'members.list': z.strictObject({}),
	'members.remove': z.strictObject({
		userId: z
			.string()
			.min(1)
			.describe('Person, from the userId of members.list'),
	}),
	'members.invite': z.strictObject({
		email: z.email().describe('Address of the person'),
		role: z
			.enum(['member', 'admin'])
			.describe(
				'member sees only the projects and services an admin opens for them in Dokploy under Settings > Users, admin manages everything',
			),
	}),
	'members.listInvitations': z.strictObject({}),
	'members.revokeInvitation': z.strictObject({
		email: z.email().describe('Address the invitation is for'),
	}),
	'members.setRole': z.strictObject({
		memberId: z.string().min(1).describe('Member, from the id of members.list'),
		role: z
			.enum(['member', 'admin'])
			.describe(
				'member sees only the projects and services an admin opens for them in Dokploy under Settings > Users, admin manages everything',
			),
	}),
	'schedules.create': z
		.strictObject({
			name: z.string().min(1).describe('Name'),
			applicationId: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Application whose container runs it, from applications.search',
				),
			composeId: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Compose service whose container runs it, from compose.search',
				),
			serviceName: z
				.string()
				.min(1)
				.optional()
				.describe('Service in the compose file, with composeId'),
			command: z.string().min(1).describe('Command to run in the container'),
			shellType: z
				.enum(['bash', 'sh'])
				.optional()
				.describe('Shell that runs it'),
			cronExpression: cron.describe('When it runs, in cron form'),
			timezone: z
				.string()
				.min(1)
				.optional()
				.describe('Time zone of the schedule. Left out, UTC'),
			description: z.string().min(1).optional().describe('What it is for'),
			enabled: z.boolean().describe('false saves it without starting it'),
		})
		.refine(
			(v) => (v.applicationId === undefined) !== (v.composeId === undefined),
			'Give applicationId or composeId, not both',
		)
		.refine(
			(v) =>
				v.composeId === undefined
					? v.serviceName === undefined
					: v.serviceName !== undefined,
			'A compose service needs serviceName, an application has none',
		),
	'schedules.update': z
		.strictObject({
			scheduleId: z.string().min(1).describe('Schedule, from schedules.list'),
			name: z.string().min(1).optional().describe('New name'),
			command: z
				.string()
				.min(1)
				.optional()
				.describe('New command to run in the container'),
			shellType: z
				.enum(['bash', 'sh'])
				.optional()
				.describe('Shell that runs it'),
			cronExpression: cron.optional().describe('New times, in cron form'),
			timezone: z
				.string()
				.min(1)
				.optional()
				.describe('Time zone of the schedule'),
			description: z
				.string()
				.min(1)
				.nullable()
				.optional()
				.describe('New description. null clears it'),
			enabled: z
				.boolean()
				.optional()
				.describe('false stops it without deleting it'),
		})
		.refine(
			({ scheduleId: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'schedules.delete': z.strictObject({
		scheduleId: z.string().min(1).describe('Schedule, from schedules.list'),
	}),
	'schedules.list': z.strictObject({
		id: z.string().min(1).describe('Id of the record the runs belong to'),
		scheduleType: z
			.enum(['application', 'compose', 'server', 'dokploy-server'])
			.describe('What the schedule belongs to'),
	}),
	'schedules.get': z.strictObject({
		scheduleId: z.string().min(1).describe('Schedule, from schedules.list'),
	}),
	'schedules.run': z.strictObject({
		scheduleId: z.string().min(1).describe('Schedule, from schedules.list'),
	}),
	'rollbacks.run': z.strictObject({
		applicationId: z
			.string()
			.min(1)
			.describe('Application, from applications.search'),
		rollbackId: z
			.string()
			.min(1)
			.describe(
				'The rollbackId of a deployment in deployments.listByApplication',
			),
		acceptMissing: z
			.boolean()
			.optional()
			.describe(
				'true rolls back although the app has files from Dokploy or arguments, which the earlier version then starts without. Left out, such an app is refused',
			),
	}),
	'volumeBackups.list': z.strictObject({
		id: z.string().min(1).describe('Id of the record the runs belong to'),
		volumeBackupType: z
			.enum([
				'application',
				'compose',
				'postgres',
				'mysql',
				'mariadb',
				'mongo',
				'redis',
			])
			.describe('Kind of service'),
	}),
	'volumeBackups.create': z.strictObject({
		serviceType: z
			.enum([
				'application',
				'compose',
				'postgres',
				'mysql',
				'mariadb',
				'mongo',
				'redis',
			])
			.describe('Kind of service'),
		serviceId: z.string().min(1).describe('Id of that service'),
		name: z.string().min(1).describe('Name'),
		volumeName: z.string().min(1).describe('Volume to save, from mounts.list'),
		serviceName: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Service in the compose file that turnOff stops, for a compose service',
			),
		prefix: z.string().min(1).describe('Folder in the storage'),
		cronExpression: cron.describe('When it runs, in cron form'),
		destinationId: z
			.string()
			.min(1)
			.describe('Storage for the files, from destinations.list'),
		enabled: z.boolean().describe('false saves it without starting it'),
		turnOff: z
			.boolean()
			.describe(
				'Stop the service while its volume is saved. Works for applications, and for compose services with a serviceName. Refused for databases',
			),
		keepLatestCount: z
			.number()
			.int()
			.min(1)
			.nullable()
			.describe(
				'How many files to keep. After each run older ones are deleted from the storage. null keeps all',
			),
	}),
	'volumeBackups.get': z.strictObject({
		volumeBackupId: z
			.string()
			.min(1)
			.describe('Volume backup, from volumeBackups.list'),
	}),
	'volumeBackups.delete': z.strictObject({
		volumeBackupId: z
			.string()
			.min(1)
			.describe('Volume backup, from volumeBackups.list'),
	}),
	'volumeBackups.update': z
		.strictObject({
			volumeBackupId: z
				.string()
				.min(1)
				.describe('Volume backup, from volumeBackups.list'),
			name: z.string().min(1).optional().describe('New name'),
			prefix: z.string().min(1).optional().describe('Folder in the storage'),
			cronExpression: cron.optional().describe('New times, in cron form'),
			destinationId: z
				.string()
				.min(1)
				.optional()
				.describe('Storage for the files, from destinations.list'),
			enabled: z
				.boolean()
				.optional()
				.describe('false stops it without deleting it'),
			turnOff: z
				.boolean()
				.optional()
				.describe(
					'Stop the service while its volume is saved. Works for applications, and for compose services with a serviceName. Refused for databases',
				),
			keepLatestCount: z
				.number()
				.int()
				.min(1)
				.nullable()
				.optional()
				.describe(
					'How many files to keep. After each run older ones are deleted from the storage. null keeps all',
				),
		})
		.refine(
			({ volumeBackupId: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'volumeBackups.run': z.strictObject({
		volumeBackupId: z
			.string()
			.min(1)
			.describe('Volume backup, from volumeBackups.list'),
	}),
	'environments.create': z.strictObject({
		name: z.string().min(1).describe('Name. production is taken'),
		projectId: z.string().min(1).describe('Project, from projects.list'),
		description: z.string().min(1).optional().describe('What it is for'),
	}),
	'environments.get': z.strictObject({
		environmentId: z
			.string()
			.min(1)
			.describe('Environment, from environments.list'),
	}),
	'environments.list': z.strictObject({
		projectId: z.string().min(1).describe('Project, from projects.list'),
	}),
	'environments.delete': z.strictObject({
		environmentId: z
			.string()
			.min(1)
			.describe('Environment, from environments.list'),
	}),
	'environments.update': z
		.strictObject({
			environmentId: z
				.string()
				.min(1)
				.describe('Environment, from environments.list'),
			name: z
				.string()
				.min(1)
				.optional()
				.describe(
					'New name. The first environment of a project keeps its name',
				),
			description: z.string().min(1).optional().describe('New description'),
		})
		.refine(
			({ environmentId: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'environments.setVariables': z
		.strictObject({
			environmentId: z
				.string()
				.min(1)
				.describe('Environment, from environments.list'),
			set: z
				.record(variable, z.string())
				.optional()
				.describe(
					'Variables to add or change, as names with values. A value can span several lines',
				),
			remove: z
				.array(variable)
				.min(1)
				.optional()
				.describe('Names of variables to take away'),
		})
		.refine(
			(v) => Object.keys(v.set ?? {}).length > 0 || v.remove !== undefined,
			'Give a variable to set or to remove',
		),
	'tags.create': z.strictObject({
		name: z.string().min(1).describe('Name'),
		color: z
			.string()
			.regex(/^#[0-9a-f]{6}$/i)
			.optional()
			.describe('Colour'),
	}),
	'tags.list': z.strictObject({}),
	'tags.delete': z.strictObject({
		tagId: z.string().min(1).describe('Tag, from tags.list'),
	}),
	'tags.assign': z.strictObject({
		projectId: z.string().min(1).describe('Project, from projects.list'),
		tagId: z.string().min(1).describe('Tag, from tags.list'),
	}),
	'tags.unassign': z.strictObject({
		projectId: z.string().min(1).describe('Project, from projects.list'),
		tagId: z.string().min(1).describe('Tag, from tags.list'),
	}),
};

export const dokployEndpointOutputSchemas = {
	'applications.create': z.looseObject({
		applicationId: text,
		name: text.nullish(),
		appName: text.nullish(),
		previewPort: count.nullish(),
		previewHttps: flag.nullish(),
		previewPath: text.nullish(),
		previewCertificateType: text.nullish(),
		previewLimit: count.nullish(),
		previewForwardAuthEnabled: flag.nullish(),
		isPreviewDeploymentsActive: flag.nullish(),
		previewRequireCollaboratorPermissions: flag.nullish(),
		previewIsolatedVolumes: flag.nullish(),
		rollbackActive: flag.nullish(),
		resourceLimitsOverride: flag.nullish(),
		refreshToken: text.nullish(),
		sourceType: text.nullish(),
		cleanCache: flag.nullish(),
		buildPath: text.nullish(),
		triggerType: text.nullish(),
		autoDeploy: flag.nullish(),
		gitlabBuildPath: text.nullish(),
		giteaBuildPath: text.nullish(),
		bitbucketBuildPath: text.nullish(),
		azureDevopsBuildPath: text.nullish(),
		enableSubmodules: flag.nullish(),
		dockerfile: text.nullish(),
		replicas: count.nullish(),
		applicationStatus: text.nullish(),
		buildType: text.nullish(),
		railpackVersion: text.nullish(),
		herokuVersion: text.nullish(),
		createEnvFile: flag.nullish(),
		createdAt: text.nullish(),
		environmentId: text.nullish(),
		networkIds: z.array(open).nullish(),
		detachDokployNetwork: flag.nullish(),
	}),
	'applications.get': z.looseObject({
		applicationId: text.nullish(),
		name: text.nullish(),
		appName: text.nullish(),
		description: text.nullish(),
		env: z.array(text).nullish(),
		previewPort: count.nullish(),
		previewHttps: flag.nullish(),
		previewPath: text.nullish(),
		previewCertificateType: text.nullish(),
		previewLimit: count.nullish(),
		previewForwardAuthEnabled: flag.nullish(),
		isPreviewDeploymentsActive: flag.nullish(),
		previewRequireCollaboratorPermissions: flag.nullish(),
		previewIsolatedVolumes: flag.nullish(),
		rollbackActive: flag.nullish(),
		buildArgs: z.array(text).nullish(),
		buildSecrets: z.array(text).nullish(),
		memoryLimit: text.nullish(),
		resourceLimitsOverride: flag.nullish(),
		refreshToken: text.nullish(),
		sourceType: text.nullish(),
		cleanCache: flag.nullish(),
		buildPath: text.nullish(),
		triggerType: text.nullish(),
		autoDeploy: flag.nullish(),
		gitlabBuildPath: text.nullish(),
		giteaBuildPath: text.nullish(),
		bitbucketBuildPath: text.nullish(),
		azureDevopsBuildPath: text.nullish(),
		dockerImage: text.nullish(),
		enableSubmodules: flag.nullish(),
		dockerfile: text.nullish(),
		replicas: count.nullish(),
		applicationStatus: text.nullish(),
		buildType: text.nullish(),
		railpackVersion: text.nullish(),
		herokuVersion: text.nullish(),
		createEnvFile: flag.nullish(),
		createdAt: text.nullish(),
		environmentId: text.nullish(),
		assignedTo: text.nullish(),
		networkIds: z.array(open).nullish(),
		detachDokployNetwork: flag.nullish(),
		environment: z
			.looseObject({
				environmentId: text.nullish(),
				name: text.nullish(),
				description: text.nullish(),
				createdAt: text.nullish(),
				env: z.array(text).nullish(),
				projectId: text.nullish(),
				assignedTo: text.nullish(),
				isDefault: flag.nullish(),
				project: z
					.looseObject({
						projectId: text.nullish(),
						name: text.nullish(),
						description: text.nullish(),
						createdAt: text.nullish(),
						organizationId: text.nullish(),
						env: z.array(text).nullish(),
						assignedTo: text.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		domains: z.array(open).nullish(),
		deployments: z
			.array(
				z.looseObject({
					deploymentId: text.nullish(),
					title: text.nullish(),
					description: text.nullish(),
					status: text.nullish(),
					logPath: text.nullish(),
					applicationId: text.nullish(),
					createdAt: text.nullish(),
					startedAt: text.nullish(),
					finishedAt: text.nullish(),
				}),
			)
			.nullish(),
		mounts: z
			.array(
				z.looseObject({
					mountId: text.nullish(),
					type: text.nullish(),
					filePath: text.nullish(),
					content: text.nullish(),
					serviceType: text.nullish(),
					mountPath: text.nullish(),
					applicationId: text.nullish(),
					volumeName: text.nullish(),
				}),
			)
			.nullish(),
		redirects: z
			.array(
				z.looseObject({
					redirectId: text.nullish(),
					regex: text.nullish(),
					replacement: text.nullish(),
					permanent: flag.nullish(),
					uniqueConfigKey: text.nullish(),
					createdAt: text.nullish(),
					applicationId: text.nullish(),
				}),
			)
			.nullish(),
		security: z
			.array(
				z.looseObject({
					securityId: text.nullish(),
					username: text.nullish(),
					password: text.nullish(),
					createdAt: text.nullish(),
					applicationId: text.nullish(),
				}),
			)
			.nullish(),
		ports: z
			.array(
				z.looseObject({
					portId: text.nullish(),
					publishedPort: count.nullish(),
					publishMode: text.nullish(),
					targetPort: count.nullish(),
					protocol: text.nullish(),
					applicationId: text.nullish(),
				}),
			)
			.nullish(),
		previewDeployments: z.array(open).nullish(),
		hasGitProviderAccess: flag.nullish(),
	}),
	'applications.reload': z.literal(true),
	'applications.delete': z.looseObject({
		applicationId: text,
		name: text.nullish(),
		appName: text.nullish(),
		description: text.nullish(),
		env: z.array(text).nullish(),
		previewPort: count.nullish(),
		previewHttps: flag.nullish(),
		previewPath: text.nullish(),
		previewCertificateType: text.nullish(),
		previewLimit: count.nullish(),
		previewForwardAuthEnabled: flag.nullish(),
		isPreviewDeploymentsActive: flag.nullish(),
		previewRequireCollaboratorPermissions: flag.nullish(),
		previewIsolatedVolumes: flag.nullish(),
		rollbackActive: flag.nullish(),
		buildArgs: z.array(text).nullish(),
		buildSecrets: z.array(text).nullish(),
		memoryLimit: text.nullish(),
		resourceLimitsOverride: flag.nullish(),
		refreshToken: text.nullish(),
		sourceType: text.nullish(),
		cleanCache: flag.nullish(),
		buildPath: text.nullish(),
		triggerType: text.nullish(),
		autoDeploy: flag.nullish(),
		gitlabBuildPath: text.nullish(),
		giteaBuildPath: text.nullish(),
		bitbucketBuildPath: text.nullish(),
		azureDevopsBuildPath: text.nullish(),
		dockerImage: text.nullish(),
		enableSubmodules: flag.nullish(),
		dockerfile: text.nullish(),
		replicas: count.nullish(),
		applicationStatus: text.nullish(),
		buildType: text.nullish(),
		railpackVersion: text.nullish(),
		herokuVersion: text.nullish(),
		createEnvFile: flag.nullish(),
		createdAt: text.nullish(),
		environmentId: text.nullish(),
		assignedTo: text.nullish(),
		networkIds: z.array(open).nullish(),
		detachDokployNetwork: flag.nullish(),
		environment: z
			.looseObject({
				environmentId: text.nullish(),
				name: text.nullish(),
				description: text.nullish(),
				createdAt: text.nullish(),
				env: z.array(text).nullish(),
				projectId: text.nullish(),
				assignedTo: text.nullish(),
				isDefault: flag.nullish(),
				project: z
					.looseObject({
						projectId: text.nullish(),
						name: text.nullish(),
						description: text.nullish(),
						createdAt: text.nullish(),
						organizationId: text.nullish(),
						env: z.array(text).nullish(),
						assignedTo: text.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		domains: z.array(open).nullish(),
		deployments: z
			.array(
				z.looseObject({
					deploymentId: text.nullish(),
					title: text.nullish(),
					description: text.nullish(),
					status: text.nullish(),
					logPath: text.nullish(),
					applicationId: text.nullish(),
					createdAt: text.nullish(),
					startedAt: text.nullish(),
					finishedAt: text.nullish(),
				}),
			)
			.nullish(),
		mounts: z
			.array(
				z.looseObject({
					mountId: text.nullish(),
					type: text.nullish(),
					filePath: text.nullish(),
					content: text.nullish(),
					serviceType: text.nullish(),
					mountPath: text.nullish(),
					applicationId: text.nullish(),
					volumeName: text.nullish(),
				}),
			)
			.nullish(),
		redirects: z.array(open).nullish(),
		security: z.array(open).nullish(),
		ports: z.array(open).nullish(),
		previewDeployments: z.array(open).nullish(),
	}),
	'applications.stop': z.looseObject({
		applicationId: text,
		name: text.nullish(),
		appName: text.nullish(),
		env: z.array(text).nullish(),
		previewPort: count.nullish(),
		previewHttps: flag.nullish(),
		previewPath: text.nullish(),
		previewCertificateType: text.nullish(),
		previewLimit: count.nullish(),
		previewForwardAuthEnabled: flag.nullish(),
		isPreviewDeploymentsActive: flag.nullish(),
		previewRequireCollaboratorPermissions: flag.nullish(),
		previewIsolatedVolumes: flag.nullish(),
		rollbackActive: flag.nullish(),
		resourceLimitsOverride: flag.nullish(),
		refreshToken: text.nullish(),
		sourceType: text.nullish(),
		cleanCache: flag.nullish(),
		buildPath: text.nullish(),
		triggerType: text.nullish(),
		autoDeploy: flag.nullish(),
		gitlabBuildPath: text.nullish(),
		giteaBuildPath: text.nullish(),
		bitbucketBuildPath: text.nullish(),
		azureDevopsBuildPath: text.nullish(),
		enableSubmodules: flag.nullish(),
		dockerfile: text.nullish(),
		replicas: count.nullish(),
		buildType: text.nullish(),
		railpackVersion: text.nullish(),
		herokuVersion: text.nullish(),
		createEnvFile: flag.nullish(),
		createdAt: text.nullish(),
		environmentId: text.nullish(),
		assignedTo: text.nullish(),
		networkIds: z.array(open).nullish(),
		detachDokployNetwork: flag.nullish(),
		environment: z
			.looseObject({
				environmentId: text.nullish(),
				name: text.nullish(),
				description: text.nullish(),
				createdAt: text.nullish(),
				env: z.array(text).nullish(),
				projectId: text.nullish(),
				assignedTo: text.nullish(),
				isDefault: flag.nullish(),
				project: z
					.looseObject({
						projectId: text.nullish(),
						name: text.nullish(),
						description: text.nullish(),
						createdAt: text.nullish(),
						organizationId: text.nullish(),
						env: z.array(text).nullish(),
						assignedTo: text.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		domains: z.array(open).nullish(),
		deployments: z
			.array(
				z.looseObject({
					deploymentId: text.nullish(),
					title: text.nullish(),
					description: text.nullish(),
					status: text.nullish(),
					logPath: text.nullish(),
					applicationId: text.nullish(),
					createdAt: text.nullish(),
					startedAt: text.nullish(),
					finishedAt: text.nullish(),
					rollbackId: text.nullish(),
				}),
			)
			.nullish(),
		mounts: z
			.array(
				z.looseObject({
					mountId: text.nullish(),
					type: text.nullish(),
					filePath: text.nullish(),
					content: text.nullish(),
					serviceType: text.nullish(),
					mountPath: text.nullish(),
					applicationId: text.nullish(),
				}),
			)
			.nullish(),
		redirects: z.array(open).nullish(),
		security: z.array(open).nullish(),
		ports: z.array(open).nullish(),
		previewDeployments: z.array(open).nullish(),
		args: z.array(text).nullish(),
		customGitUrl: text.nullish(),
		customGitBranch: text.nullish(),
		customGitBuildPath: text.nullish(),
		rollbackRegistryId: text.nullish(),
		rollbackRegistry: z
			.looseObject({
				registryId: text.nullish(),
				registryName: text.nullish(),
				username: text.nullish(),
				registryUrl: text.nullish(),
				createdAt: text.nullish(),
				registryType: text.nullish(),
				organizationId: text.nullish(),
			})
			.nullish(),
	}),
	'applications.start': z.looseObject({
		applicationId: text,
		name: text.nullish(),
		appName: text.nullish(),
		description: text.nullish(),
		env: z.array(text).nullish(),
		previewPort: count.nullish(),
		previewHttps: flag.nullish(),
		previewPath: text.nullish(),
		previewCertificateType: text.nullish(),
		previewLimit: count.nullish(),
		previewForwardAuthEnabled: flag.nullish(),
		isPreviewDeploymentsActive: flag.nullish(),
		previewRequireCollaboratorPermissions: flag.nullish(),
		previewIsolatedVolumes: flag.nullish(),
		rollbackActive: flag.nullish(),
		buildArgs: z.array(text).nullish(),
		buildSecrets: z.array(text).nullish(),
		memoryLimit: text.nullish(),
		resourceLimitsOverride: flag.nullish(),
		refreshToken: text.nullish(),
		sourceType: text.nullish(),
		cleanCache: flag.nullish(),
		buildPath: text.nullish(),
		triggerType: text.nullish(),
		autoDeploy: flag.nullish(),
		gitlabBuildPath: text.nullish(),
		giteaBuildPath: text.nullish(),
		bitbucketBuildPath: text.nullish(),
		azureDevopsBuildPath: text.nullish(),
		dockerImage: text.nullish(),
		enableSubmodules: flag.nullish(),
		dockerfile: text.nullish(),
		replicas: count.nullish(),
		buildType: text.nullish(),
		railpackVersion: text.nullish(),
		herokuVersion: text.nullish(),
		createEnvFile: flag.nullish(),
		createdAt: text.nullish(),
		environmentId: text.nullish(),
		assignedTo: text.nullish(),
		networkIds: z.array(open).nullish(),
		detachDokployNetwork: flag.nullish(),
		environment: z
			.looseObject({
				environmentId: text.nullish(),
				name: text.nullish(),
				description: text.nullish(),
				createdAt: text.nullish(),
				env: z.array(text).nullish(),
				projectId: text.nullish(),
				assignedTo: text.nullish(),
				isDefault: flag.nullish(),
				project: z
					.looseObject({
						projectId: text.nullish(),
						name: text.nullish(),
						description: text.nullish(),
						createdAt: text.nullish(),
						organizationId: text.nullish(),
						env: z.array(text).nullish(),
						assignedTo: text.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		domains: z.array(open).nullish(),
		deployments: z
			.array(
				z.looseObject({
					deploymentId: text.nullish(),
					title: text.nullish(),
					description: text.nullish(),
					status: text.nullish(),
					logPath: text.nullish(),
					applicationId: text.nullish(),
					createdAt: text.nullish(),
					startedAt: text.nullish(),
					finishedAt: text.nullish(),
				}),
			)
			.nullish(),
		mounts: z
			.array(
				z.looseObject({
					mountId: text.nullish(),
					type: text.nullish(),
					filePath: text.nullish(),
					content: text.nullish(),
					serviceType: text.nullish(),
					mountPath: text.nullish(),
					applicationId: text.nullish(),
					volumeName: text.nullish(),
				}),
			)
			.nullish(),
		redirects: z.array(open).nullish(),
		security: z.array(open).nullish(),
		ports: z
			.array(
				z.looseObject({
					portId: text.nullish(),
					publishedPort: count.nullish(),
					publishMode: text.nullish(),
					targetPort: count.nullish(),
					protocol: text.nullish(),
					applicationId: text.nullish(),
				}),
			)
			.nullish(),
		previewDeployments: z.array(open).nullish(),
		changed: flag.nullish(),
	}),
	'applications.redeploy': z.null(),
	'applications.setVariables': z.looseObject({ variables: z.array(text) }),
	'applications.setBuild': z.literal(true),
	'applications.setGithubRepository': z.literal(true).nullable(),
	'applications.setImage': z.literal(true),
	'applications.setGitRepository': z.literal(true),
	'applications.update': z.literal(true),
	'applications.setRunOptions': z.literal(true),
	'applications.deploy': z.null(),
	'applications.cancelQueued': z.null(),
	'applications.cancelBuild': z.null(),
	'applications.move': z.looseObject({
		applicationId: text,
		name: text.nullish(),
		appName: text.nullish(),
		watchPaths: z.array(text).nullish(),
		previewPort: count.nullish(),
		previewHttps: flag.nullish(),
		previewPath: text.nullish(),
		previewCertificateType: text.nullish(),
		previewLimit: count.nullish(),
		previewForwardAuthEnabled: flag.nullish(),
		isPreviewDeploymentsActive: flag.nullish(),
		previewRequireCollaboratorPermissions: flag.nullish(),
		previewIsolatedVolumes: flag.nullish(),
		rollbackActive: flag.nullish(),
		resourceLimitsOverride: flag.nullish(),
		refreshToken: text.nullish(),
		sourceType: text.nullish(),
		cleanCache: flag.nullish(),
		buildPath: text.nullish(),
		triggerType: text.nullish(),
		autoDeploy: flag.nullish(),
		gitlabBuildPath: text.nullish(),
		giteaBuildPath: text.nullish(),
		bitbucketBuildPath: text.nullish(),
		azureDevopsBuildPath: text.nullish(),
		customGitUrl: text.nullish(),
		customGitBranch: text.nullish(),
		customGitBuildPath: text.nullish(),
		enableSubmodules: flag.nullish(),
		dockerfile: text.nullish(),
		replicas: count.nullish(),
		applicationStatus: text.nullish(),
		buildType: text.nullish(),
		railpackVersion: text.nullish(),
		herokuVersion: text.nullish(),
		publishDirectory: text.nullish(),
		createEnvFile: flag.nullish(),
		createdAt: text.nullish(),
		environmentId: text.nullish(),
		assignedTo: text.nullish(),
		networkIds: z.array(open).nullish(),
		detachDokployNetwork: flag.nullish(),
	}),
	'applications.search': z.looseObject({
		items: z.array(
			z.looseObject({
				applicationId: text.nullish(),
				name: text.nullish(),
				appName: text.nullish(),
				description: text.nullish(),
				environmentId: text.nullish(),
				applicationStatus: text.nullish(),
				sourceType: text.nullish(),
				createdAt: text.nullish(),
			}),
		),
		total: count.nullish(),
	}),
	'applications.readLogs': text,
	'backups.create': z.looseObject({
		backupId: text,
		appName: text.nullish(),
		schedule: text.nullish(),
		enabled: flag.nullish(),
		database: text.nullish(),
		prefix: text.nullish(),
		destinationId: text.nullish(),
		keepLatestCount: count.nullish(),
		includeEncryptionKey: flag.nullish(),
		backupType: text.nullish(),
		databaseType: text.nullish(),
		postgresId: text.nullish(),
	}),
	'backups.get': z.looseObject({
		backupId: text.nullish(),
		appName: text.nullish(),
		schedule: text.nullish(),
		enabled: flag.nullish(),
		database: text.nullish(),
		prefix: text.nullish(),
		destinationId: text.nullish(),
		includeEncryptionKey: flag.nullish(),
		backupType: text.nullish(),
		databaseType: text.nullish(),
		postgresId: text.nullish(),
		postgres: z
			.looseObject({
				postgresId: text.nullish(),
				name: text.nullish(),
				appName: text.nullish(),
				databaseName: text.nullish(),
				databaseUser: text.nullish(),
				databasePassword: text.nullish(),
				dockerImage: text.nullish(),
				env: z.array(text).nullish(),
				memoryLimit: text.nullish(),
				resourceLimitsOverride: flag.nullish(),
				applicationStatus: text.nullish(),
				replicas: count.nullish(),
				createdAt: text.nullish(),
				environmentId: text.nullish(),
				assignedTo: text.nullish(),
				networkIds: z.array(open).nullish(),
				detachDokployNetwork: flag.nullish(),
			})
			.nullish(),
		destination: z
			.looseObject({
				destinationId: text.nullish(),
				name: text.nullish(),
				provider: text.nullish(),
				bucket: text.nullish(),
				region: text.nullish(),
				endpoint: text.nullish(),
				additionalFlags: z.array(open).nullish(),
				encryptionEnabled: flag.nullish(),
				organizationId: text.nullish(),
				createdAt: text.nullish(),
			})
			.nullish(),
	}),
	'backups.update': z.null(),
	'backups.delete': z.looseObject({
		backupId: text,
		appName: text.nullish(),
		schedule: text.nullish(),
		enabled: flag.nullish(),
		database: text.nullish(),
		prefix: text.nullish(),
		destinationId: text.nullish(),
		keepLatestCount: count.nullish(),
		includeEncryptionKey: flag.nullish(),
		backupType: text.nullish(),
		databaseType: text.nullish(),
		postgresId: text.nullish(),
	}),
	'backups.run': z.looseObject({ status: text, deploymentId: text }),
	'backups.listFiles': z.array(
		z.looseObject({
			Path: text.nullish(),
			Name: text.nullish(),
			Size: count.nullish(),
			ModTime: text.nullish(),
			IsDir: flag.nullish(),
		}),
	),
	'compose.create': z.looseObject({
		composeId: text,
		name: text.nullish(),
		appName: text.nullish(),
		composeFile: text.nullish(),
		refreshToken: text.nullish(),
		sourceType: text.nullish(),
		composeType: text.nullish(),
		autoDeploy: flag.nullish(),
		command: text.nullish(),
		createEnvFile: flag.nullish(),
		enableSubmodules: flag.nullish(),
		composePath: text.nullish(),
		suffix: text.nullish(),
		randomize: flag.nullish(),
		isolatedDeployment: flag.nullish(),
		isolatedDeploymentsVolume: flag.nullish(),
		pullImages: flag.nullish(),
		triggerType: text.nullish(),
		composeStatus: text.nullish(),
		resourceLimitsOverride: flag.nullish(),
		environmentId: text.nullish(),
		createdAt: text.nullish(),
		serviceNetworks: z.array(open).nullish(),
	}),
	'compose.get': z.looseObject({
		composeId: text.nullish(),
		name: text.nullish(),
		appName: text.nullish(),
		composeFile: text.nullish(),
		refreshToken: text.nullish(),
		sourceType: text.nullish(),
		composeType: text.nullish(),
		autoDeploy: flag.nullish(),
		command: text.nullish(),
		createEnvFile: flag.nullish(),
		enableSubmodules: flag.nullish(),
		composePath: text.nullish(),
		suffix: text.nullish(),
		randomize: flag.nullish(),
		isolatedDeployment: flag.nullish(),
		isolatedDeploymentsVolume: flag.nullish(),
		pullImages: flag.nullish(),
		triggerType: text.nullish(),
		composeStatus: text.nullish(),
		resourceLimitsOverride: flag.nullish(),
		environmentId: text.nullish(),
		assignedTo: text.nullish(),
		createdAt: text.nullish(),
		serviceNetworks: z.array(open).nullish(),
		environment: z
			.looseObject({
				environmentId: text.nullish(),
				name: text.nullish(),
				description: text.nullish(),
				createdAt: text.nullish(),
				env: z.array(text).nullish(),
				projectId: text.nullish(),
				assignedTo: text.nullish(),
				isDefault: flag.nullish(),
				project: z
					.looseObject({
						projectId: text.nullish(),
						name: text.nullish(),
						createdAt: text.nullish(),
						organizationId: text.nullish(),
						env: z.array(text).nullish(),
						assignedTo: text.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		deployments: z
			.array(
				z.looseObject({
					deploymentId: text.nullish(),
					title: text.nullish(),
					description: text.nullish(),
					status: text.nullish(),
					logPath: text.nullish(),
					composeId: text.nullish(),
					createdAt: text.nullish(),
					startedAt: text.nullish(),
					finishedAt: text.nullish(),
				}),
			)
			.nullish(),
		mounts: z.array(open).nullish(),
		domains: z.array(open).nullish(),
		backups: z.array(open).nullish(),
		hasGitProviderAccess: flag.nullish(),
	}),
	'compose.readFile': z.looseObject({ composeFile: text }),
	'compose.update': z.looseObject({
		composeId: text,
		name: text.nullish(),
		appName: text.nullish(),
		env: z.array(text).nullish(),
		composeFile: text.nullish(),
		refreshToken: text.nullish(),
		sourceType: text.nullish(),
		composeType: text.nullish(),
		autoDeploy: flag.nullish(),
		command: text.nullish(),
		createEnvFile: flag.nullish(),
		enableSubmodules: flag.nullish(),
		composePath: text.nullish(),
		suffix: text.nullish(),
		randomize: flag.nullish(),
		isolatedDeployment: flag.nullish(),
		isolatedDeploymentsVolume: flag.nullish(),
		pullImages: flag.nullish(),
		triggerType: text.nullish(),
		composeStatus: text.nullish(),
		resourceLimitsOverride: flag.nullish(),
		environmentId: text.nullish(),
		assignedTo: text.nullish(),
		createdAt: text.nullish(),
		serviceNetworks: z.array(open).nullish(),
	}),
	'compose.setOptions': z.looseObject({
		composeId: text,
		name: text.nullish(),
		appName: text.nullish(),
		env: z.array(text).nullish(),
		composeFile: text.nullish(),
		refreshToken: text.nullish(),
		sourceType: text.nullish(),
		composeType: text.nullish(),
		autoDeploy: flag.nullish(),
		command: text.nullish(),
		createEnvFile: flag.nullish(),
		enableSubmodules: flag.nullish(),
		composePath: text.nullish(),
		suffix: text.nullish(),
		randomize: flag.nullish(),
		isolatedDeployment: flag.nullish(),
		isolatedDeploymentsVolume: flag.nullish(),
		pullImages: flag.nullish(),
		triggerType: text.nullish(),
		composeStatus: text.nullish(),
		resourceLimitsOverride: flag.nullish(),
		environmentId: text.nullish(),
		assignedTo: text.nullish(),
		createdAt: text.nullish(),
		serviceNetworks: z.array(open).nullish(),
	}),
	'compose.setFile': z.looseObject({
		composeId: text,
		name: text.nullish(),
		appName: text.nullish(),
		env: z.array(text).nullish(),
		composeFile: text.nullish(),
		refreshToken: text.nullish(),
		sourceType: text.nullish(),
		composeType: text.nullish(),
		autoDeploy: flag.nullish(),
		command: text.nullish(),
		createEnvFile: flag.nullish(),
		enableSubmodules: flag.nullish(),
		composePath: text.nullish(),
		suffix: text.nullish(),
		randomize: flag.nullish(),
		isolatedDeployment: flag.nullish(),
		isolatedDeploymentsVolume: flag.nullish(),
		pullImages: flag.nullish(),
		triggerType: text.nullish(),
		composeStatus: text.nullish(),
		resourceLimitsOverride: flag.nullish(),
		environmentId: text.nullish(),
		assignedTo: text.nullish(),
		createdAt: text.nullish(),
		serviceNetworks: z.array(open).nullish(),
	}),
	'compose.setGitRepository': z.looseObject({
		composeId: text,
		name: text.nullish(),
		appName: text.nullish(),
		composeFile: text.nullish(),
		refreshToken: text.nullish(),
		sourceType: text.nullish(),
		composeType: text.nullish(),
		autoDeploy: flag.nullish(),
		customGitUrl: text.nullish(),
		customGitBranch: text.nullish(),
		command: text.nullish(),
		createEnvFile: flag.nullish(),
		enableSubmodules: flag.nullish(),
		composePath: text.nullish(),
		suffix: text.nullish(),
		randomize: flag.nullish(),
		isolatedDeployment: flag.nullish(),
		isolatedDeploymentsVolume: flag.nullish(),
		pullImages: flag.nullish(),
		triggerType: text.nullish(),
		composeStatus: text.nullish(),
		resourceLimitsOverride: flag.nullish(),
		environmentId: text.nullish(),
		assignedTo: text.nullish(),
		createdAt: text.nullish(),
		serviceNetworks: z.array(open).nullish(),
	}),
	'compose.setGithubRepository': z
		.looseObject({ composeId: z.string() })
		.nullable(),
	'compose.setVariables': z.looseObject({ variables: z.array(text) }),
	'compose.delete': z.looseObject({
		composeId: text,
		name: text.nullish(),
		appName: text.nullish(),
		env: z.array(text).nullish(),
		composeFile: text.nullish(),
		refreshToken: text.nullish(),
		sourceType: text.nullish(),
		composeType: text.nullish(),
		autoDeploy: flag.nullish(),
		command: text.nullish(),
		createEnvFile: flag.nullish(),
		enableSubmodules: flag.nullish(),
		composePath: text.nullish(),
		suffix: text.nullish(),
		randomize: flag.nullish(),
		isolatedDeployment: flag.nullish(),
		isolatedDeploymentsVolume: flag.nullish(),
		pullImages: flag.nullish(),
		triggerType: text.nullish(),
		composeStatus: text.nullish(),
		resourceLimitsOverride: flag.nullish(),
		environmentId: text.nullish(),
		assignedTo: text.nullish(),
		createdAt: text.nullish(),
		serviceNetworks: z.array(open).nullish(),
		environment: z
			.looseObject({
				environmentId: text.nullish(),
				name: text.nullish(),
				description: text.nullish(),
				createdAt: text.nullish(),
				env: z.array(text).nullish(),
				projectId: text.nullish(),
				assignedTo: text.nullish(),
				isDefault: flag.nullish(),
				project: z
					.looseObject({
						projectId: text.nullish(),
						name: text.nullish(),
						description: text.nullish(),
						createdAt: text.nullish(),
						organizationId: text.nullish(),
						env: z.array(text).nullish(),
						assignedTo: text.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		deployments: z
			.array(
				z.looseObject({
					deploymentId: text.nullish(),
					title: text.nullish(),
					description: text.nullish(),
					status: text.nullish(),
					logPath: text.nullish(),
					composeId: text.nullish(),
					createdAt: text.nullish(),
					startedAt: text.nullish(),
					finishedAt: text.nullish(),
				}),
			)
			.nullish(),
		mounts: z.array(open).nullish(),
		domains: z
			.array(
				z.looseObject({
					domainId: text.nullish(),
					host: text.nullish(),
					https: flag.nullish(),
					port: count.nullish(),
					path: text.nullish(),
					serviceName: text.nullish(),
					domainType: text.nullish(),
					uniqueConfigKey: text.nullish(),
					createdAt: text.nullish(),
					composeId: text.nullish(),
					certificateType: text.nullish(),
					internalPath: text.nullish(),
					stripPath: flag.nullish(),
					middlewares: z.array(open).nullish(),
					forwardAuthEnabled: flag.nullish(),
					enabled: flag.nullish(),
				}),
			)
			.nullish(),
		backups: z.array(open).nullish(),
	}),
	'compose.cancelQueued': z.looseObject({
		success: flag,
		message: text.nullish(),
	}),
	'compose.cancelBuild': z.null(),
	'compose.listServices': z.array(text),
	'compose.deploy': z.looseObject({
		success: flag.nullish(),
		message: text.nullish(),
		composeId: text,
	}),
	'compose.redeploy': z.looseObject({
		success: flag.nullish(),
		message: text.nullish(),
		composeId: text,
	}),
	'compose.stop': z.literal(true),
	'compose.start': z.literal(true),
	'compose.createFromTemplate': z.looseObject({
		composeId: text,
		name: text.nullish(),
		appName: text.nullish(),
		env: z.array(text).nullish(),
		composeFile: text.nullish(),
		refreshToken: text.nullish(),
		sourceType: text.nullish(),
		composeType: text.nullish(),
		autoDeploy: flag.nullish(),
		command: text.nullish(),
		createEnvFile: flag.nullish(),
		enableSubmodules: flag.nullish(),
		composePath: text.nullish(),
		suffix: text.nullish(),
		randomize: flag.nullish(),
		isolatedDeployment: flag.nullish(),
		isolatedDeploymentsVolume: flag.nullish(),
		pullImages: flag.nullish(),
		triggerType: text.nullish(),
		composeStatus: text.nullish(),
		resourceLimitsOverride: flag.nullish(),
		environmentId: text.nullish(),
		createdAt: text.nullish(),
		serviceNetworks: z.array(open).nullish(),
		skippedDomains: z.array(open).nullish(),
	}),
	'compose.listTemplates': z.array(
		z.looseObject({
			id: text.nullish(),
			name: text.nullish(),
			description: text.nullish(),
			version: text.nullish(),
			tags: z.array(text).nullish(),
		}),
	),
	'compose.move': z.looseObject({
		composeId: text,
		name: text.nullish(),
		appName: text.nullish(),
		composeFile: text.nullish(),
		refreshToken: text.nullish(),
		sourceType: text.nullish(),
		composeType: text.nullish(),
		autoDeploy: flag.nullish(),
		customGitUrl: text.nullish(),
		customGitBranch: text.nullish(),
		command: text.nullish(),
		createEnvFile: flag.nullish(),
		enableSubmodules: flag.nullish(),
		composePath: text.nullish(),
		suffix: text.nullish(),
		randomize: flag.nullish(),
		isolatedDeployment: flag.nullish(),
		isolatedDeploymentsVolume: flag.nullish(),
		pullImages: flag.nullish(),
		triggerType: text.nullish(),
		composeStatus: text.nullish(),
		resourceLimitsOverride: flag.nullish(),
		environmentId: text.nullish(),
		assignedTo: text.nullish(),
		createdAt: text.nullish(),
		serviceNetworks: z.array(open).nullish(),
	}),
	'compose.search': z.looseObject({
		items: z.array(
			z.looseObject({
				composeId: text.nullish(),
				name: text.nullish(),
				appName: text.nullish(),
				environmentId: text.nullish(),
				composeStatus: text.nullish(),
				sourceType: text.nullish(),
				createdAt: text.nullish(),
			}),
		),
		total: count.nullish(),
	}),
	'compose.readLogs': text,
	'deployments.listByApplication': z.array(
		z.looseObject({
			deploymentId: text.nullish(),
			title: text.nullish(),
			description: text.nullish(),
			status: text.nullish(),
			logPath: text.nullish(),
			applicationId: text.nullish(),
			createdAt: text.nullish(),
			startedAt: text.nullish(),
			finishedAt: text.nullish(),
			rollbackId: text.nullish(),
		}),
	),
	'deployments.listByCompose': z.array(
		z.looseObject({
			deploymentId: text.nullish(),
			title: text.nullish(),
			description: text.nullish(),
			status: text.nullish(),
			logPath: text.nullish(),
			composeId: text.nullish(),
			createdAt: text.nullish(),
			startedAt: text.nullish(),
			finishedAt: text.nullish(),
		}),
	),
	'deployments.listRecent': z.array(
		z.looseObject({
			deploymentId: text.nullish(),
			title: text.nullish(),
			description: text.nullish(),
			status: text.nullish(),
			logPath: text.nullish(),
			applicationId: text.nullish(),
			createdAt: text.nullish(),
			startedAt: text.nullish(),
			finishedAt: text.nullish(),
			application: z
				.looseObject({
					applicationId: text.nullish(),
					name: text.nullish(),
					appName: text.nullish(),
					environment: z
						.looseObject({
							environmentId: text.nullish(),
							name: text.nullish(),
							project: z
								.looseObject({
									projectId: text.nullish(),
									name: text.nullish(),
								})
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
		}),
	),
	'deployments.listQueue': z.array(
		z.looseObject({
			id: text.nullish(),
			name: text.nullish(),
			data: z
				.looseObject({
					applicationId: text.nullish(),
					titleLog: text.nullish(),
					descriptionLog: text.nullish(),
					type: text.nullish(),
					applicationType: text.nullish(),
					server: flag.nullish(),
				})
				.nullish(),
			timestamp: count.nullish(),
			processedOn: count.nullish(),
			state: text.nullish(),
			servicePath: z
				.looseObject({ href: text.nullish(), label: text.nullish() })
				.nullish(),
		}),
	),
	'deployments.listByType': z.array(
		z.looseObject({
			deploymentId: text.nullish(),
			title: text.nullish(),
			description: text.nullish(),
			status: text.nullish(),
			logPath: text.nullish(),
			createdAt: text.nullish(),
			startedAt: text.nullish(),
			finishedAt: text.nullish(),
			backupId: text.nullish(),
		}),
	),
	'deployments.readLogs': text,
	'destinations.create': z.looseObject({
		destinationId: text,
		name: text.nullish(),
		provider: text.nullish(),
		accessKey: text.nullish(),
		secretAccessKey: text.nullish(),
		bucket: text.nullish(),
		region: text.nullish(),
		endpoint: text.nullish(),
		additionalFlags: z.array(open).nullish(),
		encryptionEnabled: flag.nullish(),
		organizationId: text.nullish(),
		createdAt: text.nullish(),
	}),
	'destinations.list': z.array(
		z.looseObject({
			destinationId: text.nullish(),
			name: text.nullish(),
			provider: text.nullish(),
			accessKey: text.nullish(),
			secretAccessKey: text.nullish(),
			bucket: text.nullish(),
			region: text.nullish(),
			endpoint: text.nullish(),
			additionalFlags: z.array(open).nullish(),
			encryptionEnabled: flag.nullish(),
			organizationId: text.nullish(),
			createdAt: text.nullish(),
		}),
	),
	'destinations.delete': z.looseObject({
		destinationId: text,
		name: text.nullish(),
		provider: text.nullish(),
		accessKey: text.nullish(),
		secretAccessKey: text.nullish(),
		bucket: text.nullish(),
		region: text.nullish(),
		endpoint: text.nullish(),
		additionalFlags: z.array(open).nullish(),
		encryptionEnabled: flag.nullish(),
		organizationId: text.nullish(),
		createdAt: text.nullish(),
	}),
	'containers.list': z.array(
		z.looseObject({
			containerId: text.nullish(),
			name: text.nullish(),
			image: text.nullish(),
			ports: text.nullish(),
			state: text.nullish(),
			status: text.nullish(),
		}),
	),
	'containers.restart': z.null(),
	'containers.start': z.null(),
	'containers.stop': z.null(),
	'containers.remove': z.null(),
	'containers.get': z
		.looseObject({
			Id: text.nullish(),
			Name: text.nullish(),
			Created: text.nullish(),
			RestartCount: count.nullish(),
			image: text.nullish(),
			state: z
				.looseObject({
					Status: text.nullish(),
					Running: flag.nullish(),
					ExitCode: count.nullish(),
					OOMKilled: flag.nullish(),
					StartedAt: text.nullish(),
					FinishedAt: text.nullish(),
					Restarting: flag.nullish(),
				})
				.nullish(),
			health: text.nullish(),
			command: text.nullish(),
			workingDir: text.nullish(),
			variables: z.array(text).nullish(),
			ports: z.array(text).nullish(),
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
			memoryLimit: count.nullish(),
			cpuLimit: count.nullish(),
		})
		.nullable(),
	'containers.listByService': z.array(
		z.looseObject({
			containerId: text.nullish(),
			name: text.nullish(),
			state: text.nullish(),
			status: text.nullish(),
		}),
	),
	'domains.create': z.looseObject({
		domainId: text,
		host: text.nullish(),
		https: flag.nullish(),
		port: count.nullish(),
		path: text.nullish(),
		domainType: text.nullish(),
		uniqueConfigKey: text.nullish(),
		createdAt: text.nullish(),
		applicationId: text.nullish(),
		certificateType: text.nullish(),
		internalPath: text.nullish(),
		stripPath: flag.nullish(),
		middlewares: z.array(open).nullish(),
		forwardAuthEnabled: flag.nullish(),
		enabled: flag.nullish(),
		certificateConflicts: z.array(open).nullish(),
	}),
	'domains.listByApplication': z.array(
		z.looseObject({
			domainId: text.nullish(),
			host: text.nullish(),
			https: flag.nullish(),
			port: count.nullish(),
			path: text.nullish(),
			domainType: text.nullish(),
			uniqueConfigKey: text.nullish(),
			createdAt: text.nullish(),
			applicationId: text.nullish(),
			certificateType: text.nullish(),
			internalPath: text.nullish(),
			stripPath: flag.nullish(),
			middlewares: z.array(open).nullish(),
			forwardAuthEnabled: flag.nullish(),
			enabled: flag.nullish(),
			application: z
				.looseObject({
					applicationId: text.nullish(),
					appName: text.nullish(),
					name: text.nullish(),
				})
				.nullish(),
		}),
	),
	'domains.listByCompose': z.array(
		z.looseObject({
			domainId: text.nullish(),
			host: text.nullish(),
			https: flag.nullish(),
			port: count.nullish(),
			path: text.nullish(),
			serviceName: text.nullish(),
			domainType: text.nullish(),
			uniqueConfigKey: text.nullish(),
			createdAt: text.nullish(),
			composeId: text.nullish(),
			certificateType: text.nullish(),
			internalPath: text.nullish(),
			stripPath: flag.nullish(),
			middlewares: z.array(open).nullish(),
			forwardAuthEnabled: flag.nullish(),
			enabled: flag.nullish(),
			compose: z
				.looseObject({
					composeId: text.nullish(),
					appName: text.nullish(),
					name: text.nullish(),
				})
				.nullish(),
		}),
	),
	'domains.suggestHost': text,
	'domains.update': z.looseObject({
		domainId: text,
		host: text.nullish(),
		https: flag.nullish(),
		port: count.nullish(),
		path: text.nullish(),
		domainType: text.nullish(),
		uniqueConfigKey: text.nullish(),
		createdAt: text.nullish(),
		applicationId: text.nullish(),
		certificateType: text.nullish(),
		internalPath: text.nullish(),
		stripPath: flag.nullish(),
		middlewares: z.array(open).nullish(),
		forwardAuthEnabled: flag.nullish(),
		enabled: flag.nullish(),
		certificateConflicts: z.array(open).nullish(),
	}),
	'domains.get': z.looseObject({
		domainId: text.nullish(),
		host: text.nullish(),
		https: flag.nullish(),
		port: count.nullish(),
		path: text.nullish(),
		domainType: text.nullish(),
		uniqueConfigKey: text.nullish(),
		createdAt: text.nullish(),
		applicationId: text.nullish(),
		certificateType: text.nullish(),
		internalPath: text.nullish(),
		stripPath: flag.nullish(),
		middlewares: z.array(open).nullish(),
		forwardAuthEnabled: flag.nullish(),
		enabled: flag.nullish(),
		application: z
			.looseObject({
				applicationId: text.nullish(),
				appName: text.nullish(),
				name: text.nullish(),
			})
			.nullish(),
	}),
	'domains.delete': z.looseObject({
		domainId: text,
		host: text.nullish(),
		https: flag.nullish(),
		port: count.nullish(),
		path: text.nullish(),
		domainType: text.nullish(),
		uniqueConfigKey: text.nullish(),
		createdAt: text.nullish(),
		applicationId: text.nullish(),
		certificateType: text.nullish(),
		internalPath: text.nullish(),
		stripPath: flag.nullish(),
		middlewares: z.array(open).nullish(),
		forwardAuthEnabled: flag.nullish(),
		enabled: flag.nullish(),
	}),
	'domains.checkDns': z.looseObject({
		isValid: flag.nullish(),
		error: text.nullish(),
	}),
	'gitProviders.list': z.array(
		z.looseObject({
			gitProviderId: text.nullish(),
			name: text.nullish(),
			providerType: text.nullish(),
			createdAt: text.nullish(),
			organizationId: text.nullish(),
			userId: text.nullish(),
			sharedWithOrganization: flag.nullish(),
			gitea: z
				.looseObject({
					giteaId: text.nullish(),
					giteaUrl: text.nullish(),
					clientId: text.nullish(),
					isConfigured: flag.nullish(),
				})
				.nullish(),
			isOwner: flag.nullish(),
		}),
	),
	'gitProviders.listGithubRepositories': z.array(
		z.looseObject({
			id: count.nullish(),
			name: text.nullish(),
			full_name: text.nullish(),
			owner: z.looseObject({ login: text.nullish() }).nullish(),
			private: flag.nullish(),
			default_branch: text.nullish(),
			description: text.nullish(),
			pushed_at: text.nullish(),
		}),
	),
	'gitProviders.listGithubBranches': z.array(
		z.looseObject({ name: text.nullish(), protected: flag.nullish() }),
	),
	'databases.createMariadb': z.looseObject({
		mariadbId: text,
		name: text.nullish(),
		appName: text.nullish(),
		databaseName: text.nullish(),
		databaseUser: text.nullish(),
		databasePassword: text.nullish(),
		databaseRootPassword: text.nullish(),
		dockerImage: text.nullish(),
		resourceLimitsOverride: flag.nullish(),
		applicationStatus: text.nullish(),
		replicas: count.nullish(),
		createdAt: text.nullish(),
		environmentId: text.nullish(),
		networkIds: z.array(open).nullish(),
		detachDokployNetwork: flag.nullish(),
	}),
	'databases.createMongo': z.looseObject({
		mongoId: text,
		name: text.nullish(),
		appName: text.nullish(),
		databaseUser: text.nullish(),
		databasePassword: text.nullish(),
		dockerImage: text.nullish(),
		resourceLimitsOverride: flag.nullish(),
		applicationStatus: text.nullish(),
		replicas: count.nullish(),
		createdAt: text.nullish(),
		environmentId: text.nullish(),
		replicaSets: flag.nullish(),
		networkIds: z.array(open).nullish(),
		detachDokployNetwork: flag.nullish(),
	}),
	'mounts.create': z.looseObject({
		mountId: text,
		type: text.nullish(),
		filePath: text.nullish(),
		content: text.nullish(),
		serviceType: text.nullish(),
		mountPath: text.nullish(),
		applicationId: text.nullish(),
	}),
	'mounts.delete': z.looseObject({
		mountId: text,
		type: text.nullish(),
		volumeName: text.nullish(),
		serviceType: text.nullish(),
		mountPath: text.nullish(),
		applicationId: text.nullish(),
	}),
	'mounts.update': z.looseObject({
		mountId: text,
		type: text.nullish(),
		filePath: text.nullish(),
		content: text.nullish(),
		serviceType: text.nullish(),
		mountPath: text.nullish(),
		applicationId: text.nullish(),
		application: z
			.looseObject({
				appName: text.nullish(),
				environment: z
					.looseObject({
						project: z
							.looseObject({ organizationId: text.nullish() })
							.nullish(),
					})
					.nullish(),
			})
			.nullish(),
	}),
	'mounts.list': z.array(
		z.looseObject({
			mountId: text.nullish(),
			type: text.nullish(),
			filePath: text.nullish(),
			content: text.nullish(),
			serviceType: text.nullish(),
			mountPath: text.nullish(),
			applicationId: text.nullish(),
			volumeName: text.nullish(),
		}),
	),
	'databases.createMysql': z.looseObject({
		mysqlId: text,
		name: text.nullish(),
		appName: text.nullish(),
		databaseName: text.nullish(),
		databaseUser: text.nullish(),
		databasePassword: text.nullish(),
		databaseRootPassword: text.nullish(),
		dockerImage: text.nullish(),
		resourceLimitsOverride: flag.nullish(),
		applicationStatus: text.nullish(),
		replicas: count.nullish(),
		createdAt: text.nullish(),
		environmentId: text.nullish(),
		networkIds: z.array(open).nullish(),
		detachDokployNetwork: flag.nullish(),
	}),
	'notifications.createSlack': z.null(),
	'notifications.createDiscord': z.null(),
	'notifications.delete': z.looseObject({
		notificationId: text,
		name: text.nullish(),
		appDeploy: flag.nullish(),
		appBuildError: flag.nullish(),
		databaseBackup: flag.nullish(),
		volumeBackup: flag.nullish(),
		dokployRestart: flag.nullish(),
		dokployBackup: flag.nullish(),
		dockerCleanup: flag.nullish(),
		serverThreshold: flag.nullish(),
		notificationType: text.nullish(),
		createdAt: text.nullish(),
		discordId: text.nullish(),
		organizationId: text.nullish(),
	}),
	'notifications.list': z.array(
		z.looseObject({
			notificationId: text.nullish(),
			name: text.nullish(),
			appDeploy: flag.nullish(),
			appBuildError: flag.nullish(),
			databaseBackup: flag.nullish(),
			volumeBackup: flag.nullish(),
			dokployRestart: flag.nullish(),
			dokployBackup: flag.nullish(),
			dockerCleanup: flag.nullish(),
			serverThreshold: flag.nullish(),
			notificationType: text.nullish(),
			createdAt: text.nullish(),
			organizationId: text.nullish(),
			gotifyId: text.nullish(),
			gotify: z
				.looseObject({
					gotifyId: text.nullish(),
					serverUrl: text.nullish(),
					appToken: text.nullish(),
					priority: count.nullish(),
					decoration: flag.nullish(),
				})
				.nullish(),
			ntfyId: text.nullish(),
			ntfy: z
				.looseObject({
					ntfyId: text.nullish(),
					serverUrl: text.nullish(),
					topic: text.nullish(),
					accessToken: text.nullish(),
					priority: count.nullish(),
				})
				.nullish(),
			teamsId: text.nullish(),
			teams: z
				.looseObject({ teamsId: text.nullish(), webhookUrl: text.nullish() })
				.nullish(),
			telegramId: text.nullish(),
			telegram: z
				.looseObject({
					telegramId: text.nullish(),
					botToken: text.nullish(),
					chatId: text.nullish(),
					messageThreadId: text.nullish(),
				})
				.nullish(),
			pushoverId: text.nullish(),
			pushover: z
				.looseObject({
					pushoverId: text.nullish(),
					userKey: text.nullish(),
					apiToken: text.nullish(),
					priority: count.nullish(),
				})
				.nullish(),
		}),
	),
	'notifications.createCustom': z.null(),
	'ports.create': z.looseObject({
		portId: text,
		publishedPort: count.nullish(),
		publishMode: text.nullish(),
		targetPort: count.nullish(),
		protocol: text.nullish(),
		applicationId: text.nullish(),
	}),
	'ports.delete': z.looseObject({
		portId: text,
		publishedPort: count.nullish(),
		publishMode: text.nullish(),
		targetPort: count.nullish(),
		protocol: text.nullish(),
		applicationId: text.nullish(),
	}),
	'databases.createPostgres': z.looseObject({
		postgresId: text,
		name: text.nullish(),
		appName: text.nullish(),
		databaseName: text.nullish(),
		databaseUser: text.nullish(),
		databasePassword: text.nullish(),
		dockerImage: text.nullish(),
		resourceLimitsOverride: flag.nullish(),
		applicationStatus: text.nullish(),
		replicas: count.nullish(),
		createdAt: text.nullish(),
		environmentId: text.nullish(),
		networkIds: z.array(open).nullish(),
		detachDokployNetwork: flag.nullish(),
	}),
	'databases.get': z.looseObject({
		postgresId: text.nullish(),
		name: text.nullish(),
		appName: text.nullish(),
		databaseName: text.nullish(),
		databaseUser: text.nullish(),
		databasePassword: text.nullish(),
		dockerImage: text.nullish(),
		env: z.array(text).nullish(),
		memoryLimit: text.nullish(),
		resourceLimitsOverride: flag.nullish(),
		applicationStatus: text.nullish(),
		replicas: count.nullish(),
		createdAt: text.nullish(),
		environmentId: text.nullish(),
		assignedTo: text.nullish(),
		networkIds: z.array(open).nullish(),
		detachDokployNetwork: flag.nullish(),
		environment: z
			.looseObject({
				environmentId: text.nullish(),
				name: text.nullish(),
				description: text.nullish(),
				createdAt: text.nullish(),
				env: z.array(text).nullish(),
				projectId: text.nullish(),
				assignedTo: text.nullish(),
				isDefault: flag.nullish(),
				project: z
					.looseObject({
						projectId: text.nullish(),
						name: text.nullish(),
						description: text.nullish(),
						createdAt: text.nullish(),
						organizationId: text.nullish(),
						env: z.array(text).nullish(),
						assignedTo: text.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		mounts: z
			.array(
				z.looseObject({
					mountId: text.nullish(),
					type: text.nullish(),
					volumeName: text.nullish(),
					serviceType: text.nullish(),
					mountPath: text.nullish(),
					postgresId: text.nullish(),
				}),
			)
			.nullish(),
		backups: z
			.array(
				z.looseObject({
					backupId: text.nullish(),
					appName: text.nullish(),
					schedule: text.nullish(),
					enabled: flag.nullish(),
					database: text.nullish(),
					prefix: text.nullish(),
					destinationId: text.nullish(),
					keepLatestCount: count.nullish(),
					includeEncryptionKey: flag.nullish(),
					backupType: text.nullish(),
					databaseType: text.nullish(),
					postgresId: text.nullish(),
					destination: z
						.looseObject({
							destinationId: text.nullish(),
							name: text.nullish(),
							provider: text.nullish(),
							bucket: text.nullish(),
							region: text.nullish(),
							endpoint: text.nullish(),
							additionalFlags: z.array(open).nullish(),
							encryptionEnabled: flag.nullish(),
							organizationId: text.nullish(),
							createdAt: text.nullish(),
						})
						.nullish(),
					deployments: z.array(open).nullish(),
				}),
			)
			.nullish(),
		mysqlId: text.nullish(),
		mariadbId: text.nullish(),
		mongoId: text.nullish(),
		redisId: text.nullish(),
	}),
	'databases.start': z.looseObject({
		postgresId: text.nullish(),
		name: text,
		appName: text.nullish(),
		databaseName: text.nullish(),
		databaseUser: text.nullish(),
		databasePassword: text.nullish(),
		dockerImage: text.nullish(),
		env: z.array(text).nullish(),
		memoryLimit: text.nullish(),
		resourceLimitsOverride: flag.nullish(),
		replicas: count.nullish(),
		createdAt: text.nullish(),
		environmentId: text.nullish(),
		assignedTo: text.nullish(),
		networkIds: z.array(open).nullish(),
		detachDokployNetwork: flag.nullish(),
		environment: z
			.looseObject({
				environmentId: text.nullish(),
				name: text.nullish(),
				description: text.nullish(),
				createdAt: text.nullish(),
				env: z.array(text).nullish(),
				projectId: text.nullish(),
				assignedTo: text.nullish(),
				isDefault: flag.nullish(),
				project: z
					.looseObject({
						projectId: text.nullish(),
						name: text.nullish(),
						description: text.nullish(),
						createdAt: text.nullish(),
						organizationId: text.nullish(),
						env: z.array(text).nullish(),
						assignedTo: text.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		mounts: z
			.array(
				z.looseObject({
					mountId: text.nullish(),
					type: text.nullish(),
					volumeName: text.nullish(),
					serviceType: text.nullish(),
					mountPath: text.nullish(),
					postgresId: text.nullish(),
				}),
			)
			.nullish(),
		backups: z.array(open).nullish(),
		changed: flag.nullish(),
	}),
	'databases.stop': z.looseObject({
		postgresId: text.nullish(),
		name: text,
		appName: text.nullish(),
		databaseName: text.nullish(),
		databaseUser: text.nullish(),
		databasePassword: text.nullish(),
		dockerImage: text.nullish(),
		env: z.array(text).nullish(),
		memoryLimit: text.nullish(),
		resourceLimitsOverride: flag.nullish(),
		replicas: count.nullish(),
		createdAt: text.nullish(),
		environmentId: text.nullish(),
		assignedTo: text.nullish(),
		networkIds: z.array(open).nullish(),
		detachDokployNetwork: flag.nullish(),
		environment: z
			.looseObject({
				environmentId: text.nullish(),
				name: text.nullish(),
				description: text.nullish(),
				createdAt: text.nullish(),
				env: z.array(text).nullish(),
				projectId: text.nullish(),
				assignedTo: text.nullish(),
				isDefault: flag.nullish(),
				project: z
					.looseObject({
						projectId: text.nullish(),
						name: text.nullish(),
						description: text.nullish(),
						createdAt: text.nullish(),
						organizationId: text.nullish(),
						env: z.array(text).nullish(),
						assignedTo: text.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		mounts: z
			.array(
				z.looseObject({
					mountId: text.nullish(),
					type: text.nullish(),
					volumeName: text.nullish(),
					serviceType: text.nullish(),
					mountPath: text.nullish(),
					postgresId: text.nullish(),
				}),
			)
			.nullish(),
		backups: z.array(open).nullish(),
	}),
	'databases.setExternalPort': z.looseObject({
		postgresId: text.nullish(),
		name: text,
		appName: text.nullish(),
		databaseName: text.nullish(),
		databaseUser: text.nullish(),
		databasePassword: text.nullish(),
		dockerImage: text.nullish(),
		env: z.array(text).nullish(),
		externalPort: count.nullish(),
		memoryLimit: text.nullish(),
		resourceLimitsOverride: flag.nullish(),
		applicationStatus: text.nullish(),
		replicas: count.nullish(),
		createdAt: text.nullish(),
		environmentId: text.nullish(),
		assignedTo: text.nullish(),
		networkIds: z.array(open).nullish(),
		detachDokployNetwork: flag.nullish(),
		environment: z
			.looseObject({
				environmentId: text.nullish(),
				name: text.nullish(),
				description: text.nullish(),
				createdAt: text.nullish(),
				env: z.array(text).nullish(),
				projectId: text.nullish(),
				assignedTo: text.nullish(),
				isDefault: flag.nullish(),
				project: z
					.looseObject({
						projectId: text.nullish(),
						name: text.nullish(),
						description: text.nullish(),
						createdAt: text.nullish(),
						organizationId: text.nullish(),
						env: z.array(text).nullish(),
						assignedTo: text.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		mounts: z
			.array(
				z.looseObject({
					mountId: text.nullish(),
					type: text.nullish(),
					volumeName: text.nullish(),
					serviceType: text.nullish(),
					mountPath: text.nullish(),
					postgresId: text.nullish(),
				}),
			)
			.nullish(),
		backups: z.array(open).nullish(),
	}),
	'databases.deploy': z.looseObject({
		postgresId: text.nullish(),
		name: text,
		appName: text.nullish(),
		databaseName: text.nullish(),
		databaseUser: text.nullish(),
		databasePassword: text.nullish(),
		dockerImage: text.nullish(),
		resourceLimitsOverride: flag.nullish(),
		applicationStatus: text.nullish(),
		replicas: count.nullish(),
		createdAt: text.nullish(),
		environmentId: text.nullish(),
		assignedTo: text.nullish(),
		networkIds: z.array(open).nullish(),
		detachDokployNetwork: flag.nullish(),
		environment: z
			.looseObject({
				environmentId: text.nullish(),
				name: text.nullish(),
				description: text.nullish(),
				createdAt: text.nullish(),
				env: z.array(text).nullish(),
				projectId: text.nullish(),
				assignedTo: text.nullish(),
				isDefault: flag.nullish(),
				project: z
					.looseObject({
						projectId: text.nullish(),
						name: text.nullish(),
						createdAt: text.nullish(),
						organizationId: text.nullish(),
						env: z.array(text).nullish(),
						assignedTo: text.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		mounts: z
			.array(
				z.looseObject({
					mountId: text.nullish(),
					type: text.nullish(),
					volumeName: text.nullish(),
					serviceType: text.nullish(),
					mountPath: text.nullish(),
					postgresId: text.nullish(),
				}),
			)
			.nullish(),
		backups: z.array(open).nullish(),
		command: text.nullish(),
	}),
	'databases.delete': z.looseObject({
		name: text,
		appName: text.nullish(),
		description: text.nullish(),
		databaseName: text.nullish(),
		databaseUser: text.nullish(),
		databasePassword: text.nullish(),
		databaseRootPassword: text.nullish(),
		dockerImage: text.nullish(),
		env: z.array(text).nullish(),
		resourceLimitsOverride: flag.nullish(),
		applicationStatus: text.nullish(),
		replicas: count.nullish(),
		createdAt: text.nullish(),
		environmentId: text.nullish(),
		assignedTo: text.nullish(),
		networkIds: z.array(open).nullish(),
		detachDokployNetwork: flag.nullish(),
		environment: z
			.looseObject({
				environmentId: text.nullish(),
				name: text.nullish(),
				description: text.nullish(),
				createdAt: text.nullish(),
				env: z.array(text).nullish(),
				projectId: text.nullish(),
				assignedTo: text.nullish(),
				isDefault: flag.nullish(),
				project: z
					.looseObject({
						projectId: text.nullish(),
						name: text.nullish(),
						description: text.nullish(),
						createdAt: text.nullish(),
						organizationId: text.nullish(),
						env: z.array(text).nullish(),
						assignedTo: text.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		mounts: z
			.array(
				z.looseObject({
					mountId: text.nullish(),
					type: text.nullish(),
					volumeName: text.nullish(),
					serviceType: text.nullish(),
					mountPath: text.nullish(),
					mariadbId: text.nullish(),
				}),
			)
			.nullish(),
		backups: z.array(open).nullish(),
		mariadbId: text.nullish(),
	}),
	'databases.setVariables': z.looseObject({ variables: z.array(text) }),
	'databases.restart': z.literal(true),
	'databases.update': z.literal(true),
	'databases.setRunOptions': z.literal(true),
	'databases.changePassword': z.literal(true),
	'databases.move': z.looseObject({
		postgresId: text.nullish(),
		name: text,
		appName: text.nullish(),
		databaseName: text.nullish(),
		databaseUser: text.nullish(),
		databasePassword: text.nullish(),
		dockerImage: text.nullish(),
		env: z.array(text).nullish(),
		memoryLimit: text.nullish(),
		resourceLimitsOverride: flag.nullish(),
		applicationStatus: text.nullish(),
		replicas: count.nullish(),
		createdAt: text.nullish(),
		environmentId: text.nullish(),
		assignedTo: text.nullish(),
		networkIds: z.array(open).nullish(),
		detachDokployNetwork: flag.nullish(),
	}),
	'databases.rebuild': z.literal(true),
	'databases.search': z.looseObject({
		items: z.array(
			z.looseObject({
				name: text.nullish(),
				appName: text.nullish(),
				environmentId: text.nullish(),
				applicationStatus: text.nullish(),
				createdAt: text.nullish(),
				mariadbId: text.nullish(),
				postgresId: text.nullish(),
				mysqlId: text.nullish(),
				mongoId: text.nullish(),
				redisId: text.nullish(),
			}),
		),
		total: count.nullish(),
	}),
	'databases.readLogs': text,
	'previews.list': z.array(open),
	'previews.delete': z.literal(true).nullable(),
	'previews.redeploy': z.literal(true).nullable(),
	'projects.create': z.looseObject({
		project: z.looseObject({
			projectId: text.nullish(),
			name: text.nullish(),
			description: text.nullish(),
			createdAt: text.nullish(),
			organizationId: text.nullish(),
			env: z.array(text).nullish(),
			assignedTo: text.nullish(),
		}),
		environment: z
			.looseObject({
				environmentId: text.nullish(),
				name: text.nullish(),
				description: text.nullish(),
				createdAt: text.nullish(),
				env: z.array(text).nullish(),
				projectId: text.nullish(),
				assignedTo: text.nullish(),
				isDefault: flag.nullish(),
			})
			.nullish(),
	}),
	'projects.get': z.looseObject({
		projectId: text.nullish(),
		name: text.nullish(),
		createdAt: text.nullish(),
		organizationId: text.nullish(),
		env: z.array(text).nullish(),
		assignedTo: text.nullish(),
		environments: z
			.array(
				z.looseObject({
					environmentId: text.nullish(),
					name: text.nullish(),
					description: text.nullish(),
					createdAt: text.nullish(),
					env: z.array(text).nullish(),
					projectId: text.nullish(),
					assignedTo: text.nullish(),
					isDefault: flag.nullish(),
					applications: z
						.array(
							z.looseObject({
								name: text.nullish(),
								appName: text.nullish(),
								createdAt: text.nullish(),
								applicationStatus: text.nullish(),
								applicationId: text.nullish(),
								description: text.nullish(),
							}),
						)
						.nullish(),
					compose: z.array(open).nullish(),
					libsql: z.array(open).nullish(),
					mariadb: z.array(open).nullish(),
					mongo: z.array(open).nullish(),
					mysql: z.array(open).nullish(),
					postgres: z.array(open).nullish(),
					redis: z.array(open).nullish(),
				}),
			)
			.nullish(),
		projectTags: z.array(open).nullish(),
	}),
	'projects.list': z.array(
		z.looseObject({
			projectId: text.nullish(),
			name: text.nullish(),
			createdAt: text.nullish(),
			organizationId: text.nullish(),
			env: z.array(text).nullish(),
			assignedTo: text.nullish(),
			environments: z
				.array(
					z.looseObject({
						name: text.nullish(),
						environmentId: text.nullish(),
						isDefault: flag.nullish(),
						applications: z
							.array(
								z.looseObject({
									applicationId: text.nullish(),
									name: text.nullish(),
									applicationStatus: text.nullish(),
								}),
							)
							.nullish(),
						mariadb: z.array(open).nullish(),
						mongo: z.array(open).nullish(),
						mysql: z.array(open).nullish(),
						postgres: z.array(open).nullish(),
						redis: z
							.array(
								z.looseObject({
									redisId: text.nullish(),
									name: text.nullish(),
									applicationStatus: text.nullish(),
								}),
							)
							.nullish(),
						compose: z.array(open).nullish(),
						libsql: z.array(open).nullish(),
					}),
				)
				.nullish(),
			projectTags: z.array(open).nullish(),
			description: text.nullish(),
		}),
	),
	'projects.delete': z.looseObject({
		projectId: text,
		name: text.nullish(),
		description: text.nullish(),
		createdAt: text.nullish(),
		organizationId: text.nullish(),
		env: z.array(text).nullish(),
		assignedTo: text.nullish(),
	}),
	'projects.update': z.looseObject({
		projectId: text,
		name: text.nullish(),
		description: text.nullish(),
		createdAt: text.nullish(),
		organizationId: text.nullish(),
		env: z.array(text).nullish(),
		assignedTo: text.nullish(),
	}),
	'projects.setVariables': z.looseObject({ variables: z.array(text) }),
	'projects.duplicate': z.looseObject({
		environmentId: text,
		name: text.nullish(),
		description: text.nullish(),
		createdAt: text.nullish(),
		env: z.array(text).nullish(),
		projectId: text.nullish(),
		assignedTo: text.nullish(),
		isDefault: flag.nullish(),
	}),
	'redirects.create': z.literal(true),
	'redirects.delete': z.looseObject({
		redirectId: text,
		regex: text.nullish(),
		replacement: text.nullish(),
		permanent: flag.nullish(),
		uniqueConfigKey: text.nullish(),
		createdAt: text.nullish(),
		applicationId: text.nullish(),
	}),
	'databases.createRedis': z.looseObject({
		redisId: text,
		name: text.nullish(),
		appName: text.nullish(),
		databasePassword: text.nullish(),
		dockerImage: text.nullish(),
		resourceLimitsOverride: flag.nullish(),
		createdAt: text.nullish(),
		applicationStatus: text.nullish(),
		replicas: count.nullish(),
		environmentId: text.nullish(),
		networkIds: z.array(open).nullish(),
		detachDokployNetwork: flag.nullish(),
	}),
	'registries.create': z.looseObject({
		registryId: text,
		registryName: text.nullish(),
		username: text.nullish(),
		password: text.nullish(),
		registryUrl: text.nullish(),
		createdAt: text.nullish(),
		registryType: text.nullish(),
		organizationId: text.nullish(),
	}),
	'registries.delete': z.looseObject({
		registryId: text,
		registryName: text.nullish(),
		username: text.nullish(),
		registryUrl: text.nullish(),
		createdAt: text.nullish(),
		registryType: text.nullish(),
		organizationId: text.nullish(),
	}),
	'registries.list': z.array(
		z.looseObject({
			registryId: text.nullish(),
			registryName: text.nullish(),
			username: text.nullish(),
			registryUrl: text.nullish(),
			createdAt: text.nullish(),
			registryType: text.nullish(),
			organizationId: text.nullish(),
		}),
	),
	'logins.create': z.literal(true),
	'logins.delete': z.looseObject({
		securityId: text,
		username: text.nullish(),
		password: text.nullish(),
		createdAt: text.nullish(),
		applicationId: text.nullish(),
	}),
	'servers.get': z.looseObject({
		serverId: text.nullish(),
		name: text.nullish(),
		ipAddress: text.nullish(),
		port: count.nullish(),
		username: text.nullish(),
		appName: text.nullish(),
		enableDockerCleanup: flag.nullish(),
		telemetryProviderIds: z.array(open).nullish(),
		buildsConcurrency: count.nullish(),
		createdAt: text.nullish(),
		organizationId: text.nullish(),
		serverStatus: text.nullish(),
		serverType: text.nullish(),
		command: text.nullish(),
		sshKeyId: text.nullish(),
		deployments: z.array(open).nullish(),
		sshKey: z
			.looseObject({
				sshKeyId: text.nullish(),
				privateKey: text.nullish(),
				publicKey: text.nullish(),
				name: text.nullish(),
				createdAt: text.nullish(),
				organizationId: text.nullish(),
			})
			.nullish(),
		isCloudServer: flag.nullish(),
	}),
	'servers.list': z.array(
		z.looseObject({
			serverId: text.nullish(),
			name: text.nullish(),
			ipAddress: text.nullish(),
			port: count.nullish(),
			username: text.nullish(),
			appName: text.nullish(),
			enableDockerCleanup: flag.nullish(),
			telemetryProviderIds: z.array(open).nullish(),
			buildsConcurrency: count.nullish(),
			createdAt: text.nullish(),
			organizationId: text.nullish(),
			serverStatus: text.nullish(),
			serverType: text.nullish(),
			command: text.nullish(),
			sshKeyId: text.nullish(),
			totalSum: count.nullish(),
			isCloudServer: flag.nullish(),
		}),
	),
	'maintenance.cleanImages': z.literal(true),
	'maintenance.cleanVolumes': z.literal(true),
	'maintenance.cleanContainers': z.literal(true),
	'maintenance.cleanBuildCache': z.null(),
	'server.getDiskUsage': z.array(
		z.looseObject({
			type: text.nullish(),
			totalCount: count.nullish(),
			active: count.nullish(),
			size: text.nullish(),
			reclaimable: text.nullish(),
			sizeBytes: count.nullish(),
		}),
	),
	'server.getVersion': text,
	'server.getHealth': z.looseObject({
		postgres: z.looseObject({ status: text.nullish() }).nullish(),
		traefik: z
			.looseObject({ status: text.nullish(), message: text.nullish() })
			.nullish(),
	}),
	'sshKeys.list': z.array(
		z.looseObject({ sshKeyId: text.nullish(), name: text.nullish() }),
	),
	'nodes.list': z.array(
		z.looseObject({
			Availability: text.nullish(),
			EngineVersion: text.nullish(),
			Hostname: text.nullish(),
			ID: text.nullish(),
			ManagerStatus: text.nullish(),
			Self: flag.nullish(),
			Status: text.nullish(),
			TLSStatus: text.nullish(),
		}),
	),
	'containers.getStats': z.array(
		z.looseObject({
			BlockIO: text.nullish(),
			CPUPerc: text.nullish(),
			Container: text.nullish(),
			ID: text.nullish(),
			MemPerc: text.nullish(),
			MemUsage: text.nullish(),
			Name: text.nullish(),
			NetIO: text.nullish(),
		}),
	),
	'members.list': z.array(
		z.looseObject({
			id: text.nullish(),
			organizationId: text.nullish(),
			userId: text.nullish(),
			role: text.nullish(),
			createdAt: text.nullish(),
			isDefault: flag.nullish(),
			canCreateProjects: flag.nullish(),
			canAccessToSSHKeys: flag.nullish(),
			canCreateServices: flag.nullish(),
			canDeleteProjects: flag.nullish(),
			canDeleteServices: flag.nullish(),
			canAccessToDocker: flag.nullish(),
			canAccessToAPI: flag.nullish(),
			canAccessToGitProviders: flag.nullish(),
			canAccessToTraefikFiles: flag.nullish(),
			canDeleteEnvironments: flag.nullish(),
			canCreateEnvironments: flag.nullish(),
			accessedProjects: z.array(text).nullish(),
			accessedEnvironments: z.array(text).nullish(),
			accessedServices: z.array(text).nullish(),
			accessedGitProviders: z.array(open).nullish(),
			accessedServers: z.array(open).nullish(),
			user: z
				.looseObject({
					id: text.nullish(),
					firstName: text.nullish(),
					lastName: text.nullish(),
					email: text.nullish(),
					banned: flag.nullish(),
					twoFactorEnabled: flag.nullish(),
				})
				.nullish(),
		}),
	),
	'members.remove': z.null(),
	'members.invite': z.looseObject({
		email: text,
		role: text.nullish(),
		status: text,
		expiresAt: text.nullish(),
	}),
	'members.listInvitations': z.array(
		z.looseObject({
			email: text.nullish(),
			role: text.nullish(),
			status: text.nullish(),
			expiresAt: text.nullish(),
		}),
	),
	'members.revokeInvitation': z.looseObject({ withdrawn: count }),
	'members.setRole': z.literal(true),
	'schedules.create': z.looseObject({
		scheduleId: text,
		name: text.nullish(),
		cronExpression: text.nullish(),
		appName: text.nullish(),
		shellType: text.nullish(),
		scheduleType: text.nullish(),
		command: text.nullish(),
		applicationId: text.nullish(),
		enabled: flag.nullish(),
		createdAt: text.nullish(),
	}),
	'schedules.update': z.looseObject({
		scheduleId: text,
		name: text.nullish(),
		cronExpression: text.nullish(),
		appName: text.nullish(),
		shellType: text.nullish(),
		scheduleType: text.nullish(),
		command: text.nullish(),
		applicationId: text.nullish(),
		enabled: flag.nullish(),
		timezone: text.nullish(),
		createdAt: text.nullish(),
	}),
	'schedules.delete': z.literal(true),
	'schedules.list': z.array(
		z.looseObject({
			scheduleId: text.nullish(),
			name: text.nullish(),
			cronExpression: text.nullish(),
			appName: text.nullish(),
			shellType: text.nullish(),
			scheduleType: text.nullish(),
			command: text.nullish(),
			applicationId: text.nullish(),
			enabled: flag.nullish(),
			timezone: text.nullish(),
			createdAt: text.nullish(),
			application: z
				.looseObject({
					applicationId: text.nullish(),
					appName: text.nullish(),
					name: text.nullish(),
				})
				.nullish(),
			deployments: z.array(open).nullish(),
		}),
	),
	'schedules.get': z.looseObject({
		scheduleId: text.nullish(),
		name: text.nullish(),
		cronExpression: text.nullish(),
		appName: text.nullish(),
		shellType: text.nullish(),
		scheduleType: text.nullish(),
		command: text.nullish(),
		applicationId: text.nullish(),
		enabled: flag.nullish(),
		timezone: text.nullish(),
		createdAt: text.nullish(),
		application: z
			.looseObject({
				applicationId: text.nullish(),
				appName: text.nullish(),
				environment: z
					.looseObject({
						environmentId: text.nullish(),
						name: text.nullish(),
						description: text.nullish(),
						createdAt: text.nullish(),
						env: z.array(text).nullish(),
						projectId: text.nullish(),
						assignedTo: text.nullish(),
						isDefault: flag.nullish(),
						project: z
							.looseObject({
								projectId: text.nullish(),
								name: text.nullish(),
								description: text.nullish(),
								createdAt: text.nullish(),
								organizationId: text.nullish(),
								env: z.array(text).nullish(),
								assignedTo: text.nullish(),
							})
							.nullish(),
					})
					.nullish(),
			})
			.nullish(),
	}),
	'schedules.run': z.looseObject({
		status: text,
		deploymentId: text,
		logPath: text.nullish(),
	}),
	'rollbacks.run': z.null(),
	'volumeBackups.list': z.array(
		z.looseObject({
			volumeBackupId: text.nullish(),
			name: text.nullish(),
			volumeName: text.nullish(),
			prefix: text.nullish(),
			serviceType: text.nullish(),
			appName: text.nullish(),
			turnOff: flag.nullish(),
			cronExpression: text.nullish(),
			keepLatestCount: count.nullish(),
			enabled: flag.nullish(),
			applicationId: text.nullish(),
			createdAt: text.nullish(),
			destinationId: text.nullish(),
			application: z
				.looseObject({ applicationId: text.nullish(), appName: text.nullish() })
				.nullish(),
		}),
	),
	'volumeBackups.create': z.looseObject({
		volumeBackupId: text,
		name: text.nullish(),
		volumeName: text.nullish(),
		prefix: text.nullish(),
		serviceType: text.nullish(),
		appName: text.nullish(),
		turnOff: flag.nullish(),
		cronExpression: text.nullish(),
		keepLatestCount: count.nullish(),
		enabled: flag.nullish(),
		applicationId: text.nullish(),
		createdAt: text.nullish(),
		destinationId: text.nullish(),
	}),
	'volumeBackups.get': z.looseObject({
		volumeBackupId: text.nullish(),
		name: text.nullish(),
		volumeName: text.nullish(),
		prefix: text.nullish(),
		serviceType: text.nullish(),
		appName: text.nullish(),
		turnOff: flag.nullish(),
		cronExpression: text.nullish(),
		keepLatestCount: count.nullish(),
		enabled: flag.nullish(),
		applicationId: text.nullish(),
		createdAt: text.nullish(),
		destinationId: text.nullish(),
		application: z
			.looseObject({
				applicationId: text.nullish(),
				appName: text.nullish(),
				environment: z
					.looseObject({
						environmentId: text.nullish(),
						name: text.nullish(),
						description: text.nullish(),
						createdAt: text.nullish(),
						env: z.array(text).nullish(),
						projectId: text.nullish(),
						assignedTo: text.nullish(),
						isDefault: flag.nullish(),
						project: z
							.looseObject({
								projectId: text.nullish(),
								name: text.nullish(),
								description: text.nullish(),
								createdAt: text.nullish(),
								organizationId: text.nullish(),
								env: z.array(text).nullish(),
								assignedTo: text.nullish(),
							})
							.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		destination: z
			.looseObject({
				destinationId: text.nullish(),
				name: text.nullish(),
				provider: text.nullish(),
				bucket: text.nullish(),
				region: text.nullish(),
				endpoint: text.nullish(),
				additionalFlags: z.array(open).nullish(),
				encryptionEnabled: flag.nullish(),
				organizationId: text.nullish(),
				createdAt: text.nullish(),
			})
			.nullish(),
	}),
	'volumeBackups.delete': z.null(),
	'volumeBackups.update': z.looseObject({
		volumeBackupId: text,
		name: text.nullish(),
		volumeName: text.nullish(),
		prefix: text.nullish(),
		serviceType: text.nullish(),
		appName: text.nullish(),
		turnOff: flag.nullish(),
		cronExpression: text.nullish(),
		keepLatestCount: count.nullish(),
		enabled: flag.nullish(),
		applicationId: text.nullish(),
		createdAt: text.nullish(),
		destinationId: text.nullish(),
	}),
	'volumeBackups.run': z
		.looseObject({ status: text, deploymentId: text })
		.nullable(),
	'environments.create': z.looseObject({
		environmentId: text,
		name: text.nullish(),
		description: text.nullish(),
		createdAt: text.nullish(),
		env: z.array(text).nullish(),
		projectId: text.nullish(),
		assignedTo: text.nullish(),
		isDefault: flag.nullish(),
	}),
	'environments.get': z.looseObject({
		name: text.nullish(),
		description: text.nullish(),
		environmentId: text.nullish(),
		isDefault: flag.nullish(),
		projectId: text.nullish(),
		env: z.array(text).nullish(),
		applications: z
			.array(
				z.looseObject({
					name: text.nullish(),
					applicationId: text.nullish(),
					createdAt: text.nullish(),
					applicationStatus: text.nullish(),
					description: text.nullish(),
					domains: z.array(open).nullish(),
				}),
			)
			.nullish(),
		mariadb: z.array(open).nullish(),
		mongo: z.array(open).nullish(),
		mysql: z.array(open).nullish(),
		postgres: z.array(open).nullish(),
		redis: z.array(open).nullish(),
		compose: z.array(open).nullish(),
		libsql: z.array(open).nullish(),
		project: z
			.looseObject({
				projectId: text.nullish(),
				name: text.nullish(),
				createdAt: text.nullish(),
				organizationId: text.nullish(),
				env: z.array(text).nullish(),
				assignedTo: text.nullish(),
			})
			.nullish(),
	}),
	'environments.list': z.array(
		z.looseObject({
			name: text.nullish(),
			description: text.nullish(),
			environmentId: text.nullish(),
			isDefault: flag.nullish(),
			applications: z.array(open).nullish(),
			mariadb: z.array(open).nullish(),
			mongo: z.array(open).nullish(),
			mysql: z.array(open).nullish(),
			postgres: z.array(open).nullish(),
			redis: z.array(open).nullish(),
			compose: z.array(open).nullish(),
			libsql: z.array(open).nullish(),
			project: z
				.looseObject({
					projectId: text.nullish(),
					name: text.nullish(),
					description: text.nullish(),
					createdAt: text.nullish(),
					organizationId: text.nullish(),
					env: z.array(text).nullish(),
					assignedTo: text.nullish(),
				})
				.nullish(),
		}),
	),
	'environments.delete': z.looseObject({
		environmentId: text,
		name: text.nullish(),
		description: text.nullish(),
		createdAt: text.nullish(),
		env: z.array(text).nullish(),
		projectId: text.nullish(),
		assignedTo: text.nullish(),
		isDefault: flag.nullish(),
	}),
	'environments.update': z.looseObject({
		environmentId: text,
		name: text.nullish(),
		description: text.nullish(),
		createdAt: text.nullish(),
		env: z.array(text).nullish(),
		projectId: text.nullish(),
		assignedTo: text.nullish(),
		isDefault: flag.nullish(),
	}),
	'environments.setVariables': z.looseObject({ variables: z.array(text) }),
	'tags.create': z.looseObject({
		tagId: text,
		name: text.nullish(),
		color: text.nullish(),
		createdAt: text.nullish(),
		organizationId: text.nullish(),
	}),
	'tags.list': z.array(
		z.looseObject({
			tagId: text.nullish(),
			name: text.nullish(),
			color: text.nullish(),
			createdAt: text.nullish(),
			organizationId: text.nullish(),
		}),
	),
	'tags.delete': z.looseObject({ success: flag }),
	'tags.assign': z.looseObject({
		id: text.nullish(),
		projectId: text.nullish(),
		tagId: text,
	}),
	'tags.unassign': z.looseObject({ success: flag }),
};
