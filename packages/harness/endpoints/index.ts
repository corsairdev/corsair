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
		const result = output.safeParse(
			await send(ctx.key, wire(parsed.data), riskLevel !== 'read'),
		);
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

// The API requires a YAML string. JSON is valid YAML and quotes all user
// values, so group membership never accepts a free-form configuration.
function environmentGroupBody({
	color,
	...group
}: z.output<typeof s.environmentGroupCreate>) {
	return {
		orgIdentifier: group.orgIdentifier,
		projectIdentifier: group.projectIdentifier,
		identifier: group.identifier,
		color,
		yaml: JSON.stringify({ environmentGroup: group }),
	};
}

export const operations = {
	'organizations.list': operation(
		'List organizations by identifier or search term',
		'read',
		s.organizations,
		s.organizationPage,
		(query) => ({ method: 'GET', path: 'ng/api/organizations', query }),
	),
	'organizations.get': operation(
		'Read an organization and its Harness management status',
		'read',
		s.organizationId,
		s.organizationResponse,
		({ identifier }) => ({
			method: 'GET',
			path: 'ng/api/organizations/' + encodeURIComponent(identifier),
		}),
	),
	'organizations.create': operation(
		'Create an organization in the connected account',
		'write',
		s.organizationCreate,
		s.organizationResponse,
		(organization) => ({
			method: 'POST',
			path: 'ng/api/organizations',
			body: { organization },
		}),
	),
	'organizations.update': operation(
		'Replace organization metadata',
		'write',
		s.organizationUpdate,
		s.organizationResponse,
		({ ifMatch, ...organization }) => ({
			method: 'PUT',
			path:
				'ng/api/organizations/' + encodeURIComponent(organization.identifier),
			body: { organization },
			ifMatch,
		}),
	),
	'organizations.delete': operation(
		'Delete an organization from the connected account',
		'destructive',
		s.organizationDelete,
		s.deleted,
		({ identifier, ifMatch }) => ({
			method: 'DELETE',
			path: 'ng/api/organizations/' + encodeURIComponent(identifier),
			ifMatch,
		}),
	),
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
	'projects.create': operation(
		'Create a project in an organization',
		'write',
		s.projectCreate,
		s.projectResponse,
		(project) => ({
			method: 'POST',
			path: 'ng/api/projects',
			query: { orgIdentifier: project.orgIdentifier },
			body: { project },
		}),
	),
	'projects.update': operation(
		'Replace project metadata and module selection',
		'write',
		s.projectUpdate,
		s.projectResponse,
		({ ifMatch, ...project }) => ({
			method: 'PUT',
			path: 'ng/api/projects/' + encodeURIComponent(project.identifier),
			query: { orgIdentifier: project.orgIdentifier },
			body: { project },
			ifMatch,
		}),
	),
	'projects.delete': operation(
		'Delete a project from an organization',
		'destructive',
		s.projectDelete,
		s.deleted,
		({ identifier, ifMatch, ...query }) => ({
			method: 'DELETE',
			path: 'ng/api/projects/' + encodeURIComponent(identifier),
			query,
			ifMatch,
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
	'services.create': operation(
		'Create a project service with inline metadata',
		'write',
		s.serviceCreate,
		s.serviceResponse,
		(body) => ({ method: 'POST', path: 'ng/api/servicesV2', body }),
	),
	'services.update': operation(
		'Replace inline project service metadata',
		'write',
		s.serviceUpdate,
		s.serviceResponse,
		({ ifMatch, ...body }) => ({
			method: 'PUT',
			path: 'ng/api/servicesV2',
			ifMatch,
			body,
		}),
	),
	'services.upsert': operation(
		'Create or replace inline project service metadata',
		'write',
		s.serviceUpdate,
		s.serviceResponse,
		({ ifMatch, ...body }) => ({
			method: 'PUT',
			path: 'ng/api/servicesV2/upsert',
			ifMatch,
			body,
		}),
	),
	'services.delete': operation(
		'Delete a project service without force',
		'destructive',
		s.serviceDelete,
		s.deleted,
		({ serviceIdentifier, ifMatch, ...query }) => ({
			method: 'DELETE',
			path: 'ng/api/servicesV2/' + encodeURIComponent(serviceIdentifier),
			query,
			ifMatch,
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
	'environments.create': operation(
		'Create a project environment with inline metadata',
		'write',
		s.environmentCreate,
		s.environmentResponse,
		(body) => ({ method: 'POST', path: 'ng/api/environmentsV2', body }),
	),
	'environments.update': operation(
		'Replace inline project environment metadata',
		'write',
		s.environmentUpdate,
		s.environmentResponse,
		({ ifMatch, ...body }) => ({
			method: 'PUT',
			path: 'ng/api/environmentsV2',
			ifMatch,
			body,
		}),
	),
	'environments.upsert': operation(
		'Create or replace inline project environment metadata',
		'write',
		s.environmentUpdate,
		s.environmentResponse,
		({ ifMatch, ...body }) => ({
			method: 'PUT',
			path: 'ng/api/environmentsV2/upsert',
			ifMatch,
			body,
		}),
	),
	'environments.delete': operation(
		'Delete a project environment without force',
		'destructive',
		s.environmentDelete,
		s.deleted,
		({ environmentIdentifier, ifMatch, ...query }) => ({
			method: 'DELETE',
			path:
				'ng/api/environmentsV2/' + encodeURIComponent(environmentIdentifier),
			query,
			ifMatch,
		}),
	),
	'environmentGroups.list': operation(
		'List environment groups and their environment identifiers',
		'read',
		s.environmentGroups,
		s.environmentGroupPage,
		(query) => ({
			method: 'POST',
			path: 'ng/api/environmentGroup/list',
			query,
			body: { filterType: 'EnvironmentGroup' },
		}),
	),
	'environmentGroups.get': operation(
		'Read environment group membership',
		'read',
		s.environmentGroupId,
		s.environmentGroupResponse,
		({ envGroupIdentifier, ...query }) => ({
			method: 'GET',
			path: 'ng/api/environmentGroup/' + encodeURIComponent(envGroupIdentifier),
			query,
		}),
	),
	'environmentGroups.create': operation(
		'Create an inline project environment group from environment identifiers',
		'write',
		s.environmentGroupCreate,
		s.environmentGroupResponse,
		(group) => ({
			method: 'POST',
			path: 'ng/api/environmentGroup',
			body: environmentGroupBody(group),
		}),
	),
	'environmentGroups.update': operation(
		'Replace an inline project environment group and its full membership',
		'write',
		s.environmentGroupUpdate,
		s.environmentGroupResponse,
		({ ifMatch, ...group }) => ({
			method: 'PUT',
			path: 'ng/api/environmentGroup/' + encodeURIComponent(group.identifier),
			body: environmentGroupBody(group),
			ifMatch,
		}),
	),
	'environmentGroups.delete': operation(
		'Delete a project environment group without force',
		'destructive',
		s.environmentGroupDelete,
		s.environmentGroupDeleted,
		({ envGroupIdentifier, ifMatch, ...query }) => ({
			method: 'DELETE',
			path: 'ng/api/environmentGroup/' + encodeURIComponent(envGroupIdentifier),
			query,
			ifMatch,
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
	'filters.create': operation(
		'Save a pipeline or execution filter with explicit visibility',
		'write',
		s.filterWrite,
		s.filterResponse,
		(body) => ({ method: 'POST', path: 'pipeline/api/filters', body }),
	),
	'filters.update': operation(
		'Replace the selectors and visibility of a saved filter',
		'write',
		s.filterWrite,
		s.filterResponse,
		(body) => ({ method: 'PUT', path: 'pipeline/api/filters', body }),
	),
	'filters.delete': operation(
		'Delete a saved pipeline or execution filter',
		'destructive',
		s.filterId,
		s.deleted,
		({ identifier, ...query }) => ({
			method: 'DELETE',
			path: 'pipeline/api/filters/' + encodeURIComponent(identifier),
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
	organizations: {
		list: operations['organizations.list'].endpoint,
		get: operations['organizations.get'].endpoint,
		create: operations['organizations.create'].endpoint,
		update: operations['organizations.update'].endpoint,
		delete: operations['organizations.delete'].endpoint,
	},
	projects: {
		list: operations['projects.list'].endpoint,
		byOrganization: operations['projects.byOrganization'].endpoint,
		get: operations['projects.get'].endpoint,
		create: operations['projects.create'].endpoint,
		update: operations['projects.update'].endpoint,
		delete: operations['projects.delete'].endpoint,
	},
	services: {
		list: operations['services.list'].endpoint,
		get: operations['services.get'].endpoint,
		create: operations['services.create'].endpoint,
		update: operations['services.update'].endpoint,
		upsert: operations['services.upsert'].endpoint,
		delete: operations['services.delete'].endpoint,
	},
	pipelines: {
		list: operations['pipelines.list'].endpoint,
		getSummary: operations['pipelines.getSummary'].endpoint,
		getDefinition: operations['pipelines.getDefinition'].endpoint,
	},
	environments: {
		list: operations['environments.list'].endpoint,
		get: operations['environments.get'].endpoint,
		create: operations['environments.create'].endpoint,
		update: operations['environments.update'].endpoint,
		upsert: operations['environments.upsert'].endpoint,
		delete: operations['environments.delete'].endpoint,
	},
	environmentGroups: {
		list: operations['environmentGroups.list'].endpoint,
		get: operations['environmentGroups.get'].endpoint,
		create: operations['environmentGroups.create'].endpoint,
		update: operations['environmentGroups.update'].endpoint,
		delete: operations['environmentGroups.delete'].endpoint,
	},
	filters: {
		list: operations['filters.list'].endpoint,
		get: operations['filters.get'].endpoint,
		create: operations['filters.create'].endpoint,
		update: operations['filters.update'].endpoint,
		delete: operations['filters.delete'].endpoint,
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
type Operation = typeof operations;
type Field = keyof Operation[keyof Operation];

// Object.entries erases the link between a route and its own schemas. Each
// projection below copies the named fields from that same route, so the
// result can retain the per-route types without widening them to a union.
function project<K extends Field, L extends Field>(first: K, second: L) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [
			name,
			{ [first]: op[first], [second]: op[second] },
		]),
	) as { [Id in keyof Operation]: Pick<Operation[Id], K | L> };
}
function schemas<K extends 'input' | 'output'>(field: K) {
	// Only the selected field is extracted. Object.fromEntries loses its key-specific type.
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as { [Id in keyof Operation]: Operation[Id][K] };
}

export const harnessEndpointSchemas = project('input', 'output');
export const harnessEndpointMeta = project('riskLevel', 'description');
export const harnessEndpointInputSchemas = schemas('input');
export const harnessEndpointOutputSchemas = schemas('output');
