import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { send } from '../client';
import type { AppsflyerContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	appsflyerEndpointInputSchemas as inputs,
	appsflyerEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

/** Every field name in a schema. */
// A JSON schema can hold anything at any depth.
function names(node: unknown, found = new Set<string>()): Set<string> {
	if (typeof node !== 'object' || !node) return found;
	for (const [key, inner] of Object.entries(node)) {
		if (key === 'properties')
			for (const name of Object.keys(inner)) found.add(name);
		names(inner, found);
	}
	return found;
}

/** Where a value is wrong. A name the schema does not have came from a person and can be personal, so it stays out. */
function place(schema: z.ZodType, path: readonly PropertyKey[]) {
	const known = names(
		z.toJSONSchema(schema, { io: 'input', unrepresentable: 'any' }),
	);
	return path
		.map((part) =>
			typeof part === 'number' || known.has(String(part)) ? String(part) : '…',
		)
		.join('.');
}

/** What is wrong with an argument, without its value. */
function reason(issue: z.core.$ZodIssue | undefined) {
	if (issue?.code !== 'unrecognized_keys')
		return issue?.message ?? 'not accepted';
	// Only what looks like a field name is repeated: a key can also be an address or a phone number.
	const typed = issue.keys.filter((name) => /^[A-Za-z_]\w{0,39}$/.test(name));
	return `there is no such field${typed.length ? `: ${typed.join(', ')}` : ''}`;
}

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<AppsflyerContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid AppsFlyer ${id} input at ${place(inputs[id], issue?.path ?? []) || 'request'}: ${reason(issue)}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		// An answer nobody documented is no proof that a change is done.
		if (!output.success) {
			const { riskLevel }: Route = routes[id];
			const at =
				place(outputs[id], output.error.issues[0]?.path ?? []) ||
				'the top level';
			throw new Error(
				riskLevel === 'read'
					? `AppsFlyer ${id} answered in a shape this operation does not know, at ${at}.`
					: `AppsFlyer accepted ${id}, but its reply has a shape this operation does not know, at ${at}. Check the outcome before retrying.`,
			);
		}
		// The schema for this id checked the value; indexing by id widened its type.
		return output.data as Output<K>;
	};
}

const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel, irreversible }: Route = routes[id];
		return [
			id,
			{ description, riskLevel, ...(irreversible && { irreversible }) },
		];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	apps: {
		list: operation('apps.list'),
		create: operation('apps.create'),
		updateSettings: operation('apps.updateSettings'),
		delete: operation('apps.delete'),
	},
	rawReports: {
		installs: operation('rawReports.installs'),
		inAppEvents: operation('rawReports.inAppEvents'),
		uninstalls: operation('rawReports.uninstalls'),
		reinstalls: operation('rawReports.reinstalls'),
		organicInstalls: operation('rawReports.organicInstalls'),
		organicInAppEvents: operation('rawReports.organicInAppEvents'),
		organicUninstalls: operation('rawReports.organicUninstalls'),
		organicReinstalls: operation('rawReports.organicReinstalls'),
		retargetingConversions: operation('rawReports.retargetingConversions'),
		retargetingInAppEvents: operation('rawReports.retargetingInAppEvents'),
		adRevenue: operation('rawReports.adRevenue'),
		organicAdRevenue: operation('rawReports.organicAdRevenue'),
		retargetingAdRevenue: operation('rawReports.retargetingAdRevenue'),
		blockedInstalls: operation('rawReports.blockedInstalls'),
		blockedInAppEvents: operation('rawReports.blockedInAppEvents'),
		blockedClicks: operation('rawReports.blockedClicks'),
		blockedInstallPostbacks: operation('rawReports.blockedInstallPostbacks'),
		fraudulentInstalls: operation('rawReports.fraudulentInstalls'),
		fraudulentInAppEvents: operation('rawReports.fraudulentInAppEvents'),
		installPostbacks: operation('rawReports.installPostbacks'),
		inAppEventPostbacks: operation('rawReports.inAppEventPostbacks'),
		retargetingPostbacks: operation('rawReports.retargetingPostbacks'),
		retargetingInAppEventPostbacks: operation(
			'rawReports.retargetingInAppEventPostbacks',
		),
	},
	reports: {
		partners: operation('reports.partners'),
		partnersDaily: operation('reports.partnersDaily'),
		daily: operation('reports.daily'),
		geo: operation('reports.geo'),
		geoDaily: operation('reports.geoDaily'),
		master: operation('reports.master'),
		lastMasterUpdate: operation('reports.lastMasterUpdate'),
		cohort: operation('reports.cohort'),
	},
	skan: {
		getPerformance: operation('skan.getPerformance'),
		getPostbacks: operation('skan.getPostbacks'),
		exportConversionSchema: operation('skan.exportConversionSchema'),
		getConversionSchema: operation('skan.getConversionSchema'),
		copyConversionSchema: operation('skan.copyConversionSchema'),
		listPartnerSchemas: operation('skan.listPartnerSchemas'),
		listPartnerSchemasV4: operation('skan.listPartnerSchemasV4'),
	},
	links: {
		create: operation('links.create'),
		get: operation('links.get'),
		update: operation('links.update'),
		delete: operation('links.delete'),
		getQrCode: operation('links.getQrCode'),
		getQuota: operation('links.getQuota'),
	},
	events: {
		sendInApp: operation('events.sendInApp'),
		sendFirstOpen: operation('events.sendFirstOpen'),
		sendSession: operation('events.sendSession'),
		sendDeviceEvent: operation('events.sendDeviceEvent'),
		getInstallData: operation('events.getInstallData'),
	},
	pushApi: {
		get: operation('pushApi.get'),
		update: operation('pushApi.update'),
		testUrl: operation('pushApi.testUrl'),
		listEventTypes: operation('pushApi.listEventTypes'),
		listFields: operation('pushApi.listFields'),
		deleteToken: operation('pushApi.deleteToken'),
	},
	integrations: {
		list: operation('integrations.list'),
		getSettings: operation('integrations.getSettings'),
		getRequiredSettings: operation('integrations.getRequiredSettings'),
		copy: operation('integrations.copy'),
	},
	adRevenue: {
		listIntegrations: operation('adRevenue.listIntegrations'),
		deleteIntegrations: operation('adRevenue.deleteIntegrations'),
		deleteAllIntegrations: operation('adRevenue.deleteAllIntegrations'),
	},
	netRevenue: {
		listCommissionRates: operation('netRevenue.listCommissionRates'),
		deleteCommissionRates: operation('netRevenue.deleteCommissionRates'),
		setCommissionRates: operation('netRevenue.setCommissionRates'),
		listTaxRates: operation('netRevenue.listTaxRates'),
		createTaxRates: operation('netRevenue.createTaxRates'),
	},
	costs: {
		upload: operation('costs.upload'),
		getUpload: operation('costs.getUpload'),
	},
	users: {
		list: operation('users.list'),
		create: operation('users.create'),
		listRoles: operation('users.listRoles'),
		delete: operation('users.delete'),
	},
	auditLogs: { list: operation('auditLogs.list') },
	audiences: {
		list: operation('audiences.list'),
		listPartners: operation('audiences.listPartners'),
		listSplitPartners: operation('audiences.listSplitPartners'),
		getPartners: operation('audiences.getPartners'),
		setPartners: operation('audiences.setPartners'),
		removeAllPartners: operation('audiences.removeAllPartners'),
		getSplitPartners: operation('audiences.getSplitPartners'),
		setSplitPartners: operation('audiences.setSplitPartners'),
		create: operation('audiences.create'),
		uploadNow: operation('audiences.uploadNow'),
		pause: operation('audiences.pause'),
		addPeople: operation('audiences.addPeople'),
		removePeople: operation('audiences.removePeople'),
		replacePeople: operation('audiences.replacePeople'),
		addIdentifiers: operation('audiences.addIdentifiers'),
		removeIdentifiers: operation('audiences.removeIdentifiers'),
		setUserAttributes: operation('audiences.setUserAttributes'),
	},
	privacy: {
		getSupported: operation('privacy.getSupported'),
		requestData: operation('privacy.requestData'),
		requestErasure: operation('privacy.requestErasure'),
		getRequest: operation('privacy.getRequest'),
		cancelRequest: operation('privacy.cancelRequest'),
		downloadReport: operation('privacy.downloadReport'),
	},
	testDevices: {
		add: operation('testDevices.add'),
		remove: operation('testDevices.remove'),
		listEvents: operation('testDevices.listEvents'),
	},
	clickSigning: {
		getSettings: operation('clickSigning.getSettings'),
		setMode: operation('clickSigning.setMode'),
		setCircuitBreaker: operation('clickSigning.setCircuitBreaker'),
		excludeApp: operation('clickSigning.excludeApp'),
		includeApp: operation('clickSigning.includeApp'),
		revokeKey: operation('clickSigning.revokeKey'),
		testUrl: operation('clickSigning.testUrl'),
		getReport: operation('clickSigning.getReport'),
	},
};
