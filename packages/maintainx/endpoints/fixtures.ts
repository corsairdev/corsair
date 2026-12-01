import type { z } from 'zod';
import type {
	MaintainxEndpointInputSchemas,
	MaintainxEndpointOutputSchemas,
} from './types';

export const MaintainxOperationFixtures = {
	'assets.create': {
		input: {
			query: { skipWebhook: false },
			body: { name: 'x' },
			organizationId: 1,
		},
		output: { id: 1 },
	},
	'assets.list': {
		input: {
			query: {
				cursor: 'x',
				limit: 1,
				locationId: 1,
				manufacturer: [],
				model: [],
				'updatedAt[gte]': '2024-01-01T00:00:00.000Z',
				'updatedAt[lte]': '2024-01-01T00:00:00.000Z',
				'createdAt[gte]': '2024-01-01T00:00:00.000Z',
				'createdAt[lte]': '2024-01-01T00:00:00.000Z',
				customFieldName: [],
				sort: 'id',
				expand: [],
			},
			organizationIds: '1,2',
		},
		output: { assets: [], nextCursor: 'x', nextPageUrl: 'x' },
	},
	'assets.getByExternalId': {
		input: { path: { externalId: 'x' }, organizationId: 1 },
		output: { asset: { id: 1, name: 'x' } },
	},
	'assets.upsertByExternalId': {
		input: {
			path: { externalId: 'x' },
			query: { skipWebhook: false },
			body: {},
			organizationId: 1,
		},
		output: { asset: { id: 1, name: 'x' } },
	},
	'assets.deleteByExternalId': {
		input: {
			path: { externalId: 'x' },
			query: { skipWebhook: false },
			organizationId: 1,
		},
		output: undefined,
	},
	'assets.get': {
		input: { path: { id: 1 }, organizationId: 1 },
		output: { asset: { id: 1, name: 'x' } },
	},
	'assets.update': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			body: {},
			organizationId: 1,
		},
		output: { asset: { id: 1, name: 'x' } },
	},
	'assets.delete': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			organizationId: 1,
		},
		output: undefined,
	},
	'assets.updateAttachment': {
		input: {
			path: { id: 1, filename: 'x' },
			query: { skipWebhook: false },
			body: {
				file: {
					base64: 'Zg==',
					filename: 'maintainx-fixture.bin',
					contentType: 'application/octet-stream',
				},
			},
			organizationId: 1,
		},
		output: {},
	},
	'assets.removeAttachment': {
		input: {
			path: { id: 1, filename: 'x' },
			query: { skipWebhook: false },
			organizationId: 1,
		},
		output: undefined,
	},
	'assets.updateThumbnail': {
		input: {
			path: { id: 1, filename: 'x' },
			query: { skipWebhook: false },
			body: {
				file: {
					base64: 'Zg==',
					filename: 'maintainx-fixture.bin',
					contentType: 'application/octet-stream',
				},
			},
			organizationId: 1,
		},
		output: {},
	},
	'assets.createStatus': {
		input: {
			path: { assetId: 1 },
			query: { skipWebhook: false },
			body: {},
			organizationId: 1,
		},
		output: {
			assetStatus: {
				id: 1,
				status: 'IGNORE',
				startedAt: '2024-01-01T00:00:00.000Z',
			},
		},
	},
	'assetStatuses.list': {
		input: {
			query: { cursor: 'x', limit: 1, assetId: [], sort: 'createdAt' },
			organizationIds: '1,2',
		},
		output: { assetStatuses: [], nextCursor: 'x', nextPageUrl: 'x' },
	},
	'assetStatuses.update': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			body: {},
			organizationId: 1,
		},
		output: { assetStatus: { id: 1, startedAt: '2024-01-01T00:00:00.000Z' } },
	},
	'assetCriticalities.list': {
		input: {
			query: { cursor: 'x', limit: 1, label: 'x', level: 1 },
			organizationIds: '1,2',
		},
		output: { assetCriticalities: [], nextCursor: 'x', nextPageUrl: 'x' },
	},
	'assetCriticalities.get': {
		input: { path: { id: 1 }, organizationId: 1 },
		output: { assetCriticality: { id: 1, label: 'x', level: 1 } },
	},
	'assetCustomStatuses.createAssetCustomStatusType': {
		input: {
			query: { skipWebhook: false },
			body: { baseAssetStatus: 'IGNORE', label: 'x' },
			organizationId: 1,
		},
		output: { id: 1 },
	},
	'assetCustomStatuses.list': {
		input: { query: { cursor: 'x', limit: 1 }, organizationIds: '1,2' },
		output: { assetCustomStatuses: [], nextCursor: 'x', nextPageUrl: 'x' },
	},
	'assetCustomStatuses.get': {
		input: { path: { id: 1 }, organizationId: 1 },
		output: { assetCustomStatus: { baseAssetStatus: 'IGNORE', label: 'x' } },
	},
	'assetCustomStatuses.update': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			body: { label: 'x' },
			organizationId: 1,
		},
		output: {},
	},
	'assetCustomStatuses.delete': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			organizationId: 1,
		},
		output: undefined,
	},
	'categories.create': {
		input: {
			query: { skipWebhook: false },
			body: { label: 'x' },
			organizationId: 1,
		},
		output: { id: 1 },
	},
	'categories.list': {
		input: { query: { cursor: 'x', limit: 1 }, organizationIds: '1,2' },
		output: { categories: [], nextCursor: 'x', nextPageUrl: 'x' },
	},
	'categories.get': {
		input: { path: { id: 1 }, organizationId: 1 },
		output: { category: { id: 1, label: 'x' } },
	},
	'categories.update': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			body: {},
			organizationId: 1,
		},
		output: { category: { label: 'x' } },
	},
	'categories.delete': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			organizationId: 1,
		},
		output: undefined,
	},
	'conversations.list': {
		input: {
			query: { cursor: 'x', limit: 1, type: [], onlyNamed: false },
			organizationIds: '1,2',
		},
		output: { conversations: [], nextCursor: 'x', nextPageUrl: 'x' },
	},
	'conversations.listMembers': {
		input: {
			path: { id: 'x' },
			query: { cursor: 'x', limit: 1 },
			organizationId: 1,
		},
		output: { members: [], nextCursor: 'x', nextPageUrl: 'x' },
	},
	'conversations.createMessageInConversation': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			body: { content: 'x' },
			organizationId: 1,
		},
		output: { id: 1 },
	},
	'versions.list': { input: {}, output: [] },
	'locations.create': {
		input: {
			query: { skipWebhook: false },
			body: { name: 'x' },
			organizationId: 1,
		},
		output: { id: 1 },
	},
	'locations.list': {
		input: {
			query: {
				cursor: 'x',
				limit: 1,
				name: 'x',
				customFieldName: [],
				expand: [],
			},
			organizationIds: '1,2',
		},
		output: { locations: [], nextCursor: 'x', nextPageUrl: 'x' },
	},
	'locations.getByExternalId': {
		input: { path: { externalId: 'x' }, organizationId: 1 },
		output: { location: { id: 1, name: 'x' } },
	},
	'locations.upsertByExternalId': {
		input: {
			path: { externalId: 'x' },
			query: { skipWebhook: false },
			body: {},
			organizationId: 1,
		},
		output: { location: { id: 1, name: 'x' } },
	},
	'locations.deleteByExternalId': {
		input: {
			path: { externalId: 'x' },
			query: { skipWebhook: false },
			organizationId: 1,
		},
		output: undefined,
	},
	'locations.get': {
		input: { path: { id: 1 }, organizationId: 1 },
		output: { location: { id: 1, name: 'x' } },
	},
	'locations.update': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			body: {},
			organizationId: 1,
		},
		output: { location: { id: 1, name: 'x' } },
	},
	'locations.delete': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			organizationId: 1,
		},
		output: undefined,
	},
	'locations.updateAttachment': {
		input: {
			path: { id: 1, filename: 'x' },
			query: { skipWebhook: false },
			body: {
				file: {
					base64: 'Zg==',
					filename: 'maintainx-fixture.bin',
					contentType: 'application/octet-stream',
				},
			},
			organizationId: 1,
		},
		output: {},
	},
	'locations.removeAttachment': {
		input: {
			path: { id: 1, filename: 'x' },
			query: { skipWebhook: false },
			organizationId: 1,
		},
		output: undefined,
	},
	'locations.updateThumbnail': {
		input: {
			path: { id: 1, filename: 'x' },
			query: { skipWebhook: false },
			body: {
				file: {
					base64: 'Zg==',
					filename: 'maintainx-fixture.bin',
					contentType: 'application/octet-stream',
				},
			},
			organizationId: 1,
		},
		output: {},
	},
	'maintenancePlans.create': {
		input: {
			query: { skipWebhook: false },
			body: {
				name: 'x',
				recurrence: { type: 'DAILY' },
				workOrderBlueprintId: 1,
				planningHorizon: { value: 1, unit: 'DAY' },
			},
			organizationId: 1,
		},
		output: { id: 1 },
	},
	'maintenancePlans.list': {
		input: { query: { cursor: 'x', limit: 1 }, organizationIds: '1,2' },
		output: { maintenancePlans: [], nextCursor: 'x', nextPageUrl: 'x' },
	},
	'maintenancePlans.createWorkOrderBlueprint': {
		input: {
			query: { skipWebhook: false },
			body: { title: 'x' },
			organizationId: 1,
		},
		output: { id: 1 },
	},
	'maintenancePlans.get': {
		input: { path: { id: 1 }, organizationId: 1 },
		output: {
			maintenancePlan: {
				id: 1,
				name: 'x',
				organizationId: 1,
				startDate: '2024-01-01T00:00:00.000Z',
				workOrderStartDatePadding: 1,
				workOrderStartDateOffset: { value: 1, unit: 'HOUR' },
				workOrderStartDateFixedDay: 1,
				blueprintEstimatedTime: 1,
				triggerType: 'CALENDAR',
				intervalStrategy: 'FIXED',
				recurrence: { type: 'DAILY' },
				planningHorizon: { value: 1, unit: 'DAY' },
				workOrderBlueprintId: 1,
				assets: [],
				intervals: [],
				nextCycleOccurrence: 1,
				nextScheduledWorkOrderDueDate: '2024-01-01T00:00:00.000Z',
				lastPlannedDueDate: '2024-01-01T00:00:00.000Z',
				nextWorkOrderGenerationAt: '2024-01-01T00:00:00.000Z',
				lastWorkOrderGeneratedAt: '2024-01-01T00:00:00.000Z',
				creatorId: 1,
				createdAt: '2024-01-01T00:00:00.000Z',
				updatedAt: '2024-01-01T00:00:00.000Z',
				archivedAt: '2024-01-01T00:00:00.000Z',
			},
		},
	},
	'maintenancePlans.update': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			body: {},
			organizationId: 1,
		},
		output: {
			maintenancePlan: {
				id: 1,
				name: 'x',
				organizationId: 1,
				startDate: '2024-01-01T00:00:00.000Z',
				workOrderStartDatePadding: 1,
				workOrderStartDateOffset: { value: 1, unit: 'HOUR' },
				workOrderStartDateFixedDay: 1,
				blueprintEstimatedTime: 1,
				triggerType: 'CALENDAR',
				intervalStrategy: 'FIXED',
				recurrence: { type: 'DAILY' },
				planningHorizon: { value: 1, unit: 'DAY' },
				workOrderBlueprintId: 1,
				assets: [],
				intervals: [],
				nextCycleOccurrence: 1,
				nextScheduledWorkOrderDueDate: '2024-01-01T00:00:00.000Z',
				lastPlannedDueDate: '2024-01-01T00:00:00.000Z',
				nextWorkOrderGenerationAt: '2024-01-01T00:00:00.000Z',
				lastWorkOrderGeneratedAt: '2024-01-01T00:00:00.000Z',
				creatorId: 1,
				createdAt: '2024-01-01T00:00:00.000Z',
				updatedAt: '2024-01-01T00:00:00.000Z',
				archivedAt: '2024-01-01T00:00:00.000Z',
			},
		},
	},
	'maintenancePlans.delete': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			organizationId: 1,
		},
		output: undefined,
	},
	'meterReadings.batchCreateMeterReadings': {
		input: { query: { skipWebhook: false }, body: [], organizationId: 1 },
		output: [],
	},
	'meterReadings.get': {
		input: { path: { id: 1 }, organizationId: 1 },
		output: { meterReading: { value: 1, meterId: 1, createdAt: 'x' } },
	},
	'meters.create': {
		input: {
			query: { skipWebhook: false },
			body: { name: 'x', unit: 'x' },
			organizationId: 1,
		},
		output: { id: 1 },
	},
	'meters.list': {
		input: {
			query: {
				cursor: 'x',
				limit: 1,
				measurementType: 'MANUAL',
				assets: [],
				expand: [],
			},
			organizationIds: '1,2',
		},
		output: { meters: [], nextCursor: 'x', nextPageUrl: 'x' },
	},
	'meters.get': {
		input: { path: { id: 1 }, query: { expand: [] }, organizationId: 1 },
		output: {
			meter: {
				id: 1,
				assetId: 1,
				locationId: 1,
				creatorId: 1,
				updaterId: 1,
				name: 'x',
				uuid: 'x',
				description: 'x',
				measurementType: 'MANUAL',
				readingFrequency: { type: 'SECONDLY' },
				unit: 'x',
				createdAt: 'x',
				updatedAt: 'x',
				deletedAt: '2024-01-01T00:00:00.000Z',
			},
		},
	},
	'meters.update': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			body: {},
			organizationId: 1,
		},
		output: { meter: { id: 1, name: 'x' } },
	},
	'meters.delete': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			organizationId: 1,
		},
		output: undefined,
	},
	'meterTriggers.create': {
		input: {
			query: { skipWebhook: false },
			body: {
				meterTrigger: {
					meterId: 1,
					amount: 1,
					condition: 'DECREMENTED_BY',
					name: 'x',
				},
			},
			organizationId: 1,
		},
		output: { id: 1 },
	},
	'meterTriggers.list': {
		input: {
			query: { cursor: 'x', limit: 1, meters: [] },
			organizationIds: '1,2',
		},
		output: { meterTriggers: [], nextCursor: 'x', nextPageUrl: 'x' },
	},
	'meterTriggers.get': {
		input: { path: { id: 1 }, query: { expand: [] }, organizationId: 1 },
		output: {
			meterTrigger: {
				id: 1,
				meterId: 1,
				organizationId: 1,
				amount: 1,
				condition: 'DECREMENTED_BY',
				createdAt: '2024-01-01T00:00:00.000Z',
				creatorId: 1,
				dataPoints: {},
				deletedAt: '2024-01-01T00:00:00.000Z',
				description: 'x',
				minDateForProcessing: '2024-01-01T00:00:00.000Z',
				name: 'x',
				nextTriggerValue: 1,
				period: 1,
				state: 'INACTIVE',
				updatedAt: '2024-01-01T00:00:00.000Z',
				workOrderTemplateId: 1,
			},
		},
	},
	'meterTriggers.update': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			body: {},
			organizationId: 1,
		},
		output: undefined,
	},
	'meterTriggers.delete': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			organizationId: 1,
		},
		output: undefined,
	},
	'meterTriggers.updateWorkOrderTemplatesThumbnail': {
		input: {
			path: { id: 1, filename: 'x' },
			query: { skipWebhook: false },
			body: {
				file: {
					base64: 'Zg==',
					filename: 'maintainx-fixture.bin',
					contentType: 'application/octet-stream',
				},
			},
			organizationId: 1,
		},
		output: {},
	},
	'meterTriggers.updateWorkOrderTemplate': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			body: {},
			organizationId: 1,
		},
		output: undefined,
	},
	'meterTriggers.updateWorkOrderTemplateAttachment': {
		input: {
			path: { id: 1, filename: 'x' },
			query: { skipWebhook: false },
			body: {
				file: {
					base64: 'Zg==',
					filename: 'maintainx-fixture.bin',
					contentType: 'application/octet-stream',
				},
			},
			organizationId: 1,
		},
		output: {},
	},
	'meterTriggers.removeWorkOrderTemplateAttachment': {
		input: {
			path: { id: 1, filename: 'x' },
			query: { skipWebhook: false },
			organizationId: 1,
		},
		output: undefined,
	},
	'manufacturers.list': {
		input: { query: { cursor: 'x', limit: 1 }, organizationIds: '1,2' },
		output: { manufacturers: [], nextCursor: 'x', nextPageUrl: 'x' },
	},
	'manufacturers.create': {
		input: {
			query: { skipWebhook: false },
			body: { name: 'x' },
			organizationId: 1,
		},
		output: { id: 1 },
	},
	'manufacturers.get': {
		input: { path: { id: 1 }, organizationId: 1 },
		output: { manufacturer: { id: 1, name: 'x' } },
	},
	'manufacturers.listModels': {
		input: { query: { cursor: 'x', limit: 1 }, organizationIds: '1,2' },
		output: { models: [], nextCursor: 'x', nextPageUrl: 'x' },
	},
	'manufacturers.createModel': {
		input: {
			query: { skipWebhook: false },
			body: { name: 'x', manufacturerId: 1 },
			organizationId: 1,
		},
		output: { id: 1 },
	},
	'manufacturers.getModel': {
		input: { path: { id: 1 }, organizationId: 1 },
		output: { model: { id: 1, name: 'x' } },
	},
	'organizations.list': {
		input: { query: { cursor: 'x', limit: 1 }, organizationId: 1 },
		output: { organizations: [], nextCursor: 'x', nextPageUrl: 'x' },
	},
	'parts.create': {
		input: {
			query: { skipWebhook: false },
			body: { name: 'x' },
			organizationId: 1,
		},
		output: { id: 1 },
	},
	'parts.list': {
		input: {
			query: {
				cursor: 'x',
				limit: 1,
				partNumber: [],
				'updatedAt[gte]': '2024-01-01T00:00:00.000Z',
				'updatedAt[lte]': '2024-01-01T00:00:00.000Z',
				'createdAt[gte]': '2024-01-01T00:00:00.000Z',
				'createdAt[lte]': '2024-01-01T00:00:00.000Z',
				customFieldName: [],
				sort: 'id',
				expand: [],
			},
			organizationIds: '1,2',
		},
		output: { parts: [], nextCursor: 'x', nextPageUrl: 'x' },
	},
	'parts.getByExternalId': {
		input: { path: { externalId: 'x' }, organizationId: 1 },
		output: {
			part: {
				id: 1,
				name: 'x',
				updatedAt: '2024-01-01T00:00:00.000Z',
				createdAt: '2024-01-01T00:00:00.000Z',
			},
		},
	},
	'parts.upsertByExternalId': {
		input: {
			path: { externalId: 'x' },
			query: { skipWebhook: false },
			body: {},
			organizationId: 1,
		},
		output: {
			part: {
				id: 1,
				name: 'x',
				updatedAt: '2024-01-01T00:00:00.000Z',
				createdAt: '2024-01-01T00:00:00.000Z',
			},
		},
	},
	'parts.deleteByExternalId': {
		input: {
			path: { externalId: 'x' },
			query: { skipWebhook: false },
			organizationId: 1,
		},
		output: undefined,
	},
	'parts.get': {
		input: { path: { id: 1 }, organizationId: 1 },
		output: {
			part: {
				id: 1,
				name: 'x',
				updatedAt: '2024-01-01T00:00:00.000Z',
				createdAt: '2024-01-01T00:00:00.000Z',
			},
		},
	},
	'parts.update': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			body: {},
			organizationId: 1,
		},
		output: { part: { id: 1, name: 'x' } },
	},
	'parts.delete': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			organizationId: 1,
		},
		output: undefined,
	},
	'parts.updateAttachment': {
		input: {
			path: { id: 1, filename: 'x' },
			query: { skipWebhook: false },
			body: {
				file: {
					base64: 'Zg==',
					filename: 'maintainx-fixture.bin',
					contentType: 'application/octet-stream',
				},
			},
			organizationId: 1,
		},
		output: {},
	},
	'parts.removeAttachment': {
		input: {
			path: { id: 1, filename: 'x' },
			query: { skipWebhook: false },
			organizationId: 1,
		},
		output: undefined,
	},
	'parts.updateThumbnail': {
		input: {
			path: { id: 1, filename: 'x' },
			query: { skipWebhook: false },
			body: {
				file: {
					base64: 'Zg==',
					filename: 'maintainx-fixture.bin',
					contentType: 'application/octet-stream',
				},
			},
			organizationId: 1,
		},
		output: {},
	},
	'partTransferRequests.create': {
		input: {
			query: { skipWebhook: false },
			body: { quantityRequested: 1, sourcePartId: 1, destinationPartId: 1 },
			organizationId: 1,
		},
		output: { id: 1 },
	},
	'partTransferRequests.list': {
		input: {
			query: { cursor: 'x', limit: 1, statuses: [] },
			organizationIds: '1,2',
		},
		output: { partTransferRequests: [], nextCursor: 'x', nextPageUrl: 'x' },
	},
	'partTransferRequests.get': {
		input: { path: { id: 1 }, organizationId: 1 },
		output: {
			partTransferRequest: {
				id: 1,
				destinationOrganizationId: 1,
				sourceOrganizationId: 1,
				sourcePartId: 1,
				destinationPartId: 1,
				quantityRequested: 1,
			},
		},
	},
	'partTransferRequests.update': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			body: { status: 'APPROVED' },
			organizationId: 1,
		},
		output: {
			partTransferRequest: {
				id: 1,
				destinationOrganizationId: 1,
				sourceOrganizationId: 1,
				sourcePartId: 1,
				destinationPartId: 1,
				quantityRequested: 1,
			},
		},
	},
	'purchaseOrders.create': {
		input: {
			query: { skipWebhook: false },
			body: { vendorId: 1, items: [] },
			organizationId: 1,
		},
		output: { id: 1, status: 'APPROVED', items: [] },
	},
	'purchaseOrders.list': {
		input: {
			query: {
				cursor: 'x',
				limit: 1,
				'updatedAt[gte]': '2024-01-01T00:00:00.000Z',
				'updatedAt[lte]': '2024-01-01T00:00:00.000Z',
				'createdAt[gte]': '2024-01-01T00:00:00.000Z',
				'createdAt[lte]': '2024-01-01T00:00:00.000Z',
				customFieldName: [],
				statuses: [],
				statusesV2: [],
				sort: 'id',
			},
			organizationIds: '1,2',
		},
		output: { purchaseOrders: [], nextCursor: 'x', nextPageUrl: 'x' },
	},
	'purchaseOrders.get': {
		input: { path: { id: 1 }, organizationId: 1 },
		output: {
			purchaseOrder: {
				id: 1,
				note: 'x',
				title: 'x',
				reviewNote: 'x',
				dueDate: 'x',
				creatorId: 1,
				vendorId: 1,
				autoGeneratedNumber: 1,
				overrideNumber: 'x',
				approverId: 1,
				approvalDate: 'x',
				createdAt: '2024-01-01T00:00:00.000Z',
				updatedAt: 'x',
				deletedAt: '2024-01-01T00:00:00.000Z',
				items: [],
				costs: [],
				thumbnail: {
					id: 1,
					mimeType: 'x',
					fileName: 'x',
					url: 'x',
					createdAt: '2024-01-01T00:00:00.000Z',
				},
				attachments: [],
				vendorContactIds: [],
				shippingAddress: {
					city: 'x',
					country: 'x',
					postalCode: 'x',
					state: 'x',
					street: 'x',
				},
				billingAddress: {
					city: 'x',
					country: 'x',
					postalCode: 'x',
					state: 'x',
					street: 'x',
				},
				extraFields: {},
				status: 'APPROVED',
			},
		},
	},
	'purchaseOrders.update': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			body: {},
			organizationId: 1,
		},
		output: { purchaseOrder: { id: 1, status: 'APPROVED', items: [] } },
	},
	'purchaseOrders.delete': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			organizationId: 1,
		},
		output: undefined,
	},
	'purchaseOrders.updateAttachment': {
		input: {
			path: { id: 1, filename: 'x' },
			query: { skipWebhook: false },
			body: {
				file: {
					base64: 'Zg==',
					filename: 'maintainx-fixture.bin',
					contentType: 'application/octet-stream',
				},
			},
			organizationId: 1,
		},
		output: {},
	},
	'purchaseOrders.removeAttachment': {
		input: {
			path: { id: 1, filename: 'x' },
			query: { skipWebhook: false },
			organizationId: 1,
		},
		output: undefined,
	},
	'purchaseOrders.createCommentOnPurchaseOrder': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			body: { content: 'x' },
			organizationId: 1,
		},
		output: { id: 1 },
	},
	'purchaseOrders.listComments': {
		input: {
			path: { id: 'x' },
			query: { cursor: 'x', limit: 1 },
			organizationId: 1,
		},
		output: { comments: [], nextCursor: 'x', nextPageUrl: 'x' },
	},
	'purchaseOrders.sendAsEmail': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			body: {},
			organizationId: 1,
		},
		output: {},
	},
	'purchaseOrders.fulfillFulfillment': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			body: { items: [] },
			organizationId: 1,
		},
		output: { purchaseOrder: { id: 1, status: 'APPROVED', items: [] } },
	},
	'purchaseOrders.updateStatus': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			body: { status: 'APPROVED' },
			organizationId: 1,
		},
		output: { purchaseOrder: { id: 1, status: 'APPROVED', items: [] } },
	},
	'purchaseOrders.updateThumbnail': {
		input: {
			path: { id: 1, filename: 'x' },
			query: { skipWebhook: false },
			body: {
				file: {
					base64: 'Zg==',
					filename: 'maintainx-fixture.bin',
					contentType: 'application/octet-stream',
				},
			},
			organizationId: 1,
		},
		output: {},
	},
	'procedureTemplates.create': {
		input: {
			query: { skipWebhook: false },
			body: { title: 'x', fields: [] },
			organizationId: 1,
		},
		output: { id: 1, fields: [] },
	},
	'procedureTemplates.list': {
		input: {
			query: { cursor: 'x', limit: 1, expand: [] },
			organizationIds: '1,2',
		},
		output: { procedureTemplates: [], nextCursor: 'x', nextPageUrl: 'x' },
	},
	'procedureTemplates.get': {
		input: { path: { id: 1 }, query: { expand: [] }, organizationId: 1 },
		output: {
			procedureTemplate: {
				id: 1,
				title: 'x',
				createdAt: '2024-01-01T00:00:00.000Z',
				deletedAt: '2024-01-01T00:00:00.000Z',
				updatedAt: '2024-01-01T00:00:00.000Z',
			},
		},
	},
	'procedureTemplates.update': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			body: {},
			organizationId: 1,
		},
		output: undefined,
	},
	'procedureTemplates.delete': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			organizationId: 1,
		},
		output: undefined,
	},
	'procedureTemplateRows.update': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			body: {},
			organizationId: 1,
		},
		output: { row: { id: 1, label: 'x', type: 'NUMBER' } },
	},
	'procedureTemplateRows.delete': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			organizationId: 1,
		},
		output: undefined,
	},
	'procedureTemplateRows.removeAttachment': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			organizationId: 1,
		},
		output: undefined,
	},
	'procedureTemplateRows.updateAttachment': {
		input: {
			path: { id: 1, filename: 'x' },
			query: { skipWebhook: false },
			body: {
				file: {
					base64: 'Zg==',
					filename: 'maintainx-fixture.bin',
					contentType: 'application/octet-stream',
				},
			},
			organizationId: 1,
		},
		output: {},
	},
	'subscriptionsWebhooks.createSubscription': {
		input: {
			query: { skipWebhook: false },
			body: { type: 'API_TOKEN_CREATED', url: 'x' },
			organizationId: 1,
		},
		output: { id: 1, status: 'VALID' },
	},
	'subscriptionsWebhooks.getSubscription': {
		input: { path: { id: 1 }, organizationId: 1 },
		output: {
			subscription: {
				id: 1,
				type: 'API_TOKEN_CREATED',
				url: 'x',
				status: 'VALID',
			},
		},
	},
	'subscriptionsWebhooks.updateSubscription': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			body: {},
			organizationId: 1,
		},
		output: {
			subscription: {
				id: 1,
				type: 'API_TOKEN_CREATED',
				url: 'x',
				status: 'VALID',
			},
		},
	},
	'subscriptionsWebhooks.removeSubscription': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			organizationId: 1,
		},
		output: undefined,
	},
	'subscriptionsWebhooks.getSecretInformation': {
		input: { path: { id: 1 }, organizationId: 1 },
		output: { secret: 'x' },
	},
	'teams.create': {
		input: {
			query: { skipWebhook: false },
			body: { name: 'x' },
			organizationId: 1,
		},
		output: { id: 1 },
	},
	'teams.list': {
		input: { query: { cursor: 'x', limit: 1 }, organizationIds: '1,2' },
		output: { teams: [], nextCursor: 'x', nextPageUrl: 'x' },
	},
	'teams.get': {
		input: { path: { id: 1 }, organizationId: 1 },
		output: { team: { id: 1, name: 'x', membersCount: 1 } },
	},
	'teams.update': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			body: {},
			organizationId: 1,
		},
		output: { team: { id: 1, name: 'x', membersCount: 1 } },
	},
	'teams.delete': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			organizationId: 1,
		},
		output: undefined,
	},
	'teams.addUserToTeam': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			body: { id: 1 },
			organizationId: 1,
		},
		output: { id: 1 },
	},
	'teams.listMembers': {
		input: {
			path: { id: 1 },
			query: { cursor: 'x', limit: 1 },
			organizationId: 1,
		},
		output: { members: [], nextCursor: 'x', nextPageUrl: 'x' },
	},
	'teams.updateMember': {
		input: {
			path: { teamId: 1, userId: 1 },
			query: { skipWebhook: false },
			body: {},
			organizationId: 1,
		},
		output: { member: { id: 1, teamRole: 'ADMIN' } },
	},
	'teams.removeUserFromTeam': {
		input: {
			path: { teamId: 1, userId: 1 },
			query: { skipWebhook: false },
			organizationId: 1,
		},
		output: undefined,
	},
	'users.create': {
		input: {
			query: { skipWebhook: false },
			body: { firstName: 'x', lastName: 'x' },
			organizationId: 1,
		},
		output: { id: 1 },
	},
	'users.list': {
		input: {
			query: {
				cursor: 'x',
				limit: 1,
				onlyAssignable: false,
				email: [],
				expand: [],
			},
			organizationIds: '1,2',
		},
		output: { users: [], nextCursor: 'x', nextPageUrl: 'x' },
	},
	'users.get': {
		input: { path: { id: 1 }, organizationId: 1 },
		output: { user: { id: 1, firstName: 'x', lastName: 'x' } },
	},
	'users.update': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			body: {},
			organizationId: 1,
		},
		output: { user: { id: 1 } },
	},
	'users.delete': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			organizationId: 1,
		},
		output: undefined,
	},
	'users.createDirectMessageToUser': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			body: { content: 'x' },
			organizationId: 1,
		},
		output: { conversationId: 1 },
	},
	'vendors.create': {
		input: {
			query: { skipWebhook: false },
			body: { name: 'x' },
			organizationId: 1,
		},
		output: { id: 1 },
	},
	'vendors.list': {
		input: {
			query: { cursor: 'x', limit: 1, customFieldName: [], expand: [] },
			organizationIds: '1,2',
		},
		output: { vendors: [], nextCursor: 'x', nextPageUrl: 'x' },
	},
	'vendors.get': {
		input: { path: { id: 1 }, organizationId: 1 },
		output: { vendor: { id: 1, name: 'x' } },
	},
	'vendors.update': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			body: {},
			organizationId: 1,
		},
		output: { vendor: { id: 1, name: 'x' } },
	},
	'vendors.delete': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			organizationId: 1,
		},
		output: undefined,
	},
	'vendors.updateAttachment': {
		input: {
			path: { id: 1, filename: 'x' },
			query: { skipWebhook: false },
			body: {
				file: {
					base64: 'Zg==',
					filename: 'maintainx-fixture.bin',
					contentType: 'application/octet-stream',
				},
			},
			organizationId: 1,
		},
		output: {},
	},
	'vendors.removeAttachment': {
		input: {
			path: { id: 1, filename: 'x' },
			query: { skipWebhook: false },
			organizationId: 1,
		},
		output: undefined,
	},
	'vendors.createContact': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			body: { name: 'x' },
			organizationId: 1,
		},
		output: {
			id: 1,
			name: 'x',
			role: 'x',
			email: 'x',
			phoneNumber: 'x',
			extension: 'x',
			vendorId: 1,
		},
	},
	'vendors.listContacts': {
		input: {
			path: { id: 1 },
			query: { cursor: 'x', limit: 1 },
			organizationId: 1,
		},
		output: { contacts: [], nextCursor: 'x', nextPageUrl: 'x' },
	},
	'vendors.getContact': {
		input: { path: { id: 1, contactId: 1 }, organizationId: 1 },
		output: {
			vendorContact: {
				id: 1,
				name: 'x',
				role: 'x',
				email: 'x',
				phoneNumber: 'x',
				extension: 'x',
				vendorId: 1,
			},
		},
	},
	'vendors.updateContact': {
		input: {
			path: { id: 1, contactId: 1 },
			query: { skipWebhook: false },
			body: {},
			organizationId: 1,
		},
		output: {
			contact: {
				id: 1,
				name: 'x',
				role: 'x',
				email: 'x',
				phoneNumber: 'x',
				extension: 'x',
				vendorId: 1,
			},
		},
	},
	'vendors.deleteContact': {
		input: {
			path: { id: 1, contactId: 1 },
			query: { skipWebhook: false },
			organizationId: 1,
		},
		output: undefined,
	},
	'vendors.updateThumbnail': {
		input: {
			path: { id: 1, filename: 'x' },
			query: { skipWebhook: false },
			body: {
				file: {
					base64: 'Zg==',
					filename: 'maintainx-fixture.bin',
					contentType: 'application/octet-stream',
				},
			},
			organizationId: 1,
		},
		output: {},
	},
	'workOrders.create': {
		input: {
			query: { skipWebhook: false },
			body: { title: 'x' },
			organizationId: 1,
		},
		output: { id: 1 },
	},
	'workOrders.list': {
		input: {
			query: {
				cursor: 'x',
				limit: 1,
				title: 'x',
				assets: [],
				notAssets: [],
				locations: [],
				notLocations: [],
				parts: [],
				notParts: [],
				vendors: [],
				notVendors: [],
				assignees: [],
				teams: [],
				categories: [],
				notCategories: [],
				priorities: [],
				statuses: [],
				partStatuses: [],
				parentSubWorkOrderTypes: [],
				show_upcoming: false,
				'updatedAt[gte]': '2024-01-01T00:00:00.000Z',
				'updatedAt[lte]': '2024-01-01T00:00:00.000Z',
				'createdAt[gte]': '2024-01-01T00:00:00.000Z',
				'createdAt[lte]': '2024-01-01T00:00:00.000Z',
				sortField: 'updatedAt',
				sort: 'updatedAt',
				expand: [],
			},
			organizationIds: '1,2',
		},
		output: { workOrders: [], nextCursor: 'x', nextPageUrl: 'x' },
	},
	'workOrders.getByExternalId': {
		input: {
			path: { externalId: 'x' },
			query: { expand: [] },
			organizationId: 1,
		},
		output: {
			workOrder: {
				updatedAt: '2024-01-01T00:00:00.000Z',
				status: 'OPEN',
				title: 'x',
				createdAt: '2024-01-01T00:00:00.000Z',
				creatorId: 1,
				id: 1,
				sequentialId: 1,
				organizationId: 1,
			},
		},
	},
	'workOrders.upsertByExternalId': {
		input: {
			path: { externalId: 'x' },
			query: { expand: [], skipWebhook: false },
			body: {},
			organizationId: 1,
		},
		output: {},
	},
	'workOrders.deleteByExternalId': {
		input: {
			path: { externalId: 'x' },
			query: { skipWebhook: false },
			organizationId: 1,
		},
		output: undefined,
	},
	'workOrders.get': {
		input: {
			path: { id: 1 },
			query: { expand: [], useSequentialId: false },
			organizationId: 1,
		},
		output: {
			workOrder: {
				updatedAt: '2024-01-01T00:00:00.000Z',
				status: 'OPEN',
				title: 'x',
				createdAt: '2024-01-01T00:00:00.000Z',
				creatorId: 1,
				id: 1,
				sequentialId: 1,
				organizationId: 1,
			},
		},
	},
	'workOrders.update': {
		input: {
			path: { id: 1 },
			query: { expand: [], skipWebhook: false },
			body: {},
			organizationId: 1,
		},
		output: {},
	},
	'workOrders.delete': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			organizationId: 1,
		},
		output: undefined,
	},
	'workOrders.updateAttachment': {
		input: {
			path: { id: 1, filename: 'x' },
			query: { skipWebhook: false },
			body: {
				file: {
					base64: 'Zg==',
					filename: 'maintainx-fixture.bin',
					contentType: 'application/octet-stream',
				},
			},
			organizationId: 1,
		},
		output: {},
	},
	'workOrders.removeAttachment': {
		input: {
			path: { id: 1, filename: 'x' },
			query: { skipWebhook: false },
			organizationId: 1,
		},
		output: undefined,
	},
	'workOrders.createCommentOnWorkOrder': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			body: { content: 'x' },
			organizationId: 1,
		},
		output: { id: 1 },
	},
	'workOrders.listComments': {
		input: {
			path: { id: 'x' },
			query: { cursor: 'x', limit: 1 },
			organizationId: 1,
		},
		output: { comments: [], nextCursor: 'x', nextPageUrl: 'x' },
	},
	'workOrders.createCostOnWorkOrder': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			body: { type: 'EXPENSE', costType: 'LABOR', costPerUnit: 1 },
			organizationId: 1,
		},
		output: { total: 1, id: 1 },
	},
	'workOrders.getCostsInformation': {
		input: { path: { id: 1 }, organizationId: 1 },
		output: { costs: { total: 1, rows: [] } },
	},
	'workOrders.sendAsEmail': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			body: {},
			organizationId: 1,
		},
		output: {},
	},
	'workOrders.updatePartStatus': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			body: { partStatus: 'NO_PARTS' },
			organizationId: 1,
		},
		output: {
			workOrder: {
				updatedAt: '2024-01-01T00:00:00.000Z',
				status: 'OPEN',
				title: 'x',
				createdAt: '2024-01-01T00:00:00.000Z',
				creatorId: 1,
				id: 1,
				sequentialId: 1,
				organizationId: 1,
			},
		},
	},
	'workOrders.detachProcedureFromWorkOrder': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			organizationId: 1,
		},
		output: undefined,
	},
	'workOrders.deleteProcedureFieldAttachment': {
		input: {
			path: { id: 1, index: 1 },
			query: { skipWebhook: false },
			organizationId: 1,
		},
		output: undefined,
	},
	'workOrders.updateProcedureFieldAttachment': {
		input: {
			path: { id: 1, index: 1, filename: 'x' },
			query: { skipWebhook: false },
			body: {
				file: {
					base64: 'Zg==',
					filename: 'maintainx-fixture.bin',
					contentType: 'application/octet-stream',
				},
			},
			organizationId: 1,
		},
		output: {},
	},
	'workOrders.updateStatus': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			body: { status: 'OPEN' },
			organizationId: 1,
		},
		output: {},
	},
	'workOrders.listSubWorkOrders': {
		input: {
			path: { id: 'x' },
			query: { cursor: 'x', limit: 1, expand: [] },
			organizationId: 1,
		},
		output: { subworkorders: [], nextCursor: 'x', nextPageUrl: 'x' },
	},
	'workOrders.updateThumbnail': {
		input: {
			path: { id: 1, filename: 'x' },
			query: { skipWebhook: false },
			body: {
				file: {
					base64: 'Zg==',
					filename: 'maintainx-fixture.bin',
					contentType: 'application/octet-stream',
				},
			},
			organizationId: 1,
		},
		output: {},
	},
	'workPermits.sign': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			body: { externalLinkUuid: 'x', signerName: 'x' },
		},
		output: {
			success: false,
			workPermit: { id: 1, status: 'x' },
			workOrder: { id: 1, blockedByWorkPermitReason: 'x' },
		},
	},
	'workRequests.create': {
		input: {
			query: { skipWebhook: false },
			body: { title: 'x' },
			organizationId: 1,
		},
		output: { id: 1 },
	},
	'workRequests.list': {
		input: {
			query: {
				cursor: 'x',
				limit: 1,
				title: 'x',
				assets: [],
				locations: [],
				priorities: [],
				statuses: [],
				expand: [],
			},
			organizationIds: '1,2',
		},
		output: { workRequests: [], nextCursor: 'x', nextPageUrl: 'x' },
	},
	'workRequests.getByExternalId': {
		input: {
			path: { externalId: 'x' },
			query: { expand: [] },
			organizationId: 1,
		},
		output: {
			workRequest: {
				id: 1,
				priority: 'NONE',
				title: 'x',
				requestStatus: 'PENDING',
			},
		},
	},
	'workRequests.upsertByExternalId': {
		input: {
			path: { externalId: 'x' },
			query: { skipWebhook: false },
			body: {},
			organizationId: 1,
		},
		output: {
			workRequest: {
				id: 1,
				title: 'x',
				priority: 'NONE',
				requestStatus: 'PENDING',
			},
		},
	},
	'workRequests.deleteByExternalId': {
		input: {
			path: { externalId: 'x' },
			query: { skipWebhook: false },
			organizationId: 1,
		},
		output: undefined,
	},
	'workRequests.get': {
		input: { path: { id: 1 }, query: { expand: [] }, organizationId: 1 },
		output: {
			workRequest: {
				id: 1,
				priority: 'NONE',
				title: 'x',
				requestStatus: 'PENDING',
			},
		},
	},
	'workRequests.delete': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			organizationId: 1,
		},
		output: undefined,
	},
	'workRequests.update': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			body: {},
			organizationId: 1,
		},
		output: {
			workRequest: {
				id: 1,
				title: 'x',
				priority: 'NONE',
				requestStatus: 'PENDING',
			},
		},
	},
	'workRequests.updateAttachment': {
		input: {
			path: { id: 1, filename: 'x' },
			query: { skipWebhook: false },
			body: {
				file: {
					base64: 'Zg==',
					filename: 'maintainx-fixture.bin',
					contentType: 'application/octet-stream',
				},
			},
			organizationId: 1,
		},
		output: {},
	},
	'workRequests.removeAttachment': {
		input: {
			path: { id: 1, filename: 'x' },
			query: { skipWebhook: false },
			organizationId: 1,
		},
		output: undefined,
	},
	'workRequests.updateThumbnail': {
		input: {
			path: { id: 1, filename: 'x' },
			query: { skipWebhook: false },
			body: {
				file: {
					base64: 'Zg==',
					filename: 'maintainx-fixture.bin',
					contentType: 'application/octet-stream',
				},
			},
			organizationId: 1,
		},
		output: {},
	},
	'users.setWorkShifts': {
		input: {
			query: { skipWebhook: false },
			body: { workShifts: [] },
			organizationId: 1,
		},
		output: undefined,
	},
	'customFields.create': {
		input: {
			path: { entity: 'assets' },
			query: { skipWebhook: false },
			body: { fields: [] },
			organizationId: 1,
		},
		output: [],
	},
	'customFields.get': {
		input: { path: { entity: 'assets' }, organizationIds: '1,2' },
		output: [],
	},
	'customFields.updateEditCustomField': {
		input: {
			path: { id: 1, entity: 'assets' },
			query: { skipWebhook: false },
			body: { field: {} },
			organizationId: 1,
		},
		output: undefined,
	},
	'customFields.delete': {
		input: {
			path: { id: 1, entity: 'assets' },
			query: { skipWebhook: false },
			organizationId: 1,
		},
		output: undefined,
	},
	'rootCauseAnalysisReports.list': {
		input: {
			query: {
				cursor: 'x',
				limit: 1,
				assets: [],
				statuses: [],
				creators: [],
				archived: false,
				createdAfter: '2024-01-01T00:00:00.000Z',
				createdBefore: '2024-01-01T00:00:00.000Z',
				expand: [],
			},
			organizationIds: '1,2',
		},
		output: { rootCauseAnalysisReports: [], nextCursor: 'x', nextPageUrl: 'x' },
	},
	'rootCauseAnalysisReports.get': {
		input: { path: { id: 1 }, query: { expand: [] }, organizationId: 1 },
		output: {
			rootCauseAnalysisReport: {
				id: 1,
				status: 'DONE',
				mainAssetId: 1,
				mainAssetStatusId: 1,
				createdAt: '2024-01-01T00:00:00.000Z',
				updatedAt: '2024-01-01T00:00:00.000Z',
				completedAt: '2024-01-01T00:00:00.000Z',
				incidentStartedAt: '2024-01-01T00:00:00.000Z',
				incidentEndedAt: '2024-01-01T00:00:00.000Z',
				incidentDuration: 1,
				repairTime: 1,
				notes: { text: 'x' },
				creatorId: 1,
				updaterId: 1,
				archivedAt: '2024-01-01T00:00:00.000Z',
				relatedAssetIds: [],
				workOrderIds: [],
			},
		},
	},
	'rotationSchedules.list': {
		input: { query: { cursor: 'x', limit: 1 }, organizationIds: '1,2' },
		output: { rotationSchedules: [], nextCursor: 'x', nextPageUrl: 'x' },
	},
	'rotationSchedules.create': {
		input: {
			query: { skipWebhook: false },
			body: {
				name: 'x',
				startDate: '2024-01-01T00:00:00.000Z',
				days: [{ dayIndex: 1, dayType: 'WORKING', seconds: 1 }],
				userIds: [],
			},
			organizationId: 1,
		},
		output: { id: 1 },
	},
	'rotationSchedules.get': {
		input: { path: { id: 1 }, organizationId: 1 },
		output: {
			rotationSchedule: {
				id: 1,
				organizationId: 1,
				name: 'x',
				startDate: '2024-01-01T00:00:00.000Z',
				days: [{ dayIndex: 1, dayType: 'WORKING', seconds: 1 }],
				isDefault: false,
				assignedUsersCount: 1,
			},
		},
	},
	'rotationSchedules.delete': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			organizationId: 1,
		},
		output: undefined,
	},
	'rotationSchedules.update': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			body: {},
			organizationId: 1,
		},
		output: {
			rotationSchedule: {
				id: 1,
				organizationId: 1,
				name: 'x',
				startDate: '2024-01-01T00:00:00.000Z',
				days: [{ dayIndex: 1, dayType: 'WORKING', seconds: 1 }],
				isDefault: false,
				assignedUsersCount: 1,
			},
		},
	},
	'rotationSchedules.listAssignedUsers': {
		input: {
			path: { id: 1 },
			query: { cursor: 'x', limit: 1 },
			organizationId: 1,
		},
		output: { assignedusers: [], nextCursor: 'x', nextPageUrl: 'x' },
	},
	'workRequestPortals.create': {
		input: {
			query: { skipWebhook: false },
			body: { title: 'x' },
			organizationId: 1,
		},
		output: { id: 1 },
	},
	'workRequestPortals.list': {
		input: { query: { cursor: 'x', limit: 1 }, organizationIds: '1,2' },
		output: { workRequestPortals: [], nextCursor: 'x', nextPageUrl: 'x' },
	},
	'workRequestPortals.get': {
		input: { path: { id: 1 }, organizationId: 1 },
		output: { workRequestPortal: { id: 1 } },
	},
	'workRequestPortals.update': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			body: {},
			organizationId: 1,
		},
		output: { workRequestPortal: { id: 1, title: 'x' } },
	},
	'workRequestPortals.delete': {
		input: {
			path: { id: 1 },
			query: { skipWebhook: false },
			organizationId: 1,
		},
		output: undefined,
	},
	'customers.list': {
		input: {
			query: { cursor: 'x', limit: 1, expand: [] },
			organizationIds: '1,2',
		},
		output: { customers: [], nextCursor: 'x', nextPageUrl: 'x' },
	},
	'customers.create': {
		input: { body: { name: 'x' }, organizationId: 1 },
		output: { id: 1 },
	},
	'customers.get': {
		input: { path: { id: 1 }, organizationId: 1 },
		output: {
			customer: {
				id: 1,
				name: 'x',
				description: 'x',
				archivedAt: '2024-01-01T00:00:00.000Z',
				createdAt: '2024-01-01T00:00:00.000Z',
				updatedAt: '2024-01-01T00:00:00.000Z',
				extraFields: {},
			},
		},
	},
	'customers.update': {
		input: { path: { id: 1 }, body: {}, organizationId: 1 },
		output: {
			customer: {
				id: 1,
				name: 'x',
				description: 'x',
				archivedAt: '2024-01-01T00:00:00.000Z',
				createdAt: '2024-01-01T00:00:00.000Z',
				updatedAt: '2024-01-01T00:00:00.000Z',
				extraFields: {},
			},
		},
	},
} as const satisfies {
	[K in keyof typeof MaintainxEndpointInputSchemas]: {
		input: z.infer<(typeof MaintainxEndpointInputSchemas)[K]>;
		output: z.infer<(typeof MaintainxEndpointOutputSchemas)[K]>;
	};
};
