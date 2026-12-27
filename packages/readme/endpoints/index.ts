import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { sendAuthorized } from '../client';
import type { ReadmeContext } from '../index';
import type { Route } from './routes';
import { routes } from './routes';
import {
	readmeEndpointInputSchemas as inputs,
	readmeEndpointOutputSchemas as outputs,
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

// What is wrong, in our own words. Values and the messages about them stay out.
const reason = (issue?: z.core.$ZodIssue) => {
	if (issue?.code === 'custom' && issue.message !== 'Invalid input')
		return ' ' + issue.message + '.';
	if (issue?.code !== 'unrecognized_keys') return '';
	const names = issue.keys.filter((name) =>
		/^[A-Za-z][A-Za-z_]{1,40}$/.test(name),
	);
	return names.length
		? ' It does not take ' + names.slice(0, 5).join(', ') + '.'
		: '';
};

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<ReadmeContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid ReadMe ' +
					id +
					' input at ' +
					place(inputs[id], input.error.issues[0]) +
					'.' +
					reason(input.error.issues[0]),
			);
		const raw = await sendAuthorized(
			ctx,
			id,
			// Every input schema is an object. The client reads the fields its route names.
			input.data as Record<string, unknown>,
		);
		const route: Route = routes[id];
		const output = outputs[id].safeParse(raw);
		// Fields can be missing from a record, but a read that returns none has failed.
		const empty =
			routes[id].riskLevel === 'read' &&
			!route.mayBeEmpty &&
			raw !== null &&
			typeof raw === 'object' &&
			!Array.isArray(raw) &&
			!Object.keys(raw).length;
		if (!output.success || empty)
			throw new Error(
				(routes[id].riskLevel === 'read'
					? 'Invalid or empty ReadMe ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'ReadMe accepted ' + id + ', but its reply was unexpected at ') +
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
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

const pages = {
	get: operation('pages.get'),
	create: operation('pages.create'),
	update: operation('pages.update'),
	delete: operation('pages.delete'),
	listCustomBlocks: operation('pages.listCustomBlocks'),
};
const categories = {
	list: operation('categories.list'),
	get: operation('categories.get'),
	listPages: operation('categories.listPages'),
	create: operation('categories.create'),
	update: operation('categories.update'),
	delete: operation('categories.delete'),
};
const branches = {
	list: operation('branches.list'),
	get: operation('branches.get'),
	create: operation('branches.create'),
	update: operation('branches.update'),
	delete: operation('branches.delete'),
	deleteVersion: operation('branches.deleteVersion'),
};
const apiDefinitions = {
	list: operation('apiDefinitions.list'),
	get: operation('apiDefinitions.get'),
	create: operation('apiDefinitions.create'),
	update: operation('apiDefinitions.update'),
	delete: operation('apiDefinitions.delete'),
	validate: operation('apiDefinitions.validate'),
};
const recipes = {
	list: operation('recipes.list'),
	get: operation('recipes.get'),
	create: operation('recipes.create'),
	update: operation('recipes.update'),
	delete: operation('recipes.delete'),
};
const customPages = {
	list: operation('customPages.list'),
	get: operation('customPages.get'),
	create: operation('customPages.create'),
	update: operation('customPages.update'),
	delete: operation('customPages.delete'),
};
const customBlocks = {
	list: operation('customBlocks.list'),
	get: operation('customBlocks.get'),
	create: operation('customBlocks.create'),
	update: operation('customBlocks.update'),
	delete: operation('customBlocks.delete'),
	listPages: operation('customBlocks.listPages'),
	startScan: operation('customBlocks.startScan'),
	getScan: operation('customBlocks.getScan'),
};
const changelogs = {
	list: operation('changelogs.list'),
	get: operation('changelogs.get'),
	create: operation('changelogs.create'),
	update: operation('changelogs.update'),
	delete: operation('changelogs.delete'),
};
const images = {
	list: operation('images.list'),
	get: operation('images.get'),
	upload: operation('images.upload'),
};
const fonts = { upload: operation('fonts.upload') };
const glossary = {
	get: operation('glossary.get'),
	update: operation('glossary.update'),
	replace: operation('glossary.replace'),
};
const project = {
	get: operation('project.get'),
	update: operation('project.update'),
};
const apiKeys = {
	list: operation('apiKeys.list'),
	get: operation('apiKeys.get'),
	rename: operation('apiKeys.rename'),
	delete: operation('apiKeys.delete'),
};
const account = { listOutboundIps: operation('account.listOutboundIps') };
const discussions = { get: operation('discussions.get') };
const search = {
	query: operation('search.query'),
	listSections: operation('search.listSections'),
	suggestPages: operation('search.suggestPages'),
};
const askAi = {
	ask: operation('askAi.ask'),
	startExport: operation('askAi.startExport'),
	getExport: operation('askAi.getExport'),
};
const metrics = {
	getTotalPageViews: operation('metrics.getTotalPageViews'),
	getUniquePageViews: operation('metrics.getUniquePageViews'),
	getPageViewChange: operation('metrics.getPageViewChange'),
	listPageViewsOverTime: operation('metrics.listPageViewsOverTime'),
	listTopPages: operation('metrics.listTopPages'),
	listTopReaders: operation('metrics.listTopReaders'),
	getPageReaders: operation('metrics.getPageReaders'),
	listSearches: operation('metrics.listSearches'),
	listTopSearches: operation('metrics.listTopSearches'),
	getSearchTerm: operation('metrics.getSearchTerm'),
	getPageQuality: operation('metrics.getPageQuality'),
	listBestPages: operation('metrics.listBestPages'),
	listWorstPages: operation('metrics.listWorstPages'),
	listPageComments: operation('metrics.listPageComments'),
	getPageVotes: operation('metrics.getPageVotes'),
};

export const endpoints = {
	pages,
	categories,
	branches,
	apiDefinitions,
	recipes,
	customPages,
	customBlocks,
	changelogs,
	images,
	fonts,
	glossary,
	project,
	apiKeys,
	account,
	discussions,
	search,
	askAi,
	metrics,
};
