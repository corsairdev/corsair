import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { sendAuthorized } from '../client';
import type { MightynetworksContext } from '../index';
import { assetMeta, assetSchemas, uploadAsset } from './assets';
import { routes } from './routes';
import {
	mightynetworksEndpointInputSchemas as inputs,
	mightynetworksEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// Only names from the schema are shown. A key that someone chose, such as a phone
// number in a list of custom fields, becomes *.
const place = (schema: z.ZodType, issue?: { path: PropertyKey[] }) => {
	const names = JSON.stringify(
		z.toJSONSchema(schema, { io: 'input', unrepresentable: 'any' }),
	);
	return (
		issue?.path
			.map((part) =>
				typeof part === 'number' || names.includes(JSON.stringify(part) + ':')
					? String(part)
					: '*',
			)
			.join('.') || 'request'
	);
};

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<MightynetworksContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Mighty Networks ' +
					id +
					' input at ' +
					place(inputs[id], input.error.issues[0]) +
					'.',
			);
		const raw = await sendAuthorized(
			ctx,
			id,
			// Every input schema is an object. The client reads the fields its route names.
			input.data as Record<string, unknown>,
		);
		const output = outputs[id].safeParse(raw);
		// Fields can be missing from a record, but a read that returns none has failed.
		const empty =
			routes[id].riskLevel === 'read' &&
			raw !== null &&
			typeof raw === 'object' &&
			!Array.isArray(raw) &&
			!Object.keys(raw).length;
		if (!output.success || empty)
			throw new Error(
				(routes[id].riskLevel === 'read'
					? 'Invalid or empty Mighty Networks ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'Mighty Networks accepted ' +
						id +
						', but its reply was unexpected at ') +
					place(outputs[id], output.error?.issues[0]) +
					'.' +
					(routes[id].riskLevel === 'read'
						? ''
						: ' Check the outcome before retrying.'),
			);
		// The schema chosen by this ID checked the value. Indexing by it widened the type.
		return output.data as Output<K>;
	};
}

// Object.keys and Object.fromEntries widen every key to string. Both maps are built
// from the routes themselves, so no operation can be missing or extra.
const ids = Object.keys(routes) as Id[];
const routeMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
const routeSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpointMeta = { ...routeMeta, ...assetMeta };
export const endpointSchemas = { ...routeSchemas, ...assetSchemas };

export const endpoints = {
	me: { get: operation('me.get') },
	network: { get: operation('network.get') },
	members: {
		list: operation('members.list'),
		get: operation('members.get'),
		findByEmail: operation('members.findByEmail'),
		create: operation('members.create'),
		updateName: operation('members.updateName'),
		setRole: operation('members.setRole'),
		setEmail: operation('members.setEmail'),
		deleteAccount: operation('members.deleteAccount'),
		remove: operation('members.remove'),
		sendPasswordReset: operation('members.sendPasswordReset'),
		listSpaces: operation('members.listSpaces'),
		listPlans: operation('members.listPlans'),
	},
	memberTags: {
		list: operation('memberTags.list'),
		get: operation('memberTags.get'),
		add: operation('memberTags.add'),
		remove: operation('memberTags.remove'),
	},
	memberBadges: {
		list: operation('memberBadges.list'),
		get: operation('memberBadges.get'),
		add: operation('memberBadges.add'),
		remove: operation('memberBadges.remove'),
	},
	spaces: {
		list: operation('spaces.list'),
		get: operation('spaces.get'),
		create: operation('spaces.create'),
		rename: operation('spaces.rename'),
		moveToCollection: operation('spaces.moveToCollection'),
		delete: operation('spaces.delete'),
	},
	spaceMembers: {
		list: operation('spaceMembers.list'),
		get: operation('spaceMembers.get'),
		add: operation('spaceMembers.add'),
		setRole: operation('spaceMembers.setRole'),
		remove: operation('spaceMembers.remove'),
		banFromNetwork: operation('spaceMembers.banFromNetwork'),
	},
	collections: {
		list: operation('collections.list'),
		get: operation('collections.get'),
		create: operation('collections.create'),
		update: operation('collections.update'),
		setVisibility: operation('collections.setVisibility'),
		reorderSpaces: operation('collections.reorderSpaces'),
		delete: operation('collections.delete'),
	},
	posts: {
		list: operation('posts.list'),
		get: operation('posts.get'),
		create: operation('posts.create'),
		update: operation('posts.update'),
		updateAndNotify: operation('posts.updateAndNotify'),
		delete: operation('posts.delete'),
		mute: operation('posts.mute'),
		unmute: operation('posts.unmute'),
	},
	comments: {
		list: operation('comments.list'),
		get: operation('comments.get'),
		create: operation('comments.create'),
		delete: operation('comments.delete'),
	},
	postReactions: {
		list: operation('postReactions.list'),
		add: operation('postReactions.add'),
		remove: operation('postReactions.remove'),
	},
	commentReactions: {
		list: operation('commentReactions.list'),
		add: operation('commentReactions.add'),
		remove: operation('commentReactions.remove'),
	},
	polls: {
		list: operation('polls.list'),
		get: operation('polls.get'),
		create: operation('polls.create'),
		update: operation('polls.update'),
		delete: operation('polls.delete'),
	},
	events: {
		list: operation('events.list'),
		get: operation('events.get'),
		create: operation('events.create'),
		update: operation('events.update'),
		updateDetails: operation('events.updateDetails'),
		delete: operation('events.delete'),
	},
	rsvps: {
		list: operation('rsvps.list'),
		get: operation('rsvps.get'),
		set: operation('rsvps.set'),
		update: operation('rsvps.update'),
		delete: operation('rsvps.delete'),
	},
	courseworks: {
		list: operation('courseworks.list'),
		get: operation('courseworks.get'),
		createDraft: operation('courseworks.createDraft'),
		create: operation('courseworks.create'),
		update: operation('courseworks.update'),
		updateSettings: operation('courseworks.updateSettings'),
		delete: operation('courseworks.delete'),
	},
	plans: {
		list: operation('plans.list'),
		get: operation('plans.get'),
		archive: operation('plans.archive'),
	},
	planMembers: {
		list: operation('planMembers.list'),
		get: operation('planMembers.get'),
		add: operation('planMembers.add'),
		remove: operation('planMembers.remove'),
	},
	planInvites: {
		list: operation('planInvites.list'),
		get: operation('planInvites.get'),
		send: operation('planInvites.send'),
		resend: operation('planInvites.resend'),
		revoke: operation('planInvites.revoke'),
	},
	subscriptions: {
		list: operation('subscriptions.list'),
		get: operation('subscriptions.get'),
		cancel: operation('subscriptions.cancel'),
	},
	purchases: {
		list: operation('purchases.list'),
		get: operation('purchases.get'),
		revoke: operation('purchases.revoke'),
	},
	invites: {
		list: operation('invites.list'),
		send: operation('invites.send'),
		update: operation('invites.update'),
		delete: operation('invites.delete'),
	},
	tags: {
		list: operation('tags.list'),
		get: operation('tags.get'),
		create: operation('tags.create'),
		update: operation('tags.update'),
		delete: operation('tags.delete'),
	},
	badges: {
		list: operation('badges.list'),
		get: operation('badges.get'),
		create: operation('badges.create'),
		update: operation('badges.update'),
		delete: operation('badges.delete'),
	},
	profileFields: {
		list: operation('profileFields.list'),
		get: operation('profileFields.get'),
		create: operation('profileFields.create'),
		update: operation('profileFields.update'),
		setVisibility: operation('profileFields.setVisibility'),
		delete: operation('profileFields.delete'),
	},
	profileFieldOptions: {
		list: operation('profileFieldOptions.list'),
		get: operation('profileFieldOptions.get'),
		create: operation('profileFieldOptions.create'),
		update: operation('profileFieldOptions.update'),
		delete: operation('profileFieldOptions.delete'),
	},
	profileAnswers: {
		list: operation('profileAnswers.list'),
		get: operation('profileAnswers.get'),
		set: operation('profileAnswers.set'),
		delete: operation('profileAnswers.delete'),
	},
	abuseReports: { list: operation('abuseReports.list') },
	assets: { upload: uploadAsset },
};
