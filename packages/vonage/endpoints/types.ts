import { z } from 'zod';

export const vonageEndpointInputSchemas = {
	'account.balance': z.strictObject({}),
	'account.update': z.strictObject({
		moCallBackUrl: z.url(),
		drCallBackUrl: z.url(),
	}),
	'numbers.list': z.strictObject({
		index: z.number().int().positive().optional(),
		size: z.number().int().min(1).max(100).optional(),
		pattern: z.string().min(1).optional(),
		search_pattern: z.number().int().nonnegative().optional(),
		application_id: z.string().min(1).optional(),
		has_application: z.boolean().optional(),
	}),
	'numbers.search': z.strictObject({
		index: z.number().int().positive().optional(),
		size: z.number().int().min(1).max(100).optional(),
		pattern: z.string().min(1).optional(),
		search_pattern: z.number().int().nonnegative().optional(),
		country: z.string().min(1),
		features: z.string().min(1).optional(),
		type: z.string().min(1).optional(),
	}),
	'numbers.buy': z.strictObject({
		country: z.string().min(1),
		msisdn: z.string().min(1),
	}),
	'numbers.cancel': z.strictObject({
		country: z.string().min(1),
		msisdn: z.string().min(1),
	}),
	'numbers.update': z.strictObject({
		country: z.string().min(1),
		msisdn: z.string().min(1),
		moHttpUrl: z.url(),
		app_id: z.string().min(1).optional(),
		voiceCallbackType: z.string().min(1).optional(),
		voiceCallbackValue: z.string().min(1).optional(),
	}),
	'sms.send': z.strictObject({
		from: z.string().min(1),
		to: z.string().min(1),
		text: z.string().min(1),
		type: z.enum(['text', 'unicode']).optional(),
		'client-ref': z.string().min(1).optional(),
		callback: z.url().optional(),
		'status-report-req': z.boolean().optional(),
		ttl: z.number().int().positive().optional(),
		'entity-id': z.string().min(1).optional(),
		'content-id': z.string().min(1).optional(),
	}),
};
export const vonageEndpointOutputSchemas = {
	'account.balance': z.looseObject({
		value: z.union([z.number(), z.string()]),
		autoReload: z.boolean(),
	}),
	'account.update': z.looseObject({
		'mo-callback-url': z.string().nullish(),
		'dr-callback-url': z.string().nullish(),
		'max-outbound-request': z.union([z.number(), z.string()]).nullish(),
	}),
	'numbers.list': z.looseObject({
		count: z.union([z.number(), z.string()]),
		numbers: z
			.array(
				z.looseObject({
					country: z.string(),
					msisdn: z.string(),
					features: z.array(z.string()).nullish(),
					cost: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
	}),
	'numbers.search': z.looseObject({
		count: z.union([z.number(), z.string()]),
		numbers: z
			.array(
				z.looseObject({
					country: z.string(),
					msisdn: z.string(),
					features: z.array(z.string()).nullish(),
					cost: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.nullish(),
	}),
	'numbers.buy': z.looseObject({
		'error-code': z.union([z.number(), z.string()]),
		'error-code-label': z.string(),
	}),
	'numbers.cancel': z.looseObject({
		'error-code': z.union([z.number(), z.string()]),
		'error-code-label': z.string(),
	}),
	'numbers.update': z.looseObject({
		'error-code': z.union([z.number(), z.string()]),
		'error-code-label': z.string(),
	}),
	'sms.send': z.looseObject({
		'message-count': z.union([z.number(), z.string()]),
		messages: z.array(
			z.looseObject({
				status: z.union([z.number(), z.string()]),
				'message-id': z.string().nullish(),
				'error-text': z.string().nullish(),
				'remaining-balance': z.union([z.number(), z.string()]).nullish(),
			}),
		),
	}),
};
