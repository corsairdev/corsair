import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { sendAuthorized } from '../client';
import type { CobotContext } from '../index';
import { downloadPdf, fileMeta, fileSchemas } from './files';
import type { Route } from './routes';
import { routes } from './routes';
import {
	cobotEndpointInputSchemas as inputs,
	cobotEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<CobotContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Cobot ' +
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
					? 'Invalid or empty Cobot ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'Cobot accepted ' + id + ', but its reply was unexpected at ') +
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

export const endpointMeta = { ...routeMeta, ...fileMeta };
export const endpointSchemas = { ...routeSchemas, ...fileSchemas };

export const endpoints = {
	account: { get: operation('account.get') },
	spaces: {
		get: operation('spaces.get'),
		listUrls: operation('spaces.listUrls'),
		getProfile: operation('spaces.getProfile'),
		listPaymentMethods: operation('spaces.listPaymentMethods'),
		listCostCenters: operation('spaces.listCostCenters'),
		listRevenueAccounts: operation('spaces.listRevenueAccounts'),
		getBillingDetails: operation('spaces.getBillingDetails'),
		listEmailTexts: operation('spaces.listEmailTexts'),
	},
	bookings: {
		list: operation('bookings.list'),
		get: operation('bookings.get'),
		listForMember: operation('bookings.listForMember'),
		listSeries: operation('bookings.listSeries'),
		preview: operation('bookings.preview'),
		create: operation('bookings.create'),
		createAsMember: operation('bookings.createAsMember'),
		updateText: operation('bookings.updateText'),
		update: operation('bookings.update'),
		delete: operation('bookings.delete'),
		previewSeriesChange: operation('bookings.previewSeriesChange'),
		updateSeries: operation('bookings.updateSeries'),
		deleteSeries: operation('bookings.deleteSeries'),
	},
	allocations: {
		list: operation('allocations.list'),
		get: operation('allocations.get'),
	},
	calendarBlockers: {
		list: operation('calendarBlockers.list'),
		get: operation('calendarBlockers.get'),
	},
	resources: {
		list: operation('resources.list'),
		get: operation('resources.get'),
		listAvailable: operation('resources.listAvailable'),
		getAvailability: operation('resources.getAvailability'),
		listAvailabilities: operation('resources.listAvailabilities'),
		create: operation('resources.create'),
		update: operation('resources.update'),
	},
	members: {
		list: operation('members.list'),
		search: operation('members.search'),
		get: operation('members.get'),
		listBookingCredits: operation('members.listBookingCredits'),
		listCheckIns: operation('members.listCheckIns'),
	},
	memberProfiles: {
		list: operation('memberProfiles.list'),
		listPublished: operation('memberProfiles.listPublished'),
		get: operation('memberProfiles.get'),
		update: operation('memberProfiles.update'),
	},
	plans: { list: operation('plans.list') },
	teams: { list: operation('teams.list'), get: operation('teams.get') },
	contacts: {
		list: operation('contacts.list'),
		search: operation('contacts.search'),
		get: operation('contacts.get'),
	},
	checkIns: {
		create: operation('checkIns.create'),
		checkOut: operation('checkIns.checkOut'),
		getCurrent: operation('checkIns.getCurrent'),
	},
	events: {
		list: operation('events.list'),
		get: operation('events.get'),
		listTags: operation('events.listTags'),
		create: operation('events.create'),
		update: operation('events.update'),
		publish: operation('events.publish'),
		unpublish: operation('events.unpublish'),
		delete: operation('events.delete'),
	},
	eventAttendances: {
		list: operation('eventAttendances.list'),
		get: operation('eventAttendances.get'),
		create: operation('eventAttendances.create'),
		delete: operation('eventAttendances.delete'),
	},
	eventMessages: {
		list: operation('eventMessages.list'),
		get: operation('eventMessages.get'),
		create: operation('eventMessages.create'),
		update: operation('eventMessages.update'),
		delete: operation('eventMessages.delete'),
	},
	visitorBookings: {
		list: operation('visitorBookings.list'),
		get: operation('visitorBookings.get'),
		updateNotes: operation('visitorBookings.updateNotes'),
		update: operation('visitorBookings.update'),
		cancel: operation('visitorBookings.cancel'),
		requestCancellation: operation('visitorBookings.requestCancellation'),
	},
	visitorResources: {
		list: operation('visitorResources.list'),
		get: operation('visitorResources.get'),
		listAvailable: operation('visitorResources.listAvailable'),
		getAvailability: operation('visitorResources.getAvailability'),
	},
	dropInPasses: {
		list: operation('dropInPasses.list'),
		get: operation('dropInPasses.get'),
		cancel: operation('dropInPasses.cancel'),
	},
	dropInPassTemplates: {
		get: operation('dropInPassTemplates.get'),
		getAvailability: operation('dropInPassTemplates.getAvailability'),
	},
	discountCodes: { find: operation('discountCodes.find') },
	charges: { create: operation('charges.create') },
	invoices: {
		list: operation('invoices.list'),
		search: operation('invoices.search'),
		get: operation('invoices.get'),
		listUpcoming: operation('invoices.listUpcoming'),
		listPaymentMethods: operation('invoices.listPaymentMethods'),
		create: operation('invoices.create'),
		charge: operation('invoices.charge'),
		sendReminder: operation('invoices.sendReminder'),
		lock: operation('invoices.lock'),
		unlock: operation('invoices.unlock'),
		downloadPdf: downloadPdf,
	},
	refunds: { create: operation('refunds.create') },
	products: {
		list: operation('products.list'),
		get: operation('products.get'),
	},
	articles: {
		list: operation('articles.list'),
		get: operation('articles.get'),
	},
	issues: { create: operation('issues.create') },
	networks: {
		get: operation('networks.get'),
		listMembers: operation('networks.listMembers'),
		searchMembers: operation('networks.searchMembers'),
		listResources: operation('networks.listResources'),
		listAvailableResources: operation('networks.listAvailableResources'),
	},
};
