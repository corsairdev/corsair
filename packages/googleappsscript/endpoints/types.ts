// Generated from Google Discovery documents.
export type In_script_DeploymentConfig = {
	scriptId?: string;
	versionNumber?: number;
	manifestFileName?: string;
	description?: string;
};
export type In_script_File = {
	type?: 'ENUM_TYPE_UNSPECIFIED' | 'SERVER_JS' | 'HTML' | 'JSON';
	source?: string;
	updateTime?: string;
	functionSet?: In_script_GoogleAppsScriptTypeFunctionSet;
	lastModifyUser?: In_script_GoogleAppsScriptTypeUser;
	createTime?: string;
	name?: string;
};
export type In_script_GoogleAppsScriptTypeFunction = {
	parameters?: Array<string>;
	name?: string;
};
export type In_script_GoogleAppsScriptTypeFunctionSet = {
	values?: Array<In_script_GoogleAppsScriptTypeFunction>;
};
export type In_script_GoogleAppsScriptTypeUser = {
	photoUrl?: string;
	name?: string;
	email?: string;
	domain?: string;
};

export type GoogleAppsScriptEndpointInputs = {
	'deployments.create': {
		scriptId: string;
		body: {
			scriptId?: string;
			versionNumber?: number;
			manifestFileName?: string;
			description?: string;
		};
	};
	'deployments.delete': { scriptId: string; deploymentId: string };
	'deployments.get': { scriptId: string; deploymentId: string };
	'deployments.list': {
		scriptId: string;
		pageSize?: number;
		pageToken?: string;
	};
	'deployments.update': {
		deploymentId: string;
		scriptId: string;
		body: { deploymentConfig?: In_script_DeploymentConfig };
	};
	'processes.list': {
		'userProcessFilter.endTime'?: string;
		'userProcessFilter.deploymentId'?: string;
		'userProcessFilter.userAccessLevels'?: Array<
			'USER_ACCESS_LEVEL_UNSPECIFIED' | 'NONE' | 'READ' | 'WRITE' | 'OWNER'
		>;
		'userProcessFilter.startTime'?: string;
		'userProcessFilter.scriptId'?: string;
		'userProcessFilter.statuses'?: Array<
			| 'PROCESS_STATUS_UNSPECIFIED'
			| 'RUNNING'
			| 'PAUSED'
			| 'COMPLETED'
			| 'CANCELED'
			| 'FAILED'
			| 'TIMED_OUT'
			| 'UNKNOWN'
			| 'DELAYED'
			| 'EXECUTION_DISABLED'
		>;
		'userProcessFilter.types'?: Array<
			| 'PROCESS_TYPE_UNSPECIFIED'
			| 'ADD_ON'
			| 'EXECUTION_API'
			| 'TIME_DRIVEN'
			| 'TRIGGER'
			| 'WEBAPP'
			| 'EDITOR'
			| 'SIMPLE_TRIGGER'
			| 'MENU'
			| 'BATCH_TASK'
		>;
		'userProcessFilter.functionName'?: string;
		pageSize?: number;
		'userProcessFilter.projectName'?: string;
		pageToken?: string;
	};
	'processes.listScriptProcesses': {
		'scriptProcessFilter.functionName'?: string;
		'scriptProcessFilter.endTime'?: string;
		scriptId?: string;
		'scriptProcessFilter.deploymentId'?: string;
		'scriptProcessFilter.types'?: Array<
			| 'PROCESS_TYPE_UNSPECIFIED'
			| 'ADD_ON'
			| 'EXECUTION_API'
			| 'TIME_DRIVEN'
			| 'TRIGGER'
			| 'WEBAPP'
			| 'EDITOR'
			| 'SIMPLE_TRIGGER'
			| 'MENU'
			| 'BATCH_TASK'
		>;
		'scriptProcessFilter.userAccessLevels'?: Array<
			'USER_ACCESS_LEVEL_UNSPECIFIED' | 'NONE' | 'READ' | 'WRITE' | 'OWNER'
		>;
		'scriptProcessFilter.startTime'?: string;
		pageSize?: number;
		'scriptProcessFilter.statuses'?: Array<
			| 'PROCESS_STATUS_UNSPECIFIED'
			| 'RUNNING'
			| 'PAUSED'
			| 'COMPLETED'
			| 'CANCELED'
			| 'FAILED'
			| 'TIMED_OUT'
			| 'UNKNOWN'
			| 'DELAYED'
			| 'EXECUTION_DISABLED'
		>;
		pageToken?: string;
	};
	'projects.create': { body: { title: string; parentId?: string } };
	'projects.get': { scriptId: string };
	'projects.getContent': { versionNumber?: number; scriptId: string };
	'projects.getMetrics': {
		scriptId: string;
		metricsGranularity?: 'UNSPECIFIED_GRANULARITY' | 'WEEKLY' | 'DAILY';
		'metricsFilter.deploymentId'?: string;
	};
	'projects.updateContent': {
		scriptId: string;
		body: { scriptId?: string; files: Array<In_script_File> };
	};
	'scripts.run': {
		scriptId: string;
		body: {
			parameters?: Array<unknown>;
			function: string;
			sessionState?: string;
			devMode?: boolean;
		};
	};
	'versions.create': {
		scriptId: string;
		body: {
			createTime?: string;
			scriptId?: string;
			versionNumber?: number;
			description?: string;
		};
	};
	'versions.get': { versionNumber: number; scriptId: string };
	'versions.list': { pageToken?: string; scriptId: string; pageSize?: number };
};

export type Out_script_Content = {
	scriptId?: string | null;
	files?: Array<Out_script_File | null> | null;
	[key: string]: unknown;
};
export type Out_script_Deployment = {
	deploymentConfig?: Out_script_DeploymentConfig | null;
	entryPoints?: Array<Out_script_EntryPoint | null> | null;
	updateTime?: string | null;
	deploymentId?: string | null;
	[key: string]: unknown;
};
export type Out_script_DeploymentConfig = {
	scriptId?: string | null;
	versionNumber?: number | null;
	manifestFileName?: string | null;
	description?: string | null;
	[key: string]: unknown;
};
export type Out_script_Empty = { [key: string]: unknown };
export type Out_script_EntryPoint = {
	executionApi?: Out_script_GoogleAppsScriptTypeExecutionApiEntryPoint | null;
	addOn?: Out_script_GoogleAppsScriptTypeAddOnEntryPoint | null;
	webApp?: Out_script_GoogleAppsScriptTypeWebAppEntryPoint | null;
	entryPointType?: string | null;
	[key: string]: unknown;
};
export type Out_script_File = {
	type?: string | null;
	source?: string | null;
	updateTime?: string | null;
	functionSet?: Out_script_GoogleAppsScriptTypeFunctionSet | null;
	lastModifyUser?: Out_script_GoogleAppsScriptTypeUser | null;
	createTime?: string | null;
	name?: string | null;
	[key: string]: unknown;
};
export type Out_script_GoogleAppsScriptTypeAddOnEntryPoint = {
	reportIssueUrl?: string | null;
	addOnType?: string | null;
	postInstallTipUrl?: string | null;
	title?: string | null;
	helpUrl?: string | null;
	description?: string | null;
	[key: string]: unknown;
};
export type Out_script_GoogleAppsScriptTypeExecutionApiConfig = {
	access?: string | null;
	[key: string]: unknown;
};
export type Out_script_GoogleAppsScriptTypeExecutionApiEntryPoint = {
	entryPointConfig?: Out_script_GoogleAppsScriptTypeExecutionApiConfig | null;
	[key: string]: unknown;
};
export type Out_script_GoogleAppsScriptTypeFunction = {
	parameters?: Array<string | null> | null;
	name?: string | null;
	[key: string]: unknown;
};
export type Out_script_GoogleAppsScriptTypeFunctionSet = {
	values?: Array<Out_script_GoogleAppsScriptTypeFunction | null> | null;
	[key: string]: unknown;
};
export type Out_script_GoogleAppsScriptTypeProcess = {
	userAccessLevel?: string | null;
	processType?: string | null;
	startTime?: string | null;
	duration?: string | null;
	functionName?: string | null;
	processStatus?: string | null;
	projectName?: string | null;
	runtimeVersion?: string | null;
	[key: string]: unknown;
};
export type Out_script_GoogleAppsScriptTypeUser = {
	photoUrl?: string | null;
	name?: string | null;
	email?: string | null;
	domain?: string | null;
	[key: string]: unknown;
};
export type Out_script_GoogleAppsScriptTypeWebAppConfig = {
	executeAs?: string | null;
	access?: string | null;
	[key: string]: unknown;
};
export type Out_script_GoogleAppsScriptTypeWebAppEntryPoint = {
	url?: string | null;
	entryPointConfig?: Out_script_GoogleAppsScriptTypeWebAppConfig | null;
	[key: string]: unknown;
};
export type Out_script_ListDeploymentsResponse = {
	deployments?: Array<Out_script_Deployment | null> | null;
	nextPageToken?: string | null;
	[key: string]: unknown;
};
export type Out_script_ListScriptProcessesResponse = {
	nextPageToken?: string | null;
	processes?: Array<Out_script_GoogleAppsScriptTypeProcess | null> | null;
	[key: string]: unknown;
};
export type Out_script_ListUserProcessesResponse = {
	nextPageToken?: string | null;
	processes?: Array<Out_script_GoogleAppsScriptTypeProcess | null> | null;
	[key: string]: unknown;
};
export type Out_script_ListVersionsResponse = {
	nextPageToken?: string | null;
	versions?: Array<Out_script_Version | null> | null;
	[key: string]: unknown;
};
export type Out_script_Metrics = {
	activeUsers?: Array<Out_script_MetricsValue | null> | null;
	failedExecutions?: Array<Out_script_MetricsValue | null> | null;
	totalExecutions?: Array<Out_script_MetricsValue | null> | null;
	[key: string]: unknown;
};
export type Out_script_MetricsValue = {
	startTime?: string | null;
	endTime?: string | null;
	value?: string | null;
	[key: string]: unknown;
};
export type Out_script_Operation = {
	error?: Out_script_Status | null;
	response?: { [key: string]: unknown | null } | null;
	done?: boolean | null;
	[key: string]: unknown;
};
export type Out_script_Project = {
	parentId?: string | null;
	updateTime?: string | null;
	createTime?: string | null;
	lastModifyUser?: Out_script_GoogleAppsScriptTypeUser | null;
	scriptId?: string | null;
	creator?: Out_script_GoogleAppsScriptTypeUser | null;
	title?: string | null;
	[key: string]: unknown;
};
export type Out_script_Status = {
	code?: number | null;
	details?: Array<{ [key: string]: unknown | null } | null> | null;
	message?: string | null;
	[key: string]: unknown;
};
export type Out_script_Version = {
	createTime?: string | null;
	scriptId?: string | null;
	versionNumber?: number | null;
	description?: string | null;
	[key: string]: unknown;
};

export type GoogleAppsScriptEndpointOutputs = {
	'deployments.create': Out_script_Deployment | null;
	'deployments.delete': Out_script_Empty;
	'deployments.get': Out_script_Deployment | null;
	'deployments.list': Out_script_ListDeploymentsResponse | null;
	'deployments.update': Out_script_Deployment | null;
	'processes.list': Out_script_ListUserProcessesResponse | null;
	'processes.listScriptProcesses': Out_script_ListScriptProcessesResponse | null;
	'projects.create': Out_script_Project | null;
	'projects.get': Out_script_Project | null;
	'projects.getContent': Out_script_Content | null;
	'projects.getMetrics': Out_script_Metrics | null;
	'projects.updateContent': Out_script_Content | null;
	'scripts.run': Out_script_Operation | null;
	'versions.create': Out_script_Version | null;
	'versions.get': Out_script_Version | null;
	'versions.list': Out_script_ListVersionsResponse | null;
};

export type OperationId = keyof GoogleAppsScriptEndpointInputs;
export {
	inputSchemas as GoogleAppsScriptEndpointInputSchemas,
	outputSchemas as GoogleAppsScriptEndpointOutputSchemas,
} from './schemas';
