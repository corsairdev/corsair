import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { FireflyIIIContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	fireflyiiiEndpointInputSchemas as inputs,
	fireflyiiiEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

/** Names a field. A key that someone made up can be personal, so only a plain name is repeated. */
const named = (keys: readonly PropertyKey[]) =>
	keys
		.map((key) => (/^[A-Za-z0-9_]{1,40}$/.test(String(key)) ? key : '[name]'))
		.join('.');

/** Nothing, or an object or a list with nothing in it. */
const done = (raw: unknown) =>
	typeof raw === 'object' && Object.keys(raw ?? {}).length === 0;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<FireflyIIIContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			const why =
				issue?.code === 'unrecognized_keys'
					? `there is no field ${issue.keys.map((key) => named([key])).join(', ')}`
					: (issue?.message ?? 'not accepted');
			throw new Error(
				`Invalid Firefly III ${id} input at ${named(issue?.path ?? []) || 'request'}: ${why}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change. Anything but nothing or the
		// reply that is known to mean "done" could be a refusal.
		if (!output.success && empty && riskLevel !== 'read' && done(raw))
			return null as Output<K>;
		if (!output.success) {
			const place =
				named(output.error.issues[0]?.path ?? []) || 'the top level';
			throw new Error(
				riskLevel === 'read'
					? `Firefly III ${id} answered in a shape this operation does not know, at ${place}.`
					: `Firefly III accepted ${id}, but its reply has a shape this operation does not know, at ${place}. Check the outcome before retrying.`,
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
	charts: {
		accounts: operation('charts.accounts'),
		budgets: operation('charts.budgets'),
		categories: operation('charts.categories'),
	},
	accounts: {
		listTransactions: operation('accounts.listTransactions'),
		listAttachments: operation('accounts.listAttachments'),
		listPiggyBanks: operation('accounts.listPiggyBanks'),
		list: operation('accounts.list'),
		create: operation('accounts.create'),
		get: operation('accounts.get'),
		update: operation('accounts.update'),
		delete: operation('accounts.delete'),
		search: operation('accounts.search'),
	},
	attachments: {
		list: operation('attachments.list'),
		upload: operation('attachments.upload'),
		get: operation('attachments.get'),
		update: operation('attachments.update'),
		delete: operation('attachments.delete'),
		download: operation('attachments.download'),
	},
	availableBudgets: { list: operation('availableBudgets.list') },
	bills: {
		listRules: operation('bills.listRules'),
		listTransactions: operation('bills.listTransactions'),
		list: operation('bills.list'),
		create: operation('bills.create'),
		get: operation('bills.get'),
		update: operation('bills.update'),
		delete: operation('bills.delete'),
	},
	budgetLimits: {
		listTransactions: operation('budgetLimits.listTransactions'),
		listForBudget: operation('budgetLimits.listForBudget'),
		create: operation('budgetLimits.create'),
		get: operation('budgetLimits.get'),
		update: operation('budgetLimits.update'),
		delete: operation('budgetLimits.delete'),
		list: operation('budgetLimits.list'),
	},
	budgets: {
		listTransactions: operation('budgets.listTransactions'),
		listTransactionsWithout: operation('budgets.listTransactionsWithout'),
		list: operation('budgets.list'),
		create: operation('budgets.create'),
		get: operation('budgets.get'),
		update: operation('budgets.update'),
		delete: operation('budgets.delete'),
	},
	categories: {
		listTransactions: operation('categories.listTransactions'),
		list: operation('categories.list'),
		create: operation('categories.create'),
		get: operation('categories.get'),
		update: operation('categories.update'),
		delete: operation('categories.delete'),
	},
	exchangeRates: {
		list: operation('exchangeRates.list'),
		get: operation('exchangeRates.get'),
		delete: operation('exchangeRates.delete'),
		listForPair: operation('exchangeRates.listForPair'),
		deleteForPair: operation('exchangeRates.deleteForPair'),
		setForDate: operation('exchangeRates.setForDate'),
		setForPair: operation('exchangeRates.setForPair'),
	},
	linkTypes: {
		list: operation('linkTypes.list'),
		create: operation('linkTypes.create'),
		get: operation('linkTypes.get'),
		update: operation('linkTypes.update'),
		delete: operation('linkTypes.delete'),
	},
	transactionLinks: {
		list: operation('transactionLinks.list'),
		create: operation('transactionLinks.create'),
		get: operation('transactionLinks.get'),
		update: operation('transactionLinks.update'),
		delete: operation('transactionLinks.delete'),
	},
	groups: {
		listPiggyBanks: operation('groups.listPiggyBanks'),
		listBills: operation('groups.listBills'),
		list: operation('groups.list'),
		get: operation('groups.get'),
		update: operation('groups.update'),
		delete: operation('groups.delete'),
	},
	piggyBanks: {
		listEvents: operation('piggyBanks.listEvents'),
		list: operation('piggyBanks.list'),
		create: operation('piggyBanks.create'),
		get: operation('piggyBanks.get'),
		update: operation('piggyBanks.update'),
		setSaved: operation('piggyBanks.setSaved'),
		removeAccount: operation('piggyBanks.removeAccount'),
		delete: operation('piggyBanks.delete'),
	},
	recurrences: {
		listTransactions: operation('recurrences.listTransactions'),
		list: operation('recurrences.list'),
		create: operation('recurrences.create'),
		get: operation('recurrences.get'),
		update: operation('recurrences.update'),
		setSchedule: operation('recurrences.setSchedule'),
		updateTransaction: operation('recurrences.updateTransaction'),
		delete: operation('recurrences.delete'),
		trigger: operation('recurrences.trigger'),
	},
	ruleGroups: {
		listRules: operation('ruleGroups.listRules'),
		test: operation('ruleGroups.test'),
		trigger: operation('ruleGroups.trigger'),
		list: operation('ruleGroups.list'),
		create: operation('ruleGroups.create'),
		get: operation('ruleGroups.get'),
		update: operation('ruleGroups.update'),
		delete: operation('ruleGroups.delete'),
	},
	rules: {
		test: operation('rules.test'),
		trigger: operation('rules.trigger'),
		list: operation('rules.list'),
		create: operation('rules.create'),
		get: operation('rules.get'),
		update: operation('rules.update'),
		setTriggers: operation('rules.setTriggers'),
		setActions: operation('rules.setActions'),
		delete: operation('rules.delete'),
	},
	tags: {
		listTransactions: operation('tags.listTransactions'),
		list: operation('tags.list'),
		create: operation('tags.create'),
		get: operation('tags.get'),
		update: operation('tags.update'),
		delete: operation('tags.delete'),
	},
	currencies: {
		list: operation('currencies.list'),
		create: operation('currencies.create'),
		enable: operation('currencies.enable'),
		disable: operation('currencies.disable'),
		setPrimary: operation('currencies.setPrimary'),
		get: operation('currencies.get'),
		update: operation('currencies.update'),
		delete: operation('currencies.delete'),
		getPrimary: operation('currencies.getPrimary'),
	},
	transactions: {
		listLinks: operation('transactions.listLinks'),
		getBySplit: operation('transactions.getBySplit'),
		deleteSplit: operation('transactions.deleteSplit'),
		listAttachments: operation('transactions.listAttachments'),
		listPiggyBankEvents: operation('transactions.listPiggyBankEvents'),
		list: operation('transactions.list'),
		create: operation('transactions.create'),
		get: operation('transactions.get'),
		update: operation('transactions.update'),
		addSplit: operation('transactions.addSplit'),
		delete: operation('transactions.delete'),
		search: operation('transactions.search'),
		count: operation('transactions.count'),
	},
	summary: { get: operation('summary.get') },
	server: {
		getInfo: operation('server.getInfo'),
		getUser: operation('server.getUser'),
	},
	webhooks: {
		listMessages: operation('webhooks.listMessages'),
		listAttempts: operation('webhooks.listAttempts'),
		submit: operation('webhooks.submit'),
		list: operation('webhooks.list'),
		create: operation('webhooks.create'),
		get: operation('webhooks.get'),
		update: operation('webhooks.update'),
		delete: operation('webhooks.delete'),
	},
	insights: {
		expenses: operation('insights.expenses'),
		income: operation('insights.income'),
		transfers: operation('insights.transfers'),
	},
	exports: { get: operation('exports.get') },
};
