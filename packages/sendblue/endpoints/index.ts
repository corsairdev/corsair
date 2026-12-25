import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { Args, Route } from '../client';
import { send } from '../client';
import type { SendblueContext } from '../index';
import { routes } from './routes';
import {
	sendblueEndpointInputSchemas as inputs,
	sendblueEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// A key that is data, such as a phone number or an email address, stays out of the message.
const where = (path: readonly PropertyKey[] = []) =>
	path
		.map((part) =>
			typeof part === 'number' || /^[a-z_][\w.-]{0,63}$/i.test(String(part))
				? String(part)
				: '(key)',
		)
		.join('.');

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<SendblueContext, Input<K>, Output<K>> {
	const { riskLevel }: Route = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) {
			const issue = input.error.issues[0];
			const field =
				issue?.code === 'unrecognized_keys'
					? [...issue.path, ...issue.keys.slice(0, 1)]
					: issue?.path;
			throw new Error(
				'Invalid Sendblue ' + id + ' input at ' + (where(field) || 'request'),
			);
		}
		// Every input schema is an object, so its parsed value is a record of fields.
		const raw = await send(ctx.key, id, input.data as Args);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				(riskLevel === 'read'
					? 'Sendblue ' + id + ' answered in an unexpected form at '
					: 'Sendblue accepted ' +
						id +
						', but its reply had an unexpected form at ') +
					(where(output.error.issues[0]?.path) || 'the top level') +
					'.' +
					(riskLevel === 'read' ? '' : ' Check the outcome before retrying.'),
			);
		// The schema picked by this id checked the value. Indexing widened its type.
		return output.data as Output<K>;
	};
}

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
	messages: {
		send: operation('messages.send'),
		sendCarousel: operation('messages.sendCarousel'),
		updateAppCard: operation('messages.updateAppCard'),
		list: operation('messages.list'),
		get: operation('messages.get'),
		getStatus: operation('messages.getStatus'),
		remove: operation('messages.remove'),
		react: operation('messages.react'),
		markRead: operation('messages.markRead'),
		setTyping: operation('messages.setTyping'),
		requestLocation: operation('messages.requestLocation'),
	},
	groups: {
		sendMessage: operation('groups.sendMessage'),
		get: operation('groups.get'),
		addMember: operation('groups.addMember'),
		removeMember: operation('groups.removeMember'),
		rename: operation('groups.rename'),
		setPhoto: operation('groups.setPhoto'),
	},
	contacts: {
		list: operation('contacts.list'),
		get: operation('contacts.get'),
		count: operation('contacts.count'),
		lookup: operation('contacts.lookup'),
		create: operation('contacts.create'),
		createMany: operation('contacts.createMany'),
		update: operation('contacts.update'),
		setTags: operation('contacts.setTags'),
		remove: operation('contacts.remove'),
		removeMany: operation('contacts.removeMany'),
		setOptOut: operation('contacts.setOptOut'),
		sendVerification: operation('contacts.sendVerification'),
	},
	verifiedContacts: {
		list: operation('verifiedContacts.list'),
		get: operation('verifiedContacts.get'),
		create: operation('verifiedContacts.create'),
	},
	lookups: {
		checkImessage: operation('lookups.checkImessage'),
		checkCapabilities: operation('lookups.checkCapabilities'),
		checkRcs: operation('lookups.checkRcs'),
	},
	locations: {
		list: operation('locations.list'),
		get: operation('locations.get'),
	},
	media: {
		upload: operation('media.upload'),
		uploadFromUrl: operation('media.uploadFromUrl'),
	},
	lines: {
		listStates: operation('lines.listStates'),
		getUsage: operation('lines.getUsage'),
		getContactStatus: operation('lines.getContactStatus'),
		listAreaCodes: operation('lines.listAreaCodes'),
		previewAdd: operation('lines.previewAdd'),
		add: operation('lines.add'),
		previewRemove: operation('lines.previewRemove'),
		remove: operation('lines.remove'),
		getCallForwarding: operation('lines.getCallForwarding'),
		setCallForwarding: operation('lines.setCallForwarding'),
		clearCallForwarding: operation('lines.clearCallForwarding'),
	},
	profiles: {
		get: operation('profiles.get'),
		set: operation('profiles.set'),
		remove: operation('profiles.remove'),
		share: operation('profiles.share'),
	},
	seats: {
		list: operation('seats.list'),
		get: operation('seats.get'),
		count: operation('seats.count'),
		create: operation('seats.create'),
		setForwarding: operation('seats.setForwarding'),
	},
	settings: {
		setAutoMarkRead: operation('settings.setAutoMarkRead'),
		setAutoTyping: operation('settings.setAutoTyping'),
	},
	verifyServices: {
		list: operation('verifyServices.list'),
		get: operation('verifyServices.get'),
		create: operation('verifyServices.create'),
		update: operation('verifyServices.update'),
		remove: operation('verifyServices.remove'),
	},
	verifications: {
		create: operation('verifications.create'),
		get: operation('verifications.get'),
		list: operation('verifications.list'),
	},
	authenticators: {
		list: operation('authenticators.list'),
		remove: operation('authenticators.remove'),
	},
	sandboxes: {
		list: operation('sandboxes.list'),
		create: operation('sandboxes.create'),
		runCommand: operation('sandboxes.runCommand'),
		writeFile: operation('sandboxes.writeFile'),
		readFile: operation('sandboxes.readFile'),
		remove: operation('sandboxes.remove'),
	},
	webhooks: {
		list: operation('webhooks.list'),
		create: operation('webhooks.create'),
		remove: operation('webhooks.remove'),
	},
};
