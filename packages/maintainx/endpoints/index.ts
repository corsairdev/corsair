import { createMaintainxEndpoint } from './runtime';
import {
	MaintainxEndpointInputSchemas,
	MaintainxEndpointOutputSchemas,
} from './types';

export const Assets = {
	create: createMaintainxEndpoint(
		'assets.create',
		MaintainxEndpointInputSchemas['assets.create'],
		MaintainxEndpointOutputSchemas['assets.create'],
	),
	list: createMaintainxEndpoint(
		'assets.list',
		MaintainxEndpointInputSchemas['assets.list'],
		MaintainxEndpointOutputSchemas['assets.list'],
	),
	getByExternalId: createMaintainxEndpoint(
		'assets.getByExternalId',
		MaintainxEndpointInputSchemas['assets.getByExternalId'],
		MaintainxEndpointOutputSchemas['assets.getByExternalId'],
	),
	upsertByExternalId: createMaintainxEndpoint(
		'assets.upsertByExternalId',
		MaintainxEndpointInputSchemas['assets.upsertByExternalId'],
		MaintainxEndpointOutputSchemas['assets.upsertByExternalId'],
	),
	deleteByExternalId: createMaintainxEndpoint(
		'assets.deleteByExternalId',
		MaintainxEndpointInputSchemas['assets.deleteByExternalId'],
		MaintainxEndpointOutputSchemas['assets.deleteByExternalId'],
	),
	get: createMaintainxEndpoint(
		'assets.get',
		MaintainxEndpointInputSchemas['assets.get'],
		MaintainxEndpointOutputSchemas['assets.get'],
	),
	update: createMaintainxEndpoint(
		'assets.update',
		MaintainxEndpointInputSchemas['assets.update'],
		MaintainxEndpointOutputSchemas['assets.update'],
	),
	delete: createMaintainxEndpoint(
		'assets.delete',
		MaintainxEndpointInputSchemas['assets.delete'],
		MaintainxEndpointOutputSchemas['assets.delete'],
	),
	updateAttachment: createMaintainxEndpoint(
		'assets.updateAttachment',
		MaintainxEndpointInputSchemas['assets.updateAttachment'],
		MaintainxEndpointOutputSchemas['assets.updateAttachment'],
	),
	removeAttachment: createMaintainxEndpoint(
		'assets.removeAttachment',
		MaintainxEndpointInputSchemas['assets.removeAttachment'],
		MaintainxEndpointOutputSchemas['assets.removeAttachment'],
	),
	updateThumbnail: createMaintainxEndpoint(
		'assets.updateThumbnail',
		MaintainxEndpointInputSchemas['assets.updateThumbnail'],
		MaintainxEndpointOutputSchemas['assets.updateThumbnail'],
	),
	createStatus: createMaintainxEndpoint(
		'assets.createStatus',
		MaintainxEndpointInputSchemas['assets.createStatus'],
		MaintainxEndpointOutputSchemas['assets.createStatus'],
	),
} as const;

export const AssetStatuses = {
	list: createMaintainxEndpoint(
		'assetStatuses.list',
		MaintainxEndpointInputSchemas['assetStatuses.list'],
		MaintainxEndpointOutputSchemas['assetStatuses.list'],
	),
	update: createMaintainxEndpoint(
		'assetStatuses.update',
		MaintainxEndpointInputSchemas['assetStatuses.update'],
		MaintainxEndpointOutputSchemas['assetStatuses.update'],
	),
} as const;

export const AssetCriticalities = {
	list: createMaintainxEndpoint(
		'assetCriticalities.list',
		MaintainxEndpointInputSchemas['assetCriticalities.list'],
		MaintainxEndpointOutputSchemas['assetCriticalities.list'],
	),
	get: createMaintainxEndpoint(
		'assetCriticalities.get',
		MaintainxEndpointInputSchemas['assetCriticalities.get'],
		MaintainxEndpointOutputSchemas['assetCriticalities.get'],
	),
} as const;

export const AssetCustomStatuses = {
	createAssetCustomStatusType: createMaintainxEndpoint(
		'assetCustomStatuses.createAssetCustomStatusType',
		MaintainxEndpointInputSchemas[
			'assetCustomStatuses.createAssetCustomStatusType'
		],
		MaintainxEndpointOutputSchemas[
			'assetCustomStatuses.createAssetCustomStatusType'
		],
	),
	list: createMaintainxEndpoint(
		'assetCustomStatuses.list',
		MaintainxEndpointInputSchemas['assetCustomStatuses.list'],
		MaintainxEndpointOutputSchemas['assetCustomStatuses.list'],
	),
	get: createMaintainxEndpoint(
		'assetCustomStatuses.get',
		MaintainxEndpointInputSchemas['assetCustomStatuses.get'],
		MaintainxEndpointOutputSchemas['assetCustomStatuses.get'],
	),
	update: createMaintainxEndpoint(
		'assetCustomStatuses.update',
		MaintainxEndpointInputSchemas['assetCustomStatuses.update'],
		MaintainxEndpointOutputSchemas['assetCustomStatuses.update'],
	),
	delete: createMaintainxEndpoint(
		'assetCustomStatuses.delete',
		MaintainxEndpointInputSchemas['assetCustomStatuses.delete'],
		MaintainxEndpointOutputSchemas['assetCustomStatuses.delete'],
	),
} as const;

export const Categories = {
	create: createMaintainxEndpoint(
		'categories.create',
		MaintainxEndpointInputSchemas['categories.create'],
		MaintainxEndpointOutputSchemas['categories.create'],
	),
	list: createMaintainxEndpoint(
		'categories.list',
		MaintainxEndpointInputSchemas['categories.list'],
		MaintainxEndpointOutputSchemas['categories.list'],
	),
	get: createMaintainxEndpoint(
		'categories.get',
		MaintainxEndpointInputSchemas['categories.get'],
		MaintainxEndpointOutputSchemas['categories.get'],
	),
	update: createMaintainxEndpoint(
		'categories.update',
		MaintainxEndpointInputSchemas['categories.update'],
		MaintainxEndpointOutputSchemas['categories.update'],
	),
	delete: createMaintainxEndpoint(
		'categories.delete',
		MaintainxEndpointInputSchemas['categories.delete'],
		MaintainxEndpointOutputSchemas['categories.delete'],
	),
} as const;

export const Conversations = {
	list: createMaintainxEndpoint(
		'conversations.list',
		MaintainxEndpointInputSchemas['conversations.list'],
		MaintainxEndpointOutputSchemas['conversations.list'],
	),
	listMembers: createMaintainxEndpoint(
		'conversations.listMembers',
		MaintainxEndpointInputSchemas['conversations.listMembers'],
		MaintainxEndpointOutputSchemas['conversations.listMembers'],
	),
	createMessageInConversation: createMaintainxEndpoint(
		'conversations.createMessageInConversation',
		MaintainxEndpointInputSchemas['conversations.createMessageInConversation'],
		MaintainxEndpointOutputSchemas['conversations.createMessageInConversation'],
	),
} as const;

export const Versions = {
	list: createMaintainxEndpoint(
		'versions.list',
		MaintainxEndpointInputSchemas['versions.list'],
		MaintainxEndpointOutputSchemas['versions.list'],
	),
} as const;

export const Locations = {
	create: createMaintainxEndpoint(
		'locations.create',
		MaintainxEndpointInputSchemas['locations.create'],
		MaintainxEndpointOutputSchemas['locations.create'],
	),
	list: createMaintainxEndpoint(
		'locations.list',
		MaintainxEndpointInputSchemas['locations.list'],
		MaintainxEndpointOutputSchemas['locations.list'],
	),
	getByExternalId: createMaintainxEndpoint(
		'locations.getByExternalId',
		MaintainxEndpointInputSchemas['locations.getByExternalId'],
		MaintainxEndpointOutputSchemas['locations.getByExternalId'],
	),
	upsertByExternalId: createMaintainxEndpoint(
		'locations.upsertByExternalId',
		MaintainxEndpointInputSchemas['locations.upsertByExternalId'],
		MaintainxEndpointOutputSchemas['locations.upsertByExternalId'],
	),
	deleteByExternalId: createMaintainxEndpoint(
		'locations.deleteByExternalId',
		MaintainxEndpointInputSchemas['locations.deleteByExternalId'],
		MaintainxEndpointOutputSchemas['locations.deleteByExternalId'],
	),
	get: createMaintainxEndpoint(
		'locations.get',
		MaintainxEndpointInputSchemas['locations.get'],
		MaintainxEndpointOutputSchemas['locations.get'],
	),
	update: createMaintainxEndpoint(
		'locations.update',
		MaintainxEndpointInputSchemas['locations.update'],
		MaintainxEndpointOutputSchemas['locations.update'],
	),
	delete: createMaintainxEndpoint(
		'locations.delete',
		MaintainxEndpointInputSchemas['locations.delete'],
		MaintainxEndpointOutputSchemas['locations.delete'],
	),
	updateAttachment: createMaintainxEndpoint(
		'locations.updateAttachment',
		MaintainxEndpointInputSchemas['locations.updateAttachment'],
		MaintainxEndpointOutputSchemas['locations.updateAttachment'],
	),
	removeAttachment: createMaintainxEndpoint(
		'locations.removeAttachment',
		MaintainxEndpointInputSchemas['locations.removeAttachment'],
		MaintainxEndpointOutputSchemas['locations.removeAttachment'],
	),
	updateThumbnail: createMaintainxEndpoint(
		'locations.updateThumbnail',
		MaintainxEndpointInputSchemas['locations.updateThumbnail'],
		MaintainxEndpointOutputSchemas['locations.updateThumbnail'],
	),
} as const;

export const MaintenancePlans = {
	create: createMaintainxEndpoint(
		'maintenancePlans.create',
		MaintainxEndpointInputSchemas['maintenancePlans.create'],
		MaintainxEndpointOutputSchemas['maintenancePlans.create'],
	),
	list: createMaintainxEndpoint(
		'maintenancePlans.list',
		MaintainxEndpointInputSchemas['maintenancePlans.list'],
		MaintainxEndpointOutputSchemas['maintenancePlans.list'],
	),
	createWorkOrderBlueprint: createMaintainxEndpoint(
		'maintenancePlans.createWorkOrderBlueprint',
		MaintainxEndpointInputSchemas['maintenancePlans.createWorkOrderBlueprint'],
		MaintainxEndpointOutputSchemas['maintenancePlans.createWorkOrderBlueprint'],
	),
	get: createMaintainxEndpoint(
		'maintenancePlans.get',
		MaintainxEndpointInputSchemas['maintenancePlans.get'],
		MaintainxEndpointOutputSchemas['maintenancePlans.get'],
	),
	update: createMaintainxEndpoint(
		'maintenancePlans.update',
		MaintainxEndpointInputSchemas['maintenancePlans.update'],
		MaintainxEndpointOutputSchemas['maintenancePlans.update'],
	),
	delete: createMaintainxEndpoint(
		'maintenancePlans.delete',
		MaintainxEndpointInputSchemas['maintenancePlans.delete'],
		MaintainxEndpointOutputSchemas['maintenancePlans.delete'],
	),
} as const;

export const MeterReadings = {
	batchCreateMeterReadings: createMaintainxEndpoint(
		'meterReadings.batchCreateMeterReadings',
		MaintainxEndpointInputSchemas['meterReadings.batchCreateMeterReadings'],
		MaintainxEndpointOutputSchemas['meterReadings.batchCreateMeterReadings'],
	),
	get: createMaintainxEndpoint(
		'meterReadings.get',
		MaintainxEndpointInputSchemas['meterReadings.get'],
		MaintainxEndpointOutputSchemas['meterReadings.get'],
	),
} as const;

export const Meters = {
	create: createMaintainxEndpoint(
		'meters.create',
		MaintainxEndpointInputSchemas['meters.create'],
		MaintainxEndpointOutputSchemas['meters.create'],
	),
	list: createMaintainxEndpoint(
		'meters.list',
		MaintainxEndpointInputSchemas['meters.list'],
		MaintainxEndpointOutputSchemas['meters.list'],
	),
	get: createMaintainxEndpoint(
		'meters.get',
		MaintainxEndpointInputSchemas['meters.get'],
		MaintainxEndpointOutputSchemas['meters.get'],
	),
	update: createMaintainxEndpoint(
		'meters.update',
		MaintainxEndpointInputSchemas['meters.update'],
		MaintainxEndpointOutputSchemas['meters.update'],
	),
	delete: createMaintainxEndpoint(
		'meters.delete',
		MaintainxEndpointInputSchemas['meters.delete'],
		MaintainxEndpointOutputSchemas['meters.delete'],
	),
} as const;

export const MeterTriggers = {
	create: createMaintainxEndpoint(
		'meterTriggers.create',
		MaintainxEndpointInputSchemas['meterTriggers.create'],
		MaintainxEndpointOutputSchemas['meterTriggers.create'],
	),
	list: createMaintainxEndpoint(
		'meterTriggers.list',
		MaintainxEndpointInputSchemas['meterTriggers.list'],
		MaintainxEndpointOutputSchemas['meterTriggers.list'],
	),
	get: createMaintainxEndpoint(
		'meterTriggers.get',
		MaintainxEndpointInputSchemas['meterTriggers.get'],
		MaintainxEndpointOutputSchemas['meterTriggers.get'],
	),
	update: createMaintainxEndpoint(
		'meterTriggers.update',
		MaintainxEndpointInputSchemas['meterTriggers.update'],
		MaintainxEndpointOutputSchemas['meterTriggers.update'],
	),
	delete: createMaintainxEndpoint(
		'meterTriggers.delete',
		MaintainxEndpointInputSchemas['meterTriggers.delete'],
		MaintainxEndpointOutputSchemas['meterTriggers.delete'],
	),
	updateWorkOrderTemplatesThumbnail: createMaintainxEndpoint(
		'meterTriggers.updateWorkOrderTemplatesThumbnail',
		MaintainxEndpointInputSchemas[
			'meterTriggers.updateWorkOrderTemplatesThumbnail'
		],
		MaintainxEndpointOutputSchemas[
			'meterTriggers.updateWorkOrderTemplatesThumbnail'
		],
	),
	updateWorkOrderTemplate: createMaintainxEndpoint(
		'meterTriggers.updateWorkOrderTemplate',
		MaintainxEndpointInputSchemas['meterTriggers.updateWorkOrderTemplate'],
		MaintainxEndpointOutputSchemas['meterTriggers.updateWorkOrderTemplate'],
	),
	updateWorkOrderTemplateAttachment: createMaintainxEndpoint(
		'meterTriggers.updateWorkOrderTemplateAttachment',
		MaintainxEndpointInputSchemas[
			'meterTriggers.updateWorkOrderTemplateAttachment'
		],
		MaintainxEndpointOutputSchemas[
			'meterTriggers.updateWorkOrderTemplateAttachment'
		],
	),
	removeWorkOrderTemplateAttachment: createMaintainxEndpoint(
		'meterTriggers.removeWorkOrderTemplateAttachment',
		MaintainxEndpointInputSchemas[
			'meterTriggers.removeWorkOrderTemplateAttachment'
		],
		MaintainxEndpointOutputSchemas[
			'meterTriggers.removeWorkOrderTemplateAttachment'
		],
	),
} as const;

export const Manufacturers = {
	list: createMaintainxEndpoint(
		'manufacturers.list',
		MaintainxEndpointInputSchemas['manufacturers.list'],
		MaintainxEndpointOutputSchemas['manufacturers.list'],
	),
	create: createMaintainxEndpoint(
		'manufacturers.create',
		MaintainxEndpointInputSchemas['manufacturers.create'],
		MaintainxEndpointOutputSchemas['manufacturers.create'],
	),
	get: createMaintainxEndpoint(
		'manufacturers.get',
		MaintainxEndpointInputSchemas['manufacturers.get'],
		MaintainxEndpointOutputSchemas['manufacturers.get'],
	),
	listModels: createMaintainxEndpoint(
		'manufacturers.listModels',
		MaintainxEndpointInputSchemas['manufacturers.listModels'],
		MaintainxEndpointOutputSchemas['manufacturers.listModels'],
	),
	createModel: createMaintainxEndpoint(
		'manufacturers.createModel',
		MaintainxEndpointInputSchemas['manufacturers.createModel'],
		MaintainxEndpointOutputSchemas['manufacturers.createModel'],
	),
	getModel: createMaintainxEndpoint(
		'manufacturers.getModel',
		MaintainxEndpointInputSchemas['manufacturers.getModel'],
		MaintainxEndpointOutputSchemas['manufacturers.getModel'],
	),
} as const;

export const Organizations = {
	list: createMaintainxEndpoint(
		'organizations.list',
		MaintainxEndpointInputSchemas['organizations.list'],
		MaintainxEndpointOutputSchemas['organizations.list'],
	),
} as const;

export const Parts = {
	create: createMaintainxEndpoint(
		'parts.create',
		MaintainxEndpointInputSchemas['parts.create'],
		MaintainxEndpointOutputSchemas['parts.create'],
	),
	list: createMaintainxEndpoint(
		'parts.list',
		MaintainxEndpointInputSchemas['parts.list'],
		MaintainxEndpointOutputSchemas['parts.list'],
	),
	getByExternalId: createMaintainxEndpoint(
		'parts.getByExternalId',
		MaintainxEndpointInputSchemas['parts.getByExternalId'],
		MaintainxEndpointOutputSchemas['parts.getByExternalId'],
	),
	upsertByExternalId: createMaintainxEndpoint(
		'parts.upsertByExternalId',
		MaintainxEndpointInputSchemas['parts.upsertByExternalId'],
		MaintainxEndpointOutputSchemas['parts.upsertByExternalId'],
	),
	deleteByExternalId: createMaintainxEndpoint(
		'parts.deleteByExternalId',
		MaintainxEndpointInputSchemas['parts.deleteByExternalId'],
		MaintainxEndpointOutputSchemas['parts.deleteByExternalId'],
	),
	get: createMaintainxEndpoint(
		'parts.get',
		MaintainxEndpointInputSchemas['parts.get'],
		MaintainxEndpointOutputSchemas['parts.get'],
	),
	update: createMaintainxEndpoint(
		'parts.update',
		MaintainxEndpointInputSchemas['parts.update'],
		MaintainxEndpointOutputSchemas['parts.update'],
	),
	delete: createMaintainxEndpoint(
		'parts.delete',
		MaintainxEndpointInputSchemas['parts.delete'],
		MaintainxEndpointOutputSchemas['parts.delete'],
	),
	updateAttachment: createMaintainxEndpoint(
		'parts.updateAttachment',
		MaintainxEndpointInputSchemas['parts.updateAttachment'],
		MaintainxEndpointOutputSchemas['parts.updateAttachment'],
	),
	removeAttachment: createMaintainxEndpoint(
		'parts.removeAttachment',
		MaintainxEndpointInputSchemas['parts.removeAttachment'],
		MaintainxEndpointOutputSchemas['parts.removeAttachment'],
	),
	updateThumbnail: createMaintainxEndpoint(
		'parts.updateThumbnail',
		MaintainxEndpointInputSchemas['parts.updateThumbnail'],
		MaintainxEndpointOutputSchemas['parts.updateThumbnail'],
	),
} as const;

export const PartTransferRequests = {
	create: createMaintainxEndpoint(
		'partTransferRequests.create',
		MaintainxEndpointInputSchemas['partTransferRequests.create'],
		MaintainxEndpointOutputSchemas['partTransferRequests.create'],
	),
	list: createMaintainxEndpoint(
		'partTransferRequests.list',
		MaintainxEndpointInputSchemas['partTransferRequests.list'],
		MaintainxEndpointOutputSchemas['partTransferRequests.list'],
	),
	get: createMaintainxEndpoint(
		'partTransferRequests.get',
		MaintainxEndpointInputSchemas['partTransferRequests.get'],
		MaintainxEndpointOutputSchemas['partTransferRequests.get'],
	),
	update: createMaintainxEndpoint(
		'partTransferRequests.update',
		MaintainxEndpointInputSchemas['partTransferRequests.update'],
		MaintainxEndpointOutputSchemas['partTransferRequests.update'],
	),
} as const;

export const PurchaseOrders = {
	create: createMaintainxEndpoint(
		'purchaseOrders.create',
		MaintainxEndpointInputSchemas['purchaseOrders.create'],
		MaintainxEndpointOutputSchemas['purchaseOrders.create'],
	),
	list: createMaintainxEndpoint(
		'purchaseOrders.list',
		MaintainxEndpointInputSchemas['purchaseOrders.list'],
		MaintainxEndpointOutputSchemas['purchaseOrders.list'],
	),
	get: createMaintainxEndpoint(
		'purchaseOrders.get',
		MaintainxEndpointInputSchemas['purchaseOrders.get'],
		MaintainxEndpointOutputSchemas['purchaseOrders.get'],
	),
	update: createMaintainxEndpoint(
		'purchaseOrders.update',
		MaintainxEndpointInputSchemas['purchaseOrders.update'],
		MaintainxEndpointOutputSchemas['purchaseOrders.update'],
	),
	delete: createMaintainxEndpoint(
		'purchaseOrders.delete',
		MaintainxEndpointInputSchemas['purchaseOrders.delete'],
		MaintainxEndpointOutputSchemas['purchaseOrders.delete'],
	),
	updateAttachment: createMaintainxEndpoint(
		'purchaseOrders.updateAttachment',
		MaintainxEndpointInputSchemas['purchaseOrders.updateAttachment'],
		MaintainxEndpointOutputSchemas['purchaseOrders.updateAttachment'],
	),
	removeAttachment: createMaintainxEndpoint(
		'purchaseOrders.removeAttachment',
		MaintainxEndpointInputSchemas['purchaseOrders.removeAttachment'],
		MaintainxEndpointOutputSchemas['purchaseOrders.removeAttachment'],
	),
	createCommentOnPurchaseOrder: createMaintainxEndpoint(
		'purchaseOrders.createCommentOnPurchaseOrder',
		MaintainxEndpointInputSchemas[
			'purchaseOrders.createCommentOnPurchaseOrder'
		],
		MaintainxEndpointOutputSchemas[
			'purchaseOrders.createCommentOnPurchaseOrder'
		],
	),
	listComments: createMaintainxEndpoint(
		'purchaseOrders.listComments',
		MaintainxEndpointInputSchemas['purchaseOrders.listComments'],
		MaintainxEndpointOutputSchemas['purchaseOrders.listComments'],
	),
	sendAsEmail: createMaintainxEndpoint(
		'purchaseOrders.sendAsEmail',
		MaintainxEndpointInputSchemas['purchaseOrders.sendAsEmail'],
		MaintainxEndpointOutputSchemas['purchaseOrders.sendAsEmail'],
	),
	fulfillFulfillment: createMaintainxEndpoint(
		'purchaseOrders.fulfillFulfillment',
		MaintainxEndpointInputSchemas['purchaseOrders.fulfillFulfillment'],
		MaintainxEndpointOutputSchemas['purchaseOrders.fulfillFulfillment'],
	),
	updateStatus: createMaintainxEndpoint(
		'purchaseOrders.updateStatus',
		MaintainxEndpointInputSchemas['purchaseOrders.updateStatus'],
		MaintainxEndpointOutputSchemas['purchaseOrders.updateStatus'],
	),
	updateThumbnail: createMaintainxEndpoint(
		'purchaseOrders.updateThumbnail',
		MaintainxEndpointInputSchemas['purchaseOrders.updateThumbnail'],
		MaintainxEndpointOutputSchemas['purchaseOrders.updateThumbnail'],
	),
} as const;

export const ProcedureTemplates = {
	create: createMaintainxEndpoint(
		'procedureTemplates.create',
		MaintainxEndpointInputSchemas['procedureTemplates.create'],
		MaintainxEndpointOutputSchemas['procedureTemplates.create'],
	),
	list: createMaintainxEndpoint(
		'procedureTemplates.list',
		MaintainxEndpointInputSchemas['procedureTemplates.list'],
		MaintainxEndpointOutputSchemas['procedureTemplates.list'],
	),
	get: createMaintainxEndpoint(
		'procedureTemplates.get',
		MaintainxEndpointInputSchemas['procedureTemplates.get'],
		MaintainxEndpointOutputSchemas['procedureTemplates.get'],
	),
	update: createMaintainxEndpoint(
		'procedureTemplates.update',
		MaintainxEndpointInputSchemas['procedureTemplates.update'],
		MaintainxEndpointOutputSchemas['procedureTemplates.update'],
	),
	delete: createMaintainxEndpoint(
		'procedureTemplates.delete',
		MaintainxEndpointInputSchemas['procedureTemplates.delete'],
		MaintainxEndpointOutputSchemas['procedureTemplates.delete'],
	),
} as const;

export const ProcedureTemplateRows = {
	update: createMaintainxEndpoint(
		'procedureTemplateRows.update',
		MaintainxEndpointInputSchemas['procedureTemplateRows.update'],
		MaintainxEndpointOutputSchemas['procedureTemplateRows.update'],
	),
	delete: createMaintainxEndpoint(
		'procedureTemplateRows.delete',
		MaintainxEndpointInputSchemas['procedureTemplateRows.delete'],
		MaintainxEndpointOutputSchemas['procedureTemplateRows.delete'],
	),
	removeAttachment: createMaintainxEndpoint(
		'procedureTemplateRows.removeAttachment',
		MaintainxEndpointInputSchemas['procedureTemplateRows.removeAttachment'],
		MaintainxEndpointOutputSchemas['procedureTemplateRows.removeAttachment'],
	),
	updateAttachment: createMaintainxEndpoint(
		'procedureTemplateRows.updateAttachment',
		MaintainxEndpointInputSchemas['procedureTemplateRows.updateAttachment'],
		MaintainxEndpointOutputSchemas['procedureTemplateRows.updateAttachment'],
	),
} as const;

export const SubscriptionsWebhooks = {
	createSubscription: createMaintainxEndpoint(
		'subscriptionsWebhooks.createSubscription',
		MaintainxEndpointInputSchemas['subscriptionsWebhooks.createSubscription'],
		MaintainxEndpointOutputSchemas['subscriptionsWebhooks.createSubscription'],
	),
	getSubscription: createMaintainxEndpoint(
		'subscriptionsWebhooks.getSubscription',
		MaintainxEndpointInputSchemas['subscriptionsWebhooks.getSubscription'],
		MaintainxEndpointOutputSchemas['subscriptionsWebhooks.getSubscription'],
	),
	updateSubscription: createMaintainxEndpoint(
		'subscriptionsWebhooks.updateSubscription',
		MaintainxEndpointInputSchemas['subscriptionsWebhooks.updateSubscription'],
		MaintainxEndpointOutputSchemas['subscriptionsWebhooks.updateSubscription'],
	),
	removeSubscription: createMaintainxEndpoint(
		'subscriptionsWebhooks.removeSubscription',
		MaintainxEndpointInputSchemas['subscriptionsWebhooks.removeSubscription'],
		MaintainxEndpointOutputSchemas['subscriptionsWebhooks.removeSubscription'],
	),
	getSecretInformation: createMaintainxEndpoint(
		'subscriptionsWebhooks.getSecretInformation',
		MaintainxEndpointInputSchemas['subscriptionsWebhooks.getSecretInformation'],
		MaintainxEndpointOutputSchemas[
			'subscriptionsWebhooks.getSecretInformation'
		],
	),
} as const;

export const Teams = {
	create: createMaintainxEndpoint(
		'teams.create',
		MaintainxEndpointInputSchemas['teams.create'],
		MaintainxEndpointOutputSchemas['teams.create'],
	),
	list: createMaintainxEndpoint(
		'teams.list',
		MaintainxEndpointInputSchemas['teams.list'],
		MaintainxEndpointOutputSchemas['teams.list'],
	),
	get: createMaintainxEndpoint(
		'teams.get',
		MaintainxEndpointInputSchemas['teams.get'],
		MaintainxEndpointOutputSchemas['teams.get'],
	),
	update: createMaintainxEndpoint(
		'teams.update',
		MaintainxEndpointInputSchemas['teams.update'],
		MaintainxEndpointOutputSchemas['teams.update'],
	),
	delete: createMaintainxEndpoint(
		'teams.delete',
		MaintainxEndpointInputSchemas['teams.delete'],
		MaintainxEndpointOutputSchemas['teams.delete'],
	),
	addUserToTeam: createMaintainxEndpoint(
		'teams.addUserToTeam',
		MaintainxEndpointInputSchemas['teams.addUserToTeam'],
		MaintainxEndpointOutputSchemas['teams.addUserToTeam'],
	),
	listMembers: createMaintainxEndpoint(
		'teams.listMembers',
		MaintainxEndpointInputSchemas['teams.listMembers'],
		MaintainxEndpointOutputSchemas['teams.listMembers'],
	),
	updateMember: createMaintainxEndpoint(
		'teams.updateMember',
		MaintainxEndpointInputSchemas['teams.updateMember'],
		MaintainxEndpointOutputSchemas['teams.updateMember'],
	),
	removeUserFromTeam: createMaintainxEndpoint(
		'teams.removeUserFromTeam',
		MaintainxEndpointInputSchemas['teams.removeUserFromTeam'],
		MaintainxEndpointOutputSchemas['teams.removeUserFromTeam'],
	),
} as const;

export const Users = {
	create: createMaintainxEndpoint(
		'users.create',
		MaintainxEndpointInputSchemas['users.create'],
		MaintainxEndpointOutputSchemas['users.create'],
	),
	list: createMaintainxEndpoint(
		'users.list',
		MaintainxEndpointInputSchemas['users.list'],
		MaintainxEndpointOutputSchemas['users.list'],
	),
	get: createMaintainxEndpoint(
		'users.get',
		MaintainxEndpointInputSchemas['users.get'],
		MaintainxEndpointOutputSchemas['users.get'],
	),
	update: createMaintainxEndpoint(
		'users.update',
		MaintainxEndpointInputSchemas['users.update'],
		MaintainxEndpointOutputSchemas['users.update'],
	),
	delete: createMaintainxEndpoint(
		'users.delete',
		MaintainxEndpointInputSchemas['users.delete'],
		MaintainxEndpointOutputSchemas['users.delete'],
	),
	createDirectMessageToUser: createMaintainxEndpoint(
		'users.createDirectMessageToUser',
		MaintainxEndpointInputSchemas['users.createDirectMessageToUser'],
		MaintainxEndpointOutputSchemas['users.createDirectMessageToUser'],
	),
	setWorkShifts: createMaintainxEndpoint(
		'users.setWorkShifts',
		MaintainxEndpointInputSchemas['users.setWorkShifts'],
		MaintainxEndpointOutputSchemas['users.setWorkShifts'],
	),
} as const;

export const Vendors = {
	create: createMaintainxEndpoint(
		'vendors.create',
		MaintainxEndpointInputSchemas['vendors.create'],
		MaintainxEndpointOutputSchemas['vendors.create'],
	),
	list: createMaintainxEndpoint(
		'vendors.list',
		MaintainxEndpointInputSchemas['vendors.list'],
		MaintainxEndpointOutputSchemas['vendors.list'],
	),
	get: createMaintainxEndpoint(
		'vendors.get',
		MaintainxEndpointInputSchemas['vendors.get'],
		MaintainxEndpointOutputSchemas['vendors.get'],
	),
	update: createMaintainxEndpoint(
		'vendors.update',
		MaintainxEndpointInputSchemas['vendors.update'],
		MaintainxEndpointOutputSchemas['vendors.update'],
	),
	delete: createMaintainxEndpoint(
		'vendors.delete',
		MaintainxEndpointInputSchemas['vendors.delete'],
		MaintainxEndpointOutputSchemas['vendors.delete'],
	),
	updateAttachment: createMaintainxEndpoint(
		'vendors.updateAttachment',
		MaintainxEndpointInputSchemas['vendors.updateAttachment'],
		MaintainxEndpointOutputSchemas['vendors.updateAttachment'],
	),
	removeAttachment: createMaintainxEndpoint(
		'vendors.removeAttachment',
		MaintainxEndpointInputSchemas['vendors.removeAttachment'],
		MaintainxEndpointOutputSchemas['vendors.removeAttachment'],
	),
	createContact: createMaintainxEndpoint(
		'vendors.createContact',
		MaintainxEndpointInputSchemas['vendors.createContact'],
		MaintainxEndpointOutputSchemas['vendors.createContact'],
	),
	listContacts: createMaintainxEndpoint(
		'vendors.listContacts',
		MaintainxEndpointInputSchemas['vendors.listContacts'],
		MaintainxEndpointOutputSchemas['vendors.listContacts'],
	),
	getContact: createMaintainxEndpoint(
		'vendors.getContact',
		MaintainxEndpointInputSchemas['vendors.getContact'],
		MaintainxEndpointOutputSchemas['vendors.getContact'],
	),
	updateContact: createMaintainxEndpoint(
		'vendors.updateContact',
		MaintainxEndpointInputSchemas['vendors.updateContact'],
		MaintainxEndpointOutputSchemas['vendors.updateContact'],
	),
	deleteContact: createMaintainxEndpoint(
		'vendors.deleteContact',
		MaintainxEndpointInputSchemas['vendors.deleteContact'],
		MaintainxEndpointOutputSchemas['vendors.deleteContact'],
	),
	updateThumbnail: createMaintainxEndpoint(
		'vendors.updateThumbnail',
		MaintainxEndpointInputSchemas['vendors.updateThumbnail'],
		MaintainxEndpointOutputSchemas['vendors.updateThumbnail'],
	),
} as const;

export const WorkOrders = {
	create: createMaintainxEndpoint(
		'workOrders.create',
		MaintainxEndpointInputSchemas['workOrders.create'],
		MaintainxEndpointOutputSchemas['workOrders.create'],
	),
	list: createMaintainxEndpoint(
		'workOrders.list',
		MaintainxEndpointInputSchemas['workOrders.list'],
		MaintainxEndpointOutputSchemas['workOrders.list'],
	),
	getByExternalId: createMaintainxEndpoint(
		'workOrders.getByExternalId',
		MaintainxEndpointInputSchemas['workOrders.getByExternalId'],
		MaintainxEndpointOutputSchemas['workOrders.getByExternalId'],
	),
	upsertByExternalId: createMaintainxEndpoint(
		'workOrders.upsertByExternalId',
		MaintainxEndpointInputSchemas['workOrders.upsertByExternalId'],
		MaintainxEndpointOutputSchemas['workOrders.upsertByExternalId'],
	),
	deleteByExternalId: createMaintainxEndpoint(
		'workOrders.deleteByExternalId',
		MaintainxEndpointInputSchemas['workOrders.deleteByExternalId'],
		MaintainxEndpointOutputSchemas['workOrders.deleteByExternalId'],
	),
	get: createMaintainxEndpoint(
		'workOrders.get',
		MaintainxEndpointInputSchemas['workOrders.get'],
		MaintainxEndpointOutputSchemas['workOrders.get'],
	),
	update: createMaintainxEndpoint(
		'workOrders.update',
		MaintainxEndpointInputSchemas['workOrders.update'],
		MaintainxEndpointOutputSchemas['workOrders.update'],
	),
	delete: createMaintainxEndpoint(
		'workOrders.delete',
		MaintainxEndpointInputSchemas['workOrders.delete'],
		MaintainxEndpointOutputSchemas['workOrders.delete'],
	),
	updateAttachment: createMaintainxEndpoint(
		'workOrders.updateAttachment',
		MaintainxEndpointInputSchemas['workOrders.updateAttachment'],
		MaintainxEndpointOutputSchemas['workOrders.updateAttachment'],
	),
	removeAttachment: createMaintainxEndpoint(
		'workOrders.removeAttachment',
		MaintainxEndpointInputSchemas['workOrders.removeAttachment'],
		MaintainxEndpointOutputSchemas['workOrders.removeAttachment'],
	),
	createCommentOnWorkOrder: createMaintainxEndpoint(
		'workOrders.createCommentOnWorkOrder',
		MaintainxEndpointInputSchemas['workOrders.createCommentOnWorkOrder'],
		MaintainxEndpointOutputSchemas['workOrders.createCommentOnWorkOrder'],
	),
	listComments: createMaintainxEndpoint(
		'workOrders.listComments',
		MaintainxEndpointInputSchemas['workOrders.listComments'],
		MaintainxEndpointOutputSchemas['workOrders.listComments'],
	),
	createCostOnWorkOrder: createMaintainxEndpoint(
		'workOrders.createCostOnWorkOrder',
		MaintainxEndpointInputSchemas['workOrders.createCostOnWorkOrder'],
		MaintainxEndpointOutputSchemas['workOrders.createCostOnWorkOrder'],
	),
	getCostsInformation: createMaintainxEndpoint(
		'workOrders.getCostsInformation',
		MaintainxEndpointInputSchemas['workOrders.getCostsInformation'],
		MaintainxEndpointOutputSchemas['workOrders.getCostsInformation'],
	),
	sendAsEmail: createMaintainxEndpoint(
		'workOrders.sendAsEmail',
		MaintainxEndpointInputSchemas['workOrders.sendAsEmail'],
		MaintainxEndpointOutputSchemas['workOrders.sendAsEmail'],
	),
	updatePartStatus: createMaintainxEndpoint(
		'workOrders.updatePartStatus',
		MaintainxEndpointInputSchemas['workOrders.updatePartStatus'],
		MaintainxEndpointOutputSchemas['workOrders.updatePartStatus'],
	),
	detachProcedureFromWorkOrder: createMaintainxEndpoint(
		'workOrders.detachProcedureFromWorkOrder',
		MaintainxEndpointInputSchemas['workOrders.detachProcedureFromWorkOrder'],
		MaintainxEndpointOutputSchemas['workOrders.detachProcedureFromWorkOrder'],
	),
	deleteProcedureFieldAttachment: createMaintainxEndpoint(
		'workOrders.deleteProcedureFieldAttachment',
		MaintainxEndpointInputSchemas['workOrders.deleteProcedureFieldAttachment'],
		MaintainxEndpointOutputSchemas['workOrders.deleteProcedureFieldAttachment'],
	),
	updateProcedureFieldAttachment: createMaintainxEndpoint(
		'workOrders.updateProcedureFieldAttachment',
		MaintainxEndpointInputSchemas['workOrders.updateProcedureFieldAttachment'],
		MaintainxEndpointOutputSchemas['workOrders.updateProcedureFieldAttachment'],
	),
	updateStatus: createMaintainxEndpoint(
		'workOrders.updateStatus',
		MaintainxEndpointInputSchemas['workOrders.updateStatus'],
		MaintainxEndpointOutputSchemas['workOrders.updateStatus'],
	),
	listSubWorkOrders: createMaintainxEndpoint(
		'workOrders.listSubWorkOrders',
		MaintainxEndpointInputSchemas['workOrders.listSubWorkOrders'],
		MaintainxEndpointOutputSchemas['workOrders.listSubWorkOrders'],
	),
	updateThumbnail: createMaintainxEndpoint(
		'workOrders.updateThumbnail',
		MaintainxEndpointInputSchemas['workOrders.updateThumbnail'],
		MaintainxEndpointOutputSchemas['workOrders.updateThumbnail'],
	),
} as const;

export const WorkPermits = {
	sign: createMaintainxEndpoint(
		'workPermits.sign',
		MaintainxEndpointInputSchemas['workPermits.sign'],
		MaintainxEndpointOutputSchemas['workPermits.sign'],
	),
} as const;

export const WorkRequests = {
	create: createMaintainxEndpoint(
		'workRequests.create',
		MaintainxEndpointInputSchemas['workRequests.create'],
		MaintainxEndpointOutputSchemas['workRequests.create'],
	),
	list: createMaintainxEndpoint(
		'workRequests.list',
		MaintainxEndpointInputSchemas['workRequests.list'],
		MaintainxEndpointOutputSchemas['workRequests.list'],
	),
	getByExternalId: createMaintainxEndpoint(
		'workRequests.getByExternalId',
		MaintainxEndpointInputSchemas['workRequests.getByExternalId'],
		MaintainxEndpointOutputSchemas['workRequests.getByExternalId'],
	),
	upsertByExternalId: createMaintainxEndpoint(
		'workRequests.upsertByExternalId',
		MaintainxEndpointInputSchemas['workRequests.upsertByExternalId'],
		MaintainxEndpointOutputSchemas['workRequests.upsertByExternalId'],
	),
	deleteByExternalId: createMaintainxEndpoint(
		'workRequests.deleteByExternalId',
		MaintainxEndpointInputSchemas['workRequests.deleteByExternalId'],
		MaintainxEndpointOutputSchemas['workRequests.deleteByExternalId'],
	),
	get: createMaintainxEndpoint(
		'workRequests.get',
		MaintainxEndpointInputSchemas['workRequests.get'],
		MaintainxEndpointOutputSchemas['workRequests.get'],
	),
	delete: createMaintainxEndpoint(
		'workRequests.delete',
		MaintainxEndpointInputSchemas['workRequests.delete'],
		MaintainxEndpointOutputSchemas['workRequests.delete'],
	),
	update: createMaintainxEndpoint(
		'workRequests.update',
		MaintainxEndpointInputSchemas['workRequests.update'],
		MaintainxEndpointOutputSchemas['workRequests.update'],
	),
	updateAttachment: createMaintainxEndpoint(
		'workRequests.updateAttachment',
		MaintainxEndpointInputSchemas['workRequests.updateAttachment'],
		MaintainxEndpointOutputSchemas['workRequests.updateAttachment'],
	),
	removeAttachment: createMaintainxEndpoint(
		'workRequests.removeAttachment',
		MaintainxEndpointInputSchemas['workRequests.removeAttachment'],
		MaintainxEndpointOutputSchemas['workRequests.removeAttachment'],
	),
	updateThumbnail: createMaintainxEndpoint(
		'workRequests.updateThumbnail',
		MaintainxEndpointInputSchemas['workRequests.updateThumbnail'],
		MaintainxEndpointOutputSchemas['workRequests.updateThumbnail'],
	),
} as const;

export const CustomFields = {
	create: createMaintainxEndpoint(
		'customFields.create',
		MaintainxEndpointInputSchemas['customFields.create'],
		MaintainxEndpointOutputSchemas['customFields.create'],
	),
	get: createMaintainxEndpoint(
		'customFields.get',
		MaintainxEndpointInputSchemas['customFields.get'],
		MaintainxEndpointOutputSchemas['customFields.get'],
	),
	updateEditCustomField: createMaintainxEndpoint(
		'customFields.updateEditCustomField',
		MaintainxEndpointInputSchemas['customFields.updateEditCustomField'],
		MaintainxEndpointOutputSchemas['customFields.updateEditCustomField'],
	),
	delete: createMaintainxEndpoint(
		'customFields.delete',
		MaintainxEndpointInputSchemas['customFields.delete'],
		MaintainxEndpointOutputSchemas['customFields.delete'],
	),
} as const;

export const RootCauseAnalysisReports = {
	list: createMaintainxEndpoint(
		'rootCauseAnalysisReports.list',
		MaintainxEndpointInputSchemas['rootCauseAnalysisReports.list'],
		MaintainxEndpointOutputSchemas['rootCauseAnalysisReports.list'],
	),
	get: createMaintainxEndpoint(
		'rootCauseAnalysisReports.get',
		MaintainxEndpointInputSchemas['rootCauseAnalysisReports.get'],
		MaintainxEndpointOutputSchemas['rootCauseAnalysisReports.get'],
	),
} as const;

export const RotationSchedules = {
	list: createMaintainxEndpoint(
		'rotationSchedules.list',
		MaintainxEndpointInputSchemas['rotationSchedules.list'],
		MaintainxEndpointOutputSchemas['rotationSchedules.list'],
	),
	create: createMaintainxEndpoint(
		'rotationSchedules.create',
		MaintainxEndpointInputSchemas['rotationSchedules.create'],
		MaintainxEndpointOutputSchemas['rotationSchedules.create'],
	),
	get: createMaintainxEndpoint(
		'rotationSchedules.get',
		MaintainxEndpointInputSchemas['rotationSchedules.get'],
		MaintainxEndpointOutputSchemas['rotationSchedules.get'],
	),
	delete: createMaintainxEndpoint(
		'rotationSchedules.delete',
		MaintainxEndpointInputSchemas['rotationSchedules.delete'],
		MaintainxEndpointOutputSchemas['rotationSchedules.delete'],
	),
	update: createMaintainxEndpoint(
		'rotationSchedules.update',
		MaintainxEndpointInputSchemas['rotationSchedules.update'],
		MaintainxEndpointOutputSchemas['rotationSchedules.update'],
	),
	listAssignedUsers: createMaintainxEndpoint(
		'rotationSchedules.listAssignedUsers',
		MaintainxEndpointInputSchemas['rotationSchedules.listAssignedUsers'],
		MaintainxEndpointOutputSchemas['rotationSchedules.listAssignedUsers'],
	),
} as const;

export const WorkRequestPortals = {
	create: createMaintainxEndpoint(
		'workRequestPortals.create',
		MaintainxEndpointInputSchemas['workRequestPortals.create'],
		MaintainxEndpointOutputSchemas['workRequestPortals.create'],
	),
	list: createMaintainxEndpoint(
		'workRequestPortals.list',
		MaintainxEndpointInputSchemas['workRequestPortals.list'],
		MaintainxEndpointOutputSchemas['workRequestPortals.list'],
	),
	get: createMaintainxEndpoint(
		'workRequestPortals.get',
		MaintainxEndpointInputSchemas['workRequestPortals.get'],
		MaintainxEndpointOutputSchemas['workRequestPortals.get'],
	),
	update: createMaintainxEndpoint(
		'workRequestPortals.update',
		MaintainxEndpointInputSchemas['workRequestPortals.update'],
		MaintainxEndpointOutputSchemas['workRequestPortals.update'],
	),
	delete: createMaintainxEndpoint(
		'workRequestPortals.delete',
		MaintainxEndpointInputSchemas['workRequestPortals.delete'],
		MaintainxEndpointOutputSchemas['workRequestPortals.delete'],
	),
} as const;

export const Customers = {
	list: createMaintainxEndpoint(
		'customers.list',
		MaintainxEndpointInputSchemas['customers.list'],
		MaintainxEndpointOutputSchemas['customers.list'],
	),
	create: createMaintainxEndpoint(
		'customers.create',
		MaintainxEndpointInputSchemas['customers.create'],
		MaintainxEndpointOutputSchemas['customers.create'],
	),
	get: createMaintainxEndpoint(
		'customers.get',
		MaintainxEndpointInputSchemas['customers.get'],
		MaintainxEndpointOutputSchemas['customers.get'],
	),
	update: createMaintainxEndpoint(
		'customers.update',
		MaintainxEndpointInputSchemas['customers.update'],
		MaintainxEndpointOutputSchemas['customers.update'],
	),
} as const;

export const maintainxEndpoints = {
	assets: Assets,
	assetStatuses: AssetStatuses,
	assetCriticalities: AssetCriticalities,
	assetCustomStatuses: AssetCustomStatuses,
	categories: Categories,
	conversations: Conversations,
	versions: Versions,
	locations: Locations,
	maintenancePlans: MaintenancePlans,
	meterReadings: MeterReadings,
	meters: Meters,
	meterTriggers: MeterTriggers,
	manufacturers: Manufacturers,
	organizations: Organizations,
	parts: Parts,
	partTransferRequests: PartTransferRequests,
	purchaseOrders: PurchaseOrders,
	procedureTemplates: ProcedureTemplates,
	procedureTemplateRows: ProcedureTemplateRows,
	subscriptionsWebhooks: SubscriptionsWebhooks,
	teams: Teams,
	users: Users,
	vendors: Vendors,
	workOrders: WorkOrders,
	workPermits: WorkPermits,
	workRequests: WorkRequests,
	customFields: CustomFields,
	rootCauseAnalysisReports: RootCauseAnalysisReports,
	rotationSchedules: RotationSchedules,
	workRequestPortals: WorkRequestPortals,
	customers: Customers,
} as const;

export const MaintainxOperations = {
	'assets.create': Assets.create,
	'assets.list': Assets.list,
	'assets.getByExternalId': Assets.getByExternalId,
	'assets.upsertByExternalId': Assets.upsertByExternalId,
	'assets.deleteByExternalId': Assets.deleteByExternalId,
	'assets.get': Assets.get,
	'assets.update': Assets.update,
	'assets.delete': Assets.delete,
	'assets.updateAttachment': Assets.updateAttachment,
	'assets.removeAttachment': Assets.removeAttachment,
	'assets.updateThumbnail': Assets.updateThumbnail,
	'assets.createStatus': Assets.createStatus,
	'assetStatuses.list': AssetStatuses.list,
	'assetStatuses.update': AssetStatuses.update,
	'assetCriticalities.list': AssetCriticalities.list,
	'assetCriticalities.get': AssetCriticalities.get,
	'assetCustomStatuses.createAssetCustomStatusType':
		AssetCustomStatuses.createAssetCustomStatusType,
	'assetCustomStatuses.list': AssetCustomStatuses.list,
	'assetCustomStatuses.get': AssetCustomStatuses.get,
	'assetCustomStatuses.update': AssetCustomStatuses.update,
	'assetCustomStatuses.delete': AssetCustomStatuses.delete,
	'categories.create': Categories.create,
	'categories.list': Categories.list,
	'categories.get': Categories.get,
	'categories.update': Categories.update,
	'categories.delete': Categories.delete,
	'conversations.list': Conversations.list,
	'conversations.listMembers': Conversations.listMembers,
	'conversations.createMessageInConversation':
		Conversations.createMessageInConversation,
	'versions.list': Versions.list,
	'locations.create': Locations.create,
	'locations.list': Locations.list,
	'locations.getByExternalId': Locations.getByExternalId,
	'locations.upsertByExternalId': Locations.upsertByExternalId,
	'locations.deleteByExternalId': Locations.deleteByExternalId,
	'locations.get': Locations.get,
	'locations.update': Locations.update,
	'locations.delete': Locations.delete,
	'locations.updateAttachment': Locations.updateAttachment,
	'locations.removeAttachment': Locations.removeAttachment,
	'locations.updateThumbnail': Locations.updateThumbnail,
	'maintenancePlans.create': MaintenancePlans.create,
	'maintenancePlans.list': MaintenancePlans.list,
	'maintenancePlans.createWorkOrderBlueprint':
		MaintenancePlans.createWorkOrderBlueprint,
	'maintenancePlans.get': MaintenancePlans.get,
	'maintenancePlans.update': MaintenancePlans.update,
	'maintenancePlans.delete': MaintenancePlans.delete,
	'meterReadings.batchCreateMeterReadings':
		MeterReadings.batchCreateMeterReadings,
	'meterReadings.get': MeterReadings.get,
	'meters.create': Meters.create,
	'meters.list': Meters.list,
	'meters.get': Meters.get,
	'meters.update': Meters.update,
	'meters.delete': Meters.delete,
	'meterTriggers.create': MeterTriggers.create,
	'meterTriggers.list': MeterTriggers.list,
	'meterTriggers.get': MeterTriggers.get,
	'meterTriggers.update': MeterTriggers.update,
	'meterTriggers.delete': MeterTriggers.delete,
	'meterTriggers.updateWorkOrderTemplatesThumbnail':
		MeterTriggers.updateWorkOrderTemplatesThumbnail,
	'meterTriggers.updateWorkOrderTemplate':
		MeterTriggers.updateWorkOrderTemplate,
	'meterTriggers.updateWorkOrderTemplateAttachment':
		MeterTriggers.updateWorkOrderTemplateAttachment,
	'meterTriggers.removeWorkOrderTemplateAttachment':
		MeterTriggers.removeWorkOrderTemplateAttachment,
	'manufacturers.list': Manufacturers.list,
	'manufacturers.create': Manufacturers.create,
	'manufacturers.get': Manufacturers.get,
	'manufacturers.listModels': Manufacturers.listModels,
	'manufacturers.createModel': Manufacturers.createModel,
	'manufacturers.getModel': Manufacturers.getModel,
	'organizations.list': Organizations.list,
	'parts.create': Parts.create,
	'parts.list': Parts.list,
	'parts.getByExternalId': Parts.getByExternalId,
	'parts.upsertByExternalId': Parts.upsertByExternalId,
	'parts.deleteByExternalId': Parts.deleteByExternalId,
	'parts.get': Parts.get,
	'parts.update': Parts.update,
	'parts.delete': Parts.delete,
	'parts.updateAttachment': Parts.updateAttachment,
	'parts.removeAttachment': Parts.removeAttachment,
	'parts.updateThumbnail': Parts.updateThumbnail,
	'partTransferRequests.create': PartTransferRequests.create,
	'partTransferRequests.list': PartTransferRequests.list,
	'partTransferRequests.get': PartTransferRequests.get,
	'partTransferRequests.update': PartTransferRequests.update,
	'purchaseOrders.create': PurchaseOrders.create,
	'purchaseOrders.list': PurchaseOrders.list,
	'purchaseOrders.get': PurchaseOrders.get,
	'purchaseOrders.update': PurchaseOrders.update,
	'purchaseOrders.delete': PurchaseOrders.delete,
	'purchaseOrders.updateAttachment': PurchaseOrders.updateAttachment,
	'purchaseOrders.removeAttachment': PurchaseOrders.removeAttachment,
	'purchaseOrders.createCommentOnPurchaseOrder':
		PurchaseOrders.createCommentOnPurchaseOrder,
	'purchaseOrders.listComments': PurchaseOrders.listComments,
	'purchaseOrders.sendAsEmail': PurchaseOrders.sendAsEmail,
	'purchaseOrders.fulfillFulfillment': PurchaseOrders.fulfillFulfillment,
	'purchaseOrders.updateStatus': PurchaseOrders.updateStatus,
	'purchaseOrders.updateThumbnail': PurchaseOrders.updateThumbnail,
	'procedureTemplates.create': ProcedureTemplates.create,
	'procedureTemplates.list': ProcedureTemplates.list,
	'procedureTemplates.get': ProcedureTemplates.get,
	'procedureTemplates.update': ProcedureTemplates.update,
	'procedureTemplates.delete': ProcedureTemplates.delete,
	'procedureTemplateRows.update': ProcedureTemplateRows.update,
	'procedureTemplateRows.delete': ProcedureTemplateRows.delete,
	'procedureTemplateRows.removeAttachment':
		ProcedureTemplateRows.removeAttachment,
	'procedureTemplateRows.updateAttachment':
		ProcedureTemplateRows.updateAttachment,
	'subscriptionsWebhooks.createSubscription':
		SubscriptionsWebhooks.createSubscription,
	'subscriptionsWebhooks.getSubscription':
		SubscriptionsWebhooks.getSubscription,
	'subscriptionsWebhooks.updateSubscription':
		SubscriptionsWebhooks.updateSubscription,
	'subscriptionsWebhooks.removeSubscription':
		SubscriptionsWebhooks.removeSubscription,
	'subscriptionsWebhooks.getSecretInformation':
		SubscriptionsWebhooks.getSecretInformation,
	'teams.create': Teams.create,
	'teams.list': Teams.list,
	'teams.get': Teams.get,
	'teams.update': Teams.update,
	'teams.delete': Teams.delete,
	'teams.addUserToTeam': Teams.addUserToTeam,
	'teams.listMembers': Teams.listMembers,
	'teams.updateMember': Teams.updateMember,
	'teams.removeUserFromTeam': Teams.removeUserFromTeam,
	'users.create': Users.create,
	'users.list': Users.list,
	'users.get': Users.get,
	'users.update': Users.update,
	'users.delete': Users.delete,
	'users.createDirectMessageToUser': Users.createDirectMessageToUser,
	'vendors.create': Vendors.create,
	'vendors.list': Vendors.list,
	'vendors.get': Vendors.get,
	'vendors.update': Vendors.update,
	'vendors.delete': Vendors.delete,
	'vendors.updateAttachment': Vendors.updateAttachment,
	'vendors.removeAttachment': Vendors.removeAttachment,
	'vendors.createContact': Vendors.createContact,
	'vendors.listContacts': Vendors.listContacts,
	'vendors.getContact': Vendors.getContact,
	'vendors.updateContact': Vendors.updateContact,
	'vendors.deleteContact': Vendors.deleteContact,
	'vendors.updateThumbnail': Vendors.updateThumbnail,
	'workOrders.create': WorkOrders.create,
	'workOrders.list': WorkOrders.list,
	'workOrders.getByExternalId': WorkOrders.getByExternalId,
	'workOrders.upsertByExternalId': WorkOrders.upsertByExternalId,
	'workOrders.deleteByExternalId': WorkOrders.deleteByExternalId,
	'workOrders.get': WorkOrders.get,
	'workOrders.update': WorkOrders.update,
	'workOrders.delete': WorkOrders.delete,
	'workOrders.updateAttachment': WorkOrders.updateAttachment,
	'workOrders.removeAttachment': WorkOrders.removeAttachment,
	'workOrders.createCommentOnWorkOrder': WorkOrders.createCommentOnWorkOrder,
	'workOrders.listComments': WorkOrders.listComments,
	'workOrders.createCostOnWorkOrder': WorkOrders.createCostOnWorkOrder,
	'workOrders.getCostsInformation': WorkOrders.getCostsInformation,
	'workOrders.sendAsEmail': WorkOrders.sendAsEmail,
	'workOrders.updatePartStatus': WorkOrders.updatePartStatus,
	'workOrders.detachProcedureFromWorkOrder':
		WorkOrders.detachProcedureFromWorkOrder,
	'workOrders.deleteProcedureFieldAttachment':
		WorkOrders.deleteProcedureFieldAttachment,
	'workOrders.updateProcedureFieldAttachment':
		WorkOrders.updateProcedureFieldAttachment,
	'workOrders.updateStatus': WorkOrders.updateStatus,
	'workOrders.listSubWorkOrders': WorkOrders.listSubWorkOrders,
	'workOrders.updateThumbnail': WorkOrders.updateThumbnail,
	'workPermits.sign': WorkPermits.sign,
	'workRequests.create': WorkRequests.create,
	'workRequests.list': WorkRequests.list,
	'workRequests.getByExternalId': WorkRequests.getByExternalId,
	'workRequests.upsertByExternalId': WorkRequests.upsertByExternalId,
	'workRequests.deleteByExternalId': WorkRequests.deleteByExternalId,
	'workRequests.get': WorkRequests.get,
	'workRequests.delete': WorkRequests.delete,
	'workRequests.update': WorkRequests.update,
	'workRequests.updateAttachment': WorkRequests.updateAttachment,
	'workRequests.removeAttachment': WorkRequests.removeAttachment,
	'workRequests.updateThumbnail': WorkRequests.updateThumbnail,
	'users.setWorkShifts': Users.setWorkShifts,
	'customFields.create': CustomFields.create,
	'customFields.get': CustomFields.get,
	'customFields.updateEditCustomField': CustomFields.updateEditCustomField,
	'customFields.delete': CustomFields.delete,
	'rootCauseAnalysisReports.list': RootCauseAnalysisReports.list,
	'rootCauseAnalysisReports.get': RootCauseAnalysisReports.get,
	'rotationSchedules.list': RotationSchedules.list,
	'rotationSchedules.create': RotationSchedules.create,
	'rotationSchedules.get': RotationSchedules.get,
	'rotationSchedules.delete': RotationSchedules.delete,
	'rotationSchedules.update': RotationSchedules.update,
	'rotationSchedules.listAssignedUsers': RotationSchedules.listAssignedUsers,
	'workRequestPortals.create': WorkRequestPortals.create,
	'workRequestPortals.list': WorkRequestPortals.list,
	'workRequestPortals.get': WorkRequestPortals.get,
	'workRequestPortals.update': WorkRequestPortals.update,
	'workRequestPortals.delete': WorkRequestPortals.delete,
	'customers.list': Customers.list,
	'customers.create': Customers.create,
	'customers.get': Customers.get,
	'customers.update': Customers.update,
} as const;

export * from './fixtures';
export * from './routes';
export * from './types';
export const MaintainxOperationKeys = [
	'assets.create',
	'assets.list',
	'assets.getByExternalId',
	'assets.upsertByExternalId',
	'assets.deleteByExternalId',
	'assets.get',
	'assets.update',
	'assets.delete',
	'assets.updateAttachment',
	'assets.removeAttachment',
	'assets.updateThumbnail',
	'assets.createStatus',
	'assetStatuses.list',
	'assetStatuses.update',
	'assetCriticalities.list',
	'assetCriticalities.get',
	'assetCustomStatuses.createAssetCustomStatusType',
	'assetCustomStatuses.list',
	'assetCustomStatuses.get',
	'assetCustomStatuses.update',
	'assetCustomStatuses.delete',
	'categories.create',
	'categories.list',
	'categories.get',
	'categories.update',
	'categories.delete',
	'conversations.list',
	'conversations.listMembers',
	'conversations.createMessageInConversation',
	'versions.list',
	'locations.create',
	'locations.list',
	'locations.getByExternalId',
	'locations.upsertByExternalId',
	'locations.deleteByExternalId',
	'locations.get',
	'locations.update',
	'locations.delete',
	'locations.updateAttachment',
	'locations.removeAttachment',
	'locations.updateThumbnail',
	'maintenancePlans.create',
	'maintenancePlans.list',
	'maintenancePlans.createWorkOrderBlueprint',
	'maintenancePlans.get',
	'maintenancePlans.update',
	'maintenancePlans.delete',
	'meterReadings.batchCreateMeterReadings',
	'meterReadings.get',
	'meters.create',
	'meters.list',
	'meters.get',
	'meters.update',
	'meters.delete',
	'meterTriggers.create',
	'meterTriggers.list',
	'meterTriggers.get',
	'meterTriggers.update',
	'meterTriggers.delete',
	'meterTriggers.updateWorkOrderTemplatesThumbnail',
	'meterTriggers.updateWorkOrderTemplate',
	'meterTriggers.updateWorkOrderTemplateAttachment',
	'meterTriggers.removeWorkOrderTemplateAttachment',
	'manufacturers.list',
	'manufacturers.create',
	'manufacturers.get',
	'manufacturers.listModels',
	'manufacturers.createModel',
	'manufacturers.getModel',
	'organizations.list',
	'parts.create',
	'parts.list',
	'parts.getByExternalId',
	'parts.upsertByExternalId',
	'parts.deleteByExternalId',
	'parts.get',
	'parts.update',
	'parts.delete',
	'parts.updateAttachment',
	'parts.removeAttachment',
	'parts.updateThumbnail',
	'partTransferRequests.create',
	'partTransferRequests.list',
	'partTransferRequests.get',
	'partTransferRequests.update',
	'purchaseOrders.create',
	'purchaseOrders.list',
	'purchaseOrders.get',
	'purchaseOrders.update',
	'purchaseOrders.delete',
	'purchaseOrders.updateAttachment',
	'purchaseOrders.removeAttachment',
	'purchaseOrders.createCommentOnPurchaseOrder',
	'purchaseOrders.listComments',
	'purchaseOrders.sendAsEmail',
	'purchaseOrders.fulfillFulfillment',
	'purchaseOrders.updateStatus',
	'purchaseOrders.updateThumbnail',
	'procedureTemplates.create',
	'procedureTemplates.list',
	'procedureTemplates.get',
	'procedureTemplates.update',
	'procedureTemplates.delete',
	'procedureTemplateRows.update',
	'procedureTemplateRows.delete',
	'procedureTemplateRows.removeAttachment',
	'procedureTemplateRows.updateAttachment',
	'subscriptionsWebhooks.createSubscription',
	'subscriptionsWebhooks.getSubscription',
	'subscriptionsWebhooks.updateSubscription',
	'subscriptionsWebhooks.removeSubscription',
	'subscriptionsWebhooks.getSecretInformation',
	'teams.create',
	'teams.list',
	'teams.get',
	'teams.update',
	'teams.delete',
	'teams.addUserToTeam',
	'teams.listMembers',
	'teams.updateMember',
	'teams.removeUserFromTeam',
	'users.create',
	'users.list',
	'users.get',
	'users.update',
	'users.delete',
	'users.createDirectMessageToUser',
	'vendors.create',
	'vendors.list',
	'vendors.get',
	'vendors.update',
	'vendors.delete',
	'vendors.updateAttachment',
	'vendors.removeAttachment',
	'vendors.createContact',
	'vendors.listContacts',
	'vendors.getContact',
	'vendors.updateContact',
	'vendors.deleteContact',
	'vendors.updateThumbnail',
	'workOrders.create',
	'workOrders.list',
	'workOrders.getByExternalId',
	'workOrders.upsertByExternalId',
	'workOrders.deleteByExternalId',
	'workOrders.get',
	'workOrders.update',
	'workOrders.delete',
	'workOrders.updateAttachment',
	'workOrders.removeAttachment',
	'workOrders.createCommentOnWorkOrder',
	'workOrders.listComments',
	'workOrders.createCostOnWorkOrder',
	'workOrders.getCostsInformation',
	'workOrders.sendAsEmail',
	'workOrders.updatePartStatus',
	'workOrders.detachProcedureFromWorkOrder',
	'workOrders.deleteProcedureFieldAttachment',
	'workOrders.updateProcedureFieldAttachment',
	'workOrders.updateStatus',
	'workOrders.listSubWorkOrders',
	'workOrders.updateThumbnail',
	'workPermits.sign',
	'workRequests.create',
	'workRequests.list',
	'workRequests.getByExternalId',
	'workRequests.upsertByExternalId',
	'workRequests.deleteByExternalId',
	'workRequests.get',
	'workRequests.delete',
	'workRequests.update',
	'workRequests.updateAttachment',
	'workRequests.removeAttachment',
	'workRequests.updateThumbnail',
	'users.setWorkShifts',
	'customFields.create',
	'customFields.get',
	'customFields.updateEditCustomField',
	'customFields.delete',
	'rootCauseAnalysisReports.list',
	'rootCauseAnalysisReports.get',
	'rotationSchedules.list',
	'rotationSchedules.create',
	'rotationSchedules.get',
	'rotationSchedules.delete',
	'rotationSchedules.update',
	'rotationSchedules.listAssignedUsers',
	'workRequestPortals.create',
	'workRequestPortals.list',
	'workRequestPortals.get',
	'workRequestPortals.update',
	'workRequestPortals.delete',
	'customers.list',
	'customers.create',
	'customers.get',
	'customers.update',
] as const;
