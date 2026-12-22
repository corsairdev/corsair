import type { CorsairEndpoint } from 'corsair/core';
import { checkIndex, feed, json } from '../client';
import type { PyPIContext } from '../index';
import type {
	PyPIEndpointInputs,
	PyPIEndpointOutputs,
	PyPIOperation,
} from './types';
import {
	PyPIEndpointInputSchemas,
	PyPIEndpointOutputSchemas,
	simpleFiles,
	simpleVersions,
} from './types';

type Endpoint<K extends PyPIOperation> = CorsairEndpoint<
	PyPIContext,
	PyPIEndpointInputs[K],
	PyPIEndpointOutputs[K]
>;
function operation<K extends PyPIOperation>(
	id: K,
	// A transport can return arbitrary JSON. The output schema for this operation checks it before returning.
	run: (args: PyPIEndpointInputs[K]) => Promise<unknown>,
): Endpoint<K> {
	return async (_ctx, args) => {
		const input = PyPIEndpointInputSchemas[id].safeParse(args);
		if (!input.success) throw new Error('Invalid input for PyPI ' + id);
		// Parsing through an indexed union loses the relationship to the operation ID.
		const data = await run(input.data as PyPIEndpointInputs[K]);
		const output = PyPIEndpointOutputSchemas[id].safeParse(data);
		if (!output.success) throw new Error('Unexpected response for PyPI ' + id);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return output.data as PyPIEndpointOutputs[K];
	};
}

// PEP 503 normalization keeps Simple requests on the canonical URL.
const normalize = (project: string) =>
	project.toLowerCase().replace(/[-_.]+/g, '-');
const simplePath = (project: string) => '/simple/' + normalize(project) + '/';

function page<T>(
	items: T[],
	{ offset = 0, limit = 100 }: { offset?: number; limit?: number },
) {
	const end = offset + limit;
	return {
		items: items.slice(offset, end),
		total: items.length,
		nextOffset: end < items.length ? end : null,
	};
}

async function filesFor(project: string) {
	const parsed = simpleFiles.safeParse(await json(simplePath(project)));
	if (!parsed.success) throw new Error('Unexpected PyPI file index');
	return parsed.data;
}

export const pypiEndpoints = {
	projects: {
		get: operation('projects.get', (a) =>
			json('/pypi/' + normalize(a.project) + '/json'),
		),
	},
	releases: {
		get: operation('releases.get', (a) =>
			json(
				'/pypi/' +
					normalize(a.project) +
					'/' +
					encodeURIComponent(a.version) +
					'/json',
			),
		),
		list: operation('releases.list', async (a) => {
			const parsed = simpleVersions.safeParse(
				await json(simplePath(a.project)),
			);
			if (!parsed.success) throw new Error('Unexpected PyPI version index');
			const { versions, ...info } = parsed.data;
			const { items, ...cursor } = page(versions, a);
			return { ...info, ...cursor, versions: items };
		}),
	},
	files: {
		list: operation('files.list', async (a) => {
			const { files, ...info } = await filesFor(a.project);
			const filtered = files.filter((file) => {
				if (
					a.includeYanked === false &&
					(file.yanked === true || typeof file.yanked === 'string')
				)
					return false;
				if (a.kind === 'wheel') return file.filename.endsWith('.whl');
				if (a.kind === 'source')
					return /\.(?:tar\.(?:gz|bz2|xz)|tgz|zip)$/i.test(file.filename);
				return true;
			});
			const { items, ...cursor } = page(filtered, a);
			return { ...info, ...cursor, files: items };
		}),
		get: operation('files.get', async (a) => {
			const { files } = await filesFor(a.project);
			const file = files.find((f) => f.filename === a.filename);
			if (!file) throw new Error('File not found in this PyPI project');
			return file;
		}),
	},
	index: {
		check: operation('index.check', (a) =>
			checkIndex(a.project ? normalize(a.project) : undefined, a.etag),
		),
	},
	integrity: {
		getProvenance: operation('integrity.getProvenance', (a) =>
			json(
				'/integrity/' +
					normalize(a.project) +
					'/' +
					encodeURIComponent(a.version) +
					'/' +
					encodeURIComponent(a.filename) +
					'/provenance',
			),
		),
	},
	stats: { get: operation('stats.get', () => json('/stats/')) },
	feeds: {
		newProjects: operation('feeds.newProjects', () =>
			feed('/rss/packages.xml'),
		),
		latestReleases: operation('feeds.latestReleases', () =>
			feed('/rss/updates.xml'),
		),
		projectReleases: operation('feeds.projectReleases', (a) =>
			feed('/rss/project/' + normalize(a.project) + '/releases.xml'),
		),
	},
} as const;
