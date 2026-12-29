import type { CorsairEndpoint } from 'corsair/core';
import { get } from '../client';
import type { JsDelivrContext } from '../index';
import type {
	JsDelivrEndpointInputs,
	JsDelivrEndpointOutputs,
	JsDelivrOperation,
} from './types';
import {
	JsDelivrEndpointInputSchemas,
	JsDelivrEndpointOutputSchemas,
} from './types';

type Endpoint<K extends JsDelivrOperation> = CorsairEndpoint<
	JsDelivrContext,
	JsDelivrEndpointInputs[K],
	JsDelivrEndpointOutputs[K]
>;
function operation<K extends JsDelivrOperation>(
	id: K,
	// A transport can return arbitrary JSON. The output schema for this operation checks it before returning.
	run: (args: JsDelivrEndpointInputs[K]) => Promise<unknown>,
): Endpoint<K> {
	return async (_ctx, args) => {
		const input = JsDelivrEndpointInputSchemas[id].safeParse(args);
		if (!input.success) throw new Error('Invalid input for JsDelivr ' + id);
		// Parsing through an indexed union loses the relationship to the operation ID.
		const data = await run(input.data as JsDelivrEndpointInputs[K]);
		const output = JsDelivrEndpointOutputSchemas[id].safeParse(data);
		if (!output.success)
			throw new Error('Unexpected response for JsDelivr ' + id);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return output.data as JsDelivrEndpointOutputs[K];
	};
}

const npm = (a: { package: string }) => '/v1/packages/npm/' + a.package;
const github = (a: { user: string; repo: string }) =>
	'/v1/packages/gh/' + a.user + '/' + a.repo;
const stats = (path: string) =>
	path.replace('/v1/packages/', '/v1/stats/packages/');
const rank = ({
	period,
	page,
	limit,
	by,
}: {
	period?: string;
	page?: number;
	limit?: number;
	by?: string;
}) => ({ period, page, limit, by });

export const jsdelivrEndpoints = {
	npm: {
		get: operation('npm.get', (a) => get(npm(a))),
		resolve: operation('npm.resolve', (a) =>
			get(npm(a) + '/resolved', { specifier: a.specifier }),
		),
		files: operation('npm.files', (a) =>
			get(npm(a) + '@' + encodeURIComponent(a.version), {
				structure: a.structure,
			}),
		),
		entrypoints: operation('npm.entrypoints', (a) =>
			get(npm(a) + '@' + encodeURIComponent(a.version) + '/entrypoints'),
		),
		stats: operation('npm.stats', (a) =>
			get(stats(npm(a)), { period: a.period }),
		),
		topVersions: operation('npm.topVersions', (a) =>
			get(stats(npm(a)) + '/versions', rank(a)),
		),
		versionStats: operation('npm.versionStats', (a) =>
			get(stats(npm(a)) + '@' + encodeURIComponent(a.version), {
				period: a.period,
			}),
		),
		topFiles: operation('npm.topFiles', (a) =>
			get(
				stats(npm(a)) + '@' + encodeURIComponent(a.version) + '/files',
				rank(a),
			),
		),
	},
	github: {
		get: operation('github.get', (a) => get(github(a))),
		resolve: operation('github.resolve', (a) =>
			get(github(a) + '/resolved', { specifier: a.specifier }),
		),
		files: operation('github.files', (a) =>
			get(github(a) + '@' + encodeURIComponent(a.version), {
				structure: a.structure,
			}),
		),
		stats: operation('github.stats', (a) =>
			get(stats(github(a)), { period: a.period }),
		),
		topVersions: operation('github.topVersions', (a) =>
			get(stats(github(a)) + '/versions', rank(a)),
		),
		versionStats: operation('github.versionStats', (a) =>
			get(stats(github(a)) + '@' + encodeURIComponent(a.version), {
				period: a.period,
			}),
		),
		topFiles: operation('github.topFiles', (a) =>
			get(
				stats(github(a)) + '@' + encodeURIComponent(a.version) + '/files',
				rank(a),
			),
		),
	},
	stats: {
		periods: operation('stats.periods', (a) => get('/v1/stats/periods', a)),
		packages: operation('stats.packages', (a) => get('/v1/stats/packages', a)),
	},
	network: {
		overview: operation('network.overview', (a) => get('/v1/stats/network', a)),
		content: operation('network.content', (a) =>
			get('/v1/stats/network/content', a),
		),
		countries: operation('network.countries', (a) =>
			get('/v1/stats/network/countries', a),
		),
	},
	browsers: {
		list: operation('browsers.list', ({ ...q }) =>
			get('/v1/stats/browsers', q),
		),
		versions: operation('browsers.versions', ({ ...q }) =>
			get('/v1/stats/browsers/versions', q),
		),
		countries: operation('browsers.countries', ({ name, ...q }) =>
			get('/v1/stats/browsers/' + encodeURIComponent(name) + '/countries', q),
		),
		platforms: operation('browsers.platforms', ({ name, ...q }) =>
			get('/v1/stats/browsers/' + encodeURIComponent(name) + '/platforms', q),
		),
		releases: operation('browsers.releases', ({ name, ...q }) =>
			get('/v1/stats/browsers/' + encodeURIComponent(name) + '/versions', q),
		),
		releaseCountries: operation(
			'browsers.releaseCountries',
			({ name, version, ...q }) =>
				get(
					'/v1/stats/browsers/' +
						encodeURIComponent(name) +
						'/versions/' +
						encodeURIComponent(version) +
						'/countries',
					q,
				),
		),
	},
	platforms: {
		list: operation('platforms.list', ({ ...q }) =>
			get('/v1/stats/platforms', q),
		),
		versions: operation('platforms.versions', ({ ...q }) =>
			get('/v1/stats/platforms/versions', q),
		),
		countries: operation('platforms.countries', ({ name, ...q }) =>
			get('/v1/stats/platforms/' + encodeURIComponent(name) + '/countries', q),
		),
		browsers: operation('platforms.browsers', ({ name, ...q }) =>
			get('/v1/stats/platforms/' + encodeURIComponent(name) + '/browsers', q),
		),
		releases: operation('platforms.releases', ({ name, ...q }) =>
			get('/v1/stats/platforms/' + encodeURIComponent(name) + '/versions', q),
		),
		releaseCountries: operation(
			'platforms.releaseCountries',
			({ name, version, ...q }) =>
				get(
					'/v1/stats/platforms/' +
						encodeURIComponent(name) +
						'/versions/' +
						encodeURIComponent(version) +
						'/countries',
					q,
				),
		),
	},
	proxies: {
		stats: operation('proxies.stats', (a) =>
			get('/v1/stats/proxies/' + encodeURIComponent(a.name), {
				period: a.period,
			}),
		),
		topFiles: operation('proxies.topFiles', (a) =>
			get(
				'/v1/stats/proxies/' + encodeURIComponent(a.name) + '/files',
				rank(a),
			),
		),
	},
	files: {
		lookup: operation('files.lookup', (a) =>
			get('/v1/lookup/hash/' + a.hash.toLowerCase()),
		),
	},
} as const;
