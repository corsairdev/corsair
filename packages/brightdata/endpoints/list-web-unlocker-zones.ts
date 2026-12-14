import { logEventFromContext } from 'corsair/core';
import type { BrightDataEndpoints } from '..';
import { makeBrightDataRequest, requireBrightDataKey } from '../client';
import { BrightDataEndpointOutputSchemas } from './types';

export const listWebUnlockerZones: BrightDataEndpoints['listWebUnlockerZones'] =
	async (ctx, input) => {
		// The zones belong to the account behind the key: under managed pricing
		// that is Corsair's account, whose zones aren't the caller's to see.
		// Hub leaves this unpriced and refuses it too.
		if (ctx.options.authType === 'managed_pricing') {
			throw new Error(
				"brightdata: listWebUnlockerZones lists the zones of the Bright Data account behind the key, so it isn't available with authType 'managed_pricing'. Managed calls go through Corsair's own zones; leave `zone` out. Use your own key (authType 'api_key') to list your zones.",
			);
		}
		const response = await makeBrightDataRequest<unknown>(
			'/zone/get_active_zones',
			requireBrightDataKey(ctx.key),
		);
		const parsed =
			BrightDataEndpointOutputSchemas.listWebUnlockerZones.parse(response);
		await logEventFromContext(
			ctx,
			'brightdata.list_web_unlocker_zones',
			{ ...input, count: parsed.length },
			'completed',
		);
		return parsed;
	};
