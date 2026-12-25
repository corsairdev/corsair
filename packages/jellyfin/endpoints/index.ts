import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { JellyfinContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	jellyfinEndpointInputSchemas as inputs,
	jellyfinEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

/** Names a field. A key that someone made up can be personal, so only a plain name is repeated. */
const named = (keys: readonly PropertyKey[]) =>
	keys
		.map((key) => (/^[A-Za-z0-9_]{1,40}$/.test(String(key)) ? key : '[name]'))
		.join('.');

/** Nothing, or an object or a list with nothing in it. */
const done = (raw: unknown) =>
	typeof raw === 'object' && Object.keys(raw ?? {}).length === 0;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<JellyfinContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			const why =
				issue?.code === 'unrecognized_keys'
					? `there is no field ${issue.keys.map((key) => named([key])).join(', ')}`
					: (issue?.message ?? 'not accepted');
			throw new Error(
				`Invalid Jellyfin ${id} input at ${named(issue?.path ?? []) || 'request'}: ${why}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change. Anything but nothing or the
		// reply that is known to mean "done" could be a refusal.
		if (!output.success && empty && riskLevel !== 'read' && done(raw))
			return null as Output<K>;
		if (!output.success) {
			const place =
				named(output.error.issues[0]?.path ?? []) || 'the top level';
			throw new Error(
				riskLevel === 'read'
					? `Jellyfin ${id} answered in a shape this operation does not know, at ${place}.`
					: `Jellyfin accepted ${id}, but its reply has a shape this operation does not know, at ${place}. Check the outcome before retrying.`,
			);
		}
		// The schema for this id checked the value; indexing by id widened its type.
		return output.data as Output<K>;
	};
}

const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel, irreversible }: Route = routes[id];
		return [
			id,
			{ description, riskLevel, ...(irreversible && { irreversible }) },
		];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	activity: { list: operation('activity.list') },
	artists: { list: operation('artists.list') },
	collections: {
		create: operation('collections.create'),
		addItems: operation('collections.addItems'),
		removeItems: operation('collections.removeItems'),
	},
	devices: {
		list: operation('devices.list'),
		delete: operation('devices.delete'),
	},
	items: {
		getFilters: operation('items.getFilters'),
		listInstantMix: operation('items.listInstantMix'),
		search: operation('items.search'),
		getUserData: operation('items.getUserData'),
		setUserData: operation('items.setUserData'),
		listResumable: operation('items.listResumable'),
		get: operation('items.get'),
		delete: operation('items.delete'),
		listAncestors: operation('items.listAncestors'),
		listCollections: operation('items.listCollections'),
		download: operation('items.download'),
		listSimilar: operation('items.listSimilar'),
		count: operation('items.count'),
		listSegments: operation('items.listSegments'),
		markPlayed: operation('items.markPlayed'),
		markUnplayed: operation('items.markUnplayed'),
		quickSearch: operation('items.quickSearch'),
		suggest: operation('items.suggest'),
		listSpecialFeatures: operation('items.listSpecialFeatures'),
		listLatest: operation('items.listLatest'),
		addFavorite: operation('items.addFavorite'),
		removeFavorite: operation('items.removeFavorite'),
		setLike: operation('items.setLike'),
		clearLike: operation('items.clearLike'),
	},
	genres: { list: operation('genres.list') },
	images: {
		list: operation('images.list'),
		get: operation('images.get'),
		upload: operation('images.upload'),
		delete: operation('images.delete'),
		searchRemote: operation('images.searchRemote'),
		setRemote: operation('images.setRemote'),
	},
	metadata: {
		identify: operation('metadata.identify'),
		searchMovies: operation('metadata.searchMovies'),
		searchShows: operation('metadata.searchShows'),
		refresh: operation('metadata.refresh'),
		replace: operation('metadata.replace'),
		update: operation('metadata.update'),
		setRatingAndTags: operation('metadata.setRatingAndTags'),
	},
	libraries: {
		scan: operation('libraries.scan'),
		list: operation('libraries.list'),
		create: operation('libraries.create'),
		delete: operation('libraries.delete'),
		rename: operation('libraries.rename'),
		addPath: operation('libraries.addPath'),
		removePath: operation('libraries.removePath'),
		listForUser: operation('libraries.listForUser'),
	},
	liveTv: {
		listChannels: operation('liveTv.listChannels'),
		getGuideInfo: operation('liveTv.getGuideInfo'),
		getInfo: operation('liveTv.getInfo'),
		listPrograms: operation('liveTv.listPrograms'),
		getProgram: operation('liveTv.getProgram'),
		listRecommended: operation('liveTv.listRecommended'),
		listRecordings: operation('liveTv.listRecordings'),
		listSeriesTimers: operation('liveTv.listSeriesTimers'),
		recordSeries: operation('liveTv.recordSeries'),
		updateSeriesTimer: operation('liveTv.updateSeriesTimer'),
		cancelSeriesTimer: operation('liveTv.cancelSeriesTimer'),
		listTimers: operation('liveTv.listTimers'),
		recordProgram: operation('liveTv.recordProgram'),
		getTimer: operation('liveTv.getTimer'),
		updateTimer: operation('liveTv.updateTimer'),
		cancelTimer: operation('liveTv.cancelTimer'),
	},
	lyrics: {
		get: operation('lyrics.get'),
		delete: operation('lyrics.delete'),
		search: operation('lyrics.search'),
		download: operation('lyrics.download'),
	},
	movies: { listRecommendations: operation('movies.listRecommendations') },
	people: { list: operation('people.list') },
	playlists: {
		create: operation('playlists.create'),
		listItems: operation('playlists.listItems'),
		addItems: operation('playlists.addItems'),
		removeItems: operation('playlists.removeItems'),
	},
	plugins: { list: operation('plugins.list') },
	tasks: {
		list: operation('tasks.list'),
		start: operation('tasks.start'),
		stop: operation('tasks.stop'),
	},
	sessions: {
		list: operation('sessions.list'),
		sendCommand: operation('sessions.sendCommand'),
		sendMessage: operation('sessions.sendMessage'),
		play: operation('sessions.play'),
		control: operation('sessions.control'),
	},
	studios: { list: operation('studios.list') },
	subtitles: {
		search: operation('subtitles.search'),
		download: operation('subtitles.download'),
		upload: operation('subtitles.upload'),
		delete: operation('subtitles.delete'),
		get: operation('subtitles.get'),
	},
	server: {
		getInfo: operation('server.getInfo'),
		getStorage: operation('server.getStorage'),
		listLogs: operation('server.listLogs'),
		getLog: operation('server.getLog'),
		restart: operation('server.restart'),
	},
	shows: {
		listEpisodes: operation('shows.listEpisodes'),
		listSeasons: operation('shows.listSeasons'),
		listNextUp: operation('shows.listNextUp'),
		listUpcoming: operation('shows.listUpcoming'),
	},
	users: {
		list: operation('users.list'),
		get: operation('users.get'),
		delete: operation('users.delete'),
		setAccess: operation('users.setAccess'),
		create: operation('users.create'),
		setPassword: operation('users.setPassword'),
	},
	videos: {
		splitVersions: operation('videos.splitVersions'),
		mergeVersions: operation('videos.mergeVersions'),
	},
	years: { list: operation('years.list') },
};
