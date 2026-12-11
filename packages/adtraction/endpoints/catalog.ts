// Wire routes and schemas from the vendor API reference.
import type { RequiredPluginEndpointSchemas } from 'corsair/core';
import { FileOutputSchema } from 'corsair/http';
import { z } from 'zod';
import { define } from './define';

// Adjustment reports also accept Stockholm-local dates and times.
const adjustmentDate = z.union([
	z.iso.date(),
	z
		.string()
		.regex(
			/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:?\d{2})?$/,
		),
]);
const operations = {
	'commissions.listTypes': define(
		'GET',
		'/v3/partner/programs/commissions/{programId}/{channelId}',
		{ programId: z.int().positive(), channelId: z.int().positive().optional() },
		z.array(
			z.looseObject({
				id: z.string().nullish(),
				type: z.string().nullish(),
				name: z.string().nullish(),
				value: z.number().nullish(),
				transactionType: z.number().nullish(),
				categories: z
					.array(
						z.looseObject({
							category: z.string().nullish(),
							type: z.string().nullish(),
							value: z.number().nullish(),
						}),
					)
					.nullish(),
				thresholds: z
					.array(
						z.looseObject({
							orderValue: z.number().nullish(),
							type: z.string().nullish(),
							value: z.number().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		{ optionalPath: ['channelId'] },
	),
	'productFeeds.list': define(
		'POST',
		'/v3/partner/products/feed',
		{
			body: z.strictObject({
				programId: z.int().positive(),
				channelId: z.int().positive(),
				feedId: z.int().positive().optional(),
				setEpi: z.boolean().optional(),
				gt: z.boolean().optional(),
			}),
		},
		z.object({
			data: z.array(
				z.looseObject({
					productName: z.string().nullish(),
					productPrice: z.string().nullish(),
					productUrl: z.string().nullish(),
					trackingUrl: z.string().nullish(),
					currency: z.string().nullish(),
					programId: z.number().nullish(),
					approvalStatus: z.number().nullish(),
					ean: z.string().nullish(),
					sku: z.string().nullish(),
					extraInfo: z
						.array(
							z.looseObject({
								key: z.string().nullish(),
								value: z.string().nullish(),
							}),
						)
						.nullish(),
					imageUrl: z.string().nullish(),
					inStock: z.boolean().nullish(),
					manufacturer: z.string().nullish(),
					manufacturerArticleNumber: z.string().nullish(),
					market: z.string().nullish(),
					oldPrice: z.number().nullish(),
					productCategory: z.string().nullish(),
					productDescription: z.string().nullish(),
					shipping: z.number().nullish(),
				}),
			),
			count: z.number().optional(),
			feed_lastupdated: z.string().optional(),
		}),
		{ body: 'body', metadata: ['count', 'feed_lastupdated'], replayable: true },
	),
	'productFeeds.listInfo': define(
		'GET',
		'/v3/partner/products/feedinfo/{programId}/{channelId}',
		{ programId: z.int().positive(), channelId: z.int().positive() },
		z.array(
			z.looseObject({
				feedId: z.number().nullish(),
				name: z.string().nullish(),
				approvalStatus: z.number().nullish(),
				feedUrl: z.string().nullish(),
				lastUpdated: z.string().nullish(),
				numberOfProducts: z.number().nullish(),
			}),
		),
		{},
	),
	'programs.search': define(
		'POST',
		'/v3/partner/programs',
		{
			body: z.strictObject({
				market: z.string().regex(/^[A-Z]{2}$/),
				programId: z.int().positive().optional(),
				channelId: z.int().positive().optional(),
				approvalStatus: z
					.union([z.literal(0), z.literal(1), z.literal(2)])
					.optional(),
				status: z.number().optional(),
			}),
		},
		z.array(
			z.looseObject({
				programId: z.number().nullish(),
				market: z.string().nullish(),
				currency: z.string().nullish(),
				approvalStatus: z.number().nullish(),
				ppcMarketing: z.number().nullish(),
				socialMarketing: z.number().nullish(),
				emailMarketing: z.number().nullish(),
				cashbackMarketing: z.number().nullish(),
				couponMarketing: z.number().nullish(),
				programName: z.string().nullish(),
				programURL: z.string().nullish(),
				currentSegment: z.string().nullish(),
				pendingActive: z.boolean().nullish(),
				cookieDuration: z.number().nullish(),
				adId: z.number().nullish(),
				commissions: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullish(),
							value: z.number().nullish(),
							transactionType: z.number().nullish(),
							categories: z.array(z.unknown()).nullish(),
							thresholds: z.array(z.unknown()).nullish(),
						}),
					)
					.nullish(),
				feeds: z
					.array(
						z.looseObject({
							feedUrl: z.string().nullish(),
							lastUpdated: z.string().nullish(),
							numberOfProducts: z.number().nullish(),
							feedId: z.number().nullish(),
							name: z.string().nullish(),
						}),
					)
					.nullish(),
				logoURL: z.string().nullish(),
				trackingURL: z.string().nullish(),
				categoryName: z.string().nullish(),
				categoryId: z.number().nullish(),
				trackingType: z.number().nullish(),
				status: z.number().nullish(),
				epc: z.number().nullish(),
			}),
		),
		{ body: 'body', replayable: true },
	),
	'advertiserChannels.list': define(
		'POST',
		'/v3/client/channels',
		{
			body: z.strictObject({
				channelId: z.int().positive().optional(),
				affiliateId: z.int().positive().optional(),
				approvalStatus: z
					.union([z.literal(0), z.literal(1), z.literal(2)])
					.optional(),
			}),
		},
		z.array(
			z.looseObject({
				affiliateId: z.number().nullish(),
				affiliateName: z.string().nullish(),
				channelId: z.number().nullish(),
				channelName: z.string().nullish(),
				channelDescription: z.string().nullish(),
				channelUrl: z.string().nullish(),
				channelType: z.string().nullish(),
				approvalStatus: z.number().nullish(),
				applicationDate: z.string().nullish(),
				rejectReason: z.number().nullish(),
				reasonText: z.string().nullish(),
			}),
		),
		{ body: 'body', replayable: true },
	),
	'advertiserChannels.update': define(
		'PUT',
		'/v3/client/channels',
		{
			body: z
				.strictObject({
					channelId: z.int().positive(),
					approvalStatus: z.union([z.literal(0), z.literal(1)]),
					rejectReason: z.number().optional(),
				})
				.refine(
					(body) =>
						body.approvalStatus !== 0 || body.rejectReason !== undefined,
					{ message: 'A rejected channel requires rejectReason.' },
				),
		},
		z.looseObject({ success: z.boolean().nullish() }),
		{ body: 'body' },
	),
	'markets.list': define(
		'GET',
		'/v2/partner/markets',
		{},
		z.array(
			z.looseObject({
				market: z.string().nullish(),
				marketName: z.string().nullish(),
				marketId: z.number().nullish(),
			}),
		),
		{},
	),
	'partnerChannels.list': define(
		'GET',
		'/v2/partner/channels/{channelId}',
		{ channelId: z.int().positive().optional() },
		z.array(
			z.looseObject({
				channelId: z.number().nullish(),
				channelName: z.string().nullish(),
				channelUrl: z.string().nullish(),
				channelType: z.string().nullish(),
			}),
		),
		{ optionalPath: ['channelId'] },
	),
	'currencies.list': define(
		'GET',
		'/v2/partner/currencies',
		{},
		z.looseObject({
			currency: z.string().nullish(),
			currencyId: z.number().nullish(),
		}),
		{},
	),
	'applications.list': define(
		'GET',
		'/v2/partner/applications',
		{
			programId: z.int().positive().optional(),
			channelId: z.int().positive().optional(),
		},
		z.array(
			z.looseObject({
				channelId: z.number().nullish(),
				channelName: z.string().nullish(),
				status: z.number().nullish(),
				programId: z.number().nullish(),
				programName: z.string().nullish(),
				categoryName: z.string().nullish(),
				categoryId: z.number().nullish(),
			}),
		),
		{ query: ['programId', 'channelId'] },
	),
	'programs.list': define(
		'GET',
		'/v2/partner/programs',
		{
			market: z.string().regex(/^[A-Z]{2}$/),
			programId: z.int().positive().optional(),
			channelId: z.int().positive().optional(),
			approvalStatus: z
				.union([z.literal(0), z.literal(1), z.literal(2)])
				.optional(),
		},
		z.array(
			z.looseObject({
				programId: z.number().nullish(),
				market: z.string().nullish(),
				currency: z.string().nullish(),
				approvalStatus: z.number().nullish(),
				feed: z.boolean().nullish(),
				ppcMarketing: z.number().nullish(),
				socialMarketing: z.number().nullish(),
				emailMarketing: z.number().nullish(),
				cashbackMarketing: z.number().nullish(),
				couponMarketing: z.number().nullish(),
				programName: z.string().nullish(),
				programURL: z.string().nullish(),
				currentSegment: z.string().nullish(),
				pendingActive: z.boolean().nullish(),
				cookieDuration: z.number().nullish(),
				adId: z.number().nullish(),
				commissions: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							name: z.string().nullish(),
							value: z.number().nullish(),
							transactionType: z.number().nullish(),
						}),
					)
					.nullish(),
				feedURL: z.string().nullish(),
				logoURL: z.string().nullish(),
				trackingURL: z.string().nullish(),
				categoryName: z.string().nullish(),
				trackingType: z.number().nullish(),
			}),
		),
		{ query: ['market', 'programId', 'channelId', 'approvalStatus'] },
	),
	'programCategories.list': define(
		'GET',
		'/v2/partner/programs/categories/{marketId}',
		{ marketId: z.int().positive() },
		z.array(
			z.looseObject({
				categoryName: z.string().nullish(),
				categoryId: z.number().nullish(),
				numberOfPrograms: z.number().nullish(),
			}),
		),
		{},
	),
	'programs.listDirectory': define(
		'GET',
		'/v2/partner/programs/directory/{marketId}/{categoryId}',
		{
			marketId: z.int().positive().optional(),
			categoryId: z.int().positive().optional(),
		},
		z.looseObject({
			categoryId: z.number().nullish(),
			categoryName: z.string().nullish(),
			logoUrl: z.string().nullish(),
			market: z.string().nullish(),
			programId: z.number().nullish(),
			programName: z.string().nullish(),
			programUrl: z.string().nullish(),
		}),
		{ optionalPath: ['marketId', 'categoryId'] },
	),
	'programs.listNew': define(
		'GET',
		'/v2/partner/programs/new/{marketId}',
		{ marketId: z.int().positive() },
		z.array(
			z.looseObject({
				logoURL: z.string().nullish(),
				programName: z.string().nullish(),
				categoryName: z.string().nullish(),
				categoryId: z.number().nullish(),
				sortorder: z.number().nullish(),
				createdDate: z.string().nullish(),
				programId: z.number().nullish(),
			}),
		),
		{},
	),
	'products.search': define(
		'POST',
		'/v2/partner/products',
		{
			body: z.strictObject({
				keyword: z.string(),
				page: z.int().nonnegative(),
				pageSize: z.int().positive(),
				programId: z.string().optional(),
				market: z
					.string()
					.regex(/^[A-Z]{2}$/)
					.optional(),
				currency: z
					.string()
					.regex(/^[A-Z]{3}$/)
					.optional(),
				inStock: z.boolean().optional(),
				minPrice: z.number().optional(),
				maxPrice: z.number().optional(),
				sort: z.string().optional(),
			}),
		},
		z.object({
			data: z.array(
				z.looseObject({
					productName: z.string().nullish(),
					productPrice: z.string().nullish(),
					productUrl: z.string().nullish(),
					currency: z.string().nullish(),
					programId: z.number().nullish(),
					ean: z.string().nullish(),
					sku: z.string().nullish(),
					extraInfo: z
						.array(
							z.looseObject({
								key: z.string().nullish(),
								value: z.string().nullish(),
							}),
						)
						.nullish(),
					imageUrl: z.string().nullish(),
					inStock: z.boolean().nullish(),
					manufacturer: z.string().nullish(),
					manufacturerArticleNumber: z.string().nullish(),
					market: z.string().nullish(),
					oldPrice: z.number().nullish(),
					productCategory: z.string().nullish(),
					productDescription: z.string().nullish(),
					shipping: z.number().nullish(),
				}),
			),
			count: z.number().optional(),
			minprice: z.number().optional(),
			maxprice: z.number().optional(),
		}),
		{
			body: 'body',
			metadata: ['count', 'minprice', 'maxprice'],
			replayable: true,
		},
	),
	'offers.list': define(
		'POST',
		'/v2/partner/offers',
		{
			body: z.strictObject({
				market: z
					.string()
					.regex(/^[A-Z]{2}$/)
					.optional(),
				programId: z.int().positive().optional(),
				channelId: z.int().positive().optional(),
			}),
		},
		z.array(
			z.looseObject({
				logoURL: z.string().nullish(),
				market: z.string().nullish(),
				offerCoupon: z.string().nullish(),
				offerDescription: z.string().nullish(),
				offerId: z.string().nullish(),
				offerPage: z.string().nullish(),
				offerTerms: z.string().nullish(),
				offerType: z.string().nullish(),
				programId: z.number().nullish(),
				programName: z.string().nullish(),
				programUrl: z.string().nullish(),
				trackingURL: z.string().nullish(),
				validFrom: z.string().nullish(),
				validTo: z.string().nullish(),
				lastUpdated: z.string().nullish(),
				createdDate: z.string().nullish(),
				categoryId: z.number().nullish(),
			}),
		),
		{ body: 'body', replayable: true },
	),
	'partnerClicks.list': define(
		'POST',
		'/v2/partner/clicks',
		{
			body: z.strictObject({
				fromDate: z
					.string()
					.regex(
						/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:?\d{2})$/,
					),
				toDate: z
					.string()
					.regex(
						/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:?\d{2})$/,
					),
				currency: z.string().regex(/^[A-Z]{3}$/),
				programId: z.int().positive().optional(),
				channelId: z.int().positive().optional(),
				market: z
					.string()
					.regex(/^[A-Z]{2}$/)
					.optional(),
				commissionOnly: z.boolean().optional(),
				epi: z.string().optional(),
				epi2: z.string().optional(),
				epi3: z.string().optional(),
				epi4: z.string().optional(),
				epi5: z.string().optional(),
				wbraid: z.string().optional(),
				gbraid: z.string().optional(),
				gclid: z.string().optional(),
			}),
		},
		z.array(
			z.looseObject({
				adId: z.number().nullish(),
				adName: z.string().nullish(),
				adType: z.string().nullish(),
				channelId: z.number().nullish(),
				clickDate: z.string().nullish(),
				programId: z.number().nullish(),
				programName: z.string().nullish(),
				status: z.string().nullish(),
				epi: z.string().nullish(),
				epi2: z.string().nullish(),
				epi3: z.string().nullish(),
				epi4: z.string().nullish(),
				epi5: z.string().nullish(),
				wbraid: z.string().nullish(),
				gbraid: z.string().nullish(),
				cid: z.string().nullish(),
				currency: z.string().nullish(),
				commission: z.number().nullish(),
			}),
		),
		{ body: 'body', replayable: true },
	),
	'partnerTransactions.list': define(
		'POST',
		'/v2/partner/transactions',
		{
			body: z.strictObject({
				fromDate: z
					.string()
					.regex(
						/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:?\d{2})$/,
					),
				toDate: z
					.string()
					.regex(
						/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:?\d{2})$/,
					),
				lastUpdated: z
					.string()
					.regex(
						/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:?\d{2})$/,
					)
					.optional(),
				transactionStatus: z.union([
					z.literal(0),
					z.literal(1),
					z.literal(2),
					z.literal(3),
					z.literal(4),
					z.literal(5),
				]),
				epi: z.string().optional(),
				market: z
					.string()
					.regex(/^[A-Z]{2}$/)
					.optional(),
				currency: z
					.string()
					.regex(/^[A-Z]{3}$/)
					.optional(),
				programId: z.int().positive().optional(),
				channelId: z.int().positive().optional(),
				paymentStatus: z
					.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
					.optional(),
				uniqueId: z.string().optional(),
			}),
		},
		z.array(
			z.looseObject({
				click: z
					.looseObject({
						adId: z.number().nullish(),
						adName: z.string().nullish(),
						adType: z.string().nullish(),
						channelId: z.number().nullish(),
						channelName: z.string().nullish(),
						clickDate: z.string().nullish(),
						programId: z.number().nullish(),
						programName: z.string().nullish(),
						market: z.string().nullish(),
						status: z.string().nullish(),
						epi: z.string().nullish(),
						epi2: z.string().nullish(),
						epi3: z.string().nullish(),
						epi4: z.string().nullish(),
						epi5: z.string().nullish(),
						wbraid: z.string().nullish(),
						gbraid: z.string().nullish(),
						cid: z.string().nullish(),
					})
					.nullish(),
				commission: z.number().nullish(),
				currency: z.string().nullish(),
				paymentStatus: z.number().nullish(),
				orderValue: z.number().nullish(),
				originalCommission: z.number().nullish(),
				originalOrderValue: z.number().nullish(),
				reasonText: z.string().nullish(),
				transactionDate: z.string().nullish(),
				lastUpdated: z.string().nullish(),
				autoApprovalDate: z.string().nullish(),
				transactionName: z.string().nullish(),
				transactionType: z.number().nullish(),
				transactionStatus: z.number().nullish(),
				uniqueId: z.string().nullish(),
				device: z.string().nullish(),
				operatingSystem: z.string().nullish(),
				paymentId: z.number().nullish(),
				geoLocation: z.string().nullish(),
				productCategoryData: z
					.array(
						z.looseObject({
							categoryId: z.string().nullish(),
							categoryName: z.string().nullish(),
							orderValue: z.number().nullish(),
							commission: z.number().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		{ body: 'body', replayable: true, noResults: true },
	),
	'partnerAdjustments.list': define(
		'POST',
		'/v2/partner/transactions/adjustments',
		{
			body: z.strictObject({
				fromDate: adjustmentDate,
				toDate: adjustmentDate,
				lastUpdated: adjustmentDate.optional(),
				programId: z.int().positive().optional(),
				paymentStatus: z
					.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
					.optional(),
				currency: z
					.string()
					.regex(/^[A-Z]{3}$/i)
					.optional(),
			}),
		},
		z.array(
			z.looseObject({
				adjustmentId: z.number().nullish(),
				counterpartType: z.string().nullish(),
				counterpart: z
					.looseObject({
						programId: z.number().nullish(),
						programName: z.string().nullish(),
					})
					.nullish(),
				adjustmentType: z
					.looseObject({ id: z.number().nullish(), name: z.string().nullish() })
					.nullish(),
				dealName: z.string().nullish(),
				startDate: z.string().nullish(),
				endDate: z.string().nullish(),
				amount: z.number().nullish(),
				currency: z.string().nullish(),
				accountingDate: z.string().nullish(),
				paymentStatus: z.number().nullish(),
				paymentId: z.number().nullish(),
				description: z.string().nullish(),
				lastUpdated: z.string().nullish(),
			}),
		),
		{ body: 'body', replayable: true },
	),
	'partnerTransactions.listByPayment': define(
		'GET',
		'/v2/partner/transactions/payment/{paymentId}',
		{ paymentId: z.int().positive() },
		z.array(
			z.looseObject({
				click: z
					.looseObject({
						adId: z.number().nullish(),
						adName: z.string().nullish(),
						adType: z.string().nullish(),
						channelId: z.number().nullish(),
						channelName: z.string().nullish(),
						clickDate: z.string().nullish(),
						programId: z.number().nullish(),
						programName: z.string().nullish(),
						market: z.string().nullish(),
						status: z.string().nullish(),
						epi: z.string().nullish(),
						epi2: z.string().nullish(),
						epi3: z.string().nullish(),
						epi4: z.string().nullish(),
						epi5: z.string().nullish(),
						wbraid: z.string().nullish(),
						gbraid: z.string().nullish(),
						cid: z.string().nullish(),
					})
					.nullish(),
				commission: z.number().nullish(),
				currency: z.string().nullish(),
				paymentStatus: z.number().nullish(),
				orderValue: z.number().nullish(),
				originalCommission: z.number().nullish(),
				originalOrderValue: z.number().nullish(),
				reasonText: z.string().nullish(),
				transactionDate: z.string().nullish(),
				lastUpdated: z.string().nullish(),
				transactionName: z.string().nullish(),
				transactionType: z.number().nullish(),
				transactionStatus: z.number().nullish(),
				uniqueId: z.string().nullish(),
				device: z.string().nullish(),
				operatingSystem: z.string().nullish(),
				paymentId: z.number().nullish(),
				geoLocation: z.string().nullish(),
				productCategoryData: z
					.array(
						z.looseObject({
							categoryId: z.string().nullish(),
							categoryName: z.string().nullish(),
							orderValue: z.number().nullish(),
							commission: z.number().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		{},
	),
	'partnerTransactions.listWithGclid': define(
		'POST',
		'/v2/partner/transactions/gclid',
		{
			body: z.strictObject({
				fromDate: z
					.string()
					.regex(
						/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:?\d{2})$/,
					),
				toDate: z
					.string()
					.regex(
						/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:?\d{2})$/,
					),
				transactionStatus: z.union([
					z.literal(1),
					z.literal(2),
					z.literal(3),
					z.literal(4),
					z.literal(5),
				]),
				programId: z.int().positive().optional(),
				channelId: z.int().positive().optional(),
			}),
		},
		z.array(
			z.looseObject({
				click: z
					.looseObject({
						adId: z.number().nullish(),
						adName: z.string().nullish(),
						adType: z.string().nullish(),
						channelId: z.number().nullish(),
						channelName: z.string().nullish(),
						clickDate: z.string().nullish(),
						programId: z.number().nullish(),
						programName: z.string().nullish(),
						market: z.string().nullish(),
						status: z.string().nullish(),
						epi: z.string().nullish(),
						epi2: z.string().nullish(),
						epi3: z.string().nullish(),
						epi4: z.string().nullish(),
						epi5: z.string().nullish(),
						wbraid: z.string().nullish(),
						gbraid: z.string().nullish(),
						cid: z.string().nullish(),
					})
					.nullish(),
				commission: z.number().nullish(),
				currency: z.string().nullish(),
				paymentStatus: z.number().nullish(),
				orderValue: z.number().nullish(),
				originalCommission: z.number().nullish(),
				originalOrderValue: z.number().nullish(),
				reasonText: z.string().nullish(),
				transactionDate: z.string().nullish(),
				lastUpdated: z.string().nullish(),
				autoApprovalDate: z.string().nullish(),
				transactionName: z.string().nullish(),
				transactionType: z.number().nullish(),
				transactionStatus: z.number().nullish(),
				uniqueId: z.string().nullish(),
				device: z.string().nullish(),
				operatingSystem: z.string().nullish(),
				paymentId: z.number().nullish(),
				geoLocation: z.string().nullish(),
				productCategoryData: z
					.array(
						z.looseObject({
							categoryId: z.string().nullish(),
							categoryName: z.string().nullish(),
							orderValue: z.number().nullish(),
							commission: z.number().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		{ body: 'body', replayable: true },
	),
	'partnerTransactions.downloadGclid': define(
		'GET',
		'/v2/partner/gclid',
		{},
		FileOutputSchema,
		{ file: { contentType: 'text/csv', filename: 'transactions-gclid.csv' } },
	),
	'partnerTransactions.listRecent': define(
		'GET',
		'/v2/partner/transactions/latest/{number}',
		{ number: z.int().positive().optional() },
		z.array(
			z.looseObject({
				click: z
					.looseObject({
						adId: z.number().nullish(),
						adName: z.string().nullish(),
						adType: z.string().nullish(),
						channelId: z.number().nullish(),
						channelName: z.string().nullish(),
						clickDate: z.string().nullish(),
						programId: z.number().nullish(),
						programName: z.string().nullish(),
						market: z.string().nullish(),
						status: z.string().nullish(),
						epi: z.string().nullish(),
						epi2: z.string().nullish(),
						epi3: z.string().nullish(),
						epi4: z.string().nullish(),
						epi5: z.string().nullish(),
						wbraid: z.string().nullish(),
						gbraid: z.string().nullish(),
						cid: z.string().nullish(),
					})
					.nullish(),
				commission: z.number().nullish(),
				currency: z.string().nullish(),
				paymentStatus: z.number().nullish(),
				orderValue: z.number().nullish(),
				originalCommission: z.number().nullish(),
				originalOrderValue: z.number().nullish(),
				reasonText: z.string().nullish(),
				transactionDate: z.string().nullish(),
				lastUpdated: z.string().nullish(),
				autoApprovalDate: z.string().nullish(),
				transactionName: z.string().nullish(),
				transactionType: z.number().nullish(),
				transactionStatus: z.number().nullish(),
				uniqueId: z.string().nullish(),
				device: z.string().nullish(),
				operatingSystem: z.string().nullish(),
				paymentId: z.number().nullish(),
				geoLocation: z.string().nullish(),
				productCategoryData: z
					.array(
						z.looseObject({
							categoryId: z.string().nullish(),
							categoryName: z.string().nullish(),
							orderValue: z.number().nullish(),
							commission: z.number().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		{ optionalPath: ['number'] },
	),
	'claims.submit': define(
		'PUT',
		'/v2/partner/claims',
		{
			body: z.strictObject({
				programId: z.int().positive(),
				channelId: z.int().positive(),
				orderId: z.string(),
				commissionId: z.int().positive(),
				expectedCommission: z.number().optional(),
				transactionDate: z
					.string()
					.regex(
						/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:?\d{2})$/,
					),
				orderValue: z.number(),
				currency: z.string().regex(/^[A-Z]{3}$/),
				epi: z.string().optional(),
				epi2: z.string().optional(),
				epi3: z.string().optional(),
				epi4: z.string().optional(),
				epi5: z.string().optional(),
			}),
		},
		z.looseObject({ success: z.boolean().nullish() }),
		{ body: 'body' },
	),
	'partnerStatistics.get': define(
		'POST',
		'/v2/partner/statistics',
		{
			body: z.strictObject({
				fromDate: z.iso.date(),
				toDate: z.iso.date(),
				currency: z.string().regex(/^[A-Z]{3}$/),
				market: z.string().regex(/^[A-Z]{2}$/),
				transactionStatus: z.union([
					z.literal(1),
					z.literal(2),
					z.literal(3),
					z.literal(4),
					z.literal(5),
				]),
				programId: z.int().positive().optional(),
				channelId: z.int().positive().optional(),
			}),
		},
		z.looseObject({
			clicks: z.number().nullish(),
			clicksUnique: z.number().nullish(),
			commission: z.number().nullish(),
			currency: z.string().nullish(),
			impressions: z.number().nullish(),
			impressionsUnique: z.number().nullish(),
			leads: z.number().nullish(),
			sales: z.number().nullish(),
			orderValue: z.number().nullish(),
			epc: z.number().nullish(),
			ctr: z.number().nullish(),
			leadRatio: z.number().nullish(),
		}),
		{ body: 'body', replayable: true },
	),
	'partnerStatistics.listByAd': define(
		'POST',
		'/v2/partner/statistics/ads',
		{
			body: z.strictObject({
				fromDate: z.iso.date(),
				toDate: z.iso.date(),
				currency: z.string().regex(/^[A-Z]{3}$/),
				market: z.string().regex(/^[A-Z]{2}$/),
				transactionStatus: z.union([
					z.literal(1),
					z.literal(2),
					z.literal(3),
					z.literal(4),
					z.literal(5),
				]),
				programId: z.int().positive().optional(),
				channelId: z.int().positive().optional(),
			}),
		},
		z.array(
			z.looseObject({
				adId: z.number().nullish(),
				adName: z.string().nullish(),
				clicks: z.number().nullish(),
				clicksUnique: z.number().nullish(),
				commission: z.number().nullish(),
				currency: z.string().nullish(),
				impressions: z.number().nullish(),
				impressionsUnique: z.number().nullish(),
				leads: z.number().nullish(),
				sales: z.number().nullish(),
				orderValue: z.number().nullish(),
				epc: z.number().nullish(),
				ctr: z.number().nullish(),
				leadRatio: z.number().nullish(),
				conversionRatio: z.number().nullish(),
			}),
		),
		{ body: 'body', replayable: true },
	),
	'partnerStatistics.listByChannel': define(
		'POST',
		'/v2/partner/statistics/channels',
		{
			body: z.strictObject({
				fromDate: z.iso.date(),
				toDate: z.iso.date(),
				currency: z.string().regex(/^[A-Z]{3}$/),
				market: z.string().regex(/^[A-Z]{2}$/),
				transactionStatus: z.union([
					z.literal(1),
					z.literal(2),
					z.literal(3),
					z.literal(4),
					z.literal(5),
				]),
				programId: z.int().positive().optional(),
				channelId: z.int().positive().optional(),
			}),
		},
		z.array(
			z.looseObject({
				channelId: z.number().nullish(),
				channelName: z.string().nullish(),
				clicks: z.number().nullish(),
				clicksUnique: z.number().nullish(),
				commission: z.number().nullish(),
				currency: z.string().nullish(),
				impressions: z.number().nullish(),
				impressionsUnique: z.number().nullish(),
				leads: z.number().nullish(),
				sales: z.number().nullish(),
				orderValue: z.number().nullish(),
				epc: z.number().nullish(),
				ctr: z.number().nullish(),
				leadRatio: z.number().nullish(),
				conversionRatio: z.number().nullish(),
			}),
		),
		{ body: 'body', replayable: true },
	),
	'partnerStatistics.listByDay': define(
		'POST',
		'/v2/partner/statistics/days',
		{
			body: z.strictObject({
				fromDate: z.iso.date(),
				toDate: z.iso.date(),
				currency: z.string().regex(/^[A-Z]{3}$/),
				market: z.string().regex(/^[A-Z]{2}$/),
				transactionStatus: z.union([
					z.literal(1),
					z.literal(2),
					z.literal(3),
					z.literal(4),
					z.literal(5),
				]),
				programId: z.int().positive().optional(),
				channelId: z.int().positive().optional(),
			}),
		},
		z.array(
			z.looseObject({
				date: z.string().nullish(),
				clicks: z.number().nullish(),
				clicksUnique: z.number().nullish(),
				commission: z.number().nullish(),
				currency: z.string().nullish(),
				impressions: z.number().nullish(),
				impressionsUnique: z.number().nullish(),
				leads: z.number().nullish(),
				sales: z.number().nullish(),
				orderValue: z.number().nullish(),
				epc: z.number().nullish(),
				ctr: z.number().nullish(),
				leadRatio: z.number().nullish(),
				conversionRatio: z.number().nullish(),
			}),
		),
		{ body: 'body', replayable: true },
	),
	'partnerStatistics.getByEpi': define(
		'POST',
		'/v2/partner/statistics/epi',
		{
			body: z.strictObject({
				fromDate: z.iso.date(),
				toDate: z.iso.date(),
				currency: z.string().regex(/^[A-Z]{3}$/),
				market: z.string().regex(/^[A-Z]{2}$/),
				transactionStatus: z.union([
					z.literal(1),
					z.literal(2),
					z.literal(3),
					z.literal(4),
					z.literal(5),
				]),
				programId: z.int().positive().optional(),
				channelId: z.int().positive().optional(),
				groupbyEpi: z.boolean().optional(),
				groupbyEpi2: z.boolean().optional(),
				groupbyEpi3: z.boolean().optional(),
				groupbyEpi4: z.boolean().optional(),
				groupbyEpi5: z.boolean().optional(),
			}),
		},
		z.record(
			z.string(),
			z.looseObject({
				clicks: z.number().nullish(),
				clicksUnique: z.number().nullish(),
				commission: z.number().nullish(),
				currency: z.string().nullish(),
				leads: z.number().nullish(),
				sales: z.number().nullish(),
				orderValue: z.number().nullish(),
				epc: z.number().nullish(),
				aov: z.number().nullish(),
				leadRatio: z.number().nullish(),
				conversionRatio: z.number().nullish(),
			}),
		),
		{ body: 'body', replayable: true, preserveGroupKeys: true },
	),
	'partnerStatistics.listByProgram': define(
		'POST',
		'/v2/partner/statistics/programs',
		{
			body: z.strictObject({
				fromDate: z.iso.date(),
				toDate: z.iso.date(),
				currency: z.string().regex(/^[A-Z]{3}$/),
				market: z.string().regex(/^[A-Z]{2}$/),
				transactionStatus: z.union([
					z.literal(1),
					z.literal(2),
					z.literal(3),
					z.literal(4),
					z.literal(5),
				]),
				programId: z.int().positive().optional(),
				channelId: z.int().positive().optional(),
			}),
		},
		z.array(
			z.looseObject({
				programId: z.number().nullish(),
				programName: z.string().nullish(),
				clicks: z.number().nullish(),
				clicksUnique: z.number().nullish(),
				commission: z.number().nullish(),
				currency: z.string().nullish(),
				impressions: z.number().nullish(),
				impressionsUnique: z.number().nullish(),
				leads: z.number().nullish(),
				sales: z.number().nullish(),
				orderValue: z.number().nullish(),
				epc: z.number().nullish(),
				ctr: z.number().nullish(),
				leadRatio: z.number().nullish(),
				conversionRatio: z.number().nullish(),
			}),
		),
		{ body: 'body', replayable: true },
	),
	'commissions.getByType': define(
		'POST',
		'/v2/partner/commission/type',
		{
			body: z.strictObject({
				fromDate: z.iso.date(),
				toDate: z.iso.date(),
				currency: z.string().regex(/^[A-Z]{3}$/),
				transactionStatus: z.union([
					z.literal(1),
					z.literal(2),
					z.literal(3),
					z.literal(4),
					z.literal(5),
				]),
				market: z
					.string()
					.regex(/^[A-Z]{2}$/)
					.optional(),
				programId: z.int().positive().optional(),
				channelId: z.int().positive().optional(),
			}),
		},
		z.looseObject({
			saleCommission: z.number().nullish(),
			leadCommission: z.number().nullish(),
			clickCommission: z.number().nullish(),
			otherCommission: z.number().nullish(),
			totalCommission: z.number().nullish(),
		}),
		{ body: 'body', replayable: true },
	),
	'commissions.getByPaymentStatus': define(
		'POST',
		'/v2/partner/commission/paymentstatus',
		{
			body: z.strictObject({
				fromDate: z.iso.date(),
				toDate: z.iso.date(),
				currency: z.string().regex(/^[A-Z]{3}$/),
				market: z
					.string()
					.regex(/^[A-Z]{2}$/)
					.optional(),
				programId: z.int().positive().optional(),
				channelId: z.int().positive().optional(),
			}),
		},
		z.looseObject({
			paymentstatus: z
				.looseObject({
					'1': z.number().nullish(),
					'2': z.number().nullish(),
					'3': z.number().nullish(),
					'4': z.number().nullish(),
				})
				.nullish(),
		}),
		{ body: 'body', replayable: true },
	),
	'commissions.getByTransactionStatus': define(
		'POST',
		'/v2/partner/commission/transactionstatus',
		{
			body: z.strictObject({
				fromDate: z.iso.date(),
				toDate: z.iso.date(),
				currency: z.string().regex(/^[A-Z]{3}$/),
				market: z
					.string()
					.regex(/^[A-Z]{2}$/)
					.optional(),
				programId: z.int().positive().optional(),
				channelId: z.int().positive().optional(),
			}),
		},
		z.looseObject({
			transactionstatus: z
				.looseObject({
					'1': z.number().nullish(),
					'2': z.number().nullish(),
					'4': z.number().nullish(),
					'5': z.number().nullish(),
				})
				.nullish(),
		}),
		{ body: 'body', replayable: true },
	),
	'balances.get': define(
		'GET',
		'/v2/partner/balance/{currency}',
		{ currency: z.string().regex(/^[A-Z]{3}$/) },
		z.looseObject({
			pendingBalance: z.number().nullish(),
			confirmedBalance: z.number().nullish(),
			invoicedBalance: z.number().nullish(),
			payableBalance: z.number().nullish(),
			totalBalance: z.number().nullish(),
		}),
		{},
	),
	'payments.list': define(
		'GET',
		'/v2/partner/payments/{currency}/{paymentId}',
		{
			currency: z
				.string()
				.regex(/^[A-Z]{3}$/)
				.optional(),
			paymentId: z.int().positive().optional(),
		},
		z.array(
			z.looseObject({
				currency: z.string().nullish(),
				exchangeRate: z.number().nullish(),
				originalCurrency: z.string().nullish(),
				paymentdate: z.string().nullish(),
				paymentId: z.number().nullish(),
				totalAmount: z.number().nullish(),
				taxAmount: z.number().nullish(),
				vatAmount: z.number().nullish(),
			}),
		),
		{ optionalPath: ['currency', 'paymentId'] },
	),
	'payments.downloadSpecification': define(
		'GET',
		'/v2/partner/payments/pdf/{paymentId}',
		{ paymentId: z.int().positive() },
		FileOutputSchema,
		{
			file: {
				contentType: 'application/pdf',
				filename: 'payment-specification.pdf',
			},
		},
	),
	'trackingErrors.list': define(
		'POST',
		'/v2/partner/tracking/errors',
		{
			body: z.strictObject({
				channelId: z.int().positive().optional(),
				programId: z.int().positive().optional(),
			}),
		},
		z.array(
			z.looseObject({
				channelId: z.number().nullish(),
				channelName: z.string().nullish(),
				programId: z.number().nullish(),
				programName: z.string().nullish(),
				actionDate: z.string().nullish(),
				actionType: z.string().nullish(),
				errorType: z.string().nullish(),
				trackingUrl: z.string().nullish(),
				fallbackAction: z.number().nullish(),
				referer: z.string().nullish(),
			}),
		),
		{ body: 'body', replayable: true },
	),
	'trackingLinks.create': define(
		'POST',
		'/v2/partner/tracking/link',
		{
			body: z.strictObject({
				channelId: z.int().positive(),
				programId: z.int().positive(),
				shortLink: z.boolean().optional(),
				url: z.url({ protocol: /^https?$/ }).optional(),
				epi: z.string().optional(),
				epi2: z.string().optional(),
				epi3: z.string().optional(),
				epi4: z.string().optional(),
				epi5: z.string().optional(),
			}),
		},
		z.looseObject({ trackingUrl: z.string().nullish() }),
		{ body: 'body' },
	),
	'advertiserAccount.get': define(
		'GET',
		'/v2/advertiser/account',
		{},
		z.looseObject({
			programId: z.number().nullish(),
			programName: z.string().nullish(),
			currency: z.string().nullish(),
			market: z.string().nullish(),
		}),
		{},
	),
	'advertiserClicks.list': define(
		'POST',
		'/v2/advertiser/clicks',
		{
			body: z.strictObject({
				fromDate: z
					.string()
					.regex(
						/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:?\d{2})$/,
					),
				toDate: z
					.string()
					.regex(
						/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:?\d{2})$/,
					),
				channelId: z.int().positive().optional(),
			}),
		},
		z.array(
			z.looseObject({
				adId: z.number().nullish(),
				adName: z.string().nullish(),
				adType: z.string().nullish(),
				channelId: z.number().nullish(),
				channelName: z.string().nullish(),
				clickDate: z.string().nullish(),
				status: z.string().nullish(),
			}),
		),
		{ body: 'body', replayable: true },
	),
	'advertiserTransactions.list': define(
		'POST',
		'/v2/advertiser/transactions',
		{
			body: z.strictObject({
				fromDate: z
					.string()
					.regex(
						/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:?\d{2})$/,
					),
				toDate: z
					.string()
					.regex(
						/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:?\d{2})$/,
					),
				transactionStatus: z.union([
					z.literal(1),
					z.literal(2),
					z.literal(3),
					z.literal(4),
					z.literal(5),
				]),
				orderId: z.string().optional(),
				channelId: z.int().positive().optional(),
				paymentStatus: z
					.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
					.optional(),
				uniqueId: z.string().optional(),
			}),
		},
		z.array(
			z.looseObject({
				click: z
					.looseObject({
						adId: z.number().nullish(),
						adName: z.string().nullish(),
						adType: z.string().nullish(),
						channelId: z.number().nullish(),
						channelName: z.string().nullish(),
						clickDate: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
				cost: z.number().nullish(),
				currency: z.string().nullish(),
				paymentStatus: z.number().nullish(),
				orderId: z.string().nullish(),
				orderValue: z.number().nullish(),
				reasonText: z.string().nullish(),
				transactionDate: z.string().nullish(),
				lastUpdated: z.string().nullish(),
				autoApprovalDate: z.string().nullish(),
				transactionName: z.string().nullish(),
				transactionStatus: z.number().nullish(),
				uniqueId: z.string().nullish(),
				device: z.string().nullish(),
				operatingSystem: z.string().nullish(),
				geoLocation: z.string().nullish(),
				productCategoryData: z
					.array(
						z.looseObject({
							categoryId: z.string().nullish(),
							categoryName: z.string().nullish(),
							orderValue: z.number().nullish(),
							cost: z.number().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		{ body: 'body', replayable: true, noResults: true },
	),
	'advertiserTransactions.update': define(
		'PUT',
		'/v2/advertiser/transactions',
		{
			body: z
				.strictObject({
					orderId: z.string(),
					transactionStatus: z.union([z.literal(1), z.literal(5)]).optional(),
					rejectReason: z
						.int()
						.min(1)
						.max(14)
						.refine((value) => value !== 13)
						.optional(),
					orderValue: z.number().nonnegative().optional(),
					productCategoryData: z
						.array(
							z.strictObject({
								categoryId: z.string(),
								orderValue: z.number().nonnegative(),
							}),
						)
						.optional(),
				})
				.refine(
					(body) =>
						body.transactionStatus !== undefined ||
						body.orderValue !== undefined ||
						Boolean(body.productCategoryData?.length),
					{
						message:
							'Supply transactionStatus, orderValue, or productCategoryData.',
					},
				)
				.refine(
					(body) =>
						body.rejectReason === undefined || body.transactionStatus === 5,
					{ message: 'rejectReason requires rejected status.' },
				),
		},
		z.looseObject({
			success: z.literal(true),
			errors: z.array(z.string()).nullish(),
		}),
		{ body: 'body', updateTransaction: true },
	),
	'advertiserAdjustments.list': define(
		'POST',
		'/v2/advertiser/transactions/adjustments',
		{
			body: z.strictObject({
				fromDate: adjustmentDate,
				toDate: adjustmentDate,
				lastUpdated: adjustmentDate.optional(),
				partnerId: z.int().positive().optional(),
				paymentStatus: z
					.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
					.optional(),
			}),
		},
		z.array(
			z.looseObject({
				adjustmentId: z.number().nullish(),
				counterpartType: z.string().nullish(),
				counterpart: z
					.looseObject({
						partnerId: z.number().nullish(),
						partnerName: z.string().nullish(),
					})
					.nullish(),
				adjustmentType: z
					.looseObject({ id: z.number().nullish(), name: z.string().nullish() })
					.nullish(),
				dealName: z.string().nullish(),
				startDate: z.string().nullish(),
				endDate: z.string().nullish(),
				cost: z.number().nullish(),
				commission: z.number().nullish(),
				networkFee: z.number().nullish(),
				currency: z.string().nullish(),
				accountingDate: z.string().nullish(),
				paymentStatus: z.number().nullish(),
				description: z.string().nullish(),
				lastUpdated: z.string().nullish(),
			}),
		),
		{ body: 'body', replayable: true },
	),
	'advertiserSegments.list': define(
		'GET',
		'/v2/advertiser/segments',
		{},
		z.array(
			z.looseObject({
				segmentName: z.string().nullish(),
				segmentId: z.number().nullish(),
				channels: z
					.array(
						z.looseObject({
							channelId: z.number().nullish(),
							channelName: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		{},
	),
	'advertiserCoupons.create': define(
		'PUT',
		'/v2/advertiser/coupon',
		{
			body: z.strictObject({
				code: z.string(),
				channelId: z.int().positive(),
				toDate: z.iso.date(),
				cookieTrack: z.boolean().optional(),
			}),
		},
		z.looseObject({ success: z.boolean().nullish() }),
		{ body: 'body' },
	),
	'advertiserStatistics.get': define(
		'POST',
		'/v2/advertiser/statistics',
		{
			body: z.strictObject({
				fromDate: z.iso.date(),
				toDate: z.iso.date(),
				transactionStatus: z.union([
					z.literal(1),
					z.literal(2),
					z.literal(3),
					z.literal(4),
					z.literal(5),
				]),
			}),
		},
		z.looseObject({
			clicks: z.number().nullish(),
			clicksUnique: z.number().nullish(),
			cost: z.number().nullish(),
			impressions: z.number().nullish(),
			impressionsUnique: z.number().nullish(),
			orderValue: z.number().nullish(),
			leads: z.number().nullish(),
			sales: z.number().nullish(),
			ctr: z.number().nullish(),
			leadRatio: z.number().nullish(),
			conversionRatio: z.number().nullish(),
			aov: z.number().nullish(),
		}),
		{ body: 'body', replayable: true },
	),
	'advertiserStatistics.listByAd': define(
		'POST',
		'/v2/advertiser/statistics/ads',
		{
			body: z.strictObject({
				fromDate: z.iso.date(),
				toDate: z.iso.date(),
				transactionStatus: z.union([
					z.literal(1),
					z.literal(2),
					z.literal(3),
					z.literal(4),
					z.literal(5),
				]),
				channelId: z.int().positive().optional(),
			}),
		},
		z.array(
			z.looseObject({
				adId: z.number().nullish(),
				adName: z.string().nullish(),
				clicks: z.number().nullish(),
				clicksUnique: z.number().nullish(),
				cost: z.number().nullish(),
				impressions: z.number().nullish(),
				impressionsUnique: z.number().nullish(),
				orderValue: z.number().nullish(),
				leads: z.number().nullish(),
				sales: z.number().nullish(),
				ctr: z.number().nullish(),
				leadRatio: z.number().nullish(),
				conversionRatio: z.number().nullish(),
				aov: z.number().nullish(),
			}),
		),
		{ body: 'body', replayable: true },
	),
	'advertiserStatistics.listByChannel': define(
		'POST',
		'/v2/advertiser/statistics/channels',
		{
			body: z.strictObject({
				fromDate: z.iso.date(),
				toDate: z.iso.date(),
				transactionStatus: z.union([
					z.literal(1),
					z.literal(2),
					z.literal(3),
					z.literal(4),
					z.literal(5),
				]),
			}),
		},
		z.array(
			z.looseObject({
				channelId: z.number().nullish(),
				channelName: z.string().nullish(),
				channelType: z.string().nullish(),
				clicks: z.number().nullish(),
				clicksUnique: z.number().nullish(),
				cost: z.number().nullish(),
				impressions: z.number().nullish(),
				impressionsUnique: z.number().nullish(),
				orderValue: z.number().nullish(),
				leads: z.number().nullish(),
				sales: z.number().nullish(),
				ctr: z.number().nullish(),
				leadRatio: z.number().nullish(),
				conversionRatio: z.number().nullish(),
				aov: z.number().nullish(),
			}),
		),
		{ body: 'body', replayable: true },
	),
	'advertiserStatistics.listByDay': define(
		'POST',
		'/v2/advertiser/statistics/days',
		{
			body: z.strictObject({
				fromDate: z.iso.date(),
				toDate: z.iso.date(),
				transactionStatus: z.union([
					z.literal(1),
					z.literal(2),
					z.literal(3),
					z.literal(4),
					z.literal(5),
				]),
				channelId: z.int().positive().optional(),
			}),
		},
		z.array(
			z.looseObject({
				date: z.string().nullish(),
				clicks: z.number().nullish(),
				clicksUnique: z.number().nullish(),
				cost: z.number().nullish(),
				impressions: z.number().nullish(),
				impressionsUnique: z.number().nullish(),
				orderValue: z.number().nullish(),
				leads: z.number().nullish(),
				sales: z.number().nullish(),
				ctr: z.number().nullish(),
				leadRatio: z.number().nullish(),
				conversionRatio: z.number().nullish(),
				aov: z.number().nullish(),
			}),
		),
		{ body: 'body', replayable: true },
	),
	'advertiserStatistics.listBySegment': define(
		'POST',
		'/v2/advertiser/statistics/segments',
		{
			body: z.strictObject({
				fromDate: z.iso.date(),
				toDate: z.iso.date(),
				transactionStatus: z.union([
					z.literal(1),
					z.literal(2),
					z.literal(3),
					z.literal(4),
					z.literal(5),
				]),
			}),
		},
		z.array(
			z.looseObject({
				segmentId: z.number().nullish(),
				segmentName: z.string().nullish(),
				clicks: z.number().nullish(),
				clicksUnique: z.number().nullish(),
				cost: z.number().nullish(),
				impressions: z.number().nullish(),
				impressionsUnique: z.number().nullish(),
				orderValue: z.number().nullish(),
				leads: z.number().nullish(),
				sales: z.number().nullish(),
				ctr: z.number().nullish(),
				leadRatio: z.number().nullish(),
				conversionRatio: z.number().nullish(),
				aov: z.number().nullish(),
			}),
		),
		{ body: 'body', replayable: true },
	),
	'publicProducts.search': define(
		'POST',
		'/v2/public/products',
		{
			body: z.strictObject({
				keyword: z.string(),
				page: z.int().nonnegative(),
				pageSize: z.int().positive(),
				channelId: z.int().positive(),
				programId: z.string().optional(),
				market: z
					.string()
					.regex(/^[A-Z]{2}$/)
					.optional(),
				currency: z
					.string()
					.regex(/^[A-Z]{3}$/)
					.optional(),
				inStock: z.boolean().optional(),
				minPrice: z.number().optional(),
				maxPrice: z.number().optional(),
				sort: z.string().optional(),
			}),
		},
		z.object({
			data: z.array(
				z.looseObject({
					productName: z.string().nullish(),
					productPrice: z.string().nullish(),
					productUrl: z.string().nullish(),
					currency: z.string().nullish(),
					programId: z.number().nullish(),
					ean: z.string().nullish(),
					sku: z.string().nullish(),
					extraInfo: z
						.array(
							z.looseObject({
								key: z.string().nullish(),
								value: z.string().nullish(),
							}),
						)
						.nullish(),
					imageUrl: z.string().nullish(),
					inStock: z.boolean().nullish(),
					manufacturer: z.string().nullish(),
					manufacturerArticleNumber: z.string().nullish(),
					market: z.string().nullish(),
					oldPrice: z.number().nullish(),
					productCategory: z.string().nullish(),
					productDescription: z.string().nullish(),
					shipping: z.number().nullish(),
				}),
			),
			count: z.number().optional(),
			minprice: z.number().optional(),
			maxprice: z.number().optional(),
		}),
		{
			body: 'body',
			metadata: ['count', 'minprice', 'maxprice'],
			replayable: true,
		},
	),
	'exclusiveCoupons.get': define(
		'GET',
		'/v2/public/coupon/{programId}/{channelId}/{uniqueId}',
		{
			programId: z.int().positive(),
			channelId: z.int().positive().optional(),
			uniqueId: z.string().optional(),
		},
		z.looseObject({
			coupon: z.string().nullish(),
			validTo: z.string().nullish(),
		}),
		{ noReplay: true, optionalPath: ['channelId', 'uniqueId'] },
	),
	'publicTrackingLinks.create': define(
		'POST',
		'/v2/public/tracking/link',
		{
			body: z.strictObject({
				channelId: z.int().positive(),
				programId: z.int().positive(),
				shortLink: z.boolean().optional(),
				url: z.url({ protocol: /^https?$/ }).optional(),
				epi: z.string().optional(),
				epi2: z.string().optional(),
				epi3: z.string().optional(),
				epi4: z.string().optional(),
				epi5: z.string().optional(),
			}),
		},
		z.looseObject({ trackingUrl: z.string().nullish() }),
		{ body: 'body' },
	),
} as const;
export const endpoints = {
	commissions: {
		listTypes: operations['commissions.listTypes'].endpoint,
		getByType: operations['commissions.getByType'].endpoint,
		getByPaymentStatus: operations['commissions.getByPaymentStatus'].endpoint,
		getByTransactionStatus:
			operations['commissions.getByTransactionStatus'].endpoint,
	},
	productFeeds: {
		list: operations['productFeeds.list'].endpoint,
		listInfo: operations['productFeeds.listInfo'].endpoint,
	},
	programs: {
		search: operations['programs.search'].endpoint,
		list: operations['programs.list'].endpoint,
		listDirectory: operations['programs.listDirectory'].endpoint,
		listNew: operations['programs.listNew'].endpoint,
	},
	advertiserChannels: {
		list: operations['advertiserChannels.list'].endpoint,
		update: operations['advertiserChannels.update'].endpoint,
	},
	markets: {
		list: operations['markets.list'].endpoint,
	},
	partnerChannels: {
		list: operations['partnerChannels.list'].endpoint,
	},
	currencies: {
		list: operations['currencies.list'].endpoint,
	},
	applications: {
		list: operations['applications.list'].endpoint,
	},
	programCategories: {
		list: operations['programCategories.list'].endpoint,
	},
	products: {
		search: operations['products.search'].endpoint,
	},
	offers: {
		list: operations['offers.list'].endpoint,
	},
	partnerClicks: {
		list: operations['partnerClicks.list'].endpoint,
	},
	partnerTransactions: {
		list: operations['partnerTransactions.list'].endpoint,
		listByPayment: operations['partnerTransactions.listByPayment'].endpoint,
		listWithGclid: operations['partnerTransactions.listWithGclid'].endpoint,
		downloadGclid: operations['partnerTransactions.downloadGclid'].endpoint,
		listRecent: operations['partnerTransactions.listRecent'].endpoint,
	},
	partnerAdjustments: {
		list: operations['partnerAdjustments.list'].endpoint,
	},
	claims: {
		submit: operations['claims.submit'].endpoint,
	},
	partnerStatistics: {
		get: operations['partnerStatistics.get'].endpoint,
		listByAd: operations['partnerStatistics.listByAd'].endpoint,
		listByChannel: operations['partnerStatistics.listByChannel'].endpoint,
		listByDay: operations['partnerStatistics.listByDay'].endpoint,
		getByEpi: operations['partnerStatistics.getByEpi'].endpoint,
		listByProgram: operations['partnerStatistics.listByProgram'].endpoint,
	},
	balances: {
		get: operations['balances.get'].endpoint,
	},
	payments: {
		list: operations['payments.list'].endpoint,
		downloadSpecification:
			operations['payments.downloadSpecification'].endpoint,
	},
	trackingErrors: {
		list: operations['trackingErrors.list'].endpoint,
	},
	trackingLinks: {
		create: operations['trackingLinks.create'].endpoint,
	},
	advertiserAccount: {
		get: operations['advertiserAccount.get'].endpoint,
	},
	advertiserClicks: {
		list: operations['advertiserClicks.list'].endpoint,
	},
	advertiserTransactions: {
		list: operations['advertiserTransactions.list'].endpoint,
		update: operations['advertiserTransactions.update'].endpoint,
	},
	advertiserAdjustments: {
		list: operations['advertiserAdjustments.list'].endpoint,
	},
	advertiserSegments: {
		list: operations['advertiserSegments.list'].endpoint,
	},
	advertiserCoupons: {
		create: operations['advertiserCoupons.create'].endpoint,
	},
	advertiserStatistics: {
		get: operations['advertiserStatistics.get'].endpoint,
		listByAd: operations['advertiserStatistics.listByAd'].endpoint,
		listByChannel: operations['advertiserStatistics.listByChannel'].endpoint,
		listByDay: operations['advertiserStatistics.listByDay'].endpoint,
		listBySegment: operations['advertiserStatistics.listBySegment'].endpoint,
	},
	publicProducts: {
		search: operations['publicProducts.search'].endpoint,
	},
	exclusiveCoupons: {
		get: operations['exclusiveCoupons.get'].endpoint,
	},
	publicTrackingLinks: {
		create: operations['publicTrackingLinks.create'].endpoint,
	},
} as const;
export const endpointSchemas = {
	'commissions.listTypes': {
		input: operations['commissions.listTypes'].input,
		output: operations['commissions.listTypes'].output,
	},
	'productFeeds.list': {
		input: operations['productFeeds.list'].input,
		output: operations['productFeeds.list'].output,
	},
	'productFeeds.listInfo': {
		input: operations['productFeeds.listInfo'].input,
		output: operations['productFeeds.listInfo'].output,
	},
	'programs.search': {
		input: operations['programs.search'].input,
		output: operations['programs.search'].output,
	},
	'advertiserChannels.list': {
		input: operations['advertiserChannels.list'].input,
		output: operations['advertiserChannels.list'].output,
	},
	'advertiserChannels.update': {
		input: operations['advertiserChannels.update'].input,
		output: operations['advertiserChannels.update'].output,
	},
	'markets.list': {
		input: operations['markets.list'].input,
		output: operations['markets.list'].output,
	},
	'partnerChannels.list': {
		input: operations['partnerChannels.list'].input,
		output: operations['partnerChannels.list'].output,
	},
	'currencies.list': {
		input: operations['currencies.list'].input,
		output: operations['currencies.list'].output,
	},
	'applications.list': {
		input: operations['applications.list'].input,
		output: operations['applications.list'].output,
	},
	'programs.list': {
		input: operations['programs.list'].input,
		output: operations['programs.list'].output,
	},
	'programCategories.list': {
		input: operations['programCategories.list'].input,
		output: operations['programCategories.list'].output,
	},
	'programs.listDirectory': {
		input: operations['programs.listDirectory'].input,
		output: operations['programs.listDirectory'].output,
	},
	'programs.listNew': {
		input: operations['programs.listNew'].input,
		output: operations['programs.listNew'].output,
	},
	'products.search': {
		input: operations['products.search'].input,
		output: operations['products.search'].output,
	},
	'offers.list': {
		input: operations['offers.list'].input,
		output: operations['offers.list'].output,
	},
	'partnerClicks.list': {
		input: operations['partnerClicks.list'].input,
		output: operations['partnerClicks.list'].output,
	},
	'partnerTransactions.list': {
		input: operations['partnerTransactions.list'].input,
		output: operations['partnerTransactions.list'].output,
	},
	'partnerAdjustments.list': {
		input: operations['partnerAdjustments.list'].input,
		output: operations['partnerAdjustments.list'].output,
	},
	'partnerTransactions.listByPayment': {
		input: operations['partnerTransactions.listByPayment'].input,
		output: operations['partnerTransactions.listByPayment'].output,
	},
	'partnerTransactions.listWithGclid': {
		input: operations['partnerTransactions.listWithGclid'].input,
		output: operations['partnerTransactions.listWithGclid'].output,
	},
	'partnerTransactions.downloadGclid': {
		input: operations['partnerTransactions.downloadGclid'].input,
		output: operations['partnerTransactions.downloadGclid'].output,
	},
	'partnerTransactions.listRecent': {
		input: operations['partnerTransactions.listRecent'].input,
		output: operations['partnerTransactions.listRecent'].output,
	},
	'claims.submit': {
		input: operations['claims.submit'].input,
		output: operations['claims.submit'].output,
	},
	'partnerStatistics.get': {
		input: operations['partnerStatistics.get'].input,
		output: operations['partnerStatistics.get'].output,
	},
	'partnerStatistics.listByAd': {
		input: operations['partnerStatistics.listByAd'].input,
		output: operations['partnerStatistics.listByAd'].output,
	},
	'partnerStatistics.listByChannel': {
		input: operations['partnerStatistics.listByChannel'].input,
		output: operations['partnerStatistics.listByChannel'].output,
	},
	'partnerStatistics.listByDay': {
		input: operations['partnerStatistics.listByDay'].input,
		output: operations['partnerStatistics.listByDay'].output,
	},
	'partnerStatistics.getByEpi': {
		input: operations['partnerStatistics.getByEpi'].input,
		output: operations['partnerStatistics.getByEpi'].output,
	},
	'partnerStatistics.listByProgram': {
		input: operations['partnerStatistics.listByProgram'].input,
		output: operations['partnerStatistics.listByProgram'].output,
	},
	'commissions.getByType': {
		input: operations['commissions.getByType'].input,
		output: operations['commissions.getByType'].output,
	},
	'commissions.getByPaymentStatus': {
		input: operations['commissions.getByPaymentStatus'].input,
		output: operations['commissions.getByPaymentStatus'].output,
	},
	'commissions.getByTransactionStatus': {
		input: operations['commissions.getByTransactionStatus'].input,
		output: operations['commissions.getByTransactionStatus'].output,
	},
	'balances.get': {
		input: operations['balances.get'].input,
		output: operations['balances.get'].output,
	},
	'payments.list': {
		input: operations['payments.list'].input,
		output: operations['payments.list'].output,
	},
	'payments.downloadSpecification': {
		input: operations['payments.downloadSpecification'].input,
		output: operations['payments.downloadSpecification'].output,
	},
	'trackingErrors.list': {
		input: operations['trackingErrors.list'].input,
		output: operations['trackingErrors.list'].output,
	},
	'trackingLinks.create': {
		input: operations['trackingLinks.create'].input,
		output: operations['trackingLinks.create'].output,
	},
	'advertiserAccount.get': {
		input: operations['advertiserAccount.get'].input,
		output: operations['advertiserAccount.get'].output,
	},
	'advertiserClicks.list': {
		input: operations['advertiserClicks.list'].input,
		output: operations['advertiserClicks.list'].output,
	},
	'advertiserTransactions.list': {
		input: operations['advertiserTransactions.list'].input,
		output: operations['advertiserTransactions.list'].output,
	},
	'advertiserTransactions.update': {
		input: operations['advertiserTransactions.update'].input,
		output: operations['advertiserTransactions.update'].output,
	},
	'advertiserAdjustments.list': {
		input: operations['advertiserAdjustments.list'].input,
		output: operations['advertiserAdjustments.list'].output,
	},
	'advertiserSegments.list': {
		input: operations['advertiserSegments.list'].input,
		output: operations['advertiserSegments.list'].output,
	},
	'advertiserCoupons.create': {
		input: operations['advertiserCoupons.create'].input,
		output: operations['advertiserCoupons.create'].output,
	},
	'advertiserStatistics.get': {
		input: operations['advertiserStatistics.get'].input,
		output: operations['advertiserStatistics.get'].output,
	},
	'advertiserStatistics.listByAd': {
		input: operations['advertiserStatistics.listByAd'].input,
		output: operations['advertiserStatistics.listByAd'].output,
	},
	'advertiserStatistics.listByChannel': {
		input: operations['advertiserStatistics.listByChannel'].input,
		output: operations['advertiserStatistics.listByChannel'].output,
	},
	'advertiserStatistics.listByDay': {
		input: operations['advertiserStatistics.listByDay'].input,
		output: operations['advertiserStatistics.listByDay'].output,
	},
	'advertiserStatistics.listBySegment': {
		input: operations['advertiserStatistics.listBySegment'].input,
		output: operations['advertiserStatistics.listBySegment'].output,
	},
	'publicProducts.search': {
		input: operations['publicProducts.search'].input,
		output: operations['publicProducts.search'].output,
	},
	'exclusiveCoupons.get': {
		input: operations['exclusiveCoupons.get'].input,
		output: operations['exclusiveCoupons.get'].output,
	},
	'publicTrackingLinks.create': {
		input: operations['publicTrackingLinks.create'].input,
		output: operations['publicTrackingLinks.create'].output,
	},
} satisfies RequiredPluginEndpointSchemas<typeof endpoints>;
export const meta = {
	'commissions.listTypes': {
		riskLevel: 'read',
		description:
			'Each partner program on the Adtraction platform offers one or several types of commissions, such as commission for a confirmed purchase or a newsletter signup. List all the commission types available for a partner program. Using channelId as input will return the commissions of the segment that the channel currently belongs to.',
	},
	'productFeeds.list': {
		riskLevel: 'read',
		description:
			'Retrieves data for all available products for a specified advertiser. Meta data is available in the response header, where count is the number of products available, and feed_lastupdated is the time the advertiser last updated their product feed.',
	},
	'productFeeds.listInfo': {
		riskLevel: 'read',
		description:
			'Retrieves information about the products feeds available for a specific advertiser, including number of available products, last updated status and link to download the data file.',
	},
	'programs.search': {
		riskLevel: 'read',
		description:
			'Each advertiser on the Adtraction platform has their own partner program, which is a partnership where partners send visitors to the advertiser in exchange for commission. Each partner program has rules about what kind of advertising is permitted and what commission is offered. Retrieves information about partner programs available on the Adtraction platform.',
	},
	'advertiserChannels.list': {
		riskLevel: 'read',
		description:
			'A channel is where a partner places banners or links to promote your partner program. It can be, for example, a website, a blog or a newsletter. It may also be paid advertising on, for example, Adwords or Facebook.',
	},
	'advertiserChannels.update': {
		riskLevel: 'destructive',
		description:
			'A channel is where a partner places banners or links to promote your partner program. It can be, for example, a website, a blog or a newsletter. It may also be paid advertising on, for example, Adwords or Facebook.',
	},
	'markets.list': {
		riskLevel: 'read',
		description:
			'Adtraction offers partner programs on several geographical markets. Lists the markets on which Adtraction offers partner programs.',
	},
	'partnerChannels.list': {
		riskLevel: 'read',
		description:
			'A channel is where a partner places banners or links to earn commission. It can be a website, a blog or a newsletter. It may also be paid advertising on, for example, Adwords or Facebook.',
	},
	'currencies.list': {
		riskLevel: 'read',
		description: 'Lists all active currencies on the Adtraction platform.',
	},
	'applications.list': {
		riskLevel: 'read',
		description:
			'Channels that are approved in the Adtraction system may apply to partner programs. Each partner program has rules about what kind of advertising is permitted. Lists the status of all your applications to partner programs.',
	},
	'programs.list': {
		riskLevel: 'read',
		description:
			'Each advertiser with Adtraction has its own partner program, which is a partnership where partners send visitors to the advertiser in exchange for commission. Each partner program has rules about what kind of advertising is permitted and what commission is offered. This endpoint is deprecated .',
	},
	'programCategories.list': {
		riskLevel: 'read',
		description:
			'All partner programs on the Adtraction platform belong to a specific category, such as Banking & Finance or Family & Kids. Lists all program categories and the number of partner programs currently available in each category.',
	},
	'programs.listDirectory': {
		riskLevel: 'read',
		description: 'List all programs with their associated category.',
	},
	'programs.listNew': {
		riskLevel: 'read',
		description:
			'Lists partner programs recently added to the Adtraction platform. Programs are normally classified as new for up to 30 days.',
	},
	'products.search': {
		riskLevel: 'read',
		description:
			'The Adtraction product database holds data such as price, images and links for products sold by advertisers on the Adtraction platform. Searches the Adtraction product database. Meta data is available in the response header, where count is the total number of products found for the specified search query, maxprice is the highest price found, and minprice is the lowest price found.',
	},
	'offers.list': {
		riskLevel: 'read',
		description:
			'Lists coupon codes, vouchers and offers available for partner programs on the Adtraction platform.',
	},
	'partnerClicks.list': {
		riskLevel: 'read',
		description:
			'Lists clicks tracked in your account during a specified time period.',
	},
	'partnerTransactions.list': {
		riskLevel: 'read',
		description:
			'Events that generate commissions are tracked in your Adtraction account. Lists transactions tracked in your account during a specified time period.',
	},
	'partnerAdjustments.list': {
		riskLevel: 'read',
		description:
			'Adjustments are amounts added to or removed from your commission outside of tracked transactions: bonuses, corrections, fixed price deals and Adtraction fees. Adjustments are not included in the transactions or statistics endpoints. This endpoint is also available at POST /v2/affiliate/transactions/adjustments .',
	},
	'partnerTransactions.listByPayment': {
		riskLevel: 'read',
		description:
			'Lists transactions included in a specified payment generated in your Adtraction account.',
	},
	'partnerTransactions.listWithGclid': {
		riskLevel: 'read',
		description:
			'Lists transactions with a gclid (Google Click ID) value tracked in your account during a specified time period.',
	},
	'partnerTransactions.downloadGclid': {
		riskLevel: 'read',
		description:
			'Returns a CSV file containing all transactions with a gclid (Google Click ID) value tracked in your account during the last 14 days. Can be used to import transactions into Google Ads if you prefer not to use our automated Google Ads integration.',
	},
	'partnerTransactions.listRecent': {
		riskLevel: 'read',
		description:
			'Lists the latest transactions tracked in your account where transactionStatus = 1 (approved) or transactionStatus = 2 (pending).',
	},
	'claims.submit': {
		riskLevel: 'destructive',
		description:
			'Creates a claim for an untracked transaction. The commissionId can be obtained by using /partner/programs/commissions .',
	},
	'partnerStatistics.get': {
		riskLevel: 'read',
		description:
			'The Adtraction system tracks ad impressions, clicks, transactions and the corresponding commission for each channel and partner program. Returns the aggregation of statistics across a defined time period.',
	},
	'partnerStatistics.listByAd': {
		riskLevel: 'read',
		description:
			'Returns the aggregation of statistics, grouped by ad, across a defined time period.',
	},
	'partnerStatistics.listByChannel': {
		riskLevel: 'read',
		description:
			'Returns the aggregation of statistics, grouped by channel, across a defined time period.',
	},
	'partnerStatistics.listByDay': {
		riskLevel: 'read',
		description:
			'Returns the aggregation of statistics, grouped by day, across a defined time period.',
	},
	'partnerStatistics.getByEpi': {
		riskLevel: 'read',
		description:
			'Returns the aggregation of statistics, grouped by EPI values, across a defined time period.',
	},
	'partnerStatistics.listByProgram': {
		riskLevel: 'read',
		description:
			'Returns the aggregation of statistics, grouped by program, across a defined time period.',
	},
	'commissions.getByType': {
		riskLevel: 'read',
		description:
			'Returns the aggregation of commission earned across a defined time period, grouped by type.',
	},
	'commissions.getByPaymentStatus': {
		riskLevel: 'read',
		description:
			'Returns the aggregation of commission earned across a defined time period, grouped by payment status.',
	},
	'commissions.getByTransactionStatus': {
		riskLevel: 'read',
		description:
			'Returns the aggregation of commission earned across a defined time period, grouped by transaction status.',
	},
	'balances.get': {
		riskLevel: 'read',
		description:
			'Commission earned from advertisers on the Adtraction platform will accumulate in the account balance in your Adtraction account. Retrieves your account balance for a specified currency (ISO 4217).',
	},
	'payments.list': {
		riskLevel: 'read',
		description:
			'Commission earned from advertisers on the Adtraction platform will be paid on a monthly basis. Lists payments generated in you Adtraction account.',
	},
	'payments.downloadSpecification': {
		riskLevel: 'read',
		description:
			'Each payment generated in your Adtraction account will have a specification in PDF format. Downloads a specified payment specification in PDF format.',
	},
	'trackingErrors.list': {
		riskLevel: 'read',
		description:
			'Lists tracking errors that have occurred in your account during the last seven days. Tracking errors older than seven days are automatically deleted and no data is available.',
	},
	'trackingLinks.create': {
		riskLevel: 'write',
		description:
			'Retrieves an Adtraction tracking link for a specified program and channel.',
	},
	'advertiserAccount.get': {
		riskLevel: 'read',
		description: 'Returns details about your Adtraction advertiser account.',
	},
	'advertiserClicks.list': {
		riskLevel: 'read',
		description:
			'Lists clicks tracked in your account during a specified time period. NB: clicks older than 14 months are not available.',
	},
	'advertiserTransactions.list': {
		riskLevel: 'read',
		description:
			'Events that generate commission are tracked in your Adtraction account. Lists transactions tracked in your account during a specified time period.',
	},
	'advertiserTransactions.update': {
		riskLevel: 'destructive',
		description:
			'Events that generate commission are tracked in your Adtraction account. Approves or rejects a pending transaction or open claim, or changes its order value. The transaction is identified by its orderId .',
	},
	'advertiserAdjustments.list': {
		riskLevel: 'read',
		description:
			'Adjustments are amounts added to or removed from your costs outside of tracked transactions: commission added to or removed from a partner, and Adtraction platform costs such as the Monthly fee and the Minimum monthly spend fee. Adjustments are not included in the transactions or statistics endpoints. Lists the booked adjustments on your account during a specified accounting period, both partner adjustments and platform adjustments.',
	},
	'advertiserSegments.list': {
		riskLevel: 'read',
		description:
			'Returns the commission segments in your partner program, as well as the partner channels assigned to each segment.',
	},
	'advertiserCoupons.create': {
		riskLevel: 'destructive',
		description:
			'Assigns a unique coupon code to a specified channel, which allows the code to be used for coupon code tracking.',
	},
	'advertiserStatistics.get': {
		riskLevel: 'read',
		description:
			'The Adtraction system tracks ad impressions, clicks, transactions and the corresponding commission for each channel in your partner program. Returns the aggregation of statistics across a defined time period.',
	},
	'advertiserStatistics.listByAd': {
		riskLevel: 'read',
		description:
			'Returns the aggregation of statistics, grouped by ad, across a defined time period.',
	},
	'advertiserStatistics.listByChannel': {
		riskLevel: 'read',
		description:
			'Returns the aggregation of statistics, grouped by channel, across a defined time period.',
	},
	'advertiserStatistics.listByDay': {
		riskLevel: 'read',
		description:
			'Returns the aggregation of statistics, grouped by day, across a defined time period.',
	},
	'advertiserStatistics.listBySegment': {
		riskLevel: 'read',
		description:
			'Returns the aggregation of statistics, grouped by commission segment, across a defined time period.',
	},
	'publicProducts.search': {
		riskLevel: 'read',
		description:
			'The Adtraction product database holds data such as price, images and links for products sold by advertisers on the Adtraction platform. Searches the Adtraction product database. Meta data is available in the response header, where count is the total number of products found for the specified search query, maxprice is the highest price found, and minprice is the lowest price found.',
	},
	'exclusiveCoupons.get': {
		riskLevel: 'destructive',
		description:
			'If an advertiser has provided you with exclusive coupon codes specific to your channel, you have the ability to retrieve these codes individually. Retrieves an exclusive coupon code for a specified program and channel. You will need to input a unique ID for each code.',
	},
	'publicTrackingLinks.create': {
		riskLevel: 'write',
		description:
			'Retrieves an Adtraction tracking link for a specified program and channel.',
	},
} as const;
