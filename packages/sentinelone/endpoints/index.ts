import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { SentinelOneContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		SentinelOneContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			throw new Error(
				'Invalid SentinelOne input at ' +
					String(issue?.path[0] ?? 'root') +
					' (' +
					issue?.code +
					')',
			);
		}
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		if (!result.success)
			throw new Error(
				'Unexpected SentinelOne response. ' +
					(riskLevel === 'read'
						? 'Check the API version.'
						: 'Check the account before resubmitting.'),
			);
		return result.data;
	};
	return { endpoint, description, riskLevel, input, output };
}
const text = z.string().trim().min(1);
const scopeId = z.union([z.string(), z.int()]).transform(String);
const page = z.looseObject({
	nextCursor: z.string().nullish(),
	totalItems: z.number().nullish(),
});
function collection<T extends z.ZodType>(item: T) {
	// Keep enrollment tokens and license keys out of the individual records.
	return z.looseObject({
		data: z.array(item),
		pagination: page.nullish(),
		errors: z.array(z.unknown()).max(0).nullish(),
	});
}

const operations = {
	'agents.list': operation(
		'Get Agents',
		'read',
		z.strictObject({
			limit: z.number().int().min(1).max(100).optional(),
			cursor: text.optional(),
			ids: text.optional(),
			siteIds: text.optional(),
			accountIds: text.optional(),
			groupIds: text.optional(),
			createdAt__gte: text.optional(),
			query: text.optional(),
			sortBy: text.optional(),
		}),
		collection(
			z.object({
				id: z.string(),
				computerName: z.string().nullish(),
				agentVersion: z.string().nullish(),
				osName: z.string().nullish(),
				siteId: z.string().nullish(),
				groupId: z.string().nullish(),
				isActive: z.boolean().nullish(),
				networkStatus: z.string().nullish(),
				lastActiveDate: z.string().nullish(),
			}),
		),
		(a) => ({ path: '/web/api/v2.1/agents', query: a }),
	),
	'accounts.list': operation(
		'Get Accounts',
		'read',
		z.strictObject({
			limit: z.number().int().min(1).max(100).optional(),
			cursor: text.optional(),
			ids: text.optional(),
			accountIds: text.optional(),
			query: text.optional(),
			sortBy: text.optional(),
		}),
		collection(
			z.object({
				id: scopeId,
				name: z.string().nullish(),
				state: z.string().nullish(),
				activeAgents: z.number().nullish(),
			}),
		),
		(a) => ({ path: '/web/api/v2.1/accounts', query: a }),
	),
	'sites.list': operation(
		'Get Sites',
		'read',
		z.strictObject({
			limit: z.number().int().min(1).max(100).optional(),
			cursor: text.optional(),
			siteIds: text.optional(),
			accountIds: text.optional(),
			query: text.optional(),
			sortBy: text.optional(),
		}),
		z.looseObject({
			data: z.object({
				sites: z.array(
					z.object({
						id: scopeId,
						name: z.string().nullish(),
						state: z.string().nullish(),
						healthStatus: z.boolean().nullish(),
						accountId: z.string().nullish(),
					}),
				),
			}),
			pagination: page.nullish(),
		}),
		(a) => ({ path: '/web/api/v2.1/sites', query: a }),
	),
	'groups.list': operation(
		'Get Groups',
		'read',
		z.strictObject({
			limit: z.number().int().min(1).max(100).optional(),
			cursor: text.optional(),
			siteIds: text.optional(),
			accountIds: text.optional(),
			groupIds: text.optional(),
			query: text.optional(),
			sortBy: text.optional(),
		}),
		collection(
			z.object({
				id: z.string(),
				name: z.string().nullish(),
				type: z.string().nullish(),
				siteId: z.string().nullish(),
				totalAgents: z.number().nullish(),
			}),
		),
		(a) => ({ path: '/web/api/v2.1/groups', query: a }),
	),
	'activities.list': operation(
		'Get Activities',
		'read',
		z.strictObject({
			limit: z.number().int().min(1).max(100).optional(),
			cursor: text.optional(),
			ids: text.optional(),
			siteIds: text.optional(),
			accountIds: text.optional(),
			groupIds: text.optional(),
			agentIds: text.optional(),
			createdAt__gte: text.optional(),
			sortBy: text.optional(),
		}),
		collection(
			z.object({
				id: z.string(),
				createdAt: z.string().nullish(),
				activityType: z.number().nullish(),
				agentId: z.string().nullish(),
				siteId: z.string().nullish(),
				threatId: z.string().nullish(),
			}),
		),
		(a) => ({ path: '/web/api/v2.1/activities', query: a }),
	),
	'threats.list': operation(
		'Get Threats',
		'read',
		z.strictObject({
			limit: z.number().int().min(1).max(100).optional(),
			cursor: text.optional(),
			ids: text.optional(),
			siteIds: text.optional(),
			accountIds: text.optional(),
			groupIds: text.optional(),
			agentIds: text.optional(),
			createdAt__gte: text.optional(),
			query: text.optional(),
			incidentStatuses: text.optional(),
			confidenceLevels: text.optional(),
			sortBy: text.optional(),
		}),
		collection(
			z.object({
				id: z.string(),
				threatInfo: z
					.object({
						threatName: z.string().nullish(),
						classification: z.string().nullish(),
						incidentStatus: z.string().nullish(),
						confidenceLevel: z.string().nullish(),
						mitigationStatus: z.string().nullish(),
					})
					.nullish(),
				agentRealtimeInfo: z
					.object({ agentId: z.string().nullish() })
					.nullish(),
				agentDetectionInfo: z
					.object({ agentId: z.string().nullish() })
					.nullish(),
			}),
		),
		(a) => ({ path: '/web/api/v2.1/threats', query: a }),
	),
	'alerts.list': operation(
		'Get alerts',
		'read',
		z.strictObject({
			limit: z.number().int().min(1).max(100).optional(),
			cursor: text.optional(),
			ids: text.optional(),
			siteIds: text.optional(),
			accountIds: text.optional(),
			groupIds: text.optional(),
			createdAt__gte: text.optional(),
			query: text.optional(),
			sortBy: text.optional(),
		}),
		collection(
			z.object({
				alertInfo: z.object({
					alertId: text,
					createdAt: z.string().nullish(),
					incidentStatus: z.string().nullish(),
					analystVerdict: z.string().nullish(),
				}),
			}),
		),
		(a) => ({ path: '/web/api/v2.1/cloud-detection/alerts', query: a }),
	),
	'reports.list': operation(
		'Get Default Reports',
		'read',
		z.strictObject({
			limit: z.number().int().min(1).max(100).optional(),
			cursor: text.optional(),
			ids: text.optional(),
			siteIds: text.optional(),
			accountIds: text.optional(),
			createdAt__gte: text.optional(),
			query: text.optional(),
			sortBy: text.optional(),
		}),
		collection(
			z.object({
				id: z.string(),
				name: z.string().nullish(),
				status: z.string().nullish(),
				createdAt: z.string().nullish(),
				frequency: z.string().nullish(),
			}),
		),
		(a) => ({ path: '/web/api/v2.1/reports', query: a }),
	),
	'applications.list': operation(
		'[DEPRECATED] Get Applications',
		'read',
		z.strictObject({
			limit: z.number().int().min(1).max(100).optional(),
			cursor: text.optional(),
			ids: text.optional(),
			siteIds: text.optional(),
			accountIds: text.optional(),
			groupIds: text.optional(),
			sortBy: text.optional(),
		}),
		collection(
			z.object({
				id: z.string(),
				name: z.string().nullish(),
				version: z.string().nullish(),
				publisher: z.string().nullish(),
				agentId: z.string().nullish(),
				riskLevel: z.string().nullish(),
			}),
		),
		(a) => ({ path: '/web/api/v2.1/installed-applications', query: a }),
	),
	'applications.cves': operation(
		'[DEPRECATED] Get CVEs',
		'read',
		z.strictObject({
			limit: z.number().int().min(1).max(100).optional(),
			cursor: text.optional(),
			ids: text.optional(),
			siteIds: text.optional(),
			accountIds: text.optional(),
			groupIds: text.optional(),
			createdAt__gte: text.optional(),
			sortBy: text.optional(),
		}),
		collection(
			z.object({
				id: z.string(),
				cveId: z.string().nullish(),
				score: z
					.union([z.number(), z.string().regex(/^\d+(?:\.\d+)?$/)])
					.nullish(),
				riskLevel: z.string().nullish(),
				publishedAt: z.string().nullish(),
			}),
		),
		(a) => ({ path: '/web/api/v2.1/installed-applications/cves', query: a }),
	),
	'applications.risks': operation(
		'Get CVE data',
		'read',
		z.strictObject({
			limit: z.number().int().min(1).max(100).optional(),
			cursor: text.optional(),
			siteIds: text.optional(),
			accountIds: text.optional(),
			groupIds: text.optional(),
			sortBy: text.optional(),
		}),
		collection(
			z.object({
				id: z.string().nullish(),
				cveId: z.string().nullish(),
				applicationName: z.string().nullish(),
				applicationVersion: z.string().nullish(),
				severity: z.string().nullish(),
				remediationLevel: z.string().nullish(),
			}),
		),
		(a) => ({ path: '/web/api/v2.1/application-management/risks', query: a }),
	),
	'applications.inventory': operation(
		'Get Application Inventory',
		'read',
		z.strictObject({
			limit: z.number().int().min(1).max(100).optional(),
			cursor: text.optional(),
			siteIds: text.optional(),
			accountIds: text.optional(),
			groupIds: text.optional(),
			sortBy: text.optional(),
		}),
		collection(
			z.object({
				applicationName: z.string(),
				applicationVendor: z.string().nullish(),
				endpointsCount: z.number().nullish(),
			}),
		),
		(a) => ({
			path: '/web/api/v2.1/application-management/inventory',
			query: a,
		}),
	),
	'assets.list': operation(
		'Assets',
		'read',
		z.strictObject({
			limit: z.number().int().min(1).max(100).optional(),
			cursor: text.optional(),
			siteIds: text.optional(),
			accountIds: text.optional(),
			groupIds: text.optional(),
			sortBy: text.optional(),
		}),
		collection(
			z.object({
				id: z.string(),
				category: z.string().nullish(),
				s1SiteId: z.string().nullish(),
				lastActiveDt: z.string().nullish(),
			}),
		),
		(a) => ({ path: '/web/api/v2.1/xdr/assets', query: a }),
	),
	'mobile.devices': operation(
		'Devices - Get list of devices for specific scope',
		'read',
		z.strictObject({
			limit: z.number().int().min(1).max(100).optional(),
			cursor: text.optional(),
			siteIds: text.optional(),
			accountIds: text.optional(),
			groupIds: text.optional(),
			sortBy: text.optional(),
		}),
		collection(
			z.object({
				deviceId: z.string().nullish(),
				model: z.string().nullish(),
				encrypted: z.boolean().nullish(),
				healthState: z.string().nullish(),
			}),
		),
		(a) => ({ path: '/web/api/v2.1/mobile-integration/devices', query: a }),
	),
	'mobile.incidents': operation(
		'Incidents - Get list of incidents',
		'read',
		z.strictObject({
			limit: z.number().int().min(1).max(100).optional(),
			cursor: text.optional(),
			siteIds: text.optional(),
			accountIds: text.optional(),
			groupIds: text.optional(),
			sortBy: text.optional(),
		}),
		collection(
			z.object({
				deviceId: z.string(),
				siteId: z.string().nullish(),
				incidentStatus: z.string().nullish(),
				osType: z.string().nullish(),
				reportedTime: z.string().nullish(),
				kind: z.string().nullish(),
			}),
		),
		(a) => ({ path: '/web/api/v2.1/mobile-integration/incidents', query: a }),
	),
	'indicators.list': operation(
		'Get IOCs',
		'read',
		z.strictObject({
			limit: z.number().int().min(1).max(100).optional(),
			cursor: text.optional(),
			siteIds: text.optional(),
			accountIds: text.optional(),
			sortBy: text.optional(),
		}),
		collection(
			z.object({
				uuid: z.string().nullish(),
				pattern: z.string().nullish(),
				patternType: z.string().nullish(),
				type: z.string().nullish(),
				validUntil: z.string().nullish(),
			}),
		),
		(a) => ({ path: '/web/api/v2.1/threat-intelligence/iocs', query: a }),
	),
	'devices.events': operation(
		'Get Device Control Events',
		'read',
		z.strictObject({
			limit: z.number().int().min(1).max(100).optional(),
			cursor: text.optional(),
			ids: text.optional(),
			siteIds: text.optional(),
			accountIds: text.optional(),
			groupIds: text.optional(),
			agentIds: text.optional(),
			query: text.optional(),
			sortBy: text.optional(),
		}),
		collection(
			z.object({
				id: z.string(),
				agentId: z.string().nullish(),
				eventType: z.string().nullish(),
				deviceClass: z.string().nullish(),
				eventTime: z.string().nullish(),
			}),
		),
		(a) => ({ path: '/web/api/v2.1/device-control/events', query: a }),
	),
	'agents.count': operation(
		'Count matching agents',
		'read',
		z.strictObject({
			isActive: z.boolean().optional(),
			siteIds: text.optional(),
			ids: text.optional(),
		}),
		z.looseObject({
			data: z.object({ total: z.number().int().nonnegative() }),
		}),
		(a) => ({ path: '/web/api/v2.1/agents/count', query: a }),
	),
	'agents.disconnect': operation(
		'Disconnect selected agents from the network',
		'destructive',
		z.strictObject({ ids: z.array(z.string().regex(/^\d+$/)).min(1).max(100) }),
		z.looseObject({
			data: z.object({ affected: z.number().int().nonnegative() }),
		}),
		(a) => ({
			path: '/web/api/v2.1/agents/actions/disconnect',
			method: 'POST',
			body: { filter: a },
		}),
	),
	'agents.connect': operation(
		'Reconnect selected agents to the network',
		'destructive',
		z.strictObject({ ids: z.array(z.string().regex(/^\d+$/)).min(1).max(100) }),
		z.looseObject({
			data: z.object({ affected: z.number().int().nonnegative() }),
		}),
		(a) => ({
			path: '/web/api/v2.1/agents/actions/connect',
			method: 'POST',
			body: { filter: a },
		}),
	),
};
export const sentineloneEndpoints = {
	agents: {
		list: operations['agents.list'].endpoint,
		count: operations['agents.count'].endpoint,
		disconnect: operations['agents.disconnect'].endpoint,
		connect: operations['agents.connect'].endpoint,
	},
	accounts: { list: operations['accounts.list'].endpoint },
	sites: { list: operations['sites.list'].endpoint },
	groups: { list: operations['groups.list'].endpoint },
	activities: { list: operations['activities.list'].endpoint },
	threats: { list: operations['threats.list'].endpoint },
	alerts: { list: operations['alerts.list'].endpoint },
	reports: { list: operations['reports.list'].endpoint },
	applications: {
		list: operations['applications.list'].endpoint,
		cves: operations['applications.cves'].endpoint,
		risks: operations['applications.risks'].endpoint,
		inventory: operations['applications.inventory'].endpoint,
	},
	assets: { list: operations['assets.list'].endpoint },
	mobile: {
		devices: operations['mobile.devices'].endpoint,
		incidents: operations['mobile.incidents'].endpoint,
	},
	indicators: { list: operations['indicators.list'].endpoint },
	devices: { events: operations['devices.events'].endpoint },
};
type OperationId = keyof typeof operations;
function selectOperations<T>(
	select: (entry: (typeof operations)[OperationId]) => T,
): Record<OperationId, T> {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, select(op)]),
	) as Record<OperationId, T>;
}
export const sentineloneEndpointSchemas = selectOperations(
	({ input, output }) => ({
		input,
		output,
	}),
);
export const sentineloneEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const sentineloneEndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const sentineloneEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
