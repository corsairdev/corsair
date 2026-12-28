import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { sendAuthorized } from '../client';
import type { KvcoreContext } from '../index';
import type { Route } from './routes';
import { routes } from './routes';
import {
	kvcoreEndpointInputSchemas as inputs,
	kvcoreEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<KvcoreContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid BoldTrail (kvCORE) ' +
					id +
					' input at ' +
					place(inputs[id], input.error.issues[0]) +
					'.' +
					reason(input.error.issues[0]),
			);
		const raw = await sendAuthorized(
			ctx,
			id,
			// A field that is undefined was not given, so it can't take the place of a saved or
			// a safe value. Every input schema is an object of JSON values.
			JSON.parse(JSON.stringify(input.data)) as Record<string, unknown>,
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
					? 'Invalid or empty BoldTrail (kvCORE) ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'BoldTrail (kvCORE) accepted ' +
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

const contacts = {
	list: operation('contacts.list'),
	get: operation('contacts.get'),
	create: operation('contacts.create'),
	createLead: operation('contacts.createLead'),
	update: operation('contacts.update'),
	updateSettings: operation('contacts.updateSettings'),
	delete: operation('contacts.delete'),
	listListingViews: operation('contacts.listListingViews'),
	recordListingView: operation('contacts.recordListingView'),
	listMarketReports: operation('contacts.listMarketReports'),
	listTags: operation('contacts.listTags'),
	addTags: operation('contacts.addTags'),
	removeTags: operation('contacts.removeTags'),
	sendEmail: operation('contacts.sendEmail'),
	sendText: operation('contacts.sendText'),
	scheduleCall: operation('contacts.scheduleCall'),
	askQuestion: operation('contacts.askQuestion'),
	requestShowing: operation('contacts.requestShowing'),
};
const notes = {
	list: operation('notes.list'),
	get: operation('notes.get'),
	create: operation('notes.create'),
	update: operation('notes.update'),
};
const calls = {
	list: operation('calls.list'),
	get: operation('calls.get'),
	log: operation('calls.log'),
	logUnanswered: operation('calls.logUnanswered'),
	update: operation('calls.update'),
};
const searchAlerts = {
	list: operation('searchAlerts.list'),
	listResults: operation('searchAlerts.listResults'),
	create: operation('searchAlerts.create'),
	update: operation('searchAlerts.update'),
	delete: operation('searchAlerts.delete'),
	send: operation('searchAlerts.send'),
};
const listings = {
	list: operation('listings.list'),
	get: operation('listings.get'),
	listPropertyTypes: operation('listings.listPropertyTypes'),
	create: operation('listings.create'),
	update: operation('listings.update'),
	delete: operation('listings.delete'),
};
const openHouses = {
	list: operation('openHouses.list'),
	listContacts: operation('openHouses.listContacts'),
};
const offices = {
	list: operation('offices.list'),
	get: operation('offices.get'),
	create: operation('offices.create'),
	update: operation('offices.update'),
	delete: operation('offices.delete'),
	addUser: operation('offices.addUser'),
	updateUser: operation('offices.updateUser'),
	removeUser: operation('offices.removeUser'),
};
const teams = {
	list: operation('teams.list'),
	get: operation('teams.get'),
	create: operation('teams.create'),
	update: operation('teams.update'),
	delete: operation('teams.delete'),
	addUser: operation('teams.addUser'),
	removeUser: operation('teams.removeUser'),
};
const users = {
	list: operation('users.list'),
	get: operation('users.get'),
	create: operation('users.create'),
	updateProfile: operation('users.updateProfile'),
	update: operation('users.update'),
	delete: operation('users.delete'),
	listScheduledDeletions: operation('users.listScheduledDeletions'),
	scheduleDeletion: operation('users.scheduleDeletion'),
	getVacation: operation('users.getVacation'),
	setVacation: operation('users.setVacation'),
	getDetails: operation('users.getDetails'),
	updateDetails: operation('users.updateDetails'),
	setSender: operation('users.setSender'),
	listEntities: operation('users.listEntities'),
	getWebsite: operation('users.getWebsite'),
	listTasks: operation('users.listTasks'),
	listCalls: operation('users.listCalls'),
	getPipeline: operation('users.getPipeline'),
	getCourseStatus: operation('users.getCourseStatus'),
	listLanguages: operation('users.listLanguages'),
	addLanguage: operation('users.addLanguage'),
	removeLanguage: operation('users.removeLanguage'),
};
const languages = { list: operation('languages.list') };
const websites = {
	getForOffice: operation('websites.getForOffice'),
	getForTeam: operation('websites.getForTeam'),
};
const testimonials = {
	list: operation('testimonials.list'),
	get: operation('testimonials.get'),
	create: operation('testimonials.create'),
	update: operation('testimonials.update'),
	delete: operation('testimonials.delete'),
};
const transactions = {
	list: operation('transactions.list'),
	get: operation('transactions.get'),
	create: operation('transactions.create'),
	update: operation('transactions.update'),
	delete: operation('transactions.delete'),
	listUsers: operation('transactions.listUsers'),
	getUser: operation('transactions.getUser'),
	addUser: operation('transactions.addUser'),
	updateUser: operation('transactions.updateUser'),
	removeUser: operation('transactions.removeUser'),
	listContacts: operation('transactions.listContacts'),
	getContact: operation('transactions.getContact'),
	addContact: operation('transactions.addContact'),
	updateContact: operation('transactions.updateContact'),
	removeContact: operation('transactions.removeContact'),
};
const superAccount = {
	listAccounts: operation('superAccount.listAccounts'),
	listUsers: operation('superAccount.listUsers'),
	listVacations: operation('superAccount.listVacations'),
	transferContact: operation('superAccount.transferContact'),
	archiveContacts: operation('superAccount.archiveContacts'),
	deleteContacts: operation('superAccount.deleteContacts'),
	refreshCampaigns: operation('superAccount.refreshCampaigns'),
	refreshTemplates: operation('superAccount.refreshTemplates'),
	syncScheduledEmail: operation('superAccount.syncScheduledEmail'),
	syncScheduledEmailToUsers: operation(
		'superAccount.syncScheduledEmailToUsers',
	),
	deleteSyncedEmail: operation('superAccount.deleteSyncedEmail'),
};

export const endpoints = {
	contacts,
	notes,
	calls,
	searchAlerts,
	listings,
	openHouses,
	offices,
	teams,
	users,
	languages,
	websites,
	testimonials,
	transactions,
	superAccount,
};
