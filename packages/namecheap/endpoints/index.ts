import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { NamecheapContext } from '../index';
import { routes } from './routes';
import {
	namecheapEndpointInputSchemas as inputs,
	namecheapEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<NamecheapContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) throw new Error('Invalid Namecheap ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Namecheap ' +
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
	domains: {
		getList: operation('domains.getList'),
		check: operation('domains.check'),
		getInfo: operation('domains.getInfo'),
		getTldList: operation('domains.getTldList'),
		getRegistrarLock: operation('domains.getRegistrarLock'),
		setRegistrarLock: operation('domains.setRegistrarLock'),
		renew: operation('domains.renew'),
		create: operation('domains.create'),
		getContacts: operation('domains.getContacts'),
		reactivate: operation('domains.reactivate'),
		setContacts: operation('domains.setContacts'),
	},
	dns: {
		getEmailForwarding: operation('dns.getEmailForwarding'),
		getList: operation('dns.getList'),
		getHosts: operation('dns.getHosts'),
		setDefault: operation('dns.setDefault'),
		setCustom: operation('dns.setCustom'),
		setHosts: operation('dns.setHosts'),
		setEmailForwarding: operation('dns.setEmailForwarding'),
	},
	ns: {
		create: operation('ns.create'),
		delete: operation('ns.delete'),
		update: operation('ns.update'),
		getInfo: operation('ns.getInfo'),
	},
	transfer: {
		getStatus: operation('transfer.getStatus'),
		getList: operation('transfer.getList'),
		create: operation('transfer.create'),
		updateStatus: operation('transfer.updateStatus'),
	},
	users: {
		getBalances: operation('users.getBalances'),
		getPricing: operation('users.getPricing'),
		update: operation('users.update'),
	},
	ssl: {
		activate: operation('ssl.activate'),
		create: operation('ssl.create'),
		editDCVMethod: operation('ssl.editDCVMethod'),
		getApproverEmailList: operation('ssl.getApproverEmailList'),
		getInfo: operation('ssl.getInfo'),
		getList: operation('ssl.getList'),
		parseCSR: operation('ssl.parseCSR'),
		purchasemoresans: operation('ssl.purchasemoresans'),
		reissue: operation('ssl.reissue'),
		renew: operation('ssl.renew'),
		resendApproverEmail: operation('ssl.resendApproverEmail'),
		resendfulfillmentemail: operation('ssl.resendfulfillmentemail'),
		revokecertificate: operation('ssl.revokecertificate'),
	},
	address: {
		create: operation('address.create'),
		delete: operation('address.delete'),
		getInfo: operation('address.getInfo'),
		getList: operation('address.getList'),
		setDefault: operation('address.setDefault'),
		update: operation('address.update'),
	},
	whoisguard: {
		changeemailaddress: operation('whoisguard.changeemailaddress'),
		disable: operation('whoisguard.disable'),
		enable: operation('whoisguard.enable'),
		getlist: operation('whoisguard.getlist'),
	},
};
