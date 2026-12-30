import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { failure, send } from '../client';
import type { ManychatContext } from '../index';
import { routes } from './routes';
import {
	manychatEndpointInputSchemas as inputs,
	manychatEndpointOutputSchemas as outputs,
} from './types';

type Op = keyof typeof routes;
type Input<K extends Op> = z.input<(typeof inputs)[K]>;
type Output<K extends Op> = z.output<(typeof outputs)[K]>;
/** The fields that didn't fit, by name: never their values. */
function where(error: z.ZodError): string {
	const names = error.issues.map((issue) => {
		const path = issue.path.map(String).join('.');
		// A field that isn't in the schema is named in `keys`, not in the path.
		return issue.code === 'unrecognized_keys'
			? issue.keys.map((key) => (path ? `${path}.${key}` : key)).join(', ')
			: path;
	});
	const known = [...new Set(names.filter(Boolean))].slice(0, 5);
	return known.length ? ' at ' + known.join(', ') : '';
}
function operation<K extends Op>(
	id: K,
): CorsairEndpoint<ManychatContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const route = routes[id];
		const checked = inputs[id].safeParse(args);
		if (!checked.success)
			throw failure(
				route,
				400,
				`Invalid Manychat input for ${id}${where(checked.error)}.`,
			);
		const raw = await send(ctx.key, route, checked.data);
		const result = outputs[id].safeParse(raw);
		// Indexing by the same operation selects its matching result type.
		if (result.success) return result.data as Output<K>;
		if (route.riskLevel === 'read')
			throw failure(
				route,
				502,
				`Invalid Manychat response for ${id}${where(result.error)}.`,
			);
		// Manychat confirmed this change (`send` checks that), only its details
		// can't be read. An error here would make the caller send it twice.
		return { status: 'success' } as Output<K>;
	};
}
export const endpoints = {
	page: {
		getInfo: operation('page.getInfo'),
		createTag: operation('page.createTag'),
		getTags: operation('page.getTags'),
		removeTag: operation('page.removeTag'),
		removeTagByName: operation('page.removeTagByName'),
		createCustomField: operation('page.createCustomField'),
		getGrowthTools: operation('page.getGrowthTools'),
		getFlows: operation('page.getFlows'),
		getCustomFields: operation('page.getCustomFields'),
		getOtnTopics: operation('page.getOtnTopics'),
		getBotFields: operation('page.getBotFields'),
		createBotField: operation('page.createBotField'),
		setBotField: operation('page.setBotField'),
		setBotFieldByName: operation('page.setBotFieldByName'),
		setBotFields: operation('page.setBotFields'),
	},
	sending: {
		sendContent: operation('sending.sendContent'),
		sendFlow: operation('sending.sendFlow'),
	},
	subscriber: {
		getInfo: operation('subscriber.getInfo'),
		findByName: operation('subscriber.findByName'),
		findByCustomField: operation('subscriber.findByCustomField'),
		findBySystemField: operation('subscriber.findBySystemField'),
		addTag: operation('subscriber.addTag'),
		addTagByName: operation('subscriber.addTagByName'),
		removeTag: operation('subscriber.removeTag'),
		removeTagByName: operation('subscriber.removeTagByName'),
		setCustomField: operation('subscriber.setCustomField'),
		setCustomFields: operation('subscriber.setCustomFields'),
		setCustomFieldByName: operation('subscriber.setCustomFieldByName'),
		createSubscriber: operation('subscriber.createSubscriber'),
		updateSubscriber: operation('subscriber.updateSubscriber'),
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
