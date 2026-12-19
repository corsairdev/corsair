import { AuthMissingError, createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { operations } from './endpoints';
import { harness, harnessEndpointSchemas } from './index';

const key = 'fixture-key';
const plugin = harness({ key, accountId: 'account-A' });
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
	risk: string;
	body?: object;
	status?: number;
	binary?: boolean;
	form?: boolean;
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
		if (c.body) expect(JSON.parse(String(init?.body))).toEqual(c.body);
		else expect(init?.body).toBeUndefined();
		expect(operations[c.id].riskLevel).toBe(c.risk);
	},
);
it('covers the complete endpoint map', () => {
	expect([...cases.map((c) => c.id), ...[]].sort()).toEqual(
		Object.keys(harnessEndpointSchemas).sort(),
	);
});
it.each([307, 401, 403, 404, 429, 500])(
	'preserves HTTP %i and retry delay without leaks or replay',
	async (status) => {
		const mock = wire().mockResolvedValueOnce(
			new Response(key, { status, headers: { 'Retry-After': '3' } }),
		);
		const failure: unknown = await cases[0]!.call().catch((e: unknown) => e);
		expect(failure).toBeInstanceOf(ApiError);
		expect(failure).toMatchObject({ status, retryAfter: 3000 });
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
	return build(
		{
			tenantId,
			hasExplicitAccount,
			keys: {
				get_api_key: async () => saved,
				get_account_id: async () => null,
			},
		} as unknown as Parameters<typeof build>[0],
		'endpoint',
	);
}
it('isolates account and tenant credentials and uses per-field defaults', async () => {
	expect(JSON.parse(await resolveKey('default', false, 'stored'))).toEqual({
		key: 'stored',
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
