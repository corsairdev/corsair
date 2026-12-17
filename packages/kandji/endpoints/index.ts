import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { KandjiContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		KandjiContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			throw new Error(
				'Invalid Kandji input at ' +
					String(issue?.path[0] ?? 'root') +
					' (' +
					issue?.code +
					')',
			);
		}
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		if (!result.success)
			throw new Error(
				'Unexpected Kandji response. ' +
					(riskLevel === 'read'
						? 'Check the API version.'
						: 'Check the account before resubmitting.'),
			);
		return result.data;
	};
	return { endpoint, description, riskLevel, input, output };
}

const text = z.string().trim().min(1);
const limit = z.number().int().min(1).max(100).optional();
const paging = z.strictObject({
	limit,
	offset: z.number().int().nonnegative().optional(),
});
const deviceId = z.uuid();
const byId = z.strictObject({ deviceId });
// Keep device, user, and blueprint records projected to exclude PINs and enrollment codes.
const device = z.object({
	device_id: text,
	device_name: z.string().nullish(),
	model: z.string().nullish(),
	platform: z.string().nullish(),
	os_version: z.string().nullish(),
	blueprint_id: z.string().nullish(),
	last_check_in: z.string().nullish(),
});
const blueprint = z.object({ id: text, name: text });
const item = z.looseObject({
	name: z.string().nullish(),
	status: text,
	reported_at: z.string().nullish(),
});
const cve = text.regex(/^CVE-\d{4}-\d{4,}$/);
const cveDetails = z.looseObject({
	cve_id: cve,
	severity: z.string().nullish(),
	cvss_score: z.number().nullish(),
	kev_score: z.number().nullish(),
	epss_score: z.number().nullish(),
	first_detection_date: z.string().nullish(),
});
const reportPage = z.strictObject({
	page: z.number().int().positive().optional(),
	size: limit,
	sort_by: text.optional(),
	filter: text.optional(),
});
function report<T extends z.ZodType>(row: T) {
	return z.looseObject({
		results: z.array(row),
		count: z.number().nullish(),
		total: z.number().nullish(),
		page: z.number().nullish(),
		size: z.number().nullish(),
		next: z.string().nullish(),
	});
}
const prismPage = paging.extend({ cursor: text.optional() });
const base = z.object({
	device_id: text,
	device__name: z.string().nullish(),
	last_collected_at: z.string().nullish(),
});
function inventory<T extends z.ZodType>(row: T) {
	return z.looseObject({
		data: z.array(row),
		cursor: z.string().nullish(),
		limit: z.number().nullish(),
		total: z.number().nullish(),
		offset: z.number().nullish(),
	});
}
const receipt = z.object({ httpStatus: z.literal(200) });

const operations = {
	'devices.list': operation(
		'List managed devices',
		'read',
		paging.extend({
			platform: text.optional(),
			device_name: text.optional(),
			serial_number: text.optional(),
			blueprint_id: deviceId.optional(),
			asset_tag: text.optional(),
			tag_name: text.optional(),
		}),
		z.array(device),
		(a) => ({ path: '/api/v1/devices', query: a }),
	),
	'devices.get': operation(
		'Read device inventory',
		'read',
		byId,
		device,
		(a) => ({ path: '/api/v1/devices/' + a.deviceId + '' }),
	),
	'devices.details': operation(
		'Read general device details',
		'read',
		byId,
		z.object({ general: device }),
		(a) => ({ path: '/api/v1/devices/' + a.deviceId + '/details' }),
	),
	'devices.lostMode': operation(
		'Check Lost Mode status',
		'read',
		byId,
		z.object({
			device_id: text,
			lost_mode: z.object({ lost_mode_status: text }),
		}),
		(a) => ({ path: '/api/v1/devices/' + a.deviceId + '/details/lostmode' }),
	),
	'devices.apps': operation(
		'List installed applications',
		'read',
		byId,
		z.looseObject({
			device_id: text,
			apps: z.array(
				z.looseObject({
					display_name: z.string().nullish(),
					package_name: z.string().nullish(),
					version_name: z.string().nullish(),
					name: z.string().nullish(),
					version: z.string().nullish(),
					bundle_id: z.string().nullish(),
				}),
			),
		}),
		(a) => ({ path: '/api/v1/devices/' + a.deviceId + '/apps' }),
	),
	'devices.status': operation(
		'Review device compliance',
		'read',
		byId,
		z.looseObject({
			device_id: text,
			library_items: z.array(item),
			parameters: z.array(item),
		}),
		(a) => ({ path: '/api/v1/devices/' + a.deviceId + '/status' }),
	),
	'devices.library': operation(
		'List library item status',
		'read',
		byId,
		z.looseObject({ device_id: text, library_items: z.array(item) }),
		(a) => ({ path: '/api/v1/devices/' + a.deviceId + '/library-items' }),
	),
	'devices.parameters': operation(
		'List device parameter status',
		'read',
		byId,
		z.looseObject({ device_id: text, parameters: z.array(item) }),
		(a) => ({ path: '/api/v1/devices/' + a.deviceId + '/parameters' }),
	),
	'blueprints.list': operation(
		'List blueprints',
		'read',
		paging,
		report(blueprint),
		(a) => ({ path: '/api/v1/blueprints', query: a }),
	),
	'threats.list': operation(
		'List threat details',
		'read',
		paging,
		report(
			z.object({
				device_id: text,
				threat_name: text,
				status: z.string().nullish(),
				classification: z.string().nullish(),
				detection_date: z.string().nullish(),
			}),
		),
		(a) => ({ path: '/api/v1/threat-details', query: a }),
	),
	'threats.behavioral': operation(
		'List behavioral detections',
		'read',
		paging,
		report(
			z.object({
				id: z.union([text, z.number()]),
				classification: z.string().nullish(),
				threat_status: z.string().nullish(),
				detection_date: z.string().nullish(),
			}),
		),
		(a) => ({ path: '/api/v1/behavioral-detections', query: a }),
	),
	'blueprints.get': operation(
		'Read blueprint name and identifier',
		'read',
		z.strictObject({ id: z.uuid() }),
		blueprint,
		(a) => ({ path: '/api/v1/blueprints/' + a.id }),
	),
	'tags.list': operation(
		'List device tags',
		'read',
		z.strictObject({}),
		report(blueprint),
		(a) => ({ path: '/api/v1/tags' }),
	),
	'prism.firewall': operation(
		'Review fleet application firewall',
		'read',
		prismPage,
		inventory(
			base.extend({
				status: z.boolean().nullish(),
				block_all_incoming: z.boolean().nullish(),
				stealth_mode: z.boolean().nullish(),
			}),
		),
		(a) => ({ path: '/api/v1/prism/application_firewall', query: a }),
	),
	'prism.fileVault': operation(
		'Review fleet filevault',
		'read',
		prismPage,
		inventory(
			base.extend({
				status: z.boolean().nullish(),
				key_escrowed: z.boolean().nullish(),
				regeneration_needed: z.boolean().nullish(),
			}),
		),
		(a) => ({ path: '/api/v1/prism/filevault', query: a }),
	),
	'prism.gatekeeper': operation(
		'Review fleet gatekeeper and xprotect',
		'read',
		prismPage,
		inventory(
			base.extend({
				gatekeeper_status: z.boolean().nullish(),
				trusted_developers: z.boolean().nullish(),
				xprotect_version: z.string().nullish(),
			}),
		),
		(a) => ({ path: '/api/v1/prism/gatekeeper_and_xprotect', query: a }),
	),
	'prism.applications': operation(
		'Review fleet apps',
		'read',
		prismPage,
		inventory(
			base.extend({
				name: z.string().nullish(),
				bundle_id: z.string().nullish(),
				short_version: z.string().nullish(),
			}),
		),
		(a) => ({ path: '/api/v1/prism/apps', query: a }),
	),
	'prism.hardware': operation(
		'Review fleet device information',
		'read',
		prismPage,
		inventory(
			base.extend({
				model: z.string().nullish(),
				apple_silicon: z.boolean().nullish(),
				device_capacity: z.number().nullish(),
			}),
		),
		(a) => ({ path: '/api/v1/prism/device_information', query: a }),
	),
	'findings.detections': operation(
		'List vulnerability detections for managed devices',
		'read',
		z.strictObject({
			after: text.optional(),
			size: limit,
			filter: text.optional(),
		}),
		report(
			z.object({
				device_id: text,
				cve_id: cve,
				cvss_score: z.number().nullish(),
				cvss_severity: z.string().nullish(),
				latest_detection_date: z.string().nullish(),
			}),
		),
		(a) => ({ path: '/api/v1/vulnerability-management/detections', query: a }),
	),
	'findings.list': operation(
		'List recorded vulnerabilities',
		'read',
		reportPage,
		report(cveDetails),
		(a) => ({
			path: '/api/v1/vulnerability-management/vulnerabilities',
			query: a,
		}),
	),
	'findings.get': operation(
		'Read a recorded vulnerability by CVE',
		'read',
		z.strictObject({ cve }),
		cveDetails,
		(a) => ({
			path: '/api/v1/vulnerability-management/vulnerabilities/' + a.cve,
		}),
	),
	'findings.devices': operation(
		'Review affected devices',
		'read',
		reportPage.extend({ cve }),
		report(
			z.object({
				device_id: text,
				name: z.string().nullish(),
				model: z.string().nullish(),
				os_version: z.string().nullish(),
			}),
		),
		(a) => ({
			path:
				'/api/v1/vulnerability-management/vulnerabilities/' +
				a.cve +
				'/devices',
			query: {
				page: a.page,
				size: a.size,
				filter: a.filter,
				sort_by: a.sort_by,
			},
		}),
	),
	'findings.software': operation(
		'Review affected software',
		'read',
		reportPage.extend({ cve }),
		report(
			// Iru also returns CVE rows in the software report.
			z.union([
				z.looseObject({
					name: text,
					bundle_id: z.string().nullish(),
					num_devices: z.number().nullish(),
					num_versions: z.number().nullish(),
				}),
				cveDetails,
			]),
		),
		(a) => ({
			path:
				'/api/v1/vulnerability-management/vulnerabilities/' +
				a.cve +
				'/software',
			query: {
				page: a.page,
				size: a.size,
				filter: a.filter,
				sort_by: a.sort_by,
			},
		}),
	),
	'devices.lock': operation(
		'Lock a device and discard the unlock PIN',
		'destructive',
		byId,
		receipt,
		(a) => ({
			method: 'POST',
			path: '/api/v1/devices/' + a.deviceId + '/action/lock',
			receipt: 'lock',
		}),
	),
	'devices.restart': operation(
		'Request a device restart',
		'destructive',
		byId,
		receipt,
		(a) => ({
			method: 'POST',
			path: '/api/v1/devices/' + a.deviceId + '/action/restart',
			receipt: 'empty',
		}),
	),
	'devices.shutdown': operation(
		'Request a device shutdown',
		'destructive',
		byId,
		receipt,
		(a) => ({
			method: 'POST',
			path: '/api/v1/devices/' + a.deviceId + '/action/shutdown',
			receipt: 'empty',
		}),
	),
	'devices.erase': operation(
		'Permanently erase a device with an optional six-digit PIN',
		'destructive',
		byId.extend({
			PIN: z
				.string()
				.regex(/^\d{6}$/)
				.optional(),
		}),
		receipt,
		(a) => ({
			method: 'POST',
			path: '/api/v1/devices/' + a.deviceId + '/action/erase',
			body: a.PIN === undefined ? undefined : { PIN: a.PIN },
			receipt: 'empty',
		}),
	),
};
export const kandjiEndpoints = {
	devices: {
		list: operations['devices.list'].endpoint,
		get: operations['devices.get'].endpoint,
		details: operations['devices.details'].endpoint,
		lostMode: operations['devices.lostMode'].endpoint,
		apps: operations['devices.apps'].endpoint,
		status: operations['devices.status'].endpoint,
		library: operations['devices.library'].endpoint,
		parameters: operations['devices.parameters'].endpoint,
		lock: operations['devices.lock'].endpoint,
		restart: operations['devices.restart'].endpoint,
		shutdown: operations['devices.shutdown'].endpoint,
		erase: operations['devices.erase'].endpoint,
	},
	blueprints: {
		list: operations['blueprints.list'].endpoint,
		get: operations['blueprints.get'].endpoint,
	},
	threats: {
		list: operations['threats.list'].endpoint,
		behavioral: operations['threats.behavioral'].endpoint,
	},
	tags: { list: operations['tags.list'].endpoint },
	prism: {
		firewall: operations['prism.firewall'].endpoint,
		fileVault: operations['prism.fileVault'].endpoint,
		gatekeeper: operations['prism.gatekeeper'].endpoint,
		applications: operations['prism.applications'].endpoint,
		hardware: operations['prism.hardware'].endpoint,
	},
	findings: {
		detections: operations['findings.detections'].endpoint,
		list: operations['findings.list'].endpoint,
		get: operations['findings.get'].endpoint,
		devices: operations['findings.devices'].endpoint,
		software: operations['findings.software'].endpoint,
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
export const kandjiEndpointSchemas = selectOperations(({ input, output }) => ({
	input,
	output,
}));
export const kandjiEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const kandjiEndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const kandjiEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
