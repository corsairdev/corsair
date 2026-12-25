import type { CorsairEndpoint } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { send } from '../client';
import type { TradierContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	tradierEndpointInputSchemas as inputs,
	tradierEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<TradierContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Tradier ${id} input at ${issue?.path.join('.') || 'request'}: ${issue?.message ?? 'not accepted'}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const call = (key: string) =>
			send(key, id, input.data as Record<string, unknown>);
		const raw = await call(ctx.key).catch(async (error) => {
			// Core renews an expired sign-in for reads only. The server turned this change
			// away before doing anything, so it is sent once more with the new token.
			const { _refreshAuth: renew } = ctx as {
				_refreshAuth?: () => Promise<string>;
			};
			if (
				!renew ||
				routes[id].riskLevel === 'read' ||
				!(error instanceof ApiError) ||
				error.status !== 401
			)
				throw error;
			return call(await renew());
		});
		const output = outputs[id].safeParse(raw);
		const { riskLevel }: Route = routes[id];
		if (!output.success) {
			const place = output.error.issues[0]?.path.join('.') || 'the top level';
			throw new Error(
				riskLevel === 'read'
					? `Tradier ${id} answered in a shape this operation does not know, at ${place}.`
					: `Tradier accepted ${id}, but its reply has a shape this operation does not know, at ${place}. Check the outcome before retrying.`,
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
	account: {
		getProfile: operation('account.getProfile'),
		getBalances: operation('account.getBalances'),
		listBalanceHistory: operation('account.listBalanceHistory'),
		listHistory: operation('account.listHistory'),
		listGainLoss: operation('account.listGainLoss'),
	},
	positions: { list: operation('positions.list') },
	positionGroups: {
		list: operation('positionGroups.list'),
		create: operation('positionGroups.create'),
		update: operation('positionGroups.update'),
		delete: operation('positionGroups.delete'),
	},
	orders: {
		list: operation('orders.list'),
		previewEquity: operation('orders.previewEquity'),
		placeEquity: operation('orders.placeEquity'),
		previewOption: operation('orders.previewOption'),
		placeOption: operation('orders.placeOption'),
		previewMultileg: operation('orders.previewMultileg'),
		placeMultileg: operation('orders.placeMultileg'),
		previewCombo: operation('orders.previewCombo'),
		placeCombo: operation('orders.placeCombo'),
		previewOco: operation('orders.previewOco'),
		placeOco: operation('orders.placeOco'),
		previewOto: operation('orders.previewOto'),
		placeOto: operation('orders.placeOto'),
		previewOtoco: operation('orders.previewOtoco'),
		placeOtoco: operation('orders.placeOtoco'),
		get: operation('orders.get'),
		change: operation('orders.change'),
		cancel: operation('orders.cancel'),
	},
	quotes: {
		list: operation('quotes.list'),
		listMany: operation('quotes.listMany'),
	},
	options: {
		listChain: operation('options.listChain'),
		listStrikes: operation('options.listStrikes'),
		listExpirations: operation('options.listExpirations'),
		lookupSymbols: operation('options.lookupSymbols'),
	},
	prices: {
		listHistory: operation('prices.listHistory'),
		listTimeSales: operation('prices.listTimeSales'),
	},
	securities: {
		search: operation('securities.search'),
		lookup: operation('securities.lookup'),
		listEasyToBorrow: operation('securities.listEasyToBorrow'),
	},
	market: {
		getClock: operation('market.getClock'),
		getCalendar: operation('market.getCalendar'),
	},
	watchlists: {
		list: operation('watchlists.list'),
		create: operation('watchlists.create'),
		get: operation('watchlists.get'),
		update: operation('watchlists.update'),
		delete: operation('watchlists.delete'),
		addSymbols: operation('watchlists.addSymbols'),
		removeSymbol: operation('watchlists.removeSymbol'),
	},
};
