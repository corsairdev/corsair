import {
	MaintainxEndpointInputSchemas,
	MaintainxEndpointOutputSchemas,
} from './types';

export const MaintainxEndpointSchemas = {
	'assets.create': {
		input: MaintainxEndpointInputSchemas['assets.create'],
		output: MaintainxEndpointOutputSchemas['assets.create'],
	},
	'assets.list': {
		input: MaintainxEndpointInputSchemas['assets.list'],
		output: MaintainxEndpointOutputSchemas['assets.list'],
	},
	'assets.getByExternalId': {
		input: MaintainxEndpointInputSchemas['assets.getByExternalId'],
		output: MaintainxEndpointOutputSchemas['assets.getByExternalId'],
	},
	'assets.upsertByExternalId': {
		input: MaintainxEndpointInputSchemas['assets.upsertByExternalId'],
		output: MaintainxEndpointOutputSchemas['assets.upsertByExternalId'],
	},
	'assets.deleteByExternalId': {
		input: MaintainxEndpointInputSchemas['assets.deleteByExternalId'],
		output: MaintainxEndpointOutputSchemas['assets.deleteByExternalId'],
	},
	'assets.get': {
		input: MaintainxEndpointInputSchemas['assets.get'],
		output: MaintainxEndpointOutputSchemas['assets.get'],
	},
	'assets.update': {
		input: MaintainxEndpointInputSchemas['assets.update'],
		output: MaintainxEndpointOutputSchemas['assets.update'],
	},
	'assets.delete': {
		input: MaintainxEndpointInputSchemas['assets.delete'],
		output: MaintainxEndpointOutputSchemas['assets.delete'],
	},
	'assets.updateAttachment': {
		input: MaintainxEndpointInputSchemas['assets.updateAttachment'],
		output: MaintainxEndpointOutputSchemas['assets.updateAttachment'],
	},
	'assets.removeAttachment': {
		input: MaintainxEndpointInputSchemas['assets.removeAttachment'],
		output: MaintainxEndpointOutputSchemas['assets.removeAttachment'],
	},
	'assets.updateThumbnail': {
		input: MaintainxEndpointInputSchemas['assets.updateThumbnail'],
		output: MaintainxEndpointOutputSchemas['assets.updateThumbnail'],
	},
	'assets.createStatus': {
		input: MaintainxEndpointInputSchemas['assets.createStatus'],
		output: MaintainxEndpointOutputSchemas['assets.createStatus'],
	},
	'assetStatuses.list': {
		input: MaintainxEndpointInputSchemas['assetStatuses.list'],
		output: MaintainxEndpointOutputSchemas['assetStatuses.list'],
	},
	'assetStatuses.update': {
		input: MaintainxEndpointInputSchemas['assetStatuses.update'],
		output: MaintainxEndpointOutputSchemas['assetStatuses.update'],
	},
	'assetCriticalities.list': {
		input: MaintainxEndpointInputSchemas['assetCriticalities.list'],
		output: MaintainxEndpointOutputSchemas['assetCriticalities.list'],
	},
	'assetCriticalities.get': {
		input: MaintainxEndpointInputSchemas['assetCriticalities.get'],
		output: MaintainxEndpointOutputSchemas['assetCriticalities.get'],
	},
	'assetCustomStatuses.createAssetCustomStatusType': {
		input:
			MaintainxEndpointInputSchemas[
				'assetCustomStatuses.createAssetCustomStatusType'
			],
		output:
			MaintainxEndpointOutputSchemas[
				'assetCustomStatuses.createAssetCustomStatusType'
			],
	},
	'assetCustomStatuses.list': {
		input: MaintainxEndpointInputSchemas['assetCustomStatuses.list'],
		output: MaintainxEndpointOutputSchemas['assetCustomStatuses.list'],
	},
	'assetCustomStatuses.get': {
		input: MaintainxEndpointInputSchemas['assetCustomStatuses.get'],
		output: MaintainxEndpointOutputSchemas['assetCustomStatuses.get'],
	},
	'assetCustomStatuses.update': {
		input: MaintainxEndpointInputSchemas['assetCustomStatuses.update'],
		output: MaintainxEndpointOutputSchemas['assetCustomStatuses.update'],
	},
	'assetCustomStatuses.delete': {
		input: MaintainxEndpointInputSchemas['assetCustomStatuses.delete'],
		output: MaintainxEndpointOutputSchemas['assetCustomStatuses.delete'],
	},
	'categories.create': {
		input: MaintainxEndpointInputSchemas['categories.create'],
		output: MaintainxEndpointOutputSchemas['categories.create'],
	},
	'categories.list': {
		input: MaintainxEndpointInputSchemas['categories.list'],
		output: MaintainxEndpointOutputSchemas['categories.list'],
	},
	'categories.get': {
		input: MaintainxEndpointInputSchemas['categories.get'],
		output: MaintainxEndpointOutputSchemas['categories.get'],
	},
	'categories.update': {
		input: MaintainxEndpointInputSchemas['categories.update'],
		output: MaintainxEndpointOutputSchemas['categories.update'],
	},
	'categories.delete': {
		input: MaintainxEndpointInputSchemas['categories.delete'],
		output: MaintainxEndpointOutputSchemas['categories.delete'],
	},
	'conversations.list': {
		input: MaintainxEndpointInputSchemas['conversations.list'],
		output: MaintainxEndpointOutputSchemas['conversations.list'],
	},
	'conversations.listMembers': {
		input: MaintainxEndpointInputSchemas['conversations.listMembers'],
		output: MaintainxEndpointOutputSchemas['conversations.listMembers'],
	},
	'conversations.createMessageInConversation': {
		input:
			MaintainxEndpointInputSchemas[
				'conversations.createMessageInConversation'
			],
		output:
			MaintainxEndpointOutputSchemas[
				'conversations.createMessageInConversation'
			],
	},
	'versions.list': {
		input: MaintainxEndpointInputSchemas['versions.list'],
		output: MaintainxEndpointOutputSchemas['versions.list'],
	},
	'locations.create': {
		input: MaintainxEndpointInputSchemas['locations.create'],
		output: MaintainxEndpointOutputSchemas['locations.create'],
	},
	'locations.list': {
		input: MaintainxEndpointInputSchemas['locations.list'],
		output: MaintainxEndpointOutputSchemas['locations.list'],
	},
	'locations.getByExternalId': {
		input: MaintainxEndpointInputSchemas['locations.getByExternalId'],
		output: MaintainxEndpointOutputSchemas['locations.getByExternalId'],
	},
	'locations.upsertByExternalId': {
		input: MaintainxEndpointInputSchemas['locations.upsertByExternalId'],
		output: MaintainxEndpointOutputSchemas['locations.upsertByExternalId'],
	},
	'locations.deleteByExternalId': {
		input: MaintainxEndpointInputSchemas['locations.deleteByExternalId'],
		output: MaintainxEndpointOutputSchemas['locations.deleteByExternalId'],
	},
	'locations.get': {
		input: MaintainxEndpointInputSchemas['locations.get'],
		output: MaintainxEndpointOutputSchemas['locations.get'],
	},
	'locations.update': {
		input: MaintainxEndpointInputSchemas['locations.update'],
		output: MaintainxEndpointOutputSchemas['locations.update'],
	},
	'locations.delete': {
		input: MaintainxEndpointInputSchemas['locations.delete'],
		output: MaintainxEndpointOutputSchemas['locations.delete'],
	},
	'locations.updateAttachment': {
		input: MaintainxEndpointInputSchemas['locations.updateAttachment'],
		output: MaintainxEndpointOutputSchemas['locations.updateAttachment'],
	},
	'locations.removeAttachment': {
		input: MaintainxEndpointInputSchemas['locations.removeAttachment'],
		output: MaintainxEndpointOutputSchemas['locations.removeAttachment'],
	},
	'locations.updateThumbnail': {
		input: MaintainxEndpointInputSchemas['locations.updateThumbnail'],
		output: MaintainxEndpointOutputSchemas['locations.updateThumbnail'],
	},
	'maintenancePlans.create': {
		input: MaintainxEndpointInputSchemas['maintenancePlans.create'],
		output: MaintainxEndpointOutputSchemas['maintenancePlans.create'],
	},
	'maintenancePlans.list': {
		input: MaintainxEndpointInputSchemas['maintenancePlans.list'],
		output: MaintainxEndpointOutputSchemas['maintenancePlans.list'],
	},
	'maintenancePlans.createWorkOrderBlueprint': {
		input:
			MaintainxEndpointInputSchemas[
				'maintenancePlans.createWorkOrderBlueprint'
			],
		output:
			MaintainxEndpointOutputSchemas[
				'maintenancePlans.createWorkOrderBlueprint'
			],
	},
	'maintenancePlans.get': {
		input: MaintainxEndpointInputSchemas['maintenancePlans.get'],
		output: MaintainxEndpointOutputSchemas['maintenancePlans.get'],
	},
	'maintenancePlans.update': {
		input: MaintainxEndpointInputSchemas['maintenancePlans.update'],
		output: MaintainxEndpointOutputSchemas['maintenancePlans.update'],
	},
	'maintenancePlans.delete': {
		input: MaintainxEndpointInputSchemas['maintenancePlans.delete'],
		output: MaintainxEndpointOutputSchemas['maintenancePlans.delete'],
	},
	'meterReadings.batchCreateMeterReadings': {
		input:
			MaintainxEndpointInputSchemas['meterReadings.batchCreateMeterReadings'],
		output:
			MaintainxEndpointOutputSchemas['meterReadings.batchCreateMeterReadings'],
	},
	'meterReadings.get': {
		input: MaintainxEndpointInputSchemas['meterReadings.get'],
		output: MaintainxEndpointOutputSchemas['meterReadings.get'],
	},
	'meters.create': {
		input: MaintainxEndpointInputSchemas['meters.create'],
		output: MaintainxEndpointOutputSchemas['meters.create'],
	},
	'meters.list': {
		input: MaintainxEndpointInputSchemas['meters.list'],
		output: MaintainxEndpointOutputSchemas['meters.list'],
	},
	'meters.get': {
		input: MaintainxEndpointInputSchemas['meters.get'],
		output: MaintainxEndpointOutputSchemas['meters.get'],
	},
	'meters.update': {
		input: MaintainxEndpointInputSchemas['meters.update'],
		output: MaintainxEndpointOutputSchemas['meters.update'],
	},
	'meters.delete': {
		input: MaintainxEndpointInputSchemas['meters.delete'],
		output: MaintainxEndpointOutputSchemas['meters.delete'],
	},
	'meterTriggers.create': {
		input: MaintainxEndpointInputSchemas['meterTriggers.create'],
		output: MaintainxEndpointOutputSchemas['meterTriggers.create'],
	},
	'meterTriggers.list': {
		input: MaintainxEndpointInputSchemas['meterTriggers.list'],
		output: MaintainxEndpointOutputSchemas['meterTriggers.list'],
	},
	'meterTriggers.get': {
		input: MaintainxEndpointInputSchemas['meterTriggers.get'],
		output: MaintainxEndpointOutputSchemas['meterTriggers.get'],
	},
	'meterTriggers.update': {
		input: MaintainxEndpointInputSchemas['meterTriggers.update'],
		output: MaintainxEndpointOutputSchemas['meterTriggers.update'],
	},
	'meterTriggers.delete': {
		input: MaintainxEndpointInputSchemas['meterTriggers.delete'],
		output: MaintainxEndpointOutputSchemas['meterTriggers.delete'],
	},
	'meterTriggers.updateWorkOrderTemplatesThumbnail': {
		input:
			MaintainxEndpointInputSchemas[
				'meterTriggers.updateWorkOrderTemplatesThumbnail'
			],
		output:
			MaintainxEndpointOutputSchemas[
				'meterTriggers.updateWorkOrderTemplatesThumbnail'
			],
	},
	'meterTriggers.updateWorkOrderTemplate': {
		input:
			MaintainxEndpointInputSchemas['meterTriggers.updateWorkOrderTemplate'],
		output:
			MaintainxEndpointOutputSchemas['meterTriggers.updateWorkOrderTemplate'],
	},
	'meterTriggers.updateWorkOrderTemplateAttachment': {
		input:
			MaintainxEndpointInputSchemas[
				'meterTriggers.updateWorkOrderTemplateAttachment'
			],
		output:
			MaintainxEndpointOutputSchemas[
				'meterTriggers.updateWorkOrderTemplateAttachment'
			],
	},
	'meterTriggers.removeWorkOrderTemplateAttachment': {
		input:
			MaintainxEndpointInputSchemas[
				'meterTriggers.removeWorkOrderTemplateAttachment'
			],
		output:
			MaintainxEndpointOutputSchemas[
				'meterTriggers.removeWorkOrderTemplateAttachment'
			],
	},
	'manufacturers.list': {
		input: MaintainxEndpointInputSchemas['manufacturers.list'],
		output: MaintainxEndpointOutputSchemas['manufacturers.list'],
	},
	'manufacturers.create': {
		input: MaintainxEndpointInputSchemas['manufacturers.create'],
		output: MaintainxEndpointOutputSchemas['manufacturers.create'],
	},
	'manufacturers.get': {
		input: MaintainxEndpointInputSchemas['manufacturers.get'],
		output: MaintainxEndpointOutputSchemas['manufacturers.get'],
	},
	'manufacturers.listModels': {
		input: MaintainxEndpointInputSchemas['manufacturers.listModels'],
		output: MaintainxEndpointOutputSchemas['manufacturers.listModels'],
	},
	'manufacturers.createModel': {
		input: MaintainxEndpointInputSchemas['manufacturers.createModel'],
		output: MaintainxEndpointOutputSchemas['manufacturers.createModel'],
	},
	'manufacturers.getModel': {
		input: MaintainxEndpointInputSchemas['manufacturers.getModel'],
		output: MaintainxEndpointOutputSchemas['manufacturers.getModel'],
	},
	'organizations.list': {
		input: MaintainxEndpointInputSchemas['organizations.list'],
		output: MaintainxEndpointOutputSchemas['organizations.list'],
	},
	'parts.create': {
		input: MaintainxEndpointInputSchemas['parts.create'],
		output: MaintainxEndpointOutputSchemas['parts.create'],
	},
	'parts.list': {
		input: MaintainxEndpointInputSchemas['parts.list'],
		output: MaintainxEndpointOutputSchemas['parts.list'],
	},
	'parts.getByExternalId': {
		input: MaintainxEndpointInputSchemas['parts.getByExternalId'],
		output: MaintainxEndpointOutputSchemas['parts.getByExternalId'],
	},
	'parts.upsertByExternalId': {
		input: MaintainxEndpointInputSchemas['parts.upsertByExternalId'],
		output: MaintainxEndpointOutputSchemas['parts.upsertByExternalId'],
	},
	'parts.deleteByExternalId': {
		input: MaintainxEndpointInputSchemas['parts.deleteByExternalId'],
		output: MaintainxEndpointOutputSchemas['parts.deleteByExternalId'],
	},
	'parts.get': {
		input: MaintainxEndpointInputSchemas['parts.get'],
		output: MaintainxEndpointOutputSchemas['parts.get'],
	},
	'parts.update': {
		input: MaintainxEndpointInputSchemas['parts.update'],
		output: MaintainxEndpointOutputSchemas['parts.update'],
	},
	'parts.delete': {
		input: MaintainxEndpointInputSchemas['parts.delete'],
		output: MaintainxEndpointOutputSchemas['parts.delete'],
	},
	'parts.updateAttachment': {
		input: MaintainxEndpointInputSchemas['parts.updateAttachment'],
		output: MaintainxEndpointOutputSchemas['parts.updateAttachment'],
	},
	'parts.removeAttachment': {
		input: MaintainxEndpointInputSchemas['parts.removeAttachment'],
		output: MaintainxEndpointOutputSchemas['parts.removeAttachment'],
	},
	'parts.updateThumbnail': {
		input: MaintainxEndpointInputSchemas['parts.updateThumbnail'],
		output: MaintainxEndpointOutputSchemas['parts.updateThumbnail'],
	},
	'partTransferRequests.create': {
		input: MaintainxEndpointInputSchemas['partTransferRequests.create'],
		output: MaintainxEndpointOutputSchemas['partTransferRequests.create'],
	},
	'partTransferRequests.list': {
		input: MaintainxEndpointInputSchemas['partTransferRequests.list'],
		output: MaintainxEndpointOutputSchemas['partTransferRequests.list'],
	},
	'partTransferRequests.get': {
		input: MaintainxEndpointInputSchemas['partTransferRequests.get'],
		output: MaintainxEndpointOutputSchemas['partTransferRequests.get'],
	},
	'partTransferRequests.update': {
		input: MaintainxEndpointInputSchemas['partTransferRequests.update'],
		output: MaintainxEndpointOutputSchemas['partTransferRequests.update'],
	},
	'purchaseOrders.create': {
		input: MaintainxEndpointInputSchemas['purchaseOrders.create'],
		output: MaintainxEndpointOutputSchemas['purchaseOrders.create'],
	},
	'purchaseOrders.list': {
		input: MaintainxEndpointInputSchemas['purchaseOrders.list'],
		output: MaintainxEndpointOutputSchemas['purchaseOrders.list'],
	},
	'purchaseOrders.get': {
		input: MaintainxEndpointInputSchemas['purchaseOrders.get'],
		output: MaintainxEndpointOutputSchemas['purchaseOrders.get'],
	},
	'purchaseOrders.update': {
		input: MaintainxEndpointInputSchemas['purchaseOrders.update'],
		output: MaintainxEndpointOutputSchemas['purchaseOrders.update'],
	},
	'purchaseOrders.delete': {
		input: MaintainxEndpointInputSchemas['purchaseOrders.delete'],
		output: MaintainxEndpointOutputSchemas['purchaseOrders.delete'],
	},
	'purchaseOrders.updateAttachment': {
		input: MaintainxEndpointInputSchemas['purchaseOrders.updateAttachment'],
		output: MaintainxEndpointOutputSchemas['purchaseOrders.updateAttachment'],
	},
	'purchaseOrders.removeAttachment': {
		input: MaintainxEndpointInputSchemas['purchaseOrders.removeAttachment'],
		output: MaintainxEndpointOutputSchemas['purchaseOrders.removeAttachment'],
	},
	'purchaseOrders.createCommentOnPurchaseOrder': {
		input:
			MaintainxEndpointInputSchemas[
				'purchaseOrders.createCommentOnPurchaseOrder'
			],
		output:
			MaintainxEndpointOutputSchemas[
				'purchaseOrders.createCommentOnPurchaseOrder'
			],
	},
	'purchaseOrders.listComments': {
		input: MaintainxEndpointInputSchemas['purchaseOrders.listComments'],
		output: MaintainxEndpointOutputSchemas['purchaseOrders.listComments'],
	},
	'purchaseOrders.sendAsEmail': {
		input: MaintainxEndpointInputSchemas['purchaseOrders.sendAsEmail'],
		output: MaintainxEndpointOutputSchemas['purchaseOrders.sendAsEmail'],
	},
	'purchaseOrders.fulfillFulfillment': {
		input: MaintainxEndpointInputSchemas['purchaseOrders.fulfillFulfillment'],
		output: MaintainxEndpointOutputSchemas['purchaseOrders.fulfillFulfillment'],
	},
	'purchaseOrders.updateStatus': {
		input: MaintainxEndpointInputSchemas['purchaseOrders.updateStatus'],
		output: MaintainxEndpointOutputSchemas['purchaseOrders.updateStatus'],
	},
	'purchaseOrders.updateThumbnail': {
		input: MaintainxEndpointInputSchemas['purchaseOrders.updateThumbnail'],
		output: MaintainxEndpointOutputSchemas['purchaseOrders.updateThumbnail'],
	},
	'procedureTemplates.create': {
		input: MaintainxEndpointInputSchemas['procedureTemplates.create'],
		output: MaintainxEndpointOutputSchemas['procedureTemplates.create'],
	},
	'procedureTemplates.list': {
		input: MaintainxEndpointInputSchemas['procedureTemplates.list'],
		output: MaintainxEndpointOutputSchemas['procedureTemplates.list'],
	},
	'procedureTemplates.get': {
		input: MaintainxEndpointInputSchemas['procedureTemplates.get'],
		output: MaintainxEndpointOutputSchemas['procedureTemplates.get'],
	},
	'procedureTemplates.update': {
		input: MaintainxEndpointInputSchemas['procedureTemplates.update'],
		output: MaintainxEndpointOutputSchemas['procedureTemplates.update'],
	},
	'procedureTemplates.delete': {
		input: MaintainxEndpointInputSchemas['procedureTemplates.delete'],
		output: MaintainxEndpointOutputSchemas['procedureTemplates.delete'],
	},
	'procedureTemplateRows.update': {
		input: MaintainxEndpointInputSchemas['procedureTemplateRows.update'],
		output: MaintainxEndpointOutputSchemas['procedureTemplateRows.update'],
	},
	'procedureTemplateRows.delete': {
		input: MaintainxEndpointInputSchemas['procedureTemplateRows.delete'],
		output: MaintainxEndpointOutputSchemas['procedureTemplateRows.delete'],
	},
	'procedureTemplateRows.removeAttachment': {
		input:
			MaintainxEndpointInputSchemas['procedureTemplateRows.removeAttachment'],
		output:
			MaintainxEndpointOutputSchemas['procedureTemplateRows.removeAttachment'],
	},
	'procedureTemplateRows.updateAttachment': {
		input:
			MaintainxEndpointInputSchemas['procedureTemplateRows.updateAttachment'],
		output:
			MaintainxEndpointOutputSchemas['procedureTemplateRows.updateAttachment'],
	},
	'subscriptionsWebhooks.createSubscription': {
		input:
			MaintainxEndpointInputSchemas['subscriptionsWebhooks.createSubscription'],
		output:
			MaintainxEndpointOutputSchemas[
				'subscriptionsWebhooks.createSubscription'
			],
	},
	'subscriptionsWebhooks.getSubscription': {
		input:
			MaintainxEndpointInputSchemas['subscriptionsWebhooks.getSubscription'],
		output:
			MaintainxEndpointOutputSchemas['subscriptionsWebhooks.getSubscription'],
	},
	'subscriptionsWebhooks.updateSubscription': {
		input:
			MaintainxEndpointInputSchemas['subscriptionsWebhooks.updateSubscription'],
		output:
			MaintainxEndpointOutputSchemas[
				'subscriptionsWebhooks.updateSubscription'
			],
	},
	'subscriptionsWebhooks.removeSubscription': {
		input:
			MaintainxEndpointInputSchemas['subscriptionsWebhooks.removeSubscription'],
		output:
			MaintainxEndpointOutputSchemas[
				'subscriptionsWebhooks.removeSubscription'
			],
	},
	'subscriptionsWebhooks.getSecretInformation': {
		input:
			MaintainxEndpointInputSchemas[
				'subscriptionsWebhooks.getSecretInformation'
			],
		output:
			MaintainxEndpointOutputSchemas[
				'subscriptionsWebhooks.getSecretInformation'
			],
	},
	'teams.create': {
		input: MaintainxEndpointInputSchemas['teams.create'],
		output: MaintainxEndpointOutputSchemas['teams.create'],
	},
	'teams.list': {
		input: MaintainxEndpointInputSchemas['teams.list'],
		output: MaintainxEndpointOutputSchemas['teams.list'],
	},
	'teams.get': {
		input: MaintainxEndpointInputSchemas['teams.get'],
		output: MaintainxEndpointOutputSchemas['teams.get'],
	},
	'teams.update': {
		input: MaintainxEndpointInputSchemas['teams.update'],
		output: MaintainxEndpointOutputSchemas['teams.update'],
	},
	'teams.delete': {
		input: MaintainxEndpointInputSchemas['teams.delete'],
		output: MaintainxEndpointOutputSchemas['teams.delete'],
	},
	'teams.addUserToTeam': {
		input: MaintainxEndpointInputSchemas['teams.addUserToTeam'],
		output: MaintainxEndpointOutputSchemas['teams.addUserToTeam'],
	},
	'teams.listMembers': {
		input: MaintainxEndpointInputSchemas['teams.listMembers'],
		output: MaintainxEndpointOutputSchemas['teams.listMembers'],
	},
	'teams.updateMember': {
		input: MaintainxEndpointInputSchemas['teams.updateMember'],
		output: MaintainxEndpointOutputSchemas['teams.updateMember'],
	},
	'teams.removeUserFromTeam': {
		input: MaintainxEndpointInputSchemas['teams.removeUserFromTeam'],
		output: MaintainxEndpointOutputSchemas['teams.removeUserFromTeam'],
	},
	'users.create': {
		input: MaintainxEndpointInputSchemas['users.create'],
		output: MaintainxEndpointOutputSchemas['users.create'],
	},
	'users.list': {
		input: MaintainxEndpointInputSchemas['users.list'],
		output: MaintainxEndpointOutputSchemas['users.list'],
	},
	'users.get': {
		input: MaintainxEndpointInputSchemas['users.get'],
		output: MaintainxEndpointOutputSchemas['users.get'],
	},
	'users.update': {
		input: MaintainxEndpointInputSchemas['users.update'],
		output: MaintainxEndpointOutputSchemas['users.update'],
	},
	'users.delete': {
		input: MaintainxEndpointInputSchemas['users.delete'],
		output: MaintainxEndpointOutputSchemas['users.delete'],
	},
	'users.createDirectMessageToUser': {
		input: MaintainxEndpointInputSchemas['users.createDirectMessageToUser'],
		output: MaintainxEndpointOutputSchemas['users.createDirectMessageToUser'],
	},
	'vendors.create': {
		input: MaintainxEndpointInputSchemas['vendors.create'],
		output: MaintainxEndpointOutputSchemas['vendors.create'],
	},
	'vendors.list': {
		input: MaintainxEndpointInputSchemas['vendors.list'],
		output: MaintainxEndpointOutputSchemas['vendors.list'],
	},
	'vendors.get': {
		input: MaintainxEndpointInputSchemas['vendors.get'],
		output: MaintainxEndpointOutputSchemas['vendors.get'],
	},
	'vendors.update': {
		input: MaintainxEndpointInputSchemas['vendors.update'],
		output: MaintainxEndpointOutputSchemas['vendors.update'],
	},
	'vendors.delete': {
		input: MaintainxEndpointInputSchemas['vendors.delete'],
		output: MaintainxEndpointOutputSchemas['vendors.delete'],
	},
	'vendors.updateAttachment': {
		input: MaintainxEndpointInputSchemas['vendors.updateAttachment'],
		output: MaintainxEndpointOutputSchemas['vendors.updateAttachment'],
	},
	'vendors.removeAttachment': {
		input: MaintainxEndpointInputSchemas['vendors.removeAttachment'],
		output: MaintainxEndpointOutputSchemas['vendors.removeAttachment'],
	},
	'vendors.createContact': {
		input: MaintainxEndpointInputSchemas['vendors.createContact'],
		output: MaintainxEndpointOutputSchemas['vendors.createContact'],
	},
	'vendors.listContacts': {
		input: MaintainxEndpointInputSchemas['vendors.listContacts'],
		output: MaintainxEndpointOutputSchemas['vendors.listContacts'],
	},
	'vendors.getContact': {
		input: MaintainxEndpointInputSchemas['vendors.getContact'],
		output: MaintainxEndpointOutputSchemas['vendors.getContact'],
	},
	'vendors.updateContact': {
		input: MaintainxEndpointInputSchemas['vendors.updateContact'],
		output: MaintainxEndpointOutputSchemas['vendors.updateContact'],
	},
	'vendors.deleteContact': {
		input: MaintainxEndpointInputSchemas['vendors.deleteContact'],
		output: MaintainxEndpointOutputSchemas['vendors.deleteContact'],
	},
	'vendors.updateThumbnail': {
		input: MaintainxEndpointInputSchemas['vendors.updateThumbnail'],
		output: MaintainxEndpointOutputSchemas['vendors.updateThumbnail'],
	},
	'workOrders.create': {
		input: MaintainxEndpointInputSchemas['workOrders.create'],
		output: MaintainxEndpointOutputSchemas['workOrders.create'],
	},
	'workOrders.list': {
		input: MaintainxEndpointInputSchemas['workOrders.list'],
		output: MaintainxEndpointOutputSchemas['workOrders.list'],
	},
	'workOrders.getByExternalId': {
		input: MaintainxEndpointInputSchemas['workOrders.getByExternalId'],
		output: MaintainxEndpointOutputSchemas['workOrders.getByExternalId'],
	},
	'workOrders.upsertByExternalId': {
		input: MaintainxEndpointInputSchemas['workOrders.upsertByExternalId'],
		output: MaintainxEndpointOutputSchemas['workOrders.upsertByExternalId'],
	},
	'workOrders.deleteByExternalId': {
		input: MaintainxEndpointInputSchemas['workOrders.deleteByExternalId'],
		output: MaintainxEndpointOutputSchemas['workOrders.deleteByExternalId'],
	},
	'workOrders.get': {
		input: MaintainxEndpointInputSchemas['workOrders.get'],
		output: MaintainxEndpointOutputSchemas['workOrders.get'],
	},
	'workOrders.update': {
		input: MaintainxEndpointInputSchemas['workOrders.update'],
		output: MaintainxEndpointOutputSchemas['workOrders.update'],
	},
	'workOrders.delete': {
		input: MaintainxEndpointInputSchemas['workOrders.delete'],
		output: MaintainxEndpointOutputSchemas['workOrders.delete'],
	},
	'workOrders.updateAttachment': {
		input: MaintainxEndpointInputSchemas['workOrders.updateAttachment'],
		output: MaintainxEndpointOutputSchemas['workOrders.updateAttachment'],
	},
	'workOrders.removeAttachment': {
		input: MaintainxEndpointInputSchemas['workOrders.removeAttachment'],
		output: MaintainxEndpointOutputSchemas['workOrders.removeAttachment'],
	},
	'workOrders.createCommentOnWorkOrder': {
		input: MaintainxEndpointInputSchemas['workOrders.createCommentOnWorkOrder'],
		output:
			MaintainxEndpointOutputSchemas['workOrders.createCommentOnWorkOrder'],
	},
	'workOrders.listComments': {
		input: MaintainxEndpointInputSchemas['workOrders.listComments'],
		output: MaintainxEndpointOutputSchemas['workOrders.listComments'],
	},
	'workOrders.createCostOnWorkOrder': {
		input: MaintainxEndpointInputSchemas['workOrders.createCostOnWorkOrder'],
		output: MaintainxEndpointOutputSchemas['workOrders.createCostOnWorkOrder'],
	},
	'workOrders.getCostsInformation': {
		input: MaintainxEndpointInputSchemas['workOrders.getCostsInformation'],
		output: MaintainxEndpointOutputSchemas['workOrders.getCostsInformation'],
	},
	'workOrders.sendAsEmail': {
		input: MaintainxEndpointInputSchemas['workOrders.sendAsEmail'],
		output: MaintainxEndpointOutputSchemas['workOrders.sendAsEmail'],
	},
	'workOrders.updatePartStatus': {
		input: MaintainxEndpointInputSchemas['workOrders.updatePartStatus'],
		output: MaintainxEndpointOutputSchemas['workOrders.updatePartStatus'],
	},
	'workOrders.detachProcedureFromWorkOrder': {
		input:
			MaintainxEndpointInputSchemas['workOrders.detachProcedureFromWorkOrder'],
		output:
			MaintainxEndpointOutputSchemas['workOrders.detachProcedureFromWorkOrder'],
	},
	'workOrders.deleteProcedureFieldAttachment': {
		input:
			MaintainxEndpointInputSchemas[
				'workOrders.deleteProcedureFieldAttachment'
			],
		output:
			MaintainxEndpointOutputSchemas[
				'workOrders.deleteProcedureFieldAttachment'
			],
	},
	'workOrders.updateProcedureFieldAttachment': {
		input:
			MaintainxEndpointInputSchemas[
				'workOrders.updateProcedureFieldAttachment'
			],
		output:
			MaintainxEndpointOutputSchemas[
				'workOrders.updateProcedureFieldAttachment'
			],
	},
	'workOrders.updateStatus': {
		input: MaintainxEndpointInputSchemas['workOrders.updateStatus'],
		output: MaintainxEndpointOutputSchemas['workOrders.updateStatus'],
	},
	'workOrders.listSubWorkOrders': {
		input: MaintainxEndpointInputSchemas['workOrders.listSubWorkOrders'],
		output: MaintainxEndpointOutputSchemas['workOrders.listSubWorkOrders'],
	},
	'workOrders.updateThumbnail': {
		input: MaintainxEndpointInputSchemas['workOrders.updateThumbnail'],
		output: MaintainxEndpointOutputSchemas['workOrders.updateThumbnail'],
	},
	'workPermits.sign': {
		input: MaintainxEndpointInputSchemas['workPermits.sign'],
		output: MaintainxEndpointOutputSchemas['workPermits.sign'],
	},
	'workRequests.create': {
		input: MaintainxEndpointInputSchemas['workRequests.create'],
		output: MaintainxEndpointOutputSchemas['workRequests.create'],
	},
	'workRequests.list': {
		input: MaintainxEndpointInputSchemas['workRequests.list'],
		output: MaintainxEndpointOutputSchemas['workRequests.list'],
	},
	'workRequests.getByExternalId': {
		input: MaintainxEndpointInputSchemas['workRequests.getByExternalId'],
		output: MaintainxEndpointOutputSchemas['workRequests.getByExternalId'],
	},
	'workRequests.upsertByExternalId': {
		input: MaintainxEndpointInputSchemas['workRequests.upsertByExternalId'],
		output: MaintainxEndpointOutputSchemas['workRequests.upsertByExternalId'],
	},
	'workRequests.deleteByExternalId': {
		input: MaintainxEndpointInputSchemas['workRequests.deleteByExternalId'],
		output: MaintainxEndpointOutputSchemas['workRequests.deleteByExternalId'],
	},
	'workRequests.get': {
		input: MaintainxEndpointInputSchemas['workRequests.get'],
		output: MaintainxEndpointOutputSchemas['workRequests.get'],
	},
	'workRequests.delete': {
		input: MaintainxEndpointInputSchemas['workRequests.delete'],
		output: MaintainxEndpointOutputSchemas['workRequests.delete'],
	},
	'workRequests.update': {
		input: MaintainxEndpointInputSchemas['workRequests.update'],
		output: MaintainxEndpointOutputSchemas['workRequests.update'],
	},
	'workRequests.updateAttachment': {
		input: MaintainxEndpointInputSchemas['workRequests.updateAttachment'],
		output: MaintainxEndpointOutputSchemas['workRequests.updateAttachment'],
	},
	'workRequests.removeAttachment': {
		input: MaintainxEndpointInputSchemas['workRequests.removeAttachment'],
		output: MaintainxEndpointOutputSchemas['workRequests.removeAttachment'],
	},
	'workRequests.updateThumbnail': {
		input: MaintainxEndpointInputSchemas['workRequests.updateThumbnail'],
		output: MaintainxEndpointOutputSchemas['workRequests.updateThumbnail'],
	},
	'users.setWorkShifts': {
		input: MaintainxEndpointInputSchemas['users.setWorkShifts'],
		output: MaintainxEndpointOutputSchemas['users.setWorkShifts'],
	},
	'customFields.create': {
		input: MaintainxEndpointInputSchemas['customFields.create'],
		output: MaintainxEndpointOutputSchemas['customFields.create'],
	},
	'customFields.get': {
		input: MaintainxEndpointInputSchemas['customFields.get'],
		output: MaintainxEndpointOutputSchemas['customFields.get'],
	},
	'customFields.updateEditCustomField': {
		input: MaintainxEndpointInputSchemas['customFields.updateEditCustomField'],
		output:
			MaintainxEndpointOutputSchemas['customFields.updateEditCustomField'],
	},
	'customFields.delete': {
		input: MaintainxEndpointInputSchemas['customFields.delete'],
		output: MaintainxEndpointOutputSchemas['customFields.delete'],
	},
	'rootCauseAnalysisReports.list': {
		input: MaintainxEndpointInputSchemas['rootCauseAnalysisReports.list'],
		output: MaintainxEndpointOutputSchemas['rootCauseAnalysisReports.list'],
	},
	'rootCauseAnalysisReports.get': {
		input: MaintainxEndpointInputSchemas['rootCauseAnalysisReports.get'],
		output: MaintainxEndpointOutputSchemas['rootCauseAnalysisReports.get'],
	},
	'rotationSchedules.list': {
		input: MaintainxEndpointInputSchemas['rotationSchedules.list'],
		output: MaintainxEndpointOutputSchemas['rotationSchedules.list'],
	},
	'rotationSchedules.create': {
		input: MaintainxEndpointInputSchemas['rotationSchedules.create'],
		output: MaintainxEndpointOutputSchemas['rotationSchedules.create'],
	},
	'rotationSchedules.get': {
		input: MaintainxEndpointInputSchemas['rotationSchedules.get'],
		output: MaintainxEndpointOutputSchemas['rotationSchedules.get'],
	},
	'rotationSchedules.delete': {
		input: MaintainxEndpointInputSchemas['rotationSchedules.delete'],
		output: MaintainxEndpointOutputSchemas['rotationSchedules.delete'],
	},
	'rotationSchedules.update': {
		input: MaintainxEndpointInputSchemas['rotationSchedules.update'],
		output: MaintainxEndpointOutputSchemas['rotationSchedules.update'],
	},
	'rotationSchedules.listAssignedUsers': {
		input: MaintainxEndpointInputSchemas['rotationSchedules.listAssignedUsers'],
		output:
			MaintainxEndpointOutputSchemas['rotationSchedules.listAssignedUsers'],
	},
	'workRequestPortals.create': {
		input: MaintainxEndpointInputSchemas['workRequestPortals.create'],
		output: MaintainxEndpointOutputSchemas['workRequestPortals.create'],
	},
	'workRequestPortals.list': {
		input: MaintainxEndpointInputSchemas['workRequestPortals.list'],
		output: MaintainxEndpointOutputSchemas['workRequestPortals.list'],
	},
	'workRequestPortals.get': {
		input: MaintainxEndpointInputSchemas['workRequestPortals.get'],
		output: MaintainxEndpointOutputSchemas['workRequestPortals.get'],
	},
	'workRequestPortals.update': {
		input: MaintainxEndpointInputSchemas['workRequestPortals.update'],
		output: MaintainxEndpointOutputSchemas['workRequestPortals.update'],
	},
	'workRequestPortals.delete': {
		input: MaintainxEndpointInputSchemas['workRequestPortals.delete'],
		output: MaintainxEndpointOutputSchemas['workRequestPortals.delete'],
	},
	'customers.list': {
		input: MaintainxEndpointInputSchemas['customers.list'],
		output: MaintainxEndpointOutputSchemas['customers.list'],
	},
	'customers.create': {
		input: MaintainxEndpointInputSchemas['customers.create'],
		output: MaintainxEndpointOutputSchemas['customers.create'],
	},
	'customers.get': {
		input: MaintainxEndpointInputSchemas['customers.get'],
		output: MaintainxEndpointOutputSchemas['customers.get'],
	},
	'customers.update': {
		input: MaintainxEndpointInputSchemas['customers.update'],
		output: MaintainxEndpointOutputSchemas['customers.update'],
	},
} as const;
