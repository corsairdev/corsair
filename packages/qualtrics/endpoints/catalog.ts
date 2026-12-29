// Wire routes and schemas from the vendor API reference.
import type { RequiredPluginEndpointSchemas } from 'corsair/core';
import { FileOutputSchema } from 'corsair/http';
import { z } from 'zod';
import { define } from './define';
import {
	accepted,
	block,
	blockId,
	dateTime,
	envelope,
	exportStatus,
	flag,
	id,
	integer,
	language,
	listResult,
	localDateTime,
	number,
	page,
	question,
	questionId,
	responseId,
	resultObject,
	surveyId,
	text,
	versionId,
} from './shapes';

const operations = {
	'surveys.list': define(
		'GET',
		'/surveys',
		{ offset: page.optional() },
		envelope(listResult),
		{ query: ['offset'] },
	),
	'surveys.get': define(
		'GET',
		'/surveys/{surveyId}',
		{ surveyId: surveyId },
		envelope(resultObject),
		{},
	),
	'surveys.update': define(
		'PUT',
		'/surveys/{surveyId}',
		{
			surveyId: surveyId,
			name: text.optional(),
			isActive: flag.optional(),
			expiration: z
				.strictObject({
					startDate: dateTime.optional(),
					endDate: dateTime.optional(),
				})
				.optional(),
			ownerId: id.optional(),
		},
		accepted,
		{ body: ['name', 'isActive', 'expiration', 'ownerId'] },
	),
	'surveys.delete': define(
		'DELETE',
		'/surveys/{surveyId}',
		{ surveyId: surveyId },
		accepted,
		{},
	),
	'definitions.get': define(
		'GET',
		'/survey-definitions/{surveyId}',
		{ surveyId: surveyId, format: z.enum(['qsf']).optional() },
		envelope(resultObject),
		{ query: ['format'] },
	),
	'surveys.create': define(
		'POST',
		'/survey-definitions',
		{
			SurveyName: z.string().min(1),
			Language: language,
			ProjectCategory: z.enum(['CORE', 'CX', 'EX', 'BX', 'PX', 'MX']),
		},
		envelope(
			z.looseObject({
				SurveyID: z.string().nullish(),
				DefaultBlockID: z.string().nullish(),
			}),
		),
		{ body: ['SurveyName', 'Language', 'ProjectCategory'] },
	),
	'metadata.get': define(
		'GET',
		'/survey-definitions/{surveyId}/metadata',
		{ surveyId: surveyId },
		envelope(resultObject),
		{},
	),
	'metadata.update': define(
		'PUT',
		'/survey-definitions/{surveyId}/metadata',
		{
			surveyId: surveyId,
			SurveyName: text.optional(),
			SurveyDescription: text.optional(),
			SurveyStatus: z.enum(['Active', 'Inactive']).optional(),
			SurveyStartDate: localDateTime.optional(),
			SurveyExpirationDate: localDateTime.optional(),
		},
		accepted,
		{
			body: [
				'SurveyName',
				'SurveyDescription',
				'SurveyStatus',
				'SurveyStartDate',
				'SurveyExpirationDate',
			],
		},
	),
	'blocks.get': define(
		'GET',
		'/survey-definitions/{surveyId}/blocks/{blockId}',
		{ surveyId: surveyId, blockId: blockId },
		envelope(resultObject),
		{},
	),
	'blocks.create': define(
		'POST',
		'/survey-definitions/{surveyId}/blocks',
		{ surveyId: surveyId, block: block.extend({ BlockElements: z.tuple([]) }) },
		envelope(resultObject),
		{ bodyField: 'block' },
	),
	'blocks.update': define(
		'PUT',
		'/survey-definitions/{surveyId}/blocks/{blockId}',
		{ surveyId: surveyId, blockId: blockId, block: block },
		envelope(resultObject),
		{ bodyField: 'block' },
	),
	'blocks.delete': define(
		'DELETE',
		'/survey-definitions/{surveyId}/blocks/{blockId}',
		{ surveyId: surveyId, blockId: blockId },
		accepted,
		{},
	),
	'questions.get': define(
		'GET',
		'/survey-definitions/{surveyId}/questions/{questionId}',
		{ surveyId: surveyId, questionId: questionId },
		envelope(resultObject),
		{},
	),
	'questions.list': define(
		'GET',
		'/survey-definitions/{surveyId}/questions',
		{ surveyId: surveyId },
		envelope(listResult),
		{},
	),
	'questions.create': define(
		'POST',
		'/survey-definitions/{surveyId}/questions',
		{ surveyId: surveyId, blockId: blockId.optional(), question: question },
		envelope(resultObject),
		{ query: ['blockId'], bodyField: 'question' },
	),
	'questions.update': define(
		'PUT',
		'/survey-definitions/{surveyId}/questions/{questionId}',
		{ surveyId: surveyId, questionId: questionId, question: question },
		envelope(resultObject),
		{ bodyField: 'question' },
	),
	'questions.delete': define(
		'DELETE',
		'/survey-definitions/{surveyId}/questions/{questionId}',
		{ surveyId: surveyId, questionId: questionId },
		accepted,
		{},
	),
	'flows.get': define(
		'GET',
		'/survey-definitions/{surveyId}/flow',
		{ surveyId: surveyId },
		envelope(resultObject),
		{},
	),
	'options.get': define(
		'GET',
		'/survey-definitions/{surveyId}/options',
		{ surveyId: surveyId },
		envelope(resultObject),
		{},
	),
	'versions.get': define(
		'GET',
		'/survey-definitions/{surveyId}/versions/{versionId}',
		{
			surveyId: surveyId,
			versionId: versionId,
			format: z.enum(['qsf']).optional(),
		},
		envelope(resultObject),
		{ query: ['format'] },
	),
	'versions.list': define(
		'GET',
		'/survey-definitions/{surveyId}/versions',
		{ surveyId: surveyId },
		envelope(listResult),
		{},
	),
	'versions.create': define(
		'POST',
		'/survey-definitions/{surveyId}/versions',
		{
			surveyId: surveyId,
			Description: text.optional(),
			Published: flag.optional(),
		},
		envelope(resultObject),
		{ body: ['Description', 'Published'] },
	),
	'quotas.get': define(
		'GET',
		'/survey-definitions/{surveyId}/quotas/{quotaId}',
		{ surveyId: surveyId, quotaId: id },
		envelope(resultObject),
		{},
	),
	'quotas.list': define(
		'GET',
		'/survey-definitions/{surveyId}/quotas',
		{
			surveyId: surveyId,
			pageSize: z.int().min(1).optional(),
			skipToken: text.optional(),
		},
		envelope(listResult),
		{ query: ['pageSize', 'skipToken'] },
	),
	'quotas.delete': define(
		'DELETE',
		'/survey-definitions/{surveyId}/quotas/{quotaId}',
		{ surveyId: surveyId, quotaId: id },
		accepted,
		{},
	),
	'quotaGroups.get': define(
		'GET',
		'/survey-definitions/{surveyId}/quotagroups/{quotaGroupId}',
		{ surveyId: surveyId, quotaGroupId: id },
		envelope(resultObject),
		{},
	),
	'quotaGroups.list': define(
		'GET',
		'/survey-definitions/{surveyId}/quotagroups',
		{
			surveyId: surveyId,
			pageSize: z.int().min(1).optional(),
			skipToken: text.optional(),
		},
		envelope(listResult),
		{ query: ['pageSize', 'skipToken'] },
	),
	'quotaGroups.delete': define(
		'DELETE',
		'/survey-definitions/{surveyId}/quotagroups/{quotaGroupId}',
		{ surveyId: surveyId, quotaGroupId: id },
		accepted,
		{},
	),
	'languages.get': define(
		'GET',
		'/surveys/{surveyId}/languages',
		{ surveyId: surveyId },
		envelope(resultObject),
		{},
	),
	'languages.update': define(
		'PUT',
		'/surveys/{surveyId}/languages',
		{ surveyId: surveyId, AvailableLanguages: z.array(language).min(1) },
		accepted,
		{ body: ['AvailableLanguages'] },
	),
	'translations.get': define(
		'GET',
		'/surveys/{surveyId}/translations/{languageCode}',
		{ surveyId: surveyId, languageCode: language },
		envelope(resultObject),
		{},
	),
	'responses.get': define(
		'GET',
		'/surveys/{surveyId}/responses/{responseId}',
		{ surveyId: surveyId, responseId: responseId },
		envelope(resultObject),
		{},
	),
	'responses.delete': define(
		'DELETE',
		'/surveys/{surveyId}/responses/{responseId}',
		{
			surveyId: surveyId,
			responseId: responseId,
			decrementQuotas: flag.optional(),
		},
		accepted,
		{ query: ['decrementQuotas'] },
	),
	'responses.getSchema': define(
		'GET',
		'/surveys/{surveyId}/response-schema',
		{ surveyId: surveyId },
		envelope(resultObject),
		{},
	),
	'responseFiles.delete': define(
		'DELETE',
		'/surveys/{surveyId}/responses/{responseId}/uploaded-files/{fileId}',
		{ surveyId: surveyId, responseId: responseId, fileId: id },
		accepted,
		{},
	),
	'responseFiles.download': define(
		'GET',
		'/surveys/{surveyId}/responses/{responseId}/uploaded-files/{fileId}',
		{ surveyId: surveyId, responseId: responseId, fileId: id },
		FileOutputSchema,
		{ download: true },
	),
	'responses.update': define(
		'PUT',
		'/responses/{responseId}',
		{
			responseId: responseId,
			surveyId: surveyId,
			embeddedData: z
				.record(z.string(), z.union([text, number, flag, z.null()]))
				.optional(),
			resetRecordedDate: flag.optional(),
		},
		accepted,
		{ body: ['surveyId', 'embeddedData', 'resetRecordedDate'] },
	),
	'responseExports.start': define(
		'POST',
		'/surveys/{surveyId}/export-responses',
		{
			surveyId: surveyId,
			format: z.enum(['csv', 'ndjson', 'tsv', 'xml', 'json', 'spss']),
			breakoutSets: flag.optional(),
			compress: flag.optional(),
			endDate: dateTime.optional(),
			exportResponsesInProgress: flag.optional(),
			filterId: id.optional(),
			formatDecimalAsComma: flag.optional(),
			includeDisplayOrder: flag.optional(),
			limit: z.int().positive().optional(),
			multiselectSeenUnansweredRecode: integer.optional(),
			newlineReplacement: text.optional(),
			seenUnansweredRecode: integer.optional(),
			startDate: dateTime.optional(),
			timeZone: text.optional(),
			useLabels: flag.optional(),
			embeddedDataIds: z.array(text).optional(),
			questionIds: z.array(questionId).optional(),
			surveyMetadataIds: z.array(text).optional(),
			continuationToken: text.optional(),
			allowContinuation: flag.optional(),
			includeLabelColumns: flag.optional(),
			sortByLastModifiedDate: flag.optional(),
		},
		envelope(exportStatus),
		{
			body: [
				'format',
				'breakoutSets',
				'compress',
				'endDate',
				'exportResponsesInProgress',
				'filterId',
				'formatDecimalAsComma',
				'includeDisplayOrder',
				'limit',
				'multiselectSeenUnansweredRecode',
				'newlineReplacement',
				'seenUnansweredRecode',
				'startDate',
				'timeZone',
				'useLabels',
				'embeddedDataIds',
				'questionIds',
				'surveyMetadataIds',
				'continuationToken',
				'allowContinuation',
				'includeLabelColumns',
				'sortByLastModifiedDate',
			],
		},
	),
	'responseExports.getProgress': define(
		'GET',
		'/surveys/{surveyId}/export-responses/{exportProgressId}',
		{ surveyId: surveyId, exportProgressId: id },
		envelope(exportStatus),
		{},
	),
	'responseExports.download': define(
		'GET',
		'/surveys/{surveyId}/export-responses/{fileId}/file',
		{ surveyId: surveyId, fileId: id },
		FileOutputSchema,
		{ download: true },
	),
	'responseExports.listFilters': define(
		'GET',
		'/surveys/{surveyId}/filters',
		{ surveyId: surveyId },
		envelope(listResult),
		{},
	),
	'responseImports.start': define(
		'POST',
		'/surveys/{surveyId}/import-responses',
		{
			surveyId: surveyId,
			format: z.literal('csv'),
			fileUrl: z.url({ protocol: /^https$/ }),
			charset: text.optional(),
		},
		envelope(exportStatus),
		{ body: ['format', 'fileUrl', 'charset'] },
	),
	'responseImports.getProgress': define(
		'GET',
		'/surveys/{surveyId}/import-responses/{importProgressId}',
		{ surveyId: surveyId, importProgressId: id },
		envelope(exportStatus),
		{},
	),
	'subscriptions.list': define(
		'GET',
		'/eventsubscriptions',
		{ offset: page.optional() },
		envelope(listResult),
		{ query: ['offset'] },
	),
	'subscriptions.get': define(
		'GET',
		'/eventsubscriptions/{subscriptionId}',
		{ subscriptionId: id },
		envelope(resultObject),
		{},
	),
	'subscriptions.delete': define(
		'DELETE',
		'/eventsubscriptions/{subscriptionId}',
		{ subscriptionId: id },
		accepted,
		{},
	),
} as const;
export const endpoints = {
	surveys: {
		list: operations['surveys.list'].endpoint,
		get: operations['surveys.get'].endpoint,
		update: operations['surveys.update'].endpoint,
		delete: operations['surveys.delete'].endpoint,
		create: operations['surveys.create'].endpoint,
	},
	definitions: {
		get: operations['definitions.get'].endpoint,
	},
	metadata: {
		get: operations['metadata.get'].endpoint,
		update: operations['metadata.update'].endpoint,
	},
	blocks: {
		get: operations['blocks.get'].endpoint,
		create: operations['blocks.create'].endpoint,
		update: operations['blocks.update'].endpoint,
		delete: operations['blocks.delete'].endpoint,
	},
	questions: {
		get: operations['questions.get'].endpoint,
		list: operations['questions.list'].endpoint,
		create: operations['questions.create'].endpoint,
		update: operations['questions.update'].endpoint,
		delete: operations['questions.delete'].endpoint,
	},
	flows: {
		get: operations['flows.get'].endpoint,
	},
	options: {
		get: operations['options.get'].endpoint,
	},
	versions: {
		get: operations['versions.get'].endpoint,
		list: operations['versions.list'].endpoint,
		create: operations['versions.create'].endpoint,
	},
	quotas: {
		get: operations['quotas.get'].endpoint,
		list: operations['quotas.list'].endpoint,
		delete: operations['quotas.delete'].endpoint,
	},
	quotaGroups: {
		get: operations['quotaGroups.get'].endpoint,
		list: operations['quotaGroups.list'].endpoint,
		delete: operations['quotaGroups.delete'].endpoint,
	},
	languages: {
		get: operations['languages.get'].endpoint,
		update: operations['languages.update'].endpoint,
	},
	translations: {
		get: operations['translations.get'].endpoint,
	},
	responses: {
		get: operations['responses.get'].endpoint,
		delete: operations['responses.delete'].endpoint,
		getSchema: operations['responses.getSchema'].endpoint,
		update: operations['responses.update'].endpoint,
	},
	responseFiles: {
		delete: operations['responseFiles.delete'].endpoint,
		download: operations['responseFiles.download'].endpoint,
	},
	responseExports: {
		start: operations['responseExports.start'].endpoint,
		getProgress: operations['responseExports.getProgress'].endpoint,
		download: operations['responseExports.download'].endpoint,
		listFilters: operations['responseExports.listFilters'].endpoint,
	},
	responseImports: {
		start: operations['responseImports.start'].endpoint,
		getProgress: operations['responseImports.getProgress'].endpoint,
	},
	subscriptions: {
		list: operations['subscriptions.list'].endpoint,
		get: operations['subscriptions.get'].endpoint,
		delete: operations['subscriptions.delete'].endpoint,
	},
} as const;
export const endpointSchemas = {
	'surveys.list': {
		input: operations['surveys.list'].input,
		output: operations['surveys.list'].output,
	},
	'surveys.get': {
		input: operations['surveys.get'].input,
		output: operations['surveys.get'].output,
	},
	'surveys.update': {
		input: operations['surveys.update'].input,
		output: operations['surveys.update'].output,
	},
	'surveys.delete': {
		input: operations['surveys.delete'].input,
		output: operations['surveys.delete'].output,
	},
	'definitions.get': {
		input: operations['definitions.get'].input,
		output: operations['definitions.get'].output,
	},
	'surveys.create': {
		input: operations['surveys.create'].input,
		output: operations['surveys.create'].output,
	},
	'metadata.get': {
		input: operations['metadata.get'].input,
		output: operations['metadata.get'].output,
	},
	'metadata.update': {
		input: operations['metadata.update'].input,
		output: operations['metadata.update'].output,
	},
	'blocks.get': {
		input: operations['blocks.get'].input,
		output: operations['blocks.get'].output,
	},
	'blocks.create': {
		input: operations['blocks.create'].input,
		output: operations['blocks.create'].output,
	},
	'blocks.update': {
		input: operations['blocks.update'].input,
		output: operations['blocks.update'].output,
	},
	'blocks.delete': {
		input: operations['blocks.delete'].input,
		output: operations['blocks.delete'].output,
	},
	'questions.get': {
		input: operations['questions.get'].input,
		output: operations['questions.get'].output,
	},
	'questions.list': {
		input: operations['questions.list'].input,
		output: operations['questions.list'].output,
	},
	'questions.create': {
		input: operations['questions.create'].input,
		output: operations['questions.create'].output,
	},
	'questions.update': {
		input: operations['questions.update'].input,
		output: operations['questions.update'].output,
	},
	'questions.delete': {
		input: operations['questions.delete'].input,
		output: operations['questions.delete'].output,
	},
	'flows.get': {
		input: operations['flows.get'].input,
		output: operations['flows.get'].output,
	},
	'options.get': {
		input: operations['options.get'].input,
		output: operations['options.get'].output,
	},
	'versions.get': {
		input: operations['versions.get'].input,
		output: operations['versions.get'].output,
	},
	'versions.list': {
		input: operations['versions.list'].input,
		output: operations['versions.list'].output,
	},
	'versions.create': {
		input: operations['versions.create'].input,
		output: operations['versions.create'].output,
	},
	'quotas.get': {
		input: operations['quotas.get'].input,
		output: operations['quotas.get'].output,
	},
	'quotas.list': {
		input: operations['quotas.list'].input,
		output: operations['quotas.list'].output,
	},
	'quotas.delete': {
		input: operations['quotas.delete'].input,
		output: operations['quotas.delete'].output,
	},
	'quotaGroups.get': {
		input: operations['quotaGroups.get'].input,
		output: operations['quotaGroups.get'].output,
	},
	'quotaGroups.list': {
		input: operations['quotaGroups.list'].input,
		output: operations['quotaGroups.list'].output,
	},
	'quotaGroups.delete': {
		input: operations['quotaGroups.delete'].input,
		output: operations['quotaGroups.delete'].output,
	},
	'languages.get': {
		input: operations['languages.get'].input,
		output: operations['languages.get'].output,
	},
	'languages.update': {
		input: operations['languages.update'].input,
		output: operations['languages.update'].output,
	},
	'translations.get': {
		input: operations['translations.get'].input,
		output: operations['translations.get'].output,
	},
	'responses.get': {
		input: operations['responses.get'].input,
		output: operations['responses.get'].output,
	},
	'responses.delete': {
		input: operations['responses.delete'].input,
		output: operations['responses.delete'].output,
	},
	'responses.getSchema': {
		input: operations['responses.getSchema'].input,
		output: operations['responses.getSchema'].output,
	},
	'responseFiles.delete': {
		input: operations['responseFiles.delete'].input,
		output: operations['responseFiles.delete'].output,
	},
	'responseFiles.download': {
		input: operations['responseFiles.download'].input,
		output: operations['responseFiles.download'].output,
	},
	'responses.update': {
		input: operations['responses.update'].input,
		output: operations['responses.update'].output,
	},
	'responseExports.start': {
		input: operations['responseExports.start'].input,
		output: operations['responseExports.start'].output,
	},
	'responseExports.getProgress': {
		input: operations['responseExports.getProgress'].input,
		output: operations['responseExports.getProgress'].output,
	},
	'responseExports.download': {
		input: operations['responseExports.download'].input,
		output: operations['responseExports.download'].output,
	},
	'responseExports.listFilters': {
		input: operations['responseExports.listFilters'].input,
		output: operations['responseExports.listFilters'].output,
	},
	'responseImports.start': {
		input: operations['responseImports.start'].input,
		output: operations['responseImports.start'].output,
	},
	'responseImports.getProgress': {
		input: operations['responseImports.getProgress'].input,
		output: operations['responseImports.getProgress'].output,
	},
	'subscriptions.list': {
		input: operations['subscriptions.list'].input,
		output: operations['subscriptions.list'].output,
	},
	'subscriptions.get': {
		input: operations['subscriptions.get'].input,
		output: operations['subscriptions.get'].output,
	},
	'subscriptions.delete': {
		input: operations['subscriptions.delete'].input,
		output: operations['subscriptions.delete'].output,
	},
} satisfies RequiredPluginEndpointSchemas<typeof endpoints>;
export const meta = {
	'surveys.list': {
		riskLevel: 'read',
		description:
			'List surveys the API user can access. Use offset from the nextPage link to load the next page.',
	},
	'surveys.get': {
		riskLevel: 'read',
		description: 'Fetch a survey and its top-level metadata.',
	},
	'surveys.update': {
		riskLevel: 'destructive',
		description:
			'Change the survey name, activation, expiration, or owner. Activation or ownership changes affect other users.',
	},
	'surveys.delete': {
		riskLevel: 'destructive',
		description: 'Permanently delete a survey and its responses.',
	},
	'definitions.get': {
		riskLevel: 'read',
		description:
			'Get a survey definition, including questions and blocks. Request qsf to retrieve the QSF representation.',
	},
	'surveys.create': {
		riskLevel: 'write',
		description: 'Create a survey project and its initial question block.',
	},
	'metadata.get': {
		riskLevel: 'read',
		description:
			'Get the name, language, owner, status, and lifecycle dates of a survey.',
	},
	'metadata.update': {
		riskLevel: 'destructive',
		description:
			'Update survey metadata, including its name, status, and lifecycle dates. Status can activate a survey.',
	},
	'blocks.get': {
		riskLevel: 'read',
		description: 'Read the elements and options of one survey block.',
	},
	'blocks.create': {
		riskLevel: 'write',
		description: 'Create a survey block and set its questions and options.',
	},
	'blocks.update': {
		riskLevel: 'destructive',
		description: 'Update a survey block and set its questions and options.',
	},
	'blocks.delete': {
		riskLevel: 'destructive',
		description: 'Permanently delete a block from the survey definition.',
	},
	'questions.get': {
		riskLevel: 'read',
		description: 'Fetch a survey question by its QID.',
	},
	'questions.list': {
		riskLevel: 'read',
		description: 'List questions in a survey definition.',
	},
	'questions.create': {
		riskLevel: 'write',
		description: 'Create a survey question, including its text and choices.',
	},
	'questions.update': {
		riskLevel: 'destructive',
		description: 'Update a survey question, including its text and choices.',
	},
	'questions.delete': {
		riskLevel: 'destructive',
		description: 'Delete a question from a survey permanently.',
	},
	'flows.get': {
		riskLevel: 'read',
		description:
			'Read the survey flow that controls which blocks a respondent sees.',
	},
	'options.get': {
		riskLevel: 'read',
		description:
			'Read the survey presentation and response options. Credential fields are removed.',
	},
	'versions.get': {
		riskLevel: 'read',
		description: 'Fetch one version of the survey definition.',
	},
	'versions.list': {
		riskLevel: 'read',
		description: 'List stored versions of a survey definition.',
	},
	'versions.create': {
		riskLevel: 'destructive',
		description: 'Save a new version. Published can publish it immediately.',
	},
	'quotas.get': {
		riskLevel: 'read',
		description: 'Fetch a quota and its current count from a survey.',
	},
	'quotas.list': {
		riskLevel: 'read',
		description: 'Page through survey quotas using pageSize and skipToken.',
	},
	'quotas.delete': {
		riskLevel: 'destructive',
		description: 'Delete a quota and its recorded count.',
	},
	'quotaGroups.get': {
		riskLevel: 'read',
		description:
			'Fetch the thresholds and quota membership of one quota group.',
	},
	'quotaGroups.list': {
		riskLevel: 'read',
		description: 'List quota groups. Continue from nextPage with skipToken.',
	},
	'quotaGroups.delete': {
		riskLevel: 'destructive',
		description: 'Delete a survey quota group.',
	},
	'languages.get': {
		riskLevel: 'read',
		description: 'List the languages available in a survey.',
	},
	'languages.update': {
		riskLevel: 'destructive',
		description: 'Replace the set of enabled survey languages.',
	},
	'translations.get': {
		riskLevel: 'read',
		description: 'Retrieve the survey translations for a language.',
	},
	'responses.get': {
		riskLevel: 'read',
		description:
			'Retrieve one completed response with its values, labels, and displayed fields.',
	},
	'responses.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently delete a response. Set decrementQuotas to adjust its associated counts.',
	},
	'responses.getSchema': {
		riskLevel: 'read',
		description: 'Retrieve the custom JSON schema for a survey response.',
	},
	'responseFiles.delete': {
		riskLevel: 'destructive',
		description: 'Delete an attachment uploaded with a survey response.',
	},
	'responseFiles.download': {
		riskLevel: 'read',
		description: 'Download a file uploaded with a survey response.',
	},
	'responses.update': {
		riskLevel: 'destructive',
		description:
			'Update embedded data for an existing response, optionally setting a new recorded date.',
	},
	'responseExports.start': {
		riskLevel: 'write',
		description:
			'Start preparing a survey response export. Use the returned progressId to poll responseExports.getProgress.',
	},
	'responseExports.getProgress': {
		riskLevel: 'read',
		description:
			'Poll a survey response export. When status is complete, pass fileId to responseExports.download.',
	},
	'responseExports.download': {
		riskLevel: 'read',
		description: 'Download the file for a completed response export.',
	},
	'responseExports.listFilters': {
		riskLevel: 'read',
		description: 'List the survey response export filters.',
	},
	'responseImports.start': {
		riskLevel: 'destructive',
		description:
			'Import survey responses from a CSV file URL. An existing import can produce HTTP 429.',
	},
	'responseImports.getProgress': {
		riskLevel: 'read',
		description:
			'Get the current status and percentage of a survey response import.',
	},
	'subscriptions.list': {
		riskLevel: 'read',
		description: 'List existing Qualtrics event subscriptions using offset.',
	},
	'subscriptions.get': {
		riskLevel: 'read',
		description:
			'Read the topics and delivery settings for an event subscription.',
	},
	'subscriptions.delete': {
		riskLevel: 'destructive',
		description: 'Remove a Qualtrics event subscription.',
	},
} as const;
