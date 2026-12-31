import type { CorsairEndpoint } from 'corsair/core';
import { decryptWithDEK } from 'corsair/core';
import { z } from 'zod';
import { send } from '../client';
import type { MandrillContext } from '../index';
import { routes } from './routes';
import {
	mandrillEndpointInputSchemas as inputs,
	mandrillEndpointOutputSchemas as outputs,
} from './types';

type Op = keyof typeof routes;
type Input<K extends Op> = z.input<(typeof inputs)[K]>;
type Output<K extends Op> = z.output<(typeof outputs)[K]>;
const storedCredential = z.object({ api_key: z.string().min(1) });

async function matchesWriteTarget(ctx: MandrillContext, target: string) {
	if (!ctx.database) return !ctx.keys && target === 'default';
	if (!ctx.keys || !ctx.tenantId) return false;
	const accounts = ctx.database.db
		.selectFrom('corsair_accounts as a')
		.innerJoin('corsair_integrations as i', 'i.id', 'a.integration_id')
		.where('a.tenant_id', '=', ctx.tenantId)
		.where('i.name', '=', 'mandrill');
	// The SDK can cache an unscoped row ID across reconnects. Only an implicit
	// client with one live account can use a different ID from that cache.
	if ((await ctx.$getAccountId()) !== target) {
		if (!('hasExplicitAccount' in ctx) || ctx.hasExplicitAccount !== false)
			return false;
		const other = await accounts
			.where('a.id', '!=', target)
			.select('a.id')
			.executeTakeFirst();
		if (other) return false;
	}
	// Check the credential on the exact live row. Only the key already bound by
	// the SDK is ever sent, even if the row or a hook changes the credential.
	const row = await accounts
		.where('a.id', '=', target)
		.select('a.config')
		.executeTakeFirst();
	if (!row) return false;
	try {
		const config = storedCredential.safeParse(
			typeof row.config === 'string' ? JSON.parse(row.config) : row.config,
		);
		if (!config.success) return false;
		return (
			decryptWithDEK(config.data.api_key, await ctx.keys.get_dek()).trim() ===
			ctx.key
		);
	} catch {
		return false;
	}
}

function operation<K extends Op>(
	id: K,
): CorsairEndpoint<MandrillContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const checked = inputs[id].safeParse(args);
		if (!checked.success) throw new Error('Invalid Mandrill input for ' + id);
		let request: object = checked.data;
		if (routes[id].riskLevel !== 'read') {
			if (!('targetAccountId' in checked.data))
				throw new Error('Missing Mandrill account selection.');
			const { targetAccountId, ...payload } = checked.data;
			if (!(await matchesWriteTarget(ctx, targetAccountId)))
				// Nothing was sent. The status says so, which keeps the approval usable
				// from the account it was given for.
				throw Object.assign(
					new Error(
						'Mandrill write target does not match the selected account. Check the connection before requesting approval again.',
					),
					{ status: 409 },
				);
			request = payload;
		}
		const raw = await send(ctx.key, routes[id], request);
		const result = outputs[id].safeParse(raw);
		if (!result.success)
			throw new Error(
				'Invalid Mandrill response for ' +
					id +
					(routes[id].riskLevel === 'read'
						? '.'
						: '. Check the outcome before retrying.'),
			);
		// Indexing by the same operation selects its matching result type.
		return result.data as Output<K>;
	};
}
export const endpoints = {
	allowlists: {
		add: operation('allowlists.add'),
		list: operation('allowlists.list'),
		delete: operation('allowlists.delete'),
	},
	inbound: {
		domains: operation('inbound.domains'),
		addDomain: operation('inbound.addDomain'),
		checkDomain: operation('inbound.checkDomain'),
		deleteDomain: operation('inbound.deleteDomain'),
		routes: operation('inbound.routes'),
		addRoute: operation('inbound.addRoute'),
		updateRoute: operation('inbound.updateRoute'),
		deleteRoute: operation('inbound.deleteRoute'),
	},
	ips: {
		list: operation('ips.list'),
		info: operation('ips.info'),
		listPools: operation('ips.listPools'),
		poolInfo: operation('ips.poolInfo'),
		checkCustomDns: operation('ips.checkCustomDns'),
	},
	mctemplates: {
		info: operation('mctemplates.info'),
		list: operation('mctemplates.list'),
		render: operation('mctemplates.render'),
		timeSeries: operation('mctemplates.timeSeries'),
	},
	messages: {
		sendSms: operation('messages.sendSms'),
		send: operation('messages.send'),
		sendTemplate: operation('messages.sendTemplate'),
		sendMcTemplate: operation('messages.sendMcTemplate'),
		search: operation('messages.search'),
		searchTimeSeries: operation('messages.searchTimeSeries'),
		info: operation('messages.info'),
		content: operation('messages.content'),
		parse: operation('messages.parse'),
		sendRaw: operation('messages.sendRaw'),
		listScheduled: operation('messages.listScheduled'),
		cancelScheduled: operation('messages.cancelScheduled'),
		reschedule: operation('messages.reschedule'),
	},
	metadata: {
		list: operation('metadata.list'),
		add: operation('metadata.add'),
		update: operation('metadata.update'),
		delete: operation('metadata.delete'),
	},
	rejects: {
		add: operation('rejects.add'),
		list: operation('rejects.list'),
		delete: operation('rejects.delete'),
		addSms: operation('rejects.addSms'),
		listSms: operation('rejects.listSms'),
		deleteSms: operation('rejects.deleteSms'),
	},
	senders: {
		list: operation('senders.list'),
		domains: operation('senders.domains'),
		addDomain: operation('senders.addDomain'),
		deleteDomain: operation('senders.deleteDomain'),
		checkDomain: operation('senders.checkDomain'),
		verifyDomain: operation('senders.verifyDomain'),
		info: operation('senders.info'),
		timeSeries: operation('senders.timeSeries'),
	},
	subaccounts: {
		list: operation('subaccounts.list'),
		add: operation('subaccounts.add'),
		info: operation('subaccounts.info'),
		update: operation('subaccounts.update'),
		delete: operation('subaccounts.delete'),
		pause: operation('subaccounts.pause'),
		resume: operation('subaccounts.resume'),
	},
	tags: {
		list: operation('tags.list'),
		delete: operation('tags.delete'),
		info: operation('tags.info'),
		timeSeries: operation('tags.timeSeries'),
		allTimeSeries: operation('tags.allTimeSeries'),
	},
	templates: {
		add: operation('templates.add'),
		info: operation('templates.info'),
		update: operation('templates.update'),
		publish: operation('templates.publish'),
		delete: operation('templates.delete'),
		list: operation('templates.list'),
		timeSeries: operation('templates.timeSeries'),
		render: operation('templates.render'),
	},
	urls: {
		trackingDomains: operation('urls.trackingDomains'),
		addTrackingDomain: operation('urls.addTrackingDomain'),
		deleteTrackingDomain: operation('urls.deleteTrackingDomain'),
		checkTrackingDomain: operation('urls.checkTrackingDomain'),
	},
	users: {
		info: operation('users.info'),
		ping: operation('users.ping'),
		ping2: operation('users.ping2'),
		senders: operation('users.senders'),
	},
	webhooks: {
		list: operation('webhooks.list'),
		info: operation('webhooks.info'),
		update: operation('webhooks.update'),
		delete: operation('webhooks.delete'),
	},
};

// The operation keys are the same in all three static maps. Preserve each
// schema's concrete type when projecting those maps through Object.entries.
const names = Object.keys(routes) as Op[];
export const endpointMeta = Object.fromEntries(
	names.map((id) => [
		id,
		{ description: routes[id].description, riskLevel: routes[id].riskLevel },
	]),
) as { [K in Op]: Pick<(typeof routes)[K], 'riskLevel' | 'description'> };
export const endpointSchemas = Object.fromEntries(
	names.map((id) => [
		id,
		{
			input: inputs[id],
			output: outputs[id],
			description: routes[id].description,
		},
	]),
) as {
	[K in Op]: {
		input: (typeof inputs)[K];
		output: (typeof outputs)[K];
		description: string;
	};
};
