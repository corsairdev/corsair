import { z } from 'zod';

export const lineEndpointInputSchemas = {
	'bot.getBotInfo': z.strictObject({}),
	'bot.getWebhookEndpoint': z.strictObject({}),
	'bot.setWebhookEndpoint': z.strictObject({
		body: z.strictObject({ endpoint: z.string().min(1) }),
	}),
	'bot.testWebhookEndpoint': z.strictObject({
		body: z.strictObject({ endpoint: z.string().min(1).optional() }).optional(),
	}),
	'messages.replyMessage': z.strictObject({
		body: z.strictObject({
			replyToken: z.string().min(1),
			messages: z.array(
				z.looseObject({
					type: z.string().min(1),
					quickReply: z.record(z.string(), z.json()).optional(),
					sender: z.record(z.string(), z.json()).optional(),
				}),
			),
			notificationDisabled: z.boolean().optional(),
		}),
	}),
	'messages.pushMessage': z.strictObject({
		body: z.strictObject({
			to: z.string().min(1),
			messages: z.array(
				z.looseObject({
					type: z.string().min(1),
					quickReply: z.record(z.string(), z.json()).optional(),
					sender: z.record(z.string(), z.json()).optional(),
				}),
			),
			notificationDisabled: z.boolean().optional(),
			customAggregationUnits: z.array(z.string().min(1)).optional(),
		}),
	}),
	'messages.multicast': z.strictObject({
		body: z.strictObject({
			messages: z.array(
				z.looseObject({
					type: z.string().min(1),
					quickReply: z.record(z.string(), z.json()).optional(),
					sender: z.record(z.string(), z.json()).optional(),
				}),
			),
			to: z.array(z.string().min(1)),
			notificationDisabled: z.boolean().optional(),
			customAggregationUnits: z.array(z.string().min(1)).optional(),
		}),
	}),
	'messages.narrowcast': z.strictObject({
		body: z.strictObject({
			messages: z.array(
				z.looseObject({
					type: z.string().min(1),
					quickReply: z.record(z.string(), z.json()).optional(),
					sender: z.record(z.string(), z.json()).optional(),
				}),
			),
			recipient: z
				.looseObject({ type: z.string().min(1).optional() })
				.optional(),
			filter: z
				.strictObject({
					demographic: z
						.looseObject({ type: z.string().min(1).optional() })
						.optional(),
				})
				.optional(),
			limit: z
				.strictObject({
					max: z.number().int().optional(),
					upToRemainingQuota: z.boolean().optional(),
					forbidPartialDelivery: z.boolean().optional(),
				})
				.optional(),
			notificationDisabled: z.boolean().optional(),
		}),
	}),
	'messages.getNarrowcastProgress': z.strictObject({
		requestId: z.string().min(1),
	}),
	'messages.broadcast': z.strictObject({
		body: z.strictObject({
			messages: z.array(
				z.looseObject({
					type: z.string().min(1),
					quickReply: z.record(z.string(), z.json()).optional(),
					sender: z.record(z.string(), z.json()).optional(),
				}),
			),
			notificationDisabled: z.boolean().optional(),
		}),
	}),
	'messages.getMessageQuota': z.strictObject({}),
	'messages.getMessageQuotaConsumption': z.strictObject({}),
	'messages.getNumberOfSentReplyMessages': z.strictObject({
		date: z.string().min(1),
	}),
	'messages.getNumberOfSentPushMessages': z.strictObject({
		date: z.string().min(1),
	}),
	'messages.getNumberOfSentMulticastMessages': z.strictObject({
		date: z.string().min(1),
	}),
	'messages.getNumberOfSentBroadcastMessages': z.strictObject({
		date: z.string().min(1),
	}),
	'messages.validateReply': z.strictObject({
		body: z.strictObject({
			messages: z.array(
				z.looseObject({
					type: z.string().min(1),
					quickReply: z.record(z.string(), z.json()).optional(),
					sender: z.record(z.string(), z.json()).optional(),
				}),
			),
		}),
	}),
	'messages.validatePush': z.strictObject({
		body: z.strictObject({
			messages: z.array(
				z.looseObject({
					type: z.string().min(1),
					quickReply: z.record(z.string(), z.json()).optional(),
					sender: z.record(z.string(), z.json()).optional(),
				}),
			),
		}),
	}),
	'messages.validateMulticast': z.strictObject({
		body: z.strictObject({
			messages: z.array(
				z.looseObject({
					type: z.string().min(1),
					quickReply: z.record(z.string(), z.json()).optional(),
					sender: z.record(z.string(), z.json()).optional(),
				}),
			),
		}),
	}),
	'messages.validateNarrowcast': z.strictObject({
		body: z.strictObject({
			messages: z.array(
				z.looseObject({
					type: z.string().min(1),
					quickReply: z.record(z.string(), z.json()).optional(),
					sender: z.record(z.string(), z.json()).optional(),
				}),
			),
		}),
	}),
	'messages.validateBroadcast': z.strictObject({
		body: z.strictObject({
			messages: z.array(
				z.looseObject({
					type: z.string().min(1),
					quickReply: z.record(z.string(), z.json()).optional(),
					sender: z.record(z.string(), z.json()).optional(),
				}),
			),
		}),
	}),
	'messages.getAggregationUnitUsage': z.strictObject({}),
	'messages.getAggregationUnitNameList': z.strictObject({
		limit: z.string().min(1).optional(),
		start: z.string().min(1).optional(),
	}),
	'bot.getProfile': z.strictObject({ userId: z.string().min(1) }),
	'bot.getFollowers': z.strictObject({
		start: z.string().min(1).optional(),
		limit: z.number().int().optional(),
	}),
	'bot.getGroupMemberProfile': z.strictObject({
		groupId: z.string().min(1),
		userId: z.string().min(1),
	}),
	'bot.getRoomMemberProfile': z.strictObject({
		roomId: z.string().min(1),
		userId: z.string().min(1),
	}),
	'bot.getGroupMembersIds': z.strictObject({
		groupId: z.string().min(1),
		start: z.string().min(1).optional(),
	}),
	'bot.getRoomMembersIds': z.strictObject({
		roomId: z.string().min(1),
		start: z.string().min(1).optional(),
	}),
	'bot.leaveGroup': z.strictObject({ groupId: z.string().min(1) }),
	'bot.leaveRoom': z.strictObject({ roomId: z.string().min(1) }),
	'bot.getGroupSummary': z.strictObject({ groupId: z.string().min(1) }),
	'bot.getGroupMemberCount': z.strictObject({ groupId: z.string().min(1) }),
	'bot.getRoomMemberCount': z.strictObject({ roomId: z.string().min(1) }),
	'menus.createRichMenu': z.strictObject({
		body: z.strictObject({
			size: z
				.strictObject({
					width: z.number().int().optional(),
					height: z.number().int().optional(),
				})
				.optional(),
			selected: z.boolean().optional(),
			name: z.string().min(1).optional(),
			chatBarText: z.string().min(1).optional(),
			areas: z
				.array(
					z.strictObject({
						bounds: z.record(z.string(), z.json()).optional(),
						action: z.record(z.string(), z.json()).optional(),
					}),
				)
				.optional(),
		}),
	}),
	'menus.validateRichMenuObject': z.strictObject({
		body: z.strictObject({
			size: z
				.strictObject({
					width: z.number().int().optional(),
					height: z.number().int().optional(),
				})
				.optional(),
			selected: z.boolean().optional(),
			name: z.string().min(1).optional(),
			chatBarText: z.string().min(1).optional(),
			areas: z
				.array(
					z.strictObject({
						bounds: z.record(z.string(), z.json()).optional(),
						action: z.record(z.string(), z.json()).optional(),
					}),
				)
				.optional(),
		}),
	}),
	'menus.getRichMenu': z.strictObject({ richMenuId: z.string().min(1) }),
	'menus.deleteRichMenu': z.strictObject({ richMenuId: z.string().min(1) }),
	'menus.getRichMenuList': z.strictObject({}),
	'menus.setDefaultRichMenu': z.strictObject({ richMenuId: z.string().min(1) }),
	'menus.getDefaultRichMenuId': z.strictObject({}),
	'menus.cancelDefaultRichMenu': z.strictObject({}),
	'menus.createRichMenuAlias': z.strictObject({
		body: z.strictObject({
			richMenuAliasId: z.string().min(1),
			richMenuId: z.string().min(1),
		}),
	}),
	'menus.getRichMenuAlias': z.strictObject({
		richMenuAliasId: z.string().min(1),
	}),
	'menus.updateRichMenuAlias': z.strictObject({
		richMenuAliasId: z.string().min(1),
		body: z.strictObject({ richMenuId: z.string().min(1) }),
	}),
	'menus.deleteRichMenuAlias': z.strictObject({
		richMenuAliasId: z.string().min(1),
	}),
	'menus.getRichMenuAliasList': z.strictObject({}),
	'menus.getRichMenuIdOfUser': z.strictObject({ userId: z.string().min(1) }),
	'menus.unlinkRichMenuIdFromUser': z.strictObject({
		userId: z.string().min(1),
	}),
	'menus.linkRichMenuIdToUser': z.strictObject({
		userId: z.string().min(1),
		richMenuId: z.string().min(1),
	}),
	'menus.linkRichMenuIdToUsers': z.strictObject({
		body: z.strictObject({
			richMenuId: z.string().min(1),
			userIds: z.array(z.string().min(1)),
		}),
	}),
	'menus.unlinkRichMenuIdFromUsers': z.strictObject({
		body: z.strictObject({ userIds: z.array(z.string().min(1)) }),
	}),
	'bot.richMenuBatch': z.strictObject({
		body: z.strictObject({
			operations: z.array(z.looseObject({ type: z.string().min(1) })),
			resumeRequestKey: z.string().min(1).optional(),
		}),
	}),
	'menus.validateRichMenuBatchRequest': z.strictObject({
		body: z.strictObject({
			operations: z.array(z.looseObject({ type: z.string().min(1) })),
			resumeRequestKey: z.string().min(1).optional(),
		}),
	}),
	'menus.getRichMenuBatchProgress': z.strictObject({
		requestId: z.string().min(1),
	}),
	'messages.markMessagesAsRead': z.strictObject({
		body: z.strictObject({
			chat: z.strictObject({ userId: z.string().min(1) }),
		}),
	}),
	'bot.getMembershipSubscription': z.strictObject({
		userId: z.string().min(1),
	}),
	'bot.getMembershipList': z.strictObject({}),
	'bot.getJoinedMembershipUsers': z.strictObject({
		start: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		membershipId: z.number().int(),
	}),
	'bot.listCoupon': z.strictObject({
		status: z.array(z.enum(['DRAFT', 'RUNNING', 'CLOSED'])).optional(),
		start: z.string().min(1).optional(),
		limit: z.number().int().optional(),
	}),
	'bot.createCoupon': z.strictObject({
		body: z.strictObject({
			acquisitionCondition: z.looseObject({ type: z.string().min(1) }),
			barcodeImageUrl: z.string().min(1).optional(),
			couponCode: z.string().min(1).optional(),
			description: z.string().min(1).optional(),
			endTimestamp: z.number().int().optional(),
			acquireEndTimestamp: z.number().int().optional(),
			expirationDay: z.number().int().optional(),
			imageUrl: z.string().min(1).optional(),
			maxUseCountPerTicket: z.number().int(),
			startTimestamp: z.number().int(),
			title: z.string().min(1),
			usageCondition: z.string().min(1).optional(),
			reward: z.looseObject({ type: z.string().min(1) }).optional(),
			visibility: z.enum(['UNLISTED', 'PUBLIC']),
			timezone: z.enum([
				'ETC_GMT_MINUS_12',
				'ETC_GMT_MINUS_11',
				'PACIFIC_HONOLULU',
				'AMERICA_ANCHORAGE',
				'AMERICA_LOS_ANGELES',
				'AMERICA_PHOENIX',
				'AMERICA_CHICAGO',
				'AMERICA_NEW_YORK',
				'AMERICA_CARACAS',
				'AMERICA_SANTIAGO',
				'AMERICA_ST_JOHNS',
				'AMERICA_SAO_PAULO',
				'ETC_GMT_MINUS_2',
				'ATLANTIC_CAPE_VERDE',
				'EUROPE_LONDON',
				'EUROPE_PARIS',
				'EUROPE_ISTANBUL',
				'EUROPE_MOSCOW',
				'ASIA_TEHRAN',
				'ASIA_TBILISI',
				'ASIA_KABUL',
				'ASIA_TASHKENT',
				'ASIA_COLOMBO',
				'ASIA_KATHMANDU',
				'ASIA_ALMATY',
				'ASIA_RANGOON',
				'ASIA_BANGKOK',
				'ASIA_TAIPEI',
				'ASIA_TOKYO',
				'AUSTRALIA_DARWIN',
				'AUSTRALIA_SYDNEY',
				'ASIA_VLADIVOSTOK',
				'ETC_GMT_PLUS_12',
				'PACIFIC_TONGATAPU',
			]),
		}),
	}),
	'bot.getCouponDetail': z.strictObject({ couponId: z.string().min(1) }),
	'bot.closeCoupon': z.strictObject({ couponId: z.string().min(1) }),
	'bot.showLoadingAnimation': z.strictObject({
		body: z.strictObject({
			chatId: z.string().min(1),
			loadingSeconds: z.number().int().optional(),
		}),
	}),
	'bot.markMessagesAsReadByToken': z.strictObject({
		body: z.strictObject({ markAsReadToken: z.string().min(1) }),
	}),
	'files.content': z.strictObject({ messageId: z.string().min(1) }),
	'files.preview': z.strictObject({ messageId: z.string().min(1) }),
	'files.richMenuImage': z.strictObject({ richMenuId: z.string().min(1) }),
	'files.uploadRichMenu': z.strictObject({
		richMenuId: z.string().min(1),
		body: z.strictObject({
			base64: z.base64().min(1),
			contentType: z.enum(['image/png', 'image/jpeg']),
		}),
	}),
	'files.transcoding': z.strictObject({ messageId: z.string().min(1) }),
};
export const lineEndpointOutputSchemas = {
	'bot.getBotInfo': z.looseObject({
		requestId: z.string().optional(),
		userId: z.string(),
		basicId: z.string(),
		premiumId: z.string().nullish(),
		displayName: z.string(),
		pictureUrl: z.string().nullish(),
		chatMode: z.string(),
		markAsReadMode: z.string(),
	}),
	'bot.getWebhookEndpoint': z.looseObject({
		requestId: z.string().optional(),
		endpoint: z.string(),
		active: z.boolean(),
	}),
	'bot.setWebhookEndpoint': z.strictObject({
		requestId: z.string().optional(),
	}),
	'bot.testWebhookEndpoint': z.looseObject({
		requestId: z.string().optional(),
		success: z.boolean().nullish(),
		timestamp: z.string(),
		statusCode: z.union([z.string(), z.number()]),
		reason: z.string(),
		detail: z.string(),
	}),
	'messages.replyMessage': z.looseObject({
		requestId: z.string().optional(),
		sentMessages: z.array(z.looseObject({ id: z.string().nullish() })),
	}),
	'messages.pushMessage': z.looseObject({
		requestId: z.string().optional(),
		sentMessages: z.array(z.looseObject({ id: z.string().nullish() })),
	}),
	'messages.multicast': z.record(z.string(), z.json()),
	'messages.narrowcast': z.record(z.string(), z.json()),
	'messages.getNarrowcastProgress': z.looseObject({
		requestId: z.string().optional(),
		phase: z.string(),
		successCount: z.union([z.string(), z.number()]).nullish(),
		failureCount: z.union([z.string(), z.number()]).nullish(),
		targetCount: z.union([z.string(), z.number()]).nullish(),
		failedDescription: z.string().nullish(),
		errorCode: z.union([z.string(), z.number()]).nullish(),
		acceptedTime: z.string(),
		completedTime: z.string().nullish(),
	}),
	'messages.broadcast': z.record(z.string(), z.json()),
	'messages.getMessageQuota': z.looseObject({
		requestId: z.string().optional(),
		type: z.string(),
		value: z.union([z.string(), z.number()]).nullish(),
	}),
	'messages.getMessageQuotaConsumption': z.looseObject({
		requestId: z.string().optional(),
		totalUsage: z.union([z.string(), z.number()]),
	}),
	'messages.getNumberOfSentReplyMessages': z.looseObject({
		requestId: z.string().optional(),
		status: z.string(),
		success: z.union([z.string(), z.number()]).nullish(),
	}),
	'messages.getNumberOfSentPushMessages': z.looseObject({
		requestId: z.string().optional(),
		status: z.string(),
		success: z.union([z.string(), z.number()]).nullish(),
	}),
	'messages.getNumberOfSentMulticastMessages': z.looseObject({
		requestId: z.string().optional(),
		status: z.string(),
		success: z.union([z.string(), z.number()]).nullish(),
	}),
	'messages.getNumberOfSentBroadcastMessages': z.looseObject({
		requestId: z.string().optional(),
		status: z.string(),
		success: z.union([z.string(), z.number()]).nullish(),
	}),
	'messages.validateReply': z.strictObject({
		requestId: z.string().optional(),
	}),
	'messages.validatePush': z.strictObject({ requestId: z.string().optional() }),
	'messages.validateMulticast': z.strictObject({
		requestId: z.string().optional(),
	}),
	'messages.validateNarrowcast': z.strictObject({
		requestId: z.string().optional(),
	}),
	'messages.validateBroadcast': z.strictObject({
		requestId: z.string().optional(),
	}),
	'messages.getAggregationUnitUsage': z.looseObject({
		requestId: z.string().optional(),
		numOfCustomAggregationUnits: z.union([z.string(), z.number()]),
	}),
	'messages.getAggregationUnitNameList': z.looseObject({
		requestId: z.string().optional(),
		customAggregationUnits: z.array(z.string()),
		next: z.string().nullish(),
	}),
	'bot.getProfile': z.looseObject({
		requestId: z.string().optional(),
		displayName: z.string(),
		userId: z.string(),
		pictureUrl: z.string().nullish(),
		statusMessage: z.string().nullish(),
		language: z.string().nullish(),
	}),
	'bot.getFollowers': z.looseObject({
		requestId: z.string().optional(),
		userIds: z.array(z.string()),
		next: z.string().nullish(),
	}),
	'bot.getGroupMemberProfile': z.looseObject({
		requestId: z.string().optional(),
		displayName: z.string(),
		userId: z.string(),
		pictureUrl: z.string().nullish(),
	}),
	'bot.getRoomMemberProfile': z.looseObject({
		requestId: z.string().optional(),
		displayName: z.string(),
		userId: z.string(),
		pictureUrl: z.string().nullish(),
	}),
	'bot.getGroupMembersIds': z.looseObject({
		requestId: z.string().optional(),
		memberIds: z.array(z.string()),
		next: z.string().nullish(),
	}),
	'bot.getRoomMembersIds': z.looseObject({
		requestId: z.string().optional(),
		memberIds: z.array(z.string()),
		next: z.string().nullish(),
	}),
	'bot.leaveGroup': z.strictObject({ requestId: z.string().optional() }),
	'bot.leaveRoom': z.strictObject({ requestId: z.string().optional() }),
	'bot.getGroupSummary': z.looseObject({
		requestId: z.string().optional(),
		groupId: z.string(),
		groupName: z.string(),
		pictureUrl: z.string().nullish(),
	}),
	'bot.getGroupMemberCount': z.looseObject({
		requestId: z.string().optional(),
		count: z.union([z.string(), z.number()]),
	}),
	'bot.getRoomMemberCount': z.looseObject({
		requestId: z.string().optional(),
		count: z.union([z.string(), z.number()]),
	}),
	'menus.createRichMenu': z.looseObject({
		requestId: z.string().optional(),
		richMenuId: z.string(),
	}),
	'menus.validateRichMenuObject': z.strictObject({
		requestId: z.string().optional(),
	}),
	'menus.getRichMenu': z.looseObject({
		requestId: z.string().optional(),
		richMenuId: z.string(),
		size: z.looseObject({
			width: z.union([z.string(), z.number()]).nullish(),
			height: z.union([z.string(), z.number()]).nullish(),
		}),
		selected: z.boolean(),
		name: z.string(),
		chatBarText: z.string(),
		areas: z.array(z.looseObject({})),
	}),
	'menus.deleteRichMenu': z.strictObject({ requestId: z.string().optional() }),
	'menus.getRichMenuList': z.looseObject({
		requestId: z.string().optional(),
		richmenus: z.array(z.looseObject({ name: z.string().nullish() })),
	}),
	'menus.setDefaultRichMenu': z.strictObject({
		requestId: z.string().optional(),
	}),
	'menus.getDefaultRichMenuId': z.looseObject({
		requestId: z.string().optional(),
		richMenuId: z.string(),
	}),
	'menus.cancelDefaultRichMenu': z.strictObject({
		requestId: z.string().optional(),
	}),
	'menus.createRichMenuAlias': z.strictObject({
		requestId: z.string().optional(),
	}),
	'menus.getRichMenuAlias': z.looseObject({
		requestId: z.string().optional(),
		richMenuAliasId: z.string(),
		richMenuId: z.string(),
	}),
	'menus.updateRichMenuAlias': z.strictObject({
		requestId: z.string().optional(),
	}),
	'menus.deleteRichMenuAlias': z.strictObject({
		requestId: z.string().optional(),
	}),
	'menus.getRichMenuAliasList': z.looseObject({
		requestId: z.string().optional(),
		aliases: z.array(z.looseObject({})),
	}),
	'menus.getRichMenuIdOfUser': z.looseObject({
		requestId: z.string().optional(),
		richMenuId: z.string(),
	}),
	'menus.unlinkRichMenuIdFromUser': z.strictObject({
		requestId: z.string().optional(),
	}),
	'menus.linkRichMenuIdToUser': z.strictObject({
		requestId: z.string().optional(),
	}),
	'menus.linkRichMenuIdToUsers': z.strictObject({
		requestId: z.string().optional(),
	}),
	'menus.unlinkRichMenuIdFromUsers': z.strictObject({
		requestId: z.string().optional(),
	}),
	'bot.richMenuBatch': z.strictObject({ requestId: z.string().optional() }),
	'menus.validateRichMenuBatchRequest': z.strictObject({
		requestId: z.string().optional(),
	}),
	'menus.getRichMenuBatchProgress': z.looseObject({
		requestId: z.string().optional(),
		phase: z.string(),
		acceptedTime: z.string(),
		completedTime: z.string().nullish(),
	}),
	'messages.markMessagesAsRead': z.strictObject({
		requestId: z.string().optional(),
	}),
	'bot.getMembershipSubscription': z.looseObject({
		requestId: z.string().optional(),
		subscriptions: z.array(z.looseObject({})),
	}),
	'bot.getMembershipList': z.looseObject({
		requestId: z.string().optional(),
		memberships: z.array(z.looseObject({ title: z.string().nullish() })),
	}),
	'bot.getJoinedMembershipUsers': z.looseObject({
		requestId: z.string().optional(),
		userIds: z.array(z.string()),
		next: z.string().nullish(),
	}),
	'bot.listCoupon': z.looseObject({
		requestId: z.string().optional(),
		items: z.array(z.looseObject({ title: z.string().nullish() })),
		next: z.string().nullish(),
	}),
	'bot.createCoupon': z.looseObject({
		requestId: z.string().optional(),
		couponId: z.string(),
	}),
	'bot.getCouponDetail': z.looseObject({
		requestId: z.string().optional(),
		acquisitionCondition: z
			.looseObject({ type: z.string().nullish() })
			.nullish(),
		barcodeImageUrl: z.string().nullish(),
		couponCode: z.string().nullish(),
		description: z.string().nullish(),
		endTimestamp: z.union([z.string(), z.number()]).nullish(),
		acquireEndTimestamp: z.union([z.string(), z.number()]).nullish(),
		expirationDay: z.union([z.string(), z.number()]).nullish(),
		imageUrl: z.string().nullish(),
		maxAcquireCount: z.union([z.string(), z.number()]).nullish(),
		maxUseCountPerTicket: z.union([z.string(), z.number()]).nullish(),
		maxTicketPerUser: z.union([z.string(), z.number()]).nullish(),
		startTimestamp: z.union([z.string(), z.number()]).nullish(),
		title: z.string().nullish(),
		usageCondition: z.string().nullish(),
		reward: z.looseObject({ type: z.string().nullish() }).nullish(),
		visibility: z.string().nullish(),
		timezone: z.string().nullish(),
		couponId: z.string().nullish(),
		createdTimestamp: z.union([z.string(), z.number()]).nullish(),
		status: z.string().nullish(),
	}),
	'bot.closeCoupon': z.strictObject({ requestId: z.string().optional() }),
	'bot.showLoadingAnimation': z.record(z.string(), z.json()),
	'bot.markMessagesAsReadByToken': z.strictObject({
		requestId: z.string().optional(),
	}),
	'files.content': z.looseObject({
		requestId: z.string().optional(),
		base64: z.string(),
		contentType: z.string(),
	}),
	'files.preview': z.looseObject({
		requestId: z.string().optional(),
		base64: z.string(),
		contentType: z.string(),
	}),
	'files.richMenuImage': z.looseObject({
		requestId: z.string().optional(),
		base64: z.string(),
		contentType: z.string(),
	}),
	'files.uploadRichMenu': z.looseObject({ requestId: z.string().nullish() }),
	'files.transcoding': z.looseObject({
		requestId: z.string().optional(),
		status: z.string(),
	}),
};
