// Generated with endpoints/operation-types.ts from MicrosoftIntune's OpenAPI spec:
// one entry per operation in microsoftintune-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { microsoftintuneSchemaEntry } from './openapi-schema';
import { createMicrosoftIntuneOperation as op } from './operations';

export const microsoftintuneEndpointsNested = {
	detectedApps: {
		create: op('detectedApps.create'),
		delete: op('detectedApps.delete'),
		get: op('detectedApps.get'),
		list: op('detectedApps.list'),
		listManagedDevices: op('detectedApps.listManagedDevices'),
		update: op('detectedApps.update'),
	},
	deviceCompliancePolicies: {
		assign: op('deviceCompliancePolicies.assign'),
		get: op('deviceCompliancePolicies.get'),
		list: op('deviceCompliancePolicies.list'),
	},
	deviceConfigurations: {
		assign: op('deviceConfigurations.assign'),
		get: op('deviceConfigurations.get'),
		list: op('deviceConfigurations.list'),
	},
	deviceEnrollmentConfigurations: {
		assign: op('deviceEnrollmentConfigurations.assign'),
		get: op('deviceEnrollmentConfigurations.get'),
		list: op('deviceEnrollmentConfigurations.list'),
	},
	managedDevices: {
		create: op('managedDevices.create'),
		delete: op('managedDevices.delete'),
		get: op('managedDevices.get'),
		list: op('managedDevices.list'),
		rebootNow: op('managedDevices.rebootNow'),
		retire: op('managedDevices.retire'),
		syncDevice: op('managedDevices.syncDevice'),
		update: op('managedDevices.update'),
		wipe: op('managedDevices.wipe'),
	},
	mobileAppConfigurations: {
		assign: op('mobileAppConfigurations.assign'),
		get: op('mobileAppConfigurations.get'),
		list: op('mobileAppConfigurations.list'),
	},
	mobileApps: {
		assign: op('mobileApps.assign'),
		get: op('mobileApps.get'),
		list: op('mobileApps.list'),
	},
	notificationMessageTemplates: {
		create: op('notificationMessageTemplates.create'),
		delete: op('notificationMessageTemplates.delete'),
		get: op('notificationMessageTemplates.get'),
		list: op('notificationMessageTemplates.list'),
		update: op('notificationMessageTemplates.update'),
	},
	windowsAutopilotDeviceIdentities: {
		create: op('windowsAutopilotDeviceIdentities.create'),
		delete: op('windowsAutopilotDeviceIdentities.delete'),
		get: op('windowsAutopilotDeviceIdentities.get'),
		list: op('windowsAutopilotDeviceIdentities.list'),
	},
} as const;

export const microsoftintuneEndpointSchemas = {
	'detectedApps.create': microsoftintuneSchemaEntry('detectedApps.create'),
	'detectedApps.delete': microsoftintuneSchemaEntry('detectedApps.delete'),
	'detectedApps.get': microsoftintuneSchemaEntry('detectedApps.get'),
	'detectedApps.list': microsoftintuneSchemaEntry('detectedApps.list'),
	'detectedApps.listManagedDevices': microsoftintuneSchemaEntry(
		'detectedApps.listManagedDevices',
	),
	'detectedApps.update': microsoftintuneSchemaEntry('detectedApps.update'),
	'deviceCompliancePolicies.assign': microsoftintuneSchemaEntry(
		'deviceCompliancePolicies.assign',
	),
	'deviceCompliancePolicies.get': microsoftintuneSchemaEntry(
		'deviceCompliancePolicies.get',
	),
	'deviceCompliancePolicies.list': microsoftintuneSchemaEntry(
		'deviceCompliancePolicies.list',
	),
	'deviceConfigurations.assign': microsoftintuneSchemaEntry(
		'deviceConfigurations.assign',
	),
	'deviceConfigurations.get': microsoftintuneSchemaEntry(
		'deviceConfigurations.get',
	),
	'deviceConfigurations.list': microsoftintuneSchemaEntry(
		'deviceConfigurations.list',
	),
	'deviceEnrollmentConfigurations.assign': microsoftintuneSchemaEntry(
		'deviceEnrollmentConfigurations.assign',
	),
	'deviceEnrollmentConfigurations.get': microsoftintuneSchemaEntry(
		'deviceEnrollmentConfigurations.get',
	),
	'deviceEnrollmentConfigurations.list': microsoftintuneSchemaEntry(
		'deviceEnrollmentConfigurations.list',
	),
	'managedDevices.create': microsoftintuneSchemaEntry('managedDevices.create'),
	'managedDevices.delete': microsoftintuneSchemaEntry('managedDevices.delete'),
	'managedDevices.get': microsoftintuneSchemaEntry('managedDevices.get'),
	'managedDevices.list': microsoftintuneSchemaEntry('managedDevices.list'),
	'managedDevices.rebootNow': microsoftintuneSchemaEntry(
		'managedDevices.rebootNow',
	),
	'managedDevices.retire': microsoftintuneSchemaEntry('managedDevices.retire'),
	'managedDevices.syncDevice': microsoftintuneSchemaEntry(
		'managedDevices.syncDevice',
	),
	'managedDevices.update': microsoftintuneSchemaEntry('managedDevices.update'),
	'managedDevices.wipe': microsoftintuneSchemaEntry('managedDevices.wipe'),
	'mobileAppConfigurations.assign': microsoftintuneSchemaEntry(
		'mobileAppConfigurations.assign',
	),
	'mobileAppConfigurations.get': microsoftintuneSchemaEntry(
		'mobileAppConfigurations.get',
	),
	'mobileAppConfigurations.list': microsoftintuneSchemaEntry(
		'mobileAppConfigurations.list',
	),
	'mobileApps.assign': microsoftintuneSchemaEntry('mobileApps.assign'),
	'mobileApps.get': microsoftintuneSchemaEntry('mobileApps.get'),
	'mobileApps.list': microsoftintuneSchemaEntry('mobileApps.list'),
	'notificationMessageTemplates.create': microsoftintuneSchemaEntry(
		'notificationMessageTemplates.create',
	),
	'notificationMessageTemplates.delete': microsoftintuneSchemaEntry(
		'notificationMessageTemplates.delete',
	),
	'notificationMessageTemplates.get': microsoftintuneSchemaEntry(
		'notificationMessageTemplates.get',
	),
	'notificationMessageTemplates.list': microsoftintuneSchemaEntry(
		'notificationMessageTemplates.list',
	),
	'notificationMessageTemplates.update': microsoftintuneSchemaEntry(
		'notificationMessageTemplates.update',
	),
	'windowsAutopilotDeviceIdentities.create': microsoftintuneSchemaEntry(
		'windowsAutopilotDeviceIdentities.create',
	),
	'windowsAutopilotDeviceIdentities.delete': microsoftintuneSchemaEntry(
		'windowsAutopilotDeviceIdentities.delete',
	),
	'windowsAutopilotDeviceIdentities.get': microsoftintuneSchemaEntry(
		'windowsAutopilotDeviceIdentities.get',
	),
	'windowsAutopilotDeviceIdentities.list': microsoftintuneSchemaEntry(
		'windowsAutopilotDeviceIdentities.list',
	),
} satisfies RequiredPluginEndpointSchemas<
	typeof microsoftintuneEndpointsNested
>;

export const microsoftintuneEndpointMeta = {
	'detectedApps.create': {
		riskLevel: 'write',
		description:
			'Create new navigation property to detectedApps for deviceManagement.',
	},
	'detectedApps.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete navigation property detectedApps for deviceManagement.',
	},
	'detectedApps.get': {
		riskLevel: 'read',
		description: 'Get detectedApps from deviceManagement.',
	},
	'detectedApps.list': {
		riskLevel: 'read',
		description: 'Get detectedApps from deviceManagement.',
	},
	'detectedApps.listManagedDevices': {
		riskLevel: 'read',
		description: 'Get managedDevices from deviceManagement.',
	},
	'detectedApps.update': {
		riskLevel: 'write',
		description:
			'Update the navigation property detectedApps in deviceManagement.',
	},
	'deviceCompliancePolicies.assign': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Invoke action assign.',
	},
	'deviceCompliancePolicies.get': {
		riskLevel: 'read',
		description: 'Get deviceCompliancePolicies from deviceManagement.',
	},
	'deviceCompliancePolicies.list': {
		riskLevel: 'read',
		description: 'Get deviceCompliancePolicies from deviceManagement.',
	},
	'deviceConfigurations.assign': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Invoke action assign.',
	},
	'deviceConfigurations.get': {
		riskLevel: 'read',
		description: 'Get deviceConfigurations from deviceManagement.',
	},
	'deviceConfigurations.list': {
		riskLevel: 'read',
		description: 'Get deviceConfigurations from deviceManagement.',
	},
	'deviceEnrollmentConfigurations.assign': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Invoke action assign.',
	},
	'deviceEnrollmentConfigurations.get': {
		riskLevel: 'read',
		description: 'Get deviceEnrollmentConfigurations from deviceManagement.',
	},
	'deviceEnrollmentConfigurations.list': {
		riskLevel: 'read',
		description: 'Get deviceEnrollmentConfigurations from deviceManagement.',
	},
	'managedDevices.create': {
		riskLevel: 'write',
		description:
			'Create new navigation property to managedDevices for deviceManagement.',
	},
	'managedDevices.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete navigation property managedDevices for deviceManagement.',
	},
	'managedDevices.get': {
		riskLevel: 'read',
		description: 'Get managedDevices from deviceManagement.',
	},
	'managedDevices.list': {
		riskLevel: 'read',
		description: 'Get managedDevices from deviceManagement.',
	},
	'managedDevices.rebootNow': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Invoke action rebootNow.',
	},
	'managedDevices.retire': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Invoke action retire.',
	},
	'managedDevices.syncDevice': {
		riskLevel: 'write',
		description: 'Invoke action syncDevice.',
	},
	'managedDevices.update': {
		riskLevel: 'write',
		description:
			'Update the navigation property managedDevices in deviceManagement.',
	},
	'managedDevices.wipe': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Invoke action wipe in Microsoft Intune using the documented API.',
	},
	'mobileAppConfigurations.assign': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Invoke action assign.',
	},
	'mobileAppConfigurations.get': {
		riskLevel: 'read',
		description: 'Get mobileAppConfigurations from deviceAppManagement.',
	},
	'mobileAppConfigurations.list': {
		riskLevel: 'read',
		description: 'Get mobileAppConfigurations from deviceAppManagement.',
	},
	'mobileApps.assign': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Invoke action assign.',
	},
	'mobileApps.get': {
		riskLevel: 'read',
		description: 'Get mobileApps from deviceAppManagement.',
	},
	'mobileApps.list': {
		riskLevel: 'read',
		description: 'Get mobileApps from deviceAppManagement.',
	},
	'notificationMessageTemplates.create': {
		riskLevel: 'write',
		description:
			'Create new navigation property to notificationMessageTemplates for deviceManagement.',
	},
	'notificationMessageTemplates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete navigation property notificationMessageTemplates for deviceManagement.',
	},
	'notificationMessageTemplates.get': {
		riskLevel: 'read',
		description: 'Get notificationMessageTemplates from deviceManagement.',
	},
	'notificationMessageTemplates.list': {
		riskLevel: 'read',
		description: 'Get notificationMessageTemplates from deviceManagement.',
	},
	'notificationMessageTemplates.update': {
		riskLevel: 'write',
		description:
			'Update the navigation property notificationMessageTemplates in deviceManagement.',
	},
	'windowsAutopilotDeviceIdentities.create': {
		riskLevel: 'write',
		description:
			'Create new navigation property to windowsAutopilotDeviceIdentities for deviceManagement.',
	},
	'windowsAutopilotDeviceIdentities.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete navigation property windowsAutopilotDeviceIdentities for deviceManagement.',
	},
	'windowsAutopilotDeviceIdentities.get': {
		riskLevel: 'read',
		description: 'Get windowsAutopilotDeviceIdentities from deviceManagement.',
	},
	'windowsAutopilotDeviceIdentities.list': {
		riskLevel: 'read',
		description: 'Get windowsAutopilotDeviceIdentities from deviceManagement.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof microsoftintuneEndpointsNested
>;
