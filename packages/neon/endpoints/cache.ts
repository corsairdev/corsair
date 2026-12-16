import type { NeonContext } from '../index';

/**
 * Which operations keep a local copy of what Neon returned (projects,
 * branches, databases, roles, compute endpoints, organizations, snapshots,
 * API keys), keyed by operation name.
 */
type CacheRule = {
	entity: string;
	idKeys: string[];
	listKeys?: string[];
	itemKeys?: string[];
	deleteInputKeys?: string[];
	omitKeys?: string[];
};

export const CACHE_RULES: Record<string, CacheRule> = {
	listProjects: {
		entity: 'projects',
		idKeys: ['id'],
		listKeys: ['projects'],
	},
	listSharedProjects: {
		entity: 'projects',
		idKeys: ['id'],
		listKeys: ['projects'],
	},
	getProject: { entity: 'projects', idKeys: ['id'], itemKeys: ['project'] },
	createProject: { entity: 'projects', idKeys: ['id'], itemKeys: ['project'] },
	updateProject: { entity: 'projects', idKeys: ['id'], itemKeys: ['project'] },
	deleteProject: {
		entity: 'projects',
		idKeys: ['id'],
		deleteInputKeys: ['project_id'],
	},
	listProjectBranches: {
		entity: 'branches',
		idKeys: ['id'],
		listKeys: ['branches'],
	},
	getProjectBranch: {
		entity: 'branches',
		idKeys: ['id'],
		itemKeys: ['branch'],
	},
	createProjectBranch: {
		entity: 'branches',
		idKeys: ['id'],
		itemKeys: ['branch'],
	},
	updateProjectBranch: {
		entity: 'branches',
		idKeys: ['id'],
		itemKeys: ['branch'],
	},
	deleteProjectBranch: {
		entity: 'branches',
		idKeys: ['id'],
		deleteInputKeys: ['branch_id'],
	},
	listProjectBranchDatabases: {
		entity: 'databases',
		idKeys: ['name', 'id'],
		listKeys: ['databases'],
	},
	getProjectBranchDatabase: {
		entity: 'databases',
		idKeys: ['name', 'id'],
		itemKeys: ['database'],
	},
	createProjectBranchDatabase: {
		entity: 'databases',
		idKeys: ['name', 'id'],
		itemKeys: ['database'],
	},
	updateProjectBranchDatabase: {
		entity: 'databases',
		idKeys: ['name', 'id'],
		itemKeys: ['database'],
	},
	deleteProjectBranchDatabase: {
		entity: 'databases',
		idKeys: ['name', 'id'],
		deleteInputKeys: ['database_name'],
	},
	listProjectBranchRoles: {
		entity: 'roles',
		idKeys: ['name'],
		listKeys: ['roles'],
	},
	getProjectBranchRole: {
		entity: 'roles',
		idKeys: ['name'],
		itemKeys: ['role'],
	},
	createProjectBranchRole: {
		entity: 'roles',
		idKeys: ['name'],
		itemKeys: ['role'],
	},
	deleteProjectBranchRole: {
		entity: 'roles',
		idKeys: ['name'],
		deleteInputKeys: ['role_name'],
	},
	listProjectEndpoints: {
		entity: 'computeEndpoints',
		idKeys: ['id'],
		listKeys: ['endpoints'],
	},
	getProjectEndpoint: {
		entity: 'computeEndpoints',
		idKeys: ['id'],
		itemKeys: ['endpoint'],
	},
	createProjectEndpoint: {
		entity: 'computeEndpoints',
		idKeys: ['id'],
		itemKeys: ['endpoint'],
	},
	updateProjectEndpoint: {
		entity: 'computeEndpoints',
		idKeys: ['id'],
		itemKeys: ['endpoint'],
	},
	deleteProjectEndpoint: {
		entity: 'computeEndpoints',
		idKeys: ['id'],
		deleteInputKeys: ['endpoint_id'],
	},
	getOrganization: {
		entity: 'organizations',
		idKeys: ['id'],
		itemKeys: ['organization'],
	},
	getCurrentUserOrganizations: {
		entity: 'organizations',
		idKeys: ['id'],
		listKeys: ['organizations'],
	},
	listSnapshots: {
		entity: 'snapshots',
		idKeys: ['id'],
		listKeys: ['snapshots'],
	},
	createSnapshot: {
		entity: 'snapshots',
		idKeys: ['id'],
		itemKeys: ['snapshot'],
	},
	updateSnapshot: {
		entity: 'snapshots',
		idKeys: ['id'],
		itemKeys: ['snapshot'],
	},
	deleteSnapshot: {
		entity: 'snapshots',
		idKeys: ['id'],
		deleteInputKeys: ['snapshot_id'],
	},
	listApiKeys: { entity: 'apiKeys', idKeys: ['id'] },
	createApiKey: {
		entity: 'apiKeys',
		idKeys: ['id'],
		// the create response is the only place neon returns the plaintext
		// token; never persist it in the local cache
		omitKeys: ['key'],
	},
	revokeApiKey: {
		entity: 'apiKeys',
		idKeys: ['id'],
		deleteInputKeys: ['key_id'],
	},
};

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function cacheItems(response: unknown, rule: CacheRule) {
	if (Array.isArray(response)) return response.filter(isRecord);
	if (!isRecord(response)) return [];

	for (const key of rule.listKeys ?? []) {
		const value = response[key];
		if (Array.isArray(value)) return value.filter(isRecord);
	}

	for (const key of rule.itemKeys ?? []) {
		const value = response[key];
		if (isRecord(value)) return [value];
	}

	return [response];
}

function cacheData(item: Record<string, unknown>, rule: CacheRule) {
	if (!rule.omitKeys?.length) return item;
	const data = { ...item };
	for (const key of rule.omitKeys) {
		delete data[key];
	}
	return data;
}

function cacheEntityId(item: Record<string, unknown>, rule: CacheRule) {
	for (const key of rule.idKeys) {
		const value = item[key];
		if (typeof value === 'string' && value.length > 0) return value;
		if (typeof value === 'number') return String(value);
	}
	return undefined;
}

function cacheDeleteEntityId(input: Record<string, unknown>, rule: CacheRule) {
	for (const key of rule.deleteInputKeys ?? []) {
		const value = input[key];
		if (typeof value === 'string' && value.length > 0) return value;
		if (typeof value === 'number') return String(value);
	}
	return undefined;
}

export async function syncNeonOperationResult(
	ctx: NeonContext,
	name: string,
	method: string,
	input: Record<string, unknown>,
	response: unknown,
) {
	const rule = Object.hasOwn(CACHE_RULES, name) ? CACHE_RULES[name] : undefined;
	if (!rule) return;

	// ctx.db maps entity names to typed clients, but this shared sync path
	// looks clients up dynamically via rule.entity (a plain string), which
	// the concrete mapped type cannot be indexed with; widen structurally
	// to just the two methods used here
	const db = ctx.db as
		| Record<
				string,
				| {
						upsertByEntityId?: (
							entityId: string,
							data: Record<string, unknown>,
						) => Promise<unknown>;
						deleteByEntityId?: (entityId: string) => Promise<boolean>;
				  }
				| undefined
		  >
		| undefined;
	const client = db?.[rule.entity];

	// the api call already succeeded by the time we sync the cache; a local
	// db failure must not surface to the caller, or they may retry an
	// operation that already completed (duplicate creates, 404s on deletes)
	try {
		if (method === 'DELETE' && rule.deleteInputKeys) {
			const entityId = cacheDeleteEntityId(input, rule);
			if (entityId && client?.deleteByEntityId) {
				await client.deleteByEntityId(entityId);
			}
			return;
		}

		if (!client?.upsertByEntityId) return;

		for (const item of cacheItems(response, rule)) {
			const entityId = cacheEntityId(item, rule);
			if (!entityId) continue;
			await client.upsertByEntityId(entityId, cacheData(item, rule));
		}
	} catch (error) {
		console.warn(`[neon] failed to sync ${rule.entity} cache:`, error);
	}
}
