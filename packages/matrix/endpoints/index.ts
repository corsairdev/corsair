import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { Args, Route } from '../client';
import { send } from '../client';
import type { MatrixContext } from '../index';
import { routes } from './routes';
import {
	matrixEndpointInputSchemas as inputs,
	matrixEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<MatrixContext, Input<K>, Output<K>> {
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
				'Invalid Matrix ' + id + ' input at ' + (where(field) || 'request'),
			);
		}
		// Every input schema is an object, so its parsed value is a record of fields.
		const raw = await send(ctx.key, id, input.data as Args);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				(riskLevel === 'read'
					? 'Matrix ' + id + ' answered in an unexpected form at '
					: 'Matrix accepted ' +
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
	me: {
		get: operation('me.get'),
		listContacts: operation('me.listContacts'),
		removeContact: operation('me.removeContact'),
		unbindContact: operation('me.unbindContact'),
	},
	server: {
		listVersions: operation('server.listVersions'),
		getCapabilities: operation('server.getCapabilities'),
		listCallTransports: operation('server.listCallTransports'),
	},
	rooms: {
		listJoined: operation('rooms.listJoined'),
		getSummary: operation('rooms.getSummary'),
		listShared: operation('rooms.listShared'),
		listSpaceRooms: operation('rooms.listSpaceRooms'),
		create: operation('rooms.create'),
		createDirect: operation('rooms.createDirect'),
		createDirectWithAdmins: operation('rooms.createDirectWithAdmins'),
		join: operation('rooms.join'),
		knock: operation('rooms.knock'),
		leave: operation('rooms.leave'),
		forget: operation('rooms.forget'),
		invite: operation('rooms.invite'),
		kick: operation('rooms.kick'),
		ban: operation('rooms.ban'),
		unban: operation('rooms.unban'),
		listMembers: operation('rooms.listMembers'),
		listJoinedMembers: operation('rooms.listJoinedMembers'),
		listState: operation('rooms.listState'),
		getState: operation('rooms.getState'),
		setPowerLevels: operation('rooms.setPowerLevels'),
		setState: operation('rooms.setState'),
		setName: operation('rooms.setName'),
		setTopic: operation('rooms.setTopic'),
		upgrade: operation('rooms.upgrade'),
		report: operation('rooms.report'),
	},
	aliases: {
		list: operation('aliases.list'),
		get: operation('aliases.get'),
		create: operation('aliases.create'),
		remove: operation('aliases.remove'),
	},
	directory: {
		list: operation('directory.list'),
		search: operation('directory.search'),
		getVisibility: operation('directory.getVisibility'),
		setVisibility: operation('directory.setVisibility'),
	},
	messages: {
		list: operation('messages.list'),
		send: operation('messages.send'),
		react: operation('messages.react'),
		redact: operation('messages.redact'),
		search: operation('messages.search'),
		getContext: operation('messages.getContext'),
		report: operation('messages.report'),
	},
	threads: {
		list: operation('threads.list'),
	},
	events: {
		get: operation('events.get'),
		findByTime: operation('events.findByTime'),
		send: operation('events.send'),
		listRelations: operation('events.listRelations'),
		listRelationsByKind: operation('events.listRelationsByKind'),
		listRelationsByType: operation('events.listRelationsByType'),
	},
	delayedEvents: {
		schedule: operation('delayedEvents.schedule'),
		get: operation('delayedEvents.get'),
		send: operation('delayedEvents.send'),
		cancel: operation('delayedEvents.cancel'),
		restart: operation('delayedEvents.restart'),
	},
	receipts: {
		send: operation('receipts.send'),
		setMarkers: operation('receipts.setMarkers'),
	},
	typing: {
		set: operation('typing.set'),
	},
	presence: {
		get: operation('presence.get'),
		set: operation('presence.set'),
	},
	profile: {
		get: operation('profile.get'),
		getField: operation('profile.getField'),
		setDisplayName: operation('profile.setDisplayName'),
		setAvatar: operation('profile.setAvatar'),
		setField: operation('profile.setField'),
		removeField: operation('profile.removeField'),
	},
	users: {
		search: operation('users.search'),
		report: operation('users.report'),
	},
	media: {
		upload: operation('media.upload'),
		download: operation('media.download'),
		getThumbnail: operation('media.getThumbnail'),
		getUrlPreview: operation('media.getUrlPreview'),
		getLimits: operation('media.getLimits'),
	},
	sync: {
		get: operation('sync.get'),
	},
	filters: {
		create: operation('filters.create'),
		get: operation('filters.get'),
	},
	notifications: {
		list: operation('notifications.list'),
	},
	pushRules: {
		list: operation('pushRules.list'),
		get: operation('pushRules.get'),
		set: operation('pushRules.set'),
		remove: operation('pushRules.remove'),
		getEnabled: operation('pushRules.getEnabled'),
		setEnabled: operation('pushRules.setEnabled'),
		getActions: operation('pushRules.getActions'),
		setActions: operation('pushRules.setActions'),
	},
	pushers: {
		list: operation('pushers.list'),
	},
	devices: {
		list: operation('devices.list'),
		get: operation('devices.get'),
		rename: operation('devices.rename'),
	},
	tags: {
		list: operation('tags.list'),
		set: operation('tags.set'),
		remove: operation('tags.remove'),
	},
	accountData: {
		get: operation('accountData.get'),
		set: operation('accountData.set'),
		getForRoom: operation('accountData.getForRoom'),
		setForRoom: operation('accountData.setForRoom'),
	},
	bridges: {
		listProtocols: operation('bridges.listProtocols'),
		getProtocol: operation('bridges.getProtocol'),
		listRooms: operation('bridges.listRooms'),
		listUsers: operation('bridges.listUsers'),
		findByRoom: operation('bridges.findByRoom'),
		findByUser: operation('bridges.findByUser'),
	},
	admin: {
		getSessions: operation('admin.getSessions'),
		getSuspension: operation('admin.getSuspension'),
		setSuspension: operation('admin.setSuspension'),
		getLock: operation('admin.getLock'),
		setLock: operation('admin.setLock'),
	},
};
