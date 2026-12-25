import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { AdaptyContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	adaptyEndpointInputSchemas as inputs,
	adaptyEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<AdaptyContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Adapty ${id} input at ${issue?.path.join('.') || 'request'}: ${issue?.message ?? 'not accepted'}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change, and the transport has already
		// refused an error, so any other answer means that it is done.
		if (!output.success && empty && riskLevel !== 'read')
			return null as Output<K>;
		if (!output.success) {
			const place = output.error.issues[0]?.path.join('.') || 'the top level';
			throw new Error(
				riskLevel === 'read'
					? `Adapty ${id} answered in a shape this operation does not know, at ${place}.`
					: `Adapty accepted ${id}, but its reply has a shape this operation does not know, at ${place}. Check the outcome before retrying.`,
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
	profiles: {
		get: operation('profiles.get'),
		create: operation('profiles.create'),
		update: operation('profiles.update'),
		delete: operation('profiles.delete'),
	},
	accessLevels: {
		grant: operation('accessLevels.grant'),
		revoke: operation('accessLevels.revoke'),
	},
	purchases: {
		recordOneTime: operation('purchases.recordOneTime'),
		recordSubscription: operation('purchases.recordSubscription'),
		importStripe: operation('purchases.importStripe'),
		importPaddle: operation('purchases.importPaddle'),
	},
	refundSaver: {
		get: operation('refundSaver.get'),
		update: operation('refundSaver.update'),
	},
	integrationIds: {
		get: operation('integrationIds.get'),
		set: operation('integrationIds.set'),
	},
	paywalls: {
		list: operation('paywalls.list'),
		get: operation('paywalls.get'),
		updateRemoteConfigs: operation('paywalls.updateRemoteConfigs'),
	},
	currency: {
		listBalances: operation('currency.listBalances'),
		listTransactions: operation('currency.listTransactions'),
		createTransaction: operation('currency.createTransaction'),
	},
	analytics: {
		getChart: operation('analytics.getChart'),
		getCohorts: operation('analytics.getCohorts'),
		getConversion: operation('analytics.getConversion'),
		getFunnel: operation('analytics.getFunnel'),
		getLtv: operation('analytics.getLtv'),
		getRetention: operation('analytics.getRetention'),
		listPlacements: operation('analytics.listPlacements'),
	},
	mail: {
		saveProfile: operation('mail.saveProfile'),
		deleteProfile: operation('mail.deleteProfile'),
		sendTransactionEvent: operation('mail.sendTransactionEvent'),
		sendCustomEvent: operation('mail.sendCustomEvent'),
	},
	web: {
		getPaywall: operation('web.getPaywall'),
		recordPaywallView: operation('web.recordPaywallView'),
		addAttribution: operation('web.addAttribution'),
	},
};
