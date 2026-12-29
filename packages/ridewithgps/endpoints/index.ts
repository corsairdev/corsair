import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { sendAuthorized } from '../client';
import type { RideWithGPSContext } from '../index';
import { routes } from './routes';
import {
	ridewithgpsEndpointInputSchemas as inputs,
	ridewithgpsEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<RideWithGPSContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid RideWithGPS ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await sendAuthorized(
			ctx,
			id,
			// The selected route determines the JSON shape. Validate it before accessing its fields.
			input.data as Record<string, unknown>,
		);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty RideWithGPS ' +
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
	users: { current: operation('users.current') },
	clubMembers: {
		list: operation('clubMembers.list'),
		create: operation('clubMembers.create'),
		get: operation('clubMembers.get'),
		update: operation('clubMembers.update'),
		editDetails: operation('clubMembers.editDetails'),
		delete: operation('clubMembers.delete'),
	},
	collections: {
		addItems: operation('collections.addItems'),
		removeItem: operation('collections.removeItem'),
		list: operation('collections.list'),
		create: operation('collections.create'),
		get: operation('collections.get'),
		update: operation('collections.update'),
		editDetails: operation('collections.editDetails'),
	},
	events: {
		getRsvp: operation('events.getRsvp'),
		setRsvp: operation('events.setRsvp'),
		withdrawRsvp: operation('events.withdrawRsvp'),
		removeParticipant: operation('events.removeParticipant'),
		list: operation('events.list'),
		create: operation('events.create'),
		get: operation('events.get'),
		update: operation('events.update'),
		editDetails: operation('events.editDetails'),
		delete: operation('events.delete'),
	},
	experiences: {
		listCodes: operation('experiences.listCodes'),
		createCode: operation('experiences.createCode'),
		getCode: operation('experiences.getCode'),
		updateCode: operation('experiences.updateCode'),
		listGuests: operation('experiences.listGuests'),
		getGuest: operation('experiences.getGuest'),
		updateGuest: operation('experiences.updateGuest'),
		listGuidePages: operation('experiences.listGuidePages'),
		createGuidePage: operation('experiences.createGuidePage'),
		getGuidePage: operation('experiences.getGuidePage'),
		updateGuidePage: operation('experiences.updateGuidePage'),
		editGuideTitle: operation('experiences.editGuideTitle'),
		deleteGuidePage: operation('experiences.deleteGuidePage'),
		listMessages: operation('experiences.listMessages'),
		sendMessage: operation('experiences.sendMessage'),
		listPackages: operation('experiences.listPackages'),
		buildPackage: operation('experiences.buildPackage'),
		getPackage: operation('experiences.getPackage'),
		list: operation('experiences.list'),
		create: operation('experiences.create'),
		get: operation('experiences.get'),
		update: operation('experiences.update'),
		editDetails: operation('experiences.editDetails'),
		delete: operation('experiences.delete'),
	},
	photos: {
		list: operation('photos.list'),
		upload: operation('photos.upload'),
	},
	pointsOfInterest: {
		list: operation('pointsOfInterest.list'),
		create: operation('pointsOfInterest.create'),
		get: operation('pointsOfInterest.get'),
		update: operation('pointsOfInterest.update'),
		editDetails: operation('pointsOfInterest.editDetails'),
		delete: operation('pointsOfInterest.delete'),
		attachToRoute: operation('pointsOfInterest.attachToRoute'),
		detachFromRoute: operation('pointsOfInterest.detachFromRoute'),
	},
	routes: {
		list: operation('routes.list'),
		copy: operation('routes.copy'),
		upload: operation('routes.upload'),
		get: operation('routes.get'),
		update: operation('routes.update'),
		editDetails: operation('routes.editDetails'),
		replaceTrack: operation('routes.replaceTrack'),
		delete: operation('routes.delete'),
		getPolyline: operation('routes.getPolyline'),
		download: operation('routes.download'),
	},
	sync: { changes: operation('sync.changes') },
	tasks: { get: operation('tasks.get') },
	trips: {
		list: operation('trips.list'),
		upload: operation('trips.upload'),
		get: operation('trips.get'),
		update: operation('trips.update'),
		editDetails: operation('trips.editDetails'),
		replaceTrack: operation('trips.replaceTrack'),
		delete: operation('trips.delete'),
		getPolyline: operation('trips.getPolyline'),
		download: operation('trips.download'),
	},
};
