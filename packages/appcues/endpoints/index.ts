import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { AppcuesContext } from '../index';
import { routes } from './routes';
import {
	appcuesEndpointInputSchemas as inputs,
	appcuesEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// Below these fields the keys are the customer's own words, so an error stops at the field.
const ownKeys = new Set<PropertyKey>(['attributes', 'rows', 'context']);
function place(path: PropertyKey[] = []) {
	const end = path.findIndex((part) => ownKeys.has(part));
	return (end < 0 ? path : path.slice(0, end + 1)).join('.');
}
function operation<K extends Id>(
	id: K,
): CorsairEndpoint<AppcuesContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Appcues ' +
					id +
					' input at ' +
					(place(
						id.endsWith('.updateProfile')
							? input.error.issues[0]?.path.slice(0, 1)
							: input.error.issues[0]?.path,
					) || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				riskLevel === 'read'
					? 'Invalid or empty Appcues ' + id + ' response.'
					: 'Appcues accepted ' +
							id +
							', but its reply was not the documented one. Check the outcome before retrying.',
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
	flows: {
		list: operation('flows.list'),
		get: operation('flows.get'),
		publish: operation('flows.publish'),
		unpublish: operation('flows.unpublish'),
	},
	flowsV2: {
		list: operation('flowsV2.list'),
		get: operation('flowsV2.get'),
		publish: operation('flowsV2.publish'),
		unpublish: operation('flowsV2.unpublish'),
	},
	pins: {
		list: operation('pins.list'),
		get: operation('pins.get'),
		publish: operation('pins.publish'),
		unpublish: operation('pins.unpublish'),
	},
	mobile: {
		list: operation('mobile.list'),
		get: operation('mobile.get'),
		publish: operation('mobile.publish'),
		unpublish: operation('mobile.unpublish'),
	},
	launchpads: {
		list: operation('launchpads.list'),
		get: operation('launchpads.get'),
		publish: operation('launchpads.publish'),
		unpublish: operation('launchpads.unpublish'),
	},
	banners: {
		list: operation('banners.list'),
		get: operation('banners.get'),
		publish: operation('banners.publish'),
		unpublish: operation('banners.unpublish'),
	},
	embeds: {
		list: operation('embeds.list'),
		get: operation('embeds.get'),
		publish: operation('embeds.publish'),
		unpublish: operation('embeds.unpublish'),
	},
	nps: {
		list: operation('nps.list'),
		get: operation('nps.get'),
		publish: operation('nps.publish'),
		unpublish: operation('nps.unpublish'),
	},
	checklists: {
		list: operation('checklists.list'),
		get: operation('checklists.get'),
		publish: operation('checklists.publish'),
		unpublish: operation('checklists.unpublish'),
	},
	segments: {
		list: operation('segments.list'),
		get: operation('segments.get'),
		create: operation('segments.create'),
		update: operation('segments.update'),
		remove: operation('segments.remove'),
		addUsers: operation('segments.addUsers'),
		removeUsers: operation('segments.removeUsers'),
		exportMembers: operation('segments.exportMembers'),
		emailMembers: operation('segments.emailMembers'),
	},
	tags: { list: operation('tags.list'), get: operation('tags.get') },
	users: {
		getProfile: operation('users.getProfile'),
		updateProfile: operation('users.updateProfile'),
		deleteProfile: operation('users.deleteProfile'),
		requestGdprDeletion: operation('users.requestGdprDeletion'),
		listEvents: operation('users.listEvents'),
		trackEvent: operation('users.trackEvent'),
	},
	groups: {
		getProfile: operation('groups.getProfile'),
		updateProfile: operation('groups.updateProfile'),
		addUsers: operation('groups.addUsers'),
	},
	imports: {
		profiles: operation('imports.profiles'),
		groups: operation('imports.groups'),
		events: operation('imports.events'),
	},
	exports: {
		events: operation('exports.events'),
		emailEvents: operation('exports.emailEvents'),
	},
	jobs: { list: operation('jobs.list'), get: operation('jobs.get') },
	screenshots: { get: operation('screenshots.get') },
	filteringRules: {
		get: operation('filteringRules.get'),
		replace: operation('filteringRules.replace'),
	},
	sdkKeys: {
		list: operation('sdkKeys.list'),
		create: operation('sdkKeys.create'),
		update: operation('sdkKeys.update'),
		remove: operation('sdkKeys.remove'),
	},
	security: {
		enableEnforcement: operation('security.enableEnforcement'),
		disableEnforcement: operation('security.disableEnforcement'),
		enableSecureIngest: operation('security.enableSecureIngest'),
		disableSecureIngest: operation('security.disableSecureIngest'),
	},
};
