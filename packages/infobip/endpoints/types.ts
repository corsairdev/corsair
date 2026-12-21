import { z } from 'zod';

export const infobipEndpointInputSchemas = {
	'sms.logs': z.strictObject({
		mcc: z.string().min(1).optional(),
		mnc: z.string().min(1).optional(),
		sender: z.string().min(1).optional(),
		destination: z.string().min(1).optional(),
		bulkId: z.array(z.string().min(1)).optional(),
		messageId: z.array(z.string().min(1)).optional(),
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
		entityId: z.string().min(1).optional(),
		applicationId: z.string().min(1).optional(),
		campaignReferenceId: z.array(z.string().min(1)).optional(),
		useCursor: z.boolean().optional(),
		cursor: z.string().min(1).optional(),
	}),
	'sms.send': z.strictObject({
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
							bulkId: z.string().min(1).optional(),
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
	}),
	'sms.previewSmsMessage': z.strictObject({
		body: z.strictObject({
			text: z.string().min(1),
			languageCode: z.string().min(1).optional(),
			transliteration: z.string().min(1).optional(),
		}),
	}),
	'sms.sendText': z.strictObject({
		body: z.strictObject({
			bulkId: z.string().min(1).optional(),
			messages: z.array(
				z.strictObject({
					callbackData: z.string().min(1).optional(),
					deliveryTimeWindow: z.record(z.string(), z.json()).optional(),
					destinations: z.array(z.record(z.string(), z.json())),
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
					entityId: z.string().min(1).optional(),
					applicationId: z.string().min(1).optional(),
					campaignReferenceId: z.string().min(1).optional(),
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
	}),
	'sms.sendBinary': z.strictObject({
		body: z.strictObject({
			bulkId: z.string().min(1).optional(),
			messages: z.array(
				z.strictObject({
					binary: z.record(z.string(), z.json()).optional(),
					callbackData: z.string().min(1).optional(),
					deliveryTimeWindow: z.record(z.string(), z.json()).optional(),
					destinations: z.array(z.record(z.string(), z.json())),
					flash: z.boolean().optional(),
					from: z.string().min(1).optional(),
					intermediateReport: z.boolean().optional(),
					notifyContentType: z.string().min(1).optional(),
					notifyUrl: z.string().min(1).optional(),
					regional: z.record(z.string(), z.json()).optional(),
					sendAt: z.string().min(1).optional(),
					validityPeriod: z.number().int().optional(),
					entityId: z.string().min(1).optional(),
					applicationId: z.string().min(1).optional(),
					campaignReferenceId: z.string().min(1).optional(),
				}),
			),
			sendingSpeedLimit: z
				.strictObject({
					amount: z.number().int(),
					timeUnit: z.enum(['MINUTE', 'HOUR', 'DAY']).optional(),
				})
				.optional(),
		}),
	}),
	'sms.getScheduledSmsMessages': z.strictObject({ bulkId: z.string().min(1) }),
	'sms.rescheduleSmsMessages': z.strictObject({
		bulkId: z.string().min(1),
		body: z.strictObject({ sendAt: z.string().min(1) }),
	}),
	'sms.getScheduledSmsMessagesStatus': z.strictObject({
		bulkId: z.string().min(1),
	}),
	'sms.updateScheduledSmsMessagesStatus': z.strictObject({
		bulkId: z.string().min(1),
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
	'sms.logEndTag': z.strictObject({ messageId: z.string().min(1) }),
	'sms.inbound': z.strictObject({
		limit: z.number().int().optional(),
		applicationId: z.string().min(1).optional(),
		entityId: z.string().min(1).optional(),
		campaignReferenceId: z.string().min(1).optional(),
	}),
	'sms.deliveryReports': z.strictObject({
		bulkId: z.string().min(1).optional(),
		messageId: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		entityId: z.string().min(1).optional(),
		applicationId: z.string().min(1).optional(),
		campaignReferenceId: z.string().min(1).optional(),
	}),
	'sms.legacyReports': z.strictObject({
		bulkId: z.string().min(1).optional(),
		messageId: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		applicationId: z.string().min(1).optional(),
		entityId: z.string().min(1).optional(),
		campaignReferenceId: z.string().min(1).optional(),
	}),
};
export const infobipEndpointOutputSchemas = {
	'sms.logs': z.looseObject({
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
	}),
	'sms.send': z.looseObject({
		bulkId: z.string().nullish(),
		messages: z.array(
			z.looseObject({ status: z.record(z.string(), z.json()).nullish() }),
		),
	}),
	'sms.previewSmsMessage': z.looseObject({
		originalText: z.string().nullish(),
		previews: z.array(z.looseObject({})).nullish(),
	}),
	'sms.sendText': z.looseObject({
		bulkId: z.string().nullish(),
		messages: z
			.array(
				z.looseObject({ status: z.record(z.string(), z.json()).nullish() }),
			)
			.nullish(),
	}),
	'sms.sendBinary': z.looseObject({
		bulkId: z.string().nullish(),
		messages: z
			.array(
				z.looseObject({ status: z.record(z.string(), z.json()).nullish() }),
			)
			.nullish(),
	}),
	'sms.getScheduledSmsMessages': z.looseObject({
		bulkId: z.string().nullish(),
		sendAt: z.string().nullish(),
	}),
	'sms.rescheduleSmsMessages': z.looseObject({
		bulkId: z.string().nullish(),
		sendAt: z.string().nullish(),
	}),
	'sms.getScheduledSmsMessagesStatus': z.looseObject({
		bulkId: z.string().nullish(),
		status: z.string().nullish(),
	}),
	'sms.updateScheduledSmsMessagesStatus': z.looseObject({
		bulkId: z.string().nullish(),
		status: z.string().nullish(),
	}),
	'sms.logEndTag': z.looseObject({ processKey: z.string().nullish() }),
	'sms.inbound': z.looseObject({
		results: z.array(z.looseObject({ text: z.string().nullish() })).nullish(),
		messageCount: z.union([z.string(), z.number()]).nullish(),
		pendingMessageCount: z.union([z.string(), z.number()]).nullish(),
	}),
	'sms.deliveryReports': z.looseObject({
		results: z
			.array(
				z.looseObject({ status: z.record(z.string(), z.json()).nullish() }),
			)
			.nullish(),
	}),
	'sms.legacyReports': z.looseObject({
		results: z
			.array(
				z.looseObject({ status: z.record(z.string(), z.json()).nullish() }),
			)
			.nullish(),
	}),
};
