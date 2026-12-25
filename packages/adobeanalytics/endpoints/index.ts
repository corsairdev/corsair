import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { sendAuthorized } from '../client';
import type { AdobeanalyticsContext } from '../index';
import type { Route } from './routes';
import { routes } from './routes';
import {
	adobeanalyticsEndpointInputSchemas as inputs,
	adobeanalyticsEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<AdobeanalyticsContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Adobe Analytics ' +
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
					? 'Invalid or empty Adobe Analytics ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'Adobe Analytics accepted ' +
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
	account: { listCompanies: operation('account.listCompanies') },
	users: { me: operation('users.me'), list: operation('users.list') },
	usageLogs: { list: operation('usageLogs.list') },
	reports: {
		run: operation('reports.run'),
		runRealtime: operation('reports.runRealtime'),
		listTopItems: operation('reports.listTopItems'),
	},
	dimensions: {
		list: operation('dimensions.list'),
		get: operation('dimensions.get'),
	},
	metrics: { list: operation('metrics.list'), get: operation('metrics.get') },
	segments: {
		list: operation('segments.list'),
		get: operation('segments.get'),
		create: operation('segments.create'),
		update: operation('segments.update'),
		replaceDefinition: operation('segments.replaceDefinition'),
		delete: operation('segments.delete'),
		validate: operation('segments.validate'),
	},
	calculatedMetrics: {
		list: operation('calculatedMetrics.list'),
		get: operation('calculatedMetrics.get'),
		create: operation('calculatedMetrics.create'),
		update: operation('calculatedMetrics.update'),
		replaceDefinition: operation('calculatedMetrics.replaceDefinition'),
		delete: operation('calculatedMetrics.delete'),
		validate: operation('calculatedMetrics.validate'),
		listFunctions: operation('calculatedMetrics.listFunctions'),
		getFunction: operation('calculatedMetrics.getFunction'),
	},
	projects: {
		list: operation('projects.list'),
		get: operation('projects.get'),
		create: operation('projects.create'),
		update: operation('projects.update'),
		replaceDefinition: operation('projects.replaceDefinition'),
		delete: operation('projects.delete'),
		validate: operation('projects.validate'),
	},
	dateRanges: {
		list: operation('dateRanges.list'),
		get: operation('dateRanges.get'),
		create: operation('dateRanges.create'),
		update: operation('dateRanges.update'),
		delete: operation('dateRanges.delete'),
	},
	annotations: {
		list: operation('annotations.list'),
		get: operation('annotations.get'),
		create: operation('annotations.create'),
		update: operation('annotations.update'),
		delete: operation('annotations.delete'),
	},
	reportSuites: {
		list: operation('reportSuites.list'),
		get: operation('reportSuites.get'),
		listTimezones: operation('reportSuites.listTimezones'),
		listMarketingChannels: operation('reportSuites.listMarketingChannels'),
	},
	virtualReportSuites: {
		list: operation('virtualReportSuites.list'),
		get: operation('virtualReportSuites.get'),
		validate: operation('virtualReportSuites.validate'),
		create: operation('virtualReportSuites.create'),
		update: operation('virtualReportSuites.update'),
		delete: operation('virtualReportSuites.delete'),
	},
	tags: {
		list: operation('tags.list'),
		get: operation('tags.get'),
		listForComponent: operation('tags.listForComponent'),
		findComponents: operation('tags.findComponents'),
		create: operation('tags.create'),
		replaceForComponents: operation('tags.replaceForComponents'),
		removeFromComponents: operation('tags.removeFromComponents'),
		delete: operation('tags.delete'),
	},
	shares: {
		list: operation('shares.list'),
		get: operation('shares.get'),
		listSharedWithMe: operation('shares.listSharedWithMe'),
		listForComponents: operation('shares.listForComponents'),
		create: operation('shares.create'),
		replaceForComponents: operation('shares.replaceForComponents'),
		delete: operation('shares.delete'),
	},
	dataWarehouse: {
		listRequests: operation('dataWarehouse.listRequests'),
		getRequest: operation('dataWarehouse.getRequest'),
		listReports: operation('dataWarehouse.listReports'),
		getReport: operation('dataWarehouse.getReport'),
		resendReport: operation('dataWarehouse.resendReport'),
	},
	classifications: {
		listDatasets: operation('classifications.listDatasets'),
		getDataset: operation('classifications.getDataset'),
		listJobs: operation('classifications.listJobs'),
		getJob: operation('classifications.getJob'),
		importRows: operation('classifications.importRows'),
		listExportFiles: operation('classifications.listExportFiles'),
	},
	dataSources: {
		listAccounts: operation('dataSources.listAccounts'),
		getAccount: operation('dataSources.getAccount'),
		listJobs: operation('dataSources.listJobs'),
		getJob: operation('dataSources.getJob'),
	},
	dataRepair: {
		estimate: operation('dataRepair.estimate'),
		createJob: operation('dataRepair.createJob'),
		listJobs: operation('dataRepair.listJobs'),
		getJob: operation('dataRepair.getJob'),
	},
};
