import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { LINEContext } from '../index';
import { routes } from './routes';
import {
	lineEndpointInputSchemas as inputs,
	lineEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<LINEContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) throw new Error('Invalid LINE ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty LINE ' +
					id +
					' response.' +
					(riskLevel === 'read' ? '' : ' Check the outcome before retrying.'),
			);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return output.data as Output<K>;
	};
}

// Project the same ID into the public schema and metadata maps.
const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	bot: {
		getBotInfo: operation('bot.getBotInfo'),
		getWebhookEndpoint: operation('bot.getWebhookEndpoint'),
		setWebhookEndpoint: operation('bot.setWebhookEndpoint'),
		testWebhookEndpoint: operation('bot.testWebhookEndpoint'),
		getProfile: operation('bot.getProfile'),
		getFollowers: operation('bot.getFollowers'),
		getGroupMemberProfile: operation('bot.getGroupMemberProfile'),
		getRoomMemberProfile: operation('bot.getRoomMemberProfile'),
		getGroupMembersIds: operation('bot.getGroupMembersIds'),
		getRoomMembersIds: operation('bot.getRoomMembersIds'),
		leaveGroup: operation('bot.leaveGroup'),
		leaveRoom: operation('bot.leaveRoom'),
		getGroupSummary: operation('bot.getGroupSummary'),
		getGroupMemberCount: operation('bot.getGroupMemberCount'),
		getRoomMemberCount: operation('bot.getRoomMemberCount'),
		richMenuBatch: operation('bot.richMenuBatch'),
		getMembershipSubscription: operation('bot.getMembershipSubscription'),
		getMembershipList: operation('bot.getMembershipList'),
		getJoinedMembershipUsers: operation('bot.getJoinedMembershipUsers'),
		listCoupon: operation('bot.listCoupon'),
		createCoupon: operation('bot.createCoupon'),
		getCouponDetail: operation('bot.getCouponDetail'),
		closeCoupon: operation('bot.closeCoupon'),
		showLoadingAnimation: operation('bot.showLoadingAnimation'),
		markMessagesAsReadByToken: operation('bot.markMessagesAsReadByToken'),
	},
	messages: {
		replyMessage: operation('messages.replyMessage'),
		pushMessage: operation('messages.pushMessage'),
		multicast: operation('messages.multicast'),
		narrowcast: operation('messages.narrowcast'),
		getNarrowcastProgress: operation('messages.getNarrowcastProgress'),
		broadcast: operation('messages.broadcast'),
		getMessageQuota: operation('messages.getMessageQuota'),
		getMessageQuotaConsumption: operation(
			'messages.getMessageQuotaConsumption',
		),
		getNumberOfSentReplyMessages: operation(
			'messages.getNumberOfSentReplyMessages',
		),
		getNumberOfSentPushMessages: operation(
			'messages.getNumberOfSentPushMessages',
		),
		getNumberOfSentMulticastMessages: operation(
			'messages.getNumberOfSentMulticastMessages',
		),
		getNumberOfSentBroadcastMessages: operation(
			'messages.getNumberOfSentBroadcastMessages',
		),
		validateReply: operation('messages.validateReply'),
		validatePush: operation('messages.validatePush'),
		validateMulticast: operation('messages.validateMulticast'),
		validateNarrowcast: operation('messages.validateNarrowcast'),
		validateBroadcast: operation('messages.validateBroadcast'),
		getAggregationUnitUsage: operation('messages.getAggregationUnitUsage'),
		getAggregationUnitNameList: operation(
			'messages.getAggregationUnitNameList',
		),
		markMessagesAsRead: operation('messages.markMessagesAsRead'),
	},
	menus: {
		createRichMenu: operation('menus.createRichMenu'),
		validateRichMenuObject: operation('menus.validateRichMenuObject'),
		getRichMenu: operation('menus.getRichMenu'),
		deleteRichMenu: operation('menus.deleteRichMenu'),
		getRichMenuList: operation('menus.getRichMenuList'),
		setDefaultRichMenu: operation('menus.setDefaultRichMenu'),
		getDefaultRichMenuId: operation('menus.getDefaultRichMenuId'),
		cancelDefaultRichMenu: operation('menus.cancelDefaultRichMenu'),
		createRichMenuAlias: operation('menus.createRichMenuAlias'),
		getRichMenuAlias: operation('menus.getRichMenuAlias'),
		updateRichMenuAlias: operation('menus.updateRichMenuAlias'),
		deleteRichMenuAlias: operation('menus.deleteRichMenuAlias'),
		getRichMenuAliasList: operation('menus.getRichMenuAliasList'),
		getRichMenuIdOfUser: operation('menus.getRichMenuIdOfUser'),
		unlinkRichMenuIdFromUser: operation('menus.unlinkRichMenuIdFromUser'),
		linkRichMenuIdToUser: operation('menus.linkRichMenuIdToUser'),
		linkRichMenuIdToUsers: operation('menus.linkRichMenuIdToUsers'),
		unlinkRichMenuIdFromUsers: operation('menus.unlinkRichMenuIdFromUsers'),
		validateRichMenuBatchRequest: operation(
			'menus.validateRichMenuBatchRequest',
		),
		getRichMenuBatchProgress: operation('menus.getRichMenuBatchProgress'),
	},
	files: {
		content: operation('files.content'),
		preview: operation('files.preview'),
		richMenuImage: operation('files.richMenuImage'),
		uploadRichMenu: operation('files.uploadRichMenu'),
		transcoding: operation('files.transcoding'),
	},
};
