import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { CrelateContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	crelateEndpointInputSchemas as inputs,
	crelateEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

/** Names from a request or reply as they go into an error. A name can be data, such as an email address, so only what looks like a field is repeated. */
const field = (name: PropertyKey) =>
	/^(\d{1,4}|[a-z_][\w-]{0,63})$/i.test(String(name))
		? String(name)
		: '(name left out)';
const place = (issue: z.core.$ZodIssue | undefined, top: string) =>
	issue?.path.map(field).join('.') || top;
const reason = (issue: z.core.$ZodIssue | undefined) =>
	issue?.code === 'unrecognized_keys'
		? `there is no field ${issue.keys.map(field).join(', ')}`
		: (issue?.message ?? 'not accepted');

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<CrelateContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Crelate ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		const { riskLevel }: Route = routes[id];
		if (!output.success) {
			const where = place(output.error.issues[0], 'the top level');
			throw new Error(
				riskLevel === 'read'
					? `Crelate ${id} answered in a shape this operation does not know, at ${where}.`
					: `Crelate accepted ${id}, but its reply has a shape this operation does not know, at ${where}. Check the outcome before retrying.`,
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
	activities: {
		list: operation('activities.list'),
		create: operation('activities.create'),
		get: operation('activities.get'),
		update: operation('activities.update'),
		delete: operation('activities.delete'),
		getFields: operation('activities.getFields'),
	},
	activityTypes: { list: operation('activityTypes.list') },
	emails: {
		list: operation('emails.list'),
		create: operation('emails.create'),
		get: operation('emails.get'),
	},
	notes: {
		list: operation('notes.list'),
		create: operation('notes.create'),
		get: operation('notes.get'),
		update: operation('notes.update'),
		delete: operation('notes.delete'),
	},
	tasks: {
		list: operation('tasks.list'),
		create: operation('tasks.create'),
		get: operation('tasks.get'),
		update: operation('tasks.update'),
		delete: operation('tasks.delete'),
	},
	account: {
		getOrganization: operation('account.getOrganization'),
		get: operation('account.get'),
	},
	users: { list: operation('users.list'), get: operation('users.get') },
	webhooks: {
		list: operation('webhooks.list'),
		create: operation('webhooks.create'),
		get: operation('webhooks.get'),
		delete: operation('webhooks.delete'),
		listDefinitions: operation('webhooks.listDefinitions'),
	},
	academicHonors: {
		list: operation('academicHonors.list'),
		create: operation('academicHonors.create'),
	},
	accreditations: {
		list: operation('accreditations.list'),
		create: operation('accreditations.create'),
	},
	accreditingInstitutions: {
		list: operation('accreditingInstitutions.list'),
		create: operation('accreditingInstitutions.create'),
	},
	companies: {
		list: operation('companies.list'),
		create: operation('companies.create'),
		listContacts: operation('companies.listContacts'),
		get: operation('companies.get'),
		update: operation('companies.update'),
		replaceTags: operation('companies.replaceTags'),
		delete: operation('companies.delete'),
		createMany: operation('companies.createMany'),
		updateMany: operation('companies.updateMany'),
		deleteMany: operation('companies.deleteMany'),
		setStatus: operation('companies.setStatus'),
		setStatusMany: operation('companies.setStatusMany'),
		getFields: operation('companies.getFields'),
		listInList: operation('companies.listInList'),
		search: operation('companies.search'),
	},
	companySources: { list: operation('companySources.list') },
	contactSources: {
		list: operation('contactSources.list'),
		create: operation('contactSources.create'),
		get: operation('contactSources.get'),
		update: operation('contactSources.update'),
		delete: operation('contactSources.delete'),
	},
	contacts: {
		list: operation('contacts.list'),
		create: operation('contacts.create'),
		get: operation('contacts.get'),
		update: operation('contacts.update'),
		replaceTags: operation('contacts.replaceTags'),
		delete: operation('contacts.delete'),
		createMany: operation('contacts.createMany'),
		updateMany: operation('contacts.updateMany'),
		deleteMany: operation('contacts.deleteMany'),
		setStatus: operation('contacts.setStatus'),
		setStatusMany: operation('contacts.setStatusMany'),
		listStageHistory: operation('contacts.listStageHistory'),
		getFields: operation('contacts.getFields'),
		listInList: operation('contacts.listInList'),
		search: operation('contacts.search'),
	},
	countries: { list: operation('countries.list') },
	picklistItems: {
		list: operation('picklistItems.list'),
		create: operation('picklistItems.create'),
		update: operation('picklistItems.update'),
		delete: operation('picklistItems.delete'),
	},
	picklists: { list: operation('picklists.list') },
	jobTitles: { list: operation('jobTitles.list') },
	jobTypes: { list: operation('jobTypes.list') },
	jobs: {
		list: operation('jobs.list'),
		create: operation('jobs.create'),
		get: operation('jobs.get'),
		update: operation('jobs.update'),
		replaceTags: operation('jobs.replaceTags'),
		delete: operation('jobs.delete'),
		addCandidate: operation('jobs.addCandidate'),
		addCandidates: operation('jobs.addCandidates'),
		moveCandidate: operation('jobs.moveCandidate'),
		removeCandidate: operation('jobs.removeCandidate'),
		listCandidateHistory: operation('jobs.listCandidateHistory'),
		updatePosting: operation('jobs.updatePosting'),
		removePosting: operation('jobs.removePosting'),
		createApplyLink: operation('jobs.createApplyLink'),
		createMany: operation('jobs.createMany'),
		updateMany: operation('jobs.updateMany'),
		deleteMany: operation('jobs.deleteMany'),
		listStageHistory: operation('jobs.listStageHistory'),
		getFields: operation('jobs.getFields'),
		listInList: operation('jobs.listInList'),
		searchPostings: operation('jobs.searchPostings'),
		search: operation('jobs.search'),
	},
	lossReasons: { list: operation('lossReasons.list') },
	opportunityTypes: { list: operation('opportunityTypes.list') },
	passReasons: { list: operation('passReasons.list') },
	placements: {
		list: operation('placements.list'),
		get: operation('placements.get'),
		setStatus: operation('placements.setStatus'),
		setStatusMany: operation('placements.setStatusMany'),
		getFields: operation('placements.getFields'),
	},
	relationships: { list: operation('relationships.list') },
	artifactTypes: { list: operation('artifactTypes.list') },
	artifacts: {
		list: operation('artifacts.list'),
		upload: operation('artifacts.upload'),
		get: operation('artifacts.get'),
		delete: operation('artifacts.delete'),
		download: operation('artifacts.download'),
		uploadPrimaryImage: operation('artifacts.uploadPrimaryImage'),
		uploadPrimary: operation('artifacts.uploadPrimary'),
	},
	billableItems: { list: operation('billableItems.list') },
	expenseTypes: { list: operation('expenseTypes.list') },
	invoices: {
		list: operation('invoices.list'),
		get: operation('invoices.get'),
	},
	ledgers: {
		listAccounts: operation('ledgers.listAccounts'),
		list: operation('ledgers.list'),
	},
	payments: {
		list: operation('payments.list'),
		recognize: operation('payments.recognize'),
		recognizeZeroAmount: operation('payments.recognizeZeroAmount'),
	},
	timeTypes: { list: operation('timeTypes.list') },
	formRequests: {
		get: operation('formRequests.get'),
		resend: operation('formRequests.resend'),
		revoke: operation('formRequests.revoke'),
		send: operation('formRequests.send'),
	},
	forms: {
		listTemplates: operation('forms.listTemplates'),
		listResponses: operation('forms.listResponses'),
		getTemplateLayout: operation('forms.getTemplateLayout'),
		list: operation('forms.list'),
	},
	worksites: {
		list: operation('worksites.list'),
		create: operation('worksites.create'),
		get: operation('worksites.get'),
		update: operation('worksites.update'),
	},
	lists: { list: operation('lists.list') },
	savedSearches: { list: operation('savedSearches.list') },
	teams: { list: operation('teams.list') },
	applications: {
		list: operation('applications.list'),
		approve: operation('applications.approve'),
		block: operation('applications.block'),
		findMatches: operation('applications.findMatches'),
		reject: operation('applications.reject'),
		get: operation('applications.get'),
		getFields: operation('applications.getFields'),
	},
	losses: { list: operation('losses.list'), get: operation('losses.get') },
	tagCategories: {
		list: operation('tagCategories.list'),
		create: operation('tagCategories.create'),
		get: operation('tagCategories.get'),
	},
	tags: {
		list: operation('tags.list'),
		create: operation('tags.create'),
		get: operation('tags.get'),
		update: operation('tags.update'),
	},
	workflowStatuses: {
		getBusinessDevelopmentRules: operation(
			'workflowStatuses.getBusinessDevelopmentRules',
		),
		getEmploymentSearchRules: operation(
			'workflowStatuses.getEmploymentSearchRules',
		),
		getRecruitingRules: operation('workflowStatuses.getRecruitingRules'),
		getSalesRules: operation('workflowStatuses.getSalesRules'),
		list: operation('workflowStatuses.list'),
		get: operation('workflowStatuses.get'),
	},
};
