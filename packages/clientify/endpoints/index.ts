import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { sendAuthorized } from '../client';
import type { ClientifyContext } from '../index';
import type { Route } from './routes';
import { routes } from './routes';
import {
	clientifyEndpointInputSchemas as inputs,
	clientifyEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<ClientifyContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Clientify ' +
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
					? 'Invalid or empty Clientify ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'Clientify accepted ' + id + ', but its reply was unexpected at ') +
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
	update: operation('contacts.update'),
	setStatus: operation('contacts.setStatus'),
	setConsent: operation('contacts.setConsent'),
	setOwner: operation('contacts.setOwner'),
	delete: operation('contacts.delete'),
	merge: operation('contacts.merge'),
	logCall: operation('contacts.logCall'),
	addNote: operation('contacts.addNote'),
	listTypes: operation('contacts.listTypes'),
	listSources: operation('contacts.listSources'),
	listStatuses: operation('contacts.listStatuses'),
	listAttachments: operation('contacts.listAttachments'),
	listAutomations: operation('contacts.listAutomations'),
	listPhoneNumbers: operation('contacts.listPhoneNumbers'),
	listEmails: operation('contacts.listEmails'),
	addEmail: operation('contacts.addEmail'),
	updateEmail: operation('contacts.updateEmail'),
	deleteEmail: operation('contacts.deleteEmail'),
	listPhones: operation('contacts.listPhones'),
	addPhone: operation('contacts.addPhone'),
	updatePhone: operation('contacts.updatePhone'),
	deletePhone: operation('contacts.deletePhone'),
	listAddresses: operation('contacts.listAddresses'),
	addAddress: operation('contacts.addAddress'),
	updateAddress: operation('contacts.updateAddress'),
	deleteAddress: operation('contacts.deleteAddress'),
	listWebsites: operation('contacts.listWebsites'),
	addWebsite: operation('contacts.addWebsite'),
	updateWebsite: operation('contacts.updateWebsite'),
	deleteWebsite: operation('contacts.deleteWebsite'),
	listCustomValues: operation('contacts.listCustomValues'),
	setCustomValue: operation('contacts.setCustomValue'),
	deleteCustomValue: operation('contacts.deleteCustomValue'),
	listTags: operation('contacts.listTags'),
	addTag: operation('contacts.addTag'),
	removeTag: operation('contacts.removeTag'),
	listCompanies: operation('contacts.listCompanies'),
	addCompany: operation('contacts.addCompany'),
	removeCompany: operation('contacts.removeCompany'),
	listDeals: operation('contacts.listDeals'),
	listTasks: operation('contacts.listTasks'),
	listMeetings: operation('contacts.listMeetings'),
	listHistory: operation('contacts.listHistory'),
};
const companies = {
	list: operation('companies.list'),
	get: operation('companies.get'),
	create: operation('companies.create'),
	update: operation('companies.update'),
	delete: operation('companies.delete'),
	logCall: operation('companies.logCall'),
	addNote: operation('companies.addNote'),
	listEmails: operation('companies.listEmails'),
	addEmail: operation('companies.addEmail'),
	updateEmail: operation('companies.updateEmail'),
	deleteEmail: operation('companies.deleteEmail'),
	listPhones: operation('companies.listPhones'),
	addPhone: operation('companies.addPhone'),
	updatePhone: operation('companies.updatePhone'),
	deletePhone: operation('companies.deletePhone'),
	listAddresses: operation('companies.listAddresses'),
	addAddress: operation('companies.addAddress'),
	updateAddress: operation('companies.updateAddress'),
	deleteAddress: operation('companies.deleteAddress'),
	listWebsites: operation('companies.listWebsites'),
	addWebsite: operation('companies.addWebsite'),
	updateWebsite: operation('companies.updateWebsite'),
	deleteWebsite: operation('companies.deleteWebsite'),
	listCustomValues: operation('companies.listCustomValues'),
	setCustomValue: operation('companies.setCustomValue'),
	deleteCustomValue: operation('companies.deleteCustomValue'),
	listTags: operation('companies.listTags'),
	addTag: operation('companies.addTag'),
	removeTag: operation('companies.removeTag'),
	listEmployees: operation('companies.listEmployees'),
	listDeals: operation('companies.listDeals'),
	listTasks: operation('companies.listTasks'),
	listMeetings: operation('companies.listMeetings'),
	listHistory: operation('companies.listHistory'),
};
const sectors = {
	list: operation('sectors.list'),
	create: operation('sectors.create'),
	update: operation('sectors.update'),
	delete: operation('sectors.delete'),
};
const contactTags = {
	list: operation('contactTags.list'),
	create: operation('contactTags.create'),
	update: operation('contactTags.update'),
	delete: operation('contactTags.delete'),
};
const companyTags = {
	list: operation('companyTags.list'),
	create: operation('companyTags.create'),
	update: operation('companyTags.update'),
	delete: operation('companyTags.delete'),
};
const dealTags = {
	list: operation('dealTags.list'),
	create: operation('dealTags.create'),
	update: operation('dealTags.update'),
	delete: operation('dealTags.delete'),
};
const dealSources = {
	list: operation('dealSources.list'),
	create: operation('dealSources.create'),
	update: operation('dealSources.update'),
	delete: operation('dealSources.delete'),
};
const lossReasons = {
	list: operation('lossReasons.list'),
	create: operation('lossReasons.create'),
	update: operation('lossReasons.update'),
	delete: operation('lossReasons.delete'),
};
const winReasons = {
	list: operation('winReasons.list'),
	create: operation('winReasons.create'),
	update: operation('winReasons.update'),
	delete: operation('winReasons.delete'),
};
const deals = {
	list: operation('deals.list'),
	get: operation('deals.get'),
	create: operation('deals.create'),
	update: operation('deals.update'),
	move: operation('deals.move'),
	close: operation('deals.close'),
	delete: operation('deals.delete'),
	logCall: operation('deals.logCall'),
	addNote: operation('deals.addNote'),
	listCustomValues: operation('deals.listCustomValues'),
	setCustomValue: operation('deals.setCustomValue'),
	deleteCustomValue: operation('deals.deleteCustomValue'),
	listTags: operation('deals.listTags'),
	addTag: operation('deals.addTag'),
	removeTag: operation('deals.removeTag'),
	listContacts: operation('deals.listContacts'),
	listCompanies: operation('deals.listCompanies'),
	listProducts: operation('deals.listProducts'),
	addProduct: operation('deals.addProduct'),
	updateProduct: operation('deals.updateProduct'),
	removeProduct: operation('deals.removeProduct'),
	listMeetings: operation('deals.listMeetings'),
	listHistory: operation('deals.listHistory'),
};
const pipelines = {
	list: operation('pipelines.list'),
	get: operation('pipelines.get'),
	create: operation('pipelines.create'),
	update: operation('pipelines.update'),
	delete: operation('pipelines.delete'),
	listStages: operation('pipelines.listStages'),
	createStage: operation('pipelines.createStage'),
	updateStage: operation('pipelines.updateStage'),
	deleteStage: operation('pipelines.deleteStage'),
};
const quotes = {
	list: operation('quotes.list'),
	get: operation('quotes.get'),
	create: operation('quotes.create'),
	update: operation('quotes.update'),
	delete: operation('quotes.delete'),
	accept: operation('quotes.accept'),
	reject: operation('quotes.reject'),
	markPaid: operation('quotes.markPaid'),
	publish: operation('quotes.publish'),
	cancel: operation('quotes.cancel'),
	setPending: operation('quotes.setPending'),
	setDraft: operation('quotes.setDraft'),
	send: operation('quotes.send'),
	getStats: operation('quotes.getStats'),
};
const tasks = {
	list: operation('tasks.list'),
	get: operation('tasks.get'),
	create: operation('tasks.create'),
	createWithGuests: operation('tasks.createWithGuests'),
	update: operation('tasks.update'),
	setGuests: operation('tasks.setGuests'),
	complete: operation('tasks.complete'),
	delete: operation('tasks.delete'),
};
const taskTypes = {
	list: operation('taskTypes.list'),
	create: operation('taskTypes.create'),
	update: operation('taskTypes.update'),
	delete: operation('taskTypes.delete'),
	listStages: operation('taskTypes.listStages'),
};
const calls = {
	list: operation('calls.list'),
	get: operation('calls.get'),
	log: operation('calls.log'),
	update: operation('calls.update'),
	delete: operation('calls.delete'),
};
const notes = { list: operation('notes.list') };
const products = {
	list: operation('products.list'),
	get: operation('products.get'),
	create: operation('products.create'),
	update: operation('products.update'),
	delete: operation('products.delete'),
	listCategories: operation('products.listCategories'),
};
const orders = {
	list: operation('orders.list'),
	get: operation('orders.get'),
	create: operation('orders.create'),
	update: operation('orders.update'),
	delete: operation('orders.delete'),
};
const proposals = {
	list: operation('proposals.list'),
	get: operation('proposals.get'),
};
const signatures = {
	list: operation('signatures.list'),
	get: operation('signatures.get'),
	getDownload: operation('signatures.getDownload'),
};
const campaigns = {
	list: operation('campaigns.list'),
	get: operation('campaigns.get'),
	listRecipients: operation('campaigns.listRecipients'),
};
const emailTemplates = {
	list: operation('emailTemplates.list'),
	get: operation('emailTemplates.get'),
	create: operation('emailTemplates.create'),
	update: operation('emailTemplates.update'),
	delete: operation('emailTemplates.delete'),
	listFolders: operation('emailTemplates.listFolders'),
	createFolder: operation('emailTemplates.createFolder'),
	listCategories: operation('emailTemplates.listCategories'),
	createCategory: operation('emailTemplates.createCategory'),
};
const forms = { list: operation('forms.list'), get: operation('forms.get') };
const automations = {
	list: operation('automations.list'),
	get: operation('automations.get'),
};
const channels = {
	list: operation('channels.list'),
	listTemplates: operation('channels.listTemplates'),
	getForwarding: operation('channels.getForwarding'),
	setForwarding: operation('channels.setForwarding'),
};
const conversations = {
	list: operation('conversations.list'),
	get: operation('conversations.get'),
	listMessages: operation('conversations.listMessages'),
	start: operation('conversations.start'),
	sendMessage: operation('conversations.sendMessage'),
	addNote: operation('conversations.addNote'),
	assign: operation('conversations.assign'),
	close: operation('conversations.close'),
	reopen: operation('conversations.reopen'),
	snooze: operation('conversations.snooze'),
	markRead: operation('conversations.markRead'),
	setFavorite: operation('conversations.setFavorite'),
	setSpam: operation('conversations.setSpam'),
	setBot: operation('conversations.setBot'),
	addTags: operation('conversations.addTags'),
	removeTag: operation('conversations.removeTag'),
	listTags: operation('conversations.listTags'),
	listSavedReplies: operation('conversations.listSavedReplies'),
	launchAgent: operation('conversations.launchAgent'),
	launchChatbot: operation('conversations.launchChatbot'),
};
const aiAgents = {
	list: operation('aiAgents.list'),
	get: operation('aiAgents.get'),
};
const customFields = {
	list: operation('customFields.list'),
	get: operation('customFields.get'),
	create: operation('customFields.create'),
	update: operation('customFields.update'),
	delete: operation('customFields.delete'),
};
const users = { list: operation('users.list') };
const integrations = {
	list: operation('integrations.list'),
	get: operation('integrations.get'),
};
const webhooks = {
	list: operation('webhooks.list'),
	get: operation('webhooks.get'),
	set: operation('webhooks.set'),
	clear: operation('webhooks.clear'),
	activate: operation('webhooks.activate'),
	deactivate: operation('webhooks.deactivate'),
};

export const endpoints = {
	contacts,
	companies,
	sectors,
	contactTags,
	companyTags,
	dealTags,
	dealSources,
	lossReasons,
	winReasons,
	deals,
	pipelines,
	quotes,
	tasks,
	taskTypes,
	calls,
	notes,
	products,
	orders,
	proposals,
	signatures,
	campaigns,
	emailTemplates,
	forms,
	automations,
	channels,
	conversations,
	aiAgents,
	customFields,
	users,
	integrations,
	webhooks,
};
