import type {
	AuthTypes,
	BindEndpoints,
	CorsairEndpoint,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { NocoDBEndpointsNested } from './endpoints';
import { NocoDBOperationDefinitions } from './endpoints/operations';
import type {
	NocoDBOperationInputFor,
	NocoDBOperationKey,
	NocoDBOperationOutputFor,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { NocoDBSchema } from './schema';

export type NocoDBPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	baseUrl?: string;
	authHeader?: 'xc-token' | 'bearer';
	hooks?: InternalNocoDBPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof NocoDBEndpointsNested>;
};

export type NocoDBContext = CorsairPluginContext<
	typeof NocoDBSchema,
	NocoDBPluginOptions
>;
export type NocoDBKeyBuilderContext = KeyBuilderContext<NocoDBPluginOptions>;
export type NocoDBBoundEndpoints = BindEndpoints<typeof NocoDBEndpointsNested>;
export type NocoDBEndpoints = {
	[Key in NocoDBOperationKey]: CorsairEndpoint<
		NocoDBContext,
		NocoDBOperationInputFor<Key>,
		NocoDBOperationOutputFor<Key>
	>;
};
export type NocoDBEndpointInputs = {
	[Key in NocoDBOperationKey]: NocoDBOperationInputFor<Key>;
};
export type NocoDBEndpointOutputs = {
	[Key in NocoDBOperationKey]: NocoDBOperationOutputFor<Key>;
};

export const nocoDBEndpointSchemas = {
	workspacesList: {
		input: NocoDBOperationDefinitions.workspacesList.inputSchema,
		output: NocoDBOperationDefinitions.workspacesList.outputSchema,
	},
	workspaceCreate: {
		input: NocoDBOperationDefinitions.workspaceCreate.inputSchema,
		output: NocoDBOperationDefinitions.workspaceCreate.outputSchema,
	},
	workspaceRead: {
		input: NocoDBOperationDefinitions.workspaceRead.inputSchema,
		output: NocoDBOperationDefinitions.workspaceRead.outputSchema,
	},
	workspaceUpdate: {
		input: NocoDBOperationDefinitions.workspaceUpdate.inputSchema,
		output: NocoDBOperationDefinitions.workspaceUpdate.outputSchema,
	},
	workspaceDelete: {
		input: NocoDBOperationDefinitions.workspaceDelete.inputSchema,
		output: NocoDBOperationDefinitions.workspaceDelete.outputSchema,
	},
	basesList: {
		input: NocoDBOperationDefinitions.basesList.inputSchema,
		output: NocoDBOperationDefinitions.basesList.outputSchema,
	},
	baseCreate: {
		input: NocoDBOperationDefinitions.baseCreate.inputSchema,
		output: NocoDBOperationDefinitions.baseCreate.outputSchema,
	},
	workspaceMembersRead: {
		input: NocoDBOperationDefinitions.workspaceMembersRead.inputSchema,
		output: NocoDBOperationDefinitions.workspaceMembersRead.outputSchema,
	},
	workspaceMembersInvite: {
		input: NocoDBOperationDefinitions.workspaceMembersInvite.inputSchema,
		output: NocoDBOperationDefinitions.workspaceMembersInvite.outputSchema,
	},
	workspaceMembersUpdate: {
		input: NocoDBOperationDefinitions.workspaceMembersUpdate.inputSchema,
		output: NocoDBOperationDefinitions.workspaceMembersUpdate.outputSchema,
	},
	workspaceMembersDelete: {
		input: NocoDBOperationDefinitions.workspaceMembersDelete.inputSchema,
		output: NocoDBOperationDefinitions.workspaceMembersDelete.outputSchema,
	},
	baseRead: {
		input: NocoDBOperationDefinitions.baseRead.inputSchema,
		output: NocoDBOperationDefinitions.baseRead.outputSchema,
	},
	baseUpdate: {
		input: NocoDBOperationDefinitions.baseUpdate.inputSchema,
		output: NocoDBOperationDefinitions.baseUpdate.outputSchema,
	},
	baseDelete: {
		input: NocoDBOperationDefinitions.baseDelete.inputSchema,
		output: NocoDBOperationDefinitions.baseDelete.outputSchema,
	},
	tablesList: {
		input: NocoDBOperationDefinitions.tablesList.inputSchema,
		output: NocoDBOperationDefinitions.tablesList.outputSchema,
	},
	tableCreate: {
		input: NocoDBOperationDefinitions.tableCreate.inputSchema,
		output: NocoDBOperationDefinitions.tableCreate.outputSchema,
	},
	tableRead: {
		input: NocoDBOperationDefinitions.tableRead.inputSchema,
		output: NocoDBOperationDefinitions.tableRead.outputSchema,
	},
	tableUpdate: {
		input: NocoDBOperationDefinitions.tableUpdate.inputSchema,
		output: NocoDBOperationDefinitions.tableUpdate.outputSchema,
	},
	tableDelete: {
		input: NocoDBOperationDefinitions.tableDelete.inputSchema,
		output: NocoDBOperationDefinitions.tableDelete.outputSchema,
	},
	viewsList: {
		input: NocoDBOperationDefinitions.viewsList.inputSchema,
		output: NocoDBOperationDefinitions.viewsList.outputSchema,
	},
	viewCreate: {
		input: NocoDBOperationDefinitions.viewCreate.inputSchema,
		output: NocoDBOperationDefinitions.viewCreate.outputSchema,
	},
	fieldCreate: {
		input: NocoDBOperationDefinitions.fieldCreate.inputSchema,
		output: NocoDBOperationDefinitions.fieldCreate.outputSchema,
	},
	fieldRead: {
		input: NocoDBOperationDefinitions.fieldRead.inputSchema,
		output: NocoDBOperationDefinitions.fieldRead.outputSchema,
	},
	fieldUpdate: {
		input: NocoDBOperationDefinitions.fieldUpdate.inputSchema,
		output: NocoDBOperationDefinitions.fieldUpdate.outputSchema,
	},
	fieldDelete: {
		input: NocoDBOperationDefinitions.fieldDelete.inputSchema,
		output: NocoDBOperationDefinitions.fieldDelete.outputSchema,
	},
	fieldOptionsCreate: {
		input: NocoDBOperationDefinitions.fieldOptionsCreate.inputSchema,
		output: NocoDBOperationDefinitions.fieldOptionsCreate.outputSchema,
	},
	fieldOptionsDelete: {
		input: NocoDBOperationDefinitions.fieldOptionsDelete.inputSchema,
		output: NocoDBOperationDefinitions.fieldOptionsDelete.outputSchema,
	},
	viewRead: {
		input: NocoDBOperationDefinitions.viewRead.inputSchema,
		output: NocoDBOperationDefinitions.viewRead.outputSchema,
	},
	viewUpdate: {
		input: NocoDBOperationDefinitions.viewUpdate.inputSchema,
		output: NocoDBOperationDefinitions.viewUpdate.outputSchema,
	},
	viewDelete: {
		input: NocoDBOperationDefinitions.viewDelete.inputSchema,
		output: NocoDBOperationDefinitions.viewDelete.outputSchema,
	},
	viewFiltersList: {
		input: NocoDBOperationDefinitions.viewFiltersList.inputSchema,
		output: NocoDBOperationDefinitions.viewFiltersList.outputSchema,
	},
	viewFilterCreate: {
		input: NocoDBOperationDefinitions.viewFilterCreate.inputSchema,
		output: NocoDBOperationDefinitions.viewFilterCreate.outputSchema,
	},
	viewFilterReplace: {
		input: NocoDBOperationDefinitions.viewFilterReplace.inputSchema,
		output: NocoDBOperationDefinitions.viewFilterReplace.outputSchema,
	},
	viewFilterUpdate: {
		input: NocoDBOperationDefinitions.viewFilterUpdate.inputSchema,
		output: NocoDBOperationDefinitions.viewFilterUpdate.outputSchema,
	},
	viewFilterDelete: {
		input: NocoDBOperationDefinitions.viewFilterDelete.inputSchema,
		output: NocoDBOperationDefinitions.viewFilterDelete.outputSchema,
	},
	viewSortsList: {
		input: NocoDBOperationDefinitions.viewSortsList.inputSchema,
		output: NocoDBOperationDefinitions.viewSortsList.outputSchema,
	},
	viewSortCreate: {
		input: NocoDBOperationDefinitions.viewSortCreate.inputSchema,
		output: NocoDBOperationDefinitions.viewSortCreate.outputSchema,
	},
	viewSortUpdate: {
		input: NocoDBOperationDefinitions.viewSortUpdate.inputSchema,
		output: NocoDBOperationDefinitions.viewSortUpdate.outputSchema,
	},
	viewSortDelete: {
		input: NocoDBOperationDefinitions.viewSortDelete.inputSchema,
		output: NocoDBOperationDefinitions.viewSortDelete.outputSchema,
	},
	baseMembersList: {
		input: NocoDBOperationDefinitions.baseMembersList.inputSchema,
		output: NocoDBOperationDefinitions.baseMembersList.outputSchema,
	},
	baseMembersInvite: {
		input: NocoDBOperationDefinitions.baseMembersInvite.inputSchema,
		output: NocoDBOperationDefinitions.baseMembersInvite.outputSchema,
	},
	baseMembersUpdate: {
		input: NocoDBOperationDefinitions.baseMembersUpdate.inputSchema,
		output: NocoDBOperationDefinitions.baseMembersUpdate.outputSchema,
	},
	baseMembersDelete: {
		input: NocoDBOperationDefinitions.baseMembersDelete.inputSchema,
		output: NocoDBOperationDefinitions.baseMembersDelete.outputSchema,
	},
	permissionsList: {
		input: NocoDBOperationDefinitions.permissionsList.inputSchema,
		output: NocoDBOperationDefinitions.permissionsList.outputSchema,
	},
	permissionSet: {
		input: NocoDBOperationDefinitions.permissionSet.inputSchema,
		output: NocoDBOperationDefinitions.permissionSet.outputSchema,
	},
	permissionDelete: {
		input: NocoDBOperationDefinitions.permissionDelete.inputSchema,
		output: NocoDBOperationDefinitions.permissionDelete.outputSchema,
	},
	scriptsList: {
		input: NocoDBOperationDefinitions.scriptsList.inputSchema,
		output: NocoDBOperationDefinitions.scriptsList.outputSchema,
	},
	scriptCreate: {
		input: NocoDBOperationDefinitions.scriptCreate.inputSchema,
		output: NocoDBOperationDefinitions.scriptCreate.outputSchema,
	},
	scriptRead: {
		input: NocoDBOperationDefinitions.scriptRead.inputSchema,
		output: NocoDBOperationDefinitions.scriptRead.outputSchema,
	},
	scriptUpdate: {
		input: NocoDBOperationDefinitions.scriptUpdate.inputSchema,
		output: NocoDBOperationDefinitions.scriptUpdate.outputSchema,
	},
	scriptDelete: {
		input: NocoDBOperationDefinitions.scriptDelete.inputSchema,
		output: NocoDBOperationDefinitions.scriptDelete.outputSchema,
	},
	dashboardsList: {
		input: NocoDBOperationDefinitions.dashboardsList.inputSchema,
		output: NocoDBOperationDefinitions.dashboardsList.outputSchema,
	},
	dashboardCreate: {
		input: NocoDBOperationDefinitions.dashboardCreate.inputSchema,
		output: NocoDBOperationDefinitions.dashboardCreate.outputSchema,
	},
	dashboardRead: {
		input: NocoDBOperationDefinitions.dashboardRead.inputSchema,
		output: NocoDBOperationDefinitions.dashboardRead.outputSchema,
	},
	dashboardUpdate: {
		input: NocoDBOperationDefinitions.dashboardUpdate.inputSchema,
		output: NocoDBOperationDefinitions.dashboardUpdate.outputSchema,
	},
	dashboardDelete: {
		input: NocoDBOperationDefinitions.dashboardDelete.inputSchema,
		output: NocoDBOperationDefinitions.dashboardDelete.outputSchema,
	},
	dashboardDataRead: {
		input: NocoDBOperationDefinitions.dashboardDataRead.inputSchema,
		output: NocoDBOperationDefinitions.dashboardDataRead.outputSchema,
	},
	widgetsList: {
		input: NocoDBOperationDefinitions.widgetsList.inputSchema,
		output: NocoDBOperationDefinitions.widgetsList.outputSchema,
	},
	widgetCreate: {
		input: NocoDBOperationDefinitions.widgetCreate.inputSchema,
		output: NocoDBOperationDefinitions.widgetCreate.outputSchema,
	},
	widgetRead: {
		input: NocoDBOperationDefinitions.widgetRead.inputSchema,
		output: NocoDBOperationDefinitions.widgetRead.outputSchema,
	},
	widgetUpdate: {
		input: NocoDBOperationDefinitions.widgetUpdate.inputSchema,
		output: NocoDBOperationDefinitions.widgetUpdate.outputSchema,
	},
	widgetDelete: {
		input: NocoDBOperationDefinitions.widgetDelete.inputSchema,
		output: NocoDBOperationDefinitions.widgetDelete.outputSchema,
	},
	widgetDataRead: {
		input: NocoDBOperationDefinitions.widgetDataRead.inputSchema,
		output: NocoDBOperationDefinitions.widgetDataRead.outputSchema,
	},
	workflowsList: {
		input: NocoDBOperationDefinitions.workflowsList.inputSchema,
		output: NocoDBOperationDefinitions.workflowsList.outputSchema,
	},
	workflowRead: {
		input: NocoDBOperationDefinitions.workflowRead.inputSchema,
		output: NocoDBOperationDefinitions.workflowRead.outputSchema,
	},
	workflowExecute: {
		input: NocoDBOperationDefinitions.workflowExecute.inputSchema,
		output: NocoDBOperationDefinitions.workflowExecute.outputSchema,
	},
	workflowExecutionsList: {
		input: NocoDBOperationDefinitions.workflowExecutionsList.inputSchema,
		output: NocoDBOperationDefinitions.workflowExecutionsList.outputSchema,
	},
	workflowExecutionRead: {
		input: NocoDBOperationDefinitions.workflowExecutionRead.inputSchema,
		output: NocoDBOperationDefinitions.workflowExecutionRead.outputSchema,
	},
	dbDataTableRowList: {
		input: NocoDBOperationDefinitions.dbDataTableRowList.inputSchema,
		output: NocoDBOperationDefinitions.dbDataTableRowList.outputSchema,
	},
	dbDataTableRowCreate: {
		input: NocoDBOperationDefinitions.dbDataTableRowCreate.inputSchema,
		output: NocoDBOperationDefinitions.dbDataTableRowCreate.outputSchema,
	},
	dbDataTableRowUpdate: {
		input: NocoDBOperationDefinitions.dbDataTableRowUpdate.inputSchema,
		output: NocoDBOperationDefinitions.dbDataTableRowUpdate.outputSchema,
	},
	dbDataTableRowDelete: {
		input: NocoDBOperationDefinitions.dbDataTableRowDelete.inputSchema,
		output: NocoDBOperationDefinitions.dbDataTableRowDelete.outputSchema,
	},
	dbDataTableRowUpsert: {
		input: NocoDBOperationDefinitions.dbDataTableRowUpsert.inputSchema,
		output: NocoDBOperationDefinitions.dbDataTableRowUpsert.outputSchema,
	},
	dbDataTableRowRead: {
		input: NocoDBOperationDefinitions.dbDataTableRowRead.inputSchema,
		output: NocoDBOperationDefinitions.dbDataTableRowRead.outputSchema,
	},
	dbDataTableRowAttachmentUpload: {
		input:
			NocoDBOperationDefinitions.dbDataTableRowAttachmentUpload.inputSchema,
		output:
			NocoDBOperationDefinitions.dbDataTableRowAttachmentUpload.outputSchema,
	},
	dbDataTableRowCount: {
		input: NocoDBOperationDefinitions.dbDataTableRowCount.inputSchema,
		output: NocoDBOperationDefinitions.dbDataTableRowCount.outputSchema,
	},
	dbDataTableRowNestedList: {
		input: NocoDBOperationDefinitions.dbDataTableRowNestedList.inputSchema,
		output: NocoDBOperationDefinitions.dbDataTableRowNestedList.outputSchema,
	},
	dbDataTableRowNestedLink: {
		input: NocoDBOperationDefinitions.dbDataTableRowNestedLink.inputSchema,
		output: NocoDBOperationDefinitions.dbDataTableRowNestedLink.outputSchema,
	},
	dbDataTableRowNestedUnlink: {
		input: NocoDBOperationDefinitions.dbDataTableRowNestedUnlink.inputSchema,
		output: NocoDBOperationDefinitions.dbDataTableRowNestedUnlink.outputSchema,
	},
	triggerAction: {
		input: NocoDBOperationDefinitions.triggerAction.inputSchema,
		output: NocoDBOperationDefinitions.triggerAction.outputSchema,
	},
	teamsList: {
		input: NocoDBOperationDefinitions.teamsList.inputSchema,
		output: NocoDBOperationDefinitions.teamsList.outputSchema,
	},
	teamsCreate: {
		input: NocoDBOperationDefinitions.teamsCreate.inputSchema,
		output: NocoDBOperationDefinitions.teamsCreate.outputSchema,
	},
	teamsRead: {
		input: NocoDBOperationDefinitions.teamsRead.inputSchema,
		output: NocoDBOperationDefinitions.teamsRead.outputSchema,
	},
	teamsUpdate: {
		input: NocoDBOperationDefinitions.teamsUpdate.inputSchema,
		output: NocoDBOperationDefinitions.teamsUpdate.outputSchema,
	},
	teamsDelete: {
		input: NocoDBOperationDefinitions.teamsDelete.inputSchema,
		output: NocoDBOperationDefinitions.teamsDelete.outputSchema,
	},
	teamsMembersAdd: {
		input: NocoDBOperationDefinitions.teamsMembersAdd.inputSchema,
		output: NocoDBOperationDefinitions.teamsMembersAdd.outputSchema,
	},
	teamsMembersRemove: {
		input: NocoDBOperationDefinitions.teamsMembersRemove.inputSchema,
		output: NocoDBOperationDefinitions.teamsMembersRemove.outputSchema,
	},
	teamsMembersUpdate: {
		input: NocoDBOperationDefinitions.teamsMembersUpdate.inputSchema,
		output: NocoDBOperationDefinitions.teamsMembersUpdate.outputSchema,
	},
	environmentsList: {
		input: NocoDBOperationDefinitions.environmentsList.inputSchema,
		output: NocoDBOperationDefinitions.environmentsList.outputSchema,
	},
	environmentsCreate: {
		input: NocoDBOperationDefinitions.environmentsCreate.inputSchema,
		output: NocoDBOperationDefinitions.environmentsCreate.outputSchema,
	},
	environmentsUpdate: {
		input: NocoDBOperationDefinitions.environmentsUpdate.inputSchema,
		output: NocoDBOperationDefinitions.environmentsUpdate.outputSchema,
	},
	environmentsDelete: {
		input: NocoDBOperationDefinitions.environmentsDelete.inputSchema,
		output: NocoDBOperationDefinitions.environmentsDelete.outputSchema,
	},
	orgEnvironmentsList: {
		input: NocoDBOperationDefinitions.orgEnvironmentsList.inputSchema,
		output: NocoDBOperationDefinitions.orgEnvironmentsList.outputSchema,
	},
	orgEnvironmentsCreate: {
		input: NocoDBOperationDefinitions.orgEnvironmentsCreate.inputSchema,
		output: NocoDBOperationDefinitions.orgEnvironmentsCreate.outputSchema,
	},
	orgEnvironmentsUpdate: {
		input: NocoDBOperationDefinitions.orgEnvironmentsUpdate.inputSchema,
		output: NocoDBOperationDefinitions.orgEnvironmentsUpdate.outputSchema,
	},
	orgEnvironmentsDelete: {
		input: NocoDBOperationDefinitions.orgEnvironmentsDelete.inputSchema,
		output: NocoDBOperationDefinitions.orgEnvironmentsDelete.outputSchema,
	},
	feedbackSubmit: {
		input: NocoDBOperationDefinitions.feedbackSubmit.inputSchema,
		output: NocoDBOperationDefinitions.feedbackSubmit.outputSchema,
	},
	tokensList: {
		input: NocoDBOperationDefinitions.tokensList.inputSchema,
		output: NocoDBOperationDefinitions.tokensList.outputSchema,
	},
	tokensCreate: {
		input: NocoDBOperationDefinitions.tokensCreate.inputSchema,
		output: NocoDBOperationDefinitions.tokensCreate.outputSchema,
	},
	tokensUpdate: {
		input: NocoDBOperationDefinitions.tokensUpdate.inputSchema,
		output: NocoDBOperationDefinitions.tokensUpdate.outputSchema,
	},
	tokensDelete: {
		input: NocoDBOperationDefinitions.tokensDelete.inputSchema,
		output: NocoDBOperationDefinitions.tokensDelete.outputSchema,
	},
	commentsList: {
		input: NocoDBOperationDefinitions.commentsList.inputSchema,
		output: NocoDBOperationDefinitions.commentsList.outputSchema,
	},
	commentsCreate: {
		input: NocoDBOperationDefinitions.commentsCreate.inputSchema,
		output: NocoDBOperationDefinitions.commentsCreate.outputSchema,
	},
	commentsUpdate: {
		input: NocoDBOperationDefinitions.commentsUpdate.inputSchema,
		output: NocoDBOperationDefinitions.commentsUpdate.outputSchema,
	},
	commentsDelete: {
		input: NocoDBOperationDefinitions.commentsDelete.inputSchema,
		output: NocoDBOperationDefinitions.commentsDelete.outputSchema,
	},
	commentsResolve: {
		input: NocoDBOperationDefinitions.commentsResolve.inputSchema,
		output: NocoDBOperationDefinitions.commentsResolve.outputSchema,
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof NocoDBEndpointsNested
>;

const defaultAuthType: AuthTypes = 'api_key' as const;
export const nocoDBEndpointMeta = {
	workspacesList: {
		riskLevel: NocoDBOperationDefinitions.workspacesList.riskLevel,
		description: NocoDBOperationDefinitions.workspacesList.description,
	},
	workspaceCreate: {
		riskLevel: NocoDBOperationDefinitions.workspaceCreate.riskLevel,
		description: NocoDBOperationDefinitions.workspaceCreate.description,
	},
	workspaceRead: {
		riskLevel: NocoDBOperationDefinitions.workspaceRead.riskLevel,
		description: NocoDBOperationDefinitions.workspaceRead.description,
	},
	workspaceUpdate: {
		riskLevel: NocoDBOperationDefinitions.workspaceUpdate.riskLevel,
		description: NocoDBOperationDefinitions.workspaceUpdate.description,
	},
	workspaceDelete: {
		riskLevel: NocoDBOperationDefinitions.workspaceDelete.riskLevel,
		description: NocoDBOperationDefinitions.workspaceDelete.description,
	},
	basesList: {
		riskLevel: NocoDBOperationDefinitions.basesList.riskLevel,
		description: NocoDBOperationDefinitions.basesList.description,
	},
	baseCreate: {
		riskLevel: NocoDBOperationDefinitions.baseCreate.riskLevel,
		description: NocoDBOperationDefinitions.baseCreate.description,
	},
	workspaceMembersRead: {
		riskLevel: NocoDBOperationDefinitions.workspaceMembersRead.riskLevel,
		description: NocoDBOperationDefinitions.workspaceMembersRead.description,
	},
	workspaceMembersInvite: {
		riskLevel: NocoDBOperationDefinitions.workspaceMembersInvite.riskLevel,
		description: NocoDBOperationDefinitions.workspaceMembersInvite.description,
	},
	workspaceMembersUpdate: {
		riskLevel: NocoDBOperationDefinitions.workspaceMembersUpdate.riskLevel,
		description: NocoDBOperationDefinitions.workspaceMembersUpdate.description,
	},
	workspaceMembersDelete: {
		riskLevel: NocoDBOperationDefinitions.workspaceMembersDelete.riskLevel,
		description: NocoDBOperationDefinitions.workspaceMembersDelete.description,
	},
	baseRead: {
		riskLevel: NocoDBOperationDefinitions.baseRead.riskLevel,
		description: NocoDBOperationDefinitions.baseRead.description,
	},
	baseUpdate: {
		riskLevel: NocoDBOperationDefinitions.baseUpdate.riskLevel,
		description: NocoDBOperationDefinitions.baseUpdate.description,
	},
	baseDelete: {
		riskLevel: NocoDBOperationDefinitions.baseDelete.riskLevel,
		description: NocoDBOperationDefinitions.baseDelete.description,
	},
	tablesList: {
		riskLevel: NocoDBOperationDefinitions.tablesList.riskLevel,
		description: NocoDBOperationDefinitions.tablesList.description,
	},
	tableCreate: {
		riskLevel: NocoDBOperationDefinitions.tableCreate.riskLevel,
		description: NocoDBOperationDefinitions.tableCreate.description,
	},
	tableRead: {
		riskLevel: NocoDBOperationDefinitions.tableRead.riskLevel,
		description: NocoDBOperationDefinitions.tableRead.description,
	},
	tableUpdate: {
		riskLevel: NocoDBOperationDefinitions.tableUpdate.riskLevel,
		description: NocoDBOperationDefinitions.tableUpdate.description,
	},
	tableDelete: {
		riskLevel: NocoDBOperationDefinitions.tableDelete.riskLevel,
		description: NocoDBOperationDefinitions.tableDelete.description,
	},
	viewsList: {
		riskLevel: NocoDBOperationDefinitions.viewsList.riskLevel,
		description: NocoDBOperationDefinitions.viewsList.description,
	},
	viewCreate: {
		riskLevel: NocoDBOperationDefinitions.viewCreate.riskLevel,
		description: NocoDBOperationDefinitions.viewCreate.description,
	},
	fieldCreate: {
		riskLevel: NocoDBOperationDefinitions.fieldCreate.riskLevel,
		description: NocoDBOperationDefinitions.fieldCreate.description,
	},
	fieldRead: {
		riskLevel: NocoDBOperationDefinitions.fieldRead.riskLevel,
		description: NocoDBOperationDefinitions.fieldRead.description,
	},
	fieldUpdate: {
		riskLevel: NocoDBOperationDefinitions.fieldUpdate.riskLevel,
		description: NocoDBOperationDefinitions.fieldUpdate.description,
	},
	fieldDelete: {
		riskLevel: NocoDBOperationDefinitions.fieldDelete.riskLevel,
		description: NocoDBOperationDefinitions.fieldDelete.description,
	},
	fieldOptionsCreate: {
		riskLevel: NocoDBOperationDefinitions.fieldOptionsCreate.riskLevel,
		description: NocoDBOperationDefinitions.fieldOptionsCreate.description,
	},
	fieldOptionsDelete: {
		riskLevel: NocoDBOperationDefinitions.fieldOptionsDelete.riskLevel,
		description: NocoDBOperationDefinitions.fieldOptionsDelete.description,
	},
	viewRead: {
		riskLevel: NocoDBOperationDefinitions.viewRead.riskLevel,
		description: NocoDBOperationDefinitions.viewRead.description,
	},
	viewUpdate: {
		riskLevel: NocoDBOperationDefinitions.viewUpdate.riskLevel,
		description: NocoDBOperationDefinitions.viewUpdate.description,
	},
	viewDelete: {
		riskLevel: NocoDBOperationDefinitions.viewDelete.riskLevel,
		description: NocoDBOperationDefinitions.viewDelete.description,
	},
	viewFiltersList: {
		riskLevel: NocoDBOperationDefinitions.viewFiltersList.riskLevel,
		description: NocoDBOperationDefinitions.viewFiltersList.description,
	},
	viewFilterCreate: {
		riskLevel: NocoDBOperationDefinitions.viewFilterCreate.riskLevel,
		description: NocoDBOperationDefinitions.viewFilterCreate.description,
	},
	viewFilterReplace: {
		riskLevel: NocoDBOperationDefinitions.viewFilterReplace.riskLevel,
		description: NocoDBOperationDefinitions.viewFilterReplace.description,
	},
	viewFilterUpdate: {
		riskLevel: NocoDBOperationDefinitions.viewFilterUpdate.riskLevel,
		description: NocoDBOperationDefinitions.viewFilterUpdate.description,
	},
	viewFilterDelete: {
		riskLevel: NocoDBOperationDefinitions.viewFilterDelete.riskLevel,
		description: NocoDBOperationDefinitions.viewFilterDelete.description,
	},
	viewSortsList: {
		riskLevel: NocoDBOperationDefinitions.viewSortsList.riskLevel,
		description: NocoDBOperationDefinitions.viewSortsList.description,
	},
	viewSortCreate: {
		riskLevel: NocoDBOperationDefinitions.viewSortCreate.riskLevel,
		description: NocoDBOperationDefinitions.viewSortCreate.description,
	},
	viewSortUpdate: {
		riskLevel: NocoDBOperationDefinitions.viewSortUpdate.riskLevel,
		description: NocoDBOperationDefinitions.viewSortUpdate.description,
	},
	viewSortDelete: {
		riskLevel: NocoDBOperationDefinitions.viewSortDelete.riskLevel,
		description: NocoDBOperationDefinitions.viewSortDelete.description,
	},
	baseMembersList: {
		riskLevel: NocoDBOperationDefinitions.baseMembersList.riskLevel,
		description: NocoDBOperationDefinitions.baseMembersList.description,
	},
	baseMembersInvite: {
		riskLevel: NocoDBOperationDefinitions.baseMembersInvite.riskLevel,
		description: NocoDBOperationDefinitions.baseMembersInvite.description,
	},
	baseMembersUpdate: {
		riskLevel: NocoDBOperationDefinitions.baseMembersUpdate.riskLevel,
		description: NocoDBOperationDefinitions.baseMembersUpdate.description,
	},
	baseMembersDelete: {
		riskLevel: NocoDBOperationDefinitions.baseMembersDelete.riskLevel,
		description: NocoDBOperationDefinitions.baseMembersDelete.description,
	},
	permissionsList: {
		riskLevel: NocoDBOperationDefinitions.permissionsList.riskLevel,
		description: NocoDBOperationDefinitions.permissionsList.description,
	},
	permissionSet: {
		riskLevel: NocoDBOperationDefinitions.permissionSet.riskLevel,
		description: NocoDBOperationDefinitions.permissionSet.description,
	},
	permissionDelete: {
		riskLevel: NocoDBOperationDefinitions.permissionDelete.riskLevel,
		description: NocoDBOperationDefinitions.permissionDelete.description,
	},
	scriptsList: {
		riskLevel: NocoDBOperationDefinitions.scriptsList.riskLevel,
		description: NocoDBOperationDefinitions.scriptsList.description,
	},
	scriptCreate: {
		riskLevel: NocoDBOperationDefinitions.scriptCreate.riskLevel,
		description: NocoDBOperationDefinitions.scriptCreate.description,
	},
	scriptRead: {
		riskLevel: NocoDBOperationDefinitions.scriptRead.riskLevel,
		description: NocoDBOperationDefinitions.scriptRead.description,
	},
	scriptUpdate: {
		riskLevel: NocoDBOperationDefinitions.scriptUpdate.riskLevel,
		description: NocoDBOperationDefinitions.scriptUpdate.description,
	},
	scriptDelete: {
		riskLevel: NocoDBOperationDefinitions.scriptDelete.riskLevel,
		description: NocoDBOperationDefinitions.scriptDelete.description,
	},
	dashboardsList: {
		riskLevel: NocoDBOperationDefinitions.dashboardsList.riskLevel,
		description: NocoDBOperationDefinitions.dashboardsList.description,
	},
	dashboardCreate: {
		riskLevel: NocoDBOperationDefinitions.dashboardCreate.riskLevel,
		description: NocoDBOperationDefinitions.dashboardCreate.description,
	},
	dashboardRead: {
		riskLevel: NocoDBOperationDefinitions.dashboardRead.riskLevel,
		description: NocoDBOperationDefinitions.dashboardRead.description,
	},
	dashboardUpdate: {
		riskLevel: NocoDBOperationDefinitions.dashboardUpdate.riskLevel,
		description: NocoDBOperationDefinitions.dashboardUpdate.description,
	},
	dashboardDelete: {
		riskLevel: NocoDBOperationDefinitions.dashboardDelete.riskLevel,
		description: NocoDBOperationDefinitions.dashboardDelete.description,
	},
	dashboardDataRead: {
		riskLevel: NocoDBOperationDefinitions.dashboardDataRead.riskLevel,
		description: NocoDBOperationDefinitions.dashboardDataRead.description,
	},
	widgetsList: {
		riskLevel: NocoDBOperationDefinitions.widgetsList.riskLevel,
		description: NocoDBOperationDefinitions.widgetsList.description,
	},
	widgetCreate: {
		riskLevel: NocoDBOperationDefinitions.widgetCreate.riskLevel,
		description: NocoDBOperationDefinitions.widgetCreate.description,
	},
	widgetRead: {
		riskLevel: NocoDBOperationDefinitions.widgetRead.riskLevel,
		description: NocoDBOperationDefinitions.widgetRead.description,
	},
	widgetUpdate: {
		riskLevel: NocoDBOperationDefinitions.widgetUpdate.riskLevel,
		description: NocoDBOperationDefinitions.widgetUpdate.description,
	},
	widgetDelete: {
		riskLevel: NocoDBOperationDefinitions.widgetDelete.riskLevel,
		description: NocoDBOperationDefinitions.widgetDelete.description,
	},
	widgetDataRead: {
		riskLevel: NocoDBOperationDefinitions.widgetDataRead.riskLevel,
		description: NocoDBOperationDefinitions.widgetDataRead.description,
	},
	workflowsList: {
		riskLevel: NocoDBOperationDefinitions.workflowsList.riskLevel,
		description: NocoDBOperationDefinitions.workflowsList.description,
	},
	workflowRead: {
		riskLevel: NocoDBOperationDefinitions.workflowRead.riskLevel,
		description: NocoDBOperationDefinitions.workflowRead.description,
	},
	workflowExecute: {
		riskLevel: NocoDBOperationDefinitions.workflowExecute.riskLevel,
		description: NocoDBOperationDefinitions.workflowExecute.description,
	},
	workflowExecutionsList: {
		riskLevel: NocoDBOperationDefinitions.workflowExecutionsList.riskLevel,
		description: NocoDBOperationDefinitions.workflowExecutionsList.description,
	},
	workflowExecutionRead: {
		riskLevel: NocoDBOperationDefinitions.workflowExecutionRead.riskLevel,
		description: NocoDBOperationDefinitions.workflowExecutionRead.description,
	},
	dbDataTableRowList: {
		riskLevel: NocoDBOperationDefinitions.dbDataTableRowList.riskLevel,
		description: NocoDBOperationDefinitions.dbDataTableRowList.description,
	},
	dbDataTableRowCreate: {
		riskLevel: NocoDBOperationDefinitions.dbDataTableRowCreate.riskLevel,
		description: NocoDBOperationDefinitions.dbDataTableRowCreate.description,
	},
	dbDataTableRowUpdate: {
		riskLevel: NocoDBOperationDefinitions.dbDataTableRowUpdate.riskLevel,
		description: NocoDBOperationDefinitions.dbDataTableRowUpdate.description,
	},
	dbDataTableRowDelete: {
		riskLevel: NocoDBOperationDefinitions.dbDataTableRowDelete.riskLevel,
		description: NocoDBOperationDefinitions.dbDataTableRowDelete.description,
	},
	dbDataTableRowUpsert: {
		riskLevel: NocoDBOperationDefinitions.dbDataTableRowUpsert.riskLevel,
		description: NocoDBOperationDefinitions.dbDataTableRowUpsert.description,
	},
	dbDataTableRowRead: {
		riskLevel: NocoDBOperationDefinitions.dbDataTableRowRead.riskLevel,
		description: NocoDBOperationDefinitions.dbDataTableRowRead.description,
	},
	dbDataTableRowAttachmentUpload: {
		riskLevel:
			NocoDBOperationDefinitions.dbDataTableRowAttachmentUpload.riskLevel,
		description:
			NocoDBOperationDefinitions.dbDataTableRowAttachmentUpload.description,
	},
	dbDataTableRowCount: {
		riskLevel: NocoDBOperationDefinitions.dbDataTableRowCount.riskLevel,
		description: NocoDBOperationDefinitions.dbDataTableRowCount.description,
	},
	dbDataTableRowNestedList: {
		riskLevel: NocoDBOperationDefinitions.dbDataTableRowNestedList.riskLevel,
		description:
			NocoDBOperationDefinitions.dbDataTableRowNestedList.description,
	},
	dbDataTableRowNestedLink: {
		riskLevel: NocoDBOperationDefinitions.dbDataTableRowNestedLink.riskLevel,
		description:
			NocoDBOperationDefinitions.dbDataTableRowNestedLink.description,
	},
	dbDataTableRowNestedUnlink: {
		riskLevel: NocoDBOperationDefinitions.dbDataTableRowNestedUnlink.riskLevel,
		description:
			NocoDBOperationDefinitions.dbDataTableRowNestedUnlink.description,
	},
	triggerAction: {
		riskLevel: NocoDBOperationDefinitions.triggerAction.riskLevel,
		description: NocoDBOperationDefinitions.triggerAction.description,
	},
	teamsList: {
		riskLevel: NocoDBOperationDefinitions.teamsList.riskLevel,
		description: NocoDBOperationDefinitions.teamsList.description,
	},
	teamsCreate: {
		riskLevel: NocoDBOperationDefinitions.teamsCreate.riskLevel,
		description: NocoDBOperationDefinitions.teamsCreate.description,
	},
	teamsRead: {
		riskLevel: NocoDBOperationDefinitions.teamsRead.riskLevel,
		description: NocoDBOperationDefinitions.teamsRead.description,
	},
	teamsUpdate: {
		riskLevel: NocoDBOperationDefinitions.teamsUpdate.riskLevel,
		description: NocoDBOperationDefinitions.teamsUpdate.description,
	},
	teamsDelete: {
		riskLevel: NocoDBOperationDefinitions.teamsDelete.riskLevel,
		description: NocoDBOperationDefinitions.teamsDelete.description,
	},
	teamsMembersAdd: {
		riskLevel: NocoDBOperationDefinitions.teamsMembersAdd.riskLevel,
		description: NocoDBOperationDefinitions.teamsMembersAdd.description,
	},
	teamsMembersRemove: {
		riskLevel: NocoDBOperationDefinitions.teamsMembersRemove.riskLevel,
		description: NocoDBOperationDefinitions.teamsMembersRemove.description,
	},
	teamsMembersUpdate: {
		riskLevel: NocoDBOperationDefinitions.teamsMembersUpdate.riskLevel,
		description: NocoDBOperationDefinitions.teamsMembersUpdate.description,
	},
	environmentsList: {
		riskLevel: NocoDBOperationDefinitions.environmentsList.riskLevel,
		description: NocoDBOperationDefinitions.environmentsList.description,
	},
	environmentsCreate: {
		riskLevel: NocoDBOperationDefinitions.environmentsCreate.riskLevel,
		description: NocoDBOperationDefinitions.environmentsCreate.description,
	},
	environmentsUpdate: {
		riskLevel: NocoDBOperationDefinitions.environmentsUpdate.riskLevel,
		description: NocoDBOperationDefinitions.environmentsUpdate.description,
	},
	environmentsDelete: {
		riskLevel: NocoDBOperationDefinitions.environmentsDelete.riskLevel,
		description: NocoDBOperationDefinitions.environmentsDelete.description,
	},
	orgEnvironmentsList: {
		riskLevel: NocoDBOperationDefinitions.orgEnvironmentsList.riskLevel,
		description: NocoDBOperationDefinitions.orgEnvironmentsList.description,
	},
	orgEnvironmentsCreate: {
		riskLevel: NocoDBOperationDefinitions.orgEnvironmentsCreate.riskLevel,
		description: NocoDBOperationDefinitions.orgEnvironmentsCreate.description,
	},
	orgEnvironmentsUpdate: {
		riskLevel: NocoDBOperationDefinitions.orgEnvironmentsUpdate.riskLevel,
		description: NocoDBOperationDefinitions.orgEnvironmentsUpdate.description,
	},
	orgEnvironmentsDelete: {
		riskLevel: NocoDBOperationDefinitions.orgEnvironmentsDelete.riskLevel,
		description: NocoDBOperationDefinitions.orgEnvironmentsDelete.description,
	},
	feedbackSubmit: {
		riskLevel: NocoDBOperationDefinitions.feedbackSubmit.riskLevel,
		description: NocoDBOperationDefinitions.feedbackSubmit.description,
	},
	tokensList: {
		riskLevel: NocoDBOperationDefinitions.tokensList.riskLevel,
		description: NocoDBOperationDefinitions.tokensList.description,
	},
	tokensCreate: {
		riskLevel: NocoDBOperationDefinitions.tokensCreate.riskLevel,
		description: NocoDBOperationDefinitions.tokensCreate.description,
	},
	tokensUpdate: {
		riskLevel: NocoDBOperationDefinitions.tokensUpdate.riskLevel,
		description: NocoDBOperationDefinitions.tokensUpdate.description,
	},
	tokensDelete: {
		riskLevel: NocoDBOperationDefinitions.tokensDelete.riskLevel,
		description: NocoDBOperationDefinitions.tokensDelete.description,
	},
	commentsList: {
		riskLevel: NocoDBOperationDefinitions.commentsList.riskLevel,
		description: NocoDBOperationDefinitions.commentsList.description,
	},
	commentsCreate: {
		riskLevel: NocoDBOperationDefinitions.commentsCreate.riskLevel,
		description: NocoDBOperationDefinitions.commentsCreate.description,
	},
	commentsUpdate: {
		riskLevel: NocoDBOperationDefinitions.commentsUpdate.riskLevel,
		description: NocoDBOperationDefinitions.commentsUpdate.description,
	},
	commentsDelete: {
		riskLevel: NocoDBOperationDefinitions.commentsDelete.riskLevel,
		description: NocoDBOperationDefinitions.commentsDelete.description,
	},
	commentsResolve: {
		riskLevel: NocoDBOperationDefinitions.commentsResolve.riskLevel,
		description: NocoDBOperationDefinitions.commentsResolve.description,
	},
} as const satisfies RequiredPluginEndpointMeta<typeof NocoDBEndpointsNested>;

export const nocoDBAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type BaseNocoDBPlugin<T extends NocoDBPluginOptions> = CorsairPlugin<
	'nocodb',
	typeof NocoDBSchema,
	typeof NocoDBEndpointsNested,
	Record<string, never>,
	T,
	typeof defaultAuthType
>;
export type InternalNocoDBPlugin = BaseNocoDBPlugin<NocoDBPluginOptions>;
export type ExternalNocoDBPlugin<T extends NocoDBPluginOptions> =
	BaseNocoDBPlugin<T>;

export function nocodb<const T extends NocoDBPluginOptions>(
	incomingOptions: NocoDBPluginOptions & T = {} as NocoDBPluginOptions & T,
): ExternalNocoDBPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'nocodb',
		authConfig: nocoDBAuthConfig,
		schema: NocoDBSchema,
		options,
		hooks: options.hooks,
		endpoints: NocoDBEndpointsNested,
		webhooks: {},
		endpointMeta: nocoDBEndpointMeta,
		endpointSchemas: nocoDBEndpointSchemas,
		errorHandlers: { ...errorHandlers, ...options.errorHandlers },
		keyBuilder: async (ctx: NocoDBKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key !== undefined) {
				if (options.key.length === 0)
					throw new AuthMissingError('nocodb', 'api_key');
				return options.key;
			}
			if (!ctx.keys) throw new AuthMissingError('nocodb', 'api_key');
			const apiKey = await ctx.keys.get_api_key();
			if (!apiKey) throw new AuthMissingError('nocodb', 'api_key');
			return apiKey;
		},
	} satisfies InternalNocoDBPlugin;
}

export { NocoDBEndpointsNested } from './endpoints';
export { NocoDBOperationDefinitions } from './endpoints/operations';
export type {
	NocoDBOperationInput,
	NocoDBOperationKey,
	NocoDBOperationOutput,
} from './endpoints/types';
