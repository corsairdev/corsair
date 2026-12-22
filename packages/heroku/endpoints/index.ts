import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { HerokuContext } from '../index';
import { routes } from './routes';
import {
	herokuEndpointInputSchemas as inputs,
	herokuEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// Only visit callback fields on the operations that own them. Other URLs are customer content.
function callbackAddress(data: unknown, path: string, writing = false): void {
	if (Array.isArray(data)) {
		for (const item of data) callbackAddress(item, path, writing);
		return;
	}
	if (!data || typeof data !== 'object') return;
	const [key, ...rest] = path.split('.');
	if (!key || !Object.hasOwn(data, key)) return;
	// Only string leaves at the configured path are callback URLs.
	const field: unknown = Reflect.get(data, key);
	if (rest.length) {
		callbackAddress(field, rest.join('.'), writing);
		return;
	}
	if (typeof field !== 'string') return;
	const match = /^(https?:\/\/[^:/@?#]*:)([^/@?#]+)(@.*)$/i.exec(field);
	if (!match) return;
	if (writing) {
		if (/^(?:\*|%2a){3}$/i.test(match[2]!))
			throw new Error('Enter the real callback password in ' + key);
		return;
	}
	Reflect.set(data, key, match[1] + '***' + match[3]);
}

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<HerokuContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Heroku ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		if (id.startsWith('appWebhook.'))
			callbackAddress(input.data, 'body.url', true);
		// The transport enumerates the validated fields of different operation inputs.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		if (id.startsWith('appWebhook.'))
			for (const path of ['url', 'items.url']) callbackAddress(raw, path);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Heroku ' +
					id +
					' response.' +
					(riskLevel === 'read' ? '' : ' Check the outcome before retrying.'),
			);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return output.data as Output<K>;
	};
}

// Project the same ID into the public schema and metadata maps.
const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	account: { get: operation('account.get') },
	accountDelinquency: { get: operation('accountDelinquency.get') },
	accountFeature: {
		get: operation('accountFeature.get'),
		list: operation('accountFeature.list'),
	},
	addOn: {
		list: operation('addOn.list'),
		get: operation('addOn.get'),
		create: operation('addOn.create'),
		remove: operation('addOn.remove'),
		getByApp: operation('addOn.getByApp'),
		listByApp: operation('addOn.listByApp'),
		update: operation('addOn.update'),
		listByUser: operation('addOn.listByUser'),
		listByTeam: operation('addOn.listByTeam'),
	},
	addOnAttachment: {
		get: operation('addOnAttachment.get'),
		list: operation('addOnAttachment.list'),
		listByAddOn: operation('addOnAttachment.listByAddOn'),
		listByApp: operation('addOnAttachment.listByApp'),
		getByApp: operation('addOnAttachment.getByApp'),
	},
	addOnRegionCapability: {
		list: operation('addOnRegionCapability.list'),
		listByAddOnService: operation('addOnRegionCapability.listByAddOnService'),
		listByRegion: operation('addOnRegionCapability.listByRegion'),
	},
	addOnService: {
		get: operation('addOnService.get'),
		list: operation('addOnService.list'),
	},
	app: {
		getLogs: operation('app.getLogs'),
		create: operation('app.create'),
		remove: operation('app.remove'),
		get: operation('app.get'),
		list: operation('app.list'),
		listOwnedAndCollaborated: operation('app.listOwnedAndCollaborated'),
		update: operation('app.update'),
		enableAcm: operation('app.enableAcm'),
		disableAcm: operation('app.disableAcm'),
		refreshAcm: operation('app.refreshAcm'),
	},
	appFeature: {
		get: operation('appFeature.get'),
		list: operation('appFeature.list'),
		update: operation('appFeature.update'),
	},
	appWebhook: {
		update: operation('appWebhook.update'),
		create: operation('appWebhook.create'),
		remove: operation('appWebhook.remove'),
		get: operation('appWebhook.get'),
		list: operation('appWebhook.list'),
	},
	build: {
		getLog: operation('build.getLog'),
		create: operation('build.create'),
		get: operation('build.get'),
		list: operation('build.list'),
		removeCache: operation('build.removeCache'),
		cancel: operation('build.cancel'),
	},
	collaborator: {
		create: operation('collaborator.create'),
		remove: operation('collaborator.remove'),
		get: operation('collaborator.get'),
		list: operation('collaborator.list'),
	},
	domain: {
		create: operation('domain.create'),
		remove: operation('domain.remove'),
		get: operation('domain.get'),
		list: operation('domain.list'),
	},
	dyno: {
		restart: operation('dyno.restart'),
		restartFormation: operation('dyno.restartFormation'),
		restartAll: operation('dyno.restartAll'),
		stop: operation('dyno.stop'),
		stopFormation: operation('dyno.stopFormation'),
		get: operation('dyno.get'),
		list: operation('dyno.list'),
	},
	dynoSize: {
		get: operation('dynoSize.get'),
		list: operation('dynoSize.list'),
		listForApp: operation('dynoSize.listForApp'),
	},
	formation: {
		get: operation('formation.get'),
		list: operation('formation.list'),
		update: operation('formation.update'),
	},
	generation: {
		get: operation('generation.get'),
		list: operation('generation.list'),
		listByTeam: operation('generation.listByTeam'),
	},
	pipeline: {
		create: operation('pipeline.create'),
		get: operation('pipeline.get'),
		remove: operation('pipeline.remove'),
		update: operation('pipeline.update'),
		list: operation('pipeline.list'),
	},
	pipelineBuild: { list: operation('pipelineBuild.list') },
	pipelineCoupling: {
		listByPipeline: operation('pipelineCoupling.listByPipeline'),
		listByCurrentUser: operation('pipelineCoupling.listByCurrentUser'),
		list: operation('pipelineCoupling.list'),
		listByTeam: operation('pipelineCoupling.listByTeam'),
		create: operation('pipelineCoupling.create'),
		get: operation('pipelineCoupling.get'),
		remove: operation('pipelineCoupling.remove'),
		update: operation('pipelineCoupling.update'),
		getByApp: operation('pipelineCoupling.getByApp'),
	},
	pipelineDeployment: { list: operation('pipelineDeployment.list') },
	pipelinePromotion: {
		create: operation('pipelinePromotion.create'),
		get: operation('pipelinePromotion.get'),
	},
	pipelinePromotionTarget: { list: operation('pipelinePromotionTarget.list') },
	pipelineRelease: { list: operation('pipelineRelease.list') },
	pipelineStack: { getDefault: operation('pipelineStack.getDefault') },
	plan: {
		get: operation('plan.get'),
		getByAddOn: operation('plan.getByAddOn'),
		listByAddOn: operation('plan.listByAddOn'),
	},
	rateLimit: { get: operation('rateLimit.get') },
	region: { get: operation('region.get'), list: operation('region.list') },
	release: {
		getOutput: operation('release.getOutput'),
		get: operation('release.get'),
		list: operation('release.list'),
		create: operation('release.create'),
		rollback: operation('release.rollback'),
	},
	reviewApp: {
		create: operation('reviewApp.create'),
		get: operation('reviewApp.get'),
		remove: operation('reviewApp.remove'),
		getByApp: operation('reviewApp.getByApp'),
		list: operation('reviewApp.list'),
		getConfiguration: operation('reviewApp.getConfiguration'),
	},
	sniEndpoint: {
		get: operation('sniEndpoint.get'),
		list: operation('sniEndpoint.list'),
	},
	space: {
		list: operation('space.list'),
		get: operation('space.get'),
		getNetworkAddressTranslation: operation(
			'space.getNetworkAddressTranslation',
		),
	},
	spaceTopology: { get: operation('spaceTopology.get') },
	stack: {
		get: operation('stack.get'),
		list: operation('stack.list'),
		listByApp: operation('stack.listByApp'),
	},
	team: {
		list: operation('team.list'),
		get: operation('team.get'),
		listByEnterpriseAccount: operation('team.listByEnterpriseAccount'),
	},
	teamApp: {
		get: operation('teamApp.get'),
		listByTeam: operation('teamApp.listByTeam'),
	},
	teamAppCollaborator: {
		get: operation('teamAppCollaborator.get'),
		list: operation('teamAppCollaborator.list'),
	},
	teamAppPermission: { list: operation('teamAppPermission.list') },
	teamDelinquency: { get: operation('teamDelinquency.get') },
	teamFeature: {
		get: operation('teamFeature.get'),
		list: operation('teamFeature.list'),
	},
	teamMember: {
		list: operation('teamMember.list'),
		listByMember: operation('teamMember.listByMember'),
	},
	teamSpace: { list: operation('teamSpace.list') },
	source: {
		create: operation('source.create'),
	},
	configVar: {
		update: operation('configVar.update'),
		listNames: operation('configVar.listNames'),
	},
};
