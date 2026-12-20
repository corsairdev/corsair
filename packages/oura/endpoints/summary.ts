import { logEventFromContext } from 'corsair/core';
import type { OuraEndpoints } from '../index';
import { operation } from './operation';

const fetchActivity = operation('summary.getActivity');
export const getActivity: OuraEndpoints['summaryGetActivity'] = async (
	ctx,
	input,
) => {
	const result = await fetchActivity(ctx, input);

	if (ctx.options.authType === 'oauth_2' || input?.fields) return result;

	if (result.data && ctx.db.dailyActivity) {
		try {
			for (const activity of result.data) {
				if (!activity.id || !activity.day) continue;
				await ctx.db.dailyActivity.upsertByEntityId(activity.id, {
					...activity,
					id: activity.id,
					day: activity.day,
				});
			}
		} catch {
			console.warn('Failed to save daily activity to database');
		}
	}

	await logEventFromContext(ctx, 'oura.summary.getActivity', {}, 'completed');
	return result;
};

const fetchReadiness = operation('summary.getReadiness');
export const getReadiness: OuraEndpoints['summaryGetReadiness'] = async (
	ctx,
	input,
) => {
	const result = await fetchReadiness(ctx, input);

	if (ctx.options.authType === 'oauth_2' || input?.fields) return result;

	if (result.data && ctx.db.dailyReadiness) {
		try {
			for (const readiness of result.data) {
				if (!readiness.id || !readiness.day) continue;
				await ctx.db.dailyReadiness.upsertByEntityId(readiness.id, {
					...readiness,
					id: readiness.id,
					day: readiness.day,
				});
			}
		} catch {
			console.warn('Failed to save daily readiness to database');
		}
	}

	await logEventFromContext(ctx, 'oura.summary.getReadiness', {}, 'completed');
	return result;
};

const fetchSleep = operation('summary.getSleep');
export const getSleep: OuraEndpoints['summaryGetSleep'] = async (
	ctx,
	input,
) => {
	const result = await fetchSleep(ctx, input);

	if (ctx.options.authType === 'oauth_2' || input?.fields) return result;

	if (result.data && ctx.db.dailySleep) {
		try {
			for (const sleep of result.data) {
				if (!sleep.id || !sleep.day) continue;
				await ctx.db.dailySleep.upsertByEntityId(sleep.id, {
					...sleep,
					id: sleep.id,
					day: sleep.day,
				});
			}
		} catch {
			console.warn('Failed to save daily sleep to database');
		}
	}

	await logEventFromContext(ctx, 'oura.summary.getSleep', {}, 'completed');
	return result;
};
