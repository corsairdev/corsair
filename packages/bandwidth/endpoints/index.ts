import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { sendAuthorized } from '../client';
import type { BandwidthContext } from '../index';
import type { Route } from './routes';
import { routes } from './routes';
import {
	bandwidthEndpointInputSchemas as inputs,
	bandwidthEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// Only names from the schema are shown. A key that someone chose, such as a phone
// number in a list of custom fields, becomes *.
const isOurs = (schema: z.ZodType) => {
	const names = JSON.stringify(
		z.toJSONSchema(schema, { io: 'input', unrepresentable: 'any' }),
	);
	return (name: PropertyKey) => names.includes(JSON.stringify(name) + ':');
};
const place = (schema: z.ZodType, issue?: { path: PropertyKey[] }) => {
	const ours = isOurs(schema);
	return (
		issue?.path
			.map((part) =>
				typeof part === 'number' || ours(part) ? String(part) : '*',
			)
			.join('.') || 'request'
	);
};

// What is wrong, in our own words. Values and the messages about them stay out, and so
// does a name the schema doesn't have: it can be a customer's.
const reason = (schema: z.ZodType, issue?: z.core.$ZodIssue) => {
	if (issue?.code === 'custom' && issue.message !== 'Invalid input')
		return ' ' + issue.message + '.';
	if (issue?.code !== 'unrecognized_keys') return '';
	const names = issue.keys.filter(isOurs(schema)).slice(0, 5);
	return names.length
		? ' It does not take ' + names.join(', ') + ' here.'
		: ' It has a field that this does not know.';
};

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<BandwidthContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Bandwidth ' +
					id +
					' input at ' +
					place(inputs[id], input.error.issues[0]) +
					'.' +
					reason(inputs[id], input.error.issues[0]),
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
					? 'Invalid or empty Bandwidth ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'Bandwidth accepted ' + id + ', but its reply was unexpected at ') +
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

const calls = {
	list: operation('calls.list'),
	get: operation('calls.get'),
	create: operation('calls.create'),
	update: operation('calls.update'),
	runBxml: operation('calls.runBxml'),
};
const account = {
	getCallQueue: operation('account.getCallQueue'),
	get: operation('account.get'),
	countSeats: operation('account.countSeats'),
};
const conferences = {
	list: operation('conferences.list'),
	get: operation('conferences.get'),
	update: operation('conferences.update'),
	runBxml: operation('conferences.runBxml'),
	getMember: operation('conferences.getMember'),
	updateMember: operation('conferences.updateMember'),
	listRecordings: operation('conferences.listRecordings'),
	getRecording: operation('conferences.getRecording'),
	downloadRecording: operation('conferences.downloadRecording'),
};
const recordings = {
	list: operation('recordings.list'),
	listByCall: operation('recordings.listByCall'),
	get: operation('recordings.get'),
	download: operation('recordings.download'),
	setState: operation('recordings.setState'),
	delete: operation('recordings.delete'),
	deleteMedia: operation('recordings.deleteMedia'),
	getTranscription: operation('recordings.getTranscription'),
	transcribe: operation('recordings.transcribe'),
	deleteTranscription: operation('recordings.deleteTranscription'),
};
const transcriptions = {
	list: operation('transcriptions.list'),
	get: operation('transcriptions.get'),
	delete: operation('transcriptions.delete'),
};
const messages = {
	list: operation('messages.list'),
	send: operation('messages.send'),
	sendMultiChannel: operation('messages.sendMultiChannel'),
};
const media = {
	list: operation('media.list'),
	download: operation('media.download'),
	upload: operation('media.upload'),
	delete: operation('media.delete'),
};
const lookups = {
	lookUp: operation('lookups.lookUp'),
	startBulk: operation('lookups.startBulk'),
	getBulk: operation('lookups.getBulk'),
};
const codes = {
	sendByCall: operation('codes.sendByCall'),
	sendByText: operation('codes.sendByText'),
	verify: operation('codes.verify'),
};
const phoneNumbers = {
	search: operation('phoneNumbers.search'),
	count: operation('phoneNumbers.count'),
	listInService: operation('phoneNumbers.listInService'),
	countInService: operation('phoneNumbers.countInService'),
	listDisconnected: operation('phoneNumbers.listDisconnected'),
	countDisconnected: operation('phoneNumbers.countDisconnected'),
	get: operation('phoneNumbers.get'),
	getDetails: operation('phoneNumbers.getDetails'),
	getEmergencyAddress: operation('phoneNumbers.getEmergencyAddress'),
	getRateCenter: operation('phoneNumbers.getRateCenter'),
	getLata: operation('phoneNumbers.getLata'),
	getLocalCallingArea: operation('phoneNumbers.getLocalCallingArea'),
	getLocation: operation('phoneNumbers.getLocation'),
	getSubAccount: operation('phoneNumbers.getSubAccount'),
	listMessagingRoutes: operation('phoneNumbers.listMessagingRoutes'),
};
const availableNumbers = {
	search: operation('availableNumbers.search'),
	listExchanges: operation('availableNumbers.listExchanges'),
};
const reservations = {
	create: operation('reservations.create'),
	get: operation('reservations.get'),
	delete: operation('reservations.delete'),
};
const numberOrders = {
	list: operation('numberOrders.list'),
	get: operation('numberOrders.get'),
	getHistory: operation('numberOrders.getHistory'),
	listNumbers: operation('numberOrders.listNumbers'),
	create: operation('numberOrders.create'),
	update: operation('numberOrders.update'),
};
const disconnects = {
	list: operation('disconnects.list'),
	get: operation('disconnects.get'),
	create: operation('disconnects.create'),
};
const coverage = {
	listCountries: operation('coverage.listCountries'),
	listCities: operation('coverage.listCities'),
	listRateCenters: operation('coverage.listRateCenters'),
	listCoveredRateCenters: operation('coverage.listCoveredRateCenters'),
	getRateCenter: operation('coverage.getRateCenter'),
};
const tags = {
	list: operation('tags.list'),
	update: operation('tags.update'),
	delete: operation('tags.delete'),
};
const moves = {
	list: operation('moves.list'),
	get: operation('moves.get'),
	getHistory: operation('moves.getHistory'),
	check: operation('moves.check'),
	create: operation('moves.create'),
};
const activation = {
	check: operation('activation.check'),
	listOrders: operation('activation.listOrders'),
	getOrder: operation('activation.getOrder'),
	createOrder: operation('activation.createOrder'),
};
const assignments = {
	list: operation('assignments.list'),
	get: operation('assignments.get'),
	create: operation('assignments.create'),
};
const reputation = {
	getAccount: operation('reputation.getAccount'),
	listNumbers: operation('reputation.listNumbers'),
	getStats: operation('reputation.getStats'),
	getHistory: operation('reputation.getHistory'),
	listGroups: operation('reputation.listGroups'),
	getGroup: operation('reputation.getGroup'),
	createGroup: operation('reputation.createGroup'),
	updateGroup: operation('reputation.updateGroup'),
	deleteGroup: operation('reputation.deleteGroup'),
	setNumbers: operation('reputation.setNumbers'),
};
const subAccounts = {
	list: operation('subAccounts.list'),
	get: operation('subAccounts.get'),
	create: operation('subAccounts.create'),
	delete: operation('subAccounts.delete'),
	countNumbers: operation('subAccounts.countNumbers'),
};
const locations = {
	list: operation('locations.list'),
	get: operation('locations.get'),
	listNumbers: operation('locations.listNumbers'),
	countNumbers: operation('locations.countNumbers'),
	getNumber: operation('locations.getNumber'),
};
const applications = {
	list: operation('applications.list'),
	get: operation('applications.get'),
	listLocations: operation('applications.listLocations'),
	create: operation('applications.create'),
	update: operation('applications.update'),
	delete: operation('applications.delete'),
};
const campaigns = {
	list: operation('campaigns.list'),
	get: operation('campaigns.get'),
	getHistory: operation('campaigns.getHistory'),
	listNumbers: operation('campaigns.listNumbers'),
	deactivate: operation('campaigns.deactivate'),
	nudge: operation('campaigns.nudge'),
	listAllNumbers: operation('campaigns.listAllNumbers'),
	getNumber: operation('campaigns.getNumber'),
	getNumberHistory: operation('campaigns.getNumberHistory'),
};
const brands = {
	list: operation('brands.list'),
	get: operation('brands.get'),
	listVettings: operation('brands.listVettings'),
};
const tollFree = {
	getVerification: operation('tollFree.getVerification'),
	listUseCases: operation('tollFree.listUseCases'),
	requestVerification: operation('tollFree.requestVerification'),
	updateVerification: operation('tollFree.updateVerification'),
	deleteVerification: operation('tollFree.deleteVerification'),
};
const shortCodes = {
	list: operation('shortCodes.list'),
	get: operation('shortCodes.get'),
	getHistory: operation('shortCodes.getHistory'),
	listCampaigns: operation('shortCodes.listCampaigns'),
	getCampaign: operation('shortCodes.getCampaign'),
	getCampaignHistory: operation('shortCodes.getCampaignHistory'),
};
const whatsapp = {
	listNumbers: operation('whatsapp.listNumbers'),
	getNumber: operation('whatsapp.getNumber'),
	getNumberHistory: operation('whatsapp.getNumberHistory'),
	listAccounts: operation('whatsapp.listAccounts'),
	getAccount: operation('whatsapp.getAccount'),
	listPortfolios: operation('whatsapp.listPortfolios'),
	getPortfolio: operation('whatsapp.getPortfolio'),
};
const portIns = {
	checkNumbers: operation('portIns.checkNumbers'),
	listLeadTimes: operation('portIns.listLeadTimes'),
	listCarriers: operation('portIns.listCarriers'),
	listNeededDocuments: operation('portIns.listNeededDocuments'),
	list: operation('portIns.list'),
	get: operation('portIns.get'),
	getStatistics: operation('portIns.getStatistics'),
	getStatusHistory: operation('portIns.getStatusHistory'),
	listNumbers: operation('portIns.listNumbers'),
	listDates: operation('portIns.listDates'),
	getActivation: operation('portIns.getActivation'),
	activate: operation('portIns.activate'),
	cancel: operation('portIns.cancel'),
	listNotes: operation('portIns.listNotes'),
	listDocuments: operation('portIns.listDocuments'),
	getDocument: operation('portIns.getDocument'),
	downloadDocument: operation('portIns.downloadDocument'),
	deleteDocument: operation('portIns.deleteDocument'),
};
const portOuts = {
	list: operation('portOuts.list'),
	get: operation('portOuts.get'),
	listNotes: operation('portOuts.listNotes'),
};
const lineOptions = {
	list: operation('lineOptions.list'),
	get: operation('lineOptions.get'),
	getHistory: operation('lineOptions.getHistory'),
	create: operation('lineOptions.create'),
};
const insights = {
	listCalls: operation('insights.listCalls'),
	getCall: operation('insights.getCall'),
	getCallCounts: operation('insights.getCallCounts'),
	getMinutesOfUse: operation('insights.getMinutesOfUse'),
	getConnectionRates: operation('insights.getConnectionRates'),
	getCompletedCalls: operation('insights.getCompletedCalls'),
	getFailedCalls: operation('insights.getFailedCalls'),
	getErrorRates: operation('insights.getErrorRates'),
	getAverageDurations: operation('insights.getAverageDurations'),
	getShortCalls: operation('insights.getShortCalls'),
	getNetworkEfficiency: operation('insights.getNetworkEfficiency'),
	getCallsPerSecond: operation('insights.getCallsPerSecond'),
	getConcurrentCalls: operation('insights.getConcurrentCalls'),
};
const reports = {
	list: operation('reports.list'),
	get: operation('reports.get'),
	download: operation('reports.download'),
	listDefinitions: operation('reports.listDefinitions'),
	getDefinition: operation('reports.getDefinition'),
	run: operation('reports.run'),
	create: operation('reports.create'),
	listSchedules: operation('reports.listSchedules'),
	getSchedule: operation('reports.getSchedule'),
	createSchedule: operation('reports.createSchedule'),
	updateSchedule: operation('reports.updateSchedule'),
	deleteSchedule: operation('reports.deleteSchedule'),
};

export const endpoints = {
	calls,
	account,
	conferences,
	recordings,
	transcriptions,
	messages,
	media,
	lookups,
	codes,
	phoneNumbers,
	availableNumbers,
	reservations,
	numberOrders,
	disconnects,
	coverage,
	tags,
	moves,
	activation,
	assignments,
	reputation,
	subAccounts,
	locations,
	applications,
	campaigns,
	brands,
	tollFree,
	shortCodes,
	whatsapp,
	portIns,
	portOuts,
	lineOptions,
	insights,
	reports,
};
