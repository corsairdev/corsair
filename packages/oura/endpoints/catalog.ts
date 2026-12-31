import type { RequiredPluginEndpointSchemas } from 'corsair/core';
import { Profile, Summary } from './index';
import { operation } from './operation';
import { operations } from './routes';

export const ouraEndpointsNested = {
	dailyActivity: {
		get: operation('dailyActivity.get'),
		list: Summary.getActivity,
	},
	dailyCardiovascularAge: {
		get: operation('dailyCardiovascularAge.get'),
		list: operation('dailyCardiovascularAge.list'),
	},
	dailyReadiness: {
		get: operation('dailyReadiness.get'),
		list: Summary.getReadiness,
	},
	dailyResilience: {
		get: operation('dailyResilience.get'),
		list: operation('dailyResilience.list'),
	},
	dailySleep: {
		get: operation('dailySleep.get'),
		list: Summary.getSleep,
	},
	dailySpO2: {
		get: operation('dailySpO2.get'),
		list: operation('dailySpO2.list'),
	},
	dailyStress: {
		get: operation('dailyStress.get'),
		list: operation('dailyStress.list'),
	},
	enhancedTag: {
		get: operation('enhancedTag.get'),
		list: operation('enhancedTag.list'),
	},
	heartRate: {
		list: operation('heartRate.list'),
	},
	profile: {
		get: Profile.get,
	},
	restModePeriod: {
		get: operation('restModePeriod.get'),
		list: operation('restModePeriod.list'),
	},
	ringBatteryLevel: {
		list: operation('ringBatteryLevel.list'),
	},
	ringConfiguration: {
		get: operation('ringConfiguration.get'),
		list: operation('ringConfiguration.list'),
	},
	session: {
		get: operation('session.get'),
		list: operation('session.list'),
	},
	sleep: {
		get: operation('sleep.get'),
		list: operation('sleep.list'),
	},
	sleepTime: {
		get: operation('sleepTime.get'),
		list: operation('sleepTime.list'),
	},
	subscriptions: {
		create: operation('subscriptions.create'),
		delete: operation('subscriptions.delete'),
		get: operation('subscriptions.get'),
		list: operation('subscriptions.list'),
		renew: operation('subscriptions.renew'),
		update: operation('subscriptions.update'),
	},
	summary: {
		getActivity: Summary.getActivity,
		getReadiness: Summary.getReadiness,
		getSleep: Summary.getSleep,
	},
	tag: {
		get: operation('tag.get'),
		list: operation('tag.list'),
	},
	vo2Max: {
		get: operation('vo2Max.get'),
		list: operation('vo2Max.list'),
	},
	workout: {
		get: operation('workout.get'),
		list: operation('workout.list'),
	},
} as const;
export const ouraEndpointSchemas =
	operations satisfies RequiredPluginEndpointSchemas<
		typeof ouraEndpointsNested
	>;
// Keep schemas off the metadata sent to clients.
export const ouraEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{
			riskLevel,
			description,
			...(name === 'subscriptions.delete' ? { irreversible: true } : {}),
		},
	]),
) as Record<
	keyof typeof operations,
	Pick<
		(typeof operations)[keyof typeof operations],
		'description' | 'riskLevel'
	>
>;
