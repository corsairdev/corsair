import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { SignrequestContext } from '../index';
import { routes } from './routes';
import {
	signrequestEndpointInputSchemas as inputs,
	signrequestEndpointOutputSchemas as outputs,
} from './types';

type Op = keyof typeof routes;
type Input<K extends Op> = z.input<(typeof inputs)[K]>;
type Output<K extends Op> = z.output<(typeof outputs)[K]>;
function operation<K extends Op>(
	id: K,
): CorsairEndpoint<SignrequestContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const checked = inputs[id].safeParse(args);
		if (!checked.success)
			throw new Error('Invalid Signrequest input for ' + id);
		const raw = await send(ctx.key, routes[id], checked.data);
		const result = outputs[id].safeParse(raw);
		if (!result.success)
			throw new Error(
				'Invalid Signrequest response for ' +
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
	auditEvents: { list: operation('auditEvents.list') },
	documentAttachments: {
		list: operation('documentAttachments.list'),
		create: operation('documentAttachments.create'),
		get: operation('documentAttachments.get'),
	},
	documentsSearch: { list: operation('documentsSearch.list') },
	documents: {
		list: operation('documents.list'),
		create: operation('documents.create'),
		get: operation('documents.get'),
		delete: operation('documents.delete'),
	},
	events: { list: operation('events.list'), get: operation('events.get') },
	signrequestQuickCreate: {
		create: operation('signrequestQuickCreate.create'),
	},
	signrequests: {
		list: operation('signrequests.list'),
		create: operation('signrequests.create'),
		get: operation('signrequests.get'),
		cancelSignrequest: operation('signrequests.cancelSignrequest'),
		forwardSigner: operation('signrequests.forwardSigner'),
		resendSignrequestEmail: operation('signrequests.resendSignrequestEmail'),
	},
	teamMembers: {
		list: operation('teamMembers.list'),
		get: operation('teamMembers.get'),
	},
	teams: {
		list: operation('teams.list'),
		create: operation('teams.create'),
		get: operation('teams.get'),
		partialUpdate: operation('teams.partialUpdate'),
		delete: operation('teams.delete'),
		inviteMember: operation('teams.inviteMember'),
	},
	templates: {
		list: operation('templates.list'),
		get: operation('templates.get'),
	},
	webhooks: {
		list: operation('webhooks.list'),
		create: operation('webhooks.create'),
		get: operation('webhooks.get'),
		update: operation('webhooks.update'),
		partialUpdate: operation('webhooks.partialUpdate'),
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
