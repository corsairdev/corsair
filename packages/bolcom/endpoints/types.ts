import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

// bol adds fields and leaves some nested objects open. Preserve extra response fields.
const identifier = z.union([z.string().min(1), z.number()]);
const numeric = z.union([z.number(), z.string()]);
const language = z.enum(['nl', 'nl-BE', 'nl-NL', 'fr', 'fr-BE']);
const segment = identifier.refine(
	(v) =>
		!['.', '..'].includes(String(v)) && !/[\\/\x00-\x1f\x7f]/.test(String(v)),
);
export const bolcomEndpointInputSchemas = {
	'commissions.getBulk': z.strictObject({
		body: z.strictObject({
			commissionQueries: z
				.array(
					z.strictObject({
						ean: identifier,
						condition: z
							.enum(['NEW', 'AS_NEW', 'GOOD', 'REASONABLE', 'MODERATE'])
							.nullable()
							.optional(),
						unitPrice: z.union([
							z.number(),
							z.string().regex(/^\d+(?:\.\d+)?$/),
						]),
					}),
				)
				.min(1),
		}),
	}),
	'commissions.get': z.strictObject({
		ean: segment,
		condition: z
			.enum(['NEW', 'AS_NEW', 'GOOD', 'REASONABLE', 'MODERATE'])
			.optional(),
		unitPrice: z.union([z.number(), z.string().regex(/^\d+(?:\.\d+)?$/)]),
	}),
	'commissions.getRates': z.strictObject({
		body: z.strictObject({
			products: z.array(z.strictObject({ ean: identifier })).min(1),
		}),
	}),
	'insights.getOffer': z.strictObject({
		offerId: identifier,
		period: z.enum(['DAY', 'WEEK', 'MONTH']),
		numberOfPeriods: z.number().int(),
		name: z.enum(['PRODUCT_VISITS', 'BUY_BOX_PERCENTAGE']),
	}),
	'insights.getPerformance': z.strictObject({
		name: z.enum([
			'CANCELLATIONS',
			'FULFILMENT',
			'PHONE_AVAILABILITY',
			'RESPONSE_TIME',
			'CASE_ITEM_RATIO',
			'TRACK_AND_TRACE',
			'RETURNS',
			'REVIEWS',
		]),
		year: z.string(),
		week: z.string(),
	}),
	'insights.getProductRanks': z.strictObject({
		ean: identifier,
		date: z.string(),
		type: z.enum(['SEARCH', 'BROWSE']).optional(),
		page: z.number().int().optional(),
		language: language.optional(),
	}),
	'insights.getSalesForecast': z.strictObject({
		offerId: identifier,
		weeksAhead: z.number().int(),
	}),
	'insights.getSearchTerms': z.strictObject({
		searchTerm: z.string(),
		period: z.enum(['DAY', 'WEEK', 'MONTH']),
		numberOfPeriods: z.number().int(),
		relatedSearchTerms: z.boolean().optional(),
	}),
	'inventory.list': z.strictObject({
		page: z.number().int().optional(),
		quantity: z.array(z.string()).optional(),
		stock: z.string().optional(),
		state: z.string().optional(),
		query: z.string().optional(),
	}),
	'invoices.list': z.strictObject({
		periodStartDate: z.string().optional(),
		periodEndDate: z.string().optional(),
	}),
	'invoices.get': z.strictObject({ invoiceId: segment }),
	'invoices.getPdf': z.strictObject({ invoiceId: segment }),
	'invoices.getSpecification': z.strictObject({
		invoiceId: segment,
		page: z.number().int().optional(),
	}),
	'invoices.getSpreadsheet': z.strictObject({
		invoiceId: segment,
		page: z.number().int().optional(),
	}),
	'orders.list': z.strictObject({
		page: z.number().int().optional(),
		fulfilmentMethod: z.enum(['FBR', 'FBB', 'ALL']).optional(),
		status: z.enum(['OPEN', 'SHIPPED', 'ALL']).optional(),
		changeIntervalMinute: z.number().int().optional(),
		latestChangeDate: z.string().optional(),
		vvbOnly: z.boolean().optional(),
	}),
	'orders.cancelItems': z.strictObject({
		body: z.strictObject({
			orderItems: z
				.array(
					z.strictObject({
						orderItemId: identifier,
						reasonCode: z.string().min(1),
					}),
				)
				.min(1),
		}),
	}),
	'orders.get': z.strictObject({ orderId: segment }),
	'products.listCategories': z.strictObject({ language: language.optional() }),
	'products.search': z.strictObject({
		language: language.optional(),
		body: z.strictObject({
			countryCode: z.enum(['NL', 'BE']).nullable().optional(),
			searchTerm: z.string().min(1).nullable().optional(),
			categoryId: identifier.nullable().optional(),
			filterRanges: z
				.array(
					z.strictObject({
						rangeId: identifier,
						min: z.number(),
						max: z.number(),
					}),
				)
				.nullable()
				.optional(),
			filterValues: z
				.array(z.strictObject({ filterValueId: identifier }))
				.nullable()
				.optional(),
			sort: z
				.enum([
					'RELEVANCE',
					'POPULARITY',
					'PRICE_ASC',
					'PRICE_DESC',
					'RELEASE_DATE',
					'RATING',
					'WISHLIST',
				])
				.nullable()
				.optional(),
			page: z.number().int().optional(),
		}),
	}),
	'products.listFilters': z.strictObject({
		countryCode: z.string().optional(),
		searchTerm: z.string().optional(),
		categoryId: identifier.optional(),
		language: language.optional(),
	}),
	'products.getAssets': z.strictObject({
		ean: segment,
		usage: z.string().optional(),
	}),
	'products.listOffers': z.strictObject({
		ean: segment,
		page: z.number().int().optional(),
		countryCode: z.enum(['NL', 'BE']).optional(),
		bestOfferOnly: z.boolean().optional(),
		condition: z
			.enum([
				'ALL',
				'BAD',
				'MODERATE',
				'REASONABLE',
				'GOOD',
				'AS_NEW',
				'NEW',
				'REFURBISHED_A',
				'REFURBISHED_B',
				'REFURBISHED_C',
			])
			.optional(),
		includeRefurbishedConditions: z.boolean().optional(),
	}),
	'products.getPlacement': z.strictObject({
		ean: segment,
		countryCode: z.enum(['NL', 'BE']).optional(),
		language: language.optional(),
	}),
	'products.getPriceBoundaries': z.strictObject({ ean: segment }),
	'products.getIdentifiers': z.strictObject({ ean: segment }),
	'products.getRatings': z.strictObject({ ean: segment }),
	'replenishments.list': z.strictObject({
		reference: z.string().optional(),
		ean: identifier.optional(),
		startDate: z.string().optional(),
		endDate: z.string().optional(),
		state: z.array(z.string()).optional(),
		page: z.number().int().optional(),
	}),
	'replenishments.create': z.strictObject({
		body: z.strictObject({
			reference: z.string(),
			deliveryInfo: z
				.strictObject({
					expectedDeliveryDate: z.string(),
					transporterCode: z.string(),
				})
				.nullable()
				.optional(),
			labelingByBol: z.boolean(),
			numberOfLoadCarriers: z.number().int(),
			pickupAppointment: z
				.strictObject({
					address: z.strictObject({
						streetName: z.string().min(1),
						houseNumber: z.string(),
						zipCode: z.string().min(1),
						houseNumberExtension: z.string().nullable().optional(),
						city: z.string().min(1),
						countryCode: z.string().min(1),
						attentionOf: z.string().min(1),
					}),
					pickupTimeSlot: z.strictObject({
						fromDateTime: z.string(),
						untilDateTime: z.string(),
					}),
					commentToTransporter: z.string().nullable().optional(),
				})
				.nullable()
				.optional(),
			lines: z
				.array(z.strictObject({ ean: identifier, quantity: z.number().int() }))
				.min(1),
		}),
	}),
	'replenishments.listDeliveryDates': z.strictObject({}),
	'replenishments.listPickupSlots': z.strictObject({
		body: z.strictObject({
			address: z.strictObject({
				streetName: z.string().min(1),
				houseNumber: z.string().min(1),
				houseNumberExtension: z.string().nullable().optional(),
				zipCode: z.string().min(1),
				city: z.string().min(1),
				countryCode: z.string().min(1),
			}),
			numberOfLoadCarriers: z.number().int(),
		}),
	}),
	'replenishments.requestDestinations': z.strictObject({
		body: z.strictObject({
			eans: z.array(z.strictObject({ ean: identifier })).min(1),
		}),
	}),
	'replenishments.getDestinations': z.strictObject({
		productDestinationsId: segment,
	}),
	'replenishments.getProductLabels': z.strictObject({
		body: z.strictObject({
			labelFormat: z.string(),
			products: z
				.array(z.strictObject({ ean: identifier, quantity: z.number().int() }))
				.min(1),
		}),
	}),
	'replenishments.get': z.strictObject({ replenishmentId: segment }),
	'replenishments.update': z.strictObject({
		replenishmentId: segment,
		body: z.strictObject({
			state: z.enum(['CANCELLED']).nullable().optional(),
			deliveryInfo: z
				.strictObject({ expectedDeliveryDate: z.string() })
				.nullable()
				.optional(),
			numberOfLoadCarriers: z.number().int().nullable().optional(),
			loadCarriers: z
				.array(z.strictObject({ sscc: z.string().min(1) }))
				.min(1)
				.nullable()
				.optional(),
		}),
	}),
	'replenishments.getCarrierLabels': z.strictObject({
		replenishmentId: segment,
		labelType: z.string().optional(),
	}),
	'replenishments.getPickList': z.strictObject({ replenishmentId: segment }),
	'returns.list': z.strictObject({
		page: z.number().int().optional(),
		handled: z.boolean().optional(),
		fulfilmentMethod: z.enum(['FBR', 'FBB']).optional(),
	}),
	'returns.create': z.strictObject({
		body: z.strictObject({
			orderItemId: identifier,
			quantityReturned: z.number().int(),
			handlingResult: z.enum([
				'RETURN_RECEIVED',
				'EXCHANGE_PRODUCT',
				'RETURN_DOES_NOT_MEET_CONDITIONS',
				'REPAIR_PRODUCT',
				'CUSTOMER_KEEPS_PRODUCT_PAID',
			]),
		}),
	}),
	'returns.get': z.strictObject({ returnId: segment }),
	'returns.handle': z.strictObject({
		rmaId: segment,
		body: z.strictObject({
			handlingResult: z
				.enum([
					'RETURN_RECEIVED',
					'EXCHANGE_PRODUCT',
					'RETURN_DOES_NOT_MEET_CONDITIONS',
					'REPAIR_PRODUCT',
					'CUSTOMER_KEEPS_PRODUCT_PAID',
					'STILL_APPROVED',
				])
				.nullable(),
			quantityReturned: z.number().int().nullable(),
		}),
	}),
	'shipments.list': z.strictObject({
		page: z.number().int().optional(),
		fulfilmentMethod: z.string().optional(),
		orderId: identifier.optional(),
	}),
	'shipments.create': z.strictObject({
		body: z.strictObject({
			orderItems: z
				.array(
					z.strictObject({
						orderItemId: identifier,
						quantity: z.number().int().nullable().optional(),
					}),
				)
				.min(1),
			shipmentReference: z.string().nullable().optional(),
			shippingLabelId: identifier.nullable().optional(),
			transport: z
				.strictObject({
					transporterCode: z.string(),
					trackAndTrace: z.string().nullable().optional(),
				})
				.nullable()
				.optional(),
		}),
	}),
	'invoices.listRequests': z.strictObject({
		shipmentId: identifier.optional(),
		page: z.number().int().optional(),
		state: z.string().optional(),
	}),
	'invoices.upload': z.strictObject({
		shipmentId: segment,
		body: z.strictObject({ invoice: FileInputSchema }),
	}),
	'shipments.get': z.strictObject({ shipmentId: segment }),
	'shippingLabels.create': z.strictObject({
		body: z.strictObject({
			orderItems: z
				.array(
					z.strictObject({
						orderItemId: identifier,
						quantity: z.number().int().nullable().optional(),
					}),
				)
				.min(1),
			shippingLabelOfferId: identifier,
		}),
	}),
	'shippingLabels.getDeliveryOptions': z.strictObject({
		body: z.strictObject({
			orderItems: z
				.array(
					z.strictObject({
						orderItemId: identifier,
						quantity: z.number().int().nullable().optional(),
					}),
				)
				.min(1),
		}),
	}),
	'shippingLabels.get': z.strictObject({ shippingLabelId: segment }),
	'shipments.addTracking': z.strictObject({
		transportId: segment,
		body: z.strictObject({
			transporterCode: z.string().nullable().optional(),
			trackAndTrace: z.string().min(1).nullable(),
		}),
	}),
	'deliveryPromise.listProfiles': z.strictObject({}),
	'operators.create': z.strictObject({
		body: z.strictObject({
			externalReference: z.string().nullable().optional(),
			name: z.string(),
			address: z.strictObject({
				street: z.string(),
				houseNumber: z.string(),
				additionalAddressInfo: z.string().nullable().optional(),
				postalCode: z.string(),
				city: z.string(),
				country: z.enum([
					'AT',
					'BE',
					'BG',
					'HR',
					'CY',
					'CZ',
					'DK',
					'EE',
					'FI',
					'FR',
					'DE',
					'GR',
					'HU',
					'IE',
					'IT',
					'LV',
					'LT',
					'LU',
					'MT',
					'NL',
					'PL',
					'PT',
					'RO',
					'SK',
					'SI',
					'ES',
					'SE',
					'XI',
				]),
			}),
			contactInformation: z.strictObject({
				emailAddress: z.string(),
				phoneNumber: z.string().min(1),
			}),
		}),
	}),
	'operators.replace': z.strictObject({
		id: segment,
		body: z.strictObject({
			externalReference: z.string().nullable().optional(),
			name: z.string(),
			address: z.strictObject({
				street: z.string(),
				houseNumber: z.string(),
				additionalAddressInfo: z.string().nullable().optional(),
				postalCode: z.string(),
				city: z.string(),
				country: z.enum([
					'AT',
					'BE',
					'BG',
					'HR',
					'CY',
					'CZ',
					'DK',
					'EE',
					'FI',
					'FR',
					'DE',
					'GR',
					'HU',
					'IE',
					'IT',
					'LV',
					'LT',
					'LU',
					'MT',
					'NL',
					'PL',
					'PT',
					'RO',
					'SK',
					'SI',
					'ES',
					'SE',
					'XI',
				]),
			}),
			contactInformation: z.strictObject({
				emailAddress: z.string(),
				phoneNumber: z.string().min(1),
			}),
		}),
	}),
	'operators.get': z.strictObject({ id: segment }),
	'operators.delete': z.strictObject({ id: segment }),
	'operators.list': z.strictObject({
		name: z.string().optional(),
		page: z.number().int().optional(),
		pageSize: z.number().int().optional(),
	}),
	'offers.list': z.strictObject({
		offerIds: z.array(identifier).optional(),
		eans: z.array(identifier).optional(),
		reference: z.string().optional(),
		forSale: z.boolean().optional(),
		lastModifiedDateTime: z.string().optional(),
		pageSize: z.number().int().optional(),
		cursor: z.string().optional(),
	}),
	'offers.create': z.strictObject({
		body: z.strictObject({
			ean: identifier,
			unknownProductTitle: z.string().optional(),
			economicOperatorId: identifier.optional(),
			reference: z.string().optional(),
			onHoldByRetailer: z.boolean().optional(),
			condition: z.union([
				z.strictObject({
					category: z.enum(['NEW', 'SECONDHAND', 'REFURBISHED']),
				}),
				z.strictObject({
					category: z.enum(['NEW', 'SECONDHAND', 'REFURBISHED']),
					state: z.enum(['AS_NEW', 'GOOD', 'REASONABLE', 'MODERATE']),
					comment: z.string().optional(),
				}),
				z.strictObject({
					category: z.enum(['NEW', 'SECONDHAND', 'REFURBISHED']),
					grade: z.enum(['A', 'B', 'C']),
					margin: z.boolean(),
				}),
			]),
			pricing: z.strictObject({
				bundlePrices: z.array(
					z.strictObject({ quantity: z.number().int(), unitPrice: z.number() }),
				),
			}),
			countryAvailabilities: z
				.array(z.strictObject({ countryCode: z.enum(['NL', 'BE']) }))
				.optional(),
			fulfilment: z.strictObject({
				method: z.enum(['FBR', 'FBB']),
				schedule: z
					.enum([
						'BOL_DELIVERY_PROMISE',
						'MY_DELIVERY_PROMISE',
						'SHIPPING_VIA_BOL',
					])
					.optional(),
				profileId: identifier.optional(),
				deliveryPromise: z
					.strictObject({
						minimumDaysToCustomer: z.number().int(),
						maximumDaysToCustomer: z.number().int(),
						ultimateOrderTime: z.string().optional(),
					})
					.optional(),
			}),
			stock: z
				.strictObject({
					amount: z.number().int(),
					managedByRetailer: z.boolean(),
				})
				.optional(),
		}),
	}),
	'offers.get': z.strictObject({ offerId: segment }),
	'offers.delete': z.strictObject({ offerId: segment }),
	'offers.update': z.strictObject({
		offerId: segment,
		body: z.strictObject({
			unknownProductTitle: z.string().optional(),
			economicOperatorId: identifier.optional(),
			onHoldByRetailer: z.boolean().optional(),
			reference: z.string().optional(),
			countryAvailabilities: z
				.array(z.strictObject({ countryCode: z.enum(['NL', 'BE']) }))
				.optional(),
			pricing: z
				.strictObject({
					bundlePrices: z.array(
						z.strictObject({
							quantity: z.number().int(),
							unitPrice: z.number(),
						}),
					),
				})
				.optional(),
			fulfilment: z
				.strictObject({
					method: z.enum(['FBR', 'FBB']),
					schedule: z
						.enum([
							'BOL_DELIVERY_PROMISE',
							'MY_DELIVERY_PROMISE',
							'SHIPPING_VIA_BOL',
						])
						.optional(),
					profileId: identifier.optional(),
					deliveryPromise: z
						.strictObject({
							minimumDaysToCustomer: z.number().int(),
							maximumDaysToCustomer: z.number().int(),
							ultimateOrderTime: z.string().optional(),
						})
						.optional(),
				})
				.optional(),
			stock: z
				.strictObject({
					amount: z.number().int().optional(),
					managedByRetailer: z.boolean().optional(),
				})
				.optional(),
		}),
	}),
	'offers.editText': z.strictObject({
		offerId: segment,
		body: z.strictObject({
			unknownProductTitle: z.string().optional(),
			reference: z.string().optional(),
		}),
	}),
	'offers.getSaleRestrictions': z.strictObject({ offerId: segment }),
	'processes.list': z.strictObject({
		entityId: identifier,
		eventType: z.enum([
			'CREATE_SHIPMENT',
			'CANCEL_ORDER',
			'CHANGE_TRANSPORT',
			'HANDLE_RETURN_ITEM',
			'CREATE_RETURN_ITEM',
			'CREATE_INBOUND',
			'DELETE_OFFER',
			'CREATE_OFFER',
			'UPDATE_OFFER',
			'UPDATE_OFFER_STOCK',
			'UPDATE_OFFER_PRICE',
			'CREATE_OFFER_EXPORT',
			'UNPUBLISHED_OFFER_REPORT',
			'CREATE_PRODUCT_CONTENT',
			'CREATE_SUBSCRIPTION',
			'UPDATE_SUBSCRIPTION',
			'DELETE_SUBSCRIPTION',
			'SEND_SUBSCRIPTION_TST_MSG',
			'CREATE_SHIPPING_LABEL',
			'CREATE_REPLENISHMENT',
			'UPDATE_REPLENISHMENT',
			'REQUEST_PRODUCT_DESTINATIONS',
			'CREATE_SOV_SEARCH_TERM_REPORT',
			'CREATE_SOV_CATEGORY_REPORT',
			'UPLOAD_INVOICE',
			'CREATE_CAMPAIGN_PERFORMANCE_REPORT',
		]),
		page: z.number().int().optional(),
	}),
	'processes.getBulk': z.strictObject({
		body: z.strictObject({
			processStatusQueries: z
				.array(z.strictObject({ processStatusId: identifier }))
				.min(1),
		}),
	}),
	'processes.get': z.strictObject({ processStatusId: segment }),
	'content.getProduct': z.strictObject({
		ean: segment,
		language: language.optional(),
	}),
	'content.getRecommendations': z.strictObject({
		body: z.strictObject({
			productContents: z
				.array(
					z.strictObject({
						attributes: z.array(
							z.strictObject({
								id: identifier,
								values: z.array(z.strictObject({ value: z.json() })).min(1),
							}),
						),
					}),
				)
				.min(1),
		}),
	}),
	'content.submit': z.strictObject({
		body: z.strictObject({
			language: z.enum(['nl', 'nl-BE', 'fr', 'fr-BE']),
			attributes: z
				.array(
					z.strictObject({
						id: identifier,
						values: z
							.array(
								z.strictObject({
									value: z.string().min(1),
									unitId: identifier.optional(),
								}),
							)
							.min(1),
					}),
				)
				.min(1),
			assets: z
				.array(
					z.strictObject({
						url: z.string(),
						labels: z.array(z.string()).min(1),
					}),
				)
				.optional(),
		}),
	}),
	'content.getReport': z.strictObject({ uploadId: segment }),
	'promotions.list': z.strictObject({
		promotionType: z.enum(['AWARENESS', 'PRICE_OFF']),
		page: z.number().int().optional(),
	}),
	'promotions.get': z.strictObject({ promotionId: segment }),
	'promotions.listProducts': z.strictObject({
		promotionId: segment,
		page: z.number().int().optional(),
	}),
	'retailers.get': z.strictObject({ retailerId: segment }),
	'retailers.getRatings': z.strictObject({ retailerId: segment }),
	'retailers.getPerformance': z.strictObject({}),
	'retailers.getScores': z.strictObject({
		kpi: z.enum([
			'CANCELLATIONS',
			'CASE_ITEM_RATIO',
			'FULFILMENT',
			'HANDOVER',
			'ON_TIME',
			'RESPONSE_TIME',
			'RETURNS',
			'REVIEWS',
			'TRACK_AND_TRACE',
		]),
		week: z.string(),
	}),
	'subscriptions.list': z.strictObject({}),
	'subscriptions.create': z.strictObject({
		body: z.strictObject({
			resources: z.array(
				z.enum([
					'TEST',
					'PROCESS_STATUS',
					'SHIPMENT',
					'PRICE_STAR_BOUNDARY',
					'COMPETING_OFFER',
					'OFFER_FOR_SALE',
					'OFFER_NOT_FOR_SALE',
					'ORDER',
				]),
			),
			eventDestination: z.string(),
			subscriptionType: z.enum(['WEBHOOK', 'GCP_PUBSUB', 'AWS_SQS']),
			enabled: z.boolean().optional(),
			identity: z.string().optional(),
		}),
	}),
	'subscriptions.get': z.strictObject({ subscriptionId: segment }),
	'subscriptions.update': z.strictObject({
		subscriptionId: segment,
		body: z.strictObject({
			resources: z
				.array(
					z.enum([
						'TEST',
						'PROCESS_STATUS',
						'SHIPMENT',
						'PRICE_STAR_BOUNDARY',
						'COMPETING_OFFER',
						'OFFER_FOR_SALE',
						'OFFER_NOT_FOR_SALE',
						'ORDER',
					]),
				)
				.optional(),
			eventDestination: z.string().optional(),
			subscriptionType: z.enum(['WEBHOOK', 'GCP_PUBSUB', 'AWS_SQS']).optional(),
			enabled: z.boolean().optional(),
			identity: z.string().optional(),
		}),
	}),
	'subscriptions.delete': z.strictObject({ subscriptionId: segment }),
	'subscriptions.cleanup': z.strictObject({
		body: z.strictObject({ removalTokens: z.array(z.string()).min(1) }),
	}),
	'subscriptions.getKeys': z.strictObject({}),
	'subscriptions.sendTest': z.strictObject({ subscriptionId: segment }),
	'products.exportWhiteSpots': z.strictObject({}),
};
// bol omits empty lists, including nested collections and the first subscription list.
export const bolcomEndpointOutputSchemas = {
	'commissions.getBulk': z.looseObject({
		commissions: z
			.array(
				z.looseObject({
					ean: identifier.nullish(),
					condition: z.string().nullish(),
					unitPrice: numeric.nullish(),
					fixedAmount: numeric.nullish(),
					percentage: numeric.nullish(),
					totalCost: numeric.nullish(),
					totalCostWithoutReduction: numeric.nullish(),
					reductions: z
						.array(
							z.looseObject({
								maximumPrice: numeric.nullish(),
								costReduction: numeric.nullish(),
								startDate: z.string().nullish(),
								endDate: z.string().nullish(),
							}),
						)
						.nullish()
						.default([]),
				}),
			)
			.default([]),
	}),
	'commissions.get': z.looseObject({
		ean: identifier.nullish(),
		condition: z.string().nullish(),
		unitPrice: numeric.nullish(),
		fixedAmount: numeric.nullish(),
		percentage: numeric.nullish(),
		totalCost: numeric.nullish(),
		totalCostWithoutReduction: numeric.nullish(),
		reductions: z
			.array(
				z.looseObject({
					maximumPrice: numeric.nullish(),
					costReduction: numeric.nullish(),
					startDate: z.string().nullish(),
					endDate: z.string().nullish(),
				}),
			)
			.nullish()
			.default([]),
	}),
	'commissions.getRates': z.looseObject({
		successfulQueries: z
			.array(
				z.looseObject({
					index: numeric.nullish(),
					status: numeric.nullish(),
					commissionRates: z
						.array(
							z.looseObject({
								ean: identifier.nullish(),
								dateRanges: z
									.array(
										z.looseObject({
											startDate: z.json().nullish(),
											endDate: z.json().nullish(),
											rates: z.json().nullish(),
										}),
									)
									.nullish()
									.default([]),
							}),
						)
						.nullish()
						.default([]),
				}),
			)
			.nullish()
			.default([]),
		failedQueries: z
			.array(
				z.looseObject({
					index: numeric.nullish(),
					status: numeric.nullish(),
					violations: z
						.array(
							z.looseObject({
								name: z.string().nullish(),
								reason: z.string().nullish(),
							}),
						)
						.nullish()
						.default([]),
				}),
			)
			.nullish()
			.default([]),
	}),
	'insights.getOffer': z.looseObject({
		offerInsights: z
			.array(
				z.looseObject({
					name: z.string().nullish(),
					type: z.string().nullish(),
					total: numeric.nullish(),
					countries: z
						.array(
							z.looseObject({
								countryCode: z.string().nullish(),
								value: numeric.nullish(),
							}),
						)
						.nullish()
						.default([]),
					periods: z
						.array(
							z.looseObject({
								period: z
									.looseObject({
										day: numeric.nullish(),
										week: numeric.nullish(),
										month: numeric.nullish(),
										year: numeric.nullish(),
									})
									.nullish(),
								total: numeric.nullish(),
								countries: z
									.array(
										z.looseObject({
											countryCode: z.json().nullish(),
											value: z.json().nullish(),
										}),
									)
									.nullish()
									.default([]),
							}),
						)
						.nullish()
						.default([]),
				}),
			)
			.default([]),
	}),
	'insights.getPerformance': z.looseObject({
		performanceIndicators: z
			.array(
				z.looseObject({
					name: z.string().nullish(),
					type: z.string().nullish(),
					details: z
						.looseObject({
							period: z
								.looseObject({
									week: z.string().nullish(),
									year: z.string().nullish(),
								})
								.nullish(),
							score: z
								.looseObject({
									conforms: z.boolean().nullish(),
									numerator: numeric.nullish(),
									denominator: numeric.nullish(),
									value: numeric.nullish(),
									distanceToNorm: numeric.nullish(),
								})
								.nullish(),
							norm: z
								.looseObject({
									condition: z.string().nullish(),
									value: numeric.nullish(),
								})
								.nullish(),
						})
						.nullish(),
				}),
			)
			.default([]),
	}),
	'insights.getProductRanks': z.looseObject({
		ranks: z
			.array(
				z.looseObject({
					categoryId: identifier.nullish(),
					searchTerm: z.string().nullish(),
					wasSponsored: z.boolean().nullish(),
					rank: numeric.nullish(),
					impressions: numeric.nullish(),
				}),
			)
			.default([]),
		hasNextPage: z.boolean().nullish(),
	}),
	'insights.getSalesForecast': z.looseObject({
		name: z.string().nullish(),
		type: z.string().nullish(),
		total: z
			.looseObject({ minimum: numeric.nullish(), maximum: numeric.nullish() })
			.nullish(),
		countries: z
			.array(
				z.looseObject({
					countryCode: z.string().nullish(),
					minimum: numeric.nullish(),
					maximum: numeric.nullish(),
				}),
			)
			.nullish()
			.default([]),
		periods: z
			.array(
				z.looseObject({
					weeksAhead: numeric.nullish(),
					total: z
						.looseObject({
							minimum: numeric.nullish(),
							maximum: numeric.nullish(),
						})
						.nullish(),
					countries: z
						.array(
							z.looseObject({
								countryCode: z.string().nullish(),
								minimum: numeric.nullish(),
								maximum: numeric.nullish(),
							}),
						)
						.nullish()
						.default([]),
				}),
			)
			.nullish()
			.default([]),
	}),
	'insights.getSearchTerms': z.looseObject({
		searchTerms: z
			.looseObject({
				searchTerm: z.string().nullish(),
				type: z.string().nullish(),
				total: numeric.nullish(),
				countries: z
					.array(
						z.looseObject({
							countryCode: z.string().nullish(),
							value: numeric.nullish(),
						}),
					)
					.nullish()
					.default([]),
				periods: z
					.array(
						z.looseObject({
							period: z
								.looseObject({
									day: z.string().nullish(),
									week: z.string().nullish(),
									month: z.string().nullish(),
									year: z.string().nullish(),
								})
								.nullish(),
							total: numeric.nullish(),
							countries: z
								.array(
									z.looseObject({
										countryCode: z.string().nullish(),
										value: numeric.nullish(),
									}),
								)
								.nullish()
								.default([]),
						}),
					)
					.nullish()
					.default([]),
				relatedSearchTerms: z
					.array(
						z.looseObject({
							total: numeric.nullish(),
							searchTerm: z.string().nullish(),
						}),
					)
					.nullish()
					.default([]),
			})
			.nullish(),
	}),
	'inventory.list': z.looseObject({
		inventory: z
			.array(
				z.looseObject({
					ean: identifier.nullish(),
					bsku: z.string().nullish(),
					gradedStock: numeric.nullish(),
					regularStock: numeric.nullish(),
					title: z.string().nullish(),
				}),
			)
			.default([]),
	}),
	'invoices.list': z.looseObject({
		period: z.string().nullish(),
		invoiceListItems: z
			.array(
				z.looseObject({
					invoiceId: identifier.nullish(),
					invoiceType: z.string().nullish(),
				}),
			)
			.default([]),
	}),
	'invoices.get': z.looseObject({
		ID: z.looseObject({ value: identifier.nullish() }).nullish(),
		IssueDate: z.looseObject({ value: identifier.nullish() }).nullish(),
		InvoiceTypeCode: z.looseObject({ value: identifier.nullish() }).nullish(),
		InvoiceLine: z.array(z.record(z.string(), z.json())).nullish().default([]),
	}),
	'invoices.getPdf': FileOutputSchema,
	'invoices.getSpecification': z.looseObject({
		invoiceSpecification: z.array(z.record(z.string(), z.json())).default([]),
	}),
	'invoices.getSpreadsheet': FileOutputSchema,
	'orders.list': z.looseObject({
		orders: z
			.array(
				z.looseObject({
					orderId: identifier.nullish(),
					orderPlacedDateTime: z.string().nullish(),
					orderItems: z
						.array(
							z.looseObject({
								orderItemId: identifier.nullish(),
								ean: identifier.nullish(),
								fulfilmentMethod: z.string().nullish(),
								fulfilmentStatus: z.string().nullish(),
								quantity: numeric.nullish(),
								quantityShipped: numeric.nullish(),
								quantityCancelled: numeric.nullish(),
								cancellationRequest: z.boolean().nullish(),
								latestChangedDateTime: z.string().nullish(),
							}),
						)
						.nullish()
						.default([]),
				}),
			)
			.default([]),
	}),
	'orders.cancelItems': z
		.looseObject({
			processStatusId: identifier.nullish(),
			entityId: identifier.nullish(),
			eventType: z.string().nullish(),
			description: z.string().nullish(),
			status: z.string().nullish(),
			errorMessage: z.string().nullish(),
			createTimestamp: z.string().nullish(),
			links: z
				.array(
					z.looseObject({
						href: z.string().nullish(),
						hreflang: z.string().nullish(),
						title: z.string().nullish(),
						type: z.string().nullish(),
						deprecation: z.string().nullish(),
						profile: z.string().nullish(),
						name: z.string().nullish(),
						templated: z.boolean().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(
			(value) =>
				value.processStatusId != null ||
				value.status != null ||
				value.entityId != null,
		),
	'orders.get': z.looseObject({
		orderId: identifier.nullish(),
		pickupPoint: z.boolean().nullish(),
		orderPlacedDateTime: z.string().nullish(),
		shipmentDetails: z
			.looseObject({
				pickupPointName: z.string().nullish(),
				salutation: z.string().nullish(),
				firstName: z.string().nullish(),
				surname: z.string().nullish(),
				streetName: z.string().nullish(),
				houseNumber: z.string().nullish(),
				houseNumberExtension: z.string().nullish(),
				extraAddressInformation: z.string().nullish(),
				zipCode: z.string().nullish(),
				city: z.string().nullish(),
				countryCode: z.string().nullish(),
				email: z.string().nullish(),
				company: z.string().nullish(),
				deliveryPhoneNumber: z.string().nullish(),
				language: z.string().nullish(),
			})
			.nullish(),
		billingDetails: z
			.looseObject({
				salutation: z.string().nullish(),
				firstName: z.string().nullish(),
				surname: z.string().nullish(),
				streetName: z.string().nullish(),
				houseNumber: z.string().nullish(),
				houseNumberExtension: z.string().nullish(),
				extraAddressInformation: z.string().nullish(),
				zipCode: z.string().nullish(),
				city: z.string().nullish(),
				countryCode: z.string().nullish(),
				email: z.string().nullish(),
				company: z.string().nullish(),
				vatNumber: z.string().nullish(),
				kvkNumber: z.string().nullish(),
				orderReference: z.string().nullish(),
			})
			.nullish(),
		orderItems: z
			.array(
				z.looseObject({
					orderItemId: identifier.nullish(),
					cancellationRequest: z.boolean().nullish(),
					fulfilment: z
						.looseObject({
							method: z.string().nullish(),
							distributionParty: z.string().nullish(),
							latestDeliveryDate: z.string().nullish(),
							exactDeliveryDate: z.string().nullish(),
							expiryDate: z.string().nullish(),
							timeFrameType: z.string().nullish(),
						})
						.nullish(),
					offer: z
						.looseObject({
							offerId: identifier.nullish(),
							reference: z.string().nullish(),
						})
						.nullish(),
					product: z
						.looseObject({
							ean: identifier.nullish(),
							title: z.string().nullish(),
						})
						.nullish(),
					quantity: numeric.nullish(),
					quantityShipped: numeric.nullish(),
					quantityCancelled: numeric.nullish(),
					unitPrice: numeric.nullish(),
					totalPrice: numeric.nullish(),
					discounts: z
						.array(
							z.looseObject({
								title: z.string().nullish(),
								amount: numeric.nullish(),
							}),
						)
						.nullish()
						.default([]),
					commission: numeric.nullish(),
					additionalServices: z
						.array(z.looseObject({ serviceType: z.string().nullish() }))
						.nullish()
						.default([]),
					latestChangedDateTime: z.string().nullish(),
				}),
			)
			.nullish()
			.default([]),
	}),
	'products.listCategories': z.looseObject({
		categories: z
			.array(
				z.looseObject({
					categoryId: identifier.nullish(),
					categoryName: z.string().nullish(),
					order: numeric.nullish(),
					subcategories: z.array(z.json()).nullish().default([]),
				}),
			)
			.default([]),
	}),
	'products.search': z.looseObject({
		products: z
			.array(
				z.looseObject({
					title: z.string().nullish(),
					eans: z
						.array(z.looseObject({ ean: identifier.nullish() }))
						.nullish()
						.default([]),
				}),
			)
			.default([]),
		sort: z.string().nullish(),
	}),
	'products.listFilters': z.looseObject({
		categoryData: z
			.looseObject({
				categoryName: z.string().nullish(),
				categoryValues: z
					.array(
						z.looseObject({
							categoryValueId: identifier.nullish(),
							categoryValueName: z.string().nullish(),
						}),
					)
					.nullish()
					.default([]),
			})
			.nullish(),
		filterRanges: z
			.array(
				z.looseObject({
					rangeId: identifier.nullish(),
					rangeName: z.string().nullish(),
					min: numeric.nullish(),
					max: numeric.nullish(),
					unit: z.string().nullish(),
				}),
			)
			.nullish()
			.default([]),
		filters: z
			.array(
				z.looseObject({
					filterName: z.string().nullish(),
					filterValues: z
						.array(
							z.looseObject({
								filterValueId: identifier.nullish(),
								filterValueName: z.string().nullish(),
							}),
						)
						.nullish()
						.default([]),
				}),
			)
			.nullish()
			.default([]),
	}),
	'products.getAssets': z.looseObject({
		assets: z
			.array(
				z.looseObject({
					usage: z.string().nullish(),
					order: numeric.nullish(),
					variants: z
						.array(
							z.looseObject({
								size: z.string().nullish(),
								width: numeric.nullish(),
								height: numeric.nullish(),
								mimeType: z.string().nullish(),
								url: z.string().nullish(),
							}),
						)
						.nullish()
						.default([]),
				}),
			)
			.default([]),
	}),
	'products.listOffers': z.looseObject({
		offers: z
			.array(
				z.looseObject({
					offerId: identifier.nullish(),
					retailerId: identifier.nullish(),
					countryCode: z.string().nullish(),
					bestOffer: z.boolean().nullish(),
					price: numeric.nullish(),
					fulfilmentMethod: z.string().nullish(),
					condition: z.string().nullish(),
					ultimateOrderTime: z.string().nullish(),
					minDeliveryDate: z.string().nullish(),
					maxDeliveryDate: z.string().nullish(),
				}),
			)
			.default([]),
	}),
	'products.getPlacement': z.looseObject({
		url: z.string().nullish(),
		categories: z
			.array(
				z.looseObject({
					categoryId: identifier.nullish(),
					categoryName: z.string().nullish(),
					subcategories: z
						.array(
							z.looseObject({
								id: identifier.nullish(),
								name: z.string().nullish(),
								subcategories: z.array(z.json()).nullish().default([]),
							}),
						)
						.nullish()
						.default([]),
				}),
			)
			.nullish()
			.default([]),
	}),
	'products.getPriceBoundaries': z.looseObject({
		lastModifiedDateTime: z.string().nullish(),
		priceStarBoundaryLevels: z
			.array(
				z.looseObject({
					level: numeric.nullish(),
					boundaryPrice: numeric.nullish(),
				}),
			)
			.nullish()
			.default([]),
	}),
	'products.getIdentifiers': z.looseObject({
		bolProductId: identifier.nullish(),
		eans: z
			.array(z.looseObject({ ean: identifier.nullish() }))
			.nullish()
			.default([]),
	}),
	'products.getRatings': z.looseObject({
		ratings: z
			.array(
				z.looseObject({ rating: numeric.nullish(), count: numeric.nullish() }),
			)
			.default([]),
	}),
	'replenishments.list': z.looseObject({
		replenishments: z
			.array(
				z.looseObject({
					replenishmentId: identifier.nullish(),
					reference: z.string().nullish(),
					creationDateTime: z.string().nullish(),
					lines: z
						.array(z.looseObject({ ean: identifier.nullish() }))
						.nullish()
						.default([]),
					invalidLines: z
						.array(z.looseObject({ type: z.string().nullish() }))
						.nullish()
						.default([]),
				}),
			)
			.default([]),
	}),
	'replenishments.create': z
		.looseObject({
			processStatusId: identifier.nullish(),
			entityId: identifier.nullish(),
			eventType: z.string().nullish(),
			description: z.string().nullish(),
			status: z.string().nullish(),
			errorMessage: z.string().nullish(),
			createTimestamp: z.string().nullish(),
			links: z
				.array(
					z.looseObject({
						href: z.string().nullish(),
						hreflang: z.string().nullish(),
						title: z.string().nullish(),
						type: z.string().nullish(),
						deprecation: z.string().nullish(),
						profile: z.string().nullish(),
						name: z.string().nullish(),
						templated: z.boolean().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(
			(value) =>
				value.processStatusId != null ||
				value.status != null ||
				value.entityId != null,
		),
	'replenishments.listDeliveryDates': z.looseObject({
		deliveryDates: z.array(z.string()).default([]),
	}),
	'replenishments.listPickupSlots': z.looseObject({
		timeSlots: z
			.array(
				z.looseObject({
					fromDateTime: z.string().nullish(),
					untilDateTime: z.string().nullish(),
				}),
			)
			.default([]),
	}),
	'replenishments.requestDestinations': z
		.looseObject({
			processStatusId: identifier.nullish(),
			entityId: identifier.nullish(),
			eventType: z.string().nullish(),
			description: z.string().nullish(),
			status: z.string().nullish(),
			errorMessage: z.string().nullish(),
			createTimestamp: z.string().nullish(),
			links: z
				.array(
					z.looseObject({
						href: z.string().nullish(),
						hreflang: z.string().nullish(),
						title: z.string().nullish(),
						type: z.string().nullish(),
						deprecation: z.string().nullish(),
						profile: z.string().nullish(),
						name: z.string().nullish(),
						templated: z.boolean().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(
			(value) =>
				value.processStatusId != null ||
				value.status != null ||
				value.entityId != null,
		),
	'replenishments.getDestinations': z.looseObject({
		productDestinations: z
			.array(
				z.looseObject({
					destinationWarehouse: z
						.looseObject({
							address: z
								.looseObject({
									streetName: z.string().nullish(),
									houseNumber: numeric.nullish(),
									zipCode: z.string().nullish(),
									city: z.string().nullish(),
									countryCode: z.string().nullish(),
									attentionOf: z.string().nullish(),
									houseNumberExtension: z.string().nullish(),
								})
								.nullish(),
						})
						.nullish(),
					eans: z
						.array(z.looseObject({ ean: identifier.nullish() }))
						.nullish()
						.default([]),
				}),
			)
			.default([]),
	}),
	'replenishments.getProductLabels': FileOutputSchema,
	'replenishments.get': z.looseObject({
		replenishmentId: identifier.nullish(),
		creationDateTime: z.string().nullish(),
		reference: z.string().nullish(),
		labelingByBol: z.boolean().nullish(),
		state: z.string().nullish(),
		deliveryInformation: z
			.looseObject({
				expectedDeliveryDate: z.string().nullish(),
				transporterCode: z.string().nullish(),
				destinationWarehouse: z
					.looseObject({
						streetName: z.string().nullish(),
						houseNumber: z.string().nullish(),
						houseNumberExtension: z.string().nullish(),
						zipCode: z.string().nullish(),
						city: z.string().nullish(),
						countryCode: z.string().nullish(),
						attentionOf: z.string().nullish(),
					})
					.nullish(),
			})
			.nullish(),
		pickupAppointment: z
			.looseObject({
				commentToTransporter: z.string().nullish(),
				address: z
					.looseObject({
						streetName: z.string().nullish(),
						houseNumber: z.string().nullish(),
						houseNumberExtension: z.string().nullish(),
						zipCode: z.string().nullish(),
						city: z.string().nullish(),
						countryCode: z.string().nullish(),
						attentionOf: z.string().nullish(),
					})
					.nullish(),
				pickupTimeSlot: z
					.looseObject({
						fromDateTime: z.string().nullish(),
						untilDateTime: z.string().nullish(),
					})
					.nullish(),
				pickupDateTime: z.string().nullish(),
				cancellationReason: z.string().nullish(),
			})
			.nullish(),
		numberOfLoadCarriers: numeric.nullish(),
		loadCarriers: z
			.array(
				z.looseObject({
					sscc: z.string().nullish(),
					transportLabelTrackAndTrace: z.string().nullish(),
					transportState: z.string().nullish(),
					transportStateUpdateDateTime: z.string().nullish(),
				}),
			)
			.nullish()
			.default([]),
		lines: z
			.array(
				z.looseObject({
					ean: identifier.nullish(),
					lineState: z.string().nullish(),
					quantityAnnounced: numeric.nullish(),
					quantityReceived: numeric.nullish(),
					quantityInProgress: numeric.nullish(),
					quantityWithGradedState: numeric.nullish(),
					quantityWithRegularState: numeric.nullish(),
				}),
			)
			.nullish()
			.default([]),
		invalidLines: z
			.array(
				z.looseObject({
					type: z.string().nullish(),
					quantityAnnounced: numeric.nullish(),
					quantityReceived: numeric.nullish(),
					quantityInProgress: numeric.nullish(),
					quantityWithGradedState: numeric.nullish(),
					quantityWithRegularState: numeric.nullish(),
				}),
			)
			.nullish()
			.default([]),
		stateTransitions: z
			.array(
				z.looseObject({
					state: z.string().nullish(),
					stateDateTime: z.string().nullish(),
				}),
			)
			.nullish()
			.default([]),
	}),
	'replenishments.update': z
		.looseObject({
			processStatusId: identifier.nullish(),
			entityId: identifier.nullish(),
			eventType: z.string().nullish(),
			description: z.string().nullish(),
			status: z.string().nullish(),
			errorMessage: z.string().nullish(),
			createTimestamp: z.string().nullish(),
			links: z
				.array(
					z.looseObject({
						href: z.string().nullish(),
						hreflang: z.string().nullish(),
						title: z.string().nullish(),
						type: z.string().nullish(),
						deprecation: z.string().nullish(),
						profile: z.string().nullish(),
						name: z.string().nullish(),
						templated: z.boolean().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(
			(value) =>
				value.processStatusId != null ||
				value.status != null ||
				value.entityId != null,
		),
	'replenishments.getCarrierLabels': FileOutputSchema,
	'replenishments.getPickList': FileOutputSchema,
	'returns.list': z.looseObject({
		returns: z
			.array(
				z.looseObject({
					returnId: identifier.nullish(),
					registrationDateTime: z.string().nullish(),
					fulfilmentMethod: z.string().nullish(),
					returnItems: z
						.array(
							z.looseObject({
								rmaId: identifier.nullish(),
								orderId: identifier.nullish(),
								ean: identifier.nullish(),
								expectedQuantity: numeric.nullish(),
								returnReason: z
									.looseObject({
										mainReason: z.string().nullish(),
										detailedReason: z.string().nullish(),
										customerComments: z.string().nullish(),
									})
									.nullish(),
								handled: z.boolean().nullish(),
								processingResults: z
									.array(
										z.looseObject({
											quantity: z.json().nullish(),
											processingResult: z.json().nullish(),
											handlingResult: z.json().nullish(),
											processingDateTime: z.json().nullish(),
										}),
									)
									.nullish()
									.default([]),
							}),
						)
						.nullish()
						.default([]),
				}),
			)
			.default([]),
	}),
	'returns.create': z
		.looseObject({
			processStatusId: identifier.nullish(),
			entityId: identifier.nullish(),
			eventType: z.string().nullish(),
			description: z.string().nullish(),
			status: z.string().nullish(),
			errorMessage: z.string().nullish(),
			createTimestamp: z.string().nullish(),
			links: z
				.array(
					z.looseObject({
						href: z.string().nullish(),
						hreflang: z.string().nullish(),
						title: z.string().nullish(),
						type: z.string().nullish(),
						deprecation: z.string().nullish(),
						profile: z.string().nullish(),
						name: z.string().nullish(),
						templated: z.boolean().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(
			(value) =>
				value.processStatusId != null ||
				value.status != null ||
				value.entityId != null,
		),
	'returns.get': z.looseObject({
		returnId: identifier.nullish(),
		registrationDateTime: z.string().nullish(),
		fulfilmentMethod: z.string().nullish(),
		returnItems: z
			.array(
				z.looseObject({
					rmaId: identifier.nullish(),
					orderId: identifier.nullish(),
					ean: identifier.nullish(),
					title: z.string().nullish(),
					expectedQuantity: numeric.nullish(),
					returnReason: z
						.looseObject({
							mainReason: z.string().nullish(),
							detailedReason: z.string().nullish(),
							customerComments: z.string().nullish(),
						})
						.nullish(),
					trackAndTrace: z.string().nullish(),
					transporterName: z.string().nullish(),
					handled: z.boolean().nullish(),
					processingResults: z
						.array(
							z.looseObject({
								quantity: numeric.nullish(),
								processingResult: z.string().nullish(),
								handlingResult: z.string().nullish(),
								processingDateTime: z.string().nullish(),
							}),
						)
						.nullish()
						.default([]),
					customerDetails: z
						.looseObject({
							salutation: z.string().nullish(),
							firstName: z.string().nullish(),
							surname: z.string().nullish(),
							streetName: z.string().nullish(),
							houseNumber: z.string().nullish(),
							houseNumberExtension: z.string().nullish(),
							extraAddressInformation: z.string().nullish(),
							zipCode: z.string().nullish(),
							city: z.string().nullish(),
							countryCode: z.string().nullish(),
							email: z.string().nullish(),
							deliveryPhoneNumber: z.string().nullish(),
							company: z.string().nullish(),
							vatNumber: z.string().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish()
			.default([]),
	}),
	'returns.handle': z
		.looseObject({
			processStatusId: identifier.nullish(),
			entityId: identifier.nullish(),
			eventType: z.string().nullish(),
			description: z.string().nullish(),
			status: z.string().nullish(),
			errorMessage: z.string().nullish(),
			createTimestamp: z.string().nullish(),
			links: z
				.array(
					z.looseObject({
						href: z.string().nullish(),
						hreflang: z.string().nullish(),
						title: z.string().nullish(),
						type: z.string().nullish(),
						deprecation: z.string().nullish(),
						profile: z.string().nullish(),
						name: z.string().nullish(),
						templated: z.boolean().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(
			(value) =>
				value.processStatusId != null ||
				value.status != null ||
				value.entityId != null,
		),
	'shipments.list': z.looseObject({
		shipments: z
			.array(
				z.looseObject({
					shipmentId: identifier.nullish(),
					shipmentDateTime: z.string().nullish(),
					shipmentReference: z.string().nullish(),
					order: z
						.looseObject({
							orderId: identifier.nullish(),
							orderPlacedDateTime: z.string().nullish(),
						})
						.nullish(),
					shipmentItems: z
						.array(
							z.looseObject({
								orderItemId: identifier.nullish(),
								ean: identifier.nullish(),
							}),
						)
						.nullish()
						.default([]),
					transport: z
						.looseObject({ transportId: identifier.nullish() })
						.nullish(),
				}),
			)
			.default([]),
	}),
	'shipments.create': z
		.looseObject({
			processStatusId: identifier.nullish(),
			entityId: identifier.nullish(),
			eventType: z.string().nullish(),
			description: z.string().nullish(),
			status: z.string().nullish(),
			errorMessage: z.string().nullish(),
			createTimestamp: z.string().nullish(),
			links: z
				.array(
					z.looseObject({
						href: z.string().nullish(),
						hreflang: z.string().nullish(),
						title: z.string().nullish(),
						type: z.string().nullish(),
						deprecation: z.string().nullish(),
						profile: z.string().nullish(),
						name: z.string().nullish(),
						templated: z.boolean().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(
			(value) =>
				value.processStatusId != null ||
				value.status != null ||
				value.entityId != null,
		),
	'invoices.listRequests': z.looseObject({
		invoiceRequests: z
			.array(
				z.looseObject({
					shipmentId: identifier.nullish(),
					orderId: identifier.nullish(),
					customerAccountNumber: z.string().nullish(),
					billingDetails: z
						.looseObject({
							salutation: z.string().nullish(),
							firstName: z.string().nullish(),
							surname: z.string().nullish(),
							streetName: z.string().nullish(),
							houseNumber: z.string().nullish(),
							houseNumberExtension: z.string().nullish(),
							zipCode: z.string().nullish(),
							city: z.string().nullish(),
							countryCode: z.string().nullish(),
							company: z.string().nullish(),
							vatNumber: z.string().nullish(),
							kvkNumber: z.string().nullish(),
						})
						.nullish(),
					products: z
						.array(
							z.looseObject({
								description: z.string().nullish(),
								quantity: numeric.nullish(),
								unitPrice: numeric.nullish(),
							}),
						)
						.nullish()
						.default([]),
					status: z.string().nullish(),
					statusTransitions: z
						.array(
							z.looseObject({
								status: z.string().nullish(),
								statusDateTime: z.string().nullish(),
							}),
						)
						.nullish()
						.default([]),
				}),
			)
			.default([]),
	}),
	'invoices.upload': z
		.looseObject({
			processStatusId: identifier.nullish(),
			entityId: identifier.nullish(),
			eventType: z.string().nullish(),
			description: z.string().nullish(),
			status: z.string().nullish(),
			errorMessage: z.string().nullish(),
			createTimestamp: z.string().nullish(),
			links: z
				.array(
					z.looseObject({
						href: z.string().nullish(),
						hreflang: z.string().nullish(),
						title: z.string().nullish(),
						type: z.string().nullish(),
						deprecation: z.string().nullish(),
						profile: z.string().nullish(),
						name: z.string().nullish(),
						templated: z.boolean().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(
			(value) =>
				value.processStatusId != null ||
				value.status != null ||
				value.entityId != null,
		),
	'shipments.get': z.looseObject({
		shipmentId: identifier.nullish(),
		shipmentDateTime: z.string().nullish(),
		shipmentReference: z.string().nullish(),
		pickupPoint: z.boolean().nullish(),
		order: z
			.looseObject({
				orderId: identifier.nullish(),
				orderPlacedDateTime: z.string().nullish(),
			})
			.nullish(),
		shipmentDetails: z
			.looseObject({
				pickupPointName: z.string().nullish(),
				salutation: z.string().nullish(),
				firstName: z.string().nullish(),
				surname: z.string().nullish(),
				streetName: z.string().nullish(),
				houseNumber: z.string().nullish(),
				houseNumberExtension: z.string().nullish(),
				extraAddressInformation: z.string().nullish(),
				zipCode: z.string().nullish(),
				city: z.string().nullish(),
				countryCode: z.string().nullish(),
				email: z.string().nullish(),
				company: z.string().nullish(),
				deliveryPhoneNumber: z.string().nullish(),
				language: z.string().nullish(),
			})
			.nullish(),
		billingDetails: z
			.looseObject({
				salutation: z.string().nullish(),
				firstName: z.string().nullish(),
				surname: z.string().nullish(),
				streetName: z.string().nullish(),
				houseNumber: z.string().nullish(),
				houseNumberExtension: z.string().nullish(),
				extraAddressInformation: z.string().nullish(),
				zipCode: z.string().nullish(),
				city: z.string().nullish(),
				countryCode: z.string().nullish(),
				email: z.string().nullish(),
				company: z.string().nullish(),
				vatNumber: z.string().nullish(),
				kvkNumber: z.string().nullish(),
				orderReference: z.string().nullish(),
			})
			.nullish(),
		shipmentItems: z
			.array(
				z.looseObject({
					orderItemId: identifier.nullish(),
					fulfilment: z
						.looseObject({
							method: z.string().nullish(),
							distributionParty: z.string().nullish(),
							latestDeliveryDate: z.string().nullish(),
						})
						.nullish(),
					offer: z
						.looseObject({
							offerId: identifier.nullish(),
							reference: z.string().nullish(),
						})
						.nullish(),
					product: z
						.looseObject({
							ean: identifier.nullish(),
							title: z.string().nullish(),
						})
						.nullish(),
					quantity: numeric.nullish(),
					quantityShipped: numeric.nullish(),
					unitPrice: numeric.nullish(),
					commission: numeric.nullish(),
				}),
			)
			.nullish()
			.default([]),
		transport: z
			.looseObject({
				transportId: identifier.nullish(),
				transporterCode: z.string().nullish(),
				trackAndTrace: z.string().nullish(),
				shippingLabelId: identifier.nullish(),
				transportEvents: z
					.array(
						z.looseObject({
							eventCode: z.string().nullish(),
							eventDateTime: z.string().nullish(),
						}),
					)
					.nullish()
					.default([]),
			})
			.nullish(),
	}),
	'shippingLabels.create': z
		.looseObject({
			processStatusId: identifier.nullish(),
			entityId: identifier.nullish(),
			eventType: z.string().nullish(),
			description: z.string().nullish(),
			status: z.string().nullish(),
			errorMessage: z.string().nullish(),
			createTimestamp: z.string().nullish(),
			links: z
				.array(
					z.looseObject({
						href: z.string().nullish(),
						hreflang: z.string().nullish(),
						title: z.string().nullish(),
						type: z.string().nullish(),
						deprecation: z.string().nullish(),
						profile: z.string().nullish(),
						name: z.string().nullish(),
						templated: z.boolean().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(
			(value) =>
				value.processStatusId != null ||
				value.status != null ||
				value.entityId != null,
		),
	'shippingLabels.getDeliveryOptions': z.looseObject({
		deliveryOptions: z
			.array(
				z.looseObject({
					shippingLabelOfferId: identifier.nullish(),
					recommended: z.boolean().nullish(),
					validUntilDate: z.string().nullish(),
					transporterCode: z.string().nullish(),
					labelType: z.string().nullish(),
					labelDisplayName: z.string().nullish(),
					labelPrice: z
						.looseObject({ totalPrice: numeric.nullish() })
						.nullish(),
					packageRestrictions: z
						.looseObject({
							maxWeight: z.string().nullish(),
							maxDimensions: z.string().nullish(),
						})
						.nullish(),
					handoverDetails: z
						.looseObject({
							meetsCustomerExpectation: z.boolean().nullish(),
							earliestHandoverDateTime: z.string().nullish(),
							latestHandoverDateTime: z.string().nullish(),
							collectionMethod: z.string().nullish(),
						})
						.nullish(),
				}),
			)
			.default([]),
	}),
	'shippingLabels.get': FileOutputSchema,
	'shipments.addTracking': z
		.looseObject({
			processStatusId: identifier.nullish(),
			entityId: identifier.nullish(),
			eventType: z.string().nullish(),
			description: z.string().nullish(),
			status: z.string().nullish(),
			errorMessage: z.string().nullish(),
			createTimestamp: z.string().nullish(),
			links: z
				.array(
					z.looseObject({
						href: z.string().nullish(),
						hreflang: z.string().nullish(),
						title: z.string().nullish(),
						type: z.string().nullish(),
						deprecation: z.string().nullish(),
						profile: z.string().nullish(),
						name: z.string().nullish(),
						templated: z.boolean().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(
			(value) =>
				value.processStatusId != null ||
				value.status != null ||
				value.entityId != null,
		),
	'deliveryPromise.listProfiles': z.looseObject({
		profiles: z
			.array(
				z.looseObject({
					profileId: identifier.nullish(),
					name: z.string().nullish(),
					isDefault: z.boolean().nullish(),
					workingDays: z
						.array(
							z.looseObject({
								dayOfWeek: z.string().nullish(),
								isDeliveryDay: z.boolean().nullish(),
								latestOrderTime: z.string().nullish(),
								minCarrierDeliveryDays: numeric.nullish(),
								maxCarrierDeliveryDays: numeric.nullish(),
							}),
						)
						.nullish()
						.default([]),
				}),
			)
			.default([]),
	}),
	'operators.create': z
		.looseObject({
			id: identifier.nullish(),
			externalReference: z.string().nullish(),
			name: z.string().nullish(),
			address: z
				.looseObject({
					street: z.string().nullish(),
					houseNumber: z.string().nullish(),
					additionalAddressInfo: z.string().nullish(),
					postalCode: z.string().nullish(),
					city: z.string().nullish(),
					country: z.string().nullish(),
				})
				.nullish(),
			contactInformation: z
				.looseObject({
					emailAddress: z.string().nullish(),
					phoneNumber: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		})
		.refine(
			(value) =>
				value.id != null ||
				value.externalReference != null ||
				value.name != null ||
				value.address != null ||
				value.contactInformation != null ||
				value.status != null,
		),
	'operators.replace': z
		.looseObject({
			id: identifier.nullish(),
			externalReference: z.string().nullish(),
			name: z.string().nullish(),
			address: z
				.looseObject({
					street: z.string().nullish(),
					houseNumber: z.string().nullish(),
					additionalAddressInfo: z.string().nullish(),
					postalCode: z.string().nullish(),
					city: z.string().nullish(),
					country: z.string().nullish(),
				})
				.nullish(),
			contactInformation: z
				.looseObject({
					emailAddress: z.string().nullish(),
					phoneNumber: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		})
		.refine(
			(value) =>
				value.id != null ||
				value.externalReference != null ||
				value.name != null ||
				value.address != null ||
				value.contactInformation != null ||
				value.status != null,
		),
	'operators.get': z.looseObject({
		id: identifier.nullish(),
		externalReference: z.string().nullish(),
		name: z.string().nullish(),
		address: z
			.looseObject({
				street: z.string().nullish(),
				houseNumber: z.string().nullish(),
				additionalAddressInfo: z.string().nullish(),
				postalCode: z.string().nullish(),
				city: z.string().nullish(),
				country: z.string().nullish(),
			})
			.nullish(),
		contactInformation: z
			.looseObject({
				emailAddress: z.string().nullish(),
				phoneNumber: z.string().nullish(),
			})
			.nullish(),
		status: z.string().nullish(),
	}),
	'operators.delete': z
		.looseObject({
			id: identifier.nullish(),
			externalReference: z.string().nullish(),
			name: z.string().nullish(),
			address: z
				.looseObject({
					street: z.string().nullish(),
					houseNumber: z.string().nullish(),
					additionalAddressInfo: z.string().nullish(),
					postalCode: z.string().nullish(),
					city: z.string().nullish(),
					country: z.string().nullish(),
				})
				.nullish(),
			contactInformation: z
				.looseObject({
					emailAddress: z.string().nullish(),
					phoneNumber: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
		})
		.refine(
			(value) =>
				value.id != null ||
				value.externalReference != null ||
				value.name != null ||
				value.address != null ||
				value.contactInformation != null ||
				value.status != null,
		),
	'operators.list': z.looseObject({
		operators: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					externalReference: z.string().nullish(),
					name: z.string().nullish(),
					address: z
						.looseObject({
							street: z.string().nullish(),
							houseNumber: z.string().nullish(),
							additionalAddressInfo: z.string().nullish(),
							postalCode: z.string().nullish(),
							city: z.string().nullish(),
							country: z.string().nullish(),
						})
						.nullish(),
					contactInformation: z
						.looseObject({
							emailAddress: z.string().nullish(),
							phoneNumber: z.string().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
				}),
			)
			.default([]),
		page: z
			.looseObject({
				pageSize: numeric.nullish(),
				pageNumber: numeric.nullish(),
				numberOfPages: numeric.nullish(),
				totalCount: numeric.nullish(),
			})
			.nullish(),
	}),
	'offers.list': z.looseObject({
		offers: z
			.array(
				z.looseObject({
					offerId: identifier.nullish(),
					ean: identifier.nullish(),
					lastModifiedDateTime: z.string().nullish(),
					reference: z.string().nullish(),
					onHoldByRetailer: z.boolean().nullish(),
					economicOperatorId: identifier.nullish(),
					unknownProductTitle: z.string().nullish(),
					stock: z
						.looseObject({
							amount: numeric.nullish(),
							correctedStock: numeric.nullish(),
							managedByRetailer: z.boolean().nullish(),
						})
						.nullish(),
					countryAvailabilities: z
						.array(
							z.looseObject({
								countryCode: z.string().nullish(),
								forSale: z.boolean().nullish(),
							}),
						)
						.nullish()
						.default([]),
					condition: z
						.union([
							z.looseObject({ category: z.string().nullish() }),
							z.looseObject({
								category: z.string().nullish(),
								state: z.string().nullish(),
								comment: z.string().nullish(),
							}),
							z.looseObject({
								category: z.string().nullish(),
								grade: z.string().nullish(),
								margin: z.boolean().nullish(),
							}),
						])
						.nullish(),
					product: z
						.looseObject({ bolProductId: identifier.nullish() })
						.nullish(),
					pricing: z
						.looseObject({
							bundlePrices: z
								.array(
									z.looseObject({
										quantity: numeric.nullish(),
										unitPrice: numeric.nullish(),
									}),
								)
								.nullish()
								.default([]),
						})
						.nullish(),
					fulfilment: z
						.looseObject({
							method: z.string().nullish(),
							schedule: z.string().nullish(),
							profileId: identifier.nullish(),
							deliveryPromise: z
								.looseObject({
									minimumDaysToCustomer: numeric.nullish(),
									maximumDaysToCustomer: numeric.nullish(),
									ultimateOrderTime: z.string().nullish(),
								})
								.nullish(),
						})
						.nullish(),
				}),
			)
			.default([]),
		page: z
			.looseObject({
				pageSize: numeric.nullish(),
				nextCursor: z.string().nullish(),
			})
			.nullish(),
	}),
	'offers.create': z
		.looseObject({ offerId: identifier.nullish() })
		.refine((value) => value.offerId != null),
	'offers.get': z.looseObject({
		offerId: identifier.nullish(),
		ean: identifier.nullish(),
		lastModifiedDateTime: z.string().nullish(),
		reference: z.string().nullish(),
		onHoldByRetailer: z.boolean().nullish(),
		economicOperatorId: identifier.nullish(),
		unknownProductTitle: z.string().nullish(),
		stock: z
			.looseObject({
				amount: numeric.nullish(),
				correctedStock: numeric.nullish(),
				managedByRetailer: z.boolean().nullish(),
			})
			.nullish(),
		countryAvailabilities: z
			.array(
				z.looseObject({
					countryCode: z.string().nullish(),
					forSale: z.boolean().nullish(),
				}),
			)
			.nullish()
			.default([]),
		condition: z
			.union([
				z.looseObject({ category: z.string().nullish() }),
				z.looseObject({
					category: z.string().nullish(),
					state: z.string().nullish(),
					comment: z.string().nullish(),
				}),
				z.looseObject({
					category: z.string().nullish(),
					grade: z.string().nullish(),
					margin: z.boolean().nullish(),
				}),
			])
			.nullish(),
		product: z.looseObject({ bolProductId: identifier.nullish() }).nullish(),
		pricing: z
			.looseObject({
				bundlePrices: z
					.array(
						z.looseObject({
							quantity: numeric.nullish(),
							unitPrice: numeric.nullish(),
						}),
					)
					.nullish()
					.default([]),
			})
			.nullish(),
		fulfilment: z
			.looseObject({
				method: z.string().nullish(),
				schedule: z.string().nullish(),
				profileId: identifier.nullish(),
				deliveryPromise: z
					.looseObject({
						minimumDaysToCustomer: numeric.nullish(),
						maximumDaysToCustomer: numeric.nullish(),
						ultimateOrderTime: z.string().nullish(),
					})
					.nullish(),
			})
			.nullish(),
	}),
	'offers.delete': z.null(),
	'offers.update': z.null(),
	'offers.editText': z.null(),
	'offers.getSaleRestrictions': z.looseObject({
		offerId: identifier.nullish(),
		countries: z
			.array(
				z.looseObject({
					countryCode: z.string().nullish(),
					reasons: z
						.array(
							z.union([
								z.looseObject({
									category: z.string().nullish(),
									code: z.string().nullish(),
									description: z.string().nullish(),
									missingAttributes: z.array(z.json()).nullish().default([]),
								}),
								z.looseObject({
									category: z.string().nullish(),
									code: z.string().nullish(),
									description: z.string().nullish(),
								}),
								z.looseObject({
									category: z.string().nullish(),
									code: z.string().nullish(),
									description: z.string().nullish(),
								}),
								z.looseObject({
									category: z.string().nullish(),
									code: z.string().nullish(),
									description: z.string().nullish(),
								}),
								z.looseObject({
									category: z.string().nullish(),
									code: z.string().nullish(),
									description: z.string().nullish(),
								}),
								z.looseObject({
									category: z.string().nullish(),
									code: z.string().nullish(),
									description: z.string().nullish(),
								}),
								z.looseObject({
									category: z.string().nullish(),
									code: z.string().nullish(),
									description: z.string().nullish(),
								}),
								z.looseObject({
									category: z.string().nullish(),
									code: z.string().nullish(),
									description: z.string().nullish(),
								}),
								z.looseObject({
									category: z.string().nullish(),
									code: z.string().nullish(),
									description: z.string().nullish(),
								}),
							]),
						)
						.nullish()
						.default([]),
				}),
			)
			.nullish()
			.default([]),
	}),
	'processes.list': z.looseObject({
		processStatuses: z
			.array(
				z.looseObject({
					processStatusId: identifier.nullish(),
					entityId: identifier.nullish(),
					eventType: z.string().nullish(),
					description: z.string().nullish(),
					status: z.string().nullish(),
					errorMessage: z.string().nullish(),
					createTimestamp: z.string().nullish(),
					links: z
						.array(
							z.looseObject({
								href: z.string().nullish(),
								rel: z.string().nullish(),
								method: z.string().nullish(),
								hreflang: z.string().nullish(),
								title: z.string().nullish(),
								type: z.string().nullish(),
								deprecation: z.string().nullish(),
								profile: z.string().nullish(),
								name: z.string().nullish(),
								templated: z.boolean().nullish(),
							}),
						)
						.nullish()
						.default([]),
				}),
			)
			.default([]),
	}),
	'processes.getBulk': z.looseObject({
		processStatuses: z
			.array(
				z.looseObject({
					processStatusId: identifier.nullish(),
					entityId: identifier.nullish(),
					eventType: z.string().nullish(),
					description: z.string().nullish(),
					status: z.string().nullish(),
					errorMessage: z.string().nullish(),
					createTimestamp: z.string().nullish(),
					links: z
						.array(
							z.looseObject({
								href: z.string().nullish(),
								rel: z.string().nullish(),
								method: z.string().nullish(),
								hreflang: z.string().nullish(),
								title: z.string().nullish(),
								type: z.string().nullish(),
								deprecation: z.string().nullish(),
								profile: z.string().nullish(),
								name: z.string().nullish(),
								templated: z.boolean().nullish(),
							}),
						)
						.nullish()
						.default([]),
				}),
			)
			.default([]),
	}),
	'processes.get': z.looseObject({
		processStatusId: identifier.nullish(),
		entityId: identifier.nullish(),
		eventType: z.string().nullish(),
		description: z.string().nullish(),
		status: z.string().nullish(),
		errorMessage: z.string().nullish(),
		createTimestamp: z.string().nullish(),
		links: z
			.array(
				z.looseObject({
					href: z.string().nullish(),
					rel: z.string().nullish(),
					method: z.string().nullish(),
					hreflang: z.string().nullish(),
					title: z.string().nullish(),
					type: z.string().nullish(),
					deprecation: z.string().nullish(),
					profile: z.string().nullish(),
					name: z.string().nullish(),
					templated: z.boolean().nullish(),
				}),
			)
			.nullish()
			.default([]),
	}),
	'content.getProduct': z.looseObject({
		published: z.boolean().nullish(),
		gpc: z.looseObject({ chunkId: identifier.nullish() }).nullish(),
		enrichment: z.looseObject({ status: numeric.nullish() }).nullish(),
		attributes: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					values: z
						.array(
							z.looseObject({
								value: z.string().nullish(),
								unitId: identifier.nullish(),
								valueId: identifier.nullish(),
							}),
						)
						.nullish()
						.default([]),
				}),
			)
			.nullish()
			.default([]),
		parties: z
			.array(
				z.looseObject({
					name: z.string().nullish(),
					type: z.string().nullish(),
					role: z.string().nullish(),
				}),
			)
			.nullish()
			.default([]),
		audioTracks: z
			.array(
				z.looseObject({
					discNumber: z.string().nullish(),
					trackNumber: z.string().nullish(),
					discSide: z.string().nullish(),
					title: z.string().nullish(),
					artistName: z.string().nullish(),
					playTime: z.string().nullish(),
					clipUrl: z.string().nullish(),
					clipType: z.string().nullish(),
				}),
			)
			.nullish()
			.default([]),
		series: z
			.array(z.looseObject({ name: z.string().nullish() }))
			.nullish()
			.default([]),
	}),
	'content.getRecommendations': z.looseObject({
		recommendations: z
			.array(
				z.looseObject({
					predictions: z
						.array(
							z.looseObject({
								chunkId: identifier.nullish(),
								probability: numeric.nullish(),
							}),
						)
						.nullish()
						.default([]),
				}),
			)
			.default([]),
	}),
	'content.submit': z
		.looseObject({
			processStatusId: identifier.nullish(),
			entityId: identifier.nullish(),
			eventType: z.string().nullish(),
			description: z.string().nullish(),
			status: z.string().nullish(),
			errorMessage: z.string().nullish(),
			createTimestamp: z.string().nullish(),
			links: z
				.array(
					z.looseObject({
						rel: z.string().nullish(),
						href: z.string().nullish(),
						hreflang: z.string().nullish(),
						media: z.string().nullish(),
						title: z.string().nullish(),
						type: z.string().nullish(),
						deprecation: z.string().nullish(),
						profile: z.string().nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(
			(value) =>
				value.processStatusId != null ||
				value.status != null ||
				value.entityId != null,
		),
	'content.getReport': z.looseObject({
		uploadId: identifier.nullish(),
		language: z.string().nullish(),
		status: z.string().nullish(),
		attributes: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					values: z
						.array(
							z.looseObject({
								value: z.string().nullish(),
								unitId: identifier.nullish(),
							}),
						)
						.nullish()
						.default([]),
					status: z.string().nullish(),
					subStatus: z.string().nullish(),
					subStatusDescription: z.string().nullish(),
				}),
			)
			.nullish()
			.default([]),
		assets: z
			.array(
				z.looseObject({
					url: z.string().nullish(),
					labels: z.array(z.string()).nullish().default([]),
					status: z.string().nullish(),
					subStatus: z.string().nullish(),
					subStatusDescription: z.string().nullish(),
				}),
			)
			.nullish()
			.default([]),
	}),
	'promotions.list': z.looseObject({
		promotions: z
			.array(
				z.looseObject({
					promotionId: identifier.nullish(),
					title: z.string().nullish(),
					startDateTime: z.string().nullish(),
					endDateTime: z.string().nullish(),
					countries: z
						.array(z.looseObject({ countryCode: z.string().nullish() }))
						.nullish()
						.default([]),
					promotionType: z.string().nullish(),
					retailerSpecificPromotion: z.boolean().nullish(),
					campaign: z
						.looseObject({
							name: z.string().nullish(),
							startDateTime: z.string().nullish(),
							endDateTime: z.string().nullish(),
						})
						.nullish(),
				}),
			)
			.default([]),
	}),
	'promotions.get': z.looseObject({
		promotionId: identifier.nullish(),
		title: z.string().nullish(),
		startDateTime: z.string().nullish(),
		endDateTime: z.string().nullish(),
		countries: z
			.array(z.looseObject({ countryCode: z.string().nullish() }))
			.nullish()
			.default([]),
		promotionType: z.string().nullish(),
		retailerSpecificPromotion: z.boolean().nullish(),
		campaign: z
			.looseObject({
				name: z.string().nullish(),
				startDateTime: z.string().nullish(),
				endDateTime: z.string().nullish(),
			})
			.nullish(),
	}),
	'promotions.listProducts': z.looseObject({
		products: z
			.array(
				z.looseObject({
					ean: identifier.nullish(),
					relevanceScores: z
						.array(
							z.looseObject({
								countryCode: z.string().nullish(),
								relevanceScore: numeric.nullish(),
							}),
						)
						.nullish()
						.default([]),
					maximumPrice: numeric.nullish(),
				}),
			)
			.default([]),
	}),
	'retailers.get': z.looseObject({
		retailerId: identifier.nullish(),
		displayName: z.string().nullish(),
		companyName: z.string().nullish(),
		vatNumber: z.string().nullish(),
		kvkNumber: z.string().nullish(),
		registrationDateTime: z.json().nullish(),
		countryAvailability: z.array(z.string()).nullish().default([]),
	}),
	'retailers.getRatings': z.looseObject({
		retailerId: identifier.nullish(),
		rating: numeric.nullish(),
		ratingCounts: z
			.looseObject({
				total: numeric.nullish(),
				positive: numeric.nullish(),
				negative: numeric.nullish(),
				excluded: numeric.nullish(),
			})
			.nullish(),
		calculationDateTime: z.string().nullish(),
	}),
	'retailers.getPerformance': z.looseObject({
		monitoringSystem: z
			.looseObject({
				description: z.string().nullish(),
				strike: z
					.looseObject({
						count: numeric.nullish(),
						weeks: z
							.array(
								z.looseObject({
									week: z.string().nullish(),
									reasons: z.array(z.string()).nullish().default([]),
								}),
							)
							.nullish()
							.default([]),
						monitorPeriod: z
							.looseObject({
								startWeek: z.string().nullish(),
								endWeek: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		policy: z
			.looseObject({
				pointsLeft: numeric.nullish(),
				violations: z
					.array(
						z.looseObject({
							violationId: identifier.nullish(),
							registrationDateTime: z.json().nullish(),
							category: z.string().nullish(),
							subCategory: z.string().nullish(),
							violationType: z.string().nullish(),
							points: numeric.nullish(),
							isProportionalityApplied: z.boolean().nullish(),
							preProportionalPoints: numeric.nullish(),
						}),
					)
					.nullish()
					.default([]),
			})
			.nullish(),
		qualityScore: z
			.looseObject({
				yearWeek: z.string().nullish(),
				score: numeric.nullish(),
				shippingMethodScores: z
					.array(
						z.looseObject({
							shippingMethod: z.string().nullish(),
							score: numeric.nullish(),
							weight: numeric.nullish(),
							kpiScores: z
								.array(
									z.looseObject({
										kpiName: z.string().nullish(),
										score: numeric.nullish(),
										norm: numeric.nullish(),
										aggregationLevel: z.string().nullish(),
									}),
								)
								.nullish()
								.default([]),
						}),
					)
					.nullish()
					.default([]),
			})
			.nullish(),
	}),
	'retailers.getScores': z.looseObject({
		kpi: z.string().nullish(),
		score: z
			.looseObject({
				numerator: numeric.nullish(),
				denominator: numeric.nullish(),
				value: numeric.nullish(),
				distanceToNorm: numeric.nullish(),
				conformsToNorm: z.boolean().nullish(),
			})
			.nullish(),
		norm: z
			.looseObject({
				type: z.string().nullish(),
				condition: z.string().nullish(),
				value: numeric.nullish(),
			})
			.nullish(),
		period: z
			.looseObject({ id: identifier.nullish(), type: z.string().nullish() })
			.nullish(),
		excluded: z.boolean().nullish(),
	}),
	'subscriptions.list': z.looseObject({
		subscriptions: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					resources: z.array(z.string()).nullish().default([]),
					eventDestination: z.string().nullish(),
					subscriptionType: z.string().nullish(),
					enabled: z.boolean().nullish(),
					identity: z.string().nullish(),
					autoDisabledReason: z.string().nullish(),
				}),
			)
			.default([]),
	}),
	'subscriptions.create': z
		.looseObject({
			id: identifier.nullish(),
			resources: z.array(z.string()).nullish(),
			eventDestination: z.string().nullish(),
			subscriptionType: z.string().nullish(),
			enabled: z.boolean().nullish(),
			removalToken: z.string().nullish(),
		})
		.refine(
			(value) =>
				value.id != null ||
				value.resources != null ||
				value.eventDestination != null ||
				value.subscriptionType != null ||
				value.enabled != null ||
				value.removalToken != null,
		),
	'subscriptions.get': z.looseObject({
		id: identifier.nullish(),
		resources: z.array(z.string()).nullish().default([]),
		eventDestination: z.string().nullish(),
		subscriptionType: z.string().nullish(),
		enabled: z.boolean().nullish(),
		identity: z.string().nullish(),
		autoDisabledReason: z.string().nullish(),
	}),
	'subscriptions.update': z.null(),
	'subscriptions.delete': z.null(),
	'subscriptions.cleanup': z.null(),
	'subscriptions.getKeys': z.looseObject({
		signatureKeys: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					type: z.string().nullish(),
					publicKey: z.string().nullish(),
				}),
			)
			.default([]),
	}),
	'subscriptions.sendTest': z
		.looseObject({
			resourceId: identifier.nullish(),
			resource: z.string().nullish(),
			type: z.string().nullish(),
		})
		.refine(
			(value) =>
				value.resourceId != null ||
				value.resource != null ||
				value.type != null,
		),
	'products.exportWhiteSpots': FileOutputSchema,
};
