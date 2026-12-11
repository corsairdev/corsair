// Generated with endpoints/operation-types.ts from Samsara's OpenAPI spec:
// one entry per operation in samsara-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { samsaraSchemaEntry } from './openapi-schema';
import { createSamsaraOperation as op } from './operations';

export const samsaraEndpointsNested = {
	addresses: {
		create: op('addresses.create'),
		delete: op('addresses.delete'),
		get: op('addresses.get'),
		list: op('addresses.list'),
		update: op('addresses.update'),
	},
	aemp: {
		getEquipmentList: op('aemp.getEquipmentList'),
	},
	agentStudio: {
		getVoiceSessionsStream: op('agentStudio.getVoiceSessionsStream'),
		listVoiceSessions: op('agentStudio.listVoiceSessions'),
	},
	alerts: {
		createConfigurations: op('alerts.createConfigurations'),
		deleteConfigurations: op('alerts.deleteConfigurations'),
		listConfigurations: op('alerts.listConfigurations'),
		listIncidents: op('alerts.listIncidents'),
		updateConfigurations: op('alerts.updateConfigurations'),
	},
	assetSharing: {
		acceptAgreement: op('assetSharing.acceptAgreement'),
		cancelAgreement: op('assetSharing.cancelAgreement'),
		cancelSharedBatch: op('assetSharing.cancelSharedBatch'),
		createAgreement: op('assetSharing.createAgreement'),
		createSharedBatch: op('assetSharing.createSharedBatch'),
		deleteAgreement: op('assetSharing.deleteAgreement'),
		listAgreements: op('assetSharing.listAgreements'),
		listShared: op('assetSharing.listShared'),
		rejectAgreement: op('assetSharing.rejectAgreement'),
		updateSharedBatch: op('assetSharing.updateSharedBatch'),
	},
	assets: {
		create: op('assets.create'),
		createAssignment: op('assets.createAssignment'),
		delete: op('assets.delete'),
		getLocation: op('assets.getLocation'),
		getReefer: op('assets.getReefer'),
		list: op('assets.list'),
		listAllCurrentLocations: op('assets.listAllCurrentLocations'),
		listAssignments: op('assets.listAssignments'),
		listAssociations: op('assets.listAssociations'),
		listDepreciationTransactions: op('assets.listDepreciationTransactions'),
		listDeviceRecoveryMissing: op('assets.listDeviceRecoveryMissing'),
		listInputs: op('assets.listInputs'),
		listReefers: op('assets.listReefers'),
		markMissing: op('assets.markMissing'),
		recover: op('assets.recover'),
		unassignAssignment: op('assets.unassignAssignment'),
		update: op('assets.update'),
	},
	attributes: {
		create: op('attributes.create'),
		delete: op('attributes.delete'),
		get: op('attributes.get'),
		getByEntityType: op('attributes.getByEntityType'),
		update: op('attributes.update'),
	},
	carbCtc: {
		listVehicleHistory: op('carbCtc.listVehicleHistory'),
		listVehicles: op('carbCtc.listVehicles'),
	},
	carrierProposedAssignments: {
		create: op('carrierProposedAssignments.create'),
		delete: op('carrierProposedAssignments.delete'),
		list: op('carrierProposedAssignments.list'),
	},
	coaching: {
		getDriverCoachAssignment: op('coaching.getDriverCoachAssignment'),
		listSessions: op('coaching.listSessions'),
		updateDriverCoachAssignment: op('coaching.updateDriverCoachAssignment'),
	},
	contacts: {
		create: op('contacts.create'),
		delete: op('contacts.delete'),
		get: op('contacts.get'),
		list: op('contacts.list'),
		update: op('contacts.update'),
	},
	detections: {
		get: op('detections.get'),
	},
	devices: {
		get: op('devices.get'),
	},
	documents: {
		create: op('documents.create'),
		delete: op('documents.delete'),
		generatePdf: op('documents.generatePdf'),
		get: op('documents.get'),
		getPdf: op('documents.getPdf'),
		list: op('documents.list'),
		listTypes: op('documents.listTypes'),
	},
	driverQrCodes: {
		create: op('driverQrCodes.create'),
		delete: op('driverQrCodes.delete'),
		get: op('driverQrCodes.get'),
	},
	driverTrailerAssignments: {
		create: op('driverTrailerAssignments.create'),
		get: op('driverTrailerAssignments.get'),
		update: op('driverTrailerAssignments.update'),
	},
	driverVehicleAssignments: {
		create: op('driverVehicleAssignments.create'),
		delete: op('driverVehicleAssignments.delete'),
		get: op('driverVehicleAssignments.get'),
		update: op('driverVehicleAssignments.update'),
	},
	drivers: {
		create: op('drivers.create'),
		createAuthToken: op('drivers.createAuthToken'),
		createRemoteSignout: op('drivers.createRemoteSignout'),
		createWorkflowAssignment: op('drivers.createWorkflowAssignment'),
		get: op('drivers.get'),
		list: op('drivers.list'),
		listWorkflows: op('drivers.listWorkflows'),
		resolveAssignmentByDetails: op('drivers.resolveAssignmentByDetails'),
		update: op('drivers.update'),
	},
	electricPurchase: {
		create: op('electricPurchase.create'),
	},
	equipment: {
		get: op('equipment.get'),
		getLocationsFeed: op('equipment.getLocationsFeed'),
		getLocationsHistory: op('equipment.getLocationsHistory'),
		getStatsFeed: op('equipment.getStatsFeed'),
		getStatsHistory: op('equipment.getStatsHistory'),
		list: op('equipment.list'),
		listLocations: op('equipment.listLocations'),
		listStats: op('equipment.listStats'),
		setDigitalOutput: op('equipment.setDigitalOutput'),
		update: op('equipment.update'),
	},
	fleet: {
		listLocations: op('fleet.listLocations'),
	},
	forms: {
		createSubmission: op('forms.createSubmission'),
		createSubmissionsPdfExports: op('forms.createSubmissionsPdfExports'),
		getSubmissionsStream: op('forms.getSubmissionsStream'),
		listSubmissions: op('forms.listSubmissions'),
		listSubmissionsPdfExports: op('forms.listSubmissionsPdfExports'),
		listTemplates: op('forms.listTemplates'),
		updateSubmission: op('forms.updateSubmission'),
	},
	fuelAndEnergy: {
		createPreferredStation: op('fuelAndEnergy.createPreferredStation'),
		createPurchase: op('fuelAndEnergy.createPurchase'),
		deletePreferredStation: op('fuelAndEnergy.deletePreferredStation'),
		getPreferredStation: op('fuelAndEnergy.getPreferredStation'),
		listDriverReports: op('fuelAndEnergy.listDriverReports'),
		listPreferredStations: op('fuelAndEnergy.listPreferredStations'),
		listVehicleReports: op('fuelAndEnergy.listVehicleReports'),
		updatePreferredStation: op('fuelAndEnergy.updatePreferredStation'),
	},
	functions: {
		create: op('functions.create'),
		delete: op('functions.delete'),
		deploy: op('functions.deploy'),
		get: op('functions.get'),
		getRun: op('functions.getRun'),
		listLogs: op('functions.listLogs'),
		startRun: op('functions.startRun'),
		update: op('functions.update'),
	},
	functionsStorage: {
		createFile: op('functionsStorage.createFile'),
		deleteFile: op('functionsStorage.deleteFile'),
		getFile: op('functionsStorage.getFile'),
		listFiles: op('functionsStorage.listFiles'),
		updateFile: op('functionsStorage.updateFile'),
	},
	gateways: {
		create: op('gateways.create'),
		delete: op('gateways.delete'),
		get: op('gateways.get'),
		pair: op('gateways.pair'),
	},
	groundIntelligence: {
		createWatchpoint: op('groundIntelligence.createWatchpoint'),
		listIssues: op('groundIntelligence.listIssues'),
		updateIssue: op('groundIntelligence.updateIssue'),
		updateWatchpoint: op('groundIntelligence.updateWatchpoint'),
	},
	hoursOfService: {
		listAuthenticationLogs: op('hoursOfService.listAuthenticationLogs'),
		listClocks: op('hoursOfService.listClocks'),
		listDailyLogs: op('hoursOfService.listDailyLogs'),
		listEldEvents: op('hoursOfService.listEldEvents'),
		listLogs: op('hoursOfService.listLogs'),
		listViolations: op('hoursOfService.listViolations'),
		setCurrentDutyStatus: op('hoursOfService.setCurrentDutyStatus'),
		updateShippingDocs: op('hoursOfService.updateShippingDocs'),
	},
	hub: {
		createRouteTemplate: op('hub.createRouteTemplate'),
		deletePlanOrders: op('hub.deletePlanOrders'),
		deleteRouteTemplate: op('hub.deleteRouteTemplate'),
		listPlanOrders: op('hub.listPlanOrders'),
		listRouteTemplates: op('hub.listRouteTemplates'),
		updateRouteTemplate: op('hub.updateRouteTemplate'),
	},
	hubs: {
		createLocations: op('hubs.createLocations'),
		list: op('hubs.list'),
		listCapacities: op('hubs.listCapacities'),
		listCustomProperties: op('hubs.listCustomProperties'),
		listLocations: op('hubs.listLocations'),
		listSkills: op('hubs.listSkills'),
		updateLocation: op('hubs.updateLocation'),
	},
	idling: {
		listEvents: op('idling.listEvents'),
	},
	ifta: {
		createDetailJob: op('ifta.createDetailJob'),
		getDetailJob: op('ifta.getDetailJob'),
		listJurisdictionReports: op('ifta.listJurisdictionReports'),
		listVehicleReports: op('ifta.listVehicleReports'),
	},
	industrial: {
		createAsset: op('industrial.createAsset'),
		createJob: op('industrial.createJob'),
		deleteAsset: op('industrial.deleteAsset'),
		deleteJob: op('industrial.deleteJob'),
		getDataInputDataFeed: op('industrial.getDataInputDataFeed'),
		getDataInputDataHistory: op('industrial.getDataInputDataHistory'),
		getDataInputDataSnapshot: op('industrial.getDataInputDataSnapshot'),
		getVisionLatestRunCamera: op('industrial.getVisionLatestRunCamera'),
		getVisionProgramsByCamera: op('industrial.getVisionProgramsByCamera'),
		getVisionRunsByCamera: op('industrial.getVisionRunsByCamera'),
		getVisionRunsByCameraAndProgram: op(
			'industrial.getVisionRunsByCameraAndProgram',
		),
		listAssets: op('industrial.listAssets'),
		listCameras: op('industrial.listCameras'),
		listDataInputs: op('industrial.listDataInputs'),
		listJobs: op('industrial.listJobs'),
		listVisionRuns: op('industrial.listVisionRuns'),
		updateAsset: op('industrial.updateAsset'),
		updateAssetDataOutputs: op('industrial.updateAssetDataOutputs'),
		updateJob: op('industrial.updateJob'),
	},
	installer: {
		createFleetPhotoUpload: op('installer.createFleetPhotoUpload'),
		createFleetPhotoUploadComplete: op(
			'installer.createFleetPhotoUploadComplete',
		),
		listFleetPhotoUploads: op('installer.listFleetPhotoUploads'),
	},
	issues: {
		create: op('issues.create'),
		get: op('issues.get'),
		getStream: op('issues.getStream'),
		update: op('issues.update'),
	},
	liveSharingLinks: {
		create: op('liveSharingLinks.create'),
		delete: op('liveSharingLinks.delete'),
		get: op('liveSharingLinks.get'),
		update: op('liveSharingLinks.update'),
	},
	locationAndSpeed: {
		get: op('locationAndSpeed.get'),
	},
	machines: {
		get: op('machines.get'),
		getHistory: op('machines.getHistory'),
	},
	maintenance: {
		createCampaignItemsBatch: op('maintenance.createCampaignItemsBatch'),
		createCampaigns: op('maintenance.createCampaigns'),
		createDvir: op('maintenance.createDvir'),
		createEstimate: op('maintenance.createEstimate'),
		createEstimateAttachment: op('maintenance.createEstimateAttachment'),
		createEstimatesBatch: op('maintenance.createEstimatesBatch'),
		createGeneralLedgerCode: op('maintenance.createGeneralLedgerCode'),
		createPart: op('maintenance.createPart'),
		createPartCategory: op('maintenance.createPartCategory'),
		createPartInventoryLocation: op('maintenance.createPartInventoryLocation'),
		createPartPhoto: op('maintenance.createPartPhoto'),
		createPurchaseOrder: op('maintenance.createPurchaseOrder'),
		createShops: op('maintenance.createShops'),
		createStockMovement: op('maintenance.createStockMovement'),
		createTechnicianShift: op('maintenance.createTechnicianShift'),
		createVendor: op('maintenance.createVendor'),
		createVendorLocation: op('maintenance.createVendorLocation'),
		createWarranty: op('maintenance.createWarranty'),
		createWarrantyClaim: op('maintenance.createWarrantyClaim'),
		createWorkOrderAttachment: op('maintenance.createWorkOrderAttachment'),
		deleteEstimateAttachment: op('maintenance.deleteEstimateAttachment'),
		deletePart: op('maintenance.deletePart'),
		deletePartPhoto: op('maintenance.deletePartPhoto'),
		deletePurchaseOrder: op('maintenance.deletePurchaseOrder'),
		deleteShops: op('maintenance.deleteShops'),
		deleteVendor: op('maintenance.deleteVendor'),
		deleteVendorLocation: op('maintenance.deleteVendorLocation'),
		deleteWarranty: op('maintenance.deleteWarranty'),
		deleteWarrantyClaim: op('maintenance.deleteWarrantyClaim'),
		deleteWorkOrderAttachment: op('maintenance.deleteWorkOrderAttachment'),
		getDefect: op('maintenance.getDefect'),
		getDvir: op('maintenance.getDvir'),
		getFleetList: op('maintenance.getFleetList'),
		listAssetStatusChangeEvents: op('maintenance.listAssetStatusChangeEvents'),
		listAssetStatuses: op('maintenance.listAssetStatuses'),
		listCampaignItems: op('maintenance.listCampaignItems'),
		listCampaignRollups: op('maintenance.listCampaignRollups'),
		listCampaigns: op('maintenance.listCampaigns'),
		listDefectTypes: op('maintenance.listDefectTypes'),
		listDvirs: op('maintenance.listDvirs'),
		listEstimates: op('maintenance.listEstimates'),
		listGeneralLedgerCodes: op('maintenance.listGeneralLedgerCodes'),
		listPartCategories: op('maintenance.listPartCategories'),
		listPartInventory: op('maintenance.listPartInventory'),
		listPartPhotos: op('maintenance.listPartPhotos'),
		listPartTransactions: op('maintenance.listPartTransactions'),
		listParts: op('maintenance.listParts'),
		listPartsRequests: op('maintenance.listPartsRequests'),
		listPurchaseOrders: op('maintenance.listPurchaseOrders'),
		listRecallMatchedAssets: op('maintenance.listRecallMatchedAssets'),
		listRecalls: op('maintenance.listRecalls'),
		listShops: op('maintenance.listShops'),
		listTechnicianShifts: op('maintenance.listTechnicianShifts'),
		listTimeEntries: op('maintenance.listTimeEntries'),
		listVendorCategories: op('maintenance.listVendorCategories'),
		listVendorLocations: op('maintenance.listVendorLocations'),
		listVendors: op('maintenance.listVendors'),
		listWarranties: op('maintenance.listWarranties'),
		listWarrantyAssetAssignments: op(
			'maintenance.listWarrantyAssetAssignments',
		),
		listWarrantyClaims: op('maintenance.listWarrantyClaims'),
		listWorkOrderTemplates: op('maintenance.listWorkOrderTemplates'),
		replaceWarrantyAssetAssignments: op(
			'maintenance.replaceWarrantyAssetAssignments',
		),
		streamDefects: op('maintenance.streamDefects'),
		updateAssetStatus: op('maintenance.updateAssetStatus'),
		updateDvir: op('maintenance.updateDvir'),
		updateDvirDefect: op('maintenance.updateDvirDefect'),
		updateEstimate: op('maintenance.updateEstimate'),
		updateGeneralLedgerCode: op('maintenance.updateGeneralLedgerCode'),
		updatePart: op('maintenance.updatePart'),
		updatePartInventoryLocation: op('maintenance.updatePartInventoryLocation'),
		updatePurchaseOrder: op('maintenance.updatePurchaseOrder'),
		updateShops: op('maintenance.updateShops'),
		updateTechnicianShift: op('maintenance.updateTechnicianShift'),
		updateVendor: op('maintenance.updateVendor'),
		updateVendorLocation: op('maintenance.updateVendorLocation'),
		updateWarranty: op('maintenance.updateWarranty'),
		updateWarrantyClaim: op('maintenance.updateWarrantyClaim'),
	},
	maintenanceSites: {
		create: op('maintenanceSites.create'),
		list: op('maintenanceSites.list'),
		update: op('maintenanceSites.update'),
	},
	media: {
		createRetrieval: op('media.createRetrieval'),
		getRetrieval: op('media.getRetrieval'),
		listUploaded: op('media.listUploaded'),
	},
	messages: {
		create: op('messages.create'),
		get: op('messages.get'),
	},
	organizationInfo: {
		get: op('organizationInfo.get'),
	},
	places: {
		create: op('places.create'),
		delete: op('places.delete'),
		get: op('places.get'),
		getGeocode: op('places.getGeocode'),
		getGeofence: op('places.getGeofence'),
		listDeletions: op('places.listDeletions'),
		update: op('places.update'),
	},
	plans: {
		createHub: op('plans.createHub'),
		createOrders: op('plans.createOrders'),
		listHub: op('plans.listHub'),
	},
	preventiveMaintenance: {
		createSchedule: op('preventiveMaintenance.createSchedule'),
		listSchedules: op('preventiveMaintenance.listSchedules'),
		listUpcoming: op('preventiveMaintenance.listUpcoming'),
		resolve: op('preventiveMaintenance.resolve'),
		updateSchedule: op('preventiveMaintenance.updateSchedule'),
		updateUpcoming: op('preventiveMaintenance.updateUpcoming'),
	},
	qualificationRecords: {
		archive: op('qualificationRecords.archive'),
		create: op('qualificationRecords.create'),
		delete: op('qualificationRecords.delete'),
		get: op('qualificationRecords.get'),
		getStream: op('qualificationRecords.getStream'),
		unarchive: op('qualificationRecords.unarchive'),
		update: op('qualificationRecords.update'),
	},
	qualificationTypes: {
		get: op('qualificationTypes.get'),
	},
	readings: {
		create: op('readings.create'),
		getHistory: op('readings.getHistory'),
		getSnapshot: op('readings.getSnapshot'),
		listDefinitions: op('readings.listDefinitions'),
	},
	reports: {
		createRun: op('reports.createRun'),
		getRunData: op('reports.getRunData'),
		listConfigs: op('reports.listConfigs'),
		listDatasets: op('reports.listDatasets'),
		listRuns: op('reports.listRuns'),
	},
	ridership: {
		createPassenger: op('ridership.createPassenger'),
		createRouteSetup: op('ridership.createRouteSetup'),
		deletePassenger: op('ridership.deletePassenger'),
		deleteRouteSetup: op('ridership.deleteRouteSetup'),
		getPassenger: op('ridership.getPassenger'),
		getRouteSetup: op('ridership.getRouteSetup'),
		listPassengers: op('ridership.listPassengers'),
		listRouteSetups: op('ridership.listRouteSetups'),
		updatePassenger: op('ridership.updatePassenger'),
		updateRouteSetup: op('ridership.updateRouteSetup'),
	},
	routeEvents: {
		getStream: op('routeEvents.getStream'),
	},
	routes: {
		create: op('routes.create'),
		delete: op('routes.delete'),
		deleteDispatchById: op('routes.deleteDispatchById'),
		get: op('routes.get'),
		getFeed: op('routes.getFeed'),
		list: op('routes.list'),
		listHubPlan: op('routes.listHubPlan'),
		update: op('routes.update'),
	},
	safety: {
		getDriverScore: op('safety.getDriverScore'),
		getEventsV2: op('safety.getEventsV2'),
		getEventsV2Stream: op('safety.getEventsV2Stream'),
		getVehicleScore: op('safety.getVehicleScore'),
	},
	safetyEvents: {
		updateV2Batch: op('safetyEvents.updateV2Batch'),
	},
	safetyScores: {
		getDriver: op('safetyScores.getDriver'),
		getTag: op('safetyScores.getTag'),
		getTagGroup: op('safetyScores.getTagGroup'),
		getVehicle: op('safetyScores.getVehicle'),
	},
	sensors: {
		get: op('sensors.get'),
		getCargo: op('sensors.getCargo'),
		getDoor: op('sensors.getDoor'),
		getHistory: op('sensors.getHistory'),
		getHumidity: op('sensors.getHumidity'),
		getTemperature: op('sensors.getTemperature'),
	},
	settings: {
		getCompliance: op('settings.getCompliance'),
		getDriverApp: op('settings.getDriverApp'),
		getSafety: op('settings.getSafety'),
		updateCompliance: op('settings.updateCompliance'),
		updateDriverApp: op('settings.updateDriverApp'),
	},
	speedingIntervals: {
		get: op('speedingIntervals.get'),
	},
	tachograph: {
		createFileUpload: op('tachograph.createFileUpload'),
		getDriverActivity: op('tachograph.getDriverActivity'),
		listDriverFiles: op('tachograph.listDriverFiles'),
		listLiveData: op('tachograph.listLiveData'),
		listVehicleFiles: op('tachograph.listVehicleFiles'),
	},
	tags: {
		create: op('tags.create'),
		delete: op('tags.delete'),
		get: op('tags.get'),
		list: op('tags.list'),
		replace: op('tags.replace'),
		update: op('tags.update'),
	},
	trailerAssignments: {
		getAll: op('trailerAssignments.getAll'),
		getFleet: op('trailerAssignments.getFleet'),
	},
	trailers: {
		create: op('trailers.create'),
		delete: op('trailers.delete'),
		get: op('trailers.get'),
		getStatsFeed: op('trailers.getStatsFeed'),
		getStatsHistory: op('trailers.getStatsHistory'),
		getStatsSnapshot: op('trailers.getStatsSnapshot'),
		list: op('trailers.list'),
		update: op('trailers.update'),
	},
	trainingAssignments: {
		create: op('trainingAssignments.create'),
		delete: op('trainingAssignments.delete'),
		getStream: op('trainingAssignments.getStream'),
		update: op('trainingAssignments.update'),
	},
	trainingCourses: {
		list: op('trainingCourses.list'),
	},
	trips: {
		get: op('trips.get'),
		getFleet: op('trips.getFleet'),
	},
	users: {
		create: op('users.create'),
		delete: op('users.delete'),
		get: op('users.get'),
		list: op('users.list'),
		listRoles: op('users.listRoles'),
		update: op('users.update'),
	},
	vehicleLocations: {
		get: op('vehicleLocations.get'),
		getFeed: op('vehicleLocations.getFeed'),
		getHistory: op('vehicleLocations.getHistory'),
	},
	vehicleStats: {
		get: op('vehicleStats.get'),
		getFeed: op('vehicleStats.getFeed'),
		getHistory: op('vehicleStats.getHistory'),
	},
	vehicles: {
		get: op('vehicles.get'),
		list: op('vehicles.list'),
		listEngineImmobilizerStates: op('vehicles.listEngineImmobilizerStates'),
		update: op('vehicles.update'),
		updateEngineImmobilizerState: op('vehicles.updateEngineImmobilizerState'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
		update: op('webhooks.update'),
	},
	workOrders: {
		create: op('workOrders.create'),
		createInvoiceScan: op('workOrders.createInvoiceScan'),
		delete: op('workOrders.delete'),
		get: op('workOrders.get'),
		listServiceTasks: op('workOrders.listServiceTasks'),
		stream: op('workOrders.stream'),
		update: op('workOrders.update'),
	},
} as const;

export const samsaraEndpointSchemas = {
	'addresses.create': samsaraSchemaEntry('addresses.create'),
	'addresses.delete': samsaraSchemaEntry('addresses.delete'),
	'addresses.get': samsaraSchemaEntry('addresses.get'),
	'addresses.list': samsaraSchemaEntry('addresses.list'),
	'addresses.update': samsaraSchemaEntry('addresses.update'),
	'aemp.getEquipmentList': samsaraSchemaEntry('aemp.getEquipmentList'),
	'agentStudio.getVoiceSessionsStream': samsaraSchemaEntry(
		'agentStudio.getVoiceSessionsStream',
	),
	'agentStudio.listVoiceSessions': samsaraSchemaEntry(
		'agentStudio.listVoiceSessions',
	),
	'alerts.createConfigurations': samsaraSchemaEntry(
		'alerts.createConfigurations',
	),
	'alerts.deleteConfigurations': samsaraSchemaEntry(
		'alerts.deleteConfigurations',
	),
	'alerts.listConfigurations': samsaraSchemaEntry('alerts.listConfigurations'),
	'alerts.listIncidents': samsaraSchemaEntry('alerts.listIncidents'),
	'alerts.updateConfigurations': samsaraSchemaEntry(
		'alerts.updateConfigurations',
	),
	'assetSharing.acceptAgreement': samsaraSchemaEntry(
		'assetSharing.acceptAgreement',
	),
	'assetSharing.cancelAgreement': samsaraSchemaEntry(
		'assetSharing.cancelAgreement',
	),
	'assetSharing.cancelSharedBatch': samsaraSchemaEntry(
		'assetSharing.cancelSharedBatch',
	),
	'assetSharing.createAgreement': samsaraSchemaEntry(
		'assetSharing.createAgreement',
	),
	'assetSharing.createSharedBatch': samsaraSchemaEntry(
		'assetSharing.createSharedBatch',
	),
	'assetSharing.deleteAgreement': samsaraSchemaEntry(
		'assetSharing.deleteAgreement',
	),
	'assetSharing.listAgreements': samsaraSchemaEntry(
		'assetSharing.listAgreements',
	),
	'assetSharing.listShared': samsaraSchemaEntry('assetSharing.listShared'),
	'assetSharing.rejectAgreement': samsaraSchemaEntry(
		'assetSharing.rejectAgreement',
	),
	'assetSharing.updateSharedBatch': samsaraSchemaEntry(
		'assetSharing.updateSharedBatch',
	),
	'assets.create': samsaraSchemaEntry('assets.create'),
	'assets.createAssignment': samsaraSchemaEntry('assets.createAssignment'),
	'assets.delete': samsaraSchemaEntry('assets.delete'),
	'assets.getLocation': samsaraSchemaEntry('assets.getLocation'),
	'assets.getReefer': samsaraSchemaEntry('assets.getReefer'),
	'assets.list': samsaraSchemaEntry('assets.list'),
	'assets.listAllCurrentLocations': samsaraSchemaEntry(
		'assets.listAllCurrentLocations',
	),
	'assets.listAssignments': samsaraSchemaEntry('assets.listAssignments'),
	'assets.listAssociations': samsaraSchemaEntry('assets.listAssociations'),
	'assets.listDepreciationTransactions': samsaraSchemaEntry(
		'assets.listDepreciationTransactions',
	),
	'assets.listDeviceRecoveryMissing': samsaraSchemaEntry(
		'assets.listDeviceRecoveryMissing',
	),
	'assets.listInputs': samsaraSchemaEntry('assets.listInputs'),
	'assets.listReefers': samsaraSchemaEntry('assets.listReefers'),
	'assets.markMissing': samsaraSchemaEntry('assets.markMissing'),
	'assets.recover': samsaraSchemaEntry('assets.recover'),
	'assets.unassignAssignment': samsaraSchemaEntry('assets.unassignAssignment'),
	'assets.update': samsaraSchemaEntry('assets.update'),
	'attributes.create': samsaraSchemaEntry('attributes.create'),
	'attributes.delete': samsaraSchemaEntry('attributes.delete'),
	'attributes.get': samsaraSchemaEntry('attributes.get'),
	'attributes.getByEntityType': samsaraSchemaEntry(
		'attributes.getByEntityType',
	),
	'attributes.update': samsaraSchemaEntry('attributes.update'),
	'carbCtc.listVehicleHistory': samsaraSchemaEntry(
		'carbCtc.listVehicleHistory',
	),
	'carbCtc.listVehicles': samsaraSchemaEntry('carbCtc.listVehicles'),
	'carrierProposedAssignments.create': samsaraSchemaEntry(
		'carrierProposedAssignments.create',
	),
	'carrierProposedAssignments.delete': samsaraSchemaEntry(
		'carrierProposedAssignments.delete',
	),
	'carrierProposedAssignments.list': samsaraSchemaEntry(
		'carrierProposedAssignments.list',
	),
	'coaching.getDriverCoachAssignment': samsaraSchemaEntry(
		'coaching.getDriverCoachAssignment',
	),
	'coaching.listSessions': samsaraSchemaEntry('coaching.listSessions'),
	'coaching.updateDriverCoachAssignment': samsaraSchemaEntry(
		'coaching.updateDriverCoachAssignment',
	),
	'contacts.create': samsaraSchemaEntry('contacts.create'),
	'contacts.delete': samsaraSchemaEntry('contacts.delete'),
	'contacts.get': samsaraSchemaEntry('contacts.get'),
	'contacts.list': samsaraSchemaEntry('contacts.list'),
	'contacts.update': samsaraSchemaEntry('contacts.update'),
	'detections.get': samsaraSchemaEntry('detections.get'),
	'devices.get': samsaraSchemaEntry('devices.get'),
	'documents.create': samsaraSchemaEntry('documents.create'),
	'documents.delete': samsaraSchemaEntry('documents.delete'),
	'documents.generatePdf': samsaraSchemaEntry('documents.generatePdf'),
	'documents.get': samsaraSchemaEntry('documents.get'),
	'documents.getPdf': samsaraSchemaEntry('documents.getPdf'),
	'documents.list': samsaraSchemaEntry('documents.list'),
	'documents.listTypes': samsaraSchemaEntry('documents.listTypes'),
	'driverQrCodes.create': samsaraSchemaEntry('driverQrCodes.create'),
	'driverQrCodes.delete': samsaraSchemaEntry('driverQrCodes.delete'),
	'driverQrCodes.get': samsaraSchemaEntry('driverQrCodes.get'),
	'driverTrailerAssignments.create': samsaraSchemaEntry(
		'driverTrailerAssignments.create',
	),
	'driverTrailerAssignments.get': samsaraSchemaEntry(
		'driverTrailerAssignments.get',
	),
	'driverTrailerAssignments.update': samsaraSchemaEntry(
		'driverTrailerAssignments.update',
	),
	'driverVehicleAssignments.create': samsaraSchemaEntry(
		'driverVehicleAssignments.create',
	),
	'driverVehicleAssignments.delete': samsaraSchemaEntry(
		'driverVehicleAssignments.delete',
	),
	'driverVehicleAssignments.get': samsaraSchemaEntry(
		'driverVehicleAssignments.get',
	),
	'driverVehicleAssignments.update': samsaraSchemaEntry(
		'driverVehicleAssignments.update',
	),
	'drivers.create': samsaraSchemaEntry('drivers.create'),
	'drivers.createAuthToken': samsaraSchemaEntry('drivers.createAuthToken'),
	'drivers.createRemoteSignout': samsaraSchemaEntry(
		'drivers.createRemoteSignout',
	),
	'drivers.createWorkflowAssignment': samsaraSchemaEntry(
		'drivers.createWorkflowAssignment',
	),
	'drivers.get': samsaraSchemaEntry('drivers.get'),
	'drivers.list': samsaraSchemaEntry('drivers.list'),
	'drivers.listWorkflows': samsaraSchemaEntry('drivers.listWorkflows'),
	'drivers.resolveAssignmentByDetails': samsaraSchemaEntry(
		'drivers.resolveAssignmentByDetails',
	),
	'drivers.update': samsaraSchemaEntry('drivers.update'),
	'electricPurchase.create': samsaraSchemaEntry('electricPurchase.create'),
	'equipment.get': samsaraSchemaEntry('equipment.get'),
	'equipment.getLocationsFeed': samsaraSchemaEntry(
		'equipment.getLocationsFeed',
	),
	'equipment.getLocationsHistory': samsaraSchemaEntry(
		'equipment.getLocationsHistory',
	),
	'equipment.getStatsFeed': samsaraSchemaEntry('equipment.getStatsFeed'),
	'equipment.getStatsHistory': samsaraSchemaEntry('equipment.getStatsHistory'),
	'equipment.list': samsaraSchemaEntry('equipment.list'),
	'equipment.listLocations': samsaraSchemaEntry('equipment.listLocations'),
	'equipment.listStats': samsaraSchemaEntry('equipment.listStats'),
	'equipment.setDigitalOutput': samsaraSchemaEntry(
		'equipment.setDigitalOutput',
	),
	'equipment.update': samsaraSchemaEntry('equipment.update'),
	'fleet.listLocations': samsaraSchemaEntry('fleet.listLocations'),
	'forms.createSubmission': samsaraSchemaEntry('forms.createSubmission'),
	'forms.createSubmissionsPdfExports': samsaraSchemaEntry(
		'forms.createSubmissionsPdfExports',
	),
	'forms.getSubmissionsStream': samsaraSchemaEntry(
		'forms.getSubmissionsStream',
	),
	'forms.listSubmissions': samsaraSchemaEntry('forms.listSubmissions'),
	'forms.listSubmissionsPdfExports': samsaraSchemaEntry(
		'forms.listSubmissionsPdfExports',
	),
	'forms.listTemplates': samsaraSchemaEntry('forms.listTemplates'),
	'forms.updateSubmission': samsaraSchemaEntry('forms.updateSubmission'),
	'fuelAndEnergy.createPreferredStation': samsaraSchemaEntry(
		'fuelAndEnergy.createPreferredStation',
	),
	'fuelAndEnergy.createPurchase': samsaraSchemaEntry(
		'fuelAndEnergy.createPurchase',
	),
	'fuelAndEnergy.deletePreferredStation': samsaraSchemaEntry(
		'fuelAndEnergy.deletePreferredStation',
	),
	'fuelAndEnergy.getPreferredStation': samsaraSchemaEntry(
		'fuelAndEnergy.getPreferredStation',
	),
	'fuelAndEnergy.listDriverReports': samsaraSchemaEntry(
		'fuelAndEnergy.listDriverReports',
	),
	'fuelAndEnergy.listPreferredStations': samsaraSchemaEntry(
		'fuelAndEnergy.listPreferredStations',
	),
	'fuelAndEnergy.listVehicleReports': samsaraSchemaEntry(
		'fuelAndEnergy.listVehicleReports',
	),
	'fuelAndEnergy.updatePreferredStation': samsaraSchemaEntry(
		'fuelAndEnergy.updatePreferredStation',
	),
	'functions.create': samsaraSchemaEntry('functions.create'),
	'functions.delete': samsaraSchemaEntry('functions.delete'),
	'functions.deploy': samsaraSchemaEntry('functions.deploy'),
	'functions.get': samsaraSchemaEntry('functions.get'),
	'functions.getRun': samsaraSchemaEntry('functions.getRun'),
	'functions.listLogs': samsaraSchemaEntry('functions.listLogs'),
	'functions.startRun': samsaraSchemaEntry('functions.startRun'),
	'functions.update': samsaraSchemaEntry('functions.update'),
	'functionsStorage.createFile': samsaraSchemaEntry(
		'functionsStorage.createFile',
	),
	'functionsStorage.deleteFile': samsaraSchemaEntry(
		'functionsStorage.deleteFile',
	),
	'functionsStorage.getFile': samsaraSchemaEntry('functionsStorage.getFile'),
	'functionsStorage.listFiles': samsaraSchemaEntry(
		'functionsStorage.listFiles',
	),
	'functionsStorage.updateFile': samsaraSchemaEntry(
		'functionsStorage.updateFile',
	),
	'gateways.create': samsaraSchemaEntry('gateways.create'),
	'gateways.delete': samsaraSchemaEntry('gateways.delete'),
	'gateways.get': samsaraSchemaEntry('gateways.get'),
	'gateways.pair': samsaraSchemaEntry('gateways.pair'),
	'groundIntelligence.createWatchpoint': samsaraSchemaEntry(
		'groundIntelligence.createWatchpoint',
	),
	'groundIntelligence.listIssues': samsaraSchemaEntry(
		'groundIntelligence.listIssues',
	),
	'groundIntelligence.updateIssue': samsaraSchemaEntry(
		'groundIntelligence.updateIssue',
	),
	'groundIntelligence.updateWatchpoint': samsaraSchemaEntry(
		'groundIntelligence.updateWatchpoint',
	),
	'hoursOfService.listAuthenticationLogs': samsaraSchemaEntry(
		'hoursOfService.listAuthenticationLogs',
	),
	'hoursOfService.listClocks': samsaraSchemaEntry('hoursOfService.listClocks'),
	'hoursOfService.listDailyLogs': samsaraSchemaEntry(
		'hoursOfService.listDailyLogs',
	),
	'hoursOfService.listEldEvents': samsaraSchemaEntry(
		'hoursOfService.listEldEvents',
	),
	'hoursOfService.listLogs': samsaraSchemaEntry('hoursOfService.listLogs'),
	'hoursOfService.listViolations': samsaraSchemaEntry(
		'hoursOfService.listViolations',
	),
	'hoursOfService.setCurrentDutyStatus': samsaraSchemaEntry(
		'hoursOfService.setCurrentDutyStatus',
	),
	'hoursOfService.updateShippingDocs': samsaraSchemaEntry(
		'hoursOfService.updateShippingDocs',
	),
	'hub.createRouteTemplate': samsaraSchemaEntry('hub.createRouteTemplate'),
	'hub.deletePlanOrders': samsaraSchemaEntry('hub.deletePlanOrders'),
	'hub.deleteRouteTemplate': samsaraSchemaEntry('hub.deleteRouteTemplate'),
	'hub.listPlanOrders': samsaraSchemaEntry('hub.listPlanOrders'),
	'hub.listRouteTemplates': samsaraSchemaEntry('hub.listRouteTemplates'),
	'hub.updateRouteTemplate': samsaraSchemaEntry('hub.updateRouteTemplate'),
	'hubs.createLocations': samsaraSchemaEntry('hubs.createLocations'),
	'hubs.list': samsaraSchemaEntry('hubs.list'),
	'hubs.listCapacities': samsaraSchemaEntry('hubs.listCapacities'),
	'hubs.listCustomProperties': samsaraSchemaEntry('hubs.listCustomProperties'),
	'hubs.listLocations': samsaraSchemaEntry('hubs.listLocations'),
	'hubs.listSkills': samsaraSchemaEntry('hubs.listSkills'),
	'hubs.updateLocation': samsaraSchemaEntry('hubs.updateLocation'),
	'idling.listEvents': samsaraSchemaEntry('idling.listEvents'),
	'ifta.createDetailJob': samsaraSchemaEntry('ifta.createDetailJob'),
	'ifta.getDetailJob': samsaraSchemaEntry('ifta.getDetailJob'),
	'ifta.listJurisdictionReports': samsaraSchemaEntry(
		'ifta.listJurisdictionReports',
	),
	'ifta.listVehicleReports': samsaraSchemaEntry('ifta.listVehicleReports'),
	'industrial.createAsset': samsaraSchemaEntry('industrial.createAsset'),
	'industrial.createJob': samsaraSchemaEntry('industrial.createJob'),
	'industrial.deleteAsset': samsaraSchemaEntry('industrial.deleteAsset'),
	'industrial.deleteJob': samsaraSchemaEntry('industrial.deleteJob'),
	'industrial.getDataInputDataFeed': samsaraSchemaEntry(
		'industrial.getDataInputDataFeed',
	),
	'industrial.getDataInputDataHistory': samsaraSchemaEntry(
		'industrial.getDataInputDataHistory',
	),
	'industrial.getDataInputDataSnapshot': samsaraSchemaEntry(
		'industrial.getDataInputDataSnapshot',
	),
	'industrial.getVisionLatestRunCamera': samsaraSchemaEntry(
		'industrial.getVisionLatestRunCamera',
	),
	'industrial.getVisionProgramsByCamera': samsaraSchemaEntry(
		'industrial.getVisionProgramsByCamera',
	),
	'industrial.getVisionRunsByCamera': samsaraSchemaEntry(
		'industrial.getVisionRunsByCamera',
	),
	'industrial.getVisionRunsByCameraAndProgram': samsaraSchemaEntry(
		'industrial.getVisionRunsByCameraAndProgram',
	),
	'industrial.listAssets': samsaraSchemaEntry('industrial.listAssets'),
	'industrial.listCameras': samsaraSchemaEntry('industrial.listCameras'),
	'industrial.listDataInputs': samsaraSchemaEntry('industrial.listDataInputs'),
	'industrial.listJobs': samsaraSchemaEntry('industrial.listJobs'),
	'industrial.listVisionRuns': samsaraSchemaEntry('industrial.listVisionRuns'),
	'industrial.updateAsset': samsaraSchemaEntry('industrial.updateAsset'),
	'industrial.updateAssetDataOutputs': samsaraSchemaEntry(
		'industrial.updateAssetDataOutputs',
	),
	'industrial.updateJob': samsaraSchemaEntry('industrial.updateJob'),
	'installer.createFleetPhotoUpload': samsaraSchemaEntry(
		'installer.createFleetPhotoUpload',
	),
	'installer.createFleetPhotoUploadComplete': samsaraSchemaEntry(
		'installer.createFleetPhotoUploadComplete',
	),
	'installer.listFleetPhotoUploads': samsaraSchemaEntry(
		'installer.listFleetPhotoUploads',
	),
	'issues.create': samsaraSchemaEntry('issues.create'),
	'issues.get': samsaraSchemaEntry('issues.get'),
	'issues.getStream': samsaraSchemaEntry('issues.getStream'),
	'issues.update': samsaraSchemaEntry('issues.update'),
	'liveSharingLinks.create': samsaraSchemaEntry('liveSharingLinks.create'),
	'liveSharingLinks.delete': samsaraSchemaEntry('liveSharingLinks.delete'),
	'liveSharingLinks.get': samsaraSchemaEntry('liveSharingLinks.get'),
	'liveSharingLinks.update': samsaraSchemaEntry('liveSharingLinks.update'),
	'locationAndSpeed.get': samsaraSchemaEntry('locationAndSpeed.get'),
	'machines.get': samsaraSchemaEntry('machines.get'),
	'machines.getHistory': samsaraSchemaEntry('machines.getHistory'),
	'maintenance.createCampaignItemsBatch': samsaraSchemaEntry(
		'maintenance.createCampaignItemsBatch',
	),
	'maintenance.createCampaigns': samsaraSchemaEntry(
		'maintenance.createCampaigns',
	),
	'maintenance.createDvir': samsaraSchemaEntry('maintenance.createDvir'),
	'maintenance.createEstimate': samsaraSchemaEntry(
		'maintenance.createEstimate',
	),
	'maintenance.createEstimateAttachment': samsaraSchemaEntry(
		'maintenance.createEstimateAttachment',
	),
	'maintenance.createEstimatesBatch': samsaraSchemaEntry(
		'maintenance.createEstimatesBatch',
	),
	'maintenance.createGeneralLedgerCode': samsaraSchemaEntry(
		'maintenance.createGeneralLedgerCode',
	),
	'maintenance.createPart': samsaraSchemaEntry('maintenance.createPart'),
	'maintenance.createPartCategory': samsaraSchemaEntry(
		'maintenance.createPartCategory',
	),
	'maintenance.createPartInventoryLocation': samsaraSchemaEntry(
		'maintenance.createPartInventoryLocation',
	),
	'maintenance.createPartPhoto': samsaraSchemaEntry(
		'maintenance.createPartPhoto',
	),
	'maintenance.createPurchaseOrder': samsaraSchemaEntry(
		'maintenance.createPurchaseOrder',
	),
	'maintenance.createShops': samsaraSchemaEntry('maintenance.createShops'),
	'maintenance.createStockMovement': samsaraSchemaEntry(
		'maintenance.createStockMovement',
	),
	'maintenance.createTechnicianShift': samsaraSchemaEntry(
		'maintenance.createTechnicianShift',
	),
	'maintenance.createVendor': samsaraSchemaEntry('maintenance.createVendor'),
	'maintenance.createVendorLocation': samsaraSchemaEntry(
		'maintenance.createVendorLocation',
	),
	'maintenance.createWarranty': samsaraSchemaEntry(
		'maintenance.createWarranty',
	),
	'maintenance.createWarrantyClaim': samsaraSchemaEntry(
		'maintenance.createWarrantyClaim',
	),
	'maintenance.createWorkOrderAttachment': samsaraSchemaEntry(
		'maintenance.createWorkOrderAttachment',
	),
	'maintenance.deleteEstimateAttachment': samsaraSchemaEntry(
		'maintenance.deleteEstimateAttachment',
	),
	'maintenance.deletePart': samsaraSchemaEntry('maintenance.deletePart'),
	'maintenance.deletePartPhoto': samsaraSchemaEntry(
		'maintenance.deletePartPhoto',
	),
	'maintenance.deletePurchaseOrder': samsaraSchemaEntry(
		'maintenance.deletePurchaseOrder',
	),
	'maintenance.deleteShops': samsaraSchemaEntry('maintenance.deleteShops'),
	'maintenance.deleteVendor': samsaraSchemaEntry('maintenance.deleteVendor'),
	'maintenance.deleteVendorLocation': samsaraSchemaEntry(
		'maintenance.deleteVendorLocation',
	),
	'maintenance.deleteWarranty': samsaraSchemaEntry(
		'maintenance.deleteWarranty',
	),
	'maintenance.deleteWarrantyClaim': samsaraSchemaEntry(
		'maintenance.deleteWarrantyClaim',
	),
	'maintenance.deleteWorkOrderAttachment': samsaraSchemaEntry(
		'maintenance.deleteWorkOrderAttachment',
	),
	'maintenance.getDefect': samsaraSchemaEntry('maintenance.getDefect'),
	'maintenance.getDvir': samsaraSchemaEntry('maintenance.getDvir'),
	'maintenance.getFleetList': samsaraSchemaEntry('maintenance.getFleetList'),
	'maintenance.listAssetStatusChangeEvents': samsaraSchemaEntry(
		'maintenance.listAssetStatusChangeEvents',
	),
	'maintenance.listAssetStatuses': samsaraSchemaEntry(
		'maintenance.listAssetStatuses',
	),
	'maintenance.listCampaignItems': samsaraSchemaEntry(
		'maintenance.listCampaignItems',
	),
	'maintenance.listCampaignRollups': samsaraSchemaEntry(
		'maintenance.listCampaignRollups',
	),
	'maintenance.listCampaigns': samsaraSchemaEntry('maintenance.listCampaigns'),
	'maintenance.listDefectTypes': samsaraSchemaEntry(
		'maintenance.listDefectTypes',
	),
	'maintenance.listDvirs': samsaraSchemaEntry('maintenance.listDvirs'),
	'maintenance.listEstimates': samsaraSchemaEntry('maintenance.listEstimates'),
	'maintenance.listGeneralLedgerCodes': samsaraSchemaEntry(
		'maintenance.listGeneralLedgerCodes',
	),
	'maintenance.listPartCategories': samsaraSchemaEntry(
		'maintenance.listPartCategories',
	),
	'maintenance.listPartInventory': samsaraSchemaEntry(
		'maintenance.listPartInventory',
	),
	'maintenance.listPartPhotos': samsaraSchemaEntry(
		'maintenance.listPartPhotos',
	),
	'maintenance.listPartTransactions': samsaraSchemaEntry(
		'maintenance.listPartTransactions',
	),
	'maintenance.listParts': samsaraSchemaEntry('maintenance.listParts'),
	'maintenance.listPartsRequests': samsaraSchemaEntry(
		'maintenance.listPartsRequests',
	),
	'maintenance.listPurchaseOrders': samsaraSchemaEntry(
		'maintenance.listPurchaseOrders',
	),
	'maintenance.listRecallMatchedAssets': samsaraSchemaEntry(
		'maintenance.listRecallMatchedAssets',
	),
	'maintenance.listRecalls': samsaraSchemaEntry('maintenance.listRecalls'),
	'maintenance.listShops': samsaraSchemaEntry('maintenance.listShops'),
	'maintenance.listTechnicianShifts': samsaraSchemaEntry(
		'maintenance.listTechnicianShifts',
	),
	'maintenance.listTimeEntries': samsaraSchemaEntry(
		'maintenance.listTimeEntries',
	),
	'maintenance.listVendorCategories': samsaraSchemaEntry(
		'maintenance.listVendorCategories',
	),
	'maintenance.listVendorLocations': samsaraSchemaEntry(
		'maintenance.listVendorLocations',
	),
	'maintenance.listVendors': samsaraSchemaEntry('maintenance.listVendors'),
	'maintenance.listWarranties': samsaraSchemaEntry(
		'maintenance.listWarranties',
	),
	'maintenance.listWarrantyAssetAssignments': samsaraSchemaEntry(
		'maintenance.listWarrantyAssetAssignments',
	),
	'maintenance.listWarrantyClaims': samsaraSchemaEntry(
		'maintenance.listWarrantyClaims',
	),
	'maintenance.listWorkOrderTemplates': samsaraSchemaEntry(
		'maintenance.listWorkOrderTemplates',
	),
	'maintenance.replaceWarrantyAssetAssignments': samsaraSchemaEntry(
		'maintenance.replaceWarrantyAssetAssignments',
	),
	'maintenance.streamDefects': samsaraSchemaEntry('maintenance.streamDefects'),
	'maintenance.updateAssetStatus': samsaraSchemaEntry(
		'maintenance.updateAssetStatus',
	),
	'maintenance.updateDvir': samsaraSchemaEntry('maintenance.updateDvir'),
	'maintenance.updateDvirDefect': samsaraSchemaEntry(
		'maintenance.updateDvirDefect',
	),
	'maintenance.updateEstimate': samsaraSchemaEntry(
		'maintenance.updateEstimate',
	),
	'maintenance.updateGeneralLedgerCode': samsaraSchemaEntry(
		'maintenance.updateGeneralLedgerCode',
	),
	'maintenance.updatePart': samsaraSchemaEntry('maintenance.updatePart'),
	'maintenance.updatePartInventoryLocation': samsaraSchemaEntry(
		'maintenance.updatePartInventoryLocation',
	),
	'maintenance.updatePurchaseOrder': samsaraSchemaEntry(
		'maintenance.updatePurchaseOrder',
	),
	'maintenance.updateShops': samsaraSchemaEntry('maintenance.updateShops'),
	'maintenance.updateTechnicianShift': samsaraSchemaEntry(
		'maintenance.updateTechnicianShift',
	),
	'maintenance.updateVendor': samsaraSchemaEntry('maintenance.updateVendor'),
	'maintenance.updateVendorLocation': samsaraSchemaEntry(
		'maintenance.updateVendorLocation',
	),
	'maintenance.updateWarranty': samsaraSchemaEntry(
		'maintenance.updateWarranty',
	),
	'maintenance.updateWarrantyClaim': samsaraSchemaEntry(
		'maintenance.updateWarrantyClaim',
	),
	'maintenanceSites.create': samsaraSchemaEntry('maintenanceSites.create'),
	'maintenanceSites.list': samsaraSchemaEntry('maintenanceSites.list'),
	'maintenanceSites.update': samsaraSchemaEntry('maintenanceSites.update'),
	'media.createRetrieval': samsaraSchemaEntry('media.createRetrieval'),
	'media.getRetrieval': samsaraSchemaEntry('media.getRetrieval'),
	'media.listUploaded': samsaraSchemaEntry('media.listUploaded'),
	'messages.create': samsaraSchemaEntry('messages.create'),
	'messages.get': samsaraSchemaEntry('messages.get'),
	'organizationInfo.get': samsaraSchemaEntry('organizationInfo.get'),
	'places.create': samsaraSchemaEntry('places.create'),
	'places.delete': samsaraSchemaEntry('places.delete'),
	'places.get': samsaraSchemaEntry('places.get'),
	'places.getGeocode': samsaraSchemaEntry('places.getGeocode'),
	'places.getGeofence': samsaraSchemaEntry('places.getGeofence'),
	'places.listDeletions': samsaraSchemaEntry('places.listDeletions'),
	'places.update': samsaraSchemaEntry('places.update'),
	'plans.createHub': samsaraSchemaEntry('plans.createHub'),
	'plans.createOrders': samsaraSchemaEntry('plans.createOrders'),
	'plans.listHub': samsaraSchemaEntry('plans.listHub'),
	'preventiveMaintenance.createSchedule': samsaraSchemaEntry(
		'preventiveMaintenance.createSchedule',
	),
	'preventiveMaintenance.listSchedules': samsaraSchemaEntry(
		'preventiveMaintenance.listSchedules',
	),
	'preventiveMaintenance.listUpcoming': samsaraSchemaEntry(
		'preventiveMaintenance.listUpcoming',
	),
	'preventiveMaintenance.resolve': samsaraSchemaEntry(
		'preventiveMaintenance.resolve',
	),
	'preventiveMaintenance.updateSchedule': samsaraSchemaEntry(
		'preventiveMaintenance.updateSchedule',
	),
	'preventiveMaintenance.updateUpcoming': samsaraSchemaEntry(
		'preventiveMaintenance.updateUpcoming',
	),
	'qualificationRecords.archive': samsaraSchemaEntry(
		'qualificationRecords.archive',
	),
	'qualificationRecords.create': samsaraSchemaEntry(
		'qualificationRecords.create',
	),
	'qualificationRecords.delete': samsaraSchemaEntry(
		'qualificationRecords.delete',
	),
	'qualificationRecords.get': samsaraSchemaEntry('qualificationRecords.get'),
	'qualificationRecords.getStream': samsaraSchemaEntry(
		'qualificationRecords.getStream',
	),
	'qualificationRecords.unarchive': samsaraSchemaEntry(
		'qualificationRecords.unarchive',
	),
	'qualificationRecords.update': samsaraSchemaEntry(
		'qualificationRecords.update',
	),
	'qualificationTypes.get': samsaraSchemaEntry('qualificationTypes.get'),
	'readings.create': samsaraSchemaEntry('readings.create'),
	'readings.getHistory': samsaraSchemaEntry('readings.getHistory'),
	'readings.getSnapshot': samsaraSchemaEntry('readings.getSnapshot'),
	'readings.listDefinitions': samsaraSchemaEntry('readings.listDefinitions'),
	'reports.createRun': samsaraSchemaEntry('reports.createRun'),
	'reports.getRunData': samsaraSchemaEntry('reports.getRunData'),
	'reports.listConfigs': samsaraSchemaEntry('reports.listConfigs'),
	'reports.listDatasets': samsaraSchemaEntry('reports.listDatasets'),
	'reports.listRuns': samsaraSchemaEntry('reports.listRuns'),
	'ridership.createPassenger': samsaraSchemaEntry('ridership.createPassenger'),
	'ridership.createRouteSetup': samsaraSchemaEntry(
		'ridership.createRouteSetup',
	),
	'ridership.deletePassenger': samsaraSchemaEntry('ridership.deletePassenger'),
	'ridership.deleteRouteSetup': samsaraSchemaEntry(
		'ridership.deleteRouteSetup',
	),
	'ridership.getPassenger': samsaraSchemaEntry('ridership.getPassenger'),
	'ridership.getRouteSetup': samsaraSchemaEntry('ridership.getRouteSetup'),
	'ridership.listPassengers': samsaraSchemaEntry('ridership.listPassengers'),
	'ridership.listRouteSetups': samsaraSchemaEntry('ridership.listRouteSetups'),
	'ridership.updatePassenger': samsaraSchemaEntry('ridership.updatePassenger'),
	'ridership.updateRouteSetup': samsaraSchemaEntry(
		'ridership.updateRouteSetup',
	),
	'routeEvents.getStream': samsaraSchemaEntry('routeEvents.getStream'),
	'routes.create': samsaraSchemaEntry('routes.create'),
	'routes.delete': samsaraSchemaEntry('routes.delete'),
	'routes.deleteDispatchById': samsaraSchemaEntry('routes.deleteDispatchById'),
	'routes.get': samsaraSchemaEntry('routes.get'),
	'routes.getFeed': samsaraSchemaEntry('routes.getFeed'),
	'routes.list': samsaraSchemaEntry('routes.list'),
	'routes.listHubPlan': samsaraSchemaEntry('routes.listHubPlan'),
	'routes.update': samsaraSchemaEntry('routes.update'),
	'safety.getDriverScore': samsaraSchemaEntry('safety.getDriverScore'),
	'safety.getEventsV2': samsaraSchemaEntry('safety.getEventsV2'),
	'safety.getEventsV2Stream': samsaraSchemaEntry('safety.getEventsV2Stream'),
	'safety.getVehicleScore': samsaraSchemaEntry('safety.getVehicleScore'),
	'safetyEvents.updateV2Batch': samsaraSchemaEntry(
		'safetyEvents.updateV2Batch',
	),
	'safetyScores.getDriver': samsaraSchemaEntry('safetyScores.getDriver'),
	'safetyScores.getTag': samsaraSchemaEntry('safetyScores.getTag'),
	'safetyScores.getTagGroup': samsaraSchemaEntry('safetyScores.getTagGroup'),
	'safetyScores.getVehicle': samsaraSchemaEntry('safetyScores.getVehicle'),
	'sensors.get': samsaraSchemaEntry('sensors.get'),
	'sensors.getCargo': samsaraSchemaEntry('sensors.getCargo'),
	'sensors.getDoor': samsaraSchemaEntry('sensors.getDoor'),
	'sensors.getHistory': samsaraSchemaEntry('sensors.getHistory'),
	'sensors.getHumidity': samsaraSchemaEntry('sensors.getHumidity'),
	'sensors.getTemperature': samsaraSchemaEntry('sensors.getTemperature'),
	'settings.getCompliance': samsaraSchemaEntry('settings.getCompliance'),
	'settings.getDriverApp': samsaraSchemaEntry('settings.getDriverApp'),
	'settings.getSafety': samsaraSchemaEntry('settings.getSafety'),
	'settings.updateCompliance': samsaraSchemaEntry('settings.updateCompliance'),
	'settings.updateDriverApp': samsaraSchemaEntry('settings.updateDriverApp'),
	'speedingIntervals.get': samsaraSchemaEntry('speedingIntervals.get'),
	'tachograph.createFileUpload': samsaraSchemaEntry(
		'tachograph.createFileUpload',
	),
	'tachograph.getDriverActivity': samsaraSchemaEntry(
		'tachograph.getDriverActivity',
	),
	'tachograph.listDriverFiles': samsaraSchemaEntry(
		'tachograph.listDriverFiles',
	),
	'tachograph.listLiveData': samsaraSchemaEntry('tachograph.listLiveData'),
	'tachograph.listVehicleFiles': samsaraSchemaEntry(
		'tachograph.listVehicleFiles',
	),
	'tags.create': samsaraSchemaEntry('tags.create'),
	'tags.delete': samsaraSchemaEntry('tags.delete'),
	'tags.get': samsaraSchemaEntry('tags.get'),
	'tags.list': samsaraSchemaEntry('tags.list'),
	'tags.replace': samsaraSchemaEntry('tags.replace'),
	'tags.update': samsaraSchemaEntry('tags.update'),
	'trailerAssignments.getAll': samsaraSchemaEntry('trailerAssignments.getAll'),
	'trailerAssignments.getFleet': samsaraSchemaEntry(
		'trailerAssignments.getFleet',
	),
	'trailers.create': samsaraSchemaEntry('trailers.create'),
	'trailers.delete': samsaraSchemaEntry('trailers.delete'),
	'trailers.get': samsaraSchemaEntry('trailers.get'),
	'trailers.getStatsFeed': samsaraSchemaEntry('trailers.getStatsFeed'),
	'trailers.getStatsHistory': samsaraSchemaEntry('trailers.getStatsHistory'),
	'trailers.getStatsSnapshot': samsaraSchemaEntry('trailers.getStatsSnapshot'),
	'trailers.list': samsaraSchemaEntry('trailers.list'),
	'trailers.update': samsaraSchemaEntry('trailers.update'),
	'trainingAssignments.create': samsaraSchemaEntry(
		'trainingAssignments.create',
	),
	'trainingAssignments.delete': samsaraSchemaEntry(
		'trainingAssignments.delete',
	),
	'trainingAssignments.getStream': samsaraSchemaEntry(
		'trainingAssignments.getStream',
	),
	'trainingAssignments.update': samsaraSchemaEntry(
		'trainingAssignments.update',
	),
	'trainingCourses.list': samsaraSchemaEntry('trainingCourses.list'),
	'trips.get': samsaraSchemaEntry('trips.get'),
	'trips.getFleet': samsaraSchemaEntry('trips.getFleet'),
	'users.create': samsaraSchemaEntry('users.create'),
	'users.delete': samsaraSchemaEntry('users.delete'),
	'users.get': samsaraSchemaEntry('users.get'),
	'users.list': samsaraSchemaEntry('users.list'),
	'users.listRoles': samsaraSchemaEntry('users.listRoles'),
	'users.update': samsaraSchemaEntry('users.update'),
	'vehicleLocations.get': samsaraSchemaEntry('vehicleLocations.get'),
	'vehicleLocations.getFeed': samsaraSchemaEntry('vehicleLocations.getFeed'),
	'vehicleLocations.getHistory': samsaraSchemaEntry(
		'vehicleLocations.getHistory',
	),
	'vehicleStats.get': samsaraSchemaEntry('vehicleStats.get'),
	'vehicleStats.getFeed': samsaraSchemaEntry('vehicleStats.getFeed'),
	'vehicleStats.getHistory': samsaraSchemaEntry('vehicleStats.getHistory'),
	'vehicles.get': samsaraSchemaEntry('vehicles.get'),
	'vehicles.list': samsaraSchemaEntry('vehicles.list'),
	'vehicles.listEngineImmobilizerStates': samsaraSchemaEntry(
		'vehicles.listEngineImmobilizerStates',
	),
	'vehicles.update': samsaraSchemaEntry('vehicles.update'),
	'vehicles.updateEngineImmobilizerState': samsaraSchemaEntry(
		'vehicles.updateEngineImmobilizerState',
	),
	'webhooks.create': samsaraSchemaEntry('webhooks.create'),
	'webhooks.delete': samsaraSchemaEntry('webhooks.delete'),
	'webhooks.get': samsaraSchemaEntry('webhooks.get'),
	'webhooks.list': samsaraSchemaEntry('webhooks.list'),
	'webhooks.update': samsaraSchemaEntry('webhooks.update'),
	'workOrders.create': samsaraSchemaEntry('workOrders.create'),
	'workOrders.createInvoiceScan': samsaraSchemaEntry(
		'workOrders.createInvoiceScan',
	),
	'workOrders.delete': samsaraSchemaEntry('workOrders.delete'),
	'workOrders.get': samsaraSchemaEntry('workOrders.get'),
	'workOrders.listServiceTasks': samsaraSchemaEntry(
		'workOrders.listServiceTasks',
	),
	'workOrders.stream': samsaraSchemaEntry('workOrders.stream'),
	'workOrders.update': samsaraSchemaEntry('workOrders.update'),
} satisfies RequiredPluginEndpointSchemas<typeof samsaraEndpointsNested>;

export const samsaraEndpointMeta = {
	'addresses.create': {
		riskLevel: 'destructive',
		description:
			'Create an address. Creates a new address in the organization. Token scope: Write Addresses (Addresses). Needs approval: it changes who can see or do what (tagIds).',
	},
	'addresses.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an address. Delete a specific address. Token scope: Write Addresses (Addresses).',
	},
	'addresses.get': {
		riskLevel: 'read',
		description:
			'Retrieve an address. Returns a specific address. Token scope: Read Addresses (Addresses).',
	},
	'addresses.list': {
		riskLevel: 'read',
		description:
			'List all addresses. Returns a list of all addresses in an organization. Token scope: Read Addresses (Addresses).',
	},
	'addresses.update': {
		riskLevel: 'destructive',
		description:
			'Update an address. Update a specific address. Token scope: Write Addresses (Addresses). Needs approval: it changes who can see or do what (tagIds).',
	},
	'aemp.getEquipmentList': {
		riskLevel: 'read',
		description:
			'Get a list of AEMP equipment. Get a list of equipment following the AEMP ISO 15143-3 standard. Rate limit: 5 requests/sec. Token scope: Read AEMP (Equipment). Samsara marks this endpoint beta.',
	},
	'agentStudio.getVoiceSessionsStream': {
		riskLevel: 'read',
		description:
			'Stream voice agent session summaries. Returns a paginated stream of voice agent session summaries, filterable by start time, agent, vehicle, driver, and status. Sessions are returned ordered by `happenedAtTime` descending (most recent first). Use this endpoint to discover sessions; pass the returned IDs to GET /agent-studio/voice-sessions to fetch full session details. Rate limit: 100 requests/min. Token scope: Read Agent Studio Voice Sessions (Closed Beta). Samsara marks this endpoint beta.',
	},
	'agentStudio.listVoiceSessions': {
		riskLevel: 'destructive',
		description:
			'Get voice agent session details. Returns full details — including the transcript, tool calls, lifecycle events, and a recording URL — for a batch of voice agent sessions identified by `ids`. Discover session IDs with GET /agent-studio/voice-sessions/stream. Up to 100 IDs may be requested per call; IDs that are not found are omitted from the response. Rate limit: 100 requests/min. Token scope: Read Agent Studio Voice Sessions (Closed Beta). Samsara marks this endpoint beta. Needs approval: its answer carries a presigned link Samsara documents as temporary (anyone holding it can open or upload the file until it expires).',
	},
	'alerts.createConfigurations': {
		riskLevel: 'destructive',
		description:
			'Create alert configurations. Creates an alert configuration. Rate limit: 100 requests/min. Token scope: Write Alerts (Alerts). Needs approval: it can message or notify people (recipients).',
	},
	'alerts.deleteConfigurations': {
		riskLevel: 'destructive',
		description:
			'Delete alert configurations. Delete an alert configuration. Rate limit: 100 requests/min. Token scope: Write Alerts (Alerts).',
	},
	'alerts.listConfigurations': {
		riskLevel: 'read',
		description:
			'Get Alert Configurations. Get specified Alert Configurations.',
	},
	'alerts.listIncidents': {
		riskLevel: 'read',
		description:
			'Get Alert Incidents for specific Alert Configurations over a specified period of time. Rate limit: 10 requests/sec. Token scope: Read Alerts (Alerts).',
	},
	'alerts.updateConfigurations': {
		riskLevel: 'destructive',
		description:
			'Update alert configurations. Updates an alert configuration. Rate limit: 100 requests/min. Token scope: Write Alerts (Alerts). Needs approval: it can message or notify people (recipients).',
	},
	'assetSharing.acceptAgreement': {
		riskLevel: 'destructive',
		description:
			'Accept a Data Sharing Agreement. Accepts a pending Data Sharing Agreement, transitioning it to accepted. Only the organization that did not create the agreement can accept its terms as proposed. To change the terms, reject the agreement and create a new one. For older agreements, the creator is the provider and only the recipient can accept. Identify the agreement with the id query parameter. Rate limit: 100 requests/min. Token scope: Write Asset Sharing (Asset Sharing). Samsara marks this endpoint beta. Needs approval: its action (accept) messages people, changes access, controls a vehicle, moves money or removes data.',
	},
	'assetSharing.cancelAgreement': {
		riskLevel: 'destructive',
		description:
			'Cancel a Data Sharing Agreement. Cancels an accepted Data Sharing Agreement, transitioning it to the terminal canceled state and ending all asset sharing under it. Either the provider or the recipient can cancel. Identify the agreement with the id query parameter. Rate limit: 100 requests/min. Token scope: Write Asset Sharing (Asset Sharing). Samsara marks this endpoint beta. Needs approval: its action (sharing) messages people, changes access, controls a vehicle, moves money or removes data.',
	},
	'assetSharing.cancelSharedBatch': {
		riskLevel: 'destructive',
		description:
			"Cancel asset sharings. Cancels one or more asset sharings, each identified by its shared-asset id. Active sharings end immediately, future sharings are converted to zero-length sharings, and already-ended sharings are returned unchanged, so the request is safe to retry. Up to 100 asset sharings may be canceled per request, and the rate limit applies to this endpoint rather than to the individual asset sharings within a request. The batch may partially succeed: each asset sharing is processed independently, and callers must inspect each item's status in the response. A failure for one asset sharing does not prevent other valid asset sharings in the batch from being canceled. Rate limit: 100 requests/min. Token scope: Write Asset Sharing (Asset Sharing). Samsara marks this endpoint beta. Needs approval: its action (sharing) messages people, changes access, controls a vehicle, moves money or removes data.",
	},
	'assetSharing.createAgreement': {
		riskLevel: 'destructive',
		description:
			'Create a Data Sharing Agreement. Creates a new Data Sharing Agreement (DSA) in pending status. When the flexible operating model is enabled, either the provider or recipient can create an agreement, and the authenticated caller determines createdByParty. The provider owns the assets, and the two organizations must differ. providerOrganizationId defaults to the caller; recipient callers supply the provider ID and providerOrganizationName. Provider callers supply recipientOrganizationName. payer selects the party whose Asset Sharing license supports the agreement and defaults to the creator. Without the flexible operating model, only the provider can create and pay. Use providerDataPackages and recipientDataPackages to declare which categories of data flow to each side, and operator to indicate which organization operates the assets (where the gateways live). Rate limit: 100 requests/min. Samsara marks this endpoint beta. Needs approval: its action (sharing) messages people, changes access, controls a vehicle, moves money or removes data.',
	},
	'assetSharing.createSharedBatch': {
		riskLevel: 'destructive',
		description:
			'Share assets. Shares one or more assets under an accepted Data Sharing Agreement, identified by the dsaId query parameter. Available only to the provider organization. Serials are matched in canonical form. For API version 2026-11-19 and later, requests are limited to 1 MiB and the batch is non-atomic: each well-formed item is processed independently and returns its own status in request order. A malformed item (for example a missing serial or an invalid timestamp) rejects the whole request with 400. Earlier API versions stop at the first failure. Rate limits apply to batch requests, not individual assets. Up to 100 assets may be shared per request; each may carry an optional startTime (defaults to now) and endTime (defaults to indefinite). Rate limit: 100 requests/min. Token scope: Write Asset Sharing (Asset Sharing). Samsara marks this endpoint beta. Needs approval: its action (share) messages people, changes access, controls a vehicle, moves money or removes data.',
	},
	'assetSharing.deleteAgreement': {
		riskLevel: 'destructive',
		description:
			'Delete a Data Sharing Agreement. Soft-deletes a Data Sharing Agreement so it no longer appears in list results. Only the organization that created the agreement can delete (the provider for older agreements), and only while the agreement is in pending, rejected, or canceled status; an accepted agreement must be canceled first. Identify the agreement with the id query parameter. Returns 204 No Content. Rate limit: 100 requests/min. Token scope: Write Asset Sharing (Asset Sharing). Samsara marks this endpoint beta.',
	},
	'assetSharing.listAgreements': {
		riskLevel: 'read',
		description:
			'List all Data Sharing Agreements. Returns every Data Sharing Agreement (DSA) your organization participates in, as either the provider or the recipient. Soft-deleted agreements are omitted. Narrow the results with the ids, statusIn, and roleIn filters, and page through large result sets with cursor pagination. Rate limit: 5 requests/sec. Token scope: Read Asset Sharing (Asset Sharing). Samsara marks this endpoint beta.',
	},
	'assetSharing.listShared': {
		riskLevel: 'read',
		description:
			"List shared assets for an agreement. Returns shared asset records under a Data Sharing Agreement, identified by the dsaId query parameter. Results may include ended or historical sharing records; use each record's startTime and endTime to determine whether sharing is currently active. Supports cursor pagination. Rate limit: 5 requests/sec. Token scope: Read Asset Sharing (Asset Sharing). Samsara marks this endpoint beta.",
	},
	'assetSharing.rejectAgreement': {
		riskLevel: 'destructive',
		description:
			'Reject a Data Sharing Agreement. Rejects a pending Data Sharing Agreement, transitioning it to the terminal rejected state. Only the organization that did not create the agreement can reject. For older agreements, the creator is the provider and only the recipient can reject. Identify the agreement with the id query parameter. Rate limit: 100 requests/min. Token scope: Write Asset Sharing (Asset Sharing). Samsara marks this endpoint beta. Needs approval: its action (reject) messages people, changes access, controls a vehicle, moves money or removes data.',
	},
	'assetSharing.updateSharedBatch': {
		riskLevel: 'destructive',
		description:
			'Update asset sharings. Updates the sharing period of one or more shared assets, each identified by its shared-asset id. Only the endTime can be changed (an empty value means indefinite sharing). To stop sharing an asset, set its endTime to the current time rather than deleting it, which preserves the rental history. Up to 100 assets may be updated per request. For API version 2026-11-19 and later, requests are limited to 1 MiB and the batch is non-atomic: each well-formed item is processed independently and returns its own status in request order. A malformed item (for example a missing id or an invalid endTime) rejects the whole request with 400. Earlier API versions stop at the first failure. Rate limits apply to batch requests, not individual assets. Rate limit: 100 requests/min. Token scope: Write Asset Sharing (Asset Sharing). Samsara marks this endpoint beta. Needs approval: its action (sharing) messages people, changes access, controls a vehicle, moves money or removes data.',
	},
	'assets.create': {
		riskLevel: 'destructive',
		description:
			'Create a new asset. Rate limit: 100 requests/min. Token scope: Write Assets (Assets). Needs approval: it changes who can see or do what (tagIds).',
	},
	'assets.createAssignment': {
		riskLevel: 'write',
		description:
			'Create an asset assignment. Rate limit: 100 requests/min. Token scope: Write Assignments (Assignments). Samsara marks this endpoint beta.',
	},
	'assets.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an existing asset. Rate limit: 100 requests/min. Token scope: Write Assets (Assets).',
	},
	'assets.getLocation': {
		riskLevel: 'read',
		description:
			'This endpoint is still on our legacy API. List historical locations for a given asset. Rate limit: 25 requests/sec. Token scope: Read Equipment Statistics (Equipment).',
	},
	'assets.getReefer': {
		riskLevel: 'read',
		description:
			'List stats for a given reefer. Fetch the reefer-specific stats of an asset. Rate limit: 25 requests/sec. Token scope: Read Trailers (Trailers).',
	},
	'assets.list': {
		riskLevel: 'read',
		description:
			'List all assets. Up to 300 assets will be returned per page. Rate limit: 5 requests/sec. Token scope: Read Assets (Assets).',
	},
	'assets.listAllCurrentLocations': {
		riskLevel: 'read',
		description:
			'List current location for all assets. Fetch current locations of all assets. Token scope: Read Equipment Statistics (Equipment).',
	},
	'assets.listAssignments': {
		riskLevel: 'read',
		description:
			'List active asset assignments for the authorized organization. This endpoint only returns currently active assignments. During Beta, response ordering is implementation-defined and will stabilize before GA when database-backed pagination lands. Rate limit: 5 requests/sec. Token scope: Read Assignments (Assignments). Samsara marks this endpoint beta.',
	},
	'assets.listAssociations': {
		riskLevel: 'read',
		description:
			'List asset associations. List associations between vehicles and peripheral devices within a given time range. Associations represent the relationship between a central device (vehicle) and a peripheral device (e.g. asset tag). An association with a null endTime is still active. If no endTime query parameter is provided, all associations from startTime onward are returned, including currently active (open) associations. Rate limit: 5 requests/sec. Token scope: Read Assets (Assets). Samsara marks this endpoint beta.',
	},
	'assets.listDepreciationTransactions': {
		riskLevel: 'read',
		description:
			'Get depreciation transactions. Returns depreciation and adjustment transactions for assets. Transactions are returned in ascending order by the selected time field. Use queryByTimeField=updatedAtTime for incremental sync. Rate limit: 5 requests/sec. Token scope: Read Assets (Assets). Samsara marks this endpoint beta.',
	},
	'assets.listDeviceRecoveryMissing': {
		riskLevel: 'read',
		description:
			'List missing device recovery assets. List all assets that are currently marked as missing for the organization. Rate limit: 5 requests/sec. Token scope: Read Assets (Assets). Samsara marks this endpoint beta.',
	},
	'assets.listInputs': {
		riskLevel: 'read',
		description:
			"List asset inputs data in an organization. This endpoint will return data collected from the inputs of your organization's assets based on the time parameters passed in. Results are paginated. If you include an endTime, the endpoint will return data up until that point. If you don’t include an endTime, you can continue to poll the API real-time with the pagination cursor that gets returned on every call. The endpoint will only return data up until the endTime that has been processed by the server at the time of the original request. You will need to request the same [startTime, endTime) range again to receive data for assets processed after the original request time. This endpoint sorts data by time ascending. Rate limit: 10 requests/sec. Token scope: Read Assets (Assets). Samsara marks this endpoint beta.",
	},
	'assets.listReefers': {
		riskLevel: 'read',
		description:
			'List stats for all reefers. Fetches all reefers and reefer-specific stats. Token scope: Read Trailers (Trailers).',
	},
	'assets.markMissing': {
		riskLevel: 'destructive',
		description:
			'Mark an asset as missing. Optionally specify a note and notification recipients who will receive email updates. Rate limit: 100 requests/min. Token scope: Write Assets (Assets). Samsara marks this endpoint beta. Needs approval: it marks an asset missing, which emails the people set up for recovery alerts.',
	},
	'assets.recover': {
		riskLevel: 'destructive',
		description:
			'Mark an asset as recovered. Mark a missing asset as recovered. Provide the recovery status, reason for being missing, and optional additional details. Rate limit: 100 requests/min. Token scope: Write Assets (Assets). Samsara marks this endpoint beta. Needs approval: its answer carries a presigned link Samsara documents as temporary (anyone holding it can open or upload the file until it expires).',
	},
	'assets.unassignAssignment': {
		riskLevel: 'destructive',
		description:
			'Unassign an asset assignment. Unassign an active asset assignment. Rate limit: 100 requests/min. Token scope: Write Assignments (Assignments). Samsara marks this endpoint beta. Needs approval: its action (unassign) messages people, changes access, controls a vehicle, moves money or removes data.',
	},
	'assets.update': {
		riskLevel: 'destructive',
		description:
			'Update an existing asset. Rate limit: 100 requests/min. Token scope: Write Assets (Assets). Needs approval: it changes who can see or do what (tagIds).',
	},
	'attributes.create': {
		riskLevel: 'write',
		description:
			'Create an attribute. Creates a new attribute in the organization. Token scope: Write Attributes (Setup & Administration).',
	},
	'attributes.delete': {
		riskLevel: 'destructive',
		description:
			'Deleting an attribute. Delete an attribute by id, including all of its applications. Token scope: Write Attributes (Setup & Administration).',
	},
	'attributes.get': {
		riskLevel: 'read',
		description:
			'Retrieve an attribute. Fetch an attribute by id, including all of its applications. Token scope: Read Attributes (Setup & Administration).',
	},
	'attributes.getByEntityType': {
		riskLevel: 'read',
		description:
			'List all attributes by entity type. Fetch all attributes in an organization associated with drivers, assets, or work orders. Token scope: Read Attributes (Setup & Administration).',
	},
	'attributes.update': {
		riskLevel: 'write',
		description:
			'Update an attribute. Updates an attribute in the organization. Token scope: Write Attributes (Setup & Administration).',
	},
	'carbCtc.listVehicleHistory': {
		riskLevel: 'read',
		description:
			'List CARB CTC vehicle collection history. Returns paginated collection history for a batch of vehicles enrolled in the CARB CTC program. Use vehicle IDs from the list enrolled vehicles endpoint. Optionally filter by time range. Results are ordered by happenedAtTime descending, with vehicle ID as a tiebreaker. Rate limit: 5 requests/sec. Token scope: Read CARB CTC Integration (CARB CTC Integration).',
	},
	'carbCtc.listVehicles': {
		riskLevel: 'read',
		description:
			'List CARB CTC enrolled vehicles. Returns a paginated list of vehicles enrolled in the CARB CTC program with their latest compliance status. Results can be filtered by tag IDs and test status. Rate limit: 5 requests/sec. Token scope: Read CARB CTC Integration (CARB CTC Integration).',
	},
	'carrierProposedAssignments.create': {
		riskLevel: 'write',
		description:
			'Create an assignment. Creates a new assignment that a driver can later use. Each driver can only have one future assignment. Token scope: Write Carrier-Proposed Assignments (Assignments).',
	},
	'carrierProposedAssignments.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently delete an assignment. You can only delete assignments that are not yet active. To override a currently active assignment, create a new empty one, instead. Token scope: Write Carrier-Proposed Assignments (Assignments).',
	},
	'carrierProposedAssignments.list': {
		riskLevel: 'read',
		description:
			'Retrieve assignments. Show the assignments created by the POST fleet/carrier-proposed-assignments. This endpoint will only show the assignments that are active for drivers and currently visible to them in the driver app. Once a proposed assignment has been accepted, the endpoint will not return any data. Token scope: Read Carrier-Proposed Assignments (Assignments).',
	},
	'coaching.getDriverCoachAssignment': {
		riskLevel: 'read',
		description:
			'Get driver coach assignments. This endpoint will return coach assignments for your organization based on the parameters passed in. Results are paginated. Rate limit: 10 requests/sec. Token scope: Read Coaching (Coaching).',
	},
	'coaching.listSessions': {
		riskLevel: 'read',
		description:
			'Get coaching sessions. This endpoint will return coaching sessions for your organization based on the time parameters passed in. Results are paginated by sessions. If you include an endTime, the endpoint will return data up until that point. If you don’t include an endTime, you can continue to poll the API real-time with the pagination cursor that gets returned on every call. Rate limit: 5 requests/sec. Token scope: Read Coaching (Coaching).',
	},
	'coaching.updateDriverCoachAssignment': {
		riskLevel: 'write',
		description:
			'Put driver coach assignments. This endpoint will update an existing or create a new coach-to-driver assignment for your organization based on the parameters passed in. This endpoint should only be used for existing Coach to Driver assignments. In order to remove a driver-coach-assignment for a given driver, set coachId to null Rate limit: 10 requests/sec. Token scope: Write Coaching (Coaching).',
	},
	'contacts.create': {
		riskLevel: 'destructive',
		description:
			'Create a contact. Add a contact to the organization. Token scope: Write Alert Contacts (Setup & Administration). Needs approval: it changes who can see or do what (email).',
	},
	'contacts.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a contact. Delete the given contact. Token scope: Write Alert Contacts (Setup & Administration).',
	},
	'contacts.get': {
		riskLevel: 'read',
		description:
			"Retrieve a contact. Get a specific contact's information. Token scope: Read Alert Contacts (Setup & Administration).",
	},
	'contacts.list': {
		riskLevel: 'read',
		description:
			'List all contacts. Returns a list of all contacts in an organization. Token scope: Read Alert Contacts (Setup & Administration).',
	},
	'contacts.update': {
		riskLevel: 'destructive',
		description:
			"Update a contact. Update a specific contact's information. Token scope: Write Alert Contacts (Setup & Administration). Needs approval: it changes who can see or do what (email).",
	},
	'detections.get': {
		riskLevel: 'read',
		description:
			'Returns a list of all detections in an organization. This endpoint will return all detections detected by in-vehicle assets and associated metadata. To get core endpoint data, select View Safety Detection Log under the Safety & Cameras category when creating or editing an API token. If you include an endTime, the endpoint will return data up until that point. If you don’t include an endTime, you can continue to poll the API real-time with the pagination cursor that gets returned on every call. Results are paginated. Rate limit: 5 requests/sec. Token scope: Read Detection Log (Safety & Cameras). Samsara marks this endpoint beta.',
	},
	'devices.get': {
		riskLevel: 'read',
		description:
			'List devices. Returns all installed cameras (CM3x, AIM4, AHD1), vehicle gateways (VGs), asset gateways (AGs), and asset tags (AT11–AT13) and their health information within an organization. Beta: This endpoint is in beta and is likely to change before being broadly available. Reach out to your Samsara Representative to have Devices API enabled for your organization. Rate limit: 5 requests/sec. Token scope: Read Devices (Devices). Samsara marks this endpoint beta.',
	},
	'documents.create': {
		riskLevel: 'write',
		description:
			'Create document. Creates a single document. The legacy version of this endpoint can be found at samsara.com/api-legacy (https://www.samsara.com/api-legacy#operation/createDriverDocument). Rate limit: 100 requests/min. Token scope: Write Documents (Driver Workflow).',
	},
	'documents.delete': {
		riskLevel: 'destructive',
		description:
			'Delete document. Deletes a single document. The legacy version of this endpoint can be found at samsara.com/api-legacy (https://www.samsara.com/api-legacy#operation/deleteDriverDocumentByIdAndDriverId). Rate limit: 100 requests/min. Token scope: Write Documents (Driver Workflow).',
	},
	'documents.generatePdf': {
		riskLevel: 'write',
		description:
			'Create a document PDF. Request creation of a document PDF. Token scope: Write Documents (Driver Workflow).',
	},
	'documents.get': {
		riskLevel: 'read',
		description:
			'Fetch document. Returns a single document. The legacy version of this endpoint can be found at samsara.com/api-legacy (https://www.samsara.com/api-legacy#operation/getDriverDocumentByIdAndDriverId). Rate limit: 25 requests/sec. Token scope: Read Documents (Driver Workflow).',
	},
	'documents.getPdf': {
		riskLevel: 'destructive',
		description:
			'Query a document PDF. Returns generation job status and download URL for a PDF. Token scope: Read Documents (Driver Workflow). Needs approval: its answer carries a presigned link Samsara documents as temporary (anyone holding it can open or upload the file until it expires).',
	},
	'documents.list': {
		riskLevel: 'read',
		description:
			'Fetch all documents. Get all documents for the given time range. The legacy version of this endpoint can be found at samsara.com/api-legacy (https://www.samsara.com/api-legacy#operation/getDriverDocumentsByOrgId). Rate limit: 5 requests/sec. Token scope: Read Documents (Driver Workflow).',
	},
	'documents.listTypes': {
		riskLevel: 'read',
		description:
			'Fetch document types. Returns a list of the organization document types. The legacy version of this endpoint can be found at samsara.com/api-legacy (https://www.samsara.com/api-legacy#operation/getDriverDocumentTypesByOrgId). Rate limit: 5 requests/sec. Token scope: Read Documents (Driver Workflow).',
	},
	'driverQrCodes.create': {
		riskLevel: 'write',
		description:
			'Create new QR code for driver. Assign a new QR code for the requested driver. Return error if an active QR code already exists. Rate limit: 100 requests/min. Token scope: Write Drivers (Drivers).',
	},
	'driverQrCodes.delete': {
		riskLevel: 'destructive',
		description:
			"Revoke driver's QR code. Revoke requested driver's currently active QR code. Rate limit: 100 requests/min. Token scope: Write Drivers (Drivers).",
	},
	'driverQrCodes.get': {
		riskLevel: 'read',
		description:
			'Get driver QR codes. Get details for requested driver(s) QR code, used for driver trip assignment. Rate limit: 5 requests/sec. Token scope: Read Drivers (Drivers).',
	},
	'driverTrailerAssignments.create': {
		riskLevel: 'write',
		description:
			'Create a new driver-trailer assignment Rate limit: 5 requests/sec. Token scope: Write Assignments (Assignments).',
	},
	'driverTrailerAssignments.get': {
		riskLevel: 'read',
		description:
			'Get currently active driver-trailer assignments for driver. Rate limit: 5 requests/sec. Token scope: Read Assignments (Assignments).',
	},
	'driverTrailerAssignments.update': {
		riskLevel: 'write',
		description:
			'Update an existing driver-trailer assignment. Rate limit: 5 requests/sec. Token scope: Write Assignments (Assignments).',
	},
	'driverVehicleAssignments.create': {
		riskLevel: 'write',
		description:
			'Create a new driver-vehicle assignment. Assign vehicle drive-time to a driver via API. For a step-by-step instruction on how to leverage this endpoint, see this guide (https://developers.samsara.com/docs/creating-driver-vehicle-assignments) Rate limit: 100 requests/min. Token scope: Write Assignments (Assignments).',
	},
	'driverVehicleAssignments.delete': {
		riskLevel: 'destructive',
		description:
			'Delete API generated driver-vehicle assignments. Delete driver assignments that were created using the `POST fleet/driver-vehicle-assignments` endpoint. Identify the assignments either with vehicleId and an optional time range, or with metadata.sourceName alone. Rate limit: 100 requests/min. Token scope: Write Assignments (Assignments).',
	},
	'driverVehicleAssignments.get': {
		riskLevel: 'read',
		description:
			"Get all driver-vehicle assignments for the requested drivers or vehicles in the requested time range. To fetch driver-vehicle assignments out of the vehicle trips' time ranges, assignmentType needs to be specified. Note: this endpoint replaces past endpoints to fetch assignments by driver or by vehicle. Visit this migration guide (https://developers.samsara.com/docs/migrating-from-driver-vehicle-assignment-or-vehicle-driver-assignment-endpoints) for more information. Rate limit: 5 requests/sec. Token scope: Read Assignments (Assignments).",
	},
	'driverVehicleAssignments.update': {
		riskLevel: 'write',
		description:
			'Update API generated driver-vehicle assignments. Update driver assignments that were created using the `POST fleet/driver-vehicle-assignments`. Identify the assignment either with vehicleId, driverId, and startTime, or with metadata.sourceName alone. Rate limit: 100 requests/min. Token scope: Write Assignments (Assignments).',
	},
	'drivers.create': {
		riskLevel: 'destructive',
		description:
			'Create a driver. Add a driver to the organization. Token scope: Write Drivers (Drivers). Needs approval: it changes who can see or do what (email, password, peerGroupTagId).',
	},
	'drivers.createAuthToken': {
		riskLevel: 'destructive',
		description:
			'Create auth token for a driver. Creates a short-lived auth token a driver can use to login. Rate limit: 100 requests/min. Token scope: Write Driver Auth Token (Drivers). Needs approval: its answer carries a live credential or a presigned upload link.',
	},
	'drivers.createRemoteSignout': {
		riskLevel: 'destructive',
		description:
			'Sign out a driver from the Samsara Driver App To access this endpoint, your organization must have the Samsara Platform Premier license. Note: Sign out requests made while a logged-in driver does not have internet connection will not log the driver out. A success response will still be provided and the driver will be logged out once they have internet connection. Rate limit: 100 requests/min. Token scope: Write Driver Remote Signout (Drivers). Needs approval: its action (sign) messages people, changes access, controls a vehicle, moves money or removes data.',
	},
	'drivers.createWorkflowAssignment': {
		riskLevel: 'write',
		description:
			'Publish a driver app workflow to drivers. Publish or unpublish a driver app workflow to one or more drivers by their IDs. If a workflow is published to a driver who already has it, or unpublished from a driver who does not have it, the operation is a no-op for that driver. Rate limit: 10 requests/sec. Token scope: Write Driver App Settings (Drivers). Samsara marks this endpoint beta.',
	},
	'drivers.get': {
		riskLevel: 'read',
		description:
			'Retrieve a driver. Get information about a driver. Token scope: Read Drivers (Drivers).',
	},
	'drivers.list': {
		riskLevel: 'read',
		description:
			'List all drivers. Get all drivers in organization. Token scope: Read Drivers (Drivers).',
	},
	'drivers.listWorkflows': {
		riskLevel: 'read',
		description:
			'List driver app workflows. List the driver app workflows configured for the organization. Use the returned workflow IDs to reference workflows from the driver create/update APIs or from the driver workflow assignment API. Workflows are organization-scoped and unique per organization. Rate limit: 10 requests/sec. Token scope: Read Drivers (Drivers). Samsara marks this endpoint beta.',
	},
	'drivers.resolveAssignmentByDetails': {
		riskLevel: 'destructive',
		description:
			'Voice sign-in: resolve driver and create assignment. Resolves a driver by name within an organization via voice sign-in, then creates a driver-vehicle assignment via the Driver Assignment Service. Rate limit: 100 requests/min. Token scope: Write Assignments (Assignments). Samsara marks this endpoint beta. Needs approval: its action (sign) messages people, changes access, controls a vehicle, moves money or removes data.',
	},
	'drivers.update': {
		riskLevel: 'destructive',
		description:
			"Update a driver. Update a specific driver's information. This can also be used to activate or de-activate a given driver by setting the driverActivationStatus field. If the driverActivationStatus field is 'deactivated' then the user can also specify the deactivatedAtTime. The deactivatedAtTime cannot be more than 6 months in the past and must not come before the dirver's latest active HOS log. It will be considered an error if deactivatedAtTime is provided with a driverActivationStatus of active. Token scope: Write Drivers (Drivers). Needs approval: it changes who can see or do what (email, password, peerGroupTagId).",
	},
	'electricPurchase.create': {
		riskLevel: 'destructive',
		description:
			'Create an electric purchase transaction. Create an electric charging purchase transaction, measured in kilowatt hours. Rate limit: 100 requests/min. Token scope: Write Fuel Purchase (Fuel & Energy). Samsara marks this endpoint beta. Needs approval: its action (purchase) messages people, changes access, controls a vehicle, moves money or removes data.',
	},
	'equipment.get': {
		riskLevel: 'read',
		description:
			'Retrieve a unit of equipment. Retrieves the unit of equipment with the given Samsara ID. Token scope: Read Equipment (Equipment).',
	},
	'equipment.getLocationsFeed': {
		riskLevel: 'read',
		description:
			"Follow feed of equipment locations. Follow a continuous feed of all equipment locations. Your first call to this endpoint will provide you with the most recent location for each unit of equipment and a `pagination` object that contains an `endCursor`. You can provide the `endCursor` to subsequent calls via the `after` parameter. The response will contain any equipment location updates since that `endCursor`. If `hasNextPage` is `false`, no updates are readily available yet. We'd suggest waiting a minimum of 5 seconds before requesting updates. Token scope: Read Equipment Statistics (Equipment).",
	},
	'equipment.getLocationsHistory': {
		riskLevel: 'read',
		description:
			'Get historical equipment locations. Returns historical equipment locations during the given time range. This can be optionally filtered by tags or specific equipment IDs. Token scope: Read Equipment Statistics (Equipment).',
	},
	'equipment.getStatsFeed': {
		riskLevel: 'read',
		description:
			"Follow a feed of equipment stats. Follow a continuous feed of all equipment stats. Your first call to this endpoint will provide you with the most recent stats for each unit of equipment and a `pagination` object that contains an `endCursor`. You can provide the `endCursor` to subsequent calls via the `after` parameter. The response will contain any equipment stats updates since that `endCursor`. If `hasNextPage` is `false`, no updates are readily available yet. Each stat type has a different refresh rate, but in general we'd suggest waiting a minimum of 5 seconds before requesting updates. Rate limit: 150 requests/sec. Token scope: Read Equipment Statistics (Equipment).",
	},
	'equipment.getStatsHistory': {
		riskLevel: 'read',
		description:
			'Get historical equipment stats. Returns historical equipment status during the given time range. This can be optionally filtered by tags or specific equipment IDs. Rate limit: 150 requests/sec. Token scope: Read Equipment Statistics (Equipment).',
	},
	'equipment.list': {
		riskLevel: 'read',
		description:
			'List all equipment. Returns a list of all equipment in an organization.',
	},
	'equipment.listLocations': {
		riskLevel: 'read',
		description:
			'Get most recent locations for all equipment. Returns last known locations for all equipment. This can be optionally filtered by tags or specific equipment IDs. Token scope: Read Equipment Statistics (Equipment).',
	},
	'equipment.listStats': {
		riskLevel: 'read',
		description:
			'Get most recent stats for all equipment. Returns the last known stats for all equipment. This can be optionally filtered by tags or specific equipment IDs. Rate limit: 150 requests/sec. Token scope: Read Equipment Statistics (Equipment).',
	},
	'equipment.setDigitalOutput': {
		riskLevel: 'write',
		description:
			'Set an equipment digital output state. Set the state of a digital output on the gateway connected to a piece of powered equipment. The command is delivered to the device synchronously; a success response indicates the device acknowledged and applied the requested state. This requires an AG53 gateway connected to powered equipment via the CBL-AG-BEQP cable. Rate limit: 100 requests/min. Token scope: Write Equipment Output Control (Closed Beta). Samsara marks this endpoint beta.',
	},
	'equipment.update': {
		riskLevel: 'destructive',
		description:
			'Update an equipment. Note this implementation of patch uses the JSON merge patch (https://tools.ietf.org/html/rfc7396) proposed standard. This means that any fields included in the patch request will _overwrite_ fields which exist on the target resource. For arrays, this means any array included in the request will _replace_ the array that exists at the specified path, it will not _add_ to the existing array Rate limit: 100 requests/min. Token scope: Write Equipment (Equipment). Samsara marks this endpoint beta. Needs approval: it changes who can see or do what (tagIds).',
	},
	'fleet.listLocations': {
		riskLevel: 'read',
		description:
			'/fleet/locations. Get current location of vehicles. Rate limit: 50 requests/sec. Token scope: Read Vehicle Statistics (Vehicles).',
	},
	'forms.createSubmission': {
		riskLevel: 'write',
		description:
			'Create a form submission. Creates a form submission and assigns it to an individual worker. This endpoint can be used to create an empty or partially complete form submission and assign it to a worker. Rate limit: 100 requests/min. Token scope: Write Form Submissions (Forms).',
	},
	'forms.createSubmissionsPdfExports': {
		riskLevel: 'write',
		description:
			'Create a PDF export for an existing form submission. Creates a PDF export for an existing form submission. Rate limit: 100 requests/min. Token scope: Write Form Submissions (Forms).',
	},
	'forms.getSubmissionsStream': {
		riskLevel: 'read',
		description:
			'Get a stream of filtered form submissions. Returns all form submissions data that has been created or modified for your organization based on the time parameters passed in. Results are paginated and are sorted by last modified date. If you include an endTime, the endpoint will return data up until that point (exclusive). If you don’t include an endTime, you can continue to poll the API real-time with the pagination cursor that gets returned on every call. Rate limit: 5 requests/sec. Token scope: Read Form Submissions (Forms).',
	},
	'forms.listSubmissions': {
		riskLevel: 'read',
		description:
			'Get a list of specified form submissions. Returns all form submissions data for the specified list of IDs. Rate limit: 5 requests/sec. Token scope: Read Form Submissions (Forms).',
	},
	'forms.listSubmissionsPdfExports': {
		riskLevel: 'read',
		description:
			'Return a PDF export that has already been generated for a form submission. Returns a PDF export that has already been generated for a form submission. Rate limit: 100 requests/min. Token scope: Read Form Submissions (Forms).',
	},
	'forms.listTemplates': {
		riskLevel: 'read',
		description:
			"Get a list of form templates. Returns a list of the organization's form templates for the specified list of IDs. If no IDs are provided, all form templates for the organization will be returned. Rate limit: 5 requests/sec. Token scope: Read Form Submissions (Forms).",
	},
	'forms.updateSubmission': {
		riskLevel: 'write',
		description:
			'Update a single form submission. Updates an instance of a form submission. Rate limit: 100 requests/min. Token scope: Write Form Submissions (Forms).',
	},
	'fuelAndEnergy.createPreferredStation': {
		riskLevel: 'write',
		description:
			'Create a preferred fuel station for your organization. Rate limit: 100 requests/min. Token scope: Write Fuel Purchase (Fuel & Energy).',
	},
	'fuelAndEnergy.createPurchase': {
		riskLevel: 'destructive',
		description:
			'Create a fuel purchase transaction. Rate limit: 100 requests/min. Token scope: Write Fuel Purchase (Fuel & Energy). Needs approval: its action (purchase) messages people, changes access, controls a vehicle, moves money or removes data.',
	},
	'fuelAndEnergy.deletePreferredStation': {
		riskLevel: 'destructive',
		description:
			'Delete a preferred fuel station for your organization. Rate limit: 100 requests/min. Token scope: Write Fuel Purchase (Fuel & Energy).',
	},
	'fuelAndEnergy.getPreferredStation': {
		riskLevel: 'read',
		description:
			'Get a preferred fuel station. Get a single preferred fuel station by ID. Rate limit: 100 requests/min. Token scope: Read Fuel Purchase (Fuel & Energy).',
	},
	'fuelAndEnergy.listDriverReports': {
		riskLevel: 'read',
		description:
			'Get fuel and energy efficiency driver reports for the requested time range. Rate limit: 5 requests/sec. Token scope: Read Fuel & Energy (Fuel & Energy).',
	},
	'fuelAndEnergy.listPreferredStations': {
		riskLevel: 'read',
		description:
			'List preferred fuel stations. List all preferred fuel stations for your organization. Rate limit: 100 requests/min. Token scope: Read Fuel Purchase (Fuel & Energy).',
	},
	'fuelAndEnergy.listVehicleReports': {
		riskLevel: 'read',
		description:
			'Get fuel and energy efficiency vehicle reports for the requested time range. Rate limit: 25 requests/sec. Token scope: Read Fuel & Energy (Fuel & Energy).',
	},
	'fuelAndEnergy.updatePreferredStation': {
		riskLevel: 'write',
		description:
			'Update a preferred fuel station for your organization. Rate limit: 100 requests/min. Token scope: Write Fuel Purchase (Fuel & Energy).',
	},
	'functions.create': {
		riskLevel: 'destructive',
		description:
			"Create a Function. Create a new Function with the given name, description, and configuration. The response includes a URL (`uploadPutUrl`) for uploading the function's code package. After uploading, call `POST /functions/{name}/deploy` to make the function runnable. Rate limit: 100 requests/min. Token scope: Write Functions (Functions). Samsara marks this endpoint beta. Needs approval: its answer carries a presigned link Samsara documents as temporary (anyone holding it can open or upload the file until it expires).",
	},
	'functions.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a Function by name. A Function that is currently configured as an action in a workflow config cannot be deleted. Rate limit: 100 requests/min. Token scope: Write Functions (Functions). Samsara marks this endpoint beta.',
	},
	'functions.deploy': {
		riskLevel: 'destructive',
		description:
			'Deploy a Function. Deploy the uploaded code package for the specified Function, making it runnable. Rate limit: 100 requests/min. Token scope: Write Functions (Functions). Samsara marks this endpoint beta. Needs approval: its action (function) messages people, changes access, controls a vehicle, moves money or removes data.',
	},
	'functions.get': {
		riskLevel: 'destructive',
		description:
			'Get a Function. Retrieve the current state of an existing Function, including its configuration, code package status, and a `lastUpdateTimestampMs` value for use in subsequent PATCH requests. Rate limit: 100 requests/min. Token scope: Read Functions (Functions). Samsara marks this endpoint beta. Needs approval: its answer carries a presigned link Samsara documents as temporary (anyone holding it can open or upload the file until it expires).',
	},
	'functions.getRun': {
		riskLevel: 'read',
		description:
			'Get a Function run. Retrieve the execution summary for a specific Function run, identified by the correlationId returned from the start run endpoint. Rate limit: 100 requests/min. Token scope: Read Functions (Functions). Samsara marks this endpoint beta.',
	},
	'functions.listLogs': {
		riskLevel: 'read',
		description:
			'Get Function logs. Retrieve paginated log entries for a specific Function within a given time range. Logs are produced during Function executions and can be filtered by text content. Rate limit: 100 requests/min. Token scope: Read Functions (Functions). Samsara marks this endpoint beta.',
	},
	'functions.startRun': {
		riskLevel: 'destructive',
		description:
			'Start a Function run. Start an asynchronous run for the specified Function. This endpoint allows you to override parameters available at runtime. Rate limit: 2 requests/min. Token scope: Write Functions (Functions). Samsara marks this endpoint beta. Needs approval: its action (function) messages people, changes access, controls a vehicle, moves money or removes data.',
	},
	'functions.update': {
		riskLevel: 'destructive',
		description:
			"Update a Function. Update an existing Function's description and configuration. The request must include `lastUpdateTimestampMs`, which is the timestamp value obtained from a previous create or get response. The response includes a URL (`uploadPutUrl`) for uploading new code. After uploading, call `POST /functions/{name}/deploy` for the changes to be applied. Rate limit: 100 requests/min. Token scope: Write Functions (Functions). Samsara marks this endpoint beta. Needs approval: its answer carries a presigned link Samsara documents as temporary (anyone holding it can open or upload the file until it expires).",
	},
	'functionsStorage.createFile': {
		riskLevel: 'destructive',
		description:
			'Create a Functions storage file. Create a new file in Functions storage. Returns a presigned upload URL. Returns an error if the file already exists. Rate limit: 100 requests/min. Token scope: Write Functions Storage (Functions). Samsara marks this endpoint beta. Needs approval: its answer carries a presigned link Samsara documents as temporary (anyone holding it can open or upload the file until it expires).',
	},
	'functionsStorage.deleteFile': {
		riskLevel: 'destructive',
		description:
			'Delete a Functions storage file. Delete a file from Functions storage by name. Rate limit: 100 requests/min. Token scope: Write Functions Storage (Functions). Samsara marks this endpoint beta.',
	},
	'functionsStorage.getFile': {
		riskLevel: 'destructive',
		description:
			'Get a Functions storage file. Get a file from Functions storage by name. Returns file metadata and a presigned download URL. Rate limit: 100 requests/min. Token scope: Read Functions Storage (Functions). Samsara marks this endpoint beta. Needs approval: its answer carries a presigned link Samsara documents as temporary (anyone holding it can open or upload the file until it expires).',
	},
	'functionsStorage.listFiles': {
		riskLevel: 'destructive',
		description:
			'List Functions storage files. List files in Functions storage for the organization. Returns file metadata and optionally includes presigned download or upload URLs. Rate limit: 100 requests/min. Token scope: Read Functions Storage (Functions). Samsara marks this endpoint beta. Needs approval: its answer carries a presigned link Samsara documents as temporary (anyone holding it can open or upload the file until it expires).',
	},
	'functionsStorage.updateFile': {
		riskLevel: 'destructive',
		description:
			'Update a Functions storage file. Get a presigned upload URL for overwriting an existing file in Functions storage. Returns an error if the file does not exist. Rate limit: 100 requests/min. Token scope: Write Functions Storage (Functions). Samsara marks this endpoint beta. Needs approval: its answer carries a presigned link Samsara documents as temporary (anyone holding it can open or upload the file until it expires).',
	},
	'gateways.create': {
		riskLevel: 'write',
		description:
			"Activate a new gateway. To activate a device and associate it with your organization, enter its serial number. Each device's serial number can also be found on its label or packaging, or from your order confirmation email. A Not Found error could mean that the serial was not found or it has already been activated Rate limit: 100 requests/min. Token scope: Write Gateways (Setup & Administration).",
	},
	'gateways.delete': {
		riskLevel: 'destructive',
		description:
			'Deactivate a gateway Rate limit: 100 requests/min. Token scope: Write Gateways (Setup & Administration).',
	},
	'gateways.get': {
		riskLevel: 'read',
		description:
			'List all gateways Rate limit: 5 requests/sec. Token scope: Read Gateways (Setup & Administration).',
	},
	'gateways.pair': {
		riskLevel: 'destructive',
		description:
			'Pair gateways to devices. Reassign one or more gateways to different devices in a single call. Mirrors the dashboard\'s "Pair Gateway" flow and accepts up to 50 gateway-device pairs per request. Works for any device type: vehicles, assets, equipment, trailers, industrial machines, and asset tags. By default, devices that the reassigned gateways were previously linked to remain in their current group. Pass `removeOrphanDevices: true` to move those orphaned devices to the unassigned group and clear their tags. The endpoint is currently in Beta and gated behind a feature configuration; contact your Samsara representative to enable access. Rate limit: 100 requests/min. Token scope: Write Gateways (Setup & Administration). Samsara marks this endpoint beta. Needs approval: it pairs a gateway to an asset, and removeOrphanDevices clears devices no longer paired.',
	},
	'groundIntelligence.createWatchpoint': {
		riskLevel: 'write',
		description:
			'Create a watchpoint. Creates a Ground Intelligence watchpoint for the organization. The submitted location may be snapped to a road within 75 meters. Use the location returned in the response as the saved watchpoint location. Rate limit: 100 requests/min. Token scope: Write Watchpoints (Ground Intelligence). Samsara marks this endpoint beta.',
	},
	'groundIntelligence.listIssues': {
		riskLevel: 'read',
		description:
			'List Ground Intelligence issues. Returns a paginated list of Ground Intelligence issues for an organization, ordered by updatedAtTime descending and then id ascending. Rate limit: 5 requests/sec. Token scope: Read Ground Intelligence Issues (Ground Intelligence). Samsara marks this endpoint beta.',
	},
	'groundIntelligence.updateIssue': {
		riskLevel: 'write',
		description:
			'Update a Ground Intelligence issue. Updates the status, type, or dismissal metadata for a Ground Intelligence road-condition issue. Rate limit: 100 requests/min. Token scope: Write Ground Intelligence Issues (Ground Intelligence). Samsara marks this endpoint beta.',
	},
	'groundIntelligence.updateWatchpoint': {
		riskLevel: 'write',
		description:
			'Update a watchpoint. Updates the name, note, or observation type for an existing Ground Intelligence watchpoint. Rate limit: 100 requests/min. Token scope: Write Watchpoints (Ground Intelligence). Samsara marks this endpoint beta.',
	},
	'hoursOfService.listAuthenticationLogs': {
		riskLevel: 'read',
		description:
			'Get HOS signin and signout. Get the HOS (hours of service) signin and signout logs for the specified driver. The response includes 4 fields that are now deprecated. Note: If data is still being uploaded from the Samsara Driver App, it may not be completely reflected in the response from this endpoint. The best practice is to wait a couple of days before querying this endpoint to make sure that all data from the Samsara Driver App has been uploaded. Token scope: Read ELD Hours of Service (US) (Compliance).',
	},
	'hoursOfService.listClocks': {
		riskLevel: 'read',
		description:
			'Get HOS clocks. Get the current HOS status for all drivers. Note that this includes inactive as well as active drivers. The legacy version of this endpoint can be found at samsara.com/api-legacy (https://www.samsara.com/api-legacy#operation/getFleetHosLogsSummary). Token scope: Read ELD Compliance Settings (US) (Compliance).',
	},
	'hoursOfService.listDailyLogs': {
		riskLevel: 'read',
		description:
			"Get all driver HOS daily logs. Get summarized daily Hours of Service charts for the specified drivers. The time range for a log is defined by the `driver`'s `eldDayStartHour`. This value is configurable per driver. The `startDate` and `endDate` parameters indicate the date range you'd like to retrieve daily logs for. A daily log will be returned if its `startTime` is on any of the days within in this date range (inclusive of `startDate` and `endDate`). Note: If data is still being uploaded from the Samsara Driver App, it may not be completely reflected in the response from this endpoint. The best practice is to wait a couple of days before querying this endpoint to make sure that all data from the Samsara Driver App has been uploaded.",
	},
	'hoursOfService.listEldEvents': {
		riskLevel: 'read',
		description:
			'Get driver HOS ELD events. Get all HOS ELD events in a time range, grouped by driver. Attributes will be populated depending on which ELD Event Type is being returned. Rate limit: 5 requests/sec. Token scope: Read ELD Compliance Settings (US) (Compliance). Samsara marks this endpoint beta.',
	},
	'hoursOfService.listLogs': {
		riskLevel: 'read',
		description:
			'Get HOS logs. Returns HOS logs between a given `startTime` and `endTime`. The logs can be further filtered using tags or by providing a list of driver IDs (including external IDs). The legacy version of this endpoint can be found at samsara.com/api-legacy (https://www.samsara.com/api-legacy#operation/getFleetHosLogs). Note: If data is still being uploaded from the Samsara Driver App, it may not be completely reflected in the response from this endpoint. The best practice is to wait a couple of days before querying this endpoint to make sure that all data from the Samsara Driver App has been uploaded. Rate limit: 5 requests/sec. Token scope: Read ELD Compliance Settings (US) (Compliance).',
	},
	'hoursOfService.listViolations': {
		riskLevel: 'read',
		description:
			"Get all driver HOS violations. Get active Hours of Service violations for the specified drivers. The day object time range for a violation is defined by the `driver`'s `eldDayStartHour`. This value is configurable per driver. The `startTime` and `endTime` parameters indicate the datetime range you'd like to retrieve violations for.",
	},
	'hoursOfService.setCurrentDutyStatus': {
		riskLevel: 'destructive',
		description:
			"Set a duty status for a specific driver. Set an individual driver’s current duty status to 'On Duty' or 'Off Duty'. To ensure compliance with the ELD Mandate, only authenticated drivers can make direct duty status changes on their own logbook. Any system external to the Samsara Driver App using this endpoint to trigger duty status changes must ensure that such changes are only triggered directly by the driver in question and that the driver has been properly authenticated. This endpoint should not be used to algorithmically trigger duty status changes nor should it be used by personnel besides the driver to trigger duty status changes on the driver’s behalf. Carriers and their drivers are ultimately responsible for maintaining accurate logs and should confirm that their use of the endpoint is compliant with the ELD Mandate. Token scope: Write ELD Hours of Service (US) (Compliance). Needs approval: it writes the driver's duty status, a legal ELD record.",
	},
	'hoursOfService.updateShippingDocs': {
		riskLevel: 'write',
		description:
			'Update the shippingDocs field of an existing assignment. Rate limit: 5 requests/sec. Token scope: Write ELD Hours of Service (US) (Compliance).',
	},
	'hub.createRouteTemplate': {
		riskLevel: 'write',
		description:
			'Create a route template for a specific hub. Create a new route template for a hub. Rate limit: 5 requests/sec. Token scope: Write Routes (Driver Workflow). Samsara marks this endpoint beta.',
	},
	'hub.deletePlanOrders': {
		riskLevel: 'destructive',
		description:
			'Delete orders from a plan. Delete one or more orders from a plan. Pass either `orderIds` (a comma-separated list) or `deleteAll=true`; exactly one is required. Orders are automatically unassigned from their routes before deletion. Beta: This endpoint is in beta and is likely to change before being broadly available. Reach out to your Samsara Representative to have RoutePlanning APIs enabled for your organization. Rate limit: 5 requests/sec. Token scope: Write Routes (Driver Workflow). Samsara marks this endpoint beta.',
	},
	'hub.deleteRouteTemplate': {
		riskLevel: 'destructive',
		description:
			'Delete a route template by its unique identifier. Rate limit: 5 requests/sec. Token scope: Write Routes (Driver Workflow). Samsara marks this endpoint beta.',
	},
	'hub.listPlanOrders': {
		riskLevel: 'read',
		description:
			'List orders for a specific plan. Retrieve all orders for a specific plan, including both assigned and unassigned orders. Beta: This endpoint is in beta and is likely to change before being broadly available. Reach out to your Samsara Representative to have RoutePlanning APIs enabled for your organization. Rate limit: 10 requests/sec. Token scope: Read Routes (Driver Workflow). Samsara marks this endpoint beta.',
	},
	'hub.listRouteTemplates': {
		riskLevel: 'read',
		description:
			'List route templates for a specific hub. Retrieve route templates for a specific hub. Optionally filter by route template ID or name. Rate limit: 10 requests/sec. Token scope: Read Routes (Driver Workflow). Samsara marks this endpoint beta.',
	},
	'hub.updateRouteTemplate': {
		riskLevel: 'write',
		description:
			'Update a route template. Update an existing route template by its unique identifier. Only the fields provided in the request body are changed. Rate limit: 5 requests/sec. Token scope: Write Routes (Driver Workflow). Samsara marks this endpoint beta.',
	},
	'hubs.createLocations': {
		riskLevel: 'write',
		description:
			'Create locations in bulk. Note: This endpoint is deprecated. Use POST /places (https://developers.samsara.com/reference/postplace) instead. Access closes for new customers on November 1, 2026, and the endpoint will be removed on November 1, 2027. It will continue to function as documented until then. See the migration guide (https://developers.samsara.com/docs/migrating-from-the-hub-locations-api-to-the-places-api). Create new locations. Rate limit: 100 requests/min. Token scope: Write Routes (Driver Workflow).',
	},
	'hubs.list': {
		riskLevel: 'read',
		description:
			'List all hubs for the organization. Retrieve all hubs (planners) in the organization. This endpoint supports pagination and filtering based on hub IDs and update times. Rate limit: 10 requests/sec. Token scope: Read Routes (Driver Workflow).',
	},
	'hubs.listCapacities': {
		riskLevel: 'read',
		description:
			'List capacities for a specific hub. Retrieve capacity types for a specific hub. Rate limit: 10 requests/sec. Token scope: Read Routes (Driver Workflow).',
	},
	'hubs.listCustomProperties': {
		riskLevel: 'read',
		description:
			'List custom properties for a specific hub. Retrieve custom properties for a specific hub. Rate limit: 10 requests/sec. Token scope: Read Routes (Driver Workflow).',
	},
	'hubs.listLocations': {
		riskLevel: 'read',
		description:
			'List locations for a specific hub. Note: This endpoint is deprecated. Use GET /places (https://developers.samsara.com/reference/getplaces) instead. Access closes for new customers on November 1, 2026, and the endpoint will be removed on November 1, 2027. It will continue to function as documented until then. See the migration guide (https://developers.samsara.com/docs/migrating-from-the-hub-locations-api-to-the-places-api). Retrieve locations for a specific hub. Rate limit: 10 requests/sec. Token scope: Read Routes (Driver Workflow).',
	},
	'hubs.listSkills': {
		riskLevel: 'read',
		description:
			'List skills for a specific hub. Retrieve skills for a specific hub. Rate limit: 10 requests/sec. Token scope: Read Routes (Driver Workflow).',
	},
	'hubs.updateLocation': {
		riskLevel: 'write',
		description:
			'Update a location. Note: This endpoint is deprecated. Use PATCH /places (https://developers.samsara.com/reference/patchplace) instead. Access closes for new customers on November 1, 2026, and the endpoint will be removed on November 1, 2027. It will continue to function as documented until then. See the migration guide (https://developers.samsara.com/docs/migrating-from-the-hub-locations-api-to-the-places-api). Update existing location by ID. Rate limit: 100 requests/min. Token scope: Write Routes (Driver Workflow).',
	},
	'idling.listEvents': {
		riskLevel: 'read',
		description:
			'Get idling events for the requested time duration. Note: The data from this endpoint comes from the new Advanced Idling Report, which provides additional data fields for each idling event such as air temperature, geofence, PTO state and minimum idle time. This endpoint includes data from January 1, 2024. If you require additional historical data, you can access it via the vehicle idling reports API (https://developers.samsara.com/reference/getvehicleidlingreports). Rate limit: 5 requests/sec. Token scope: Read Idling (Fuel & Energy).',
	},
	'ifta.createDetailJob': {
		riskLevel: 'write',
		description:
			'Create a job to generate csv files of IFTA mileage segments. Rate limit: 100 requests/min. Token scope: Write IFTA (US) (Compliance).',
	},
	'ifta.getDetailJob': {
		riskLevel: 'read',
		description:
			'Get information about an existing IFTA detail job. Rate limit: 5 requests/sec. Token scope: Read IFTA (US) (Compliance).',
	},
	'ifta.listJurisdictionReports': {
		riskLevel: 'read',
		description:
			"Get IFTA jurisdiction reports. Get all jurisdiction IFTA reports for the requested time duration. Data is returned in your organization's defined timezone. Note: The most recent 72 hours of data may still be processing and is subject to change and latency, so it is not recommended to request data for the most recent 72 hours. Rate limit: 5 requests/sec. Token scope: Read IFTA (US) (Compliance).",
	},
	'ifta.listVehicleReports': {
		riskLevel: 'read',
		description:
			"Get IFTA vehicle reports. Get all vehicle IFTA reports for the requested time duration. Data is returned in your organization's defined timezone. Note: The most recent 72 hours of data may still be processing and is subject to change and latency, so it is not recommended to request data for the most recent 72 hours. Rate limit: 25 requests/sec. Token scope: Read IFTA (US) (Compliance).",
	},
	'industrial.createAsset': {
		riskLevel: 'destructive',
		description:
			'Create an asset with optional configuration parameters. Token scope: Write Equipment (Equipment). Needs approval: it changes who can see or do what (tagIds).',
	},
	'industrial.createJob': {
		riskLevel: 'write',
		description:
			'Create a job. Creates a new job and returns it. Token scope: Write Jobs (Equipment). Samsara marks this endpoint beta.',
	},
	'industrial.deleteAsset': {
		riskLevel: 'destructive',
		description:
			'Delete an existing asset. Delete asset. Token scope: Write Equipment (Equipment).',
	},
	'industrial.deleteJob': {
		riskLevel: 'destructive',
		description:
			'Deletes an existing job. Token scope: Write Jobs (Equipment). Samsara marks this endpoint beta.',
	},
	'industrial.getDataInputDataFeed': {
		riskLevel: 'read',
		description:
			'Follow a real-time feed of data points for data inputs. Follow a continuous feed of all data input data points. Your first call to this endpoint will provide you with the most recent data points for each data input and a `pagination` object that contains an `endCursor`. You can provide the `endCursor` to the `after` parameter of this endpoint to get data point updates since that `endCursor`. If `hasNextPage` is `false`, no updates are readily available yet. We suggest waiting a minimum of 5 seconds before requesting updates. Token scope: Read Equipment Statistics (Equipment).',
	},
	'industrial.getDataInputDataHistory': {
		riskLevel: 'read',
		description:
			'List historical data points for data inputs. Returns all known data points during the given time range for all data inputs. This can be filtered by optional tags, specific data input IDs or asset IDs. Token scope: Read Equipment Statistics (Equipment).',
	},
	'industrial.getDataInputDataSnapshot': {
		riskLevel: 'read',
		description:
			'List most recent data points for data inputs. Returns last known data points for all data inputs. This can be filtered by optional tags, specific data input IDs or asset IDs. Token scope: Read Equipment Statistics (Equipment).',
	},
	'industrial.getVisionLatestRunCamera': {
		riskLevel: 'read',
		description:
			'Fetch the latest run for a camera or program by default. If startedAtMs is supplied, fetch the specific run that corresponds to that start time. Token scope: Read Industrial (Industrial).',
	},
	'industrial.getVisionProgramsByCamera': {
		riskLevel: 'read',
		description:
			'Fetch industrial camera programs. Fetch configured programs on the camera. Token scope: Read Industrial (Industrial).',
	},
	'industrial.getVisionRunsByCamera': {
		riskLevel: 'read',
		description:
			'Fetch runs by camera. Token scope: Read Industrial (Industrial).',
	},
	'industrial.getVisionRunsByCameraAndProgram': {
		riskLevel: 'read',
		description:
			'Fetch runs by camera and program. Token scope: Read Industrial (Industrial).',
	},
	'industrial.listAssets': {
		riskLevel: 'read',
		description:
			'List all assets in the organization. Token scope: Read Equipment (Equipment).',
	},
	'industrial.listCameras': {
		riskLevel: 'read',
		description:
			'Fetch industrial cameras. Fetch all cameras. Token scope: Read Industrial (Industrial).',
	},
	'industrial.listDataInputs': {
		riskLevel: 'read',
		description:
			'List all data inputs. Returns all data inputs, optionally filtered by tags or asset ids. Token scope: Read Equipment Statistics (Equipment).',
	},
	'industrial.listJobs': {
		riskLevel: 'read',
		description:
			'Fetches all jobs. Fetches jobs based on id/uuid or provided filters. Token scope: Read Jobs (Equipment). Samsara marks this endpoint beta.',
	},
	'industrial.listVisionRuns': {
		riskLevel: 'read',
		description: 'Fetch runs. Token scope: Read Industrial (Industrial).',
	},
	'industrial.updateAsset': {
		riskLevel: 'destructive',
		description:
			'Update an asset. Update an existing asset. Only the provided fields will be updated. Token scope: Write Equipment (Equipment). Needs approval: it changes who can see or do what (tagIds).',
	},
	'industrial.updateAssetDataOutputs': {
		riskLevel: 'write',
		description:
			'Writes to data outputs on an asset. Writes values to multiple data outputs on an asset simultaneously. Only the provided data outputs will be updated. Rate limit: 100 requests/min. Token scope: Write Equipment Statistics (Equipment).',
	},
	'industrial.updateJob': {
		riskLevel: 'write',
		description:
			'Patches a job. Patches an existing job and returns it. Token scope: Write Jobs (Equipment). Samsara marks this endpoint beta.',
	},
	'installer.createFleetPhotoUpload': {
		riskLevel: 'destructive',
		description:
			'Create a fleet installer photo upload. Creates a fleet installer photo upload session and returns a presigned S3 PUT URL. Upload the file bytes directly to the presigned URL using the headers in uploadContext, then call POST /fleet/installer/photo-uploads/complete to finalize. Rate limit: 100 requests/min. Token scope: Write Devices (Devices). Samsara marks this endpoint beta. Needs approval: its answer carries a presigned link Samsara documents as temporary (anyone holding it can open or upload the file until it expires).',
	},
	'installer.createFleetPhotoUploadComplete': {
		riskLevel: 'write',
		description:
			'Complete a fleet installer photo upload. Marks a fleet installer photo upload session as complete after the file bytes have been uploaded to S3. Triggers async processing of the photo. Poll GET /fleet/installer/photo-uploads to observe the final state. Rate limit: 100 requests/min. Token scope: Write Devices (Devices). Samsara marks this endpoint beta.',
	},
	'installer.listFleetPhotoUploads': {
		riskLevel: 'read',
		description:
			"List fleet installer photo uploads. Returns fleet installer photo upload sessions for the caller's org. Results are ordered by updatedAtTime ascending and paginated (up to 25 per page). Supports filtering by session IDs, startTime, and endTime. Omitting startTime returns all sessions for the org. endTime requires startTime. Rate limit: 100 requests/min. Token scope: Read Devices (Devices). Samsara marks this endpoint beta.",
	},
	'issues.create': {
		riskLevel: 'write',
		description:
			'Create a single issue. Creates a new issue associated with an asset, with optional media attachments uploaded inline as base64. Rate limit: 100 requests/min. Token scope: Write Issues (Forms).',
	},
	'issues.get': {
		riskLevel: 'read',
		description:
			'Get a list of specified issues. Returns all issues data for the specified IDs. Rate limit: 5 requests/sec. Token scope: Read Issues (Forms).',
	},
	'issues.getStream': {
		riskLevel: 'read',
		description:
			'Get a stream of filtered issues. Returns all issues data that has been created or modified for your organization based on the time parameters passed in. Results are paginated and are sorted by last modified date. If you include an endTime, the endpoint will return data up until that point (exclusive). If you don’t include an endTime, you can continue to poll the API real-time with the pagination cursor that gets returned on every call. Rate limit: 5 requests/sec. Token scope: Read Issues (Forms).',
	},
	'issues.update': {
		riskLevel: 'write',
		description:
			'Update a single issue. Updates an instance of an issue. Rate limit: 100 requests/min. Token scope: Write Issues (Forms).',
	},
	'liveSharingLinks.create': {
		riskLevel: 'destructive',
		description:
			'Create Live Sharing Link. Rate limit: 100 requests/min. Token scope: Write Live Sharing Links (Driver Workflow). Needs approval: it changes who can see or do what (tagIds).',
	},
	'liveSharingLinks.delete': {
		riskLevel: 'destructive',
		description:
			'Delete non-expired Live Sharing Link. Delete Live Sharing Link. Rate limit: 100 requests/min. Token scope: Write Live Sharing Links (Driver Workflow).',
	},
	'liveSharingLinks.get': {
		riskLevel: 'read',
		description:
			'Get Live Sharing Links. Returns all non-expired Live Sharing Links. Rate limit: 5 requests/sec. Token scope: Read Live Sharing Links (Driver Workflow).',
	},
	'liveSharingLinks.update': {
		riskLevel: 'destructive',
		description:
			'Update non-expired Live Sharing Link. Update Live Sharing Link. Rate limit: 100 requests/min. Token scope: Write Live Sharing Links (Driver Workflow). Needs approval: its action (sharing) messages people, changes access, controls a vehicle, moves money or removes data.',
	},
	'locationAndSpeed.get': {
		riskLevel: 'read',
		description:
			'List asset location and speed data in an organization. This endpoint will return asset locations and speed data that has been collected for your organization based on the time parameters passed in. Results are paginated. If you include an endTime, the endpoint will return data up until that point. If you don’t include an endTime, you can continue to poll the API real-time with the pagination cursor that gets returned on every call. The endpoint will only return data up until the endTime that has been processed by the server at the time of the original request. You will need to request the same [startTime, endTime) range again to receive data for assets processed after the original request time. This endpoint sorts the time-series data by device. Rate limit: 10 requests/sec. Token scope: Read Vehicles (Vehicles).',
	},
	'machines.get': {
		riskLevel: 'write',
		description:
			'Get machines. Get machine objects. This method returns a list of the machine objects in the Samsara Cloud and information about them. Token scope: Write Industrial (Industrial).',
	},
	'machines.getHistory': {
		riskLevel: 'write',
		description:
			'Get machine history. Get historical data for machine objects. This method returns a set of historical data for all machines. Token scope: Write Industrial (Industrial).',
	},
	'maintenance.createCampaignItemsBatch': {
		riskLevel: 'write',
		description:
			'Adds items to a campaign. Adds assets to a campaign by VIN or asset ID, for campaigns whose membership is managed outside Samsara. Up to 5000 entries per request; the rate limit applies to this endpoint, not to the individual entries. Each entry is processed independently and the response reports a result per entry, in request order: `created`, `alreadyPresent`, `unresolvedVin`, `unresolvedAssetId`, `invalid` or `overCap`. A campaign holds at most 100000 items. Items are created in `pending` with `sourceBasis` `api`. An asset joins a campaign at most once, so requests are idempotent: an asset that already has an item, including a dismissed one, is reported as `alreadyPresent` and never re-added. Ingesting items never creates work orders or places holds. Not accepted for `complete` or `cancelled` campaigns. Rate limit: 100 requests/min. Token scope: Write Campaigns (Work Orders). Samsara marks this endpoint beta.',
	},
	'maintenance.createCampaigns': {
		riskLevel: 'write',
		description:
			"Creates a campaign. The campaign is created in your organization's Draft status with `createdSource` set to `api`. Creating a campaign never creates work orders or places items on hold. Rate limit: 100 requests/min. Token scope: Write Campaigns (Work Orders). Samsara marks this endpoint beta.",
	},
	'maintenance.createDvir': {
		riskLevel: 'write',
		description:
			'Create a mechanic DVIR. Creates a new mechanic DVIR in the organization. Token scope: Write DVIRs (Maintenance).',
	},
	'maintenance.createEstimate': {
		riskLevel: 'destructive',
		description:
			'Create a maintenance estimate. Create a priced vendor quote or expected-cost recommendation for a work order. Rate limit: 100 requests/min. Token scope: Write Work Orders (Work Orders). Samsara marks this endpoint beta. Needs approval: it can message or notify people (message).',
	},
	'maintenance.createEstimateAttachment': {
		riskLevel: 'destructive',
		description:
			'Attach a file to an estimate. Attach a PDF, JPEG or PNG to an editable estimate and its work order. Supply exactly one of file (up to 7.5 MB decoded) or upload (up to 40 MB). For upload, PUT the declared file with matching Content-Type, Content-MD5 and Content-Length before uploadPut expires, then read the estimate for availability. Up to 50 work-order attachments are supported. Rate limit: 100 requests/min. Token scope: Write Work Orders (Work Orders). Samsara marks this endpoint beta. Needs approval: its answer carries a presigned link Samsara documents as temporary (anyone holding it can open or upload the file until it expires).',
	},
	'maintenance.createEstimatesBatch': {
		riskLevel: 'destructive',
		description:
			'Create a batch of maintenance estimates. Create 1–10 unapproved priced recommendations or vendor quotes in one request, limited to 3000000 raw JSON bytes. The batch is non-atomic: each create is independently authorized and validated, and successful writes remain committed when another item fails. Structural request errors return 400 before execution; exceeding the count or byte bound returns 413. Item business errors are returned in input order alongside successes, under HTTP 200. The rate limit applies to batch requests, not individual estimates. Approval, denial, award and attachments use their existing separate operations. Retry failed items only; reconcile ambiguous outcomes by stable external IDs through GET before retrying, because ordinary quote creation is not automatically replayed. Rate limit: 100 requests/min. Token scope: Write Work Orders (Work Orders). Samsara marks this endpoint beta. Needs approval: it can message or notify people (message).',
	},
	'maintenance.createGeneralLedgerCode': {
		riskLevel: 'write',
		description:
			"Create a general ledger code. Creates a general ledger (GL) code in your organization's cost coding catalog. If the code already exists, the request replaces the description and the active state of the existing code with the values in the request. Use PATCH to change only some fields of an existing code. Rate limit: 100 requests/min. Token scope: Write Work Orders (Work Orders). Samsara marks this endpoint beta.",
	},
	'maintenance.createPart': {
		riskLevel: 'write',
		description:
			'Create a part. Creates a part for the organization. Rate limit: 100 requests/min. Token scope: Write Parts (Work Orders).',
	},
	'maintenance.createPartCategory': {
		riskLevel: 'write',
		description:
			'Create a part category. Creates a top-level part category, or a subcategory when parentCategoryId is set. Names must be unique within the parent scope (case-insensitive). Rate limit: 100 requests/min. Token scope: Write Parts (Work Orders). Samsara marks this endpoint beta.',
	},
	'maintenance.createPartInventoryLocation': {
		riskLevel: 'write',
		description:
			'Create a part inventory location. Creates per-part, per-location inventory metadata for the organization. Upserts by part and place — a second create at the same pair updates the existing record instead of duplicating it. Rate limit: 100 requests/min. Token scope: Write Parts (Work Orders).',
	},
	'maintenance.createPartPhoto': {
		riskLevel: 'write',
		description:
			"Add a photo to a part. Adds a photo to an existing part. Accepts base64 encoded JPEG or PNG images up to 7.5MB decoded. The photo is returned with processingStatus 'processing' until it is ready; GET /maintenance/parts/photos returns its url once processingStatus is 'finished'. Rate limit: 100 requests/min. Token scope: Write Parts (Work Orders). Samsara marks this endpoint beta.",
	},
	'maintenance.createPurchaseOrder': {
		riskLevel: 'destructive',
		description:
			'Create a purchase order. Creates a purchase order for the organization. Rate limit: 5 requests/sec. Token scope: Write Purchase Orders (Work Orders). Needs approval: its answer carries a presigned link Samsara documents as temporary (anyone holding it can open or upload the file until it expires).',
	},
	'maintenance.createShops': {
		riskLevel: 'destructive',
		description:
			'Create a shop. Creates a shop with existing tags, places, and inventory locations. Names are unique ignoring case. Rate limit: 100 requests/min. Token scope: Write Shops (Work Orders). Samsara marks this endpoint beta. Needs approval: it changes who can see or do what (tagIds).',
	},
	'maintenance.createStockMovement': {
		riskLevel: 'write',
		description:
			"Create a stock movement. Records a receive, transfer, scrap, or adjust stock movement against a part's inventory and returns the resulting inventory location(s). Not idempotent — retrying a request that already succeeded records the movement again. Rate limit: 100 requests/min. Token scope: Write Parts (Work Orders).",
	},
	'maintenance.createTechnicianShift': {
		riskLevel: 'write',
		description:
			'Create a technician shift. Create an open or completed shift. Equivalent retries using registered external IDs return the existing shift; conflicting content or aliases return 409. Rate limit: 100 requests/min. Token scope: Write Technician Shifts (Work Orders).',
	},
	'maintenance.createVendor': {
		riskLevel: 'destructive',
		description:
			'Create a vendor. Manage parent vendor identity and defaults inherited by vendor locations. Rate limit: 100 requests/min. Token scope: Write Work Orders (Work Orders). Needs approval: it changes who can see or do what (email).',
	},
	'maintenance.createVendorLocation': {
		riskLevel: 'destructive',
		description:
			"Create a vendor location. Creates a maintenance vendor location linked to a live Place in this organization. First create or reuse an Address through the public Addresses API and set addressId to its returned data.id (the Place ID). The Place owns the location's name, address, and notes. Use addressId as {id} in GET /addresses/{id} to retrieve data.name, data.formattedAddress, and data.notes, and PATCH /addresses/{id} to update name, formattedAddress, and notes. These calls require Read Addresses and Write Addresses permissions, respectively. Mutation responses expose the same Address/Place ID as placeId.id; location lists return it as addressId. This endpoint does not create Places. Legacy vendor-stored notes are separate and are not exposed or copied to the Place. parentVendorId is optional. Rate limit: 100 requests/min. Token scope: Write Work Orders (Work Orders). Needs approval: it can message or notify people (emailAddresses, phoneNumbers).",
	},
	'maintenance.createWarranty': {
		riskLevel: 'write',
		description:
			'Create a warranty. Creates a warranty for the organization. Rate limit: 5 requests/sec. Token scope: Write Warranties (Work Orders).',
	},
	'maintenance.createWarrantyClaim': {
		riskLevel: 'write',
		description:
			'Create a warranty claim. Creates a warranty claim for the organization. Rate limit: 5 requests/sec. Token scope: Write Warranties (Work Orders).',
	},
	'maintenance.createWorkOrderAttachment': {
		riskLevel: 'destructive',
		description:
			'Attach a file to a work order. Attaches a PDF, JPEG or PNG file to an existing work order. Supply exactly one of file (base64, at most 7,864,320 decoded bytes) or upload (up to 40,000,000 bytes). For upload, PUT the declared file with matching Content-Type, Content-MD5 and Content-Length before uploadPut expires. Read GET /maintenance/work-orders for availability and the download URL after successful upload. Presigned uploads require the estimate REST rollout to be enabled. Rate limit: 100 requests/min. Token scope: Write Work Orders (Work Orders). Samsara marks this endpoint beta. Needs approval: its answer carries a presigned link Samsara documents as temporary (anyone holding it can open or upload the file until it expires).',
	},
	'maintenance.deleteEstimateAttachment': {
		riskLevel: 'destructive',
		description:
			'Remove an estimate attachment. Remove evidence from an editable estimate. Returns no content. Read the estimate for its updated version. Rate limit: 100 requests/min. Token scope: Write Work Orders (Work Orders). Samsara marks this endpoint beta.',
	},
	'maintenance.deletePart': {
		riskLevel: 'destructive',
		description:
			'Delete a part. Deletes a part for the organization. Rate limit: 100 requests/min. Token scope: Write Parts (Work Orders).',
	},
	'maintenance.deletePartPhoto': {
		riskLevel: 'destructive',
		description:
			'Delete a part photo. Deletes a photo of a part. Rate limit: 100 requests/min. Token scope: Write Parts (Work Orders). Samsara marks this endpoint beta.',
	},
	'maintenance.deletePurchaseOrder': {
		riskLevel: 'destructive',
		description:
			'Delete a purchase order. Deletes a purchase order for the organization. Rate limit: 5 requests/sec. Token scope: Write Purchase Orders (Work Orders).',
	},
	'maintenance.deleteShops': {
		riskLevel: 'destructive',
		description:
			'Delete a shop. Soft deletes a shop and removes its links. Repeating a delete for the same shop succeeds. Rate limit: 100 requests/min. Token scope: Write Shops (Work Orders). Samsara marks this endpoint beta.',
	},
	'maintenance.deleteVendor': {
		riskLevel: 'destructive',
		description:
			'Delete a vendor. Soft-deletes a parent vendor after all vendor locations have been detached, moved, or deleted. Rate limit: 100 requests/min. Token scope: Write Work Orders (Work Orders).',
	},
	'maintenance.deleteVendorLocation': {
		riskLevel: 'destructive',
		description:
			'Delete a vendor location. Soft-deletes a vendor location without deleting its linked Place or work orders. Rate limit: 100 requests/min. Token scope: Write Work Orders (Work Orders).',
	},
	'maintenance.deleteWarranty': {
		riskLevel: 'destructive',
		description:
			'Delete a warranty. Deletes a warranty for the organization. Asset associations are removed server-side. Rate limit: 5 requests/sec. Token scope: Write Warranties (Work Orders).',
	},
	'maintenance.deleteWarrantyClaim': {
		riskLevel: 'destructive',
		description:
			'Delete a warranty claim. Deletes a warranty claim for the organization. Component links are removed server-side. Rate limit: 5 requests/sec. Token scope: Write Warranties (Work Orders).',
	},
	'maintenance.deleteWorkOrderAttachment': {
		riskLevel: 'destructive',
		description:
			'Remove a work order attachment. Remove a work-order attachment by its attachment ID. Returns no content. Evidence referenced by a pending, approved, denied, awarded or superseded estimate, or retained as a reviewed estimate source, cannot be removed. Requires estimate REST access to be enabled. Rate limit: 100 requests/min. Token scope: Write Work Orders (Work Orders). Samsara marks this endpoint beta.',
	},
	'maintenance.getDefect': {
		riskLevel: 'read',
		description:
			'Get a single DVIR defect by ID. Rate limit: 10 requests/sec. Token scope: Read Defects (Maintenance).',
	},
	'maintenance.getDvir': {
		riskLevel: 'read',
		description:
			'Get a single DVIR by ID. Rate limit: 10 requests/sec. Token scope: Read DVIRs (Maintenance).',
	},
	'maintenance.getFleetList': {
		riskLevel: 'read',
		description:
			'Get vehicles with engine faults or check lights. Get list of the vehicles with any engine faults or check light data. Token scope: Read DVIRs (Maintenance).',
	},
	'maintenance.listAssetStatusChangeEvents': {
		riskLevel: 'read',
		description:
			'List asset status changes. Returns the status history of one asset, newest first. Exactly one asset ID must be given in assetIds. Rate limit: 5 requests/sec. Token scope: Read Assets (Assets). Samsara marks this endpoint beta.',
	},
	'maintenance.listAssetStatuses': {
		riskLevel: 'read',
		description:
			"List asset statuses. Returns the current maintenance status of the organization's assets, optionally narrowed to specific assets. Rate limit: 5 requests/sec. Token scope: Read Assets (Assets). Samsara marks this endpoint beta.",
	},
	'maintenance.listCampaignItems': {
		riskLevel: 'read',
		description:
			"Gets campaign items. Gets the items of a campaign, with each item's stored state, effective state, linked work order, VIN and source. Rate limit: 5 requests/sec. Token scope: Read Campaigns (Work Orders). Samsara marks this endpoint beta.",
	},
	'maintenance.listCampaignRollups': {
		riskLevel: 'read',
		description:
			'Gets campaign rollups. Gets item counts for a campaign grouped by item state, plus the number of items aging in a non-terminal state. Rate limit: 5 requests/sec. Token scope: Read Campaigns (Work Orders). Samsara marks this endpoint beta.',
	},
	'maintenance.listCampaigns': {
		riskLevel: 'read',
		description:
			'Gets campaigns. Optionally filter to specific campaign ids; returns 404 Not Found when none of the requested ids resolve to a campaign. Rate limit: 5 requests/sec. Token scope: Read Campaigns (Work Orders). Samsara marks this endpoint beta.',
	},
	'maintenance.listDefectTypes': {
		riskLevel: 'read',
		description:
			'Get DVIR defect types. Rate limit: 5 requests/sec. Token scope: Read Defect Types (Maintenance).',
	},
	'maintenance.listDvirs': {
		riskLevel: 'read',
		description:
			'Stream DVIRs. Returns a history/feed of changed DVIRs by updatedAtTime between startTime and endTime parameters. In case of missing `endTime` parameter it will return a never ending stream of data. Rate limit: 5 requests/sec. Token scope: Read DVIRs (Maintenance).',
	},
	'maintenance.listEstimates': {
		riskLevel: 'read',
		description:
			'List maintenance estimates. Read estimates by IDs or work orders, including historical decisions. One primary selector is required. Up to 100 estimate IDs, 10 WO IDs and 10 vendor IDs bound query and authorization work. Filters use OR within each set and AND across sets. Rate limit: 5 requests/sec. Token scope: Read Work Orders (Work Orders). Samsara marks this endpoint beta.',
	},
	'maintenance.listGeneralLedgerCodes': {
		riskLevel: 'read',
		description:
			"List general ledger codes. Returns a paginated list of the general ledger (GL) codes in your organization's cost coding catalog. By default only active codes are returned. Set `includeRetired` to also return retired codes. Rate limit: 5 requests/sec. Token scope: Read Work Orders (Work Orders). Samsara marks this endpoint beta.",
	},
	'maintenance.listPartCategories': {
		riskLevel: 'read',
		description:
			'List part categories. Returns top-level part categories and their subcategories. The full category tree is returned in one page. Rate limit: 5 requests/sec. Token scope: Read Parts (Work Orders). Samsara marks this endpoint beta.',
	},
	'maintenance.listPartInventory': {
		riskLevel: 'read',
		description:
			'List part inventory. Returns a paginated list of per-part, per-location inventory levels for the organization. Rate limit: 5 requests/sec. Token scope: Read Parts (Work Orders).',
	},
	'maintenance.listPartPhotos': {
		riskLevel: 'read',
		description:
			'List the photos of a part. Returns the profile photo and other photos of a part. Rate limit: 5 requests/sec. Token scope: Read Parts (Work Orders). Samsara marks this endpoint beta.',
	},
	'maintenance.listPartTransactions': {
		riskLevel: 'read',
		description:
			'List part transactions. Returns a paginated, time-windowed feed of inventory transactions (an append-only parts audit log) for the organization, ordered by the time each transaction occurred. Rate limit: 5 requests/sec. Token scope: Read Parts (Work Orders).',
	},
	'maintenance.listParts': {
		riskLevel: 'read',
		description:
			'List parts. Returns a paginated list of parts for the organization. Rate limit: 5 requests/sec. Token scope: Read Parts (Work Orders).',
	},
	'maintenance.listPartsRequests': {
		riskLevel: 'read',
		description:
			'Gets parts requests. Gets parts request lines with their requested, reserved, ordered and received quantities. Optionally filter by parts request IDs, work orders and maintenance sites; returns 404 Not Found when none of the requested parts request IDs resolve. Rate limit: 5 requests/sec. Token scope: Read Purchase Orders (Work Orders). Samsara marks this endpoint beta.',
	},
	'maintenance.listPurchaseOrders': {
		riskLevel: 'destructive',
		description:
			'List purchase orders. Returns a paginated list of purchase orders ordered by last update time. Rate limit: 5 requests/sec. Token scope: Read Purchase Orders (Work Orders). Needs approval: its answer carries a presigned link Samsara documents as temporary (anyone holding it can open or upload the file until it expires).',
	},
	'maintenance.listRecallMatchedAssets': {
		riskLevel: 'read',
		description:
			'Gets assets matched to a recall by make, model, and year. Returns up to 100 assets per page. Keep `recallId`, `order`, and `includeEnded` unchanged when paging. Returns 404 when the recall is unknown to the organization. Returns 503 when a capped legacy match list is incomplete. Make/model/year ordering requires match-store reads. Rate limit: 5 requests/sec. Token scope: Read Campaigns (Work Orders). Samsara marks this endpoint beta.',
	},
	'maintenance.listRecalls': {
		riskLevel: 'read',
		description:
			"Gets possible recalls. Gets recalls that may affect your organization's assets, newest report first. Includes recalls reported since 12 months before recalls were enabled. Matching uses make, model, and year; confirm affected VINs with the recall source. Keep filters unchanged when paging. Narrow the report date range if a request exceeds query limits (400). Returns 503 until recall matching is available. Rate limit: 5 requests/sec. Token scope: Read Campaigns (Work Orders). Samsara marks this endpoint beta.",
	},
	'maintenance.listShops': {
		riskLevel: 'read',
		description:
			'List active shops. Returns active shops in the organization. Use a shop id from this list as the shop id accepted by the work order API. The page size is 100. Shops are ordered by name, ignoring case. shopIds returns those active shops in request order and fails the request when any id is missing. The endpoint is in beta and requires the Shops read scope. It is available only when shop-concept-enabled is on for the organization. Rate limit: 5 requests/sec. Token scope: Read Shops (Work Orders). Samsara marks this endpoint beta.',
	},
	'maintenance.listTechnicianShifts': {
		riskLevel: 'read',
		description:
			'List technician shifts. List shifts ordered by updated time and UUID. ID filters allow up to 100 values each, with OR within and AND across filters. Lists are eventually consistent; reconcile overlapping time windows and deduplicate by ID and version. Rate limit: 5 requests/sec. Token scope: Read Technician Shifts (Work Orders).',
	},
	'maintenance.listTimeEntries': {
		riskLevel: 'read',
		description:
			'List time entries. Returns a paginated feed of technician time entries updated in the requested time window, including deletion tombstones. Rate limit: 5 requests/sec. Token scope: Read Time Entries (Work Orders).',
	},
	'maintenance.listVendorCategories': {
		riskLevel: 'read',
		description:
			'List all vendor categories. Returns the list of vendor categories available for maintenance vendors. Rate limit: 5 requests/sec. Token scope: Read Work Orders (Work Orders).',
	},
	'maintenance.listVendorLocations': {
		riskLevel: 'read',
		description:
			"List vendor locations. Returns a paginated list of vendor locations in the organization. Each linked Place owns the location's name, address, and notes. Use the location's addressId as {id} in the public Addresses API: GET /addresses/{id} retrieves data.name, data.formattedAddress, and data.notes; PATCH /addresses/{id} updates name, formattedAddress, and notes. These calls require Read Addresses and Write Addresses permissions, respectively. Rate limit: 5 requests/sec. Token scope: Read Work Orders (Work Orders).",
	},
	'maintenance.listVendors': {
		riskLevel: 'read',
		description:
			'List vendors. Manage parent vendor identity and defaults inherited by vendor locations. Rate limit: 5 requests/sec. Token scope: Read Work Orders (Work Orders).',
	},
	'maintenance.listWarranties': {
		riskLevel: 'read',
		description:
			'List warranties. Returns a paginated list of warranties for the organization. Rate limit: 5 requests/sec. Token scope: Read Warranties (Work Orders).',
	},
	'maintenance.listWarrantyAssetAssignments': {
		riskLevel: 'read',
		description:
			'List warranty asset assignments. Returns the assets assigned to a warranty. Rate limit: 5 requests/sec. Token scope: Read Warranties (Work Orders).',
	},
	'maintenance.listWarrantyClaims': {
		riskLevel: 'read',
		description:
			'List warranty claims. Returns a paginated list of warranty claims for the organization. Rate limit: 5 requests/sec. Token scope: Read Warranties (Work Orders).',
	},
	'maintenance.listWorkOrderTemplates': {
		riskLevel: 'read',
		description:
			'Gets work order templates. Optionally filter to specific template ids; ids that do not resolve to a template (e.g. deleted) are omitted from the response. Rate limit: 5 requests/sec. Token scope: Read Work Orders (Work Orders). Samsara marks this endpoint beta.',
	},
	'maintenance.replaceWarrantyAssetAssignments': {
		riskLevel: 'destructive',
		description:
			'Replace warranty asset assignments. Replaces the full set of assets assigned to a warranty. Rate limit: 5 requests/sec. Token scope: Write Warranties (Work Orders). Needs approval: it replaces which assets a warranty covers (anything left out is removed).',
	},
	'maintenance.streamDefects': {
		riskLevel: 'read',
		description:
			'Stream DVIR defects. Rate limit: 5 requests/sec. Token scope: Read Defects (Maintenance).',
	},
	'maintenance.updateAssetStatus': {
		riskLevel: 'write',
		description:
			"Update an asset's status. Moves an asset into another status. A comment is required when the status being entered requires one on entry, or the status being left requires one on exit. Rate limit: 100 requests/min. Token scope: Write Assets (Assets). Samsara marks this endpoint beta.",
	},
	'maintenance.updateDvir': {
		riskLevel: 'write',
		description:
			'Resolve a DVIR. Resolves a given DVIR by marking its `isResolved` field to `true`. Token scope: Write DVIRs (Maintenance).',
	},
	'maintenance.updateDvirDefect': {
		riskLevel: 'write',
		description:
			'Update a defect. Updates a given defect. Can be used to resolve a defect by marking its `isResolved` field to `true`. Token scope: Write Defects (Maintenance).',
	},
	'maintenance.updateEstimate': {
		riskLevel: 'destructive',
		description:
			'Update a maintenance estimate. Update eligible quote content or convert the active selected expectedCost recommendation to vendorQuote with the same estimate ID. Type conversion can include pricing changes but must be separate from approval, cancellation and award; reverse conversion is not allowed. Otherwise approve or deny through Samsara approval and UTS, or separately award an approved quote through the native work-order flow. Award assigns the vendor and preserves the exact financial baseline; applying quote lines to work-order service tasks is a separate dashboard action. Selecting a different quote while an active award exists is rejected; withdraw an eligible awarded quote before awarding its replacement. Approval and award require their respective authority and must be separate updates. Approval, cancellation or award cannot be combined with content or external ID changes. Samsara marks this endpoint beta. Needs approval: it can message or notify people (message).',
	},
	'maintenance.updateGeneralLedgerCode': {
		riskLevel: 'write',
		description:
			'Update or retire a general ledger code. Updates the description or the active state of an existing general ledger (GL) code. Fields that you do not send keep their current values. The code identifies the entry and cannot be changed. Set `isActive` to `false` to retire a code and to `true` to restore it. Returns 404 Not Found when the code does not exist. Rate limit: 100 requests/min. Token scope: Write Work Orders (Work Orders). Samsara marks this endpoint beta.',
	},
	'maintenance.updatePart': {
		riskLevel: 'write',
		description:
			'Update a part. Updates an existing part for the organization. Rate limit: 100 requests/min. Token scope: Write Parts (Work Orders).',
	},
	'maintenance.updatePartInventoryLocation': {
		riskLevel: 'write',
		description:
			'Update a part inventory location. Updates existing per-part, per-location inventory metadata for the organization. Rate limit: 100 requests/min. Token scope: Write Parts (Work Orders).',
	},
	'maintenance.updatePurchaseOrder': {
		riskLevel: 'destructive',
		description:
			'Update a purchase order. Updates a purchase order for the organization. Rate limit: 5 requests/sec. Token scope: Write Purchase Orders (Work Orders). Needs approval: its answer carries a presigned link Samsara documents as temporary (anyone holding it can open or upload the file until it expires).',
	},
	'maintenance.updateShops': {
		riskLevel: 'destructive',
		description:
			'Update a shop. Updates an active shop. Omitted fields remain unchanged; supplied lists replace stored links. Rate limit: 100 requests/min. Token scope: Write Shops (Work Orders). Samsara marks this endpoint beta. Needs approval: it changes who can see or do what (tagIds).',
	},
	'maintenance.updateTechnicianShift': {
		riskLevel: 'write',
		description:
			'Update a technician shift. Close or correct a shift using the last received version. An already-applied retry returns the current shift. External IDs fully replace the previous map; an empty object clears it. Rate limit: 100 requests/min. Token scope: Write Technician Shifts (Work Orders).',
	},
	'maintenance.updateVendor': {
		riskLevel: 'destructive',
		description:
			'Update a vendor. Manage parent vendor identity and defaults inherited by vendor locations. Rate limit: 100 requests/min. Token scope: Write Work Orders (Work Orders). Needs approval: it changes who can see or do what (email).',
	},
	'maintenance.updateVendorLocation': {
		riskLevel: 'destructive',
		description:
			"Update a vendor location. Updates an existing maintenance vendor location. The linked Place owns the location's name, address, and notes; update them through the public Addresses API, not this resource. Use the location's addressId (or placeId.id from a mutation response) as {id} in GET /addresses/{id} to retrieve data.name, data.formattedAddress, and data.notes, and PATCH /addresses/{id} to update name, formattedAddress, and notes. These calls require Read Addresses and Write Addresses permissions, respectively. addressId is optional when the existing link identifies a live Place in this organization; otherwise supply a valid addressId before updating the location. Any supplied value must be the Address/Place ID returned as data.id by the Addresses API and identify a live Place in this organization. Legacy vendor-stored notes are separate and are not exposed or copied to the Place. Needs approval: it can message or notify people (emailAddresses, phoneNumbers).",
	},
	'maintenance.updateWarranty': {
		riskLevel: 'write',
		description:
			'Update a warranty. Updates an existing warranty for the organization. Rate limit: 5 requests/sec. Token scope: Write Warranties (Work Orders).',
	},
	'maintenance.updateWarrantyClaim': {
		riskLevel: 'write',
		description:
			'Update a warranty claim. Updates an existing warranty claim for the organization. Rate limit: 5 requests/sec. Token scope: Write Warranties (Work Orders).',
	},
	'maintenanceSites.create': {
		riskLevel: 'write',
		description:
			'Create a maintenance site. Creates a maintenance site for the organization. Exactly one of placeIds or customAddress must be set. Rate limit: 100 requests/min. Token scope: Write Maintenance Sites (Work Orders).',
	},
	'maintenanceSites.list': {
		riskLevel: 'read',
		description:
			'List maintenance sites. Returns a paginated list of maintenance sites for the organization. Rate limit: 5 requests/sec. Token scope: Read Maintenance Sites (Work Orders).',
	},
	'maintenanceSites.update': {
		riskLevel: 'write',
		description:
			'Update a maintenance site. Updates an existing maintenance site for the organization. Moving a site between placeIds and customAddress is not supported. Rate limit: 100 requests/min. Token scope: Write Maintenance Sites (Work Orders).',
	},
	'media.createRetrieval': {
		riskLevel: 'write',
		description:
			'This endpoint creates an asynchronous request to upload certain media from a device. The closest available media to the requested timestamp is returned. Images, videos(both high resolution and low resolution) and hyperlapses are supported.Currently, only unblurred media is supported. If a device is offline, the requested media will be uploaded once it comes back online. Quota limits are enforced for media retrievals made through the API. The Create a media retrieval request response includes information about the media retrieval quota remaining for the organization. The media retrieval quota for the organization is reset at the beginning of each month.The quota is expressed using seconds of High Resolution video. 10 still images are equivalent to a 1 second of High Resolution footage. Rate limit: 100 requests/min. Token scope: Write Media Retrieval (Safety & Cameras).',
	},
	'media.getRetrieval': {
		riskLevel: 'destructive',
		description:
			'Get details for a media retrieval request. This endpoint returns media information corresponding to a retrieval ID. Retrieval IDs are associated to prior media retrieval requests (https://developers.samsara.com/reference/postmediaretrieval). Urls provided by this endpoint expire in 8 hours. Rate limit: 5 requests/sec. Token scope: Read Media Retrieval (Safety & Cameras). Needs approval: its answer carries a presigned link Samsara documents as temporary (anyone holding it can open or upload the file until it expires).',
	},
	'media.listUploaded': {
		riskLevel: 'destructive',
		description:
			'List uploaded media by time range. This endpoint returns a list of all uploaded media (video and still images) matching query parameters, with a maximum query range of one day. Additional media can be retrieved with the Create a media retrieval request (https://developers.samsara.com/reference/postmediaretrieval) endpoint, and they will be included in the list after they are uploaded. Urls provided by this endpoint expire in 8 hours. Rate limit: 5 requests/sec. Token scope: Read Media Retrieval (Safety & Cameras). Needs approval: its answer carries a presigned link Samsara documents as temporary (anyone holding it can open or upload the file until it expires).',
	},
	'messages.create': {
		riskLevel: 'destructive',
		description:
			'Send a message to a list of driver ids. Token scope: Write Messages (Driver Workflow). Needs approval: it can message or notify people (text).',
	},
	'messages.get': {
		riskLevel: 'read',
		description:
			'Get all messages. Rate limit: 100 requests/min. Token scope: Read Messages (Driver Workflow).',
	},
	'organizationInfo.get': {
		riskLevel: 'read',
		description:
			'Get information about your organization. Token scope: Read Org Information (Setup & Administration).',
	},
	'places.create': {
		riskLevel: 'destructive',
		description:
			'Create a place. Creates a place. Supply a polygon `geofence`, a circle `geofence`, or an `auto` geofence that resolves geometry server-side. Rate limit: 100 requests/min. Token scope: Write Places (Places). Samsara marks this endpoint beta. Needs approval: it can message or notify people (phoneNumbers).',
	},
	'places.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a place. Deletes a place. Provide exactly one of query parameter `placeId` (Samsara id) or `externalId` (key:value). Rate limit: 100 requests/min. Token scope: Write Places (Places). Samsara marks this endpoint beta.',
	},
	'places.get': {
		riskLevel: 'read',
		description:
			'List or batch-get places. Returns places for the authorized organization. Supports cursor pagination or batch fetch by Samsara place ids via `placeIds` or by external ids via `externalIds` (mutually exclusive). Rate limit: 5 requests/sec. Token scope: Read Places (Places). Samsara marks this endpoint beta.',
	},
	'places.getGeocode': {
		riskLevel: 'read',
		description:
			'Forward geocode an address. Forward-geocodes a free-form address string. Does not create or update a Place. Returns geocode candidates with cursor pagination. Rate limit: 5 requests/sec. Token scope: Read Places (Places). Samsara marks this endpoint beta.',
	},
	'places.getGeofence': {
		riskLevel: 'read',
		description:
			'Look up geofence suggestions. Returns geofence suggestion candidates for a seed point. Does not create or update a Place. Applies the same selection rules as geofence.auto on Place write. Rate limit: 5 requests/sec. Token scope: Read Places (Places). Samsara marks this endpoint beta.',
	},
	'places.listDeletions': {
		riskLevel: 'read',
		description:
			'Poll place deletions. Returns cursor-paginated deletion markers for soft-deleted places in the organization. Use for replication after DELETE /places. Rate limit: 5 requests/sec. Token scope: Read Places (Places). Samsara marks this endpoint beta.',
	},
	'places.update': {
		riskLevel: 'destructive',
		description:
			'Update a place. Updates a place. Provide exactly one of query parameter `placeId` (Samsara id) or `externalId` (key:value). Only fields present in the JSON body are changed; omit a field to leave it unchanged. Rate limit: 100 requests/min. Token scope: Write Places (Places). Samsara marks this endpoint beta. Needs approval: it can message or notify people (phoneNumbers).',
	},
	'plans.createHub': {
		riskLevel: 'write',
		description:
			'Create a new plan. Rate limit: 5 requests/sec. Token scope: Write Routes (Driver Workflow).',
	},
	'plans.createOrders': {
		riskLevel: 'destructive',
		description:
			'Create orders in bulk. Create one or more orders (bulk upsert). Pass an array of order objects; any object whose customerOrderId already exists will be updated, otherwise a new order is created. Functions can return JSON arrays in this Order POST format. Orders are initially created at the plan level but will migrate to hub-level entities, with planId becoming optional in future versions. Rate limit: 5 requests/sec. Token scope: Write Routes (Driver Workflow). Needs approval: its action (orders) messages people, changes access, controls a vehicle, moves money or removes data.',
	},
	'plans.listHub': {
		riskLevel: 'read',
		description:
			'List plans for a specific hub. Retrieve all plans for a specific hub. Rate limit: 10 requests/sec. Token scope: Read Routes (Driver Workflow).',
	},
	'preventiveMaintenance.createSchedule': {
		riskLevel: 'destructive',
		description:
			'Create a preventive maintenance schedule. Creates a preventive maintenance schedule definition for the organization. At least one of distanceInterval, dateIntervalMs, or engineHourInterval must be set to a positive value. Optional targeting fields assets, tagIds, and attributes assign the schedule at create time. Omit a targeting field for none; pass an empty array to clear. Rate limit: 100 requests/min. Token scope: Write Preventive Maintenance Schedules (Preventive Maintenance). Needs approval: it changes who can see or do what (tagIds).',
	},
	'preventiveMaintenance.listSchedules': {
		riskLevel: 'read',
		description:
			'List preventive maintenance schedules. Returns a paginated list of preventive maintenance schedules for the organization. Rate limit: 5 requests/sec. Token scope: Read Preventive Maintenance Schedules (Preventive Maintenance).',
	},
	'preventiveMaintenance.listUpcoming': {
		riskLevel: 'read',
		description:
			"List upcoming preventive maintenance. Returns a paginated list of upcoming preventive maintenance schedules for the organization's assets, enriched with live telemetry (current odometer, engine hours) and due-date projections. Rate limit: 5 requests/sec. Token scope: Read Upcoming Preventive Maintenance (Preventive Maintenance).",
	},
	'preventiveMaintenance.resolve': {
		riskLevel: 'write',
		description:
			"Resolve a preventive maintenance instance. Resolves the current open preventive maintenance instance for a schedule and asset, and automatically creates the next due record based on the schedule's intervals. Rate limit: 5 requests/sec. Token scope: Write Preventive Maintenance Resolve (Preventive Maintenance).",
	},
	'preventiveMaintenance.updateSchedule': {
		riskLevel: 'destructive',
		description:
			'Update a preventive maintenance schedule. Updates an existing preventive maintenance schedule definition by Samsara id. After the update, at least one of distanceInterval, dateIntervalMs, or engineHourInterval must remain set to a positive value. Optional targeting fields assets, tagIds, and attributes replace assignment when provided. Omit a targeting field to leave it unchanged; pass an empty array to clear. Rate limit: 100 requests/min. Token scope: Write Preventive Maintenance Schedules (Preventive Maintenance). Needs approval: it changes who can see or do what (tagIds).',
	},
	'preventiveMaintenance.updateUpcoming': {
		riskLevel: 'write',
		description:
			'Update an upcoming preventive maintenance instance. Patches the due-target and last-resolved values on the open preventive maintenance instance for a schedule and asset. Only fields provided in the request are updated. Rate limit: 5 requests/sec. Token scope: Write Upcoming Preventive Maintenance (Preventive Maintenance).',
	},
	'qualificationRecords.archive': {
		riskLevel: 'destructive',
		description:
			'Archive a qualification record. Archives an existing qualification record. Rate limit: 100 requests/min. Token scope: Write Qualification Records (Qualification Records). Samsara marks this endpoint beta. Needs approval: its action (archive) messages people, changes access, controls a vehicle, moves money or removes data.',
	},
	'qualificationRecords.create': {
		riskLevel: 'write',
		description:
			'Create a qualification record. Creates a new qualification record. Rate limit: 100 requests/min. Token scope: Write Qualification Records (Qualification Records). Samsara marks this endpoint beta.',
	},
	'qualificationRecords.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a qualification record. Deletes an existing qualification record. Rate limit: 100 requests/min. Token scope: Write Qualification Records (Qualification Records). Samsara marks this endpoint beta.',
	},
	'qualificationRecords.get': {
		riskLevel: 'read',
		description:
			'Get a list of specified qualification records. Returns qualification records for the specified list of IDs. Rate limit: 5 requests/sec. Token scope: Read Qualification Records (Qualification Records). Samsara marks this endpoint beta.',
	},
	'qualificationRecords.getStream': {
		riskLevel: 'read',
		description:
			"Get a stream of filtered qualification records. Returns all qualification records that have been created or modified for your organization based on the time parameters passed in. Results are paginated and are sorted by last modified date. If you include an endTime, the endpoint will return data up until that point (exclusive). If you don't include an endTime, the API will continue to poll with the pagination cursor that gets returned on every call. The hasNextPage response value will be true if there is no endTime specified and endCursor is nonempty. Rate limit: 5 requests/sec. Token scope: Read Qualification Records (Qualification Records). Samsara marks this endpoint beta.",
	},
	'qualificationRecords.unarchive': {
		riskLevel: 'write',
		description:
			'Unarchive a qualification record. Unarchives an existing qualification record. Rate limit: 100 requests/min. Token scope: Write Qualification Records (Qualification Records). Samsara marks this endpoint beta.',
	},
	'qualificationRecords.update': {
		riskLevel: 'write',
		description:
			'Update a qualification record. Updates an existing qualification record. Rate limit: 100 requests/min. Token scope: Write Qualification Records (Qualification Records). Samsara marks this endpoint beta.',
	},
	'qualificationTypes.get': {
		riskLevel: 'read',
		description:
			'Get a list of qualification types. Returns a list of qualification types for the specified list of IDs. If no IDs are provided, all qualification types will be returned. Rate limit: 5 requests/sec. Token scope: Read Qualification Records (Qualification Records). Samsara marks this endpoint beta.',
	},
	'readings.create': {
		riskLevel: 'write',
		description:
			"Ingest Readings. Ingest new readings. This endpoint allows the ingestion of batches of readings. Ingesting readings is only supported for assets created using the POST /assets API endpoint with readingsIngestionEnabled set to true. To see a full list of readings available for ingestion use the GET readings definitions API. Readings that currently support ingestion (by category): ingestible * `batteryVoltage` * `coolantTemp` * `ecuFuelLevelMillipercent` * `engineHours` * `engineRpm` * `engineState` (values: off | running | idling) * `faultCodes` * `fuelLevelPerc` * `gps` * `odometerEcu` * `oilPressure` When ingesting GPS location data, use the readingID 'gps'. The value object must contain the following fields: 'latitude' (decimal degrees), 'longitude' (decimal degrees), and 'speed' (meters per second). Related guide: Readings (https://developers.samsara.com/docs/readings).",
	},
	'readings.getHistory': {
		riskLevel: 'read',
		description:
			'Get Readings History and Feed. Get the values of a reading for a set of entities within the specified time range. Returns a paginated response with data for the specified resource IDs where startTime <= happenedAtTime < endTime. If endTime is not set, the time of the request is used as the endTime. Related guide: Readings (https://developers.samsara.com/docs/readings). Rate limit: 10 requests/sec. Token scope: Read Readings (Readings).',
	},
	'readings.getSnapshot': {
		riskLevel: 'read',
		description:
			'Get Readings Snapshot. An endpoint to get the last value of a reading for a set of entities at the specified time. Related guide: Readings (https://developers.samsara.com/docs/readings). Rate limit: 10 requests/sec. Token scope: Read Readings (Readings).',
	},
	'readings.listDefinitions': {
		riskLevel: 'read',
		description:
			'Get Readings Definitions. An introspection endpoint for discovering the set of readings including their name, description, data type, unit, and other metadata. Related guide: Readings (https://developers.samsara.com/docs/readings). Rate limit: 10 requests/sec. Token scope: Read Readings (Readings).',
	},
	'reports.createRun': {
		riskLevel: 'destructive',
		description:
			'Create a custom report run. Triggers a new custom report run based on the provided configuration. Rate limit: 50 requests/hour. Token scope: Write Custom Reports (Custom Reports). Samsara marks this endpoint beta. Needs approval: its action (run) messages people, changes access, controls a vehicle, moves money or removes data.',
	},
	'reports.getRunData': {
		riskLevel: 'read',
		description:
			'Get custom report run data. Get data for the given custom report run. Rate limit: 5 requests/sec. Token scope: Read Custom Reports (Custom Reports). Samsara marks this endpoint beta.',
	},
	'reports.listConfigs': {
		riskLevel: 'read',
		description:
			'Get custom report configs. Get report configs created in the organization. Rate limit: 5 requests/sec. Token scope: Read Custom Reports (Custom Reports). Samsara marks this endpoint beta.',
	},
	'reports.listDatasets': {
		riskLevel: 'read',
		description:
			'Get custom report datasets. Get datasets for custom reports. Rate limit: 5 requests/sec. Token scope: Read Custom Reports (Custom Reports). Samsara marks this endpoint beta.',
	},
	'reports.listRuns': {
		riskLevel: 'read',
		description:
			'Get custom report runs created by the user. Rate limit: 5 requests/sec. Token scope: Read Custom Reports (Custom Reports). Samsara marks this endpoint beta.',
	},
	'ridership.createPassenger': {
		riskLevel: 'destructive',
		description:
			"Create a ridership passenger. Create a new ridership passenger. The response includes the passenger's external IDs. Rate limit: 100 requests/min. Token scope: Write Ridership (Ridership). Samsara marks this endpoint beta. Needs approval: it changes who can see or do what (tagIds).",
	},
	'ridership.createRouteSetup': {
		riskLevel: 'write',
		description:
			'Create a ridership route setup. Create passenger assignments for an existing Routing API route. If the route already has a setup, use the update endpoint instead. Rate limit: 100 requests/min. Token scope: Write Ridership (Ridership). Samsara marks this endpoint beta.',
	},
	'ridership.deletePassenger': {
		riskLevel: 'destructive',
		description:
			'Delete a ridership passenger. Delete a passenger by Samsara UUID or external ID, such as `student:STU-001`. The passenger is no longer returned by get or list requests, and their external IDs are removed. Deleting a passenger that does not exist or has already been deleted returns not found. Rate limit: 100 requests/min. Token scope: Write Ridership (Ridership). Samsara marks this endpoint beta.',
	},
	'ridership.deleteRouteSetup': {
		riskLevel: 'destructive',
		description:
			"Delete a ridership route setup. Remove the route's passenger setup and assignments. The route and passenger records are kept. Deleting a setup that does not exist returns not found. Rate limit: 100 requests/min. Token scope: Write Ridership (Ridership). Samsara marks this endpoint beta.",
	},
	'ridership.getPassenger': {
		riskLevel: 'read',
		description:
			'Get a ridership passenger. Get a passenger by Samsara UUID or external ID, such as `student:STU-001`. External IDs are omitted from the response unless `includeExternalIds=true`. Rate limit: 10 requests/sec. Token scope: Read Ridership (Ridership). Samsara marks this endpoint beta.',
	},
	'ridership.getRouteSetup': {
		riskLevel: 'read',
		description:
			'Get a ridership route setup. Get the passenger assignments for a route by Samsara route ID or external ID, such as `extRoute:WB-12`. Rate limit: 10 requests/sec. Token scope: Read Ridership (Ridership). Samsara marks this endpoint beta.',
	},
	'ridership.listPassengers': {
		riskLevel: 'read',
		description:
			'List ridership passengers. List passengers assigned to a tag. External IDs are omitted from the response unless `includeExternalIds=true`. Results are paginated. A page may contain fewer results than requested. While `pagination.hasNextPage` is true, pass `pagination.endCursor` as `after` to retrieve the next page. Rate limit: 5 requests/sec. Token scope: Read Ridership (Ridership). Samsara marks this endpoint beta.',
	},
	'ridership.listRouteSetups': {
		riskLevel: 'read',
		description:
			'List ridership route setups. List route setups associated with the specified ridership account. Results are paginated. A page may contain fewer results than requested. While `pagination.hasNextPage` is true, pass `pagination.endCursor` as `after` to retrieve the next page. Rate limit: 5 requests/sec. Token scope: Read Ridership (Ridership). Samsara marks this endpoint beta.',
	},
	'ridership.updatePassenger': {
		riskLevel: 'destructive',
		description:
			"Update a ridership passenger. Update a passenger by Samsara UUID or external ID, such as `student:STU-001`. The response includes the passenger's external IDs. Both first and last name are required. Include the values you want to keep: - Omitted classification, special instructions, identifiers, and external IDs are cleared. - Omitted tags are kept. Send `tagIds: []` to remove them. Rate limit: 100 requests/min. Token scope: Write Ridership (Ridership). Samsara marks this endpoint beta. Needs approval: it changes who can see or do what (tagIds).",
	},
	'ridership.updateRouteSetup': {
		riskLevel: 'write',
		description:
			'Update a ridership route setup. Add or update passenger assignments for an existing Routing API route. Creates a setup if none exists. Passengers omitted from the request keep their assignments; an empty passenger list leaves existing assignments unchanged. Rate limit: 100 requests/min. Token scope: Write Ridership (Ridership). Samsara marks this endpoint beta.',
	},
	'routeEvents.getStream': {
		riskLevel: 'read',
		description:
			'Get route events stream. Subscribes to a feed of immutable, append-only updates for routes. The initial request to this feed endpoint returns a cursor, which can be used in subsequent requests to fetch events on all routes that occurred after the last retrieved event. An initial request (with empty after and startTime parameters) will return events from the past 24 hours. Rate limit: 5 requests/sec. Token scope: Read Routes (Driver Workflow).',
	},
	'routes.create': {
		riskLevel: 'destructive',
		description:
			'Create a route. The legacy version of this endpoint can be found at samsara.com/api-legacy (https://www.samsara.com/api-legacy#operation/createDispatchRoute). Rate limit: 100 requests/min. Token scope: Write Routes (Driver Workflow). Needs approval: it changes who can see or do what (tagIds).',
	},
	'routes.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a route. Delete a dispatch route and its associated stops. Rate limit: 100 requests/min. Token scope: Write Routes (Driver Workflow).',
	},
	'routes.deleteDispatchById': {
		riskLevel: 'destructive',
		description:
			'Delete a route. Delete a dispatch route and its associated jobs. Token scope: Write Routes (Driver Workflow).',
	},
	'routes.get': {
		riskLevel: 'read',
		description:
			'Fetch a route. Returns a single route. The legacy version of this endpoint can be found at samsara.com/api-legacy (https://www.samsara.com/api-legacy#operation/getDispatchRouteById). Rate limit: 25 requests/sec. Token scope: Read Routes (Driver Workflow).',
	},
	'routes.getFeed': {
		riskLevel: 'read',
		description:
			'Get route updates. Subscribes to a feed of immutable, append-only updates for routes. The initial request to this feed endpoint returns a cursor, which can be used on the next request to fetch updated routes that have had state changes since that request. The legacy version of this endpoint can be found at samsara.com/api-legacy (https://www.samsara.com/api-legacy#operation/fetchAllRouteJobUpdates). Rate limit: 5 requests/sec. Token scope: Read Routes (Driver Workflow).',
	},
	'routes.list': {
		riskLevel: 'read',
		description:
			'Fetch all routes. Returns multiple routes. The legacy version of this endpoint can be found at samsara.com/api-legacy (https://www.samsara.com/api-legacy#operation/fetchAllDispatchRoutes). Rate limit: 5 requests/sec. Token scope: Read Routes (Driver Workflow).',
	},
	'routes.listHubPlan': {
		riskLevel: 'read',
		description:
			'List routes for a specific plan. Retrieve routes for a specific plan. Rate limit: 10 requests/sec. Token scope: Read Routes (Driver Workflow).',
	},
	'routes.update': {
		riskLevel: 'destructive',
		description:
			'Update a route. Note this implementation of patch uses the JSON merge patch (https://tools.ietf.org/html/rfc7396) proposed standard. This means that any fields included in the patch request will _overwrite_ fields which exist on the target resource. For arrays, this means any array included in the request will _replace_ the array that exists at the specified path, it will not _add_ to the existing array. The legacy version of this endpoint (which uses PUT instead of PATCH) can be found at samsara.com/api-legacy (https://www.samsara.com/api-legacy#operation/updateDispatchRouteById). Rate limit: 100 requests/min. Token scope: Write Routes (Driver Workflow). Needs approval: it changes who can see or do what (tagIds).',
	},
	'safety.getDriverScore': {
		riskLevel: 'read',
		description:
			'Fetch driver safety score. Fetch the safety score for the driver. Rate limit: 5 requests/sec. Token scope: Read Safety Events & Scores (Safety & Cameras).',
	},
	'safety.getEventsV2': {
		riskLevel: 'read',
		description:
			'Get Safety Events. This endpoint will return details for the specified safety events based on the parameters passed in. Results are paginated. Rate limit: 5 requests/sec. Token scope: Read Safety Events & Scores (Safety & Cameras).',
	},
	'safety.getEventsV2Stream': {
		riskLevel: 'read',
		description:
			'Get Safety Events Stream. This endpoint will return all safety events associated with your organization based on the parameters passed in. To get core endpoint data, select Read Safety Events & Scores under the Safety & Cameras category when creating or editing an API token. Read Camera Media permissions required to get Safety Event video media via this endpoint. If you include an endTime, the endpoint will return data up until that point. If you do not include an endTime, you can continue to poll the API real-time with the pagination cursor that gets returned on every call. Results are paginated. Rate limit: 5 requests/sec. Token scope: Read Safety Events & Scores (Safety & Cameras).',
	},
	'safety.getVehicleScore': {
		riskLevel: 'read',
		description:
			'Fetch vehicle safety scores. Fetch the safety score for the vehicle. Rate limit: 5 requests/sec. Token scope: Read Safety Events & Scores (Safety & Cameras).',
	},
	'safetyEvents.updateV2Batch': {
		riskLevel: 'write',
		description:
			"Update Safety Events. Asynchronously update eventState, context labels, and/or behavior labels for one or more Safety Events. Returns 202 Accepted immediately. State changes propagate asynchronously; use GET /safety-events to confirm updated state. If any safetyEventIds are not found, the entire request fails with 404 before any mutations are executed. If an organization requires drivers to watch an event before it is coached, setting eventState to 'coached' for an event the driver has not yet watched leaves that event's state unchanged and returns status 409 with a message in that event's entry in responses; the request still returns 202 Accepted and the other Safety Events are updated. Context label and behavior label changes in the same request are still applied to an event whose entry is 409. Samsara marks this endpoint beta.",
	},
	'safetyScores.getDriver': {
		riskLevel: 'read',
		description:
			'Get driver scores. Get safety scores and overall risk factors for drivers. Rate limit: 100 requests/min. Token scope: Read Safety Events & Scores (Safety & Cameras).',
	},
	'safetyScores.getTag': {
		riskLevel: 'read',
		description:
			'Get tag scores. Get safety scores and overall risk factors for tags. Rate limit: 100 requests/min. Token scope: Read Safety Events & Scores (Safety & Cameras).',
	},
	'safetyScores.getTagGroup': {
		riskLevel: 'read',
		description:
			'Get tags combined score. Get a combined safety score and risk factors for a set of tags. Rate limit: 100 requests/min. Token scope: Read Safety Events & Scores (Safety & Cameras).',
	},
	'safetyScores.getVehicle': {
		riskLevel: 'read',
		description:
			'Get vehicle scores. Get safety scores and overall risk factors for vehicles. Rate limit: 100 requests/min. Token scope: Read Safety Events & Scores (Safety & Cameras).',
	},
	'sensors.get': {
		riskLevel: 'write',
		description:
			'Get all sensors. Get sensor objects. This method returns a list of the sensor objects in the Samsara Cloud and information about them. Token scope: Write Sensors (Equipment).',
	},
	'sensors.getCargo': {
		riskLevel: 'write',
		description:
			'Get cargo status. Get cargo monitor status (empty / full) for requested sensors. Token scope: Write Sensors (Equipment).',
	},
	'sensors.getDoor': {
		riskLevel: 'write',
		description:
			'Get door status. Get door monitor status (closed / open) for requested sensors. Token scope: Write Sensors (Equipment).',
	},
	'sensors.getHistory': {
		riskLevel: 'write',
		description:
			'Get sensor history. Get historical data for specified sensors. This method returns a set of historical data for the specified sensors in the specified time range and at the specified time resolution. Rate limit: 100 requests/min. Token scope: Write Sensors (Equipment).',
	},
	'sensors.getHumidity': {
		riskLevel: 'write',
		description:
			'Get humidity for requested sensors. This method returns the current relative humidity for the requested sensors. Token scope: Write Sensors (Equipment).',
	},
	'sensors.getTemperature': {
		riskLevel: 'write',
		description:
			'Get temperature for requested sensors. This method returns the current ambient temperature (and probe temperature if applicable) for the requested sensors. Token scope: Write Sensors (Equipment).',
	},
	'settings.getCompliance': {
		riskLevel: 'read',
		description:
			"Get compliance settings. Get organization's compliance settings, including carrier name, office address, and DOT number Rate limit: 5 requests/sec. Token scope: Read ELD Compliance Settings (US) (Compliance).",
	},
	'settings.getDriverApp': {
		riskLevel: 'read',
		description:
			'Get driver app settings. Rate limit: 5 requests/sec. Token scope: Read Driver App Settings (Drivers).',
	},
	'settings.getSafety': {
		riskLevel: 'read',
		description:
			'Get safety settings Rate limit: 5 requests/sec. Token scope: Read Safety Events & Scores (Safety & Cameras).',
	},
	'settings.updateCompliance': {
		riskLevel: 'write',
		description:
			"Update compliance settings. Update organization's compliance settings, including carrier name, office address, and DOT number Rate limit: 100 requests/min. Token scope: Write ELD Compliance Settings (US) (Compliance).",
	},
	'settings.updateDriverApp': {
		riskLevel: 'write',
		description:
			'Update driver app settings. Rate limit: 100 requests/min. Token scope: Write Driver App Settings (Drivers).',
	},
	'speedingIntervals.get': {
		riskLevel: 'read',
		description:
			'Get Speeding Intervals. This endpoint will return all speeding intervals associated with all trips that have been collected for your organization based on the time parameters passed in. Only completed trips are included. Trips with no speeding intervals detected will be returned with an empty list of intervals. Results are paginated. Rate limit: 5 requests/sec. Token scope: Read Speeding Intervals (Speeding Intervals).',
	},
	'tachograph.createFileUpload': {
		riskLevel: 'destructive',
		description:
			'Create a tachograph file upload. Reserve a tachograph file upload and return a presigned URL. Upload the file bytes directly to the URL with the returned headers. The driver or device the file belongs to is resolved from the file contents after upload. Uploading the file Once you have the `uploadUrl` and `requiredHeaders` from the response, PUT the raw file bytes directly to the URL — do not send the request through the Samsara API servers: bash curl -X PUT " " \\ -H "Content-Type: " \\ -H "Content-MD5: " \\ -H "Content-Length: " \\ --data-binary @/path/to/file.ddd Every header listed in `requiredHeaders` must be sent verbatim — they are part of the URL signature, and the upload is rejected with a `403` if any header is missing or has a different value. Samsara marks this endpoint beta. Needs approval: its answer carries a presigned link Samsara documents as temporary (anyone holding it can open or upload the file until it expires).',
	},
	'tachograph.getDriverActivity': {
		riskLevel: 'read',
		description:
			'Get driver tachograph activity. Returns all known tachograph activity for all specified drivers in the time range. Token scope: Read Tachograph (EU) (Compliance).',
	},
	'tachograph.listDriverFiles': {
		riskLevel: 'read',
		description:
			'Get tachograph driver files. Returns all known tachograph files for all specified drivers in the time range. Rate limit: 50 requests/sec. Token scope: Read Tachograph (EU) (Compliance).',
	},
	'tachograph.listLiveData': {
		riskLevel: 'read',
		description:
			'List tachograph live data. Returns the latest live tachograph data for drivers, including working state and driving rest times, sourced from real-time telemetry. Rate limit: 5 requests/sec. Token scope: Read Tachograph (EU) (Compliance). Samsara marks this endpoint beta.',
	},
	'tachograph.listVehicleFiles': {
		riskLevel: 'read',
		description:
			'Get tachograph vehicle files. Returns all known tachograph files for all specified vehicles in the time range. Rate limit: 150 requests/sec. Token scope: Read Tachograph (EU) (Compliance).',
	},
	'tags.create': {
		riskLevel: 'write',
		description:
			'Create a tag. Create a new tag for the organization. This may include up to 20,000 tagged entities. Token scope: Write Tags (Setup & Administration).',
	},
	'tags.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a tag. Permanently deletes a tag. Token scope: Write Tags (Setup & Administration).',
	},
	'tags.get': {
		riskLevel: 'read',
		description:
			'Retrieve a tag. Fetch a tag by id. Token scope: Read Tags (Setup & Administration).',
	},
	'tags.list': {
		riskLevel: 'read',
		description:
			'List all tags. Return all of the tags for an organization. Token scope: Read Tags (Setup & Administration).',
	},
	'tags.replace': {
		riskLevel: 'destructive',
		description:
			"Update a tag with a new name and new members. This API call would replace all old members of a tag with new members specified in the request body. Token scope: Write Tags (Setup & Administration). Needs approval: it replaces the tag's members and settings in one go (anything left out is removed).",
	},
	'tags.update': {
		riskLevel: 'write',
		description:
			'Update a tag. Update an existing tag. Note this implementation of patch uses the JSON merge patch (https://tools.ietf.org/html/rfc7396) proposed standard. This means that any fields included in the patch request will _overwrite_ fields which exist on the target resource. For arrays, this means any array included in the request will _replace_ the array that exists at the specified path, it will not _add_ to the existing array. Token scope: Write Tags (Setup & Administration).',
	},
	'trailerAssignments.getAll': {
		riskLevel: 'read',
		description:
			'List trailer assignments for all trailers. Fetch trailer assignment data for all trailers in your organization. Rate limit: 25 requests/sec. Token scope: Read Assignments (Assignments).',
	},
	'trailerAssignments.getFleet': {
		riskLevel: 'read',
		description:
			'List trailer assignments for a given trailer. Fetch trailer assignment data for a single trailer. Rate limit: 25 requests/sec. Token scope: Read Assignments (Assignments).',
	},
	'trailers.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new trailer asset. Rate limit: 100 requests/min. Token scope: Write Trailers (Trailers). Needs approval: it changes who can see or do what (tagIds).',
	},
	'trailers.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a trailer with the given ID. Rate limit: 100 requests/min. Token scope: Write Trailers (Trailers).',
	},
	'trailers.get': {
		riskLevel: 'read',
		description:
			'Retrieve a trailer with given ID. Rate limit: 5 requests/sec. Token scope: Read Trailers (Trailers).',
	},
	'trailers.getStatsFeed': {
		riskLevel: 'read',
		description:
			'Get trailer stats feed. Follow a feed of trailer stats. The first call to this endpoint will provide the most recent stats for each trailer and an `endCursor`. Providing the `endCursor` value to the `after` query parameter will fetch all updates since the previous API call. If `hasNextPage` is false, no new data is immediately available. Please wait a minimum of 5 seconds before making a subsequent request. Each page includes every trailer in the current device page, even when a requested stat type has no datapoints. For example, a trailer without recent GPS data is returned with an empty `gps` array rather than being omitted from the response. An empty stat array typically indicates the gateway has not reported that stat recently due to an unhealthy or low-battery gateway, or because the trailer has been inactive. Rate limit: 25 requests/sec.',
	},
	'trailers.getStatsHistory': {
		riskLevel: 'read',
		description:
			'Get trailer stats history. Returns trailer stats during the given time range for all trailers. This can be optionally filtered by tags or specific trailer IDs. Rate limit: 10 requests/sec. Token scope: Read Trailer Statistics (Trailers).',
	},
	'trailers.getStatsSnapshot': {
		riskLevel: 'read',
		description:
			'Get trailer stats. Returns the last known stats of all trailers at the given `time`. If no `time` is specified, the current time is used. Rate limit: 25 requests/sec. Token scope: Read Trailer Statistics (Trailers).',
	},
	'trailers.list': {
		riskLevel: 'read',
		description:
			'List all trailers. Rate limit: 5 requests/sec. Token scope: Read Trailers (Trailers).',
	},
	'trailers.update': {
		riskLevel: 'destructive',
		description:
			'Update a trailer. Note this implementation of patch uses the JSON merge patch (https://tools.ietf.org/html/rfc7396) proposed standard. This means that any fields included in the patch request will _overwrite_ fields which exist on the target resource. For arrays, this means any array included in the request will _replace_ the array that exists at the specified path, it will not _add_ to the existing array Rate limit: 100 requests/min. Token scope: Write Trailers (Trailers). Needs approval: it changes who can see or do what (tagIds).',
	},
	'trainingAssignments.create': {
		riskLevel: 'write',
		description:
			'Create training assignments. Existing assignments will remain unchanged. Non-driver user learners are available only for organizations with non-driver training enabled. Contact your Samsara representative to request access. Rate limit: 10 requests/sec. Token scope: Write Training Assignments (Training Assignments).',
	},
	'trainingAssignments.delete': {
		riskLevel: 'destructive',
		description:
			'Delete training assignments. This endpoint supports batch deletion operations. The response does not indicate which specific deletions, if any, have failed. On a successful deletion or partial failure, a ‘204 No Content’ status is returned. Non-driver user learners are available only for organizations with non-driver training enabled. Contact your Samsara representative to request access. Rate limit: 10 requests/sec. Token scope: Write Training Assignments (Training Assignments).',
	},
	'trainingAssignments.getStream': {
		riskLevel: 'read',
		description:
			"Get a stream of filtered training assignments. Returns all training assignments data that has been created or modified for your organization based on the time parameters passed in. Results are paginated and are sorted by last modified date. If you include an endTime, the endpoint will return data up until that point (exclusive). If you don't include an endTime, the API will continue to poll with the pagination cursor that gets returned on every call. The hasNextPage response value will be true if there is no endTime specified and endCursor is nonempty. Non-driver user learners are available only for organizations with non-driver training enabled. Contact your Samsara representative to request access. Rate limit: 5 requests/sec. Token scope: Read Training Assignments (Training Assignments).",
	},
	'trainingAssignments.update': {
		riskLevel: 'write',
		description:
			'Update training assignments. Non-driver user learners are available only for organizations with non-driver training enabled. Contact your Samsara representative to request access. Rate limit: 10 requests/sec. Token scope: Write Training Assignments (Training Assignments).',
	},
	'trainingCourses.list': {
		riskLevel: 'read',
		description:
			'Get a list of filtered training courses. Returns all training courses data. Results are paginated. Courses in the ‘draft’ status are excluded from the data returned by this endpoint. Rate limit: 5 requests/sec. Token scope: Read Training Courses (Training Courses).',
	},
	'trips.get': {
		riskLevel: 'read',
		description:
			'Get Trips Stream. This endpoint will return trips that have been collected for your organization based on the time parameters passed in. Results are paginated. Rate limit: 5 requests/sec. Token scope: Read Trips (Trips).',
	},
	'trips.getFleet': {
		riskLevel: 'read',
		description:
			'Get vehicle trips. Get historical trips data for specified vehicle. This method returns a set of historical trips data for the specified vehicle in the specified time range. Token scope: Read Vehicle Trips (Vehicles).',
	},
	'users.create': {
		riskLevel: 'destructive',
		description:
			'Create a user. Add a user to the organization. Token scope: Write Users (Setup & Administration). Needs approval: it changes who can see or do what (authType, email, roleId).',
	},
	'users.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a user. Delete the given user. Token scope: Write Users (Setup & Administration).',
	},
	'users.get': {
		riskLevel: 'read',
		description:
			"Retrieve a user. Get a specific user's information. Users that have expired access will not be returned. Token scope: Read Users (Setup & Administration).",
	},
	'users.list': {
		riskLevel: 'read',
		description:
			'List all users. Returns a list of all users in an organization. Users that have expired access will not be returned. Token scope: Read Users (Setup & Administration).',
	},
	'users.listRoles': {
		riskLevel: 'read',
		description:
			'List all user roles. Returns a list of all user roles in an organization. Token scope: Read Users (Setup & Administration).',
	},
	'users.update': {
		riskLevel: 'destructive',
		description:
			"Update a user. Update a specific user's information. Token scope: Write Users (Setup & Administration). Needs approval: it changes who can see or do what (authType, roleId, roles).",
	},
	'vehicleLocations.get': {
		riskLevel: 'read',
		description:
			'Locations snapshot. NOTE: The Vehicle Locations API is an older API that does not combine GPS data with onboard diagnostics. Try our new Vehicle Stats API instead. Returns the last known location of all vehicles at the given `time`. If no `time` is specified, the current time is used. This can be optionally filtered by tags or specific vehicle IDs. Related guide: Vehicle Locations (/docs/vehicle-locations-1). Token scope: Read Vehicle Statistics (Vehicles).',
	},
	'vehicleLocations.getFeed': {
		riskLevel: 'read',
		description:
			"Locations feed. NOTE: The Vehicle Locations API is an older API that does not combine GPS data with onboard diagnostics. Try our new Vehicle Stats API instead. Follow a continuous feed of all vehicle locations from Samsara Vehicle Gateways. Your first call to this endpoint will provide you with the most recent location for each vehicle and a `pagination` object that contains an `endCursor`. You can provide the `endCursor` to the `after` parameter of this endpoint to get location updates since that `endCursor`. If `hasNextPage` is `false`, no updates are readily available yet. We'd suggest waiting a minimum of 5 seconds before requesting updates. Related guide: Vehicle Locations (/docs/vehicle-locations-1). Token scope: Read Vehicle Statistics (Vehicle).",
	},
	'vehicleLocations.getHistory': {
		riskLevel: 'read',
		description:
			'Historical locations. NOTE: The Vehicle Locations API is an older API that does not combine GPS data with onboard diagnostics. Try our new Vehicle Stats API instead. Returns all known vehicle locations during the given time range. This can be optionally filtered by tags or specific vehicle IDs. Related guide: Vehicle Locations (/docs/vehicle-locations-1). Token scope: Read Vehicle Statistics (Vehicle).',
	},
	'vehicleStats.get': {
		riskLevel: 'read',
		description:
			'Stats snapshot. Returns the last known stats of all vehicles at the given `time`. If no `time` is specified, the current time is used. Related guide: Telematics (/docs/telematics). Token scope: Read Vehicle Statistics (Vehicles).',
	},
	'vehicleStats.getFeed': {
		riskLevel: 'read',
		description:
			'Stats feed. Follow a feed of vehicle stats. Your first call to this endpoint will provide you with the most recent stats for each vehicle and an `endCursor`. You can the provide the `endCursor` value to the `after` query parameter to get all updates since the last call you made. If `hasNextPage` is `false`, no new data is immediately available. You should wait a minimum of 5 seconds making a subsequent request. Related guide: Telematics (/docs/telematics). Token scope: Read Vehicle Statistics (Vehicles).',
	},
	'vehicleStats.getHistory': {
		riskLevel: 'read',
		description:
			'Historical stats. Returns vehicle stats during the given time range for all vehicles. This can be optionally filtered by tags or specific vehicle IDs. Related guide: Telematics (/docs/telematics). Token scope: Read Vehicle Statistics (Vehicles).',
	},
	'vehicles.get': {
		riskLevel: 'read',
		description:
			'Retrieve a vehicle. Get information about a specific vehicle. Token scope: Read Vehicles (Vehicles).',
	},
	'vehicles.list': {
		riskLevel: 'read',
		description:
			'List all vehicles. Returns a list of all vehicles. Rate limit: 25 requests/sec. Token scope: Read Vehicles (Vehicles).',
	},
	'vehicles.listEngineImmobilizerStates': {
		riskLevel: 'read',
		description:
			"Get engine immobilizer states. Get the engine immobilizer states of the queried vehicles. If a vehicle has never had an engine immobilizer connected, there won't be any state returned for that vehicle. Rate limit: 5 requests/sec. Token scope: Read Vehicle Immobilization (Vehicles). Samsara marks this endpoint beta.",
	},
	'vehicles.update': {
		riskLevel: 'destructive',
		description:
			'Update a vehicle. Updates the given Vehicle object. Note: Vehicle objects are automatically created when Samsara Vehicle Gateways are installed. You cannot create a Vehicle object via API. You are able to *update* many of the fields of a Vehicle. Note: There are no required fields in the request body, and you only need to provide the fields you wish to update. Token scope: Write Vehicles (Vehicles). Needs approval: it changes who can see or do what (tagIds).',
	},
	'vehicles.updateEngineImmobilizerState': {
		riskLevel: 'destructive',
		description:
			'Update engine immobilizer state of a vehicle. Update the engine immobilizer state of a vehicle. This requires an engine immobilizer to be installed on the vehicle gateway. Rate limit: 100 requests/min. Token scope: Write Vehicle Immobilization (Vehicles). Samsara marks this endpoint beta. Needs approval: its action (immobilizer) messages people, changes access, controls a vehicle, moves money or removes data.',
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description:
			'Create a webhook Rate limit: 100 requests/min. Token scope: Write Webhooks (Setup & Administration). Needs approval: its answer carries a live credential or a presigned upload link.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a webhook with the given ID. Rate limit: 100 requests/min. Token scope: Write Webhooks (Setup & Administration).',
	},
	'webhooks.get': {
		riskLevel: 'destructive',
		description:
			'Retrieve a webhook with given ID. Rate limit: 5 requests/sec. Token scope: Read Webhooks (Setup & Administration). Needs approval: its answer carries a live credential or a presigned upload link.',
	},
	'webhooks.list': {
		riskLevel: 'destructive',
		description:
			'List all webhooks belonging to a specific org. Rate limit: 5 requests/sec. Token scope: Read Webhooks (Setup & Administration). Needs approval: its answer carries a live credential or a presigned upload link.',
	},
	'webhooks.update': {
		riskLevel: 'destructive',
		description:
			"Update a specific webhook's information. Note this implementation of patch uses the JSON merge patch (https://tools.ietf.org/html/rfc7396) proposed standard. This means that any fields included in the patch request will _overwrite_ fields which exist on the target resource. For arrays, this means any array included in the request will _replace_ the array that exists at the specified path, it will not _add_ to the existing array Rate limit: 100 requests/min. Token scope: Write Webhooks (Setup & Administration). Needs approval: its answer carries a live credential or a presigned upload link.",
	},
	'workOrders.create': {
		riskLevel: 'destructive',
		description:
			'Creates a work order. Rate limit: 100 requests/min. Token scope: Write Work Orders (Work Orders). Needs approval: its action (order) messages people, changes access, controls a vehicle, moves money or removes data.',
	},
	'workOrders.createInvoiceScan': {
		riskLevel: 'destructive',
		description:
			'Process an invoice scan to create or update a work order with AI-extracted data. Accepts base64 encoded invoice files (PDF, JPEG, PNG) up to 10MB. Rate limit: 100 requests/min. Token scope: Write Work Orders (Work Orders). Needs approval: its action (invoice) messages people, changes access, controls a vehicle, moves money or removes data.',
	},
	'workOrders.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a work order. Rate limit: 100 requests/min. Token scope: Write Work Orders (Work Orders).',
	},
	'workOrders.get': {
		riskLevel: 'read',
		description:
			'Gets work orders. Rate limit: 5 requests/sec. Token scope: Read Work Orders (Work Orders).',
	},
	'workOrders.listServiceTasks': {
		riskLevel: 'read',
		description:
			'Gets service tasks. Rate limit: 5 requests/sec. Token scope: Read Work Orders (Work Orders).',
	},
	'workOrders.stream': {
		riskLevel: 'read',
		description:
			'Stream work orders. Rate limit: 5 requests/sec. Token scope: Read Work Orders (Work Orders).',
	},
	'workOrders.update': {
		riskLevel: 'destructive',
		description:
			'Updates a work order. Rate limit: 100 requests/min. Token scope: Write Work Orders (Work Orders). Needs approval: its action (order) messages people, changes access, controls a vehicle, moves money or removes data.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof samsaraEndpointsNested>;
