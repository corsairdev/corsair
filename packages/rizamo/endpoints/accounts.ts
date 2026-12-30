import type { RizamoEndpoints } from '../index';
import { call } from './call';
import { logCall } from './log';
import { keepAccounts } from './store';

/** GET /v1/accounts */
export const list: RizamoEndpoints['accountsList'] = async (ctx, input) => {
	const answer = await call(ctx, 'accountsList', input, (query) => ({
		method: 'GET',
		url: 'accounts',
		query,
	}));
	await keepAccounts(ctx, answer.items);
	await logCall(ctx, 'accounts.list', input);
	return answer;
};

/** GET /v1/accounts/{id}/tiktok/creator-info */
export const getTiktokCreatorInfo: RizamoEndpoints['accountsGetTiktokCreatorInfo'] =
	async (ctx, input) => {
		const answer = await call(
			ctx,
			'accountsGetTiktokCreatorInfo',
			input,
			({ id }) => ({
				method: 'GET',
				url: 'accounts/{id}/tiktok/creator-info',
				path: { id },
			}),
		);
		await logCall(ctx, 'accounts.getTiktokCreatorInfo', input);
		return answer;
	};

/** GET /v1/accounts/{id}/discord/channels */
export const listDiscordChannels: RizamoEndpoints['accountsListDiscordChannels'] =
	async (ctx, input) => {
		const answer = await call(
			ctx,
			'accountsListDiscordChannels',
			input,
			({ id }) => ({
				method: 'GET',
				url: 'accounts/{id}/discord/channels',
				path: { id },
			}),
		);
		await logCall(ctx, 'accounts.listDiscordChannels', input);
		return answer;
	};
