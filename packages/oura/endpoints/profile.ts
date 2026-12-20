import { logEventFromContext } from 'corsair/core';
import type { OuraEndpoints } from '../index';
import { operation } from './operation';

const fetchProfile = operation('profile.get');
export const get: OuraEndpoints['profileGet'] = async (ctx, input) => {
	const result = await fetchProfile(ctx, input);

	if (ctx.options.authType === 'oauth_2') return result;

	if (result.id && ctx.db.personalInfo) {
		try {
			await ctx.db.personalInfo.upsertByEntityId(result.id, {
				...result,
			});
		} catch {
			console.warn('Failed to save personal info to database');
		}
	}

	await logEventFromContext(ctx, 'oura.profile.get', {}, 'completed');
	return result;
};
