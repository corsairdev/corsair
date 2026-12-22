import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

export const lineEndpointInputSchemas = {
	'bot.getWebhookEndpoint': z.strictObject({}),
	'bot.setWebhookEndpoint': z.strictObject({
		body: z.strictObject({ endpoint: z.string().min(1) }),
	}),
	'bot.testWebhookEndpoint': z.strictObject({
		body: z.strictObject({ endpoint: z.string().min(1).optional() }).optional(),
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
		requestId: z.union([z.string().min(1), z.number().int().transform(String)]),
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
	'bot.getProfile': z.strictObject({
		userId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'bot.getFollowers': z.strictObject({
		start: z.string().min(1).optional(),
		limit: z.number().int().optional(),
	}),
	'bot.getGroupMemberProfile': z.strictObject({
		groupId: z.union([z.string().min(1), z.number().int().transform(String)]),
		userId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'bot.getRoomMemberProfile': z.strictObject({
		roomId: z.union([z.string().min(1), z.number().int().transform(String)]),
		userId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'bot.getGroupMembersIds': z.strictObject({
		groupId: z.union([z.string().min(1), z.number().int().transform(String)]),
		start: z.string().min(1).optional(),
	}),
	'bot.getRoomMembersIds': z.strictObject({
		roomId: z.union([z.string().min(1), z.number().int().transform(String)]),
		start: z.string().min(1).optional(),
	}),
	'bot.leaveGroup': z.strictObject({
		groupId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'bot.leaveRoom': z.strictObject({
		roomId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'bot.getGroupSummary': z.strictObject({
		groupId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'bot.getGroupMemberCount': z.strictObject({
		groupId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'bot.getRoomMemberCount': z.strictObject({
		roomId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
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
	'menus.getRichMenu': z.strictObject({
		richMenuId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'menus.deleteRichMenu': z.strictObject({
		richMenuId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'menus.getRichMenuList': z.strictObject({}),
	'menus.setDefaultRichMenu': z.strictObject({
		richMenuId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'menus.getDefaultRichMenuId': z.strictObject({}),
	'menus.cancelDefaultRichMenu': z.strictObject({}),
	'menus.createRichMenuAlias': z.strictObject({
		body: z.strictObject({
			richMenuAliasId: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			richMenuId: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
		}),
	}),
	'menus.getRichMenuAlias': z.strictObject({
		richMenuAliasId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'menus.updateRichMenuAlias': z.strictObject({
		richMenuAliasId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({
			richMenuId: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
		}),
	}),
	'menus.deleteRichMenuAlias': z.strictObject({
		richMenuAliasId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'menus.getRichMenuAliasList': z.strictObject({}),
	'menus.getRichMenuIdOfUser': z.strictObject({
		userId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'menus.unlinkRichMenuIdFromUser': z.strictObject({
		userId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'menus.linkRichMenuIdToUser': z.strictObject({
		userId: z.union([z.string().min(1), z.number().int().transform(String)]),
		richMenuId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'menus.linkRichMenuIdToUsers': z.strictObject({
		body: z.strictObject({
			richMenuId: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			userIds: z.array(
				z.union([z.string().min(1), z.number().int().transform(String)]),
			),
		}),
	}),
	'menus.unlinkRichMenuIdFromUsers': z.strictObject({
		body: z.strictObject({
			userIds: z.array(
				z.union([z.string().min(1), z.number().int().transform(String)]),
			),
		}),
	}),
	'menus.validateRichMenuBatchRequest': z.strictObject({
		body: z.strictObject({
			operations: z.array(z.looseObject({ type: z.string().min(1) })),
			resumeRequestKey: z.string().min(1).optional(),
		}),
	}),
	'menus.getRichMenuBatchProgress': z.strictObject({
		requestId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'messages.markMessagesAsRead': z.strictObject({
		body: z.strictObject({
			chat: z.strictObject({
				userId: z.union([
					z.string().min(1),
					z.number().int().transform(String),
				]),
			}),
		}),
	}),
	'bot.getMembershipSubscription': z.strictObject({
		userId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'bot.getMembershipList': z.strictObject({}),
	'bot.getJoinedMembershipUsers': z.strictObject({
		start: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		membershipId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.refine((x) => Number.isSafeInteger(Number(x)))
				.transform(Number),
		]),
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
	'bot.getCouponDetail': z.strictObject({
		couponId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'bot.closeCoupon': z.strictObject({
		couponId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'bot.showLoadingAnimation': z.strictObject({
		body: z.strictObject({
			chatId: z.union([z.string().min(1), z.number().int().transform(String)]),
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
		body: FileInputSchema,
	}),
	'files.transcoding': z.strictObject({ messageId: z.string().min(1) }),
	'bot.getInfo': z.strictObject({}),
	'messages.reply': z.strictObject({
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
	'messages.push': z.strictObject({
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
	'menus.applyBatch': z.strictObject({
		body: z.strictObject({
			operations: z.array(z.looseObject({ type: z.string().min(1) })),
			resumeRequestKey: z.string().min(1).optional(),
		}),
	}),
};
export const lineEndpointOutputSchemas = {
	'bot.getWebhookEndpoint': z.looseObject({
		requestId: z.string().optional(),
		endpoint: z.string().nullish(),
		active: z.boolean().nullish(),
	}),
	'bot.setWebhookEndpoint': z
		.strictObject({ requestId: z.string().optional() })
		.nullable(),
	'bot.testWebhookEndpoint': z.looseObject({
		requestId: z.string().optional(),
		success: z.boolean().nullish(),
		timestamp: z.string().nullish(),
		statusCode: z.union([z.string(), z.number()]).nullish(),
		reason: z.string().nullish(),
		detail: z.string().nullish(),
	}),
	'messages.multicast': z.record(z.string(), z.json()),
	'messages.narrowcast': z.record(z.string(), z.json()),
	'messages.getNarrowcastProgress': z.looseObject({
		requestId: z.string().optional(),
		phase: z.string().nullish(),
		successCount: z.union([z.string(), z.number()]).nullish(),
		failureCount: z.union([z.string(), z.number()]).nullish(),
		targetCount: z.union([z.string(), z.number()]).nullish(),
		failedDescription: z.string().nullish(),
		errorCode: z.union([z.string(), z.number()]).nullish(),
		acceptedTime: z.string().nullish(),
		completedTime: z.string().nullish(),
	}),
	'messages.broadcast': z.record(z.string(), z.json()),
	'messages.getMessageQuota': z.looseObject({
		requestId: z.string().optional(),
		type: z.string().nullish(),
		value: z.union([z.string(), z.number()]).nullish(),
	}),
	'messages.getMessageQuotaConsumption': z.looseObject({
		requestId: z.string().optional(),
		totalUsage: z.union([z.string(), z.number()]).nullish(),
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
	'messages.validateReply': z
		.strictObject({ requestId: z.string().optional() })
		.nullable(),
	'messages.validatePush': z
		.strictObject({ requestId: z.string().optional() })
		.nullable(),
	'messages.validateMulticast': z
		.strictObject({ requestId: z.string().optional() })
		.nullable(),
	'messages.validateNarrowcast': z
		.strictObject({ requestId: z.string().optional() })
		.nullable(),
	'messages.validateBroadcast': z
		.strictObject({ requestId: z.string().optional() })
		.nullable(),
	'messages.getAggregationUnitUsage': z.looseObject({
		requestId: z.string().optional(),
		numOfCustomAggregationUnits: z.union([z.string(), z.number()]).nullish(),
	}),
	'messages.getAggregationUnitNameList': z.looseObject({
		requestId: z.string().optional(),
		customAggregationUnits: z.array(z.string()).nullish(),
		next: z.string().nullish(),
	}),
	'bot.getProfile': z.looseObject({
		requestId: z.string().optional(),
		displayName: z.string().nullish(),
		userId: z.union([z.string(), z.number()]).nullish(),
		pictureUrl: z.string().nullish(),
		statusMessage: z.string().nullish(),
		language: z.string().nullish(),
	}),
	'bot.getFollowers': z.looseObject({
		requestId: z.string().optional(),
		userIds: z.array(z.union([z.string(), z.number()])).nullish(),
		next: z.string().nullish(),
	}),
	'bot.getGroupMemberProfile': z.looseObject({
		requestId: z.string().optional(),
		displayName: z.string().nullish(),
		userId: z.union([z.string(), z.number()]).nullish(),
		pictureUrl: z.string().nullish(),
	}),
	'bot.getRoomMemberProfile': z.looseObject({
		requestId: z.string().optional(),
		displayName: z.string().nullish(),
		userId: z.union([z.string(), z.number()]).nullish(),
		pictureUrl: z.string().nullish(),
	}),
	'bot.getGroupMembersIds': z.looseObject({
		requestId: z.string().optional(),
		memberIds: z.array(z.union([z.string(), z.number()])).nullish(),
		next: z.string().nullish(),
	}),
	'bot.getRoomMembersIds': z.looseObject({
		requestId: z.string().optional(),
		memberIds: z.array(z.union([z.string(), z.number()])).nullish(),
		next: z.string().nullish(),
	}),
	'bot.leaveGroup': z
		.strictObject({ requestId: z.string().optional() })
		.nullable(),
	'bot.leaveRoom': z
		.strictObject({ requestId: z.string().optional() })
		.nullable(),
	'bot.getGroupSummary': z.looseObject({
		requestId: z.string().optional(),
		groupId: z.union([z.string(), z.number()]).nullish(),
		groupName: z.string().nullish(),
		pictureUrl: z.string().nullish(),
	}),
	'bot.getGroupMemberCount': z.looseObject({
		requestId: z.string().optional(),
		count: z.union([z.string(), z.number()]).nullish(),
	}),
	'bot.getRoomMemberCount': z.looseObject({
		requestId: z.string().optional(),
		count: z.union([z.string(), z.number()]).nullish(),
	}),
	'menus.createRichMenu': z.looseObject({
		requestId: z.string().optional(),
		richMenuId: z.union([z.string(), z.number()]).nullish(),
	}),
	'menus.validateRichMenuObject': z
		.strictObject({ requestId: z.string().optional() })
		.nullable(),
	'menus.getRichMenu': z.looseObject({
		requestId: z.string().optional(),
		richMenuId: z.union([z.string(), z.number()]).nullish(),
		size: z
			.looseObject({
				width: z.union([z.string(), z.number()]).nullish(),
				height: z.union([z.string(), z.number()]).nullish(),
			})
			.nullish(),
		selected: z.boolean().nullish(),
		name: z.string().nullish(),
		chatBarText: z.string().nullish(),
		areas: z.array(z.looseObject({})).nullish(),
	}),
	'menus.deleteRichMenu': z
		.strictObject({ requestId: z.string().optional() })
		.nullable(),
	'menus.getRichMenuList': z.looseObject({
		requestId: z.string().optional(),
		richmenus: z.array(z.looseObject({ name: z.string().nullish() })).nullish(),
	}),
	'menus.setDefaultRichMenu': z
		.strictObject({ requestId: z.string().optional() })
		.nullable(),
	'menus.getDefaultRichMenuId': z.looseObject({
		requestId: z.string().optional(),
		richMenuId: z.union([z.string(), z.number()]).nullish(),
	}),
	'menus.cancelDefaultRichMenu': z
		.strictObject({ requestId: z.string().optional() })
		.nullable(),
	'menus.createRichMenuAlias': z
		.strictObject({ requestId: z.string().optional() })
		.nullable(),
	'menus.getRichMenuAlias': z.looseObject({
		requestId: z.string().optional(),
		richMenuAliasId: z.union([z.string(), z.number()]).nullish(),
		richMenuId: z.union([z.string(), z.number()]).nullish(),
	}),
	'menus.updateRichMenuAlias': z
		.strictObject({ requestId: z.string().optional() })
		.nullable(),
	'menus.deleteRichMenuAlias': z
		.strictObject({ requestId: z.string().optional() })
		.nullable(),
	'menus.getRichMenuAliasList': z.looseObject({
		requestId: z.string().optional(),
		aliases: z.array(z.looseObject({})).nullish(),
	}),
	'menus.getRichMenuIdOfUser': z.looseObject({
		requestId: z.string().optional(),
		richMenuId: z.union([z.string(), z.number()]).nullish(),
	}),
	'menus.unlinkRichMenuIdFromUser': z
		.strictObject({ requestId: z.string().optional() })
		.nullable(),
	'menus.linkRichMenuIdToUser': z
		.strictObject({ requestId: z.string().optional() })
		.nullable(),
	'menus.linkRichMenuIdToUsers': z
		.strictObject({ requestId: z.string().optional() })
		.nullable(),
	'menus.unlinkRichMenuIdFromUsers': z
		.strictObject({ requestId: z.string().optional() })
		.nullable(),
	'menus.validateRichMenuBatchRequest': z
		.strictObject({ requestId: z.string().optional() })
		.nullable(),
	'menus.getRichMenuBatchProgress': z.looseObject({
		requestId: z.string().optional(),
		phase: z.string().nullish(),
		acceptedTime: z.string().nullish(),
		completedTime: z.string().nullish(),
	}),
	'messages.markMessagesAsRead': z
		.strictObject({ requestId: z.string().optional() })
		.nullable(),
	'bot.getMembershipSubscription': z.looseObject({
		requestId: z.string().optional(),
		subscriptions: z.array(z.looseObject({})).nullish(),
	}),
	'bot.getMembershipList': z.looseObject({
		requestId: z.string().optional(),
		memberships: z
			.array(z.looseObject({ title: z.string().nullish() }))
			.nullish(),
	}),
	'bot.getJoinedMembershipUsers': z.looseObject({
		requestId: z.string().optional(),
		userIds: z.array(z.union([z.string(), z.number()])).nullish(),
		next: z.string().nullish(),
	}),
	'bot.listCoupon': z.looseObject({
		requestId: z.string().optional(),
		items: z.array(z.looseObject({ title: z.string().nullish() })),
		next: z.string().nullish(),
	}),
	'bot.createCoupon': z.looseObject({
		requestId: z.string().optional(),
		couponId: z.union([z.string(), z.number()]).nullish(),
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
		couponId: z.union([z.string(), z.number()]).nullish(),
		createdTimestamp: z.union([z.string(), z.number()]).nullish(),
		status: z.string().nullish(),
	}),
	'bot.closeCoupon': z
		.strictObject({ requestId: z.string().optional() })
		.nullable(),
	'bot.showLoadingAnimation': z.record(z.string(), z.json()),
	'bot.markMessagesAsReadByToken': z
		.strictObject({ requestId: z.string().optional() })
		.nullable(),
	'files.content': FileOutputSchema,
	'files.preview': FileOutputSchema,
	'files.richMenuImage': FileOutputSchema,
	'files.uploadRichMenu': z.looseObject({ requestId: z.string().nullish() }),
	'files.transcoding': z.looseObject({
		requestId: z.string().optional(),
		status: z.string(),
	}),
	'bot.getInfo': z.looseObject({
		requestId: z.string().optional(),
		userId: z.union([z.string(), z.number()]).nullish(),
		basicId: z.union([z.string(), z.number()]).nullish(),
		premiumId: z.union([z.string(), z.number()]).nullish(),
		displayName: z.string().nullish(),
		pictureUrl: z.string().nullish(),
		chatMode: z.string().nullish(),
		markAsReadMode: z.string().nullish(),
	}),
	'messages.reply': z.looseObject({
		requestId: z.string().optional(),
		sentMessages: z
			.array(z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }))
			.nullish(),
	}),
	'messages.push': z.looseObject({
		requestId: z.string().optional(),
		sentMessages: z
			.array(z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }))
			.nullish(),
	}),
	'menus.applyBatch': z
		.looseObject({ requestId: z.string().optional() })
		.nullable(),
};
