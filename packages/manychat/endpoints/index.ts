import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { ManychatContext } from '../index';
import { routes } from './routes';
import {
	manychatEndpointInputSchemas as inputs,
	manychatEndpointOutputSchemas as outputs,
} from './types';

type Op = keyof typeof routes;
type Input<K extends Op> = z.input<(typeof inputs)[K]>;
type Output<K extends Op> = z.output<(typeof outputs)[K]>;
/** The field that didn't fit, by name: never its value. */
function where(error: z.ZodError): string {
	const path = error.issues[0]?.path.map(String).join('.');
	return path ? ' at ' + path : '';
}
function operation<K extends Op>(
	id: K,
): CorsairEndpoint<ManychatContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const checked = inputs[id].safeParse(args);
		if (!checked.success) throw new Error('Invalid Manychat input for ' + id);
		const raw = await send(ctx.key, routes[id], checked.data);
		const result = outputs[id].safeParse(raw);
		if (!result.success)
			throw new Error(
				'Invalid Manychat response for ' +
					id +
					where(result.error) +
					(routes[id].riskLevel === 'read'
						? '.'
						: '. Check the outcome before retrying.'),
			);
		// Indexing by the same operation selects its matching result type.
		return result.data as Output<K>;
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
