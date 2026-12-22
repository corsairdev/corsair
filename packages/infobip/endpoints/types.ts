import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

function hasSensitiveSetting(value: unknown, names: RegExp): boolean {
	if (!value || typeof value !== 'object') return false;
	return Object.entries(value).some(
		([k, v]) =>
			v !== undefined &&
			![
				'meta',
				'metadata',
				'variables',
				'data',
				'properties',
				'customData',
			].includes(k) &&
			(names.test(k) || hasSensitiveSetting(v, names)),
	);
}
// An absent response payload is different from a collection with zero entries.
function hasPayload(value: unknown) {
	return (
		value === null ||
		typeof value !== 'object' ||
		Array.isArray(value) ||
		Object.keys(value).length > 0
	);
}

export const infobipEndpointInputSchemas = {
	'sms.send': z
		.strictObject({
			body: z.strictObject({
				messages: z.array(
					z.strictObject({
						sender: z.string().min(1).optional(),
						destinations: z
							.array(z.looseObject({ to: z.string().min(1) }))
							.min(1),
						content: z.record(z.string(), z.json()),
						options: z.record(z.string(), z.json()).optional(),
						webhooks: z.record(z.string(), z.json()).optional(),
					}),
				),
				options: z
					.strictObject({
						schedule: z
							.strictObject({
								bulkId: z
									.union([
										z.string().min(1),
										z.number().int().transform(String),
									])
									.optional(),
								sendAt: z.string().min(1).optional(),
								sendingSpeedLimit: z.record(z.string(), z.json()).optional(),
							})
							.optional(),
						tracking: z
							.strictObject({
								shortenUrl: z.boolean().optional(),
								trackClicks: z.boolean().optional(),
								trackingUrl: z.string().min(1).optional(),
								removeProtocol: z.boolean().optional(),
								customDomain: z.string().min(1).optional(),
							})
							.optional(),
						includeSmsCountInResponse: z.boolean().optional(),
						conversionTracking: z
							.strictObject({
								useConversionTracking: z.boolean().optional(),
								conversionTrackingName: z.string().min(1).optional(),
							})
							.optional(),
					})
					.optional(),
			}),
		})
		.refine((x) => x.body.messages.length > 0),
	'sms.sendText': z
		.strictObject({
			body: z.strictObject({
				bulkId: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				messages: z.array(
					z.strictObject({
						callbackData: z.string().min(1).optional(),
						deliveryTimeWindow: z.record(z.string(), z.json()).optional(),
						destinations: z
							.array(z.looseObject({ to: z.string().min(1) }))
							.min(1),
						flash: z.boolean().optional(),
						from: z.string().min(1).optional(),
						intermediateReport: z.boolean().optional(),
						language: z.record(z.string(), z.json()).optional(),
						notifyContentType: z.string().min(1).optional(),
						notifyUrl: z.string().min(1).optional(),
						regional: z.record(z.string(), z.json()).optional(),
						sendAt: z.string().min(1).optional(),
						text: z.string().min(1).optional(),
						transliteration: z.string().min(1).optional(),
						validityPeriod: z.number().int().optional(),
						entityId: z
							.union([z.string().min(1), z.number().int().transform(String)])
							.optional(),
						applicationId: z
							.union([z.string().min(1), z.number().int().transform(String)])
							.optional(),
						campaignReferenceId: z
							.union([z.string().min(1), z.number().int().transform(String)])
							.optional(),
					}),
				),
				sendingSpeedLimit: z
					.strictObject({
						amount: z.number().int(),
						timeUnit: z.enum(['MINUTE', 'HOUR', 'DAY']).optional(),
					})
					.optional(),
				urlOptions: z
					.strictObject({
						shortenUrl: z.boolean().optional(),
						trackClicks: z.boolean().optional(),
						trackingUrl: z.string().min(1).optional(),
						removeProtocol: z.boolean().optional(),
						customDomain: z.string().min(1).optional(),
					})
					.optional(),
				tracking: z
					.strictObject({
						baseUrl: z.string().min(1).optional(),
						processKey: z.string().min(1).optional(),
						track: z.string().min(1).optional(),
						type: z.string().min(1).optional(),
					})
					.optional(),
				includeSmsCountInResponse: z.boolean().optional(),
			}),
		})
		.refine((x) => x.body.messages.length > 0),
	'sms.sendBinary': z
		.strictObject({
			body: z.strictObject({
				bulkId: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				messages: z.array(
					z.strictObject({
						binary: z.record(z.string(), z.json()).optional(),
						callbackData: z.string().min(1).optional(),
						deliveryTimeWindow: z.record(z.string(), z.json()).optional(),
						destinations: z
							.array(z.looseObject({ to: z.string().min(1) }))
							.min(1),
						flash: z.boolean().optional(),
						from: z.string().min(1).optional(),
						intermediateReport: z.boolean().optional(),
						notifyContentType: z.string().min(1).optional(),
						notifyUrl: z.string().min(1).optional(),
						regional: z.record(z.string(), z.json()).optional(),
						sendAt: z.string().min(1).optional(),
						validityPeriod: z.number().int().optional(),
						entityId: z
							.union([z.string().min(1), z.number().int().transform(String)])
							.optional(),
						applicationId: z
							.union([z.string().min(1), z.number().int().transform(String)])
							.optional(),
						campaignReferenceId: z
							.union([z.string().min(1), z.number().int().transform(String)])
							.optional(),
					}),
				),
				sendingSpeedLimit: z
					.strictObject({
						amount: z.number().int(),
						timeUnit: z.enum(['MINUTE', 'HOUR', 'DAY']).optional(),
					})
					.optional(),
			}),
		})
		.refine((x) => x.body.messages.length > 0),
	'sms.logEndTag': z.strictObject({
		messageId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'email.getEmailMessageLogs': z.strictObject({
		sender: z.string().min(1).optional(),
		destination: z.string().min(1).optional(),
		bulkId: z
			.array(z.union([z.string().min(1), z.number().int().transform(String)]))
			.optional(),
		messageId: z
			.array(z.union([z.string().min(1), z.number().int().transform(String)]))
			.optional(),
		generalStatus: z
			.enum([
				'ACCEPTED',
				'PENDING',
				'UNDELIVERABLE',
				'DELIVERED',
				'EXPIRED',
				'REJECTED',
			])
			.optional(),
		sentSince: z.string().min(1).optional(),
		sentUntil: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		entityId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		applicationId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		campaignReferenceId: z
			.array(z.union([z.string().min(1), z.number().int().transform(String)]))
			.optional(),
		useCursor: z.boolean().optional(),
		cursor: z.string().min(1).optional(),
	}),
	'email.getOutboundEmailMessageDeliveryReports': z.strictObject({
		bulkId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		messageId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		limit: z.number().int().optional(),
		entityId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		applicationId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		campaignReferenceId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
	}),
	'email.getEmailLogs': z.strictObject({
		messageId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		from: z.string().min(1).optional(),
		to: z.string().min(1).optional(),
		bulkId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		campaignReferenceId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		generalStatus: z.string().min(1).optional(),
		sentSince: z.string().min(1).optional(),
		sentUntil: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		applicationId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		entityId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		useCursor: z.boolean().optional(),
		cursor: z.string().min(1).optional(),
	}),
	'email.getEmailDeliveryReports': z.strictObject({
		bulkId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		messageId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		campaignReferenceId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		limit: z.number().int().optional(),
		applicationId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		entityId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
	}),
	'email.getEmailTemplates': z.strictObject({
		page: z.number().int().optional(),
		size: z.number().int().optional(),
	}),
	'email.getEmailTemplate': z.strictObject({
		templateId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'email.deleteEmailTemplate': z.strictObject({
		templateId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'email.getEmailTemplateAttachments': z.strictObject({
		templateId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'email.deleteEmailTemplateAttachment': z.strictObject({
		attachmentId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		templateId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'email.sendMimeEmail': z.strictObject({
		body: z.strictObject({
			messageId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			bulkId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			from: z.string().min(1).optional(),
			destinations: z.array(z.string().min(1)).optional(),
			mimeMessage: z.string().min(1),
			intermediateReport: z.boolean().optional(),
			notifyUrl: z.string().min(1).optional(),
			notifyContentType: z.string().min(1).optional(),
			callbackData: z.string().min(1).optional(),
			trackingUrl: z.string().min(1).optional(),
			clientPriority: z.string().min(1).optional(),
			applicationId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			entityId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
		}),
	}),
	'email.getScheduledEmails': z.strictObject({
		bulkId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'email.rescheduleEmails': z.strictObject({
		bulkId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({ sendAt: z.string().min(1) }),
	}),
	'email.getScheduledEmailStatuses': z.strictObject({
		bulkId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'email.updateScheduledEmailStatuses': z.strictObject({
		bulkId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			status: z.enum([
				'PENDING',
				'PAUSED',
				'PROCESSING',
				'CANCELED',
				'FINISHED',
				'FAILED',
			]),
		}),
	}),
	'email.validateEmailAddresses': z.strictObject({
		body: z.strictObject({ to: z.string().min(1) }),
	}),
	'email.getValidations': z.strictObject({
		validationRequestId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		destination: z.array(z.string().min(1)).optional(),
		validMailbox: z.string().min(1).optional(),
		validSyntax: z.boolean().optional(),
		catchAll: z.boolean().optional(),
		disposable: z.boolean().optional(),
		roleBased: z.boolean().optional(),
		risk: z.enum(['LOW', 'MEDIUM', 'HIGH', 'UNKNOWN']).optional(),
		validatedDateFrom: z.string().min(1).optional(),
		validatedDateTo: z.string().min(1).optional(),
		cursor: z.string().min(1).optional(),
		size: z.number().int().optional(),
	}),
	'email.requestValidations': z.strictObject({
		body: z.strictObject({
			validationRequestId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			destinations: z.array(z.strictObject({ destination: z.string().min(1) })),
		}),
	}),
	'email.getAllDomains': z.strictObject({
		size: z.number().int().optional(),
		page: z.number().int().optional(),
	}),
	'email.addDomain': z.strictObject({
		body: z.strictObject({
			domainName: z.string().min(1),
			dkimKeyLength: z.number().int().optional(),
			targetedDailyTraffic: z.number().int(),
			applicationId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			entityId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
		}),
	}),
	'email.getDomainDetails': z.strictObject({ domainName: z.string().min(1) }),
	'email.deleteDomain': z.strictObject({ domainName: z.string().min(1) }),
	'email.updateTrackingEvents': z.strictObject({
		domainName: z.string().min(1),
		body: z.strictObject({
			open: z.boolean().optional(),
			clicks: z.boolean().optional(),
			unsubscribe: z.boolean().optional(),
		}),
	}),
	'email.verifyDomain': z.strictObject({ domainName: z.string().min(1) }),
	'email.getSuppressions': z.strictObject({
		domainName: z.string().min(1),
		type: z.enum(['BOUNCE', 'COMPLAINT', 'OVER_QUOTA']),
		emailAddress: z.string().min(1).optional(),
		recipientDomain: z.string().min(1).optional(),
		createdDateFrom: z.string().min(1).optional(),
		createdDateTo: z.string().min(1).optional(),
		page: z.number().int().optional(),
		size: z.number().int().optional(),
	}),
	'email.addSuppressions': z.strictObject({
		body: z.strictObject({
			suppressions: z.array(
				z.strictObject({
					domainName: z.string().min(1),
					emailAddress: z.array(z.json()),
					type: z.enum(['BOUNCE', 'COMPLAINT']),
				}),
			),
		}),
	}),
	'email.deleteSuppressions': z.strictObject({
		body: z.strictObject({
			suppressions: z.array(
				z.strictObject({
					domainName: z.string().min(1),
					emailAddress: z.array(z.json()),
					type: z.enum(['BOUNCE', 'COMPLAINT', 'OVER_QUOTA']),
				}),
			),
		}),
	}),
	'email.getDomains': z.strictObject({
		page: z.number().int().optional(),
		size: z.number().int().optional(),
	}),
	'email.getAllIps': z.strictObject({}),
	'email.commissionIp': z.strictObject({}),
	'email.getIpDetails': z.strictObject({
		ipId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'email.decommissionIp': z.strictObject({
		ipId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'email.getIpPools': z.strictObject({ name: z.string().min(1).optional() }),
	'email.createIpPool': z.strictObject({
		body: z.strictObject({ name: z.string().min(1) }),
	}),
	'email.getIpPool': z.strictObject({
		poolId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'email.updateIpPool': z.strictObject({
		poolId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({ name: z.string().min(1) }),
	}),
	'email.deleteIpPool': z.strictObject({
		poolId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'email.assignIpToPool': z.strictObject({
		poolId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			ipId: z.union([z.string().min(1), z.number().int().transform(String)]),
		}),
	}),
	'email.removeIpFromPool': z.strictObject({
		poolId: z.union([z.string().min(1), z.number().int().transform(String)]),
		ipId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'email.getAllIpsPaginated': z.strictObject({
		page: z.number().int().optional(),
		size: z.number().int().optional(),
	}),
	'email.getAllIpPoolsPaginated': z.strictObject({
		page: z.number().int().optional(),
		size: z.number().int().optional(),
	}),
	'email.getIpDomain': z.strictObject({
		domainId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'email.assignPoolToDomain': z.strictObject({
		domainId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		body: z.strictObject({
			poolId: z.union([z.string().min(1), z.number().int().transform(String)]),
			priority: z.number().int(),
		}),
	}),
	'email.updateDomainPoolPriority': z.strictObject({
		domainId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		poolId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({ priority: z.number().int() }),
	}),
	'email.removeIpPoolFromDomain': z.strictObject({
		domainId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		poolId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'people.setPersonContactInformation': z.strictObject({
		identifier: z.string().min(1).optional(),
		sender: z.string().min(1).optional(),
		type: z
			.enum([
				'ID',
				'EXTERNAL_ID',
				'PHONE',
				'EMAIL',
				'LINE',
				'FACEBOOK',
				'TELEGRAM',
				'PUSH',
				'WEB_PUSH',
				'LIVE_CHAT',
				'VIBER_BOTS',
				'INSTAGRAM',
				'INSTAGRAM_DM',
				'TWITTER',
				'APPLE_BUSINESS_CHAT',
				'KAKAO_SANGDAM',
				'OPEN_CHANNEL',
				'ZALO_FOLLOWER',
				'TIKTOK_BM',
				'WHATSAPP',
				'KAKAO_TALK',
			])
			.optional(),
		body: z.strictObject({
			contactInformation: z.strictObject({
				email: z.array(z.record(z.string(), z.json())).optional(),
				phone: z.array(z.record(z.string(), z.json())).optional(),
			}),
		}),
	}),
	'people.deletePersonContactInformation': z.strictObject({
		identifier: z.string().min(1).optional(),
		sender: z.string().min(1).optional(),
		type: z
			.enum([
				'ID',
				'EXTERNAL_ID',
				'PHONE',
				'EMAIL',
				'LINE',
				'FACEBOOK',
				'TELEGRAM',
				'PUSH',
				'WEB_PUSH',
				'LIVE_CHAT',
				'VIBER_BOTS',
				'INSTAGRAM',
				'INSTAGRAM_DM',
				'TWITTER',
				'APPLE_BUSINESS_CHAT',
				'KAKAO_SANGDAM',
				'OPEN_CHANNEL',
				'ZALO_FOLLOWER',
				'TIKTOK_BM',
				'WHATSAPP',
				'KAKAO_TALK',
			])
			.optional(),
		body: z.strictObject({
			contactInformation: z.strictObject({
				email: z.array(z.record(z.string(), z.json())).optional(),
				phone: z.array(z.record(z.string(), z.json())).optional(),
			}),
		}),
	}),
	'people.addPersonContactInformation': z.strictObject({
		identifier: z.string().min(1).optional(),
		sender: z.string().min(1).optional(),
		type: z
			.enum([
				'ID',
				'EXTERNAL_ID',
				'PHONE',
				'EMAIL',
				'LINE',
				'FACEBOOK',
				'TELEGRAM',
				'PUSH',
				'WEB_PUSH',
				'LIVE_CHAT',
				'VIBER_BOTS',
				'INSTAGRAM',
				'INSTAGRAM_DM',
				'TWITTER',
				'APPLE_BUSINESS_CHAT',
				'KAKAO_SANGDAM',
				'OPEN_CHANNEL',
				'ZALO_FOLLOWER',
				'TIKTOK_BM',
				'WHATSAPP',
				'KAKAO_TALK',
			])
			.optional(),
		body: z.strictObject({
			contactInformation: z.strictObject({
				email: z.array(z.record(z.string(), z.json())).optional(),
				phone: z.array(z.record(z.string(), z.json())).optional(),
			}),
		}),
	}),
	'people.matchPeopleIds': z.strictObject({
		body: z.strictObject({
			identities: z.array(
				z.strictObject({
					type: z.enum([
						'ID',
						'EXTERNAL_ID',
						'PHONE',
						'EMAIL',
						'LINE',
						'FACEBOOK',
						'TELEGRAM',
						'PUSH',
						'LIVE_CHAT',
						'VIBER_BOTS',
						'INSTAGRAM',
						'INSTAGRAM_DM',
						'TWITTER',
						'APPLE_BUSINESS_CHAT',
						'KAKAO_SANGDAM',
						'OPEN_CHANNEL',
						'ZALO_FOLLOWER',
						'TIKTOK_BM',
						'WHATSAPP',
						'KAKAO_TALK',
					]),
					identifier: z.string().min(1),
					sender: z.string().min(1).optional(),
				}),
			),
		}),
	}),
	'people.mergePersons': z.strictObject({
		body: z.strictObject({
			persons: z.array(
				z.strictObject({
					externalId: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
					type: z.enum(['CUSTOMER', 'LEAD']).optional(),
					firstName: z.string().min(1).optional(),
					middleName: z.string().min(1).optional(),
					lastName: z.string().min(1).optional(),
					nickName: z.string().min(1).optional(),
					country: z.string().min(1).optional(),
					city: z.string().min(1).optional(),
					address: z.string().min(1).optional(),
					gender: z.enum(['MALE', 'FEMALE']).optional(),
					preferredLanguage: z.string().min(1).optional(),
					birthDate: z.string().min(1).optional(),
					profilePicture: z.string().min(1).optional(),
					tags: z.array(z.json()).optional(),
					contactInformation: z
						.array(z.record(z.string(), z.json()))
						.optional(),
					customAttributes: z.record(z.string(), z.json()).optional(),
				}),
			),
		}),
	}),
	'people.upsertPersonsFull': z.strictObject({
		body: z.strictObject({
			persons: z.array(
				z.strictObject({
					externalId: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
					type: z.enum(['CUSTOMER', 'LEAD']).optional(),
					firstName: z.string().min(1).optional(),
					middleName: z.string().min(1).optional(),
					lastName: z.string().min(1).optional(),
					nickName: z.string().min(1).optional(),
					country: z.string().min(1).optional(),
					city: z.string().min(1).optional(),
					address: z.string().min(1).optional(),
					gender: z.enum(['MALE', 'FEMALE']).optional(),
					preferredLanguage: z.string().min(1).optional(),
					birthDate: z.string().min(1).optional(),
					profilePicture: z.string().min(1).optional(),
					tags: z.array(z.json()).optional(),
					contactInformation: z
						.array(z.record(z.string(), z.json()))
						.optional(),
					customAttributes: z.record(z.string(), z.json()).optional(),
				}),
			),
		}),
	}),
	'people.upsertPersonsPartial': z.strictObject({
		body: z.strictObject({
			persons: z.array(
				z.strictObject({
					externalId: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
					type: z.enum(['CUSTOMER', 'LEAD']).optional(),
					firstName: z.string().min(1).optional(),
					middleName: z.string().min(1).optional(),
					lastName: z.string().min(1).optional(),
					nickName: z.string().min(1).optional(),
					country: z.string().min(1).optional(),
					city: z.string().min(1).optional(),
					address: z.string().min(1).optional(),
					gender: z.enum(['MALE', 'FEMALE']).optional(),
					preferredLanguage: z.string().min(1).optional(),
					birthDate: z.string().min(1).optional(),
					profilePicture: z.string().min(1).optional(),
					tags: z.array(z.json()).optional(),
					contactInformation: z
						.array(z.record(z.string(), z.json()))
						.optional(),
					customAttributes: z.record(z.string(), z.json()).optional(),
				}),
			),
		}),
	}),
	'people.batchRemovePersonsFromCompany': z.strictObject({
		id: z
			.union([
				z.number().int(),
				z
					.string()
					.regex(/^[0-9]+$/)
					.transform(Number),
			])
			.optional(),
		externalId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		name: z.string().min(1).optional(),
		domain: z.string().min(1).optional(),
		body: z
			.strictObject({
				people: z
					.array(
						z.strictObject({
							query: z.record(z.string(), z.json()).optional(),
						}),
					)
					.optional(),
			})
			.optional(),
	}),
	'people.batchAddPersonsToCompany': z.strictObject({
		id: z
			.union([
				z.number().int(),
				z
					.string()
					.regex(/^[0-9]+$/)
					.transform(Number),
			])
			.optional(),
		externalId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		name: z.string().min(1).optional(),
		domain: z.string().min(1).optional(),
		body: z
			.strictObject({
				people: z
					.array(
						z.strictObject({
							query: z.record(z.string(), z.json()).optional(),
						}),
					)
					.optional(),
			})
			.optional(),
	}),
	'people.removeTagFromPeopleBatch': z.strictObject({
		name: z.string().min(1),
		body: z
			.strictObject({
				people: z
					.array(
						z.strictObject({
							query: z.record(z.string(), z.json()).optional(),
						}),
					)
					.optional(),
			})
			.optional(),
	}),
	'people.addTagToPeopleBatch': z.strictObject({
		name: z.string().min(1),
		body: z
			.strictObject({
				people: z
					.array(
						z.strictObject({
							query: z.record(z.string(), z.json()).optional(),
						}),
					)
					.optional(),
			})
			.optional(),
	}),
	'people.sendCustomEvent': z.strictObject({
		definitionId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		personId: z.union([z.string().min(1), z.number().int().transform(String)]),
		identifierType: z.enum([
			'ID',
			'EXTERNAL_ID',
			'PHONE',
			'EMAIL',
			'LINE',
			'FACEBOOK',
			'TELEGRAM',
			'PUSH',
			'WEB_PUSH',
			'LIVE_CHAT',
			'VIBER_BOTS',
			'INSTAGRAM',
			'INSTAGRAM_DM',
			'TWITTER',
			'APPLE_BUSINESS_CHAT',
			'KAKAO_SANGDAM',
			'GOOGLE_BUSINESS_MESSAGES',
			'WHATSAPP',
			'ZALO_FOLLOWER',
			'TIKTOK_BM',
		]),
		createPerson: z.boolean().optional(),
		body: z
			.strictObject({
				eventId: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.nullable()
					.optional(),
				properties: z.record(z.string(), z.json()).nullable().optional(),
				interactionId: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.nullable()
					.optional(),
			})
			.optional(),
	}),
	'people.getSegmentPersons': z.strictObject({
		segmentId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		page: z.number().int().optional(),
		size: z.number().int().optional(),
		sort: z.array(z.string().min(1)).optional(),
	}),
	'people.createCompany': z.strictObject({
		body: z.strictObject({
			accountManager: z.string().min(1).optional(),
			country: z.string().min(1).optional(),
			customAttributes: z.record(z.string(), z.json()).optional(),
			customerStage: z.string().min(1).optional(),
			domains: z.array(z.string().min(1)).optional(),
			externalId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			industry: z.string().min(1).optional(),
			name: z.string().min(1),
			notes: z.string().min(1).optional(),
			region: z.string().min(1).optional(),
			segment: z.string().min(1).optional(),
			serviceData: z.record(z.string(), z.json()).optional(),
			tags: z.array(z.string().min(1)).optional(),
			vatNumber: z.string().min(1).optional(),
		}),
	}),
	'people.deleteCompany': z.strictObject({
		id: z
			.union([
				z.number().int(),
				z
					.string()
					.regex(/^[0-9]+$/)
					.transform(Number),
			])
			.optional(),
		externalId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		name: z.string().min(1).optional(),
		domain: z.string().min(1).optional(),
	}),
	'people.updateCompany': z
		.strictObject({
			id: z
				.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				])
				.optional(),
			externalId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			name: z.string().min(1).optional(),
			domain: z.string().min(1).optional(),
			replaceTags: z.boolean().optional(),
			replaceDomains: z.boolean().optional(),
			body: z.strictObject({
				accountManager: z.string().min(1).optional(),
				country: z.string().min(1).optional(),
				customAttributes: z.record(z.string(), z.json()).optional(),
				customerStage: z.string().min(1).optional(),
				domains: z.array(z.string().min(1)).optional(),
				externalId: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				industry: z.string().min(1).optional(),
				name: z.string().min(1).optional(),
				notes: z.string().min(1).optional(),
				region: z.string().min(1).optional(),
				segment: z.string().min(1).optional(),
				serviceData: z.record(z.string(), z.json()).optional(),
				tags: z.array(z.string().min(1)).optional(),
				vatNumber: z.string().min(1).optional(),
			}),
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v,
					/^(enabled|replaceDomains|replaceTags|notifyUrl|sendAt|schedule|webhook|startDate|activate)$/i,
				),
			'Use people.updateCompanyWithSettings for live settings.',
		),
	'people.createCompanies': z.strictObject({
		body: z
			.strictObject({
				companies: z
					.array(
						z.strictObject({
							accountManager: z.string().min(1).optional(),
							country: z.string().min(1).optional(),
							customAttributes: z.record(z.string(), z.json()).optional(),
							customerStage: z.string().min(1).optional(),
							domains: z.array(z.json()).optional(),
							externalId: z
								.union([z.string().min(1), z.number().int().transform(String)])
								.optional(),
							industry: z.string().min(1).optional(),
							name: z.string().min(1),
							notes: z.string().min(1).optional(),
							region: z.string().min(1).optional(),
							segment: z.string().min(1).optional(),
							serviceData: z.record(z.string(), z.json()).optional(),
							tags: z.array(z.json()).optional(),
							vatNumber: z.string().min(1).optional(),
						}),
					)
					.optional(),
			})
			.optional(),
	}),
	'people.deleteCompanies': z.strictObject({
		body: z
			.strictObject({
				companies: z
					.array(
						z.strictObject({
							query: z.record(z.string(), z.json()).optional(),
						}),
					)
					.optional(),
			})
			.optional(),
	}),
	'people.updateCompanies': z.strictObject({
		body: z
			.strictObject({
				companies: z
					.array(
						z.strictObject({
							query: z.record(z.string(), z.json()).optional(),
							update: z.record(z.string(), z.json()).optional(),
						}),
					)
					.optional(),
			})
			.optional(),
	}),
	'people.getListOfTags': z.strictObject({
		limit: z.number().int().optional(),
		page: z.number().int().optional(),
		orderBy: z.string().min(1).optional(),
		includeTotalCount: z.boolean().optional(),
	}),
	'people.appendItemToCustomAttribute': z.strictObject({
		identifier: z.string().min(1).optional(),
		sender: z.string().min(1).optional(),
		type: z
			.enum([
				'ID',
				'EXTERNAL_ID',
				'PHONE',
				'EMAIL',
				'LINE',
				'FACEBOOK',
				'TELEGRAM',
				'PUSH',
				'WEB_PUSH',
				'LIVE_CHAT',
				'VIBER_BOTS',
				'INSTAGRAM',
				'INSTAGRAM_DM',
				'TWITTER',
				'APPLE_BUSINESS_CHAT',
				'KAKAO_SANGDAM',
				'OPEN_CHANNEL',
				'ZALO_FOLLOWER',
				'TIKTOK_BM',
				'WHATSAPP',
				'KAKAO_TALK',
			])
			.optional(),
		name: z.string().min(1),
		body: z.record(z.string(), z.json()).optional(),
	}),
	'people.getListItems': z.strictObject({
		listName: z.string().min(1),
		type: z.enum([
			'ID',
			'EXTERNAL_ID',
			'PHONE',
			'EMAIL',
			'LINE',
			'FACEBOOK',
			'TELEGRAM',
			'PUSH',
			'LIVE_CHAT',
			'VIBER_BOTS',
			'INSTAGRAM',
			'INSTAGRAM_DM',
			'TWITTER',
			'APPLE_BUSINESS_CHAT',
			'KAKAO_SANGDAM',
			'OPEN_CHANNEL',
			'ZALO_FOLLOWER',
			'TIKTOK_BM',
			'WHATSAPP',
			'KAKAO_TALK',
		]),
		identifier: z.string().min(1),
		sender: z.string().min(1).optional(),
		itemIds: z.array(
			z.union([z.string().min(1), z.number().int().transform(String)]),
		),
	}),
	'people.appendListItems': z.strictObject({
		listName: z.string().min(1),
		type: z.enum([
			'ID',
			'EXTERNAL_ID',
			'PHONE',
			'EMAIL',
			'LINE',
			'FACEBOOK',
			'TELEGRAM',
			'PUSH',
			'LIVE_CHAT',
			'VIBER_BOTS',
			'INSTAGRAM',
			'INSTAGRAM_DM',
			'TWITTER',
			'APPLE_BUSINESS_CHAT',
			'KAKAO_SANGDAM',
			'OPEN_CHANNEL',
			'ZALO_FOLLOWER',
			'TIKTOK_BM',
			'WHATSAPP',
			'KAKAO_TALK',
		]),
		identifier: z.string().min(1),
		sender: z.string().min(1).optional(),
		body: z.array(z.record(z.string(), z.json())),
	}),
	'people.deleteListItems': z.strictObject({
		listName: z.string().min(1),
		type: z.enum([
			'ID',
			'EXTERNAL_ID',
			'PHONE',
			'EMAIL',
			'LINE',
			'FACEBOOK',
			'TELEGRAM',
			'PUSH',
			'LIVE_CHAT',
			'VIBER_BOTS',
			'INSTAGRAM',
			'INSTAGRAM_DM',
			'TWITTER',
			'APPLE_BUSINESS_CHAT',
			'KAKAO_SANGDAM',
			'OPEN_CHANNEL',
			'ZALO_FOLLOWER',
			'TIKTOK_BM',
			'WHATSAPP',
			'KAKAO_TALK',
		]),
		identifier: z.string().min(1),
		sender: z.string().min(1).optional(),
		itemIds: z.array(
			z.union([z.string().min(1), z.number().int().transform(String)]),
		),
	}),
	'people.replaceListItem': z.strictObject({
		listName: z.string().min(1),
		itemId: z.union([z.string().min(1), z.number().int().transform(String)]),
		type: z.enum([
			'ID',
			'EXTERNAL_ID',
			'PHONE',
			'EMAIL',
			'LINE',
			'FACEBOOK',
			'TELEGRAM',
			'PUSH',
			'LIVE_CHAT',
			'VIBER_BOTS',
			'INSTAGRAM',
			'INSTAGRAM_DM',
			'TWITTER',
			'APPLE_BUSINESS_CHAT',
			'KAKAO_SANGDAM',
			'OPEN_CHANNEL',
			'ZALO_FOLLOWER',
			'TIKTOK_BM',
			'WHATSAPP',
			'KAKAO_TALK',
		]),
		identifier: z.string().min(1),
		sender: z.string().min(1).optional(),
		body: z.record(z.string(), z.json()),
	}),
	'people.updateListItem': z.strictObject({
		listName: z.string().min(1),
		itemId: z.union([z.string().min(1), z.number().int().transform(String)]),
		type: z.enum([
			'ID',
			'EXTERNAL_ID',
			'PHONE',
			'EMAIL',
			'LINE',
			'FACEBOOK',
			'TELEGRAM',
			'PUSH',
			'LIVE_CHAT',
			'VIBER_BOTS',
			'INSTAGRAM',
			'INSTAGRAM_DM',
			'TWITTER',
			'APPLE_BUSINESS_CHAT',
			'KAKAO_SANGDAM',
			'OPEN_CHANNEL',
			'ZALO_FOLLOWER',
			'TIKTOK_BM',
			'WHATSAPP',
			'KAKAO_TALK',
		]),
		identifier: z.string().min(1),
		sender: z.string().min(1).optional(),
		body: z.record(z.string(), z.json()),
	}),
	'people.getLists': z.strictObject({
		listNames: z.array(z.string().min(1)),
		type: z.enum([
			'ID',
			'EXTERNAL_ID',
			'PHONE',
			'EMAIL',
			'LINE',
			'FACEBOOK',
			'TELEGRAM',
			'PUSH',
			'LIVE_CHAT',
			'VIBER_BOTS',
			'INSTAGRAM',
			'INSTAGRAM_DM',
			'TWITTER',
			'APPLE_BUSINESS_CHAT',
			'KAKAO_SANGDAM',
			'OPEN_CHANNEL',
			'ZALO_FOLLOWER',
			'TIKTOK_BM',
			'WHATSAPP',
			'KAKAO_TALK',
		]),
		identifier: z.string().min(1),
		sender: z.string().min(1).optional(),
	}),
	'people.deleteLists': z.strictObject({
		listNames: z.array(z.string().min(1)),
		type: z.enum([
			'ID',
			'EXTERNAL_ID',
			'PHONE',
			'EMAIL',
			'LINE',
			'FACEBOOK',
			'TELEGRAM',
			'PUSH',
			'LIVE_CHAT',
			'VIBER_BOTS',
			'INSTAGRAM',
			'INSTAGRAM_DM',
			'TWITTER',
			'APPLE_BUSINESS_CHAT',
			'KAKAO_SANGDAM',
			'OPEN_CHANNEL',
			'ZALO_FOLLOWER',
			'TIKTOK_BM',
			'WHATSAPP',
			'KAKAO_TALK',
		]),
		identifier: z.string().min(1),
		sender: z.string().min(1).optional(),
	}),
	'people.replaceList': z.strictObject({
		listName: z.string().min(1),
		type: z.enum([
			'ID',
			'EXTERNAL_ID',
			'PHONE',
			'EMAIL',
			'LINE',
			'FACEBOOK',
			'TELEGRAM',
			'PUSH',
			'LIVE_CHAT',
			'VIBER_BOTS',
			'INSTAGRAM',
			'INSTAGRAM_DM',
			'TWITTER',
			'APPLE_BUSINESS_CHAT',
			'KAKAO_SANGDAM',
			'OPEN_CHANNEL',
			'ZALO_FOLLOWER',
			'TIKTOK_BM',
			'WHATSAPP',
			'KAKAO_TALK',
		]),
		identifier: z.string().min(1),
		sender: z.string().min(1).optional(),
		body: z.array(z.record(z.string(), z.json())),
	}),
	'people.updateList': z.strictObject({
		listName: z.string().min(1),
		type: z.enum([
			'ID',
			'EXTERNAL_ID',
			'PHONE',
			'EMAIL',
			'LINE',
			'FACEBOOK',
			'TELEGRAM',
			'PUSH',
			'LIVE_CHAT',
			'VIBER_BOTS',
			'INSTAGRAM',
			'INSTAGRAM_DM',
			'TWITTER',
			'APPLE_BUSINESS_CHAT',
			'KAKAO_SANGDAM',
			'OPEN_CHANNEL',
			'ZALO_FOLLOWER',
			'TIKTOK_BM',
			'WHATSAPP',
			'KAKAO_TALK',
		]),
		identifier: z.string().min(1),
		sender: z.string().min(1).optional(),
		body: z.array(z.record(z.string(), z.json())),
	}),
	'people.sendCustomEvents': z.strictObject({
		body: z
			.array(
				z.strictObject({
					eventId: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.nullable()
						.optional(),
					definitionId: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
					occurredTime: z.string().min(1),
					identifier: z.strictObject({
						id: z.union([
							z.string().min(1),
							z.number().int().transform(String),
						]),
						type: z.enum([
							'ID',
							'EXTERNAL_ID',
							'PHONE',
							'EMAIL',
							'LINE',
							'FACEBOOK',
							'TELEGRAM',
							'PUSH',
							'WEB_PUSH',
							'LIVE_CHAT',
							'VIBER_BOTS',
							'INSTAGRAM',
							'INSTAGRAM_DM',
							'TWITTER',
							'APPLE_BUSINESS_CHAT',
							'KAKAO_SANGDAM',
							'GOOGLE_BUSINESS_MESSAGES',
							'WHATSAPP',
							'ZALO_FOLLOWER',
							'TIKTOK_BM',
						]),
						sender: z.string().min(1).nullable().optional(),
					}),
					properties: z.record(z.string(), z.json()).nullable().optional(),
				}),
			)
			.optional(),
	}),
	'people.listEventDefinitions': z.strictObject({
		offset: z.number().int().optional(),
		limit: z.number().int().optional(),
		orderType: z.enum(['Asc', 'Desc']).optional(),
		orderField: z.enum(['DefinitionId', 'Title']).optional(),
		category: z
			.array(z.enum(['external', 'person', 'channel', 'product', 'template']))
			.optional(),
		searchText: z.string().min(1).optional(),
	}),
	'people.createEventDefinition': z.strictObject({
		body: z.strictObject({
			templateId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.nullable()
				.optional(),
			definitionId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.nullable()
				.optional(),
			title: z.string().min(1).nullable().optional(),
			description: z.string().min(1).nullable().optional(),
			fields: z
				.array(
					z.strictObject({
						name: z.string().min(1),
						type: z.enum([
							'String',
							'Boolean',
							'DateTime',
							'Numeric',
							'Decimal',
							'List',
						]),
						schema: z.record(z.string(), z.json()).optional(),
					}),
				)
				.nullable()
				.optional(),
		}),
	}),
	'people.getEventDefinition': z.strictObject({
		definitionId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'people.updateEventDefinition': z.strictObject({
		definitionId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({
			title: z.string().min(1),
			description: z.string().min(1).nullable().optional(),
			fields: z
				.array(
					z.strictObject({
						name: z.string().min(1),
						type: z.enum([
							'String',
							'Boolean',
							'DateTime',
							'Numeric',
							'Decimal',
							'List',
						]),
						schema: z.record(z.string(), z.json()).optional(),
					}),
				)
				.nullable()
				.optional(),
		}),
	}),
	'people.createEventsExportRequest': z.strictObject({
		body: z.strictObject({
			roleArn: z.string().min(1),
			bucket: z.string().min(1),
			region: z.string().min(1),
			directoryPath: z.string().min(1).optional(),
			startTime: z.string().min(1),
			endTime: z.string().min(1),
			definitionIdList: z.array(z.string().min(1)).optional(),
			enrichWithMomentsInfo: z.boolean().optional(),
		}),
	}),
	'people.getEventsExportRequestStatus': z.strictObject({
		requestId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'people.getEventsDefinitionsForExport': z.strictObject({}),
	'people.getSegments': z.strictObject({
		page: z.number().int().optional(),
		size: z.number().int().optional(),
		sort: z.array(z.string().min(1)).optional(),
	}),
	'people.createSegment': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			description: z.string().min(1).optional(),
			query: z.record(z.string(), z.json()).optional(),
			events: z
				.array(
					z.strictObject({
						definitionId: z.union([
							z.string().min(1),
							z.number().int().transform(String),
						]),
						occurrenceCondition: z.record(z.string(), z.json()).optional(),
						timelineCondition: z.record(z.string(), z.json()),
						payloadConditions: z
							.array(z.record(z.string(), z.json()))
							.optional(),
					}),
				)
				.optional(),
		}),
	}),
	'people.getSegment': z.strictObject({
		segmentId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'people.updateSegment': z.strictObject({
		segmentId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		body: z.strictObject({
			name: z.string().min(1),
			description: z.string().min(1).optional(),
			query: z.record(z.string(), z.json()).optional(),
			events: z
				.array(
					z.strictObject({
						definitionId: z.union([
							z.string().min(1),
							z.number().int().transform(String),
						]),
						occurrenceCondition: z.record(z.string(), z.json()).optional(),
						timelineCondition: z.record(z.string(), z.json()),
						payloadConditions: z
							.array(z.record(z.string(), z.json()))
							.optional(),
					}),
				)
				.optional(),
		}),
	}),
	'people.deleteSegment': z.strictObject({
		segmentId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
	}),
	'forms.addFlowParticipants': z.strictObject({
		campaignId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		body: z.strictObject({
			participants: z.array(
				z.strictObject({
					identifyBy: z.record(z.string(), z.json()),
					variables: z.record(z.string(), z.json()).optional(),
					person: z.record(z.string(), z.json()).optional(),
				}),
			),
			notifyUrl: z.string().min(1).optional(),
			callbackData: z.string().min(1).optional(),
			skipMergeDuplicates: z.boolean().optional(),
		}),
	}),
	'forms.removePeopleFromFlow': z.strictObject({
		campaignId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		phone: z.string().min(1).optional(),
		email: z.string().min(1).optional(),
		externalId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
	}),
	'forms.getForms': z.strictObject({
		offset: z.number().int().optional(),
		limit: z.number().int().optional(),
		formType: z
			.enum(['OPT_IN', 'OPT_OUT', 'FACEBOOK', 'LIVECHAT', 'APPLE'])
			.optional(),
		formStatus: z.enum(['ACTIVE', 'DISABLED', 'DRAFT']).optional(),
	}),
	'forms.getForm': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'forms.incrementViewCount': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'forms.submitFormData': z.strictObject({
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.record(z.string(), z.json()),
	}),
	'voice.getCalls': z.strictObject({
		type: z
			.enum(['PHONE', 'SIP', 'WEBRTC', 'VIBER', 'WHATSAPP', 'WEBSOCKET'])
			.optional(),
		callsConfigurationId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		applicationId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		from: z.string().min(1).optional(),
		to: z.string().min(1).optional(),
		direction: z.enum(['INBOUND', 'OUTBOUND']).optional(),
		status: z
			.enum([
				'CALLING',
				'RINGING',
				'PRE_ESTABLISHED',
				'ESTABLISHED',
				'FINISHED',
				'FAILED',
				'CANCELLED',
				'NO_ANSWER',
				'BUSY',
			])
			.optional(),
		startTimeAfter: z.string().min(1).optional(),
		conferenceId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		dialogId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		bulkId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		page: z.number().int().optional(),
		size: z.number().int().optional(),
	}),
	'voice.createCall': z.strictObject({
		body: z.strictObject({
			endpoint: z.looseObject({
				type: z
					.enum(['PHONE', 'SIP', 'WEBRTC', 'VIBER', 'WHATSAPP', 'WEBSOCKET'])
					.optional(),
			}),
			from: z.string().min(1).optional(),
			fromDisplayName: z.string().min(1).optional(),
			connectTimeout: z.number().int().optional(),
			recording: z
				.strictObject({
					recordingType: z.enum(['AUDIO', 'AUDIO_AND_VIDEO']),
					customData: z.record(z.string(), z.json()).optional(),
					filePrefix: z.string().min(1).optional(),
					videoRecordingQuality: z.enum(['HIGH', 'STANDARD']).optional(),
					channels: z.enum(['MONO', 'STEREO']).optional(),
				})
				.optional(),
			machineDetection: z
				.strictObject({
					enabled: z.boolean(),
					messageDetectionTimeout: z.number().int().optional(),
					detectionTime: z.number().optional(),
				})
				.optional(),
			maxDuration: z.number().int().optional(),
			customData: z.record(z.string(), z.json()).optional(),
			callsConfigurationId: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			platform: z
				.strictObject({
					entityId: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
					applicationId: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
				})
				.optional(),
			parentCallId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			externalId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
		}),
	}),
	'voice.getCall': z.strictObject({
		callId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'voice.getCallsHistory': z.strictObject({
		type: z
			.enum(['PHONE', 'SIP', 'WEBRTC', 'VIBER', 'WHATSAPP', 'WEBSOCKET'])
			.optional(),
		callsConfigurationId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		applicationId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		from: z.string().min(1).optional(),
		to: z.string().min(1).optional(),
		direction: z.enum(['INBOUND', 'OUTBOUND']).optional(),
		status: z
			.enum([
				'CALLING',
				'RINGING',
				'PRE_ESTABLISHED',
				'ESTABLISHED',
				'FINISHED',
				'FAILED',
				'CANCELLED',
				'NO_ANSWER',
				'BUSY',
			])
			.optional(),
		startTimeAfter: z.string().min(1).optional(),
		conferenceId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		dialogId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		bulkId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		page: z.number().int().optional(),
		size: z.number().int().optional(),
	}),
	'voice.getCallHistory': z.strictObject({
		callId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'voice.connectWithNewCall': z.strictObject({
		callId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.looseObject({
			callRequest: z.looseObject({
				endpoint: z.looseObject({
					type: z
						.enum(['PHONE', 'SIP', 'WEBRTC', 'VIBER', 'WHATSAPP', 'WEBSOCKET'])
						.optional(),
				}),
				from: z.string().min(1).optional(),
				fromDisplayName: z.string().min(1).optional(),
				connectTimeout: z.number().int().optional(),
				recording: z
					.looseObject({
						recordingType: z.enum(['AUDIO', 'AUDIO_AND_VIDEO']),
						customData: z.record(z.string(), z.json()).optional(),
						filePrefix: z.string().min(1).optional(),
						videoRecordingQuality: z.enum(['HIGH', 'STANDARD']).optional(),
						channels: z.enum(['MONO', 'STEREO']).optional(),
					})
					.optional(),
				machineDetection: z
					.looseObject({
						enabled: z.boolean(),
						messageDetectionTimeout: z.number().int().optional(),
						detectionTime: z.number().optional(),
					})
					.optional(),
				maxDuration: z.number().int().optional(),
				customData: z.record(z.string(), z.json()).optional(),
			}),
			connectOnEarlyMedia: z.boolean().optional(),
			ringbackGeneration: z
				.looseObject({ enabled: z.boolean().optional() })
				.optional(),
			conferenceRequest: z
				.looseObject({
					name: z.string().min(1).optional(),
					recording: z
						.looseObject({
							recordingType: z.enum(['AUDIO', 'AUDIO_AND_VIDEO']),
							conferenceComposition: z.record(z.string(), z.json()).optional(),
							customData: z.record(z.string(), z.json()).optional(),
							filePrefix: z.string().min(1).optional(),
							videoRecordingQuality: z.enum(['HIGH', 'STANDARD']).optional(),
						})
						.optional(),
					maxDuration: z.number().int().optional(),
				})
				.optional(),
		}),
	}),
	'voice.sendRinging': z.strictObject({
		callId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'voice.preAnswerCall': z.strictObject({
		callId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z
			.strictObject({
				ringing: z.boolean().optional(),
				customData: z.record(z.string(), z.json()).optional(),
			})
			.optional(),
	}),
	'voice.answerCall': z.strictObject({
		callId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			customData: z.record(z.string(), z.json()).optional(),
			recording: z
				.strictObject({
					recordingType: z.enum(['AUDIO', 'AUDIO_AND_VIDEO']),
					customData: z.record(z.string(), z.json()).optional(),
					filePrefix: z.string().min(1).optional(),
					channels: z.enum(['MONO', 'STEREO']).optional(),
					videoRecordingQuality: z.enum(['HIGH', 'STANDARD']).optional(),
				})
				.optional(),
		}),
	}),
	'voice.hangupCall': z.strictObject({
		callId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z
			.strictObject({
				errorCode: z
					.enum([
						'NORMAL_HANGUP',
						'MACHINE_DETECTED',
						'NO_ANSWER',
						'BUSY',
						'CANCELLED',
						'REJECTED',
						'FORBIDDEN',
						'DESTINATION_NOT_FOUND',
						'DESTINATION_UNAVAILABLE',
						'INVALID_DESTINATION',
						'INVALID_REQUEST',
						'REQUEST_TIMEOUT',
						'SERVICE_UNAVAILABLE',
					])
					.optional(),
			})
			.optional(),
	}),
	'voice.startMediaStream': z.strictObject({
		callId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			mediaStream: z.strictObject({
				audioProperties: z
					.strictObject({
						mediaStreamConfigId: z.union([
							z.string().min(1),
							z.number().int().transform(String),
						]),
						replaceMedia: z.boolean().optional(),
						multiChannel: z.record(z.string(), z.json()).optional(),
					})
					.optional(),
			}),
		}),
	}),
	'voice.stopMediaStream': z.strictObject({
		callId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'voice.startTtsSession': z.strictObject({
		callId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			language: z.enum([
				'af-za',
				'ar',
				'ar-ma',
				'ar_xa',
				'az-az',
				'be-by',
				'bg',
				'bn',
				'bn-in',
				'bs-ba',
				'ca',
				'cmn-cn',
				'cs',
				'da',
				'de',
				'de-at',
				'de-ch',
				'el',
				'en',
				'en-au',
				'en-ca',
				'en-gb',
				'en-gb-wls',
				'en-ie',
				'en-in',
				'en-ph',
				'es',
				'es-419',
				'es-ar',
				'es-co',
				'es-ec',
				'es-gl',
				'es-mx',
				'es-us',
				'es-ve',
				'et-ee',
				'eu-es',
				'fa-ir',
				'fi',
				'fil-ph',
				'fr',
				'fr-ca',
				'fr-ch',
				'gu',
				'he',
				'hi',
				'hr',
				'hu',
				'id',
				'is',
				'it',
				'ja',
				'kk-kz',
				'kn',
				'ko',
				'lt',
				'lv',
				'mk-mk',
				'ml',
				'mr-in',
				'ms',
				'nb-no',
				'nl',
				'nl-be',
				'no',
				'pa-in',
				'pl',
				'pt-br',
				'pt-pt',
				'ro',
				'ru',
				'sk',
				'sl',
				'sq-al',
				'sr-rs',
				'sv',
				'sw-ke',
				'sw-tz',
				'ta',
				'te',
				'th',
				'tl-ph',
				'tr',
				'uk',
				'ur-in',
				'ur-pk',
				'uz-uz',
				'vi',
				'wls',
				'yue-hk',
				'zh-cn',
				'zh-tw',
			]),
			speechRate: z.number().optional(),
			preferences: z
				.strictObject({
					voiceGender: z.enum(['FEMALE', 'MALE']).optional(),
					voiceName: z
						.enum([
							'Aadita',
							'Aarav bn-IN SX (generative)',
							'Aarav gu-IN SX (generative)',
							'Aarav hi-IN SX (generative)',
							'Aarav ur-IN SX (generative)',
							'Aarohi (neural)',
							'Aarushi (beta)',
							'Aarya',
							'Abbi (neural)',
							'Abigail',
							'Abrielle (beta)',
							'Abril (neural)',
							'Achara (neural)',
							'Achernar ar-XA (generative)',
							'Achernar bg (generative)',
							'Achernar bn-IN (generative)',
							'Achernar cmn-CN (generative)',
							'Achernar cs (generative)',
							'Achernar da-DK (generative)',
							'Achernar el-GR (generative)',
							'Achernar en-IN (generative)',
							'Achernar en-US (generative)',
							'Achernar es-US (generative)',
							'Achernar et-EE (generative)',
							'Achernar fi-FI (generative)',
							'Achernar fr-CA (generative)',
							'Achernar gu-IN (generative)',
							'Achernar he-IL (generative)',
							'Achernar hi-IN (generative)',
							'Achernar hr-HR (generative)',
							'Achernar hu-HU (generative)',
							'Achernar id-ID (generative)',
							'Achernar kn-IN (generative)',
							'Achernar ko-KR (generative)',
							'Achernar lt-LT (generative)',
							'Achernar lv-LV (generative)',
							'Achernar ml-IN (generative)',
							'Achernar mr-IN (generative)',
							'Achernar nb-NO (generative)',
							'Achernar nl-BE (generative)',
							'Achernar pa-IN (generative)',
							'Achernar pl-PL (generative)',
							'Achernar pt-BR (generative)',
							'Achernar ro-RO (generative)',
							'Achernar ru-RU (generative)',
							'Achernar sk-SK (generative)',
							'Achernar sl-SI (generative)',
							'Achernar sr-RS (generative)',
							'Achernar sv-SE (generative)',
							'Achernar sw-KE (generative)',
							'Achernar ta-IN (generative)',
							'Achernar te-IN (generative)',
							'Achernar th-TH (generative)',
							'Achernar tr-TR (generative)',
							'Achernar uk-UA (generative)',
							'Achernar ur-IN (generative)',
							'Achernar vi-VN (generative)',
							'Achernar yue-HK (generative)',
							'Achird ar-XA (generative)',
							'Achird bg (generative)',
							'Achird bn-IN (generative)',
							'Achird cmn-CN (generative)',
							'Achird cs (generative)',
							'Achird da-DK (generative)',
							'Achird el-GR (generative)',
							'Achird en-IN (generative)',
							'Achird en-US (generative)',
							'Achird es-US (generative)',
							'Achird et-EE (generative)',
							'Achird fi-FI (generative)',
							'Achird fr-CA (generative)',
							'Achird gu-IN (generative)',
							'Achird he-IL (generative)',
							'Achird hi-IN (generative)',
							'Achird hr-HR (generative)',
							'Achird hu-HU (generative)',
							'Achird id-ID (generative)',
							'Achird kn-IN (generative)',
							'Achird ko-KR (generative)',
							'Achird lt-LT (generative)',
							'Achird lv-LV (generative)',
							'Achird ml-IN (generative)',
							'Achird mr-IN (generative)',
							'Achird nb-NO (generative)',
							'Achird nl-BE (generative)',
							'Achird pa-IN (generative)',
							'Achird pl-PL (generative)',
							'Achird pt-BR (generative)',
							'Achird ro-RO (generative)',
							'Achird ru-RU (generative)',
							'Achird sk-SK (generative)',
							'Achird sl-SI (generative)',
							'Achird sr-RS (generative)',
							'Achird sv-SE (generative)',
							'Achird sw-KE (generative)',
							'Achird ta-IN (generative)',
							'Achird te-IN (generative)',
							'Achird th-TH (generative)',
							'Achird tr-TR (generative)',
							'Achird uk-UA (generative)',
							'Achird ur-IN (generative)',
							'Achird vi-VN (generative)',
							'Achird yue-HK (generative)',
							'Aditi',
							'Afsana (generative)',
							'Agathe (generative)',
							'Agnese (generative)',
							'Agnieszka (neural)',
							'Agota',
							'Agustina (generative)',
							'Ahmet (neural)',
							'Aigul (neural)',
							'Aina (generative)',
							'Aisha (beta)',
							'Ajay (generative)',
							'Akash (beta)',
							'Akemi (beta)',
							'Alain (neural)',
							'Alba (neural)',
							'Aled (neural)',
							'Alexis (generative)',
							'Alfie (neural)',
							'Alfredo (generative)',
							'Alina (neural)',
							'Alnilam ar-XA (generative)',
							'Alnilam bg (generative)',
							'Alnilam bn-IN (generative)',
							'Alnilam cmn-CN (generative)',
							'Alnilam cs (generative)',
							'Alnilam da-DK (generative)',
							'Alnilam el-GR (generative)',
							'Alnilam en-IN (generative)',
							'Alnilam en-US (generative)',
							'Alnilam es-US (generative)',
							'Alnilam et-EE (generative)',
							'Alnilam fi-FI (generative)',
							'Alnilam fr-CA (generative)',
							'Alnilam gu-IN (generative)',
							'Alnilam he-IL (generative)',
							'Alnilam hi-IN (generative)',
							'Alnilam hr-HR (generative)',
							'Alnilam hu-HU (generative)',
							'Alnilam id-ID (generative)',
							'Alnilam kn-IN (generative)',
							'Alnilam ko-KR (generative)',
							'Alnilam lt-LT (generative)',
							'Alnilam lv-LV (generative)',
							'Alnilam ml-IN (generative)',
							'Alnilam mr-IN (generative)',
							'Alnilam nb-NO (generative)',
							'Alnilam nl-BE (generative)',
							'Alnilam pa-IN (generative)',
							'Alnilam pl-PL (generative)',
							'Alnilam pt-BR (generative)',
							'Alnilam ro-RO (generative)',
							'Alnilam ru-RU (generative)',
							'Alnilam sk-SK (generative)',
							'Alnilam sl-SI (generative)',
							'Alnilam sr-RS (generative)',
							'Alnilam sv-SE (generative)',
							'Alnilam sw-KE (generative)',
							'Alnilam ta-IN (generative)',
							'Alnilam te-IN (generative)',
							'Alnilam th-TH (generative)',
							'Alnilam tr-TR (generative)',
							'Alnilam uk-UA (generative)',
							'Alnilam ur-IN (generative)',
							'Alnilam vi-VN (generative)',
							'Alnilam yue-HK (generative)',
							'Alonso (neural)',
							'Alonso es-419 SX (generative)',
							'Alvaro (generative)',
							'Alvaro (neural)',
							'Ama (generative)',
							'Amal (beta)',
							'Amala (neural)',
							'Amalthea (generative)',
							'Amber (neural)',
							'Ambreen (generative)',
							'Ameera',
							'Amy',
							'Andrei be-BY SX (generative)',
							'Andrei bg-BG SX (generative)',
							'Andrei bs-ba SX (generative)',
							'Andrei cs-CZ SX (generative)',
							'Andrei et-EE SX (generative)',
							'Andrei fi-FI SX (generative)',
							'Andrei hr-HR SX (generative)',
							'Andrei hu-HU SX (generative)',
							'Andrei kk-KZ SX (generative)',
							'Andrei lt-LT SX (generative)',
							'Andrei lv-LV SX (generative)',
							'Andrei mk-MK SX (generative)',
							'Andrei pl-PL SX (generative)',
							'Andrei ru-RU SX (generative)',
							'Andrei sk-SK SX (generative)',
							'Andrei sl-SI SX (generative)',
							'Andrei sq-AL SX (generative)',
							'Andrei sr-RS SX (generative)',
							'Andrei uk-UA SX (generative)',
							'Andrew (neural)',
							'Andromeda (generative)',
							'Aneta',
							'Angela (generative)',
							'Angelo (neural)',
							'Anjali (generative)',
							'Annette (neural)',
							'Annika da-DK SX (generative)',
							'Annika de-DE SX (generative)',
							'Annika et-EE SX (generative)',
							'Annika fi-FI SX (generative)',
							'Annika nl-NL SX (generative)',
							'Annika no SX (generative)',
							'Annika sv-SE SX (generative)',
							'Anouk (generative)',
							'Antoine (neural)',
							'Antoine fr-CA SX (generative)',
							'Antonia (generative)',
							'Antonin (neural)',
							'Antonio (neural)',
							'Aoede ar-XA (generative)',
							'Aoede bg (generative)',
							'Aoede bn-IN (generative)',
							'Aoede cmn-CN (generative)',
							'Aoede cs (generative)',
							'Aoede da-DK (generative)',
							'Aoede el-GR (generative)',
							'Aoede en-IN (generative)',
							'Aoede en-US (generative)',
							'Aoede es-US (generative)',
							'Aoede et-EE (generative)',
							'Aoede fi-FI (generative)',
							'Aoede fr-CA (generative)',
							'Aoede gu-IN (generative)',
							'Aoede he-IL (generative)',
							'Aoede hi-IN (generative)',
							'Aoede hr-HR (generative)',
							'Aoede hu-HU (generative)',
							'Aoede id-ID (generative)',
							'Aoede kn-IN (generative)',
							'Aoede ko-KR (generative)',
							'Aoede lt-LT (generative)',
							'Aoede lv-LV (generative)',
							'Aoede ml-IN (generative)',
							'Aoede mr-IN (generative)',
							'Aoede nb-NO (generative)',
							'Aoede nl-BE (generative)',
							'Aoede pa-IN (generative)',
							'Aoede pl-PL (generative)',
							'Aoede pt-BR (generative)',
							'Aoede ro-RO (generative)',
							'Aoede ru-RU (generative)',
							'Aoede sk-SK (generative)',
							'Aoede sl-SI (generative)',
							'Aoede sr-RS (generative)',
							'Aoede sv-SE (generative)',
							'Aoede sw-KE (generative)',
							'Aoede ta-IN (generative)',
							'Aoede te-IN (generative)',
							'Aoede th-TH (generative)',
							'Aoede tr-TR (generative)',
							'Aoede uk-UA (generative)',
							'Aoede ur-IN (generative)',
							'Aoede vi-VN (generative)',
							'Aoede yue-HK (generative)',
							'Aoi (neural)',
							'Aoi ja-JP SX (generative)',
							'Apollo (generative)',
							'Aquila (generative)',
							'Arabella en-GB SX (generative)',
							'Arabella wls SX (generative)',
							'Arcas (generative)',
							'Ardi (neural)',
							'Aria (neural)',
							'Ariane (neural)',
							'Aries (generative)',
							'Arif (beta)',
							'Arjun',
							'Arjun (generative)',
							'Arjun en-IN SX (generative)',
							'Arnau (neural)',
							'Arnaud (generative)',
							'Artur (generative)',
							'Asad (neural)',
							'Ashley (neural)',
							'Asteria (generative)',
							'Astrid',
							'Athena (generative)',
							'Athina (neural)',
							'Atlas (generative)',
							'Aurelia (generative)',
							'Aurora (generative)',
							'Ava (neural)',
							'Avri (neural)',
							'Axel (generative)',
							'Ayumi (generative)',
							'Bartosz (generative)',
							'Bashkar (neural)',
							'Bayu id-ID SX (generative)',
							'Bayu ms-MY SX (generative)',
							'Bayu tl-PH SX (generative)',
							'Beatrix (generative)',
							'Beatriz (neural)',
							'Bella (neural)',
							'Bence (generative)',
							'Benedita (generative)',
							'Benigno (neural)',
							'Benjamin (generative)',
							'Benoit (generative)',
							'Bernd (neural)',
							'Bhavana kn-IN SX (generative)',
							'Bhavna (generative)',
							'Bianca',
							'Bianca (generative)',
							'Bianca pt-BR SX (generative)',
							'Blessica (neural)',
							'Bo (generative)',
							'Bohdan be-BY SX (generative)',
							'Bohdan bg-BG SX (generative)',
							'Bohdan bs-ba SX (generative)',
							'Bohdan cs-CZ SX (generative)',
							'Bohdan et-EE SX (generative)',
							'Bohdan fi-FI SX (generative)',
							'Bohdan hr-HR SX (generative)',
							'Bohdan hu-HU SX (generative)',
							'Bohdan kk-KZ SX (generative)',
							'Bohdan lt-LT SX (generative)',
							'Bohdan lv-LV SX (generative)',
							'Bohdan mk-MK SX (generative)',
							'Bohdan pl-PL SX (generative)',
							'Bohdan ru-RU SX (generative)',
							'Bohdan sk-SK SX (generative)',
							'Bohdan sl-SI SX (generative)',
							'Bohdan sq-AL SX (generative)',
							'Bohdan sr-RS SX (generative)',
							'Bohdan uk-UA SX (generative)',
							'BongJin (neural)',
							'Borislav (neural)',
							'Bram (generative)',
							'Brandon (neural)',
							'Bree (generative)',
							'Brenda (neural)',
							'Brian',
							'Brian (neural)',
							'Brigitte (generative)',
							'Brigitte (neural)',
							'Brittany (generative)',
							'Brooke (generative)',
							'Brooke en-US SX (generative)',
							'Bruce (generative)',
							'Bruna pt-BR SX (generative)',
							'Bruno (generative)',
							'Calimero (neural)',
							'Callirrhoe ar-XA (generative)',
							'Callirrhoe bg (generative)',
							'Callirrhoe bn-IN (generative)',
							'Callirrhoe cmn-CN (generative)',
							'Callirrhoe cs (generative)',
							'Callirrhoe da-DK (generative)',
							'Callirrhoe el-GR (generative)',
							'Callirrhoe en-IN (generative)',
							'Callirrhoe en-US (generative)',
							'Callirrhoe es-US (generative)',
							'Callirrhoe et-EE (generative)',
							'Callirrhoe fi-FI (generative)',
							'Callirrhoe fr-CA (generative)',
							'Callirrhoe gu-IN (generative)',
							'Callirrhoe he-IL (generative)',
							'Callirrhoe hi-IN (generative)',
							'Callirrhoe hr-HR (generative)',
							'Callirrhoe hu-HU (generative)',
							'Callirrhoe id-ID (generative)',
							'Callirrhoe kn-IN (generative)',
							'Callirrhoe ko-KR (generative)',
							'Callirrhoe lt-LT (generative)',
							'Callirrhoe lv-LV (generative)',
							'Callirrhoe ml-IN (generative)',
							'Callirrhoe mr-IN (generative)',
							'Callirrhoe nb-NO (generative)',
							'Callirrhoe nl-BE (generative)',
							'Callirrhoe pa-IN (generative)',
							'Callirrhoe pl-PL (generative)',
							'Callirrhoe pt-BR (generative)',
							'Callirrhoe ro-RO (generative)',
							'Callirrhoe ru-RU (generative)',
							'Callirrhoe sk-SK (generative)',
							'Callirrhoe sl-SI (generative)',
							'Callirrhoe sr-RS (generative)',
							'Callirrhoe sv-SE (generative)',
							'Callirrhoe sw-KE (generative)',
							'Callirrhoe ta-IN (generative)',
							'Callirrhoe te-IN (generative)',
							'Callirrhoe th-TH (generative)',
							'Callirrhoe tr-TR (generative)',
							'Callirrhoe uk-UA (generative)',
							'Callirrhoe ur-IN (generative)',
							'Callirrhoe vi-VN (generative)',
							'Callirrhoe yue-HK (generative)',
							'Callista (generative)',
							'Camila',
							'Camila es-419 SX (generative)',
							'Camille (generative)',
							'Candela (neural)',
							'Carina (generative)',
							'Carla',
							'Carlota (neural)',
							'Carly (neural)',
							'Carmen',
							'Carmen (generative)',
							'Carmen ca SX (generative)',
							'Carmen es-ES SX (generative)',
							'Carmen es-US SX (generative)',
							'Carmen eu-ES SX (generative)',
							'Carmen gl-ES SX (generative)',
							'Cataldo (neural)',
							'Catarina (generative)',
							'Cecilia (generative)',
							'Cecilio (neural)',
							'Celeste (generative)',
							'Celeste (neural)',
							'Celine',
							'Cesare (generative)',
							'Chantal',
							'Chao',
							'Charlotta (generative)',
							'Charon',
							'Chen (beta)',
							'Chiara (generative)',
							'Chiaying (generative)',
							'Chloe (generative)',
							'Christel (neural)',
							'Christian (generative)',
							'Christoph (neural)',
							'Christopher (neural)',
							'Cinzia (generative)',
							'Claire ar-XA SX (generative)',
							'Claire bg-BG SX (generative)',
							'Claire bn-IN SX (generative)',
							'Claire bs-ba SX (generative)',
							'Claire cs-CZ SX (generative)',
							'Claire da-DK SX (generative)',
							'Claire de-DE SX (generative)',
							'Claire el-GR SX (generative)',
							'Claire en-AU SX (generative)',
							'Claire en-GB SX (generative)',
							'Claire en-IN SX (generative)',
							'Claire en-US SX (generative)',
							'Claire es-ES SX (generative)',
							'Claire es-US SX (generative)',
							'Claire et-EE SX (generative)',
							'Claire fi-FI SX (generative)',
							'Claire fr-CA SX (generative)',
							'Claire fr-FR SX (generative)',
							'Claire gu-IN SX (generative)',
							'Claire he-IL SX (generative)',
							'Claire hi-IN SX (generative)',
							'Claire hr-HR SX (generative)',
							'Claire hu-HU SX (generative)',
							'Claire id-ID SX (generative)',
							'Claire it-IT SX (generative)',
							'Claire ja-JP SX (generative)',
							'Claire kn-IN SX (generative)',
							'Claire ko-KR SX (generative)',
							'Claire lt-LT SX (generative)',
							'Claire lv-LV SX (generative)',
							'Claire ml-IN SX (generative)',
							'Claire mr-IN SX (generative)',
							'Claire nl-BE SX (generative)',
							'Claire nl-NL SX (generative)',
							'Claire pa-IN SX (generative)',
							'Claire pl-PL SX (generative)',
							'Claire pt-BR SX (generative)',
							'Claire ro-RO SX (generative)',
							'Claire ru-RU SX (generative)',
							'Claire sk-SK SX (generative)',
							'Claire sl-SI SX (generative)',
							'Claire sr-RS SX (generative)',
							'Claire sv-SE SX (generative)',
							'Claire sw-KE SX (generative)',
							'Claire ta-IN SX (generative)',
							'Claire te-IN SX (generative)',
							'Claire th-TH SX (generative)',
							'Claire tr-TR SX (generative)',
							'Claire uk-UA SX (generative)',
							'Claire ur-IN SX (generative)',
							'Claire vi-VN SX (generative)',
							'Clara (neural)',
							'Claude (neural)',
							'Claudia (generative)',
							'Cliff (generative)',
							'Cole (generative)',
							'Colette (neural)',
							'Colin (generative)',
							'Conchita',
							'Connor (neural)',
							'Conor (generative)',
							'Conrad (neural)',
							'Cooper en-AU SX (generative)',
							'Cora (generative)',
							'Cora (neural)',
							'Coralie (neural)',
							'Cordelia (generative)',
							'Cornelia (generative)',
							'Cosmin (generative)',
							'Cristiano',
							'Curtis en-US SX (generative)',
							'Daichi (neural)',
							'Dalia (neural)',
							'Dalibor (generative)',
							'Daman (beta)',
							'Damian es-419 SX (generative)',
							'Daniel ar-XA SX (generative)',
							'Daniel bg-BG SX (generative)',
							'Daniel bn-IN SX (generative)',
							'Daniel bs-ba SX (generative)',
							'Daniel cs-CZ SX (generative)',
							'Daniel da-DK SX (generative)',
							'Daniel de-DE SX (generative)',
							'Daniel el-GR SX (generative)',
							'Daniel en-AU SX (generative)',
							'Daniel en-GB SX (generative)',
							'Daniel en-IN SX (generative)',
							'Daniel en-US SX (generative)',
							'Daniel es-ES SX (generative)',
							'Daniel es-US SX (generative)',
							'Daniel et-EE SX (generative)',
							'Daniel fi-FI SX (generative)',
							'Daniel fr-CA SX (generative)',
							'Daniel fr-FR SX (generative)',
							'Daniel gu-IN SX (generative)',
							'Daniel he-IL SX (generative)',
							'Daniel hi-IN SX (generative)',
							'Daniel hr-HR SX (generative)',
							'Daniel hu-HU SX (generative)',
							'Daniel id-ID SX (generative)',
							'Daniel it-IT SX (generative)',
							'Daniel ja-JP SX (generative)',
							'Daniel kn-IN SX (generative)',
							'Daniel ko-KR SX (generative)',
							'Daniel lt-LT SX (generative)',
							'Daniel lv-LV SX (generative)',
							'Daniel ml-IN SX (generative)',
							'Daniel mr-IN SX (generative)',
							'Daniel nl-BE SX (generative)',
							'Daniel nl-NL SX (generative)',
							'Daniel pa-IN SX (generative)',
							'Daniel pl-PL SX (generative)',
							'Daniel pt-BR SX (generative)',
							'Daniel ro-RO SX (generative)',
							'Daniel ru-RU SX (generative)',
							'Daniel sk-SK SX (generative)',
							'Daniel sl-SI SX (generative)',
							'Daniel sr-RS SX (generative)',
							'Daniel sv-SE SX (generative)',
							'Daniel sw-KE SX (generative)',
							'Daniel ta-IN SX (generative)',
							'Daniel te-IN SX (generative)',
							'Daniel th-TH SX (generative)',
							'Daniel tr-TR SX (generative)',
							'Daniel uk-UA SX (generative)',
							'Daniel ur-IN SX (generative)',
							'Daniel vi-VN SX (generative)',
							'Danijela (generative)',
							'Daphne (generative)',
							'Darina',
							'Dario (neural)',
							'Dariya (neural)',
							'Darren (neural)',
							'Daudi (neural)',
							'Daulet (neural)',
							'David',
							'Davide el-GR SX (generative)',
							'Davide it-IT SX (generative)',
							'Davide ro-RO SX (generative)',
							'Davis (neural)',
							'Delia (generative)',
							'Demetra (generative)',
							'Denise (neural)',
							'Denys (generative)',
							'Desislava (generative)',
							'Despina',
							'Dev bn-IN SX (generative)',
							'Dev gu-IN SX (generative)',
							'Dev hi-IN SX (generative)',
							'Dev ur-IN SX (generative)',
							'Dewi (generative)',
							'Dhwani (neural)',
							'Diana (generative)',
							'Diego (neural)',
							'Dilek (generative)',
							'Dinesh (beta)',
							'Diogo pt-pt SX (generative)',
							'Dionisio (generative)',
							'Dirk (generative)',
							'Divya (beta)',
							'Divya (generative)',
							'Divya ml-IN SX (generative)',
							'Divya ta-IN SX (generative)',
							'Divya te-IN SX (generative)',
							'Dmitry (neural)',
							'Domagoj (generative)',
							'Dominic en-US SX (generative)',
							'Dominika (generative)',
							'Donato (neural)',
							'Donovan (generative)',
							'Dora',
							'Draco (generative)',
							'Drew (generative)',
							'Duarte (neural)',
							'Duncan (neural)',
							'Duvan (generative)',
							'Ebisu (generative)',
							'Ecem (generative)',
							'Edgars (generative)',
							'Eduardo (generative)',
							'Elara (generative)',
							'Electra (generative)',
							'Elena (neural)',
							'Elias (neural)',
							'Elio (generative)',
							'Elise (generative)',
							'Elizabeth (neural)',
							'Elke (neural)',
							'Elliot (neural)',
							'Elsa (neural)',
							'Elsie (neural)',
							'Elvira (neural)',
							'Elza (neural)',
							'Emel (neural)',
							'Emil (neural)',
							'Emilio es-mx SX (generative)',
							'Emily (neural)',
							'Emma',
							'Emma (neural)',
							'Emma en-GB SX (generative)',
							'Emma wls SX (generative)',
							'Emre (generative)',
							'Enric (neural)',
							'Enrique',
							'Eric (neural)',
							'Erlend (generative)',
							'Ernesto (generative)',
							'Espen (generative)',
							'Estrella (generative)',
							'Estrella (neural)',
							'Eszter (generative)',
							'Ethan (neural)',
							'Eunji (generative)',
							'Evelin (beta)',
							'Ewa',
							'Ewa (generative)',
							'Fabian (generative)',
							'Fabio (neural)',
							'Fabiola (neural)',
							'Fabrice (neural)',
							'Facundo es-ar SX (generative)',
							'Faisal ar-XA SX (generative)',
							'Faisal az-AZ SX (generative)',
							'Faisal fa-IR SX (generative)',
							'Faisal he-IL SX (generative)',
							'Faisal tr-TR SX (generative)',
							'Fajar (generative)',
							'Fang',
							'Farooq (beta)',
							'Federico (generative)',
							'Fenna (neural)',
							'Fenrir ar-XA (generative)',
							'Fenrir bg (generative)',
							'Fenrir bn-IN (generative)',
							'Fenrir cmn-CN (generative)',
							'Fenrir cs (generative)',
							'Fenrir da-DK (generative)',
							'Fenrir el-GR (generative)',
							'Fenrir en-IN (generative)',
							'Fenrir en-US (generative)',
							'Fenrir es-US (generative)',
							'Fenrir et-EE (generative)',
							'Fenrir fi-FI (generative)',
							'Fenrir fr-CA (generative)',
							'Fenrir gu-IN (generative)',
							'Fenrir he-IL (generative)',
							'Fenrir hi-IN (generative)',
							'Fenrir hr-HR (generative)',
							'Fenrir hu-HU (generative)',
							'Fenrir id-ID (generative)',
							'Fenrir kn-IN (generative)',
							'Fenrir ko-KR (generative)',
							'Fenrir lt-LT (generative)',
							'Fenrir lv-LV (generative)',
							'Fenrir ml-IN (generative)',
							'Fenrir mr-IN (generative)',
							'Fenrir nb-NO (generative)',
							'Fenrir nl-BE (generative)',
							'Fenrir pa-IN (generative)',
							'Fenrir pl-PL (generative)',
							'Fenrir pt-BR (generative)',
							'Fenrir ro-RO (generative)',
							'Fenrir ru-RU (generative)',
							'Fenrir sk-SK (generative)',
							'Fenrir sl-SI (generative)',
							'Fenrir sr-RS (generative)',
							'Fenrir sv-SE (generative)',
							'Fenrir sw-KE (generative)',
							'Fenrir ta-IN (generative)',
							'Fenrir te-IN (generative)',
							'Fenrir th-TH (generative)',
							'Fenrir tr-TR (generative)',
							'Fenrir uk-UA (generative)',
							'Fenrir ur-IN (generative)',
							'Fenrir vi-VN (generative)',
							'Fenrir yue-HK (generative)',
							'Fernanda (generative)',
							'Fernanda (neural)',
							'Fiamma (neural)',
							'Filiz',
							'Finn (neural)',
							'Fiorella (generative)',
							'Fitri (generative)',
							'Flavio (generative)',
							'Fleur (generative)',
							'Florian (generative)',
							'Francisca (neural)',
							'Freya (neural)',
							'Freya en-GB SX (generative)',
							'Freya wls SX (generative)',
							'Frida (generative)',
							'Fuaad',
							'Fujin (generative)',
							'Gabriela (beta)',
							'Gabrijela (neural)',
							'Gadis (neural)',
							'Gagan (neural)',
							'Ganesh (beta)',
							'Gemma (generative)',
							'Genevieve fr-CA SX (generative)',
							'Geraint',
							'Gerardo (neural)',
							'Gergana (generative)',
							'Gianna (beta)',
							'Gianni (neural)',
							'Gilang id-ID SX (generative)',
							'Gilang ms-MY SX (generative)',
							'Gilang tl-PH SX (generative)',
							'Giorgio',
							'Giorgio (generative)',
							'Giovanna (neural)',
							'Giulia el-GR SX (generative)',
							'Giulia it-IT SX (generative)',
							'Giulia ro-RO SX (generative)',
							'Giuseppe (neural)',
							'Gizem (generative)',
							'Gloria (generative)',
							'Goda (generative)',
							'Gokul (generative)',
							'GookMin (neural)',
							'Grace en-US SX (generative)',
							'Gregor (generative)',
							'Gudrun (neural)',
							'Gunnar (neural)',
							'Gurpreet pa-IN SX (generative)',
							'Gustavo (generative)',
							'Guy (neural)',
							'Gwyneth',
							'Haley (generative)',
							'Hamed (neural)',
							'Hannah (generative)',
							'Hans',
							'Haoran (generative)',
							'Haoran cmn-cn SX (generative)',
							'Haoran zh-cn SX (generative)',
							'Harmonia (generative)',
							'Harri (neural)',
							'Hayato (generative)',
							'Hazel en-US SX (generative)',
							'Haziq (generative)',
							'Heather (generative)',
							'Hector (generative)',
							'Helena (generative)',
							'Henri (neural)',
							'Henriques (beta)',
							'Hera (generative)',
							'Hermes (generative)',
							'Hestia (generative)',
							'Hetal (generative)',
							'Hila (neural)',
							'Hillevi (neural)',
							'Himchan (beta)',
							'Hind ar-XA SX (generative)',
							'Hind ar-ma SX (generative)',
							'Hind az-AZ SX (generative)',
							'Hind fa-IR SX (generative)',
							'Hind he-IL SX (generative)',
							'Hind tr-TR SX (generative)',
							'HiuGaai (neural)',
							'HiuMaan (neural)',
							'Hoa (generative)',
							'HoaiMy (neural)',
							'Hollie (neural)',
							'HsiaoChen (neural)',
							'HsiaoYu (neural)',
							'Huang (beta)',
							'Hugo (generative)',
							'Humberto (neural)',
							'Huong th-TH SX (generative)',
							'Huong tl-PH SX (generative)',
							'Huong vi-VN SX (generative)',
							'Hussein (beta)',
							'Hyperion (generative)',
							'Hyunsu (neural)',
							'Hyunwoo (generative)',
							'Ida (generative)',
							'Idan',
							'Imelda (neural)',
							'Imogen en-GB SX (generative)',
							'Imogen wls SX (generative)',
							'InJoon (neural)',
							'Indah (beta)',
							'Ines',
							'Ingrid (neural)',
							'Ioana (generative)',
							'Irene (generative)',
							'Irene (neural)',
							'Iris (generative)',
							'Iris en-US SX (generative)',
							'Irma (neural)',
							'Isabella (neural)',
							'Iselin (neural)',
							'Ishrat (generative)',
							'Isla en-GB SX (generative)',
							'Isla wls SX (generative)',
							'Ivy',
							'Izanami (generative)',
							'Izzah (generative)',
							'Jacek',
							'Jacinda (beta)',
							'Jack (generative)',
							'Jack ar-XA SX (generative)',
							'Jack bg-BG SX (generative)',
							'Jack bn-IN SX (generative)',
							'Jack bs-ba SX (generative)',
							'Jack cs-CZ SX (generative)',
							'Jack da-DK SX (generative)',
							'Jack de-DE SX (generative)',
							'Jack el-GR SX (generative)',
							'Jack en-AU SX (generative)',
							'Jack en-GB SX (generative)',
							'Jack en-IN SX (generative)',
							'Jack en-US SX (generative)',
							'Jack es-ES SX (generative)',
							'Jack es-US SX (generative)',
							'Jack et-EE SX (generative)',
							'Jack fi-FI SX (generative)',
							'Jack fr-CA SX (generative)',
							'Jack fr-FR SX (generative)',
							'Jack gu-IN SX (generative)',
							'Jack he-IL SX (generative)',
							'Jack hi-IN SX (generative)',
							'Jack hr-HR SX (generative)',
							'Jack hu-HU SX (generative)',
							'Jack id-ID SX (generative)',
							'Jack it-IT SX (generative)',
							'Jack ja-JP SX (generative)',
							'Jack kn-IN SX (generative)',
							'Jack ko-KR SX (generative)',
							'Jack lt-LT SX (generative)',
							'Jack lv-LV SX (generative)',
							'Jack ml-IN SX (generative)',
							'Jack mr-IN SX (generative)',
							'Jack nl-BE SX (generative)',
							'Jack nl-NL SX (generative)',
							'Jack pa-IN SX (generative)',
							'Jack pl-PL SX (generative)',
							'Jack pt-BR SX (generative)',
							'Jack ro-RO SX (generative)',
							'Jack ru-RU SX (generative)',
							'Jack sk-SK SX (generative)',
							'Jack sl-SI SX (generative)',
							'Jack sr-RS SX (generative)',
							'Jack sv-SE SX (generative)',
							'Jack sw-KE SX (generative)',
							'Jack ta-IN SX (generative)',
							'Jack te-IN SX (generative)',
							'Jack th-TH SX (generative)',
							'Jack tr-TR SX (generative)',
							'Jack uk-UA SX (generative)',
							'Jack ur-IN SX (generative)',
							'Jack vi-VN SX (generative)',
							'Jacob (neural)',
							'Jacqueline (neural)',
							'Jaime (generative)',
							'Jakub (generative)',
							'Jamal (neural)',
							'Jan',
							'Jan (neural)',
							'Jane (neural)',
							'Janine (generative)',
							'Janus (generative)',
							'Jasna (generative)',
							'Jason (neural)',
							'Javier (generative)',
							'Javier ca SX (generative)',
							'Javier es-ES SX (generative)',
							'Javier es-US SX (generative)',
							'Javier eu-ES SX (generative)',
							'Javier gl-ES SX (generative)',
							'Jean (neural)',
							'Jennifer',
							'Jenny (neural)',
							'Jeppe (neural)',
							'Jeraldo (beta)',
							'Jerome (generative)',
							'Jerome (neural)',
							'JiMin (neural)',
							'Jian (generative)',
							'Jie (generative)',
							'Jignesh (generative)',
							'Jihoon ko-KR SX (generative)',
							'Jina (beta)',
							'Jiwoo ko-KR SX (generative)',
							'Joana (neural)',
							'Joanna',
							'Joanne (neural)',
							'Joey',
							'Jomar (generative)',
							'Jonas (neural)',
							'Jonas da-DK SX (generative)',
							'Jonas de-DE SX (generative)',
							'Jonas et-EE SX (generative)',
							'Jonas fi-FI SX (generative)',
							'Jonas nl-NL SX (generative)',
							'Jonas no SX (generative)',
							'Jonas sv-SE SX (generative)',
							'Jordi (generative)',
							'Jorge (neural)',
							'Josephine (neural)',
							'Josipa (generative)',
							'Judit (generative)',
							'Julien (generative)',
							'Julien fr-FR SX (generative)',
							'Julio (neural)',
							'Julius (generative)',
							'Juno (generative)',
							'Jupiter (generative)',
							'Juraj (generative)',
							'Justin',
							'Justyna (generative)',
							'Jyoti (generative)',
							'Kacper (generative)',
							'Kai (generative)',
							'Kalina (neural)',
							'Kara (generative)',
							'Karim ar-EG SX (generative)',
							'Karl',
							'Karthik ml-IN SX (generative)',
							'Karthik ta-IN SX (generative)',
							'Karthik te-IN SX (generative)',
							'Kasper (neural)',
							'Katja (generative)',
							'Katja (neural)',
							'Kavya (generative)',
							'Kavya bn-IN SX (generative)',
							'Kavya en-IN SX (generative)',
							'Kavya gu-IN SX (generative)',
							'Kavya hi-IN SX (generative)',
							'Kavya ur-IN SX (generative)',
							'Keita (neural)',
							'Kelsey (generative)',
							'Ken (neural)',
							'Kendra',
							'Kenji ar-XA SX (generative)',
							'Kenji bg-BG SX (generative)',
							'Kenji bn-IN SX (generative)',
							'Kenji bs-ba SX (generative)',
							'Kenji cs-CZ SX (generative)',
							'Kenji da-DK SX (generative)',
							'Kenji de-DE SX (generative)',
							'Kenji el-GR SX (generative)',
							'Kenji en-AU SX (generative)',
							'Kenji en-GB SX (generative)',
							'Kenji en-IN SX (generative)',
							'Kenji en-US SX (generative)',
							'Kenji es-ES SX (generative)',
							'Kenji es-US SX (generative)',
							'Kenji et-EE SX (generative)',
							'Kenji fi-FI SX (generative)',
							'Kenji fr-CA SX (generative)',
							'Kenji fr-FR SX (generative)',
							'Kenji gu-IN SX (generative)',
							'Kenji he-IL SX (generative)',
							'Kenji hi-IN SX (generative)',
							'Kenji hr-HR SX (generative)',
							'Kenji hu-HU SX (generative)',
							'Kenji id-ID SX (generative)',
							'Kenji it-IT SX (generative)',
							'Kenji ja-JP SX (generative)',
							'Kenji kn-IN SX (generative)',
							'Kenji ko-KR SX (generative)',
							'Kenji lt-LT SX (generative)',
							'Kenji lv-LV SX (generative)',
							'Kenji ml-IN SX (generative)',
							'Kenji mr-IN SX (generative)',
							'Kenji nl-BE SX (generative)',
							'Kenji nl-NL SX (generative)',
							'Kenji pa-IN SX (generative)',
							'Kenji pl-PL SX (generative)',
							'Kenji pt-BR SX (generative)',
							'Kenji ro-RO SX (generative)',
							'Kenji ru-RU SX (generative)',
							'Kenji sk-SK SX (generative)',
							'Kenji sl-SI SX (generative)',
							'Kenji sr-RS SX (generative)',
							'Kenji sv-SE SX (generative)',
							'Kenji sw-KE SX (generative)',
							'Kenji ta-IN SX (generative)',
							'Kenji te-IN SX (generative)',
							'Kenji th-TH SX (generative)',
							'Kenji tr-TR SX (generative)',
							'Kenji uk-UA SX (generative)',
							'Kenji ur-IN SX (generative)',
							'Kenji vi-VN SX (generative)',
							'Killian (neural)',
							'Kim (neural)',
							'Kimberly',
							'Kinga (generative)',
							'Kirsi (generative)',
							'Kirti (beta)',
							'Kit (generative)',
							'Klarissa (neural)',
							'Klaus (neural)',
							'Konrad (generative)',
							'Kore ar-XA (generative)',
							'Kore bg (generative)',
							'Kore bn-IN (generative)',
							'Kore cmn-CN (generative)',
							'Kore cs (generative)',
							'Kore da-DK (generative)',
							'Kore el-GR (generative)',
							'Kore en-IN (generative)',
							'Kore en-US (generative)',
							'Kore es-US (generative)',
							'Kore et-EE (generative)',
							'Kore fi-FI (generative)',
							'Kore fr-CA (generative)',
							'Kore gu-IN (generative)',
							'Kore he-IL (generative)',
							'Kore hi-IN (generative)',
							'Kore hr-HR (generative)',
							'Kore hu-HU (generative)',
							'Kore id-ID (generative)',
							'Kore kn-IN (generative)',
							'Kore ko-KR (generative)',
							'Kore lt-LT (generative)',
							'Kore lv-LV (generative)',
							'Kore ml-IN (generative)',
							'Kore mr-IN (generative)',
							'Kore nb-NO (generative)',
							'Kore nl-BE (generative)',
							'Kore pa-IN (generative)',
							'Kore pl-PL (generative)',
							'Kore pt-BR (generative)',
							'Kore ro-RO (generative)',
							'Kore ru-RU (generative)',
							'Kore sk-SK (generative)',
							'Kore sl-SI (generative)',
							'Kore sr-RS (generative)',
							'Kore sv-SE (generative)',
							'Kore sw-KE (generative)',
							'Kore ta-IN (generative)',
							'Kore te-IN (generative)',
							'Kore th-TH (generative)',
							'Kore tr-TR (generative)',
							'Kore uk-UA (generative)',
							'Kore ur-IN (generative)',
							'Kore vi-VN (generative)',
							'Kore yue-HK (generative)',
							'Kostas (generative)',
							'Kuanyu (generative)',
							'Laia (neural)',
							'Lana bs-ba SX (generative)',
							'Lara (generative)',
							'Larissa (neural)',
							'Larissa pt-BR SX (generative)',
							'Lars (generative)',
							'Layla ar-XA SX (generative)',
							'Layla az-AZ SX (generative)',
							'Layla fa-IR SX (generative)',
							'Layla he-IL SX (generative)',
							'Layla tr-TR SX (generative)',
							'Lea',
							'Leandro (generative)',
							'Leda (generative)',
							'Leda ar-XA (generative)',
							'Leda bg (generative)',
							'Leda bn-IN (generative)',
							'Leda cmn-CN (generative)',
							'Leda cs (generative)',
							'Leda da-DK (generative)',
							'Leda el-GR (generative)',
							'Leda en-IN (generative)',
							'Leda en-US (generative)',
							'Leda es-US (generative)',
							'Leda et-EE (generative)',
							'Leda fi-FI (generative)',
							'Leda fr-CA (generative)',
							'Leda gu-IN (generative)',
							'Leda he-IL (generative)',
							'Leda hi-IN (generative)',
							'Leda hr-HR (generative)',
							'Leda hu-HU (generative)',
							'Leda id-ID (generative)',
							'Leda kn-IN (generative)',
							'Leda ko-KR (generative)',
							'Leda lt-LT (generative)',
							'Leda lv-LV (generative)',
							'Leda ml-IN (generative)',
							'Leda mr-IN (generative)',
							'Leda nb-NO (generative)',
							'Leda nl-BE (generative)',
							'Leda pa-IN (generative)',
							'Leda pl-PL (generative)',
							'Leda pt-BR (generative)',
							'Leda ro-RO (generative)',
							'Leda ru-RU (generative)',
							'Leda sk-SK (generative)',
							'Leda sl-SI (generative)',
							'Leda sr-RS (generative)',
							'Leda sv-SE (generative)',
							'Leda sw-KE (generative)',
							'Leda ta-IN (generative)',
							'Leda te-IN (generative)',
							'Leda th-TH (generative)',
							'Leda tr-TR (generative)',
							'Leda uk-UA (generative)',
							'Leda ur-IN (generative)',
							'Leda vi-VN (generative)',
							'Leda yue-HK (generative)',
							'Leela (beta)',
							'Leila (neural)',
							'Lena da-DK SX (generative)',
							'Lena de-DE SX (generative)',
							'Lena et-EE SX (generative)',
							'Lena fi-FI SX (generative)',
							'Lena nl-NL SX (generative)',
							'Lena no SX (generative)',
							'Lena sv-SE SX (generative)',
							'Leni (neural)',
							'Leonie (generative)',
							'Leticia (neural)',
							'Lia (neural)',
							'Liam (neural)',
							'Libby (neural)',
							'Liberto (neural)',
							'Lien (beta)',
							'Liezel (generative)',
							'Lijuan (generative)',
							'Lin (beta)',
							'Linda',
							'Linh th-TH SX (generative)',
							'Linh tl-PH SX (generative)',
							'Linh vi-VN SX (generative)',
							'Lisandro (neural)',
							'Liu (beta)',
							'Liv',
							'Livia (generative)',
							'Logan en-US SX (generative)',
							'Lotte',
							'Lotte (generative)',
							'Louisa (neural)',
							'Luciano (generative)',
							'Luciano (neural)',
							'Ludvig (generative)',
							'Lukas (neural)',
							'Luna (generative)',
							'Lupe',
							'Luuk (generative)',
							'Maarten (neural)',
							'Madhur (neural)',
							'Madhura mr-IN SX (generative)',
							'Madina (neural)',
							'Mads',
							'Maeve (generative)',
							'Magdalena (generative)',
							'Mai (beta)',
							'Mai th-TH SX (generative)',
							'Mai tl-PH SX (generative)',
							'Mai vi-VN SX (generative)',
							'Maia (generative)',
							'Maja',
							'Maja (neural)',
							'Mamun (generative)',
							'Manjunath (generative)',
							'Manlok (generative)',
							'Manohar (neural)',
							'Manon fr-FR SX (generative)',
							'Manuela (neural)',
							'Marcelo (generative)',
							'Marcia (generative)',
							'Marco el-GR SX (generative)',
							'Marco it-IT SX (generative)',
							'Marco ro-RO SX (generative)',
							'Marcus (generative)',
							'Marek (neural)',
							'Mariana (generative)',
							'Mariana es-co SX (generative)',
							'Marina (neural)',
							'Marlene',
							'Mars (generative)',
							'Marta (generative)',
							'Marta ca SX (generative)',
							'Marta es-ES SX (generative)',
							'Marta es-US SX (generative)',
							'Marta eu-ES SX (generative)',
							'Marta gl-ES SX (generative)',
							'Martin (generative)',
							'Mateus (generative)',
							'Mathieu',
							'Mathieu (generative)',
							'Matilde pt-pt SX (generative)',
							'Matteo (generative)',
							'Matthew',
							'Mattias (neural)',
							'Maurice (neural)',
							'Mauricio (generative)',
							'Maxim',
							'Maya ar-XA SX (generative)',
							'Maya bg-BG SX (generative)',
							'Maya bn-IN SX (generative)',
							'Maya bs-ba SX (generative)',
							'Maya cs-CZ SX (generative)',
							'Maya da-DK SX (generative)',
							'Maya de-DE SX (generative)',
							'Maya el-GR SX (generative)',
							'Maya en-AU SX (generative)',
							'Maya en-GB SX (generative)',
							'Maya en-IN SX (generative)',
							'Maya en-US SX (generative)',
							'Maya es-ES SX (generative)',
							'Maya es-US SX (generative)',
							'Maya et-EE SX (generative)',
							'Maya fi-FI SX (generative)',
							'Maya fr-CA SX (generative)',
							'Maya fr-FR SX (generative)',
							'Maya gu-IN SX (generative)',
							'Maya he-IL SX (generative)',
							'Maya hi-IN SX (generative)',
							'Maya hr-HR SX (generative)',
							'Maya hu-HU SX (generative)',
							'Maya id-ID SX (generative)',
							'Maya it-IT SX (generative)',
							'Maya ja-JP SX (generative)',
							'Maya kn-IN SX (generative)',
							'Maya ko-KR SX (generative)',
							'Maya lt-LT SX (generative)',
							'Maya lv-LV SX (generative)',
							'Maya ml-IN SX (generative)',
							'Maya mr-IN SX (generative)',
							'Maya nl-BE SX (generative)',
							'Maya nl-NL SX (generative)',
							'Maya pa-IN SX (generative)',
							'Maya pl-PL SX (generative)',
							'Maya pt-BR SX (generative)',
							'Maya ro-RO SX (generative)',
							'Maya ru-RU SX (generative)',
							'Maya sk-SK SX (generative)',
							'Maya sl-SI SX (generative)',
							'Maya sr-RS SX (generative)',
							'Maya sv-SE SX (generative)',
							'Maya sw-KE SX (generative)',
							'Maya ta-IN SX (generative)',
							'Maya te-IN SX (generative)',
							'Maya th-TH SX (generative)',
							'Maya tr-TR SX (generative)',
							'Maya uk-UA SX (generative)',
							'Maya ur-IN SX (generative)',
							'Maya vi-VN SX (generative)',
							'Mayu (neural)',
							'Meena (generative)',
							'Meena ml-IN SX (generative)',
							'Meena ta-IN SX (generative)',
							'Meena te-IN SX (generative)',
							'Meera ar-XA SX (generative)',
							'Meera bg-BG SX (generative)',
							'Meera bn-IN SX (generative)',
							'Meera bs-ba SX (generative)',
							'Meera cs-CZ SX (generative)',
							'Meera da-DK SX (generative)',
							'Meera de-DE SX (generative)',
							'Meera el-GR SX (generative)',
							'Meera en-AU SX (generative)',
							'Meera en-GB SX (generative)',
							'Meera en-IN SX (generative)',
							'Meera en-US SX (generative)',
							'Meera es-ES SX (generative)',
							'Meera es-US SX (generative)',
							'Meera et-EE SX (generative)',
							'Meera fi-FI SX (generative)',
							'Meera fr-CA SX (generative)',
							'Meera fr-FR SX (generative)',
							'Meera gu-IN SX (generative)',
							'Meera he-IL SX (generative)',
							'Meera hi-IN SX (generative)',
							'Meera hr-HR SX (generative)',
							'Meera hu-HU SX (generative)',
							'Meera id-ID SX (generative)',
							'Meera it-IT SX (generative)',
							'Meera ja-JP SX (generative)',
							'Meera kn-IN SX (generative)',
							'Meera ko-KR SX (generative)',
							'Meera lt-LT SX (generative)',
							'Meera lv-LV SX (generative)',
							'Meera ml-IN SX (generative)',
							'Meera mr-IN SX (generative)',
							'Meera nl-BE SX (generative)',
							'Meera nl-NL SX (generative)',
							'Meera pa-IN SX (generative)',
							'Meera pl-PL SX (generative)',
							'Meera pt-BR SX (generative)',
							'Meera ro-RO SX (generative)',
							'Meera ru-RU SX (generative)',
							'Meera sk-SK SX (generative)',
							'Meera sl-SI SX (generative)',
							'Meera sr-RS SX (generative)',
							'Meera sv-SE SX (generative)',
							'Meera sw-KE SX (generative)',
							'Meera ta-IN SX (generative)',
							'Meera te-IN SX (generative)',
							'Meera th-TH SX (generative)',
							'Meera tr-TR SX (generative)',
							'Meera uk-UA SX (generative)',
							'Meera ur-IN SX (generative)',
							'Meera vi-VN SX (generative)',
							'Meghan (generative)',
							'Mehmet (generative)',
							'Meilin zh-cn SX (generative)',
							'Meira',
							'Melia (generative)',
							'Mia',
							'Michelle (neural)',
							'Midhun (neural)',
							'Miguel',
							'Miguel (generative)',
							'Mihaela (generative)',
							'Mikyung (generative)',
							'Miles (generative)',
							'Minerva (generative)',
							'Ming',
							'Minh (generative)',
							'Minho (beta)',
							'Minjun (generative)',
							'Minjun ko-KR SX (generative)',
							'Mizuki',
							'Mohan (neural)',
							'Mohan kn-IN SX (generative)',
							'Monica (neural)',
							'Monique (generative)',
							'Moritz (generative)',
							'Mouna (neural)',
							'Nadine (generative)',
							'Naja',
							'NamMinh (neural)',
							'Namratha (beta)',
							'Nanami (neural)',
							'Nancy (neural)',
							'Naoki (neural)',
							'Natalia',
							'Natasha (neural)',
							'Natchaya (beta)',
							'Naveen (generative)',
							'Neerja (neural)',
							'Neil (neural)',
							'Neptune (generative)',
							'Neringa (generative)',
							'Nestor (generative)',
							'Nestoras (neural)',
							'Nia (neural)',
							'Nicolau (neural)',
							'Nicole',
							'Niels (generative)',
							'Nigel en-GB SX (generative)',
							'Nigel wls SX (generative)',
							'Nijat',
							'Nikhil (generative)',
							'Nil (neural)',
							'Nina en-GB SX (generative)',
							'Nina wls SX (generative)',
							'Niranjan (neural)',
							'Nisha bn-IN SX (generative)',
							'Nisha en-IN SX (generative)',
							'Nisha gu-IN SX (generative)',
							'Nisha hi-IN SX (generative)',
							'Nisha ur-IN SX (generative)',
							'Niwat (neural)',
							'Noah (neural)',
							'Noel (generative)',
							'Noemi (neural)',
							'Noora (neural)',
							'Nora en-US SX (generative)',
							'Nozomi (generative)',
							'Nuria (neural)',
							'Nurin',
							'Nurul (beta)',
							'Odysseus (generative)',
							'Oliver (neural)',
							'Oliver ar-XA SX (generative)',
							'Oliver bg-BG SX (generative)',
							'Oliver bn-IN SX (generative)',
							'Oliver bs-ba SX (generative)',
							'Oliver cs-CZ SX (generative)',
							'Oliver da-DK SX (generative)',
							'Oliver de-DE SX (generative)',
							'Oliver el-GR SX (generative)',
							'Oliver en-AU SX (generative)',
							'Oliver en-GB SX (generative)',
							'Oliver en-IN SX (generative)',
							'Oliver en-US SX (generative)',
							'Oliver es-ES SX (generative)',
							'Oliver es-US SX (generative)',
							'Oliver et-EE SX (generative)',
							'Oliver fi-FI SX (generative)',
							'Oliver fr-CA SX (generative)',
							'Oliver fr-FR SX (generative)',
							'Oliver gu-IN SX (generative)',
							'Oliver he-IL SX (generative)',
							'Oliver hi-IN SX (generative)',
							'Oliver hr-HR SX (generative)',
							'Oliver hu-HU SX (generative)',
							'Oliver id-ID SX (generative)',
							'Oliver it-IT SX (generative)',
							'Oliver ja-JP SX (generative)',
							'Oliver kn-IN SX (generative)',
							'Oliver ko-KR SX (generative)',
							'Oliver lt-LT SX (generative)',
							'Oliver lv-LV SX (generative)',
							'Oliver ml-IN SX (generative)',
							'Oliver mr-IN SX (generative)',
							'Oliver nl-BE SX (generative)',
							'Oliver nl-NL SX (generative)',
							'Oliver pa-IN SX (generative)',
							'Oliver pl-PL SX (generative)',
							'Oliver pt-BR SX (generative)',
							'Oliver ro-RO SX (generative)',
							'Oliver ru-RU SX (generative)',
							'Oliver sk-SK SX (generative)',
							'Oliver sl-SI SX (generative)',
							'Oliver sr-RS SX (generative)',
							'Oliver sv-SE SX (generative)',
							'Oliver sw-KE SX (generative)',
							'Oliver ta-IN SX (generative)',
							'Oliver te-IN SX (generative)',
							'Oliver th-TH SX (generative)',
							'Oliver tr-TR SX (generative)',
							'Oliver uk-UA SX (generative)',
							'Oliver ur-IN SX (generative)',
							'Oliver vi-VN SX (generative)',
							'Olivia (generative)',
							'Olivia (neural)',
							'Ophelia (generative)',
							'Orion (generative)',
							'Orpheus (generative)',
							'Orus ar-XA (generative)',
							'Orus bg (generative)',
							'Orus bn-IN (generative)',
							'Orus cmn-CN (generative)',
							'Orus cs (generative)',
							'Orus da-DK (generative)',
							'Orus el-GR (generative)',
							'Orus en-IN (generative)',
							'Orus en-US (generative)',
							'Orus es-US (generative)',
							'Orus et-EE (generative)',
							'Orus fi-FI (generative)',
							'Orus fr-CA (generative)',
							'Orus gu-IN (generative)',
							'Orus he-IL (generative)',
							'Orus hi-IN (generative)',
							'Orus hr-HR (generative)',
							'Orus hu-HU (generative)',
							'Orus id-ID (generative)',
							'Orus kn-IN (generative)',
							'Orus ko-KR (generative)',
							'Orus lt-LT (generative)',
							'Orus lv-LV (generative)',
							'Orus ml-IN (generative)',
							'Orus mr-IN (generative)',
							'Orus nb-NO (generative)',
							'Orus nl-BE (generative)',
							'Orus pa-IN (generative)',
							'Orus pl-PL (generative)',
							'Orus pt-BR (generative)',
							'Orus ro-RO (generative)',
							'Orus ru-RU (generative)',
							'Orus sk-SK (generative)',
							'Orus sl-SI (generative)',
							'Orus sr-RS (generative)',
							'Orus sv-SE (generative)',
							'Orus sw-KE (generative)',
							'Orus ta-IN (generative)',
							'Orus te-IN (generative)',
							'Orus th-TH (generative)',
							'Orus tr-TR (generative)',
							'Orus uk-UA (generative)',
							'Orus ur-IN (generative)',
							'Orus vi-VN (generative)',
							'Orus yue-HK (generative)',
							'Oskar (generative)',
							'Osman (neural)',
							'Ostap (neural)',
							'Owen en-AU SX (generative)',
							'Paige (generative)',
							'Pallavi (generative)',
							'Pallavi (neural)',
							'Palmira (neural)',
							'Paloma (neural)',
							'Pandora (generative)',
							'Paola (generative)',
							'Patricia (generative)',
							'Paulina es-419 SX (generative)',
							'Pavan (generative)',
							'Pedro (generative)',
							'Pelayo (neural)',
							'Penelope',
							'Pernille (generative)',
							'Pernille (neural)',
							'Perseo (generative)',
							'Petra (neural)',
							'Phoebe (generative)',
							'Pierina (neural)',
							'Pierre (generative)',
							'Pilar (generative)',
							'Pluto (generative)',
							'Polina (neural)',
							'Pontus (generative)',
							'Pooja (generative)',
							'Poppy en-GB SX (generative)',
							'Poppy wls SX (generative)',
							'Prabhat (neural)',
							'Prachi (generative)',
							'Pratik (generative)',
							'Premwadee (neural)',
							'Priya (generative)',
							'Priya ar-XA SX (generative)',
							'Priya bg-BG SX (generative)',
							'Priya bn-IN SX (generative)',
							'Priya bs-ba SX (generative)',
							'Priya cs-CZ SX (generative)',
							'Priya da-DK SX (generative)',
							'Priya de-DE SX (generative)',
							'Priya el-GR SX (generative)',
							'Priya en-AU SX (generative)',
							'Priya en-GB SX (generative)',
							'Priya en-IN SX (generative)',
							'Priya en-US SX (generative)',
							'Priya es-ES SX (generative)',
							'Priya es-US SX (generative)',
							'Priya et-EE SX (generative)',
							'Priya fi-FI SX (generative)',
							'Priya fr-CA SX (generative)',
							'Priya fr-FR SX (generative)',
							'Priya gu-IN SX (generative)',
							'Priya he-IL SX (generative)',
							'Priya hi-IN SX (generative)',
							'Priya hr-HR SX (generative)',
							'Priya hu-HU SX (generative)',
							'Priya id-ID SX (generative)',
							'Priya it-IT SX (generative)',
							'Priya ja-JP SX (generative)',
							'Priya kn-IN SX (generative)',
							'Priya ko-KR SX (generative)',
							'Priya lt-LT SX (generative)',
							'Priya lv-LV SX (generative)',
							'Priya ml-IN SX (generative)',
							'Priya mr-IN SX (generative)',
							'Priya nl-BE SX (generative)',
							'Priya nl-NL SX (generative)',
							'Priya pa-IN SX (generative)',
							'Priya pl-PL SX (generative)',
							'Priya pt-BR SX (generative)',
							'Priya ro-RO SX (generative)',
							'Priya ru-RU SX (generative)',
							'Priya sk-SK SX (generative)',
							'Priya sl-SI SX (generative)',
							'Priya sr-RS SX (generative)',
							'Priya sv-SE SX (generative)',
							'Priya sw-KE SX (generative)',
							'Priya ta-IN SX (generative)',
							'Priya te-IN SX (generative)',
							'Priya th-TH SX (generative)',
							'Priya tr-TR SX (generative)',
							'Priya uk-UA SX (generative)',
							'Priya ur-IN SX (generative)',
							'Priya vi-VN SX (generative)',
							'Quan (beta)',
							'Rafael (generative)',
							'Rafiki (neural)',
							'Rahul (generative)',
							'Rajan ml-IN SX (generative)',
							'Rajan ta-IN SX (generative)',
							'Rajan te-IN SX (generative)',
							'Rajesh (generative)',
							'Ralf (neural)',
							'Raquel (neural)',
							'Rasmus (generative)',
							'Raveena',
							'Ravi (generative)',
							'Rehema (neural)',
							'Reid en-US SX (generative)',
							'Renata (neural)',
							'Renato (generative)',
							'Revati',
							'Reza (beta)',
							'Rhea (generative)',
							'Ricardo',
							'Ricardo (generative)',
							'Rikke (generative)',
							'Rina ja-JP SX (generative)',
							'Rinaldo (neural)',
							'Ritu (generative)',
							'Rizky (generative)',
							'Rizky id-ID SX (generative)',
							'Rizky ms-MY SX (generative)',
							'Rizky tl-PH SX (generative)',
							'Roberto (generative)',
							'Rocco (generative)',
							'Rodrigo (generative)',
							'Roger (neural)',
							'Rohan en-IN SX (generative)',
							'Rok (neural)',
							'Rolf (generative)',
							'Roman (generative)',
							'Ruben',
							'Ruben (generative)',
							'Ruby en-AU SX (generative)',
							'Rufus (generative)',
							'Rui pt-pt SX (generative)',
							'Russell',
							'Ryan (neural)',
							'Sabbir (generative)',
							'Sadaltager ar-XA (generative)',
							'Sadaltager bg (generative)',
							'Sadaltager bn-IN (generative)',
							'Sadaltager cmn-CN (generative)',
							'Sadaltager cs (generative)',
							'Sadaltager da-DK (generative)',
							'Sadaltager el-GR (generative)',
							'Sadaltager en-IN (generative)',
							'Sadaltager en-US (generative)',
							'Sadaltager es-US (generative)',
							'Sadaltager et-EE (generative)',
							'Sadaltager fi-FI (generative)',
							'Sadaltager fr-CA (generative)',
							'Sadaltager gu-IN (generative)',
							'Sadaltager he-IL (generative)',
							'Sadaltager hi-IN (generative)',
							'Sadaltager hr-HR (generative)',
							'Sadaltager hu-HU (generative)',
							'Sadaltager id-ID (generative)',
							'Sadaltager kn-IN (generative)',
							'Sadaltager ko-KR (generative)',
							'Sadaltager lt-LT (generative)',
							'Sadaltager lv-LV (generative)',
							'Sadaltager ml-IN (generative)',
							'Sadaltager mr-IN (generative)',
							'Sadaltager nb-NO (generative)',
							'Sadaltager nl-BE (generative)',
							'Sadaltager pa-IN (generative)',
							'Sadaltager pl-PL (generative)',
							'Sadaltager pt-BR (generative)',
							'Sadaltager ro-RO (generative)',
							'Sadaltager ru-RU (generative)',
							'Sadaltager sk-SK (generative)',
							'Sadaltager sl-SI (generative)',
							'Sadaltager sr-RS (generative)',
							'Sadaltager sv-SE (generative)',
							'Sadaltager sw-KE (generative)',
							'Sadaltager ta-IN (generative)',
							'Sadaltager te-IN (generative)',
							'Sadaltager th-TH (generative)',
							'Sadaltager tr-TR (generative)',
							'Sadaltager uk-UA (generative)',
							'Sadaltager ur-IN (generative)',
							'Sadaltager vi-VN (generative)',
							'Sadaltager yue-HK (generative)',
							'Salli',
							'Salma (neural)',
							'Samantha (beta)',
							'Sander (generative)',
							'Sanne (generative)',
							'Sapna (neural)',
							'Sara (neural)',
							'Sardor (neural)',
							'Saturn (generative)',
							'Saul (neural)',
							'Sayaka (generative)',
							'Sayan (beta)',
							'Sean (generative)',
							'Selena (generative)',
							'Selene (generative)',
							'Selma (neural)',
							'SeoHyeon (neural)',
							'Seojun ko-KR SX (generative)',
							'Seoyeon',
							'Seraphina (neural)',
							'Sergio ca SX (generative)',
							'Sergio es-ES SX (generative)',
							'Sergio es-US SX (generative)',
							'Sergio eu-ES SX (generative)',
							'Sergio gl-ES SX (generative)',
							'Serkan (generative)',
							'Shakir (neural)',
							'Sharon (generative)',
							'Shashank (beta)',
							'Shiori (neural)',
							'Shreya (generative)',
							'Shruti (beta)',
							'Shruti (neural)',
							'Shufen (generative)',
							'Shuvo (generative)',
							'Sienna (generative)',
							'Signe (generative)',
							'Silje (generative)',
							'Silvia (generative)',
							'Sirio (generative)',
							'Sneha (generative)',
							'Sobhana (neural)',
							'Sofia (generative)',
							'Sofie (neural)',
							'Solomiya (generative)',
							'Sonia (neural)',
							'Sonja (generative)',
							'Soojin (generative)',
							'SoonBok (neural)',
							'Sophia (beta)',
							'Sota ja-JP SX (generative)',
							'Sowmya (generative)',
							'Sravani (generative)',
							'Srecko (neural)',
							'Stefan da-DK SX (generative)',
							'Stefan de-DE SX (generative)',
							'Stefan et-EE SX (generative)',
							'Stefan fi-FI SX (generative)',
							'Stefan nl-NL SX (generative)',
							'Stefan no SX (generative)',
							'Stefan sv-SE SX (generative)',
							'Stefano (generative)',
							'Steffan (neural)',
							'Sumaiya (generative)',
							'Sumi (beta)',
							'SunHi (neural)',
							'Sungmin (generative)',
							'Sunita (generative)',
							'Sushmita (beta)',
							'Sven (generative)',
							'Svetlana (neural)',
							'Swara (neural)',
							'Sylvie (neural)',
							'Takumi',
							'Tamas (neural)',
							'Tanishaa (neural)',
							'Tanja (neural)',
							'Tanner (generative)',
							'Tatyana',
							'Teemu (generative)',
							'Teguh (generative)',
							'Teo (neural)',
							'Thalia (generative)',
							'Thalita (neural)',
							'Theia (generative)',
							'Thiago pt-BR SX',
							'Thierry (generative)',
							'Thierry (neural)',
							'Thomas (neural)',
							'Tibor (generative)',
							'Tim (neural)',
							'Tina (neural)',
							'Tobias (generative)',
							'Tobias da-DK SX (generative)',
							'Tobias de-DE SX (generative)',
							'Tobias et-EE SX (generative)',
							'Tobias fi-FI SX (generative)',
							'Tobias nl-NL SX (generative)',
							'Tobias no SX (generative)',
							'Tobias sv-SE SX (generative)',
							'Tomas (generative)',
							'Tomas (neural)',
							'Tony (neural)',
							'Triana (neural)',
							'Triin (generative)',
							'Trisha (generative)',
							'Tuan (beta)',
							'Tunde af-ZA SX (generative)',
							'Tunde sw-KE SX (generative)',
							'Ulyana',
							'Usman (generative)',
							'Uzma (neural)',
							'Uzume (generative)',
							'Valentina (generative)',
							'Valentina es-419 SX (generative)',
							'Valeria el-GR SX (generative)',
							'Valeria it-IT SX (generative)',
							'Valeria ro-RO SX (generative)',
							'Valerio (generative)',
							'Valerio (neural)',
							'Valluvar (neural)',
							'Vani ml-IN SX (generative)',
							'Vani ta-IN SX (generative)',
							'Vani te-IN SX (generative)',
							'Vedran (generative)',
							'Veerle (generative)',
							'Vegard (generative)',
							'Vera (neural)',
							'Verena (generative)',
							'Veronique (generative)',
							'Vesta (generative)',
							'Vicki',
							'Victoria ar-XA SX (generative)',
							'Victoria bg-BG SX (generative)',
							'Victoria bn-IN SX (generative)',
							'Victoria bs-ba SX (generative)',
							'Victoria cs-CZ SX (generative)',
							'Victoria da-DK SX (generative)',
							'Victoria de-DE SX (generative)',
							'Victoria el-GR SX (generative)',
							'Victoria en-AU SX (generative)',
							'Victoria en-GB SX (generative)',
							'Victoria en-IN SX (generative)',
							'Victoria en-US SX (generative)',
							'Victoria es-ES SX (generative)',
							'Victoria es-US SX (generative)',
							'Victoria et-EE SX (generative)',
							'Victoria fi-FI SX (generative)',
							'Victoria fr-CA SX (generative)',
							'Victoria fr-FR SX (generative)',
							'Victoria gu-IN SX (generative)',
							'Victoria he-IL SX (generative)',
							'Victoria hi-IN SX (generative)',
							'Victoria hr-HR SX (generative)',
							'Victoria hu-HU SX (generative)',
							'Victoria id-ID SX (generative)',
							'Victoria it-IT SX (generative)',
							'Victoria ja-JP SX (generative)',
							'Victoria kn-IN SX (generative)',
							'Victoria ko-KR SX (generative)',
							'Victoria lt-LT SX (generative)',
							'Victoria lv-LV SX (generative)',
							'Victoria ml-IN SX (generative)',
							'Victoria mr-IN SX (generative)',
							'Victoria nl-BE SX (generative)',
							'Victoria nl-NL SX (generative)',
							'Victoria pa-IN SX (generative)',
							'Victoria pl-PL SX (generative)',
							'Victoria pt-BR SX (generative)',
							'Victoria ro-RO SX (generative)',
							'Victoria ru-RU SX (generative)',
							'Victoria sk-SK SX (generative)',
							'Victoria sl-SI SX (generative)',
							'Victoria sr-RS SX (generative)',
							'Victoria sv-SE SX (generative)',
							'Victoria sw-KE SX (generative)',
							'Victoria ta-IN SX (generative)',
							'Victoria te-IN SX (generative)',
							'Victoria th-TH SX (generative)',
							'Victoria tr-TR SX (generative)',
							'Victoria uk-UA SX (generative)',
							'Victoria ur-IN SX (generative)',
							'Victoria vi-VN SX (generative)',
							'Victoria wls SX (generative)',
							'Vijay (beta)',
							'Vikram (generative)',
							'Viktoria (generative)',
							'Viktoria (neural)',
							'Vincenzo (generative)',
							'Vinicius pt-BR SX (generative)',
							'Vinoth (generative)',
							'Vishnu (beta)',
							'Vito (generative)',
							'Vitoria',
							'Vivienne (neural)',
							'Vlasta (neural)',
							'Wade (generative)',
							'Wahyu id-ID SX (generative)',
							'Wahyu ms-MY SX (generative)',
							'Wahyu tl-PH SX (generative)',
							'WanLung (neural)',
							'Wang (beta)',
							'Wei cmn-cn SX (generative)',
							'Wenbo (generative)',
							'Wenjing (generative)',
							'Wes (generative)',
							'William (neural)',
							'Wilma (generative)',
							'Xiaochen (neural)',
							'Xiaohan (neural)',
							'Xiaomeng (neural)',
							'Xiaomo (neural)',
							'Xiaoqiu (neural)',
							'Xiaorou (neural)',
							'Xiaorui (neural)',
							'Xiaoxiao (neural)',
							'Xiaoyan (neural)',
							'Xiaoyi (neural)',
							'Xiaozhen (neural)',
							'Ximena (neural)',
							'Yago (neural)',
							'Yana be-BY SX (generative)',
							'Yana bg-BG SX (generative)',
							'Yana bs-ba SX (generative)',
							'Yana cs-CZ SX (generative)',
							'Yana et-EE SX (generative)',
							'Yana fi-FI SX (generative)',
							'Yana hr-HR SX (generative)',
							'Yana hu-HU SX (generative)',
							'Yana kk-KZ SX (generative)',
							'Yana lt-LT SX (generative)',
							'Yana lv-LV SX (generative)',
							'Yana mk-MK SX (generative)',
							'Yana pl-PL SX (generative)',
							'Yana ru-RU SX (generative)',
							'Yana sk-SK SX (generative)',
							'Yana sl-SI SX (generative)',
							'Yana sq-AL SX (generative)',
							'Yana sr-RS SX (generative)',
							'Yana uk-UA SX (generative)',
							'Yannick (generative)',
							'Yara (neural)',
							'Yasmin (neural)',
							'Yasmine (generative)',
							'Yawen (generative)',
							'Yosef',
							'Yousef ar-XA SX (generative)',
							'Ysabel (generative)',
							'YuJin (neural)',
							'YunJhe (neural)',
							'Yunfeng (neural)',
							'Yunhao (neural)',
							'Yunjian (neural)',
							'Yunjie (neural)',
							'Yunxi (neural)',
							'Yunxia (neural)',
							'Yunyang (neural)',
							'Yunye (neural)',
							'Yunze (neural)',
							'Yuting (generative)',
							'Yuto ja-JP SX (generative)',
							'Yves (neural)',
							'Yvette (neural)',
							'Yvonne (generative)',
							'Zariyah (neural)',
							'Zeina',
							'Zeus (generative)',
							'Zeynep (generative)',
							'Zhang (beta)',
							'Zhen (generative)',
							'Zhiyu',
							'Zihan cmn-cn SX (generative)',
							'Zihan zh-cn SX (generative)',
							'Zofia (neural)',
							'Zuri (neural)',
							'Zuzanna (generative)',
						])
						.optional(),
				})
				.optional(),
		}),
	}),
	'voice.speakTtsSession': z.strictObject({
		callId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			text: z.string().min(1).optional(),
			flush: z.boolean().optional(),
		}),
	}),
	'voice.cancelTtsSession': z.strictObject({
		callId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'voice.closeTtsSession': z.strictObject({
		callId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'voice.applicationTransfer': z.strictObject({
		callId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			destinationCallsConfigurationId: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			platform: z
				.strictObject({
					entityId: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
					applicationId: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
				})
				.optional(),
			timeout: z.number().int().optional(),
			customData: z.record(z.string(), z.json()).optional(),
			propagationOptions: z
				.strictObject({
					recordingTransferOptions: z
						.strictObject({ continueCallRecording: z.boolean().optional() })
						.optional(),
				})
				.optional(),
		}),
	}),
	'voice.applicationTransferAccept': z.strictObject({
		callId: z.union([z.string().min(1), z.number().int().transform(String)]),
		transferId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'voice.applicationTransferReject': z.strictObject({
		callId: z.union([z.string().min(1), z.number().int().transform(String)]),
		transferId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'voice.getConferences': z.strictObject({
		name: z.string().min(1).optional(),
		callId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		callsConfigurationId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		applicationId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		startTimeAfter: z.string().min(1).optional(),
		page: z.number().int().optional(),
		size: z.number().int().optional(),
	}),
	'voice.createConference': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1).optional(),
			recording: z
				.strictObject({
					recordingType: z.enum(['AUDIO', 'AUDIO_AND_VIDEO']),
					conferenceComposition: z
						.strictObject({ enabled: z.boolean().optional() })
						.optional(),
					customData: z.record(z.string(), z.json()).optional(),
					filePrefix: z.string().min(1).optional(),
					videoRecordingQuality: z.enum(['HIGH', 'STANDARD']).optional(),
				})
				.optional(),
			maxDuration: z.number().int().optional(),
			callsConfigurationId: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			platform: z
				.strictObject({
					entityId: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
					applicationId: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
				})
				.optional(),
		}),
	}),
	'voice.getConference': z.strictObject({
		conferenceId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'voice.updateConference': z.strictObject({
		conferenceId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({
			muted: z.boolean().optional(),
			deaf: z.boolean().optional(),
			blind: z.boolean().optional(),
		}),
	}),
	'voice.getConferencesHistory': z.strictObject({
		name: z.string().min(1).optional(),
		callId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		callsConfigurationId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		applicationId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		startTimeAfter: z.string().min(1).optional(),
		endTimeBefore: z.string().min(1).optional(),
		page: z.number().int().optional(),
		size: z.number().int().optional(),
	}),
	'voice.getConferenceHistory': z.strictObject({
		conferenceId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'voice.addNewConferenceCall': z.strictObject({
		conferenceId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({
			callRequest: z.strictObject({
				endpoint: z.looseObject({
					type: z
						.enum(['PHONE', 'SIP', 'WEBRTC', 'VIBER', 'WHATSAPP', 'WEBSOCKET'])
						.optional(),
				}),
				from: z.string().min(1).optional(),
				fromDisplayName: z.string().min(1).optional(),
				connectTimeout: z.number().int().optional(),
				recording: z
					.strictObject({
						recordingType: z.enum(['AUDIO', 'AUDIO_AND_VIDEO']),
						customData: z.record(z.string(), z.json()).optional(),
						filePrefix: z.string().min(1).optional(),
						videoRecordingQuality: z.enum(['HIGH', 'STANDARD']).optional(),
						channels: z.enum(['MONO', 'STEREO']).optional(),
					})
					.optional(),
				machineDetection: z
					.strictObject({
						enabled: z.boolean(),
						messageDetectionTimeout: z.number().int().optional(),
						detectionTime: z.number().optional(),
					})
					.optional(),
				maxDuration: z.number().int().optional(),
				customData: z.record(z.string(), z.json()).optional(),
			}),
			connectOnEarlyMedia: z.boolean().optional(),
			ringbackGeneration: z
				.strictObject({ enabled: z.boolean().optional() })
				.optional(),
			role: z
				.looseObject({
					type: z
						.enum(['DEFAULT', 'ADVISOR', 'MONITOR', 'LISTENER', 'AUDITOR'])
						.optional(),
				})
				.optional(),
		}),
	}),
	'voice.addExistingConferenceCall': z.strictObject({
		conferenceId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		callId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z
			.strictObject({
				connectOnEarlyMedia: z.boolean().optional(),
				ringbackGeneration: z
					.strictObject({ enabled: z.boolean().optional() })
					.optional(),
				role: z
					.looseObject({
						type: z
							.enum(['DEFAULT', 'ADVISOR', 'MONITOR', 'LISTENER', 'AUDITOR'])
							.optional(),
					})
					.optional(),
				customData: z.record(z.string(), z.json()).optional(),
			})
			.optional(),
	}),
	'voice.removeConferenceCall': z.strictObject({
		conferenceId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		callId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'voice.updateConferenceCall': z.strictObject({
		conferenceId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		callId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			muted: z.boolean().optional(),
			deaf: z.boolean().optional(),
			blind: z.boolean().optional(),
			role: z
				.looseObject({
					type: z
						.enum(['DEFAULT', 'ADVISOR', 'MONITOR', 'LISTENER', 'AUDITOR'])
						.optional(),
				})
				.optional(),
		}),
	}),
	'voice.hangupConference': z.strictObject({
		conferenceId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'voice.getConferencesRecordings': z.strictObject({
		conferenceId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		callsConfigurationId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		applicationId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		entityId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		conferenceName: z.string().min(1).optional(),
		callId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		callEndpointType: z
			.enum(['PHONE', 'SIP', 'WEBRTC', 'VIBER', 'WHATSAPP', 'WEBSOCKET'])
			.optional(),
		callEndpointIdentifier: z.string().min(1).optional(),
		startTimeAfter: z.string().min(1).optional(),
		endTimeBefore: z.string().min(1).optional(),
		composition: z.boolean().optional(),
		location: z
			.enum([
				'SAO_PAULO',
				'BOGOTA',
				'FRANKFURT',
				'JOHANNESBURG',
				'NEW_YORK',
				'PORTLAND',
				'MOSCOW',
				'SINGAPORE',
				'ISTANBUL',
				'KUALA_LUMPUR',
				'JAKARTA',
				'MUMBAI',
				'HONG_KONG',
				'RIYADH',
			])
			.optional(),
		page: z.number().int().optional(),
		size: z.number().int().optional(),
	}),
	'voice.getConferenceRecordings': z.strictObject({
		conferenceId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		location: z
			.enum([
				'SAO_PAULO',
				'BOGOTA',
				'FRANKFURT',
				'JOHANNESBURG',
				'NEW_YORK',
				'PORTLAND',
				'MOSCOW',
				'SINGAPORE',
				'ISTANBUL',
				'KUALA_LUMPUR',
				'JAKARTA',
				'MUMBAI',
				'HONG_KONG',
				'RIYADH',
			])
			.optional(),
	}),
	'voice.deleteConferenceRecordings': z.strictObject({
		conferenceId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		location: z
			.enum([
				'SAO_PAULO',
				'BOGOTA',
				'FRANKFURT',
				'JOHANNESBURG',
				'NEW_YORK',
				'PORTLAND',
				'MOSCOW',
				'SINGAPORE',
				'ISTANBUL',
				'KUALA_LUMPUR',
				'JAKARTA',
				'MUMBAI',
				'HONG_KONG',
				'RIYADH',
			])
			.optional(),
	}),
	'voice.composeConferenceRecording': z.strictObject({
		conferenceId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		location: z
			.enum([
				'SAO_PAULO',
				'BOGOTA',
				'FRANKFURT',
				'JOHANNESBURG',
				'NEW_YORK',
				'PORTLAND',
				'MOSCOW',
				'SINGAPORE',
				'ISTANBUL',
				'KUALA_LUMPUR',
				'JAKARTA',
				'MUMBAI',
				'HONG_KONG',
				'RIYADH',
			])
			.optional(),
		body: z
			.strictObject({
				deleteCallRecordings: z.boolean().optional(),
				multiChannel: z.strictObject({ enabled: z.boolean() }).optional(),
			})
			.optional(),
	}),
	'voice.sendVoiceMessagesWithAnIvrScenario': z.strictObject({
		body: z.looseObject({
			bulkId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			messages: z.array(
				z.looseObject({
					scenarioId: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
					from: z.string().min(1).optional(),
					destinations: z.array(z.record(z.string(), z.json())),
					notifyUrl: z.string().min(1).optional(),
					notifyContentType: z.string().min(1).optional(),
					notifyContentVersion: z.number().int().optional(),
					callbackData: z.string().min(1).optional(),
					validityPeriod: z.number().int().optional(),
					sendAt: z.string().min(1).optional(),
					retry: z.record(z.string(), z.json()).optional(),
					ringTimeout: z.number().int().optional(),
					sendingSpeed: z.record(z.string(), z.json()).optional(),
					parameters: z.record(z.string(), z.json()).optional(),
					pause: z.number().int().optional(),
					deliveryTimeWindow: z.record(z.string(), z.json()).optional(),
					callTimeout: z.number().int().optional(),
				}),
			),
		}),
	}),
	'voice.sendClickToCallMessage': z.strictObject({
		body: z.strictObject({
			bulkId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			messages: z.array(
				z.strictObject({
					from: z.string().min(1),
					fromB: z.string().min(1).optional(),
					destinationA: z.string().min(1),
					destinationB: z.string().min(1),
					messageId: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
					audioFileUrl: z.string().min(1).optional(),
					text: z.string().min(1).optional(),
					language: z.string().min(1).optional(),
					voice: z.record(z.string(), z.json()).optional(),
					anonymization: z.boolean().optional(),
					notifyUrl: z.string().min(1).optional(),
					notifyContentType: z.string().min(1).optional(),
					notifyContentVersion: z.number().int().optional(),
					maxDuration: z.number().int().optional(),
					warningTime: z.number().int().optional(),
					retry: z.record(z.string(), z.json()).optional(),
					machineDetection: z.string().min(1).optional(),
					deliveryTimeWindow: z.record(z.string(), z.json()).optional(),
				}),
			),
		}),
	}),
	'voice.getVoiceDeliveryReports': z.strictObject({
		bulkId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		messageId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		limit: z.number().int().optional(),
	}),
	'voice.getSentVoiceLogs': z.strictObject({
		from: z.string().min(1).optional(),
		to: z.string().min(1).optional(),
		bulkId: z
			.array(z.union([z.string().min(1), z.number().int().transform(String)]))
			.optional(),
		messageId: z
			.array(z.union([z.string().min(1), z.number().int().transform(String)]))
			.optional(),
		generalStatus: z
			.enum([
				'ACCEPTED',
				'PENDING',
				'UNDELIVERABLE',
				'DELIVERED',
				'EXPIRED',
				'REJECTED',
			])
			.optional(),
		sentSince: z.string().min(1).optional(),
		sentUntil: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		mcc: z.string().min(1).optional(),
		mnc: z.string().min(1).optional(),
	}),
	'voice.getBusinessPhoneNumbers': z.strictObject({
		businessId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		phoneNumbers: z.array(z.string().min(1)).optional(),
		jobName: z.string().min(1).optional(),
		status: z
			.array(
				z.enum([
					'PENDING',
					'REGISTERED',
					'NOT_FOUND',
					'ERROR_INVALID',
					'ERROR_REGISTERED',
					'ERROR_FRAUD',
					'ERROR_UNEXPECTED',
					'UNKNOWN',
				]),
			)
			.optional(),
		reputationAvailable: z
			.array(z.enum(['AVAILABLE', 'UNAVAILABLE', 'NOT_FOUND', 'UNKNOWN']))
			.optional(),
		registeredFrom: z.string().min(1).optional(),
		registeredTo: z.string().min(1).optional(),
		lastUpdatedFrom: z.string().min(1).optional(),
		lastUpdatedTo: z.string().min(1).optional(),
		page: z.number().int().optional(),
		size: z.number().int().optional(),
	}),
	'voice.registerPhoneNumbers': z.strictObject({
		businessId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({
			jobName: z.string().min(1),
			phoneNumbers: z.array(z.string().min(1)),
		}),
	}),
	'voice.deletePhoneNumbers': z.strictObject({
		businessId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		phoneNumbers: z.array(z.string().min(1)).optional(),
		jobName: z.string().min(1).optional(),
	}),
	'voice.getPhoneNumbers': z.strictObject({
		phoneNumbers: z.array(z.string().min(1)).optional(),
		jobName: z.string().min(1).optional(),
		status: z
			.array(
				z.enum([
					'PENDING',
					'REGISTERED',
					'NOT_FOUND',
					'ERROR_INVALID',
					'ERROR_REGISTERED',
					'ERROR_FRAUD',
					'ERROR_UNEXPECTED',
					'UNKNOWN',
				]),
			)
			.optional(),
		reputationAvailable: z
			.array(z.enum(['AVAILABLE', 'UNAVAILABLE', 'NOT_FOUND', 'UNKNOWN']))
			.optional(),
		registeredFrom: z.string().min(1).optional(),
		registeredTo: z.string().min(1).optional(),
		lastUpdatedFrom: z.string().min(1).optional(),
		lastUpdatedTo: z.string().min(1).optional(),
		page: z.number().int().optional(),
		size: z.number().int().optional(),
	}),
	'voice.sendRinglessVoicemail': z.strictObject({
		body: z.strictObject({
			bulkId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			message: z.strictObject({
				sender: z.string().min(1),
				destinations: z.array(z.record(z.string(), z.json())),
				content: z.looseObject({
					type: z.enum(['TEXT', 'AUDIO_ID', 'AUDIO_URL']),
				}),
				notifyUrl: z.string().min(1).optional(),
			}),
		}),
	}),
	'voice.getRinglessVoicemailReports': z.strictObject({
		bulkId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		messageId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		limit: z.number().int().optional(),
	}),
	'voice.getCallsConfigurations': z.strictObject({
		page: z.number().int().optional(),
		size: z.number().int().optional(),
	}),
	'voice.createCallsConfiguration': z.strictObject({
		body: z.strictObject({
			id: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			name: z.string().min(1).optional(),
		}),
	}),
	'voice.getCallsConfiguration': z.strictObject({
		callsConfigurationId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'voice.updateCallsConfiguration': z.strictObject({
		callsConfigurationId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({ name: z.string().min(1).optional() }),
	}),
	'voice.deleteCallsConfiguration': z.strictObject({
		callsConfigurationId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'voice.connectCalls': z.strictObject({
		body: z.looseObject({
			callIds: z.array(
				z.union([z.string().min(1), z.number().int().transform(String)]),
			),
			conferenceRequest: z
				.looseObject({
					name: z.string().min(1).optional(),
					recording: z
						.looseObject({
							recordingType: z.enum(['AUDIO', 'AUDIO_AND_VIDEO']),
							conferenceComposition: z.record(z.string(), z.json()).optional(),
							customData: z.record(z.string(), z.json()).optional(),
							filePrefix: z.string().min(1).optional(),
							videoRecordingQuality: z.enum(['HIGH', 'STANDARD']).optional(),
						})
						.optional(),
					maxDuration: z.number().int().optional(),
				})
				.optional(),
		}),
	}),
	'voice.getDialogs': z.strictObject({
		callsConfigurationId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		applicationId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		state: z
			.enum([
				'CREATED',
				'PRE_ESTABLISHED',
				'ESTABLISHED',
				'FINISHED',
				'FAILED',
				'TRANSFERRING',
			])
			.optional(),
		parentCallId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		childCallId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		startTimeAfter: z.string().min(1).optional(),
		page: z.number().int().optional(),
		size: z.number().int().optional(),
	}),
	'voice.createDialog': z.strictObject({
		body: z.strictObject({
			parentCallId: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			childCallRequest: z
				.strictObject({
					endpoint: z
						.looseObject({
							type: z
								.enum([
									'PHONE',
									'SIP',
									'WEBRTC',
									'VIBER',
									'WHATSAPP',
									'WEBSOCKET',
								])
								.optional(),
						})
						.optional(),
					from: z.string().min(1).optional(),
					fromDisplayName: z.string().min(1).optional(),
					connectTimeout: z.number().int().optional(),
					machineDetection: z
						.strictObject({
							enabled: z.boolean(),
							messageDetectionTimeout: z.number().int().optional(),
							detectionTime: z.number().optional(),
						})
						.optional(),
					customData: z.record(z.string(), z.json()).optional(),
				})
				.optional(),
			recording: z
				.strictObject({
					recordingType: z.enum(['AUDIO', 'AUDIO_AND_VIDEO']),
					dialogComposition: z
						.strictObject({ enabled: z.boolean().optional() })
						.optional(),
					customData: z.record(z.string(), z.json()).optional(),
					filePrefix: z.string().min(1).optional(),
					videoRecordingQuality: z.enum(['HIGH', 'STANDARD']).optional(),
				})
				.optional(),
			maxDuration: z.number().int().optional(),
			propagationOptions: z
				.strictObject({
					childCallHangup: z.boolean().optional(),
					childCallRinging: z.boolean().optional(),
					ringbackGeneration: z
						.strictObject({ enabled: z.boolean().optional() })
						.optional(),
				})
				.optional(),
		}),
	}),
	'voice.createDialogWithExistingCalls': z.strictObject({
		parentCallId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		childCallId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({
			recording: z
				.strictObject({
					recordingType: z.enum(['AUDIO', 'AUDIO_AND_VIDEO']),
					dialogComposition: z
						.strictObject({ enabled: z.boolean().optional() })
						.optional(),
					customData: z.record(z.string(), z.json()).optional(),
					filePrefix: z.string().min(1).optional(),
					videoRecordingQuality: z.enum(['HIGH', 'STANDARD']).optional(),
				})
				.optional(),
			maxDuration: z.number().int().optional(),
			propagationOptions: z
				.strictObject({
					childCallHangup: z.boolean().optional(),
					childCallRinging: z.boolean().optional(),
					ringbackGeneration: z
						.strictObject({ enabled: z.boolean().optional() })
						.optional(),
				})
				.optional(),
		}),
	}),
	'voice.getDialog': z.strictObject({
		dialogId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'voice.getDialogsHistory': z.strictObject({
		callsConfigurationId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		applicationId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		state: z
			.enum([
				'CREATED',
				'PRE_ESTABLISHED',
				'ESTABLISHED',
				'FINISHED',
				'FAILED',
				'TRANSFERRING',
			])
			.optional(),
		parentCallId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		childCallId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		startTimeAfter: z.string().min(1).optional(),
		endTimeBefore: z.string().min(1).optional(),
		page: z.number().int().optional(),
		size: z.number().int().optional(),
	}),
	'voice.getDialogHistory': z.strictObject({
		dialogId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'voice.hangupDialog': z.strictObject({
		dialogId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'numbers.listOwnedNumbers': z.strictObject({
		limit: z.number().int().optional(),
		number: z.string().min(1).optional(),
		page: z.number().int().optional(),
	}),
	'numbers.purchaseNumber': z.strictObject({
		body: z.strictObject({
			numberKey: z.string().min(1).optional(),
			number: z.string().min(1).optional(),
			applicationId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			entityId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
		}),
	}),
	'numbers.getCampaignNumbers': z.strictObject({
		campaignId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'numbers.getAvailableNumbers': z.strictObject({
		limit: z.number().int().optional(),
		number: z.string().min(1).optional(),
		capabilities: z
			.array(z.enum(['SMS', 'VOICE', 'MMS', 'WHATSAPP', 'WHATSAPP_VOICE']))
			.optional(),
		country: z.string().min(1).optional(),
		state: z.string().min(1).optional(),
		npa: z.number().int().optional(),
		nxx: z.number().int().optional(),
		lata: z.number().int().optional(),
		rateCenter: z.string().min(1).optional(),
	}),
	'numbers.getSingleOwnedNumber': z.strictObject({
		numberKey: z.string().min(1),
	}),
	'numbers.updateOwnedNumber': z.strictObject({
		numberKey: z.string().min(1),
		body: z.strictObject({
			applicationId: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			entityId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
		}),
	}),
	'numbers.cancelNumber': z.strictObject({ numberKey: z.string().min(1) }),
	'numbers.getVoiceSetupOnNumber': z.strictObject({
		numberKey: z.string().min(1),
		channel: z.enum(['VOICE', 'WHATSAPP']).optional(),
	}),
	'numbers.updateVoiceSetupOnNumber': z.strictObject({
		numberKey: z.string().min(1),
		body: z.looseObject({
			channel: z.enum(['VOICE', 'WHATSAPP']).optional(),
			applicationId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			entityId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			action: z
				.looseObject({
					type: z
						.enum([
							'PULL',
							'HTTP_FORWARD',
							'SMPP_FORWARD',
							'MAIL_FORWARD',
							'NO_ACTION',
							'BLOCK',
							'AUTORESPONSE',
							'USSD',
							'SEND_BULK_MT',
							'EMAIL_TO_SMS_FORWARD',
							'CNS_FWD',
							'USE_CONVERSATIONS',
							'FORWARD_TO_PSTN',
							'FORWARD_TO_IP',
							'FORWARD_TO_IVR',
							'VOICE_NUMBER_MASKING',
							'VOICE_CALL_DROP',
							'FORWARD_TO_WEBRTC',
							'VOICE_FORWARD_TO_CONVERSATIONS',
							'VOICE_FORWARD_TO_CONVERSATIONS_WITH_FLOW',
							'CALL_FORWARD_TO_APPLICATION',
							'FORWARD_TO_SUBSCRIPTION',
							'FORWARD_TO_CALL_ROUTING',
							'USE_ANSWERS',
							'VOICE_FORWARD_TO_ANSWERS',
							'VOICE_FORWARD_TO_FLOW',
							'VOICE_FORWARD_TO_FLOW_WITH_CONVERSATIONS',
							'FORWARD_TO_OPERATOR_CONNECT',
							'FORWARD_TO_EXTERNAL_INTEGRATION',
							'FORWARD_TO_AI_AGENT',
							'FORWARD_TO_MARKUP_LANGUAGE',
							'OTHER',
						])
						.optional(),
					description: z.string().min(1).optional(),
				})
				.optional(),
		}),
	}),
	'numbers.createVoiceSetupOnNumber': z.strictObject({
		numberKey: z.string().min(1),
		body: z.looseObject({
			channel: z.enum(['VOICE', 'WHATSAPP']).optional(),
			applicationId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			entityId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			action: z
				.looseObject({
					type: z
						.enum([
							'PULL',
							'HTTP_FORWARD',
							'SMPP_FORWARD',
							'MAIL_FORWARD',
							'NO_ACTION',
							'BLOCK',
							'AUTORESPONSE',
							'USSD',
							'SEND_BULK_MT',
							'EMAIL_TO_SMS_FORWARD',
							'CNS_FWD',
							'USE_CONVERSATIONS',
							'FORWARD_TO_PSTN',
							'FORWARD_TO_IP',
							'FORWARD_TO_IVR',
							'VOICE_NUMBER_MASKING',
							'VOICE_CALL_DROP',
							'FORWARD_TO_WEBRTC',
							'VOICE_FORWARD_TO_CONVERSATIONS',
							'VOICE_FORWARD_TO_CONVERSATIONS_WITH_FLOW',
							'CALL_FORWARD_TO_APPLICATION',
							'FORWARD_TO_SUBSCRIPTION',
							'FORWARD_TO_CALL_ROUTING',
							'USE_ANSWERS',
							'VOICE_FORWARD_TO_ANSWERS',
							'VOICE_FORWARD_TO_FLOW',
							'VOICE_FORWARD_TO_FLOW_WITH_CONVERSATIONS',
							'FORWARD_TO_OPERATOR_CONNECT',
							'FORWARD_TO_EXTERNAL_INTEGRATION',
							'FORWARD_TO_AI_AGENT',
							'FORWARD_TO_MARKUP_LANGUAGE',
							'OTHER',
						])
						.optional(),
					description: z.string().min(1).optional(),
				})
				.optional(),
		}),
	}),
	'numbers.deleteVoiceSetupOnNumber': z.strictObject({
		numberKey: z.string().min(1),
		channel: z.enum(['VOICE', 'WHATSAPP']).optional(),
	}),
	'numbers.getCnam': z.strictObject({ numberKey: z.string().min(1) }),
	'numbers.updateCnam': z.strictObject({
		numberKey: z.string().min(1),
		body: z.strictObject({
			storage: z
				.strictObject({
					enabled: z.boolean().optional(),
					name: z.string().min(1),
				})
				.optional(),
			delivery: z.strictObject({ enabled: z.boolean().optional() }).optional(),
		}),
	}),
	'numbers.createCnam': z.strictObject({
		numberKey: z.string().min(1),
		body: z.strictObject({
			storage: z
				.strictObject({
					enabled: z.boolean().optional(),
					name: z.string().min(1),
				})
				.optional(),
			delivery: z.strictObject({ enabled: z.boolean().optional() }).optional(),
		}),
	}),
	'numbers.deleteCnam': z.strictObject({ numberKey: z.string().min(1) }),
	'numbers.getCnamStatus': z.strictObject({ numberKey: z.string().min(1) }),
	'numbers.validateEmergencyService': z.strictObject({
		numberKey: z.string().min(1),
		body: z.strictObject({
			name: z.string().min(1),
			streetName: z.string().min(1),
			streetNumber: z.string().min(1),
			city: z.string().min(1),
			countryCode: z.string().min(1),
			stateCode: z.string().min(1),
			zipCode: z.string().min(1),
			direction: z.enum(['NORTH', 'EAST', 'SOUTH', 'WEST']).optional(),
			suite: z.string().min(1).optional(),
		}),
	}),
	'numbers.getEmergencyService': z.strictObject({
		numberKey: z.string().min(1),
	}),
	'numbers.updateEmergencyService': z.strictObject({
		numberKey: z.string().min(1),
		body: z.strictObject({
			enabled: z.boolean(),
			address: z.strictObject({
				name: z.string().min(1),
				streetName: z.string().min(1),
				streetNumber: z.string().min(1),
				city: z.string().min(1),
				countryCode: z.string().min(1),
				stateCode: z.string().min(1),
				zipCode: z.string().min(1),
				direction: z.enum(['NORTH', 'EAST', 'SOUTH', 'WEST']).optional(),
				suite: z.string().min(1).optional(),
			}),
		}),
	}),
	'numbers.createEmergencyService': z.strictObject({
		numberKey: z.string().min(1),
		body: z.strictObject({
			enabled: z.boolean(),
			address: z.strictObject({
				name: z.string().min(1),
				streetName: z.string().min(1),
				streetNumber: z.string().min(1),
				city: z.string().min(1),
				countryCode: z.string().min(1),
				stateCode: z.string().min(1),
				zipCode: z.string().min(1),
				direction: z.enum(['NORTH', 'EAST', 'SOUTH', 'WEST']).optional(),
				suite: z.string().min(1).optional(),
			}),
		}),
	}),
	'numbers.deleteEmergencyService': z.strictObject({
		numberKey: z.string().min(1),
	}),
	'numbers.getEmergencyServiceStatus': z.strictObject({
		numberKey: z.string().min(1),
	}),
	'numbers.getBrands': z.strictObject({
		id: z
			.array(z.union([z.string().min(1), z.number().int().transform(String)]))
			.optional(),
		type: z.array(z.string().min(1)).optional(),
		nameLike: z.string().min(1).optional(),
		referenceId: z
			.array(z.union([z.string().min(1), z.number().int().transform(String)]))
			.optional(),
		applicationId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		entityId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		page: z.number().int().optional(),
		size: z.number().int().optional(),
		sort: z.array(z.string().min(1)).optional(),
	}),
	'numbers.createBrand': z.strictObject({
		body: z.looseObject({
			applicationId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			entityId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			name: z.string().min(1),
			stage: z.enum(['DRAFT', 'SUBMITTED']).optional(),
			website: z.string().min(1),
			type: z.enum([
				'TOLL_FREE_NUMBER',
				'TENDLC_NON_PROFIT',
				'TENDLC_PRIVATE_COMPANY',
				'TENDLC_PUBLIC_COMPANY',
				'TENDLC_GOVERNMENT',
			]),
		}),
	}),
	'numbers.getBrand': z.strictObject({
		brandId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'numbers.updateBrand': z.strictObject({
		brandId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.looseObject({
			applicationId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			entityId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			name: z.string().min(1),
			stage: z.enum(['DRAFT', 'SUBMITTED']).optional(),
			website: z.string().min(1),
			type: z.enum([
				'TOLL_FREE_NUMBER',
				'TENDLC_NON_PROFIT',
				'TENDLC_PRIVATE_COMPANY',
				'TENDLC_PUBLIC_COMPANY',
				'TENDLC_GOVERNMENT',
			]),
		}),
	}),
	'numbers.deleteBrand': z.strictObject({
		brandId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'numbers.registerBrand': z.strictObject({
		brandId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'numbers.getBrandRegistrarStatuses': z.strictObject({
		brandId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'numbers.brandAuthVerification': z.strictObject({
		brandId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'numbers.submitBrandAppeal': z.strictObject({
		brandId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			explanation: z.string().min(1).optional(),
			documents: z.array(
				z.strictObject({
					documentId: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
					documentType: z
						.enum(['IRS_CP575', 'IRS_TAX_EXEMPT_STATUS_LETTER', 'OTHER'])
						.optional(),
				}),
			),
		}),
	}),
	'numbers.getBrandAppeals': z.strictObject({
		brandId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'numbers.getBrandVets': z.strictObject({
		brandId: z.union([z.string().min(1), z.number().int().transform(String)]),
		page: z.number().int().optional(),
		size: z.number().int().optional(),
		sort: z.array(z.string().min(1)).optional(),
	}),
	'numbers.vetBrand': z.strictObject({
		brandId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			status: z.enum(['PENDING', 'SUCCESS', 'FAILURE']).optional(),
			type: z.enum(['STANDARD', 'ENHANCED', 'POLITICAL']),
			importedVetProvider: z
				.enum(['AEGIS_MOBILE', 'CAMPAIGN_VERIFY', 'WMC_GLOBAL'])
				.optional(),
		}),
	}),
	'numbers.getBrandVet': z.strictObject({
		brandId: z.union([z.string().min(1), z.number().int().transform(String)]),
		vetId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'numbers.updateBrandVet': z.strictObject({
		brandId: z.union([z.string().min(1), z.number().int().transform(String)]),
		vetId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			status: z.enum(['PENDING', 'SUCCESS', 'FAILURE']).optional(),
			type: z.enum(['STANDARD', 'ENHANCED', 'POLITICAL']),
			importedVetProvider: z
				.enum(['AEGIS_MOBILE', 'CAMPAIGN_VERIFY', 'WMC_GLOBAL'])
				.optional(),
		}),
	}),
	'numbers.importExistingBrandVet': z.strictObject({
		brandId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.looseObject({
			type: z.enum(['AEGIS_MOBILE', 'CAMPAIGN_VERIFY', 'WMC_GLOBAL']),
		}),
	}),
	'numbers.getCampaigns': z.strictObject({
		id: z
			.array(z.union([z.string().min(1), z.number().int().transform(String)]))
			.optional(),
		brandId: z
			.array(z.union([z.string().min(1), z.number().int().transform(String)]))
			.optional(),
		type: z.array(z.string().min(1)).optional(),
		nameLike: z.string().min(1).optional(),
		referenceId: z
			.array(z.union([z.string().min(1), z.number().int().transform(String)]))
			.optional(),
		applicationId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		entityId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		stage: z.array(z.string().min(1)).optional(),
		number: z.array(z.string().min(1)).optional(),
		page: z.number().int().optional(),
		size: z.number().int().optional(),
		sort: z.array(z.string().min(1)).optional(),
	}),
	'numbers.createCampaign': z.strictObject({
		body: z.looseObject({
			referenceId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			applicationId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			entityId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			name: z.string().min(1),
			priority: z
				.strictObject({
					priorityId: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
					submittedDate: z.string().min(1).optional(),
				})
				.optional(),
			type: z
				.enum([
					'TEN_DIGIT_LONG_CODE',
					'EXTERNAL_TEN_DIGIT_LONG_CODE',
					'SHORT_CODE',
					'DCA2_TEN_DIGIT_LONG_CODE',
					'TOLL_FREE_NUMBER',
					'TOLL_FREE_UNIFIED_NUMBER',
					'TOLL_FREE_EXTERNALLY_VERIFIED',
					'RCS_SENDER_LAUNCH',
				])
				.optional(),
		}),
	}),
	'numbers.createTollFreeCampaign': z.strictObject({
		body: z.strictObject({
			referenceId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			applicationId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			entityId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			name: z.string().min(1),
			priority: z
				.strictObject({
					priorityId: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
					submittedDate: z.string().min(1).optional(),
				})
				.optional(),
			type: z.enum(['TOLL_FREE_UNIFIED_NUMBER']).optional(),
			privacyPolicyUrl: z.string().min(1).optional(),
			termsAndConditionsUrl: z.string().min(1).optional(),
			messageVolume: z.enum([
				'TEN',
				'HUNDRED',
				'THOUSAND',
				'TEN_THOUSAND',
				'HUNDRED_THOUSAND',
				'TWO_HUNDRED_FIFTY_THOUSAND',
				'FIVE_HUNDRED_THOUSAND',
				'SEVEN_HUNDRED_FIFTY_THOUSAND',
				'ONE_MILLION',
				'FIVE_MILLION',
				'TEN_MILLION_PLUS',
			]),
			numbers: z.array(z.string().min(1)).optional(),
			numberKeys: z.array(z.string().min(1)).optional(),
			useCase: z.enum([
				'TWO_FA',
				'APP_NOTIFICATIONS',
				'APPOINTMENTS',
				'AUCTIONS',
				'AUTO_DEALERSHIP_SERVICES',
				'BANKING',
				'BILLING',
				'BOOKING_CONFIRMATIONS',
				'BUSINESS_UPDATES',
				'COVID_19_ALERTS',
				'CAREER_TRAINING',
				'CHATBOT',
				'CONVERSATIONAL_ALERTS',
				'COURIER_SERVICES_DELIVERIES',
				'EDUCATIONAL',
				'EMERGENCY_ALERTS',
				'EMPLOYEE_ALERTS_NOTIFICATIONS',
				'EVENTS_PLANNING',
				'FINANCIAL_SERVICES',
				'FRAUD_ALERTS',
				'FUNDRAISING',
				'GENERAL_MARKETING',
				'HR_STAFFING',
				'HEALTHCARE',
				'HOUSING_COMMUNITY_UPDATES',
				'INSURANCE_SERVICES',
				'JOB_ALERTS',
				'LEGAL_SERVICES',
				'MIXED',
				'MOTIVATIONAL_REMINDERS',
				'NOTARY_NOTIFICATIONS',
				'NOTIFICATIONS',
				'ORDER_NOTIFICATIONS',
				'POLITICAL',
				'PUBLIC_WORKS',
				'REAL_ESTATE_SERVICES',
				'RECEIPT_NOTIFICATIONS',
				'RELIGIOUS_SERVICES',
				'REPAIR_DIAGNOSTICS_ALERTS',
				'REWARDS_PROGRAM',
				'SURVEYS',
				'SYSTEM_ALERTS',
				'WAITLIST_ALERTS',
				'WEBINAR_REMINDERS',
				'WORKSHOP_ALERTS',
			]),
			programSummary: z.string().min(1),
			exampleMessage: z.string().min(1),
			optIns: z.strictObject({
				keyword: z
					.strictObject({
						callToAction: z.string().min(1).optional(),
						keywords: z.array(z.json()).optional(),
					})
					.optional(),
				web: z
					.strictObject({
						callToAction: z.string().min(1).optional(),
						url: z.string().min(1).optional(),
					})
					.optional(),
				verbal: z
					.strictObject({ callToAction: z.string().min(1).optional() })
					.optional(),
				interactiveVoiceResponse: z
					.strictObject({ callToAction: z.string().min(1).optional() })
					.optional(),
			}),
			optInImageURLs: z.array(z.string().min(1)),
			additionalInformation: z.string().min(1).optional(),
			countryCode: z.string().min(1).optional(),
			address: z
				.strictObject({
					city: z.string().min(1).optional(),
					state: z.string().min(1).optional(),
					street: z.string().min(1).optional(),
					zipCode: z.string().min(1).optional(),
				})
				.optional(),
			supportPhone: z.string().min(1),
			supportEmail: z.string().min(1),
			businessContactFirstName: z.string().min(1),
			businessContactLastName: z.string().min(1),
			legalName: z.string().min(1),
			businessDBA: z.string().min(1).optional(),
			businessName: z.string().min(1).optional(),
			businessWebsite: z.string().min(1),
			customerCareEmail: z.string().min(1).optional(),
			taxId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			taxIdIssuingCountry: z.string().min(1).optional(),
			legalEntityType: z.enum([
				'PRIVATE_COMPANY',
				'PUBLIC_COMPANY',
				'NON_PROFIT',
				'GOVERNMENT',
				'SOLE_PROPRIETOR',
			]),
			businessRegistrationType: z
				.enum([
					'EIN',
					'CBN',
					'NEQ',
					'PROVINCIAL_NUMBER',
					'CRN',
					'VAT',
					'ACN',
					'ABN',
					'BRN',
					'SIREN',
					'SIRET',
					'NZBN',
					'UST_IDNR',
					'CIF',
					'NIF',
					'CNPJ',
					'UID',
					'OTHER',
				])
				.optional(),
			campaignVerifyToken: z.string().min(1).optional(),
			priorityId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
		}),
	}),
	'numbers.getCampaign': z.strictObject({
		campaignId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'numbers.updateCampaign': z.strictObject({
		campaignId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.looseObject({
			referenceId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			applicationId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			entityId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			name: z.string().min(1),
			priority: z
				.strictObject({
					priorityId: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
					submittedDate: z.string().min(1).optional(),
				})
				.optional(),
			type: z
				.enum([
					'TEN_DIGIT_LONG_CODE',
					'EXTERNAL_TEN_DIGIT_LONG_CODE',
					'SHORT_CODE',
					'DCA2_TEN_DIGIT_LONG_CODE',
					'TOLL_FREE_NUMBER',
					'TOLL_FREE_UNIFIED_NUMBER',
					'TOLL_FREE_EXTERNALLY_VERIFIED',
					'RCS_SENDER_LAUNCH',
				])
				.optional(),
		}),
	}),
	'numbers.deleteCampaign': z.strictObject({
		campaignId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'numbers.registerCampaign': z.strictObject({
		campaignId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z
			.strictObject({
				priorityId: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
			})
			.optional(),
	}),
	'numbers.getCampaignNetworkStatuses': z.strictObject({
		campaignId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'subscriptions.getSubscriptions': z.strictObject({
		channel: z.string().min(1),
		page: z.string().min(1).optional(),
		size: z.string().min(1).optional(),
		applicationId: z
			.array(z.union([z.string().min(1), z.number().int().transform(String)]))
			.optional(),
		entityId: z
			.array(z.union([z.string().min(1), z.number().int().transform(String)]))
			.optional(),
		callsConfigurationId: z
			.array(z.union([z.string().min(1), z.number().int().transform(String)]))
			.optional(),
		resource: z.array(z.string().min(1)).optional(),
		user: z.array(z.string().min(1)).optional(),
	}),
	'subscriptions.createSubscription': z.strictObject({
		channel: z.enum([
			'AGENT_OS',
			'APPLE_MESSAGES_FOR_BUSINESS',
			'BLOCKLIST',
			'CUSTOMER_ENGAGEMENT',
			'EMAIL',
			'FACEBOOK',
			'INSTAGRAM',
			'KAKAO_ALIM',
			'KAKAO_BRAND_MESSAGE',
			'LINE',
			'MMS',
			'MOBILE_IDENTITY',
			'MOBILE_PUSH',
			'NUMBER_LOOKUP',
			'OPEN_CHANNEL',
			'RCS',
			'REGISTRATION',
			'SMS',
			'VIBER',
			'VOICE_VIDEO',
			'WEB_PUSH',
			'WHATSAPP',
			'ZALO',
		]),
		body: z.record(z.string(), z.json()),
	}),
	'subscriptions.getSubscription': z.strictObject({
		subscriptionId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		channel: z.enum([
			'AGENT_OS',
			'APPLE_MESSAGES_FOR_BUSINESS',
			'BLOCKLIST',
			'CUSTOMER_ENGAGEMENT',
			'EMAIL',
			'FACEBOOK',
			'INSTAGRAM',
			'KAKAO_ALIM',
			'KAKAO_BRAND_MESSAGE',
			'LINE',
			'MMS',
			'MOBILE_IDENTITY',
			'MOBILE_PUSH',
			'NUMBER_LOOKUP',
			'OPEN_CHANNEL',
			'RCS',
			'REGISTRATION',
			'SMS',
			'VIBER',
			'VOICE_VIDEO',
			'WEB_PUSH',
			'WHATSAPP',
			'ZALO',
		]),
	}),
	'subscriptions.updateSubscription': z.strictObject({
		subscriptionId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		channel: z.enum([
			'AGENT_OS',
			'APPLE_MESSAGES_FOR_BUSINESS',
			'BLOCKLIST',
			'CUSTOMER_ENGAGEMENT',
			'EMAIL',
			'FACEBOOK',
			'INSTAGRAM',
			'KAKAO_ALIM',
			'KAKAO_BRAND_MESSAGE',
			'LINE',
			'MMS',
			'MOBILE_IDENTITY',
			'MOBILE_PUSH',
			'NUMBER_LOOKUP',
			'OPEN_CHANNEL',
			'RCS',
			'REGISTRATION',
			'SMS',
			'VIBER',
			'VOICE_VIDEO',
			'WEB_PUSH',
			'WHATSAPP',
			'ZALO',
		]),
		body: z.record(z.string(), z.json()),
	}),
	'subscriptions.deleteSubscription': z.strictObject({
		subscriptionId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		channel: z.enum([
			'AGENT_OS',
			'APPLE_MESSAGES_FOR_BUSINESS',
			'BLOCKLIST',
			'CUSTOMER_ENGAGEMENT',
			'EMAIL',
			'FACEBOOK',
			'INSTAGRAM',
			'KAKAO_ALIM',
			'KAKAO_BRAND_MESSAGE',
			'LINE',
			'MMS',
			'MOBILE_IDENTITY',
			'MOBILE_PUSH',
			'NUMBER_LOOKUP',
			'OPEN_CHANNEL',
			'RCS',
			'REGISTRATION',
			'SMS',
			'VIBER',
			'VOICE_VIDEO',
			'WEB_PUSH',
			'WHATSAPP',
			'ZALO',
		]),
	}),
	'subscriptions.getProfiles': z.strictObject({
		page: z.string().min(1).optional(),
		size: z.string().min(1).optional(),
	}),
	'subscriptions.createProfile': z.strictObject({
		body: z.strictObject({
			profileId: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			webhook: z
				.strictObject({
					contentType: z.string().min(1).optional(),
					notifyUrl: z.string().min(1),
				})
				.optional(),
			security: z
				.strictObject({
					authId: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
					type: z.enum(['BASIC', 'HMAC', 'OAUTH']).optional(),
					credentials: z.record(z.string(), z.json()).optional(),
				})
				.optional(),
			clientCertificateId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			maxBucketSize: z.number().int().optional(),
			windowSize: z.number().int().optional(),
			connectTimeout: z.number().int().optional(),
			readTimeout: z.number().int().optional(),
			enabledSSLProtocols: z.array(z.enum(['TLSv1.2', 'TLSv1.3'])).optional(),
			headers: z.record(z.string(), z.json()).optional(),
			responseRegex: z.string().min(1).optional(),
			responseBodyRegex: z.string().min(1).optional(),
			rateLimit: z.number().int().optional(),
		}),
	}),
	'subscriptions.getProfile': z.strictObject({
		profileId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'subscriptions.updateProfile': z.strictObject({
		profileId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			webhook: z
				.strictObject({
					contentType: z.string().min(1).optional(),
					notifyUrl: z.string().min(1),
				})
				.optional(),
			security: z
				.strictObject({
					authId: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
				})
				.optional(),
			clientCertificateId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			maxBucketSize: z.number().int().optional(),
			windowSize: z.number().int().optional(),
			connectTimeout: z.number().int().optional(),
			readTimeout: z.number().int().optional(),
			enabledSSLProtocols: z.array(z.enum(['TLSv1.2', 'TLSv1.3'])).optional(),
			headers: z.record(z.string(), z.json()).optional(),
			responseRegex: z.string().min(1).optional(),
			responseBodyRegex: z.string().min(1).optional(),
			rateLimit: z.number().int().optional(),
		}),
	}),
	'subscriptions.deleteProfile': z.strictObject({
		profileId: z.union([z.string().min(1), z.number().int().transform(String)]),
		forced: z.boolean().optional(),
	}),
	'subscriptions.getSecuritySettings': z.strictObject({
		page: z.string().min(1).optional(),
		size: z.string().min(1).optional(),
	}),
	'subscriptions.createSecuritySettings': z.strictObject({
		body: z.strictObject({
			authId: z.union([z.string().min(1), z.number().int().transform(String)]),
			type: z.enum(['BASIC', 'HMAC', 'OAUTH']).optional(),
			credentials: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'subscriptions.getSecuritySetting': z.strictObject({
		authId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'subscriptions.updateSecuritySettings': z.strictObject({
		authId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			type: z.enum(['BASIC', 'HMAC', 'OAUTH']).optional(),
			credentials: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'subscriptions.deleteSecuritySettings': z.strictObject({
		authId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'subscriptions.getCertificatesDetailsPage': z.strictObject({
		search: z.string().min(1).optional(),
		page: z.string().min(1).optional(),
		size: z.string().min(1).optional(),
		sortBy: z.enum(['CERTIFICATE_ID']).optional(),
		direction: z.enum(['ASC', 'DESC']).optional(),
	}),
	'subscriptions.uploadCertificate': z.strictObject({
		body: z.strictObject({
			certificateId: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			certificateContent: z.string().min(1),
			passphrase: z.string().min(1).optional(),
		}),
	}),
	'subscriptions.getCertificateDetails': z.strictObject({
		certificateId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'sms.listLogs': z.strictObject({
		mcc: z.string().min(1).optional(),
		mnc: z.string().min(1).optional(),
		sender: z.string().min(1).optional(),
		destination: z.string().min(1).optional(),
		bulkId: z
			.array(z.union([z.string().min(1), z.number().int().transform(String)]))
			.optional(),
		messageId: z
			.array(z.union([z.string().min(1), z.number().int().transform(String)]))
			.optional(),
		generalStatus: z
			.enum([
				'ACCEPTED',
				'PENDING',
				'UNDELIVERABLE',
				'DELIVERED',
				'EXPIRED',
				'REJECTED',
			])
			.optional(),
		sentSince: z.string().min(1).optional(),
		sentUntil: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		entityId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		applicationId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		campaignReferenceId: z
			.array(z.union([z.string().min(1), z.number().int().transform(String)]))
			.optional(),
		useCursor: z.boolean().optional(),
		cursor: z.string().min(1).optional(),
	}),
	'sms.listInbound': z.strictObject({
		limit: z.number().int().optional(),
		applicationId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		entityId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		campaignReferenceId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
	}),
	'sms.listDeliveryReports': z.strictObject({
		bulkId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		messageId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		limit: z.number().int().optional(),
		entityId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		applicationId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		campaignReferenceId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
	}),
	'sms.listLegacyReports': z.strictObject({
		bulkId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		messageId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		limit: z.number().int().optional(),
		applicationId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		entityId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		campaignReferenceId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
	}),
	'sms.previewMessage': z.strictObject({
		body: z.strictObject({
			text: z.string().min(1),
			languageCode: z.string().min(1).optional(),
			transliteration: z.string().min(1).optional(),
		}),
	}),
	'sms.getScheduledMessages': z.strictObject({
		bulkId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'sms.rescheduleMessages': z.strictObject({
		bulkId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({ sendAt: z.string().min(1) }),
	}),
	'sms.getScheduledMessagesStatus': z.strictObject({
		bulkId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'sms.updateScheduledMessagesStatus': z.strictObject({
		bulkId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			status: z.enum([
				'PENDING',
				'PAUSED',
				'PROCESSING',
				'CANCELED',
				'FINISHED',
				'FAILED',
			]),
		}),
	}),
	'mms.sendMessages': z.strictObject({
		body: z.strictObject({
			messages: z.array(
				z.strictObject({
					sender: z.string().min(1).optional(),
					destinations: z.array(z.record(z.string(), z.json())),
					content: z.record(z.string(), z.json()),
					options: z.record(z.string(), z.json()).optional(),
					webhooks: z.record(z.string(), z.json()).optional(),
				}),
			),
			options: z
				.strictObject({
					schedule: z
						.strictObject({
							bulkId: z
								.union([z.string().min(1), z.number().int().transform(String)])
								.optional(),
							sendAt: z.string().min(1).optional(),
							sendingSpeedLimit: z.record(z.string(), z.json()).optional(),
						})
						.optional(),
					tracking: z
						.strictObject({
							shortenUrl: z.boolean().optional(),
							trackClicks: z.boolean().optional(),
							trackingUrl: z.string().min(1).optional(),
							removeProtocol: z.boolean().optional(),
							customDomain: z.string().min(1).optional(),
						})
						.optional(),
				})
				.optional(),
		}),
	}),
	'mms.getInboundMessages': z.strictObject({
		limit: z.number().int().optional(),
		applicationId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		entityId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
	}),
	'mms.getOutboundMessageDeliveryReports': z.strictObject({
		bulkId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		messageId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		limit: z.number().int().optional(),
		entityId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		applicationId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		campaignReferenceId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
	}),
	'mms.getOutboundMessageLogs': z.strictObject({
		mcc: z.string().min(1).optional(),
		mnc: z.string().min(1).optional(),
		sender: z.string().min(1).optional(),
		destination: z.string().min(1).optional(),
		bulkId: z
			.array(z.union([z.string().min(1), z.number().int().transform(String)]))
			.optional(),
		messageId: z
			.array(z.union([z.string().min(1), z.number().int().transform(String)]))
			.optional(),
		generalStatus: z
			.enum([
				'ACCEPTED',
				'PENDING',
				'UNDELIVERABLE',
				'DELIVERED',
				'EXPIRED',
				'REJECTED',
			])
			.optional(),
		sentSince: z.string().min(1).optional(),
		sentUntil: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		entityId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		applicationId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		campaignReferenceId: z
			.array(z.union([z.string().min(1), z.number().int().transform(String)]))
			.optional(),
		useCursor: z.boolean().optional(),
		cursor: z.string().min(1).optional(),
	}),
	'whatsapp.markMessageAsRead': z.strictObject({
		sender: z.string().min(1),
		messageId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'whatsapp.getUpiPayuPaymentStatus': z.strictObject({
		sender: z.string().min(1),
		paymentId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'whatsapp.getBrazilPaymentStatus': z.strictObject({
		sender: z.string().min(1),
		paymentId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'whatsapp.getUpiPaymentStatus': z.strictObject({
		sender: z.string().min(1),
		paymentId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'whatsapp.getTemplates': z.strictObject({ sender: z.string().min(1) }),
	'whatsapp.createTemplate': z.strictObject({
		sender: z.string().min(1),
		body: z.looseObject({
			name: z.string().min(1),
			language: z.enum([
				'af',
				'sq',
				'ar',
				'ar_EG',
				'ar_AE',
				'ar_LB',
				'ar_MA',
				'ar_QA',
				'az',
				'bn',
				'bn_IN',
				'bg',
				'ca',
				'zh_CN',
				'zh_HK',
				'zh_TW',
				'hr',
				'cs',
				'da',
				'nl',
				'nl_BE',
				'en',
				'en_GB',
				'en_US',
				'en_AE',
				'en_AU',
				'en_CA',
				'en_GH',
				'en_IE',
				'en_IN',
				'en_JM',
				'en_MY',
				'en_NZ',
				'en_QA',
				'en_SG',
				'en_UG',
				'en_ZA',
				'et',
				'fil',
				'fi',
				'fr',
				'fr_BE',
				'fr_CA',
				'fr_CH',
				'fr_CI',
				'fr_MA',
				'ka',
				'de',
				'de_AT',
				'de_CH',
				'el',
				'gu',
				'ha',
				'he',
				'hi',
				'hu',
				'id',
				'ga',
				'it',
				'ja',
				'kn',
				'kk',
				'rw_RW',
				'ko',
				'ky_KG',
				'lo',
				'lv',
				'lt',
				'mk',
				'ms',
				'ml',
				'mr',
				'nb',
				'fa',
				'pl',
				'pt_BR',
				'pt_PT',
				'pa',
				'ro',
				'ru',
				'sr',
				'si_LK',
				'sk',
				'sl',
				'es',
				'es_AR',
				'es_CL',
				'es_CO',
				'es_CR',
				'es_DO',
				'es_EC',
				'es_HN',
				'es_MX',
				'es_PA',
				'es_PE',
				'es_ES',
				'es_UY',
				'sw',
				'sv',
				'ta',
				'te',
				'th',
				'tr',
				'uk',
				'ur',
				'uz',
				'vi',
				'zu',
				'unknown',
			]),
			category: z.enum(['MARKETING', 'AUTHENTICATION', 'UTILITY']),
			structure: z.record(z.string(), z.json()),
			validityPeriod: z
				.strictObject({
					amount: z.number().int(),
					timeUnit: z.enum(['SECONDS', 'MINUTES', 'HOURS']).optional(),
				})
				.optional(),
			platform: z
				.strictObject({
					entityId: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
					applicationId: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
				})
				.optional(),
		}),
	}),
	'whatsapp.deleteTemplate': z.strictObject({
		sender: z.string().min(1),
		templateName: z.string().min(1),
	}),
	'whatsapp.getTemplate': z.strictObject({
		sender: z.string().min(1),
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'whatsapp.editTemplate': z.strictObject({
		sender: z.string().min(1),
		id: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			category: z.enum(['MARKETING', 'AUTHENTICATION', 'UTILITY']).optional(),
			structure: z.record(z.string(), z.json()).optional(),
			validityPeriod: z
				.strictObject({
					amount: z.number().int(),
					timeUnit: z.enum(['SECONDS', 'MINUTES', 'HOURS']).optional(),
				})
				.optional(),
			platform: z
				.strictObject({
					entityId: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
					applicationId: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
				})
				.optional(),
			subCategory: z.enum(['ORDER_STATUS']).optional(),
		}),
	}),
	'whatsapp.getAccountTemplates': z.strictObject({
		sender: z.array(z.string().min(1)).optional(),
		status: z
			.array(
				z.enum([
					'APPROVED',
					'IN_APPEAL',
					'PENDING',
					'REJECTED',
					'PENDING_DELETION',
					'DELETED',
					'REINSTATED',
					'FLAGGED',
					'FIRST_PAUSED',
					'SECOND_PAUSED',
					'DISABLED',
					'ARCHIVED',
					'UNKNOWN',
				]),
			)
			.optional(),
		name: z.string().min(1).optional(),
		language: z
			.array(
				z.enum([
					'af',
					'sq',
					'ar',
					'ar_EG',
					'ar_AE',
					'ar_LB',
					'ar_MA',
					'ar_QA',
					'az',
					'bn',
					'bn_IN',
					'bg',
					'ca',
					'zh_CN',
					'zh_HK',
					'zh_TW',
					'hr',
					'cs',
					'da',
					'nl',
					'nl_BE',
					'en',
					'en_GB',
					'en_US',
					'en_AE',
					'en_AU',
					'en_CA',
					'en_GH',
					'en_IE',
					'en_IN',
					'en_JM',
					'en_MY',
					'en_NZ',
					'en_QA',
					'en_SG',
					'en_UG',
					'en_ZA',
					'et',
					'fil',
					'fi',
					'fr',
					'fr_BE',
					'fr_CA',
					'fr_CH',
					'fr_CI',
					'fr_MA',
					'ka',
					'de',
					'de_AT',
					'de_CH',
					'el',
					'gu',
					'ha',
					'he',
					'hi',
					'hu',
					'id',
					'ga',
					'it',
					'ja',
					'kn',
					'kk',
					'rw_RW',
					'ko',
					'ky_KG',
					'lo',
					'lv',
					'lt',
					'mk',
					'ms',
					'ml',
					'mr',
					'nb',
					'fa',
					'pl',
					'pt_BR',
					'pt_PT',
					'pa',
					'ro',
					'ru',
					'sr',
					'si_LK',
					'sk',
					'sl',
					'es',
					'es_AR',
					'es_CL',
					'es_CO',
					'es_CR',
					'es_DO',
					'es_EC',
					'es_HN',
					'es_MX',
					'es_PA',
					'es_PE',
					'es_ES',
					'es_UY',
					'sw',
					'sv',
					'ta',
					'te',
					'th',
					'tr',
					'uk',
					'ur',
					'uz',
					'vi',
					'zu',
					'unknown',
				]),
			)
			.optional(),
		category: z
			.array(z.enum(['MARKETING', 'AUTHENTICATION', 'UTILITY']))
			.optional(),
		applicationId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		entityId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		page: z.number().int().optional(),
		size: z.number().int().optional(),
		orderBy: z.string().min(1).optional(),
	}),
	'whatsapp.getFlows': z.strictObject({ sender: z.string().min(1) }),
	'whatsapp.createFlow': z.strictObject({
		sender: z.string().min(1),
		body: z.strictObject({
			name: z.string().min(1),
			categories: z.array(
				z.enum([
					'SIGN_UP',
					'SIGN_IN',
					'APPOINTMENT_BOOKING',
					'LEAD_GENERATION',
					'CONTACT_US',
					'CUSTOMER_SUPPORT',
					'SURVEY',
					'OTHER',
					'SHOPPING',
					'UNKNOWN',
				]),
			),
			cloneFlowId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
		}),
	}),
	'whatsapp.deleteFlow': z.strictObject({
		sender: z.string().min(1),
		flowId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'whatsapp.updateFlow': z.strictObject({
		sender: z.string().min(1),
		flowId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			name: z.string().min(1).optional(),
			categories: z
				.array(
					z.enum([
						'SIGN_UP',
						'SIGN_IN',
						'APPOINTMENT_BOOKING',
						'LEAD_GENERATION',
						'CONTACT_US',
						'CUSTOMER_SUPPORT',
						'SURVEY',
						'OTHER',
						'SHOPPING',
						'UNKNOWN',
					]),
				)
				.optional(),
		}),
	}),
	'whatsapp.publishFlow': z.strictObject({
		sender: z.string().min(1),
		flowId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'whatsapp.getFlowJson': z.strictObject({
		sender: z.string().min(1),
		flowId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'whatsapp.addFlowJson': z.strictObject({
		sender: z.string().min(1),
		flowId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.record(z.string(), z.json()),
	}),
	'whatsapp.deprecateFlow': z.strictObject({
		sender: z.string().min(1),
		flowId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'whatsapp.getFlowPreview': z.strictObject({
		sender: z.string().min(1),
		flowId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'whatsapp.generateFlow': z.strictObject({
		sender: z.string().min(1),
		body: z.strictObject({
			prompt: z.string().min(1),
			responseId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
		}),
	}),
	'whatsapp.deleteMedia': z.strictObject({
		sender: z.string().min(1),
		body: z.strictObject({ url: z.string().min(1) }),
	}),
	'whatsapp.getSendersQuality': z.strictObject({
		senders: z.array(z.string().min(1)),
	}),
	'whatsapp.getSenderBusinessInfo': z.strictObject({
		sender: z.string().min(1),
	}),
	'whatsapp.updateSenderBusinessInfo': z.strictObject({
		sender: z.string().min(1),
		body: z.strictObject({
			about: z.string().min(1).optional(),
			address: z.string().min(1).optional(),
			description: z.string().min(1).optional(),
			email: z.string().min(1).optional(),
			vertical: z
				.enum([
					'AUTOMOTIVE',
					'BEAUTY_AND_SPA_AND_SALON',
					'CLOTHING_AND_APPAREL',
					'EDUCATION',
					'ENTERTAINMENT',
					'EVENT_PLANNING_AND_SERVICE',
					'FINANCE_AND_BANKING',
					'FOOD_AND_GROCERY',
					'PUBLIC_SERVICE',
					'HOTEL_AND_LODGING',
					'MEDICAL_AND_HEALTH',
					'NON_PROFIT',
					'PROFESSIONAL_SERVICES',
					'SHOPPING_AND_RETAIL',
					'TRAVEL_AND_TRANSPORTATION',
					'RESTAURANT',
					'OTHER',
					'UNKNOWN',
				])
				.optional(),
			websites: z.array(z.string().min(1)).optional(),
			logoUrl: z.string().min(1).optional(),
		}),
	}),
	'whatsapp.getCallingPermission': z.strictObject({
		sender: z.string().min(1),
		identifier: z.string().min(1),
	}),
	'whatsapp.enableVoice': z.strictObject({
		sender: z.string().min(1),
		body: z.strictObject({
			callIconVisibility: z.enum(['DEFAULT', 'DISABLE_ALL']).optional(),
			callbackPermissionStatus: z.enum(['ENABLED', 'DISABLED']).optional(),
		}),
	}),
	'whatsapp.disableVoice': z.strictObject({ sender: z.string().min(1) }),
	'whatsapp.getCallingStatus': z.strictObject({ sender: z.string().min(1) }),
	'whatsapp.getSenderPublicKey': z.strictObject({ sender: z.string().min(1) }),
	'whatsapp.addSender': z.strictObject({
		businessAccountId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		body: z.strictObject({
			countryCode: z.string().min(1),
			phoneNumber: z.string().min(1),
			displayName: z.string().min(1),
			type: z.enum(['EXTERNAL_SMS', 'EXTERNAL_VOICE']),
			locale: z.string().min(1),
		}),
	}),
	'whatsapp.retrySenderVerification': z.strictObject({
		sender: z.string().min(1),
		body: z.strictObject({
			type: z.enum(['EXTERNAL_SMS', 'EXTERNAL_VOICE']),
			locale: z.string().min(1),
		}),
	}),
	'whatsapp.verifySender': z.strictObject({
		sender: z.string().min(1),
		body: z.strictObject({ code: z.string().min(1) }),
	}),
	'whatsapp.sendTemplateMessage': z.strictObject({
		body: z.strictObject({
			messages: z.array(
				z.strictObject({
					from: z.string().min(1),
					to: z.string().min(1),
					messageId: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
					content: z.record(z.string(), z.json()),
					callbackData: z.string().min(1).optional(),
					notifyUrl: z.string().min(1).optional(),
					urlOptions: z.record(z.string(), z.json()).optional(),
					smsFailover: z.record(z.string(), z.json()).optional(),
					entityId: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
					applicationId: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
					context: z.record(z.string(), z.json()).optional(),
				}),
			),
			bulkId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
		}),
	}),
	'whatsapp.sendTextMessage': z.strictObject({
		body: z.strictObject({
			from: z.string().min(1),
			to: z.string().min(1),
			messageId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			content: z.strictObject({
				text: z.string().min(1),
				previewUrl: z.boolean().optional(),
			}),
			callbackData: z.string().min(1).optional(),
			notifyUrl: z.string().min(1).optional(),
			urlOptions: z
				.strictObject({
					shortenUrl: z.boolean().optional(),
					trackClicks: z.boolean().optional(),
					trackingUrl: z.string().min(1).optional(),
					removeProtocol: z.boolean().optional(),
					customDomain: z.string().min(1).optional(),
				})
				.optional(),
			entityId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			applicationId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			context: z
				.strictObject({
					replyToMessageId: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
				})
				.optional(),
		}),
	}),
	'whatsapp.sendDocumentMessage': z.strictObject({
		body: z.strictObject({
			from: z.string().min(1),
			to: z.string().min(1),
			messageId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			content: z.strictObject({
				mediaUrl: z.string().min(1),
				caption: z.string().min(1).optional(),
				filename: z.string().min(1).optional(),
			}),
			callbackData: z.string().min(1).optional(),
			notifyUrl: z.string().min(1).optional(),
			urlOptions: z
				.strictObject({
					shortenUrl: z.boolean().optional(),
					trackClicks: z.boolean().optional(),
					trackingUrl: z.string().min(1).optional(),
					removeProtocol: z.boolean().optional(),
					customDomain: z.string().min(1).optional(),
				})
				.optional(),
			entityId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			applicationId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			context: z
				.strictObject({
					replyToMessageId: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
				})
				.optional(),
		}),
	}),
	'whatsapp.sendImageMessage': z.strictObject({
		body: z.strictObject({
			from: z.string().min(1),
			to: z.string().min(1),
			messageId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			content: z.strictObject({
				mediaUrl: z.string().min(1),
				caption: z.string().min(1).optional(),
			}),
			callbackData: z.string().min(1).optional(),
			notifyUrl: z.string().min(1).optional(),
			urlOptions: z
				.strictObject({
					shortenUrl: z.boolean().optional(),
					trackClicks: z.boolean().optional(),
					trackingUrl: z.string().min(1).optional(),
					removeProtocol: z.boolean().optional(),
					customDomain: z.string().min(1).optional(),
				})
				.optional(),
			entityId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			applicationId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			context: z
				.strictObject({
					replyToMessageId: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
				})
				.optional(),
		}),
	}),
	'whatsapp.sendAudioMessage': z.strictObject({
		body: z.strictObject({
			from: z.string().min(1),
			to: z.string().min(1),
			messageId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			content: z.strictObject({
				mediaUrl: z.string().min(1),
				voice: z.boolean().optional(),
			}),
			callbackData: z.string().min(1).optional(),
			notifyUrl: z.string().min(1).optional(),
			entityId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			applicationId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			context: z
				.strictObject({
					replyToMessageId: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
				})
				.optional(),
		}),
	}),
	'whatsapp.sendVideoMessage': z.strictObject({
		body: z.strictObject({
			from: z.string().min(1),
			to: z.string().min(1),
			messageId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			content: z.strictObject({
				mediaUrl: z.string().min(1),
				caption: z.string().min(1).optional(),
			}),
			callbackData: z.string().min(1).optional(),
			notifyUrl: z.string().min(1).optional(),
			urlOptions: z
				.strictObject({
					shortenUrl: z.boolean().optional(),
					trackClicks: z.boolean().optional(),
					trackingUrl: z.string().min(1).optional(),
					removeProtocol: z.boolean().optional(),
					customDomain: z.string().min(1).optional(),
				})
				.optional(),
			entityId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			applicationId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			context: z
				.strictObject({
					replyToMessageId: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
				})
				.optional(),
		}),
	}),
	'whatsapp.sendStickerMessage': z.strictObject({
		body: z.strictObject({
			from: z.string().min(1),
			to: z.string().min(1),
			messageId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			content: z.strictObject({ mediaUrl: z.string().min(1) }),
			callbackData: z.string().min(1).optional(),
			notifyUrl: z.string().min(1).optional(),
			entityId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			applicationId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			context: z
				.strictObject({
					replyToMessageId: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
				})
				.optional(),
		}),
	}),
	'whatsapp.sendLocationMessage': z.strictObject({
		body: z.strictObject({
			from: z.string().min(1),
			to: z.string().min(1),
			messageId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			content: z.strictObject({
				latitude: z.number(),
				longitude: z.number(),
				name: z.string().min(1).optional(),
				address: z.string().min(1).optional(),
			}),
			callbackData: z.string().min(1).optional(),
			notifyUrl: z.string().min(1).optional(),
			entityId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			applicationId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			context: z
				.strictObject({
					replyToMessageId: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
				})
				.optional(),
		}),
	}),
	'whatsapp.sendContactMessage': z.strictObject({
		body: z.strictObject({
			from: z.string().min(1),
			to: z.string().min(1),
			messageId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			content: z.strictObject({
				contacts: z.array(z.record(z.string(), z.json())),
			}),
			callbackData: z.string().min(1).optional(),
			notifyUrl: z.string().min(1).optional(),
			entityId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			applicationId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			context: z
				.strictObject({
					replyToMessageId: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
				})
				.optional(),
		}),
	}),
	'whatsapp.sendInteractiveButtonsMessage': z.strictObject({
		body: z.strictObject({
			from: z.string().min(1),
			to: z.string().min(1),
			messageId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			content: z.strictObject({
				body: z.strictObject({ text: z.string().min(1) }),
				action: z.strictObject({
					buttons: z.array(z.record(z.string(), z.json())),
				}),
				header: z.looseObject({ type: z.string().min(1) }).optional(),
				footer: z.strictObject({ text: z.string().min(1) }).optional(),
			}),
			callbackData: z.string().min(1).optional(),
			notifyUrl: z.string().min(1).optional(),
			urlOptions: z
				.strictObject({
					shortenUrl: z.boolean().optional(),
					trackClicks: z.boolean().optional(),
					trackingUrl: z.string().min(1).optional(),
					removeProtocol: z.boolean().optional(),
					customDomain: z.string().min(1).optional(),
				})
				.optional(),
			entityId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			applicationId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			context: z
				.strictObject({
					replyToMessageId: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
				})
				.optional(),
		}),
	}),
	'whatsapp.sendInteractiveListMessage': z.strictObject({
		body: z.strictObject({
			from: z.string().min(1),
			to: z.string().min(1),
			messageId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			content: z.strictObject({
				body: z.strictObject({ text: z.string().min(1) }),
				action: z.strictObject({
					title: z.string().min(1),
					sections: z.array(z.record(z.string(), z.json())),
				}),
				header: z.looseObject({ type: z.string().min(1) }).optional(),
				footer: z.strictObject({ text: z.string().min(1) }).optional(),
			}),
			callbackData: z.string().min(1).optional(),
			notifyUrl: z.string().min(1).optional(),
			urlOptions: z
				.strictObject({
					shortenUrl: z.boolean().optional(),
					trackClicks: z.boolean().optional(),
					trackingUrl: z.string().min(1).optional(),
					removeProtocol: z.boolean().optional(),
					customDomain: z.string().min(1).optional(),
				})
				.optional(),
			entityId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			applicationId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			context: z
				.strictObject({
					replyToMessageId: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
				})
				.optional(),
		}),
	}),
	'whatsapp.sendInteractiveMediaCarouselMessage': z.strictObject({
		body: z.strictObject({
			from: z.string().min(1),
			to: z.string().min(1),
			messageId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			content: z.strictObject({
				body: z.strictObject({ text: z.string().min(1) }),
				action: z.looseObject({ type: z.enum(['QUICK_REPLY', 'URL']) }),
			}),
			callbackData: z.string().min(1).optional(),
			notifyUrl: z.string().min(1).optional(),
			urlOptions: z
				.strictObject({
					shortenUrl: z.boolean().optional(),
					trackClicks: z.boolean().optional(),
					trackingUrl: z.string().min(1).optional(),
					removeProtocol: z.boolean().optional(),
					customDomain: z.string().min(1).optional(),
				})
				.optional(),
			entityId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			applicationId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			context: z
				.strictObject({
					replyToMessageId: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
				})
				.optional(),
		}),
	}),
	'whatsapp.sendInteractiveLocationRequestMessage': z.strictObject({
		body: z.strictObject({
			from: z.string().min(1),
			to: z.string().min(1),
			messageId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			content: z.strictObject({
				body: z.strictObject({ text: z.string().min(1) }),
			}),
			callbackData: z.string().min(1).optional(),
			notifyUrl: z.string().min(1).optional(),
			urlOptions: z
				.strictObject({
					shortenUrl: z.boolean().optional(),
					trackClicks: z.boolean().optional(),
					trackingUrl: z.string().min(1).optional(),
					removeProtocol: z.boolean().optional(),
					customDomain: z.string().min(1).optional(),
				})
				.optional(),
			entityId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			applicationId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			context: z
				.strictObject({
					replyToMessageId: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
				})
				.optional(),
		}),
	}),
	'whatsapp.sendInteractiveProductMessage': z.strictObject({
		body: z.strictObject({
			from: z.string().min(1),
			to: z.string().min(1),
			messageId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			content: z.strictObject({
				action: z.strictObject({
					catalogId: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
					productRetailerId: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
				}),
				body: z.strictObject({ text: z.string().min(1) }).optional(),
				footer: z.strictObject({ text: z.string().min(1) }).optional(),
			}),
			callbackData: z.string().min(1).optional(),
			notifyUrl: z.string().min(1).optional(),
			urlOptions: z
				.strictObject({
					shortenUrl: z.boolean().optional(),
					trackClicks: z.boolean().optional(),
					trackingUrl: z.string().min(1).optional(),
					removeProtocol: z.boolean().optional(),
					customDomain: z.string().min(1).optional(),
				})
				.optional(),
			entityId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			applicationId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			context: z
				.strictObject({
					replyToMessageId: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
				})
				.optional(),
		}),
	}),
	'whatsapp.sendInteractiveMultiProductMessage': z.strictObject({
		body: z.strictObject({
			from: z.string().min(1),
			to: z.string().min(1),
			messageId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			content: z.strictObject({
				header: z.looseObject({ type: z.string().min(1) }),
				body: z.strictObject({ text: z.string().min(1) }),
				action: z.strictObject({
					catalogId: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
					sections: z.array(z.record(z.string(), z.json())),
				}),
				footer: z.strictObject({ text: z.string().min(1) }).optional(),
			}),
			callbackData: z.string().min(1).optional(),
			notifyUrl: z.string().min(1).optional(),
			urlOptions: z
				.strictObject({
					shortenUrl: z.boolean().optional(),
					trackClicks: z.boolean().optional(),
					trackingUrl: z.string().min(1).optional(),
					removeProtocol: z.boolean().optional(),
					customDomain: z.string().min(1).optional(),
				})
				.optional(),
			entityId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			applicationId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			context: z
				.strictObject({
					replyToMessageId: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
				})
				.optional(),
		}),
	}),
	'whatsapp.sendInteractiveOrderDetailsMessage': z.strictObject({
		body: z.strictObject({
			from: z.string().min(1),
			to: z.string().min(1),
			messageId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			content: z.strictObject({
				body: z.strictObject({ text: z.string().min(1) }),
				action: z.strictObject({
					payment: z.record(z.string(), z.json()),
					paymentConfiguration: z.string().min(1).optional(),
					orderCurrency: z.enum(['INR', 'BRL']),
					orderType: z.enum(['PHYSICAL_GOODS', 'DIGITAL_GOODS']),
					totalAmount: z.record(z.string(), z.json()),
					order: z.record(z.string(), z.json()),
				}),
				header: z.looseObject({ type: z.string().min(1) }).optional(),
				footer: z.strictObject({ text: z.string().min(1) }).optional(),
			}),
			callbackData: z.string().min(1).optional(),
			notifyUrl: z.string().min(1).optional(),
			urlOptions: z
				.strictObject({
					shortenUrl: z.boolean().optional(),
					trackClicks: z.boolean().optional(),
					trackingUrl: z.string().min(1).optional(),
					removeProtocol: z.boolean().optional(),
					customDomain: z.string().min(1).optional(),
				})
				.optional(),
			entityId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			applicationId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			context: z
				.strictObject({
					replyToMessageId: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
				})
				.optional(),
		}),
	}),
	'whatsapp.sendInteractiveOrderStatusMessage': z.strictObject({
		body: z.strictObject({
			from: z.string().min(1),
			to: z.string().min(1),
			messageId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			content: z.strictObject({
				action: z.strictObject({
					payment: z.record(z.string(), z.json()),
					status: z.enum([
						'PENDING',
						'PROCESSING',
						'PARTIALLY_SHIPPED',
						'SHIPPED',
						'COMPLETED',
						'CANCELED',
					]),
					description: z.string().min(1).optional(),
				}),
				body: z.strictObject({ text: z.string().min(1) }).optional(),
				footer: z.strictObject({ text: z.string().min(1) }).optional(),
			}),
			callbackData: z.string().min(1).optional(),
			notifyUrl: z.string().min(1).optional(),
			urlOptions: z
				.strictObject({
					shortenUrl: z.boolean().optional(),
					trackClicks: z.boolean().optional(),
					trackingUrl: z.string().min(1).optional(),
					removeProtocol: z.boolean().optional(),
					customDomain: z.string().min(1).optional(),
				})
				.optional(),
			entityId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			applicationId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			context: z
				.strictObject({
					replyToMessageId: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
				})
				.optional(),
		}),
	}),
	'whatsapp.sendInteractiveFlowMessage': z.strictObject({
		body: z.strictObject({
			from: z.string().min(1),
			to: z.string().min(1),
			messageId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			content: z.strictObject({
				body: z.strictObject({ text: z.string().min(1) }),
				action: z.strictObject({
					mode: z.enum(['DRAFT', 'PUBLISHED']).optional(),
					flowMessageVersion: z.number().int().optional(),
					flowToken: z.string().min(1),
					flowId: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
					callToActionButton: z.string().min(1),
					flowAction: z.enum(['NAVIGATE', 'DATA_EXCHANGE']).optional(),
					flowActionPayload: z.record(z.string(), z.json()).optional(),
				}),
				header: z.looseObject({ type: z.string().min(1) }).optional(),
				footer: z.strictObject({ text: z.string().min(1) }).optional(),
			}),
			callbackData: z.string().min(1).optional(),
			notifyUrl: z.string().min(1).optional(),
			urlOptions: z
				.strictObject({
					shortenUrl: z.boolean().optional(),
					trackClicks: z.boolean().optional(),
					trackingUrl: z.string().min(1).optional(),
					removeProtocol: z.boolean().optional(),
					customDomain: z.string().min(1).optional(),
				})
				.optional(),
			entityId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			applicationId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			context: z
				.strictObject({
					replyToMessageId: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
				})
				.optional(),
		}),
	}),
	'whatsapp.sendInteractiveUrlButtonMessage': z.strictObject({
		body: z.strictObject({
			from: z.string().min(1),
			to: z.string().min(1),
			messageId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			content: z.strictObject({
				body: z.strictObject({ text: z.string().min(1) }),
				action: z.strictObject({
					displayText: z.string().min(1),
					url: z.string().min(1),
				}),
				header: z.looseObject({ type: z.string().min(1) }).optional(),
				footer: z.strictObject({ text: z.string().min(1) }).optional(),
			}),
			callbackData: z.string().min(1).optional(),
			notifyUrl: z.string().min(1).optional(),
			urlOptions: z
				.strictObject({
					shortenUrl: z.boolean().optional(),
					trackClicks: z.boolean().optional(),
					trackingUrl: z.string().min(1).optional(),
					removeProtocol: z.boolean().optional(),
					customDomain: z.string().min(1).optional(),
				})
				.optional(),
			entityId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			applicationId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			context: z
				.strictObject({
					replyToMessageId: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
				})
				.optional(),
		}),
	}),
	'whatsapp.sendInteractiveCallPermissionRequestMessage': z.strictObject({
		body: z.strictObject({
			from: z.string().min(1),
			to: z.string().min(1),
			messageId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			callbackData: z.string().min(1).optional(),
			notifyUrl: z.string().min(1).optional(),
			urlOptions: z
				.strictObject({
					shortenUrl: z.boolean().optional(),
					trackClicks: z.boolean().optional(),
					trackingUrl: z.string().min(1).optional(),
					removeProtocol: z.boolean().optional(),
					customDomain: z.string().min(1).optional(),
				})
				.optional(),
			entityId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			applicationId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			context: z
				.strictObject({
					replyToMessageId: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
				})
				.optional(),
		}),
	}),
	'whatsapp.sendInteractiveVoiceButtonMessage': z.strictObject({
		body: z.strictObject({
			from: z.string().min(1),
			to: z.string().min(1),
			messageId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			content: z.strictObject({
				body: z.strictObject({ text: z.string().min(1) }),
				action: z
					.strictObject({
						buttonDisplayText: z.string().min(1).optional(),
						callValidityPeriod: z.number().int().optional(),
						callContextPayload: z.string().min(1).optional(),
					})
					.optional(),
			}),
			callbackData: z.string().min(1).optional(),
			notifyUrl: z.string().min(1).optional(),
			urlOptions: z
				.strictObject({
					shortenUrl: z.boolean().optional(),
					trackClicks: z.boolean().optional(),
					trackingUrl: z.string().min(1).optional(),
					removeProtocol: z.boolean().optional(),
					customDomain: z.string().min(1).optional(),
				})
				.optional(),
			entityId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			applicationId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
		}),
	}),
	'whatsapp.sendInteractiveInThreadAuthenticationRequestMessage':
		z.strictObject({
			body: z.strictObject({
				from: z.string().min(1),
				to: z.string().min(1),
				messageId: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				callbackData: z.string().min(1).optional(),
				notifyUrl: z.string().min(1).optional(),
				urlOptions: z
					.strictObject({
						shortenUrl: z.boolean().optional(),
						trackClicks: z.boolean().optional(),
						trackingUrl: z.string().min(1).optional(),
						removeProtocol: z.boolean().optional(),
						customDomain: z.string().min(1).optional(),
					})
					.optional(),
				entityId: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				applicationId: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				context: z
					.strictObject({
						replyToMessageId: z.union([
							z.string().min(1),
							z.number().int().transform(String),
						]),
					})
					.optional(),
			}),
		}),
	'whatsapp.sendInteractiveRequestContactInfoMessage': z.strictObject({
		body: z.strictObject({
			from: z.string().min(1),
			to: z.string().min(1),
			messageId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			content: z.strictObject({
				body: z.strictObject({ text: z.string().min(1) }),
			}),
			callbackData: z.string().min(1).optional(),
			notifyUrl: z.string().min(1).optional(),
			urlOptions: z
				.strictObject({
					shortenUrl: z.boolean().optional(),
					trackClicks: z.boolean().optional(),
					trackingUrl: z.string().min(1).optional(),
					removeProtocol: z.boolean().optional(),
					customDomain: z.string().min(1).optional(),
				})
				.optional(),
			entityId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			applicationId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			context: z
				.strictObject({
					replyToMessageId: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
				})
				.optional(),
		}),
	}),
	'whatsapp.sendEvents': z.strictObject({
		body: z.strictObject({
			events: z.array(
				z.strictObject({
					sender: z.string().min(1),
					destinations: z.array(z.record(z.string(), z.json())),
					content: z.record(z.string(), z.json()),
					options: z.record(z.string(), z.json()).optional(),
				}),
			),
			options: z
				.strictObject({
					schedule: z
						.strictObject({
							bulkId: z
								.union([z.string().min(1), z.number().int().transform(String)])
								.optional(),
							sendAt: z.string().min(1).optional(),
							sendingSpeedLimit: z.record(z.string(), z.json()).optional(),
						})
						.optional(),
				})
				.optional(),
		}),
	}),
	'whatsapp.getIdentity': z.strictObject({
		sender: z.string().min(1),
		userIdentifier: z.string().min(1),
	}),
	'whatsapp.confirmIdentity': z.strictObject({
		sender: z.string().min(1),
		userIdentifier: z.string().min(1),
		body: z.strictObject({ hash: z.string().min(1) }),
	}),
	'whatsapp.deleteIdentity': z.strictObject({
		sender: z.string().min(1),
		userIdentifier: z.string().min(1),
	}),
	'whatsapp.submitConversions': z.strictObject({
		body: z.strictObject({
			sourceId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			conversions: z.array(
				z.strictObject({
					ctwaClickId: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
					type: z.enum(['PURCHASE', 'LEAD_SUBMITTED']),
					details: z.record(z.string(), z.json()).optional(),
					conversionTime: z.string().min(1).optional(),
				}),
			),
		}),
	}),
	'whatsapp.submitWabaConversions': z.strictObject({
		body: z.strictObject({
			sourceId: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			conversions: z.array(
				z.strictObject({
					ctwaClickId: z.union([
						z.string().min(1),
						z.number().int().transform(String),
					]),
					type: z.enum([
						'PURCHASE',
						'LEAD_SUBMITTED',
						'INITIATE_CHECKOUT',
						'ADD_TO_CART',
						'VIEW_CONTENT',
						'ORDER_CREATED',
						'ORDER_SHIPPED',
						'ORDER_DELIVERED',
						'ORDER_CANCELED',
						'ORDER_RETURNED',
						'CART_ABANDONED',
						'QUALIFIED_LEAD',
						'RATING_PROVIDED',
						'REVIEW_PROVIDED',
					]),
					details: z.record(z.string(), z.json()).optional(),
					conversionTime: z.string().min(1).optional(),
				}),
			),
		}),
	}),
	'viber.sendMessages': z.strictObject({
		body: z.strictObject({
			messages: z.array(
				z.strictObject({
					sender: z.string().min(1),
					destinations: z.array(z.record(z.string(), z.json())),
					content: z.record(z.string(), z.json()),
					options: z.record(z.string(), z.json()).optional(),
					webhooks: z.record(z.string(), z.json()).optional(),
				}),
			),
			options: z
				.strictObject({
					schedule: z
						.strictObject({
							bulkId: z
								.union([z.string().min(1), z.number().int().transform(String)])
								.optional(),
							sendAt: z.string().min(1).optional(),
							sendingSpeedLimit: z.record(z.string(), z.json()).optional(),
						})
						.optional(),
					tracking: z
						.strictObject({
							shortenUrl: z.boolean().optional(),
							trackClicks: z.boolean().optional(),
							trackingUrl: z.string().min(1).optional(),
							removeProtocol: z.boolean().optional(),
							customDomain: z.string().min(1).optional(),
						})
						.optional(),
				})
				.optional(),
		}),
	}),
	'viber.getOutboundMessageDeliveryReports': z.strictObject({
		bulkId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		messageId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		limit: z.number().int().optional(),
		entityId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		applicationId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		campaignReferenceId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
	}),
	'viber.getOutboundMessageLogs': z.strictObject({
		sender: z.string().min(1).optional(),
		destination: z.string().min(1).optional(),
		bulkId: z
			.array(z.union([z.string().min(1), z.number().int().transform(String)]))
			.optional(),
		messageId: z
			.array(z.union([z.string().min(1), z.number().int().transform(String)]))
			.optional(),
		generalStatus: z
			.enum([
				'ACCEPTED',
				'PENDING',
				'UNDELIVERABLE',
				'DELIVERED',
				'EXPIRED',
				'REJECTED',
			])
			.optional(),
		sentSince: z.string().min(1).optional(),
		sentUntil: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		entityId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		applicationId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		campaignReferenceId: z
			.array(z.union([z.string().min(1), z.number().int().transform(String)]))
			.optional(),
		useCursor: z.boolean().optional(),
		cursor: z.string().min(1).optional(),
	}),
	'viber.getTemplates': z.strictObject({
		sender: z.string().min(1),
		page: z.number().int().optional(),
		size: z.number().int().optional(),
		orderBy: z.string().min(1).optional(),
	}),
	'viber.createTemplate': z.strictObject({
		sender: z.string().min(1),
		body: z.strictObject({
			category: z.enum(['OTP', 'TRANSACTIONAL']),
			body: z.array(
				z.strictObject({
					language: z.string().min(1),
					template: z.string().min(1),
				}),
			),
			params: z
				.array(
					z.strictObject({
						type: z.enum(['TEXT']),
						name: z.string().min(1),
						example: z.string().min(1),
					}),
				)
				.optional(),
			name: z.string().min(1).optional(),
		}),
	}),
	'viber.getTemplate': z.strictObject({
		sender: z.string().min(1),
		templateId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'viber.deleteTemplate': z.strictObject({
		sender: z.string().min(1),
		templateId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'viber.updateTemplateName': z.strictObject({
		sender: z.string().min(1),
		templateId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({ name: z.string().min(1) }),
	}),
	'viber.sendBotMessage': z.strictObject({
		body: z.strictObject({
			messages: z.array(
				z.strictObject({
					sender: z.string().min(1),
					destinations: z.array(z.record(z.string(), z.json())),
					content: z.record(z.string(), z.json()),
					options: z.record(z.string(), z.json()).optional(),
					webhooks: z.record(z.string(), z.json()).optional(),
				}),
			),
			options: z
				.strictObject({
					schedule: z
						.strictObject({
							bulkId: z
								.union([z.string().min(1), z.number().int().transform(String)])
								.optional(),
							sendAt: z.string().min(1).optional(),
							sendingSpeedLimit: z.record(z.string(), z.json()).optional(),
						})
						.optional(),
				})
				.optional(),
		}),
	}),
	'viber.getOutboundBotMessageLogs': z.strictObject({
		sender: z.string().min(1).optional(),
		destination: z.string().min(1).optional(),
		bulkId: z
			.array(z.union([z.string().min(1), z.number().int().transform(String)]))
			.optional(),
		messageId: z
			.array(z.union([z.string().min(1), z.number().int().transform(String)]))
			.optional(),
		generalStatus: z
			.enum([
				'ACCEPTED',
				'PENDING',
				'UNDELIVERABLE',
				'DELIVERED',
				'EXPIRED',
				'REJECTED',
			])
			.optional(),
		sentSince: z.string().min(1).optional(),
		sentUntil: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		entityId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		applicationId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		campaignReferenceId: z
			.array(z.union([z.string().min(1), z.number().int().transform(String)]))
			.optional(),
		useCursor: z.boolean().optional(),
		cursor: z.string().min(1).optional(),
	}),
	'viber.getOutboundBotMessageDeliveryReports': z.strictObject({
		bulkId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		messageId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		limit: z.number().int().optional(),
		entityId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		applicationId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		campaignReferenceId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
	}),
	'rcs.sendMessages': z.strictObject({
		body: z.strictObject({
			messages: z.array(
				z.strictObject({
					sender: z.string().min(1).optional(),
					destinations: z.array(z.record(z.string(), z.json())),
					content: z.record(z.string(), z.json()),
					options: z.record(z.string(), z.json()).optional(),
					webhooks: z.record(z.string(), z.json()).optional(),
				}),
			),
			options: z
				.strictObject({
					schedule: z
						.strictObject({
							bulkId: z
								.union([z.string().min(1), z.number().int().transform(String)])
								.optional(),
							sendAt: z.string().min(1).optional(),
							sendingSpeedLimit: z.record(z.string(), z.json()).optional(),
						})
						.optional(),
					tracking: z
						.strictObject({
							shortenUrl: z.boolean().optional(),
							trackClicks: z.boolean().optional(),
							trackingUrl: z.string().min(1).optional(),
							removeProtocol: z.boolean().optional(),
							customDomain: z.string().min(1).optional(),
						})
						.optional(),
					messageOrdering: z
						.strictObject({
							respectOrder: z.boolean().optional(),
							stopOnFailure: z.boolean().optional(),
						})
						.optional(),
				})
				.optional(),
		}),
	}),
	'rcs.getOutboundMessageDeliveryReports': z.strictObject({
		bulkId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		messageId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		limit: z.number().int().optional(),
		entityId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		applicationId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		campaignReferenceId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
	}),
	'rcs.getOutboundMessageLogs': z.strictObject({
		sender: z.string().min(1).optional(),
		destination: z.string().min(1).optional(),
		bulkId: z
			.array(z.union([z.string().min(1), z.number().int().transform(String)]))
			.optional(),
		messageId: z
			.array(z.union([z.string().min(1), z.number().int().transform(String)]))
			.optional(),
		generalStatus: z
			.enum([
				'ACCEPTED',
				'PENDING',
				'UNDELIVERABLE',
				'DELIVERED',
				'EXPIRED',
				'REJECTED',
			])
			.optional(),
		sentSince: z.string().min(1).optional(),
		sentUntil: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		entityId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		applicationId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		campaignReferenceId: z
			.array(z.union([z.string().min(1), z.number().int().transform(String)]))
			.optional(),
		useCursor: z.boolean().optional(),
		cursor: z.string().min(1).optional(),
	}),
	'rcs.getSenders': z.strictObject({
		page: z.number().int().optional(),
		size: z.number().int().optional(),
		sort: z.string().min(1).optional(),
	}),
	'rcs.createSender': z.strictObject({
		body: z.strictObject({
			senderName: z.string().min(1),
			billingCategory: z.enum(['CONVERSATIONAL', 'NON_CONVERSATIONAL']),
			useCase: z.enum(['OTP', 'TRANSACTIONAL', 'PROMOTIONAL', 'MULTI_USE']),
			hostingRegion: z.enum(['NORTH_AMERICA', 'EUROPE', 'ASIA_PACIFIC']),
			brand: z.strictObject({ brandName: z.string().min(1) }),
			displayName: z.string().min(1),
			description: z.string().min(1),
			color: z.string().min(1),
			phones: z
				.array(
					z.strictObject({
						phoneNumber: z.string().min(1),
						label: z.string().min(1),
					}),
				)
				.optional(),
			emails: z
				.array(
					z.strictObject({
						address: z.string().min(1),
						label: z.string().min(1),
					}),
				)
				.optional(),
			websites: z
				.array(
					z.strictObject({ url: z.string().min(1), label: z.string().min(1) }),
				)
				.optional(),
			bannerUrl: z.string().min(1),
			logoUrl: z.string().min(1),
			privacy: z.strictObject({
				url: z.string().min(1),
				label: z.string().min(1).optional(),
			}),
			termsOfService: z.strictObject({
				url: z.string().min(1),
				label: z.string().min(1).optional(),
			}),
			platform: z
				.strictObject({
					applicationId: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
					entityId: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
				})
				.optional(),
		}),
	}),
	'rcs.getSender': z.strictObject({ senderName: z.string().min(1) }),
	'rcs.updateSender': z.strictObject({
		senderName: z.string().min(1),
		body: z.strictObject({
			billingCategory: z.enum(['CONVERSATIONAL', 'NON_CONVERSATIONAL']),
			useCase: z.enum(['OTP', 'TRANSACTIONAL', 'PROMOTIONAL', 'MULTI_USE']),
			displayName: z.string().min(1),
			description: z.string().min(1),
			color: z.string().min(1),
			phones: z
				.array(
					z.strictObject({
						phoneNumber: z.string().min(1),
						label: z.string().min(1),
					}),
				)
				.optional(),
			emails: z
				.array(
					z.strictObject({
						address: z.string().min(1),
						label: z.string().min(1),
					}),
				)
				.optional(),
			websites: z
				.array(
					z.strictObject({ url: z.string().min(1), label: z.string().min(1) }),
				)
				.optional(),
			bannerUrl: z.string().min(1),
			logoUrl: z.string().min(1),
			privacy: z.strictObject({
				url: z.string().min(1),
				label: z.string().min(1).optional(),
			}),
			termsOfService: z.strictObject({
				url: z.string().min(1),
				label: z.string().min(1).optional(),
			}),
			platform: z
				.strictObject({
					applicationId: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
					entityId: z
						.union([z.string().min(1), z.number().int().transform(String)])
						.optional(),
				})
				.optional(),
		}),
	}),
	'rcs.updateSenderPlatformParameters': z.strictObject({
		senderName: z.string().min(1),
		body: z.strictObject({
			platform: z.strictObject({
				applicationId: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				entityId: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
			}),
		}),
	}),
	'rcs.getSenderLaunchStatus': z.strictObject({
		senderName: z.string().min(1),
	}),
	'rcs.getAvailableProviders': z.strictObject({
		countryCode: z.string().min(1).optional(),
		page: z.number().int().optional(),
		pageSize: z.number().int().optional(),
		sortDirection: z.string().min(1).optional(),
	}),
	'rcs.getTestNumbers': z.strictObject({
		senderName: z.string().min(1),
		page: z.number().int().optional(),
		size: z.number().int().optional(),
		sort: z.string().min(1).optional(),
	}),
	'rcs.addTestNumber': z.strictObject({
		senderName: z.string().min(1),
		body: z.strictObject({
			testNumber: z.string().min(1),
			primary: z.boolean().optional(),
		}),
	}),
	'rcs.getTestNumber': z.strictObject({
		senderName: z.string().min(1),
		testNumber: z.string().min(1),
	}),
	'rcs.updateTestNumberPrimary': z.strictObject({
		senderName: z.string().min(1),
		testNumber: z.string().min(1),
		body: z.strictObject({ primary: z.boolean() }),
	}),
	'rcs.refreshTestNumber': z.strictObject({
		senderName: z.string().min(1),
		testNumber: z.string().min(1),
	}),
	'rcs.listTemplates': z.strictObject({
		sender: z.string().min(1),
		status: z
			.enum([
				'PENDING',
				'APPROVED',
				'REJECTED',
				'SUSPENDED',
				'APPROVED_IN_PROGRESS',
				'APPROVED_PARTIALLY',
			])
			.optional(),
	}),
	'rcs.createTemplate': z.strictObject({
		sender: z.string().min(1),
		body: z.strictObject({
			templateName: z.string().min(1),
			providers: z.array(z.string().min(1)),
			content: z.looseObject({
				type: z.enum(['TEXT', 'CARD', 'CAROUSEL', 'TEXT_WITH_PDF']),
			}),
		}),
	}),
	'rcs.getTemplate': z.strictObject({
		sender: z.string().min(1),
		templateName: z.string().min(1),
	}),
	'rcs.updateTemplate': z.strictObject({
		sender: z.string().min(1),
		templateName: z.string().min(1),
		body: z.looseObject({
			type: z.enum(['TEXT', 'CARD', 'CAROUSEL', 'TEXT_WITH_PDF']),
		}),
	}),
	'rcs.deleteTemplate': z.strictObject({
		sender: z.string().min(1),
		templateName: z.string().min(1),
	}),
	'rcs.getTemplateStatus': z.strictObject({
		sender: z.string().min(1),
		templateName: z.string().min(1),
	}),
	'rcs.registerTemplate': z.strictObject({
		sender: z.string().min(1),
		templateName: z.string().min(1),
		body: z.strictObject({ providers: z.array(z.string().min(1)) }),
	}),
	'rcs.listTemplateProviders': z.strictObject({
		sender: z.string().min(1).optional(),
		countryCode: z.string().min(1).optional(),
	}),
	'rcs.sendEvents': z.strictObject({
		body: z.strictObject({
			events: z.array(
				z.strictObject({
					sender: z.string().min(1),
					destinations: z.array(z.record(z.string(), z.json())),
					content: z.record(z.string(), z.json()),
					options: z.record(z.string(), z.json()).optional(),
				}),
			),
		}),
	}),
	'rcs.checkDestinations': z.strictObject({
		body: z.strictObject({
			sender: z.string().min(1),
			phoneNumbers: z.array(z.string().min(1)),
			options: z
				.strictObject({
					platform: z
						.strictObject({
							entityId: z
								.union([z.string().min(1), z.number().int().transform(String)])
								.optional(),
							applicationId: z
								.union([z.string().min(1), z.number().int().transform(String)])
								.optional(),
						})
						.optional(),
				})
				.optional(),
		}),
	}),
	'rcs.notifyCapabilities': z.strictObject({
		body: z.strictObject({
			sender: z.string().min(1),
			phoneNumbers: z.array(z.string().min(1)),
			notifyUrl: z.string().min(1).optional(),
			notifyContentType: z
				.enum(['application/json', 'application/xml'])
				.optional(),
			options: z
				.strictObject({
					platform: z
						.strictObject({
							entityId: z
								.union([z.string().min(1), z.number().int().transform(String)])
								.optional(),
							applicationId: z
								.union([z.string().min(1), z.number().int().transform(String)])
								.optional(),
						})
						.optional(),
				})
				.optional(),
		}),
	}),
	'email.sendEmail': z.strictObject({
		body: z.strictObject({
			messages: z.array(
				z.strictObject({
					sender: z.string().min(1).optional(),
					destinations: z.array(z.record(z.string(), z.json())),
					content: z.record(z.string(), z.json()),
					options: z.record(z.string(), z.json()).optional(),
					webhooks: z.record(z.string(), z.json()).optional(),
					ips: z.record(z.string(), z.json()).optional(),
					placeholdersMasking: z
						.array(z.record(z.string(), z.json()))
						.optional(),
					storage: z.record(z.string(), z.json()).optional(),
				}),
			),
			options: z
				.strictObject({
					schedule: z
						.strictObject({
							bulkId: z
								.union([z.string().min(1), z.number().int().transform(String)])
								.optional(),
							sendAt: z.string().min(1).optional(),
						})
						.optional(),
					tracking: z
						.strictObject({
							track: z.boolean().optional(),
							trackOpens: z.boolean().optional(),
							trackClicks: z.boolean().optional(),
							trackingUrl: z.string().min(1).optional(),
							trackingPixelPosition: z.string().min(1).optional(),
						})
						.optional(),
					clientPriority: z.enum(['HIGH', 'STANDARD', 'LOW']).optional(),
				})
				.optional(),
		}),
	}),
	'twoFactor.getMessageTemplates': z.strictObject({
		appId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'twoFactor.createMessageTemplate': z.strictObject({
		appId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			language: z.string().min(1).optional(),
			messageText: z.string().min(1),
			pinLength: z.number().int().optional(),
			pinType: z.enum(['NUMERIC', 'ALPHA', 'HEX', 'ALPHANUMERIC']),
			regional: z
				.strictObject({
					indiaDlt: z
						.strictObject({
							contentTemplateId: z
								.union([z.string().min(1), z.number().int().transform(String)])
								.optional(),
							principalEntityId: z
								.union([z.string().min(1), z.number().int().transform(String)])
								.optional(),
							teleMarketerId: z
								.union([z.string().min(1), z.number().int().transform(String)])
								.optional(),
						})
						.optional(),
				})
				.optional(),
			repeatDTMF: z.string().min(1).optional(),
			senderId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			speechRate: z.number().optional(),
			voiceName: z.string().min(1).optional(),
		}),
	}),
	'twoFactor.getMessageTemplate': z.strictObject({
		appId: z.union([z.string().min(1), z.number().int().transform(String)]),
		msgId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'twoFactor.updateMessageTemplate': z.strictObject({
		appId: z.union([z.string().min(1), z.number().int().transform(String)]),
		msgId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z
			.strictObject({
				language: z.string().min(1).optional(),
				messageText: z.string().min(1).optional(),
				pinLength: z.number().int().optional(),
				pinType: z.enum(['NUMERIC', 'ALPHA', 'HEX', 'ALPHANUMERIC']).optional(),
				regional: z
					.strictObject({
						indiaDlt: z
							.strictObject({
								contentTemplateId: z
									.union([
										z.string().min(1),
										z.number().int().transform(String),
									])
									.optional(),
								principalEntityId: z
									.union([
										z.string().min(1),
										z.number().int().transform(String),
									])
									.optional(),
								teleMarketerId: z
									.union([
										z.string().min(1),
										z.number().int().transform(String),
									])
									.optional(),
							})
							.optional(),
					})
					.optional(),
				repeatDTMF: z.string().min(1).optional(),
				senderId: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				speechRate: z.number().optional(),
				voiceName: z.string().min(1).optional(),
			})
			.optional(),
	}),
	'twoFactor.createEmailMessageTemplate': z.strictObject({
		appId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			emailTemplateId: z.union([
				z.number().int(),
				z
					.string()
					.regex(/^[0-9]+$/)
					.transform(Number),
			]),
			from: z.string().min(1).optional(),
			landingPageId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			pinLength: z.number().int().optional(),
			pinType: z.enum(['NUMERIC', 'ALPHA', 'HEX', 'ALPHANUMERIC']).optional(),
		}),
	}),
	'twoFactor.updateEmailMessageTemplate': z.strictObject({
		appId: z.union([z.string().min(1), z.number().int().transform(String)]),
		msgId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z
			.strictObject({
				emailTemplateId: z
					.union([
						z.number().int(),
						z
							.string()
							.regex(/^[0-9]+$/)
							.transform(Number),
					])
					.optional(),
				from: z.string().min(1).optional(),
				landingPageId: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				pinLength: z.number().int().optional(),
				pinType: z.enum(['NUMERIC', 'ALPHA', 'HEX', 'ALPHANUMERIC']).optional(),
			})
			.optional(),
	}),
	'twoFactor.getApplications': z.strictObject({}),
	'twoFactor.createApplication': z
		.strictObject({
			body: z.strictObject({
				configuration: z
					.strictObject({
						allowMultiplePinVerifications: z.boolean().optional(),
						pinAttempts: z.number().int().optional(),
						pinTimeToLive: z.string().min(1).optional(),
						sendPinPerApplicationLimit: z.string().min(1).optional(),
						sendPinPerPhoneNumberLimit: z.string().min(1).optional(),
						verifyPinLimit: z.string().min(1).optional(),
					})
					.optional(),
				enabled: z.boolean().optional(),
				name: z.string().min(1),
			}),
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v,
					/^(enabled|replaceDomains|replaceTags|notifyUrl|sendAt|schedule|webhook|startDate|activate)$/i,
				),
			'Use twoFactor.createApplicationWithSettings for live settings.',
		),
	'twoFactor.getApplication': z.strictObject({
		appId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'twoFactor.updateApplication': z
		.strictObject({
			appId: z.union([z.string().min(1), z.number().int().transform(String)]),
			body: z.strictObject({
				configuration: z
					.strictObject({
						allowMultiplePinVerifications: z.boolean().optional(),
						pinAttempts: z.number().int().optional(),
						pinTimeToLive: z.string().min(1).optional(),
						sendPinPerApplicationLimit: z.string().min(1).optional(),
						sendPinPerPhoneNumberLimit: z.string().min(1).optional(),
						verifyPinLimit: z.string().min(1).optional(),
					})
					.optional(),
				enabled: z.boolean().optional(),
				name: z.string().min(1),
			}),
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v,
					/^(enabled|replaceDomains|replaceTags|notifyUrl|sendAt|schedule|webhook|startDate|activate)$/i,
				),
			'Use twoFactor.updateApplicationWithSettings for live settings.',
		),
	'twoFactor.sendPinCodeOver': z.strictObject({
		ncNeeded: z.boolean().optional(),
		body: z.strictObject({
			applicationId: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			from: z.string().min(1).optional(),
			messageId: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			placeholders: z.record(z.string(), z.json()).optional(),
			to: z.string().min(1),
			trackDelivery: z.boolean().optional(),
		}),
	}),
	'twoFactor.resendPinCodeOver': z.strictObject({
		pinId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z
			.strictObject({
				placeholders: z.record(z.string(), z.json()).optional(),
				trackDelivery: z.boolean().optional(),
			})
			.optional(),
	}),
	'twoFactor.sendPinCodeOverVoice': z.strictObject({
		body: z.strictObject({
			applicationId: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			from: z.string().min(1).optional(),
			messageId: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			placeholders: z.record(z.string(), z.json()).optional(),
			to: z.string().min(1),
			trackDelivery: z.boolean().optional(),
		}),
	}),
	'twoFactor.resendPinCodeOverVoice': z.strictObject({
		pinId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z
			.strictObject({
				placeholders: z.record(z.string(), z.json()).optional(),
				trackDelivery: z.boolean().optional(),
			})
			.optional(),
	}),
	'twoFactor.sendPinCodeOverEmail': z.strictObject({
		body: z.strictObject({
			applicationId: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			from: z.string().min(1).optional(),
			landingPagePlaceholders: z.record(z.string(), z.json()).optional(),
			messageId: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			placeholders: z.record(z.string(), z.json()).optional(),
			to: z.string().min(1),
		}),
	}),
	'twoFactor.resendPinCodeOverEmail': z.strictObject({
		pinId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z
			.strictObject({
				landingPagePlaceholders: z.record(z.string(), z.json()).optional(),
				placeholders: z.record(z.string(), z.json()).optional(),
			})
			.optional(),
	}),
	'twoFactor.getVerificationStatus': z.strictObject({
		msisdn: z.string().min(1),
		verified: z.boolean().optional(),
		sent: z.boolean().optional(),
		appId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'people.list': z.strictObject({
		identifier: z.string().min(1).optional(),
		sender: z.string().min(1).optional(),
		type: z
			.enum([
				'ID',
				'EXTERNAL_ID',
				'PHONE',
				'EMAIL',
				'LINE',
				'FACEBOOK',
				'TELEGRAM',
				'PUSH',
				'WEB_PUSH',
				'LIVE_CHAT',
				'VIBER_BOTS',
				'INSTAGRAM',
				'INSTAGRAM_DM',
				'TWITTER',
				'APPLE_BUSINESS_CHAT',
				'KAKAO_SANGDAM',
				'OPEN_CHANNEL',
				'ZALO_FOLLOWER',
				'TIKTOK_BM',
				'WHATSAPP',
				'KAKAO_TALK',
			])
			.optional(),
		limit: z.number().int().optional(),
		page: z.number().int().optional(),
		includeTotalCount: z.boolean().optional(),
		orderBy: z.string().min(1).optional(),
		filter: z.string().min(1).optional(),
	}),
	'people.updatePersonRecord': z.strictObject({
		identifier: z.string().min(1).optional(),
		sender: z.string().min(1).optional(),
		type: z
			.enum([
				'ID',
				'EXTERNAL_ID',
				'PHONE',
				'EMAIL',
				'LINE',
				'FACEBOOK',
				'TELEGRAM',
				'PUSH',
				'WEB_PUSH',
				'LIVE_CHAT',
				'VIBER_BOTS',
				'INSTAGRAM',
				'INSTAGRAM_DM',
				'TWITTER',
				'APPLE_BUSINESS_CHAT',
				'KAKAO_SANGDAM',
				'OPEN_CHANNEL',
				'ZALO_FOLLOWER',
				'TIKTOK_BM',
				'WHATSAPP',
				'KAKAO_TALK',
			])
			.optional(),
		body: z
			.strictObject({
				address: z.string().min(1).optional(),
				birthDate: z.string().min(1).optional(),
				city: z.string().min(1).optional(),
				contactInformation: z
					.strictObject({
						email: z.array(z.record(z.string(), z.json())).optional(),
						phone: z.array(z.record(z.string(), z.json())).optional(),
					})
					.optional(),
				country: z.string().min(1).optional(),
				customAttributes: z.record(z.string(), z.json()).optional(),
				externalId: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				firstName: z.string().min(1).optional(),
				gender: z.enum(['MALE', 'FEMALE']).optional(),
				lastName: z.string().min(1).optional(),
				middleName: z.string().min(1).optional(),
				preferredLanguage: z.string().min(1).optional(),
				profilePicture: z.string().min(1).optional(),
				tags: z.array(z.string().min(1)).optional(),
				type: z.enum(['CUSTOMER', 'LEAD']).optional(),
			})
			.optional(),
	}),
	'people.create': z.strictObject({
		body: z
			.strictObject({
				address: z.string().min(1).optional(),
				birthDate: z.string().min(1).optional(),
				city: z.string().min(1).optional(),
				contactInformation: z
					.strictObject({
						email: z.array(z.record(z.string(), z.json())).optional(),
						phone: z.array(z.record(z.string(), z.json())).optional(),
					})
					.optional(),
				country: z.string().min(1).optional(),
				customAttributes: z.record(z.string(), z.json()).optional(),
				externalId: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				firstName: z.string().min(1).optional(),
				gender: z.enum(['MALE', 'FEMALE']).optional(),
				lastName: z.string().min(1).optional(),
				middleName: z.string().min(1).optional(),
				preferredLanguage: z.string().min(1).optional(),
				profilePicture: z.string().min(1).optional(),
				tags: z.array(z.string().min(1)).optional(),
				type: z.enum(['CUSTOMER', 'LEAD']).optional(),
			})
			.optional(),
	}),
	'people.deletePerson': z.strictObject({
		identifier: z.string().min(1).optional(),
		sender: z.string().min(1).optional(),
		type: z
			.enum([
				'ID',
				'EXTERNAL_ID',
				'PHONE',
				'EMAIL',
				'LINE',
				'FACEBOOK',
				'TELEGRAM',
				'PUSH',
				'WEB_PUSH',
				'LIVE_CHAT',
				'VIBER_BOTS',
				'INSTAGRAM',
				'INSTAGRAM_DM',
				'TWITTER',
				'APPLE_BUSINESS_CHAT',
				'KAKAO_SANGDAM',
				'OPEN_CHANNEL',
				'ZALO_FOLLOWER',
				'TIKTOK_BM',
				'WHATSAPP',
				'KAKAO_TALK',
			])
			.optional(),
	}),
	'people.updatePerson': z.strictObject({
		identifier: z.string().min(1).optional(),
		sender: z.string().min(1).optional(),
		type: z
			.enum([
				'ID',
				'EXTERNAL_ID',
				'PHONE',
				'EMAIL',
				'LINE',
				'FACEBOOK',
				'TELEGRAM',
				'PUSH',
				'WEB_PUSH',
				'LIVE_CHAT',
				'VIBER_BOTS',
				'INSTAGRAM',
				'INSTAGRAM_DM',
				'TWITTER',
				'APPLE_BUSINESS_CHAT',
				'KAKAO_SANGDAM',
				'OPEN_CHANNEL',
				'ZALO_FOLLOWER',
				'TIKTOK_BM',
				'WHATSAPP',
				'KAKAO_TALK',
			])
			.optional(),
		body: z
			.strictObject({
				address: z.string().min(1).optional(),
				birthDate: z.string().min(1).optional(),
				city: z.string().min(1).optional(),
				contactInformation: z
					.strictObject({
						email: z.array(z.record(z.string(), z.json())).optional(),
						phone: z.array(z.record(z.string(), z.json())).optional(),
					})
					.optional(),
				country: z.string().min(1).optional(),
				customAttributes: z.record(z.string(), z.json()).optional(),
				externalId: z
					.union([z.string().min(1), z.number().int().transform(String)])
					.optional(),
				firstName: z.string().min(1).optional(),
				gender: z.enum(['MALE', 'FEMALE']).optional(),
				lastName: z.string().min(1).optional(),
				middleName: z.string().min(1).optional(),
				preferredLanguage: z.string().min(1).optional(),
				profilePicture: z.string().min(1).optional(),
				tags: z.array(z.string().min(1)).optional(),
				type: z.enum(['CUSTOMER', 'LEAD']).optional(),
			})
			.optional(),
	}),
	'people.createPeople': z.strictObject({
		body: z
			.strictObject({
				people: z
					.array(
						z.strictObject({
							address: z.string().min(1).optional(),
							birthDate: z.string().min(1).optional(),
							city: z.string().min(1).optional(),
							contactInformation: z.record(z.string(), z.json()).optional(),
							country: z.string().min(1).optional(),
							customAttributes: z.record(z.string(), z.json()).optional(),
							externalId: z
								.union([z.string().min(1), z.number().int().transform(String)])
								.optional(),
							firstName: z.string().min(1).optional(),
							gender: z.enum(['MALE', 'FEMALE']).optional(),
							lastName: z.string().min(1).optional(),
							middleName: z.string().min(1).optional(),
							preferredLanguage: z.string().min(1).optional(),
							profilePicture: z.string().min(1).optional(),
							tags: z.array(z.json()).optional(),
							type: z.enum(['CUSTOMER', 'LEAD']).optional(),
						}),
					)
					.optional(),
			})
			.optional(),
	}),
	'people.deletePeople': z.strictObject({
		body: z
			.strictObject({
				people: z
					.array(
						z.strictObject({
							query: z.record(z.string(), z.json()).optional(),
						}),
					)
					.optional(),
			})
			.optional(),
	}),
	'people.updatePeople': z.strictObject({
		body: z
			.strictObject({
				people: z
					.array(
						z.strictObject({
							query: z.record(z.string(), z.json()).optional(),
							update: z.record(z.string(), z.json()).optional(),
						}),
					)
					.optional(),
			})
			.optional(),
	}),
	'people.listCompanies': z.strictObject({
		name: z.string().min(1).optional(),
		id: z
			.union([
				z.number().int(),
				z
					.string()
					.regex(/^[0-9]+$/)
					.transform(Number),
			])
			.optional(),
		externalId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		domain: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		page: z.number().int().optional(),
		includeTotalCount: z.boolean().optional(),
		orderBy: z.string().min(1).optional(),
		filter: z.string().min(1).optional(),
	}),
	'people.createTag': z.strictObject({
		body: z
			.strictObject({
				description: z.string().min(1).optional(),
				name: z.string().min(1).optional(),
			})
			.optional(),
	}),
	'people.getTag': z.strictObject({ name: z.string().min(1) }),
	'people.deleteTag': z.strictObject({ name: z.string().min(1) }),
	'people.listCustomAttributes': z.strictObject({
		limit: z.number().int().optional(),
		page: z.number().int().optional(),
		includeTotalCount: z.boolean().optional(),
		orderBy: z.string().min(1).optional(),
	}),
	'people.createCustomAttribute': z.strictObject({
		body: z
			.strictObject({
				dataType: z
					.enum([
						'STRING',
						'DECIMAL',
						'INTEGER',
						'BOOLEAN',
						'DATE',
						'DATE_TIME',
						'LIST_OF_OBJECTS',
					])
					.optional(),
				description: z.string().min(1).optional(),
				name: z.string().min(1).optional(),
				objectSchema: z.record(z.string(), z.json()).optional(),
			})
			.optional(),
	}),
	'people.getCustomAttribute': z.strictObject({
		entity: z.enum(['PERSON', 'CONTACT_INFORMATION']).optional(),
		name: z.string().min(1),
	}),
	'people.deleteCustomAttribute': z.strictObject({
		entity: z.enum(['PERSON', 'CONTACT_INFORMATION']).optional(),
		name: z.string().min(1),
	}),
	'forms.getParticipantReport': z.strictObject({
		campaignId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		operationId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		applicationId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		entityId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
	}),
	'messages.sendMessage': z.strictObject({
		body: z.strictObject({
			messages: z.array(z.record(z.string(), z.json())),
			options: z
				.strictObject({
					schedule: z
						.strictObject({
							bulkId: z
								.union([z.string().min(1), z.number().int().transform(String)])
								.optional(),
							sendAt: z.string().min(1).optional(),
							sendingSpeedLimit: z.record(z.string(), z.json()).optional(),
						})
						.optional(),
					tracking: z
						.strictObject({
							shortenUrl: z.boolean().optional(),
							trackClicks: z.boolean().optional(),
							trackingUrl: z.string().min(1).optional(),
							removeProtocol: z.boolean().optional(),
							customDomain: z.string().min(1).optional(),
						})
						.optional(),
					messageOrdering: z
						.strictObject({
							respectOrder: z.boolean().optional(),
							stopOnFailure: z.boolean().optional(),
						})
						.optional(),
				})
				.optional(),
		}),
	}),
	'messages.validateMessage': z.strictObject({
		body: z.strictObject({
			messages: z.array(z.record(z.string(), z.json())),
			options: z
				.strictObject({
					schedule: z
						.strictObject({
							bulkId: z
								.union([z.string().min(1), z.number().int().transform(String)])
								.optional(),
							sendAt: z.string().min(1).optional(),
							sendingSpeedLimit: z.record(z.string(), z.json()).optional(),
						})
						.optional(),
					tracking: z
						.strictObject({
							shortenUrl: z.boolean().optional(),
							trackClicks: z.boolean().optional(),
							trackingUrl: z.string().min(1).optional(),
							removeProtocol: z.boolean().optional(),
							customDomain: z.string().min(1).optional(),
						})
						.optional(),
					messageOrdering: z
						.strictObject({
							respectOrder: z.boolean().optional(),
							stopOnFailure: z.boolean().optional(),
						})
						.optional(),
				})
				.optional(),
		}),
	}),
	'messages.sendEvents': z.strictObject({
		body: z.strictObject({
			events: z.array(
				z.looseObject({
					event: z.enum(['TYPING_STARTED', 'TYPING_STOPPED', 'SEEN']),
				}),
			),
		}),
	}),
	'messages.getDeliveryReports': z.strictObject({
		channel: z
			.enum([
				'APPLE_MB',
				'INSTAGRAM_DM',
				'LINE_ON',
				'MESSENGER',
				'MMS',
				'RCS',
				'SMS',
				'VIBER_BM',
				'VIBER_BOT',
				'WHATSAPP',
				'KAKAO_ALIM',
			])
			.optional(),
		bulkId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		messageId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		limit: z.number().int().optional(),
		entityId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		applicationId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		campaignReferenceId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
	}),
	'messages.getInboundMessages': z.strictObject({
		channel: z.enum([
			'APPLE_MB',
			'MESSENGER',
			'MMS',
			'SMS',
			'VIBER_BM',
			'WHATSAPP',
		]),
		limit: z.number().int().optional(),
		applicationId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		entityId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		campaignReferenceId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
	}),
	'voice.playFileOnCall': z.strictObject({
		callId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			loopCount: z.number().int().optional(),
			timeout: z.number().int().optional(),
			offset: z.number().int().optional(),
			content: z.looseObject({
				type: z.enum(['FILE', 'URL', 'RECORDING', 'TEXT', 'TTY']).optional(),
			}),
			stopOn: z.looseObject({ type: z.enum(['DTMF']).optional() }).optional(),
			customData: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'voice.stopPlayingFileOnCall': z.strictObject({
		callId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z
			.strictObject({ customData: z.record(z.string(), z.json()).optional() })
			.optional(),
	}),
	'voice.sayTextOnCall': z.strictObject({
		callId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			text: z.string().min(1),
			language: z.enum([
				'af-za',
				'ar',
				'ar-ma',
				'ar_xa',
				'az-az',
				'be-by',
				'bg',
				'bn',
				'bn-in',
				'bs-ba',
				'ca',
				'cmn-cn',
				'cs',
				'da',
				'de',
				'de-at',
				'de-ch',
				'el',
				'en',
				'en-au',
				'en-ca',
				'en-gb',
				'en-gb-wls',
				'en-ie',
				'en-in',
				'en-ph',
				'es',
				'es-419',
				'es-ar',
				'es-co',
				'es-ec',
				'es-gl',
				'es-mx',
				'es-us',
				'es-ve',
				'et-ee',
				'eu-es',
				'fa-ir',
				'fi',
				'fil-ph',
				'fr',
				'fr-ca',
				'fr-ch',
				'gu',
				'he',
				'hi',
				'hr',
				'hu',
				'id',
				'is',
				'it',
				'ja',
				'kk-kz',
				'kn',
				'ko',
				'lt',
				'lv',
				'mk-mk',
				'ml',
				'mr-in',
				'ms',
				'nb-no',
				'nl',
				'nl-be',
				'no',
				'pa-in',
				'pl',
				'pt-br',
				'pt-pt',
				'ro',
				'ru',
				'sk',
				'sl',
				'sq-al',
				'sr-rs',
				'sv',
				'sw-ke',
				'sw-tz',
				'ta',
				'te',
				'th',
				'tl-ph',
				'tr',
				'uk',
				'ur-in',
				'ur-pk',
				'uz-uz',
				'vi',
				'wls',
				'yue-hk',
				'zh-cn',
				'zh-tw',
			]),
			speechRate: z.number().optional(),
			loopCount: z.number().int().optional(),
			preferences: z
				.strictObject({
					voiceGender: z.enum(['FEMALE', 'MALE']).optional(),
					voiceName: z
						.enum([
							'Aadita',
							'Aarav bn-IN SX (generative)',
							'Aarav gu-IN SX (generative)',
							'Aarav hi-IN SX (generative)',
							'Aarav ur-IN SX (generative)',
							'Aarohi (neural)',
							'Aarushi (beta)',
							'Aarya',
							'Abbi (neural)',
							'Abigail',
							'Abrielle (beta)',
							'Abril (neural)',
							'Achara (neural)',
							'Achernar ar-XA (generative)',
							'Achernar bg (generative)',
							'Achernar bn-IN (generative)',
							'Achernar cmn-CN (generative)',
							'Achernar cs (generative)',
							'Achernar da-DK (generative)',
							'Achernar el-GR (generative)',
							'Achernar en-IN (generative)',
							'Achernar en-US (generative)',
							'Achernar es-US (generative)',
							'Achernar et-EE (generative)',
							'Achernar fi-FI (generative)',
							'Achernar fr-CA (generative)',
							'Achernar gu-IN (generative)',
							'Achernar he-IL (generative)',
							'Achernar hi-IN (generative)',
							'Achernar hr-HR (generative)',
							'Achernar hu-HU (generative)',
							'Achernar id-ID (generative)',
							'Achernar kn-IN (generative)',
							'Achernar ko-KR (generative)',
							'Achernar lt-LT (generative)',
							'Achernar lv-LV (generative)',
							'Achernar ml-IN (generative)',
							'Achernar mr-IN (generative)',
							'Achernar nb-NO (generative)',
							'Achernar nl-BE (generative)',
							'Achernar pa-IN (generative)',
							'Achernar pl-PL (generative)',
							'Achernar pt-BR (generative)',
							'Achernar ro-RO (generative)',
							'Achernar ru-RU (generative)',
							'Achernar sk-SK (generative)',
							'Achernar sl-SI (generative)',
							'Achernar sr-RS (generative)',
							'Achernar sv-SE (generative)',
							'Achernar sw-KE (generative)',
							'Achernar ta-IN (generative)',
							'Achernar te-IN (generative)',
							'Achernar th-TH (generative)',
							'Achernar tr-TR (generative)',
							'Achernar uk-UA (generative)',
							'Achernar ur-IN (generative)',
							'Achernar vi-VN (generative)',
							'Achernar yue-HK (generative)',
							'Achird ar-XA (generative)',
							'Achird bg (generative)',
							'Achird bn-IN (generative)',
							'Achird cmn-CN (generative)',
							'Achird cs (generative)',
							'Achird da-DK (generative)',
							'Achird el-GR (generative)',
							'Achird en-IN (generative)',
							'Achird en-US (generative)',
							'Achird es-US (generative)',
							'Achird et-EE (generative)',
							'Achird fi-FI (generative)',
							'Achird fr-CA (generative)',
							'Achird gu-IN (generative)',
							'Achird he-IL (generative)',
							'Achird hi-IN (generative)',
							'Achird hr-HR (generative)',
							'Achird hu-HU (generative)',
							'Achird id-ID (generative)',
							'Achird kn-IN (generative)',
							'Achird ko-KR (generative)',
							'Achird lt-LT (generative)',
							'Achird lv-LV (generative)',
							'Achird ml-IN (generative)',
							'Achird mr-IN (generative)',
							'Achird nb-NO (generative)',
							'Achird nl-BE (generative)',
							'Achird pa-IN (generative)',
							'Achird pl-PL (generative)',
							'Achird pt-BR (generative)',
							'Achird ro-RO (generative)',
							'Achird ru-RU (generative)',
							'Achird sk-SK (generative)',
							'Achird sl-SI (generative)',
							'Achird sr-RS (generative)',
							'Achird sv-SE (generative)',
							'Achird sw-KE (generative)',
							'Achird ta-IN (generative)',
							'Achird te-IN (generative)',
							'Achird th-TH (generative)',
							'Achird tr-TR (generative)',
							'Achird uk-UA (generative)',
							'Achird ur-IN (generative)',
							'Achird vi-VN (generative)',
							'Achird yue-HK (generative)',
							'Aditi',
							'Afsana (generative)',
							'Agathe (generative)',
							'Agnese (generative)',
							'Agnieszka (neural)',
							'Agota',
							'Agustina (generative)',
							'Ahmet (neural)',
							'Aigul (neural)',
							'Aina (generative)',
							'Aisha (beta)',
							'Ajay (generative)',
							'Akash (beta)',
							'Akemi (beta)',
							'Alain (neural)',
							'Alba (neural)',
							'Aled (neural)',
							'Alexis (generative)',
							'Alfie (neural)',
							'Alfredo (generative)',
							'Alina (neural)',
							'Alnilam ar-XA (generative)',
							'Alnilam bg (generative)',
							'Alnilam bn-IN (generative)',
							'Alnilam cmn-CN (generative)',
							'Alnilam cs (generative)',
							'Alnilam da-DK (generative)',
							'Alnilam el-GR (generative)',
							'Alnilam en-IN (generative)',
							'Alnilam en-US (generative)',
							'Alnilam es-US (generative)',
							'Alnilam et-EE (generative)',
							'Alnilam fi-FI (generative)',
							'Alnilam fr-CA (generative)',
							'Alnilam gu-IN (generative)',
							'Alnilam he-IL (generative)',
							'Alnilam hi-IN (generative)',
							'Alnilam hr-HR (generative)',
							'Alnilam hu-HU (generative)',
							'Alnilam id-ID (generative)',
							'Alnilam kn-IN (generative)',
							'Alnilam ko-KR (generative)',
							'Alnilam lt-LT (generative)',
							'Alnilam lv-LV (generative)',
							'Alnilam ml-IN (generative)',
							'Alnilam mr-IN (generative)',
							'Alnilam nb-NO (generative)',
							'Alnilam nl-BE (generative)',
							'Alnilam pa-IN (generative)',
							'Alnilam pl-PL (generative)',
							'Alnilam pt-BR (generative)',
							'Alnilam ro-RO (generative)',
							'Alnilam ru-RU (generative)',
							'Alnilam sk-SK (generative)',
							'Alnilam sl-SI (generative)',
							'Alnilam sr-RS (generative)',
							'Alnilam sv-SE (generative)',
							'Alnilam sw-KE (generative)',
							'Alnilam ta-IN (generative)',
							'Alnilam te-IN (generative)',
							'Alnilam th-TH (generative)',
							'Alnilam tr-TR (generative)',
							'Alnilam uk-UA (generative)',
							'Alnilam ur-IN (generative)',
							'Alnilam vi-VN (generative)',
							'Alnilam yue-HK (generative)',
							'Alonso (neural)',
							'Alonso es-419 SX (generative)',
							'Alvaro (generative)',
							'Alvaro (neural)',
							'Ama (generative)',
							'Amal (beta)',
							'Amala (neural)',
							'Amalthea (generative)',
							'Amber (neural)',
							'Ambreen (generative)',
							'Ameera',
							'Amy',
							'Andrei be-BY SX (generative)',
							'Andrei bg-BG SX (generative)',
							'Andrei bs-ba SX (generative)',
							'Andrei cs-CZ SX (generative)',
							'Andrei et-EE SX (generative)',
							'Andrei fi-FI SX (generative)',
							'Andrei hr-HR SX (generative)',
							'Andrei hu-HU SX (generative)',
							'Andrei kk-KZ SX (generative)',
							'Andrei lt-LT SX (generative)',
							'Andrei lv-LV SX (generative)',
							'Andrei mk-MK SX (generative)',
							'Andrei pl-PL SX (generative)',
							'Andrei ru-RU SX (generative)',
							'Andrei sk-SK SX (generative)',
							'Andrei sl-SI SX (generative)',
							'Andrei sq-AL SX (generative)',
							'Andrei sr-RS SX (generative)',
							'Andrei uk-UA SX (generative)',
							'Andrew (neural)',
							'Andromeda (generative)',
							'Aneta',
							'Angela (generative)',
							'Angelo (neural)',
							'Anjali (generative)',
							'Annette (neural)',
							'Annika da-DK SX (generative)',
							'Annika de-DE SX (generative)',
							'Annika et-EE SX (generative)',
							'Annika fi-FI SX (generative)',
							'Annika nl-NL SX (generative)',
							'Annika no SX (generative)',
							'Annika sv-SE SX (generative)',
							'Anouk (generative)',
							'Antoine (neural)',
							'Antoine fr-CA SX (generative)',
							'Antonia (generative)',
							'Antonin (neural)',
							'Antonio (neural)',
							'Aoede ar-XA (generative)',
							'Aoede bg (generative)',
							'Aoede bn-IN (generative)',
							'Aoede cmn-CN (generative)',
							'Aoede cs (generative)',
							'Aoede da-DK (generative)',
							'Aoede el-GR (generative)',
							'Aoede en-IN (generative)',
							'Aoede en-US (generative)',
							'Aoede es-US (generative)',
							'Aoede et-EE (generative)',
							'Aoede fi-FI (generative)',
							'Aoede fr-CA (generative)',
							'Aoede gu-IN (generative)',
							'Aoede he-IL (generative)',
							'Aoede hi-IN (generative)',
							'Aoede hr-HR (generative)',
							'Aoede hu-HU (generative)',
							'Aoede id-ID (generative)',
							'Aoede kn-IN (generative)',
							'Aoede ko-KR (generative)',
							'Aoede lt-LT (generative)',
							'Aoede lv-LV (generative)',
							'Aoede ml-IN (generative)',
							'Aoede mr-IN (generative)',
							'Aoede nb-NO (generative)',
							'Aoede nl-BE (generative)',
							'Aoede pa-IN (generative)',
							'Aoede pl-PL (generative)',
							'Aoede pt-BR (generative)',
							'Aoede ro-RO (generative)',
							'Aoede ru-RU (generative)',
							'Aoede sk-SK (generative)',
							'Aoede sl-SI (generative)',
							'Aoede sr-RS (generative)',
							'Aoede sv-SE (generative)',
							'Aoede sw-KE (generative)',
							'Aoede ta-IN (generative)',
							'Aoede te-IN (generative)',
							'Aoede th-TH (generative)',
							'Aoede tr-TR (generative)',
							'Aoede uk-UA (generative)',
							'Aoede ur-IN (generative)',
							'Aoede vi-VN (generative)',
							'Aoede yue-HK (generative)',
							'Aoi (neural)',
							'Aoi ja-JP SX (generative)',
							'Apollo (generative)',
							'Aquila (generative)',
							'Arabella en-GB SX (generative)',
							'Arabella wls SX (generative)',
							'Arcas (generative)',
							'Ardi (neural)',
							'Aria (neural)',
							'Ariane (neural)',
							'Aries (generative)',
							'Arif (beta)',
							'Arjun',
							'Arjun (generative)',
							'Arjun en-IN SX (generative)',
							'Arnau (neural)',
							'Arnaud (generative)',
							'Artur (generative)',
							'Asad (neural)',
							'Ashley (neural)',
							'Asteria (generative)',
							'Astrid',
							'Athena (generative)',
							'Athina (neural)',
							'Atlas (generative)',
							'Aurelia (generative)',
							'Aurora (generative)',
							'Ava (neural)',
							'Avri (neural)',
							'Axel (generative)',
							'Ayumi (generative)',
							'Bartosz (generative)',
							'Bashkar (neural)',
							'Bayu id-ID SX (generative)',
							'Bayu ms-MY SX (generative)',
							'Bayu tl-PH SX (generative)',
							'Beatrix (generative)',
							'Beatriz (neural)',
							'Bella (neural)',
							'Bence (generative)',
							'Benedita (generative)',
							'Benigno (neural)',
							'Benjamin (generative)',
							'Benoit (generative)',
							'Bernd (neural)',
							'Bhavana kn-IN SX (generative)',
							'Bhavna (generative)',
							'Bianca',
							'Bianca (generative)',
							'Bianca pt-BR SX (generative)',
							'Blessica (neural)',
							'Bo (generative)',
							'Bohdan be-BY SX (generative)',
							'Bohdan bg-BG SX (generative)',
							'Bohdan bs-ba SX (generative)',
							'Bohdan cs-CZ SX (generative)',
							'Bohdan et-EE SX (generative)',
							'Bohdan fi-FI SX (generative)',
							'Bohdan hr-HR SX (generative)',
							'Bohdan hu-HU SX (generative)',
							'Bohdan kk-KZ SX (generative)',
							'Bohdan lt-LT SX (generative)',
							'Bohdan lv-LV SX (generative)',
							'Bohdan mk-MK SX (generative)',
							'Bohdan pl-PL SX (generative)',
							'Bohdan ru-RU SX (generative)',
							'Bohdan sk-SK SX (generative)',
							'Bohdan sl-SI SX (generative)',
							'Bohdan sq-AL SX (generative)',
							'Bohdan sr-RS SX (generative)',
							'Bohdan uk-UA SX (generative)',
							'BongJin (neural)',
							'Borislav (neural)',
							'Bram (generative)',
							'Brandon (neural)',
							'Bree (generative)',
							'Brenda (neural)',
							'Brian',
							'Brian (neural)',
							'Brigitte (generative)',
							'Brigitte (neural)',
							'Brittany (generative)',
							'Brooke (generative)',
							'Brooke en-US SX (generative)',
							'Bruce (generative)',
							'Bruna pt-BR SX (generative)',
							'Bruno (generative)',
							'Calimero (neural)',
							'Callirrhoe ar-XA (generative)',
							'Callirrhoe bg (generative)',
							'Callirrhoe bn-IN (generative)',
							'Callirrhoe cmn-CN (generative)',
							'Callirrhoe cs (generative)',
							'Callirrhoe da-DK (generative)',
							'Callirrhoe el-GR (generative)',
							'Callirrhoe en-IN (generative)',
							'Callirrhoe en-US (generative)',
							'Callirrhoe es-US (generative)',
							'Callirrhoe et-EE (generative)',
							'Callirrhoe fi-FI (generative)',
							'Callirrhoe fr-CA (generative)',
							'Callirrhoe gu-IN (generative)',
							'Callirrhoe he-IL (generative)',
							'Callirrhoe hi-IN (generative)',
							'Callirrhoe hr-HR (generative)',
							'Callirrhoe hu-HU (generative)',
							'Callirrhoe id-ID (generative)',
							'Callirrhoe kn-IN (generative)',
							'Callirrhoe ko-KR (generative)',
							'Callirrhoe lt-LT (generative)',
							'Callirrhoe lv-LV (generative)',
							'Callirrhoe ml-IN (generative)',
							'Callirrhoe mr-IN (generative)',
							'Callirrhoe nb-NO (generative)',
							'Callirrhoe nl-BE (generative)',
							'Callirrhoe pa-IN (generative)',
							'Callirrhoe pl-PL (generative)',
							'Callirrhoe pt-BR (generative)',
							'Callirrhoe ro-RO (generative)',
							'Callirrhoe ru-RU (generative)',
							'Callirrhoe sk-SK (generative)',
							'Callirrhoe sl-SI (generative)',
							'Callirrhoe sr-RS (generative)',
							'Callirrhoe sv-SE (generative)',
							'Callirrhoe sw-KE (generative)',
							'Callirrhoe ta-IN (generative)',
							'Callirrhoe te-IN (generative)',
							'Callirrhoe th-TH (generative)',
							'Callirrhoe tr-TR (generative)',
							'Callirrhoe uk-UA (generative)',
							'Callirrhoe ur-IN (generative)',
							'Callirrhoe vi-VN (generative)',
							'Callirrhoe yue-HK (generative)',
							'Callista (generative)',
							'Camila',
							'Camila es-419 SX (generative)',
							'Camille (generative)',
							'Candela (neural)',
							'Carina (generative)',
							'Carla',
							'Carlota (neural)',
							'Carly (neural)',
							'Carmen',
							'Carmen (generative)',
							'Carmen ca SX (generative)',
							'Carmen es-ES SX (generative)',
							'Carmen es-US SX (generative)',
							'Carmen eu-ES SX (generative)',
							'Carmen gl-ES SX (generative)',
							'Cataldo (neural)',
							'Catarina (generative)',
							'Cecilia (generative)',
							'Cecilio (neural)',
							'Celeste (generative)',
							'Celeste (neural)',
							'Celine',
							'Cesare (generative)',
							'Chantal',
							'Chao',
							'Charlotta (generative)',
							'Charon',
							'Chen (beta)',
							'Chiara (generative)',
							'Chiaying (generative)',
							'Chloe (generative)',
							'Christel (neural)',
							'Christian (generative)',
							'Christoph (neural)',
							'Christopher (neural)',
							'Cinzia (generative)',
							'Claire ar-XA SX (generative)',
							'Claire bg-BG SX (generative)',
							'Claire bn-IN SX (generative)',
							'Claire bs-ba SX (generative)',
							'Claire cs-CZ SX (generative)',
							'Claire da-DK SX (generative)',
							'Claire de-DE SX (generative)',
							'Claire el-GR SX (generative)',
							'Claire en-AU SX (generative)',
							'Claire en-GB SX (generative)',
							'Claire en-IN SX (generative)',
							'Claire en-US SX (generative)',
							'Claire es-ES SX (generative)',
							'Claire es-US SX (generative)',
							'Claire et-EE SX (generative)',
							'Claire fi-FI SX (generative)',
							'Claire fr-CA SX (generative)',
							'Claire fr-FR SX (generative)',
							'Claire gu-IN SX (generative)',
							'Claire he-IL SX (generative)',
							'Claire hi-IN SX (generative)',
							'Claire hr-HR SX (generative)',
							'Claire hu-HU SX (generative)',
							'Claire id-ID SX (generative)',
							'Claire it-IT SX (generative)',
							'Claire ja-JP SX (generative)',
							'Claire kn-IN SX (generative)',
							'Claire ko-KR SX (generative)',
							'Claire lt-LT SX (generative)',
							'Claire lv-LV SX (generative)',
							'Claire ml-IN SX (generative)',
							'Claire mr-IN SX (generative)',
							'Claire nl-BE SX (generative)',
							'Claire nl-NL SX (generative)',
							'Claire pa-IN SX (generative)',
							'Claire pl-PL SX (generative)',
							'Claire pt-BR SX (generative)',
							'Claire ro-RO SX (generative)',
							'Claire ru-RU SX (generative)',
							'Claire sk-SK SX (generative)',
							'Claire sl-SI SX (generative)',
							'Claire sr-RS SX (generative)',
							'Claire sv-SE SX (generative)',
							'Claire sw-KE SX (generative)',
							'Claire ta-IN SX (generative)',
							'Claire te-IN SX (generative)',
							'Claire th-TH SX (generative)',
							'Claire tr-TR SX (generative)',
							'Claire uk-UA SX (generative)',
							'Claire ur-IN SX (generative)',
							'Claire vi-VN SX (generative)',
							'Clara (neural)',
							'Claude (neural)',
							'Claudia (generative)',
							'Cliff (generative)',
							'Cole (generative)',
							'Colette (neural)',
							'Colin (generative)',
							'Conchita',
							'Connor (neural)',
							'Conor (generative)',
							'Conrad (neural)',
							'Cooper en-AU SX (generative)',
							'Cora (generative)',
							'Cora (neural)',
							'Coralie (neural)',
							'Cordelia (generative)',
							'Cornelia (generative)',
							'Cosmin (generative)',
							'Cristiano',
							'Curtis en-US SX (generative)',
							'Daichi (neural)',
							'Dalia (neural)',
							'Dalibor (generative)',
							'Daman (beta)',
							'Damian es-419 SX (generative)',
							'Daniel ar-XA SX (generative)',
							'Daniel bg-BG SX (generative)',
							'Daniel bn-IN SX (generative)',
							'Daniel bs-ba SX (generative)',
							'Daniel cs-CZ SX (generative)',
							'Daniel da-DK SX (generative)',
							'Daniel de-DE SX (generative)',
							'Daniel el-GR SX (generative)',
							'Daniel en-AU SX (generative)',
							'Daniel en-GB SX (generative)',
							'Daniel en-IN SX (generative)',
							'Daniel en-US SX (generative)',
							'Daniel es-ES SX (generative)',
							'Daniel es-US SX (generative)',
							'Daniel et-EE SX (generative)',
							'Daniel fi-FI SX (generative)',
							'Daniel fr-CA SX (generative)',
							'Daniel fr-FR SX (generative)',
							'Daniel gu-IN SX (generative)',
							'Daniel he-IL SX (generative)',
							'Daniel hi-IN SX (generative)',
							'Daniel hr-HR SX (generative)',
							'Daniel hu-HU SX (generative)',
							'Daniel id-ID SX (generative)',
							'Daniel it-IT SX (generative)',
							'Daniel ja-JP SX (generative)',
							'Daniel kn-IN SX (generative)',
							'Daniel ko-KR SX (generative)',
							'Daniel lt-LT SX (generative)',
							'Daniel lv-LV SX (generative)',
							'Daniel ml-IN SX (generative)',
							'Daniel mr-IN SX (generative)',
							'Daniel nl-BE SX (generative)',
							'Daniel nl-NL SX (generative)',
							'Daniel pa-IN SX (generative)',
							'Daniel pl-PL SX (generative)',
							'Daniel pt-BR SX (generative)',
							'Daniel ro-RO SX (generative)',
							'Daniel ru-RU SX (generative)',
							'Daniel sk-SK SX (generative)',
							'Daniel sl-SI SX (generative)',
							'Daniel sr-RS SX (generative)',
							'Daniel sv-SE SX (generative)',
							'Daniel sw-KE SX (generative)',
							'Daniel ta-IN SX (generative)',
							'Daniel te-IN SX (generative)',
							'Daniel th-TH SX (generative)',
							'Daniel tr-TR SX (generative)',
							'Daniel uk-UA SX (generative)',
							'Daniel ur-IN SX (generative)',
							'Daniel vi-VN SX (generative)',
							'Danijela (generative)',
							'Daphne (generative)',
							'Darina',
							'Dario (neural)',
							'Dariya (neural)',
							'Darren (neural)',
							'Daudi (neural)',
							'Daulet (neural)',
							'David',
							'Davide el-GR SX (generative)',
							'Davide it-IT SX (generative)',
							'Davide ro-RO SX (generative)',
							'Davis (neural)',
							'Delia (generative)',
							'Demetra (generative)',
							'Denise (neural)',
							'Denys (generative)',
							'Desislava (generative)',
							'Despina',
							'Dev bn-IN SX (generative)',
							'Dev gu-IN SX (generative)',
							'Dev hi-IN SX (generative)',
							'Dev ur-IN SX (generative)',
							'Dewi (generative)',
							'Dhwani (neural)',
							'Diana (generative)',
							'Diego (neural)',
							'Dilek (generative)',
							'Dinesh (beta)',
							'Diogo pt-pt SX (generative)',
							'Dionisio (generative)',
							'Dirk (generative)',
							'Divya (beta)',
							'Divya (generative)',
							'Divya ml-IN SX (generative)',
							'Divya ta-IN SX (generative)',
							'Divya te-IN SX (generative)',
							'Dmitry (neural)',
							'Domagoj (generative)',
							'Dominic en-US SX (generative)',
							'Dominika (generative)',
							'Donato (neural)',
							'Donovan (generative)',
							'Dora',
							'Draco (generative)',
							'Drew (generative)',
							'Duarte (neural)',
							'Duncan (neural)',
							'Duvan (generative)',
							'Ebisu (generative)',
							'Ecem (generative)',
							'Edgars (generative)',
							'Eduardo (generative)',
							'Elara (generative)',
							'Electra (generative)',
							'Elena (neural)',
							'Elias (neural)',
							'Elio (generative)',
							'Elise (generative)',
							'Elizabeth (neural)',
							'Elke (neural)',
							'Elliot (neural)',
							'Elsa (neural)',
							'Elsie (neural)',
							'Elvira (neural)',
							'Elza (neural)',
							'Emel (neural)',
							'Emil (neural)',
							'Emilio es-mx SX (generative)',
							'Emily (neural)',
							'Emma',
							'Emma (neural)',
							'Emma en-GB SX (generative)',
							'Emma wls SX (generative)',
							'Emre (generative)',
							'Enric (neural)',
							'Enrique',
							'Eric (neural)',
							'Erlend (generative)',
							'Ernesto (generative)',
							'Espen (generative)',
							'Estrella (generative)',
							'Estrella (neural)',
							'Eszter (generative)',
							'Ethan (neural)',
							'Eunji (generative)',
							'Evelin (beta)',
							'Ewa',
							'Ewa (generative)',
							'Fabian (generative)',
							'Fabio (neural)',
							'Fabiola (neural)',
							'Fabrice (neural)',
							'Facundo es-ar SX (generative)',
							'Faisal ar-XA SX (generative)',
							'Faisal az-AZ SX (generative)',
							'Faisal fa-IR SX (generative)',
							'Faisal he-IL SX (generative)',
							'Faisal tr-TR SX (generative)',
							'Fajar (generative)',
							'Fang',
							'Farooq (beta)',
							'Federico (generative)',
							'Fenna (neural)',
							'Fenrir ar-XA (generative)',
							'Fenrir bg (generative)',
							'Fenrir bn-IN (generative)',
							'Fenrir cmn-CN (generative)',
							'Fenrir cs (generative)',
							'Fenrir da-DK (generative)',
							'Fenrir el-GR (generative)',
							'Fenrir en-IN (generative)',
							'Fenrir en-US (generative)',
							'Fenrir es-US (generative)',
							'Fenrir et-EE (generative)',
							'Fenrir fi-FI (generative)',
							'Fenrir fr-CA (generative)',
							'Fenrir gu-IN (generative)',
							'Fenrir he-IL (generative)',
							'Fenrir hi-IN (generative)',
							'Fenrir hr-HR (generative)',
							'Fenrir hu-HU (generative)',
							'Fenrir id-ID (generative)',
							'Fenrir kn-IN (generative)',
							'Fenrir ko-KR (generative)',
							'Fenrir lt-LT (generative)',
							'Fenrir lv-LV (generative)',
							'Fenrir ml-IN (generative)',
							'Fenrir mr-IN (generative)',
							'Fenrir nb-NO (generative)',
							'Fenrir nl-BE (generative)',
							'Fenrir pa-IN (generative)',
							'Fenrir pl-PL (generative)',
							'Fenrir pt-BR (generative)',
							'Fenrir ro-RO (generative)',
							'Fenrir ru-RU (generative)',
							'Fenrir sk-SK (generative)',
							'Fenrir sl-SI (generative)',
							'Fenrir sr-RS (generative)',
							'Fenrir sv-SE (generative)',
							'Fenrir sw-KE (generative)',
							'Fenrir ta-IN (generative)',
							'Fenrir te-IN (generative)',
							'Fenrir th-TH (generative)',
							'Fenrir tr-TR (generative)',
							'Fenrir uk-UA (generative)',
							'Fenrir ur-IN (generative)',
							'Fenrir vi-VN (generative)',
							'Fenrir yue-HK (generative)',
							'Fernanda (generative)',
							'Fernanda (neural)',
							'Fiamma (neural)',
							'Filiz',
							'Finn (neural)',
							'Fiorella (generative)',
							'Fitri (generative)',
							'Flavio (generative)',
							'Fleur (generative)',
							'Florian (generative)',
							'Francisca (neural)',
							'Freya (neural)',
							'Freya en-GB SX (generative)',
							'Freya wls SX (generative)',
							'Frida (generative)',
							'Fuaad',
							'Fujin (generative)',
							'Gabriela (beta)',
							'Gabrijela (neural)',
							'Gadis (neural)',
							'Gagan (neural)',
							'Ganesh (beta)',
							'Gemma (generative)',
							'Genevieve fr-CA SX (generative)',
							'Geraint',
							'Gerardo (neural)',
							'Gergana (generative)',
							'Gianna (beta)',
							'Gianni (neural)',
							'Gilang id-ID SX (generative)',
							'Gilang ms-MY SX (generative)',
							'Gilang tl-PH SX (generative)',
							'Giorgio',
							'Giorgio (generative)',
							'Giovanna (neural)',
							'Giulia el-GR SX (generative)',
							'Giulia it-IT SX (generative)',
							'Giulia ro-RO SX (generative)',
							'Giuseppe (neural)',
							'Gizem (generative)',
							'Gloria (generative)',
							'Goda (generative)',
							'Gokul (generative)',
							'GookMin (neural)',
							'Grace en-US SX (generative)',
							'Gregor (generative)',
							'Gudrun (neural)',
							'Gunnar (neural)',
							'Gurpreet pa-IN SX (generative)',
							'Gustavo (generative)',
							'Guy (neural)',
							'Gwyneth',
							'Haley (generative)',
							'Hamed (neural)',
							'Hannah (generative)',
							'Hans',
							'Haoran (generative)',
							'Haoran cmn-cn SX (generative)',
							'Haoran zh-cn SX (generative)',
							'Harmonia (generative)',
							'Harri (neural)',
							'Hayato (generative)',
							'Hazel en-US SX (generative)',
							'Haziq (generative)',
							'Heather (generative)',
							'Hector (generative)',
							'Helena (generative)',
							'Henri (neural)',
							'Henriques (beta)',
							'Hera (generative)',
							'Hermes (generative)',
							'Hestia (generative)',
							'Hetal (generative)',
							'Hila (neural)',
							'Hillevi (neural)',
							'Himchan (beta)',
							'Hind ar-XA SX (generative)',
							'Hind ar-ma SX (generative)',
							'Hind az-AZ SX (generative)',
							'Hind fa-IR SX (generative)',
							'Hind he-IL SX (generative)',
							'Hind tr-TR SX (generative)',
							'HiuGaai (neural)',
							'HiuMaan (neural)',
							'Hoa (generative)',
							'HoaiMy (neural)',
							'Hollie (neural)',
							'HsiaoChen (neural)',
							'HsiaoYu (neural)',
							'Huang (beta)',
							'Hugo (generative)',
							'Humberto (neural)',
							'Huong th-TH SX (generative)',
							'Huong tl-PH SX (generative)',
							'Huong vi-VN SX (generative)',
							'Hussein (beta)',
							'Hyperion (generative)',
							'Hyunsu (neural)',
							'Hyunwoo (generative)',
							'Ida (generative)',
							'Idan',
							'Imelda (neural)',
							'Imogen en-GB SX (generative)',
							'Imogen wls SX (generative)',
							'InJoon (neural)',
							'Indah (beta)',
							'Ines',
							'Ingrid (neural)',
							'Ioana (generative)',
							'Irene (generative)',
							'Irene (neural)',
							'Iris (generative)',
							'Iris en-US SX (generative)',
							'Irma (neural)',
							'Isabella (neural)',
							'Iselin (neural)',
							'Ishrat (generative)',
							'Isla en-GB SX (generative)',
							'Isla wls SX (generative)',
							'Ivy',
							'Izanami (generative)',
							'Izzah (generative)',
							'Jacek',
							'Jacinda (beta)',
							'Jack (generative)',
							'Jack ar-XA SX (generative)',
							'Jack bg-BG SX (generative)',
							'Jack bn-IN SX (generative)',
							'Jack bs-ba SX (generative)',
							'Jack cs-CZ SX (generative)',
							'Jack da-DK SX (generative)',
							'Jack de-DE SX (generative)',
							'Jack el-GR SX (generative)',
							'Jack en-AU SX (generative)',
							'Jack en-GB SX (generative)',
							'Jack en-IN SX (generative)',
							'Jack en-US SX (generative)',
							'Jack es-ES SX (generative)',
							'Jack es-US SX (generative)',
							'Jack et-EE SX (generative)',
							'Jack fi-FI SX (generative)',
							'Jack fr-CA SX (generative)',
							'Jack fr-FR SX (generative)',
							'Jack gu-IN SX (generative)',
							'Jack he-IL SX (generative)',
							'Jack hi-IN SX (generative)',
							'Jack hr-HR SX (generative)',
							'Jack hu-HU SX (generative)',
							'Jack id-ID SX (generative)',
							'Jack it-IT SX (generative)',
							'Jack ja-JP SX (generative)',
							'Jack kn-IN SX (generative)',
							'Jack ko-KR SX (generative)',
							'Jack lt-LT SX (generative)',
							'Jack lv-LV SX (generative)',
							'Jack ml-IN SX (generative)',
							'Jack mr-IN SX (generative)',
							'Jack nl-BE SX (generative)',
							'Jack nl-NL SX (generative)',
							'Jack pa-IN SX (generative)',
							'Jack pl-PL SX (generative)',
							'Jack pt-BR SX (generative)',
							'Jack ro-RO SX (generative)',
							'Jack ru-RU SX (generative)',
							'Jack sk-SK SX (generative)',
							'Jack sl-SI SX (generative)',
							'Jack sr-RS SX (generative)',
							'Jack sv-SE SX (generative)',
							'Jack sw-KE SX (generative)',
							'Jack ta-IN SX (generative)',
							'Jack te-IN SX (generative)',
							'Jack th-TH SX (generative)',
							'Jack tr-TR SX (generative)',
							'Jack uk-UA SX (generative)',
							'Jack ur-IN SX (generative)',
							'Jack vi-VN SX (generative)',
							'Jacob (neural)',
							'Jacqueline (neural)',
							'Jaime (generative)',
							'Jakub (generative)',
							'Jamal (neural)',
							'Jan',
							'Jan (neural)',
							'Jane (neural)',
							'Janine (generative)',
							'Janus (generative)',
							'Jasna (generative)',
							'Jason (neural)',
							'Javier (generative)',
							'Javier ca SX (generative)',
							'Javier es-ES SX (generative)',
							'Javier es-US SX (generative)',
							'Javier eu-ES SX (generative)',
							'Javier gl-ES SX (generative)',
							'Jean (neural)',
							'Jennifer',
							'Jenny (neural)',
							'Jeppe (neural)',
							'Jeraldo (beta)',
							'Jerome (generative)',
							'Jerome (neural)',
							'JiMin (neural)',
							'Jian (generative)',
							'Jie (generative)',
							'Jignesh (generative)',
							'Jihoon ko-KR SX (generative)',
							'Jina (beta)',
							'Jiwoo ko-KR SX (generative)',
							'Joana (neural)',
							'Joanna',
							'Joanne (neural)',
							'Joey',
							'Jomar (generative)',
							'Jonas (neural)',
							'Jonas da-DK SX (generative)',
							'Jonas de-DE SX (generative)',
							'Jonas et-EE SX (generative)',
							'Jonas fi-FI SX (generative)',
							'Jonas nl-NL SX (generative)',
							'Jonas no SX (generative)',
							'Jonas sv-SE SX (generative)',
							'Jordi (generative)',
							'Jorge (neural)',
							'Josephine (neural)',
							'Josipa (generative)',
							'Judit (generative)',
							'Julien (generative)',
							'Julien fr-FR SX (generative)',
							'Julio (neural)',
							'Julius (generative)',
							'Juno (generative)',
							'Jupiter (generative)',
							'Juraj (generative)',
							'Justin',
							'Justyna (generative)',
							'Jyoti (generative)',
							'Kacper (generative)',
							'Kai (generative)',
							'Kalina (neural)',
							'Kara (generative)',
							'Karim ar-EG SX (generative)',
							'Karl',
							'Karthik ml-IN SX (generative)',
							'Karthik ta-IN SX (generative)',
							'Karthik te-IN SX (generative)',
							'Kasper (neural)',
							'Katja (generative)',
							'Katja (neural)',
							'Kavya (generative)',
							'Kavya bn-IN SX (generative)',
							'Kavya en-IN SX (generative)',
							'Kavya gu-IN SX (generative)',
							'Kavya hi-IN SX (generative)',
							'Kavya ur-IN SX (generative)',
							'Keita (neural)',
							'Kelsey (generative)',
							'Ken (neural)',
							'Kendra',
							'Kenji ar-XA SX (generative)',
							'Kenji bg-BG SX (generative)',
							'Kenji bn-IN SX (generative)',
							'Kenji bs-ba SX (generative)',
							'Kenji cs-CZ SX (generative)',
							'Kenji da-DK SX (generative)',
							'Kenji de-DE SX (generative)',
							'Kenji el-GR SX (generative)',
							'Kenji en-AU SX (generative)',
							'Kenji en-GB SX (generative)',
							'Kenji en-IN SX (generative)',
							'Kenji en-US SX (generative)',
							'Kenji es-ES SX (generative)',
							'Kenji es-US SX (generative)',
							'Kenji et-EE SX (generative)',
							'Kenji fi-FI SX (generative)',
							'Kenji fr-CA SX (generative)',
							'Kenji fr-FR SX (generative)',
							'Kenji gu-IN SX (generative)',
							'Kenji he-IL SX (generative)',
							'Kenji hi-IN SX (generative)',
							'Kenji hr-HR SX (generative)',
							'Kenji hu-HU SX (generative)',
							'Kenji id-ID SX (generative)',
							'Kenji it-IT SX (generative)',
							'Kenji ja-JP SX (generative)',
							'Kenji kn-IN SX (generative)',
							'Kenji ko-KR SX (generative)',
							'Kenji lt-LT SX (generative)',
							'Kenji lv-LV SX (generative)',
							'Kenji ml-IN SX (generative)',
							'Kenji mr-IN SX (generative)',
							'Kenji nl-BE SX (generative)',
							'Kenji nl-NL SX (generative)',
							'Kenji pa-IN SX (generative)',
							'Kenji pl-PL SX (generative)',
							'Kenji pt-BR SX (generative)',
							'Kenji ro-RO SX (generative)',
							'Kenji ru-RU SX (generative)',
							'Kenji sk-SK SX (generative)',
							'Kenji sl-SI SX (generative)',
							'Kenji sr-RS SX (generative)',
							'Kenji sv-SE SX (generative)',
							'Kenji sw-KE SX (generative)',
							'Kenji ta-IN SX (generative)',
							'Kenji te-IN SX (generative)',
							'Kenji th-TH SX (generative)',
							'Kenji tr-TR SX (generative)',
							'Kenji uk-UA SX (generative)',
							'Kenji ur-IN SX (generative)',
							'Kenji vi-VN SX (generative)',
							'Killian (neural)',
							'Kim (neural)',
							'Kimberly',
							'Kinga (generative)',
							'Kirsi (generative)',
							'Kirti (beta)',
							'Kit (generative)',
							'Klarissa (neural)',
							'Klaus (neural)',
							'Konrad (generative)',
							'Kore ar-XA (generative)',
							'Kore bg (generative)',
							'Kore bn-IN (generative)',
							'Kore cmn-CN (generative)',
							'Kore cs (generative)',
							'Kore da-DK (generative)',
							'Kore el-GR (generative)',
							'Kore en-IN (generative)',
							'Kore en-US (generative)',
							'Kore es-US (generative)',
							'Kore et-EE (generative)',
							'Kore fi-FI (generative)',
							'Kore fr-CA (generative)',
							'Kore gu-IN (generative)',
							'Kore he-IL (generative)',
							'Kore hi-IN (generative)',
							'Kore hr-HR (generative)',
							'Kore hu-HU (generative)',
							'Kore id-ID (generative)',
							'Kore kn-IN (generative)',
							'Kore ko-KR (generative)',
							'Kore lt-LT (generative)',
							'Kore lv-LV (generative)',
							'Kore ml-IN (generative)',
							'Kore mr-IN (generative)',
							'Kore nb-NO (generative)',
							'Kore nl-BE (generative)',
							'Kore pa-IN (generative)',
							'Kore pl-PL (generative)',
							'Kore pt-BR (generative)',
							'Kore ro-RO (generative)',
							'Kore ru-RU (generative)',
							'Kore sk-SK (generative)',
							'Kore sl-SI (generative)',
							'Kore sr-RS (generative)',
							'Kore sv-SE (generative)',
							'Kore sw-KE (generative)',
							'Kore ta-IN (generative)',
							'Kore te-IN (generative)',
							'Kore th-TH (generative)',
							'Kore tr-TR (generative)',
							'Kore uk-UA (generative)',
							'Kore ur-IN (generative)',
							'Kore vi-VN (generative)',
							'Kore yue-HK (generative)',
							'Kostas (generative)',
							'Kuanyu (generative)',
							'Laia (neural)',
							'Lana bs-ba SX (generative)',
							'Lara (generative)',
							'Larissa (neural)',
							'Larissa pt-BR SX (generative)',
							'Lars (generative)',
							'Layla ar-XA SX (generative)',
							'Layla az-AZ SX (generative)',
							'Layla fa-IR SX (generative)',
							'Layla he-IL SX (generative)',
							'Layla tr-TR SX (generative)',
							'Lea',
							'Leandro (generative)',
							'Leda (generative)',
							'Leda ar-XA (generative)',
							'Leda bg (generative)',
							'Leda bn-IN (generative)',
							'Leda cmn-CN (generative)',
							'Leda cs (generative)',
							'Leda da-DK (generative)',
							'Leda el-GR (generative)',
							'Leda en-IN (generative)',
							'Leda en-US (generative)',
							'Leda es-US (generative)',
							'Leda et-EE (generative)',
							'Leda fi-FI (generative)',
							'Leda fr-CA (generative)',
							'Leda gu-IN (generative)',
							'Leda he-IL (generative)',
							'Leda hi-IN (generative)',
							'Leda hr-HR (generative)',
							'Leda hu-HU (generative)',
							'Leda id-ID (generative)',
							'Leda kn-IN (generative)',
							'Leda ko-KR (generative)',
							'Leda lt-LT (generative)',
							'Leda lv-LV (generative)',
							'Leda ml-IN (generative)',
							'Leda mr-IN (generative)',
							'Leda nb-NO (generative)',
							'Leda nl-BE (generative)',
							'Leda pa-IN (generative)',
							'Leda pl-PL (generative)',
							'Leda pt-BR (generative)',
							'Leda ro-RO (generative)',
							'Leda ru-RU (generative)',
							'Leda sk-SK (generative)',
							'Leda sl-SI (generative)',
							'Leda sr-RS (generative)',
							'Leda sv-SE (generative)',
							'Leda sw-KE (generative)',
							'Leda ta-IN (generative)',
							'Leda te-IN (generative)',
							'Leda th-TH (generative)',
							'Leda tr-TR (generative)',
							'Leda uk-UA (generative)',
							'Leda ur-IN (generative)',
							'Leda vi-VN (generative)',
							'Leda yue-HK (generative)',
							'Leela (beta)',
							'Leila (neural)',
							'Lena da-DK SX (generative)',
							'Lena de-DE SX (generative)',
							'Lena et-EE SX (generative)',
							'Lena fi-FI SX (generative)',
							'Lena nl-NL SX (generative)',
							'Lena no SX (generative)',
							'Lena sv-SE SX (generative)',
							'Leni (neural)',
							'Leonie (generative)',
							'Leticia (neural)',
							'Lia (neural)',
							'Liam (neural)',
							'Libby (neural)',
							'Liberto (neural)',
							'Lien (beta)',
							'Liezel (generative)',
							'Lijuan (generative)',
							'Lin (beta)',
							'Linda',
							'Linh th-TH SX (generative)',
							'Linh tl-PH SX (generative)',
							'Linh vi-VN SX (generative)',
							'Lisandro (neural)',
							'Liu (beta)',
							'Liv',
							'Livia (generative)',
							'Logan en-US SX (generative)',
							'Lotte',
							'Lotte (generative)',
							'Louisa (neural)',
							'Luciano (generative)',
							'Luciano (neural)',
							'Ludvig (generative)',
							'Lukas (neural)',
							'Luna (generative)',
							'Lupe',
							'Luuk (generative)',
							'Maarten (neural)',
							'Madhur (neural)',
							'Madhura mr-IN SX (generative)',
							'Madina (neural)',
							'Mads',
							'Maeve (generative)',
							'Magdalena (generative)',
							'Mai (beta)',
							'Mai th-TH SX (generative)',
							'Mai tl-PH SX (generative)',
							'Mai vi-VN SX (generative)',
							'Maia (generative)',
							'Maja',
							'Maja (neural)',
							'Mamun (generative)',
							'Manjunath (generative)',
							'Manlok (generative)',
							'Manohar (neural)',
							'Manon fr-FR SX (generative)',
							'Manuela (neural)',
							'Marcelo (generative)',
							'Marcia (generative)',
							'Marco el-GR SX (generative)',
							'Marco it-IT SX (generative)',
							'Marco ro-RO SX (generative)',
							'Marcus (generative)',
							'Marek (neural)',
							'Mariana (generative)',
							'Mariana es-co SX (generative)',
							'Marina (neural)',
							'Marlene',
							'Mars (generative)',
							'Marta (generative)',
							'Marta ca SX (generative)',
							'Marta es-ES SX (generative)',
							'Marta es-US SX (generative)',
							'Marta eu-ES SX (generative)',
							'Marta gl-ES SX (generative)',
							'Martin (generative)',
							'Mateus (generative)',
							'Mathieu',
							'Mathieu (generative)',
							'Matilde pt-pt SX (generative)',
							'Matteo (generative)',
							'Matthew',
							'Mattias (neural)',
							'Maurice (neural)',
							'Mauricio (generative)',
							'Maxim',
							'Maya ar-XA SX (generative)',
							'Maya bg-BG SX (generative)',
							'Maya bn-IN SX (generative)',
							'Maya bs-ba SX (generative)',
							'Maya cs-CZ SX (generative)',
							'Maya da-DK SX (generative)',
							'Maya de-DE SX (generative)',
							'Maya el-GR SX (generative)',
							'Maya en-AU SX (generative)',
							'Maya en-GB SX (generative)',
							'Maya en-IN SX (generative)',
							'Maya en-US SX (generative)',
							'Maya es-ES SX (generative)',
							'Maya es-US SX (generative)',
							'Maya et-EE SX (generative)',
							'Maya fi-FI SX (generative)',
							'Maya fr-CA SX (generative)',
							'Maya fr-FR SX (generative)',
							'Maya gu-IN SX (generative)',
							'Maya he-IL SX (generative)',
							'Maya hi-IN SX (generative)',
							'Maya hr-HR SX (generative)',
							'Maya hu-HU SX (generative)',
							'Maya id-ID SX (generative)',
							'Maya it-IT SX (generative)',
							'Maya ja-JP SX (generative)',
							'Maya kn-IN SX (generative)',
							'Maya ko-KR SX (generative)',
							'Maya lt-LT SX (generative)',
							'Maya lv-LV SX (generative)',
							'Maya ml-IN SX (generative)',
							'Maya mr-IN SX (generative)',
							'Maya nl-BE SX (generative)',
							'Maya nl-NL SX (generative)',
							'Maya pa-IN SX (generative)',
							'Maya pl-PL SX (generative)',
							'Maya pt-BR SX (generative)',
							'Maya ro-RO SX (generative)',
							'Maya ru-RU SX (generative)',
							'Maya sk-SK SX (generative)',
							'Maya sl-SI SX (generative)',
							'Maya sr-RS SX (generative)',
							'Maya sv-SE SX (generative)',
							'Maya sw-KE SX (generative)',
							'Maya ta-IN SX (generative)',
							'Maya te-IN SX (generative)',
							'Maya th-TH SX (generative)',
							'Maya tr-TR SX (generative)',
							'Maya uk-UA SX (generative)',
							'Maya ur-IN SX (generative)',
							'Maya vi-VN SX (generative)',
							'Mayu (neural)',
							'Meena (generative)',
							'Meena ml-IN SX (generative)',
							'Meena ta-IN SX (generative)',
							'Meena te-IN SX (generative)',
							'Meera ar-XA SX (generative)',
							'Meera bg-BG SX (generative)',
							'Meera bn-IN SX (generative)',
							'Meera bs-ba SX (generative)',
							'Meera cs-CZ SX (generative)',
							'Meera da-DK SX (generative)',
							'Meera de-DE SX (generative)',
							'Meera el-GR SX (generative)',
							'Meera en-AU SX (generative)',
							'Meera en-GB SX (generative)',
							'Meera en-IN SX (generative)',
							'Meera en-US SX (generative)',
							'Meera es-ES SX (generative)',
							'Meera es-US SX (generative)',
							'Meera et-EE SX (generative)',
							'Meera fi-FI SX (generative)',
							'Meera fr-CA SX (generative)',
							'Meera fr-FR SX (generative)',
							'Meera gu-IN SX (generative)',
							'Meera he-IL SX (generative)',
							'Meera hi-IN SX (generative)',
							'Meera hr-HR SX (generative)',
							'Meera hu-HU SX (generative)',
							'Meera id-ID SX (generative)',
							'Meera it-IT SX (generative)',
							'Meera ja-JP SX (generative)',
							'Meera kn-IN SX (generative)',
							'Meera ko-KR SX (generative)',
							'Meera lt-LT SX (generative)',
							'Meera lv-LV SX (generative)',
							'Meera ml-IN SX (generative)',
							'Meera mr-IN SX (generative)',
							'Meera nl-BE SX (generative)',
							'Meera nl-NL SX (generative)',
							'Meera pa-IN SX (generative)',
							'Meera pl-PL SX (generative)',
							'Meera pt-BR SX (generative)',
							'Meera ro-RO SX (generative)',
							'Meera ru-RU SX (generative)',
							'Meera sk-SK SX (generative)',
							'Meera sl-SI SX (generative)',
							'Meera sr-RS SX (generative)',
							'Meera sv-SE SX (generative)',
							'Meera sw-KE SX (generative)',
							'Meera ta-IN SX (generative)',
							'Meera te-IN SX (generative)',
							'Meera th-TH SX (generative)',
							'Meera tr-TR SX (generative)',
							'Meera uk-UA SX (generative)',
							'Meera ur-IN SX (generative)',
							'Meera vi-VN SX (generative)',
							'Meghan (generative)',
							'Mehmet (generative)',
							'Meilin zh-cn SX (generative)',
							'Meira',
							'Melia (generative)',
							'Mia',
							'Michelle (neural)',
							'Midhun (neural)',
							'Miguel',
							'Miguel (generative)',
							'Mihaela (generative)',
							'Mikyung (generative)',
							'Miles (generative)',
							'Minerva (generative)',
							'Ming',
							'Minh (generative)',
							'Minho (beta)',
							'Minjun (generative)',
							'Minjun ko-KR SX (generative)',
							'Mizuki',
							'Mohan (neural)',
							'Mohan kn-IN SX (generative)',
							'Monica (neural)',
							'Monique (generative)',
							'Moritz (generative)',
							'Mouna (neural)',
							'Nadine (generative)',
							'Naja',
							'NamMinh (neural)',
							'Namratha (beta)',
							'Nanami (neural)',
							'Nancy (neural)',
							'Naoki (neural)',
							'Natalia',
							'Natasha (neural)',
							'Natchaya (beta)',
							'Naveen (generative)',
							'Neerja (neural)',
							'Neil (neural)',
							'Neptune (generative)',
							'Neringa (generative)',
							'Nestor (generative)',
							'Nestoras (neural)',
							'Nia (neural)',
							'Nicolau (neural)',
							'Nicole',
							'Niels (generative)',
							'Nigel en-GB SX (generative)',
							'Nigel wls SX (generative)',
							'Nijat',
							'Nikhil (generative)',
							'Nil (neural)',
							'Nina en-GB SX (generative)',
							'Nina wls SX (generative)',
							'Niranjan (neural)',
							'Nisha bn-IN SX (generative)',
							'Nisha en-IN SX (generative)',
							'Nisha gu-IN SX (generative)',
							'Nisha hi-IN SX (generative)',
							'Nisha ur-IN SX (generative)',
							'Niwat (neural)',
							'Noah (neural)',
							'Noel (generative)',
							'Noemi (neural)',
							'Noora (neural)',
							'Nora en-US SX (generative)',
							'Nozomi (generative)',
							'Nuria (neural)',
							'Nurin',
							'Nurul (beta)',
							'Odysseus (generative)',
							'Oliver (neural)',
							'Oliver ar-XA SX (generative)',
							'Oliver bg-BG SX (generative)',
							'Oliver bn-IN SX (generative)',
							'Oliver bs-ba SX (generative)',
							'Oliver cs-CZ SX (generative)',
							'Oliver da-DK SX (generative)',
							'Oliver de-DE SX (generative)',
							'Oliver el-GR SX (generative)',
							'Oliver en-AU SX (generative)',
							'Oliver en-GB SX (generative)',
							'Oliver en-IN SX (generative)',
							'Oliver en-US SX (generative)',
							'Oliver es-ES SX (generative)',
							'Oliver es-US SX (generative)',
							'Oliver et-EE SX (generative)',
							'Oliver fi-FI SX (generative)',
							'Oliver fr-CA SX (generative)',
							'Oliver fr-FR SX (generative)',
							'Oliver gu-IN SX (generative)',
							'Oliver he-IL SX (generative)',
							'Oliver hi-IN SX (generative)',
							'Oliver hr-HR SX (generative)',
							'Oliver hu-HU SX (generative)',
							'Oliver id-ID SX (generative)',
							'Oliver it-IT SX (generative)',
							'Oliver ja-JP SX (generative)',
							'Oliver kn-IN SX (generative)',
							'Oliver ko-KR SX (generative)',
							'Oliver lt-LT SX (generative)',
							'Oliver lv-LV SX (generative)',
							'Oliver ml-IN SX (generative)',
							'Oliver mr-IN SX (generative)',
							'Oliver nl-BE SX (generative)',
							'Oliver nl-NL SX (generative)',
							'Oliver pa-IN SX (generative)',
							'Oliver pl-PL SX (generative)',
							'Oliver pt-BR SX (generative)',
							'Oliver ro-RO SX (generative)',
							'Oliver ru-RU SX (generative)',
							'Oliver sk-SK SX (generative)',
							'Oliver sl-SI SX (generative)',
							'Oliver sr-RS SX (generative)',
							'Oliver sv-SE SX (generative)',
							'Oliver sw-KE SX (generative)',
							'Oliver ta-IN SX (generative)',
							'Oliver te-IN SX (generative)',
							'Oliver th-TH SX (generative)',
							'Oliver tr-TR SX (generative)',
							'Oliver uk-UA SX (generative)',
							'Oliver ur-IN SX (generative)',
							'Oliver vi-VN SX (generative)',
							'Olivia (generative)',
							'Olivia (neural)',
							'Ophelia (generative)',
							'Orion (generative)',
							'Orpheus (generative)',
							'Orus ar-XA (generative)',
							'Orus bg (generative)',
							'Orus bn-IN (generative)',
							'Orus cmn-CN (generative)',
							'Orus cs (generative)',
							'Orus da-DK (generative)',
							'Orus el-GR (generative)',
							'Orus en-IN (generative)',
							'Orus en-US (generative)',
							'Orus es-US (generative)',
							'Orus et-EE (generative)',
							'Orus fi-FI (generative)',
							'Orus fr-CA (generative)',
							'Orus gu-IN (generative)',
							'Orus he-IL (generative)',
							'Orus hi-IN (generative)',
							'Orus hr-HR (generative)',
							'Orus hu-HU (generative)',
							'Orus id-ID (generative)',
							'Orus kn-IN (generative)',
							'Orus ko-KR (generative)',
							'Orus lt-LT (generative)',
							'Orus lv-LV (generative)',
							'Orus ml-IN (generative)',
							'Orus mr-IN (generative)',
							'Orus nb-NO (generative)',
							'Orus nl-BE (generative)',
							'Orus pa-IN (generative)',
							'Orus pl-PL (generative)',
							'Orus pt-BR (generative)',
							'Orus ro-RO (generative)',
							'Orus ru-RU (generative)',
							'Orus sk-SK (generative)',
							'Orus sl-SI (generative)',
							'Orus sr-RS (generative)',
							'Orus sv-SE (generative)',
							'Orus sw-KE (generative)',
							'Orus ta-IN (generative)',
							'Orus te-IN (generative)',
							'Orus th-TH (generative)',
							'Orus tr-TR (generative)',
							'Orus uk-UA (generative)',
							'Orus ur-IN (generative)',
							'Orus vi-VN (generative)',
							'Orus yue-HK (generative)',
							'Oskar (generative)',
							'Osman (neural)',
							'Ostap (neural)',
							'Owen en-AU SX (generative)',
							'Paige (generative)',
							'Pallavi (generative)',
							'Pallavi (neural)',
							'Palmira (neural)',
							'Paloma (neural)',
							'Pandora (generative)',
							'Paola (generative)',
							'Patricia (generative)',
							'Paulina es-419 SX (generative)',
							'Pavan (generative)',
							'Pedro (generative)',
							'Pelayo (neural)',
							'Penelope',
							'Pernille (generative)',
							'Pernille (neural)',
							'Perseo (generative)',
							'Petra (neural)',
							'Phoebe (generative)',
							'Pierina (neural)',
							'Pierre (generative)',
							'Pilar (generative)',
							'Pluto (generative)',
							'Polina (neural)',
							'Pontus (generative)',
							'Pooja (generative)',
							'Poppy en-GB SX (generative)',
							'Poppy wls SX (generative)',
							'Prabhat (neural)',
							'Prachi (generative)',
							'Pratik (generative)',
							'Premwadee (neural)',
							'Priya (generative)',
							'Priya ar-XA SX (generative)',
							'Priya bg-BG SX (generative)',
							'Priya bn-IN SX (generative)',
							'Priya bs-ba SX (generative)',
							'Priya cs-CZ SX (generative)',
							'Priya da-DK SX (generative)',
							'Priya de-DE SX (generative)',
							'Priya el-GR SX (generative)',
							'Priya en-AU SX (generative)',
							'Priya en-GB SX (generative)',
							'Priya en-IN SX (generative)',
							'Priya en-US SX (generative)',
							'Priya es-ES SX (generative)',
							'Priya es-US SX (generative)',
							'Priya et-EE SX (generative)',
							'Priya fi-FI SX (generative)',
							'Priya fr-CA SX (generative)',
							'Priya fr-FR SX (generative)',
							'Priya gu-IN SX (generative)',
							'Priya he-IL SX (generative)',
							'Priya hi-IN SX (generative)',
							'Priya hr-HR SX (generative)',
							'Priya hu-HU SX (generative)',
							'Priya id-ID SX (generative)',
							'Priya it-IT SX (generative)',
							'Priya ja-JP SX (generative)',
							'Priya kn-IN SX (generative)',
							'Priya ko-KR SX (generative)',
							'Priya lt-LT SX (generative)',
							'Priya lv-LV SX (generative)',
							'Priya ml-IN SX (generative)',
							'Priya mr-IN SX (generative)',
							'Priya nl-BE SX (generative)',
							'Priya nl-NL SX (generative)',
							'Priya pa-IN SX (generative)',
							'Priya pl-PL SX (generative)',
							'Priya pt-BR SX (generative)',
							'Priya ro-RO SX (generative)',
							'Priya ru-RU SX (generative)',
							'Priya sk-SK SX (generative)',
							'Priya sl-SI SX (generative)',
							'Priya sr-RS SX (generative)',
							'Priya sv-SE SX (generative)',
							'Priya sw-KE SX (generative)',
							'Priya ta-IN SX (generative)',
							'Priya te-IN SX (generative)',
							'Priya th-TH SX (generative)',
							'Priya tr-TR SX (generative)',
							'Priya uk-UA SX (generative)',
							'Priya ur-IN SX (generative)',
							'Priya vi-VN SX (generative)',
							'Quan (beta)',
							'Rafael (generative)',
							'Rafiki (neural)',
							'Rahul (generative)',
							'Rajan ml-IN SX (generative)',
							'Rajan ta-IN SX (generative)',
							'Rajan te-IN SX (generative)',
							'Rajesh (generative)',
							'Ralf (neural)',
							'Raquel (neural)',
							'Rasmus (generative)',
							'Raveena',
							'Ravi (generative)',
							'Rehema (neural)',
							'Reid en-US SX (generative)',
							'Renata (neural)',
							'Renato (generative)',
							'Revati',
							'Reza (beta)',
							'Rhea (generative)',
							'Ricardo',
							'Ricardo (generative)',
							'Rikke (generative)',
							'Rina ja-JP SX (generative)',
							'Rinaldo (neural)',
							'Ritu (generative)',
							'Rizky (generative)',
							'Rizky id-ID SX (generative)',
							'Rizky ms-MY SX (generative)',
							'Rizky tl-PH SX (generative)',
							'Roberto (generative)',
							'Rocco (generative)',
							'Rodrigo (generative)',
							'Roger (neural)',
							'Rohan en-IN SX (generative)',
							'Rok (neural)',
							'Rolf (generative)',
							'Roman (generative)',
							'Ruben',
							'Ruben (generative)',
							'Ruby en-AU SX (generative)',
							'Rufus (generative)',
							'Rui pt-pt SX (generative)',
							'Russell',
							'Ryan (neural)',
							'Sabbir (generative)',
							'Sadaltager ar-XA (generative)',
							'Sadaltager bg (generative)',
							'Sadaltager bn-IN (generative)',
							'Sadaltager cmn-CN (generative)',
							'Sadaltager cs (generative)',
							'Sadaltager da-DK (generative)',
							'Sadaltager el-GR (generative)',
							'Sadaltager en-IN (generative)',
							'Sadaltager en-US (generative)',
							'Sadaltager es-US (generative)',
							'Sadaltager et-EE (generative)',
							'Sadaltager fi-FI (generative)',
							'Sadaltager fr-CA (generative)',
							'Sadaltager gu-IN (generative)',
							'Sadaltager he-IL (generative)',
							'Sadaltager hi-IN (generative)',
							'Sadaltager hr-HR (generative)',
							'Sadaltager hu-HU (generative)',
							'Sadaltager id-ID (generative)',
							'Sadaltager kn-IN (generative)',
							'Sadaltager ko-KR (generative)',
							'Sadaltager lt-LT (generative)',
							'Sadaltager lv-LV (generative)',
							'Sadaltager ml-IN (generative)',
							'Sadaltager mr-IN (generative)',
							'Sadaltager nb-NO (generative)',
							'Sadaltager nl-BE (generative)',
							'Sadaltager pa-IN (generative)',
							'Sadaltager pl-PL (generative)',
							'Sadaltager pt-BR (generative)',
							'Sadaltager ro-RO (generative)',
							'Sadaltager ru-RU (generative)',
							'Sadaltager sk-SK (generative)',
							'Sadaltager sl-SI (generative)',
							'Sadaltager sr-RS (generative)',
							'Sadaltager sv-SE (generative)',
							'Sadaltager sw-KE (generative)',
							'Sadaltager ta-IN (generative)',
							'Sadaltager te-IN (generative)',
							'Sadaltager th-TH (generative)',
							'Sadaltager tr-TR (generative)',
							'Sadaltager uk-UA (generative)',
							'Sadaltager ur-IN (generative)',
							'Sadaltager vi-VN (generative)',
							'Sadaltager yue-HK (generative)',
							'Salli',
							'Salma (neural)',
							'Samantha (beta)',
							'Sander (generative)',
							'Sanne (generative)',
							'Sapna (neural)',
							'Sara (neural)',
							'Sardor (neural)',
							'Saturn (generative)',
							'Saul (neural)',
							'Sayaka (generative)',
							'Sayan (beta)',
							'Sean (generative)',
							'Selena (generative)',
							'Selene (generative)',
							'Selma (neural)',
							'SeoHyeon (neural)',
							'Seojun ko-KR SX (generative)',
							'Seoyeon',
							'Seraphina (neural)',
							'Sergio ca SX (generative)',
							'Sergio es-ES SX (generative)',
							'Sergio es-US SX (generative)',
							'Sergio eu-ES SX (generative)',
							'Sergio gl-ES SX (generative)',
							'Serkan (generative)',
							'Shakir (neural)',
							'Sharon (generative)',
							'Shashank (beta)',
							'Shiori (neural)',
							'Shreya (generative)',
							'Shruti (beta)',
							'Shruti (neural)',
							'Shufen (generative)',
							'Shuvo (generative)',
							'Sienna (generative)',
							'Signe (generative)',
							'Silje (generative)',
							'Silvia (generative)',
							'Sirio (generative)',
							'Sneha (generative)',
							'Sobhana (neural)',
							'Sofia (generative)',
							'Sofie (neural)',
							'Solomiya (generative)',
							'Sonia (neural)',
							'Sonja (generative)',
							'Soojin (generative)',
							'SoonBok (neural)',
							'Sophia (beta)',
							'Sota ja-JP SX (generative)',
							'Sowmya (generative)',
							'Sravani (generative)',
							'Srecko (neural)',
							'Stefan da-DK SX (generative)',
							'Stefan de-DE SX (generative)',
							'Stefan et-EE SX (generative)',
							'Stefan fi-FI SX (generative)',
							'Stefan nl-NL SX (generative)',
							'Stefan no SX (generative)',
							'Stefan sv-SE SX (generative)',
							'Stefano (generative)',
							'Steffan (neural)',
							'Sumaiya (generative)',
							'Sumi (beta)',
							'SunHi (neural)',
							'Sungmin (generative)',
							'Sunita (generative)',
							'Sushmita (beta)',
							'Sven (generative)',
							'Svetlana (neural)',
							'Swara (neural)',
							'Sylvie (neural)',
							'Takumi',
							'Tamas (neural)',
							'Tanishaa (neural)',
							'Tanja (neural)',
							'Tanner (generative)',
							'Tatyana',
							'Teemu (generative)',
							'Teguh (generative)',
							'Teo (neural)',
							'Thalia (generative)',
							'Thalita (neural)',
							'Theia (generative)',
							'Thiago pt-BR SX',
							'Thierry (generative)',
							'Thierry (neural)',
							'Thomas (neural)',
							'Tibor (generative)',
							'Tim (neural)',
							'Tina (neural)',
							'Tobias (generative)',
							'Tobias da-DK SX (generative)',
							'Tobias de-DE SX (generative)',
							'Tobias et-EE SX (generative)',
							'Tobias fi-FI SX (generative)',
							'Tobias nl-NL SX (generative)',
							'Tobias no SX (generative)',
							'Tobias sv-SE SX (generative)',
							'Tomas (generative)',
							'Tomas (neural)',
							'Tony (neural)',
							'Triana (neural)',
							'Triin (generative)',
							'Trisha (generative)',
							'Tuan (beta)',
							'Tunde af-ZA SX (generative)',
							'Tunde sw-KE SX (generative)',
							'Ulyana',
							'Usman (generative)',
							'Uzma (neural)',
							'Uzume (generative)',
							'Valentina (generative)',
							'Valentina es-419 SX (generative)',
							'Valeria el-GR SX (generative)',
							'Valeria it-IT SX (generative)',
							'Valeria ro-RO SX (generative)',
							'Valerio (generative)',
							'Valerio (neural)',
							'Valluvar (neural)',
							'Vani ml-IN SX (generative)',
							'Vani ta-IN SX (generative)',
							'Vani te-IN SX (generative)',
							'Vedran (generative)',
							'Veerle (generative)',
							'Vegard (generative)',
							'Vera (neural)',
							'Verena (generative)',
							'Veronique (generative)',
							'Vesta (generative)',
							'Vicki',
							'Victoria ar-XA SX (generative)',
							'Victoria bg-BG SX (generative)',
							'Victoria bn-IN SX (generative)',
							'Victoria bs-ba SX (generative)',
							'Victoria cs-CZ SX (generative)',
							'Victoria da-DK SX (generative)',
							'Victoria de-DE SX (generative)',
							'Victoria el-GR SX (generative)',
							'Victoria en-AU SX (generative)',
							'Victoria en-GB SX (generative)',
							'Victoria en-IN SX (generative)',
							'Victoria en-US SX (generative)',
							'Victoria es-ES SX (generative)',
							'Victoria es-US SX (generative)',
							'Victoria et-EE SX (generative)',
							'Victoria fi-FI SX (generative)',
							'Victoria fr-CA SX (generative)',
							'Victoria fr-FR SX (generative)',
							'Victoria gu-IN SX (generative)',
							'Victoria he-IL SX (generative)',
							'Victoria hi-IN SX (generative)',
							'Victoria hr-HR SX (generative)',
							'Victoria hu-HU SX (generative)',
							'Victoria id-ID SX (generative)',
							'Victoria it-IT SX (generative)',
							'Victoria ja-JP SX (generative)',
							'Victoria kn-IN SX (generative)',
							'Victoria ko-KR SX (generative)',
							'Victoria lt-LT SX (generative)',
							'Victoria lv-LV SX (generative)',
							'Victoria ml-IN SX (generative)',
							'Victoria mr-IN SX (generative)',
							'Victoria nl-BE SX (generative)',
							'Victoria nl-NL SX (generative)',
							'Victoria pa-IN SX (generative)',
							'Victoria pl-PL SX (generative)',
							'Victoria pt-BR SX (generative)',
							'Victoria ro-RO SX (generative)',
							'Victoria ru-RU SX (generative)',
							'Victoria sk-SK SX (generative)',
							'Victoria sl-SI SX (generative)',
							'Victoria sr-RS SX (generative)',
							'Victoria sv-SE SX (generative)',
							'Victoria sw-KE SX (generative)',
							'Victoria ta-IN SX (generative)',
							'Victoria te-IN SX (generative)',
							'Victoria th-TH SX (generative)',
							'Victoria tr-TR SX (generative)',
							'Victoria uk-UA SX (generative)',
							'Victoria ur-IN SX (generative)',
							'Victoria vi-VN SX (generative)',
							'Victoria wls SX (generative)',
							'Vijay (beta)',
							'Vikram (generative)',
							'Viktoria (generative)',
							'Viktoria (neural)',
							'Vincenzo (generative)',
							'Vinicius pt-BR SX (generative)',
							'Vinoth (generative)',
							'Vishnu (beta)',
							'Vito (generative)',
							'Vitoria',
							'Vivienne (neural)',
							'Vlasta (neural)',
							'Wade (generative)',
							'Wahyu id-ID SX (generative)',
							'Wahyu ms-MY SX (generative)',
							'Wahyu tl-PH SX (generative)',
							'WanLung (neural)',
							'Wang (beta)',
							'Wei cmn-cn SX (generative)',
							'Wenbo (generative)',
							'Wenjing (generative)',
							'Wes (generative)',
							'William (neural)',
							'Wilma (generative)',
							'Xiaochen (neural)',
							'Xiaohan (neural)',
							'Xiaomeng (neural)',
							'Xiaomo (neural)',
							'Xiaoqiu (neural)',
							'Xiaorou (neural)',
							'Xiaorui (neural)',
							'Xiaoxiao (neural)',
							'Xiaoyan (neural)',
							'Xiaoyi (neural)',
							'Xiaozhen (neural)',
							'Ximena (neural)',
							'Yago (neural)',
							'Yana be-BY SX (generative)',
							'Yana bg-BG SX (generative)',
							'Yana bs-ba SX (generative)',
							'Yana cs-CZ SX (generative)',
							'Yana et-EE SX (generative)',
							'Yana fi-FI SX (generative)',
							'Yana hr-HR SX (generative)',
							'Yana hu-HU SX (generative)',
							'Yana kk-KZ SX (generative)',
							'Yana lt-LT SX (generative)',
							'Yana lv-LV SX (generative)',
							'Yana mk-MK SX (generative)',
							'Yana pl-PL SX (generative)',
							'Yana ru-RU SX (generative)',
							'Yana sk-SK SX (generative)',
							'Yana sl-SI SX (generative)',
							'Yana sq-AL SX (generative)',
							'Yana sr-RS SX (generative)',
							'Yana uk-UA SX (generative)',
							'Yannick (generative)',
							'Yara (neural)',
							'Yasmin (neural)',
							'Yasmine (generative)',
							'Yawen (generative)',
							'Yosef',
							'Yousef ar-XA SX (generative)',
							'Ysabel (generative)',
							'YuJin (neural)',
							'YunJhe (neural)',
							'Yunfeng (neural)',
							'Yunhao (neural)',
							'Yunjian (neural)',
							'Yunjie (neural)',
							'Yunxi (neural)',
							'Yunxia (neural)',
							'Yunyang (neural)',
							'Yunye (neural)',
							'Yunze (neural)',
							'Yuting (generative)',
							'Yuto ja-JP SX (generative)',
							'Yves (neural)',
							'Yvette (neural)',
							'Yvonne (generative)',
							'Zariyah (neural)',
							'Zeina',
							'Zeus (generative)',
							'Zeynep (generative)',
							'Zhang (beta)',
							'Zhen (generative)',
							'Zhiyu',
							'Zihan cmn-cn SX (generative)',
							'Zihan zh-cn SX (generative)',
							'Zofia (neural)',
							'Zuri (neural)',
							'Zuzanna (generative)',
						])
						.optional(),
				})
				.optional(),
			stopOn: z.looseObject({ type: z.enum(['DTMF']).optional() }).optional(),
			customData: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'voice.sendDtmfOnCall': z.strictObject({
		callId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			customData: z.record(z.string(), z.json()).optional(),
			dtmf: z.string().min(1),
		}),
	}),
	'voice.captureDtmfOnCall': z.strictObject({
		callId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			maxLength: z.number().int(),
			timeout: z.number().int(),
			terminator: z.string().min(1).optional(),
			digitTimeout: z.number().int().optional(),
			playContent: z
				.looseObject({
					type: z.enum(['FILE', 'URL', 'RECORDING', 'TEXT', 'TTY']).optional(),
				})
				.optional(),
			customData: z.record(z.string(), z.json()).optional(),
		}),
	}),
	'voice.captureSpeechOnCall': z.strictObject({
		callId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			language: z.enum([
				'af-ZA',
				'sq-AL',
				'am-ET',
				'ar-KW',
				'ar-AE',
				'ar-BH',
				'ar-DZ',
				'ar-EG',
				'ar-IL',
				'ar-IQ',
				'ar-JO',
				'ar-LB',
				'ar-LY',
				'ar-MA',
				'ar-OM',
				'ar-PS',
				'ar-QA',
				'ar-SA',
				'ar-SY',
				'ar-TN',
				'ar-YE',
				'hy-AM',
				'az-AZ',
				'eu-ES',
				'bn-IN',
				'bn-BD',
				'bs-BA',
				'bg-BG',
				'my-MM',
				'ca-ES',
				'zh-CN',
				'zh-HK',
				'zh-TW',
				'hr-HR',
				'cs-CZ',
				'da-DK',
				'nl-NL',
				'nl-BE',
				'en-AU',
				'en-CA',
				'en-GB',
				'en-GH',
				'en-HK',
				'en-IE',
				'en-IN',
				'en-KE',
				'en-NG',
				'en-NZ',
				'en-PH',
				'en-PK',
				'en-SG',
				'en-TZ',
				'en-US',
				'en-ZA',
				'et-EE',
				'fil-PH',
				'fi-FI',
				'fr-BE',
				'fr-CA',
				'fr-CH',
				'fr-FR',
				'gl-ES',
				'ka-GE',
				'de-AT',
				'de-CH',
				'de-DE',
				'el-GR',
				'gu-IN',
				'he-IL',
				'hi-IN',
				'hu-HU',
				'is-IS',
				'id-ID',
				'ga-IE',
				'it-CH',
				'it-IT',
				'ja-JP',
				'jv-ID',
				'kn-IN',
				'kk-KZ',
				'km-KH',
				'ko-KR',
				'lo-LA',
				'lv-LV',
				'lt-LT',
				'mk-MK',
				'ms-MY',
				'ml-IN',
				'mt-MT',
				'mr-IN',
				'mn-MN',
				'ne-NP',
				'no-NO',
				'fa-IR',
				'pl-PL',
				'pt-PT',
				'pt-BR',
				'pa-Guru-IN',
				'ro-RO',
				'ru-RU',
				'sr-RS',
				'si-LK',
				'sk-SK',
				'sl-SI',
				'es-BO',
				'es-AR',
				'es-CL',
				'es-CO',
				'es-CR',
				'es-CU',
				'es-DO',
				'es-EC',
				'es-ES',
				'es-GQ',
				'es-GT',
				'es-HN',
				'es-MX',
				'es-NI',
				'es-PA',
				'es-PE',
				'es-PR',
				'es-PY',
				'es-SV',
				'es-US',
				'es-UY',
				'es-VE',
				'su-ID',
				'sw-TZ',
				'sw-KE',
				'sv-SE',
				'ta-IN',
				'ta-LK',
				'ta-MY',
				'ta-SG',
				'te-IN',
				'th-TH',
				'tr-TR',
				'uk-UA',
				'ur-IN',
				'ur-PK',
				'uz-UZ',
				'vi-VN',
				'zu-ZA',
			]),
			timeout: z.number().int(),
			maxSilence: z.number().int().optional(),
			keyPhrases: z.array(z.string().min(1)).optional(),
			terminateOnKeyPhrase: z.boolean().optional(),
			customDictionary: z.array(z.string().min(1)).optional(),
			advancedFormatting: z.boolean().optional(),
			provider: z.enum(['GOOGLE', 'AZURE']).optional(),
		}),
	}),
	'voice.startTranscriptionOnCall': z.strictObject({
		callId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			transcription: z
				.strictObject({
					language: z.enum([
						'af-ZA',
						'sq-AL',
						'am-ET',
						'ar-KW',
						'ar-AE',
						'ar-BH',
						'ar-DZ',
						'ar-EG',
						'ar-IL',
						'ar-IQ',
						'ar-JO',
						'ar-LB',
						'ar-LY',
						'ar-MA',
						'ar-OM',
						'ar-PS',
						'ar-QA',
						'ar-SA',
						'ar-SY',
						'ar-TN',
						'ar-YE',
						'hy-AM',
						'az-AZ',
						'eu-ES',
						'bn-IN',
						'bn-BD',
						'bs-BA',
						'bg-BG',
						'my-MM',
						'ca-ES',
						'zh-CN',
						'zh-HK',
						'zh-TW',
						'hr-HR',
						'cs-CZ',
						'da-DK',
						'nl-NL',
						'nl-BE',
						'en-AU',
						'en-CA',
						'en-GB',
						'en-GH',
						'en-HK',
						'en-IE',
						'en-IN',
						'en-KE',
						'en-NG',
						'en-NZ',
						'en-PH',
						'en-PK',
						'en-SG',
						'en-TZ',
						'en-US',
						'en-ZA',
						'et-EE',
						'fil-PH',
						'fi-FI',
						'fr-BE',
						'fr-CA',
						'fr-CH',
						'fr-FR',
						'gl-ES',
						'ka-GE',
						'de-AT',
						'de-CH',
						'de-DE',
						'el-GR',
						'gu-IN',
						'he-IL',
						'hi-IN',
						'hu-HU',
						'is-IS',
						'id-ID',
						'ga-IE',
						'it-CH',
						'it-IT',
						'ja-JP',
						'jv-ID',
						'kn-IN',
						'kk-KZ',
						'km-KH',
						'ko-KR',
						'lo-LA',
						'lv-LV',
						'lt-LT',
						'mk-MK',
						'ms-MY',
						'ml-IN',
						'mt-MT',
						'mr-IN',
						'mn-MN',
						'ne-NP',
						'no-NO',
						'fa-IR',
						'pl-PL',
						'pt-PT',
						'pt-BR',
						'pa-Guru-IN',
						'ro-RO',
						'ru-RU',
						'sr-RS',
						'si-LK',
						'sk-SK',
						'sl-SI',
						'es-BO',
						'es-AR',
						'es-CL',
						'es-CO',
						'es-CR',
						'es-CU',
						'es-DO',
						'es-EC',
						'es-ES',
						'es-GQ',
						'es-GT',
						'es-HN',
						'es-MX',
						'es-NI',
						'es-PA',
						'es-PE',
						'es-PR',
						'es-PY',
						'es-SV',
						'es-US',
						'es-UY',
						'es-VE',
						'su-ID',
						'sw-TZ',
						'sw-KE',
						'sv-SE',
						'ta-IN',
						'ta-LK',
						'ta-MY',
						'ta-SG',
						'te-IN',
						'th-TH',
						'tr-TR',
						'uk-UA',
						'ur-IN',
						'ur-PK',
						'uz-UZ',
						'vi-VN',
						'zu-ZA',
					]),
					sendInterimResults: z.boolean().optional(),
					customDictionary: z.array(z.string().min(1)).optional(),
					advancedFormatting: z.boolean().optional(),
					provider: z
						.enum(['GOOGLE', 'AZURE', 'DEEPGRAM', 'SONIOX'])
						.optional(),
				})
				.optional(),
		}),
	}),
	'voice.stopTranscriptionOnCall': z.strictObject({
		callId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'voice.startRecordingOnCall': z.strictObject({
		callId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			recording: z
				.strictObject({
					recordingType: z.enum(['AUDIO', 'AUDIO_AND_VIDEO']),
					maxSilence: z.number().int().optional(),
					beep: z.boolean().optional(),
					maxDuration: z.number().int().optional(),
					customData: z.record(z.string(), z.json()).optional(),
					filePrefix: z.string().min(1).optional(),
					videoRecordingQuality: z.enum(['HIGH', 'STANDARD']).optional(),
				})
				.optional(),
		}),
	}),
	'voice.stopRecordingOnCall': z.strictObject({
		callId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'voice.sendMessageOnCall': z.strictObject({
		callId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({ message: z.string().min(1) }),
	}),
	'voice.playFileOnConference': z.strictObject({
		conferenceId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({
			loopCount: z.number().int().optional(),
			content: z.looseObject({
				type: z.enum(['FILE', 'URL', 'RECORDING', 'TEXT', 'TTY']).optional(),
			}),
		}),
	}),
	'voice.stopPlayingFileOnConference': z.strictObject({
		conferenceId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'voice.sayTextOnConference': z.strictObject({
		conferenceId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({
			text: z.string().min(1),
			language: z.enum([
				'af-za',
				'ar',
				'ar-ma',
				'ar_xa',
				'az-az',
				'be-by',
				'bg',
				'bn',
				'bn-in',
				'bs-ba',
				'ca',
				'cmn-cn',
				'cs',
				'da',
				'de',
				'de-at',
				'de-ch',
				'el',
				'en',
				'en-au',
				'en-ca',
				'en-gb',
				'en-gb-wls',
				'en-ie',
				'en-in',
				'en-ph',
				'es',
				'es-419',
				'es-ar',
				'es-co',
				'es-ec',
				'es-gl',
				'es-mx',
				'es-us',
				'es-ve',
				'et-ee',
				'eu-es',
				'fa-ir',
				'fi',
				'fil-ph',
				'fr',
				'fr-ca',
				'fr-ch',
				'gu',
				'he',
				'hi',
				'hr',
				'hu',
				'id',
				'is',
				'it',
				'ja',
				'kk-kz',
				'kn',
				'ko',
				'lt',
				'lv',
				'mk-mk',
				'ml',
				'mr-in',
				'ms',
				'nb-no',
				'nl',
				'nl-be',
				'no',
				'pa-in',
				'pl',
				'pt-br',
				'pt-pt',
				'ro',
				'ru',
				'sk',
				'sl',
				'sq-al',
				'sr-rs',
				'sv',
				'sw-ke',
				'sw-tz',
				'ta',
				'te',
				'th',
				'tl-ph',
				'tr',
				'uk',
				'ur-in',
				'ur-pk',
				'uz-uz',
				'vi',
				'wls',
				'yue-hk',
				'zh-cn',
				'zh-tw',
			]),
			speechRate: z.number().optional(),
			loopCount: z.number().int().optional(),
			preferences: z
				.strictObject({
					voiceGender: z.enum(['FEMALE', 'MALE']).optional(),
					voiceName: z
						.enum([
							'Aadita',
							'Aarav bn-IN SX (generative)',
							'Aarav gu-IN SX (generative)',
							'Aarav hi-IN SX (generative)',
							'Aarav ur-IN SX (generative)',
							'Aarohi (neural)',
							'Aarushi (beta)',
							'Aarya',
							'Abbi (neural)',
							'Abigail',
							'Abrielle (beta)',
							'Abril (neural)',
							'Achara (neural)',
							'Achernar ar-XA (generative)',
							'Achernar bg (generative)',
							'Achernar bn-IN (generative)',
							'Achernar cmn-CN (generative)',
							'Achernar cs (generative)',
							'Achernar da-DK (generative)',
							'Achernar el-GR (generative)',
							'Achernar en-IN (generative)',
							'Achernar en-US (generative)',
							'Achernar es-US (generative)',
							'Achernar et-EE (generative)',
							'Achernar fi-FI (generative)',
							'Achernar fr-CA (generative)',
							'Achernar gu-IN (generative)',
							'Achernar he-IL (generative)',
							'Achernar hi-IN (generative)',
							'Achernar hr-HR (generative)',
							'Achernar hu-HU (generative)',
							'Achernar id-ID (generative)',
							'Achernar kn-IN (generative)',
							'Achernar ko-KR (generative)',
							'Achernar lt-LT (generative)',
							'Achernar lv-LV (generative)',
							'Achernar ml-IN (generative)',
							'Achernar mr-IN (generative)',
							'Achernar nb-NO (generative)',
							'Achernar nl-BE (generative)',
							'Achernar pa-IN (generative)',
							'Achernar pl-PL (generative)',
							'Achernar pt-BR (generative)',
							'Achernar ro-RO (generative)',
							'Achernar ru-RU (generative)',
							'Achernar sk-SK (generative)',
							'Achernar sl-SI (generative)',
							'Achernar sr-RS (generative)',
							'Achernar sv-SE (generative)',
							'Achernar sw-KE (generative)',
							'Achernar ta-IN (generative)',
							'Achernar te-IN (generative)',
							'Achernar th-TH (generative)',
							'Achernar tr-TR (generative)',
							'Achernar uk-UA (generative)',
							'Achernar ur-IN (generative)',
							'Achernar vi-VN (generative)',
							'Achernar yue-HK (generative)',
							'Achird ar-XA (generative)',
							'Achird bg (generative)',
							'Achird bn-IN (generative)',
							'Achird cmn-CN (generative)',
							'Achird cs (generative)',
							'Achird da-DK (generative)',
							'Achird el-GR (generative)',
							'Achird en-IN (generative)',
							'Achird en-US (generative)',
							'Achird es-US (generative)',
							'Achird et-EE (generative)',
							'Achird fi-FI (generative)',
							'Achird fr-CA (generative)',
							'Achird gu-IN (generative)',
							'Achird he-IL (generative)',
							'Achird hi-IN (generative)',
							'Achird hr-HR (generative)',
							'Achird hu-HU (generative)',
							'Achird id-ID (generative)',
							'Achird kn-IN (generative)',
							'Achird ko-KR (generative)',
							'Achird lt-LT (generative)',
							'Achird lv-LV (generative)',
							'Achird ml-IN (generative)',
							'Achird mr-IN (generative)',
							'Achird nb-NO (generative)',
							'Achird nl-BE (generative)',
							'Achird pa-IN (generative)',
							'Achird pl-PL (generative)',
							'Achird pt-BR (generative)',
							'Achird ro-RO (generative)',
							'Achird ru-RU (generative)',
							'Achird sk-SK (generative)',
							'Achird sl-SI (generative)',
							'Achird sr-RS (generative)',
							'Achird sv-SE (generative)',
							'Achird sw-KE (generative)',
							'Achird ta-IN (generative)',
							'Achird te-IN (generative)',
							'Achird th-TH (generative)',
							'Achird tr-TR (generative)',
							'Achird uk-UA (generative)',
							'Achird ur-IN (generative)',
							'Achird vi-VN (generative)',
							'Achird yue-HK (generative)',
							'Aditi',
							'Afsana (generative)',
							'Agathe (generative)',
							'Agnese (generative)',
							'Agnieszka (neural)',
							'Agota',
							'Agustina (generative)',
							'Ahmet (neural)',
							'Aigul (neural)',
							'Aina (generative)',
							'Aisha (beta)',
							'Ajay (generative)',
							'Akash (beta)',
							'Akemi (beta)',
							'Alain (neural)',
							'Alba (neural)',
							'Aled (neural)',
							'Alexis (generative)',
							'Alfie (neural)',
							'Alfredo (generative)',
							'Alina (neural)',
							'Alnilam ar-XA (generative)',
							'Alnilam bg (generative)',
							'Alnilam bn-IN (generative)',
							'Alnilam cmn-CN (generative)',
							'Alnilam cs (generative)',
							'Alnilam da-DK (generative)',
							'Alnilam el-GR (generative)',
							'Alnilam en-IN (generative)',
							'Alnilam en-US (generative)',
							'Alnilam es-US (generative)',
							'Alnilam et-EE (generative)',
							'Alnilam fi-FI (generative)',
							'Alnilam fr-CA (generative)',
							'Alnilam gu-IN (generative)',
							'Alnilam he-IL (generative)',
							'Alnilam hi-IN (generative)',
							'Alnilam hr-HR (generative)',
							'Alnilam hu-HU (generative)',
							'Alnilam id-ID (generative)',
							'Alnilam kn-IN (generative)',
							'Alnilam ko-KR (generative)',
							'Alnilam lt-LT (generative)',
							'Alnilam lv-LV (generative)',
							'Alnilam ml-IN (generative)',
							'Alnilam mr-IN (generative)',
							'Alnilam nb-NO (generative)',
							'Alnilam nl-BE (generative)',
							'Alnilam pa-IN (generative)',
							'Alnilam pl-PL (generative)',
							'Alnilam pt-BR (generative)',
							'Alnilam ro-RO (generative)',
							'Alnilam ru-RU (generative)',
							'Alnilam sk-SK (generative)',
							'Alnilam sl-SI (generative)',
							'Alnilam sr-RS (generative)',
							'Alnilam sv-SE (generative)',
							'Alnilam sw-KE (generative)',
							'Alnilam ta-IN (generative)',
							'Alnilam te-IN (generative)',
							'Alnilam th-TH (generative)',
							'Alnilam tr-TR (generative)',
							'Alnilam uk-UA (generative)',
							'Alnilam ur-IN (generative)',
							'Alnilam vi-VN (generative)',
							'Alnilam yue-HK (generative)',
							'Alonso (neural)',
							'Alonso es-419 SX (generative)',
							'Alvaro (generative)',
							'Alvaro (neural)',
							'Ama (generative)',
							'Amal (beta)',
							'Amala (neural)',
							'Amalthea (generative)',
							'Amber (neural)',
							'Ambreen (generative)',
							'Ameera',
							'Amy',
							'Andrei be-BY SX (generative)',
							'Andrei bg-BG SX (generative)',
							'Andrei bs-ba SX (generative)',
							'Andrei cs-CZ SX (generative)',
							'Andrei et-EE SX (generative)',
							'Andrei fi-FI SX (generative)',
							'Andrei hr-HR SX (generative)',
							'Andrei hu-HU SX (generative)',
							'Andrei kk-KZ SX (generative)',
							'Andrei lt-LT SX (generative)',
							'Andrei lv-LV SX (generative)',
							'Andrei mk-MK SX (generative)',
							'Andrei pl-PL SX (generative)',
							'Andrei ru-RU SX (generative)',
							'Andrei sk-SK SX (generative)',
							'Andrei sl-SI SX (generative)',
							'Andrei sq-AL SX (generative)',
							'Andrei sr-RS SX (generative)',
							'Andrei uk-UA SX (generative)',
							'Andrew (neural)',
							'Andromeda (generative)',
							'Aneta',
							'Angela (generative)',
							'Angelo (neural)',
							'Anjali (generative)',
							'Annette (neural)',
							'Annika da-DK SX (generative)',
							'Annika de-DE SX (generative)',
							'Annika et-EE SX (generative)',
							'Annika fi-FI SX (generative)',
							'Annika nl-NL SX (generative)',
							'Annika no SX (generative)',
							'Annika sv-SE SX (generative)',
							'Anouk (generative)',
							'Antoine (neural)',
							'Antoine fr-CA SX (generative)',
							'Antonia (generative)',
							'Antonin (neural)',
							'Antonio (neural)',
							'Aoede ar-XA (generative)',
							'Aoede bg (generative)',
							'Aoede bn-IN (generative)',
							'Aoede cmn-CN (generative)',
							'Aoede cs (generative)',
							'Aoede da-DK (generative)',
							'Aoede el-GR (generative)',
							'Aoede en-IN (generative)',
							'Aoede en-US (generative)',
							'Aoede es-US (generative)',
							'Aoede et-EE (generative)',
							'Aoede fi-FI (generative)',
							'Aoede fr-CA (generative)',
							'Aoede gu-IN (generative)',
							'Aoede he-IL (generative)',
							'Aoede hi-IN (generative)',
							'Aoede hr-HR (generative)',
							'Aoede hu-HU (generative)',
							'Aoede id-ID (generative)',
							'Aoede kn-IN (generative)',
							'Aoede ko-KR (generative)',
							'Aoede lt-LT (generative)',
							'Aoede lv-LV (generative)',
							'Aoede ml-IN (generative)',
							'Aoede mr-IN (generative)',
							'Aoede nb-NO (generative)',
							'Aoede nl-BE (generative)',
							'Aoede pa-IN (generative)',
							'Aoede pl-PL (generative)',
							'Aoede pt-BR (generative)',
							'Aoede ro-RO (generative)',
							'Aoede ru-RU (generative)',
							'Aoede sk-SK (generative)',
							'Aoede sl-SI (generative)',
							'Aoede sr-RS (generative)',
							'Aoede sv-SE (generative)',
							'Aoede sw-KE (generative)',
							'Aoede ta-IN (generative)',
							'Aoede te-IN (generative)',
							'Aoede th-TH (generative)',
							'Aoede tr-TR (generative)',
							'Aoede uk-UA (generative)',
							'Aoede ur-IN (generative)',
							'Aoede vi-VN (generative)',
							'Aoede yue-HK (generative)',
							'Aoi (neural)',
							'Aoi ja-JP SX (generative)',
							'Apollo (generative)',
							'Aquila (generative)',
							'Arabella en-GB SX (generative)',
							'Arabella wls SX (generative)',
							'Arcas (generative)',
							'Ardi (neural)',
							'Aria (neural)',
							'Ariane (neural)',
							'Aries (generative)',
							'Arif (beta)',
							'Arjun',
							'Arjun (generative)',
							'Arjun en-IN SX (generative)',
							'Arnau (neural)',
							'Arnaud (generative)',
							'Artur (generative)',
							'Asad (neural)',
							'Ashley (neural)',
							'Asteria (generative)',
							'Astrid',
							'Athena (generative)',
							'Athina (neural)',
							'Atlas (generative)',
							'Aurelia (generative)',
							'Aurora (generative)',
							'Ava (neural)',
							'Avri (neural)',
							'Axel (generative)',
							'Ayumi (generative)',
							'Bartosz (generative)',
							'Bashkar (neural)',
							'Bayu id-ID SX (generative)',
							'Bayu ms-MY SX (generative)',
							'Bayu tl-PH SX (generative)',
							'Beatrix (generative)',
							'Beatriz (neural)',
							'Bella (neural)',
							'Bence (generative)',
							'Benedita (generative)',
							'Benigno (neural)',
							'Benjamin (generative)',
							'Benoit (generative)',
							'Bernd (neural)',
							'Bhavana kn-IN SX (generative)',
							'Bhavna (generative)',
							'Bianca',
							'Bianca (generative)',
							'Bianca pt-BR SX (generative)',
							'Blessica (neural)',
							'Bo (generative)',
							'Bohdan be-BY SX (generative)',
							'Bohdan bg-BG SX (generative)',
							'Bohdan bs-ba SX (generative)',
							'Bohdan cs-CZ SX (generative)',
							'Bohdan et-EE SX (generative)',
							'Bohdan fi-FI SX (generative)',
							'Bohdan hr-HR SX (generative)',
							'Bohdan hu-HU SX (generative)',
							'Bohdan kk-KZ SX (generative)',
							'Bohdan lt-LT SX (generative)',
							'Bohdan lv-LV SX (generative)',
							'Bohdan mk-MK SX (generative)',
							'Bohdan pl-PL SX (generative)',
							'Bohdan ru-RU SX (generative)',
							'Bohdan sk-SK SX (generative)',
							'Bohdan sl-SI SX (generative)',
							'Bohdan sq-AL SX (generative)',
							'Bohdan sr-RS SX (generative)',
							'Bohdan uk-UA SX (generative)',
							'BongJin (neural)',
							'Borislav (neural)',
							'Bram (generative)',
							'Brandon (neural)',
							'Bree (generative)',
							'Brenda (neural)',
							'Brian',
							'Brian (neural)',
							'Brigitte (generative)',
							'Brigitte (neural)',
							'Brittany (generative)',
							'Brooke (generative)',
							'Brooke en-US SX (generative)',
							'Bruce (generative)',
							'Bruna pt-BR SX (generative)',
							'Bruno (generative)',
							'Calimero (neural)',
							'Callirrhoe ar-XA (generative)',
							'Callirrhoe bg (generative)',
							'Callirrhoe bn-IN (generative)',
							'Callirrhoe cmn-CN (generative)',
							'Callirrhoe cs (generative)',
							'Callirrhoe da-DK (generative)',
							'Callirrhoe el-GR (generative)',
							'Callirrhoe en-IN (generative)',
							'Callirrhoe en-US (generative)',
							'Callirrhoe es-US (generative)',
							'Callirrhoe et-EE (generative)',
							'Callirrhoe fi-FI (generative)',
							'Callirrhoe fr-CA (generative)',
							'Callirrhoe gu-IN (generative)',
							'Callirrhoe he-IL (generative)',
							'Callirrhoe hi-IN (generative)',
							'Callirrhoe hr-HR (generative)',
							'Callirrhoe hu-HU (generative)',
							'Callirrhoe id-ID (generative)',
							'Callirrhoe kn-IN (generative)',
							'Callirrhoe ko-KR (generative)',
							'Callirrhoe lt-LT (generative)',
							'Callirrhoe lv-LV (generative)',
							'Callirrhoe ml-IN (generative)',
							'Callirrhoe mr-IN (generative)',
							'Callirrhoe nb-NO (generative)',
							'Callirrhoe nl-BE (generative)',
							'Callirrhoe pa-IN (generative)',
							'Callirrhoe pl-PL (generative)',
							'Callirrhoe pt-BR (generative)',
							'Callirrhoe ro-RO (generative)',
							'Callirrhoe ru-RU (generative)',
							'Callirrhoe sk-SK (generative)',
							'Callirrhoe sl-SI (generative)',
							'Callirrhoe sr-RS (generative)',
							'Callirrhoe sv-SE (generative)',
							'Callirrhoe sw-KE (generative)',
							'Callirrhoe ta-IN (generative)',
							'Callirrhoe te-IN (generative)',
							'Callirrhoe th-TH (generative)',
							'Callirrhoe tr-TR (generative)',
							'Callirrhoe uk-UA (generative)',
							'Callirrhoe ur-IN (generative)',
							'Callirrhoe vi-VN (generative)',
							'Callirrhoe yue-HK (generative)',
							'Callista (generative)',
							'Camila',
							'Camila es-419 SX (generative)',
							'Camille (generative)',
							'Candela (neural)',
							'Carina (generative)',
							'Carla',
							'Carlota (neural)',
							'Carly (neural)',
							'Carmen',
							'Carmen (generative)',
							'Carmen ca SX (generative)',
							'Carmen es-ES SX (generative)',
							'Carmen es-US SX (generative)',
							'Carmen eu-ES SX (generative)',
							'Carmen gl-ES SX (generative)',
							'Cataldo (neural)',
							'Catarina (generative)',
							'Cecilia (generative)',
							'Cecilio (neural)',
							'Celeste (generative)',
							'Celeste (neural)',
							'Celine',
							'Cesare (generative)',
							'Chantal',
							'Chao',
							'Charlotta (generative)',
							'Charon',
							'Chen (beta)',
							'Chiara (generative)',
							'Chiaying (generative)',
							'Chloe (generative)',
							'Christel (neural)',
							'Christian (generative)',
							'Christoph (neural)',
							'Christopher (neural)',
							'Cinzia (generative)',
							'Claire ar-XA SX (generative)',
							'Claire bg-BG SX (generative)',
							'Claire bn-IN SX (generative)',
							'Claire bs-ba SX (generative)',
							'Claire cs-CZ SX (generative)',
							'Claire da-DK SX (generative)',
							'Claire de-DE SX (generative)',
							'Claire el-GR SX (generative)',
							'Claire en-AU SX (generative)',
							'Claire en-GB SX (generative)',
							'Claire en-IN SX (generative)',
							'Claire en-US SX (generative)',
							'Claire es-ES SX (generative)',
							'Claire es-US SX (generative)',
							'Claire et-EE SX (generative)',
							'Claire fi-FI SX (generative)',
							'Claire fr-CA SX (generative)',
							'Claire fr-FR SX (generative)',
							'Claire gu-IN SX (generative)',
							'Claire he-IL SX (generative)',
							'Claire hi-IN SX (generative)',
							'Claire hr-HR SX (generative)',
							'Claire hu-HU SX (generative)',
							'Claire id-ID SX (generative)',
							'Claire it-IT SX (generative)',
							'Claire ja-JP SX (generative)',
							'Claire kn-IN SX (generative)',
							'Claire ko-KR SX (generative)',
							'Claire lt-LT SX (generative)',
							'Claire lv-LV SX (generative)',
							'Claire ml-IN SX (generative)',
							'Claire mr-IN SX (generative)',
							'Claire nl-BE SX (generative)',
							'Claire nl-NL SX (generative)',
							'Claire pa-IN SX (generative)',
							'Claire pl-PL SX (generative)',
							'Claire pt-BR SX (generative)',
							'Claire ro-RO SX (generative)',
							'Claire ru-RU SX (generative)',
							'Claire sk-SK SX (generative)',
							'Claire sl-SI SX (generative)',
							'Claire sr-RS SX (generative)',
							'Claire sv-SE SX (generative)',
							'Claire sw-KE SX (generative)',
							'Claire ta-IN SX (generative)',
							'Claire te-IN SX (generative)',
							'Claire th-TH SX (generative)',
							'Claire tr-TR SX (generative)',
							'Claire uk-UA SX (generative)',
							'Claire ur-IN SX (generative)',
							'Claire vi-VN SX (generative)',
							'Clara (neural)',
							'Claude (neural)',
							'Claudia (generative)',
							'Cliff (generative)',
							'Cole (generative)',
							'Colette (neural)',
							'Colin (generative)',
							'Conchita',
							'Connor (neural)',
							'Conor (generative)',
							'Conrad (neural)',
							'Cooper en-AU SX (generative)',
							'Cora (generative)',
							'Cora (neural)',
							'Coralie (neural)',
							'Cordelia (generative)',
							'Cornelia (generative)',
							'Cosmin (generative)',
							'Cristiano',
							'Curtis en-US SX (generative)',
							'Daichi (neural)',
							'Dalia (neural)',
							'Dalibor (generative)',
							'Daman (beta)',
							'Damian es-419 SX (generative)',
							'Daniel ar-XA SX (generative)',
							'Daniel bg-BG SX (generative)',
							'Daniel bn-IN SX (generative)',
							'Daniel bs-ba SX (generative)',
							'Daniel cs-CZ SX (generative)',
							'Daniel da-DK SX (generative)',
							'Daniel de-DE SX (generative)',
							'Daniel el-GR SX (generative)',
							'Daniel en-AU SX (generative)',
							'Daniel en-GB SX (generative)',
							'Daniel en-IN SX (generative)',
							'Daniel en-US SX (generative)',
							'Daniel es-ES SX (generative)',
							'Daniel es-US SX (generative)',
							'Daniel et-EE SX (generative)',
							'Daniel fi-FI SX (generative)',
							'Daniel fr-CA SX (generative)',
							'Daniel fr-FR SX (generative)',
							'Daniel gu-IN SX (generative)',
							'Daniel he-IL SX (generative)',
							'Daniel hi-IN SX (generative)',
							'Daniel hr-HR SX (generative)',
							'Daniel hu-HU SX (generative)',
							'Daniel id-ID SX (generative)',
							'Daniel it-IT SX (generative)',
							'Daniel ja-JP SX (generative)',
							'Daniel kn-IN SX (generative)',
							'Daniel ko-KR SX (generative)',
							'Daniel lt-LT SX (generative)',
							'Daniel lv-LV SX (generative)',
							'Daniel ml-IN SX (generative)',
							'Daniel mr-IN SX (generative)',
							'Daniel nl-BE SX (generative)',
							'Daniel nl-NL SX (generative)',
							'Daniel pa-IN SX (generative)',
							'Daniel pl-PL SX (generative)',
							'Daniel pt-BR SX (generative)',
							'Daniel ro-RO SX (generative)',
							'Daniel ru-RU SX (generative)',
							'Daniel sk-SK SX (generative)',
							'Daniel sl-SI SX (generative)',
							'Daniel sr-RS SX (generative)',
							'Daniel sv-SE SX (generative)',
							'Daniel sw-KE SX (generative)',
							'Daniel ta-IN SX (generative)',
							'Daniel te-IN SX (generative)',
							'Daniel th-TH SX (generative)',
							'Daniel tr-TR SX (generative)',
							'Daniel uk-UA SX (generative)',
							'Daniel ur-IN SX (generative)',
							'Daniel vi-VN SX (generative)',
							'Danijela (generative)',
							'Daphne (generative)',
							'Darina',
							'Dario (neural)',
							'Dariya (neural)',
							'Darren (neural)',
							'Daudi (neural)',
							'Daulet (neural)',
							'David',
							'Davide el-GR SX (generative)',
							'Davide it-IT SX (generative)',
							'Davide ro-RO SX (generative)',
							'Davis (neural)',
							'Delia (generative)',
							'Demetra (generative)',
							'Denise (neural)',
							'Denys (generative)',
							'Desislava (generative)',
							'Despina',
							'Dev bn-IN SX (generative)',
							'Dev gu-IN SX (generative)',
							'Dev hi-IN SX (generative)',
							'Dev ur-IN SX (generative)',
							'Dewi (generative)',
							'Dhwani (neural)',
							'Diana (generative)',
							'Diego (neural)',
							'Dilek (generative)',
							'Dinesh (beta)',
							'Diogo pt-pt SX (generative)',
							'Dionisio (generative)',
							'Dirk (generative)',
							'Divya (beta)',
							'Divya (generative)',
							'Divya ml-IN SX (generative)',
							'Divya ta-IN SX (generative)',
							'Divya te-IN SX (generative)',
							'Dmitry (neural)',
							'Domagoj (generative)',
							'Dominic en-US SX (generative)',
							'Dominika (generative)',
							'Donato (neural)',
							'Donovan (generative)',
							'Dora',
							'Draco (generative)',
							'Drew (generative)',
							'Duarte (neural)',
							'Duncan (neural)',
							'Duvan (generative)',
							'Ebisu (generative)',
							'Ecem (generative)',
							'Edgars (generative)',
							'Eduardo (generative)',
							'Elara (generative)',
							'Electra (generative)',
							'Elena (neural)',
							'Elias (neural)',
							'Elio (generative)',
							'Elise (generative)',
							'Elizabeth (neural)',
							'Elke (neural)',
							'Elliot (neural)',
							'Elsa (neural)',
							'Elsie (neural)',
							'Elvira (neural)',
							'Elza (neural)',
							'Emel (neural)',
							'Emil (neural)',
							'Emilio es-mx SX (generative)',
							'Emily (neural)',
							'Emma',
							'Emma (neural)',
							'Emma en-GB SX (generative)',
							'Emma wls SX (generative)',
							'Emre (generative)',
							'Enric (neural)',
							'Enrique',
							'Eric (neural)',
							'Erlend (generative)',
							'Ernesto (generative)',
							'Espen (generative)',
							'Estrella (generative)',
							'Estrella (neural)',
							'Eszter (generative)',
							'Ethan (neural)',
							'Eunji (generative)',
							'Evelin (beta)',
							'Ewa',
							'Ewa (generative)',
							'Fabian (generative)',
							'Fabio (neural)',
							'Fabiola (neural)',
							'Fabrice (neural)',
							'Facundo es-ar SX (generative)',
							'Faisal ar-XA SX (generative)',
							'Faisal az-AZ SX (generative)',
							'Faisal fa-IR SX (generative)',
							'Faisal he-IL SX (generative)',
							'Faisal tr-TR SX (generative)',
							'Fajar (generative)',
							'Fang',
							'Farooq (beta)',
							'Federico (generative)',
							'Fenna (neural)',
							'Fenrir ar-XA (generative)',
							'Fenrir bg (generative)',
							'Fenrir bn-IN (generative)',
							'Fenrir cmn-CN (generative)',
							'Fenrir cs (generative)',
							'Fenrir da-DK (generative)',
							'Fenrir el-GR (generative)',
							'Fenrir en-IN (generative)',
							'Fenrir en-US (generative)',
							'Fenrir es-US (generative)',
							'Fenrir et-EE (generative)',
							'Fenrir fi-FI (generative)',
							'Fenrir fr-CA (generative)',
							'Fenrir gu-IN (generative)',
							'Fenrir he-IL (generative)',
							'Fenrir hi-IN (generative)',
							'Fenrir hr-HR (generative)',
							'Fenrir hu-HU (generative)',
							'Fenrir id-ID (generative)',
							'Fenrir kn-IN (generative)',
							'Fenrir ko-KR (generative)',
							'Fenrir lt-LT (generative)',
							'Fenrir lv-LV (generative)',
							'Fenrir ml-IN (generative)',
							'Fenrir mr-IN (generative)',
							'Fenrir nb-NO (generative)',
							'Fenrir nl-BE (generative)',
							'Fenrir pa-IN (generative)',
							'Fenrir pl-PL (generative)',
							'Fenrir pt-BR (generative)',
							'Fenrir ro-RO (generative)',
							'Fenrir ru-RU (generative)',
							'Fenrir sk-SK (generative)',
							'Fenrir sl-SI (generative)',
							'Fenrir sr-RS (generative)',
							'Fenrir sv-SE (generative)',
							'Fenrir sw-KE (generative)',
							'Fenrir ta-IN (generative)',
							'Fenrir te-IN (generative)',
							'Fenrir th-TH (generative)',
							'Fenrir tr-TR (generative)',
							'Fenrir uk-UA (generative)',
							'Fenrir ur-IN (generative)',
							'Fenrir vi-VN (generative)',
							'Fenrir yue-HK (generative)',
							'Fernanda (generative)',
							'Fernanda (neural)',
							'Fiamma (neural)',
							'Filiz',
							'Finn (neural)',
							'Fiorella (generative)',
							'Fitri (generative)',
							'Flavio (generative)',
							'Fleur (generative)',
							'Florian (generative)',
							'Francisca (neural)',
							'Freya (neural)',
							'Freya en-GB SX (generative)',
							'Freya wls SX (generative)',
							'Frida (generative)',
							'Fuaad',
							'Fujin (generative)',
							'Gabriela (beta)',
							'Gabrijela (neural)',
							'Gadis (neural)',
							'Gagan (neural)',
							'Ganesh (beta)',
							'Gemma (generative)',
							'Genevieve fr-CA SX (generative)',
							'Geraint',
							'Gerardo (neural)',
							'Gergana (generative)',
							'Gianna (beta)',
							'Gianni (neural)',
							'Gilang id-ID SX (generative)',
							'Gilang ms-MY SX (generative)',
							'Gilang tl-PH SX (generative)',
							'Giorgio',
							'Giorgio (generative)',
							'Giovanna (neural)',
							'Giulia el-GR SX (generative)',
							'Giulia it-IT SX (generative)',
							'Giulia ro-RO SX (generative)',
							'Giuseppe (neural)',
							'Gizem (generative)',
							'Gloria (generative)',
							'Goda (generative)',
							'Gokul (generative)',
							'GookMin (neural)',
							'Grace en-US SX (generative)',
							'Gregor (generative)',
							'Gudrun (neural)',
							'Gunnar (neural)',
							'Gurpreet pa-IN SX (generative)',
							'Gustavo (generative)',
							'Guy (neural)',
							'Gwyneth',
							'Haley (generative)',
							'Hamed (neural)',
							'Hannah (generative)',
							'Hans',
							'Haoran (generative)',
							'Haoran cmn-cn SX (generative)',
							'Haoran zh-cn SX (generative)',
							'Harmonia (generative)',
							'Harri (neural)',
							'Hayato (generative)',
							'Hazel en-US SX (generative)',
							'Haziq (generative)',
							'Heather (generative)',
							'Hector (generative)',
							'Helena (generative)',
							'Henri (neural)',
							'Henriques (beta)',
							'Hera (generative)',
							'Hermes (generative)',
							'Hestia (generative)',
							'Hetal (generative)',
							'Hila (neural)',
							'Hillevi (neural)',
							'Himchan (beta)',
							'Hind ar-XA SX (generative)',
							'Hind ar-ma SX (generative)',
							'Hind az-AZ SX (generative)',
							'Hind fa-IR SX (generative)',
							'Hind he-IL SX (generative)',
							'Hind tr-TR SX (generative)',
							'HiuGaai (neural)',
							'HiuMaan (neural)',
							'Hoa (generative)',
							'HoaiMy (neural)',
							'Hollie (neural)',
							'HsiaoChen (neural)',
							'HsiaoYu (neural)',
							'Huang (beta)',
							'Hugo (generative)',
							'Humberto (neural)',
							'Huong th-TH SX (generative)',
							'Huong tl-PH SX (generative)',
							'Huong vi-VN SX (generative)',
							'Hussein (beta)',
							'Hyperion (generative)',
							'Hyunsu (neural)',
							'Hyunwoo (generative)',
							'Ida (generative)',
							'Idan',
							'Imelda (neural)',
							'Imogen en-GB SX (generative)',
							'Imogen wls SX (generative)',
							'InJoon (neural)',
							'Indah (beta)',
							'Ines',
							'Ingrid (neural)',
							'Ioana (generative)',
							'Irene (generative)',
							'Irene (neural)',
							'Iris (generative)',
							'Iris en-US SX (generative)',
							'Irma (neural)',
							'Isabella (neural)',
							'Iselin (neural)',
							'Ishrat (generative)',
							'Isla en-GB SX (generative)',
							'Isla wls SX (generative)',
							'Ivy',
							'Izanami (generative)',
							'Izzah (generative)',
							'Jacek',
							'Jacinda (beta)',
							'Jack (generative)',
							'Jack ar-XA SX (generative)',
							'Jack bg-BG SX (generative)',
							'Jack bn-IN SX (generative)',
							'Jack bs-ba SX (generative)',
							'Jack cs-CZ SX (generative)',
							'Jack da-DK SX (generative)',
							'Jack de-DE SX (generative)',
							'Jack el-GR SX (generative)',
							'Jack en-AU SX (generative)',
							'Jack en-GB SX (generative)',
							'Jack en-IN SX (generative)',
							'Jack en-US SX (generative)',
							'Jack es-ES SX (generative)',
							'Jack es-US SX (generative)',
							'Jack et-EE SX (generative)',
							'Jack fi-FI SX (generative)',
							'Jack fr-CA SX (generative)',
							'Jack fr-FR SX (generative)',
							'Jack gu-IN SX (generative)',
							'Jack he-IL SX (generative)',
							'Jack hi-IN SX (generative)',
							'Jack hr-HR SX (generative)',
							'Jack hu-HU SX (generative)',
							'Jack id-ID SX (generative)',
							'Jack it-IT SX (generative)',
							'Jack ja-JP SX (generative)',
							'Jack kn-IN SX (generative)',
							'Jack ko-KR SX (generative)',
							'Jack lt-LT SX (generative)',
							'Jack lv-LV SX (generative)',
							'Jack ml-IN SX (generative)',
							'Jack mr-IN SX (generative)',
							'Jack nl-BE SX (generative)',
							'Jack nl-NL SX (generative)',
							'Jack pa-IN SX (generative)',
							'Jack pl-PL SX (generative)',
							'Jack pt-BR SX (generative)',
							'Jack ro-RO SX (generative)',
							'Jack ru-RU SX (generative)',
							'Jack sk-SK SX (generative)',
							'Jack sl-SI SX (generative)',
							'Jack sr-RS SX (generative)',
							'Jack sv-SE SX (generative)',
							'Jack sw-KE SX (generative)',
							'Jack ta-IN SX (generative)',
							'Jack te-IN SX (generative)',
							'Jack th-TH SX (generative)',
							'Jack tr-TR SX (generative)',
							'Jack uk-UA SX (generative)',
							'Jack ur-IN SX (generative)',
							'Jack vi-VN SX (generative)',
							'Jacob (neural)',
							'Jacqueline (neural)',
							'Jaime (generative)',
							'Jakub (generative)',
							'Jamal (neural)',
							'Jan',
							'Jan (neural)',
							'Jane (neural)',
							'Janine (generative)',
							'Janus (generative)',
							'Jasna (generative)',
							'Jason (neural)',
							'Javier (generative)',
							'Javier ca SX (generative)',
							'Javier es-ES SX (generative)',
							'Javier es-US SX (generative)',
							'Javier eu-ES SX (generative)',
							'Javier gl-ES SX (generative)',
							'Jean (neural)',
							'Jennifer',
							'Jenny (neural)',
							'Jeppe (neural)',
							'Jeraldo (beta)',
							'Jerome (generative)',
							'Jerome (neural)',
							'JiMin (neural)',
							'Jian (generative)',
							'Jie (generative)',
							'Jignesh (generative)',
							'Jihoon ko-KR SX (generative)',
							'Jina (beta)',
							'Jiwoo ko-KR SX (generative)',
							'Joana (neural)',
							'Joanna',
							'Joanne (neural)',
							'Joey',
							'Jomar (generative)',
							'Jonas (neural)',
							'Jonas da-DK SX (generative)',
							'Jonas de-DE SX (generative)',
							'Jonas et-EE SX (generative)',
							'Jonas fi-FI SX (generative)',
							'Jonas nl-NL SX (generative)',
							'Jonas no SX (generative)',
							'Jonas sv-SE SX (generative)',
							'Jordi (generative)',
							'Jorge (neural)',
							'Josephine (neural)',
							'Josipa (generative)',
							'Judit (generative)',
							'Julien (generative)',
							'Julien fr-FR SX (generative)',
							'Julio (neural)',
							'Julius (generative)',
							'Juno (generative)',
							'Jupiter (generative)',
							'Juraj (generative)',
							'Justin',
							'Justyna (generative)',
							'Jyoti (generative)',
							'Kacper (generative)',
							'Kai (generative)',
							'Kalina (neural)',
							'Kara (generative)',
							'Karim ar-EG SX (generative)',
							'Karl',
							'Karthik ml-IN SX (generative)',
							'Karthik ta-IN SX (generative)',
							'Karthik te-IN SX (generative)',
							'Kasper (neural)',
							'Katja (generative)',
							'Katja (neural)',
							'Kavya (generative)',
							'Kavya bn-IN SX (generative)',
							'Kavya en-IN SX (generative)',
							'Kavya gu-IN SX (generative)',
							'Kavya hi-IN SX (generative)',
							'Kavya ur-IN SX (generative)',
							'Keita (neural)',
							'Kelsey (generative)',
							'Ken (neural)',
							'Kendra',
							'Kenji ar-XA SX (generative)',
							'Kenji bg-BG SX (generative)',
							'Kenji bn-IN SX (generative)',
							'Kenji bs-ba SX (generative)',
							'Kenji cs-CZ SX (generative)',
							'Kenji da-DK SX (generative)',
							'Kenji de-DE SX (generative)',
							'Kenji el-GR SX (generative)',
							'Kenji en-AU SX (generative)',
							'Kenji en-GB SX (generative)',
							'Kenji en-IN SX (generative)',
							'Kenji en-US SX (generative)',
							'Kenji es-ES SX (generative)',
							'Kenji es-US SX (generative)',
							'Kenji et-EE SX (generative)',
							'Kenji fi-FI SX (generative)',
							'Kenji fr-CA SX (generative)',
							'Kenji fr-FR SX (generative)',
							'Kenji gu-IN SX (generative)',
							'Kenji he-IL SX (generative)',
							'Kenji hi-IN SX (generative)',
							'Kenji hr-HR SX (generative)',
							'Kenji hu-HU SX (generative)',
							'Kenji id-ID SX (generative)',
							'Kenji it-IT SX (generative)',
							'Kenji ja-JP SX (generative)',
							'Kenji kn-IN SX (generative)',
							'Kenji ko-KR SX (generative)',
							'Kenji lt-LT SX (generative)',
							'Kenji lv-LV SX (generative)',
							'Kenji ml-IN SX (generative)',
							'Kenji mr-IN SX (generative)',
							'Kenji nl-BE SX (generative)',
							'Kenji nl-NL SX (generative)',
							'Kenji pa-IN SX (generative)',
							'Kenji pl-PL SX (generative)',
							'Kenji pt-BR SX (generative)',
							'Kenji ro-RO SX (generative)',
							'Kenji ru-RU SX (generative)',
							'Kenji sk-SK SX (generative)',
							'Kenji sl-SI SX (generative)',
							'Kenji sr-RS SX (generative)',
							'Kenji sv-SE SX (generative)',
							'Kenji sw-KE SX (generative)',
							'Kenji ta-IN SX (generative)',
							'Kenji te-IN SX (generative)',
							'Kenji th-TH SX (generative)',
							'Kenji tr-TR SX (generative)',
							'Kenji uk-UA SX (generative)',
							'Kenji ur-IN SX (generative)',
							'Kenji vi-VN SX (generative)',
							'Killian (neural)',
							'Kim (neural)',
							'Kimberly',
							'Kinga (generative)',
							'Kirsi (generative)',
							'Kirti (beta)',
							'Kit (generative)',
							'Klarissa (neural)',
							'Klaus (neural)',
							'Konrad (generative)',
							'Kore ar-XA (generative)',
							'Kore bg (generative)',
							'Kore bn-IN (generative)',
							'Kore cmn-CN (generative)',
							'Kore cs (generative)',
							'Kore da-DK (generative)',
							'Kore el-GR (generative)',
							'Kore en-IN (generative)',
							'Kore en-US (generative)',
							'Kore es-US (generative)',
							'Kore et-EE (generative)',
							'Kore fi-FI (generative)',
							'Kore fr-CA (generative)',
							'Kore gu-IN (generative)',
							'Kore he-IL (generative)',
							'Kore hi-IN (generative)',
							'Kore hr-HR (generative)',
							'Kore hu-HU (generative)',
							'Kore id-ID (generative)',
							'Kore kn-IN (generative)',
							'Kore ko-KR (generative)',
							'Kore lt-LT (generative)',
							'Kore lv-LV (generative)',
							'Kore ml-IN (generative)',
							'Kore mr-IN (generative)',
							'Kore nb-NO (generative)',
							'Kore nl-BE (generative)',
							'Kore pa-IN (generative)',
							'Kore pl-PL (generative)',
							'Kore pt-BR (generative)',
							'Kore ro-RO (generative)',
							'Kore ru-RU (generative)',
							'Kore sk-SK (generative)',
							'Kore sl-SI (generative)',
							'Kore sr-RS (generative)',
							'Kore sv-SE (generative)',
							'Kore sw-KE (generative)',
							'Kore ta-IN (generative)',
							'Kore te-IN (generative)',
							'Kore th-TH (generative)',
							'Kore tr-TR (generative)',
							'Kore uk-UA (generative)',
							'Kore ur-IN (generative)',
							'Kore vi-VN (generative)',
							'Kore yue-HK (generative)',
							'Kostas (generative)',
							'Kuanyu (generative)',
							'Laia (neural)',
							'Lana bs-ba SX (generative)',
							'Lara (generative)',
							'Larissa (neural)',
							'Larissa pt-BR SX (generative)',
							'Lars (generative)',
							'Layla ar-XA SX (generative)',
							'Layla az-AZ SX (generative)',
							'Layla fa-IR SX (generative)',
							'Layla he-IL SX (generative)',
							'Layla tr-TR SX (generative)',
							'Lea',
							'Leandro (generative)',
							'Leda (generative)',
							'Leda ar-XA (generative)',
							'Leda bg (generative)',
							'Leda bn-IN (generative)',
							'Leda cmn-CN (generative)',
							'Leda cs (generative)',
							'Leda da-DK (generative)',
							'Leda el-GR (generative)',
							'Leda en-IN (generative)',
							'Leda en-US (generative)',
							'Leda es-US (generative)',
							'Leda et-EE (generative)',
							'Leda fi-FI (generative)',
							'Leda fr-CA (generative)',
							'Leda gu-IN (generative)',
							'Leda he-IL (generative)',
							'Leda hi-IN (generative)',
							'Leda hr-HR (generative)',
							'Leda hu-HU (generative)',
							'Leda id-ID (generative)',
							'Leda kn-IN (generative)',
							'Leda ko-KR (generative)',
							'Leda lt-LT (generative)',
							'Leda lv-LV (generative)',
							'Leda ml-IN (generative)',
							'Leda mr-IN (generative)',
							'Leda nb-NO (generative)',
							'Leda nl-BE (generative)',
							'Leda pa-IN (generative)',
							'Leda pl-PL (generative)',
							'Leda pt-BR (generative)',
							'Leda ro-RO (generative)',
							'Leda ru-RU (generative)',
							'Leda sk-SK (generative)',
							'Leda sl-SI (generative)',
							'Leda sr-RS (generative)',
							'Leda sv-SE (generative)',
							'Leda sw-KE (generative)',
							'Leda ta-IN (generative)',
							'Leda te-IN (generative)',
							'Leda th-TH (generative)',
							'Leda tr-TR (generative)',
							'Leda uk-UA (generative)',
							'Leda ur-IN (generative)',
							'Leda vi-VN (generative)',
							'Leda yue-HK (generative)',
							'Leela (beta)',
							'Leila (neural)',
							'Lena da-DK SX (generative)',
							'Lena de-DE SX (generative)',
							'Lena et-EE SX (generative)',
							'Lena fi-FI SX (generative)',
							'Lena nl-NL SX (generative)',
							'Lena no SX (generative)',
							'Lena sv-SE SX (generative)',
							'Leni (neural)',
							'Leonie (generative)',
							'Leticia (neural)',
							'Lia (neural)',
							'Liam (neural)',
							'Libby (neural)',
							'Liberto (neural)',
							'Lien (beta)',
							'Liezel (generative)',
							'Lijuan (generative)',
							'Lin (beta)',
							'Linda',
							'Linh th-TH SX (generative)',
							'Linh tl-PH SX (generative)',
							'Linh vi-VN SX (generative)',
							'Lisandro (neural)',
							'Liu (beta)',
							'Liv',
							'Livia (generative)',
							'Logan en-US SX (generative)',
							'Lotte',
							'Lotte (generative)',
							'Louisa (neural)',
							'Luciano (generative)',
							'Luciano (neural)',
							'Ludvig (generative)',
							'Lukas (neural)',
							'Luna (generative)',
							'Lupe',
							'Luuk (generative)',
							'Maarten (neural)',
							'Madhur (neural)',
							'Madhura mr-IN SX (generative)',
							'Madina (neural)',
							'Mads',
							'Maeve (generative)',
							'Magdalena (generative)',
							'Mai (beta)',
							'Mai th-TH SX (generative)',
							'Mai tl-PH SX (generative)',
							'Mai vi-VN SX (generative)',
							'Maia (generative)',
							'Maja',
							'Maja (neural)',
							'Mamun (generative)',
							'Manjunath (generative)',
							'Manlok (generative)',
							'Manohar (neural)',
							'Manon fr-FR SX (generative)',
							'Manuela (neural)',
							'Marcelo (generative)',
							'Marcia (generative)',
							'Marco el-GR SX (generative)',
							'Marco it-IT SX (generative)',
							'Marco ro-RO SX (generative)',
							'Marcus (generative)',
							'Marek (neural)',
							'Mariana (generative)',
							'Mariana es-co SX (generative)',
							'Marina (neural)',
							'Marlene',
							'Mars (generative)',
							'Marta (generative)',
							'Marta ca SX (generative)',
							'Marta es-ES SX (generative)',
							'Marta es-US SX (generative)',
							'Marta eu-ES SX (generative)',
							'Marta gl-ES SX (generative)',
							'Martin (generative)',
							'Mateus (generative)',
							'Mathieu',
							'Mathieu (generative)',
							'Matilde pt-pt SX (generative)',
							'Matteo (generative)',
							'Matthew',
							'Mattias (neural)',
							'Maurice (neural)',
							'Mauricio (generative)',
							'Maxim',
							'Maya ar-XA SX (generative)',
							'Maya bg-BG SX (generative)',
							'Maya bn-IN SX (generative)',
							'Maya bs-ba SX (generative)',
							'Maya cs-CZ SX (generative)',
							'Maya da-DK SX (generative)',
							'Maya de-DE SX (generative)',
							'Maya el-GR SX (generative)',
							'Maya en-AU SX (generative)',
							'Maya en-GB SX (generative)',
							'Maya en-IN SX (generative)',
							'Maya en-US SX (generative)',
							'Maya es-ES SX (generative)',
							'Maya es-US SX (generative)',
							'Maya et-EE SX (generative)',
							'Maya fi-FI SX (generative)',
							'Maya fr-CA SX (generative)',
							'Maya fr-FR SX (generative)',
							'Maya gu-IN SX (generative)',
							'Maya he-IL SX (generative)',
							'Maya hi-IN SX (generative)',
							'Maya hr-HR SX (generative)',
							'Maya hu-HU SX (generative)',
							'Maya id-ID SX (generative)',
							'Maya it-IT SX (generative)',
							'Maya ja-JP SX (generative)',
							'Maya kn-IN SX (generative)',
							'Maya ko-KR SX (generative)',
							'Maya lt-LT SX (generative)',
							'Maya lv-LV SX (generative)',
							'Maya ml-IN SX (generative)',
							'Maya mr-IN SX (generative)',
							'Maya nl-BE SX (generative)',
							'Maya nl-NL SX (generative)',
							'Maya pa-IN SX (generative)',
							'Maya pl-PL SX (generative)',
							'Maya pt-BR SX (generative)',
							'Maya ro-RO SX (generative)',
							'Maya ru-RU SX (generative)',
							'Maya sk-SK SX (generative)',
							'Maya sl-SI SX (generative)',
							'Maya sr-RS SX (generative)',
							'Maya sv-SE SX (generative)',
							'Maya sw-KE SX (generative)',
							'Maya ta-IN SX (generative)',
							'Maya te-IN SX (generative)',
							'Maya th-TH SX (generative)',
							'Maya tr-TR SX (generative)',
							'Maya uk-UA SX (generative)',
							'Maya ur-IN SX (generative)',
							'Maya vi-VN SX (generative)',
							'Mayu (neural)',
							'Meena (generative)',
							'Meena ml-IN SX (generative)',
							'Meena ta-IN SX (generative)',
							'Meena te-IN SX (generative)',
							'Meera ar-XA SX (generative)',
							'Meera bg-BG SX (generative)',
							'Meera bn-IN SX (generative)',
							'Meera bs-ba SX (generative)',
							'Meera cs-CZ SX (generative)',
							'Meera da-DK SX (generative)',
							'Meera de-DE SX (generative)',
							'Meera el-GR SX (generative)',
							'Meera en-AU SX (generative)',
							'Meera en-GB SX (generative)',
							'Meera en-IN SX (generative)',
							'Meera en-US SX (generative)',
							'Meera es-ES SX (generative)',
							'Meera es-US SX (generative)',
							'Meera et-EE SX (generative)',
							'Meera fi-FI SX (generative)',
							'Meera fr-CA SX (generative)',
							'Meera fr-FR SX (generative)',
							'Meera gu-IN SX (generative)',
							'Meera he-IL SX (generative)',
							'Meera hi-IN SX (generative)',
							'Meera hr-HR SX (generative)',
							'Meera hu-HU SX (generative)',
							'Meera id-ID SX (generative)',
							'Meera it-IT SX (generative)',
							'Meera ja-JP SX (generative)',
							'Meera kn-IN SX (generative)',
							'Meera ko-KR SX (generative)',
							'Meera lt-LT SX (generative)',
							'Meera lv-LV SX (generative)',
							'Meera ml-IN SX (generative)',
							'Meera mr-IN SX (generative)',
							'Meera nl-BE SX (generative)',
							'Meera nl-NL SX (generative)',
							'Meera pa-IN SX (generative)',
							'Meera pl-PL SX (generative)',
							'Meera pt-BR SX (generative)',
							'Meera ro-RO SX (generative)',
							'Meera ru-RU SX (generative)',
							'Meera sk-SK SX (generative)',
							'Meera sl-SI SX (generative)',
							'Meera sr-RS SX (generative)',
							'Meera sv-SE SX (generative)',
							'Meera sw-KE SX (generative)',
							'Meera ta-IN SX (generative)',
							'Meera te-IN SX (generative)',
							'Meera th-TH SX (generative)',
							'Meera tr-TR SX (generative)',
							'Meera uk-UA SX (generative)',
							'Meera ur-IN SX (generative)',
							'Meera vi-VN SX (generative)',
							'Meghan (generative)',
							'Mehmet (generative)',
							'Meilin zh-cn SX (generative)',
							'Meira',
							'Melia (generative)',
							'Mia',
							'Michelle (neural)',
							'Midhun (neural)',
							'Miguel',
							'Miguel (generative)',
							'Mihaela (generative)',
							'Mikyung (generative)',
							'Miles (generative)',
							'Minerva (generative)',
							'Ming',
							'Minh (generative)',
							'Minho (beta)',
							'Minjun (generative)',
							'Minjun ko-KR SX (generative)',
							'Mizuki',
							'Mohan (neural)',
							'Mohan kn-IN SX (generative)',
							'Monica (neural)',
							'Monique (generative)',
							'Moritz (generative)',
							'Mouna (neural)',
							'Nadine (generative)',
							'Naja',
							'NamMinh (neural)',
							'Namratha (beta)',
							'Nanami (neural)',
							'Nancy (neural)',
							'Naoki (neural)',
							'Natalia',
							'Natasha (neural)',
							'Natchaya (beta)',
							'Naveen (generative)',
							'Neerja (neural)',
							'Neil (neural)',
							'Neptune (generative)',
							'Neringa (generative)',
							'Nestor (generative)',
							'Nestoras (neural)',
							'Nia (neural)',
							'Nicolau (neural)',
							'Nicole',
							'Niels (generative)',
							'Nigel en-GB SX (generative)',
							'Nigel wls SX (generative)',
							'Nijat',
							'Nikhil (generative)',
							'Nil (neural)',
							'Nina en-GB SX (generative)',
							'Nina wls SX (generative)',
							'Niranjan (neural)',
							'Nisha bn-IN SX (generative)',
							'Nisha en-IN SX (generative)',
							'Nisha gu-IN SX (generative)',
							'Nisha hi-IN SX (generative)',
							'Nisha ur-IN SX (generative)',
							'Niwat (neural)',
							'Noah (neural)',
							'Noel (generative)',
							'Noemi (neural)',
							'Noora (neural)',
							'Nora en-US SX (generative)',
							'Nozomi (generative)',
							'Nuria (neural)',
							'Nurin',
							'Nurul (beta)',
							'Odysseus (generative)',
							'Oliver (neural)',
							'Oliver ar-XA SX (generative)',
							'Oliver bg-BG SX (generative)',
							'Oliver bn-IN SX (generative)',
							'Oliver bs-ba SX (generative)',
							'Oliver cs-CZ SX (generative)',
							'Oliver da-DK SX (generative)',
							'Oliver de-DE SX (generative)',
							'Oliver el-GR SX (generative)',
							'Oliver en-AU SX (generative)',
							'Oliver en-GB SX (generative)',
							'Oliver en-IN SX (generative)',
							'Oliver en-US SX (generative)',
							'Oliver es-ES SX (generative)',
							'Oliver es-US SX (generative)',
							'Oliver et-EE SX (generative)',
							'Oliver fi-FI SX (generative)',
							'Oliver fr-CA SX (generative)',
							'Oliver fr-FR SX (generative)',
							'Oliver gu-IN SX (generative)',
							'Oliver he-IL SX (generative)',
							'Oliver hi-IN SX (generative)',
							'Oliver hr-HR SX (generative)',
							'Oliver hu-HU SX (generative)',
							'Oliver id-ID SX (generative)',
							'Oliver it-IT SX (generative)',
							'Oliver ja-JP SX (generative)',
							'Oliver kn-IN SX (generative)',
							'Oliver ko-KR SX (generative)',
							'Oliver lt-LT SX (generative)',
							'Oliver lv-LV SX (generative)',
							'Oliver ml-IN SX (generative)',
							'Oliver mr-IN SX (generative)',
							'Oliver nl-BE SX (generative)',
							'Oliver nl-NL SX (generative)',
							'Oliver pa-IN SX (generative)',
							'Oliver pl-PL SX (generative)',
							'Oliver pt-BR SX (generative)',
							'Oliver ro-RO SX (generative)',
							'Oliver ru-RU SX (generative)',
							'Oliver sk-SK SX (generative)',
							'Oliver sl-SI SX (generative)',
							'Oliver sr-RS SX (generative)',
							'Oliver sv-SE SX (generative)',
							'Oliver sw-KE SX (generative)',
							'Oliver ta-IN SX (generative)',
							'Oliver te-IN SX (generative)',
							'Oliver th-TH SX (generative)',
							'Oliver tr-TR SX (generative)',
							'Oliver uk-UA SX (generative)',
							'Oliver ur-IN SX (generative)',
							'Oliver vi-VN SX (generative)',
							'Olivia (generative)',
							'Olivia (neural)',
							'Ophelia (generative)',
							'Orion (generative)',
							'Orpheus (generative)',
							'Orus ar-XA (generative)',
							'Orus bg (generative)',
							'Orus bn-IN (generative)',
							'Orus cmn-CN (generative)',
							'Orus cs (generative)',
							'Orus da-DK (generative)',
							'Orus el-GR (generative)',
							'Orus en-IN (generative)',
							'Orus en-US (generative)',
							'Orus es-US (generative)',
							'Orus et-EE (generative)',
							'Orus fi-FI (generative)',
							'Orus fr-CA (generative)',
							'Orus gu-IN (generative)',
							'Orus he-IL (generative)',
							'Orus hi-IN (generative)',
							'Orus hr-HR (generative)',
							'Orus hu-HU (generative)',
							'Orus id-ID (generative)',
							'Orus kn-IN (generative)',
							'Orus ko-KR (generative)',
							'Orus lt-LT (generative)',
							'Orus lv-LV (generative)',
							'Orus ml-IN (generative)',
							'Orus mr-IN (generative)',
							'Orus nb-NO (generative)',
							'Orus nl-BE (generative)',
							'Orus pa-IN (generative)',
							'Orus pl-PL (generative)',
							'Orus pt-BR (generative)',
							'Orus ro-RO (generative)',
							'Orus ru-RU (generative)',
							'Orus sk-SK (generative)',
							'Orus sl-SI (generative)',
							'Orus sr-RS (generative)',
							'Orus sv-SE (generative)',
							'Orus sw-KE (generative)',
							'Orus ta-IN (generative)',
							'Orus te-IN (generative)',
							'Orus th-TH (generative)',
							'Orus tr-TR (generative)',
							'Orus uk-UA (generative)',
							'Orus ur-IN (generative)',
							'Orus vi-VN (generative)',
							'Orus yue-HK (generative)',
							'Oskar (generative)',
							'Osman (neural)',
							'Ostap (neural)',
							'Owen en-AU SX (generative)',
							'Paige (generative)',
							'Pallavi (generative)',
							'Pallavi (neural)',
							'Palmira (neural)',
							'Paloma (neural)',
							'Pandora (generative)',
							'Paola (generative)',
							'Patricia (generative)',
							'Paulina es-419 SX (generative)',
							'Pavan (generative)',
							'Pedro (generative)',
							'Pelayo (neural)',
							'Penelope',
							'Pernille (generative)',
							'Pernille (neural)',
							'Perseo (generative)',
							'Petra (neural)',
							'Phoebe (generative)',
							'Pierina (neural)',
							'Pierre (generative)',
							'Pilar (generative)',
							'Pluto (generative)',
							'Polina (neural)',
							'Pontus (generative)',
							'Pooja (generative)',
							'Poppy en-GB SX (generative)',
							'Poppy wls SX (generative)',
							'Prabhat (neural)',
							'Prachi (generative)',
							'Pratik (generative)',
							'Premwadee (neural)',
							'Priya (generative)',
							'Priya ar-XA SX (generative)',
							'Priya bg-BG SX (generative)',
							'Priya bn-IN SX (generative)',
							'Priya bs-ba SX (generative)',
							'Priya cs-CZ SX (generative)',
							'Priya da-DK SX (generative)',
							'Priya de-DE SX (generative)',
							'Priya el-GR SX (generative)',
							'Priya en-AU SX (generative)',
							'Priya en-GB SX (generative)',
							'Priya en-IN SX (generative)',
							'Priya en-US SX (generative)',
							'Priya es-ES SX (generative)',
							'Priya es-US SX (generative)',
							'Priya et-EE SX (generative)',
							'Priya fi-FI SX (generative)',
							'Priya fr-CA SX (generative)',
							'Priya fr-FR SX (generative)',
							'Priya gu-IN SX (generative)',
							'Priya he-IL SX (generative)',
							'Priya hi-IN SX (generative)',
							'Priya hr-HR SX (generative)',
							'Priya hu-HU SX (generative)',
							'Priya id-ID SX (generative)',
							'Priya it-IT SX (generative)',
							'Priya ja-JP SX (generative)',
							'Priya kn-IN SX (generative)',
							'Priya ko-KR SX (generative)',
							'Priya lt-LT SX (generative)',
							'Priya lv-LV SX (generative)',
							'Priya ml-IN SX (generative)',
							'Priya mr-IN SX (generative)',
							'Priya nl-BE SX (generative)',
							'Priya nl-NL SX (generative)',
							'Priya pa-IN SX (generative)',
							'Priya pl-PL SX (generative)',
							'Priya pt-BR SX (generative)',
							'Priya ro-RO SX (generative)',
							'Priya ru-RU SX (generative)',
							'Priya sk-SK SX (generative)',
							'Priya sl-SI SX (generative)',
							'Priya sr-RS SX (generative)',
							'Priya sv-SE SX (generative)',
							'Priya sw-KE SX (generative)',
							'Priya ta-IN SX (generative)',
							'Priya te-IN SX (generative)',
							'Priya th-TH SX (generative)',
							'Priya tr-TR SX (generative)',
							'Priya uk-UA SX (generative)',
							'Priya ur-IN SX (generative)',
							'Priya vi-VN SX (generative)',
							'Quan (beta)',
							'Rafael (generative)',
							'Rafiki (neural)',
							'Rahul (generative)',
							'Rajan ml-IN SX (generative)',
							'Rajan ta-IN SX (generative)',
							'Rajan te-IN SX (generative)',
							'Rajesh (generative)',
							'Ralf (neural)',
							'Raquel (neural)',
							'Rasmus (generative)',
							'Raveena',
							'Ravi (generative)',
							'Rehema (neural)',
							'Reid en-US SX (generative)',
							'Renata (neural)',
							'Renato (generative)',
							'Revati',
							'Reza (beta)',
							'Rhea (generative)',
							'Ricardo',
							'Ricardo (generative)',
							'Rikke (generative)',
							'Rina ja-JP SX (generative)',
							'Rinaldo (neural)',
							'Ritu (generative)',
							'Rizky (generative)',
							'Rizky id-ID SX (generative)',
							'Rizky ms-MY SX (generative)',
							'Rizky tl-PH SX (generative)',
							'Roberto (generative)',
							'Rocco (generative)',
							'Rodrigo (generative)',
							'Roger (neural)',
							'Rohan en-IN SX (generative)',
							'Rok (neural)',
							'Rolf (generative)',
							'Roman (generative)',
							'Ruben',
							'Ruben (generative)',
							'Ruby en-AU SX (generative)',
							'Rufus (generative)',
							'Rui pt-pt SX (generative)',
							'Russell',
							'Ryan (neural)',
							'Sabbir (generative)',
							'Sadaltager ar-XA (generative)',
							'Sadaltager bg (generative)',
							'Sadaltager bn-IN (generative)',
							'Sadaltager cmn-CN (generative)',
							'Sadaltager cs (generative)',
							'Sadaltager da-DK (generative)',
							'Sadaltager el-GR (generative)',
							'Sadaltager en-IN (generative)',
							'Sadaltager en-US (generative)',
							'Sadaltager es-US (generative)',
							'Sadaltager et-EE (generative)',
							'Sadaltager fi-FI (generative)',
							'Sadaltager fr-CA (generative)',
							'Sadaltager gu-IN (generative)',
							'Sadaltager he-IL (generative)',
							'Sadaltager hi-IN (generative)',
							'Sadaltager hr-HR (generative)',
							'Sadaltager hu-HU (generative)',
							'Sadaltager id-ID (generative)',
							'Sadaltager kn-IN (generative)',
							'Sadaltager ko-KR (generative)',
							'Sadaltager lt-LT (generative)',
							'Sadaltager lv-LV (generative)',
							'Sadaltager ml-IN (generative)',
							'Sadaltager mr-IN (generative)',
							'Sadaltager nb-NO (generative)',
							'Sadaltager nl-BE (generative)',
							'Sadaltager pa-IN (generative)',
							'Sadaltager pl-PL (generative)',
							'Sadaltager pt-BR (generative)',
							'Sadaltager ro-RO (generative)',
							'Sadaltager ru-RU (generative)',
							'Sadaltager sk-SK (generative)',
							'Sadaltager sl-SI (generative)',
							'Sadaltager sr-RS (generative)',
							'Sadaltager sv-SE (generative)',
							'Sadaltager sw-KE (generative)',
							'Sadaltager ta-IN (generative)',
							'Sadaltager te-IN (generative)',
							'Sadaltager th-TH (generative)',
							'Sadaltager tr-TR (generative)',
							'Sadaltager uk-UA (generative)',
							'Sadaltager ur-IN (generative)',
							'Sadaltager vi-VN (generative)',
							'Sadaltager yue-HK (generative)',
							'Salli',
							'Salma (neural)',
							'Samantha (beta)',
							'Sander (generative)',
							'Sanne (generative)',
							'Sapna (neural)',
							'Sara (neural)',
							'Sardor (neural)',
							'Saturn (generative)',
							'Saul (neural)',
							'Sayaka (generative)',
							'Sayan (beta)',
							'Sean (generative)',
							'Selena (generative)',
							'Selene (generative)',
							'Selma (neural)',
							'SeoHyeon (neural)',
							'Seojun ko-KR SX (generative)',
							'Seoyeon',
							'Seraphina (neural)',
							'Sergio ca SX (generative)',
							'Sergio es-ES SX (generative)',
							'Sergio es-US SX (generative)',
							'Sergio eu-ES SX (generative)',
							'Sergio gl-ES SX (generative)',
							'Serkan (generative)',
							'Shakir (neural)',
							'Sharon (generative)',
							'Shashank (beta)',
							'Shiori (neural)',
							'Shreya (generative)',
							'Shruti (beta)',
							'Shruti (neural)',
							'Shufen (generative)',
							'Shuvo (generative)',
							'Sienna (generative)',
							'Signe (generative)',
							'Silje (generative)',
							'Silvia (generative)',
							'Sirio (generative)',
							'Sneha (generative)',
							'Sobhana (neural)',
							'Sofia (generative)',
							'Sofie (neural)',
							'Solomiya (generative)',
							'Sonia (neural)',
							'Sonja (generative)',
							'Soojin (generative)',
							'SoonBok (neural)',
							'Sophia (beta)',
							'Sota ja-JP SX (generative)',
							'Sowmya (generative)',
							'Sravani (generative)',
							'Srecko (neural)',
							'Stefan da-DK SX (generative)',
							'Stefan de-DE SX (generative)',
							'Stefan et-EE SX (generative)',
							'Stefan fi-FI SX (generative)',
							'Stefan nl-NL SX (generative)',
							'Stefan no SX (generative)',
							'Stefan sv-SE SX (generative)',
							'Stefano (generative)',
							'Steffan (neural)',
							'Sumaiya (generative)',
							'Sumi (beta)',
							'SunHi (neural)',
							'Sungmin (generative)',
							'Sunita (generative)',
							'Sushmita (beta)',
							'Sven (generative)',
							'Svetlana (neural)',
							'Swara (neural)',
							'Sylvie (neural)',
							'Takumi',
							'Tamas (neural)',
							'Tanishaa (neural)',
							'Tanja (neural)',
							'Tanner (generative)',
							'Tatyana',
							'Teemu (generative)',
							'Teguh (generative)',
							'Teo (neural)',
							'Thalia (generative)',
							'Thalita (neural)',
							'Theia (generative)',
							'Thiago pt-BR SX',
							'Thierry (generative)',
							'Thierry (neural)',
							'Thomas (neural)',
							'Tibor (generative)',
							'Tim (neural)',
							'Tina (neural)',
							'Tobias (generative)',
							'Tobias da-DK SX (generative)',
							'Tobias de-DE SX (generative)',
							'Tobias et-EE SX (generative)',
							'Tobias fi-FI SX (generative)',
							'Tobias nl-NL SX (generative)',
							'Tobias no SX (generative)',
							'Tobias sv-SE SX (generative)',
							'Tomas (generative)',
							'Tomas (neural)',
							'Tony (neural)',
							'Triana (neural)',
							'Triin (generative)',
							'Trisha (generative)',
							'Tuan (beta)',
							'Tunde af-ZA SX (generative)',
							'Tunde sw-KE SX (generative)',
							'Ulyana',
							'Usman (generative)',
							'Uzma (neural)',
							'Uzume (generative)',
							'Valentina (generative)',
							'Valentina es-419 SX (generative)',
							'Valeria el-GR SX (generative)',
							'Valeria it-IT SX (generative)',
							'Valeria ro-RO SX (generative)',
							'Valerio (generative)',
							'Valerio (neural)',
							'Valluvar (neural)',
							'Vani ml-IN SX (generative)',
							'Vani ta-IN SX (generative)',
							'Vani te-IN SX (generative)',
							'Vedran (generative)',
							'Veerle (generative)',
							'Vegard (generative)',
							'Vera (neural)',
							'Verena (generative)',
							'Veronique (generative)',
							'Vesta (generative)',
							'Vicki',
							'Victoria ar-XA SX (generative)',
							'Victoria bg-BG SX (generative)',
							'Victoria bn-IN SX (generative)',
							'Victoria bs-ba SX (generative)',
							'Victoria cs-CZ SX (generative)',
							'Victoria da-DK SX (generative)',
							'Victoria de-DE SX (generative)',
							'Victoria el-GR SX (generative)',
							'Victoria en-AU SX (generative)',
							'Victoria en-GB SX (generative)',
							'Victoria en-IN SX (generative)',
							'Victoria en-US SX (generative)',
							'Victoria es-ES SX (generative)',
							'Victoria es-US SX (generative)',
							'Victoria et-EE SX (generative)',
							'Victoria fi-FI SX (generative)',
							'Victoria fr-CA SX (generative)',
							'Victoria fr-FR SX (generative)',
							'Victoria gu-IN SX (generative)',
							'Victoria he-IL SX (generative)',
							'Victoria hi-IN SX (generative)',
							'Victoria hr-HR SX (generative)',
							'Victoria hu-HU SX (generative)',
							'Victoria id-ID SX (generative)',
							'Victoria it-IT SX (generative)',
							'Victoria ja-JP SX (generative)',
							'Victoria kn-IN SX (generative)',
							'Victoria ko-KR SX (generative)',
							'Victoria lt-LT SX (generative)',
							'Victoria lv-LV SX (generative)',
							'Victoria ml-IN SX (generative)',
							'Victoria mr-IN SX (generative)',
							'Victoria nl-BE SX (generative)',
							'Victoria nl-NL SX (generative)',
							'Victoria pa-IN SX (generative)',
							'Victoria pl-PL SX (generative)',
							'Victoria pt-BR SX (generative)',
							'Victoria ro-RO SX (generative)',
							'Victoria ru-RU SX (generative)',
							'Victoria sk-SK SX (generative)',
							'Victoria sl-SI SX (generative)',
							'Victoria sr-RS SX (generative)',
							'Victoria sv-SE SX (generative)',
							'Victoria sw-KE SX (generative)',
							'Victoria ta-IN SX (generative)',
							'Victoria te-IN SX (generative)',
							'Victoria th-TH SX (generative)',
							'Victoria tr-TR SX (generative)',
							'Victoria uk-UA SX (generative)',
							'Victoria ur-IN SX (generative)',
							'Victoria vi-VN SX (generative)',
							'Victoria wls SX (generative)',
							'Vijay (beta)',
							'Vikram (generative)',
							'Viktoria (generative)',
							'Viktoria (neural)',
							'Vincenzo (generative)',
							'Vinicius pt-BR SX (generative)',
							'Vinoth (generative)',
							'Vishnu (beta)',
							'Vito (generative)',
							'Vitoria',
							'Vivienne (neural)',
							'Vlasta (neural)',
							'Wade (generative)',
							'Wahyu id-ID SX (generative)',
							'Wahyu ms-MY SX (generative)',
							'Wahyu tl-PH SX (generative)',
							'WanLung (neural)',
							'Wang (beta)',
							'Wei cmn-cn SX (generative)',
							'Wenbo (generative)',
							'Wenjing (generative)',
							'Wes (generative)',
							'William (neural)',
							'Wilma (generative)',
							'Xiaochen (neural)',
							'Xiaohan (neural)',
							'Xiaomeng (neural)',
							'Xiaomo (neural)',
							'Xiaoqiu (neural)',
							'Xiaorou (neural)',
							'Xiaorui (neural)',
							'Xiaoxiao (neural)',
							'Xiaoyan (neural)',
							'Xiaoyi (neural)',
							'Xiaozhen (neural)',
							'Ximena (neural)',
							'Yago (neural)',
							'Yana be-BY SX (generative)',
							'Yana bg-BG SX (generative)',
							'Yana bs-ba SX (generative)',
							'Yana cs-CZ SX (generative)',
							'Yana et-EE SX (generative)',
							'Yana fi-FI SX (generative)',
							'Yana hr-HR SX (generative)',
							'Yana hu-HU SX (generative)',
							'Yana kk-KZ SX (generative)',
							'Yana lt-LT SX (generative)',
							'Yana lv-LV SX (generative)',
							'Yana mk-MK SX (generative)',
							'Yana pl-PL SX (generative)',
							'Yana ru-RU SX (generative)',
							'Yana sk-SK SX (generative)',
							'Yana sl-SI SX (generative)',
							'Yana sq-AL SX (generative)',
							'Yana sr-RS SX (generative)',
							'Yana uk-UA SX (generative)',
							'Yannick (generative)',
							'Yara (neural)',
							'Yasmin (neural)',
							'Yasmine (generative)',
							'Yawen (generative)',
							'Yosef',
							'Yousef ar-XA SX (generative)',
							'Ysabel (generative)',
							'YuJin (neural)',
							'YunJhe (neural)',
							'Yunfeng (neural)',
							'Yunhao (neural)',
							'Yunjian (neural)',
							'Yunjie (neural)',
							'Yunxi (neural)',
							'Yunxia (neural)',
							'Yunyang (neural)',
							'Yunye (neural)',
							'Yunze (neural)',
							'Yuting (generative)',
							'Yuto ja-JP SX (generative)',
							'Yves (neural)',
							'Yvette (neural)',
							'Yvonne (generative)',
							'Zariyah (neural)',
							'Zeina',
							'Zeus (generative)',
							'Zeynep (generative)',
							'Zhang (beta)',
							'Zhen (generative)',
							'Zhiyu',
							'Zihan cmn-cn SX (generative)',
							'Zihan zh-cn SX (generative)',
							'Zofia (neural)',
							'Zuri (neural)',
							'Zuzanna (generative)',
						])
						.optional(),
				})
				.optional(),
		}),
	}),
	'voice.startRecordingOnConference': z.strictObject({
		conferenceId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({
			recordingType: z.enum(['AUDIO', 'AUDIO_AND_VIDEO']),
			conferenceComposition: z
				.strictObject({ enabled: z.boolean().optional() })
				.optional(),
			customData: z.record(z.string(), z.json()).optional(),
			filePrefix: z.string().min(1).optional(),
			videoRecordingQuality: z.enum(['HIGH', 'STANDARD']).optional(),
		}),
	}),
	'voice.stopRecordingOnConference': z.strictObject({
		conferenceId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
	}),
	'voice.sendMessageOnConference': z.strictObject({
		conferenceId: z.union([
			z.string().min(1),
			z.number().int().transform(String),
		]),
		body: z.strictObject({ message: z.string().min(1) }),
	}),
	'voice.sendMessageOnDialog': z.strictObject({
		dialogId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({ message: z.string().min(1) }),
	}),
	'voice.playFileOnDialog': z.strictObject({
		dialogId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			loopCount: z.number().int().optional(),
			content: z.looseObject({
				type: z.enum(['FILE', 'URL', 'RECORDING', 'TEXT', 'TTY']).optional(),
			}),
		}),
	}),
	'voice.sayTextOnDialog': z.strictObject({
		dialogId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			text: z.string().min(1),
			language: z.enum([
				'af-za',
				'ar',
				'ar-ma',
				'ar_xa',
				'az-az',
				'be-by',
				'bg',
				'bn',
				'bn-in',
				'bs-ba',
				'ca',
				'cmn-cn',
				'cs',
				'da',
				'de',
				'de-at',
				'de-ch',
				'el',
				'en',
				'en-au',
				'en-ca',
				'en-gb',
				'en-gb-wls',
				'en-ie',
				'en-in',
				'en-ph',
				'es',
				'es-419',
				'es-ar',
				'es-co',
				'es-ec',
				'es-gl',
				'es-mx',
				'es-us',
				'es-ve',
				'et-ee',
				'eu-es',
				'fa-ir',
				'fi',
				'fil-ph',
				'fr',
				'fr-ca',
				'fr-ch',
				'gu',
				'he',
				'hi',
				'hr',
				'hu',
				'id',
				'is',
				'it',
				'ja',
				'kk-kz',
				'kn',
				'ko',
				'lt',
				'lv',
				'mk-mk',
				'ml',
				'mr-in',
				'ms',
				'nb-no',
				'nl',
				'nl-be',
				'no',
				'pa-in',
				'pl',
				'pt-br',
				'pt-pt',
				'ro',
				'ru',
				'sk',
				'sl',
				'sq-al',
				'sr-rs',
				'sv',
				'sw-ke',
				'sw-tz',
				'ta',
				'te',
				'th',
				'tl-ph',
				'tr',
				'uk',
				'ur-in',
				'ur-pk',
				'uz-uz',
				'vi',
				'wls',
				'yue-hk',
				'zh-cn',
				'zh-tw',
			]),
			speechRate: z.number().optional(),
			loopCount: z.number().int().optional(),
			preferences: z
				.strictObject({
					voiceGender: z.enum(['FEMALE', 'MALE']).optional(),
					voiceName: z
						.enum([
							'Aadita',
							'Aarav bn-IN SX (generative)',
							'Aarav gu-IN SX (generative)',
							'Aarav hi-IN SX (generative)',
							'Aarav ur-IN SX (generative)',
							'Aarohi (neural)',
							'Aarushi (beta)',
							'Aarya',
							'Abbi (neural)',
							'Abigail',
							'Abrielle (beta)',
							'Abril (neural)',
							'Achara (neural)',
							'Achernar ar-XA (generative)',
							'Achernar bg (generative)',
							'Achernar bn-IN (generative)',
							'Achernar cmn-CN (generative)',
							'Achernar cs (generative)',
							'Achernar da-DK (generative)',
							'Achernar el-GR (generative)',
							'Achernar en-IN (generative)',
							'Achernar en-US (generative)',
							'Achernar es-US (generative)',
							'Achernar et-EE (generative)',
							'Achernar fi-FI (generative)',
							'Achernar fr-CA (generative)',
							'Achernar gu-IN (generative)',
							'Achernar he-IL (generative)',
							'Achernar hi-IN (generative)',
							'Achernar hr-HR (generative)',
							'Achernar hu-HU (generative)',
							'Achernar id-ID (generative)',
							'Achernar kn-IN (generative)',
							'Achernar ko-KR (generative)',
							'Achernar lt-LT (generative)',
							'Achernar lv-LV (generative)',
							'Achernar ml-IN (generative)',
							'Achernar mr-IN (generative)',
							'Achernar nb-NO (generative)',
							'Achernar nl-BE (generative)',
							'Achernar pa-IN (generative)',
							'Achernar pl-PL (generative)',
							'Achernar pt-BR (generative)',
							'Achernar ro-RO (generative)',
							'Achernar ru-RU (generative)',
							'Achernar sk-SK (generative)',
							'Achernar sl-SI (generative)',
							'Achernar sr-RS (generative)',
							'Achernar sv-SE (generative)',
							'Achernar sw-KE (generative)',
							'Achernar ta-IN (generative)',
							'Achernar te-IN (generative)',
							'Achernar th-TH (generative)',
							'Achernar tr-TR (generative)',
							'Achernar uk-UA (generative)',
							'Achernar ur-IN (generative)',
							'Achernar vi-VN (generative)',
							'Achernar yue-HK (generative)',
							'Achird ar-XA (generative)',
							'Achird bg (generative)',
							'Achird bn-IN (generative)',
							'Achird cmn-CN (generative)',
							'Achird cs (generative)',
							'Achird da-DK (generative)',
							'Achird el-GR (generative)',
							'Achird en-IN (generative)',
							'Achird en-US (generative)',
							'Achird es-US (generative)',
							'Achird et-EE (generative)',
							'Achird fi-FI (generative)',
							'Achird fr-CA (generative)',
							'Achird gu-IN (generative)',
							'Achird he-IL (generative)',
							'Achird hi-IN (generative)',
							'Achird hr-HR (generative)',
							'Achird hu-HU (generative)',
							'Achird id-ID (generative)',
							'Achird kn-IN (generative)',
							'Achird ko-KR (generative)',
							'Achird lt-LT (generative)',
							'Achird lv-LV (generative)',
							'Achird ml-IN (generative)',
							'Achird mr-IN (generative)',
							'Achird nb-NO (generative)',
							'Achird nl-BE (generative)',
							'Achird pa-IN (generative)',
							'Achird pl-PL (generative)',
							'Achird pt-BR (generative)',
							'Achird ro-RO (generative)',
							'Achird ru-RU (generative)',
							'Achird sk-SK (generative)',
							'Achird sl-SI (generative)',
							'Achird sr-RS (generative)',
							'Achird sv-SE (generative)',
							'Achird sw-KE (generative)',
							'Achird ta-IN (generative)',
							'Achird te-IN (generative)',
							'Achird th-TH (generative)',
							'Achird tr-TR (generative)',
							'Achird uk-UA (generative)',
							'Achird ur-IN (generative)',
							'Achird vi-VN (generative)',
							'Achird yue-HK (generative)',
							'Aditi',
							'Afsana (generative)',
							'Agathe (generative)',
							'Agnese (generative)',
							'Agnieszka (neural)',
							'Agota',
							'Agustina (generative)',
							'Ahmet (neural)',
							'Aigul (neural)',
							'Aina (generative)',
							'Aisha (beta)',
							'Ajay (generative)',
							'Akash (beta)',
							'Akemi (beta)',
							'Alain (neural)',
							'Alba (neural)',
							'Aled (neural)',
							'Alexis (generative)',
							'Alfie (neural)',
							'Alfredo (generative)',
							'Alina (neural)',
							'Alnilam ar-XA (generative)',
							'Alnilam bg (generative)',
							'Alnilam bn-IN (generative)',
							'Alnilam cmn-CN (generative)',
							'Alnilam cs (generative)',
							'Alnilam da-DK (generative)',
							'Alnilam el-GR (generative)',
							'Alnilam en-IN (generative)',
							'Alnilam en-US (generative)',
							'Alnilam es-US (generative)',
							'Alnilam et-EE (generative)',
							'Alnilam fi-FI (generative)',
							'Alnilam fr-CA (generative)',
							'Alnilam gu-IN (generative)',
							'Alnilam he-IL (generative)',
							'Alnilam hi-IN (generative)',
							'Alnilam hr-HR (generative)',
							'Alnilam hu-HU (generative)',
							'Alnilam id-ID (generative)',
							'Alnilam kn-IN (generative)',
							'Alnilam ko-KR (generative)',
							'Alnilam lt-LT (generative)',
							'Alnilam lv-LV (generative)',
							'Alnilam ml-IN (generative)',
							'Alnilam mr-IN (generative)',
							'Alnilam nb-NO (generative)',
							'Alnilam nl-BE (generative)',
							'Alnilam pa-IN (generative)',
							'Alnilam pl-PL (generative)',
							'Alnilam pt-BR (generative)',
							'Alnilam ro-RO (generative)',
							'Alnilam ru-RU (generative)',
							'Alnilam sk-SK (generative)',
							'Alnilam sl-SI (generative)',
							'Alnilam sr-RS (generative)',
							'Alnilam sv-SE (generative)',
							'Alnilam sw-KE (generative)',
							'Alnilam ta-IN (generative)',
							'Alnilam te-IN (generative)',
							'Alnilam th-TH (generative)',
							'Alnilam tr-TR (generative)',
							'Alnilam uk-UA (generative)',
							'Alnilam ur-IN (generative)',
							'Alnilam vi-VN (generative)',
							'Alnilam yue-HK (generative)',
							'Alonso (neural)',
							'Alonso es-419 SX (generative)',
							'Alvaro (generative)',
							'Alvaro (neural)',
							'Ama (generative)',
							'Amal (beta)',
							'Amala (neural)',
							'Amalthea (generative)',
							'Amber (neural)',
							'Ambreen (generative)',
							'Ameera',
							'Amy',
							'Andrei be-BY SX (generative)',
							'Andrei bg-BG SX (generative)',
							'Andrei bs-ba SX (generative)',
							'Andrei cs-CZ SX (generative)',
							'Andrei et-EE SX (generative)',
							'Andrei fi-FI SX (generative)',
							'Andrei hr-HR SX (generative)',
							'Andrei hu-HU SX (generative)',
							'Andrei kk-KZ SX (generative)',
							'Andrei lt-LT SX (generative)',
							'Andrei lv-LV SX (generative)',
							'Andrei mk-MK SX (generative)',
							'Andrei pl-PL SX (generative)',
							'Andrei ru-RU SX (generative)',
							'Andrei sk-SK SX (generative)',
							'Andrei sl-SI SX (generative)',
							'Andrei sq-AL SX (generative)',
							'Andrei sr-RS SX (generative)',
							'Andrei uk-UA SX (generative)',
							'Andrew (neural)',
							'Andromeda (generative)',
							'Aneta',
							'Angela (generative)',
							'Angelo (neural)',
							'Anjali (generative)',
							'Annette (neural)',
							'Annika da-DK SX (generative)',
							'Annika de-DE SX (generative)',
							'Annika et-EE SX (generative)',
							'Annika fi-FI SX (generative)',
							'Annika nl-NL SX (generative)',
							'Annika no SX (generative)',
							'Annika sv-SE SX (generative)',
							'Anouk (generative)',
							'Antoine (neural)',
							'Antoine fr-CA SX (generative)',
							'Antonia (generative)',
							'Antonin (neural)',
							'Antonio (neural)',
							'Aoede ar-XA (generative)',
							'Aoede bg (generative)',
							'Aoede bn-IN (generative)',
							'Aoede cmn-CN (generative)',
							'Aoede cs (generative)',
							'Aoede da-DK (generative)',
							'Aoede el-GR (generative)',
							'Aoede en-IN (generative)',
							'Aoede en-US (generative)',
							'Aoede es-US (generative)',
							'Aoede et-EE (generative)',
							'Aoede fi-FI (generative)',
							'Aoede fr-CA (generative)',
							'Aoede gu-IN (generative)',
							'Aoede he-IL (generative)',
							'Aoede hi-IN (generative)',
							'Aoede hr-HR (generative)',
							'Aoede hu-HU (generative)',
							'Aoede id-ID (generative)',
							'Aoede kn-IN (generative)',
							'Aoede ko-KR (generative)',
							'Aoede lt-LT (generative)',
							'Aoede lv-LV (generative)',
							'Aoede ml-IN (generative)',
							'Aoede mr-IN (generative)',
							'Aoede nb-NO (generative)',
							'Aoede nl-BE (generative)',
							'Aoede pa-IN (generative)',
							'Aoede pl-PL (generative)',
							'Aoede pt-BR (generative)',
							'Aoede ro-RO (generative)',
							'Aoede ru-RU (generative)',
							'Aoede sk-SK (generative)',
							'Aoede sl-SI (generative)',
							'Aoede sr-RS (generative)',
							'Aoede sv-SE (generative)',
							'Aoede sw-KE (generative)',
							'Aoede ta-IN (generative)',
							'Aoede te-IN (generative)',
							'Aoede th-TH (generative)',
							'Aoede tr-TR (generative)',
							'Aoede uk-UA (generative)',
							'Aoede ur-IN (generative)',
							'Aoede vi-VN (generative)',
							'Aoede yue-HK (generative)',
							'Aoi (neural)',
							'Aoi ja-JP SX (generative)',
							'Apollo (generative)',
							'Aquila (generative)',
							'Arabella en-GB SX (generative)',
							'Arabella wls SX (generative)',
							'Arcas (generative)',
							'Ardi (neural)',
							'Aria (neural)',
							'Ariane (neural)',
							'Aries (generative)',
							'Arif (beta)',
							'Arjun',
							'Arjun (generative)',
							'Arjun en-IN SX (generative)',
							'Arnau (neural)',
							'Arnaud (generative)',
							'Artur (generative)',
							'Asad (neural)',
							'Ashley (neural)',
							'Asteria (generative)',
							'Astrid',
							'Athena (generative)',
							'Athina (neural)',
							'Atlas (generative)',
							'Aurelia (generative)',
							'Aurora (generative)',
							'Ava (neural)',
							'Avri (neural)',
							'Axel (generative)',
							'Ayumi (generative)',
							'Bartosz (generative)',
							'Bashkar (neural)',
							'Bayu id-ID SX (generative)',
							'Bayu ms-MY SX (generative)',
							'Bayu tl-PH SX (generative)',
							'Beatrix (generative)',
							'Beatriz (neural)',
							'Bella (neural)',
							'Bence (generative)',
							'Benedita (generative)',
							'Benigno (neural)',
							'Benjamin (generative)',
							'Benoit (generative)',
							'Bernd (neural)',
							'Bhavana kn-IN SX (generative)',
							'Bhavna (generative)',
							'Bianca',
							'Bianca (generative)',
							'Bianca pt-BR SX (generative)',
							'Blessica (neural)',
							'Bo (generative)',
							'Bohdan be-BY SX (generative)',
							'Bohdan bg-BG SX (generative)',
							'Bohdan bs-ba SX (generative)',
							'Bohdan cs-CZ SX (generative)',
							'Bohdan et-EE SX (generative)',
							'Bohdan fi-FI SX (generative)',
							'Bohdan hr-HR SX (generative)',
							'Bohdan hu-HU SX (generative)',
							'Bohdan kk-KZ SX (generative)',
							'Bohdan lt-LT SX (generative)',
							'Bohdan lv-LV SX (generative)',
							'Bohdan mk-MK SX (generative)',
							'Bohdan pl-PL SX (generative)',
							'Bohdan ru-RU SX (generative)',
							'Bohdan sk-SK SX (generative)',
							'Bohdan sl-SI SX (generative)',
							'Bohdan sq-AL SX (generative)',
							'Bohdan sr-RS SX (generative)',
							'Bohdan uk-UA SX (generative)',
							'BongJin (neural)',
							'Borislav (neural)',
							'Bram (generative)',
							'Brandon (neural)',
							'Bree (generative)',
							'Brenda (neural)',
							'Brian',
							'Brian (neural)',
							'Brigitte (generative)',
							'Brigitte (neural)',
							'Brittany (generative)',
							'Brooke (generative)',
							'Brooke en-US SX (generative)',
							'Bruce (generative)',
							'Bruna pt-BR SX (generative)',
							'Bruno (generative)',
							'Calimero (neural)',
							'Callirrhoe ar-XA (generative)',
							'Callirrhoe bg (generative)',
							'Callirrhoe bn-IN (generative)',
							'Callirrhoe cmn-CN (generative)',
							'Callirrhoe cs (generative)',
							'Callirrhoe da-DK (generative)',
							'Callirrhoe el-GR (generative)',
							'Callirrhoe en-IN (generative)',
							'Callirrhoe en-US (generative)',
							'Callirrhoe es-US (generative)',
							'Callirrhoe et-EE (generative)',
							'Callirrhoe fi-FI (generative)',
							'Callirrhoe fr-CA (generative)',
							'Callirrhoe gu-IN (generative)',
							'Callirrhoe he-IL (generative)',
							'Callirrhoe hi-IN (generative)',
							'Callirrhoe hr-HR (generative)',
							'Callirrhoe hu-HU (generative)',
							'Callirrhoe id-ID (generative)',
							'Callirrhoe kn-IN (generative)',
							'Callirrhoe ko-KR (generative)',
							'Callirrhoe lt-LT (generative)',
							'Callirrhoe lv-LV (generative)',
							'Callirrhoe ml-IN (generative)',
							'Callirrhoe mr-IN (generative)',
							'Callirrhoe nb-NO (generative)',
							'Callirrhoe nl-BE (generative)',
							'Callirrhoe pa-IN (generative)',
							'Callirrhoe pl-PL (generative)',
							'Callirrhoe pt-BR (generative)',
							'Callirrhoe ro-RO (generative)',
							'Callirrhoe ru-RU (generative)',
							'Callirrhoe sk-SK (generative)',
							'Callirrhoe sl-SI (generative)',
							'Callirrhoe sr-RS (generative)',
							'Callirrhoe sv-SE (generative)',
							'Callirrhoe sw-KE (generative)',
							'Callirrhoe ta-IN (generative)',
							'Callirrhoe te-IN (generative)',
							'Callirrhoe th-TH (generative)',
							'Callirrhoe tr-TR (generative)',
							'Callirrhoe uk-UA (generative)',
							'Callirrhoe ur-IN (generative)',
							'Callirrhoe vi-VN (generative)',
							'Callirrhoe yue-HK (generative)',
							'Callista (generative)',
							'Camila',
							'Camila es-419 SX (generative)',
							'Camille (generative)',
							'Candela (neural)',
							'Carina (generative)',
							'Carla',
							'Carlota (neural)',
							'Carly (neural)',
							'Carmen',
							'Carmen (generative)',
							'Carmen ca SX (generative)',
							'Carmen es-ES SX (generative)',
							'Carmen es-US SX (generative)',
							'Carmen eu-ES SX (generative)',
							'Carmen gl-ES SX (generative)',
							'Cataldo (neural)',
							'Catarina (generative)',
							'Cecilia (generative)',
							'Cecilio (neural)',
							'Celeste (generative)',
							'Celeste (neural)',
							'Celine',
							'Cesare (generative)',
							'Chantal',
							'Chao',
							'Charlotta (generative)',
							'Charon',
							'Chen (beta)',
							'Chiara (generative)',
							'Chiaying (generative)',
							'Chloe (generative)',
							'Christel (neural)',
							'Christian (generative)',
							'Christoph (neural)',
							'Christopher (neural)',
							'Cinzia (generative)',
							'Claire ar-XA SX (generative)',
							'Claire bg-BG SX (generative)',
							'Claire bn-IN SX (generative)',
							'Claire bs-ba SX (generative)',
							'Claire cs-CZ SX (generative)',
							'Claire da-DK SX (generative)',
							'Claire de-DE SX (generative)',
							'Claire el-GR SX (generative)',
							'Claire en-AU SX (generative)',
							'Claire en-GB SX (generative)',
							'Claire en-IN SX (generative)',
							'Claire en-US SX (generative)',
							'Claire es-ES SX (generative)',
							'Claire es-US SX (generative)',
							'Claire et-EE SX (generative)',
							'Claire fi-FI SX (generative)',
							'Claire fr-CA SX (generative)',
							'Claire fr-FR SX (generative)',
							'Claire gu-IN SX (generative)',
							'Claire he-IL SX (generative)',
							'Claire hi-IN SX (generative)',
							'Claire hr-HR SX (generative)',
							'Claire hu-HU SX (generative)',
							'Claire id-ID SX (generative)',
							'Claire it-IT SX (generative)',
							'Claire ja-JP SX (generative)',
							'Claire kn-IN SX (generative)',
							'Claire ko-KR SX (generative)',
							'Claire lt-LT SX (generative)',
							'Claire lv-LV SX (generative)',
							'Claire ml-IN SX (generative)',
							'Claire mr-IN SX (generative)',
							'Claire nl-BE SX (generative)',
							'Claire nl-NL SX (generative)',
							'Claire pa-IN SX (generative)',
							'Claire pl-PL SX (generative)',
							'Claire pt-BR SX (generative)',
							'Claire ro-RO SX (generative)',
							'Claire ru-RU SX (generative)',
							'Claire sk-SK SX (generative)',
							'Claire sl-SI SX (generative)',
							'Claire sr-RS SX (generative)',
							'Claire sv-SE SX (generative)',
							'Claire sw-KE SX (generative)',
							'Claire ta-IN SX (generative)',
							'Claire te-IN SX (generative)',
							'Claire th-TH SX (generative)',
							'Claire tr-TR SX (generative)',
							'Claire uk-UA SX (generative)',
							'Claire ur-IN SX (generative)',
							'Claire vi-VN SX (generative)',
							'Clara (neural)',
							'Claude (neural)',
							'Claudia (generative)',
							'Cliff (generative)',
							'Cole (generative)',
							'Colette (neural)',
							'Colin (generative)',
							'Conchita',
							'Connor (neural)',
							'Conor (generative)',
							'Conrad (neural)',
							'Cooper en-AU SX (generative)',
							'Cora (generative)',
							'Cora (neural)',
							'Coralie (neural)',
							'Cordelia (generative)',
							'Cornelia (generative)',
							'Cosmin (generative)',
							'Cristiano',
							'Curtis en-US SX (generative)',
							'Daichi (neural)',
							'Dalia (neural)',
							'Dalibor (generative)',
							'Daman (beta)',
							'Damian es-419 SX (generative)',
							'Daniel ar-XA SX (generative)',
							'Daniel bg-BG SX (generative)',
							'Daniel bn-IN SX (generative)',
							'Daniel bs-ba SX (generative)',
							'Daniel cs-CZ SX (generative)',
							'Daniel da-DK SX (generative)',
							'Daniel de-DE SX (generative)',
							'Daniel el-GR SX (generative)',
							'Daniel en-AU SX (generative)',
							'Daniel en-GB SX (generative)',
							'Daniel en-IN SX (generative)',
							'Daniel en-US SX (generative)',
							'Daniel es-ES SX (generative)',
							'Daniel es-US SX (generative)',
							'Daniel et-EE SX (generative)',
							'Daniel fi-FI SX (generative)',
							'Daniel fr-CA SX (generative)',
							'Daniel fr-FR SX (generative)',
							'Daniel gu-IN SX (generative)',
							'Daniel he-IL SX (generative)',
							'Daniel hi-IN SX (generative)',
							'Daniel hr-HR SX (generative)',
							'Daniel hu-HU SX (generative)',
							'Daniel id-ID SX (generative)',
							'Daniel it-IT SX (generative)',
							'Daniel ja-JP SX (generative)',
							'Daniel kn-IN SX (generative)',
							'Daniel ko-KR SX (generative)',
							'Daniel lt-LT SX (generative)',
							'Daniel lv-LV SX (generative)',
							'Daniel ml-IN SX (generative)',
							'Daniel mr-IN SX (generative)',
							'Daniel nl-BE SX (generative)',
							'Daniel nl-NL SX (generative)',
							'Daniel pa-IN SX (generative)',
							'Daniel pl-PL SX (generative)',
							'Daniel pt-BR SX (generative)',
							'Daniel ro-RO SX (generative)',
							'Daniel ru-RU SX (generative)',
							'Daniel sk-SK SX (generative)',
							'Daniel sl-SI SX (generative)',
							'Daniel sr-RS SX (generative)',
							'Daniel sv-SE SX (generative)',
							'Daniel sw-KE SX (generative)',
							'Daniel ta-IN SX (generative)',
							'Daniel te-IN SX (generative)',
							'Daniel th-TH SX (generative)',
							'Daniel tr-TR SX (generative)',
							'Daniel uk-UA SX (generative)',
							'Daniel ur-IN SX (generative)',
							'Daniel vi-VN SX (generative)',
							'Danijela (generative)',
							'Daphne (generative)',
							'Darina',
							'Dario (neural)',
							'Dariya (neural)',
							'Darren (neural)',
							'Daudi (neural)',
							'Daulet (neural)',
							'David',
							'Davide el-GR SX (generative)',
							'Davide it-IT SX (generative)',
							'Davide ro-RO SX (generative)',
							'Davis (neural)',
							'Delia (generative)',
							'Demetra (generative)',
							'Denise (neural)',
							'Denys (generative)',
							'Desislava (generative)',
							'Despina',
							'Dev bn-IN SX (generative)',
							'Dev gu-IN SX (generative)',
							'Dev hi-IN SX (generative)',
							'Dev ur-IN SX (generative)',
							'Dewi (generative)',
							'Dhwani (neural)',
							'Diana (generative)',
							'Diego (neural)',
							'Dilek (generative)',
							'Dinesh (beta)',
							'Diogo pt-pt SX (generative)',
							'Dionisio (generative)',
							'Dirk (generative)',
							'Divya (beta)',
							'Divya (generative)',
							'Divya ml-IN SX (generative)',
							'Divya ta-IN SX (generative)',
							'Divya te-IN SX (generative)',
							'Dmitry (neural)',
							'Domagoj (generative)',
							'Dominic en-US SX (generative)',
							'Dominika (generative)',
							'Donato (neural)',
							'Donovan (generative)',
							'Dora',
							'Draco (generative)',
							'Drew (generative)',
							'Duarte (neural)',
							'Duncan (neural)',
							'Duvan (generative)',
							'Ebisu (generative)',
							'Ecem (generative)',
							'Edgars (generative)',
							'Eduardo (generative)',
							'Elara (generative)',
							'Electra (generative)',
							'Elena (neural)',
							'Elias (neural)',
							'Elio (generative)',
							'Elise (generative)',
							'Elizabeth (neural)',
							'Elke (neural)',
							'Elliot (neural)',
							'Elsa (neural)',
							'Elsie (neural)',
							'Elvira (neural)',
							'Elza (neural)',
							'Emel (neural)',
							'Emil (neural)',
							'Emilio es-mx SX (generative)',
							'Emily (neural)',
							'Emma',
							'Emma (neural)',
							'Emma en-GB SX (generative)',
							'Emma wls SX (generative)',
							'Emre (generative)',
							'Enric (neural)',
							'Enrique',
							'Eric (neural)',
							'Erlend (generative)',
							'Ernesto (generative)',
							'Espen (generative)',
							'Estrella (generative)',
							'Estrella (neural)',
							'Eszter (generative)',
							'Ethan (neural)',
							'Eunji (generative)',
							'Evelin (beta)',
							'Ewa',
							'Ewa (generative)',
							'Fabian (generative)',
							'Fabio (neural)',
							'Fabiola (neural)',
							'Fabrice (neural)',
							'Facundo es-ar SX (generative)',
							'Faisal ar-XA SX (generative)',
							'Faisal az-AZ SX (generative)',
							'Faisal fa-IR SX (generative)',
							'Faisal he-IL SX (generative)',
							'Faisal tr-TR SX (generative)',
							'Fajar (generative)',
							'Fang',
							'Farooq (beta)',
							'Federico (generative)',
							'Fenna (neural)',
							'Fenrir ar-XA (generative)',
							'Fenrir bg (generative)',
							'Fenrir bn-IN (generative)',
							'Fenrir cmn-CN (generative)',
							'Fenrir cs (generative)',
							'Fenrir da-DK (generative)',
							'Fenrir el-GR (generative)',
							'Fenrir en-IN (generative)',
							'Fenrir en-US (generative)',
							'Fenrir es-US (generative)',
							'Fenrir et-EE (generative)',
							'Fenrir fi-FI (generative)',
							'Fenrir fr-CA (generative)',
							'Fenrir gu-IN (generative)',
							'Fenrir he-IL (generative)',
							'Fenrir hi-IN (generative)',
							'Fenrir hr-HR (generative)',
							'Fenrir hu-HU (generative)',
							'Fenrir id-ID (generative)',
							'Fenrir kn-IN (generative)',
							'Fenrir ko-KR (generative)',
							'Fenrir lt-LT (generative)',
							'Fenrir lv-LV (generative)',
							'Fenrir ml-IN (generative)',
							'Fenrir mr-IN (generative)',
							'Fenrir nb-NO (generative)',
							'Fenrir nl-BE (generative)',
							'Fenrir pa-IN (generative)',
							'Fenrir pl-PL (generative)',
							'Fenrir pt-BR (generative)',
							'Fenrir ro-RO (generative)',
							'Fenrir ru-RU (generative)',
							'Fenrir sk-SK (generative)',
							'Fenrir sl-SI (generative)',
							'Fenrir sr-RS (generative)',
							'Fenrir sv-SE (generative)',
							'Fenrir sw-KE (generative)',
							'Fenrir ta-IN (generative)',
							'Fenrir te-IN (generative)',
							'Fenrir th-TH (generative)',
							'Fenrir tr-TR (generative)',
							'Fenrir uk-UA (generative)',
							'Fenrir ur-IN (generative)',
							'Fenrir vi-VN (generative)',
							'Fenrir yue-HK (generative)',
							'Fernanda (generative)',
							'Fernanda (neural)',
							'Fiamma (neural)',
							'Filiz',
							'Finn (neural)',
							'Fiorella (generative)',
							'Fitri (generative)',
							'Flavio (generative)',
							'Fleur (generative)',
							'Florian (generative)',
							'Francisca (neural)',
							'Freya (neural)',
							'Freya en-GB SX (generative)',
							'Freya wls SX (generative)',
							'Frida (generative)',
							'Fuaad',
							'Fujin (generative)',
							'Gabriela (beta)',
							'Gabrijela (neural)',
							'Gadis (neural)',
							'Gagan (neural)',
							'Ganesh (beta)',
							'Gemma (generative)',
							'Genevieve fr-CA SX (generative)',
							'Geraint',
							'Gerardo (neural)',
							'Gergana (generative)',
							'Gianna (beta)',
							'Gianni (neural)',
							'Gilang id-ID SX (generative)',
							'Gilang ms-MY SX (generative)',
							'Gilang tl-PH SX (generative)',
							'Giorgio',
							'Giorgio (generative)',
							'Giovanna (neural)',
							'Giulia el-GR SX (generative)',
							'Giulia it-IT SX (generative)',
							'Giulia ro-RO SX (generative)',
							'Giuseppe (neural)',
							'Gizem (generative)',
							'Gloria (generative)',
							'Goda (generative)',
							'Gokul (generative)',
							'GookMin (neural)',
							'Grace en-US SX (generative)',
							'Gregor (generative)',
							'Gudrun (neural)',
							'Gunnar (neural)',
							'Gurpreet pa-IN SX (generative)',
							'Gustavo (generative)',
							'Guy (neural)',
							'Gwyneth',
							'Haley (generative)',
							'Hamed (neural)',
							'Hannah (generative)',
							'Hans',
							'Haoran (generative)',
							'Haoran cmn-cn SX (generative)',
							'Haoran zh-cn SX (generative)',
							'Harmonia (generative)',
							'Harri (neural)',
							'Hayato (generative)',
							'Hazel en-US SX (generative)',
							'Haziq (generative)',
							'Heather (generative)',
							'Hector (generative)',
							'Helena (generative)',
							'Henri (neural)',
							'Henriques (beta)',
							'Hera (generative)',
							'Hermes (generative)',
							'Hestia (generative)',
							'Hetal (generative)',
							'Hila (neural)',
							'Hillevi (neural)',
							'Himchan (beta)',
							'Hind ar-XA SX (generative)',
							'Hind ar-ma SX (generative)',
							'Hind az-AZ SX (generative)',
							'Hind fa-IR SX (generative)',
							'Hind he-IL SX (generative)',
							'Hind tr-TR SX (generative)',
							'HiuGaai (neural)',
							'HiuMaan (neural)',
							'Hoa (generative)',
							'HoaiMy (neural)',
							'Hollie (neural)',
							'HsiaoChen (neural)',
							'HsiaoYu (neural)',
							'Huang (beta)',
							'Hugo (generative)',
							'Humberto (neural)',
							'Huong th-TH SX (generative)',
							'Huong tl-PH SX (generative)',
							'Huong vi-VN SX (generative)',
							'Hussein (beta)',
							'Hyperion (generative)',
							'Hyunsu (neural)',
							'Hyunwoo (generative)',
							'Ida (generative)',
							'Idan',
							'Imelda (neural)',
							'Imogen en-GB SX (generative)',
							'Imogen wls SX (generative)',
							'InJoon (neural)',
							'Indah (beta)',
							'Ines',
							'Ingrid (neural)',
							'Ioana (generative)',
							'Irene (generative)',
							'Irene (neural)',
							'Iris (generative)',
							'Iris en-US SX (generative)',
							'Irma (neural)',
							'Isabella (neural)',
							'Iselin (neural)',
							'Ishrat (generative)',
							'Isla en-GB SX (generative)',
							'Isla wls SX (generative)',
							'Ivy',
							'Izanami (generative)',
							'Izzah (generative)',
							'Jacek',
							'Jacinda (beta)',
							'Jack (generative)',
							'Jack ar-XA SX (generative)',
							'Jack bg-BG SX (generative)',
							'Jack bn-IN SX (generative)',
							'Jack bs-ba SX (generative)',
							'Jack cs-CZ SX (generative)',
							'Jack da-DK SX (generative)',
							'Jack de-DE SX (generative)',
							'Jack el-GR SX (generative)',
							'Jack en-AU SX (generative)',
							'Jack en-GB SX (generative)',
							'Jack en-IN SX (generative)',
							'Jack en-US SX (generative)',
							'Jack es-ES SX (generative)',
							'Jack es-US SX (generative)',
							'Jack et-EE SX (generative)',
							'Jack fi-FI SX (generative)',
							'Jack fr-CA SX (generative)',
							'Jack fr-FR SX (generative)',
							'Jack gu-IN SX (generative)',
							'Jack he-IL SX (generative)',
							'Jack hi-IN SX (generative)',
							'Jack hr-HR SX (generative)',
							'Jack hu-HU SX (generative)',
							'Jack id-ID SX (generative)',
							'Jack it-IT SX (generative)',
							'Jack ja-JP SX (generative)',
							'Jack kn-IN SX (generative)',
							'Jack ko-KR SX (generative)',
							'Jack lt-LT SX (generative)',
							'Jack lv-LV SX (generative)',
							'Jack ml-IN SX (generative)',
							'Jack mr-IN SX (generative)',
							'Jack nl-BE SX (generative)',
							'Jack nl-NL SX (generative)',
							'Jack pa-IN SX (generative)',
							'Jack pl-PL SX (generative)',
							'Jack pt-BR SX (generative)',
							'Jack ro-RO SX (generative)',
							'Jack ru-RU SX (generative)',
							'Jack sk-SK SX (generative)',
							'Jack sl-SI SX (generative)',
							'Jack sr-RS SX (generative)',
							'Jack sv-SE SX (generative)',
							'Jack sw-KE SX (generative)',
							'Jack ta-IN SX (generative)',
							'Jack te-IN SX (generative)',
							'Jack th-TH SX (generative)',
							'Jack tr-TR SX (generative)',
							'Jack uk-UA SX (generative)',
							'Jack ur-IN SX (generative)',
							'Jack vi-VN SX (generative)',
							'Jacob (neural)',
							'Jacqueline (neural)',
							'Jaime (generative)',
							'Jakub (generative)',
							'Jamal (neural)',
							'Jan',
							'Jan (neural)',
							'Jane (neural)',
							'Janine (generative)',
							'Janus (generative)',
							'Jasna (generative)',
							'Jason (neural)',
							'Javier (generative)',
							'Javier ca SX (generative)',
							'Javier es-ES SX (generative)',
							'Javier es-US SX (generative)',
							'Javier eu-ES SX (generative)',
							'Javier gl-ES SX (generative)',
							'Jean (neural)',
							'Jennifer',
							'Jenny (neural)',
							'Jeppe (neural)',
							'Jeraldo (beta)',
							'Jerome (generative)',
							'Jerome (neural)',
							'JiMin (neural)',
							'Jian (generative)',
							'Jie (generative)',
							'Jignesh (generative)',
							'Jihoon ko-KR SX (generative)',
							'Jina (beta)',
							'Jiwoo ko-KR SX (generative)',
							'Joana (neural)',
							'Joanna',
							'Joanne (neural)',
							'Joey',
							'Jomar (generative)',
							'Jonas (neural)',
							'Jonas da-DK SX (generative)',
							'Jonas de-DE SX (generative)',
							'Jonas et-EE SX (generative)',
							'Jonas fi-FI SX (generative)',
							'Jonas nl-NL SX (generative)',
							'Jonas no SX (generative)',
							'Jonas sv-SE SX (generative)',
							'Jordi (generative)',
							'Jorge (neural)',
							'Josephine (neural)',
							'Josipa (generative)',
							'Judit (generative)',
							'Julien (generative)',
							'Julien fr-FR SX (generative)',
							'Julio (neural)',
							'Julius (generative)',
							'Juno (generative)',
							'Jupiter (generative)',
							'Juraj (generative)',
							'Justin',
							'Justyna (generative)',
							'Jyoti (generative)',
							'Kacper (generative)',
							'Kai (generative)',
							'Kalina (neural)',
							'Kara (generative)',
							'Karim ar-EG SX (generative)',
							'Karl',
							'Karthik ml-IN SX (generative)',
							'Karthik ta-IN SX (generative)',
							'Karthik te-IN SX (generative)',
							'Kasper (neural)',
							'Katja (generative)',
							'Katja (neural)',
							'Kavya (generative)',
							'Kavya bn-IN SX (generative)',
							'Kavya en-IN SX (generative)',
							'Kavya gu-IN SX (generative)',
							'Kavya hi-IN SX (generative)',
							'Kavya ur-IN SX (generative)',
							'Keita (neural)',
							'Kelsey (generative)',
							'Ken (neural)',
							'Kendra',
							'Kenji ar-XA SX (generative)',
							'Kenji bg-BG SX (generative)',
							'Kenji bn-IN SX (generative)',
							'Kenji bs-ba SX (generative)',
							'Kenji cs-CZ SX (generative)',
							'Kenji da-DK SX (generative)',
							'Kenji de-DE SX (generative)',
							'Kenji el-GR SX (generative)',
							'Kenji en-AU SX (generative)',
							'Kenji en-GB SX (generative)',
							'Kenji en-IN SX (generative)',
							'Kenji en-US SX (generative)',
							'Kenji es-ES SX (generative)',
							'Kenji es-US SX (generative)',
							'Kenji et-EE SX (generative)',
							'Kenji fi-FI SX (generative)',
							'Kenji fr-CA SX (generative)',
							'Kenji fr-FR SX (generative)',
							'Kenji gu-IN SX (generative)',
							'Kenji he-IL SX (generative)',
							'Kenji hi-IN SX (generative)',
							'Kenji hr-HR SX (generative)',
							'Kenji hu-HU SX (generative)',
							'Kenji id-ID SX (generative)',
							'Kenji it-IT SX (generative)',
							'Kenji ja-JP SX (generative)',
							'Kenji kn-IN SX (generative)',
							'Kenji ko-KR SX (generative)',
							'Kenji lt-LT SX (generative)',
							'Kenji lv-LV SX (generative)',
							'Kenji ml-IN SX (generative)',
							'Kenji mr-IN SX (generative)',
							'Kenji nl-BE SX (generative)',
							'Kenji nl-NL SX (generative)',
							'Kenji pa-IN SX (generative)',
							'Kenji pl-PL SX (generative)',
							'Kenji pt-BR SX (generative)',
							'Kenji ro-RO SX (generative)',
							'Kenji ru-RU SX (generative)',
							'Kenji sk-SK SX (generative)',
							'Kenji sl-SI SX (generative)',
							'Kenji sr-RS SX (generative)',
							'Kenji sv-SE SX (generative)',
							'Kenji sw-KE SX (generative)',
							'Kenji ta-IN SX (generative)',
							'Kenji te-IN SX (generative)',
							'Kenji th-TH SX (generative)',
							'Kenji tr-TR SX (generative)',
							'Kenji uk-UA SX (generative)',
							'Kenji ur-IN SX (generative)',
							'Kenji vi-VN SX (generative)',
							'Killian (neural)',
							'Kim (neural)',
							'Kimberly',
							'Kinga (generative)',
							'Kirsi (generative)',
							'Kirti (beta)',
							'Kit (generative)',
							'Klarissa (neural)',
							'Klaus (neural)',
							'Konrad (generative)',
							'Kore ar-XA (generative)',
							'Kore bg (generative)',
							'Kore bn-IN (generative)',
							'Kore cmn-CN (generative)',
							'Kore cs (generative)',
							'Kore da-DK (generative)',
							'Kore el-GR (generative)',
							'Kore en-IN (generative)',
							'Kore en-US (generative)',
							'Kore es-US (generative)',
							'Kore et-EE (generative)',
							'Kore fi-FI (generative)',
							'Kore fr-CA (generative)',
							'Kore gu-IN (generative)',
							'Kore he-IL (generative)',
							'Kore hi-IN (generative)',
							'Kore hr-HR (generative)',
							'Kore hu-HU (generative)',
							'Kore id-ID (generative)',
							'Kore kn-IN (generative)',
							'Kore ko-KR (generative)',
							'Kore lt-LT (generative)',
							'Kore lv-LV (generative)',
							'Kore ml-IN (generative)',
							'Kore mr-IN (generative)',
							'Kore nb-NO (generative)',
							'Kore nl-BE (generative)',
							'Kore pa-IN (generative)',
							'Kore pl-PL (generative)',
							'Kore pt-BR (generative)',
							'Kore ro-RO (generative)',
							'Kore ru-RU (generative)',
							'Kore sk-SK (generative)',
							'Kore sl-SI (generative)',
							'Kore sr-RS (generative)',
							'Kore sv-SE (generative)',
							'Kore sw-KE (generative)',
							'Kore ta-IN (generative)',
							'Kore te-IN (generative)',
							'Kore th-TH (generative)',
							'Kore tr-TR (generative)',
							'Kore uk-UA (generative)',
							'Kore ur-IN (generative)',
							'Kore vi-VN (generative)',
							'Kore yue-HK (generative)',
							'Kostas (generative)',
							'Kuanyu (generative)',
							'Laia (neural)',
							'Lana bs-ba SX (generative)',
							'Lara (generative)',
							'Larissa (neural)',
							'Larissa pt-BR SX (generative)',
							'Lars (generative)',
							'Layla ar-XA SX (generative)',
							'Layla az-AZ SX (generative)',
							'Layla fa-IR SX (generative)',
							'Layla he-IL SX (generative)',
							'Layla tr-TR SX (generative)',
							'Lea',
							'Leandro (generative)',
							'Leda (generative)',
							'Leda ar-XA (generative)',
							'Leda bg (generative)',
							'Leda bn-IN (generative)',
							'Leda cmn-CN (generative)',
							'Leda cs (generative)',
							'Leda da-DK (generative)',
							'Leda el-GR (generative)',
							'Leda en-IN (generative)',
							'Leda en-US (generative)',
							'Leda es-US (generative)',
							'Leda et-EE (generative)',
							'Leda fi-FI (generative)',
							'Leda fr-CA (generative)',
							'Leda gu-IN (generative)',
							'Leda he-IL (generative)',
							'Leda hi-IN (generative)',
							'Leda hr-HR (generative)',
							'Leda hu-HU (generative)',
							'Leda id-ID (generative)',
							'Leda kn-IN (generative)',
							'Leda ko-KR (generative)',
							'Leda lt-LT (generative)',
							'Leda lv-LV (generative)',
							'Leda ml-IN (generative)',
							'Leda mr-IN (generative)',
							'Leda nb-NO (generative)',
							'Leda nl-BE (generative)',
							'Leda pa-IN (generative)',
							'Leda pl-PL (generative)',
							'Leda pt-BR (generative)',
							'Leda ro-RO (generative)',
							'Leda ru-RU (generative)',
							'Leda sk-SK (generative)',
							'Leda sl-SI (generative)',
							'Leda sr-RS (generative)',
							'Leda sv-SE (generative)',
							'Leda sw-KE (generative)',
							'Leda ta-IN (generative)',
							'Leda te-IN (generative)',
							'Leda th-TH (generative)',
							'Leda tr-TR (generative)',
							'Leda uk-UA (generative)',
							'Leda ur-IN (generative)',
							'Leda vi-VN (generative)',
							'Leda yue-HK (generative)',
							'Leela (beta)',
							'Leila (neural)',
							'Lena da-DK SX (generative)',
							'Lena de-DE SX (generative)',
							'Lena et-EE SX (generative)',
							'Lena fi-FI SX (generative)',
							'Lena nl-NL SX (generative)',
							'Lena no SX (generative)',
							'Lena sv-SE SX (generative)',
							'Leni (neural)',
							'Leonie (generative)',
							'Leticia (neural)',
							'Lia (neural)',
							'Liam (neural)',
							'Libby (neural)',
							'Liberto (neural)',
							'Lien (beta)',
							'Liezel (generative)',
							'Lijuan (generative)',
							'Lin (beta)',
							'Linda',
							'Linh th-TH SX (generative)',
							'Linh tl-PH SX (generative)',
							'Linh vi-VN SX (generative)',
							'Lisandro (neural)',
							'Liu (beta)',
							'Liv',
							'Livia (generative)',
							'Logan en-US SX (generative)',
							'Lotte',
							'Lotte (generative)',
							'Louisa (neural)',
							'Luciano (generative)',
							'Luciano (neural)',
							'Ludvig (generative)',
							'Lukas (neural)',
							'Luna (generative)',
							'Lupe',
							'Luuk (generative)',
							'Maarten (neural)',
							'Madhur (neural)',
							'Madhura mr-IN SX (generative)',
							'Madina (neural)',
							'Mads',
							'Maeve (generative)',
							'Magdalena (generative)',
							'Mai (beta)',
							'Mai th-TH SX (generative)',
							'Mai tl-PH SX (generative)',
							'Mai vi-VN SX (generative)',
							'Maia (generative)',
							'Maja',
							'Maja (neural)',
							'Mamun (generative)',
							'Manjunath (generative)',
							'Manlok (generative)',
							'Manohar (neural)',
							'Manon fr-FR SX (generative)',
							'Manuela (neural)',
							'Marcelo (generative)',
							'Marcia (generative)',
							'Marco el-GR SX (generative)',
							'Marco it-IT SX (generative)',
							'Marco ro-RO SX (generative)',
							'Marcus (generative)',
							'Marek (neural)',
							'Mariana (generative)',
							'Mariana es-co SX (generative)',
							'Marina (neural)',
							'Marlene',
							'Mars (generative)',
							'Marta (generative)',
							'Marta ca SX (generative)',
							'Marta es-ES SX (generative)',
							'Marta es-US SX (generative)',
							'Marta eu-ES SX (generative)',
							'Marta gl-ES SX (generative)',
							'Martin (generative)',
							'Mateus (generative)',
							'Mathieu',
							'Mathieu (generative)',
							'Matilde pt-pt SX (generative)',
							'Matteo (generative)',
							'Matthew',
							'Mattias (neural)',
							'Maurice (neural)',
							'Mauricio (generative)',
							'Maxim',
							'Maya ar-XA SX (generative)',
							'Maya bg-BG SX (generative)',
							'Maya bn-IN SX (generative)',
							'Maya bs-ba SX (generative)',
							'Maya cs-CZ SX (generative)',
							'Maya da-DK SX (generative)',
							'Maya de-DE SX (generative)',
							'Maya el-GR SX (generative)',
							'Maya en-AU SX (generative)',
							'Maya en-GB SX (generative)',
							'Maya en-IN SX (generative)',
							'Maya en-US SX (generative)',
							'Maya es-ES SX (generative)',
							'Maya es-US SX (generative)',
							'Maya et-EE SX (generative)',
							'Maya fi-FI SX (generative)',
							'Maya fr-CA SX (generative)',
							'Maya fr-FR SX (generative)',
							'Maya gu-IN SX (generative)',
							'Maya he-IL SX (generative)',
							'Maya hi-IN SX (generative)',
							'Maya hr-HR SX (generative)',
							'Maya hu-HU SX (generative)',
							'Maya id-ID SX (generative)',
							'Maya it-IT SX (generative)',
							'Maya ja-JP SX (generative)',
							'Maya kn-IN SX (generative)',
							'Maya ko-KR SX (generative)',
							'Maya lt-LT SX (generative)',
							'Maya lv-LV SX (generative)',
							'Maya ml-IN SX (generative)',
							'Maya mr-IN SX (generative)',
							'Maya nl-BE SX (generative)',
							'Maya nl-NL SX (generative)',
							'Maya pa-IN SX (generative)',
							'Maya pl-PL SX (generative)',
							'Maya pt-BR SX (generative)',
							'Maya ro-RO SX (generative)',
							'Maya ru-RU SX (generative)',
							'Maya sk-SK SX (generative)',
							'Maya sl-SI SX (generative)',
							'Maya sr-RS SX (generative)',
							'Maya sv-SE SX (generative)',
							'Maya sw-KE SX (generative)',
							'Maya ta-IN SX (generative)',
							'Maya te-IN SX (generative)',
							'Maya th-TH SX (generative)',
							'Maya tr-TR SX (generative)',
							'Maya uk-UA SX (generative)',
							'Maya ur-IN SX (generative)',
							'Maya vi-VN SX (generative)',
							'Mayu (neural)',
							'Meena (generative)',
							'Meena ml-IN SX (generative)',
							'Meena ta-IN SX (generative)',
							'Meena te-IN SX (generative)',
							'Meera ar-XA SX (generative)',
							'Meera bg-BG SX (generative)',
							'Meera bn-IN SX (generative)',
							'Meera bs-ba SX (generative)',
							'Meera cs-CZ SX (generative)',
							'Meera da-DK SX (generative)',
							'Meera de-DE SX (generative)',
							'Meera el-GR SX (generative)',
							'Meera en-AU SX (generative)',
							'Meera en-GB SX (generative)',
							'Meera en-IN SX (generative)',
							'Meera en-US SX (generative)',
							'Meera es-ES SX (generative)',
							'Meera es-US SX (generative)',
							'Meera et-EE SX (generative)',
							'Meera fi-FI SX (generative)',
							'Meera fr-CA SX (generative)',
							'Meera fr-FR SX (generative)',
							'Meera gu-IN SX (generative)',
							'Meera he-IL SX (generative)',
							'Meera hi-IN SX (generative)',
							'Meera hr-HR SX (generative)',
							'Meera hu-HU SX (generative)',
							'Meera id-ID SX (generative)',
							'Meera it-IT SX (generative)',
							'Meera ja-JP SX (generative)',
							'Meera kn-IN SX (generative)',
							'Meera ko-KR SX (generative)',
							'Meera lt-LT SX (generative)',
							'Meera lv-LV SX (generative)',
							'Meera ml-IN SX (generative)',
							'Meera mr-IN SX (generative)',
							'Meera nl-BE SX (generative)',
							'Meera nl-NL SX (generative)',
							'Meera pa-IN SX (generative)',
							'Meera pl-PL SX (generative)',
							'Meera pt-BR SX (generative)',
							'Meera ro-RO SX (generative)',
							'Meera ru-RU SX (generative)',
							'Meera sk-SK SX (generative)',
							'Meera sl-SI SX (generative)',
							'Meera sr-RS SX (generative)',
							'Meera sv-SE SX (generative)',
							'Meera sw-KE SX (generative)',
							'Meera ta-IN SX (generative)',
							'Meera te-IN SX (generative)',
							'Meera th-TH SX (generative)',
							'Meera tr-TR SX (generative)',
							'Meera uk-UA SX (generative)',
							'Meera ur-IN SX (generative)',
							'Meera vi-VN SX (generative)',
							'Meghan (generative)',
							'Mehmet (generative)',
							'Meilin zh-cn SX (generative)',
							'Meira',
							'Melia (generative)',
							'Mia',
							'Michelle (neural)',
							'Midhun (neural)',
							'Miguel',
							'Miguel (generative)',
							'Mihaela (generative)',
							'Mikyung (generative)',
							'Miles (generative)',
							'Minerva (generative)',
							'Ming',
							'Minh (generative)',
							'Minho (beta)',
							'Minjun (generative)',
							'Minjun ko-KR SX (generative)',
							'Mizuki',
							'Mohan (neural)',
							'Mohan kn-IN SX (generative)',
							'Monica (neural)',
							'Monique (generative)',
							'Moritz (generative)',
							'Mouna (neural)',
							'Nadine (generative)',
							'Naja',
							'NamMinh (neural)',
							'Namratha (beta)',
							'Nanami (neural)',
							'Nancy (neural)',
							'Naoki (neural)',
							'Natalia',
							'Natasha (neural)',
							'Natchaya (beta)',
							'Naveen (generative)',
							'Neerja (neural)',
							'Neil (neural)',
							'Neptune (generative)',
							'Neringa (generative)',
							'Nestor (generative)',
							'Nestoras (neural)',
							'Nia (neural)',
							'Nicolau (neural)',
							'Nicole',
							'Niels (generative)',
							'Nigel en-GB SX (generative)',
							'Nigel wls SX (generative)',
							'Nijat',
							'Nikhil (generative)',
							'Nil (neural)',
							'Nina en-GB SX (generative)',
							'Nina wls SX (generative)',
							'Niranjan (neural)',
							'Nisha bn-IN SX (generative)',
							'Nisha en-IN SX (generative)',
							'Nisha gu-IN SX (generative)',
							'Nisha hi-IN SX (generative)',
							'Nisha ur-IN SX (generative)',
							'Niwat (neural)',
							'Noah (neural)',
							'Noel (generative)',
							'Noemi (neural)',
							'Noora (neural)',
							'Nora en-US SX (generative)',
							'Nozomi (generative)',
							'Nuria (neural)',
							'Nurin',
							'Nurul (beta)',
							'Odysseus (generative)',
							'Oliver (neural)',
							'Oliver ar-XA SX (generative)',
							'Oliver bg-BG SX (generative)',
							'Oliver bn-IN SX (generative)',
							'Oliver bs-ba SX (generative)',
							'Oliver cs-CZ SX (generative)',
							'Oliver da-DK SX (generative)',
							'Oliver de-DE SX (generative)',
							'Oliver el-GR SX (generative)',
							'Oliver en-AU SX (generative)',
							'Oliver en-GB SX (generative)',
							'Oliver en-IN SX (generative)',
							'Oliver en-US SX (generative)',
							'Oliver es-ES SX (generative)',
							'Oliver es-US SX (generative)',
							'Oliver et-EE SX (generative)',
							'Oliver fi-FI SX (generative)',
							'Oliver fr-CA SX (generative)',
							'Oliver fr-FR SX (generative)',
							'Oliver gu-IN SX (generative)',
							'Oliver he-IL SX (generative)',
							'Oliver hi-IN SX (generative)',
							'Oliver hr-HR SX (generative)',
							'Oliver hu-HU SX (generative)',
							'Oliver id-ID SX (generative)',
							'Oliver it-IT SX (generative)',
							'Oliver ja-JP SX (generative)',
							'Oliver kn-IN SX (generative)',
							'Oliver ko-KR SX (generative)',
							'Oliver lt-LT SX (generative)',
							'Oliver lv-LV SX (generative)',
							'Oliver ml-IN SX (generative)',
							'Oliver mr-IN SX (generative)',
							'Oliver nl-BE SX (generative)',
							'Oliver nl-NL SX (generative)',
							'Oliver pa-IN SX (generative)',
							'Oliver pl-PL SX (generative)',
							'Oliver pt-BR SX (generative)',
							'Oliver ro-RO SX (generative)',
							'Oliver ru-RU SX (generative)',
							'Oliver sk-SK SX (generative)',
							'Oliver sl-SI SX (generative)',
							'Oliver sr-RS SX (generative)',
							'Oliver sv-SE SX (generative)',
							'Oliver sw-KE SX (generative)',
							'Oliver ta-IN SX (generative)',
							'Oliver te-IN SX (generative)',
							'Oliver th-TH SX (generative)',
							'Oliver tr-TR SX (generative)',
							'Oliver uk-UA SX (generative)',
							'Oliver ur-IN SX (generative)',
							'Oliver vi-VN SX (generative)',
							'Olivia (generative)',
							'Olivia (neural)',
							'Ophelia (generative)',
							'Orion (generative)',
							'Orpheus (generative)',
							'Orus ar-XA (generative)',
							'Orus bg (generative)',
							'Orus bn-IN (generative)',
							'Orus cmn-CN (generative)',
							'Orus cs (generative)',
							'Orus da-DK (generative)',
							'Orus el-GR (generative)',
							'Orus en-IN (generative)',
							'Orus en-US (generative)',
							'Orus es-US (generative)',
							'Orus et-EE (generative)',
							'Orus fi-FI (generative)',
							'Orus fr-CA (generative)',
							'Orus gu-IN (generative)',
							'Orus he-IL (generative)',
							'Orus hi-IN (generative)',
							'Orus hr-HR (generative)',
							'Orus hu-HU (generative)',
							'Orus id-ID (generative)',
							'Orus kn-IN (generative)',
							'Orus ko-KR (generative)',
							'Orus lt-LT (generative)',
							'Orus lv-LV (generative)',
							'Orus ml-IN (generative)',
							'Orus mr-IN (generative)',
							'Orus nb-NO (generative)',
							'Orus nl-BE (generative)',
							'Orus pa-IN (generative)',
							'Orus pl-PL (generative)',
							'Orus pt-BR (generative)',
							'Orus ro-RO (generative)',
							'Orus ru-RU (generative)',
							'Orus sk-SK (generative)',
							'Orus sl-SI (generative)',
							'Orus sr-RS (generative)',
							'Orus sv-SE (generative)',
							'Orus sw-KE (generative)',
							'Orus ta-IN (generative)',
							'Orus te-IN (generative)',
							'Orus th-TH (generative)',
							'Orus tr-TR (generative)',
							'Orus uk-UA (generative)',
							'Orus ur-IN (generative)',
							'Orus vi-VN (generative)',
							'Orus yue-HK (generative)',
							'Oskar (generative)',
							'Osman (neural)',
							'Ostap (neural)',
							'Owen en-AU SX (generative)',
							'Paige (generative)',
							'Pallavi (generative)',
							'Pallavi (neural)',
							'Palmira (neural)',
							'Paloma (neural)',
							'Pandora (generative)',
							'Paola (generative)',
							'Patricia (generative)',
							'Paulina es-419 SX (generative)',
							'Pavan (generative)',
							'Pedro (generative)',
							'Pelayo (neural)',
							'Penelope',
							'Pernille (generative)',
							'Pernille (neural)',
							'Perseo (generative)',
							'Petra (neural)',
							'Phoebe (generative)',
							'Pierina (neural)',
							'Pierre (generative)',
							'Pilar (generative)',
							'Pluto (generative)',
							'Polina (neural)',
							'Pontus (generative)',
							'Pooja (generative)',
							'Poppy en-GB SX (generative)',
							'Poppy wls SX (generative)',
							'Prabhat (neural)',
							'Prachi (generative)',
							'Pratik (generative)',
							'Premwadee (neural)',
							'Priya (generative)',
							'Priya ar-XA SX (generative)',
							'Priya bg-BG SX (generative)',
							'Priya bn-IN SX (generative)',
							'Priya bs-ba SX (generative)',
							'Priya cs-CZ SX (generative)',
							'Priya da-DK SX (generative)',
							'Priya de-DE SX (generative)',
							'Priya el-GR SX (generative)',
							'Priya en-AU SX (generative)',
							'Priya en-GB SX (generative)',
							'Priya en-IN SX (generative)',
							'Priya en-US SX (generative)',
							'Priya es-ES SX (generative)',
							'Priya es-US SX (generative)',
							'Priya et-EE SX (generative)',
							'Priya fi-FI SX (generative)',
							'Priya fr-CA SX (generative)',
							'Priya fr-FR SX (generative)',
							'Priya gu-IN SX (generative)',
							'Priya he-IL SX (generative)',
							'Priya hi-IN SX (generative)',
							'Priya hr-HR SX (generative)',
							'Priya hu-HU SX (generative)',
							'Priya id-ID SX (generative)',
							'Priya it-IT SX (generative)',
							'Priya ja-JP SX (generative)',
							'Priya kn-IN SX (generative)',
							'Priya ko-KR SX (generative)',
							'Priya lt-LT SX (generative)',
							'Priya lv-LV SX (generative)',
							'Priya ml-IN SX (generative)',
							'Priya mr-IN SX (generative)',
							'Priya nl-BE SX (generative)',
							'Priya nl-NL SX (generative)',
							'Priya pa-IN SX (generative)',
							'Priya pl-PL SX (generative)',
							'Priya pt-BR SX (generative)',
							'Priya ro-RO SX (generative)',
							'Priya ru-RU SX (generative)',
							'Priya sk-SK SX (generative)',
							'Priya sl-SI SX (generative)',
							'Priya sr-RS SX (generative)',
							'Priya sv-SE SX (generative)',
							'Priya sw-KE SX (generative)',
							'Priya ta-IN SX (generative)',
							'Priya te-IN SX (generative)',
							'Priya th-TH SX (generative)',
							'Priya tr-TR SX (generative)',
							'Priya uk-UA SX (generative)',
							'Priya ur-IN SX (generative)',
							'Priya vi-VN SX (generative)',
							'Quan (beta)',
							'Rafael (generative)',
							'Rafiki (neural)',
							'Rahul (generative)',
							'Rajan ml-IN SX (generative)',
							'Rajan ta-IN SX (generative)',
							'Rajan te-IN SX (generative)',
							'Rajesh (generative)',
							'Ralf (neural)',
							'Raquel (neural)',
							'Rasmus (generative)',
							'Raveena',
							'Ravi (generative)',
							'Rehema (neural)',
							'Reid en-US SX (generative)',
							'Renata (neural)',
							'Renato (generative)',
							'Revati',
							'Reza (beta)',
							'Rhea (generative)',
							'Ricardo',
							'Ricardo (generative)',
							'Rikke (generative)',
							'Rina ja-JP SX (generative)',
							'Rinaldo (neural)',
							'Ritu (generative)',
							'Rizky (generative)',
							'Rizky id-ID SX (generative)',
							'Rizky ms-MY SX (generative)',
							'Rizky tl-PH SX (generative)',
							'Roberto (generative)',
							'Rocco (generative)',
							'Rodrigo (generative)',
							'Roger (neural)',
							'Rohan en-IN SX (generative)',
							'Rok (neural)',
							'Rolf (generative)',
							'Roman (generative)',
							'Ruben',
							'Ruben (generative)',
							'Ruby en-AU SX (generative)',
							'Rufus (generative)',
							'Rui pt-pt SX (generative)',
							'Russell',
							'Ryan (neural)',
							'Sabbir (generative)',
							'Sadaltager ar-XA (generative)',
							'Sadaltager bg (generative)',
							'Sadaltager bn-IN (generative)',
							'Sadaltager cmn-CN (generative)',
							'Sadaltager cs (generative)',
							'Sadaltager da-DK (generative)',
							'Sadaltager el-GR (generative)',
							'Sadaltager en-IN (generative)',
							'Sadaltager en-US (generative)',
							'Sadaltager es-US (generative)',
							'Sadaltager et-EE (generative)',
							'Sadaltager fi-FI (generative)',
							'Sadaltager fr-CA (generative)',
							'Sadaltager gu-IN (generative)',
							'Sadaltager he-IL (generative)',
							'Sadaltager hi-IN (generative)',
							'Sadaltager hr-HR (generative)',
							'Sadaltager hu-HU (generative)',
							'Sadaltager id-ID (generative)',
							'Sadaltager kn-IN (generative)',
							'Sadaltager ko-KR (generative)',
							'Sadaltager lt-LT (generative)',
							'Sadaltager lv-LV (generative)',
							'Sadaltager ml-IN (generative)',
							'Sadaltager mr-IN (generative)',
							'Sadaltager nb-NO (generative)',
							'Sadaltager nl-BE (generative)',
							'Sadaltager pa-IN (generative)',
							'Sadaltager pl-PL (generative)',
							'Sadaltager pt-BR (generative)',
							'Sadaltager ro-RO (generative)',
							'Sadaltager ru-RU (generative)',
							'Sadaltager sk-SK (generative)',
							'Sadaltager sl-SI (generative)',
							'Sadaltager sr-RS (generative)',
							'Sadaltager sv-SE (generative)',
							'Sadaltager sw-KE (generative)',
							'Sadaltager ta-IN (generative)',
							'Sadaltager te-IN (generative)',
							'Sadaltager th-TH (generative)',
							'Sadaltager tr-TR (generative)',
							'Sadaltager uk-UA (generative)',
							'Sadaltager ur-IN (generative)',
							'Sadaltager vi-VN (generative)',
							'Sadaltager yue-HK (generative)',
							'Salli',
							'Salma (neural)',
							'Samantha (beta)',
							'Sander (generative)',
							'Sanne (generative)',
							'Sapna (neural)',
							'Sara (neural)',
							'Sardor (neural)',
							'Saturn (generative)',
							'Saul (neural)',
							'Sayaka (generative)',
							'Sayan (beta)',
							'Sean (generative)',
							'Selena (generative)',
							'Selene (generative)',
							'Selma (neural)',
							'SeoHyeon (neural)',
							'Seojun ko-KR SX (generative)',
							'Seoyeon',
							'Seraphina (neural)',
							'Sergio ca SX (generative)',
							'Sergio es-ES SX (generative)',
							'Sergio es-US SX (generative)',
							'Sergio eu-ES SX (generative)',
							'Sergio gl-ES SX (generative)',
							'Serkan (generative)',
							'Shakir (neural)',
							'Sharon (generative)',
							'Shashank (beta)',
							'Shiori (neural)',
							'Shreya (generative)',
							'Shruti (beta)',
							'Shruti (neural)',
							'Shufen (generative)',
							'Shuvo (generative)',
							'Sienna (generative)',
							'Signe (generative)',
							'Silje (generative)',
							'Silvia (generative)',
							'Sirio (generative)',
							'Sneha (generative)',
							'Sobhana (neural)',
							'Sofia (generative)',
							'Sofie (neural)',
							'Solomiya (generative)',
							'Sonia (neural)',
							'Sonja (generative)',
							'Soojin (generative)',
							'SoonBok (neural)',
							'Sophia (beta)',
							'Sota ja-JP SX (generative)',
							'Sowmya (generative)',
							'Sravani (generative)',
							'Srecko (neural)',
							'Stefan da-DK SX (generative)',
							'Stefan de-DE SX (generative)',
							'Stefan et-EE SX (generative)',
							'Stefan fi-FI SX (generative)',
							'Stefan nl-NL SX (generative)',
							'Stefan no SX (generative)',
							'Stefan sv-SE SX (generative)',
							'Stefano (generative)',
							'Steffan (neural)',
							'Sumaiya (generative)',
							'Sumi (beta)',
							'SunHi (neural)',
							'Sungmin (generative)',
							'Sunita (generative)',
							'Sushmita (beta)',
							'Sven (generative)',
							'Svetlana (neural)',
							'Swara (neural)',
							'Sylvie (neural)',
							'Takumi',
							'Tamas (neural)',
							'Tanishaa (neural)',
							'Tanja (neural)',
							'Tanner (generative)',
							'Tatyana',
							'Teemu (generative)',
							'Teguh (generative)',
							'Teo (neural)',
							'Thalia (generative)',
							'Thalita (neural)',
							'Theia (generative)',
							'Thiago pt-BR SX',
							'Thierry (generative)',
							'Thierry (neural)',
							'Thomas (neural)',
							'Tibor (generative)',
							'Tim (neural)',
							'Tina (neural)',
							'Tobias (generative)',
							'Tobias da-DK SX (generative)',
							'Tobias de-DE SX (generative)',
							'Tobias et-EE SX (generative)',
							'Tobias fi-FI SX (generative)',
							'Tobias nl-NL SX (generative)',
							'Tobias no SX (generative)',
							'Tobias sv-SE SX (generative)',
							'Tomas (generative)',
							'Tomas (neural)',
							'Tony (neural)',
							'Triana (neural)',
							'Triin (generative)',
							'Trisha (generative)',
							'Tuan (beta)',
							'Tunde af-ZA SX (generative)',
							'Tunde sw-KE SX (generative)',
							'Ulyana',
							'Usman (generative)',
							'Uzma (neural)',
							'Uzume (generative)',
							'Valentina (generative)',
							'Valentina es-419 SX (generative)',
							'Valeria el-GR SX (generative)',
							'Valeria it-IT SX (generative)',
							'Valeria ro-RO SX (generative)',
							'Valerio (generative)',
							'Valerio (neural)',
							'Valluvar (neural)',
							'Vani ml-IN SX (generative)',
							'Vani ta-IN SX (generative)',
							'Vani te-IN SX (generative)',
							'Vedran (generative)',
							'Veerle (generative)',
							'Vegard (generative)',
							'Vera (neural)',
							'Verena (generative)',
							'Veronique (generative)',
							'Vesta (generative)',
							'Vicki',
							'Victoria ar-XA SX (generative)',
							'Victoria bg-BG SX (generative)',
							'Victoria bn-IN SX (generative)',
							'Victoria bs-ba SX (generative)',
							'Victoria cs-CZ SX (generative)',
							'Victoria da-DK SX (generative)',
							'Victoria de-DE SX (generative)',
							'Victoria el-GR SX (generative)',
							'Victoria en-AU SX (generative)',
							'Victoria en-GB SX (generative)',
							'Victoria en-IN SX (generative)',
							'Victoria en-US SX (generative)',
							'Victoria es-ES SX (generative)',
							'Victoria es-US SX (generative)',
							'Victoria et-EE SX (generative)',
							'Victoria fi-FI SX (generative)',
							'Victoria fr-CA SX (generative)',
							'Victoria fr-FR SX (generative)',
							'Victoria gu-IN SX (generative)',
							'Victoria he-IL SX (generative)',
							'Victoria hi-IN SX (generative)',
							'Victoria hr-HR SX (generative)',
							'Victoria hu-HU SX (generative)',
							'Victoria id-ID SX (generative)',
							'Victoria it-IT SX (generative)',
							'Victoria ja-JP SX (generative)',
							'Victoria kn-IN SX (generative)',
							'Victoria ko-KR SX (generative)',
							'Victoria lt-LT SX (generative)',
							'Victoria lv-LV SX (generative)',
							'Victoria ml-IN SX (generative)',
							'Victoria mr-IN SX (generative)',
							'Victoria nl-BE SX (generative)',
							'Victoria nl-NL SX (generative)',
							'Victoria pa-IN SX (generative)',
							'Victoria pl-PL SX (generative)',
							'Victoria pt-BR SX (generative)',
							'Victoria ro-RO SX (generative)',
							'Victoria ru-RU SX (generative)',
							'Victoria sk-SK SX (generative)',
							'Victoria sl-SI SX (generative)',
							'Victoria sr-RS SX (generative)',
							'Victoria sv-SE SX (generative)',
							'Victoria sw-KE SX (generative)',
							'Victoria ta-IN SX (generative)',
							'Victoria te-IN SX (generative)',
							'Victoria th-TH SX (generative)',
							'Victoria tr-TR SX (generative)',
							'Victoria uk-UA SX (generative)',
							'Victoria ur-IN SX (generative)',
							'Victoria vi-VN SX (generative)',
							'Victoria wls SX (generative)',
							'Vijay (beta)',
							'Vikram (generative)',
							'Viktoria (generative)',
							'Viktoria (neural)',
							'Vincenzo (generative)',
							'Vinicius pt-BR SX (generative)',
							'Vinoth (generative)',
							'Vishnu (beta)',
							'Vito (generative)',
							'Vitoria',
							'Vivienne (neural)',
							'Vlasta (neural)',
							'Wade (generative)',
							'Wahyu id-ID SX (generative)',
							'Wahyu ms-MY SX (generative)',
							'Wahyu tl-PH SX (generative)',
							'WanLung (neural)',
							'Wang (beta)',
							'Wei cmn-cn SX (generative)',
							'Wenbo (generative)',
							'Wenjing (generative)',
							'Wes (generative)',
							'William (neural)',
							'Wilma (generative)',
							'Xiaochen (neural)',
							'Xiaohan (neural)',
							'Xiaomeng (neural)',
							'Xiaomo (neural)',
							'Xiaoqiu (neural)',
							'Xiaorou (neural)',
							'Xiaorui (neural)',
							'Xiaoxiao (neural)',
							'Xiaoyan (neural)',
							'Xiaoyi (neural)',
							'Xiaozhen (neural)',
							'Ximena (neural)',
							'Yago (neural)',
							'Yana be-BY SX (generative)',
							'Yana bg-BG SX (generative)',
							'Yana bs-ba SX (generative)',
							'Yana cs-CZ SX (generative)',
							'Yana et-EE SX (generative)',
							'Yana fi-FI SX (generative)',
							'Yana hr-HR SX (generative)',
							'Yana hu-HU SX (generative)',
							'Yana kk-KZ SX (generative)',
							'Yana lt-LT SX (generative)',
							'Yana lv-LV SX (generative)',
							'Yana mk-MK SX (generative)',
							'Yana pl-PL SX (generative)',
							'Yana ru-RU SX (generative)',
							'Yana sk-SK SX (generative)',
							'Yana sl-SI SX (generative)',
							'Yana sq-AL SX (generative)',
							'Yana sr-RS SX (generative)',
							'Yana uk-UA SX (generative)',
							'Yannick (generative)',
							'Yara (neural)',
							'Yasmin (neural)',
							'Yasmine (generative)',
							'Yawen (generative)',
							'Yosef',
							'Yousef ar-XA SX (generative)',
							'Ysabel (generative)',
							'YuJin (neural)',
							'YunJhe (neural)',
							'Yunfeng (neural)',
							'Yunhao (neural)',
							'Yunjian (neural)',
							'Yunjie (neural)',
							'Yunxi (neural)',
							'Yunxia (neural)',
							'Yunyang (neural)',
							'Yunye (neural)',
							'Yunze (neural)',
							'Yuting (generative)',
							'Yuto ja-JP SX (generative)',
							'Yves (neural)',
							'Yvette (neural)',
							'Yvonne (generative)',
							'Zariyah (neural)',
							'Zeina',
							'Zeus (generative)',
							'Zeynep (generative)',
							'Zhang (beta)',
							'Zhen (generative)',
							'Zhiyu',
							'Zihan cmn-cn SX (generative)',
							'Zihan zh-cn SX (generative)',
							'Zofia (neural)',
							'Zuri (neural)',
							'Zuzanna (generative)',
						])
						.optional(),
				})
				.optional(),
		}),
	}),
	'voice.stopPlayingFileOnDialog': z.strictObject({
		dialogId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'voice.startRecordingOnDialog': z.strictObject({
		dialogId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			recordingType: z.enum(['AUDIO', 'AUDIO_AND_VIDEO']),
			dialogComposition: z
				.strictObject({ enabled: z.boolean().optional() })
				.optional(),
			customData: z.record(z.string(), z.json()).optional(),
			filePrefix: z.string().min(1).optional(),
			videoRecordingQuality: z.enum(['HIGH', 'STANDARD']).optional(),
		}),
	}),
	'voice.stopRecordingOnDialog': z.strictObject({
		dialogId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'voice.transferAcceptOnDialog': z.strictObject({
		dialogId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			targetCallRequest: z.strictObject({
				endpoint: z
					.looseObject({
						type: z
							.enum([
								'PHONE',
								'SIP',
								'WEBRTC',
								'VIBER',
								'WHATSAPP',
								'WEBSOCKET',
							])
							.optional(),
					})
					.optional(),
				from: z.string().min(1).optional(),
				fromDisplayName: z.string().min(1).optional(),
				connectTimeout: z.number().int().optional(),
				machineDetection: z
					.strictObject({
						enabled: z.boolean(),
						messageDetectionTimeout: z.number().int().optional(),
						detectionTime: z.number().optional(),
					})
					.optional(),
				customData: z.record(z.string(), z.json()).optional(),
			}),
			recording: z
				.strictObject({
					recordingType: z.enum(['AUDIO', 'AUDIO_AND_VIDEO']),
					dialogComposition: z
						.strictObject({ enabled: z.boolean().optional() })
						.optional(),
					customData: z.record(z.string(), z.json()).optional(),
					filePrefix: z.string().min(1).optional(),
					videoRecordingQuality: z.enum(['HIGH', 'STANDARD']).optional(),
				})
				.optional(),
			maxDuration: z.number().int().optional(),
			propagationOptions: z
				.strictObject({
					childCallHangup: z.boolean().optional(),
					childCallRinging: z.boolean().optional(),
					ringbackGeneration: z
						.strictObject({ enabled: z.boolean().optional() })
						.optional(),
				})
				.optional(),
			finalizeTransferOnFailure: z.boolean().optional(),
		}),
	}),
	'voice.transferRejectOnDialog': z.strictObject({
		dialogId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'numbers.resendMailBrandAuth': z.strictObject({
		brandId: z.union([z.string().min(1), z.number().int().transform(String)]),
	}),
	'people.updateCompanyWithSettings': z.strictObject({
		id: z
			.union([
				z.number().int(),
				z
					.string()
					.regex(/^[0-9]+$/)
					.transform(Number),
			])
			.optional(),
		externalId: z
			.union([z.string().min(1), z.number().int().transform(String)])
			.optional(),
		name: z.string().min(1).optional(),
		domain: z.string().min(1).optional(),
		replaceTags: z.boolean().optional(),
		replaceDomains: z.boolean().optional(),
		body: z.strictObject({
			accountManager: z.string().min(1).optional(),
			country: z.string().min(1).optional(),
			customAttributes: z.record(z.string(), z.json()).optional(),
			customerStage: z.string().min(1).optional(),
			domains: z.array(z.string().min(1)).optional(),
			externalId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			industry: z.string().min(1).optional(),
			name: z.string().min(1).optional(),
			notes: z.string().min(1).optional(),
			region: z.string().min(1).optional(),
			segment: z.string().min(1).optional(),
			serviceData: z.record(z.string(), z.json()).optional(),
			tags: z.array(z.string().min(1)).optional(),
			vatNumber: z.string().min(1).optional(),
		}),
	}),
	'twoFactor.createApplicationWithSettings': z.strictObject({
		body: z.strictObject({
			configuration: z
				.strictObject({
					allowMultiplePinVerifications: z.boolean().optional(),
					pinAttempts: z.number().int().optional(),
					pinTimeToLive: z.string().min(1).optional(),
					sendPinPerApplicationLimit: z.string().min(1).optional(),
					sendPinPerPhoneNumberLimit: z.string().min(1).optional(),
					verifyPinLimit: z.string().min(1).optional(),
				})
				.optional(),
			enabled: z.boolean().optional(),
			name: z.string().min(1),
		}),
	}),
	'twoFactor.updateApplicationWithSettings': z.strictObject({
		appId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({
			configuration: z
				.strictObject({
					allowMultiplePinVerifications: z.boolean().optional(),
					pinAttempts: z.number().int().optional(),
					pinTimeToLive: z.string().min(1).optional(),
					sendPinPerApplicationLimit: z.string().min(1).optional(),
					sendPinPerPhoneNumberLimit: z.string().min(1).optional(),
					verifyPinLimit: z.string().min(1).optional(),
				})
				.optional(),
			enabled: z.boolean().optional(),
			name: z.string().min(1),
		}),
	}),
	'whatsapp.downloadMedia': z.strictObject({
		sender: z.string().min(1),
		mediaId: z.string().min(1),
	}),
	'email.uploadContent': z.strictObject({
		contentId: z.string().min(1),
		body: FileInputSchema,
	}),
	'numbers.addCampaignNumbers': z
		.strictObject({
			campaignId: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			body: z.strictObject({
				numberKeys: z.array(z.string().min(1)).optional(),
				numbers: z.array(z.string().min(1)).optional(),
			}),
		})
		.refine((x) =>
			Boolean(x.body?.numberKeys?.length || x.body?.numbers?.length),
		),
	'numbers.removeCampaignNumbers': z
		.strictObject({
			campaignId: z.union([
				z.string().min(1),
				z.number().int().transform(String),
			]),
			body: z.strictObject({
				numberKeys: z.array(z.string().min(1)).optional(),
				numbers: z.array(z.string().min(1)).optional(),
			}),
		})
		.refine((x) =>
			Boolean(x.body?.numberKeys?.length || x.body?.numbers?.length),
		),
	'twoFactor.verifyPin': z.strictObject({
		pinId: z.union([z.string().min(1), z.number().int().transform(String)]),
		body: z.strictObject({ pin: z.string().min(1) }),
	}),
	'email.sendMultipart': z.strictObject({
		body: z.strictObject({
			from: z.string().min(1).optional(),
			to: z.array(z.string().min(1)),
			cc: z.array(z.string().min(1)).optional(),
			bcc: z.array(z.string().min(1)).optional(),
			subject: z.string().min(1).optional(),
			text: z.string().min(1).optional(),
			html: z.string().min(1).optional(),
			ampHtml: z.string().min(1).optional(),
			templateId: z
				.union([
					z.number().int(),
					z
						.string()
						.regex(/^[0-9]+$/)
						.transform(Number),
				])
				.optional(),
			attachment: z.array(FileInputSchema).optional(),
			inlineImage: z.array(FileInputSchema).optional(),
			intermediateReport: z.boolean().optional(),
			notifyUrl: z.string().min(1).optional(),
			notifyContentType: z.string().min(1).optional(),
			callbackData: z.string().min(1).optional(),
			track: z.boolean().optional(),
			trackClicks: z.boolean().optional(),
			trackOpens: z.boolean().optional(),
			trackingPixelPosition: z.string().min(1).optional(),
			trackingUrl: z.string().min(1).optional(),
			bulkId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			messageId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			campaignReferenceId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			replyTo: z.string().min(1).optional(),
			defaultPlaceholders: z.string().min(1).optional(),
			preserveRecipients: z.boolean().optional(),
			sendAt: z.string().min(1).optional(),
			landingPagePlaceholders: z.string().min(1).optional(),
			landingPageId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			templateLanguageVersion: z.string().min(1).optional(),
			clientPriority: z.string().min(1).optional(),
			applicationId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			entityId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			headers: z.string().min(1).optional(),
			ipPoolId: z
				.union([z.string().min(1), z.number().int().transform(String)])
				.optional(),
			skipPassiveStorage: z.boolean().optional(),
			skipActiveStorage: z.boolean().optional(),
		}),
	}),
	'email.createTemplate': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1).optional(),
			from: z.string().min(1).optional(),
			replyTo: z.string().min(1).optional(),
			subject: z.string().min(1).optional(),
			preheader: z.string().min(1).optional(),
			html: z.string().min(1),
			attachments: z.string().min(1).optional(),
			landingPage: z.string().min(1).optional(),
		}),
	}),
	'email.updateTemplate': z.strictObject({
		templateId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		body: z.strictObject({
			name: z.string().min(1).optional(),
			from: z.string().min(1).optional(),
			replyTo: z.string().min(1).optional(),
			subject: z.string().min(1).optional(),
			preheader: z.string().min(1).optional(),
			html: z.string().min(1),
			attachments: z.string().min(1).optional(),
			landingPage: z.string().min(1).optional(),
		}),
	}),
	'email.replaceTemplate': z.strictObject({
		templateId: z.union([
			z.number().int(),
			z
				.string()
				.regex(/^[0-9]+$/)
				.transform(Number),
		]),
		body: z.strictObject({
			name: z.string().min(1).optional(),
			from: z.string().min(1).optional(),
			replyTo: z.string().min(1).optional(),
			subject: z.string().min(1).optional(),
			preheader: z.string().min(1).optional(),
			html: z.string().min(1),
			attachments: z.string().min(1).optional(),
			landingPage: z.string().min(1).optional(),
		}),
	}),
};
export const infobipEndpointOutputSchemas = {
	'sms.send': z
		.looseObject({
			bulkId: z.union([z.string(), z.number()]).nullish(),
			messages: z
				.array(
					z.looseObject({ status: z.record(z.string(), z.json()).nullish() }),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'sms.sendText': z
		.looseObject({
			bulkId: z.union([z.string(), z.number()]).nullish(),
			messages: z
				.array(
					z.looseObject({ status: z.record(z.string(), z.json()).nullish() }),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'sms.sendBinary': z
		.looseObject({
			bulkId: z.union([z.string(), z.number()]).nullish(),
			messages: z
				.array(
					z.looseObject({ status: z.record(z.string(), z.json()).nullish() }),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'sms.logEndTag': z
		.looseObject({ processKey: z.string().nullish() })
		.refine(hasPayload),
	'email.getEmailMessageLogs': z
		.looseObject({
			results: z
				.array(
					z.looseObject({
						text: z.string().nullish(),
						status: z.record(z.string(), z.json()).nullish(),
					}),
				)
				.nullish(),
			cursor: z
				.looseObject({
					limit: z.union([z.string(), z.number()]).nullish(),
					nextCursor: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'email.getOutboundEmailMessageDeliveryReports': z
		.looseObject({
			emailResults: z
				.array(
					z.looseObject({ status: z.record(z.string(), z.json()).nullish() }),
				)
				.nullish(),
			results: z.array(
				z.looseObject({ status: z.record(z.string(), z.json()).nullish() }),
			),
		})
		.refine(hasPayload),
	'email.getEmailLogs': z
		.looseObject({
			results: z
				.array(
					z.looseObject({
						text: z.string().nullish(),
						status: z.record(z.string(), z.json()).nullish(),
					}),
				)
				.nullish(),
			cursor: z
				.looseObject({
					limit: z.union([z.string(), z.number()]).nullish(),
					nextCursor: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'email.getEmailDeliveryReports': z
		.looseObject({
			results: z
				.array(
					z.looseObject({ status: z.record(z.string(), z.json()).nullish() }),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'email.getEmailTemplates': z
		.looseObject({
			results: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				}),
			),
			paging: z
				.looseObject({
					page: z.union([z.string(), z.number()]).nullish(),
					size: z.union([z.string(), z.number()]).nullish(),
					totalPages: z.union([z.string(), z.number()]).nullish(),
					totalResults: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'email.getEmailTemplate': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			from: z.union([z.string(), z.number()]).nullish(),
			replyTo: z.string().nullish(),
			subject: z.string().nullish(),
			preheader: z.string().nullish(),
			html: z.string().nullish(),
			isHtmlEditable: z.boolean().nullish(),
			attachments: z
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			landingPageId: z.union([z.string(), z.number()]).nullish(),
			imagePreviewUrl: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
		})
		.refine(hasPayload),
	'email.deleteEmailTemplate': z.null().nullable(),
	'email.getEmailTemplateAttachments': z
		.union([
			z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					contentType: z.string().nullish(),
					fileName: z.string().nullish(),
					size: z.union([z.string(), z.number()]).nullish(),
					url: z.string().nullish(),
				}),
			),
			z.looseObject({
				first: z.record(z.string(), z.json()).nullish(),
				last: z.record(z.string(), z.json()).nullish(),
			}),
		])
		.refine(hasPayload),
	'email.deleteEmailTemplateAttachment': z.null().nullable(),
	'email.sendMimeEmail': z
		.looseObject({
			bulkId: z.union([z.string(), z.number()]).nullish(),
			messages: z
				.array(
					z.looseObject({ status: z.record(z.string(), z.json()).nullish() }),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'email.getScheduledEmails': z
		.looseObject({
			externalBulkId: z.union([z.string(), z.number()]).nullish(),
			bulks: z.array(z.looseObject({})).nullish(),
		})
		.refine(hasPayload),
	'email.rescheduleEmails': z
		.looseObject({
			bulkId: z.union([z.string(), z.number()]).nullish(),
			sendAt: z.string().nullish(),
		})
		.refine(hasPayload),
	'email.getScheduledEmailStatuses': z
		.looseObject({
			externalBulkId: z.union([z.string(), z.number()]).nullish(),
			bulks: z.array(z.looseObject({ status: z.string().nullish() })).nullish(),
		})
		.refine(hasPayload),
	'email.updateScheduledEmailStatuses': z
		.looseObject({
			bulkId: z.union([z.string(), z.number()]).nullish(),
			status: z.string(),
		})
		.refine(hasPayload),
	'email.validateEmailAddresses': z
		.looseObject({
			to: z.union([z.string(), z.number()]).nullish(),
			validMailbox: z.string().nullish(),
			validSyntax: z.boolean().nullish(),
			catchAll: z.boolean().nullish(),
			didYouMean: z.string().nullish(),
			disposable: z.boolean().nullish(),
			roleBased: z.boolean().nullish(),
			reason: z.string().nullish(),
			risk: z.string().nullish(),
			detailedReasons: z.string().nullish(),
		})
		.refine(hasPayload),
	'email.getValidations': z
		.looseObject({
			results: z.array(z.looseObject({})),
			paging: z
				.looseObject({
					size: z.union([z.string(), z.number()]).nullish(),
					previousCursor: z.string().nullish(),
					nextCursor: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'email.requestValidations': z
		.looseObject({
			validationRequestId: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'email.getAllDomains': z
		.looseObject({
			paging: z
				.looseObject({
					page: z.union([z.string(), z.number()]).nullish(),
					size: z.union([z.string(), z.number()]).nullish(),
					totalPages: z.union([z.string(), z.number()]).nullish(),
					totalResults: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			results: z.array(z.looseObject({})).nullish(),
		})
		.refine(hasPayload),
	'email.addDomain': z
		.looseObject({
			domainId: z.union([z.string(), z.number()]).nullish(),
			domainName: z.string().nullish(),
			active: z.boolean().nullish(),
			tracking: z
				.looseObject({
					clicks: z.boolean().nullish(),
					opens: z.boolean().nullish(),
					unsubscribe: z.boolean().nullish(),
				})
				.nullish(),
			dnsRecords: z
				.array(z.looseObject({ name: z.string().nullish() }))
				.nullish(),
			blocked: z.boolean().nullish(),
			createdAt: z.string().nullish(),
			blocklistConfigurationLevel: z.string().nullish(),
			brandedDomainName: z.string().nullish(),
		})
		.refine(hasPayload),
	'email.getDomainDetails': z
		.looseObject({
			domainId: z.union([z.string(), z.number()]).nullish(),
			domainName: z.string().nullish(),
			active: z.boolean().nullish(),
			tracking: z
				.looseObject({
					clicks: z.boolean().nullish(),
					opens: z.boolean().nullish(),
					unsubscribe: z.boolean().nullish(),
				})
				.nullish(),
			dnsRecords: z
				.array(z.looseObject({ name: z.string().nullish() }))
				.nullish(),
			blocked: z.boolean().nullish(),
			createdAt: z.string().nullish(),
			blocklistConfigurationLevel: z.string().nullish(),
			brandedDomainName: z.string().nullish(),
		})
		.refine(hasPayload),
	'email.deleteDomain': z.null().nullable(),
	'email.updateTrackingEvents': z
		.looseObject({
			domainId: z.union([z.string(), z.number()]).nullish(),
			domainName: z.string().nullish(),
			active: z.boolean().nullish(),
			tracking: z
				.looseObject({
					clicks: z.boolean().nullish(),
					opens: z.boolean().nullish(),
					unsubscribe: z.boolean().nullish(),
				})
				.nullish(),
			dnsRecords: z
				.array(z.looseObject({ name: z.string().nullish() }))
				.nullish(),
			blocked: z.boolean().nullish(),
			createdAt: z.string().nullish(),
			blocklistConfigurationLevel: z.string().nullish(),
			brandedDomainName: z.string().nullish(),
		})
		.refine(hasPayload),
	'email.verifyDomain': z
		.union([z.null(), z.looseObject({})])
		.nullable()
		.refine(hasPayload),
	'email.getSuppressions': z
		.looseObject({
			results: z.array(z.looseObject({ type: z.string().nullish() })),
			paging: z
				.looseObject({
					page: z.union([z.string(), z.number()]).nullish(),
					size: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'email.addSuppressions': z.null().nullable(),
	'email.deleteSuppressions': z.null().nullable(),
	'email.getDomains': z
		.looseObject({
			results: z.array(z.looseObject({})),
			paging: z
				.looseObject({
					page: z.union([z.string(), z.number()]).nullish(),
					size: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'email.getAllIps': z
		.array(
			z.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				ip: z.string().nullish(),
				ipAddresses: z.array(z.string()).nullish(),
				pools: z.array(z.record(z.string(), z.json())).nullish(),
			}),
		)
		.refine(hasPayload),
	'email.commissionIp': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			ip: z.string().nullish(),
			ipAddresses: z.array(z.string()).nullish(),
		})
		.refine(hasPayload),
	'email.getIpDetails': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			ip: z.string().nullish(),
			ipAddresses: z.array(z.string()).nullish(),
			pools: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'email.decommissionIp': z.null().nullable(),
	'email.getIpPools': z
		.array(
			z.looseObject({
				id: z.union([z.string(), z.number()]).nullish(),
				name: z.string().nullish(),
				ips: z.array(z.record(z.string(), z.json())).nullish(),
			}),
		)
		.refine(hasPayload),
	'email.createIpPool': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
		})
		.refine(hasPayload),
	'email.getIpPool': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			ips: z
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'email.updateIpPool': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
		})
		.refine(hasPayload),
	'email.deleteIpPool': z.null().nullable(),
	'email.assignIpToPool': z.null().nullable(),
	'email.removeIpFromPool': z.null().nullable(),
	'email.getAllIpsPaginated': z
		.looseObject({
			results: z.array(
				z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
			),
			paging: z
				.looseObject({
					page: z.union([z.string(), z.number()]).nullish(),
					size: z.union([z.string(), z.number()]).nullish(),
					totalPages: z.union([z.string(), z.number()]).nullish(),
					totalResults: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'email.getAllIpPoolsPaginated': z
		.looseObject({
			results: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				}),
			),
			paging: z
				.looseObject({
					page: z.union([z.string(), z.number()]).nullish(),
					size: z.union([z.string(), z.number()]).nullish(),
					totalPages: z.union([z.string(), z.number()]).nullish(),
					totalResults: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'email.getIpDomain': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			pools: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'email.assignPoolToDomain': z.null().nullable(),
	'email.updateDomainPoolPriority': z.null().nullable(),
	'email.removeIpPoolFromDomain': z.null().nullable(),
	'people.setPersonContactInformation': z
		.looseObject({
			address: z.string().nullish(),
			birthDate: z.string().nullish(),
			city: z.string().nullish(),
			computedAttributes: z.record(z.string(), z.json()).nullish(),
			contactInformation: z
				.looseObject({
					appleBusinessChat: z.array(z.record(z.string(), z.json())).nullish(),
					email: z.array(z.record(z.string(), z.json())).nullish(),
					facebook: z.array(z.record(z.string(), z.json())).nullish(),
					instagram: z.array(z.record(z.string(), z.json())).nullish(),
					instagramDm: z.array(z.record(z.string(), z.json())).nullish(),
					kakaoSangdam: z.array(z.record(z.string(), z.json())).nullish(),
					kakaoTalk: z.array(z.record(z.string(), z.json())).nullish(),
					line: z.array(z.record(z.string(), z.json())).nullish(),
					liveChat: z.array(z.record(z.string(), z.json())).nullish(),
					openChannel: z.array(z.record(z.string(), z.json())).nullish(),
					phone: z.array(z.record(z.string(), z.json())).nullish(),
					push: z.array(z.record(z.string(), z.json())).nullish(),
					telegram: z.array(z.record(z.string(), z.json())).nullish(),
					tiktokBm: z.array(z.record(z.string(), z.json())).nullish(),
					twitter: z.array(z.record(z.string(), z.json())).nullish(),
					viberBots: z.array(z.record(z.string(), z.json())).nullish(),
					webpush: z.array(z.record(z.string(), z.json())).nullish(),
					whatsapp: z.array(z.record(z.string(), z.json())).nullish(),
					zaloFollower: z.array(z.record(z.string(), z.json())).nullish(),
				})
				.nullish(),
			country: z.string().nullish(),
			createdAt: z.string().nullish(),
			customAttributes: z.record(z.string(), z.json()).nullish(),
			externalId: z.union([z.string(), z.number()]).nullish(),
			firstName: z.string().nullish(),
			gender: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			integrations: z
				.looseObject({ salesforce: z.looseObject({}).nullish() })
				.nullish(),
			lastName: z.string().nullish(),
			middleName: z.string().nullish(),
			modifiedAt: z.string().nullish(),
			modifiedFrom: z.string().nullish(),
			origin: z.string().nullish(),
			preferredLanguage: z.string().nullish(),
			profilePicture: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			type: z.string().nullish(),
		})
		.refine(hasPayload),
	'people.deletePersonContactInformation': z
		.looseObject({
			address: z.string().nullish(),
			birthDate: z.string().nullish(),
			city: z.string().nullish(),
			computedAttributes: z.record(z.string(), z.json()).nullish(),
			contactInformation: z
				.looseObject({
					appleBusinessChat: z.array(z.record(z.string(), z.json())).nullish(),
					email: z.array(z.record(z.string(), z.json())).nullish(),
					facebook: z.array(z.record(z.string(), z.json())).nullish(),
					instagram: z.array(z.record(z.string(), z.json())).nullish(),
					instagramDm: z.array(z.record(z.string(), z.json())).nullish(),
					kakaoSangdam: z.array(z.record(z.string(), z.json())).nullish(),
					kakaoTalk: z.array(z.record(z.string(), z.json())).nullish(),
					line: z.array(z.record(z.string(), z.json())).nullish(),
					liveChat: z.array(z.record(z.string(), z.json())).nullish(),
					openChannel: z.array(z.record(z.string(), z.json())).nullish(),
					phone: z.array(z.record(z.string(), z.json())).nullish(),
					push: z.array(z.record(z.string(), z.json())).nullish(),
					telegram: z.array(z.record(z.string(), z.json())).nullish(),
					tiktokBm: z.array(z.record(z.string(), z.json())).nullish(),
					twitter: z.array(z.record(z.string(), z.json())).nullish(),
					viberBots: z.array(z.record(z.string(), z.json())).nullish(),
					webpush: z.array(z.record(z.string(), z.json())).nullish(),
					whatsapp: z.array(z.record(z.string(), z.json())).nullish(),
					zaloFollower: z.array(z.record(z.string(), z.json())).nullish(),
				})
				.nullish(),
			country: z.string().nullish(),
			createdAt: z.string().nullish(),
			customAttributes: z.record(z.string(), z.json()).nullish(),
			externalId: z.union([z.string(), z.number()]).nullish(),
			firstName: z.string().nullish(),
			gender: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			integrations: z
				.looseObject({ salesforce: z.looseObject({}).nullish() })
				.nullish(),
			lastName: z.string().nullish(),
			middleName: z.string().nullish(),
			modifiedAt: z.string().nullish(),
			modifiedFrom: z.string().nullish(),
			origin: z.string().nullish(),
			preferredLanguage: z.string().nullish(),
			profilePicture: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			type: z.string().nullish(),
		})
		.refine(hasPayload),
	'people.addPersonContactInformation': z
		.looseObject({
			address: z.string().nullish(),
			birthDate: z.string().nullish(),
			city: z.string().nullish(),
			computedAttributes: z.record(z.string(), z.json()).nullish(),
			contactInformation: z
				.looseObject({
					appleBusinessChat: z.array(z.record(z.string(), z.json())).nullish(),
					email: z.array(z.record(z.string(), z.json())).nullish(),
					facebook: z.array(z.record(z.string(), z.json())).nullish(),
					instagram: z.array(z.record(z.string(), z.json())).nullish(),
					instagramDm: z.array(z.record(z.string(), z.json())).nullish(),
					kakaoSangdam: z.array(z.record(z.string(), z.json())).nullish(),
					kakaoTalk: z.array(z.record(z.string(), z.json())).nullish(),
					line: z.array(z.record(z.string(), z.json())).nullish(),
					liveChat: z.array(z.record(z.string(), z.json())).nullish(),
					openChannel: z.array(z.record(z.string(), z.json())).nullish(),
					phone: z.array(z.record(z.string(), z.json())).nullish(),
					push: z.array(z.record(z.string(), z.json())).nullish(),
					telegram: z.array(z.record(z.string(), z.json())).nullish(),
					tiktokBm: z.array(z.record(z.string(), z.json())).nullish(),
					twitter: z.array(z.record(z.string(), z.json())).nullish(),
					viberBots: z.array(z.record(z.string(), z.json())).nullish(),
					webpush: z.array(z.record(z.string(), z.json())).nullish(),
					whatsapp: z.array(z.record(z.string(), z.json())).nullish(),
					zaloFollower: z.array(z.record(z.string(), z.json())).nullish(),
				})
				.nullish(),
			country: z.string().nullish(),
			createdAt: z.string().nullish(),
			customAttributes: z.record(z.string(), z.json()).nullish(),
			externalId: z.union([z.string(), z.number()]).nullish(),
			firstName: z.string().nullish(),
			gender: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			integrations: z
				.looseObject({ salesforce: z.looseObject({}).nullish() })
				.nullish(),
			lastName: z.string().nullish(),
			middleName: z.string().nullish(),
			modifiedAt: z.string().nullish(),
			modifiedFrom: z.string().nullish(),
			origin: z.string().nullish(),
			preferredLanguage: z.string().nullish(),
			profilePicture: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			type: z.string().nullish(),
		})
		.refine(hasPayload),
	'people.matchPeopleIds': z
		.looseObject({
			matches: z.array(z.looseObject({ type: z.string().nullish() })).nullish(),
		})
		.refine(hasPayload),
	'people.mergePersons': z
		.looseObject({
			errors: z
				.union([z.array(z.json()), z.record(z.string(), z.json())])
				.nullish(),
			results: z.array(z.json()).nullish(),
		})
		.refine(hasPayload),
	'people.upsertPersonsFull': z
		.looseObject({
			errors: z
				.union([z.array(z.json()), z.record(z.string(), z.json())])
				.nullish(),
			results: z.array(z.json()).nullish(),
		})
		.refine(hasPayload),
	'people.upsertPersonsPartial': z
		.looseObject({
			errors: z
				.union([z.array(z.json()), z.record(z.string(), z.json())])
				.nullish(),
			results: z.array(z.json()).nullish(),
		})
		.refine(hasPayload),
	'people.batchRemovePersonsFromCompany': z
		.union([z.null(), z.looseObject({})])
		.nullable()
		.refine(hasPayload),
	'people.batchAddPersonsToCompany': z
		.union([z.null(), z.looseObject({})])
		.nullable()
		.refine(hasPayload),
	'people.removeTagFromPeopleBatch': z.string().nullable(),
	'people.addTagToPeopleBatch': z
		.union([z.null(), z.looseObject({})])
		.nullable()
		.refine(hasPayload),
	'people.sendCustomEvent': z
		.looseObject({
			eventId: z.union([z.string(), z.number()]).nullish(),
			definitionId: z.union([z.string(), z.number()]).nullish(),
			occurredTime: z.string().nullish(),
			properties: z.record(z.string(), z.json()).nullish(),
			metadata: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'people.getSegmentPersons': z
		.looseObject({
			results: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					type: z.string().nullish(),
				}),
			),
			paging: z
				.looseObject({
					page: z.union([z.string(), z.number()]).nullish(),
					size: z.union([z.string(), z.number()]).nullish(),
					totalPages: z.union([z.string(), z.number()]).nullish(),
					totalResults: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'people.createCompany': z
		.looseObject({
			accountManager: z.string().nullish(),
			country: z.string().nullish(),
			createdAt: z.string().nullish(),
			customAttributes: z.record(z.string(), z.json()).nullish(),
			customerStage: z.string().nullish(),
			domains: z.array(z.string()).nullish(),
			externalId: z.union([z.string(), z.number()]).nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			industry: z.string().nullish(),
			modifiedAt: z.string().nullish(),
			modifiedFrom: z.string().nullish(),
			name: z.string().nullish(),
			notes: z.string().nullish(),
			origin: z.string().nullish(),
			region: z.string().nullish(),
			segment: z.string().nullish(),
			serviceData: z.record(z.string(), z.json()).nullish(),
			tags: z.array(z.string()).nullish(),
			vatNumber: z.string().nullish(),
		})
		.refine(hasPayload),
	'people.deleteCompany': z
		.union([z.null(), z.looseObject({})])
		.nullable()
		.refine(hasPayload),
	'people.updateCompany': z
		.looseObject({
			accountManager: z.string().nullish(),
			country: z.string().nullish(),
			createdAt: z.string().nullish(),
			customAttributes: z.record(z.string(), z.json()).nullish(),
			customerStage: z.string().nullish(),
			domains: z.array(z.string()).nullish(),
			externalId: z.union([z.string(), z.number()]).nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			industry: z.string().nullish(),
			modifiedAt: z.string().nullish(),
			modifiedFrom: z.string().nullish(),
			name: z.string().nullish(),
			notes: z.string().nullish(),
			origin: z.string().nullish(),
			region: z.string().nullish(),
			segment: z.string().nullish(),
			serviceData: z.record(z.string(), z.json()).nullish(),
			tags: z.array(z.string()).nullish(),
			vatNumber: z.string().nullish(),
		})
		.refine(hasPayload),
	'people.createCompanies': z
		.looseObject({
			results: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						status: z.union([z.string(), z.number()]).nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'people.deleteCompanies': z
		.looseObject({
			results: z
				.array(
					z.looseObject({
						status: z.union([z.string(), z.number()]).nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'people.updateCompanies': z
		.looseObject({
			results: z
				.array(
					z.looseObject({
						status: z.union([z.string(), z.number()]).nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'people.getListOfTags': z
		.union([
			z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
			z.array(
				z.looseObject({
					createdAt: z.string().nullish(),
					description: z.string().nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					modifiedAt: z.string().nullish(),
					name: z.string().nullish(),
				}),
			),
		])
		.refine(hasPayload),
	'people.appendItemToCustomAttribute': z.array(z.json()),
	'people.getListItems': z.json().refine(hasPayload),
	'people.appendListItems': z.json().refine(hasPayload),
	'people.deleteListItems': z.json().refine(hasPayload),
	'people.replaceListItem': z.record(z.string(), z.json()).refine(hasPayload),
	'people.updateListItem': z.json().refine(hasPayload),
	'people.getLists': z.record(z.string(), z.json()).refine(hasPayload),
	'people.deleteLists': z.null().nullable(),
	'people.replaceList': z.json().refine(hasPayload),
	'people.updateList': z.json().refine(hasPayload),
	'people.sendCustomEvents': z
		.union([z.null(), z.looseObject({})])
		.nullable()
		.refine(hasPayload),
	'people.listEventDefinitions': z
		.array(
			z.looseObject({
				isInternalDefinition: z.boolean().nullish(),
				category: z.json().nullish(),
				subcategory: z.json().nullish(),
				definitionId: z.union([z.string(), z.number()]).nullish(),
				title: z.string().nullish(),
				description: z.string().nullish(),
				fields: z.array(z.record(z.string(), z.json())).nullish(),
			}),
		)
		.refine(hasPayload),
	'people.createEventDefinition': z
		.looseObject({
			isInternalDefinition: z.boolean().nullish(),
			category: z.json().nullish(),
			subcategory: z.json().nullish(),
			definitionId: z.union([z.string(), z.number()]).nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			fields: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'people.getEventDefinition': z
		.looseObject({
			isInternalDefinition: z.boolean().nullish(),
			category: z.json().nullish(),
			subcategory: z.json().nullish(),
			definitionId: z.union([z.string(), z.number()]).nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			fields: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'people.updateEventDefinition': z
		.looseObject({
			isInternalDefinition: z.boolean().nullish(),
			category: z.json().nullish(),
			subcategory: z.json().nullish(),
			definitionId: z.union([z.string(), z.number()]).nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			fields: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'people.createEventsExportRequest': z
		.looseObject({ requestId: z.union([z.string(), z.number()]) })
		.refine(hasPayload),
	'people.getEventsExportRequestStatus': z
		.looseObject({
			requestId: z.union([z.string(), z.number()]),
			status: z.string(),
			message: z.string().nullish(),
		})
		.refine(hasPayload),
	'people.getEventsDefinitionsForExport': z
		.looseObject({ definitionIdList: z.array(z.string()).nullish() })
		.refine(hasPayload),
	'people.getSegments': z
		.looseObject({
			results: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
				}),
			),
			paging: z
				.looseObject({
					page: z.union([z.string(), z.number()]).nullish(),
					size: z.union([z.string(), z.number()]).nullish(),
					totalPages: z.union([z.string(), z.number()]).nullish(),
					totalResults: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'people.createSegment': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			description: z.string().nullish(),
			query: z.record(z.string(), z.json()).nullish(),
			events: z.array(z.looseObject({})).nullish(),
			createdAt: z.string().nullish(),
			modifiedAt: z.string().nullish(),
		})
		.refine(hasPayload),
	'people.getSegment': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			description: z.string().nullish(),
			query: z.record(z.string(), z.json()).nullish(),
			events: z.array(z.looseObject({})).nullish(),
			createdAt: z.string().nullish(),
			modifiedAt: z.string().nullish(),
		})
		.refine(hasPayload),
	'people.updateSegment': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			description: z.string().nullish(),
			query: z.record(z.string(), z.json()).nullish(),
			events: z.array(z.looseObject({})).nullish(),
			createdAt: z.string().nullish(),
			modifiedAt: z.string().nullish(),
		})
		.refine(hasPayload),
	'people.deleteSegment': z.null().nullable(),
	'forms.addFlowParticipants': z
		.looseObject({ operationId: z.union([z.string(), z.number()]).nullish() })
		.refine(hasPayload),
	'forms.removePeopleFromFlow': z
		.union([z.null(), z.looseObject({})])
		.nullable()
		.refine(hasPayload),
	'forms.getForms': z
		.looseObject({
			forms: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			offset: z.union([z.string(), z.number()]).nullish(),
			limit: z.union([z.string(), z.number()]).nullish(),
			total: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'forms.getForm': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			elements: z.array(z.looseObject({})).nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			actionAfterSubmission: z
				.looseObject({
					type: z.string().nullish(),
					value: z.string().nullish(),
				})
				.nullish(),
			resubmitEnabled: z.boolean().nullish(),
			formType: z.string().nullish(),
			formStatus: z.string().nullish(),
		})
		.refine(hasPayload),
	'forms.incrementViewCount': z
		.looseObject({ status: z.string() })
		.refine(hasPayload),
	'forms.submitFormData': z
		.looseObject({ status: z.string() })
		.refine(hasPayload),
	'voice.getCalls': z
		.looseObject({
			results: z
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			paging: z
				.looseObject({
					page: z.union([z.string(), z.number()]).nullish(),
					size: z.union([z.string(), z.number()]).nullish(),
					totalPages: z.union([z.string(), z.number()]).nullish(),
					totalResults: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'voice.createCall': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			endpoint: z.looseObject({ type: z.string().nullish() }).nullish(),
			from: z.union([z.string(), z.number()]).nullish(),
			to: z.union([z.string(), z.number()]).nullish(),
			direction: z.string().nullish(),
			state: z.string().nullish(),
			media: z
				.looseObject({
					audio: z.looseObject({}).nullish(),
					video: z.looseObject({}).nullish(),
				})
				.nullish(),
			startTime: z.string().nullish(),
			answerTime: z.string().nullish(),
			endTime: z.string().nullish(),
			parentCallId: z.union([z.string(), z.number()]).nullish(),
			machineDetection: z
				.looseObject({
					detectionResult: z.string().nullish(),
					confidenceRating: z.record(z.string(), z.json()).nullish(),
					customData: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
			ringDuration: z.union([z.string(), z.number()]).nullish(),
			callsConfigurationId: z.union([z.string(), z.number()]).nullish(),
			platform: z
				.looseObject({
					entityId: z.union([z.string(), z.number()]).nullish(),
					applicationId: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			conferenceId: z.union([z.string(), z.number()]).nullish(),
			customData: z.record(z.string(), z.json()).nullish(),
			dialogId: z.union([z.string(), z.number()]).nullish(),
			externalId: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'voice.getCall': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			endpoint: z.looseObject({ type: z.string().nullish() }).nullish(),
			from: z.union([z.string(), z.number()]).nullish(),
			to: z.union([z.string(), z.number()]).nullish(),
			direction: z.string().nullish(),
			state: z.string().nullish(),
			media: z
				.looseObject({
					audio: z.looseObject({}).nullish(),
					video: z.looseObject({}).nullish(),
				})
				.nullish(),
			startTime: z.string().nullish(),
			answerTime: z.string().nullish(),
			endTime: z.string().nullish(),
			parentCallId: z.union([z.string(), z.number()]).nullish(),
			machineDetection: z
				.looseObject({
					detectionResult: z.string().nullish(),
					confidenceRating: z.record(z.string(), z.json()).nullish(),
					customData: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
			ringDuration: z.union([z.string(), z.number()]).nullish(),
			callsConfigurationId: z.union([z.string(), z.number()]).nullish(),
			platform: z
				.looseObject({
					entityId: z.union([z.string(), z.number()]).nullish(),
					applicationId: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			conferenceId: z.union([z.string(), z.number()]).nullish(),
			customData: z.record(z.string(), z.json()).nullish(),
			dialogId: z.union([z.string(), z.number()]).nullish(),
			externalId: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'voice.getCallsHistory': z
		.looseObject({
			results: z.array(z.looseObject({})).nullish(),
			paging: z
				.looseObject({
					page: z.union([z.string(), z.number()]).nullish(),
					size: z.union([z.string(), z.number()]).nullish(),
					totalPages: z.union([z.string(), z.number()]).nullish(),
					totalResults: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'voice.getCallHistory': z
		.looseObject({
			callId: z.union([z.string(), z.number()]).nullish(),
			endpoint: z.looseObject({ type: z.string().nullish() }).nullish(),
			from: z.union([z.string(), z.number()]).nullish(),
			to: z.union([z.string(), z.number()]).nullish(),
			direction: z.string().nullish(),
			state: z.string().nullish(),
			startTime: z.string().nullish(),
			answerTime: z.string().nullish(),
			endTime: z.string().nullish(),
			parentCallId: z.union([z.string(), z.number()]).nullish(),
			machineDetection: z
				.looseObject({
					detectionResult: z.string().nullish(),
					confidenceRating: z.record(z.string(), z.json()).nullish(),
					customData: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
			ringDuration: z.union([z.string(), z.number()]).nullish(),
			callsConfigurationIds: z
				.array(z.union([z.string(), z.number()]))
				.nullish(),
			platform: z
				.looseObject({
					entityId: z.union([z.string(), z.number()]).nullish(),
					applicationId: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			conferenceIds: z.array(z.union([z.string(), z.number()])).nullish(),
			duration: z.union([z.string(), z.number()]).nullish(),
			hasCameraVideo: z.boolean().nullish(),
			hasScreenshareVideo: z.boolean().nullish(),
			errorCode: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
				})
				.nullish(),
			customData: z.record(z.string(), z.json()).nullish(),
			dialogId: z.union([z.string(), z.number()]).nullish(),
			sender: z.string().nullish(),
			hangupSource: z.string().nullish(),
			externalId: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'voice.connectWithNewCall': z
		.looseObject({
			conference: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					participants: z.array(z.record(z.string(), z.json())).nullish(),
					callsConfigurationId: z.union([z.string(), z.number()]).nullish(),
					platform: z.looseObject({}).nullish(),
				})
				.nullish(),
			call: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					endpoint: z.looseObject({ type: z.string().nullish() }).nullish(),
					from: z.union([z.string(), z.number()]).nullish(),
					to: z.union([z.string(), z.number()]).nullish(),
					direction: z.string().nullish(),
					state: z.string().nullish(),
					media: z.looseObject({}).nullish(),
					startTime: z.string().nullish(),
					answerTime: z.string().nullish(),
					endTime: z.string().nullish(),
					parentCallId: z.union([z.string(), z.number()]).nullish(),
					machineDetection: z.looseObject({}).nullish(),
					ringDuration: z.union([z.string(), z.number()]).nullish(),
					callsConfigurationId: z.union([z.string(), z.number()]).nullish(),
					platform: z.looseObject({}).nullish(),
					conferenceId: z.union([z.string(), z.number()]).nullish(),
					customData: z.record(z.string(), z.json()).nullish(),
					dialogId: z.union([z.string(), z.number()]).nullish(),
					externalId: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'voice.sendRinging': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasPayload),
	'voice.preAnswerCall': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasPayload),
	'voice.answerCall': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasPayload),
	'voice.hangupCall': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			endpoint: z.looseObject({ type: z.string().nullish() }).nullish(),
			from: z.union([z.string(), z.number()]).nullish(),
			to: z.union([z.string(), z.number()]).nullish(),
			direction: z.string().nullish(),
			state: z.string().nullish(),
			media: z
				.looseObject({
					audio: z.looseObject({}).nullish(),
					video: z.looseObject({}).nullish(),
				})
				.nullish(),
			startTime: z.string().nullish(),
			answerTime: z.string().nullish(),
			endTime: z.string().nullish(),
			parentCallId: z.union([z.string(), z.number()]).nullish(),
			machineDetection: z
				.looseObject({
					detectionResult: z.string().nullish(),
					confidenceRating: z.record(z.string(), z.json()).nullish(),
					customData: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
			ringDuration: z.union([z.string(), z.number()]).nullish(),
			callsConfigurationId: z.union([z.string(), z.number()]).nullish(),
			platform: z
				.looseObject({
					entityId: z.union([z.string(), z.number()]).nullish(),
					applicationId: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			conferenceId: z.union([z.string(), z.number()]).nullish(),
			customData: z.record(z.string(), z.json()).nullish(),
			dialogId: z.union([z.string(), z.number()]).nullish(),
			externalId: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'voice.startMediaStream': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasPayload),
	'voice.stopMediaStream': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasPayload),
	'voice.startTtsSession': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasPayload),
	'voice.speakTtsSession': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasPayload),
	'voice.cancelTtsSession': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasPayload),
	'voice.closeTtsSession': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasPayload),
	'voice.applicationTransfer': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasPayload),
	'voice.applicationTransferAccept': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasPayload),
	'voice.applicationTransferReject': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasPayload),
	'voice.getConferences': z
		.looseObject({
			results: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			paging: z
				.looseObject({
					page: z.union([z.string(), z.number()]).nullish(),
					size: z.union([z.string(), z.number()]).nullish(),
					totalPages: z.union([z.string(), z.number()]).nullish(),
					totalResults: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'voice.createConference': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			participants: z.array(z.looseObject({})).nullish(),
			callsConfigurationId: z.union([z.string(), z.number()]).nullish(),
			platform: z
				.looseObject({
					entityId: z.union([z.string(), z.number()]).nullish(),
					applicationId: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'voice.getConference': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			participants: z.array(z.looseObject({})).nullish(),
			callsConfigurationId: z.union([z.string(), z.number()]).nullish(),
			platform: z
				.looseObject({
					entityId: z.union([z.string(), z.number()]).nullish(),
					applicationId: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'voice.updateConference': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasPayload),
	'voice.getConferencesHistory': z
		.looseObject({
			results: z.array(z.looseObject({ name: z.string().nullish() })).nullish(),
			paging: z
				.looseObject({
					page: z.union([z.string(), z.number()]).nullish(),
					size: z.union([z.string(), z.number()]).nullish(),
					totalPages: z.union([z.string(), z.number()]).nullish(),
					totalResults: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'voice.getConferenceHistory': z
		.looseObject({
			conferenceId: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			platform: z
				.looseObject({
					entityId: z.union([z.string(), z.number()]).nullish(),
					applicationId: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			startTime: z.string().nullish(),
			endTime: z.string().nullish(),
			duration: z.union([z.string(), z.number()]).nullish(),
			sessions: z.array(z.looseObject({})).nullish(),
			recording: z
				.looseObject({
					composedFiles: z.array(z.record(z.string(), z.json())).nullish(),
					callRecordings: z.array(z.record(z.string(), z.json())).nullish(),
				})
				.nullish(),
			errorCode: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'voice.addNewConferenceCall': z
		.looseObject({
			conference: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					participants: z.array(z.record(z.string(), z.json())).nullish(),
					callsConfigurationId: z.union([z.string(), z.number()]).nullish(),
					platform: z.looseObject({}).nullish(),
				})
				.nullish(),
			call: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					endpoint: z.looseObject({ type: z.string().nullish() }).nullish(),
					from: z.union([z.string(), z.number()]).nullish(),
					to: z.union([z.string(), z.number()]).nullish(),
					direction: z.string().nullish(),
					state: z.string().nullish(),
					media: z.looseObject({}).nullish(),
					startTime: z.string().nullish(),
					answerTime: z.string().nullish(),
					endTime: z.string().nullish(),
					parentCallId: z.union([z.string(), z.number()]).nullish(),
					machineDetection: z.looseObject({}).nullish(),
					ringDuration: z.union([z.string(), z.number()]).nullish(),
					callsConfigurationId: z.union([z.string(), z.number()]).nullish(),
					platform: z.looseObject({}).nullish(),
					conferenceId: z.union([z.string(), z.number()]).nullish(),
					customData: z.record(z.string(), z.json()).nullish(),
					dialogId: z.union([z.string(), z.number()]).nullish(),
					externalId: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'voice.addExistingConferenceCall': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			participants: z.array(z.looseObject({})).nullish(),
			callsConfigurationId: z.union([z.string(), z.number()]).nullish(),
			platform: z
				.looseObject({
					entityId: z.union([z.string(), z.number()]).nullish(),
					applicationId: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'voice.removeConferenceCall': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasPayload),
	'voice.updateConferenceCall': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasPayload),
	'voice.hangupConference': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			participants: z.array(z.looseObject({})).nullish(),
			callsConfigurationId: z.union([z.string(), z.number()]).nullish(),
			platform: z
				.looseObject({
					entityId: z.union([z.string(), z.number()]).nullish(),
					applicationId: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'voice.getConferencesRecordings': z
		.looseObject({
			results: z.array(z.looseObject({})).nullish(),
			paging: z
				.looseObject({
					page: z.union([z.string(), z.number()]).nullish(),
					size: z.union([z.string(), z.number()]).nullish(),
					totalPages: z.union([z.string(), z.number()]).nullish(),
					totalResults: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'voice.getConferenceRecordings': z
		.looseObject({
			conferenceId: z.union([z.string(), z.number()]).nullish(),
			conferenceName: z.string().nullish(),
			callsConfigurationId: z.union([z.string(), z.number()]).nullish(),
			platform: z
				.looseObject({
					entityId: z.union([z.string(), z.number()]).nullish(),
					applicationId: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			composedFiles: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			callRecordings: z
				.array(z.looseObject({ status: z.string().nullish() }))
				.nullish(),
			startTime: z.string().nullish(),
			endTime: z.string().nullish(),
		})
		.refine(hasPayload),
	'voice.deleteConferenceRecordings': z
		.looseObject({
			conferenceId: z.union([z.string(), z.number()]).nullish(),
			conferenceName: z.string().nullish(),
			callsConfigurationId: z.union([z.string(), z.number()]).nullish(),
			platform: z
				.looseObject({
					entityId: z.union([z.string(), z.number()]).nullish(),
					applicationId: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			composedFiles: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			callRecordings: z
				.array(z.looseObject({ status: z.string().nullish() }))
				.nullish(),
			startTime: z.string().nullish(),
			endTime: z.string().nullish(),
		})
		.refine(hasPayload),
	'voice.composeConferenceRecording': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasPayload),
	'voice.sendVoiceMessagesWithAnIvrScenario': z
		.looseObject({
			bulkId: z.union([z.string(), z.number()]).nullish(),
			messages: z
				.array(
					z.looseObject({ status: z.record(z.string(), z.json()).nullish() }),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'voice.sendClickToCallMessage': z
		.looseObject({
			bulkId: z.union([z.string(), z.number()]).nullish(),
			messages: z
				.array(
					z.looseObject({ status: z.record(z.string(), z.json()).nullish() }),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'voice.getVoiceDeliveryReports': z
		.looseObject({
			results: z
				.array(
					z.looseObject({ status: z.record(z.string(), z.json()).nullish() }),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'voice.getSentVoiceLogs': z
		.looseObject({
			results: z
				.array(
					z.looseObject({
						text: z.string().nullish(),
						status: z.record(z.string(), z.json()).nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'voice.getBusinessPhoneNumbers': z
		.looseObject({
			results: z
				.array(z.looseObject({ status: z.string().nullish() }))
				.nullish(),
			paging: z
				.looseObject({
					page: z.union([z.string(), z.number()]).nullish(),
					size: z.union([z.string(), z.number()]).nullish(),
					totalPages: z.union([z.string(), z.number()]).nullish(),
					totalResults: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'voice.registerPhoneNumbers': z
		.union([z.null(), z.looseObject({})])
		.nullable()
		.refine(hasPayload),
	'voice.deletePhoneNumbers': z
		.union([z.null(), z.looseObject({})])
		.nullable()
		.refine(hasPayload),
	'voice.getPhoneNumbers': z
		.looseObject({
			results: z
				.array(z.looseObject({ status: z.string().nullish() }))
				.nullish(),
			paging: z
				.looseObject({
					page: z.union([z.string(), z.number()]).nullish(),
					size: z.union([z.string(), z.number()]).nullish(),
					totalPages: z.union([z.string(), z.number()]).nullish(),
					totalResults: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'voice.sendRinglessVoicemail': z
		.looseObject({
			bulkId: z.union([z.string(), z.number()]).nullish(),
			messages: z
				.array(
					z.looseObject({ status: z.record(z.string(), z.json()).nullish() }),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'voice.getRinglessVoicemailReports': z
		.looseObject({
			results: z
				.array(
					z.looseObject({ status: z.record(z.string(), z.json()).nullish() }),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'voice.getCallsConfigurations': z
		.looseObject({
			results: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			paging: z
				.looseObject({
					page: z.union([z.string(), z.number()]).nullish(),
					size: z.union([z.string(), z.number()]).nullish(),
					totalPages: z.union([z.string(), z.number()]).nullish(),
					totalResults: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'voice.createCallsConfiguration': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
		})
		.refine(hasPayload),
	'voice.getCallsConfiguration': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
		})
		.refine(hasPayload),
	'voice.updateCallsConfiguration': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
		})
		.refine(hasPayload),
	'voice.deleteCallsConfiguration': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
		})
		.refine(hasPayload),
	'voice.connectCalls': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			participants: z.array(z.looseObject({})).nullish(),
			callsConfigurationId: z.union([z.string(), z.number()]).nullish(),
			platform: z
				.looseObject({
					entityId: z.union([z.string(), z.number()]).nullish(),
					applicationId: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'voice.getDialogs': z
		.looseObject({
			results: z
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			paging: z
				.looseObject({
					page: z.union([z.string(), z.number()]).nullish(),
					size: z.union([z.string(), z.number()]).nullish(),
					totalPages: z.union([z.string(), z.number()]).nullish(),
					totalResults: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'voice.createDialog': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			callsConfigurationId: z.union([z.string(), z.number()]).nullish(),
			platform: z
				.looseObject({
					entityId: z.union([z.string(), z.number()]).nullish(),
					applicationId: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			state: z.string().nullish(),
			startTime: z.string().nullish(),
			establishTime: z.string().nullish(),
			endTime: z.string().nullish(),
			parentCall: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					endpoint: z.looseObject({ type: z.string().nullish() }).nullish(),
					from: z.union([z.string(), z.number()]).nullish(),
					to: z.union([z.string(), z.number()]).nullish(),
					direction: z.string().nullish(),
					state: z.string().nullish(),
					media: z.looseObject({}).nullish(),
					startTime: z.string().nullish(),
					answerTime: z.string().nullish(),
					endTime: z.string().nullish(),
					parentCallId: z.union([z.string(), z.number()]).nullish(),
					machineDetection: z.looseObject({}).nullish(),
					ringDuration: z.union([z.string(), z.number()]).nullish(),
					callsConfigurationId: z.union([z.string(), z.number()]).nullish(),
					platform: z.looseObject({}).nullish(),
					conferenceId: z.union([z.string(), z.number()]).nullish(),
					customData: z.record(z.string(), z.json()).nullish(),
					dialogId: z.union([z.string(), z.number()]).nullish(),
					externalId: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			childCall: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					endpoint: z.looseObject({ type: z.string().nullish() }).nullish(),
					from: z.union([z.string(), z.number()]).nullish(),
					to: z.union([z.string(), z.number()]).nullish(),
					direction: z.string().nullish(),
					state: z.string().nullish(),
					media: z.looseObject({}).nullish(),
					startTime: z.string().nullish(),
					answerTime: z.string().nullish(),
					endTime: z.string().nullish(),
					parentCallId: z.union([z.string(), z.number()]).nullish(),
					machineDetection: z.looseObject({}).nullish(),
					ringDuration: z.union([z.string(), z.number()]).nullish(),
					callsConfigurationId: z.union([z.string(), z.number()]).nullish(),
					platform: z.looseObject({}).nullish(),
					conferenceId: z.union([z.string(), z.number()]).nullish(),
					customData: z.record(z.string(), z.json()).nullish(),
					dialogId: z.union([z.string(), z.number()]).nullish(),
					externalId: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'voice.createDialogWithExistingCalls': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			callsConfigurationId: z.union([z.string(), z.number()]).nullish(),
			platform: z
				.looseObject({
					entityId: z.union([z.string(), z.number()]).nullish(),
					applicationId: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			state: z.string().nullish(),
			startTime: z.string().nullish(),
			establishTime: z.string().nullish(),
			endTime: z.string().nullish(),
			parentCall: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					endpoint: z.looseObject({ type: z.string().nullish() }).nullish(),
					from: z.union([z.string(), z.number()]).nullish(),
					to: z.union([z.string(), z.number()]).nullish(),
					direction: z.string().nullish(),
					state: z.string().nullish(),
					media: z.looseObject({}).nullish(),
					startTime: z.string().nullish(),
					answerTime: z.string().nullish(),
					endTime: z.string().nullish(),
					parentCallId: z.union([z.string(), z.number()]).nullish(),
					machineDetection: z.looseObject({}).nullish(),
					ringDuration: z.union([z.string(), z.number()]).nullish(),
					callsConfigurationId: z.union([z.string(), z.number()]).nullish(),
					platform: z.looseObject({}).nullish(),
					conferenceId: z.union([z.string(), z.number()]).nullish(),
					customData: z.record(z.string(), z.json()).nullish(),
					dialogId: z.union([z.string(), z.number()]).nullish(),
					externalId: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			childCall: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					endpoint: z.looseObject({ type: z.string().nullish() }).nullish(),
					from: z.union([z.string(), z.number()]).nullish(),
					to: z.union([z.string(), z.number()]).nullish(),
					direction: z.string().nullish(),
					state: z.string().nullish(),
					media: z.looseObject({}).nullish(),
					startTime: z.string().nullish(),
					answerTime: z.string().nullish(),
					endTime: z.string().nullish(),
					parentCallId: z.union([z.string(), z.number()]).nullish(),
					machineDetection: z.looseObject({}).nullish(),
					ringDuration: z.union([z.string(), z.number()]).nullish(),
					callsConfigurationId: z.union([z.string(), z.number()]).nullish(),
					platform: z.looseObject({}).nullish(),
					conferenceId: z.union([z.string(), z.number()]).nullish(),
					customData: z.record(z.string(), z.json()).nullish(),
					dialogId: z.union([z.string(), z.number()]).nullish(),
					externalId: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'voice.getDialog': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			callsConfigurationId: z.union([z.string(), z.number()]).nullish(),
			platform: z
				.looseObject({
					entityId: z.union([z.string(), z.number()]).nullish(),
					applicationId: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			state: z.string().nullish(),
			startTime: z.string().nullish(),
			establishTime: z.string().nullish(),
			endTime: z.string().nullish(),
			parentCall: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					endpoint: z.looseObject({ type: z.string().nullish() }).nullish(),
					from: z.union([z.string(), z.number()]).nullish(),
					to: z.union([z.string(), z.number()]).nullish(),
					direction: z.string().nullish(),
					state: z.string().nullish(),
					media: z.looseObject({}).nullish(),
					startTime: z.string().nullish(),
					answerTime: z.string().nullish(),
					endTime: z.string().nullish(),
					parentCallId: z.union([z.string(), z.number()]).nullish(),
					machineDetection: z.looseObject({}).nullish(),
					ringDuration: z.union([z.string(), z.number()]).nullish(),
					callsConfigurationId: z.union([z.string(), z.number()]).nullish(),
					platform: z.looseObject({}).nullish(),
					conferenceId: z.union([z.string(), z.number()]).nullish(),
					customData: z.record(z.string(), z.json()).nullish(),
					dialogId: z.union([z.string(), z.number()]).nullish(),
					externalId: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			childCall: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					endpoint: z.looseObject({ type: z.string().nullish() }).nullish(),
					from: z.union([z.string(), z.number()]).nullish(),
					to: z.union([z.string(), z.number()]).nullish(),
					direction: z.string().nullish(),
					state: z.string().nullish(),
					media: z.looseObject({}).nullish(),
					startTime: z.string().nullish(),
					answerTime: z.string().nullish(),
					endTime: z.string().nullish(),
					parentCallId: z.union([z.string(), z.number()]).nullish(),
					machineDetection: z.looseObject({}).nullish(),
					ringDuration: z.union([z.string(), z.number()]).nullish(),
					callsConfigurationId: z.union([z.string(), z.number()]).nullish(),
					platform: z.looseObject({}).nullish(),
					conferenceId: z.union([z.string(), z.number()]).nullish(),
					customData: z.record(z.string(), z.json()).nullish(),
					dialogId: z.union([z.string(), z.number()]).nullish(),
					externalId: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'voice.getDialogsHistory': z
		.looseObject({
			results: z.array(z.looseObject({})).nullish(),
			paging: z
				.looseObject({
					page: z.union([z.string(), z.number()]).nullish(),
					size: z.union([z.string(), z.number()]).nullish(),
					totalPages: z.union([z.string(), z.number()]).nullish(),
					totalResults: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'voice.getDialogHistory': z
		.looseObject({
			dialogId: z.union([z.string(), z.number()]).nullish(),
			callsConfigurationId: z.union([z.string(), z.number()]).nullish(),
			platform: z
				.looseObject({
					entityId: z.union([z.string(), z.number()]).nullish(),
					applicationId: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			state: z.string().nullish(),
			startTime: z.string().nullish(),
			establishTime: z.string().nullish(),
			endTime: z.string().nullish(),
			parentCallId: z.union([z.string(), z.number()]).nullish(),
			childCallId: z.union([z.string(), z.number()]).nullish(),
			duration: z.union([z.string(), z.number()]).nullish(),
			recording: z
				.looseObject({
					composedFiles: z.array(z.record(z.string(), z.json())).nullish(),
					callRecordings: z.array(z.record(z.string(), z.json())).nullish(),
				})
				.nullish(),
			errorCode: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
				})
				.nullish(),
			hangupSource: z.string().nullish(),
		})
		.refine(hasPayload),
	'voice.hangupDialog': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			callsConfigurationId: z.union([z.string(), z.number()]).nullish(),
			platform: z
				.looseObject({
					entityId: z.union([z.string(), z.number()]).nullish(),
					applicationId: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			state: z.string().nullish(),
			startTime: z.string().nullish(),
			establishTime: z.string().nullish(),
			endTime: z.string().nullish(),
			parentCall: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					endpoint: z.looseObject({ type: z.string().nullish() }).nullish(),
					from: z.union([z.string(), z.number()]).nullish(),
					to: z.union([z.string(), z.number()]).nullish(),
					direction: z.string().nullish(),
					state: z.string().nullish(),
					media: z.looseObject({}).nullish(),
					startTime: z.string().nullish(),
					answerTime: z.string().nullish(),
					endTime: z.string().nullish(),
					parentCallId: z.union([z.string(), z.number()]).nullish(),
					machineDetection: z.looseObject({}).nullish(),
					ringDuration: z.union([z.string(), z.number()]).nullish(),
					callsConfigurationId: z.union([z.string(), z.number()]).nullish(),
					platform: z.looseObject({}).nullish(),
					conferenceId: z.union([z.string(), z.number()]).nullish(),
					customData: z.record(z.string(), z.json()).nullish(),
					dialogId: z.union([z.string(), z.number()]).nullish(),
					externalId: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			childCall: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					endpoint: z.looseObject({ type: z.string().nullish() }).nullish(),
					from: z.union([z.string(), z.number()]).nullish(),
					to: z.union([z.string(), z.number()]).nullish(),
					direction: z.string().nullish(),
					state: z.string().nullish(),
					media: z.looseObject({}).nullish(),
					startTime: z.string().nullish(),
					answerTime: z.string().nullish(),
					endTime: z.string().nullish(),
					parentCallId: z.union([z.string(), z.number()]).nullish(),
					machineDetection: z.looseObject({}).nullish(),
					ringDuration: z.union([z.string(), z.number()]).nullish(),
					callsConfigurationId: z.union([z.string(), z.number()]).nullish(),
					platform: z.looseObject({}).nullish(),
					conferenceId: z.union([z.string(), z.number()]).nullish(),
					customData: z.record(z.string(), z.json()).nullish(),
					dialogId: z.union([z.string(), z.number()]).nullish(),
					externalId: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'numbers.listOwnedNumbers': z
		.looseObject({
			numbers: z.array(z.looseObject({ type: z.string().nullish() })).nullish(),
			numberCount: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'numbers.purchaseNumber': z
		.looseObject({
			numberKey: z.string().nullish(),
			number: z.string().nullish(),
			country: z.string().nullish(),
			countryName: z.string().nullish(),
			type: z.string().nullish(),
			capabilities: z.array(z.string()).nullish(),
			shared: z.boolean().nullish(),
			price: z
				.looseObject({
					pricePerMonth: z.union([z.string(), z.number()]).nullish(),
					setupPrice: z.union([z.string(), z.number()]).nullish(),
					initialMonthPrice: z.union([z.string(), z.number()]).nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			network: z.string().nullish(),
			keywords: z.array(z.string()).nullish(),
			voiceSetup: z
				.looseObject({
					applicationId: z.union([z.string(), z.number()]).nullish(),
					entityId: z.union([z.string(), z.number()]).nullish(),
					action: z.looseObject({ type: z.string().nullish() }).nullish(),
					channel: z.string().nullish(),
				})
				.nullish(),
			reservationStatus: z.string().nullish(),
			additionalSetupRequired: z.boolean().nullish(),
			editPermissions: z
				.looseObject({
					canEditNumber: z.boolean().nullish(),
					canEditConfiguration: z.boolean().nullish(),
				})
				.nullish(),
			note: z.string().nullish(),
			applicationId: z.union([z.string(), z.number()]).nullish(),
			entityId: z.union([z.string(), z.number()]).nullish(),
		})
		.nullable()
		.refine(hasPayload),
	'numbers.getCampaignNumbers': z
		.looseObject({ numberPreviews: z.array(z.looseObject({})).nullish() })
		.refine(hasPayload),
	'numbers.getAvailableNumbers': z
		.looseObject({
			numbers: z.array(z.looseObject({ type: z.string().nullish() })).nullish(),
			numberCount: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'numbers.getSingleOwnedNumber': z
		.looseObject({
			numberKey: z.string().nullish(),
			number: z.string().nullish(),
			country: z.string().nullish(),
			countryName: z.string().nullish(),
			type: z.string().nullish(),
			capabilities: z.array(z.string()).nullish(),
			shared: z.boolean().nullish(),
			price: z
				.looseObject({
					pricePerMonth: z.union([z.string(), z.number()]).nullish(),
					setupPrice: z.union([z.string(), z.number()]).nullish(),
					initialMonthPrice: z.union([z.string(), z.number()]).nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			network: z.string().nullish(),
			keywords: z.array(z.string()).nullish(),
			voiceSetup: z
				.looseObject({
					applicationId: z.union([z.string(), z.number()]).nullish(),
					entityId: z.union([z.string(), z.number()]).nullish(),
					action: z.looseObject({ type: z.string().nullish() }).nullish(),
					channel: z.string().nullish(),
				})
				.nullish(),
			reservationStatus: z.string().nullish(),
			additionalSetupRequired: z.boolean().nullish(),
			editPermissions: z
				.looseObject({
					canEditNumber: z.boolean().nullish(),
					canEditConfiguration: z.boolean().nullish(),
				})
				.nullish(),
			note: z.string().nullish(),
			applicationId: z.union([z.string(), z.number()]).nullish(),
			entityId: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'numbers.updateOwnedNumber': z
		.looseObject({
			numberKey: z.string().nullish(),
			number: z.string().nullish(),
			country: z.string().nullish(),
			countryName: z.string().nullish(),
			type: z.string().nullish(),
			capabilities: z.array(z.string()).nullish(),
			shared: z.boolean().nullish(),
			price: z
				.looseObject({
					pricePerMonth: z.union([z.string(), z.number()]).nullish(),
					setupPrice: z.union([z.string(), z.number()]).nullish(),
					initialMonthPrice: z.union([z.string(), z.number()]).nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			network: z.string().nullish(),
			keywords: z.array(z.string()).nullish(),
			voiceSetup: z
				.looseObject({
					applicationId: z.union([z.string(), z.number()]).nullish(),
					entityId: z.union([z.string(), z.number()]).nullish(),
					action: z.looseObject({ type: z.string().nullish() }).nullish(),
					channel: z.string().nullish(),
				})
				.nullish(),
			reservationStatus: z.string().nullish(),
			additionalSetupRequired: z.boolean().nullish(),
			editPermissions: z
				.looseObject({
					canEditNumber: z.boolean().nullish(),
					canEditConfiguration: z.boolean().nullish(),
				})
				.nullish(),
			note: z.string().nullish(),
			applicationId: z.union([z.string(), z.number()]).nullish(),
			entityId: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'numbers.cancelNumber': z.null().nullable(),
	'numbers.getVoiceSetupOnNumber': z
		.looseObject({
			applicationId: z.union([z.string(), z.number()]).nullish(),
			entityId: z.union([z.string(), z.number()]).nullish(),
			action: z
				.looseObject({
					type: z.string().nullish(),
					description: z.string().nullish(),
				})
				.nullish(),
			channel: z.string().nullish(),
		})
		.refine(hasPayload),
	'numbers.updateVoiceSetupOnNumber': z
		.looseObject({
			applicationId: z.union([z.string(), z.number()]).nullish(),
			entityId: z.union([z.string(), z.number()]).nullish(),
			action: z
				.looseObject({
					type: z.string().nullish(),
					description: z.string().nullish(),
				})
				.nullish(),
			channel: z.string().nullish(),
		})
		.refine(hasPayload),
	'numbers.createVoiceSetupOnNumber': z
		.looseObject({
			applicationId: z.union([z.string(), z.number()]).nullish(),
			entityId: z.union([z.string(), z.number()]).nullish(),
			action: z
				.looseObject({
					type: z.string().nullish(),
					description: z.string().nullish(),
				})
				.nullish(),
			channel: z.string().nullish(),
		})
		.nullable()
		.refine(hasPayload),
	'numbers.deleteVoiceSetupOnNumber': z.null().nullable(),
	'numbers.getCnam': z
		.looseObject({
			storage: z
				.looseObject({
					enabled: z.boolean().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			delivery: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
		})
		.refine(hasPayload),
	'numbers.updateCnam': z
		.looseObject({
			storage: z
				.looseObject({
					enabled: z.boolean().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			delivery: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
		})
		.refine(hasPayload),
	'numbers.createCnam': z
		.looseObject({
			storage: z
				.looseObject({
					enabled: z.boolean().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			delivery: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
		})
		.refine(hasPayload),
	'numbers.deleteCnam': z
		.looseObject({
			storage: z
				.looseObject({
					enabled: z.boolean().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			delivery: z.looseObject({ enabled: z.boolean().nullish() }).nullish(),
		})
		.refine(hasPayload),
	'numbers.getCnamStatus': z
		.looseObject({
			storage: z
				.looseObject({
					status: z.string().nullish(),
					reason: z.string().nullish(),
				})
				.nullish(),
			delivery: z
				.looseObject({
					status: z.string().nullish(),
					reason: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'numbers.validateEmergencyService': z
		.looseObject({
			validAddresses: z
				.array(z.looseObject({ name: z.string().nullish() }))
				.nullish(),
		})
		.refine(hasPayload),
	'numbers.getEmergencyService': z
		.looseObject({
			enabled: z.boolean().nullish(),
			address: z
				.looseObject({
					name: z.string().nullish(),
					streetName: z.string().nullish(),
					streetNumber: z.string().nullish(),
					city: z.string().nullish(),
					countryCode: z.string().nullish(),
					stateCode: z.string().nullish(),
					zipCode: z.string().nullish(),
					direction: z.string().nullish(),
					suite: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'numbers.updateEmergencyService': z
		.looseObject({
			enabled: z.boolean().nullish(),
			address: z
				.looseObject({
					name: z.string().nullish(),
					streetName: z.string().nullish(),
					streetNumber: z.string().nullish(),
					city: z.string().nullish(),
					countryCode: z.string().nullish(),
					stateCode: z.string().nullish(),
					zipCode: z.string().nullish(),
					direction: z.string().nullish(),
					suite: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'numbers.createEmergencyService': z
		.looseObject({
			enabled: z.boolean().nullish(),
			address: z
				.looseObject({
					name: z.string().nullish(),
					streetName: z.string().nullish(),
					streetNumber: z.string().nullish(),
					city: z.string().nullish(),
					countryCode: z.string().nullish(),
					stateCode: z.string().nullish(),
					zipCode: z.string().nullish(),
					direction: z.string().nullish(),
					suite: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'numbers.deleteEmergencyService': z
		.looseObject({
			enabled: z.boolean().nullish(),
			address: z
				.looseObject({
					name: z.string().nullish(),
					streetName: z.string().nullish(),
					streetNumber: z.string().nullish(),
					city: z.string().nullish(),
					countryCode: z.string().nullish(),
					stateCode: z.string().nullish(),
					zipCode: z.string().nullish(),
					direction: z.string().nullish(),
					suite: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'numbers.getEmergencyServiceStatus': z
		.looseObject({
			emergencyService: z
				.looseObject({
					status: z.string().nullish(),
					reason: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'numbers.getBrands': z
		.looseObject({
			results: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
			paging: z
				.looseObject({
					page: z.union([z.string(), z.number()]).nullish(),
					size: z.union([z.string(), z.number()]).nullish(),
					totalPages: z.union([z.string(), z.number()]).nullish(),
					totalResults: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'numbers.createBrand': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			applicationId: z.union([z.string(), z.number()]).nullish(),
			entityId: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			stage: z.string().nullish(),
			website: z.string().nullish(),
			createdDate: z.string().nullish(),
			lastModifiedDate: z.string().nullish(),
			type: z.string().nullish(),
		})
		.refine(hasPayload),
	'numbers.getBrand': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			applicationId: z.union([z.string(), z.number()]).nullish(),
			entityId: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			stage: z.string().nullish(),
			website: z.string().nullish(),
			createdDate: z.string().nullish(),
			lastModifiedDate: z.string().nullish(),
			type: z.string().nullish(),
		})
		.refine(hasPayload),
	'numbers.updateBrand': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			applicationId: z.union([z.string(), z.number()]).nullish(),
			entityId: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			stage: z.string().nullish(),
			website: z.string().nullish(),
			createdDate: z.string().nullish(),
			lastModifiedDate: z.string().nullish(),
			type: z.string().nullish(),
		})
		.refine(hasPayload),
	'numbers.deleteBrand': z.null().nullable(),
	'numbers.registerBrand': z
		.union([z.null(), z.looseObject({})])
		.nullable()
		.refine(hasPayload),
	'numbers.getBrandRegistrarStatuses': z
		.array(
			z.looseObject({
				registrar: z.string().nullish(),
				state: z.string().nullish(),
				brandIdentityStatus: z.string().nullish(),
				brandAuthenticationStatus: z.string().nullish(),
				rejectionReason: z.string().nullish(),
			}),
		)
		.refine(hasPayload),
	'numbers.brandAuthVerification': z.null().nullable(),
	'numbers.submitBrandAppeal': z
		.looseObject({ appealId: z.union([z.string(), z.number()]).nullish() })
		.refine(hasPayload),
	'numbers.getBrandAppeals': z
		.looseObject({
			appeals: z
				.array(z.looseObject({ status: z.string().nullish() }))
				.nullish(),
		})
		.refine(hasPayload),
	'numbers.getBrandVets': z
		.looseObject({
			results: z
				.array(
					z.looseObject({
						status: z.string().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
			paging: z
				.looseObject({
					page: z.union([z.string(), z.number()]).nullish(),
					size: z.union([z.string(), z.number()]).nullish(),
					totalPages: z.union([z.string(), z.number()]).nullish(),
					totalResults: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'numbers.vetBrand': z
		.looseObject({
			vetId: z.union([z.string(), z.number()]).nullish(),
			brandId: z.union([z.string(), z.number()]).nullish(),
			score: z.union([z.string(), z.number()]).nullish(),
			vettedDate: z.string().nullish(),
			enhancedVettedDate: z.string().nullish(),
			status: z.string().nullish(),
			type: z.string().nullish(),
			imported: z.boolean().nullish(),
			importedVetProvider: z.string().nullish(),
		})
		.refine(hasPayload),
	'numbers.getBrandVet': z
		.looseObject({
			vetId: z.union([z.string(), z.number()]).nullish(),
			brandId: z.union([z.string(), z.number()]).nullish(),
			score: z.union([z.string(), z.number()]).nullish(),
			vettedDate: z.string().nullish(),
			enhancedVettedDate: z.string().nullish(),
			status: z.string().nullish(),
			type: z.string().nullish(),
			imported: z.boolean().nullish(),
			importedVetProvider: z.string().nullish(),
		})
		.refine(hasPayload),
	'numbers.updateBrandVet': z
		.looseObject({
			vetId: z.union([z.string(), z.number()]).nullish(),
			brandId: z.union([z.string(), z.number()]).nullish(),
			score: z.union([z.string(), z.number()]).nullish(),
			vettedDate: z.string().nullish(),
			enhancedVettedDate: z.string().nullish(),
			status: z.string().nullish(),
			type: z.string().nullish(),
			imported: z.boolean().nullish(),
			importedVetProvider: z.string().nullish(),
		})
		.refine(hasPayload),
	'numbers.importExistingBrandVet': z
		.looseObject({
			vetId: z.union([z.string(), z.number()]).nullish(),
			brandId: z.union([z.string(), z.number()]).nullish(),
			score: z.union([z.string(), z.number()]).nullish(),
			vettedDate: z.string().nullish(),
			enhancedVettedDate: z.string().nullish(),
			status: z.string().nullish(),
			type: z.string().nullish(),
			imported: z.boolean().nullish(),
			importedVetProvider: z.string().nullish(),
		})
		.refine(hasPayload),
	'numbers.getCampaigns': z
		.looseObject({
			results: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
			paging: z
				.looseObject({
					page: z.union([z.string(), z.number()]).nullish(),
					size: z.union([z.string(), z.number()]).nullish(),
					totalPages: z.union([z.string(), z.number()]).nullish(),
					totalResults: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'numbers.createCampaign': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			referenceId: z.union([z.string(), z.number()]).nullish(),
			applicationId: z.union([z.string(), z.number()]).nullish(),
			entityId: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			createdDate: z.string().nullish(),
			lastModifiedDate: z.string().nullish(),
			stage: z.string().nullish(),
			priority: z
				.looseObject({
					priorityId: z.union([z.string(), z.number()]).nullish(),
					submittedDate: z.string().nullish(),
				})
				.nullish(),
			campaignFeedback: z
				.looseObject({
					rejectionReasons: z.array(z.string()).nullish(),
					rejectionDetails: z.array(z.record(z.string(), z.json())).nullish(),
					rejectionDate: z.string().nullish(),
				})
				.nullish(),
			type: z.string().nullish(),
		})
		.refine(hasPayload),
	'numbers.createTollFreeCampaign': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			referenceId: z.union([z.string(), z.number()]).nullish(),
			applicationId: z.union([z.string(), z.number()]).nullish(),
			entityId: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			createdDate: z.string().nullish(),
			lastModifiedDate: z.string().nullish(),
			stage: z.string().nullish(),
			priority: z
				.looseObject({
					priorityId: z.union([z.string(), z.number()]).nullish(),
					submittedDate: z.string().nullish(),
				})
				.nullish(),
			type: z.string().nullish(),
			campaignFeedback: z
				.looseObject({
					rejectionReasons: z.array(z.string()).nullish(),
					rejectionDetails: z.array(z.record(z.string(), z.json())).nullish(),
					rejectionDate: z.string().nullish(),
				})
				.nullish(),
			privacyPolicyUrl: z.string().nullish(),
			termsAndConditionsUrl: z.string().nullish(),
			messageVolume: z.string().nullish(),
			numbers: z.array(z.string()).nullish(),
			numberKeys: z.array(z.string()).nullish(),
			numberPreviews: z.array(z.looseObject({})).nullish(),
			useCase: z.string().nullish(),
			programSummary: z.string().nullish(),
			exampleMessage: z.string().nullish(),
			optIns: z
				.looseObject({
					keyword: z.looseObject({}).nullish(),
					web: z.looseObject({}).nullish(),
					verbal: z.looseObject({}).nullish(),
					interactiveVoiceResponse: z.looseObject({}).nullish(),
				})
				.nullish(),
			optInImageURLs: z.array(z.string()).nullish(),
			additionalInformation: z.string().nullish(),
			countryCode: z.string().nullish(),
			address: z
				.looseObject({
					city: z.string().nullish(),
					state: z.string().nullish(),
					street: z.string().nullish(),
					zipCode: z.string().nullish(),
				})
				.nullish(),
			supportPhone: z.string().nullish(),
			supportEmail: z.string().nullish(),
			businessContactFirstName: z.string().nullish(),
			businessContactLastName: z.string().nullish(),
			legalName: z.string().nullish(),
			businessDBA: z.string().nullish(),
			businessName: z.string().nullish(),
			businessWebsite: z.string().nullish(),
			customerCareEmail: z.string().nullish(),
			taxId: z.union([z.string(), z.number()]).nullish(),
			taxIdIssuingCountry: z.string().nullish(),
			legalEntityType: z.string().nullish(),
			businessRegistrationType: z.string().nullish(),
			priorityId: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'numbers.getCampaign': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			referenceId: z.union([z.string(), z.number()]).nullish(),
			applicationId: z.union([z.string(), z.number()]).nullish(),
			entityId: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			createdDate: z.string().nullish(),
			lastModifiedDate: z.string().nullish(),
			stage: z.string().nullish(),
			priority: z
				.looseObject({
					priorityId: z.union([z.string(), z.number()]).nullish(),
					submittedDate: z.string().nullish(),
				})
				.nullish(),
			campaignFeedback: z
				.looseObject({
					rejectionReasons: z.array(z.string()).nullish(),
					rejectionDetails: z.array(z.record(z.string(), z.json())).nullish(),
					rejectionDate: z.string().nullish(),
				})
				.nullish(),
			type: z.string().nullish(),
		})
		.refine(hasPayload),
	'numbers.updateCampaign': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			referenceId: z.union([z.string(), z.number()]).nullish(),
			applicationId: z.union([z.string(), z.number()]).nullish(),
			entityId: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			createdDate: z.string().nullish(),
			lastModifiedDate: z.string().nullish(),
			stage: z.string().nullish(),
			priority: z
				.looseObject({
					priorityId: z.union([z.string(), z.number()]).nullish(),
					submittedDate: z.string().nullish(),
				})
				.nullish(),
			campaignFeedback: z
				.looseObject({
					rejectionReasons: z.array(z.string()).nullish(),
					rejectionDetails: z.array(z.record(z.string(), z.json())).nullish(),
					rejectionDate: z.string().nullish(),
				})
				.nullish(),
			type: z.string().nullish(),
		})
		.refine(hasPayload),
	'numbers.deleteCampaign': z.null().nullable(),
	'numbers.registerCampaign': z
		.union([z.null(), z.looseObject({})])
		.nullable()
		.refine(hasPayload),
	'numbers.getCampaignNetworkStatuses': z
		.array(
			z.looseObject({
				network: z.string().nullish(),
				state: z.string().nullish(),
				messageClass: z.string().nullish(),
				throughput: z.union([z.string(), z.number()]).nullish(),
				brandTier: z.string().nullish(),
			}),
		)
		.refine(hasPayload),
	'subscriptions.getSubscriptions': z
		.looseObject({
			results: z.array(z.looseObject({ name: z.string().nullish() })).nullish(),
			paging: z
				.looseObject({
					page: z.union([z.string(), z.number()]).nullish(),
					size: z.union([z.string(), z.number()]).nullish(),
					totalPages: z.union([z.string(), z.number()]).nullish(),
					totalResults: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'subscriptions.createSubscription': z
		.looseObject({
			subscriptionId: z.union([z.string(), z.number()]).nullish(),
			profile: z
				.looseObject({
					profileId: z.union([z.string(), z.number()]).nullish(),
					security: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'subscriptions.getSubscription': z
		.looseObject({
			subscriptionId: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			subscriptionGroupId: z.union([z.string(), z.number()]).nullish(),
			profile: z
				.looseObject({
					profileId: z.union([z.string(), z.number()]).nullish(),
					security: z.looseObject({}).nullish(),
				})
				.nullish(),
			events: z.array(z.json()).nullish(),
			criteria: z.array(z.looseObject({})).nullish(),
			resources: z.array(z.string()).nullish(),
			users: z.array(z.string()).nullish(),
			keywords: z.array(z.string()).nullish(),
		})
		.refine(hasPayload),
	'subscriptions.updateSubscription': z
		.looseObject({
			subscriptionId: z.union([z.string(), z.number()]).nullish(),
			profile: z
				.looseObject({
					profileId: z.union([z.string(), z.number()]).nullish(),
					security: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'subscriptions.deleteSubscription': z
		.looseObject({
			subscriptionId: z.union([z.string(), z.number()]).nullish(),
			profile: z
				.looseObject({
					profileId: z.union([z.string(), z.number()]).nullish(),
					security: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'subscriptions.getProfiles': z
		.looseObject({
			results: z.array(z.looseObject({})).nullish(),
			paging: z
				.looseObject({
					page: z.union([z.string(), z.number()]).nullish(),
					size: z.union([z.string(), z.number()]).nullish(),
					totalPages: z.union([z.string(), z.number()]).nullish(),
					totalResults: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'subscriptions.createProfile': z
		.looseObject({
			profileId: z.union([z.string(), z.number()]).nullish(),
			security: z
				.looseObject({ authId: z.union([z.string(), z.number()]).nullish() })
				.nullish(),
		})
		.refine(hasPayload),
	'subscriptions.getProfile': z
		.looseObject({
			profileId: z.union([z.string(), z.number()]).nullish(),
			webhook: z
				.looseObject({
					contentType: z.string().nullish(),
					notifyUrl: z.string().nullish(),
				})
				.nullish(),
			security: z
				.looseObject({ authId: z.union([z.string(), z.number()]).nullish() })
				.nullish(),
			clientCertificateId: z.union([z.string(), z.number()]).nullish(),
			maxBucketSize: z.union([z.string(), z.number()]).nullish(),
			windowSize: z.union([z.string(), z.number()]).nullish(),
			connectTimeout: z.union([z.string(), z.number()]).nullish(),
			readTimeout: z.union([z.string(), z.number()]).nullish(),
			enabledSSLProtocols: z.array(z.string()).nullish(),
			responseRegex: z.string().nullish(),
			responseBodyRegex: z.string().nullish(),
			rateLimit: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'subscriptions.updateProfile': z
		.looseObject({
			profileId: z.union([z.string(), z.number()]).nullish(),
			security: z
				.looseObject({ authId: z.union([z.string(), z.number()]).nullish() })
				.nullish(),
		})
		.refine(hasPayload),
	'subscriptions.deleteProfile': z
		.looseObject({
			profileId: z.union([z.string(), z.number()]).nullish(),
			security: z
				.looseObject({ authId: z.union([z.string(), z.number()]).nullish() })
				.nullish(),
		})
		.refine(hasPayload),
	'subscriptions.getSecuritySettings': z
		.looseObject({
			results: z.array(z.looseObject({ type: z.string().nullish() })).nullish(),
			paging: z
				.looseObject({
					page: z.union([z.string(), z.number()]).nullish(),
					size: z.union([z.string(), z.number()]).nullish(),
					totalPages: z.union([z.string(), z.number()]).nullish(),
					totalResults: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'subscriptions.createSecuritySettings': z
		.looseObject({ authId: z.union([z.string(), z.number()]).nullish() })
		.refine(hasPayload),
	'subscriptions.getSecuritySetting': z
		.looseObject({
			authId: z.union([z.string(), z.number()]).nullish(),
			type: z.string().nullish(),
		})
		.refine(hasPayload),
	'subscriptions.updateSecuritySettings': z
		.looseObject({ authId: z.union([z.string(), z.number()]).nullish() })
		.refine(hasPayload),
	'subscriptions.deleteSecuritySettings': z
		.looseObject({ authId: z.union([z.string(), z.number()]).nullish() })
		.refine(hasPayload),
	'subscriptions.getCertificatesDetailsPage': z
		.looseObject({
			results: z.array(z.looseObject({})).nullish(),
			paging: z
				.looseObject({
					page: z.union([z.string(), z.number()]).nullish(),
					size: z.union([z.string(), z.number()]).nullish(),
					totalPages: z.union([z.string(), z.number()]).nullish(),
					totalResults: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'subscriptions.uploadCertificate': z
		.looseObject({
			certificateId: z.union([z.string(), z.number()]).nullish(),
			status: z.string().nullish(),
		})
		.refine(hasPayload),
	'subscriptions.getCertificateDetails': z
		.looseObject({
			certificateId: z.union([z.string(), z.number()]).nullish(),
			issuedBy: z.string().nullish(),
			issuedTo: z.string().nullish(),
			validFrom: z.union([z.string(), z.number()]).nullish(),
			validUntil: z.union([z.string(), z.number()]).nullish(),
			certificateStatus: z.string().nullish(),
			serialNumber: z.string().nullish(),
		})
		.refine(hasPayload),
	'sms.listLogs': z
		.looseObject({
			results: z
				.array(
					z.looseObject({ status: z.record(z.string(), z.json()).nullish() }),
				)
				.nullish(),
			cursor: z
				.looseObject({
					limit: z.union([z.string(), z.number()]).nullish(),
					nextCursor: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'sms.listInbound': z
		.looseObject({
			results: z.array(z.looseObject({ text: z.string().nullish() })).nullish(),
			messageCount: z.union([z.string(), z.number()]).nullish(),
			pendingMessageCount: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'sms.listDeliveryReports': z
		.looseObject({
			results: z
				.array(
					z.looseObject({ status: z.record(z.string(), z.json()).nullish() }),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'sms.listLegacyReports': z
		.looseObject({
			results: z
				.array(
					z.looseObject({ status: z.record(z.string(), z.json()).nullish() }),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'sms.previewMessage': z
		.looseObject({
			originalText: z.string().nullish(),
			previews: z.array(z.looseObject({})).nullish(),
		})
		.refine(hasPayload),
	'sms.getScheduledMessages': z
		.looseObject({
			bulkId: z.union([z.string(), z.number()]).nullish(),
			sendAt: z.string().nullish(),
		})
		.refine(hasPayload),
	'sms.rescheduleMessages': z
		.looseObject({
			bulkId: z.union([z.string(), z.number()]).nullish(),
			sendAt: z.string().nullish(),
		})
		.refine(hasPayload),
	'sms.getScheduledMessagesStatus': z
		.looseObject({
			bulkId: z.union([z.string(), z.number()]).nullish(),
			status: z.string().nullish(),
		})
		.refine(hasPayload),
	'sms.updateScheduledMessagesStatus': z
		.looseObject({
			bulkId: z.union([z.string(), z.number()]).nullish(),
			status: z.string().nullish(),
		})
		.refine(hasPayload),
	'mms.sendMessages': z
		.looseObject({
			bulkId: z.union([z.string(), z.number()]).nullish(),
			messages: z
				.array(
					z.looseObject({ status: z.record(z.string(), z.json()).nullish() }),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'mms.getInboundMessages': z
		.looseObject({
			results: z
				.array(
					z.looseObject({
						message: z.array(z.record(z.string(), z.json())).nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'mms.getOutboundMessageDeliveryReports': z
		.looseObject({
			results: z
				.array(
					z.looseObject({ status: z.record(z.string(), z.json()).nullish() }),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'mms.getOutboundMessageLogs': z
		.looseObject({
			results: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						status: z.record(z.string(), z.json()).nullish(),
					}),
				)
				.nullish(),
			cursor: z
				.looseObject({
					limit: z.union([z.string(), z.number()]).nullish(),
					nextCursor: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'whatsapp.markMessageAsRead': z.null().nullable(),
	'whatsapp.getUpiPayuPaymentStatus': z
		.looseObject({
			callbackData: z.json().nullish(),
			status: z.json().nullish(),
		})
		.refine(hasPayload),
	'whatsapp.getBrazilPaymentStatus': z
		.looseObject({
			callbackData: z.json().nullish(),
			status: z.json().nullish(),
		})
		.refine(hasPayload),
	'whatsapp.getUpiPaymentStatus': z
		.looseObject({
			callbackData: z.json().nullish(),
			status: z.json().nullish(),
		})
		.refine(hasPayload),
	'whatsapp.getTemplates': z
		.looseObject({
			templates: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'whatsapp.createTemplate': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			businessAccountId: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			language: z.string().nullish(),
			status: z.string().nullish(),
			category: z.string().nullish(),
			structure: z
				.looseObject({
					header: z.looseObject({}).nullish(),
					body: z
						.looseObject({
							text: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					footer: z.looseObject({ text: z.string().nullish() }).nullish(),
					buttons: z.array(z.record(z.string(), z.json())).nullish(),
					carousel: z.looseObject({}).nullish(),
					limitedTimeOffer: z
						.looseObject({ text: z.string().nullish() })
						.nullish(),
					callPermissionRequest: z.record(z.string(), z.json()).nullish(),
					shorteningOptions: z.looseObject({}).nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
			quality: z.string().nullish(),
			validityPeriod: z
				.looseObject({
					amount: z.union([z.string(), z.number()]).nullish(),
					timeUnit: z.string().nullish(),
				})
				.nullish(),
			platform: z
				.looseObject({
					entityId: z.union([z.string(), z.number()]).nullish(),
					applicationId: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			createdAt: z.string().nullish(),
			lastUpdatedAt: z.string().nullish(),
			libraryTemplateName: z.string().nullish(),
		})
		.refine(hasPayload),
	'whatsapp.deleteTemplate': z.null().nullable(),
	'whatsapp.getTemplate': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			businessAccountId: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			language: z.string().nullish(),
			status: z.string().nullish(),
			category: z.string().nullish(),
			structure: z
				.looseObject({
					header: z.looseObject({}).nullish(),
					body: z
						.looseObject({
							text: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					footer: z.looseObject({ text: z.string().nullish() }).nullish(),
					buttons: z.array(z.record(z.string(), z.json())).nullish(),
					carousel: z.looseObject({}).nullish(),
					limitedTimeOffer: z
						.looseObject({ text: z.string().nullish() })
						.nullish(),
					callPermissionRequest: z.record(z.string(), z.json()).nullish(),
					shorteningOptions: z.looseObject({}).nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
			quality: z.string().nullish(),
			validityPeriod: z
				.looseObject({
					amount: z.union([z.string(), z.number()]).nullish(),
					timeUnit: z.string().nullish(),
				})
				.nullish(),
			platform: z
				.looseObject({
					entityId: z.union([z.string(), z.number()]).nullish(),
					applicationId: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			createdAt: z.string().nullish(),
			lastUpdatedAt: z.string().nullish(),
			libraryTemplateName: z.string().nullish(),
		})
		.refine(hasPayload),
	'whatsapp.editTemplate': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			businessAccountId: z.union([z.string(), z.number()]).nullish(),
			name: z.string().nullish(),
			language: z.string().nullish(),
			status: z.string().nullish(),
			category: z.string().nullish(),
			structure: z
				.looseObject({
					header: z.looseObject({}).nullish(),
					body: z
						.looseObject({
							text: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					footer: z.looseObject({ text: z.string().nullish() }).nullish(),
					buttons: z.array(z.record(z.string(), z.json())).nullish(),
					carousel: z.looseObject({}).nullish(),
					limitedTimeOffer: z
						.looseObject({ text: z.string().nullish() })
						.nullish(),
					callPermissionRequest: z.record(z.string(), z.json()).nullish(),
					shorteningOptions: z.looseObject({}).nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
			quality: z.string().nullish(),
			validityPeriod: z
				.looseObject({
					amount: z.union([z.string(), z.number()]).nullish(),
					timeUnit: z.string().nullish(),
				})
				.nullish(),
			platform: z
				.looseObject({
					entityId: z.union([z.string(), z.number()]).nullish(),
					applicationId: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			createdAt: z.string().nullish(),
			lastUpdatedAt: z.string().nullish(),
			libraryTemplateName: z.string().nullish(),
		})
		.refine(hasPayload),
	'whatsapp.getAccountTemplates': z
		.looseObject({
			results: z.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				}),
			),
			paging: z
				.looseObject({
					page: z.union([z.string(), z.number()]).nullish(),
					size: z.union([z.string(), z.number()]).nullish(),
					totalPages: z.union([z.string(), z.number()]).nullish(),
					totalResults: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'whatsapp.getFlows': z
		.looseObject({
			flows: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'whatsapp.createFlow': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			businessAccountId: z.union([z.string(), z.number()]).nullish(),
			categories: z.union([z.array(z.string()), z.string()]).nullish(),
			status: z.string(),
			initialScreens: z.array(z.string()).nullish(),
		})
		.refine(hasPayload),
	'whatsapp.deleteFlow': z.null().nullable(),
	'whatsapp.updateFlow': z.null().nullable(),
	'whatsapp.publishFlow': z.null().nullable(),
	'whatsapp.getFlowJson': z
		.looseObject({ externalDownloadUrl: z.string().nullish() })
		.refine(hasPayload),
	'whatsapp.addFlowJson': z
		.looseObject({
			validationErrors: z
				.array(z.looseObject({ message: z.string().nullish() }))
				.nullish(),
		})
		.refine(hasPayload),
	'whatsapp.deprecateFlow': z.null().nullable(),
	'whatsapp.getFlowPreview': z
		.looseObject({
			previewUrl: z.string().nullish(),
			expiresAt: z.string().nullish(),
		})
		.refine(hasPayload),
	'whatsapp.generateFlow': z
		.looseObject({
			originalPrompt: z.string().nullish(),
			responseId: z.union([z.string(), z.number()]).nullish(),
			generatedFlow: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'whatsapp.deleteMedia': z.null().nullable(),
	'whatsapp.getSendersQuality': z
		.looseObject({
			results: z.array(z.looseObject({ status: z.string().nullish() })),
		})
		.refine(hasPayload),
	'whatsapp.getSenderBusinessInfo': z
		.looseObject({
			about: z.string().nullish(),
			address: z.string().nullish(),
			description: z.string().nullish(),
			email: z.string().nullish(),
			vertical: z.string().nullish(),
			websites: z.union([z.array(z.string()), z.string()]).nullish(),
			displayName: z.string().nullish(),
		})
		.refine(hasPayload),
	'whatsapp.updateSenderBusinessInfo': z.null().nullable(),
	'whatsapp.getCallingPermission': z
		.looseObject({
			status: z.string(),
			actions: z.array(z.looseObject({ name: z.string().nullish() })).nullish(),
			expirationTime: z.string().nullish(),
		})
		.refine(hasPayload),
	'whatsapp.enableVoice': z.null().nullable(),
	'whatsapp.disableVoice': z.null().nullable(),
	'whatsapp.getCallingStatus': z
		.looseObject({
			callingAllowed: z.boolean().nullish(),
			callingSettings: z
				.looseObject({
					status: z.string().nullish(),
					callIconVisibility: z.string().nullish(),
					callbackPermissionStatus: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'whatsapp.getSenderPublicKey': z
		.looseObject({
			publicKey: z.string().nullish(),
			publicKeySignatureStatus: z.string().nullish(),
		})
		.refine(hasPayload),
	'whatsapp.addSender': z
		.looseObject({ status: z.string() })
		.refine(hasPayload),
	'whatsapp.retrySenderVerification': z
		.union([z.null(), z.looseObject({})])
		.nullable()
		.refine(hasPayload),
	'whatsapp.verifySender': z
		.union([z.null(), z.looseObject({})])
		.nullable()
		.refine(hasPayload),
	'whatsapp.sendTemplateMessage': z
		.looseObject({
			messages: z
				.array(
					z.looseObject({ status: z.record(z.string(), z.json()).nullish() }),
				)
				.nullish(),
			bulkId: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'whatsapp.sendTextMessage': z
		.looseObject({
			to: z.union([z.string(), z.number()]).nullish(),
			messageCount: z.union([z.string(), z.number()]).nullish(),
			messageId: z.union([z.string(), z.number()]).nullish(),
			status: z
				.looseObject({
					groupId: z.union([z.string(), z.number()]).nullish(),
					groupName: z.string().nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					action: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'whatsapp.sendDocumentMessage': z
		.looseObject({
			to: z.union([z.string(), z.number()]).nullish(),
			messageCount: z.union([z.string(), z.number()]).nullish(),
			messageId: z.union([z.string(), z.number()]).nullish(),
			status: z
				.looseObject({
					groupId: z.union([z.string(), z.number()]).nullish(),
					groupName: z.string().nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					action: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'whatsapp.sendImageMessage': z
		.looseObject({
			to: z.union([z.string(), z.number()]).nullish(),
			messageCount: z.union([z.string(), z.number()]).nullish(),
			messageId: z.union([z.string(), z.number()]).nullish(),
			status: z
				.looseObject({
					groupId: z.union([z.string(), z.number()]).nullish(),
					groupName: z.string().nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					action: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'whatsapp.sendAudioMessage': z
		.looseObject({
			to: z.union([z.string(), z.number()]).nullish(),
			messageCount: z.union([z.string(), z.number()]).nullish(),
			messageId: z.union([z.string(), z.number()]).nullish(),
			status: z
				.looseObject({
					groupId: z.union([z.string(), z.number()]).nullish(),
					groupName: z.string().nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					action: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'whatsapp.sendVideoMessage': z
		.looseObject({
			to: z.union([z.string(), z.number()]).nullish(),
			messageCount: z.union([z.string(), z.number()]).nullish(),
			messageId: z.union([z.string(), z.number()]).nullish(),
			status: z
				.looseObject({
					groupId: z.union([z.string(), z.number()]).nullish(),
					groupName: z.string().nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					action: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'whatsapp.sendStickerMessage': z
		.looseObject({
			to: z.union([z.string(), z.number()]).nullish(),
			messageCount: z.union([z.string(), z.number()]).nullish(),
			messageId: z.union([z.string(), z.number()]).nullish(),
			status: z
				.looseObject({
					groupId: z.union([z.string(), z.number()]).nullish(),
					groupName: z.string().nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					action: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'whatsapp.sendLocationMessage': z
		.looseObject({
			to: z.union([z.string(), z.number()]).nullish(),
			messageCount: z.union([z.string(), z.number()]).nullish(),
			messageId: z.union([z.string(), z.number()]).nullish(),
			status: z
				.looseObject({
					groupId: z.union([z.string(), z.number()]).nullish(),
					groupName: z.string().nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					action: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'whatsapp.sendContactMessage': z
		.looseObject({
			to: z.union([z.string(), z.number()]).nullish(),
			messageCount: z.union([z.string(), z.number()]).nullish(),
			messageId: z.union([z.string(), z.number()]).nullish(),
			status: z
				.looseObject({
					groupId: z.union([z.string(), z.number()]).nullish(),
					groupName: z.string().nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					action: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'whatsapp.sendInteractiveButtonsMessage': z
		.looseObject({
			to: z.union([z.string(), z.number()]).nullish(),
			messageCount: z.union([z.string(), z.number()]).nullish(),
			messageId: z.union([z.string(), z.number()]).nullish(),
			status: z
				.looseObject({
					groupId: z.union([z.string(), z.number()]).nullish(),
					groupName: z.string().nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					action: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'whatsapp.sendInteractiveListMessage': z
		.looseObject({
			to: z.union([z.string(), z.number()]).nullish(),
			messageCount: z.union([z.string(), z.number()]).nullish(),
			messageId: z.union([z.string(), z.number()]).nullish(),
			status: z
				.looseObject({
					groupId: z.union([z.string(), z.number()]).nullish(),
					groupName: z.string().nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					action: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'whatsapp.sendInteractiveMediaCarouselMessage': z
		.looseObject({
			to: z.union([z.string(), z.number()]).nullish(),
			messageCount: z.union([z.string(), z.number()]).nullish(),
			messageId: z.union([z.string(), z.number()]).nullish(),
			status: z
				.looseObject({
					groupId: z.union([z.string(), z.number()]).nullish(),
					groupName: z.string().nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					action: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'whatsapp.sendInteractiveLocationRequestMessage': z
		.looseObject({
			to: z.union([z.string(), z.number()]).nullish(),
			messageCount: z.union([z.string(), z.number()]).nullish(),
			messageId: z.union([z.string(), z.number()]).nullish(),
			status: z
				.looseObject({
					groupId: z.union([z.string(), z.number()]).nullish(),
					groupName: z.string().nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					action: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'whatsapp.sendInteractiveProductMessage': z
		.looseObject({
			to: z.union([z.string(), z.number()]).nullish(),
			messageCount: z.union([z.string(), z.number()]).nullish(),
			messageId: z.union([z.string(), z.number()]).nullish(),
			status: z
				.looseObject({
					groupId: z.union([z.string(), z.number()]).nullish(),
					groupName: z.string().nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					action: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'whatsapp.sendInteractiveMultiProductMessage': z
		.looseObject({
			to: z.union([z.string(), z.number()]).nullish(),
			messageCount: z.union([z.string(), z.number()]).nullish(),
			messageId: z.union([z.string(), z.number()]).nullish(),
			status: z
				.looseObject({
					groupId: z.union([z.string(), z.number()]).nullish(),
					groupName: z.string().nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					action: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'whatsapp.sendInteractiveOrderDetailsMessage': z
		.looseObject({
			to: z.union([z.string(), z.number()]).nullish(),
			messageCount: z.union([z.string(), z.number()]).nullish(),
			messageId: z.union([z.string(), z.number()]).nullish(),
			status: z
				.looseObject({
					groupId: z.union([z.string(), z.number()]).nullish(),
					groupName: z.string().nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					action: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'whatsapp.sendInteractiveOrderStatusMessage': z
		.looseObject({
			to: z.union([z.string(), z.number()]).nullish(),
			messageCount: z.union([z.string(), z.number()]).nullish(),
			messageId: z.union([z.string(), z.number()]).nullish(),
			status: z
				.looseObject({
					groupId: z.union([z.string(), z.number()]).nullish(),
					groupName: z.string().nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					action: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'whatsapp.sendInteractiveFlowMessage': z
		.looseObject({
			to: z.union([z.string(), z.number()]).nullish(),
			messageCount: z.union([z.string(), z.number()]).nullish(),
			messageId: z.union([z.string(), z.number()]).nullish(),
			status: z
				.looseObject({
					groupId: z.union([z.string(), z.number()]).nullish(),
					groupName: z.string().nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					action: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'whatsapp.sendInteractiveUrlButtonMessage': z
		.looseObject({
			to: z.union([z.string(), z.number()]).nullish(),
			messageCount: z.union([z.string(), z.number()]).nullish(),
			messageId: z.union([z.string(), z.number()]).nullish(),
			status: z
				.looseObject({
					groupId: z.union([z.string(), z.number()]).nullish(),
					groupName: z.string().nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					action: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'whatsapp.sendInteractiveCallPermissionRequestMessage': z
		.looseObject({
			to: z.union([z.string(), z.number()]).nullish(),
			messageCount: z.union([z.string(), z.number()]).nullish(),
			messageId: z.union([z.string(), z.number()]).nullish(),
			status: z
				.looseObject({
					groupId: z.union([z.string(), z.number()]).nullish(),
					groupName: z.string().nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					action: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'whatsapp.sendInteractiveVoiceButtonMessage': z
		.looseObject({
			to: z.union([z.string(), z.number()]).nullish(),
			messageCount: z.union([z.string(), z.number()]).nullish(),
			messageId: z.union([z.string(), z.number()]).nullish(),
			status: z
				.looseObject({
					groupId: z.union([z.string(), z.number()]).nullish(),
					groupName: z.string().nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					action: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'whatsapp.sendInteractiveInThreadAuthenticationRequestMessage': z
		.looseObject({
			to: z.union([z.string(), z.number()]).nullish(),
			messageCount: z.union([z.string(), z.number()]).nullish(),
			messageId: z.union([z.string(), z.number()]).nullish(),
			status: z
				.looseObject({
					groupId: z.union([z.string(), z.number()]).nullish(),
					groupName: z.string().nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					action: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'whatsapp.sendInteractiveRequestContactInfoMessage': z
		.looseObject({
			to: z.union([z.string(), z.number()]).nullish(),
			messageCount: z.union([z.string(), z.number()]).nullish(),
			messageId: z.union([z.string(), z.number()]).nullish(),
			status: z
				.looseObject({
					groupId: z.union([z.string(), z.number()]).nullish(),
					groupName: z.string().nullish(),
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					action: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'whatsapp.sendEvents': z
		.looseObject({
			bulkId: z.union([z.string(), z.number()]).nullish(),
			messages: z
				.array(
					z.looseObject({ status: z.record(z.string(), z.json()).nullish() }),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'whatsapp.getIdentity': z
		.looseObject({
			acknowledged: z.boolean().nullish(),
			hash: z.string().nullish(),
			createdAt: z.string().nullish(),
		})
		.refine(hasPayload),
	'whatsapp.confirmIdentity': z.null().nullable(),
	'whatsapp.deleteIdentity': z.null().nullable(),
	'whatsapp.submitConversions': z.null().nullable(),
	'whatsapp.submitWabaConversions': z.null().nullable(),
	'viber.sendMessages': z
		.looseObject({
			bulkId: z.union([z.string(), z.number()]).nullish(),
			messages: z
				.array(
					z.looseObject({ status: z.record(z.string(), z.json()).nullish() }),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'viber.getOutboundMessageDeliveryReports': z
		.looseObject({
			results: z
				.array(
					z.looseObject({ status: z.record(z.string(), z.json()).nullish() }),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'viber.getOutboundMessageLogs': z
		.looseObject({
			results: z
				.array(
					z.looseObject({ status: z.record(z.string(), z.json()).nullish() }),
				)
				.nullish(),
			cursor: z
				.looseObject({
					limit: z.union([z.string(), z.number()]).nullish(),
					nextCursor: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'viber.getTemplates': z
		.looseObject({
			templates: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
			paging: z
				.looseObject({
					page: z.union([z.string(), z.number()]).nullish(),
					size: z.union([z.string(), z.number()]).nullish(),
					totalPages: z.union([z.string(), z.number()]).nullish(),
					totalResults: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'viber.createTemplate': z
		.looseObject({
			templateId: z.union([z.string(), z.number()]).nullish(),
			version: z.string().nullish(),
			sender: z.string().nullish(),
			createdAt: z.union([z.string(), z.number()]).nullish(),
			category: z.string().nullish(),
			status: z.string().nullish(),
			lastModified: z.union([z.string(), z.number()]).nullish(),
			params: z
				.array(
					z.looseObject({
						type: z.string().nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			body: z.array(z.looseObject({})).nullish(),
			name: z.string().nullish(),
		})
		.refine(hasPayload),
	'viber.getTemplate': z
		.looseObject({
			templateId: z.union([z.string(), z.number()]).nullish(),
			version: z.string().nullish(),
			sender: z.string().nullish(),
			createdAt: z.union([z.string(), z.number()]).nullish(),
			category: z.string().nullish(),
			status: z.string().nullish(),
			lastModified: z.union([z.string(), z.number()]).nullish(),
			params: z
				.array(
					z.looseObject({
						type: z.string().nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			body: z.array(z.looseObject({})).nullish(),
			name: z.string().nullish(),
		})
		.refine(hasPayload),
	'viber.deleteTemplate': z.null().nullable(),
	'viber.updateTemplateName': z
		.looseObject({
			templateId: z.union([z.string(), z.number()]).nullish(),
			version: z.string().nullish(),
			sender: z.string().nullish(),
			createdAt: z.union([z.string(), z.number()]).nullish(),
			category: z.string().nullish(),
			status: z.string().nullish(),
			lastModified: z.union([z.string(), z.number()]).nullish(),
			params: z
				.array(
					z.looseObject({
						type: z.string().nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			body: z.array(z.looseObject({})).nullish(),
			name: z.string().nullish(),
		})
		.refine(hasPayload),
	'viber.sendBotMessage': z
		.looseObject({
			bulkId: z.union([z.string(), z.number()]).nullish(),
			messages: z
				.array(
					z.looseObject({ status: z.record(z.string(), z.json()).nullish() }),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'viber.getOutboundBotMessageLogs': z
		.looseObject({
			results: z
				.array(
					z.looseObject({ status: z.record(z.string(), z.json()).nullish() }),
				)
				.nullish(),
			cursor: z
				.looseObject({
					limit: z.union([z.string(), z.number()]).nullish(),
					nextCursor: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'viber.getOutboundBotMessageDeliveryReports': z
		.looseObject({
			results: z
				.array(
					z.looseObject({ status: z.record(z.string(), z.json()).nullish() }),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'rcs.sendMessages': z
		.looseObject({
			bulkId: z.union([z.string(), z.number()]).nullish(),
			messages: z
				.array(
					z.looseObject({ status: z.record(z.string(), z.json()).nullish() }),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'rcs.getOutboundMessageDeliveryReports': z
		.looseObject({
			results: z
				.array(
					z.looseObject({ status: z.record(z.string(), z.json()).nullish() }),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'rcs.getOutboundMessageLogs': z
		.looseObject({
			results: z
				.array(
					z.looseObject({ status: z.record(z.string(), z.json()).nullish() }),
				)
				.nullish(),
			cursor: z
				.looseObject({
					limit: z.union([z.string(), z.number()]).nullish(),
					nextCursor: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'rcs.getSenders': z
		.looseObject({
			results: z.array(z.looseObject({})),
			paging: z
				.looseObject({
					page: z.union([z.string(), z.number()]).nullish(),
					size: z.union([z.string(), z.number()]).nullish(),
					totalPages: z.union([z.string(), z.number()]).nullish(),
					totalResults: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'rcs.createSender': z
		.looseObject({
			senderName: z.string().nullish(),
			senderStatus: z.string().nullish(),
		})
		.refine(hasPayload),
	'rcs.getSender': z
		.looseObject({
			senderName: z.string().nullish(),
			senderStatus: z.string().nullish(),
			billingCategory: z.string().nullish(),
			useCase: z.string().nullish(),
			hostingRegion: z.string().nullish(),
			brand: z.looseObject({ brandName: z.string().nullish() }).nullish(),
			googleAgentId: z.union([z.string(), z.number()]).nullish(),
			displayName: z.string().nullish(),
			description: z.string().nullish(),
			color: z.string().nullish(),
			phones: z.array(z.looseObject({})).nullish(),
			emails: z.array(z.looseObject({})).nullish(),
			websites: z.array(z.looseObject({})).nullish(),
			bannerUrl: z.string().nullish(),
			logoUrl: z.string().nullish(),
			privacy: z
				.looseObject({ url: z.string().nullish(), label: z.string().nullish() })
				.nullish(),
			termsOfService: z
				.looseObject({ url: z.string().nullish(), label: z.string().nullish() })
				.nullish(),
			platform: z
				.looseObject({
					applicationId: z.union([z.string(), z.number()]).nullish(),
					entityId: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			updatedAt: z.string().nullish(),
		})
		.refine(hasPayload),
	'rcs.updateSender': z
		.looseObject({
			senderName: z.string().nullish(),
			senderStatus: z.string().nullish(),
		})
		.refine(hasPayload),
	'rcs.updateSenderPlatformParameters': z
		.looseObject({
			senderName: z.string().nullish(),
			senderStatus: z.string().nullish(),
		})
		.refine(hasPayload),
	'rcs.getSenderLaunchStatus': z
		.looseObject({
			event: z.string().nullish(),
			senderName: z.string().nullish(),
			senderStatus: z.string().nullish(),
			coverage: z.array(z.looseObject({})).nullish(),
			updatedAt: z.string().nullish(),
			platform: z
				.looseObject({
					applicationId: z.union([z.string(), z.number()]).nullish(),
					entityId: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'rcs.getAvailableProviders': z
		.looseObject({
			results: z.array(z.looseObject({})),
			paging: z
				.looseObject({
					page: z.union([z.string(), z.number()]).nullish(),
					size: z.union([z.string(), z.number()]).nullish(),
					totalPages: z.union([z.string(), z.number()]).nullish(),
					totalResults: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'rcs.getTestNumbers': z
		.looseObject({
			results: z.array(z.looseObject({ status: z.string().nullish() })),
			paging: z
				.looseObject({
					page: z.union([z.string(), z.number()]).nullish(),
					size: z.union([z.string(), z.number()]).nullish(),
					totalPages: z.union([z.string(), z.number()]).nullish(),
					totalResults: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'rcs.addTestNumber': z
		.looseObject({
			senderName: z.string().nullish(),
			testNumber: z.string().nullish(),
			status: z.string(),
		})
		.refine(hasPayload),
	'rcs.getTestNumber': z
		.looseObject({
			testNumber: z.string().nullish(),
			status: z.string(),
			updatedAt: z.string().nullish(),
			primary: z.boolean().nullish(),
		})
		.refine(hasPayload),
	'rcs.updateTestNumberPrimary': z
		.looseObject({
			testNumber: z.string().nullish(),
			status: z.string(),
			updatedAt: z.string().nullish(),
			primary: z.boolean().nullish(),
		})
		.refine(hasPayload),
	'rcs.refreshTestNumber': z
		.looseObject({
			senderName: z.string().nullish(),
			testNumber: z.string().nullish(),
			status: z.string(),
		})
		.refine(hasPayload),
	'rcs.listTemplates': z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				type: z.string().nullish(),
				status: z.string().nullish(),
				lastUpdate: z.string().nullish(),
			}),
		)
		.refine(hasPayload),
	'rcs.createTemplate': z
		.looseObject({
			name: z.string().nullish(),
			type: z.string().nullish(),
			status: z.string(),
			content: z.looseObject({ type: z.string().nullish() }).nullish(),
			lastUpdate: z.string().nullish(),
		})
		.refine(hasPayload),
	'rcs.getTemplate': z
		.looseObject({
			name: z.string().nullish(),
			type: z.string().nullish(),
			status: z.string(),
			content: z.looseObject({ type: z.string().nullish() }).nullish(),
			lastUpdate: z.string().nullish(),
		})
		.refine(hasPayload),
	'rcs.updateTemplate': z
		.looseObject({
			name: z.string().nullish(),
			type: z.string().nullish(),
			status: z.string(),
			content: z.looseObject({ type: z.string().nullish() }).nullish(),
			lastUpdate: z.string().nullish(),
		})
		.refine(hasPayload),
	'rcs.deleteTemplate': z
		.union([z.null(), z.looseObject({})])
		.nullable()
		.refine(hasPayload),
	'rcs.getTemplateStatus': z
		.looseObject({
			status: z.string(),
			name: z.string().nullish(),
			coverage: z.array(z.looseObject({})).nullish(),
		})
		.refine(hasPayload),
	'rcs.registerTemplate': z
		.looseObject({
			name: z.string().nullish(),
			type: z.string().nullish(),
			status: z.string(),
			content: z.looseObject({ type: z.string().nullish() }).nullish(),
			lastUpdate: z.string().nullish(),
		})
		.refine(hasPayload),
	'rcs.listTemplateProviders': z
		.looseObject({ providers: z.array(z.string()).nullish() })
		.refine(hasPayload),
	'rcs.sendEvents': z
		.looseObject({
			bulkId: z.union([z.string(), z.number()]).nullish(),
			messages: z
				.array(
					z.looseObject({ status: z.record(z.string(), z.json()).nullish() }),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'rcs.checkDestinations': z
		.looseObject({
			capabilityCheckResults: z.array(z.looseObject({})).nullish(),
			options: z
				.looseObject({ platform: z.looseObject({}).nullish() })
				.nullish(),
		})
		.refine(hasPayload),
	'rcs.notifyCapabilities': z
		.looseObject({
			bulkId: z.union([z.string(), z.number()]).nullish(),
			capabilityCheckRequestStates: z
				.array(z.looseObject({ status: z.string().nullish() }))
				.nullish(),
		})
		.refine(hasPayload),
	'email.sendEmail': z
		.looseObject({
			bulkId: z.union([z.string(), z.number()]).nullish(),
			messages: z
				.array(
					z.looseObject({ status: z.record(z.string(), z.json()).nullish() }),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'twoFactor.getMessageTemplates': z
		.array(
			z.looseObject({
				applicationId: z.union([z.string(), z.number()]).nullish(),
				emailTemplateId: z.union([z.string(), z.number()]).nullish(),
				from: z.union([z.string(), z.number()]).nullish(),
				landingPageId: z.union([z.string(), z.number()]).nullish(),
				language: z.string().nullish(),
				messageId: z.union([z.string(), z.number()]).nullish(),
				messageText: z.string().nullish(),
				pinLength: z.union([z.string(), z.number()]).nullish(),
				pinPlaceholder: z.string().nullish(),
				pinType: z.string().nullish(),
				regional: z.looseObject({}).nullish(),
				repeatDTMF: z.string().nullish(),
				senderId: z.union([z.string(), z.number()]).nullish(),
				speechRate: z.union([z.string(), z.number()]).nullish(),
				voiceName: z.string().nullish(),
			}),
		)
		.refine(hasPayload),
	'twoFactor.createMessageTemplate': z
		.looseObject({
			applicationId: z.union([z.string(), z.number()]).nullish(),
			language: z.string().nullish(),
			messageId: z.union([z.string(), z.number()]).nullish(),
			messageText: z.string().nullish(),
			pinLength: z.union([z.string(), z.number()]).nullish(),
			pinPlaceholder: z.string().nullish(),
			pinType: z.string().nullish(),
			regional: z
				.looseObject({ indiaDlt: z.looseObject({}).nullish() })
				.nullish(),
			repeatDTMF: z.string().nullish(),
			senderId: z.union([z.string(), z.number()]).nullish(),
			speechRate: z.union([z.string(), z.number()]).nullish(),
			voiceName: z.string().nullish(),
		})
		.refine(hasPayload),
	'twoFactor.getMessageTemplate': z
		.looseObject({
			applicationId: z.union([z.string(), z.number()]).nullish(),
			emailTemplateId: z.union([z.string(), z.number()]).nullish(),
			from: z.union([z.string(), z.number()]).nullish(),
			landingPageId: z.union([z.string(), z.number()]).nullish(),
			language: z.string().nullish(),
			messageId: z.union([z.string(), z.number()]).nullish(),
			messageText: z.string().nullish(),
			pinLength: z.union([z.string(), z.number()]).nullish(),
			pinPlaceholder: z.string().nullish(),
			pinType: z.string().nullish(),
			regional: z
				.looseObject({ indiaDlt: z.looseObject({}).nullish() })
				.nullish(),
			repeatDTMF: z.string().nullish(),
			senderId: z.union([z.string(), z.number()]).nullish(),
			speechRate: z.union([z.string(), z.number()]).nullish(),
			voiceName: z.string().nullish(),
		})
		.refine(hasPayload),
	'twoFactor.updateMessageTemplate': z
		.looseObject({
			applicationId: z.union([z.string(), z.number()]).nullish(),
			language: z.string().nullish(),
			messageId: z.union([z.string(), z.number()]).nullish(),
			messageText: z.string().nullish(),
			pinLength: z.union([z.string(), z.number()]).nullish(),
			pinPlaceholder: z.string().nullish(),
			pinType: z.string().nullish(),
			regional: z
				.looseObject({ indiaDlt: z.looseObject({}).nullish() })
				.nullish(),
			repeatDTMF: z.string().nullish(),
			senderId: z.union([z.string(), z.number()]).nullish(),
			speechRate: z.union([z.string(), z.number()]).nullish(),
			voiceName: z.string().nullish(),
		})
		.refine(hasPayload),
	'twoFactor.createEmailMessageTemplate': z
		.looseObject({
			applicationId: z.union([z.string(), z.number()]).nullish(),
			emailTemplateId: z.union([z.string(), z.number()]).nullish(),
			from: z.union([z.string(), z.number()]).nullish(),
			landingPageId: z.union([z.string(), z.number()]).nullish(),
			messageId: z.union([z.string(), z.number()]).nullish(),
			pinLength: z.union([z.string(), z.number()]).nullish(),
			pinType: z.string().nullish(),
		})
		.refine(hasPayload),
	'twoFactor.updateEmailMessageTemplate': z
		.looseObject({
			applicationId: z.union([z.string(), z.number()]).nullish(),
			emailTemplateId: z.union([z.string(), z.number()]).nullish(),
			from: z.union([z.string(), z.number()]).nullish(),
			landingPageId: z.union([z.string(), z.number()]).nullish(),
			messageId: z.union([z.string(), z.number()]).nullish(),
			pinLength: z.union([z.string(), z.number()]).nullish(),
			pinType: z.string().nullish(),
		})
		.refine(hasPayload),
	'twoFactor.getApplications': z
		.array(
			z.looseObject({
				applicationId: z.union([z.string(), z.number()]).nullish(),
				configuration: z.looseObject({}).nullish(),
				enabled: z.boolean().nullish(),
				name: z.string().nullish(),
			}),
		)
		.refine(hasPayload),
	'twoFactor.createApplication': z
		.looseObject({
			applicationId: z.union([z.string(), z.number()]).nullish(),
			configuration: z
				.looseObject({
					allowMultiplePinVerifications: z.boolean().nullish(),
					pinAttempts: z.union([z.string(), z.number()]).nullish(),
					pinTimeToLive: z.string().nullish(),
					sendPinPerApplicationLimit: z.string().nullish(),
					sendPinPerPhoneNumberLimit: z.string().nullish(),
					verifyPinLimit: z.string().nullish(),
				})
				.nullish(),
			enabled: z.boolean().nullish(),
			name: z.string().nullish(),
		})
		.refine(hasPayload),
	'twoFactor.getApplication': z
		.looseObject({
			applicationId: z.union([z.string(), z.number()]).nullish(),
			configuration: z
				.looseObject({
					allowMultiplePinVerifications: z.boolean().nullish(),
					pinAttempts: z.union([z.string(), z.number()]).nullish(),
					pinTimeToLive: z.string().nullish(),
					sendPinPerApplicationLimit: z.string().nullish(),
					sendPinPerPhoneNumberLimit: z.string().nullish(),
					verifyPinLimit: z.string().nullish(),
				})
				.nullish(),
			enabled: z.boolean().nullish(),
			name: z.string().nullish(),
		})
		.refine(hasPayload),
	'twoFactor.updateApplication': z
		.looseObject({
			applicationId: z.union([z.string(), z.number()]).nullish(),
			configuration: z
				.looseObject({
					allowMultiplePinVerifications: z.boolean().nullish(),
					pinAttempts: z.union([z.string(), z.number()]).nullish(),
					pinTimeToLive: z.string().nullish(),
					sendPinPerApplicationLimit: z.string().nullish(),
					sendPinPerPhoneNumberLimit: z.string().nullish(),
					verifyPinLimit: z.string().nullish(),
				})
				.nullish(),
			enabled: z.boolean().nullish(),
			name: z.string().nullish(),
		})
		.refine(hasPayload),
	'twoFactor.sendPinCodeOver': z
		.looseObject({
			callStatus: z.string().nullish(),
			externalMessageId: z.union([z.string(), z.number()]).nullish(),
			ncStatus: z.string().nullish(),
			pinId: z.union([z.string(), z.number()]).nullish(),
			smsStatus: z.string().nullish(),
			to: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'twoFactor.resendPinCodeOver': z
		.looseObject({
			callStatus: z.string().nullish(),
			externalMessageId: z.union([z.string(), z.number()]).nullish(),
			ncStatus: z.string().nullish(),
			pinId: z.union([z.string(), z.number()]).nullish(),
			smsStatus: z.string().nullish(),
			to: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'twoFactor.sendPinCodeOverVoice': z
		.looseObject({
			callStatus: z.string().nullish(),
			externalMessageId: z.union([z.string(), z.number()]).nullish(),
			ncStatus: z.string().nullish(),
			pinId: z.union([z.string(), z.number()]).nullish(),
			smsStatus: z.string().nullish(),
			to: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'twoFactor.resendPinCodeOverVoice': z
		.looseObject({
			callStatus: z.string().nullish(),
			externalMessageId: z.union([z.string(), z.number()]).nullish(),
			ncStatus: z.string().nullish(),
			pinId: z.union([z.string(), z.number()]).nullish(),
			smsStatus: z.string().nullish(),
			to: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'twoFactor.sendPinCodeOverEmail': z
		.looseObject({
			emailStatus: z
				.looseObject({
					description: z.string().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			pinId: z.union([z.string(), z.number()]).nullish(),
			to: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'twoFactor.resendPinCodeOverEmail': z
		.looseObject({
			emailStatus: z
				.looseObject({
					description: z.string().nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
			pinId: z.union([z.string(), z.number()]).nullish(),
			to: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'twoFactor.getVerificationStatus': z
		.looseObject({ verifications: z.array(z.looseObject({})).nullish() })
		.refine(hasPayload),
	'people.list': z
		.looseObject({
			address: z.string().nullish(),
			birthDate: z.string().nullish(),
			city: z.string().nullish(),
			computedAttributes: z.record(z.string(), z.json()).nullish(),
			contactInformation: z
				.looseObject({
					appleBusinessChat: z.array(z.record(z.string(), z.json())).nullish(),
					email: z.array(z.record(z.string(), z.json())).nullish(),
					facebook: z.array(z.record(z.string(), z.json())).nullish(),
					instagram: z.array(z.record(z.string(), z.json())).nullish(),
					instagramDm: z.array(z.record(z.string(), z.json())).nullish(),
					kakaoSangdam: z.array(z.record(z.string(), z.json())).nullish(),
					kakaoTalk: z.array(z.record(z.string(), z.json())).nullish(),
					line: z.array(z.record(z.string(), z.json())).nullish(),
					liveChat: z.array(z.record(z.string(), z.json())).nullish(),
					openChannel: z.array(z.record(z.string(), z.json())).nullish(),
					phone: z.array(z.record(z.string(), z.json())).nullish(),
					push: z.array(z.record(z.string(), z.json())).nullish(),
					telegram: z.array(z.record(z.string(), z.json())).nullish(),
					tiktokBm: z.array(z.record(z.string(), z.json())).nullish(),
					twitter: z.array(z.record(z.string(), z.json())).nullish(),
					viberBots: z.array(z.record(z.string(), z.json())).nullish(),
					webpush: z.array(z.record(z.string(), z.json())).nullish(),
					whatsapp: z.array(z.record(z.string(), z.json())).nullish(),
					zaloFollower: z.array(z.record(z.string(), z.json())).nullish(),
				})
				.nullish(),
			country: z.string().nullish(),
			createdAt: z.string().nullish(),
			customAttributes: z.record(z.string(), z.json()).nullish(),
			externalId: z.union([z.string(), z.number()]).nullish(),
			firstName: z.string().nullish(),
			gender: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			integrations: z
				.looseObject({ salesforce: z.looseObject({}).nullish() })
				.nullish(),
			lastName: z.string().nullish(),
			middleName: z.string().nullish(),
			modifiedAt: z.string().nullish(),
			modifiedFrom: z.string().nullish(),
			origin: z.string().nullish(),
			preferredLanguage: z.string().nullish(),
			profilePicture: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			type: z.string().nullish(),
		})
		.refine(hasPayload),
	'people.updatePersonRecord': z
		.looseObject({
			address: z.string().nullish(),
			birthDate: z.string().nullish(),
			city: z.string().nullish(),
			computedAttributes: z.record(z.string(), z.json()).nullish(),
			contactInformation: z
				.looseObject({
					appleBusinessChat: z.array(z.record(z.string(), z.json())).nullish(),
					email: z.array(z.record(z.string(), z.json())).nullish(),
					facebook: z.array(z.record(z.string(), z.json())).nullish(),
					instagram: z.array(z.record(z.string(), z.json())).nullish(),
					instagramDm: z.array(z.record(z.string(), z.json())).nullish(),
					kakaoSangdam: z.array(z.record(z.string(), z.json())).nullish(),
					kakaoTalk: z.array(z.record(z.string(), z.json())).nullish(),
					line: z.array(z.record(z.string(), z.json())).nullish(),
					liveChat: z.array(z.record(z.string(), z.json())).nullish(),
					openChannel: z.array(z.record(z.string(), z.json())).nullish(),
					phone: z.array(z.record(z.string(), z.json())).nullish(),
					push: z.array(z.record(z.string(), z.json())).nullish(),
					telegram: z.array(z.record(z.string(), z.json())).nullish(),
					tiktokBm: z.array(z.record(z.string(), z.json())).nullish(),
					twitter: z.array(z.record(z.string(), z.json())).nullish(),
					viberBots: z.array(z.record(z.string(), z.json())).nullish(),
					webpush: z.array(z.record(z.string(), z.json())).nullish(),
					whatsapp: z.array(z.record(z.string(), z.json())).nullish(),
					zaloFollower: z.array(z.record(z.string(), z.json())).nullish(),
				})
				.nullish(),
			country: z.string().nullish(),
			createdAt: z.string().nullish(),
			customAttributes: z.record(z.string(), z.json()).nullish(),
			externalId: z.union([z.string(), z.number()]).nullish(),
			firstName: z.string().nullish(),
			gender: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			integrations: z
				.looseObject({ salesforce: z.looseObject({}).nullish() })
				.nullish(),
			lastName: z.string().nullish(),
			middleName: z.string().nullish(),
			modifiedAt: z.string().nullish(),
			modifiedFrom: z.string().nullish(),
			origin: z.string().nullish(),
			preferredLanguage: z.string().nullish(),
			profilePicture: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			type: z.string().nullish(),
		})
		.refine(hasPayload),
	'people.create': z
		.looseObject({
			address: z.string().nullish(),
			birthDate: z.string().nullish(),
			city: z.string().nullish(),
			computedAttributes: z.record(z.string(), z.json()).nullish(),
			contactInformation: z
				.looseObject({
					appleBusinessChat: z.array(z.record(z.string(), z.json())).nullish(),
					email: z.array(z.record(z.string(), z.json())).nullish(),
					facebook: z.array(z.record(z.string(), z.json())).nullish(),
					instagram: z.array(z.record(z.string(), z.json())).nullish(),
					instagramDm: z.array(z.record(z.string(), z.json())).nullish(),
					kakaoSangdam: z.array(z.record(z.string(), z.json())).nullish(),
					kakaoTalk: z.array(z.record(z.string(), z.json())).nullish(),
					line: z.array(z.record(z.string(), z.json())).nullish(),
					liveChat: z.array(z.record(z.string(), z.json())).nullish(),
					openChannel: z.array(z.record(z.string(), z.json())).nullish(),
					phone: z.array(z.record(z.string(), z.json())).nullish(),
					push: z.array(z.record(z.string(), z.json())).nullish(),
					telegram: z.array(z.record(z.string(), z.json())).nullish(),
					tiktokBm: z.array(z.record(z.string(), z.json())).nullish(),
					twitter: z.array(z.record(z.string(), z.json())).nullish(),
					viberBots: z.array(z.record(z.string(), z.json())).nullish(),
					webpush: z.array(z.record(z.string(), z.json())).nullish(),
					whatsapp: z.array(z.record(z.string(), z.json())).nullish(),
					zaloFollower: z.array(z.record(z.string(), z.json())).nullish(),
				})
				.nullish(),
			country: z.string().nullish(),
			createdAt: z.string().nullish(),
			customAttributes: z.record(z.string(), z.json()).nullish(),
			externalId: z.union([z.string(), z.number()]).nullish(),
			firstName: z.string().nullish(),
			gender: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			integrations: z
				.looseObject({ salesforce: z.looseObject({}).nullish() })
				.nullish(),
			lastName: z.string().nullish(),
			middleName: z.string().nullish(),
			modifiedAt: z.string().nullish(),
			modifiedFrom: z.string().nullish(),
			origin: z.string().nullish(),
			preferredLanguage: z.string().nullish(),
			profilePicture: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			type: z.string().nullish(),
		})
		.refine(hasPayload),
	'people.deletePerson': z
		.union([z.null(), z.looseObject({})])
		.nullable()
		.refine(hasPayload),
	'people.updatePerson': z
		.looseObject({
			address: z.string().nullish(),
			birthDate: z.string().nullish(),
			city: z.string().nullish(),
			computedAttributes: z.record(z.string(), z.json()).nullish(),
			contactInformation: z
				.looseObject({
					appleBusinessChat: z.array(z.record(z.string(), z.json())).nullish(),
					email: z.array(z.record(z.string(), z.json())).nullish(),
					facebook: z.array(z.record(z.string(), z.json())).nullish(),
					instagram: z.array(z.record(z.string(), z.json())).nullish(),
					instagramDm: z.array(z.record(z.string(), z.json())).nullish(),
					kakaoSangdam: z.array(z.record(z.string(), z.json())).nullish(),
					kakaoTalk: z.array(z.record(z.string(), z.json())).nullish(),
					line: z.array(z.record(z.string(), z.json())).nullish(),
					liveChat: z.array(z.record(z.string(), z.json())).nullish(),
					openChannel: z.array(z.record(z.string(), z.json())).nullish(),
					phone: z.array(z.record(z.string(), z.json())).nullish(),
					push: z.array(z.record(z.string(), z.json())).nullish(),
					telegram: z.array(z.record(z.string(), z.json())).nullish(),
					tiktokBm: z.array(z.record(z.string(), z.json())).nullish(),
					twitter: z.array(z.record(z.string(), z.json())).nullish(),
					viberBots: z.array(z.record(z.string(), z.json())).nullish(),
					webpush: z.array(z.record(z.string(), z.json())).nullish(),
					whatsapp: z.array(z.record(z.string(), z.json())).nullish(),
					zaloFollower: z.array(z.record(z.string(), z.json())).nullish(),
				})
				.nullish(),
			country: z.string().nullish(),
			createdAt: z.string().nullish(),
			customAttributes: z.record(z.string(), z.json()).nullish(),
			externalId: z.union([z.string(), z.number()]).nullish(),
			firstName: z.string().nullish(),
			gender: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			integrations: z
				.looseObject({ salesforce: z.looseObject({}).nullish() })
				.nullish(),
			lastName: z.string().nullish(),
			middleName: z.string().nullish(),
			modifiedAt: z.string().nullish(),
			modifiedFrom: z.string().nullish(),
			origin: z.string().nullish(),
			preferredLanguage: z.string().nullish(),
			profilePicture: z.string().nullish(),
			tags: z.array(z.string()).nullish(),
			type: z.string().nullish(),
		})
		.refine(hasPayload),
	'people.createPeople': z
		.looseObject({
			results: z
				.array(
					z.looseObject({
						status: z.union([z.string(), z.number()]).nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'people.deletePeople': z
		.looseObject({
			results: z
				.array(
					z.looseObject({
						status: z.union([z.string(), z.number()]).nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'people.updatePeople': z
		.looseObject({
			results: z
				.array(
					z.looseObject({
						status: z.union([z.string(), z.number()]).nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'people.listCompanies': z
		.looseObject({
			companies: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			limit: z.union([z.string(), z.number()]).nullish(),
			orderBy: z.string().nullish(),
			page: z.union([z.string(), z.number()]).nullish(),
			totalCount: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'people.createTag': z
		.looseObject({
			createdAt: z.string().nullish(),
			description: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			modifiedAt: z.string().nullish(),
			name: z.string().nullish(),
		})
		.refine(hasPayload),
	'people.getTag': z
		.looseObject({
			createdAt: z.string().nullish(),
			description: z.string().nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			modifiedAt: z.string().nullish(),
			name: z.string().nullish(),
		})
		.refine(hasPayload),
	'people.deleteTag': z.string().nullable(),
	'people.listCustomAttributes': z
		.looseObject({
			customAttributes: z
				.array(z.looseObject({ name: z.string().nullish() }))
				.nullish(),
			limit: z.union([z.string(), z.number()]).nullish(),
			orderBy: z.string().nullish(),
			page: z.union([z.string(), z.number()]).nullish(),
			totalCount: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'people.createCustomAttribute': z
		.looseObject({
			createdAt: z.string().nullish(),
			dataType: z.string().nullish(),
			description: z.string().nullish(),
			modifiedAt: z.string().nullish(),
			name: z.string().nullish(),
			objectSchema: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'people.getCustomAttribute': z
		.looseObject({
			createdAt: z.string().nullish(),
			dataType: z.string().nullish(),
			description: z.string().nullish(),
			modifiedAt: z.string().nullish(),
			name: z.string().nullish(),
			objectSchema: z.record(z.string(), z.json()).nullish(),
		})
		.refine(hasPayload),
	'people.deleteCustomAttribute': z.string().nullable(),
	'forms.getParticipantReport': z
		.looseObject({
			operationId: z.union([z.string(), z.number()]).nullish(),
			campaignId: z.union([z.string(), z.number()]).nullish(),
			callbackData: z.string().nullish(),
			participants: z
				.array(z.looseObject({ status: z.string().nullish() }))
				.nullish(),
		})
		.refine(hasPayload),
	'messages.sendMessage': z
		.looseObject({
			bulkId: z.union([z.string(), z.number()]).nullish(),
			messages: z
				.array(
					z.looseObject({ status: z.record(z.string(), z.json()).nullish() }),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'messages.validateMessage': z
		.looseObject({
			description: z.string().nullish(),
			action: z.string().nullish(),
			skippableViolations: z.array(z.looseObject({})).nullish(),
		})
		.refine(hasPayload),
	'messages.sendEvents': z
		.looseObject({
			bulkId: z.union([z.string(), z.number()]).nullish(),
			messages: z
				.array(
					z.looseObject({ status: z.record(z.string(), z.json()).nullish() }),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'messages.getDeliveryReports': z
		.looseObject({
			results: z.array(
				z.looseObject({
					channel: z.string().nullish(),
					status: z.record(z.string(), z.json()).nullish(),
				}),
			),
		})
		.refine(hasPayload),
	'messages.getInboundMessages': z
		.looseObject({
			results: z.array(z.looseObject({})),
			messageCount: z.union([z.string(), z.number()]).nullish(),
			pendingMessageCount: z.union([z.string(), z.number()]).nullish(),
		})
		.refine(hasPayload),
	'voice.playFileOnCall': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasPayload),
	'voice.stopPlayingFileOnCall': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasPayload),
	'voice.sayTextOnCall': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasPayload),
	'voice.sendDtmfOnCall': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasPayload),
	'voice.captureDtmfOnCall': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasPayload),
	'voice.captureSpeechOnCall': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasPayload),
	'voice.startTranscriptionOnCall': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasPayload),
	'voice.stopTranscriptionOnCall': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasPayload),
	'voice.startRecordingOnCall': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasPayload),
	'voice.stopRecordingOnCall': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasPayload),
	'voice.sendMessageOnCall': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasPayload),
	'voice.playFileOnConference': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasPayload),
	'voice.stopPlayingFileOnConference': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasPayload),
	'voice.sayTextOnConference': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasPayload),
	'voice.startRecordingOnConference': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasPayload),
	'voice.stopRecordingOnConference': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasPayload),
	'voice.sendMessageOnConference': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasPayload),
	'voice.sendMessageOnDialog': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasPayload),
	'voice.playFileOnDialog': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasPayload),
	'voice.sayTextOnDialog': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasPayload),
	'voice.stopPlayingFileOnDialog': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasPayload),
	'voice.startRecordingOnDialog': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasPayload),
	'voice.stopRecordingOnDialog': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasPayload),
	'voice.transferAcceptOnDialog': z
		.looseObject({
			id: z.union([z.string(), z.number()]).nullish(),
			callsConfigurationId: z.union([z.string(), z.number()]).nullish(),
			platform: z
				.looseObject({
					entityId: z.union([z.string(), z.number()]).nullish(),
					applicationId: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			state: z.string().nullish(),
			startTime: z.string().nullish(),
			establishTime: z.string().nullish(),
			endTime: z.string().nullish(),
			parentCall: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					endpoint: z.looseObject({ type: z.string().nullish() }).nullish(),
					from: z.union([z.string(), z.number()]).nullish(),
					to: z.union([z.string(), z.number()]).nullish(),
					direction: z.string().nullish(),
					state: z.string().nullish(),
					media: z.looseObject({}).nullish(),
					startTime: z.string().nullish(),
					answerTime: z.string().nullish(),
					endTime: z.string().nullish(),
					parentCallId: z.union([z.string(), z.number()]).nullish(),
					machineDetection: z.looseObject({}).nullish(),
					ringDuration: z.union([z.string(), z.number()]).nullish(),
					callsConfigurationId: z.union([z.string(), z.number()]).nullish(),
					platform: z.looseObject({}).nullish(),
					conferenceId: z.union([z.string(), z.number()]).nullish(),
					customData: z.record(z.string(), z.json()).nullish(),
					dialogId: z.union([z.string(), z.number()]).nullish(),
					externalId: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
			childCall: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					endpoint: z.looseObject({ type: z.string().nullish() }).nullish(),
					from: z.union([z.string(), z.number()]).nullish(),
					to: z.union([z.string(), z.number()]).nullish(),
					direction: z.string().nullish(),
					state: z.string().nullish(),
					media: z.looseObject({}).nullish(),
					startTime: z.string().nullish(),
					answerTime: z.string().nullish(),
					endTime: z.string().nullish(),
					parentCallId: z.union([z.string(), z.number()]).nullish(),
					machineDetection: z.looseObject({}).nullish(),
					ringDuration: z.union([z.string(), z.number()]).nullish(),
					callsConfigurationId: z.union([z.string(), z.number()]).nullish(),
					platform: z.looseObject({}).nullish(),
					conferenceId: z.union([z.string(), z.number()]).nullish(),
					customData: z.record(z.string(), z.json()).nullish(),
					dialogId: z.union([z.string(), z.number()]).nullish(),
					externalId: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasPayload),
	'voice.transferRejectOnDialog': z
		.looseObject({ status: z.string().nullish() })
		.refine(hasPayload),
	'numbers.resendMailBrandAuth': z.null().nullable(),
	'people.updateCompanyWithSettings': z
		.looseObject({
			accountManager: z.string().nullish(),
			country: z.string().nullish(),
			createdAt: z.string().nullish(),
			customAttributes: z.record(z.string(), z.json()).nullish(),
			customerStage: z.string().nullish(),
			domains: z.array(z.string()).nullish(),
			externalId: z.union([z.string(), z.number()]).nullish(),
			id: z.union([z.string(), z.number()]).nullish(),
			industry: z.string().nullish(),
			modifiedAt: z.string().nullish(),
			modifiedFrom: z.string().nullish(),
			name: z.string().nullish(),
			notes: z.string().nullish(),
			origin: z.string().nullish(),
			region: z.string().nullish(),
			segment: z.string().nullish(),
			serviceData: z.record(z.string(), z.json()).nullish(),
			tags: z.array(z.string()).nullish(),
			vatNumber: z.string().nullish(),
		})
		.refine(hasPayload),
	'twoFactor.createApplicationWithSettings': z
		.looseObject({
			applicationId: z.union([z.string(), z.number()]).nullish(),
			configuration: z
				.looseObject({
					allowMultiplePinVerifications: z.boolean().nullish(),
					pinAttempts: z.union([z.string(), z.number()]).nullish(),
					pinTimeToLive: z.string().nullish(),
					sendPinPerApplicationLimit: z.string().nullish(),
					sendPinPerPhoneNumberLimit: z.string().nullish(),
					verifyPinLimit: z.string().nullish(),
				})
				.nullish(),
			enabled: z.boolean().nullish(),
			name: z.string().nullish(),
		})
		.refine(hasPayload),
	'twoFactor.updateApplicationWithSettings': z
		.looseObject({
			applicationId: z.union([z.string(), z.number()]).nullish(),
			configuration: z
				.looseObject({
					allowMultiplePinVerifications: z.boolean().nullish(),
					pinAttempts: z.union([z.string(), z.number()]).nullish(),
					pinTimeToLive: z.string().nullish(),
					sendPinPerApplicationLimit: z.string().nullish(),
					sendPinPerPhoneNumberLimit: z.string().nullish(),
					verifyPinLimit: z.string().nullish(),
				})
				.nullish(),
			enabled: z.boolean().nullish(),
			name: z.string().nullish(),
		})
		.refine(hasPayload),
	'whatsapp.downloadMedia': FileOutputSchema,
	'email.uploadContent': z
		.looseObject({ uploadedContentId: z.string() })
		.refine(hasPayload),
	'numbers.addCampaignNumbers': z
		.union([z.null(), z.looseObject({})])
		.refine(hasPayload),
	'numbers.removeCampaignNumbers': z
		.union([z.null(), z.looseObject({})])
		.refine(hasPayload),
	'twoFactor.verifyPin': z
		.looseObject({
			attemptsRemaining: z.union([z.string(), z.number()]).nullish(),
			msisdn: z.string().nullish(),
			pinError: z.string().nullish(),
			pinId: z.union([z.string(), z.number()]).nullish(),
			verified: z.boolean().nullish(),
		})
		.refine(hasPayload),
	'email.sendMultipart': z
		.looseObject({
			bulkId: z.union([z.string(), z.number()]).nullish(),
			messages: z
				.array(
					z.looseObject({ status: z.record(z.string(), z.json()).nullish() }),
				)
				.nullish(),
		})
		.refine(hasPayload),
	'email.createTemplate': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			from: z.union([z.string(), z.number()]).nullish(),
			replyTo: z.string().nullish(),
			subject: z.string().nullish(),
			preheader: z.string().nullish(),
			html: z.string().nullish(),
			isHtmlEditable: z.boolean().nullish(),
			attachments: z
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			landingPageId: z.union([z.string(), z.number()]).nullish(),
			imagePreviewUrl: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
		})
		.refine(hasPayload),
	'email.updateTemplate': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			from: z.union([z.string(), z.number()]).nullish(),
			replyTo: z.string().nullish(),
			subject: z.string().nullish(),
			preheader: z.string().nullish(),
			html: z.string().nullish(),
			isHtmlEditable: z.boolean().nullish(),
			attachments: z
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			landingPageId: z.union([z.string(), z.number()]).nullish(),
			imagePreviewUrl: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
		})
		.refine(hasPayload),
	'email.replaceTemplate': z
		.looseObject({
			id: z.union([z.string(), z.number()]),
			name: z.string().nullish(),
			from: z.union([z.string(), z.number()]).nullish(),
			replyTo: z.string().nullish(),
			subject: z.string().nullish(),
			preheader: z.string().nullish(),
			html: z.string().nullish(),
			isHtmlEditable: z.boolean().nullish(),
			attachments: z
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			landingPageId: z.union([z.string(), z.number()]).nullish(),
			imagePreviewUrl: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
		})
		.refine(hasPayload),
};
