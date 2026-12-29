import type { z } from 'zod';
import { endpointSchemas } from './catalog';
export const EndpointInputSchemas = {
	'organizations.get': endpointSchemas['organizations.get'].input,
	'webhooks.list': endpointSchemas['webhooks.list'].input,
	'webhooks.create': endpointSchemas['webhooks.create'].input,
	'webhooks.delete': endpointSchemas['webhooks.delete'].input,
	'webhooks.sample': endpointSchemas['webhooks.sample'].input,
	'transcripts.get': endpointSchemas['transcripts.get'].input,
	'summaries.get': endpointSchemas['summaries.get'].input,
	'triggers.list': endpointSchemas['triggers.list'].input,
	'triggers.listMatches': endpointSchemas['triggers.listMatches'].input,
	'users.list': endpointSchemas['users.list'].input,
	'activities.list': endpointSchemas['activities.list'].input,
	'actionItems.get': endpointSchemas['actionItems.get'].input,
	'questions.list': endpointSchemas['questions.list'].input,
	'listens.list': endpointSchemas['listens.list'].input,
	'callScoring.list': endpointSchemas['callScoring.list'].input,
	'comments.list': endpointSchemas['comments.list'].input,
	'coaching.list': endpointSchemas['coaching.list'].input,
	'activities.upload': endpointSchemas['activities.upload'].input,
	'activities.get': endpointSchemas['activities.get'].input,
	'activities.import': endpointSchemas['activities.import'].input,
	'scorecards.get': endpointSchemas['scorecards.get'].input,
	'scorecards.list': endpointSchemas['scorecards.list'].input,
	'reports.list': endpointSchemas['reports.list'].input,
	'reports.get': endpointSchemas['reports.get'].input,
	'reports.getStatus': endpointSchemas['reports.getStatus'].input,
	'reports.download': endpointSchemas['reports.download'].input,
	'activities.downloadTrack': endpointSchemas['activities.downloadTrack'].input,
};
export const EndpointOutputSchemas = {
	'organizations.get': endpointSchemas['organizations.get'].output,
	'webhooks.list': endpointSchemas['webhooks.list'].output,
	'webhooks.create': endpointSchemas['webhooks.create'].output,
	'webhooks.delete': endpointSchemas['webhooks.delete'].output,
	'webhooks.sample': endpointSchemas['webhooks.sample'].output,
	'transcripts.get': endpointSchemas['transcripts.get'].output,
	'summaries.get': endpointSchemas['summaries.get'].output,
	'triggers.list': endpointSchemas['triggers.list'].output,
	'triggers.listMatches': endpointSchemas['triggers.listMatches'].output,
	'users.list': endpointSchemas['users.list'].output,
	'activities.list': endpointSchemas['activities.list'].output,
	'actionItems.get': endpointSchemas['actionItems.get'].output,
	'questions.list': endpointSchemas['questions.list'].output,
	'listens.list': endpointSchemas['listens.list'].output,
	'callScoring.list': endpointSchemas['callScoring.list'].output,
	'comments.list': endpointSchemas['comments.list'].output,
	'coaching.list': endpointSchemas['coaching.list'].output,
	'activities.upload': endpointSchemas['activities.upload'].output,
	'activities.get': endpointSchemas['activities.get'].output,
	'activities.import': endpointSchemas['activities.import'].output,
	'scorecards.get': endpointSchemas['scorecards.get'].output,
	'scorecards.list': endpointSchemas['scorecards.list'].output,
	'reports.list': endpointSchemas['reports.list'].output,
	'reports.get': endpointSchemas['reports.get'].output,
	'reports.getStatus': endpointSchemas['reports.getStatus'].output,
	'reports.download': endpointSchemas['reports.download'].output,
	'activities.downloadTrack':
		endpointSchemas['activities.downloadTrack'].output,
};
export type JiminnyOperationId = keyof typeof EndpointInputSchemas;
export type JiminnyEndpointInputs = {
	[K in JiminnyOperationId]: z.input<(typeof EndpointInputSchemas)[K]>;
};
export type JiminnyEndpointOutputs = {
	[K in JiminnyOperationId]: z.output<(typeof EndpointOutputSchemas)[K]>;
};
