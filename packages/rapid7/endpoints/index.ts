import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { Rapid7Context } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		Rapid7Context,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			throw new Error(
				'Invalid Rapid7 input at ' +
					String(issue?.path[0] ?? 'root') +
					' (' +
					issue?.code +
					')',
			);
		}
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		if (!result.success)
			throw new Error(
				'Unexpected Rapid7 response. ' +
					(riskLevel === 'read'
						? 'Check the API version.'
						: 'Check the account before resubmitting.'),
			);
		return result.data;
	};
	return { endpoint, description, riskLevel, input, output };
}
const text = z.string().trim().min(1);
const byCase = z.strictObject({ id: z.string().regex(/^[a-zA-Z0-9_:-]+$/) });
const idrPage = z.strictObject({
	index: z.number().int().nonnegative().optional(),
	size: z.number().int().min(1).max(100).optional(),
});
const investigation = z.object({
	rrn: z.union([
		text,
		z.looseObject({
			resource: text,
			regionCode: z.string().nullish(),
			organizationId: z.string().nullish(),
		}),
	]),
	title: text,
	status: text,
	priority: z.string().nullish(),
	disposition: z.string().nullish(),
	created_time: z.string().nullish(),
	source: z.string().nullish(),
});
function idrList<T extends z.ZodType>(item: T) {
	return z.looseObject({
		data: z.array(item),
		metadata: z
			.looseObject({
				index: z.number(),
				size: z.number(),
				total_pages: z.number().nullish(),
				total_data: z.number().nullish(),
			})
			.nullish(),
	});
}
const vmPage = z.strictObject({
	page: z.number().int().nonnegative().optional(),
	size: z.number().int().min(1).max(100).optional(),
});
const vmId = z.strictObject({ id: z.uuid() });
// Omit raw asset evidence and vulnerability exploit links from reports.
const asset = z.object({
	id: text,
	host_name: z.string().nullish(),
	risk_score: z.number().nullish(),
	critical_vulnerabilities: z.number().nullish(),
	assessed_for_vulnerabilities: z.boolean().nullish(),
});
const engine = z.looseObject({
	id: text,
	name: z.string().nullish(),
	status: z.string().nullish(),
	last_seen: z.string().nullish(),
});
const scan = z.looseObject({
	id: text,
	name: z.string().nullish(),
	status: z.string().nullish(),
	started: z.string().nullish(),
	finished: z.string().nullish(),
});
function vmList<T extends z.ZodType>(item: T) {
	return z.looseObject({
		data: z.array(item),
		metadata: z
			.looseObject({
				cursor: z.string().nullish(),
				number: z.number().nullish(),
				size: z.number().nullish(),
				totalPages: z.number().nullish(),
				totalResources: z.number().nullish(),
			})
			.nullish(),
	});
}

const operations = {
	'investigations.list': operation(
		'List investigations by status, priority or date',
		'read',
		idrPage.extend({
			statuses: text.optional(),
			priorities: text.optional(),
			sources: text.optional(),
			start_time: z.iso.datetime().optional(),
			end_time: z.iso.datetime().optional(),
			sort: text.optional(),
		}),
		idrList(investigation),
		(a) => ({ path: '/idr/v2/investigations', query: a }),
	),
	'investigations.get': operation(
		'Get an investigation',
		'read',
		byCase,
		investigation,
		(a) => ({ path: '/idr/v2/investigations/' + encodeURIComponent(a.id) }),
	),
	'investigations.alerts': operation(
		'Read alerts linked to an investigation',
		'read',
		byCase.extend(idrPage.shape),
		idrList(
			z.looseObject({
				id: text,
				title: z.string().nullish(),
				alertType: z.string().nullish(),
				createdTime: z.string().nullish(),
				alertSource: z.string().nullish(),
			}),
		),
		(a) => ({
			path: '/idr/v2/investigations/' + encodeURIComponent(a.id) + '/alerts',
			query: { index: a.index, size: a.size },
		}),
	),
	'investigations.productAlerts': operation(
		'Read associated Rapid7 product alert types',
		'read',
		byCase,
		z.array(z.looseObject({ type: text })),
		(a) => ({
			path:
				'/idr/v2/investigations/' +
				encodeURIComponent(a.id) +
				'/rapid7-product-alerts',
		}),
	),
	'scans.list': operation(
		'List InsightVM scans',
		'read',
		vmPage,
		vmList(scan),
		(a) => ({ path: '/vm/v4/integration/scan', query: a }),
	),
	'scans.get': operation(
		'Read InsightVM scan status',
		'read',
		vmId,
		scan,
		(a) => ({ path: '/vm/v4/integration/scan/' + a.id }),
	),
	'engines.list': operation(
		'List InsightVM engines',
		'read',
		vmPage,
		vmList(engine),
		(a) => ({ path: '/vm/v4/integration/scan/engine', query: a }),
	),
	'engines.get': operation(
		'Read InsightVM engine status',
		'read',
		vmId,
		engine,
		(a) => ({ path: '/vm/v4/integration/scan/engine/' + a.id }),
	),
	'assets.list': operation(
		'List InsightVM assets',
		'read',
		vmPage.extend({ cursor: text.optional() }).extend({ asset: text }),
		vmList(asset),
		(a) => ({
			path: '/vm/v4/integration/assets',
			method: 'POST',
			query: { page: a.page, size: a.size, cursor: a.cursor },
			body: { asset: a.asset },
		}),
	),
	'assets.get': operation(
		'Read InsightVM asset status',
		'read',
		z.strictObject({
			id: z
				.string()
				.regex(/^[A-Za-z0-9._-]+$/)
				.refine((id) => id !== '.' && id !== '..'),
		}),
		asset,
		(a) => ({ path: '/vm/v4/integration/assets/' + encodeURIComponent(a.id) }),
	),
	'sites.list': operation(
		'List InsightVM sites',
		'read',
		vmPage.extend({ cursor: text.optional() }),
		vmList(z.looseObject({ name: text, type: text })),
		(a) => ({ path: '/vm/v4/integration/sites', query: a, method: 'POST' }),
	),
	'vulnerabilities.list': operation(
		'List InsightVM vulnerabilities',
		'read',
		vmPage.extend({ cursor: text.optional() }).extend({ vulnerability: text }),
		vmList(
			z.object({
				id: text,
				title: text,
				severity: z.string().nullish(),
				risk_score: z.number().nullish(),
				cves: z.union([z.string(), z.array(z.string())]).nullish(),
			}),
		),
		(a) => ({
			path: '/vm/v4/integration/vulnerabilities',
			method: 'POST',
			query: { page: a.page, size: a.size, cursor: a.cursor },
			body: { vulnerability: a.vulnerability },
		}),
	),
	'investigations.setPriority': operation(
		'Change investigation priority',
		'write',
		byCase.extend({
			priority: z.enum(['UNSPECIFIED', 'LOW', 'MEDIUM', 'HIGH', 'CRITICAL']),
		}),
		investigation,
		(a) => ({
			method: 'PUT',
			path:
				'/idr/v2/investigations/' +
				encodeURIComponent(a.id) +
				'/priority/' +
				a.priority,
		}),
	),
	'investigations.setDisposition': operation(
		'Change investigation disposition',
		'write',
		byCase.extend({
			disposition: z.enum(['BENIGN', 'MALICIOUS', 'NOT_APPLICABLE']),
		}),
		investigation,
		(a) => ({
			method: 'PUT',
			path:
				'/idr/v2/investigations/' +
				encodeURIComponent(a.id) +
				'/disposition/' +
				a.disposition,
		}),
	),
	'investigations.setStatus': operation(
		'Change investigation status',
		'destructive',
		byCase.extend({
			status: z.enum(['OPEN', 'CLOSED', 'INVESTIGATING', 'WAITING']),
		}),
		investigation,
		(a) => ({
			method: 'PUT',
			path:
				'/idr/v2/investigations/' +
				encodeURIComponent(a.id) +
				'/status/' +
				a.status,
		}),
	),
};
export const rapid7Endpoints = {
	investigations: {
		list: operations['investigations.list'].endpoint,
		get: operations['investigations.get'].endpoint,
		alerts: operations['investigations.alerts'].endpoint,
		productAlerts: operations['investigations.productAlerts'].endpoint,
		setPriority: operations['investigations.setPriority'].endpoint,
		setDisposition: operations['investigations.setDisposition'].endpoint,
		setStatus: operations['investigations.setStatus'].endpoint,
	},
	scans: {
		list: operations['scans.list'].endpoint,
		get: operations['scans.get'].endpoint,
	},
	engines: {
		list: operations['engines.list'].endpoint,
		get: operations['engines.get'].endpoint,
	},
	assets: {
		list: operations['assets.list'].endpoint,
		get: operations['assets.get'].endpoint,
	},
	sites: { list: operations['sites.list'].endpoint },
	vulnerabilities: { list: operations['vulnerabilities.list'].endpoint },
};
type OperationId = keyof typeof operations;
function selectOperations<T>(
	select: (entry: (typeof operations)[OperationId]) => T,
): Record<OperationId, T> {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, select(op)]),
	) as Record<OperationId, T>;
}
export const rapid7EndpointSchemas = selectOperations(({ input, output }) => ({
	input,
	output,
}));
export const rapid7EndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const rapid7EndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const rapid7EndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
