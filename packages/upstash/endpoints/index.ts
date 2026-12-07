import { endpoint } from '../client';
import { upstashEndpointSchemas as schemas } from './types';
export const endpoints = {
	redis: {
		list: endpoint(schemas['redis.list'], {
			method: 'GET',
			url: '/v2/redis/databases',
		}),
		get: endpoint(schemas['redis.get'], {
			method: 'GET',
			url: '/v2/redis/database/{id}',
			query: ['credentials'],
		}),
		delete: endpoint(schemas['redis.delete'], {
			method: 'DELETE',
			url: '/v2/redis/database/{id}',
		}),
		create: endpoint(schemas['redis.create'], {
			method: 'POST',
			url: '/v2/redis/database',
		}),
		rename: endpoint(schemas['redis.rename'], {
			method: 'POST',
			url: '/v2/redis/rename/{id}',
		}),
		resetPassword: endpoint(schemas['redis.resetPassword'], {
			method: 'POST',
			url: '/v2/redis/reset-password/{id}',
		}),
		enableTls: endpoint(schemas['redis.enableTls'], {
			method: 'POST',
			url: '/v2/redis/enable-tls/{id}',
		}),
		enableEviction: endpoint(schemas['redis.enableEviction'], {
			method: 'POST',
			url: '/v2/redis/enable-eviction/{id}',
		}),
		disableEviction: endpoint(schemas['redis.disableEviction'], {
			method: 'POST',
			url: '/v2/redis/disable-eviction/{id}',
		}),
		enableAutoUpgrade: endpoint(schemas['redis.enableAutoUpgrade'], {
			method: 'POST',
			url: '/v2/redis/enable-autoupgrade/{id}',
		}),
		disableAutoUpgrade: endpoint(schemas['redis.disableAutoUpgrade'], {
			method: 'POST',
			url: '/v2/redis/disable-autoupgrade/{id}',
		}),
		changePlan: endpoint(schemas['redis.changePlan'], {
			method: 'POST',
			url: '/v2/redis/{id}/change-plan',
		}),
		updateBudget: endpoint(schemas['redis.updateBudget'], {
			method: 'PATCH',
			url: '/v2/redis/update-budget/{id}',
		}),
		updateRegions: endpoint(schemas['redis.updateRegions'], {
			method: 'POST',
			url: '/v2/redis/update-regions/{id}',
		}),
		moveToTeam: endpoint(schemas['redis.moveToTeam'], {
			method: 'POST',
			url: '/v2/redis/move-to-team',
		}),
		stats: endpoint(schemas['redis.stats'], {
			method: 'GET',
			url: '/v2/redis/stats/{id}',
			query: ['period'],
		}),
		traffic: endpoint(schemas['redis.traffic'], {
			method: 'GET',
			url: '/v2/redis/traffic/{id}',
			query: ['period'],
		}),
		insights: endpoint(schemas['redis.insights'], {
			method: 'GET',
			url: '/v2/redis/insights/{id}',
			query: ['period', 'replica', 'by'],
		}),
	},
	backups: {
		getAnalysis: endpoint(schemas['backups.getAnalysis'], {
			method: 'GET',
			url: '/v2/redis/backup-analysis/{id}/{backupid}',
		}),
		analyze: endpoint(schemas['backups.analyze'], {
			method: 'POST',
			url: '/v2/redis/backup-analysis/{id}/{backupid}',
		}),
		list: endpoint(schemas['backups.list'], {
			method: 'GET',
			url: '/v2/redis/list-backup/{id}',
		}),
		create: endpoint(schemas['backups.create'], {
			method: 'POST',
			url: '/v2/redis/create-backup/{id}',
		}),
		delete: endpoint(schemas['backups.delete'], {
			method: 'DELETE',
			url: '/v2/redis/delete-backup/{id}/{backup_id}',
		}),
		restore: endpoint(schemas['backups.restore'], {
			method: 'POST',
			url: '/v2/redis/restore-backup/{id}',
		}),
		enableDaily: endpoint(schemas['backups.enableDaily'], {
			method: 'PATCH',
			url: '/v2/redis/enable-dailybackup/{id}',
		}),
		disableDaily: endpoint(schemas['backups.disableDaily'], {
			method: 'PATCH',
			url: '/v2/redis/disable-dailybackup/{id}',
		}),
	},
	teams: {
		list: endpoint(schemas['teams.list'], { method: 'GET', url: '/v2/teams' }),
		create: endpoint(schemas['teams.create'], {
			method: 'POST',
			url: '/v2/team',
		}),
		delete: endpoint(schemas['teams.delete'], {
			method: 'DELETE',
			url: '/v2/team/{id}',
		}),
		members: endpoint(schemas['teams.members'], {
			method: 'GET',
			url: '/v2/teams/{team_id}',
		}),
		addMember: endpoint(schemas['teams.addMember'], {
			method: 'POST',
			url: '/v2/teams/member',
		}),
		removeMember: endpoint(schemas['teams.removeMember'], {
			method: 'DELETE',
			url: '/v2/teams/member',
		}),
	},
	auditLogs: {
		list: endpoint(schemas['auditLogs.list'], {
			method: 'GET',
			url: '/auditlogs',
		}),
	},
	vector: {
		list: endpoint(schemas['vector.list'], {
			method: 'GET',
			url: '/v2/vector/index',
		}),
		create: endpoint(schemas['vector.create'], {
			method: 'POST',
			url: '/v2/vector/index',
		}),
		get: endpoint(schemas['vector.get'], {
			method: 'GET',
			url: '/v2/vector/index/{id}',
		}),
		delete: endpoint(schemas['vector.delete'], {
			method: 'DELETE',
			url: '/v2/vector/index/{id}',
		}),
		rename: endpoint(schemas['vector.rename'], {
			method: 'POST',
			url: '/v2/vector/index/{id}/rename',
		}),
		resetPasswords: endpoint(schemas['vector.resetPasswords'], {
			method: 'POST',
			url: '/v2/vector/index/{id}/reset-password',
		}),
		setPlan: endpoint(schemas['vector.setPlan'], {
			method: 'POST',
			url: '/v2/vector/index/{id}/setplan',
		}),
		transfer: endpoint(schemas['vector.transfer'], {
			method: 'POST',
			url: '/v2/vector/index/{id}/transfer',
		}),
		globalStats: endpoint(schemas['vector.globalStats'], {
			method: 'GET',
			url: '/v2/vector/index/stats',
		}),
		stats: endpoint(schemas['vector.stats'], {
			method: 'GET',
			url: '/v2/vector/index/{id}/stats',
			query: ['period'],
		}),
	},
	search: {
		list: endpoint(schemas['search.list'], {
			method: 'GET',
			url: '/v2/search',
		}),
		create: endpoint(schemas['search.create'], {
			method: 'POST',
			url: '/v2/search',
		}),
		get: endpoint(schemas['search.get'], {
			method: 'GET',
			url: '/v2/search/{id}',
		}),
		delete: endpoint(schemas['search.delete'], {
			method: 'DELETE',
			url: '/v2/search/{id}',
		}),
		globalStats: endpoint(schemas['search.globalStats'], {
			method: 'GET',
			url: '/v2/search/stats',
		}),
		stats: endpoint(schemas['search.stats'], {
			method: 'GET',
			url: '/v2/search/{id}/stats',
			query: ['period'],
		}),
		resetPassword: endpoint(schemas['search.resetPassword'], {
			method: 'POST',
			url: '/v2/search/{id}/reset-password',
		}),
		transfer: endpoint(schemas['search.transfer'], {
			method: 'POST',
			url: '/v2/search/{id}/transfer',
		}),
		rename: endpoint(schemas['search.rename'], {
			method: 'POST',
			url: '/v2/search/{id}/rename',
		}),
	},
	qstash: {
		list: endpoint(schemas['qstash.list'], {
			method: 'GET',
			url: '/v2/qstash/users',
		}),
		get: endpoint(schemas['qstash.get'], {
			method: 'GET',
			url: '/v2/qstash/user/{id}',
		}),
		resetToken: endpoint(schemas['qstash.resetToken'], {
			method: 'POST',
			url: '/v2/qstash/rotate-token/{id}',
		}),
		nextToken: endpoint(schemas['qstash.nextToken'], {
			method: 'POST',
			url: '/v2/qstash/next-token/{id}',
		}),
		rollToken: endpoint(schemas['qstash.rollToken'], {
			method: 'POST',
			url: '/v2/qstash/roll-token/{id}',
		}),
		setPlan: endpoint(schemas['qstash.setPlan'], {
			method: 'POST',
			url: '/v2/qstash/set-plan/{id}',
		}),
		stats: endpoint(schemas['qstash.stats'], {
			method: 'GET',
			url: '/v2/qstash/stats/{id}',
			query: ['period'],
		}),
		ipv4: endpoint(schemas['qstash.ipv4'], {
			method: 'GET',
			url: '/v2/qstash/ipv4',
		}),
		moveToTeam: endpoint(schemas['qstash.moveToTeam'], {
			method: 'POST',
			url: '/v2/qstash/move-to-team',
		}),
		updateBudget: endpoint(schemas['qstash.updateBudget'], {
			method: 'PATCH',
			url: '/v2/qstash/update-budget/{id}',
		}),
		enableProdPack: endpoint(schemas['qstash.enableProdPack'], {
			method: 'POST',
			url: '/v2/qstash/enable-prodpack/{id}',
		}),
		disableProdPack: endpoint(schemas['qstash.disableProdPack'], {
			method: 'POST',
			url: '/v2/qstash/disable-prodpack/{id}',
		}),
	},
} as const;

export const metadata = {
	'redis.list': {
		riskLevel: 'read',
		description: 'List the account’s Redis databases and their metadata',
	},
	'redis.get': {
		riskLevel: 'read',
		description: 'Get Redis database details with credentials hidden',
	},
	'redis.delete': {
		riskLevel: 'destructive',
		description: 'Delete a Redis database and its data',
		irreversible: true,
	},
	'redis.create': {
		riskLevel: 'destructive',
		description: 'Provision a Redis database in the selected region and plan',
	},
	'redis.rename': {
		riskLevel: 'write',
		description: 'Rename a Redis database',
	},
	'redis.resetPassword': {
		riskLevel: 'destructive',
		description:
			'Reset a Redis database password and return the credentials Upstash makes available',
		irreversible: true,
	},
	'redis.enableTls': {
		riskLevel: 'write',
		description: 'Enable TLS for connections to a Redis database',
	},
	'redis.enableEviction': {
		riskLevel: 'destructive',
		description:
			'Enable Redis eviction, allowing keys to be removed at the memory limit',
	},
	'redis.disableEviction': {
		riskLevel: 'write',
		description:
			'Disable key eviction when the Redis database reaches its memory limit',
	},
	'redis.enableAutoUpgrade': {
		riskLevel: 'destructive',
		description:
			'Allow Upstash to upgrade the Redis database plan automatically',
	},
	'redis.disableAutoUpgrade': {
		riskLevel: 'write',
		description: 'Turn off automatic Redis database plan upgrades',
	},
	'redis.changePlan': {
		riskLevel: 'destructive',
		description: 'Change the pricing plan for a Redis database',
	},
	'redis.updateBudget': {
		riskLevel: 'destructive',
		description: 'Set the monthly spending limit for a Redis database',
	},
	'redis.updateRegions': {
		riskLevel: 'destructive',
		description: 'Replace the read regions for a Redis database',
	},
	'redis.moveToTeam': {
		riskLevel: 'destructive',
		description: 'Transfer a Redis database to a team',
	},
	'redis.stats': {
		riskLevel: 'read',
		description: 'Read Redis usage and performance statistics for a period',
	},
	'redis.traffic': {
		riskLevel: 'read',
		description: 'Read traffic by source and destination for a Redis database',
	},
	'redis.insights': {
		riskLevel: 'read',
		description: 'Read Redis latency, throughput and replication metrics',
	},
	'backups.getAnalysis': {
		riskLevel: 'read',
		description: 'Get the status and report of a Redis backup analysis',
	},
	'backups.analyze': {
		riskLevel: 'destructive',
		description: 'Start the offline analysis of a completed Redis backup',
	},
	'backups.list': {
		riskLevel: 'read',
		description: 'List backups for a Redis database',
	},
	'backups.create': {
		riskLevel: 'destructive',
		description: 'Create a named backup of a Redis database',
	},
	'backups.delete': {
		riskLevel: 'destructive',
		description: 'Delete a Redis backup',
		irreversible: true,
	},
	'backups.restore': {
		riskLevel: 'destructive',
		description: 'Restore data from a Redis backup into a database',
		irreversible: true,
	},
	'backups.enableDaily': {
		riskLevel: 'destructive',
		description: 'Enable daily backups for a Redis database',
	},
	'backups.disableDaily': {
		riskLevel: 'destructive',
		description: 'Stop daily backups for a Redis database',
	},
	'teams.list': {
		riskLevel: 'read',
		description: 'List the teams accessible to the connected account',
	},
	'auditLogs.list': {
		riskLevel: 'read',
		description: 'Read the account audit log',
	},
	'teams.create': {
		riskLevel: 'write',
		description:
			'Create a team and choose whether to copy the account’s billing information',
	},
	'teams.delete': {
		riskLevel: 'destructive',
		description: 'Delete a team',
		irreversible: true,
	},
	'teams.members': {
		riskLevel: 'read',
		description: 'List a team’s members and their roles',
	},
	'teams.addMember': {
		riskLevel: 'destructive',
		description: 'Add a team member with the specified role',
	},
	'teams.removeMember': {
		riskLevel: 'destructive',
		description: 'Remove a member from a team',
	},
	'vector.list': {
		riskLevel: 'read',
		description: 'List the account’s Vector indexes',
	},
	'vector.create': {
		riskLevel: 'destructive',
		description:
			'Provision a Vector index with a region, dimension count and similarity function',
	},
	'vector.get': {
		riskLevel: 'read',
		description: 'Get a Vector index’s configuration and limits',
	},
	'vector.delete': {
		riskLevel: 'destructive',
		description: 'Delete a Vector index and its data',
		irreversible: true,
	},
	'vector.rename': { riskLevel: 'write', description: 'Rename a Vector index' },
	'vector.resetPasswords': {
		riskLevel: 'destructive',
		description: 'Reset the regular and read-only tokens for a Vector index',
		irreversible: true,
	},
	'vector.setPlan': {
		riskLevel: 'destructive',
		description: 'Change the pricing plan for a Vector index',
	},
	'vector.transfer': {
		riskLevel: 'destructive',
		description: 'Transfer a Vector index to another team',
	},
	'vector.globalStats': {
		riskLevel: 'read',
		description: 'Read account-wide Vector usage statistics',
	},
	'vector.stats': {
		riskLevel: 'read',
		description: 'Read usage and performance statistics for one Vector index',
	},
	'search.list': {
		riskLevel: 'read',
		description: 'List the account’s Search indexes',
	},
	'search.create': {
		riskLevel: 'destructive',
		description: 'Provision a Search index in the selected region and plan',
	},
	'search.get': {
		riskLevel: 'read',
		description: 'Get a Search index’s configuration and limits',
	},
	'search.delete': {
		riskLevel: 'destructive',
		description: 'Delete a Search index and its data',
		irreversible: true,
	},
	'search.globalStats': {
		riskLevel: 'read',
		description: 'Read account-wide Search usage statistics',
	},
	'search.stats': {
		riskLevel: 'read',
		description: 'Read usage and performance statistics for one Search index',
	},
	'search.resetPassword': {
		riskLevel: 'destructive',
		description: 'Reset the regular and read-only tokens for a Search index',
		irreversible: true,
	},
	'search.transfer': {
		riskLevel: 'destructive',
		description: 'Transfer a Search index to a team',
	},
	'search.rename': { riskLevel: 'write', description: 'Rename a Search index' },
	'qstash.list': {
		riskLevel: 'read',
		description: 'List QStash accounts and their limits',
	},
	'qstash.get': {
		riskLevel: 'read',
		description: 'Get the configuration and limits for one QStash account',
	},
	'qstash.resetToken': {
		riskLevel: 'destructive',
		description: 'Immediately replace the current QStash tokens',
		irreversible: true,
	},
	'qstash.nextToken': {
		riskLevel: 'destructive',
		description: 'Create or retrieve the next QStash token pair for rotation',
	},
	'qstash.rollToken': {
		riskLevel: 'destructive',
		description:
			'Activate the next QStash token pair and invalidate the current tokens',
		irreversible: true,
	},
	'qstash.setPlan': {
		riskLevel: 'destructive',
		description: 'Change the pricing plan for a QStash account',
	},
	'qstash.stats': {
		riskLevel: 'read',
		description:
			'Read usage statistics for a QStash account over a time period',
	},
	'qstash.ipv4': {
		riskLevel: 'read',
		description: 'List QStash outbound IPv4 address ranges',
	},
	'qstash.moveToTeam': {
		riskLevel: 'destructive',
		description: 'Transfer a QStash account to a team',
	},
	'qstash.updateBudget': {
		riskLevel: 'destructive',
		description: 'Set the monthly spending limit for a QStash account',
	},
	'qstash.enableProdPack': {
		riskLevel: 'destructive',
		description: 'Enable the QStash production pack',
	},
	'qstash.disableProdPack': {
		riskLevel: 'destructive',
		description: 'Disable the QStash production pack',
	},
} as const;
