import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { TenableContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		TenableContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			throw new Error(
				'Invalid Tenable input at ' +
					String(issue?.path[0] ?? 'root') +
					' (' +
					issue?.code +
					')',
			);
		}
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		if (!result.success)
			throw new Error(
				'Unexpected Tenable response. ' +
					(riskLevel === 'read'
						? 'Check the API version.'
						: 'Check the account before resubmitting.'),
			);
		return result.data;
	};
	return { endpoint, description, riskLevel, input, output };
}
const text = z.string().min(1);
const id = z.number().int().positive();
const page = z.strictObject({
	limit: id.max(100).optional(),
	offset: z.number().int().nonnegative().optional(),
});
const pagination = z
	.looseObject({
		total: z.number(),
		limit: z.number().nullish(),
		offset: z.number().nullish(),
	})
	.nullish();
const scan = z.strictObject({ scanId: id });
const asset = z.strictObject({ assetId: z.uuid() });
const dateRange = z.strictObject({ date_range: id.optional() });
const finding = z.looseObject({
	plugin_id: id,
	plugin_name: z.string().nullish(),
	severity: z.number().nullish(),
	count: z.number().nullish(),
	vpr_score: z.number().nullish(),
	vulnerability_state: z.string().nullish(),
});
const findings = z.looseObject({
	vulnerabilities: z.array(finding),
	total_vulnerability_count: z.number().nullish(),
	total_asset_count: z.number().nullish(),
});
const remediation = z.looseObject({
	info: z.looseObject({
		count: z.number().nullish(),
		severity: z.number().nullish(),
		synopsis: z.string().nullish(),
		solution: z.string().nullish(),
	}),
});
// Asset and scan details include target addresses and raw host inventory.
const summary = z.object({
	id: text,
	last_seen: z.string().nullish(),
	has_agent: z.boolean().nullish(),
	name: z.string().nullish(),
});
const inventory = z.looseObject({
	assets: z.array(summary),
	total: z.number().nullish(),
});

const operations = {
	'folders.list': operation(
		'List folders',
		'read',
		z.strictObject({}),
		z.looseObject({
			folders: z.array(
				z.looseObject({ id: id, name: text, type: z.string().nullish() }),
			),
		}),
		(a) => ({ path: '/folders' }),
	),
	'policies.list': operation(
		'List policies',
		'read',
		z.strictObject({}),
		z.looseObject({
			policies: z.array(
				z.object({ id: id, name: text, description: z.string().nullish() }),
			),
		}),
		(a) => ({ path: '/policies' }),
	),
	'scans.list': operation(
		'List configured scans',
		'read',
		z.strictObject({
			folder_id: id.optional(),
			last_modification_date: id.optional(),
		}),
		z.looseObject({
			scans: z.array(
				z.object({
					id,
					name: text,
					status: z.string().nullish(),
					enabled: z.boolean().nullish(),
					last_modification_date: z.number().nullish(),
				}),
			),
			timestamp: z.number().nullish(),
		}),
		(a) => ({ path: '/scans', query: a }),
	),
	'scans.status': operation(
		'Check latest scan status',
		'read',
		scan,
		z.looseObject({ status: text }),
		(a) => ({ path: '/scans/' + a.scanId + '/latest-status' }),
	),
	'scans.details': operation(
		'Read current or historical scan findings',
		'read',
		scan.extend({ history_id: id.optional() }),
		z.object({
			info: z.object({
				name: text,
				status: z.string().nullish(),
				is_archived: z.boolean().nullish(),
			}),
			vulnerabilities: z.array(finding).nullish(),
		}),
		(a) => ({
			path: '/scans/' + a.scanId,
			query: { history_id: a.history_id },
		}),
	),
	'scans.history': operation(
		'List previous scan runs',
		'read',
		page.extend({ scanId: id, exclude_rollover: z.boolean() }),
		z.looseObject({
			history: z.array(
				z.looseObject({ id, status: text, is_archived: z.boolean().nullish() }),
			),
			pagination,
		}),
		(a) => ({
			path: '/scans/' + a.scanId + '/history',
			query: {
				exclude_rollover: a.exclude_rollover,
				limit: a.limit,
				offset: a.offset,
			},
		}),
	),
	'networks.list': operation(
		'List networks',
		'read',
		page,
		z.looseObject({
			networks: z.array(
				z.looseObject({
					uuid: text,
					name: text,
					is_default: z.boolean().nullish(),
				}),
			),
			pagination,
		}),
		(a) => ({ path: '/networks', query: a }),
	),
	'tags.categories': operation(
		'List tags categories',
		'read',
		page,
		z.looseObject({
			categories: z.array(z.looseObject({ uuid: text, name: text })),
			pagination,
		}),
		(a) => ({ path: '/tags/categories', query: a }),
	),
	'tags.values': operation(
		'List tags values',
		'read',
		page,
		z.looseObject({
			values: z.array(
				z.looseObject({
					uuid: text,
					value: z.string(),
					category_uuid: z.string().nullish(),
				}),
			),
			pagination,
		}),
		(a) => ({ path: '/tags/values', query: a }),
	),
	'assets.list': operation(
		'List assets in inventory',
		'read',
		z.strictObject({}),
		inventory,
		(a) => ({ path: '/assets' }),
	),
	'assets.get': operation('Read asset status', 'read', asset, summary, (a) => ({
		path: '/assets/' + a.assetId,
	})),
	'assets.tags': operation(
		'List tags assigned to an asset',
		'read',
		asset,
		z.looseObject({
			tags: z.array(
				z.looseObject({
					value_uuid: text,
					category_name: text,
					value: z.string(),
				}),
			),
		}),
		(a) => ({ path: '/tags/assets/' + a.assetId + '/assignments' }),
	),
	'assets.recent': operation(
		'List recently observed assets',
		'read',
		dateRange,
		inventory,
		(a) => ({
			path: `/workbenches/assets`,
			query: { date_range: a.date_range },
		}),
	),
	'assets.affected': operation(
		'List assets with finding counts',
		'read',
		dateRange,
		z.looseObject({
			assets: z.array(summary.extend({ total: z.number().nullish() })),
			total_asset_count: z.number().nullish(),
		}),
		(a) => ({
			path: `/workbenches/assets/vulnerabilities`,
			query: { date_range: a.date_range },
		}),
	),
	'findings.list': operation(
		'List recorded vulnerabilities',
		'read',
		dateRange,
		findings,
		(a) => ({
			path: `/workbenches/vulnerabilities`,
			query: { date_range: a.date_range },
		}),
	),
	'findings.byAsset': operation(
		'List findings for an asset',
		'read',
		dateRange.extend({ assetId: z.uuid() }),
		findings,
		(a) => ({
			path: `/workbenches/assets/${a.assetId}/vulnerabilities`,
			query: { date_range: a.date_range },
		}),
	),
	'findings.remediation': operation(
		'Read recommended remediation for a plugin',
		'read',
		dateRange.extend({ pluginId: id }),
		remediation,
		(a) => ({
			path: `/workbenches/vulnerabilities/${a.pluginId}/info`,
			query: { date_range: a.date_range },
		}),
	),
	'findings.assetRemediation': operation(
		'Read recommended remediation for one asset finding',
		'read',
		dateRange.extend({ assetId: z.uuid(), pluginId: id }),
		remediation,
		(a) => ({
			path: `/workbenches/assets/${a.assetId}/vulnerabilities/${a.pluginId}/info`,
			query: { date_range: a.date_range },
		}),
	),
};
export const tenableEndpoints = {
	folders: { list: operations['folders.list'].endpoint },
	policies: { list: operations['policies.list'].endpoint },
	scans: {
		list: operations['scans.list'].endpoint,
		status: operations['scans.status'].endpoint,
		details: operations['scans.details'].endpoint,
		history: operations['scans.history'].endpoint,
	},
	networks: { list: operations['networks.list'].endpoint },
	tags: {
		categories: operations['tags.categories'].endpoint,
		values: operations['tags.values'].endpoint,
	},
	assets: {
		list: operations['assets.list'].endpoint,
		get: operations['assets.get'].endpoint,
		tags: operations['assets.tags'].endpoint,
		recent: operations['assets.recent'].endpoint,
		affected: operations['assets.affected'].endpoint,
	},
	findings: {
		list: operations['findings.list'].endpoint,
		byAsset: operations['findings.byAsset'].endpoint,
		remediation: operations['findings.remediation'].endpoint,
		assetRemediation: operations['findings.assetRemediation'].endpoint,
	},
};
type OperationId = keyof typeof operations;
function selectOperations<T>(
	select: (entry: (typeof operations)[OperationId]) => T,
): Record<OperationId, T> {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, select(op)]),
	) as Record<OperationId, T>;
}
export const tenableEndpointSchemas = selectOperations(({ input, output }) => ({
	input,
	output,
}));
export const tenableEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const tenableEndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const tenableEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
