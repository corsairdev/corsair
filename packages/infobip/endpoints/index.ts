import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { InfobipContext } from '../index';
import { routes } from './routes';
import {
	infobipEndpointInputSchemas as inputs,
	infobipEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<InfobipContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) throw new Error('Invalid Infobip ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Infobip ' +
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
	sms: {
		logs: operation('sms.logs'),
		send: operation('sms.send'),
		previewSmsMessage: operation('sms.previewSmsMessage'),
		sendText: operation('sms.sendText'),
		sendBinary: operation('sms.sendBinary'),
		getScheduledSmsMessages: operation('sms.getScheduledSmsMessages'),
		rescheduleSmsMessages: operation('sms.rescheduleSmsMessages'),
		getScheduledSmsMessagesStatus: operation(
			'sms.getScheduledSmsMessagesStatus',
		),
		updateScheduledSmsMessagesStatus: operation(
			'sms.updateScheduledSmsMessagesStatus',
		),
		logEndTag: operation('sms.logEndTag'),
		inbound: operation('sms.inbound'),
		deliveryReports: operation('sms.deliveryReports'),
		legacyReports: operation('sms.legacyReports'),
	},
};
