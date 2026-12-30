import { z } from 'zod';

const id = z
	.string()
	.min(1)
	.regex(/^(?!\.{1,2}$)[A-Za-z0-9_.$-]+$/);
const text = z.string().min(1);
const ids = z.array(id).min(1);
const searchTerm = text.optional();
const orgIdentifier = id.optional();
const projectIdentifier = id.optional();
const projectFilters = {
	identifiers: ids.optional(),
	searchTerm,
	onlyFavorites: z.boolean().optional(),
	pageIndex: z.int().nonnegative().optional(),
	pageSize: z.int().min(1).max(100).optional(),
	pageToken: text.optional(),
};
export const projects = z.strictObject({ orgIdentifier, ...projectFilters });
export const byOrganization = z.strictObject({
	orgIdentifiers: ids,
	...projectFilters,
	withFavoritesInfo: z.boolean().optional(),
});
export const projectId = z.strictObject({ identifier: id, orgIdentifier });
const pagination = {
	page: z.int().nonnegative().optional(),
	size: z.int().positive().max(1000).optional(),
	sort: z.array(text).optional(),
	searchTerm,
};
const hasScope = (v: { orgIdentifier?: string; projectIdentifier?: string }) =>
	!v.projectIdentifier || !!v.orgIdentifier;
export const services = z
	.strictObject({
		orgIdentifier,
		projectIdentifier,
		...pagination,
		serviceIdentifiers: ids.optional(),
		storeType: z.enum(['INLINE', 'REMOTE', 'INLINE_HC']).optional(),
		category: z.enum(['None', 'AiService']).optional(),
	})
	.refine(hasScope);
export const serviceId = z
	.strictObject({ serviceIdentifier: id, orgIdentifier, projectIdentifier })
	.refine(hasScope);
const branch = {
	branch: text.optional(),
	repoIdentifier: id.optional(),
	getDefaultFromOtherRepo: z.boolean().optional(),
};
export const pipelines = z.strictObject({
	orgIdentifier: id,
	projectIdentifier: id,
	...pagination,
	...branch,
	getDistinctFromBranches: z.boolean().optional(),
	filterIdentifier: id.optional(),
	pipelineIdentifiers: ids.optional(),
});
export const pipelineId = z
	.strictObject({
		pipelineIdentifier: id,
		orgIdentifier,
		projectIdentifier,
		...branch,
		loadFromFallbackBranch: z.boolean().optional(),
	})
	.refine(hasScope);
// Harness can return configuration YAML and execution data inside otherwise harmless list responses.
// Keep a positive list at every level, including the success envelope.
const number = z.union([z.number(), z.string().regex(/^\d+$/)]);
const info = { identifier: text, name: text };
const scope = {
	orgIdentifier: z.string().nullish(),
	projectIdentifier: z.string().nullish(),
};
const times = { createdAt: number.nullish(), lastModifiedAt: number.nullish() };
const project = z.object({
	project: z.object({
		...info,
		orgIdentifier: scope.orgIdentifier,
		modules: z.array(text).nullish(),
		color: z.string().nullish(),
	}),
	isFavorite: z.boolean().nullish(),
	...times,
});
const service = z.object({
	service: z.object({
		...info,
		...scope,
		type: text.nullish(),
		deleted: z.boolean().nullish(),
		storeType: text.nullish(),
	}),
	...times,
});
const pipeline = z.object({
	...info,
	version: number.nullish(),
	numOfStages: number.nullish(),
	createdAt: number.nullish(),
	lastUpdatedAt: number.nullish(),
	modules: z.array(z.string()).nullish(),
	stageNames: z.array(z.string()).nullish(),
	storeType: text.nullish(),
	isDraft: z.boolean().nullish(),
	type: z.string().nullish(),
});
function response<T extends z.ZodType>(data: T) {
	return z.object({ status: z.literal('SUCCESS'), data });
}
function page<T extends z.ZodType>(item: T) {
	return response(
		z.object({
			content: z.array(item),
			totalPages: number.nullish(),
			totalItems: number.nullish(),
			pageItemCount: number.nullish(),
			pageIndex: number.nullish(),
			pageSize: number.nullish(),
			pageToken: z.string().nullish(),
			empty: z.boolean().nullish(),
		}),
	);
}
export const projectPage = page(project);
export const servicePage = page(service);
export const pipelinePage = response(
	z.object({
		content: z.array(pipeline),
		totalPages: number.nullish(),
		totalElements: number.nullish(),
		numberOfElements: number.nullish(),
		number: number.nullish(),
		first: z.boolean().nullish(),
		last: z.boolean().nullish(),
		size: number.nullish(),
		empty: z.boolean().nullish(),
	}),
);
export const projectResponse = response(project);
export const serviceResponse = response(service);
export const pipelineResponse = response(pipeline);

const scopeInput = { orgIdentifier: id, projectIdentifier: id };
const pipelineScope = { ...scopeInput, pipelineIdentifier: id };
const indexed = {
	pageIndex: z.int().nonnegative().optional(),
	pageSize: z.int().positive().optional(),
	searchTerm,
};
const position = {
	page: z.int().nonnegative().optional(),
	size: z.int().positive().optional(),
};
export const environments = z
	.strictObject({
		orgIdentifier,
		projectIdentifier,
		...pagination,
		envIdentifiers: ids.optional(),
	})
	.refine(hasScope);
export const environmentId = z
	.strictObject({ environmentIdentifier: id, orgIdentifier, projectIdentifier })
	.refine(hasScope);
const environment = z.object({
	environment: z.object({
		...info,
		...scope,
		type: text.nullish(),
		color: z.string().nullish(),
		deleted: z.boolean().nullish(),
	}),
	...times,
});
export const environmentPage = page(environment);
export const environmentResponse = response(environment);
export const definitionId = z.strictObject({
	...pipelineScope,
	...branch,
	loadFromFallbackBranch: z.boolean().optional(),
});
export const definition = response(
	z.object({
		modules: z.array(text).nullish(),
		storeType: text,
		type: z.string().nullish(),
		isInlineHCEntity: z.boolean().nullish(),
		allowDynamicExecutions: z.boolean().nullish(),
	}),
);
const filterType = z.enum(['PipelineSetup', 'PipelineExecution']);
export const filters = z.strictObject({
	...scopeInput,
	...indexed,
	type: filterType,
});
export const filterId = z.strictObject({
	...scopeInput,
	identifier: id,
	type: filterType,
});
const filter = z.object({
	...info,
	...scope,
	filterVisibility: text.nullish(),
	filterProperties: z.object({
		filterType,
		pipelineIdentifiers: z.array(text).nullish(),
		inputSetIdentifiers: z.array(text).nullish(),
		status: z.array(text).nullish(),
	}),
});
export const filterPage = page(filter);
export const filterResponse = response(filter);
export const inputs = z.strictObject({
	...pipelineScope,
	...indexed,
	...branch,
	inputSetType: z.enum(['INPUT_SET', 'OVERLAY_INPUT_SET', 'ALL']).optional(),
	sortOrders: z.array(text).optional(),
});
export const inputBatch = z.strictObject({
	...scopeInput,
	...indexed,
	pipelineIdentifiers: ids,
});
export const inputId = z.strictObject({
	...pipelineScope,
	inputSetIdentifier: id,
	...branch,
	pipelineBranch: text.optional(),
	pipelineRepoID: id.optional(),
	loadFromFallbackBranch: z.boolean().optional(),
});
const input = z.object({
	...info,
	pipelineIdentifier: text.nullish(),
	inputSetType: text.nullish(),
	createdAt: number.nullish(),
	lastUpdatedAt: number.nullish(),
	isOutdated: z.boolean().nullish(),
	inputSetReferences: z.array(text).nullish(),
	isErrorResponse: z.literal(false).nullish(),
	errorResponse: z.literal(false).nullish(),
});
export const inputPage = page(input);
export const inputResponse = response(input);
const state = z.enum([
	'Running',
	'Success',
	'Failed',
	'Errored',
	'Aborted',
	'Queued',
	'Paused',
	'Skipped',
	'Expired',
	'PassedWithWarning',
]);
const states = z.array(state).min(1).optional();
const timeRange = z
	.union([
		z.strictObject({
			timeRangeFilterType: z.enum([
				'LAST_7_DAYS',
				'LAST_30_DAYS',
				'THIS_MONTH',
				'LAST_MONTH',
				'THIS_YEAR',
				'LAST_YEAR',
				'LAST_3_MONTHS',
				'LAST_6_MONTHS',
				'LAST_12_MONTHS',
				'THIS_QUARTER',
				'LAST_QUARTER',
			]),
		}),
		z
			.strictObject({
				startTime: z.int().nonnegative(),
				endTime: z.int().nonnegative(),
			})
			.refine((v) => v.startTime <= v.endTime),
	])
	.optional();
const history = {
	...scopeInput,
	...position,
	...branch,
	pipelineIdentifier: id.optional(),
	filterIdentifier: id.optional(),
	timeRange,
	status: states,
};
export const historyList = z.strictObject({
	...history,
	searchTerm,
	sort: z.array(text).optional(),
	inputSetIdentifiers: ids.optional(),
	planExecutionIds: ids.optional(),
});
export const executionIds = z.strictObject(history);
export const outline = z
	.strictObject({
		...pipelineScope,
		size: position.size,
		lastSeenExecutionId: id.optional(),
		lastSeenStartTime: z.int().nonnegative().optional(),
		timeRange,
		status: states,
		planExecutionIds: ids.optional(),
	})
	.refine(
		(v) => !!v.lastSeenExecutionId === (v.lastSeenStartTime !== undefined),
	);
export const executionId = z.strictObject({ planExecutionId: id });
export const executionGet = executionId.extend(scopeInput);
export const retries = executionId.extend(pipelineScope);
const timing = {
	startTs: number.nullish(),
	endTs: number.nullish(),
	status: text,
	runSequence: number.nullish(),
};
const execution = z.object({
	...scope,
	...timing,
	pipelineIdentifier: text,
	planExecutionId: text,
	name: z.string().nullish(),
	createdAt: number.nullish(),
	modules: z.array(text).nullish(),
	successfulStagesCount: number.nullish(),
	failedStagesCount: number.nullish(),
	totalStagesCount: number.nullish(),
	runningStagesCount: number.nullish(),
	inputSetIdentifiers: z.array(text).nullish(),
	isRetriedExecution: z.boolean().nullish(),
});
export const executionPage = response(
	z.object({
		content: z.array(execution),
		totalPages: number.nullish(),
		totalElements: number.nullish(),
		numberOfElements: number.nullish(),
		number: number.nullish(),
		first: z.boolean().nullish(),
		last: z.boolean().nullish(),
		size: number.nullish(),
		empty: z.boolean().nullish(),
	}),
);
export const outlinePage = response(
	z.object({
		content: z.array(execution),
		currentSize: number.nullish(),
		lastSeenExecutionId: text.nullish(),
		lastSeenStartTime: number.nullish(),
		hasMore: z.boolean().nullish(),
	}),
);
export const executionDetails = response(
	z.object({ pipelineExecutionSummary: execution }),
);
export const retryInfo = response(
	z.object({ canRetry: z.boolean(), showRetryHistory: z.boolean().nullish() }),
);
export const retryHistory = response(
	z.object({
		latestExecutionId: text.nullish(),
		executionInfos: z.array(z.object({ ...timing, uuid: text })),
	}),
);
export const tests = z.strictObject({
	orgId: id,
	projectId: id,
	pipelineId: id,
	buildId: id,
	stageId: id.optional(),
	stepId: id.optional(),
	pageSize: z.int().min(1).max(1000).optional(),
	pageIndex: z.int().nonnegative().optional(),
});
const testCase = z.object({
	name: text,
	class_name: z.string().nullish(),
	suite_name: z.string().nullish(),
	file_name: z.string().nullish(),
	result: z.object({ status: text }),
	duration_ms: number.nullish(),
	flaky: z.boolean().nullish(),
	quarantine: z.boolean().nullish(),
	problematic: z.boolean().nullish(),
});
export const testPage = z.union([
	z.object({ status: z.literal(204) }),
	z.object({
		data: z.object({
			totalPages: number,
			totalItems: number,
			pageItemCount: number.nullish(),
			pageSize: number.nullish(),
		}),
		content: z.array(testCase),
	}),
]);

// A resource write always identifies its parent explicitly. The account comes
// from the bound credential, never from these request bodies.
const ifMatch = z
	.string()
	.regex(/^(?:[A-Za-z0-9_.:-]+|"[A-Za-z0-9_.:-]+")$/)
	.optional();
const entityName = z.string().trim().min(1);
const entityId = z.string().regex(/^[A-Za-z_][A-Za-z0-9_$]*$/);
const tagMap = z.record(
	z
		.string()
		.trim()
		.min(1)
		.refine((key) => !['__proto__', 'prototype', 'constructor'].includes(key)),
	z.string(),
);
const metadata = {
	identifier: entityId,
	name: entityName,
	description: z.string().max(1024).optional(),
	tags: tagMap.optional(),
};
const color = text.optional();
export const deleted = response(z.boolean());
export const organizations = z.strictObject({
	identifiers: ids.optional(),
	searchTerm,
	pageIndex: projectFilters.pageIndex,
	pageSize: projectFilters.pageSize,
	pageToken: projectFilters.pageToken,
});
export const organizationId = z.strictObject({ identifier: id });
export const organizationCreate = z.strictObject(metadata);
export const organizationUpdate = organizationCreate.extend({ ifMatch });
export const organizationDelete = organizationId.extend({ ifMatch });
const organization = z.object({
	organization: z.object(info),
	harnessManaged: z.boolean().nullish(),
	...times,
});
export const organizationPage = page(organization);
export const organizationResponse = response(organization);

const projectModule = z.enum([
	'CD',
	'CI',
	'CV',
	'CF',
	'CE',
	'STO',
	'CHAOS',
	'AI_TEST_AUTOMATION',
	'SRM',
	'IACM',
	'CET',
	'IDP',
	'CODE',
	'SSCA',
	'AISRE',
	'CORE',
	'PMS',
	'TEMPLATESERVICE',
	'RMG',
	'GOVERNANCE',
	'PLATFORM',
	'SEI',
	'HAR',
	'DevopsEssentials',
	'FME',
	'DBOPS',
	'AI_AGENT_MLOPS',
	'AASP',
	'AARP',
	'AAST',
	'AISEC',
	'WAAP_APIPM',
	'WAAP_APIAAP',
	'WAAP_AD',
	'WAAP_AF',
]);
export const projectCreate = z.strictObject({
	orgIdentifier: id,
	...metadata,
	color,
	modules: z.array(projectModule).max(1024).optional(),
});
export const projectUpdate = projectCreate.extend({ ifMatch });
export const projectDelete = z.strictObject({
	orgIdentifier: id,
	identifier: id,
	ifMatch,
});

export const serviceCreate = z.strictObject({ ...scopeInput, ...metadata });
export const serviceUpdate = serviceCreate.extend({ ifMatch });
export const serviceDelete = z.strictObject({
	...scopeInput,
	serviceIdentifier: id,
	ifMatch,
});
export const environmentCreate = serviceCreate.extend({
	type: z.enum(['PreProduction', 'Production']),
	color,
});
export const environmentUpdate = environmentCreate.extend({ ifMatch });
export const environmentDelete = z.strictObject({
	...scopeInput,
	environmentIdentifier: id,
	ifMatch,
});

export const environmentGroups = z
	.strictObject({
		orgIdentifier,
		projectIdentifier,
		...pagination,
		...branch,
		envGroupIdentifiers: ids.optional(),
		filterIdentifier: id.optional(),
		includeAllEnvGroupsAccessibleAtScope: z.boolean().optional(),
	})
	.refine(hasScope);
export const environmentGroupId = z
	.strictObject({
		orgIdentifier,
		projectIdentifier,
		envGroupIdentifier: id,
		deleted: z.boolean().optional(),
		...branch,
	})
	.refine(hasScope);
export const environmentGroupCreate = z.strictObject({
	...scopeInput,
	...metadata,
	identifier: z.string().regex(/^[a-zA-Z_][0-9a-zA-Z_]{0,127}$/),
	color,
	envIdentifiers: ids.refine(
		(values) => new Set(values).size === values.length,
	),
});
export const environmentGroupUpdate = environmentGroupCreate.extend({
	ifMatch,
});
export const environmentGroupDelete = z.strictObject({
	...scopeInput,
	envGroupIdentifier: id,
	ifMatch,
});
const environmentGroup = z.object({
	envGroup: z.object({
		...info,
		...scope,
		color: z.string().nullish(),
		deleted: z.boolean().nullish(),
		envIdentifiers: z.array(text).nullish(),
	}),
	...times,
});
export const environmentGroupPage = page(environmentGroup);
export const environmentGroupResponse = response(environmentGroup);
export const environmentGroupDeleted = response(
	z.object({
		deleted: z.boolean(),
		identifier: text,
		...scope,
	}),
);

const selectors = {
	pipelineIdentifiers: ids.optional(),
	tags: tagMap.optional(),
};
export const filterWrite = z.strictObject({
	...scopeInput,
	identifier: entityId,
	name: entityName,
	// Harness defaults a missing visibility to EveryOne. Require an explicit choice.
	filterVisibility: z.enum(['OnlyCreator', 'EveryOne']),
	filterProperties: z.discriminatedUnion('filterType', [
		z.strictObject({
			filterType: z.literal('PipelineSetup'),
			...selectors,
			name: text.optional(),
			repoName: text.optional(),
		}),
		z.strictObject({
			filterType: z.literal('PipelineExecution'),
			...selectors,
			pipelineName: text.optional(),
			status: states,
			inputSetIdentifiers: ids.optional(),
			planExecutionIds: ids.optional(),
			timeRange,
			myDeployments: z.boolean().optional(),
			branchName: text.optional(),
			repo: text.optional(),
			executionModeFilter: z.enum(['ROLLBACK', 'ALL', 'DEFAULT']).optional(),
		}),
	]),
});
