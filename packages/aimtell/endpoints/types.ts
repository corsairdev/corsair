import type { z } from 'zod';
import { endpointSchemas } from './catalog';
export const EndpointInputSchemas = {
	'analytics.getBySite': endpointSchemas['analytics.getBySite'].input,
	'analytics.getAll': endpointSchemas['analytics.getAll'].input,
	'notificationLogs.list': endpointSchemas['notificationLogs.list'].input,
	'attributeLogs.list': endpointSchemas['attributeLogs.list'].input,
	'pageviewLogs.list': endpointSchemas['pageviewLogs.list'].input,
	'eventLogs.list': endpointSchemas['eventLogs.list'].input,
	'aliasLogs.list': endpointSchemas['aliasLogs.list'].input,
	'pixels.create': endpointSchemas['pixels.create'].input,
	'pixels.list': endpointSchemas['pixels.list'].input,
	'pixels.get': endpointSchemas['pixels.get'].input,
	'pixels.update': endpointSchemas['pixels.update'].input,
	'pixels.delete': endpointSchemas['pixels.delete'].input,
	'prompts.create': endpointSchemas['prompts.create'].input,
	'prompts.get': endpointSchemas['prompts.get'].input,
	'prompts.update': endpointSchemas['prompts.update'].input,
	'prompts.delete': endpointSchemas['prompts.delete'].input,
	'prompts.list': endpointSchemas['prompts.list'].input,
	'promptConditions.create': endpointSchemas['promptConditions.create'].input,
	'promptConditions.get': endpointSchemas['promptConditions.get'].input,
	'promptConditions.update': endpointSchemas['promptConditions.update'].input,
	'promptConditions.delete': endpointSchemas['promptConditions.delete'].input,
	'promptConditions.list': endpointSchemas['promptConditions.list'].input,
	'promptConditions.getDefault':
		endpointSchemas['promptConditions.getDefault'].input,
	'users.getCurrent': endpointSchemas['users.getCurrent'].input,
	'users.updateCurrent': endpointSchemas['users.updateCurrent'].input,
	'notifications.send': endpointSchemas['notifications.send'].input,
	'manualCampaigns.create': endpointSchemas['manualCampaigns.create'].input,
	'manualCampaigns.get': endpointSchemas['manualCampaigns.get'].input,
	'manualCampaigns.update': endpointSchemas['manualCampaigns.update'].input,
	'manualCampaigns.delete': endpointSchemas['manualCampaigns.delete'].input,
	'manualCampaigns.list': endpointSchemas['manualCampaigns.list'].input,
	'manualCampaigns.listClicks':
		endpointSchemas['manualCampaigns.listClicks'].input,
	'manualCampaigns.getDailyResults':
		endpointSchemas['manualCampaigns.getDailyResults'].input,
	'manualCampaigns.listShares':
		endpointSchemas['manualCampaigns.listShares'].input,
	'manualCampaigns.share': endpointSchemas['manualCampaigns.share'].input,
	'triggeredCampaigns.create':
		endpointSchemas['triggeredCampaigns.create'].input,
	'triggeredCampaigns.get': endpointSchemas['triggeredCampaigns.get'].input,
	'triggeredCampaigns.update':
		endpointSchemas['triggeredCampaigns.update'].input,
	'triggeredCampaigns.delete':
		endpointSchemas['triggeredCampaigns.delete'].input,
	'triggeredCampaigns.list': endpointSchemas['triggeredCampaigns.list'].input,
	'triggeredCampaigns.getDailyResults':
		endpointSchemas['triggeredCampaigns.getDailyResults'].input,
	'triggeredCampaigns.listShares':
		endpointSchemas['triggeredCampaigns.listShares'].input,
	'triggeredCampaigns.share': endpointSchemas['triggeredCampaigns.share'].input,
	'rssCampaigns.create': endpointSchemas['rssCampaigns.create'].input,
	'rssCampaigns.get': endpointSchemas['rssCampaigns.get'].input,
	'rssCampaigns.update': endpointSchemas['rssCampaigns.update'].input,
	'rssCampaigns.delete': endpointSchemas['rssCampaigns.delete'].input,
	'rssCampaigns.list': endpointSchemas['rssCampaigns.list'].input,
	'rssCampaigns.getDailyResults':
		endpointSchemas['rssCampaigns.getDailyResults'].input,
	'rssCampaigns.listShares': endpointSchemas['rssCampaigns.listShares'].input,
	'rssCampaigns.share': endpointSchemas['rssCampaigns.share'].input,
	'welcomeCampaigns.get': endpointSchemas['welcomeCampaigns.get'].input,
	'welcomeCampaigns.upsert': endpointSchemas['welcomeCampaigns.upsert'].input,
	'welcomeCampaigns.getDailyResults':
		endpointSchemas['welcomeCampaigns.getDailyResults'].input,
	'apiCampaigns.list': endpointSchemas['apiCampaigns.list'].input,
	'apiCampaigns.getDailyResults':
		endpointSchemas['apiCampaigns.getDailyResults'].input,
	'segments.create': endpointSchemas['segments.create'].input,
	'segments.get': endpointSchemas['segments.get'].input,
	'segments.update': endpointSchemas['segments.update'].input,
	'segments.delete': endpointSchemas['segments.delete'].input,
	'segments.list': endpointSchemas['segments.list'].input,
	'segments.getDailyCounts': endpointSchemas['segments.getDailyCounts'].input,
	'segments.listShares': endpointSchemas['segments.listShares'].input,
	'segments.share': endpointSchemas['segments.share'].input,
	'subscribers.list': endpointSchemas['subscribers.list'].input,
	'subscribers.track': endpointSchemas['subscribers.track'].input,
	'websites.create': endpointSchemas['websites.create'].input,
	'websites.list': endpointSchemas['websites.list'].input,
	'websites.get': endpointSchemas['websites.get'].input,
	'websites.update': endpointSchemas['websites.update'].input,
	'websites.delete': endpointSchemas['websites.delete'].input,
	'websitePermissions.list': endpointSchemas['websitePermissions.list'].input,
	'websitePermissions.grant': endpointSchemas['websitePermissions.grant'].input,
	'websitePermissions.revoke':
		endpointSchemas['websitePermissions.revoke'].input,
	'websiteSettings.get': endpointSchemas['websiteSettings.get'].input,
	'websiteSettings.update': endpointSchemas['websiteSettings.update'].input,
	'websiteCode.get': endpointSchemas['websiteCode.get'].input,
	'websiteKeys.list': endpointSchemas['websiteKeys.list'].input,
	'websiteVariables.list': endpointSchemas['websiteVariables.list'].input,
	'websiteVariables.upsert': endpointSchemas['websiteVariables.upsert'].input,
	'websiteVariables.delete': endpointSchemas['websiteVariables.delete'].input,
};
export const EndpointOutputSchemas = {
	'analytics.getBySite': endpointSchemas['analytics.getBySite'].output,
	'analytics.getAll': endpointSchemas['analytics.getAll'].output,
	'notificationLogs.list': endpointSchemas['notificationLogs.list'].output,
	'attributeLogs.list': endpointSchemas['attributeLogs.list'].output,
	'pageviewLogs.list': endpointSchemas['pageviewLogs.list'].output,
	'eventLogs.list': endpointSchemas['eventLogs.list'].output,
	'aliasLogs.list': endpointSchemas['aliasLogs.list'].output,
	'pixels.create': endpointSchemas['pixels.create'].output,
	'pixels.list': endpointSchemas['pixels.list'].output,
	'pixels.get': endpointSchemas['pixels.get'].output,
	'pixels.update': endpointSchemas['pixels.update'].output,
	'pixels.delete': endpointSchemas['pixels.delete'].output,
	'prompts.create': endpointSchemas['prompts.create'].output,
	'prompts.get': endpointSchemas['prompts.get'].output,
	'prompts.update': endpointSchemas['prompts.update'].output,
	'prompts.delete': endpointSchemas['prompts.delete'].output,
	'prompts.list': endpointSchemas['prompts.list'].output,
	'promptConditions.create': endpointSchemas['promptConditions.create'].output,
	'promptConditions.get': endpointSchemas['promptConditions.get'].output,
	'promptConditions.update': endpointSchemas['promptConditions.update'].output,
	'promptConditions.delete': endpointSchemas['promptConditions.delete'].output,
	'promptConditions.list': endpointSchemas['promptConditions.list'].output,
	'promptConditions.getDefault':
		endpointSchemas['promptConditions.getDefault'].output,
	'users.getCurrent': endpointSchemas['users.getCurrent'].output,
	'users.updateCurrent': endpointSchemas['users.updateCurrent'].output,
	'notifications.send': endpointSchemas['notifications.send'].output,
	'manualCampaigns.create': endpointSchemas['manualCampaigns.create'].output,
	'manualCampaigns.get': endpointSchemas['manualCampaigns.get'].output,
	'manualCampaigns.update': endpointSchemas['manualCampaigns.update'].output,
	'manualCampaigns.delete': endpointSchemas['manualCampaigns.delete'].output,
	'manualCampaigns.list': endpointSchemas['manualCampaigns.list'].output,
	'manualCampaigns.listClicks':
		endpointSchemas['manualCampaigns.listClicks'].output,
	'manualCampaigns.getDailyResults':
		endpointSchemas['manualCampaigns.getDailyResults'].output,
	'manualCampaigns.listShares':
		endpointSchemas['manualCampaigns.listShares'].output,
	'manualCampaigns.share': endpointSchemas['manualCampaigns.share'].output,
	'triggeredCampaigns.create':
		endpointSchemas['triggeredCampaigns.create'].output,
	'triggeredCampaigns.get': endpointSchemas['triggeredCampaigns.get'].output,
	'triggeredCampaigns.update':
		endpointSchemas['triggeredCampaigns.update'].output,
	'triggeredCampaigns.delete':
		endpointSchemas['triggeredCampaigns.delete'].output,
	'triggeredCampaigns.list': endpointSchemas['triggeredCampaigns.list'].output,
	'triggeredCampaigns.getDailyResults':
		endpointSchemas['triggeredCampaigns.getDailyResults'].output,
	'triggeredCampaigns.listShares':
		endpointSchemas['triggeredCampaigns.listShares'].output,
	'triggeredCampaigns.share':
		endpointSchemas['triggeredCampaigns.share'].output,
	'rssCampaigns.create': endpointSchemas['rssCampaigns.create'].output,
	'rssCampaigns.get': endpointSchemas['rssCampaigns.get'].output,
	'rssCampaigns.update': endpointSchemas['rssCampaigns.update'].output,
	'rssCampaigns.delete': endpointSchemas['rssCampaigns.delete'].output,
	'rssCampaigns.list': endpointSchemas['rssCampaigns.list'].output,
	'rssCampaigns.getDailyResults':
		endpointSchemas['rssCampaigns.getDailyResults'].output,
	'rssCampaigns.listShares': endpointSchemas['rssCampaigns.listShares'].output,
	'rssCampaigns.share': endpointSchemas['rssCampaigns.share'].output,
	'welcomeCampaigns.get': endpointSchemas['welcomeCampaigns.get'].output,
	'welcomeCampaigns.upsert': endpointSchemas['welcomeCampaigns.upsert'].output,
	'welcomeCampaigns.getDailyResults':
		endpointSchemas['welcomeCampaigns.getDailyResults'].output,
	'apiCampaigns.list': endpointSchemas['apiCampaigns.list'].output,
	'apiCampaigns.getDailyResults':
		endpointSchemas['apiCampaigns.getDailyResults'].output,
	'segments.create': endpointSchemas['segments.create'].output,
	'segments.get': endpointSchemas['segments.get'].output,
	'segments.update': endpointSchemas['segments.update'].output,
	'segments.delete': endpointSchemas['segments.delete'].output,
	'segments.list': endpointSchemas['segments.list'].output,
	'segments.getDailyCounts': endpointSchemas['segments.getDailyCounts'].output,
	'segments.listShares': endpointSchemas['segments.listShares'].output,
	'segments.share': endpointSchemas['segments.share'].output,
	'subscribers.list': endpointSchemas['subscribers.list'].output,
	'subscribers.track': endpointSchemas['subscribers.track'].output,
	'websites.create': endpointSchemas['websites.create'].output,
	'websites.list': endpointSchemas['websites.list'].output,
	'websites.get': endpointSchemas['websites.get'].output,
	'websites.update': endpointSchemas['websites.update'].output,
	'websites.delete': endpointSchemas['websites.delete'].output,
	'websitePermissions.list': endpointSchemas['websitePermissions.list'].output,
	'websitePermissions.grant':
		endpointSchemas['websitePermissions.grant'].output,
	'websitePermissions.revoke':
		endpointSchemas['websitePermissions.revoke'].output,
	'websiteSettings.get': endpointSchemas['websiteSettings.get'].output,
	'websiteSettings.update': endpointSchemas['websiteSettings.update'].output,
	'websiteCode.get': endpointSchemas['websiteCode.get'].output,
	'websiteKeys.list': endpointSchemas['websiteKeys.list'].output,
	'websiteVariables.list': endpointSchemas['websiteVariables.list'].output,
	'websiteVariables.upsert': endpointSchemas['websiteVariables.upsert'].output,
	'websiteVariables.delete': endpointSchemas['websiteVariables.delete'].output,
};
export type AimtellOperationId = keyof typeof EndpointInputSchemas;
export type AimtellEndpointInputs = {
	[K in AimtellOperationId]: z.input<(typeof EndpointInputSchemas)[K]>;
};
export type AimtellEndpointOutputs = {
	[K in AimtellOperationId]: z.output<(typeof EndpointOutputSchemas)[K]>;
};
