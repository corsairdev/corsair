import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { LiveKitContext } from '../index';
import { routes } from './routes';
import {
	livekitEndpointInputSchemas as inputs,
	livekitEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<LiveKitContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) {
			const issue = input.error.issues[0];
			if (
				issue?.code === 'custom' &&
				/^Use [A-Za-z0-9.]+ for /.test(issue.message)
			)
				throw new Error(issue.message);
			const path =
				issue?.path.map(String).join('.') ||
				(issue?.code === 'invalid_union'
					? issue.errors[0]?.[0]?.path.map(String).join('.')
					: undefined) ||
				'request';
			throw new Error('Invalid LiveKit ' + id + ' input at ' + path);
		}
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty LiveKit ' +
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
	rooms: {
		list: operation('rooms.list'),
		create: operation('rooms.create'),
		remove: operation('rooms.remove'),
		updateMetadata: operation('rooms.updateMetadata'),
		sendData: operation('rooms.sendData'),
		performRpc: operation('rooms.performRpc'),
		createWithPreset: operation('rooms.createWithPreset'),
	},
	participants: {
		list: operation('participants.list'),
		get: operation('participants.get'),
		remove: operation('participants.remove'),
		update: operation('participants.update'),
		move: operation('participants.move'),
		forward: operation('participants.forward'),
	},
	tracks: {
		mute: operation('tracks.mute'),
		updateSubscriptions: operation('tracks.updateSubscriptions'),
	},
	egress: {
		startRoomCompositeEgress: operation('egress.startRoomCompositeEgress'),
		startWebEgress: operation('egress.startWebEgress'),
		startTrackCompositeEgress: operation('egress.startTrackCompositeEgress'),
		startParticipantEgress: operation('egress.startParticipantEgress'),
		startTrackEgress: operation('egress.startTrackEgress'),
		startEgress: operation('egress.startEgress'),
		updateLayout: operation('egress.updateLayout'),
		updateStream: operation('egress.updateStream'),
		stopEgress: operation('egress.stopEgress'),
		list: operation('egress.list'),
		downloadRecording: operation('egress.downloadRecording'),
	},
	ingress: {
		list: operation('ingress.list'),
		create: operation('ingress.create'),
		update: operation('ingress.update'),
		delete: operation('ingress.delete'),
	},
	agents: {
		createDispatch: operation('agents.createDispatch'),
		deleteDispatch: operation('agents.deleteDispatch'),
		listDispatch: operation('agents.listDispatch'),
	},
	sip: {
		createInboundTrunk: operation('sip.createInboundTrunk'),
		updateInboundTrunk: operation('sip.updateInboundTrunk'),
		listInboundTrunk: operation('sip.listInboundTrunk'),
		getInboundTrunk: operation('sip.getInboundTrunk'),
		createOutboundTrunk: operation('sip.createOutboundTrunk'),
		updateOutboundTrunk: operation('sip.updateOutboundTrunk'),
		listOutboundTrunk: operation('sip.listOutboundTrunk'),
		getOutboundTrunk: operation('sip.getOutboundTrunk'),
		createDispatchRule: operation('sip.createDispatchRule'),
		updateDispatchRule: operation('sip.updateDispatchRule'),
		listDispatchRule: operation('sip.listDispatchRule'),
		deleteDispatchRule: operation('sip.deleteDispatchRule'),
		deleteTrunk: operation('sip.deleteTrunk'),
		createParticipant: operation('sip.createParticipant'),
		transferParticipant: operation('sip.transferParticipant'),
	},
};
