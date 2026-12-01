import { MaintainxRoutes } from './routes';

export const MaintainxEndpointMeta = {
	'assets.create': {
		riskLevel: MaintainxRoutes['assets.create'].riskLevel,
		description: MaintainxRoutes['assets.create'].description,
	},
	'assets.list': {
		riskLevel: MaintainxRoutes['assets.list'].riskLevel,
		description: MaintainxRoutes['assets.list'].description,
	},
	'assets.getByExternalId': {
		riskLevel: MaintainxRoutes['assets.getByExternalId'].riskLevel,
		description: MaintainxRoutes['assets.getByExternalId'].description,
	},
	'assets.upsertByExternalId': {
		riskLevel: MaintainxRoutes['assets.upsertByExternalId'].riskLevel,
		description: MaintainxRoutes['assets.upsertByExternalId'].description,
	},
	'assets.deleteByExternalId': {
		riskLevel: MaintainxRoutes['assets.deleteByExternalId'].riskLevel,
		description: MaintainxRoutes['assets.deleteByExternalId'].description,
		irreversible: true,
	},
	'assets.get': {
		riskLevel: MaintainxRoutes['assets.get'].riskLevel,
		description: MaintainxRoutes['assets.get'].description,
	},
	'assets.update': {
		riskLevel: MaintainxRoutes['assets.update'].riskLevel,
		description: MaintainxRoutes['assets.update'].description,
	},
	'assets.delete': {
		riskLevel: MaintainxRoutes['assets.delete'].riskLevel,
		description: MaintainxRoutes['assets.delete'].description,
		irreversible: true,
	},
	'assets.updateAttachment': {
		riskLevel: MaintainxRoutes['assets.updateAttachment'].riskLevel,
		description: MaintainxRoutes['assets.updateAttachment'].description,
	},
	'assets.removeAttachment': {
		riskLevel: MaintainxRoutes['assets.removeAttachment'].riskLevel,
		description: MaintainxRoutes['assets.removeAttachment'].description,
		irreversible: true,
	},
	'assets.updateThumbnail': {
		riskLevel: MaintainxRoutes['assets.updateThumbnail'].riskLevel,
		description: MaintainxRoutes['assets.updateThumbnail'].description,
	},
	'assets.createStatus': {
		riskLevel: MaintainxRoutes['assets.createStatus'].riskLevel,
		description: MaintainxRoutes['assets.createStatus'].description,
	},
	'assetStatuses.list': {
		riskLevel: MaintainxRoutes['assetStatuses.list'].riskLevel,
		description: MaintainxRoutes['assetStatuses.list'].description,
	},
	'assetStatuses.update': {
		riskLevel: MaintainxRoutes['assetStatuses.update'].riskLevel,
		description: MaintainxRoutes['assetStatuses.update'].description,
	},
	'assetCriticalities.list': {
		riskLevel: MaintainxRoutes['assetCriticalities.list'].riskLevel,
		description: MaintainxRoutes['assetCriticalities.list'].description,
	},
	'assetCriticalities.get': {
		riskLevel: MaintainxRoutes['assetCriticalities.get'].riskLevel,
		description: MaintainxRoutes['assetCriticalities.get'].description,
	},
	'assetCustomStatuses.createAssetCustomStatusType': {
		riskLevel:
			MaintainxRoutes['assetCustomStatuses.createAssetCustomStatusType']
				.riskLevel,
		description:
			MaintainxRoutes['assetCustomStatuses.createAssetCustomStatusType']
				.description,
	},
	'assetCustomStatuses.list': {
		riskLevel: MaintainxRoutes['assetCustomStatuses.list'].riskLevel,
		description: MaintainxRoutes['assetCustomStatuses.list'].description,
	},
	'assetCustomStatuses.get': {
		riskLevel: MaintainxRoutes['assetCustomStatuses.get'].riskLevel,
		description: MaintainxRoutes['assetCustomStatuses.get'].description,
	},
	'assetCustomStatuses.update': {
		riskLevel: MaintainxRoutes['assetCustomStatuses.update'].riskLevel,
		description: MaintainxRoutes['assetCustomStatuses.update'].description,
	},
	'assetCustomStatuses.delete': {
		riskLevel: MaintainxRoutes['assetCustomStatuses.delete'].riskLevel,
		description: MaintainxRoutes['assetCustomStatuses.delete'].description,
		irreversible: true,
	},
	'categories.create': {
		riskLevel: MaintainxRoutes['categories.create'].riskLevel,
		description: MaintainxRoutes['categories.create'].description,
	},
	'categories.list': {
		riskLevel: MaintainxRoutes['categories.list'].riskLevel,
		description: MaintainxRoutes['categories.list'].description,
	},
	'categories.get': {
		riskLevel: MaintainxRoutes['categories.get'].riskLevel,
		description: MaintainxRoutes['categories.get'].description,
	},
	'categories.update': {
		riskLevel: MaintainxRoutes['categories.update'].riskLevel,
		description: MaintainxRoutes['categories.update'].description,
	},
	'categories.delete': {
		riskLevel: MaintainxRoutes['categories.delete'].riskLevel,
		description: MaintainxRoutes['categories.delete'].description,
		irreversible: true,
	},
	'conversations.list': {
		riskLevel: MaintainxRoutes['conversations.list'].riskLevel,
		description: MaintainxRoutes['conversations.list'].description,
	},
	'conversations.listMembers': {
		riskLevel: MaintainxRoutes['conversations.listMembers'].riskLevel,
		description: MaintainxRoutes['conversations.listMembers'].description,
	},
	'conversations.createMessageInConversation': {
		riskLevel:
			MaintainxRoutes['conversations.createMessageInConversation'].riskLevel,
		description:
			MaintainxRoutes['conversations.createMessageInConversation'].description,
		irreversible: true,
	},
	'versions.list': {
		riskLevel: MaintainxRoutes['versions.list'].riskLevel,
		description: MaintainxRoutes['versions.list'].description,
	},
	'locations.create': {
		riskLevel: MaintainxRoutes['locations.create'].riskLevel,
		description: MaintainxRoutes['locations.create'].description,
	},
	'locations.list': {
		riskLevel: MaintainxRoutes['locations.list'].riskLevel,
		description: MaintainxRoutes['locations.list'].description,
	},
	'locations.getByExternalId': {
		riskLevel: MaintainxRoutes['locations.getByExternalId'].riskLevel,
		description: MaintainxRoutes['locations.getByExternalId'].description,
	},
	'locations.upsertByExternalId': {
		riskLevel: MaintainxRoutes['locations.upsertByExternalId'].riskLevel,
		description: MaintainxRoutes['locations.upsertByExternalId'].description,
	},
	'locations.deleteByExternalId': {
		riskLevel: MaintainxRoutes['locations.deleteByExternalId'].riskLevel,
		description: MaintainxRoutes['locations.deleteByExternalId'].description,
		irreversible: true,
	},
	'locations.get': {
		riskLevel: MaintainxRoutes['locations.get'].riskLevel,
		description: MaintainxRoutes['locations.get'].description,
	},
	'locations.update': {
		riskLevel: MaintainxRoutes['locations.update'].riskLevel,
		description: MaintainxRoutes['locations.update'].description,
	},
	'locations.delete': {
		riskLevel: MaintainxRoutes['locations.delete'].riskLevel,
		description: MaintainxRoutes['locations.delete'].description,
		irreversible: true,
	},
	'locations.updateAttachment': {
		riskLevel: MaintainxRoutes['locations.updateAttachment'].riskLevel,
		description: MaintainxRoutes['locations.updateAttachment'].description,
	},
	'locations.removeAttachment': {
		riskLevel: MaintainxRoutes['locations.removeAttachment'].riskLevel,
		description: MaintainxRoutes['locations.removeAttachment'].description,
		irreversible: true,
	},
	'locations.updateThumbnail': {
		riskLevel: MaintainxRoutes['locations.updateThumbnail'].riskLevel,
		description: MaintainxRoutes['locations.updateThumbnail'].description,
	},
	'maintenancePlans.create': {
		riskLevel: MaintainxRoutes['maintenancePlans.create'].riskLevel,
		description: MaintainxRoutes['maintenancePlans.create'].description,
	},
	'maintenancePlans.list': {
		riskLevel: MaintainxRoutes['maintenancePlans.list'].riskLevel,
		description: MaintainxRoutes['maintenancePlans.list'].description,
	},
	'maintenancePlans.createWorkOrderBlueprint': {
		riskLevel:
			MaintainxRoutes['maintenancePlans.createWorkOrderBlueprint'].riskLevel,
		description:
			MaintainxRoutes['maintenancePlans.createWorkOrderBlueprint'].description,
	},
	'maintenancePlans.get': {
		riskLevel: MaintainxRoutes['maintenancePlans.get'].riskLevel,
		description: MaintainxRoutes['maintenancePlans.get'].description,
	},
	'maintenancePlans.update': {
		riskLevel: MaintainxRoutes['maintenancePlans.update'].riskLevel,
		description: MaintainxRoutes['maintenancePlans.update'].description,
	},
	'maintenancePlans.delete': {
		riskLevel: MaintainxRoutes['maintenancePlans.delete'].riskLevel,
		description: MaintainxRoutes['maintenancePlans.delete'].description,
		irreversible: true,
	},
	'meterReadings.batchCreateMeterReadings': {
		riskLevel:
			MaintainxRoutes['meterReadings.batchCreateMeterReadings'].riskLevel,
		description:
			MaintainxRoutes['meterReadings.batchCreateMeterReadings'].description,
	},
	'meterReadings.get': {
		riskLevel: MaintainxRoutes['meterReadings.get'].riskLevel,
		description: MaintainxRoutes['meterReadings.get'].description,
	},
	'meters.create': {
		riskLevel: MaintainxRoutes['meters.create'].riskLevel,
		description: MaintainxRoutes['meters.create'].description,
	},
	'meters.list': {
		riskLevel: MaintainxRoutes['meters.list'].riskLevel,
		description: MaintainxRoutes['meters.list'].description,
	},
	'meters.get': {
		riskLevel: MaintainxRoutes['meters.get'].riskLevel,
		description: MaintainxRoutes['meters.get'].description,
	},
	'meters.update': {
		riskLevel: MaintainxRoutes['meters.update'].riskLevel,
		description: MaintainxRoutes['meters.update'].description,
	},
	'meters.delete': {
		riskLevel: MaintainxRoutes['meters.delete'].riskLevel,
		description: MaintainxRoutes['meters.delete'].description,
		irreversible: true,
	},
	'meterTriggers.create': {
		riskLevel: MaintainxRoutes['meterTriggers.create'].riskLevel,
		description: MaintainxRoutes['meterTriggers.create'].description,
	},
	'meterTriggers.list': {
		riskLevel: MaintainxRoutes['meterTriggers.list'].riskLevel,
		description: MaintainxRoutes['meterTriggers.list'].description,
	},
	'meterTriggers.get': {
		riskLevel: MaintainxRoutes['meterTriggers.get'].riskLevel,
		description: MaintainxRoutes['meterTriggers.get'].description,
	},
	'meterTriggers.update': {
		riskLevel: MaintainxRoutes['meterTriggers.update'].riskLevel,
		description: MaintainxRoutes['meterTriggers.update'].description,
	},
	'meterTriggers.delete': {
		riskLevel: MaintainxRoutes['meterTriggers.delete'].riskLevel,
		description: MaintainxRoutes['meterTriggers.delete'].description,
		irreversible: true,
	},
	'meterTriggers.updateWorkOrderTemplatesThumbnail': {
		riskLevel:
			MaintainxRoutes['meterTriggers.updateWorkOrderTemplatesThumbnail']
				.riskLevel,
		description:
			MaintainxRoutes['meterTriggers.updateWorkOrderTemplatesThumbnail']
				.description,
	},
	'meterTriggers.updateWorkOrderTemplate': {
		riskLevel:
			MaintainxRoutes['meterTriggers.updateWorkOrderTemplate'].riskLevel,
		description:
			MaintainxRoutes['meterTriggers.updateWorkOrderTemplate'].description,
	},
	'meterTriggers.updateWorkOrderTemplateAttachment': {
		riskLevel:
			MaintainxRoutes['meterTriggers.updateWorkOrderTemplateAttachment']
				.riskLevel,
		description:
			MaintainxRoutes['meterTriggers.updateWorkOrderTemplateAttachment']
				.description,
	},
	'meterTriggers.removeWorkOrderTemplateAttachment': {
		riskLevel:
			MaintainxRoutes['meterTriggers.removeWorkOrderTemplateAttachment']
				.riskLevel,
		description:
			MaintainxRoutes['meterTriggers.removeWorkOrderTemplateAttachment']
				.description,
		irreversible: true,
	},
	'manufacturers.list': {
		riskLevel: MaintainxRoutes['manufacturers.list'].riskLevel,
		description: MaintainxRoutes['manufacturers.list'].description,
	},
	'manufacturers.create': {
		riskLevel: MaintainxRoutes['manufacturers.create'].riskLevel,
		description: MaintainxRoutes['manufacturers.create'].description,
	},
	'manufacturers.get': {
		riskLevel: MaintainxRoutes['manufacturers.get'].riskLevel,
		description: MaintainxRoutes['manufacturers.get'].description,
	},
	'manufacturers.listModels': {
		riskLevel: MaintainxRoutes['manufacturers.listModels'].riskLevel,
		description: MaintainxRoutes['manufacturers.listModels'].description,
	},
	'manufacturers.createModel': {
		riskLevel: MaintainxRoutes['manufacturers.createModel'].riskLevel,
		description: MaintainxRoutes['manufacturers.createModel'].description,
	},
	'manufacturers.getModel': {
		riskLevel: MaintainxRoutes['manufacturers.getModel'].riskLevel,
		description: MaintainxRoutes['manufacturers.getModel'].description,
	},
	'organizations.list': {
		riskLevel: MaintainxRoutes['organizations.list'].riskLevel,
		description: MaintainxRoutes['organizations.list'].description,
	},
	'parts.create': {
		riskLevel: MaintainxRoutes['parts.create'].riskLevel,
		description: MaintainxRoutes['parts.create'].description,
	},
	'parts.list': {
		riskLevel: MaintainxRoutes['parts.list'].riskLevel,
		description: MaintainxRoutes['parts.list'].description,
	},
	'parts.getByExternalId': {
		riskLevel: MaintainxRoutes['parts.getByExternalId'].riskLevel,
		description: MaintainxRoutes['parts.getByExternalId'].description,
	},
	'parts.upsertByExternalId': {
		riskLevel: MaintainxRoutes['parts.upsertByExternalId'].riskLevel,
		description: MaintainxRoutes['parts.upsertByExternalId'].description,
	},
	'parts.deleteByExternalId': {
		riskLevel: MaintainxRoutes['parts.deleteByExternalId'].riskLevel,
		description: MaintainxRoutes['parts.deleteByExternalId'].description,
		irreversible: true,
	},
	'parts.get': {
		riskLevel: MaintainxRoutes['parts.get'].riskLevel,
		description: MaintainxRoutes['parts.get'].description,
	},
	'parts.update': {
		riskLevel: MaintainxRoutes['parts.update'].riskLevel,
		description: MaintainxRoutes['parts.update'].description,
	},
	'parts.delete': {
		riskLevel: MaintainxRoutes['parts.delete'].riskLevel,
		description: MaintainxRoutes['parts.delete'].description,
		irreversible: true,
	},
	'parts.updateAttachment': {
		riskLevel: MaintainxRoutes['parts.updateAttachment'].riskLevel,
		description: MaintainxRoutes['parts.updateAttachment'].description,
	},
	'parts.removeAttachment': {
		riskLevel: MaintainxRoutes['parts.removeAttachment'].riskLevel,
		description: MaintainxRoutes['parts.removeAttachment'].description,
		irreversible: true,
	},
	'parts.updateThumbnail': {
		riskLevel: MaintainxRoutes['parts.updateThumbnail'].riskLevel,
		description: MaintainxRoutes['parts.updateThumbnail'].description,
	},
	'partTransferRequests.create': {
		riskLevel: MaintainxRoutes['partTransferRequests.create'].riskLevel,
		description: MaintainxRoutes['partTransferRequests.create'].description,
	},
	'partTransferRequests.list': {
		riskLevel: MaintainxRoutes['partTransferRequests.list'].riskLevel,
		description: MaintainxRoutes['partTransferRequests.list'].description,
	},
	'partTransferRequests.get': {
		riskLevel: MaintainxRoutes['partTransferRequests.get'].riskLevel,
		description: MaintainxRoutes['partTransferRequests.get'].description,
	},
	'partTransferRequests.update': {
		riskLevel: MaintainxRoutes['partTransferRequests.update'].riskLevel,
		description: MaintainxRoutes['partTransferRequests.update'].description,
	},
	'purchaseOrders.create': {
		riskLevel: MaintainxRoutes['purchaseOrders.create'].riskLevel,
		description: MaintainxRoutes['purchaseOrders.create'].description,
	},
	'purchaseOrders.list': {
		riskLevel: MaintainxRoutes['purchaseOrders.list'].riskLevel,
		description: MaintainxRoutes['purchaseOrders.list'].description,
	},
	'purchaseOrders.get': {
		riskLevel: MaintainxRoutes['purchaseOrders.get'].riskLevel,
		description: MaintainxRoutes['purchaseOrders.get'].description,
	},
	'purchaseOrders.update': {
		riskLevel: MaintainxRoutes['purchaseOrders.update'].riskLevel,
		description: MaintainxRoutes['purchaseOrders.update'].description,
	},
	'purchaseOrders.delete': {
		riskLevel: MaintainxRoutes['purchaseOrders.delete'].riskLevel,
		description: MaintainxRoutes['purchaseOrders.delete'].description,
		irreversible: true,
	},
	'purchaseOrders.updateAttachment': {
		riskLevel: MaintainxRoutes['purchaseOrders.updateAttachment'].riskLevel,
		description: MaintainxRoutes['purchaseOrders.updateAttachment'].description,
	},
	'purchaseOrders.removeAttachment': {
		riskLevel: MaintainxRoutes['purchaseOrders.removeAttachment'].riskLevel,
		description: MaintainxRoutes['purchaseOrders.removeAttachment'].description,
		irreversible: true,
	},
	'purchaseOrders.createCommentOnPurchaseOrder': {
		riskLevel:
			MaintainxRoutes['purchaseOrders.createCommentOnPurchaseOrder'].riskLevel,
		description:
			MaintainxRoutes['purchaseOrders.createCommentOnPurchaseOrder']
				.description,
		irreversible: true,
	},
	'purchaseOrders.listComments': {
		riskLevel: MaintainxRoutes['purchaseOrders.listComments'].riskLevel,
		description: MaintainxRoutes['purchaseOrders.listComments'].description,
	},
	'purchaseOrders.sendAsEmail': {
		riskLevel: MaintainxRoutes['purchaseOrders.sendAsEmail'].riskLevel,
		description: MaintainxRoutes['purchaseOrders.sendAsEmail'].description,
		irreversible: true,
	},
	'purchaseOrders.fulfillFulfillment': {
		riskLevel: MaintainxRoutes['purchaseOrders.fulfillFulfillment'].riskLevel,
		description:
			MaintainxRoutes['purchaseOrders.fulfillFulfillment'].description,
		irreversible: true,
	},
	'purchaseOrders.updateStatus': {
		riskLevel: MaintainxRoutes['purchaseOrders.updateStatus'].riskLevel,
		description: MaintainxRoutes['purchaseOrders.updateStatus'].description,
	},
	'purchaseOrders.updateThumbnail': {
		riskLevel: MaintainxRoutes['purchaseOrders.updateThumbnail'].riskLevel,
		description: MaintainxRoutes['purchaseOrders.updateThumbnail'].description,
	},
	'procedureTemplates.create': {
		riskLevel: MaintainxRoutes['procedureTemplates.create'].riskLevel,
		description: MaintainxRoutes['procedureTemplates.create'].description,
	},
	'procedureTemplates.list': {
		riskLevel: MaintainxRoutes['procedureTemplates.list'].riskLevel,
		description: MaintainxRoutes['procedureTemplates.list'].description,
	},
	'procedureTemplates.get': {
		riskLevel: MaintainxRoutes['procedureTemplates.get'].riskLevel,
		description: MaintainxRoutes['procedureTemplates.get'].description,
	},
	'procedureTemplates.update': {
		riskLevel: MaintainxRoutes['procedureTemplates.update'].riskLevel,
		description: MaintainxRoutes['procedureTemplates.update'].description,
	},
	'procedureTemplates.delete': {
		riskLevel: MaintainxRoutes['procedureTemplates.delete'].riskLevel,
		description: MaintainxRoutes['procedureTemplates.delete'].description,
		irreversible: true,
	},
	'procedureTemplateRows.update': {
		riskLevel: MaintainxRoutes['procedureTemplateRows.update'].riskLevel,
		description: MaintainxRoutes['procedureTemplateRows.update'].description,
	},
	'procedureTemplateRows.delete': {
		riskLevel: MaintainxRoutes['procedureTemplateRows.delete'].riskLevel,
		description: MaintainxRoutes['procedureTemplateRows.delete'].description,
		irreversible: true,
	},
	'procedureTemplateRows.removeAttachment': {
		riskLevel:
			MaintainxRoutes['procedureTemplateRows.removeAttachment'].riskLevel,
		description:
			MaintainxRoutes['procedureTemplateRows.removeAttachment'].description,
		irreversible: true,
	},
	'procedureTemplateRows.updateAttachment': {
		riskLevel:
			MaintainxRoutes['procedureTemplateRows.updateAttachment'].riskLevel,
		description:
			MaintainxRoutes['procedureTemplateRows.updateAttachment'].description,
	},
	'subscriptionsWebhooks.createSubscription': {
		riskLevel:
			MaintainxRoutes['subscriptionsWebhooks.createSubscription'].riskLevel,
		description:
			MaintainxRoutes['subscriptionsWebhooks.createSubscription'].description,
	},
	'subscriptionsWebhooks.getSubscription': {
		riskLevel:
			MaintainxRoutes['subscriptionsWebhooks.getSubscription'].riskLevel,
		description:
			MaintainxRoutes['subscriptionsWebhooks.getSubscription'].description,
	},
	'subscriptionsWebhooks.updateSubscription': {
		riskLevel:
			MaintainxRoutes['subscriptionsWebhooks.updateSubscription'].riskLevel,
		description:
			MaintainxRoutes['subscriptionsWebhooks.updateSubscription'].description,
	},
	'subscriptionsWebhooks.removeSubscription': {
		riskLevel:
			MaintainxRoutes['subscriptionsWebhooks.removeSubscription'].riskLevel,
		description:
			MaintainxRoutes['subscriptionsWebhooks.removeSubscription'].description,
		irreversible: true,
	},
	'subscriptionsWebhooks.getSecretInformation': {
		riskLevel:
			MaintainxRoutes['subscriptionsWebhooks.getSecretInformation'].riskLevel,
		description:
			MaintainxRoutes['subscriptionsWebhooks.getSecretInformation'].description,
	},
	'teams.create': {
		riskLevel: MaintainxRoutes['teams.create'].riskLevel,
		description: MaintainxRoutes['teams.create'].description,
	},
	'teams.list': {
		riskLevel: MaintainxRoutes['teams.list'].riskLevel,
		description: MaintainxRoutes['teams.list'].description,
	},
	'teams.get': {
		riskLevel: MaintainxRoutes['teams.get'].riskLevel,
		description: MaintainxRoutes['teams.get'].description,
	},
	'teams.update': {
		riskLevel: MaintainxRoutes['teams.update'].riskLevel,
		description: MaintainxRoutes['teams.update'].description,
	},
	'teams.delete': {
		riskLevel: MaintainxRoutes['teams.delete'].riskLevel,
		description: MaintainxRoutes['teams.delete'].description,
		irreversible: true,
	},
	'teams.addUserToTeam': {
		riskLevel: MaintainxRoutes['teams.addUserToTeam'].riskLevel,
		description: MaintainxRoutes['teams.addUserToTeam'].description,
	},
	'teams.listMembers': {
		riskLevel: MaintainxRoutes['teams.listMembers'].riskLevel,
		description: MaintainxRoutes['teams.listMembers'].description,
	},
	'teams.updateMember': {
		riskLevel: MaintainxRoutes['teams.updateMember'].riskLevel,
		description: MaintainxRoutes['teams.updateMember'].description,
	},
	'teams.removeUserFromTeam': {
		riskLevel: MaintainxRoutes['teams.removeUserFromTeam'].riskLevel,
		description: MaintainxRoutes['teams.removeUserFromTeam'].description,
		irreversible: true,
	},
	'users.create': {
		riskLevel: MaintainxRoutes['users.create'].riskLevel,
		description: MaintainxRoutes['users.create'].description,
	},
	'users.list': {
		riskLevel: MaintainxRoutes['users.list'].riskLevel,
		description: MaintainxRoutes['users.list'].description,
	},
	'users.get': {
		riskLevel: MaintainxRoutes['users.get'].riskLevel,
		description: MaintainxRoutes['users.get'].description,
	},
	'users.update': {
		riskLevel: MaintainxRoutes['users.update'].riskLevel,
		description: MaintainxRoutes['users.update'].description,
	},
	'users.delete': {
		riskLevel: MaintainxRoutes['users.delete'].riskLevel,
		description: MaintainxRoutes['users.delete'].description,
		irreversible: true,
	},
	'users.createDirectMessageToUser': {
		riskLevel: MaintainxRoutes['users.createDirectMessageToUser'].riskLevel,
		description: MaintainxRoutes['users.createDirectMessageToUser'].description,
		irreversible: true,
	},
	'vendors.create': {
		riskLevel: MaintainxRoutes['vendors.create'].riskLevel,
		description: MaintainxRoutes['vendors.create'].description,
	},
	'vendors.list': {
		riskLevel: MaintainxRoutes['vendors.list'].riskLevel,
		description: MaintainxRoutes['vendors.list'].description,
	},
	'vendors.get': {
		riskLevel: MaintainxRoutes['vendors.get'].riskLevel,
		description: MaintainxRoutes['vendors.get'].description,
	},
	'vendors.update': {
		riskLevel: MaintainxRoutes['vendors.update'].riskLevel,
		description: MaintainxRoutes['vendors.update'].description,
	},
	'vendors.delete': {
		riskLevel: MaintainxRoutes['vendors.delete'].riskLevel,
		description: MaintainxRoutes['vendors.delete'].description,
		irreversible: true,
	},
	'vendors.updateAttachment': {
		riskLevel: MaintainxRoutes['vendors.updateAttachment'].riskLevel,
		description: MaintainxRoutes['vendors.updateAttachment'].description,
	},
	'vendors.removeAttachment': {
		riskLevel: MaintainxRoutes['vendors.removeAttachment'].riskLevel,
		description: MaintainxRoutes['vendors.removeAttachment'].description,
		irreversible: true,
	},
	'vendors.createContact': {
		riskLevel: MaintainxRoutes['vendors.createContact'].riskLevel,
		description: MaintainxRoutes['vendors.createContact'].description,
	},
	'vendors.listContacts': {
		riskLevel: MaintainxRoutes['vendors.listContacts'].riskLevel,
		description: MaintainxRoutes['vendors.listContacts'].description,
	},
	'vendors.getContact': {
		riskLevel: MaintainxRoutes['vendors.getContact'].riskLevel,
		description: MaintainxRoutes['vendors.getContact'].description,
	},
	'vendors.updateContact': {
		riskLevel: MaintainxRoutes['vendors.updateContact'].riskLevel,
		description: MaintainxRoutes['vendors.updateContact'].description,
	},
	'vendors.deleteContact': {
		riskLevel: MaintainxRoutes['vendors.deleteContact'].riskLevel,
		description: MaintainxRoutes['vendors.deleteContact'].description,
		irreversible: true,
	},
	'vendors.updateThumbnail': {
		riskLevel: MaintainxRoutes['vendors.updateThumbnail'].riskLevel,
		description: MaintainxRoutes['vendors.updateThumbnail'].description,
	},
	'workOrders.create': {
		riskLevel: MaintainxRoutes['workOrders.create'].riskLevel,
		description: MaintainxRoutes['workOrders.create'].description,
	},
	'workOrders.list': {
		riskLevel: MaintainxRoutes['workOrders.list'].riskLevel,
		description: MaintainxRoutes['workOrders.list'].description,
	},
	'workOrders.getByExternalId': {
		riskLevel: MaintainxRoutes['workOrders.getByExternalId'].riskLevel,
		description: MaintainxRoutes['workOrders.getByExternalId'].description,
	},
	'workOrders.upsertByExternalId': {
		riskLevel: MaintainxRoutes['workOrders.upsertByExternalId'].riskLevel,
		description: MaintainxRoutes['workOrders.upsertByExternalId'].description,
	},
	'workOrders.deleteByExternalId': {
		riskLevel: MaintainxRoutes['workOrders.deleteByExternalId'].riskLevel,
		description: MaintainxRoutes['workOrders.deleteByExternalId'].description,
		irreversible: true,
	},
	'workOrders.get': {
		riskLevel: MaintainxRoutes['workOrders.get'].riskLevel,
		description: MaintainxRoutes['workOrders.get'].description,
	},
	'workOrders.update': {
		riskLevel: MaintainxRoutes['workOrders.update'].riskLevel,
		description: MaintainxRoutes['workOrders.update'].description,
	},
	'workOrders.delete': {
		riskLevel: MaintainxRoutes['workOrders.delete'].riskLevel,
		description: MaintainxRoutes['workOrders.delete'].description,
		irreversible: true,
	},
	'workOrders.updateAttachment': {
		riskLevel: MaintainxRoutes['workOrders.updateAttachment'].riskLevel,
		description: MaintainxRoutes['workOrders.updateAttachment'].description,
	},
	'workOrders.removeAttachment': {
		riskLevel: MaintainxRoutes['workOrders.removeAttachment'].riskLevel,
		description: MaintainxRoutes['workOrders.removeAttachment'].description,
		irreversible: true,
	},
	'workOrders.createCommentOnWorkOrder': {
		riskLevel: MaintainxRoutes['workOrders.createCommentOnWorkOrder'].riskLevel,
		description:
			MaintainxRoutes['workOrders.createCommentOnWorkOrder'].description,
		irreversible: true,
	},
	'workOrders.listComments': {
		riskLevel: MaintainxRoutes['workOrders.listComments'].riskLevel,
		description: MaintainxRoutes['workOrders.listComments'].description,
	},
	'workOrders.createCostOnWorkOrder': {
		riskLevel: MaintainxRoutes['workOrders.createCostOnWorkOrder'].riskLevel,
		description:
			MaintainxRoutes['workOrders.createCostOnWorkOrder'].description,
		irreversible: true,
	},
	'workOrders.getCostsInformation': {
		riskLevel: MaintainxRoutes['workOrders.getCostsInformation'].riskLevel,
		description: MaintainxRoutes['workOrders.getCostsInformation'].description,
	},
	'workOrders.sendAsEmail': {
		riskLevel: MaintainxRoutes['workOrders.sendAsEmail'].riskLevel,
		description: MaintainxRoutes['workOrders.sendAsEmail'].description,
		irreversible: true,
	},
	'workOrders.updatePartStatus': {
		riskLevel: MaintainxRoutes['workOrders.updatePartStatus'].riskLevel,
		description: MaintainxRoutes['workOrders.updatePartStatus'].description,
	},
	'workOrders.detachProcedureFromWorkOrder': {
		riskLevel:
			MaintainxRoutes['workOrders.detachProcedureFromWorkOrder'].riskLevel,
		description:
			MaintainxRoutes['workOrders.detachProcedureFromWorkOrder'].description,
		irreversible: true,
	},
	'workOrders.deleteProcedureFieldAttachment': {
		riskLevel:
			MaintainxRoutes['workOrders.deleteProcedureFieldAttachment'].riskLevel,
		description:
			MaintainxRoutes['workOrders.deleteProcedureFieldAttachment'].description,
		irreversible: true,
	},
	'workOrders.updateProcedureFieldAttachment': {
		riskLevel:
			MaintainxRoutes['workOrders.updateProcedureFieldAttachment'].riskLevel,
		description:
			MaintainxRoutes['workOrders.updateProcedureFieldAttachment'].description,
	},
	'workOrders.updateStatus': {
		riskLevel: MaintainxRoutes['workOrders.updateStatus'].riskLevel,
		description: MaintainxRoutes['workOrders.updateStatus'].description,
	},
	'workOrders.listSubWorkOrders': {
		riskLevel: MaintainxRoutes['workOrders.listSubWorkOrders'].riskLevel,
		description: MaintainxRoutes['workOrders.listSubWorkOrders'].description,
	},
	'workOrders.updateThumbnail': {
		riskLevel: MaintainxRoutes['workOrders.updateThumbnail'].riskLevel,
		description: MaintainxRoutes['workOrders.updateThumbnail'].description,
	},
	'workPermits.sign': {
		riskLevel: MaintainxRoutes['workPermits.sign'].riskLevel,
		description: MaintainxRoutes['workPermits.sign'].description,
		irreversible: true,
	},
	'workRequests.create': {
		riskLevel: MaintainxRoutes['workRequests.create'].riskLevel,
		description: MaintainxRoutes['workRequests.create'].description,
	},
	'workRequests.list': {
		riskLevel: MaintainxRoutes['workRequests.list'].riskLevel,
		description: MaintainxRoutes['workRequests.list'].description,
	},
	'workRequests.getByExternalId': {
		riskLevel: MaintainxRoutes['workRequests.getByExternalId'].riskLevel,
		description: MaintainxRoutes['workRequests.getByExternalId'].description,
	},
	'workRequests.upsertByExternalId': {
		riskLevel: MaintainxRoutes['workRequests.upsertByExternalId'].riskLevel,
		description: MaintainxRoutes['workRequests.upsertByExternalId'].description,
	},
	'workRequests.deleteByExternalId': {
		riskLevel: MaintainxRoutes['workRequests.deleteByExternalId'].riskLevel,
		description: MaintainxRoutes['workRequests.deleteByExternalId'].description,
		irreversible: true,
	},
	'workRequests.get': {
		riskLevel: MaintainxRoutes['workRequests.get'].riskLevel,
		description: MaintainxRoutes['workRequests.get'].description,
	},
	'workRequests.delete': {
		riskLevel: MaintainxRoutes['workRequests.delete'].riskLevel,
		description: MaintainxRoutes['workRequests.delete'].description,
		irreversible: true,
	},
	'workRequests.update': {
		riskLevel: MaintainxRoutes['workRequests.update'].riskLevel,
		description: MaintainxRoutes['workRequests.update'].description,
	},
	'workRequests.updateAttachment': {
		riskLevel: MaintainxRoutes['workRequests.updateAttachment'].riskLevel,
		description: MaintainxRoutes['workRequests.updateAttachment'].description,
	},
	'workRequests.removeAttachment': {
		riskLevel: MaintainxRoutes['workRequests.removeAttachment'].riskLevel,
		description: MaintainxRoutes['workRequests.removeAttachment'].description,
		irreversible: true,
	},
	'workRequests.updateThumbnail': {
		riskLevel: MaintainxRoutes['workRequests.updateThumbnail'].riskLevel,
		description: MaintainxRoutes['workRequests.updateThumbnail'].description,
	},
	'users.setWorkShifts': {
		riskLevel: MaintainxRoutes['users.setWorkShifts'].riskLevel,
		description: MaintainxRoutes['users.setWorkShifts'].description,
	},
	'customFields.create': {
		riskLevel: MaintainxRoutes['customFields.create'].riskLevel,
		description: MaintainxRoutes['customFields.create'].description,
	},
	'customFields.get': {
		riskLevel: MaintainxRoutes['customFields.get'].riskLevel,
		description: MaintainxRoutes['customFields.get'].description,
	},
	'customFields.updateEditCustomField': {
		riskLevel: MaintainxRoutes['customFields.updateEditCustomField'].riskLevel,
		description:
			MaintainxRoutes['customFields.updateEditCustomField'].description,
	},
	'customFields.delete': {
		riskLevel: MaintainxRoutes['customFields.delete'].riskLevel,
		description: MaintainxRoutes['customFields.delete'].description,
		irreversible: true,
	},
	'rootCauseAnalysisReports.list': {
		riskLevel: MaintainxRoutes['rootCauseAnalysisReports.list'].riskLevel,
		description: MaintainxRoutes['rootCauseAnalysisReports.list'].description,
	},
	'rootCauseAnalysisReports.get': {
		riskLevel: MaintainxRoutes['rootCauseAnalysisReports.get'].riskLevel,
		description: MaintainxRoutes['rootCauseAnalysisReports.get'].description,
	},
	'rotationSchedules.list': {
		riskLevel: MaintainxRoutes['rotationSchedules.list'].riskLevel,
		description: MaintainxRoutes['rotationSchedules.list'].description,
	},
	'rotationSchedules.create': {
		riskLevel: MaintainxRoutes['rotationSchedules.create'].riskLevel,
		description: MaintainxRoutes['rotationSchedules.create'].description,
	},
	'rotationSchedules.get': {
		riskLevel: MaintainxRoutes['rotationSchedules.get'].riskLevel,
		description: MaintainxRoutes['rotationSchedules.get'].description,
	},
	'rotationSchedules.delete': {
		riskLevel: MaintainxRoutes['rotationSchedules.delete'].riskLevel,
		description: MaintainxRoutes['rotationSchedules.delete'].description,
		irreversible: true,
	},
	'rotationSchedules.update': {
		riskLevel: MaintainxRoutes['rotationSchedules.update'].riskLevel,
		description: MaintainxRoutes['rotationSchedules.update'].description,
	},
	'rotationSchedules.listAssignedUsers': {
		riskLevel: MaintainxRoutes['rotationSchedules.listAssignedUsers'].riskLevel,
		description:
			MaintainxRoutes['rotationSchedules.listAssignedUsers'].description,
	},
	'workRequestPortals.create': {
		riskLevel: MaintainxRoutes['workRequestPortals.create'].riskLevel,
		description: MaintainxRoutes['workRequestPortals.create'].description,
	},
	'workRequestPortals.list': {
		riskLevel: MaintainxRoutes['workRequestPortals.list'].riskLevel,
		description: MaintainxRoutes['workRequestPortals.list'].description,
	},
	'workRequestPortals.get': {
		riskLevel: MaintainxRoutes['workRequestPortals.get'].riskLevel,
		description: MaintainxRoutes['workRequestPortals.get'].description,
	},
	'workRequestPortals.update': {
		riskLevel: MaintainxRoutes['workRequestPortals.update'].riskLevel,
		description: MaintainxRoutes['workRequestPortals.update'].description,
	},
	'workRequestPortals.delete': {
		riskLevel: MaintainxRoutes['workRequestPortals.delete'].riskLevel,
		description: MaintainxRoutes['workRequestPortals.delete'].description,
		irreversible: true,
	},
	'customers.list': {
		riskLevel: MaintainxRoutes['customers.list'].riskLevel,
		description: MaintainxRoutes['customers.list'].description,
	},
	'customers.create': {
		riskLevel: MaintainxRoutes['customers.create'].riskLevel,
		description: MaintainxRoutes['customers.create'].description,
	},
	'customers.get': {
		riskLevel: MaintainxRoutes['customers.get'].riskLevel,
		description: MaintainxRoutes['customers.get'].description,
	},
	'customers.update': {
		riskLevel: MaintainxRoutes['customers.update'].riskLevel,
		description: MaintainxRoutes['customers.update'].description,
	},
} as const;
