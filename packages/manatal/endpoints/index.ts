import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { ManatalContext } from '../index';
import { routes } from './routes';
import {
	manatalEndpointInputSchemas as inputs,
	manatalEndpointOutputSchemas as outputs,
} from './types';

type Op = keyof typeof routes;
type Input<K extends Op> = z.input<(typeof inputs)[K]>;
type Output<K extends Op> = z.output<(typeof outputs)[K]>;
function operation<K extends Op>(
	id: K,
): CorsairEndpoint<ManatalContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const checked = inputs[id].safeParse(args);
		if (!checked.success) throw new Error('Invalid Manatal input for ' + id);
		const raw = await send(ctx.key, routes[id], checked.data);
		const result = outputs[id].safeParse(raw);
		if (!result.success)
			throw new Error(
				'Invalid Manatal response for ' +
					id +
					(routes[id].riskLevel === 'read'
						? '.'
						: '. Check the outcome before retrying.'),
			);
		// Indexing by the same operation selects its matching result type.
		return result.data as Output<K>;
	};
}
export const endpoints = {
	candidates: {
		create: operation('candidates.create'),
		list: operation('candidates.list'),
		meetingsList: operation('candidates.meetingsList'),
		activitiesCreate: operation('candidates.activitiesCreate'),
		activitiesList: operation('candidates.activitiesList'),
		activitiesPartialUpdate: operation('candidates.activitiesPartialUpdate'),
		activitiesRead: operation('candidates.activitiesRead'),
		activitiesUpdate: operation('candidates.activitiesUpdate'),
		attachmentsCreate: operation('candidates.attachmentsCreate'),
		attachmentsList: operation('candidates.attachmentsList'),
		attachmentsDelete: operation('candidates.attachmentsDelete'),
		attachmentsPartialUpdate: operation('candidates.attachmentsPartialUpdate'),
		attachmentsRead: operation('candidates.attachmentsRead'),
		educationsCreate: operation('candidates.educationsCreate'),
		educationsList: operation('candidates.educationsList'),
		educationsDelete: operation('candidates.educationsDelete'),
		educationsPartialUpdate: operation('candidates.educationsPartialUpdate'),
		educationsRead: operation('candidates.educationsRead'),
		experiencesCreate: operation('candidates.experiencesCreate'),
		experiencesList: operation('candidates.experiencesList'),
		experiencesDelete: operation('candidates.experiencesDelete'),
		experiencesPartialUpdate: operation('candidates.experiencesPartialUpdate'),
		experiencesRead: operation('candidates.experiencesRead'),
		matchesList: operation('candidates.matchesList'),
		matchesRead: operation('candidates.matchesRead'),
		nationalitiesCreate: operation('candidates.nationalitiesCreate'),
		nationalitiesList: operation('candidates.nationalitiesList'),
		nationalitiesDelete: operation('candidates.nationalitiesDelete'),
		nationalitiesPartialUpdate: operation(
			'candidates.nationalitiesPartialUpdate',
		),
		nationalitiesRead: operation('candidates.nationalitiesRead'),
		notesCreate: operation('candidates.notesCreate'),
		notesList: operation('candidates.notesList'),
		notesDelete: operation('candidates.notesDelete'),
		notesPartialUpdate: operation('candidates.notesPartialUpdate'),
		notesRead: operation('candidates.notesRead'),
		resumeCreate: operation('candidates.resumeCreate'),
		resumeList: operation('candidates.resumeList'),
		resumeDelete: operation('candidates.resumeDelete'),
		skillsCreate: operation('candidates.skillsCreate'),
		skillsList: operation('candidates.skillsList'),
		skillsBulkCreate: operation('candidates.skillsBulkCreate'),
		skillsDelete: operation('candidates.skillsDelete'),
		skillsPartialUpdate: operation('candidates.skillsPartialUpdate'),
		skillsRead: operation('candidates.skillsRead'),
		skillsUpdate: operation('candidates.skillsUpdate'),
		socialMediaCreate: operation('candidates.socialMediaCreate'),
		socialMediaList: operation('candidates.socialMediaList'),
		socialMediaRead: operation('candidates.socialMediaRead'),
		tagsCreate: operation('candidates.tagsCreate'),
		tagsList: operation('candidates.tagsList'),
		tagsDelete: operation('candidates.tagsDelete'),
		delete: operation('candidates.delete'),
		partialUpdate: operation('candidates.partialUpdate'),
		get: operation('candidates.get'),
	},
	clientFields: {
		contact: operation('clientFields.contact'),
		job: operation('clientFields.job'),
		organization: operation('clientFields.organization'),
	},
	contacts: {
		create: operation('contacts.create'),
		list: operation('contacts.list'),
		meetingsList: operation('contacts.meetingsList'),
		activitiesCreate: operation('contacts.activitiesCreate'),
		activitiesList: operation('contacts.activitiesList'),
		activitiesPartialUpdate: operation('contacts.activitiesPartialUpdate'),
		activitiesRead: operation('contacts.activitiesRead'),
		activitiesUpdate: operation('contacts.activitiesUpdate'),
		attachmentsCreate: operation('contacts.attachmentsCreate'),
		attachmentsList: operation('contacts.attachmentsList'),
		attachmentsDelete: operation('contacts.attachmentsDelete'),
		attachmentsPartialUpdate: operation('contacts.attachmentsPartialUpdate'),
		attachmentsRead: operation('contacts.attachmentsRead'),
		notesCreate: operation('contacts.notesCreate'),
		notesList: operation('contacts.notesList'),
		notesDelete: operation('contacts.notesDelete'),
		notesPartialUpdate: operation('contacts.notesPartialUpdate'),
		notesRead: operation('contacts.notesRead'),
		delete: operation('contacts.delete'),
		partialUpdate: operation('contacts.partialUpdate'),
		get: operation('contacts.get'),
	},
	currencies: {
		list: operation('currencies.list'),
		get: operation('currencies.get'),
	},
	industries: {
		list: operation('industries.list'),
		get: operation('industries.get'),
	},
	jobPipelines: {
		list: operation('jobPipelines.list'),
		get: operation('jobPipelines.get'),
	},
	jobs: {
		create: operation('jobs.create'),
		list: operation('jobs.list'),
		delete: operation('jobs.delete'),
		partialUpdate: operation('jobs.partialUpdate'),
		get: operation('jobs.get'),
		meetingsList: operation('jobs.meetingsList'),
		activitiesCreate: operation('jobs.activitiesCreate'),
		activitiesList: operation('jobs.activitiesList'),
		activitiesPartialUpdate: operation('jobs.activitiesPartialUpdate'),
		activitiesRead: operation('jobs.activitiesRead'),
		activitiesUpdate: operation('jobs.activitiesUpdate'),
		attachmentsCreate: operation('jobs.attachmentsCreate'),
		attachmentsList: operation('jobs.attachmentsList'),
		attachmentsDelete: operation('jobs.attachmentsDelete'),
		attachmentsPartialUpdate: operation('jobs.attachmentsPartialUpdate'),
		attachmentsRead: operation('jobs.attachmentsRead'),
		matchesList: operation('jobs.matchesList'),
		matchesRead: operation('jobs.matchesRead'),
		notesCreate: operation('jobs.notesCreate'),
		notesList: operation('jobs.notesList'),
		notesDelete: operation('jobs.notesDelete'),
		notesPartialUpdate: operation('jobs.notesPartialUpdate'),
		notesRead: operation('jobs.notesRead'),
	},
	languages: {
		list: operation('languages.list'),
		get: operation('languages.get'),
	},
	matchStages: {
		list: operation('matchStages.list'),
		get: operation('matchStages.get'),
	},
	matches: {
		create: operation('matches.create'),
		list: operation('matches.list'),
		delete: operation('matches.delete'),
		partialUpdate: operation('matches.partialUpdate'),
		get: operation('matches.get'),
		activitiesCreate: operation('matches.activitiesCreate'),
		activitiesList: operation('matches.activitiesList'),
		activitiesPartialUpdate: operation('matches.activitiesPartialUpdate'),
		activitiesRead: operation('matches.activitiesRead'),
		activitiesUpdate: operation('matches.activitiesUpdate'),
		attachmentsCreate: operation('matches.attachmentsCreate'),
		attachmentsList: operation('matches.attachmentsList'),
		attachmentsDelete: operation('matches.attachmentsDelete'),
		attachmentsPartialUpdate: operation('matches.attachmentsPartialUpdate'),
		attachmentsRead: operation('matches.attachmentsRead'),
		notesCreate: operation('matches.notesCreate'),
		notesList: operation('matches.notesList'),
		notesDelete: operation('matches.notesDelete'),
		notesPartialUpdate: operation('matches.notesPartialUpdate'),
		notesRead: operation('matches.notesRead'),
	},
	nationalities: {
		list: operation('nationalities.list'),
		get: operation('nationalities.get'),
	},
	organizations: {
		create: operation('organizations.create'),
		list: operation('organizations.list'),
		layout: operation('organizations.layout'),
		delete: operation('organizations.delete'),
		partialUpdate: operation('organizations.partialUpdate'),
		get: operation('organizations.get'),
		activitiesCreate: operation('organizations.activitiesCreate'),
		activitiesList: operation('organizations.activitiesList'),
		activitiesPartialUpdate: operation('organizations.activitiesPartialUpdate'),
		activitiesRead: operation('organizations.activitiesRead'),
		activitiesUpdate: operation('organizations.activitiesUpdate'),
		attachmentsCreate: operation('organizations.attachmentsCreate'),
		attachmentsList: operation('organizations.attachmentsList'),
		attachmentsDelete: operation('organizations.attachmentsDelete'),
		attachmentsPartialUpdate: operation(
			'organizations.attachmentsPartialUpdate',
		),
		attachmentsRead: operation('organizations.attachmentsRead'),
		notesCreate: operation('organizations.notesCreate'),
		notesList: operation('organizations.notesList'),
		notesDelete: operation('organizations.notesDelete'),
		notesPartialUpdate: operation('organizations.notesPartialUpdate'),
		notesRead: operation('organizations.notesRead'),
	},
	skills: {
		create: operation('skills.create'),
		list: operation('skills.list'),
	},
	users: { list: operation('users.list'), get: operation('users.get') },
};

// The operation keys are the same in all three static maps. Preserve each
// schema's concrete type when projecting those maps through Object.entries.
const names = Object.keys(routes) as Op[];
export const endpointMeta = Object.fromEntries(
	names.map((id) => [
		id,
		{ description: routes[id].description, riskLevel: routes[id].riskLevel },
	]),
) as { [K in Op]: Pick<(typeof routes)[K], 'riskLevel' | 'description'> };
export const endpointSchemas = Object.fromEntries(
	names.map((id) => [
		id,
		{
			input: inputs[id],
			output: outputs[id],
			description: routes[id].description,
		},
	]),
) as {
	[K in Op]: {
		input: (typeof inputs)[K];
		output: (typeof outputs)[K];
		description: string;
	};
};
