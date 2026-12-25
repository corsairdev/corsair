import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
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
): CorsairEndpoint<AdaptyContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Adapty ${id} input at ${place(inputs[id], issue?.path ?? []) || 'request'}: ${reason(issue)}`,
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
					? `Adapty ${id} answered in a shape this operation does not know, at ${at}.`
					: `Adapty accepted ${id}, but its reply has a shape this operation does not know, at ${at}. Check the outcome before retrying.`,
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
		setAnalyticsDisabled: operation('profiles.setAnalyticsDisabled'),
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
