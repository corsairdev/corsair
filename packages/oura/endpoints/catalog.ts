import type { RequiredPluginEndpointSchemas } from 'corsair/core';
import { Profile, Summary } from './index';
import { operation } from './operation';
import { operations } from './routes';

export const ouraEndpointsNested = {
	dailyActivity: {
		get: operation('dailyActivity.get'),
	},
	dailyCardiovascularAge: {
		get: operation('dailyCardiovascularAge.get'),
		list: operation('dailyCardiovascularAge.list'),
	},
	dailyReadiness: {
		get: operation('dailyReadiness.get'),
	},
	dailyResilience: {
		get: operation('dailyResilience.get'),
		list: operation('dailyResilience.list'),
	},
	dailySleep: {
		get: operation('dailySleep.get'),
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
	sandbox: {
		getDailyActivity: operation('sandbox.getDailyActivity'),
		getDailyCardiovascularAge: operation('sandbox.getDailyCardiovascularAge'),
		getDailyReadiness: operation('sandbox.getDailyReadiness'),
		getDailyResilience: operation('sandbox.getDailyResilience'),
		getDailySleep: operation('sandbox.getDailySleep'),
		getDailySpO2: operation('sandbox.getDailySpO2'),
		getDailyStress: operation('sandbox.getDailyStress'),
		getEnhancedTag: operation('sandbox.getEnhancedTag'),
		getRestModePeriod: operation('sandbox.getRestModePeriod'),
		getRingConfiguration: operation('sandbox.getRingConfiguration'),
		getSession: operation('sandbox.getSession'),
		getSleep: operation('sandbox.getSleep'),
		getSleepTime: operation('sandbox.getSleepTime'),
		getTag: operation('sandbox.getTag'),
		getVo2Max: operation('sandbox.getVo2Max'),
		getWorkout: operation('sandbox.getWorkout'),
		listDailyActivity: operation('sandbox.listDailyActivity'),
		listDailyCardiovascularAge: operation('sandbox.listDailyCardiovascularAge'),
		listDailyReadiness: operation('sandbox.listDailyReadiness'),
		listDailyResilience: operation('sandbox.listDailyResilience'),
		listDailySleep: operation('sandbox.listDailySleep'),
		listDailySpO2: operation('sandbox.listDailySpO2'),
		listDailyStress: operation('sandbox.listDailyStress'),
		listEnhancedTag: operation('sandbox.listEnhancedTag'),
		listHeartRate: operation('sandbox.listHeartRate'),
		listRestModePeriod: operation('sandbox.listRestModePeriod'),
		listRingBatteryLevel: operation('sandbox.listRingBatteryLevel'),
		listRingConfiguration: operation('sandbox.listRingConfiguration'),
		listSession: operation('sandbox.listSession'),
		listSleep: operation('sandbox.listSleep'),
		listSleepTime: operation('sandbox.listSleepTime'),
		listTag: operation('sandbox.listTag'),
		listVo2Max: operation('sandbox.listVo2Max'),
		listWorkout: operation('sandbox.listWorkout'),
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
