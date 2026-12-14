import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { send } from '../client.js';
import type { QwilrContext } from '../index.js';

function operation<
	// The generic constraint covers unrelated input shapes. The caller keeps each exact schema.
	I extends z.ZodType<Record<string, unknown>>,
	O extends z.ZodType,
>(
	id: string,
	method: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE',
	path: string,
	input: I,
	output: O,
	riskLevel: 'read' | 'write' | 'destructive',
	description: string,
) {
	const endpoint: CorsairEndpoint<
		QwilrContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const result = input.safeParse(raw);
		if (!result.success) throw new Error('Invalid Qwilr ' + id + ' input');
		const params: Record<string, string> = {};
		// The parsed JSON fields vary by operation and can include nested arrays and objects.
		const fields: Record<string, unknown> = {};
		for (const [field, value] of Object.entries(result.data)) {
			if (value === undefined) continue;
			if (path.includes('{' + field + '}')) {
				const part = String(value);
				if (!part || part === '.' || part === '..')
					throw new Error('Invalid Qwilr ' + id + ' path');
				params[field] = part;
			} else if (method === 'GET')
				params[field] = Array.isArray(value) ? value.join(',') : String(value);
			else fields[field] = value;
		}
		const response = await send(
			ctx.key,
			method,
			path,
			params,
			Object.keys(fields).length ? fields : undefined,
		);
		const parsed = output.safeParse(response);
		if (!parsed.success) throw new Error('Invalid Qwilr ' + id + ' response');
		return parsed.data;
	};
	return { endpoint, input, output, description, riskLevel };
}
const identifier = z.string().trim().min(1);
const page = z.object({
	id: z.string(),
	name: z.string(),
	status: z.enum([
		'draft',
		'awaiting_approval',
		'live',
		'accepting',
		'accepted',
		'disabled',
		'declined',
	]),
	folderId: z.string().nullable(),
	metadata: z.record(z.string(), z.json()).nullable().optional(),
	links: z.object({
		collaboratorUrl: z.string(),
		editorUrl: z.string(),
		publicUrl: z.string(),
		pdfUrl: z.string(),
		agreementPdfUrl: z.string().optional(),
	}),
	acceptance: z
		.object({
			acceptersTotal: z.int(),
			acceptersCount: z.int(),
			accepters: z.array(
				z.object({
					name: z.string(),
					email: z.string(),
					legalEntity: z.string(),
					esigned: z.boolean(),
					acceptedAt: z.string(),
					customForm: z
						.array(
							z.object({
								field: z.string().optional(),
								value: z.string().optional(),
							}),
						)
						.nullable()
						.optional(),
					postAcceptance: z.object({ url: z.string() }).nullable().optional(),
				}),
			),
			auditTrailPdf: z.string().optional(),
			agreementAuditTrailPdf: z.string().optional(),
			quote: z
				.object({
					amount: z.number(),
					amountExcludingTax: z.number(),
					quoteSections: z.array(
						z.object({
							selected: z.boolean(),
							metadata: z.record(z.string(), z.json()).nullable().optional(),
							lineItems: z.array(
								z.union([
									z.object({
										type: z.enum(['text']),
										metadata: z
											.record(z.string(), z.json())
											.nullable()
											.optional(),
									}),
									z.object({
										type: z.enum(['fixedCost']),
										unitPrice: z.number(),
										quantity: z.number(),
										billingSchedule: z
											.enum([
												'one-off',
												'weekly',
												'fortnightly',
												'monthly',
												'quarterly',
												'halfYearly',
												'yearly',
												'twoYearly',
												'threeYearly',
											])
											.optional(),
										selected: z.boolean(),
										metadata: z
											.record(z.string(), z.json())
											.nullable()
											.optional(),
									}),
									z.object({ type: z.enum(['variable']) }),
								]),
							),
						}),
					),
				})
				.nullable()
				.optional(),
		})
		.nullable()
		.optional(),
	previewAcceptance: z
		.object({
			acceptersTotal: z.int(),
			acceptersCount: z.int(),
			accepters: z.array(
				z.object({
					name: z.string(),
					email: z.string(),
					legalEntity: z.string(),
					esigned: z.boolean(),
					acceptedAt: z.string(),
					customForm: z
						.array(
							z.object({
								field: z.string().optional(),
								value: z.string().optional(),
							}),
						)
						.nullable()
						.optional(),
					postAcceptance: z.object({ url: z.string() }).nullable().optional(),
				}),
			),
			auditTrailPdf: z.string().optional(),
			agreementAuditTrailPdf: z.string().optional(),
			quote: z
				.object({
					amount: z.number(),
					amountExcludingTax: z.number(),
					quoteSections: z.array(
						z.object({
							selected: z.boolean(),
							metadata: z.record(z.string(), z.json()).nullable().optional(),
							lineItems: z.array(
								z.union([
									z.object({
										type: z.enum(['text']),
										metadata: z
											.record(z.string(), z.json())
											.nullable()
											.optional(),
									}),
									z.object({
										type: z.enum(['fixedCost']),
										unitPrice: z.number(),
										quantity: z.number(),
										billingSchedule: z
											.enum([
												'one-off',
												'weekly',
												'fortnightly',
												'monthly',
												'quarterly',
												'halfYearly',
												'yearly',
												'twoYearly',
												'threeYearly',
											])
											.optional(),
										selected: z.boolean(),
										metadata: z
											.record(z.string(), z.json())
											.nullable()
											.optional(),
									}),
									z.object({ type: z.enum(['variable']) }),
								]),
							),
						}),
					),
				})
				.nullable()
				.optional(),
		})
		.nullable()
		.optional(),
	ownerId: z.string(),
	paymentSettings: z
		.object({
			enabled: z.boolean(),
			gatewayId: z.string().nullable().optional(),
			requireOnAccept: z.boolean().optional(),
			discoverable: z.boolean().optional(),
			customBusinessName: z.string().optional(),
			extraInformation: z.string().optional(),
			payLaterButtonText: z.string().optional(),
			partialPaymentConfig: z
				.object({
					enabled: z.boolean(),
					amount: z.number(),
					kind: z.enum(['fixed', 'percentage']),
				})
				.optional(),
			recurringConfig: z
				.object({
					enabled: z.boolean(),
					defaultSettings: z
						.object({
							anchorDate: z.union([
								z.object({
									kind: z.enum(['anchor_preset']),
									value: z.enum(['acceptance']),
								}),
								z.object({ kind: z.enum(['value']), value: z.string() }),
							]),
							startDate: z.union([
								z.object({
									kind: z.enum(['start_preset']),
									value: z.enum(['acceptance']),
								}),
								z.object({ kind: z.enum(['value']), value: z.string() }),
							]),
							endDate: z.union([
								z.object({
									kind: z.enum(['cycles']),
									value: z.number().nullable(),
								}),
								z.object({ kind: z.enum(['value']), value: z.string() }),
							]),
							freeTrialDays: z.number(),
							prorateChanges: z.boolean(),
						})
						.optional(),
					invoiceConfig: z
						.object({
							enabled: z.boolean(),
							daysUntilDue: z.number(),
							paymentMethods: z.array(z.string()),
						})
						.optional(),
					settings: z
						.record(
							z.string(),
							z.object({
								anchorDate: z.union([
									z.object({
										kind: z.enum(['anchor_preset']),
										value: z.enum(['acceptance']),
									}),
									z.object({ kind: z.enum(['value']), value: z.string() }),
								]),
								startDate: z.union([
									z.object({
										kind: z.enum(['start_preset']),
										value: z.enum(['acceptance']),
									}),
									z.object({ kind: z.enum(['value']), value: z.string() }),
								]),
								endDate: z.union([
									z.object({
										kind: z.enum(['cycles']),
										value: z.number().nullable(),
									}),
									z.object({ kind: z.enum(['value']), value: z.string() }),
								]),
								freeTrialDays: z.number(),
								prorateChanges: z.boolean(),
							}),
						)
						.optional(),
				})
				.optional(),
		})
		.optional(),
	expiry: z.object({
		enabled: z.boolean(),
		expireAfterDays: z.int().optional(),
		expiresOn: z.string().optional(),
	}),
	tags: z.array(z.string()),
});
const createPage = z.union([
	z.strictObject({
		name: z.string().min(1).optional(),
		tags: z.array(z.string()).optional(),
		published: z.boolean().optional(),
		substitutions: z
			.record(
				z.string(),
				z.union([z.string(), z.array(z.record(z.string(), z.string()))]),
			)
			.optional(),
		metadata: z.record(z.string(), z.string().max(500)).optional(),
		ownerId: z
			.string()
			.regex(/^[a-z0-9]{24}$/)
			.optional(),
		expiry: z
			.strictObject({
				enabled: z.boolean(),
				expireAfterDays: z.int().min(1).max(365).optional(),
			})
			.optional(),
		blocks: z
			.array(
				z.strictObject({
					id: z.string().regex(/^[a-zA-Z0-9_-]{30}$/),
					foldable: z
						.strictObject({
							enabled: z.boolean(),
							isFolded: z.boolean().optional(),
							label: z.string().optional(),
						})
						.optional(),
					splashSettings: z
						.union([
							z.strictObject({ imageUrl: z.string() }),
							z.strictObject({ videoUrl: z.string() }),
						])
						.optional(),
					acceptSettings: z
						.strictObject({
							postAcceptance: z
								.strictObject({
									enabled: z.boolean().optional(),
									url: z.url({ protocol: /^https$/ }),
									continueLabel: z.string().max(140).optional(),
								})
								.optional(),
						})
						.optional(),
					quoteSettings: z
						.strictObject({
							selectionType: z.enum(['single', 'multi', 'combined']).optional(),
							selectionRequired: z.boolean().optional(),
							currency: z
								.enum([
									'USD',
									'EUR',
									'JPY',
									'GBP',
									'AUD',
									'CHF',
									'CAD',
									'MXN',
									'CNY',
									'NZD',
									'SEK',
									'RUB',
									'AFN',
									'ALL',
									'DZD',
									'AOA',
									'ANG',
									'ARS',
									'AMD',
									'AZN',
									'BHD',
									'BDT',
									'BSD',
									'BYR',
									'BZD',
									'BOB',
									'BAM',
									'BWP',
									'BRL',
									'BND',
									'BGN',
									'BIF',
									'KHR',
									'CVE',
									'XAF',
									'CLP',
									'COP',
									'KMF',
									'CRC',
									'HRK',
									'CZK',
									'DJF',
									'DOP',
									'CDF',
									'EGP',
									'ERN',
									'ETB',
									'GEL',
									'GHS',
									'DKK',
									'GTQ',
									'GNF',
									'HNL',
									'HKD',
									'HUF',
									'ISK',
									'INR',
									'IDR',
									'IRR',
									'IQD',
									'ILS',
									'JMD',
									'JOD',
									'KZT',
									'KES',
									'KWD',
									'LBP',
									'LYD',
									'MOP',
									'MKD',
									'MGA',
									'MYR',
									'MUR',
									'MDL',
									'MAD',
									'MZN',
									'MMK',
									'NAD',
									'NPR',
									'NIO',
									'XOF',
									'NGN',
									'NOK',
									'OMR',
									'PKR',
									'PAB',
									'PGK',
									'PYG',
									'PEN',
									'PHP',
									'PLN',
									'QAR',
									'RON',
									'RWF',
									'SAR',
									'RSD',
									'SGD',
									'SOS',
									'ZAR',
									'KRW',
									'LKR',
									'SDG',
									'SYP',
									'TWD',
									'TZS',
									'THB',
									'TOP',
									'TTD',
									'TND',
									'TRY',
									'UGX',
									'UAH',
									'AED',
									'UYU',
									'UZS',
									'VEF',
									'VND',
									'XPF',
									'YER',
								])
								.optional(),
							showTotalDiscount: z.boolean().optional(),
							showTaxTotals: z.boolean().optional(),
							showTotalExcludingTax: z.boolean().optional(),
							quoteDiscount: z
								.union([
									z.strictObject({
										type: z.enum(['fixed', 'percentage']),
										amount: z.number().min(0),
									}),
									z
										.array(
											z.strictObject({
												type: z.enum(['fixed', 'percentage']),
												amount: z.number().min(0),
											}),
										)
										.max(10),
								])
								.optional(),
							taxIds: z
								.array(z.string().regex(/^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/))
								.optional(),
						})
						.optional(),
					quoteSections: z
						.array(
							z.strictObject({
								displayMode: z.enum(['table', 'plans']).optional(),
								itemSingleSelect: z.boolean().optional(),
								itemSelectionRequired: z.boolean().optional(),
								description: z.string().max(30000).optional(),
								lineItems: z
									.array(
										z.union([
											z.strictObject({
												type: z.enum(['fixedCost']),
												description: z.string().max(30000),
												unitPrice: z.number().optional(),
												unitLabel: z.string().max(200).optional(),
												quantity: z.number().min(0).optional(),
												quantityRange: z
													.strictObject({ min: z.number(), max: z.number() })
													.optional(),
												taxExempt: z.boolean().optional(),
												optional: z.boolean().optional(),
												selected: z.boolean().optional(),
												lineItemDiscount: z
													.union([
														z.strictObject({
															type: z.enum(['fixed', 'percentage']),
															amount: z.number().min(0),
														}),
														z
															.array(
																z.strictObject({
																	type: z.enum(['fixed', 'percentage']),
																	amount: z.number().min(0),
																}),
															)
															.max(10),
													])
													.optional(),
												billingSchedule: z
													.enum([
														'one-off',
														'weekly',
														'fortnightly',
														'monthly',
														'quarterly',
														'halfYearly',
														'yearly',
														'twoYearly',
														'threeYearly',
													])
													.optional(),
												recommended: z.boolean().optional(),
												featuresList: z.array(z.string()).max(100).optional(),
												metadata: z
													.record(z.string(), z.string().max(500))
													.optional(),
											}),
											z.strictObject({
												type: z.enum(['text']),
												description: z.string().max(30000),
												metadata: z
													.record(z.string(), z.string().max(500))
													.optional(),
											}),
										]),
									)
									.max(1000)
									.optional(),
								settings: z
									.strictObject({
										showSubtotal: z.boolean().optional(),
										showUnitPrice: z.boolean().optional(),
										showQuantity: z.boolean().optional(),
										showCost: z.boolean().optional(),
										selected: z.boolean().optional(),
										selectionRequired: z.boolean().optional(),
										sectionDiscount: z
											.union([
												z.strictObject({
													type: z.enum(['fixed', 'percentage']),
													amount: z.number().min(0),
												}),
												z
													.array(
														z.strictObject({
															type: z.enum(['fixed', 'percentage']),
															amount: z.number().min(0),
														}),
													)
													.max(10),
											])
											.optional(),
										showFeatures: z.boolean().optional(),
										groupItemsByBillingSchedule: z.boolean().optional(),
									})
									.optional(),
								metadata: z.record(z.string(), z.string().max(500)).optional(),
							}),
						)
						.max(100)
						.optional(),
					substitutions: z
						.record(
							z.string(),
							z.union([z.string(), z.array(z.record(z.string(), z.string()))]),
						)
						.optional(),
				}),
			)
			.min(1),
	}),
	z.strictObject({
		name: z.string().min(1).optional(),
		tags: z.array(z.string()).optional(),
		published: z.boolean().optional(),
		substitutions: z
			.record(
				z.string(),
				z.union([z.string(), z.array(z.record(z.string(), z.string()))]),
			)
			.optional(),
		metadata: z.record(z.string(), z.string().max(500)).optional(),
		ownerId: z
			.string()
			.regex(/^[a-z0-9]{24}$/)
			.optional(),
		expiry: z
			.strictObject({
				enabled: z.boolean(),
				expireAfterDays: z.int().min(1).max(365).optional(),
			})
			.optional(),
		templateId: z
			.string()
			.regex(/^[a-z0-9]{24}$/)
			.min(1),
		acceptSettings: z
			.strictObject({
				postAcceptance: z
					.strictObject({
						enabled: z.boolean().optional(),
						url: z.url({ protocol: /^https$/ }),
						continueLabel: z.string().max(140).optional(),
					})
					.optional(),
			})
			.optional(),
	}),
]);
const updatePage = z
	.strictObject({
		published: z.boolean().optional(),
		expiry: z
			.strictObject({
				enabled: z.boolean(),
				expireAfterDays: z.int().min(1).max(365).optional(),
			})
			.optional(),
		paymentSettings: z
			.strictObject({
				enabled: z.boolean().optional(),
				gatewayId: z
					.string()
					.regex(/^[a-z0-9]{24}$/)
					.optional(),
				requireOnAccept: z.boolean().optional(),
				discoverable: z.boolean().optional(),
				customBusinessName: z.string().optional(),
				extraInformation: z.string().optional(),
				payLaterButtonText: z.string().optional(),
				partialPaymentConfig: z
					.strictObject({
						enabled: z.boolean(),
						amount: z.number(),
						kind: z.enum(['fixed', 'percentage']),
					})
					.optional(),
				recurringConfig: z
					.strictObject({
						enabled: z.boolean(),
						defaultSettings: z
							.strictObject({
								anchorDate: z.union([
									z.strictObject({
										kind: z.enum(['anchor_preset']),
										value: z.enum(['acceptance']),
									}),
									z.strictObject({
										kind: z.enum(['value']),
										value: z.string(),
									}),
								]),
								startDate: z.union([
									z.strictObject({
										kind: z.enum(['start_preset']),
										value: z.enum(['acceptance']),
									}),
									z.strictObject({
										kind: z.enum(['value']),
										value: z.string(),
									}),
								]),
								endDate: z.union([
									z.strictObject({
										kind: z.enum(['cycles']),
										value: z.number().nullable(),
									}),
									z.strictObject({
										kind: z.enum(['value']),
										value: z.string(),
									}),
								]),
								freeTrialDays: z.number().min(0),
								prorateChanges: z.boolean(),
							})
							.optional(),
						invoiceConfig: z
							.strictObject({
								enabled: z.boolean(),
								daysUntilDue: z.number(),
								paymentMethods: z.array(z.string()),
							})
							.optional(),
						settings: z
							.record(
								z.string(),
								z.strictObject({
									anchorDate: z.union([
										z.strictObject({
											kind: z.enum(['anchor_preset']),
											value: z.enum(['acceptance']),
										}),
										z.strictObject({
											kind: z.enum(['value']),
											value: z.string(),
										}),
									]),
									startDate: z.union([
										z.strictObject({
											kind: z.enum(['start_preset']),
											value: z.enum(['acceptance']),
										}),
										z.strictObject({
											kind: z.enum(['value']),
											value: z.string(),
										}),
									]),
									endDate: z.union([
										z.strictObject({
											kind: z.enum(['cycles']),
											value: z.number().nullable(),
										}),
										z.strictObject({
											kind: z.enum(['value']),
											value: z.string(),
										}),
									]),
									freeTrialDays: z.number().min(0),
									prorateChanges: z.boolean(),
								}),
							)
							.optional(),
					})
					.optional(),
			})
			.optional(),
		substitutions: z
			.record(
				z.string(),
				z.union([z.string(), z.array(z.record(z.string(), z.string()))]),
			)
			.optional(),
		blocks: z
			.array(
				z.strictObject({
					id: z.string().regex(/^[a-zA-Z0-9_-]{30}$/),
					foldable: z
						.strictObject({
							enabled: z.boolean(),
							isFolded: z.boolean().optional(),
							label: z.string().optional(),
						})
						.optional(),
					splashSettings: z
						.union([
							z.strictObject({ imageUrl: z.string() }),
							z.strictObject({ videoUrl: z.string() }),
						])
						.optional(),
					acceptSettings: z
						.strictObject({
							postAcceptance: z
								.strictObject({
									enabled: z.boolean().optional(),
									url: z.url({ protocol: /^https$/ }),
									continueLabel: z.string().max(140).optional(),
								})
								.optional(),
						})
						.optional(),
					quoteSettings: z
						.strictObject({
							selectionType: z.enum(['single', 'multi', 'combined']).optional(),
							selectionRequired: z.boolean().optional(),
							currency: z
								.enum([
									'USD',
									'EUR',
									'JPY',
									'GBP',
									'AUD',
									'CHF',
									'CAD',
									'MXN',
									'CNY',
									'NZD',
									'SEK',
									'RUB',
									'AFN',
									'ALL',
									'DZD',
									'AOA',
									'ANG',
									'ARS',
									'AMD',
									'AZN',
									'BHD',
									'BDT',
									'BSD',
									'BYR',
									'BZD',
									'BOB',
									'BAM',
									'BWP',
									'BRL',
									'BND',
									'BGN',
									'BIF',
									'KHR',
									'CVE',
									'XAF',
									'CLP',
									'COP',
									'KMF',
									'CRC',
									'HRK',
									'CZK',
									'DJF',
									'DOP',
									'CDF',
									'EGP',
									'ERN',
									'ETB',
									'GEL',
									'GHS',
									'DKK',
									'GTQ',
									'GNF',
									'HNL',
									'HKD',
									'HUF',
									'ISK',
									'INR',
									'IDR',
									'IRR',
									'IQD',
									'ILS',
									'JMD',
									'JOD',
									'KZT',
									'KES',
									'KWD',
									'LBP',
									'LYD',
									'MOP',
									'MKD',
									'MGA',
									'MYR',
									'MUR',
									'MDL',
									'MAD',
									'MZN',
									'MMK',
									'NAD',
									'NPR',
									'NIO',
									'XOF',
									'NGN',
									'NOK',
									'OMR',
									'PKR',
									'PAB',
									'PGK',
									'PYG',
									'PEN',
									'PHP',
									'PLN',
									'QAR',
									'RON',
									'RWF',
									'SAR',
									'RSD',
									'SGD',
									'SOS',
									'ZAR',
									'KRW',
									'LKR',
									'SDG',
									'SYP',
									'TWD',
									'TZS',
									'THB',
									'TOP',
									'TTD',
									'TND',
									'TRY',
									'UGX',
									'UAH',
									'AED',
									'UYU',
									'UZS',
									'VEF',
									'VND',
									'XPF',
									'YER',
								])
								.optional(),
							showTotalDiscount: z.boolean().optional(),
							showTaxTotals: z.boolean().optional(),
							showTotalExcludingTax: z.boolean().optional(),
							quoteDiscount: z
								.union([
									z.strictObject({
										type: z.enum(['fixed', 'percentage']),
										amount: z.number().min(0),
									}),
									z
										.array(
											z.strictObject({
												type: z.enum(['fixed', 'percentage']),
												amount: z.number().min(0),
											}),
										)
										.max(10),
								])
								.optional(),
							taxIds: z
								.array(z.string().regex(/^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/))
								.optional(),
						})
						.optional(),
					quoteSections: z
						.array(
							z.strictObject({
								displayMode: z.enum(['table', 'plans']).optional(),
								itemSingleSelect: z.boolean().optional(),
								itemSelectionRequired: z.boolean().optional(),
								description: z.string().max(30000).optional(),
								lineItems: z
									.array(
										z.union([
											z.strictObject({
												type: z.enum(['fixedCost']),
												description: z.string().max(30000),
												unitPrice: z.number().optional(),
												unitLabel: z.string().max(200).optional(),
												quantity: z.number().min(0).optional(),
												quantityRange: z
													.strictObject({ min: z.number(), max: z.number() })
													.optional(),
												taxExempt: z.boolean().optional(),
												optional: z.boolean().optional(),
												selected: z.boolean().optional(),
												lineItemDiscount: z
													.union([
														z.strictObject({
															type: z.enum(['fixed', 'percentage']),
															amount: z.number().min(0),
														}),
														z
															.array(
																z.strictObject({
																	type: z.enum(['fixed', 'percentage']),
																	amount: z.number().min(0),
																}),
															)
															.max(10),
													])
													.optional(),
												billingSchedule: z
													.enum([
														'one-off',
														'weekly',
														'fortnightly',
														'monthly',
														'quarterly',
														'halfYearly',
														'yearly',
														'twoYearly',
														'threeYearly',
													])
													.optional(),
												recommended: z.boolean().optional(),
												featuresList: z.array(z.string()).max(100).optional(),
												metadata: z
													.record(z.string(), z.string().max(500))
													.optional(),
											}),
											z.strictObject({
												type: z.enum(['text']),
												description: z.string().max(30000),
												metadata: z
													.record(z.string(), z.string().max(500))
													.optional(),
											}),
										]),
									)
									.max(1000)
									.optional(),
								settings: z
									.strictObject({
										showSubtotal: z.boolean().optional(),
										showUnitPrice: z.boolean().optional(),
										showQuantity: z.boolean().optional(),
										showCost: z.boolean().optional(),
										selected: z.boolean().optional(),
										selectionRequired: z.boolean().optional(),
										sectionDiscount: z
											.union([
												z.strictObject({
													type: z.enum(['fixed', 'percentage']),
													amount: z.number().min(0),
												}),
												z
													.array(
														z.strictObject({
															type: z.enum(['fixed', 'percentage']),
															amount: z.number().min(0),
														}),
													)
													.max(10),
											])
											.optional(),
										showFeatures: z.boolean().optional(),
										groupItemsByBillingSchedule: z.boolean().optional(),
									})
									.optional(),
								metadata: z.record(z.string(), z.string().max(500)).optional(),
							}),
						)
						.max(100)
						.optional(),
					substitutions: z
						.record(
							z.string(),
							z.union([z.string(), z.array(z.record(z.string(), z.string()))]),
						)
						.optional(),
				}),
			)
			.min(1)
			.optional(),
		folderId: z
			.string()
			.regex(/^[a-z0-9]{24}$/)
			.optional(),
		skipIfTemplateDefaultFolder: z.boolean().optional(),
		addTags: z.array(z.string()).min(1).max(20).optional(),
		pageId: z.string().regex(/^[a-z0-9]{24}$/),
	})
	.refine(({ pageId: _, ...changes }) =>
		Object.values(changes).some((v) => v !== undefined),
	)
	.refine(
		(v) =>
			v.skipIfTemplateDefaultFolder === undefined || v.folderId !== undefined,
	);

const operations = {
	'pages.list': operation(
		'pages.list',
		'GET',
		'/pages',
		z.strictObject({
			limit: z.int().min(1).max(100).optional(),
			cursor: z.string().optional(),
			status: z
				.array(
					z.enum([
						'draft',
						'awaiting_approval',
						'live',
						'accepting',
						'accepted',
						'disabled',
						'declined',
					]),
				)
				.optional(),
			tags: z.array(z.string()).optional(),
			folderId: z
				.string()
				.regex(/^[a-z0-9]{24}$/)
				.optional(),
			ownerId: z
				.string()
				.regex(/^[a-z0-9]{24}$/)
				.optional(),
			sortDirection: z.enum(['asc', 'desc']).optional(),
			expand: z.array(z.enum(['metadata'])).optional(),
		}),
		z.object({
			data: z.array(
				z.object({
					id: z.string(),
					name: z.string(),
					status: z.enum([
						'draft',
						'awaiting_approval',
						'live',
						'accepting',
						'accepted',
						'disabled',
						'declined',
					]),
					createdAt: z.string(),
					folderId: z.string().nullable(),
					ownerId: z.string().optional(),
					metadata: z.record(z.string(), z.json()).nullable().optional(),
					links: z.object({
						publicUrl: z.string(),
						editorUrl: z.string(),
						collaboratorUrl: z.string().nullable(),
						pdfUrl: z.string(),
					}),
					tags: z.array(z.string()),
				}),
			),
			nextCursor: z.string().nullable(),
		}),
		'read',
		'List pages by status, tags, owner and folder with cursor pagination.',
	),
	'pages.create': operation(
		'pages.create',
		'POST',
		'/pages',
		createPage,
		page,
		'destructive',
		'Create a draft or live proposal from a template or saved blocks.',
	),
	'pages.get': operation(
		'pages.get',
		'GET',
		'/pages/{pageId}',
		z.strictObject({
			pageId: z.string().regex(/^[a-z0-9]{24}$/),
			expand: z
				.array(z.enum(['metadata', 'acceptance', 'previewAcceptance']))
				.optional(),
		}),
		page,
		'read',
		'Inspect page links, expiry and optional acceptance data.',
	),
	'pages.update': operation(
		'pages.update',
		'PUT',
		'/pages/{pageId}',
		updatePage,
		page,
		'destructive',
		'Publish or disable a page, edit payment settings or replace its contents.',
	),
	'blocks.list': operation(
		'blocks.list',
		'GET',
		'/blocks/saved',
		z.strictObject({}),
		z.array(
			z.object({
				id: z.string(),
				name: z.string().optional(),
				type: z.string().optional(),
			}),
		),
		'read',
		'Find saved blocks for building a proposal.',
	),
	'taxes.list': operation(
		'taxes.list',
		'GET',
		'/taxes',
		z.strictObject({}),
		z.array(
			z.object({
				id: z.string(),
				name: z.string(),
				rate: z.number().nullable(),
			}),
		),
		'read',
		'List account taxes and their configured rates.',
	),
	'taxes.create': operation(
		'taxes.create',
		'POST',
		'/taxes',
		z.strictObject({
			id: z
				.string()
				.regex(/^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/)
				.optional(),
			name: z.string().min(1),
			rate: z.number().nullable(),
		}),
		z.object({ id: z.string(), name: z.string(), rate: z.number().nullable() }),
		'write',
		'Create a named tax for quotes.',
	),
	'taxes.update': operation(
		'taxes.update',
		'PATCH',
		'/taxes/{taxId}',
		z
			.strictObject({
				taxId: identifier,
				name: identifier.optional(),
				rate: z.number().nullish(),
			})
			.refine((v) => v.name !== undefined || v.rate !== undefined),
		z.object({ status: z.literal(204) }),
		'destructive',
		'Change the name or rate of an existing tax.',
	),
	'taxes.delete': operation(
		'taxes.delete',
		'DELETE',
		'/taxes/{taxId}',
		z.strictObject({ taxId: identifier }),
		z.object({ status: z.literal(204) }),
		'destructive',
		'Delete a tax by its ID.',
	),
	'paymentGateways.list': operation(
		'paymentGateways.list',
		'GET',
		'/payment-gateways',
		z.strictObject({}),
		z.array(z.object({ id: z.string(), name: z.string() })),
		'read',
		'Find gateways available for payments on acceptance.',
	),
	'subscriptions.list': operation(
		'subscriptions.list',
		'GET',
		'/webhooks',
		z.strictObject({}),
		z.array(
			z.object({
				id: z.string(),
				event: z
					.enum([
						'pageAccepted',
						'pagePartiallyAccepted',
						'pagePreviewAccepted',
						'pageViewed',
						'pageFirstViewed',
						'pageSetLive',
						'pageRevivedLive',
					])
					.optional(),
				url: z.string().optional(),
			}),
		),
		'read',
		'List registered webhook URLs and their page events.',
	),
	'subscriptions.create': operation(
		'subscriptions.create',
		'POST',
		'/webhooks',
		z.strictObject({
			event: z.enum([
				'pageAccepted',
				'pagePartiallyAccepted',
				'pagePreviewAccepted',
				'pageViewed',
				'pageFirstViewed',
				'pageSetLive',
				'pageRevivedLive',
			]),
			targetUrl: z.url({ protocol: /^https$/ }),
		}),
		z.object({
			id: z.string(),
			event: z
				.enum([
					'pageAccepted',
					'pagePartiallyAccepted',
					'pagePreviewAccepted',
					'pageViewed',
					'pageFirstViewed',
					'pageSetLive',
					'pageRevivedLive',
				])
				.optional(),
			url: z.string().optional(),
		}),
		'destructive',
		'Forward one of seven page events to an HTTPS callback.',
	),
	'subscriptions.delete': operation(
		'subscriptions.delete',
		'DELETE',
		'/webhooks/{subscriptionId}',
		z.strictObject({ subscriptionId: identifier }),
		z.object({ status: z.literal(204) }),
		'destructive',
		'Stop delivery for one webhook subscription.',
	),
	'users.list': operation(
		'users.list',
		'GET',
		'/users',
		z.strictObject({}),
		z.array(
			z.object({
				id: z.string(),
				email: z.string(),
				createdAt: z.string(),
				firstName: z.string().optional(),
				lastName: z.string().optional(),
				roles: z.array(z.object({ name: z.string().optional() })),
				teams: z.array(z.object({ name: z.string().optional() })),
			}),
		),
		'read',
		'Find account users, roles and teams for page ownership.',
	),
};
export const qwilrEndpoints = {
	pages: {
		list: operations['pages.list'].endpoint,
		create: operations['pages.create'].endpoint,
		get: operations['pages.get'].endpoint,
		update: operations['pages.update'].endpoint,
	},
	blocks: { list: operations['blocks.list'].endpoint },
	taxes: {
		list: operations['taxes.list'].endpoint,
		create: operations['taxes.create'].endpoint,
		update: operations['taxes.update'].endpoint,
		delete: operations['taxes.delete'].endpoint,
	},
	paymentGateways: { list: operations['paymentGateways.list'].endpoint },
	subscriptions: {
		list: operations['subscriptions.list'].endpoint,
		create: operations['subscriptions.create'].endpoint,
		delete: operations['subscriptions.delete'].endpoint,
	},
	users: { list: operations['users.list'].endpoint },
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the relationship between each ID and its field.
// Each projection keeps the original ID and reads only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// Preserve each ID's exact input/output pair after Object.fromEntries widens the keys.
export const qwilrEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const qwilrEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const qwilrEndpointInputSchemas = project('input');
export const qwilrEndpointOutputSchemas = project('output');
