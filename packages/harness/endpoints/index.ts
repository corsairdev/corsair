import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { HarnessContext } from '../index';
import * as s from './schemas';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		HarnessContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success)
			throw new Error(
				'Invalid Harness input (' + parsed.error.issues[0]?.code + ')',
			);
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		if (!result.success)
			throw new Error(
				'Unexpected Harness response. ' +
					(riskLevel === 'read'
						? 'Check the API version.'
						: 'Check the account before resubmitting.'),
			);
		return result.data;
	};
	return { endpoint, description, riskLevel, input, output };
}

export const operations = {
	'projects.list': operation(
		'List accessible projects by organization or search term',
		'read',
		s.projects,
		s.projectPage,
		(query) => ({ method: 'GET', path: 'ng/api/projects', query }),
	),
	'projects.byOrganization': operation(
		'List projects across selected organizations',
		'read',
		s.byOrganization,
		s.projectPage,
		(query) => ({ method: 'GET', path: 'ng/api/projects/list', query }),
	),
	'projects.get': operation(
		'Read project metadata',
		'read',
		s.projectId,
		s.projectResponse,
		({ identifier, ...query }) => ({
			method: 'GET',
			path: 'ng/api/projects/' + encodeURIComponent(identifier),
			query,
		}),
	),
	'services.list': operation(
		'List services at account, organization or project scope',
		'read',
		s.services,
		s.servicePage,
		(query) => ({ method: 'GET', path: 'ng/api/servicesV2', query }),
	),
	'services.get': operation(
		'Read service identity and modification dates',
		'read',
		s.serviceId,
		s.serviceResponse,
		({ serviceIdentifier, ...query }) => ({
			method: 'GET',
			path: 'ng/api/servicesV2/' + encodeURIComponent(serviceIdentifier),
			query,
		}),
	),
	'pipelines.list': operation(
		'Find pipeline summaries in a project',
		'read',
		s.pipelines,
		s.pipelinePage,
		({ pipelineIdentifiers, ...query }) => ({
			method: 'POST',
			path: 'pipeline/api/pipelines/list',
			query,
			body: { filterType: 'PipelineSetup', pipelineIdentifiers },
		}),
	),
	'pipelines.getSummary': operation(
		'Read a pipeline summary and stage names',
		'read',
		s.pipelineId,
		s.pipelineResponse,
		({ pipelineIdentifier, ...query }) => ({
			method: 'GET',
			path:
				'pipeline/api/pipelines/summary/' +
				encodeURIComponent(pipelineIdentifier),
			query,
		}),
	),
	'environments.list': operation(
		'Find environment names and classifications',
		'read',
		s.environments,
		s.environmentPage,
		(query) => ({ method: 'GET', path: 'ng/api/environmentsV2', query }),
	),
	'environments.get': operation(
		'Read an environment without its configuration',
		'read',
		s.environmentId,
		s.environmentResponse,
		({ environmentIdentifier, ...query }) => ({
			method: 'GET',
			path:
				'ng/api/environmentsV2/' +
				encodeURIComponent(environmentIdentifier) +
				'',
			query,
		}),
	),
	'pipelines.getDefinition': operation(
		'Read definition modules, storage and execution mode',
		'read',
		s.definitionId,
		s.definition,
		({ pipelineIdentifier, ...query }) => ({
			method: 'GET',
			path:
				'pipeline/api/pipelines/' + encodeURIComponent(pipelineIdentifier) + '',
			query,
		}),
	),
	'filters.list': operation(
		'List saved pipeline or execution selectors',
		'read',
		s.filters,
		s.filterPage,
		(query) => ({ method: 'GET', path: 'pipeline/api/filters', query }),
	),
	'filters.get': operation(
		'Inspect selected statuses and identifiers in a saved filter',
		'read',
		s.filterId,
		s.filterResponse,
		({ identifier, ...query }) => ({
			method: 'GET',
			path: 'pipeline/api/filters/' + encodeURIComponent(identifier) + '',
			query,
		}),
	),
	'inputSets.list': operation(
		'Page through input sets for a pipeline',
		'read',
		s.inputs,
		s.inputPage,
		(query) => ({ method: 'GET', path: 'pipeline/api/inputSets', query }),
	),
	'inputSets.listByPipelines': operation(
		'Find regular input sets for multiple pipelines',
		'read',
		s.inputBatch,
		s.inputPage,
		({ pipelineIdentifiers, ...query }) => ({
			method: 'POST',
			path: 'pipeline/api/inputSets/get/batch-input-sets-metadata',
			query,
			body: { pipelineIdentifiers },
		}),
	),
	'inputSets.get': operation(
		'Read input set metadata without runtime values',
		'read',
		s.inputId,
		s.inputResponse,
		({ inputSetIdentifier, ...query }) => ({
			method: 'GET',
			path:
				'pipeline/api/inputSets/' + encodeURIComponent(inputSetIdentifier) + '',
			query,
		}),
	),
	'inputSets.getOverlay': operation(
		'List input set references for an overlay',
		'read',
		s.inputId,
		s.inputResponse,
		({ inputSetIdentifier, ...query }) => ({
			method: 'GET',
			path:
				'pipeline/api/inputSets/overlay/' +
				encodeURIComponent(inputSetIdentifier) +
				'',
			query,
		}),
	),
	'executions.list': operation(
		'Search execution history by status, time and input set',
		'read',
		s.historyList,
		s.executionPage,
		({
			status,
			timeRange,
			inputSetIdentifiers,
			planExecutionIds,
			...query
		}) => ({
			method: 'POST',
			path: 'pipeline/api/pipelines/execution/summary',
			query,
			body: {
				filterType: 'PipelineExecution',
				status,
				timeRange,
				inputSetIdentifiers,
				planExecutionIds,
			},
		}),
	),
	'executions.listIds': operation(
		'Find build numbers, execution IDs and statuses',
		'read',
		s.executionIds,
		s.executionPage,
		({ status, timeRange, ...query }) => ({
			method: 'POST',
			path: 'pipeline/api/pipelines/execution/executionSummary',
			query,
			body: { filterType: 'PipelineExecution', status, timeRange },
		}),
	),
	'executions.outline': operation(
		'Read execution outlines with cursor pagination',
		'read',
		s.outline,
		s.outlinePage,
		({
			pipelineIdentifier,
			timeRange,
			status,
			planExecutionIds,
			...query
		}) => ({
			method: 'POST',
			path: 'pipeline/api/pipelines/execution/summary/outline',
			query,
			body: { pipelineIdentifier, timeRange, status, planExecutionIds },
		}),
	),
	'executions.get': operation(
		'Get timing, stage counts and status of a pipeline execution',
		'read',
		s.executionGet,
		s.executionDetails,
		({ planExecutionId, ...query }) => ({
			method: 'GET',
			path:
				'pipeline/api/pipelines/execution/v2/' +
				encodeURIComponent(planExecutionId) +
				'',
			query,
		}),
	),
	'executions.retryInfo': operation(
		'Check retry eligibility without retrying',
		'read',
		s.executionId,
		s.retryInfo,
		({ planExecutionId, ...query }) => ({
			method: 'GET',
			path:
				'pipeline/api/pipelines/execution/retryInfo/' +
				encodeURIComponent(planExecutionId) +
				'',
			query,
		}),
	),
	'executions.retryHistory': operation(
		'Read past attempts and build numbers',
		'read',
		s.retries,
		s.retryHistory,
		({ planExecutionId, ...query }) => ({
			method: 'GET',
			path:
				'pipeline/api/pipeline/execute/retryHistory/' +
				encodeURIComponent(planExecutionId) +
				'',
			query,
		}),
	),
	'tests.listCases': operation(
		'Read test status, duration, flakiness and quarantine flags',
		'read',
		s.tests,
		s.testPage,
		(query) => ({ method: 'GET', path: 'ti-service/api/v1/test-cases', query }),
	),
};
export const harnessEndpoints = {
	projects: {
		list: operations['projects.list'].endpoint,
		byOrganization: operations['projects.byOrganization'].endpoint,
		get: operations['projects.get'].endpoint,
	},
	services: {
		list: operations['services.list'].endpoint,
		get: operations['services.get'].endpoint,
	},
	pipelines: {
		list: operations['pipelines.list'].endpoint,
		getSummary: operations['pipelines.getSummary'].endpoint,
		getDefinition: operations['pipelines.getDefinition'].endpoint,
	},
	environments: {
		list: operations['environments.list'].endpoint,
		get: operations['environments.get'].endpoint,
	},
	filters: {
		list: operations['filters.list'].endpoint,
		get: operations['filters.get'].endpoint,
	},
	inputSets: {
		list: operations['inputSets.list'].endpoint,
		listByPipelines: operations['inputSets.listByPipelines'].endpoint,
		get: operations['inputSets.get'].endpoint,
		getOverlay: operations['inputSets.getOverlay'].endpoint,
	},
	executions: {
		list: operations['executions.list'].endpoint,
		listIds: operations['executions.listIds'].endpoint,
		outline: operations['executions.outline'].endpoint,
		get: operations['executions.get'].endpoint,
		retryInfo: operations['executions.retryInfo'].endpoint,
		retryHistory: operations['executions.retryHistory'].endpoint,
	},
	tests: { listCases: operations['tests.listCases'].endpoint },
};
type OperationId = keyof typeof operations;
function selectOperations<T>(
	select: (entry: (typeof operations)[OperationId]) => T,
): Record<OperationId, T> {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, select(op)]),
	) as Record<OperationId, T>;
}
export const harnessEndpointSchemas = selectOperations(({ input, output }) => ({
	input,
	output,
}));
export const harnessEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const harnessEndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const harnessEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
