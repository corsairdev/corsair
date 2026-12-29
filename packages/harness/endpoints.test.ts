// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { AuthMissingError, createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { operations } from './endpoints';
import { harness, harnessEndpointSchemas } from './index';

const key = 'fixture-key';
const plugin = harness({
	key,
	accountId: 'account-A',
	permissions: { mode: 'open' },
});
const {
	harness: { api },
} = createCorsair({ plugins: [plugin] });
const base = 'https://app.harness.io/gateway/';
const wire = () =>
	jest.spyOn(globalThis, 'fetch').mockImplementation(async () => {
		throw new Error('Unexpected request');
	});
afterEach(() => jest.restoreAllMocks());
type Case = {
	id: keyof typeof operations;
	call: () => Promise<unknown>;
	path: string;
	method: string;
	response: unknown;
	expected?: unknown;
	risk: 'read' | 'write' | 'destructive';
	ifMatch?: string;
	body?: object;
};
const account = '?accountIdentifier=account-A';
const orgQuery = account + '&orgIdentifier=default';
const projectQuery = orgQuery + '&projectIdentifier=sdk';
const scope = { orgIdentifier: 'default', projectIdentifier: 'sdk' };
const success = (data: unknown) => ({ status: 'SUCCESS', data });
const organization = { identifier: 'engineering', name: 'Engineering' };
const organizationDetails = {
	organization,
	harnessManaged: false,
	createdAt: '1700000000000',
};
const project = {
	orgIdentifier: 'default',
	identifier: 'sdk',
	name: 'SDK',
	modules: ['CI' as const],
	color: '#0066FF',
};
const projectResult = success({ project, isFavorite: false });
// Identity fields from Harness's ServiceRequest sample, without deployment YAML.
const service = {
	orgIdentifier: 'default',
	projectIdentifier: 's',
	name: 'serviceName',
	identifier: 'serviceId',
};
const serviceResult = success({ service });
const environment = {
	...scope,
	identifier: 'staging',
	name: 'Staging',
	type: 'PreProduction' as const,
};
const environmentResult = success({ environment });
// Harness EnvironmentGroupRequest example, rendered as JSON-compatible YAML.
const group = {
	name: 'environmentGroup',
	identifier: 'environmentGroupId',
	description: '',
	tags: {},
	orgIdentifier: 'default',
	projectIdentifier: 'projectIdentifier',
	envIdentifiers: ['EnvironmentId1', 'EnvironmentId2'],
};
const groupBody = {
	orgIdentifier: group.orgIdentifier,
	projectIdentifier: group.projectIdentifier,
	identifier: group.identifier,
	yaml: JSON.stringify({
		environmentGroup: {
			orgIdentifier: group.orgIdentifier,
			projectIdentifier: group.projectIdentifier,
			identifier: group.identifier,
			name: group.name,
			description: '',
			tags: {},
			envIdentifiers: group.envIdentifiers,
		},
	}),
};
const groupSelector = {
	orgIdentifier: group.orgIdentifier,
	projectIdentifier: group.projectIdentifier,
	envGroupIdentifier: group.identifier,
};
const groupQuery = orgQuery + '&projectIdentifier=projectIdentifier';
const groupDetails = {
	envGroup: {
		...group,
		yaml: 'private',
		gitDetails: { private: true },
		envResponse: [],
	},
};
const groupSummary = {
	envGroup: {
		orgIdentifier: group.orgIdentifier,
		projectIdentifier: group.projectIdentifier,
		identifier: group.identifier,
		name: group.name,
		envIdentifiers: group.envIdentifiers,
	},
};
const savedFilter = {
	...scope,
	identifier: 'ci',
	name: 'CI builds',
	filterVisibility: 'OnlyCreator' as const,
	filterProperties: {
		filterType: 'PipelineSetup' as const,
		pipelineIdentifiers: ['unit_tests'],
	},
};
const executionFilter = {
	...scope,
	identifier: 'failed',
	name: 'Failed CI builds',
	filterVisibility: 'EveryOne' as const,
	filterProperties: {
		filterType: 'PipelineExecution' as const,
		pipelineIdentifiers: ['unit_tests'],
		inputSetIdentifiers: ['fast'],
		status: ['Failed' as const],
	},
};

// Includes published response examples from the provider reference.
const cases: Case[] = [
	{
		id: 'projects.list',
		call: () =>
			api.projects.list({
				orgIdentifier: 'default',
				searchTerm: 'SDK & docs',
				pageIndex: 0,
				pageSize: 5,
			}),
		response: {
			status: 'SUCCESS',
			data: {
				pageIndex: 0,
				totalItems: 1,
				pageToken: null,
				content: [
					{
						project: {
							orgIdentifier: 'default',
							identifier: 'sdk',
							name: 'SDK',
							tags: { internal: 'private' },
						},
						createdAt: 1700000000000,
						isFavorite: false,
					},
				],
			},
			metaData: { other: 'private' },
		},
		path: 'ng/api/projects?accountIdentifier=account-A&orgIdentifier=default&searchTerm=SDK+%26+docs&pageIndex=0&pageSize=5',
		method: 'GET',
		risk: 'read',
		expected: {
			status: 'SUCCESS',
			data: {
				pageIndex: 0,
				totalItems: 1,
				pageToken: null,
				content: [
					{
						project: {
							orgIdentifier: 'default',
							identifier: 'sdk',
							name: 'SDK',
						},
						createdAt: 1700000000000,
						isFavorite: false,
					},
				],
			},
		},
	},
	{
		id: 'projects.byOrganization',
		call: () =>
			api.projects.byOrganization({
				orgIdentifiers: ['default', 'apps'],
				pageToken: 'A+/=',
			}),
		response: {
			status: 'SUCCESS',
			data: {
				pageIndex: 0,
				totalItems: 1,
				pageToken: null,
				content: [
					{
						project: {
							orgIdentifier: 'default',
							identifier: 'sdk',
							name: 'SDK',
							tags: { internal: 'private' },
						},
						createdAt: 1700000000000,
						isFavorite: false,
					},
				],
			},
			metaData: { other: 'private' },
		},
		path: 'ng/api/projects/list?accountIdentifier=account-A&orgIdentifiers=default&orgIdentifiers=apps&pageToken=A%2B%2F%3D',
		method: 'GET',
		risk: 'read',
		expected: {
			status: 'SUCCESS',
			data: {
				pageIndex: 0,
				totalItems: 1,
				pageToken: null,
				content: [
					{
						project: {
							orgIdentifier: 'default',
							identifier: 'sdk',
							name: 'SDK',
						},
						createdAt: 1700000000000,
						isFavorite: false,
					},
				],
			},
		},
	},
	{
		id: 'projects.get',
		call: () =>
			api.projects.get({ orgIdentifier: 'default', identifier: 'sdk' }),
		response: {
			status: 'SUCCESS',
			data: {
				project: {
					orgIdentifier: 'default',
					identifier: 'sdk',
					name: 'SDK',
					tags: { internal: 'private' },
				},
				createdAt: 1700000000000,
				isFavorite: false,
			},
			metaData: { other: 'private' },
		},
		path: 'ng/api/projects/sdk?accountIdentifier=account-A&orgIdentifier=default',
		method: 'GET',
		risk: 'read',
		expected: {
			status: 'SUCCESS',
			data: {
				project: { orgIdentifier: 'default', identifier: 'sdk', name: 'SDK' },
				createdAt: 1700000000000,
				isFavorite: false,
			},
		},
	},
	{
		id: 'services.list',
		call: () =>
			api.services.list({
				orgIdentifier: 'default',
				projectIdentifier: 'sdk',
				page: 0,
				size: 10,
				serviceIdentifiers: ['api', 'docs'],
			}),
		response: {
			status: 'SUCCESS',
			data: {
				pageIndex: 0,
				totalItems: 1,
				pageToken: null,
				content: [
					{
						service: {
							orgIdentifier: 'default',
							projectIdentifier: 'sdk',
							identifier: 'api',
							name: 'API',
							type: 'Kubernetes',
							yaml: 'private',
						},
						lastModifiedAt: '1700000000000',
					},
				],
			},
			metaData: { other: 'private' },
		},
		path: 'ng/api/servicesV2?accountIdentifier=account-A&orgIdentifier=default&projectIdentifier=sdk&page=0&size=10&serviceIdentifiers=api&serviceIdentifiers=docs',
		method: 'GET',
		risk: 'read',
		expected: {
			status: 'SUCCESS',
			data: {
				pageIndex: 0,
				totalItems: 1,
				pageToken: null,
				content: [
					{
						service: {
							orgIdentifier: 'default',
							projectIdentifier: 'sdk',
							identifier: 'api',
							name: 'API',
							type: 'Kubernetes',
						},
						lastModifiedAt: '1700000000000',
					},
				],
			},
		},
	},
	{
		id: 'services.get',
		call: () =>
			api.services.get({
				orgIdentifier: 'default',
				projectIdentifier: 'sdk',
				serviceIdentifier: 'api',
			}),
		response: {
			status: 'SUCCESS',
			data: {
				service: {
					orgIdentifier: 'default',
					projectIdentifier: 'sdk',
					identifier: 'api',
					name: 'API',
					type: 'Kubernetes',
					yaml: 'private',
				},
				lastModifiedAt: '1700000000000',
			},
			metaData: { other: 'private' },
		},
		path: 'ng/api/servicesV2/api?accountIdentifier=account-A&orgIdentifier=default&projectIdentifier=sdk',
		method: 'GET',
		risk: 'read',
		expected: {
			status: 'SUCCESS',
			data: {
				service: {
					orgIdentifier: 'default',
					projectIdentifier: 'sdk',
					identifier: 'api',
					name: 'API',
					type: 'Kubernetes',
				},
				lastModifiedAt: '1700000000000',
			},
		},
	},
	{
		id: 'pipelines.list',
		call: () =>
			api.pipelines.list({
				orgIdentifier: 'default',
				projectIdentifier: 'sdk',
				page: 0,
				size: 20,
				branch: 'release/v2',
				pipelineIdentifiers: ['unit_tests'],
			}),
		response: {
			status: 'SUCCESS',
			data: {
				number: 0,
				last: true,
				totalElements: 1,
				content: [
					{
						identifier: 'unit_tests',
						name: 'Unit tests',
						numOfStages: 2,
						stageNames: ['Build', 'Test'],
						isDraft: false,
						executionSummaryInfo: { private: true },
						connectorRef: 'private',
					},
				],
			},
			metaData: { other: 'private' },
		},
		path: 'pipeline/api/pipelines/list?accountIdentifier=account-A&orgIdentifier=default&projectIdentifier=sdk&page=0&size=20&branch=release%2Fv2',
		method: 'POST',
		risk: 'read',
		body: { filterType: 'PipelineSetup', pipelineIdentifiers: ['unit_tests'] },
		expected: {
			status: 'SUCCESS',
			data: {
				number: 0,
				last: true,
				totalElements: 1,
				content: [
					{
						identifier: 'unit_tests',
						name: 'Unit tests',
						numOfStages: 2,
						stageNames: ['Build', 'Test'],
						isDraft: false,
					},
				],
			},
		},
	},
	{
		id: 'pipelines.getSummary',
		call: () =>
			api.pipelines.getSummary({
				orgIdentifier: 'default',
				projectIdentifier: 'sdk',
				pipelineIdentifier: 'unit_tests',
				branch: 'main',
			}),
		response: {
			status: 'SUCCESS',
			data: {
				identifier: 'unit_tests',
				name: 'Unit tests',
				numOfStages: 2,
				stageNames: ['Build', 'Test'],
				isDraft: false,
				executionSummaryInfo: { private: true },
				connectorRef: 'private',
			},
			metaData: { other: 'private' },
		},
		path: 'pipeline/api/pipelines/summary/unit_tests?accountIdentifier=account-A&orgIdentifier=default&projectIdentifier=sdk&branch=main',
		method: 'GET',
		risk: 'read',
		expected: {
			status: 'SUCCESS',
			data: {
				identifier: 'unit_tests',
				name: 'Unit tests',
				numOfStages: 2,
				stageNames: ['Build', 'Test'],
				isDraft: false,
			},
		},
	},
	{
		id: 'environments.list',
		call: () =>
			api.environments.list({
				orgIdentifier: 'default',
				projectIdentifier: 'sdk',
				page: 0,
				size: 10,
				envIdentifiers: ['staging'],
			}),
		response: {
			status: 'SUCCESS',
			data: {
				content: [
					{
						environment: {
							orgIdentifier: 'default',
							projectIdentifier: 'sdk',
							identifier: 'staging',
							name: 'Staging',
							type: 'PreProduction',
						},
					},
				],
				totalItems: 1,
				pageIndex: 0,
			},
		},
		path: 'ng/api/environmentsV2?accountIdentifier=account-A&orgIdentifier=default&projectIdentifier=sdk&page=0&size=10&envIdentifiers=staging',
		method: 'GET',
		risk: 'read',
		expected: {
			status: 'SUCCESS',
			data: {
				content: [
					{
						environment: {
							orgIdentifier: 'default',
							projectIdentifier: 'sdk',
							identifier: 'staging',
							name: 'Staging',
							type: 'PreProduction',
						},
					},
				],
				totalItems: 1,
				pageIndex: 0,
			},
		},
	},
	{
		id: 'environments.get',
		call: () =>
			api.environments.get({
				orgIdentifier: 'default',
				projectIdentifier: 'sdk',
				environmentIdentifier: 'staging',
			}),
		response: {
			status: 'SUCCESS',
			data: {
				environment: {
					orgIdentifier: 'default',
					projectIdentifier: 'sdk',
					identifier: 'staging',
					name: 'Staging',
					type: 'PreProduction',
					yaml: 'private',
				},
			},
		},
		path: 'ng/api/environmentsV2/staging?accountIdentifier=account-A&orgIdentifier=default&projectIdentifier=sdk',
		method: 'GET',
		risk: 'read',
		expected: {
			status: 'SUCCESS',
			data: {
				environment: {
					orgIdentifier: 'default',
					projectIdentifier: 'sdk',
					identifier: 'staging',
					name: 'Staging',
					type: 'PreProduction',
				},
			},
		},
	},
	{
		id: 'pipelines.getDefinition',
		call: () =>
			api.pipelines.getDefinition({
				orgIdentifier: 'default',
				projectIdentifier: 'sdk',
				pipelineIdentifier: 'unit_tests',
				branch: 'main',
			}),
		response: {
			status: 'SUCCESS',
			data: {
				modules: ['CI'],
				storeType: 'REMOTE',
				allowDynamicExecutions: false,
				yamlPipeline: 'private',
				resolvedTemplatesPipelineYaml: 'private',
				connectorRef: 'private',
			},
		},
		path: 'pipeline/api/pipelines/unit_tests?accountIdentifier=account-A&orgIdentifier=default&projectIdentifier=sdk&branch=main',
		method: 'GET',
		risk: 'read',
		expected: {
			status: 'SUCCESS',
			data: {
				modules: ['CI'],
				storeType: 'REMOTE',
				allowDynamicExecutions: false,
			},
		},
	},
	{
		id: 'filters.list',
		call: () =>
			api.filters.list({
				orgIdentifier: 'default',
				projectIdentifier: 'sdk',
				type: 'PipelineExecution',
				pageIndex: 0,
			}),
		response: {
			status: 'SUCCESS',
			data: {
				content: [
					{
						identifier: 'ci',
						name: 'CI builds',
						filterProperties: {
							filterType: 'PipelineExecution',
							status: ['Success'],
						},
					},
				],
				totalItems: 1,
				pageIndex: 0,
			},
		},
		path: 'pipeline/api/filters?accountIdentifier=account-A&orgIdentifier=default&projectIdentifier=sdk&pageIndex=0&type=PipelineExecution',
		method: 'GET',
		risk: 'read',
		expected: {
			status: 'SUCCESS',
			data: {
				content: [
					{
						identifier: 'ci',
						name: 'CI builds',
						filterProperties: {
							filterType: 'PipelineExecution',
							status: ['Success'],
						},
					},
				],
				totalItems: 1,
				pageIndex: 0,
			},
		},
	},
	{
		id: 'filters.get',
		call: () =>
			api.filters.get({
				orgIdentifier: 'default',
				projectIdentifier: 'sdk',
				identifier: 'ci',
				type: 'PipelineExecution',
			}),
		response: {
			status: 'SUCCESS',
			data: {
				identifier: 'ci',
				name: 'CI builds',
				filterProperties: {
					filterType: 'PipelineExecution',
					status: ['Success'],
					moduleProperties: { private: true },
				},
			},
		},
		path: 'pipeline/api/filters/ci?accountIdentifier=account-A&orgIdentifier=default&projectIdentifier=sdk&type=PipelineExecution',
		method: 'GET',
		risk: 'read',
		expected: {
			status: 'SUCCESS',
			data: {
				identifier: 'ci',
				name: 'CI builds',
				filterProperties: {
					filterType: 'PipelineExecution',
					status: ['Success'],
				},
			},
		},
	},
	{
		id: 'inputSets.list',
		call: () =>
			api.inputSets.list({
				orgIdentifier: 'default',
				projectIdentifier: 'sdk',
				pipelineIdentifier: 'unit_tests',
				pageSize: 10,
				inputSetType: 'INPUT_SET',
			}),
		response: {
			status: 'SUCCESS',
			data: {
				content: [
					{
						identifier: 'fast',
						name: 'Fast',
						pipelineIdentifier: 'unit_tests',
						inputSetType: 'INPUT_SET',
					},
				],
				totalItems: 1,
				pageIndex: 0,
			},
		},
		path: 'pipeline/api/inputSets?accountIdentifier=account-A&orgIdentifier=default&projectIdentifier=sdk&pipelineIdentifier=unit_tests&pageSize=10&inputSetType=INPUT_SET',
		method: 'GET',
		risk: 'read',
		expected: {
			status: 'SUCCESS',
			data: {
				content: [
					{
						identifier: 'fast',
						name: 'Fast',
						pipelineIdentifier: 'unit_tests',
						inputSetType: 'INPUT_SET',
					},
				],
				totalItems: 1,
				pageIndex: 0,
			},
		},
	},
	{
		id: 'inputSets.listByPipelines',
		call: () =>
			api.inputSets.listByPipelines({
				orgIdentifier: 'default',
				projectIdentifier: 'sdk',
				pageIndex: 1,
				pipelineIdentifiers: ['unit_tests', 'lint'],
			}),
		response: {
			status: 'SUCCESS',
			data: {
				content: [
					{
						identifier: 'fast',
						name: 'Fast',
						pipelineIdentifier: 'unit_tests',
						inputSetType: 'INPUT_SET',
					},
				],
				totalItems: 1,
				pageIndex: 0,
			},
		},
		path: 'pipeline/api/inputSets/get/batch-input-sets-metadata?accountIdentifier=account-A&orgIdentifier=default&projectIdentifier=sdk&pageIndex=1',
		method: 'POST',
		risk: 'read',
		body: { pipelineIdentifiers: ['unit_tests', 'lint'] },
		expected: {
			status: 'SUCCESS',
			data: {
				content: [
					{
						identifier: 'fast',
						name: 'Fast',
						pipelineIdentifier: 'unit_tests',
						inputSetType: 'INPUT_SET',
					},
				],
				totalItems: 1,
				pageIndex: 0,
			},
		},
	},
	{
		id: 'inputSets.get',
		call: () =>
			api.inputSets.get({
				orgIdentifier: 'default',
				projectIdentifier: 'sdk',
				pipelineIdentifier: 'unit_tests',
				inputSetIdentifier: 'fast',
			}),
		response: {
			status: 'SUCCESS',
			data: {
				identifier: 'fast',
				name: 'Fast',
				pipelineIdentifier: 'unit_tests',
				inputSetType: 'INPUT_SET',
				inputSetYaml: 'private',
				tags: { private: true },
			},
		},
		path: 'pipeline/api/inputSets/fast?accountIdentifier=account-A&orgIdentifier=default&projectIdentifier=sdk&pipelineIdentifier=unit_tests',
		method: 'GET',
		risk: 'read',
		expected: {
			status: 'SUCCESS',
			data: {
				identifier: 'fast',
				name: 'Fast',
				pipelineIdentifier: 'unit_tests',
				inputSetType: 'INPUT_SET',
			},
		},
	},
	{
		id: 'inputSets.getOverlay',
		call: () =>
			api.inputSets.getOverlay({
				orgIdentifier: 'default',
				projectIdentifier: 'sdk',
				pipelineIdentifier: 'unit_tests',
				inputSetIdentifier: 'suite',
			}),
		response: {
			status: 'SUCCESS',
			data: {
				identifier: 'suite',
				name: 'Full suite',
				pipelineIdentifier: 'unit_tests',
				inputSetReferences: ['fast'],
				overlayInputSetYaml: 'private',
			},
		},
		path: 'pipeline/api/inputSets/overlay/suite?accountIdentifier=account-A&orgIdentifier=default&projectIdentifier=sdk&pipelineIdentifier=unit_tests',
		method: 'GET',
		risk: 'read',
		expected: {
			status: 'SUCCESS',
			data: {
				identifier: 'suite',
				name: 'Full suite',
				pipelineIdentifier: 'unit_tests',
				inputSetReferences: ['fast'],
			},
		},
	},
	{
		id: 'executions.list',
		call: () =>
			api.executions.list({
				orgIdentifier: 'default',
				projectIdentifier: 'sdk',
				pipelineIdentifier: 'unit_tests',
				page: 0,
				size: 10,
				status: ['Success'],
				timeRange: { timeRangeFilterType: 'LAST_7_DAYS' },
			}),
		response: {
			status: 'SUCCESS',
			data: {
				content: [
					{
						orgIdentifier: 'default',
						projectIdentifier: 'sdk',
						pipelineIdentifier: 'unit_tests',
						planExecutionId: 'build-2',
						status: 'Success',
						runSequence: 2,
						modules: ['CI'],
						startTs: 1700010111000,
						endTs: 1700010119000,
						totalStagesCount: 2,
						successfulStagesCount: 2,
						moduleInfo: { private: true },
						failureInfo: { message: 'private' },
						executionTriggerInfo: { private: true },
						runtimeInputYaml: 'private',
						notes: ['private'],
					},
				],
				number: 0,
				totalElements: 1,
			},
		},
		path: 'pipeline/api/pipelines/execution/summary?accountIdentifier=account-A&orgIdentifier=default&projectIdentifier=sdk&page=0&size=10&pipelineIdentifier=unit_tests',
		method: 'POST',
		risk: 'read',
		body: {
			filterType: 'PipelineExecution',
			status: ['Success'],
			timeRange: { timeRangeFilterType: 'LAST_7_DAYS' },
		},
		expected: {
			status: 'SUCCESS',
			data: {
				content: [
					{
						orgIdentifier: 'default',
						projectIdentifier: 'sdk',
						pipelineIdentifier: 'unit_tests',
						planExecutionId: 'build-2',
						status: 'Success',
						runSequence: 2,
						modules: ['CI'],
						startTs: 1700010111000,
						endTs: 1700010119000,
						totalStagesCount: 2,
						successfulStagesCount: 2,
					},
				],
				number: 0,
				totalElements: 1,
			},
		},
	},
	{
		id: 'executions.listIds',
		call: () =>
			api.executions.listIds({
				orgIdentifier: 'default',
				projectIdentifier: 'sdk',
				pipelineIdentifier: 'unit_tests',
				page: 0,
				size: 10,
				status: ['Success'],
				timeRange: { timeRangeFilterType: 'LAST_7_DAYS' },
			}),
		response: {
			status: 'SUCCESS',
			data: {
				content: [
					{
						orgIdentifier: 'default',
						projectIdentifier: 'sdk',
						pipelineIdentifier: 'unit_tests',
						planExecutionId: 'build-2',
						status: 'Success',
						runSequence: 2,
					},
				],
				number: 0,
				totalElements: 1,
			},
		},
		path: 'pipeline/api/pipelines/execution/executionSummary?accountIdentifier=account-A&orgIdentifier=default&projectIdentifier=sdk&page=0&size=10&pipelineIdentifier=unit_tests',
		method: 'POST',
		risk: 'read',
		body: {
			filterType: 'PipelineExecution',
			status: ['Success'],
			timeRange: { timeRangeFilterType: 'LAST_7_DAYS' },
		},
		expected: {
			status: 'SUCCESS',
			data: {
				content: [
					{
						orgIdentifier: 'default',
						projectIdentifier: 'sdk',
						pipelineIdentifier: 'unit_tests',
						planExecutionId: 'build-2',
						status: 'Success',
						runSequence: 2,
					},
				],
				number: 0,
				totalElements: 1,
			},
		},
	},
	{
		id: 'executions.outline',
		call: () =>
			api.executions.outline({
				orgIdentifier: 'default',
				projectIdentifier: 'sdk',
				pipelineIdentifier: 'unit_tests',
				size: 5,
				lastSeenExecutionId: 'build-3',
				lastSeenStartTime: 1700010120000,
			}),
		response: {
			status: 'SUCCESS',
			data: {
				content: [
					{
						orgIdentifier: 'default',
						projectIdentifier: 'sdk',
						pipelineIdentifier: 'unit_tests',
						planExecutionId: 'build-2',
						status: 'Success',
						runSequence: 2,
						modules: ['CI'],
						startTs: 1700010111000,
						endTs: 1700010119000,
						totalStagesCount: 2,
						successfulStagesCount: 2,
						moduleInfo: { private: true },
						failureInfo: { message: 'private' },
						executionTriggerInfo: { private: true },
						runtimeInputYaml: 'private',
						notes: ['private'],
					},
				],
				hasMore: false,
			},
		},
		path: 'pipeline/api/pipelines/execution/summary/outline?accountIdentifier=account-A&orgIdentifier=default&projectIdentifier=sdk&size=5&lastSeenExecutionId=build-3&lastSeenStartTime=1700010120000',
		method: 'POST',
		risk: 'read',
		body: { pipelineIdentifier: 'unit_tests' },
		expected: {
			status: 'SUCCESS',
			data: {
				content: [
					{
						orgIdentifier: 'default',
						projectIdentifier: 'sdk',
						pipelineIdentifier: 'unit_tests',
						planExecutionId: 'build-2',
						status: 'Success',
						runSequence: 2,
						modules: ['CI'],
						startTs: 1700010111000,
						endTs: 1700010119000,
						totalStagesCount: 2,
						successfulStagesCount: 2,
					},
				],
				hasMore: false,
			},
		},
	},
	{
		id: 'executions.get',
		call: () =>
			api.executions.get({
				orgIdentifier: 'default',
				projectIdentifier: 'sdk',
				planExecutionId: 'build-2',
			}),
		response: {
			status: 'SUCCESS',
			data: {
				pipelineExecutionSummary: {
					orgIdentifier: 'default',
					projectIdentifier: 'sdk',
					pipelineIdentifier: 'unit_tests',
					planExecutionId: 'build-2',
					status: 'Success',
					runSequence: 2,
					modules: ['CI'],
					startTs: 1700010111000,
					endTs: 1700010119000,
					totalStagesCount: 2,
					successfulStagesCount: 2,
					moduleInfo: { private: true },
					failureInfo: { message: 'private' },
					executionTriggerInfo: { private: true },
					runtimeInputYaml: 'private',
					notes: ['private'],
				},
				executionGraph: { private: true },
			},
		},
		path: 'pipeline/api/pipelines/execution/v2/build-2?accountIdentifier=account-A&orgIdentifier=default&projectIdentifier=sdk',
		method: 'GET',
		risk: 'read',
		expected: {
			status: 'SUCCESS',
			data: {
				pipelineExecutionSummary: {
					orgIdentifier: 'default',
					projectIdentifier: 'sdk',
					pipelineIdentifier: 'unit_tests',
					planExecutionId: 'build-2',
					status: 'Success',
					runSequence: 2,
					modules: ['CI'],
					startTs: 1700010111000,
					endTs: 1700010119000,
					totalStagesCount: 2,
					successfulStagesCount: 2,
				},
			},
		},
	},
	{
		id: 'executions.retryInfo',
		call: () => api.executions.retryInfo({ planExecutionId: 'build-2' }),
		response: {
			status: 'SUCCESS',
			data: { canRetry: false, showRetryHistory: true },
		},
		path: 'pipeline/api/pipelines/execution/retryInfo/build-2?accountIdentifier=account-A',
		method: 'GET',
		risk: 'read',
		expected: {
			status: 'SUCCESS',
			data: { canRetry: false, showRetryHistory: true },
		},
	},
	{
		id: 'executions.retryHistory',
		call: () =>
			api.executions.retryHistory({
				orgIdentifier: 'default',
				projectIdentifier: 'sdk',
				pipelineIdentifier: 'unit_tests',
				planExecutionId: 'build-2',
			}),
		response: {
			status: 'SUCCESS',
			data: {
				latestExecutionId: 'build-2',
				executionInfos: [
					{ uuid: 'build-2', status: 'Success', runSequence: 2 },
				],
				errorMessage: 'private',
			},
		},
		path: 'pipeline/api/pipeline/execute/retryHistory/build-2?accountIdentifier=account-A&orgIdentifier=default&projectIdentifier=sdk&pipelineIdentifier=unit_tests',
		method: 'GET',
		risk: 'read',
		expected: {
			status: 'SUCCESS',
			data: {
				latestExecutionId: 'build-2',
				executionInfos: [
					{ uuid: 'build-2', status: 'Success', runSequence: 2 },
				],
			},
		},
	},
	{
		id: 'tests.listCases',
		call: () =>
			api.tests.listCases({
				orgId: 'default',
				projectId: 'sdk',
				pipelineId: 'unit_tests',
				buildId: 'build-2',
				pageIndex: 0,
				pageSize: 10,
			}),
		response: {
			data: { totalPages: 1, totalItems: 2, pageItemCount: 2, pageSize: 10 },
			content: [
				{
					name: 'testAddsTwoNumbers',
					class_name: 'com.example.CalculatorTest',
					file_name: 'src/test/java/com/example/CalculatorTest.java',
					suite_name: 'CalculatorTest',
					result: { status: 'passed' },
					duration_ms: 12,
					stdout: '',
					stderr: '',
					flaky: false,
					quarantine: false,
					problematic: false,
				},
				{
					name: 'testDividesByZero',
					class_name: 'com.example.CalculatorTest',
					file_name: 'src/test/java/com/example/CalculatorTest.java',
					suite_name: 'CalculatorTest',
					result: {
						status: 'failed',
						message: 'expected: <ArithmeticException> but was: <none>',
						type: 'AssertionError',
						desc: '',
					},
					duration_ms: 48,
					stdout: '',
					stderr: '',
					flaky: false,
					quarantine: false,
					problematic: false,
				},
			],
		},
		path: 'ti-service/api/v1/test-cases?accountId=account-A&orgId=default&projectId=sdk&pipelineId=unit_tests&buildId=build-2&pageSize=10&pageIndex=0',
		method: 'GET',
		risk: 'read',
		expected: {
			data: { totalPages: 1, totalItems: 2, pageItemCount: 2, pageSize: 10 },
			content: [
				{
					name: 'testAddsTwoNumbers',
					class_name: 'com.example.CalculatorTest',
					file_name: 'src/test/java/com/example/CalculatorTest.java',
					suite_name: 'CalculatorTest',
					duration_ms: 12,
					flaky: false,
					quarantine: false,
					problematic: false,
					result: { status: 'passed' },
				},
				{
					name: 'testDividesByZero',
					class_name: 'com.example.CalculatorTest',
					file_name: 'src/test/java/com/example/CalculatorTest.java',
					suite_name: 'CalculatorTest',
					duration_ms: 48,
					flaky: false,
					quarantine: false,
					problematic: false,
					result: { status: 'failed' },
				},
			],
		},
	},
	{
		id: 'organizations.list',
		call: () =>
			api.organizations.list({
				identifiers: ['engineering', 'docs'],
				pageSize: 20,
				pageToken: 'A+/=',
			}),
		path:
			'ng/api/organizations' +
			account +
			'&identifiers=engineering&identifiers=docs&pageSize=20&pageToken=A%2B%2F%3D',
		method: 'GET',
		risk: 'read',
		response: success({
			content: [organizationDetails],
			pageToken: null,
			totalItems: 1,
		}),
	},
	{
		id: 'organizations.get',
		call: () => api.organizations.get({ identifier: 'engineering' }),
		path: 'ng/api/organizations/engineering' + account,
		method: 'GET',
		risk: 'read',
		response: success({
			...organizationDetails,
			organization: { ...organization, tags: { internal: 'private' } },
		}),
		expected: success(organizationDetails),
	},
	{
		id: 'organizations.create',
		call: () =>
			api.organizations.create({ ...organization, description: 'SDK owners' }),
		path: 'ng/api/organizations' + account,
		method: 'POST',
		risk: 'write',
		body: { organization: { ...organization, description: 'SDK owners' } },
		response: success(organizationDetails),
	},
	{
		id: 'organizations.update',
		call: () => api.organizations.update({ ...organization, ifMatch: '1' }),
		path: 'ng/api/organizations/engineering' + account,
		method: 'PUT',
		risk: 'write',
		body: { organization },
		ifMatch: '1',
		response: success(organizationDetails),
	},
	{
		id: 'organizations.delete',
		call: () =>
			api.organizations.delete({ identifier: 'engineering', ifMatch: '2' }),
		path: 'ng/api/organizations/engineering' + account,
		method: 'DELETE',
		risk: 'destructive',
		ifMatch: '2',
		response: success(true),
	},
	{
		id: 'projects.create',
		call: () => api.projects.create({ ...project, tags: { team: 'sdk' } }),
		path: 'ng/api/projects' + orgQuery,
		method: 'POST',
		risk: 'write',
		body: { project: { ...project, tags: { team: 'sdk' } } },
		response: projectResult,
	},
	{
		id: 'projects.update',
		call: () => api.projects.update({ ...project, ifMatch: '"4"' }),
		path: 'ng/api/projects/sdk' + orgQuery,
		method: 'PUT',
		risk: 'write',
		body: { project },
		ifMatch: '"4"',
		response: projectResult,
	},
	{
		id: 'projects.delete',
		call: () =>
			api.projects.delete({
				orgIdentifier: 'default',
				identifier: 'sdk',
				ifMatch: '5',
			}),
		path: 'ng/api/projects/sdk' + orgQuery,
		method: 'DELETE',
		risk: 'destructive',
		ifMatch: '5',
		response: success(false),
	},
	{
		id: 'services.create',
		call: () => api.services.create({ ...service, tags: {} }),
		path: 'ng/api/servicesV2' + account,
		method: 'POST',
		risk: 'write',
		body: { ...service, tags: {} },
		response: success({
			service: { ...service, yaml: 'private' },
			governanceMetadata: { internal: 'private' },
		}),
		expected: serviceResult,
	},
	{
		id: 'services.update',
		call: () => api.services.update({ ...service, ifMatch: '7' }),
		path: 'ng/api/servicesV2' + account,
		method: 'PUT',
		risk: 'write',
		body: service,
		ifMatch: '7',
		response: serviceResult,
	},
	{
		id: 'services.upsert',
		call: () => api.services.upsert(service),
		path: 'ng/api/servicesV2/upsert' + account,
		method: 'PUT',
		risk: 'write',
		body: service,
		response: serviceResult,
	},
	{
		id: 'services.delete',
		call: () =>
			api.services.delete({
				...scope,
				serviceIdentifier: 'web$api',
				ifMatch: '8',
			}),
		path: 'ng/api/servicesV2/web%24api' + projectQuery,
		method: 'DELETE',
		risk: 'destructive',
		ifMatch: '8',
		response: success(true),
	},
	{
		id: 'environments.create',
		call: () => api.environments.create(environment),
		path: 'ng/api/environmentsV2' + account,
		method: 'POST',
		risk: 'write',
		body: environment,
		response: environmentResult,
	},
	{
		id: 'environments.update',
		call: () => api.environments.update({ ...environment, ifMatch: '10' }),
		path: 'ng/api/environmentsV2' + account,
		method: 'PUT',
		risk: 'write',
		body: environment,
		ifMatch: '10',
		response: environmentResult,
	},
	{
		id: 'environments.upsert',
		call: () =>
			api.environments.upsert({
				...environment,
				ifMatch: '11',
				color: '#000000',
			}),
		path: 'ng/api/environmentsV2/upsert' + account,
		method: 'PUT',
		risk: 'write',
		body: { ...environment, color: '#000000' },
		ifMatch: '11',
		response: success({
			environment: { ...environment, yaml: 'private', color: '#000000' },
		}),
		expected: success({ environment: { ...environment, color: '#000000' } }),
	},
	{
		id: 'environments.delete',
		call: () =>
			api.environments.delete({ ...scope, environmentIdentifier: 'staging' }),
		path: 'ng/api/environmentsV2/staging' + projectQuery,
		method: 'DELETE',
		risk: 'destructive',
		response: success(true),
	},
	{
		id: 'environmentGroups.list',
		call: () =>
			api.environmentGroups.list({
				orgIdentifier: 'default',
				projectIdentifier: 'projectIdentifier',
				page: 0,
				size: 5,
				envGroupIdentifiers: ['environmentGroupId'],
			}),
		path:
			'ng/api/environmentGroup/list' +
			groupQuery +
			'&page=0&size=5&envGroupIdentifiers=environmentGroupId',
		method: 'POST',
		risk: 'read',
		body: { filterType: 'EnvironmentGroup' },
		response: success({ content: [groupDetails], pageIndex: 0, totalPages: 1 }),
		expected: success({ content: [groupSummary], pageIndex: 0, totalPages: 1 }),
	},
	{
		id: 'environmentGroups.get',
		call: () =>
			api.environmentGroups.get({ ...groupSelector, branch: 'release/v2' }),
		path:
			'ng/api/environmentGroup/environmentGroupId' +
			groupQuery +
			'&branch=release%2Fv2',
		method: 'GET',
		risk: 'read',
		response: success(groupDetails),
		expected: success(groupSummary),
	},
	{
		id: 'environmentGroups.create',
		call: () => api.environmentGroups.create(group),
		path: 'ng/api/environmentGroup' + account,
		method: 'POST',
		risk: 'write',
		body: groupBody,
		response: success(groupDetails),
		expected: success(groupSummary),
	},
	{
		id: 'environmentGroups.update',
		call: () => api.environmentGroups.update({ ...group, ifMatch: '12' }),
		path: 'ng/api/environmentGroup/environmentGroupId' + account,
		method: 'PUT',
		risk: 'write',
		body: groupBody,
		ifMatch: '12',
		response: success(groupDetails),
		expected: success(groupSummary),
	},
	{
		id: 'environmentGroups.delete',
		call: () =>
			api.environmentGroups.delete({ ...groupSelector, ifMatch: '13' }),
		path: 'ng/api/environmentGroup/environmentGroupId' + groupQuery,
		method: 'DELETE',
		risk: 'destructive',
		ifMatch: '13',
		response: success({ deleted: true, identifier: 'environmentGroupId' }),
	},
	{
		id: 'filters.create',
		call: () => api.filters.create(savedFilter),
		path: 'pipeline/api/filters' + account,
		method: 'POST',
		risk: 'write',
		body: savedFilter,
		response: success(savedFilter),
	},
	{
		id: 'filters.update',
		call: () => api.filters.update(executionFilter),
		path: 'pipeline/api/filters' + account,
		method: 'PUT',
		risk: 'write',
		body: executionFilter,
		response: success(executionFilter),
	},
	{
		id: 'filters.delete',
		call: () =>
			api.filters.delete({ ...scope, identifier: 'ci', type: 'PipelineSetup' }),
		path: 'pipeline/api/filters/ci' + projectQuery + '&type=PipelineSetup',
		method: 'DELETE',
		risk: 'destructive',
		response: success(true),
	},
];
it.each(cases)(
	'$id sends authenticated requests and validates results',
	async (c) => {
		const mock = wire().mockResolvedValueOnce(Response.json(c.response));
		const value = await c.call();
		expect(value).toEqual(c.expected ?? c.response);
		expect(mock).toHaveBeenCalledTimes(1);
		const [address, init] = mock.mock.calls[0]!;
		expect(String(address)).toBe(base + c.path);
		expect(init).toMatchObject({
			method: c.method,
			redirect: 'manual',
			credentials: 'omit',
		});
		const headers = new Headers(init?.headers);
		expect(headers.get('x-api-key')).toBe(key);
		expect(headers.get('If-Match')).toBe(c.ifMatch ?? null);
		expect(headers.get('Content-Type')).toBe(
			c.body ? 'application/json' : null,
		);
		if (c.body) expect(JSON.parse(String(init?.body))).toEqual(c.body);
		else expect(init?.body).toBeUndefined();
		expect(operations[c.id].riskLevel).toBe(c.risk);
	},
);
it('covers the complete endpoint map', () => {
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(harnessEndpointSchemas).sort(),
	);
});
it.each([307, 401, 403, 404, 429, 500])(
	'preserves HTTP %i and retry delay without leaks or replay',
	async (status) => {
		const mock = wire().mockResolvedValueOnce(
			new Response(key, { status, headers: { 'Retry-After': '120' } }),
		);
		const failure: unknown = await cases[0]!.call().catch((e: unknown) => e);
		expect(failure).toBeInstanceOf(ApiError);
		expect(failure).toMatchObject({ status, retryAfter: 120000 });
		expect(JSON.stringify(failure)).not.toContain(key);
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
it('rejects malformed successes without echoing the payload', async () => {
	wire()
		.mockResolvedValueOnce(Response.json({ error: key }))
		.mockResolvedValueOnce(new Response(key));
	await expect(api.projects.list({})).rejects.toThrow('Unexpected');
	await expect(api.projects.list({})).rejects.toThrow('Expected JSON');
});
it('rejects invalid arguments before sending', async () => {
	const mock = wire();
	await expect(api.services.get({ serviceIdentifier: '..' })).rejects.toThrow();
	await expect(api.projects.list({ pageSize: 101 })).rejects.toThrow();
	await expect(
		api.pipelines.getSummary({ pipelineIdentifier: '../execute' }),
	).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});
const build = plugin.keyBuilder!;
function resolveKey(
	tenantId: string,
	hasExplicitAccount?: boolean,
	saved?: string,
) {
	// The builder only reads these getters. Other key-manager methods require
	// a configured database and would make this isolation test depend on storage.
	return build(
		{
			authType: 'api_key',
			options: plugin.options,
			tenantId,
			hasExplicitAccount,
			keys: {
				get_api_key: async () => saved,
				get_account_id: async () => null,
			},
		} as Parameters<typeof build>[0],
		'endpoint',
	);
}
it('keeps stored account fields separate from the factory defaults', async () => {
	await expect(resolveKey('default', false, 'stored')).rejects.toBeInstanceOf(
		AuthMissingError,
	);
	expect(JSON.parse(await resolveKey('default', false))).toMatchObject({
		accountId: 'account-A',
	});
	await expect(resolveKey('other', false)).rejects.toBeInstanceOf(
		AuthMissingError,
	);
	await expect(resolveKey('default', true)).rejects.toBeInstanceOf(
		AuthMissingError,
	);
	await expect(resolveKey('default')).rejects.toBeInstanceOf(AuthMissingError);
});
it('requires the account ID even with a key and never inherits it for explicit accounts', async () => {
	const mock = wire();
	const sdk = createCorsair({ plugins: [harness({ key })] });
	await expect(sdk.harness.api.projects.list({})).rejects.toBeInstanceOf(
		AuthMissingError,
	);
	await expect(resolveKey('default', true, 'stored')).rejects.toBeInstanceOf(
		AuthMissingError,
	);
	expect(mock).not.toHaveBeenCalled();
});
it('rejects a failure envelope even with HTTP 200', async () => {
	wire().mockResolvedValueOnce(
		Response.json({ status: 'FAILURE', data: { content: [] } }),
	);
	await expect(api.projects.list({})).rejects.toThrow(
		'Unexpected Harness response',
	);
});
it('preserves no-content from Test Intelligence', async () => {
	wire().mockResolvedValueOnce(new Response(null, { status: 204 }));
	await expect(
		api.tests.listCases({
			orgId: 'default',
			projectId: 'sdk',
			pipelineId: 'test',
			buildId: 'run',
		}),
	).resolves.toEqual({ status: 204 });
});
it('requires a valid paired execution cursor', async () => {
	const mock = wire();
	await expect(
		api.executions.outline({
			orgIdentifier: 'default',
			projectIdentifier: 'sdk',
			pipelineIdentifier: 'test',
			lastSeenExecutionId: 'id',
		}),
	).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});

it.each(cases.filter((c) => c.risk !== 'read'))(
	'$id rejects malformed success data without replay or disclosure',
	async (c) => {
		const mock = wire().mockResolvedValueOnce(
			Response.json(success({ error: key, project: { name: 'missing id' } })),
		);
		const failure = await c.call().catch((error: unknown) => error);
		expect(failure).toBeInstanceOf(Error);
		expect(String(failure)).toContain('Check the account before resubmitting');
		expect(String(failure)).not.toContain(key);
		expect(mock).toHaveBeenCalledTimes(1);
	},
);

it.each([307, 401, 403, 409, 412, 429, 503])(
	'returns HTTP %i on writes and discards upstream error details without retrying',
	async (status) => {
		const mock = wire().mockResolvedValueOnce(
			new Response(key, { status, headers: { 'Retry-After': '5' } }),
		);
		const failure = await api.services
			.update(service)
			.catch((error: unknown) => error);
		expect(failure).toBeInstanceOf(ApiError);
		expect(failure).toMatchObject({ status, retryAfter: 5000 });
		expect(String(failure)).not.toContain(key);
		expect(JSON.stringify(failure)).not.toContain(key);
		expect(mock).toHaveBeenCalledTimes(1);
	},
);

it('warns on ambiguous network failures and invalid JSON without retrying', async () => {
	const mock = wire()
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(new Response(key));
	await expect(api.projects.create(project)).rejects.toThrow(
		/^Harness request failed\. Check the account before resubmitting\.$/,
	);
	expect(mock).toHaveBeenCalledTimes(1);
	await expect(
		api.projects.delete({ orgIdentifier: 'default', identifier: 'sdk' }),
	).rejects.toThrow(
		/^Expected JSON from Harness\. Check the account before resubmitting\.$/,
	);
	expect(mock).toHaveBeenCalledTimes(2);
});

it('blocks writes and deletes before transport in readonly mode', async () => {
	const mock = wire();
	const readonly = createCorsair({
		plugins: [
			harness({
				key,
				accountId: 'account-A',
				permissions: { mode: 'readonly' },
			}),
		],
	}).harness.api;
	await expect(readonly.projects.update(project)).rejects.toThrow();
	await expect(
		readonly.organizations.delete({ identifier: 'engineering' }),
	).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});

it('rejects account overrides, raw configurations and unsafe mutation arguments before transport', async () => {
	const mock = wire();
	const override = { ...project, accountIdentifier: 'other' };
	const yaml = { ...service, yaml: 'private' };
	const force = {
		...scope,
		environmentIdentifier: 'staging',
		forceDelete: true,
	};
	const invalidFilter = {
		...savedFilter,
		filterProperties: {
			...savedFilter.filterProperties,
			status: ['Failed'],
		},
	};
	await expect(api.projects.create(override)).rejects.toThrow(
		/Invalid Harness input/,
	);
	await expect(api.services.update(yaml)).rejects.toThrow(
		/Invalid Harness input/,
	);
	await expect(api.environments.delete(force)).rejects.toThrow(
		/Invalid Harness input/,
	);
	await expect(api.filters.create(invalidFilter)).rejects.toThrow(
		/Invalid Harness input/,
	);
	await expect(
		api.services.create({ ...service, projectIdentifier: '' }),
	).rejects.toThrow(/Invalid Harness input/);
	await expect(
		api.projects.update({ ...project, ifMatch: '1\r\nx-test: injected' }),
	).rejects.toThrow(/Invalid Harness input/);
	await expect(
		api.projects.delete({ orgIdentifier: 'default', identifier: '..' }),
	).rejects.toThrow(/Invalid Harness input/);
	await expect(
		api.organizations.create({ ...organization, name: '   ' }),
	).rejects.toThrow(/Invalid Harness input/);
	await expect(
		api.environmentGroups.create({ ...group, envIdentifiers: ['a', 'a'] }),
	).rejects.toThrow(/Invalid Harness input/);
	await expect(
		api.environmentGroups.update({ ...group, envIdentifiers: [] }),
	).rejects.toThrow(/Invalid Harness input/);
	expect(mock).not.toHaveBeenCalled();
});

it('requires explicit scope, valid environment types, project modules and filter visibility', () => {
	expect(
		operations['services.delete'].input.safeParse({ serviceIdentifier: 'api' })
			.success,
	).toBe(false);
	expect(
		operations['projects.create'].input.safeParse({
			name: 'Web',
			identifier: 'web',
		}).success,
	).toBe(false);
	expect(
		operations['projects.update'].input.safeParse({
			...project,
			modules: ['invalid'],
		}).success,
	).toBe(false);
	expect(
		operations['environments.upsert'].input.safeParse({
			...environment,
			type: 'QA',
		}).success,
	).toBe(false);
	expect(
		operations['filters.create'].input.safeParse({
			...savedFilter,
			filterVisibility: undefined,
		}).success,
	).toBe(false);
});

it('documents a valid input for every registered operation', () => {
	const docs = require('./plugin-docs.yaml') as {
		apiExamples: Record<keyof typeof operations, { args: unknown }>;
	};
	expect(Object.keys(docs.apiExamples).sort()).toEqual(
		Object.keys(operations).sort(),
	);
	for (const { id } of cases) {
		expect(
			operations[id].input.safeParse(docs.apiExamples[id].args).success,
		).toBe(true);
	}
});
