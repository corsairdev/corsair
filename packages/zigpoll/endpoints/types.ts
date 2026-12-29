import type { z } from 'zod';
import { endpointSchemas } from './catalog';
export const EndpointInputSchemas = {
	'users.getCurrent': endpointSchemas['users.getCurrent'].input,
	'accounts.list': endpointSchemas['accounts.list'].input,
	'accounts.get': endpointSchemas['accounts.get'].input,
	'surveys.list': endpointSchemas['surveys.list'].input,
	'surveys.get': endpointSchemas['surveys.get'].input,
	'surveys.create': endpointSchemas['surveys.create'].input,
	'questions.list': endpointSchemas['questions.list'].input,
	'questions.get': endpointSchemas['questions.get'].input,
	'questions.create': endpointSchemas['questions.create'].input,
	'responses.list': endpointSchemas['responses.list'].input,
	'participants.list': endpointSchemas['participants.list'].input,
	'emails.list': endpointSchemas['emails.list'].input,
	'insights.list': endpointSchemas['insights.list'].input,
	'surveys.update': endpointSchemas['surveys.update'].input,
	'questions.update': endpointSchemas['questions.update'].input,
	'surveys.commitDraft': endpointSchemas['surveys.commitDraft'].input,
	'research.cancel': endpointSchemas['research.cancel'].input,
	'research.duplicateSurvey': endpointSchemas['research.duplicateSurvey'].input,
	'research.start': endpointSchemas['research.start'].input,
	'research.getStatus': endpointSchemas['research.getStatus'].input,
	'invitations.sendEmail': endpointSchemas['invitations.sendEmail'].input,
	'invitations.sendSms': endpointSchemas['invitations.sendSms'].input,
	'invitations.createLink': endpointSchemas['invitations.createLink'].input,
	'translations.get': endpointSchemas['translations.get'].input,
	'translations.update': endpointSchemas['translations.update'].input,
	'automations.get': endpointSchemas['automations.get'].input,
	'automations.replace': endpointSchemas['automations.replace'].input,
	'questions.reorder': endpointSchemas['questions.reorder'].input,
	'webhookSubscriptions.list':
		endpointSchemas['webhookSubscriptions.list'].input,
	'webhookSubscriptions.create':
		endpointSchemas['webhookSubscriptions.create'].input,
	'webhookSubscriptions.delete':
		endpointSchemas['webhookSubscriptions.delete'].input,
	'analytics.getDevices': endpointSchemas['analytics.getDevices'].input,
	'analytics.getLocations': endpointSchemas['analytics.getLocations'].input,
	'analytics.getMetadata': endpointSchemas['analytics.getMetadata'].input,
	'analytics.getTrends': endpointSchemas['analytics.getTrends'].input,
	'analytics.getAttribution': endpointSchemas['analytics.getAttribution'].input,
	'analytics.getPatterns': endpointSchemas['analytics.getPatterns'].input,
};
export const EndpointOutputSchemas = {
	'users.getCurrent': endpointSchemas['users.getCurrent'].output,
	'accounts.list': endpointSchemas['accounts.list'].output,
	'accounts.get': endpointSchemas['accounts.get'].output,
	'surveys.list': endpointSchemas['surveys.list'].output,
	'surveys.get': endpointSchemas['surveys.get'].output,
	'surveys.create': endpointSchemas['surveys.create'].output,
	'questions.list': endpointSchemas['questions.list'].output,
	'questions.get': endpointSchemas['questions.get'].output,
	'questions.create': endpointSchemas['questions.create'].output,
	'responses.list': endpointSchemas['responses.list'].output,
	'participants.list': endpointSchemas['participants.list'].output,
	'emails.list': endpointSchemas['emails.list'].output,
	'insights.list': endpointSchemas['insights.list'].output,
	'surveys.update': endpointSchemas['surveys.update'].output,
	'questions.update': endpointSchemas['questions.update'].output,
	'surveys.commitDraft': endpointSchemas['surveys.commitDraft'].output,
	'research.cancel': endpointSchemas['research.cancel'].output,
	'research.duplicateSurvey':
		endpointSchemas['research.duplicateSurvey'].output,
	'research.start': endpointSchemas['research.start'].output,
	'research.getStatus': endpointSchemas['research.getStatus'].output,
	'invitations.sendEmail': endpointSchemas['invitations.sendEmail'].output,
	'invitations.sendSms': endpointSchemas['invitations.sendSms'].output,
	'invitations.createLink': endpointSchemas['invitations.createLink'].output,
	'translations.get': endpointSchemas['translations.get'].output,
	'translations.update': endpointSchemas['translations.update'].output,
	'automations.get': endpointSchemas['automations.get'].output,
	'automations.replace': endpointSchemas['automations.replace'].output,
	'questions.reorder': endpointSchemas['questions.reorder'].output,
	'webhookSubscriptions.list':
		endpointSchemas['webhookSubscriptions.list'].output,
	'webhookSubscriptions.create':
		endpointSchemas['webhookSubscriptions.create'].output,
	'webhookSubscriptions.delete':
		endpointSchemas['webhookSubscriptions.delete'].output,
	'analytics.getDevices': endpointSchemas['analytics.getDevices'].output,
	'analytics.getLocations': endpointSchemas['analytics.getLocations'].output,
	'analytics.getMetadata': endpointSchemas['analytics.getMetadata'].output,
	'analytics.getTrends': endpointSchemas['analytics.getTrends'].output,
	'analytics.getAttribution':
		endpointSchemas['analytics.getAttribution'].output,
	'analytics.getPatterns': endpointSchemas['analytics.getPatterns'].output,
};
export type ZigpollOperationId = keyof typeof EndpointInputSchemas;
export type ZigpollEndpointInputs = {
	[K in ZigpollOperationId]: z.input<(typeof EndpointInputSchemas)[K]>;
};
export type ZigpollEndpointOutputs = {
	[K in ZigpollOperationId]: z.output<(typeof EndpointOutputSchemas)[K]>;
};
