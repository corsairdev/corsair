// The vendor supplies different record shapes per operation. Validate each at the boundary before using its fields.

import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

// An absent response payload is different from a collection with zero entries.
function hasPayload(value: unknown) {
	return (
		value === null ||
		typeof value !== 'object' ||
		Array.isArray(value) ||
		Object.keys(value).length > 0
	);
}

export const lineEndpointInputSchemas = {
	'bot.getWebhookEndpoint': z.strictObject({}),
	'bot.setWebhookEndpoint': z.strictObject({
		body: z.strictObject({ endpoint: z.string().min(1) }),
	}),
	'bot.testWebhookEndpoint': z.strictObject({
		body: z.strictObject({ endpoint: z.string().min(1).optional() }).optional(),
	}),
	'messages.multicast': z.strictObject({
		retryKey: z.uuid().optional(),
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
		retryKey: z.uuid().optional(),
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
		retryKey: z.uuid().optional(),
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
		retryKey: z.uuid().optional(),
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
	'audiences.create': z.strictObject({
		body: z.strictObject({
			description: z.string().min(1).optional(),
			isIfaAudience: z.boolean().optional(),
			uploadDescription: z.string().min(1).optional(),
			audiences: z
				.array(
					z.strictObject({
						id: z
							.union([z.string().min(1), z.number().int().transform(String)])
							.optional(),
					}),
				)
				.optional(),
		}),
	}),
	'audiences.addUsers': z.strictObject({
		body: z.strictObject({
			audienceGroupId: z
				.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				])
				.optional(),
			uploadDescription: z.string().min(1).optional(),
			audiences: z
				.array(
					z.strictObject({
						id: z
							.union([z.string().min(1), z.number().int().transform(String)])
							.optional(),
					}),
				)
				.optional(),
		}),
	}),
	'audiences.createFromClicks': z.strictObject({
		body: z.strictObject({
			description: z.string().min(1).optional(),
			requestId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			clickUrl: z.string().min(1).optional(),
		}),
	}),
	'audiences.createFromImpressions': z.strictObject({
		body: z.strictObject({
			description: z.string().min(1).optional(),
			requestId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
		}),
	}),
	'audiences.updateDescription': z.strictObject({
		audienceGroupId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		body: z.strictObject({ description: z.string().min(1).optional() }),
	}),
	'audiences.delete': z.strictObject({
		audienceGroupId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'audiences.get': z.strictObject({
		audienceGroupId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'audiences.list': z.strictObject({
		page: z.number().int(),
		description: z.string().min(1).optional(),
		status: z
			.enum([
				'IN_PROGRESS',
				'READY',
				'FAILED',
				'EXPIRED',
				'INACTIVE',
				'ACTIVATING',
			])
			.optional(),
		size: z.number().int().optional(),
		includesExternalPublicGroups: z.boolean().optional(),
		createRoute: z
			.enum(['OA_MANAGER', 'MESSAGING_API', 'POINT_AD', 'AD_MANAGER'])
			.optional(),
	}),
	'audiences.getShared': z.strictObject({
		audienceGroupId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'audiences.listShared': z.strictObject({
		page: z.number().int(),
		description: z.string().min(1).optional(),
		status: z
			.enum([
				'IN_PROGRESS',
				'READY',
				'FAILED',
				'EXPIRED',
				'INACTIVE',
				'ACTIVATING',
			])
			.optional(),
		size: z.number().int().optional(),
		createRoute: z
			.enum(['OA_MANAGER', 'MESSAGING_API', 'POINT_AD', 'AD_MANAGER'])
			.optional(),
		includesOwnedAudienceGroups: z.boolean().optional(),
	}),
	'insights.getFriendsDemographics': z.strictObject({}),
	'insights.getNumberOfMessageDeliveries': z.strictObject({
		date: z.string().min(1),
	}),
	'insights.getNumberOfFollowers': z.strictObject({
		date: z.string().min(1).optional(),
	}),
	'insights.getMessageEvent': z.strictObject({
		requestId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'insights.getStatisticsPerUnit': z.strictObject({
		customAggregationUnit: z.string().min(1),
		from: z.string().min(1),
		to: z.string().min(1),
	}),
	'insights.getRichMenuInsightSummary': z.strictObject({
		richMenuId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		from: z.string().min(1),
		to: z.string().min(1),
	}),
	'insights.getRichMenuInsightDaily': z.strictObject({
		richMenuId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		from: z.string().min(1),
		to: z.string().min(1),
	}),
	'audiences.createByFile': z.strictObject({
		body: z.strictObject({
			isIfaAudience: z.boolean().optional(),
			description: z.string().min(1),
			file: FileInputSchema,
			uploadDescription: z.string().min(1).optional(),
		}),
	}),
	'audiences.addByFile': z.strictObject({
		body: z.strictObject({
			audienceGroupId: z.number().int().positive(),
			file: FileInputSchema,
			uploadDescription: z.string().min(1).optional(),
		}),
	}),
};
export const lineEndpointOutputSchemas = {
	'bot.getWebhookEndpoint': z
		.looseObject({
			requestId: z.string().optional(),
			endpoint: z.string().nullish(),
			active: z.boolean().nullish(),
		})
		.refine(hasPayload),
	'bot.setWebhookEndpoint': z
		.strictObject({ requestId: z.string().optional() })
		.nullable(),
	'bot.testWebhookEndpoint': z
		.looseObject({
			requestId: z.string().optional(),
			success: z.boolean().nullish(),
			timestamp: z.string().nullish(),
			statusCode: z.union([z.string(), z.number()]).nullish(),
			reason: z.string().nullish(),
			detail: z.string().nullish(),
		})
		.refine(hasPayload),
	'messages.multicast': z.union([
		z.record(z.string(), z.json()),
		z.object({ alreadyAccepted: z.literal(true), requestId: z.string() }),
	]),
	'messages.narrowcast': z.union([
		z.record(z.string(), z.json()),
		z.object({ alreadyAccepted: z.literal(true), requestId: z.string() }),
	]),
	'messages.getNarrowcastProgress': z
		.looseObject({
			requestId: z.string().optional(),
			phase: z.string().nullish(),
			successCount: z.union([z.string(), z.number()]).nullish(),
			failureCount: z.union([z.string(), z.number()]).nullish(),
			targetCount: z.union([z.string(), z.number()]).nullish(),
			failedDescription: z.string().nullish(),
			errorCode: z.union([z.string(), z.number()]).nullish(),
			acceptedTime: z.string().nullish(),
			completedTime: z.string().nullish(),
		})
		.refine(hasPayload),
	'messages.broadcast': z.union([
		z.record(z.string(), z.json()),
		z.object({ alreadyAccepted: z.literal(true), requestId: z.string() }),
	]),
	'messages.getMessageQuota': z
		.looseObject({
			requestId: z.string().optional(),
			type: z.string().nullish(),
			value: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'messages.getMessageQuotaConsumption': z
		.looseObject({
			requestId: z.string().optional(),
			totalUsage: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'messages.getNumberOfSentReplyMessages': z
		.looseObject({
			requestId: z.string().optional(),
			status: z.string(),
			success: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'messages.getNumberOfSentPushMessages': z
		.looseObject({
			requestId: z.string().optional(),
			status: z.string(),
			success: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'messages.getNumberOfSentMulticastMessages': z
		.looseObject({
			requestId: z.string().optional(),
			status: z.string(),
			success: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'messages.getNumberOfSentBroadcastMessages': z
		.looseObject({
			requestId: z.string().optional(),
			status: z.string(),
			success: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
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
	'messages.getAggregationUnitUsage': z
		.looseObject({
			requestId: z.string().optional(),
			numOfCustomAggregationUnits: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'messages.getAggregationUnitNameList': z
		.looseObject({
			requestId: z.string().optional(),
			customAggregationUnits: z.array(z.string()).nullish(),
			next: z.string().nullish(),
		})
		.refine(hasPayload),
	'bot.getProfile': z
		.looseObject({
			requestId: z.string().optional(),
			displayName: z.string().nullish(),
			userId: z.union([z.string(), z.number()]).nullish(),
			pictureUrl: z.string().nullish(),
			statusMessage: z.string().nullish(),
			language: z.string().nullish(),
		})
		.refine(hasPayload),
	'bot.getFollowers': z
		.looseObject({
			requestId: z.string().optional(),
			userIds: z.array(z.union([z.string(), z.number()])).nullish(),
			next: z.string().nullish(),
		})
		.refine(hasPayload),
	'bot.getGroupMemberProfile': z
		.looseObject({
			requestId: z.string().optional(),
			displayName: z.string().nullish(),
			userId: z.union([z.string(), z.number()]).nullish(),
			pictureUrl: z.string().nullish(),
		})
		.refine(hasPayload),
	'bot.getRoomMemberProfile': z
		.looseObject({
			requestId: z.string().optional(),
			displayName: z.string().nullish(),
			userId: z.union([z.string(), z.number()]).nullish(),
			pictureUrl: z.string().nullish(),
		})
		.refine(hasPayload),
	'bot.getGroupMembersIds': z
		.looseObject({
			requestId: z.string().optional(),
			memberIds: z.array(z.union([z.string(), z.number()])).nullish(),
			next: z.string().nullish(),
		})
		.refine(hasPayload),
	'bot.getRoomMembersIds': z
		.looseObject({
			requestId: z.string().optional(),
			memberIds: z.array(z.union([z.string(), z.number()])).nullish(),
			next: z.string().nullish(),
		})
		.refine(hasPayload),
	'bot.leaveGroup': z
		.strictObject({ requestId: z.string().optional() })
		.nullable(),
	'bot.leaveRoom': z
		.strictObject({ requestId: z.string().optional() })
		.nullable(),
	'bot.getGroupSummary': z
		.looseObject({
			requestId: z.string().optional(),
			groupId: z.union([z.string(), z.number()]).nullish(),
			groupName: z.string().nullish(),
			pictureUrl: z.string().nullish(),
		})
		.refine(hasPayload),
	'bot.getGroupMemberCount': z
		.looseObject({
			requestId: z.string().optional(),
			count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'bot.getRoomMemberCount': z
		.looseObject({
			requestId: z.string().optional(),
			count: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'menus.createRichMenu': z
		.looseObject({
			requestId: z.string().optional(),
			richMenuId: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'menus.validateRichMenuObject': z
		.strictObject({ requestId: z.string().optional() })
		.nullable(),
	'menus.getRichMenu': z
		.looseObject({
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
		})
		.refine(hasPayload),
	'menus.deleteRichMenu': z
		.strictObject({ requestId: z.string().optional() })
		.nullable(),
	'menus.getRichMenuList': z
		.looseObject({
			requestId: z.string().optional(),
			richmenus: z
				.array(z.looseObject({ name: z.string().nullish() }))
				.nullish(),
		})
		.refine(hasPayload),
	'menus.setDefaultRichMenu': z
		.strictObject({ requestId: z.string().optional() })
		.nullable(),
	'menus.getDefaultRichMenuId': z
		.looseObject({
			requestId: z.string().optional(),
			richMenuId: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'menus.cancelDefaultRichMenu': z
		.strictObject({ requestId: z.string().optional() })
		.nullable(),
	'menus.createRichMenuAlias': z
		.strictObject({ requestId: z.string().optional() })
		.nullable(),
	'menus.getRichMenuAlias': z
		.looseObject({
			requestId: z.string().optional(),
			richMenuAliasId: z.union([z.string(), z.number()]).nullish(),
			richMenuId: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'menus.updateRichMenuAlias': z
		.strictObject({ requestId: z.string().optional() })
		.nullable(),
	'menus.deleteRichMenuAlias': z
		.strictObject({ requestId: z.string().optional() })
		.nullable(),
	'menus.getRichMenuAliasList': z
		.looseObject({
			requestId: z.string().optional(),
			aliases: z.array(z.looseObject({})).nullish(),
		})
		.refine(hasPayload),
	'menus.getRichMenuIdOfUser': z
		.looseObject({
			requestId: z.string().optional(),
			richMenuId: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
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
	'menus.getRichMenuBatchProgress': z
		.looseObject({
			requestId: z.string().optional(),
			phase: z.string().nullish(),
			acceptedTime: z.string().nullish(),
			completedTime: z.string().nullish(),
		})
		.refine(hasPayload),
	'bot.getMembershipSubscription': z
		.looseObject({
			requestId: z.string().optional(),
			subscriptions: z.array(z.looseObject({})).nullish(),
		})
		.refine(hasPayload),
	'bot.getMembershipList': z
		.looseObject({
			requestId: z.string().optional(),
			memberships: z
				.array(z.looseObject({ title: z.string().nullish() }))
				.nullish(),
		})
		.refine(hasPayload),
	'bot.getJoinedMembershipUsers': z
		.looseObject({
			requestId: z.string().optional(),
			userIds: z.array(z.union([z.string(), z.number()])).nullish(),
			next: z.string().nullish(),
		})
		.refine(hasPayload),
	'bot.listCoupon': z
		.looseObject({
			requestId: z.string().optional(),
			items: z.array(z.looseObject({ title: z.string().nullish() })),
			next: z.string().nullish(),
		})
		.refine(hasPayload),
	'bot.createCoupon': z
		.looseObject({
			requestId: z.string().optional(),
			couponId: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'bot.getCouponDetail': z
		.looseObject({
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
		})
		.refine(hasPayload),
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
	'files.transcoding': z
		.looseObject({ requestId: z.string().optional(), status: z.string() })
		.refine(hasPayload),
	'bot.getInfo': z
		.looseObject({
			requestId: z.string().optional(),
			userId: z.union([z.string(), z.number()]).nullish(),
			basicId: z.union([z.string(), z.number()]).nullish(),
			premiumId: z.union([z.string(), z.number()]).nullish(),
			displayName: z.string().nullish(),
			pictureUrl: z.string().nullish(),
			chatMode: z.string().nullish(),
			markAsReadMode: z.string().nullish(),
		})
		.refine(hasPayload),
	'messages.reply': z
		.looseObject({
			requestId: z.string().optional(),
			sentMessages: z
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'messages.push': z.union([
		z
			.looseObject({
				requestId: z.string().optional(),
				sentMessages: z
					.array(
						z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
					)
					.nullish(),
			})
			.refine(hasPayload),
		z.object({ alreadyAccepted: z.literal(true), requestId: z.string() }),
	]),
	'menus.applyBatch': z
		.looseObject({ requestId: z.string().optional() })
		.nullable(),
	'audiences.create': z
		.looseObject({
			audienceGroupId: z.union([z.string(), z.number()]).nullish(),
			createRoute: z.string().nullish(),
			type: z.string().nullish(),
			description: z.string().nullish(),
			created: z.union([z.string(), z.number()]).nullish(),
			permission: z.string().nullish(),
			expireTimestamp: z.union([z.string(), z.number()]).nullish(),
			isIfaAudience: z.boolean().nullish(),
		})
		.refine(hasPayload),
	'audiences.addUsers': z.looseObject({}).nullable(),
	'audiences.createFromClicks': z
		.looseObject({
			audienceGroupId: z.union([z.string(), z.number()]).nullish(),
			type: z.string().nullish(),
			description: z.string().nullish(),
			created: z.union([z.string(), z.number()]).nullish(),
			requestId: z.union([z.string(), z.number()]).nullish(),
			clickUrl: z.string().nullish(),
			createRoute: z.string().nullish(),
			permission: z.string().nullish(),
			expireTimestamp: z.union([z.string(), z.number()]).nullish(),
			isIfaAudience: z.boolean().nullish(),
		})
		.refine(hasPayload),
	'audiences.createFromImpressions': z
		.looseObject({
			audienceGroupId: z.union([z.string(), z.number()]).nullish(),
			type: z.string().nullish(),
			description: z.string().nullish(),
			created: z.union([z.string(), z.number()]).nullish(),
			requestId: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'audiences.updateDescription': z.looseObject({}).nullable(),
	'audiences.delete': z.looseObject({}).nullable(),
	'audiences.get': z
		.looseObject({
			audienceGroup: z
				.looseObject({
					audienceGroupId: z.union([z.string(), z.number()]).nullish(),
					type: z.string().nullish(),
					description: z.string().nullish(),
					status: z.string().nullish(),
					failedType: z.string().nullish(),
					audienceCount: z.union([z.string(), z.number()]).nullish(),
					created: z.union([z.string(), z.number()]).nullish(),
					requestId: z.union([z.string(), z.number()]).nullish(),
					clickUrl: z.string().nullish(),
					isIfaAudience: z.boolean().nullish(),
					permission: z.string().nullish(),
					createRoute: z.string().nullish(),
				})
				.nullish(),
			jobs: z.array(z.looseObject({ type: z.string().nullish() })).nullish(),
			adaccount: z.looseObject({ name: z.string().nullish() }).nullish(),
		})
		.refine(hasPayload),
	'audiences.list': z
		.looseObject({
			audienceGroups: z
				.array(
					z.looseObject({
						type: z.string().nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
			hasNextPage: z.boolean().nullish(),
			totalCount: z.union([z.string(), z.number()]).nullish(),
			readWriteAudienceGroupTotalCount: z
				.union([z.string(), z.number()])
				.nullish(),
			page: z.union([z.string(), z.number()]).nullish(),
			size: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'audiences.getShared': z
		.looseObject({
			audienceGroup: z
				.looseObject({
					audienceGroupId: z.union([z.string(), z.number()]).nullish(),
					type: z.string().nullish(),
					description: z.string().nullish(),
					status: z.string().nullish(),
					failedType: z.string().nullish(),
					audienceCount: z.union([z.string(), z.number()]).nullish(),
					created: z.union([z.string(), z.number()]).nullish(),
					requestId: z.union([z.string(), z.number()]).nullish(),
					clickUrl: z.string().nullish(),
					isIfaAudience: z.boolean().nullish(),
					permission: z.string().nullish(),
					createRoute: z.string().nullish(),
				})
				.nullish(),
			jobs: z.array(z.looseObject({ type: z.string().nullish() })).nullish(),
			owner: z
				.looseObject({
					serviceType: z.string().nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'audiences.listShared': z
		.looseObject({
			audienceGroups: z
				.array(
					z.looseObject({
						type: z.string().nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
			hasNextPage: z.boolean().nullish(),
			totalCount: z.union([z.string(), z.number()]).nullish(),
			readWriteAudienceGroupTotalCount: z
				.union([z.string(), z.number()])
				.nullish(),
			page: z.union([z.string(), z.number()]).nullish(),
			size: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'insights.getFriendsDemographics': z
		.looseObject({
			available: z.boolean().nullish(),
			genders: z.array(z.looseObject({})).nullish(),
			ages: z.array(z.looseObject({})).nullish(),
			areas: z.array(z.looseObject({})).nullish(),
			appTypes: z.array(z.looseObject({})).nullish(),
			subscriptionPeriods: z.array(z.looseObject({})).nullish(),
		})
		.refine(hasPayload),
	'insights.getNumberOfMessageDeliveries': z
		.looseObject({
			status: z.string().nullish(),
			broadcast: z.union([z.string(), z.number()]).nullish(),
			targeting: z.union([z.string(), z.number()]).nullish(),
			autoResponse: z.union([z.string(), z.number()]).nullish(),
			welcomeResponse: z.union([z.string(), z.number()]).nullish(),
			chat: z.union([z.string(), z.number()]).nullish(),
			apiBroadcast: z.union([z.string(), z.number()]).nullish(),
			apiPush: z.union([z.string(), z.number()]).nullish(),
			apiMulticast: z.union([z.string(), z.number()]).nullish(),
			apiNarrowcast: z.union([z.string(), z.number()]).nullish(),
			apiReply: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'insights.getNumberOfFollowers': z
		.looseObject({
			status: z.string().nullish(),
			followers: z.union([z.string(), z.number()]).nullish(),
			targetedReaches: z.union([z.string(), z.number()]).nullish(),
			blocks: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'insights.getMessageEvent': z
		.looseObject({
			overview: z
				.looseObject({
					requestId: z.union([z.string(), z.number()]).nullish(),
					timestamp: z.union([z.string(), z.number()]).nullish(),
					delivered: z.union([z.string(), z.number()]).nullish(),
					uniqueImpression: z.union([z.string(), z.number()]).nullish(),
					uniqueClick: z.union([z.string(), z.number()]).nullish(),
					uniqueMediaPlayed: z.union([z.string(), z.number()]).nullish(),
					uniqueMediaPlayed100Percent: z
						.union([z.string(), z.number()])
						.nullish(),
				})
				.nullish(),
			messages: z.array(z.looseObject({})).nullish(),
			clicks: z.array(z.looseObject({})).nullish(),
		})
		.refine(hasPayload),
	'insights.getStatisticsPerUnit': z
		.looseObject({
			overview: z
				.looseObject({
					uniqueImpression: z.union([z.string(), z.number()]).nullish(),
					uniqueClick: z.union([z.string(), z.number()]).nullish(),
					uniqueMediaPlayed: z.union([z.string(), z.number()]).nullish(),
					uniqueMediaPlayed100Percent: z
						.union([z.string(), z.number()])
						.nullish(),
				})
				.nullish(),
			messages: z.array(z.looseObject({})).nullish(),
			clicks: z.array(z.looseObject({})).nullish(),
		})
		.refine(hasPayload),
	'insights.getRichMenuInsightSummary': z
		.looseObject({
			richMenuId: z.union([z.string(), z.number()]).nullish(),
			metricsFrom: z.string().nullish(),
			metricsTo: z.string().nullish(),
			impression: z
				.looseObject({ metrics: z.looseObject({}).nullish() })
				.nullish(),
			clicks: z.array(z.looseObject({})).nullish(),
		})
		.refine(hasPayload),
	'insights.getRichMenuInsightDaily': z
		.looseObject({
			richMenuId: z.union([z.string(), z.number()]).nullish(),
			metricsFrom: z.string().nullish(),
			metricsTo: z.string().nullish(),
			impression: z
				.looseObject({
					metrics: z.array(z.record(z.string(), z.json())).nullish(),
				})
				.nullish(),
			clicks: z.array(z.looseObject({})).nullish(),
		})
		.refine(hasPayload),
	'audiences.createByFile': z
		.looseObject({ audienceGroupId: z.union([z.number(), z.string()]) })
		.refine(hasPayload),
	'audiences.addByFile': z.looseObject({}).nullable(),
};
