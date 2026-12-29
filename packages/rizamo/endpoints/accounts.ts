import { makeRizamoRequest } from '../client';
import type { RizamoEndpoints } from '../index';
import { logCall } from './log';
import { keepAccounts } from './store';
import type {
	AccountsGetTiktokCreatorInfoResponse,
	AccountsListDiscordChannelsResponse,
	AccountsListResponse,
} from './types';

/** GET /v1/accounts */
export const list: RizamoEndpoints['accountsList'] = async (ctx, input) => {
	const answer = await makeRizamoRequest<AccountsListResponse>(ctx.key, {
		method: 'GET',
		url: 'accounts',
		query: input,
	});
	await keepAccounts(ctx, answer.items);
	await logCall(ctx, 'accounts.list', input);
	return answer;
};

/** GET /v1/accounts/{id}/tiktok/creator-info */
export const getTiktokCreatorInfo: RizamoEndpoints['accountsGetTiktokCreatorInfo'] =
	async (ctx, input) => {
		const answer =
			await makeRizamoRequest<AccountsGetTiktokCreatorInfoResponse>(ctx.key, {
				method: 'GET',
				url: 'accounts/{id}/tiktok/creator-info',
				path: { id: input.id },
			});
		await logCall(ctx, 'accounts.getTiktokCreatorInfo', input);
		return answer;
	};

/** GET /v1/accounts/{id}/discord/channels */
export const listDiscordChannels: RizamoEndpoints['accountsListDiscordChannels'] =
	async (ctx, input) => {
		const answer = await makeRizamoRequest<AccountsListDiscordChannelsResponse>(
			ctx.key,
			{
				method: 'GET',
				url: 'accounts/{id}/discord/channels',
				path: { id: input.id },
			},
		);
		await logCall(ctx, 'accounts.listDiscordChannels', input);
		return answer;
	};
