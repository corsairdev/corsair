import { z } from 'zod';

// IDs appear as numbers in some replies and as text in others. Take either.
const identifier = z.union([z.number(), z.string().min(1)]);
// The same in replies, where an empty text means that there is none.
const reference = z.union([z.number(), z.string()]);
// One path segment. encodeURIComponent handles the rest.
const segment = identifier.refine(
	(v) =>
		!['.', '..'].includes(String(v)) && !/[\\/\x00-\x1f\x7f]/.test(String(v)),
);
// Amounts and counts come back as numbers or as decimal text.
const numeric = z.union([z.number(), z.string()]);
const callback = z
	.url()
	.refine((v) => v.startsWith('https://'), 'Use an https address');
const eventType = z.enum([
	'ORDER_PLACED',
	'ORDER_UPDATED',
	'GIFT_PURCHASE',
	'PRODUCT_CREATED',
	'PRODUCT_UPDATED',
	'DONATION',
	'SUBSCRIPTION_PURCHASED',
	'SUBSCRIPTION_EXPIRED',
	'SUBSCRIPTION_CHANGED',
	'NEWSLETTER_SUBSCRIBED',
	'THANK_YOU_SENT',
	'GIFT_DRAW_STARTED',
	'GIFT_DRAW_ENDED',
	'PROMOTION_CREATED',
	'PROMOTION_UPDATED',
	'PROMOTION_STATUS_CHANGED',
	'PLATFORM_APP_DISCONNECTED',
	'MEMBERSHIP_POST_UPSERTED',
	'MEMBERSHIP_SERIES_UPSERTED',
	'MEMBERSHIP_SERIES_DELETED',
	'MEMBERSHIP_TAG_CREATED',
	'MEMBERSHIP_TAG_UPDATED',
	'MEMBERSHIP_TAG_DELETED',
	'MEMBERSHIP_TIER_UPSERTED',
	'MEMBERSHIP_TIER_DELETED',
	'COLLECTION_UPDATED',
	'CART_ABANDONED_1H',
	'CART_ABANDONED_24H',
	'CART_ABANDONED_72H',
]);
const outShopV1 = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	domain: z.string().nullish(),
	publicDomain: z.string().nullish(),
	status: z.string().nullish(),
});
const outAddressV1 = z.looseObject({
	name: z.string().nullish(),
	address1: z.string().nullish(),
	address2: z.string().nullish(),
	city: z.string().nullish(),
	state: z.string().nullish(),
	zip: z.string().nullish(),
	country: z.string().nullish(),
});
const outContactInfoV1 = z.looseObject({
	shopEmail: z.string().nullish(),
	contactEmail: z.string().nullish(),
	transactionalEmail: z.string().nullish(),
	customerSupportEmail: z.string().nullish(),
	phone: z.string().nullish(),
	shopName: z.string().nullish(),
	domain: z.string().nullish(),
	location: outAddressV1.nullish(),
});
const outPlanSummaryV1 = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	pro: z.boolean().nullish(),
	custom: z.boolean().nullish(),
});
const outLimitWithUsageV1 = z.looseObject({
	limit: numeric.nullish(),
	usage: numeric.nullish(),
});
const outSubscriptionUsageV1 = z.looseObject({
	offers: outLimitWithUsageV1.nullish(),
	members: outLimitWithUsageV1.nullish(),
	domains: outLimitWithUsageV1.nullish(),
	digitalProductsStorageBytes: outLimitWithUsageV1.nullish(),
});
const outPendingSubscriptionV1 = z.looseObject({
	subscriptionId: reference.nullish(),
	planId: reference.nullish(),
	planName: z.string().nullish(),
});
const outProSubscriptionV1 = z.looseObject({
	id: reference.nullish(),
	status: z.string().nullish(),
	activeFrom: z.string().nullish(),
	activeTo: z.string().nullish(),
	plan: outPlanSummaryV1.nullish(),
	usage: outSubscriptionUsageV1.nullish(),
	pendingSubscription: outPendingSubscriptionV1.nullish(),
});
const outOpenApiShopEndpointPublicTokenResponse = z.looseObject({
	token: z.string().nullish(),
});
const outDnsRecordV1 = z.looseObject({
	recordType: z.string().nullish(),
	host: z.string().nullish(),
	value: z.string().nullish(),
	status: z.string().nullish(),
	validationError: z.string().nullish(),
	alias: z.string().nullish(),
	priority: numeric.nullish(),
});
const outDnsStatusV1 = z.looseObject({
	domain: z.string().nullish(),
	status: z.string().nullish(),
	records: z.array(outDnsRecordV1).nullish(),
	dnsProvider: z.string().nullish(),
	dnsProviderMode: z.string().nullish(),
	sslSynced: z.boolean().nullish(),
});
const outOfferAbstractV1OfferStateV1Available = z.looseObject({
	type: z.string().nullish(),
});
const outOfferAbstractV1OfferStateV1SoldOut = z.looseObject({
	type: z.string().nullish(),
});
const outOfferAbstractV1OfferAccessV1Archived = z.looseObject({
	type: z.string().nullish(),
});
const outOfferAbstractV1OfferAccessV1Hidden = z.looseObject({
	type: z.string().nullish(),
});
const outOfferAbstractV1OfferAccessV1Private = z.looseObject({
	type: z.string().nullish(),
});
const outOfferAbstractV1OfferAccessV1Public = z.looseObject({
	type: z.string().nullish(),
});
const outImage = z.looseObject({
	id: reference.nullish(),
	url: z.string().nullish(),
	width: numeric.nullish(),
	height: numeric.nullish(),
	transformedUrl: z.string().nullish(),
});
const outMoney = z.looseObject({
	value: numeric.nullish(),
	currency: z.string().nullish(),
});
const outOfferAbstractV1OfferVariantAbstractV1AttributesColor = z.looseObject({
	name: z.string().nullish(),
	swatch: z.string().nullish(),
});
const outOfferAbstractV1OfferVariantAbstractV1AttributesSize = z.looseObject({
	name: z.string().nullish(),
});
const outOfferAbstractV1OfferVariantAbstractV1Attributes = z.looseObject({
	description: z.string().nullish(),
	color: outOfferAbstractV1OfferVariantAbstractV1AttributesColor.nullish(),
	size: outOfferAbstractV1OfferVariantAbstractV1AttributesSize.nullish(),
});
const outOfferAbstractV1OfferVariantAbstractV1StockLimited = z.looseObject({
	type: z.string().nullish(),
	inStock: numeric.nullish(),
});
const outOfferAbstractV1OfferVariantAbstractV1StockUnlimited = z.looseObject({
	type: z.string().nullish(),
});
const outOfferAbstractV1OfferVariantAbstractV1Weight = z.looseObject({
	value: numeric.nullish(),
	unit: z.string().nullish(),
});
const outOfferAbstractV1OfferVariantAbstractV1Dimensions = z.looseObject({
	length: numeric.nullish(),
	width: numeric.nullish(),
	height: numeric.nullish(),
	unit: z.string().nullish(),
});
const outOfferAbstractV1OfferVariantAbstractV1OfferVariantV1 = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	sku: z.string().nullish(),
	unitPrice: outMoney.nullish(),
	compareAtPrice: outMoney.nullish(),
	unitCost: outMoney.nullish(),
	attributes: outOfferAbstractV1OfferVariantAbstractV1Attributes.nullish(),
	creatorDeclaredCost: outMoney.nullish(),
	stock: z
		.union([
			outOfferAbstractV1OfferVariantAbstractV1StockLimited,
			outOfferAbstractV1OfferVariantAbstractV1StockUnlimited,
		])
		.nullish(),
	weight: outOfferAbstractV1OfferVariantAbstractV1Weight.nullish(),
	dimensions: outOfferAbstractV1OfferVariantAbstractV1Dimensions.nullish(),
	images: z.array(outImage).nullish(),
	thumbnailImage: outImage.nullish(),
});
const outOfferAbstractV1OfferAdditionalInformationV1 = z.looseObject({
	sizeAndFit: z.string().nullish(),
	guaranteeAndReturns: z.string().nullish(),
	moreDetails: z.string().nullish(),
});
const outOfferAbstractV1OfferSizeGuideV1 = z.looseObject({
	previewUrl: z.string().nullish(),
	fileUrl: z.string().nullish(),
	description: z.string().nullish(),
	fitGuideDescription: z.string().nullish(),
	fitGuideUrls: z.array(z.string()).nullish(),
});
const outDigitalFileV1 = z.looseObject({
	uri: z.string().nullish(),
	name: z.string().nullish(),
	fileSize: z.string().nullish(),
	mediaType: z.string().nullish(),
});
const outOfferAbstractV1OfferFullV1 = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	slug: z.string().nullish(),
	description: z.string().nullish(),
	type: z.string().nullish(),
	state: z
		.union([
			outOfferAbstractV1OfferStateV1Available,
			outOfferAbstractV1OfferStateV1SoldOut,
		])
		.nullish(),
	access: z
		.union([
			outOfferAbstractV1OfferAccessV1Archived,
			outOfferAbstractV1OfferAccessV1Hidden,
			outOfferAbstractV1OfferAccessV1Private,
			outOfferAbstractV1OfferAccessV1Public,
		])
		.nullish(),
	thumbnailImage: outImage.nullish(),
	images: z.array(outImage).nullish(),
	variants: z
		.array(outOfferAbstractV1OfferVariantAbstractV1OfferVariantV1)
		.nullish(),
	additionalInformation:
		outOfferAbstractV1OfferAdditionalInformationV1.nullish(),
	sizeGuide: outOfferAbstractV1OfferSizeGuideV1.nullish(),
	digitalFiles: z.array(outDigitalFileV1).nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const outStockV1 = z.looseObject({
	variantId: reference.nullish(),
	quantity: numeric.nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const inProductDesignRegionV1 = z.strictObject({
	region: z.string(),
	imageId: identifier,
	placementId: identifier.optional(),
	placementStrategy: z
		.enum(['AUTO', 'FILL_ALL', 'FULL_REGION', 'PLACEMENT_ID'])
		.optional(),
});
const inCreateProductRequestV1 = z.union([
	z.strictObject({
		type: z.literal('design'),
		productTemplateId: identifier.optional(),
		regions: z.array(inProductDesignRegionV1).optional(),
		colors: z.array(z.string()).optional(),
		sizes: z.array(z.string()).optional(),
		name: z.string().optional(),
		description: z.string().optional(),
		profitMargin: z.number().optional(),
		publishOnCreate: z.boolean().optional(),
	}),
	z.strictObject({
		type: z.literal('digital'),
		name: z.string(),
		description: z.string(),
		price: z.number(),
		publishOnCreate: z.boolean().optional(),
	}),
	z.strictObject({
		type: z.literal('customization'),
		customizationId: identifier,
		name: z.string().optional(),
		description: z.string().optional(),
		profitMargin: z.number().optional(),
		publishOnCreate: z.boolean().optional(),
	}),
]);
const outDesignPipelineImageV1 = z.looseObject({
	url: z.string().nullish(),
	width: numeric.nullish(),
	height: numeric.nullish(),
	style: z.string().nullish(),
	color: z.string().nullish(),
	size: z.string().nullish(),
	region: z.string().nullish(),
});
const outCreateProductResponseV1 = z.looseObject({
	productId: reference.nullish(),
	customizationId: reference.nullish(),
	images: z.array(outDesignPipelineImageV1).nullish(),
});
const inUpdateProductStateV1Request = z.strictObject({
	state: z.enum(['PUBLIC', 'HIDDEN']),
});
const inOpenApiProductEndpointUpdateOfferAvailabilityV1Request = z.strictObject(
	{ available: z.boolean() },
);
const inAttachProductImagesRequestV1ImageInput = z.strictObject({
	url: z.string(),
	width: z.number().int(),
	height: z.number().int(),
});
const inAttachProductImagesRequestV1 = z.strictObject({
	images: z.array(inAttachProductImagesRequestV1ImageInput),
});
const inRemoveProductImagesRequestV1 = z.strictObject({
	imageUrls: z.array(z.string()),
});
const inOpenApiDigitalProductEndpointRemoveDigitalFileRequestV1 =
	z.strictObject({ fileUrl: z.string() });
const outMoneyV1 = z.looseObject({
	amount: numeric.nullish(),
	currency: z.string().nullish(),
});
const outProductTemplateSummaryV1 = z.looseObject({
	productId: reference.nullish(),
	name: z.string().nullish(),
	category: z.string().nullish(),
	brand: z.string().nullish(),
	thumbnail: z.string().nullish(),
	basePrice: outMoneyV1.nullish(),
	productionMethod: z.string().nullish(),
	supportsBackendRendering: z.boolean().nullish(),
});
const outColorV1 = z.looseObject({
	name: z.string().nullish(),
	hex: z.string().nullish(),
});
const outProductTemplatePhotoV1 = z.looseObject({
	url: z.string().nullish(),
	designOverlay: z.string().nullish(),
});
const outProductTemplateSizeVariantV1 = z.looseObject({
	variantId: reference.nullish(),
	size: z.string().nullish(),
	price: outMoneyV1.nullish(),
	available: z.boolean().nullish(),
});
const outProductTemplateColorVariantV1 = z.looseObject({
	color: outColorV1.nullish(),
	photos: z.array(outProductTemplatePhotoV1).nullish(),
	sizeVariants: z.array(outProductTemplateSizeVariantV1).nullish(),
	status: z.string().nullish(),
	available: z.boolean().nullish(),
});
const outRegionDimensionsV1 = z.looseObject({
	dpi: numeric.nullish(),
	pixelsWidth: numeric.nullish(),
	pixelsHeight: numeric.nullish(),
	inchesWidth: numeric.nullish(),
	inchesHeight: numeric.nullish(),
});
const outPlacementV1 = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
});
const outCustomizableAreaV1 = z.looseObject({
	regionId: reference.nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	available: z.boolean().nullish(),
	productionMethod: z.string().nullish(),
	supportsBackendRendering: z.boolean().nullish(),
	dimensions: outRegionDimensionsV1.nullish(),
	placements: z.array(outPlacementV1).nullish(),
});
const outSizeGuideV1 = z.looseObject({
	url: z.string().nullish(),
	content: z.string().nullish(),
});
const outProductTemplateV1 = z.looseObject({
	productId: reference.nullish(),
	slug: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	category: z.string().nullish(),
	brand: z.string().nullish(),
	productionMethod: z.string().nullish(),
	minimumOrdersNumber: numeric.nullish(),
	priceFrom: outMoneyV1.nullish(),
	priceTo: outMoneyV1.nullish(),
	colorVariants: z.array(outProductTemplateColorVariantV1).nullish(),
	customizableAreas: z.array(outCustomizableAreaV1).nullish(),
	sizeGuide: outSizeGuideV1.nullish(),
	supportsBackendRendering: z.boolean().nullish(),
});
const outProductTemplateVariantV1 = z.looseObject({
	productId: reference.nullish(),
	productionMethod: z.string().nullish(),
	recommended: z.boolean().nullish(),
	basePrice: outMoneyV1.nullish(),
	supportsBackendRendering: z.boolean().nullish(),
});
const outProductTemplateGroupedSummaryV1 = z.looseObject({
	productId: reference.nullish(),
	name: z.string().nullish(),
	category: z.string().nullish(),
	brand: z.string().nullish(),
	thumbnail: z.string().nullish(),
	basePrice: outMoneyV1.nullish(),
	variants: z.array(outProductTemplateVariantV1).nullish(),
	supportsBackendRendering: z.boolean().nullish(),
});
const inCreateCustomizationRequestV1 = z.strictObject({
	productTemplateId: identifier,
	regions: z.array(inProductDesignRegionV1).optional(),
	colors: z.array(z.string()).optional(),
	sizes: z.array(z.string()).optional(),
});
const outCreateCustomizationResponseV1 = z.looseObject({
	customizationId: reference.nullish(),
	pipelineId: reference.nullish(),
	images: z.array(outDesignPipelineImageV1).nullish(),
});
const outCollectionStateV1Archived = z.looseObject({
	type: z.string().nullish(),
});
const outCollectionStateV1Hidden = z.looseObject({
	type: z.string().nullish(),
	available: z.boolean().nullish(),
});
const outCollectionStateV1Private = z.looseObject({
	type: z.string().nullish(),
	available: z.boolean().nullish(),
});
const outCollectionStateV1Public = z.looseObject({
	type: z.string().nullish(),
	available: z.boolean().nullish(),
});
const outCollectionSlimV1 = z.looseObject({
	id: reference.nullish(),
	shopId: reference.nullish(),
	name: z.string().nullish(),
	slug: z.string().nullish(),
	description: z.string().nullish(),
	available: z.boolean().nullish(),
	state: z
		.union([
			outCollectionStateV1Archived,
			outCollectionStateV1Hidden,
			outCollectionStateV1Private,
			outCollectionStateV1Public,
		])
		.nullish(),
});
const outCollectionV1 = z.looseObject({
	id: reference.nullish(),
	shopId: reference.nullish(),
	name: z.string().nullish(),
	slug: z.string().nullish(),
	description: z.string().nullish(),
	available: z.boolean().nullish(),
	state: z
		.union([
			outCollectionStateV1Archived,
			outCollectionStateV1Hidden,
			outCollectionStateV1Private,
			outCollectionStateV1Public,
		])
		.nullish(),
	offerIds: z.array(z.string()).nullish(),
});
const inCreateCollectionV1Request = z.strictObject({
	name: z.string(),
	description: z.string(),
	offerIds: z.array(z.string()),
});
const inUpdateCollectionProductsV1Request = z.strictObject({
	offerIds: z.array(z.string()),
});
const inUpdateCollectionAvailabilityV1Request = z.strictObject({
	available: z.boolean(),
});
const outOrderV1GiftCard = z.looseObject({
	code: z.string().nullish(),
	amountUsed: outMoney.nullish(),
});
const outOrderV1OrderAmounts = z.looseObject({
	subtotal: outMoney.nullish(),
	shipping: outMoney.nullish(),
	tax: outMoney.nullish(),
	donation: outMoney.nullish(),
	discount: outMoney.nullish(),
	giftCards: z.array(outOrderV1GiftCard).nullish(),
	total: outMoney.nullish(),
});
const outAddress = z.looseObject({
	name: z.string().nullish(),
	address1: z.string().nullish(),
	address2: z.string().nullish(),
	city: z.string().nullish(),
	state: z.string().nullish(),
	country: z.string().nullish(),
	zip: z.string().nullish(),
	phone: z.string().nullish(),
});
const outOrderV1Billing = z.looseObject({ address: outAddress.nullish() });
const outOrderV1Shipping = z.looseObject({ address: outAddress.nullish() });
const outOfferAbstractV1OfferVariantAbstractV1OfferVariantWithQuantityV1 =
	z.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
		sku: z.string().nullish(),
		unitPrice: outMoney.nullish(),
		unitCost: outMoney.nullish(),
		compareAtPrice: outMoney.nullish(),
		attributes: outOfferAbstractV1OfferVariantAbstractV1Attributes.nullish(),
		quantity: numeric.nullish(),
		price: outMoney.nullish(),
		cost: outMoney.nullish(),
		weight: outOfferAbstractV1OfferVariantAbstractV1Weight.nullish(),
		dimensions: outOfferAbstractV1OfferVariantAbstractV1Dimensions.nullish(),
	});
const outOfferAbstractV1OfferOrderV1 = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	slug: z.string().nullish(),
	description: z.string().nullish(),
	primaryImage: outImage.nullish(),
	variant:
		outOfferAbstractV1OfferVariantAbstractV1OfferVariantWithQuantityV1.nullish(),
});
const outOrderV1SourceGiveawayLinks = z.looseObject({
	type: z.string().nullish(),
	giftId: reference.nullish(),
});
const outOrderV1SourceOrder = z.looseObject({ type: z.string().nullish() });
const outOrderV1SourceSamplesOrder = z.looseObject({
	type: z.string().nullish(),
});
const outOrderV1SourceTwitchGiftRedemption = z.looseObject({
	type: z.string().nullish(),
	giftPurchaseId: reference.nullish(),
	giftId: reference.nullish(),
});
const outOrderV1TrackingParams = z.looseObject({
	fbc: z.string().nullish(),
	fbp: z.string().nullish(),
	utm_source: z.string().nullish(),
	utm_medium: z.string().nullish(),
	utm_campaign: z.string().nullish(),
	utm_content: z.string().nullish(),
	utm_term: z.string().nullish(),
});
const outOrderV1 = z.looseObject({
	id: reference.nullish(),
	shopId: reference.nullish(),
	friendlyId: reference.nullish(),
	checkoutId: reference.nullish(),
	promotionId: reference.nullish(),
	status: z.string().nullish(),
	email: z.string().nullish(),
	emailMarketingOptIn: z.boolean().nullish(),
	username: z.string().nullish(),
	message: z.string().nullish(),
	amounts: outOrderV1OrderAmounts.nullish(),
	billing: outOrderV1Billing.nullish(),
	shipping: outOrderV1Shipping.nullish(),
	offers: z.array(outOfferAbstractV1OfferOrderV1).nullish(),
	source: z
		.union([
			outOrderV1SourceGiveawayLinks,
			outOrderV1SourceOrder,
			outOrderV1SourceSamplesOrder,
			outOrderV1SourceTwitchGiftRedemption,
		])
		.nullish(),
	trackingParams: outOrderV1TrackingParams.nullish(),
	metadata: z.record(z.string(), z.string()).nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const inOpenApiOrderEndpointMarkDownloadAsDownloadedRequest = z.strictObject({
	defaultFileUrl: z.string().optional(),
});
const inFulfillmentItem = z.strictObject({
	variantId: identifier,
	quantity: z.number().int(),
});
const inShippingLabel = z.strictObject({
	trackingNumber: z.string(),
	trackingCompany: z.string(),
});
const inFulfillmentRequest = z.strictObject({
	orderId: identifier,
	items: z.array(inFulfillmentItem),
	shippingLabel: inShippingLabel,
});
const outFulfillmentResponse = z.looseObject({
	fulfillmentId: reference.nullish(),
});
const inCartItemRequestV1 = z.strictObject({
	variantId: identifier,
	quantity: z.number().int(),
});
const inCreateCartRequestV1 = z.strictObject({
	items: z.array(inCartItemRequestV1),
	metadata: z.record(z.string(), z.string()).optional(),
});
const outCartProductV1 = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	slug: z.string().nullish(),
});
const outCartVariantV1 = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	sku: z.string().nullish(),
	unitPrice: outMoney.nullish(),
	compareAtPrice: outMoney.nullish(),
	attributes: outOfferAbstractV1OfferVariantAbstractV1Attributes.nullish(),
	stock: z
		.union([
			outOfferAbstractV1OfferVariantAbstractV1StockLimited,
			outOfferAbstractV1OfferVariantAbstractV1StockUnlimited,
		])
		.nullish(),
	weight: outOfferAbstractV1OfferVariantAbstractV1Weight.nullish(),
	dimensions: outOfferAbstractV1OfferVariantAbstractV1Dimensions.nullish(),
	images: z.array(outImage).nullish(),
	product: outCartProductV1.nullish(),
});
const outCartV1CartItemV1 = z.looseObject({
	variant: outCartVariantV1.nullish(),
	quantity: numeric.nullish(),
});
const outExternalOrderItemV1 = z.looseObject({
	offerId: reference.nullish(),
	variantId: reference.nullish(),
	quantity: numeric.nullish(),
	externalLineItemId: reference.nullish(),
	unitCost: outMoney.nullish(),
	totalCost: outMoney.nullish(),
	itemFulfillmentFee: outMoney.nullish(),
	itemShippingCost: outMoney.nullish(),
	itemTotalCreatorCost: outMoney.nullish(),
});
const outExternalOrderAddressV1 = z.looseObject({
	firstName: z.string().nullish(),
	lastName: z.string().nullish(),
	address1: z.string().nullish(),
	address2: z.string().nullish(),
	city: z.string().nullish(),
	state: z.string().nullish(),
	zip: z.string().nullish(),
	country: z.string().nullish(),
	phone: z.string().nullish(),
	taxIdentificationNumber: z.string().nullish(),
});
const outExternalOrderCostsV1 = z.looseObject({
	fulfillmentFee: outMoney.nullish(),
	manufacturingCost: outMoney.nullish(),
	shippingCost: outMoney.nullish(),
	totalCreatorCost: outMoney.nullish(),
});
const outExternalOrderV1 = z.looseObject({
	orderId: reference.nullish(),
	externalOrderId: reference.nullish(),
	externalSource: z.string().nullish(),
	friendlyId: reference.nullish(),
	status: z.string().nullish(),
	items: z.array(outExternalOrderItemV1).nullish(),
	shippingAddress: outExternalOrderAddressV1.nullish(),
	costs: outExternalOrderCostsV1.nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const inExternalOrderItemRequest = z.strictObject({
	variantId: identifier,
	quantity: z.union([z.string(), z.number()]),
});
const inExternalOrderAddressRequest = z.strictObject({
	firstName: z.string(),
	lastName: z.string(),
	address1: z.string(),
	address2: z.string().optional(),
	city: z.string(),
	state: z.string().optional(),
	zip: z.string(),
	country: z.string(),
	phone: z.string().optional(),
	taxIdentificationNumber: z.string().optional(),
});
const inValidateExternalOrderRequest = z.strictObject({
	items: z.array(inExternalOrderItemRequest),
	shippingAddress: inExternalOrderAddressRequest,
});
const outValidationErrorDto = z.looseObject({
	code: z.string().nullish(),
	field: z.string().nullish(),
	message: z.string().nullish(),
});
const outDeliveryEstimateDto = z.looseObject({
	minDate: z.string().nullish(),
	maxDate: z.string().nullish(),
});
const outValidateExternalOrderResponse = z.looseObject({
	valid: z.boolean().nullish(),
	errors: z.array(outValidationErrorDto).nullish(),
	estimatedCosts: outExternalOrderCostsV1.nullish(),
	estimatedDelivery: outDeliveryEstimateDto.nullish(),
});
const inExternalOrderItemWithIdRequest = z.strictObject({
	variantId: identifier,
	quantity: z.number().int(),
	externalLineItemId: identifier.optional(),
});
const inCreateExternalOrderRequest = z.strictObject({
	externalOrderId: identifier,
	externalSource: z.string(),
	items: z.array(inExternalOrderItemWithIdRequest),
	shippingAddress: inExternalOrderAddressRequest,
	billingAddress: inExternalOrderAddressRequest,
	customerEmail: z.string().optional(),
	metadata: z.record(z.string(), z.string()).optional(),
	taxOverride: z.enum(['COLLECT', 'SKIP']).optional(),
	taxOverrideReason: z.string().optional(),
});
const outNotCancellableReasonV1 = z.looseObject({
	code: z.string().nullish(),
	message: z.string().nullish(),
});
const outFulfillmentCancellationInfoV1 = z.looseObject({
	fulfillmentId: reference.nullish(),
	status: z.string().nullish(),
	cancellable: z.boolean().nullish(),
	cancellableWithForce: z.boolean().nullish(),
	notCancellableReason: z.string().nullish(),
	itemCount: numeric.nullish(),
	provider: z.string().nullish(),
});
const outExternalOrderCancellationSummaryV1 = z.looseObject({
	externalOrderId: reference.nullish(),
	externalSource: z.string().nullish(),
	fourthwallOrderId: reference.nullish(),
	cancellable: z.boolean().nullish(),
	notCancellableReason: outNotCancellableReasonV1.nullish(),
	fulfillments: z.array(outFulfillmentCancellationInfoV1).nullish(),
	cancellableItemCount: numeric.nullish(),
	notCancellableItemCount: numeric.nullish(),
});
const inCancelExternalOrderRequest = z.strictObject({
	reason: z.string(),
	forceCancel: z.boolean(),
});
const outCancelledFulfillmentInfoV1 = z.looseObject({
	fulfillmentId: reference.nullish(),
	previousStatus: z.string().nullish(),
	provider: z.string().nullish(),
	itemCount: numeric.nullish(),
});
const outSkippedFulfillmentInfoV1 = z.looseObject({
	fulfillmentId: reference.nullish(),
	status: z.string().nullish(),
	reason: z.string().nullish(),
	itemCount: numeric.nullish(),
});
const outCancelExternalOrderResponseV1 = z.looseObject({
	externalOrderId: reference.nullish(),
	externalSource: z.string().nullish(),
	fourthwallOrderId: reference.nullish(),
	status: z.string().nullish(),
	cancelledFulfillments: z.array(outCancelledFulfillmentInfoV1).nullish(),
	skippedFulfillments: z.array(outSkippedFulfillmentInfoV1).nullish(),
});
const outPromotionShopDiscountTypeV1FixedAmount = z.looseObject({
	type: z.string().nullish(),
	money: outMoney.nullish(),
	freeShipping: z.boolean().nullish(),
});
const outPromotionShopDiscountTypeV1FreeProductsAutoAddedFreeProduct =
	z.looseObject({
		variantId: reference.nullish(),
		quantity: numeric.nullish(),
	});
const outPromotionShopDiscountTypeV1FreeProductsTypeAutoAdded = z.looseObject({
	type: z.string().nullish(),
	products: z
		.array(outPromotionShopDiscountTypeV1FreeProductsAutoAddedFreeProduct)
		.nullish(),
});
const outPromotionShopDiscountTypeV1FreeProductsManuallyAddedFreeProduct =
	z.looseObject({
		availableVariantIds: z.array(z.string()).nullish(),
		quantity: numeric.nullish(),
	});
const outPromotionShopDiscountTypeV1FreeProductsTypeManuallyAdded =
	z.looseObject({
		type: z.string().nullish(),
		products: z
			.array(outPromotionShopDiscountTypeV1FreeProductsManuallyAddedFreeProduct)
			.nullish(),
	});
const outPromotionShopDiscountTypeV1FreeProducts = z.looseObject({
	type: z.string().nullish(),
	freeProductsType: z
		.union([
			outPromotionShopDiscountTypeV1FreeProductsTypeAutoAdded,
			outPromotionShopDiscountTypeV1FreeProductsTypeManuallyAdded,
		])
		.nullish(),
	freeShipping: z.boolean().nullish(),
});
const outPromotionShopDiscountTypeV1FreeShipping = z.looseObject({
	type: z.string().nullish(),
	lowestOnly: z.boolean().nullish(),
});
const outPromotionShopDiscountTypeV1Percentage = z.looseObject({
	type: z.string().nullish(),
	percentage: numeric.nullish(),
	shippingOption: z.string().nullish(),
});
const outPromotionRequirementsV1Shop = z.looseObject({
	minimumOrderValue: outMoney.nullish(),
});
const outPromotionLimitsV1 = z.looseObject({
	maximumUsesNumber: numeric.nullish(),
	oneUsePerCustomer: z.boolean().nullish(),
});
const outPromotionShopAppliesToV1EntireOrder = z.looseObject({
	type: z.string().nullish(),
});
const outPromotionShopAppliesToV1EntireOrderWithExcludedProducts =
	z.looseObject({
		type: z.string().nullish(),
		excludedProducts: z.array(z.string()).nullish(),
	});
const outPromotionShopAppliesToV1SelectedProducts = z.looseObject({
	type: z.string().nullish(),
	products: z.array(z.string()).nullish(),
	oncePerOrder: z.boolean().nullish(),
});
const outAutoApplyingShopPromotionV1 = z.looseObject({
	type: z.string().nullish(),
	id: reference.nullish(),
	title: z.string().nullish(),
	code: z.string().nullish(),
	discount: z
		.union([
			outPromotionShopDiscountTypeV1FixedAmount,
			outPromotionShopDiscountTypeV1FreeProducts,
			outPromotionShopDiscountTypeV1FreeShipping,
			outPromotionShopDiscountTypeV1Percentage,
		])
		.nullish(),
	status: z.string().nullish(),
	requirements: outPromotionRequirementsV1Shop.nullish(),
	usageCount: numeric.nullish(),
	limits: outPromotionLimitsV1.nullish(),
	appliesTo: z
		.union([
			outPromotionShopAppliesToV1EntireOrder,
			outPromotionShopAppliesToV1EntireOrderWithExcludedProducts,
			outPromotionShopAppliesToV1SelectedProducts,
		])
		.nullish(),
});
const outMultiPromoSubCodeV1 = z.looseObject({
	id: reference.nullish(),
	code: z.string().nullish(),
	usageCount: numeric.nullish(),
	status: z.string().nullish(),
});
const outPromotionMembershipsDiscountTypeV1Percentage = z.looseObject({
	type: z.string().nullish(),
	percentage: numeric.nullish(),
});
const outPromotionRequirementsV1Memberships = z.looseObject({
	newMembersOnly: z.boolean().nullish(),
});
const outPromotionMembershipsSubscriptionTypeAppliesToV1AllMembers =
	z.looseObject({ type: z.string().nullish() });
const outPromotionMembershipsSubscriptionTypeAppliesToV1AnnualMembersOnly =
	z.looseObject({ type: z.string().nullish() });
const outPromotionMembershipsSubscriptionTypeAppliesToV1MonthlyMembersOnly =
	z.looseObject({ type: z.string().nullish() });
const outPromotionMembershipsTiersAppliesToV1AllTiers = z.looseObject({
	type: z.string().nullish(),
});
const outPromotionMembershipsTiersAppliesToV1SelectedTiers = z.looseObject({
	type: z.string().nullish(),
	tiersIds: z.array(z.string()).nullish(),
});
const outMultiMembershipsPromotionV1 = z.looseObject({
	type: z.string().nullish(),
	id: reference.nullish(),
	title: z.string().nullish(),
	codes: z.array(outMultiPromoSubCodeV1).nullish(),
	discount: outPromotionMembershipsDiscountTypeV1Percentage.nullish(),
	status: z.string().nullish(),
	requirements: outPromotionRequirementsV1Memberships.nullish(),
	usageCount: numeric.nullish(),
	subscriptionType: z
		.union([
			outPromotionMembershipsSubscriptionTypeAppliesToV1AllMembers,
			outPromotionMembershipsSubscriptionTypeAppliesToV1AnnualMembersOnly,
			outPromotionMembershipsSubscriptionTypeAppliesToV1MonthlyMembersOnly,
		])
		.nullish(),
	tiers: z
		.union([
			outPromotionMembershipsTiersAppliesToV1AllTiers,
			outPromotionMembershipsTiersAppliesToV1SelectedTiers,
		])
		.nullish(),
});
const outMultiShopPromotionV1 = z.looseObject({
	type: z.string().nullish(),
	id: reference.nullish(),
	title: z.string().nullish(),
	codes: z.array(outMultiPromoSubCodeV1).nullish(),
	discount: z
		.union([
			outPromotionShopDiscountTypeV1FixedAmount,
			outPromotionShopDiscountTypeV1FreeProducts,
			outPromotionShopDiscountTypeV1FreeShipping,
			outPromotionShopDiscountTypeV1Percentage,
		])
		.nullish(),
	status: z.string().nullish(),
	requirements: outPromotionRequirementsV1Shop.nullish(),
	limits: outPromotionLimitsV1.nullish(),
	usageCount: numeric.nullish(),
	appliesTo: z
		.union([
			outPromotionShopAppliesToV1EntireOrder,
			outPromotionShopAppliesToV1EntireOrderWithExcludedProducts,
			outPromotionShopAppliesToV1SelectedProducts,
		])
		.nullish(),
});
const outSingleMembershipsPromotionV1 = z.looseObject({
	type: z.string().nullish(),
	id: reference.nullish(),
	code: z.string().nullish(),
	discount: outPromotionMembershipsDiscountTypeV1Percentage.nullish(),
	status: z.string().nullish(),
	requirements: outPromotionRequirementsV1Memberships.nullish(),
	usageCount: numeric.nullish(),
	subscriptionType: z
		.union([
			outPromotionMembershipsSubscriptionTypeAppliesToV1AllMembers,
			outPromotionMembershipsSubscriptionTypeAppliesToV1AnnualMembersOnly,
			outPromotionMembershipsSubscriptionTypeAppliesToV1MonthlyMembersOnly,
		])
		.nullish(),
	tiers: z
		.union([
			outPromotionMembershipsTiersAppliesToV1AllTiers,
			outPromotionMembershipsTiersAppliesToV1SelectedTiers,
		])
		.nullish(),
});
const outSingleShopPromotionV1 = z.looseObject({
	type: z.string().nullish(),
	id: reference.nullish(),
	code: z.string().nullish(),
	discount: z
		.union([
			outPromotionShopDiscountTypeV1FixedAmount,
			outPromotionShopDiscountTypeV1FreeProducts,
			outPromotionShopDiscountTypeV1FreeShipping,
			outPromotionShopDiscountTypeV1Percentage,
		])
		.nullish(),
	status: z.string().nullish(),
	requirements: outPromotionRequirementsV1Shop.nullish(),
	usageCount: numeric.nullish(),
	limits: outPromotionLimitsV1.nullish(),
	appliesTo: z
		.union([
			outPromotionShopAppliesToV1EntireOrder,
			outPromotionShopAppliesToV1EntireOrderWithExcludedProducts,
			outPromotionShopAppliesToV1SelectedProducts,
		])
		.nullish(),
});
const inOpenApiPromotionDiscountTypeMembershipsPercentage = z.strictObject({
	type: z.literal('PERCENTAGE'),
	percentage: z.number(),
});
const inOpenApiPromotionRequirementsMemberships = z.strictObject({
	newMembersOnly: z.boolean(),
});
const inOpenApiPromotionMembershipSubscriptionTypeAppliesToAllMembers =
	z.strictObject({ type: z.literal('ALL') });
const inOpenApiPromotionMembershipSubscriptionTypeAppliesToAnnualMembersOnly =
	z.strictObject({ type: z.literal('ANNUAL') });
const inOpenApiPromotionMembershipSubscriptionTypeAppliesToMonthlyMembersOnly =
	z.strictObject({ type: z.literal('MONTHLY') });
const inOpenApiPromotionMembershipTiersAppliesToAllTiers = z.strictObject({
	type: z.literal('ALL'),
});
const inOpenApiPromotionMembershipTiersAppliesToSelectedTiers = z.strictObject({
	type: z.literal('SELECTED'),
	ids: z.array(identifier),
});
const inMEMBERSHIPSMULTI = z.strictObject({
	type: z.literal('MEMBERSHIPS_MULTI'),
	codes: z.array(z.string()),
	discount: inOpenApiPromotionDiscountTypeMembershipsPercentage,
	requirements: inOpenApiPromotionRequirementsMemberships.optional(),
	subscriptionType: z
		.union([
			inOpenApiPromotionMembershipSubscriptionTypeAppliesToAllMembers,
			inOpenApiPromotionMembershipSubscriptionTypeAppliesToAnnualMembersOnly,
			inOpenApiPromotionMembershipSubscriptionTypeAppliesToMonthlyMembersOnly,
		])
		.optional(),
	tiers: z
		.union([
			inOpenApiPromotionMembershipTiersAppliesToAllTiers,
			inOpenApiPromotionMembershipTiersAppliesToSelectedTiers,
		])
		.optional(),
});
const inMEMBERSHIPSSINGLE = z.strictObject({
	type: z.literal('MEMBERSHIPS_SINGLE'),
	code: z.string(),
	discount: inOpenApiPromotionDiscountTypeMembershipsPercentage,
	requirements: inOpenApiPromotionRequirementsMemberships.optional(),
	subscriptionType: z
		.union([
			inOpenApiPromotionMembershipSubscriptionTypeAppliesToAllMembers,
			inOpenApiPromotionMembershipSubscriptionTypeAppliesToAnnualMembersOnly,
			inOpenApiPromotionMembershipSubscriptionTypeAppliesToMonthlyMembersOnly,
		])
		.optional(),
	tiers: z
		.union([
			inOpenApiPromotionMembershipTiersAppliesToAllTiers,
			inOpenApiPromotionMembershipTiersAppliesToSelectedTiers,
		])
		.optional(),
});
const inMoney = z.strictObject({
	value: z.number().optional(),
	currency: z.string().optional(),
});
const inOpenApiPromotionDiscountTypeShopFixedAmount = z.strictObject({
	type: z.literal('FLAT_RATE'),
	money: inMoney,
	freeShipping: z.boolean(),
});
const inOpenApiPromotionDiscountTypeShopFreeShipping = z.strictObject({
	type: z.literal('FREE_SHIPPING'),
});
const inOpenApiPromotionDiscountTypeShopPercentage = z.strictObject({
	type: z.literal('PERCENTAGE'),
	percentage: z.number(),
	shipping: z.enum(['Excluded', 'Included', 'FreeLowestOnly', 'Free']),
});
const inOpenApiPromotionRequirementsShop = z.strictObject({
	minimumOrderValue: inMoney.optional(),
});
const inOpenApiPromotionSelectedProducts = z.strictObject({
	productIds: z.array(z.string()),
	oncePerOrder: z.boolean().optional(),
});
const inOpenApiPromotionLimits = z.strictObject({
	maximumUse: z.number().int().optional(),
	oneUsePerCustomer: z.boolean(),
});
const inSHOPMULTI = z.strictObject({
	type: z.literal('SHOP_MULTI'),
	codes: z.array(z.string()),
	discount: z.union([
		inOpenApiPromotionDiscountTypeShopFixedAmount,
		inOpenApiPromotionDiscountTypeShopFreeShipping,
		inOpenApiPromotionDiscountTypeShopPercentage,
	]),
	requirements: inOpenApiPromotionRequirementsShop.optional(),
	appliesToProducts: inOpenApiPromotionSelectedProducts.optional(),
	limits: inOpenApiPromotionLimits.optional(),
});
const inSHOPSINGLE = z.strictObject({
	type: z.literal('SHOP_SINGLE'),
	code: z.string(),
	discount: z.union([
		inOpenApiPromotionDiscountTypeShopFixedAmount,
		inOpenApiPromotionDiscountTypeShopFreeShipping,
		inOpenApiPromotionDiscountTypeShopPercentage,
	]),
	requirements: inOpenApiPromotionRequirementsShop.optional(),
	appliesToProducts: inOpenApiPromotionSelectedProducts.optional(),
	limits: inOpenApiPromotionLimits.optional(),
});
const inOpenApiUpdatePromotionAppliesToEntireOrder = z.strictObject({
	type: z.string(),
});
const inOpenApiUpdatePromotionAppliesToSelectedProducts = z.strictObject({
	productIds: z.array(z.string()),
	oncePerOrder: z.boolean().optional(),
});
const inOpenApiUpdatePromotionRequest = z.strictObject({
	limits: inOpenApiPromotionLimits.optional(),
	requirements: inOpenApiPromotionRequirementsShop.optional(),
	appliesTo: z
		.union([
			inOpenApiUpdatePromotionAppliesToEntireOrder,
			inOpenApiUpdatePromotionAppliesToSelectedProducts,
		])
		.optional(),
	status: z.enum(['LIVE', 'ENDED']).optional(),
});
const outDonationV1Amounts = z.looseObject({ total: outMoney.nullish() });
const outDonationV1 = z.looseObject({
	id: reference.nullish(),
	shopId: reference.nullish(),
	status: z.string().nullish(),
	email: z.string().nullish(),
	username: z.string().nullish(),
	message: z.string().nullish(),
	amounts: outDonationV1Amounts.nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const outKudosSupporterV1 = z.looseObject({
	email: z.string().nullish(),
	fullName: z.string().nullish(),
});
const outKudosProductV1 = z.looseObject({
	title: z.string().nullish(),
	thumbnailUrl: z.string().nullish(),
});
const outKudosMoneyV1 = z.looseObject({
	amount: numeric.nullish(),
	currency: z.string().nullish(),
});
const outKudosOrderV1 = z.looseObject({
	id: reference.nullish(),
	orderId: reference.nullish(),
	supporter: outKudosSupporterV1.nullish(),
	products: z.array(outKudosProductV1).nullish(),
	message: z.string().nullish(),
	total: outKudosMoneyV1.nullish(),
	state: z.string().nullish(),
	createdAt: z.string().nullish(),
});
const outThankYouContributionSupporter = z.looseObject({
	email: z.string().nullish(),
	username: z.string().nullish(),
	message: z.string().nullish(),
});
const outThankYouContributionDonation = z.looseObject({
	type: z.string().nullish(),
	id: reference.nullish(),
	shopId: reference.nullish(),
	supporter: outThankYouContributionSupporter.nullish(),
});
const outThankYouContributionGiftPurchase = z.looseObject({
	type: z.string().nullish(),
	id: reference.nullish(),
	shopId: reference.nullish(),
	supporter: outThankYouContributionSupporter.nullish(),
});
const outThankYouContributionMembership = z.looseObject({
	type: z.string().nullish(),
	id: reference.nullish(),
	shopId: reference.nullish(),
	supporter: outThankYouContributionSupporter.nullish(),
});
const outThankYouContributionOrder = z.looseObject({
	type: z.string().nullish(),
	id: reference.nullish(),
	shopId: reference.nullish(),
	supporter: outThankYouContributionSupporter.nullish(),
});
const outThankYouV1 = z.looseObject({
	id: reference.nullish(),
	mediaUrl: z.string().nullish(),
	contribution: z
		.union([
			outThankYouContributionDonation,
			outThankYouContributionGiftPurchase,
			outThankYouContributionMembership,
			outThankYouContributionOrder,
		])
		.nullish(),
});
const outMailingListEntryV1 = z.looseObject({
	id: reference.nullish(),
	email: z.string().nullish(),
});
const outShippingPolicyXResponseAllCreator = z.looseObject({
	type: z.string().nullish(),
});
const outShippingPolicyXResponseAllWinner = z.looseObject({
	type: z.string().nullish(),
});
const outShippingPolicyXResponseMaxCreator = z.looseObject({
	type: z.string().nullish(),
	max: numeric.nullish(),
});
const outProductsPolicyXResponseAllProducts = z.looseObject({
	type: z.string().nullish(),
});
const outProductsPolicyXResponseExcludedProducts = z.looseObject({
	type: z.string().nullish(),
	offerIds: z.array(z.string()).nullish(),
});
const outProductsPolicyXResponseSelectedProducts = z.looseObject({
	type: z.string().nullish(),
	offerIds: z.array(z.string()).nullish(),
});
const outGiftingConfigXResponse = z.looseObject({
	enabled: z.boolean().nullish(),
	entryTimeLimitSeconds: numeric.nullish(),
	shipping: z
		.union([
			outShippingPolicyXResponseAllCreator,
			outShippingPolicyXResponseAllWinner,
			outShippingPolicyXResponseMaxCreator,
		])
		.nullish(),
	products: z
		.union([
			outProductsPolicyXResponseAllProducts,
			outProductsPolicyXResponseExcludedProducts,
			outProductsPolicyXResponseSelectedProducts,
		])
		.nullish(),
	platform: z.string().nullish(),
});
const inShippingPolicyXRequestAllCreator = z.strictObject({
	type: z.literal('ALL_CREATOR'),
});
const inShippingPolicyXRequestAllWinner = z.strictObject({
	type: z.literal('ALL_WINNER'),
});
const inShippingPolicyXRequestMaxCreator = z.strictObject({
	type: z.literal('MAX_CREATOR'),
	max: z.number(),
});
const inProductsPolicyXRequestAllProducts = z.strictObject({
	type: z.literal('ALL'),
});
const inProductsPolicyXRequestExcludedProducts = z.strictObject({
	type: z.literal('EXCLUDED'),
	offerIds: z.array(z.string()),
});
const inProductsPolicyXRequestSelectedProducts = z.strictObject({
	type: z.literal('SELECTED'),
	offerIds: z.array(z.string()),
});
const inUpdateGiftingConfigXRequest = z.strictObject({
	enabled: z.boolean(),
	entryTimeLimitSeconds: z.number().int(),
	shipping: z.union([
		inShippingPolicyXRequestAllCreator,
		inShippingPolicyXRequestAllWinner,
		inShippingPolicyXRequestMaxCreator,
	]),
	products: z.union([
		inProductsPolicyXRequestAllProducts,
		inProductsPolicyXRequestExcludedProducts,
		inProductsPolicyXRequestSelectedProducts,
	]),
});
const inCreateGiftingCheckoutV1Request = z.strictObject({
	offerId: identifier,
	quantity: z.number().int(),
	currency: z
		.enum([
			'USD',
			'EUR',
			'CAD',
			'GBP',
			'AUD',
			'NZD',
			'SEK',
			'NOK',
			'DKK',
			'PLN',
			'INR',
			'JPY',
			'MYR',
			'SGD',
			'MXN',
			'BRL',
			'CHF',
		])
		.optional(),
});
const outGiftingCheckoutV1 = z.looseObject({
	checkoutId: reference.nullish(),
	checkoutUrl: z.string().nullish(),
});
const outOfferAbstractV1OfferGiftPurchaseV1 = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	slug: z.string().nullish(),
	description: z.string().nullish(),
	primaryImage: outImage.nullish(),
});
const outGiftDraftV1Amounts = z.looseObject({
	subtotal: outMoney.nullish(),
	total: outMoney.nullish(),
});
const outGiftDraftV1Winner = z.looseObject({
	email: z.string().nullish(),
	username: z.string().nullish(),
	selectedAt: z.string().nullish(),
	redeemUri: z.string().nullish(),
});
const outGiftDraftV1GiftAvailable = z.looseObject({
	id: reference.nullish(),
	status: z.string().nullish(),
	winner: outGiftDraftV1Winner.nullish(),
});
const outGiftDraftV1GiftCancelled = z.looseObject({
	id: reference.nullish(),
	status: z.string().nullish(),
	winner: outGiftDraftV1Winner.nullish(),
});
const outGiftDraftV1GiftChangedToGiftCard = z.looseObject({
	id: reference.nullish(),
	status: z.string().nullish(),
	giftCardId: reference.nullish(),
	winner: outGiftDraftV1Winner.nullish(),
});
const outGiftDraftV1GiftChangedToPromotion = z.looseObject({
	id: reference.nullish(),
	status: z.string().nullish(),
	promotionId: reference.nullish(),
	winner: outGiftDraftV1Winner.nullish(),
});
const outGiftDraftV1GiftRedeemed = z.looseObject({
	id: reference.nullish(),
	status: z.string().nullish(),
	orderId: reference.nullish(),
	orderFriendlyId: reference.nullish(),
	winner: outGiftDraftV1Winner.nullish(),
});
const outGiftDraftV1 = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	giveawayId: reference.nullish(),
	giveawayFriendlyId: reference.nullish(),
	shopId: reference.nullish(),
	offer: outOfferAbstractV1OfferGiftPurchaseV1.nullish(),
	amounts: outGiftDraftV1Amounts.nullish(),
	email: z.string().nullish(),
	username: z.string().nullish(),
	message: z.string().nullish(),
	gifts: z
		.array(
			z.union([
				outGiftDraftV1GiftAvailable,
				outGiftDraftV1GiftCancelled,
				outGiftDraftV1GiftChangedToGiftCard,
				outGiftDraftV1GiftChangedToPromotion,
				outGiftDraftV1GiftRedeemed,
			]),
		)
		.nullish(),
	createdAt: z.string().nullish(),
	durationSeconds: numeric.nullish(),
});
const inDrawFinishedRequestParticipantTwitch = z.strictObject({
	service: z.string(),
	userId: identifier,
	userName: z.string(),
});
const inDrawFinishedRequest = z.strictObject({
	participants: z.array(inDrawFinishedRequestParticipantTwitch),
});
const outGiftPurchaseV1Amounts = z.looseObject({
	subtotal: outMoney.nullish(),
	tax: outMoney.nullish(),
	total: outMoney.nullish(),
	profit: outMoney.nullish(),
	prepaidShipping: outMoney.nullish(),
});
const outGiftPurchaseV1Winner = z.looseObject({
	email: z.string().nullish(),
	username: z.string().nullish(),
	selectedAt: z.string().nullish(),
});
const outGiftPurchaseV1GiftAvailable = z.looseObject({
	status: z.string().nullish(),
	id: reference.nullish(),
	winner: outGiftPurchaseV1Winner.nullish(),
});
const outGiftPurchaseV1GiftCancelled = z.looseObject({
	status: z.string().nullish(),
	id: reference.nullish(),
	winner: outGiftPurchaseV1Winner.nullish(),
});
const outGiftPurchaseV1GiftChangedToPromotion = z.looseObject({
	status: z.string().nullish(),
	id: reference.nullish(),
	promotionId: reference.nullish(),
	winner: outGiftPurchaseV1Winner.nullish(),
});
const outGiftPurchaseV1GiftRedeemed = z.looseObject({
	status: z.string().nullish(),
	id: reference.nullish(),
	orderId: reference.nullish(),
	orderFriendlyId: reference.nullish(),
	winner: outGiftPurchaseV1Winner.nullish(),
});
const outGiftPurchaseV1 = z.looseObject({
	id: reference.nullish(),
	friendlyId: reference.nullish(),
	shopId: reference.nullish(),
	offer: outOfferAbstractV1OfferGiftPurchaseV1.nullish(),
	amounts: outGiftPurchaseV1Amounts.nullish(),
	email: z.string().nullish(),
	username: z.string().nullish(),
	message: z.string().nullish(),
	quantity: numeric.nullish(),
	gifts: z
		.array(
			z.union([
				outGiftPurchaseV1GiftAvailable,
				outGiftPurchaseV1GiftCancelled,
				outGiftPurchaseV1GiftChangedToPromotion,
				outGiftPurchaseV1GiftRedeemed,
			]),
		)
		.nullish(),
	createdAt: z.string().nullish(),
});
const outStreamingStatusV1ServiceTwitch = z.looseObject({
	type: z.string().nullish(),
	status: z.string().nullish(),
	broadcasterId: reference.nullish(),
	broadcasterLogin: z.string().nullish(),
	thumbnailUrl: z.string().nullish(),
});
const outStreamingStatusV1 = z.looseObject({
	shopId: reference.nullish(),
	services: z.array(outStreamingStatusV1ServiceTwitch).nullish(),
});
const inStreamingStartedRequestServiceTwitch = z.strictObject({
	type: z.string(),
	broadcasterId: identifier,
	broadcasterLogin: z.string(),
	thumbnailUrl: z.string().optional(),
});
const inStreamingStartedRequest = z.strictObject({
	services: z.array(inStreamingStartedRequestServiceTwitch),
});
const inStreamingEndedRequest = z.strictObject({
	services: z.array(z.enum(['TWITCH'])),
});
const inOpenApiGiveawayEndpointCreateGiveawayXRequest = z.strictObject({
	offerId: identifier,
	quantity: z.number().int(),
	username: z.string().optional(),
	message: z.string().optional(),
});
const outOpenApiGiveawayEndpointCreateGiveawayXResponse = z.looseObject({
	id: reference.nullish(),
	friendlyId: reference.nullish(),
	drawIds: z.array(z.string()).nullish(),
});
const inOpenApiGiveawayEndpointFinishGiveawayRequestParticipant =
	z.strictObject({ userId: identifier, userName: z.string() });
const inOpenApiGiveawayEndpointFinishGiveawayRequest = z.strictObject({
	participants: z.array(
		inOpenApiGiveawayEndpointFinishGiveawayRequestParticipant,
	),
});
const inOpenApiGiveawayEndpointCreateGiveawayCheckoutXRequest = z.strictObject({
	heading: z.string(),
	description: z.string(),
	iconUrl: z.string(),
	buttonText: z.string(),
	disabled: z.boolean().optional(),
});
const outGiveawayPackagesV1GiveawayPackage = z.looseObject({
	packageId: reference.nullish(),
	createdAt: z.string().nullish(),
});
const outGiveawayPackagesV1 = z.looseObject({
	packages: z.array(outGiveawayPackagesV1GiveawayPackage).nullish(),
});
const outGiveawayLinksV1GiveawayLinkV1Available = z.looseObject({
	status: z.string().nullish(),
	id: reference.nullish(),
	link: z.string().nullish(),
	productId: reference.nullish(),
	createdAt: z.string().nullish(),
});
const outGiveawayLinksV1GiveawayLinkV1Cancelled = z.looseObject({
	status: z.string().nullish(),
	id: reference.nullish(),
	link: z.string().nullish(),
	productId: reference.nullish(),
	createdAt: z.string().nullish(),
	cancelledAt: z.string().nullish(),
});
const outGiveawayLinksV1GiveawayLinkV1Redeemed = z.looseObject({
	status: z.string().nullish(),
	id: reference.nullish(),
	link: z.string().nullish(),
	productId: reference.nullish(),
	createdAt: z.string().nullish(),
	redeemedAt: z.string().nullish(),
});
const outGiveawayLinksV1 = z.looseObject({
	packageId: reference.nullish(),
	giveawayLinks: z
		.array(
			z.union([
				outGiveawayLinksV1GiveawayLinkV1Available,
				outGiveawayLinksV1GiveawayLinkV1Cancelled,
				outGiveawayLinksV1GiveawayLinkV1Redeemed,
			]),
		)
		.nullish(),
});
const inCreateGiveawayLinksV1Request = z.strictObject({
	productId: identifier,
	number: z.number().int(),
});
const outSampleBalanceV1 = z.looseObject({
	balance: z.string().nullish(),
	balanceWithIncentive: z.string().nullish(),
	currency: z.string().nullish(),
});
const inSampleCheckoutItemV1 = z.strictObject({
	variantId: identifier,
	quantity: z.number().int(),
});
const inSampleCheckoutRequestV1 = z.strictObject({
	items: z.array(inSampleCheckoutItemV1),
	challengeDefinitionId: identifier.optional(),
});
const outSampleCheckoutResponseV1 = z.looseObject({
	checkoutPath: z.string().nullish(),
});
const outReportColumnV1 = z.looseObject({
	key: z.string().nullish(),
	type: z.string().nullish(),
	label: z.string().nullish(),
});
const outReportDefinitionV1 = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	columns: z.array(outReportColumnV1).nullish(),
	availablePrecisions: z.array(z.string()).nullish(),
});
const outReportDataV1 = z.looseObject({
	reportId: reference.nullish(),
	columns: z.array(z.string()).nullish(),
	rows: z.array(z.record(z.string(), z.json())).nullish(),
	summary: z.json().nullish(),
});
const outWebhookConfigurationV1 = z.looseObject({
	id: reference.nullish(),
	url: z.string().nullish(),
	allowedTypes: z.array(z.string()).nullish(),
	apiVersion: z.string().nullish(),
});
const outWebhookEventV1 = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	apiVersion: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	body: z.string().nullish(),
	testMode: z.boolean().nullish(),
	state: z.string().nullish(),
	error: z.string().nullish(),
	url: z.string().nullish(),
});
const outMembershipResponseV1MemberTier = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	billingCycle: z.string().nullish(),
	askForShippingAddress: z.boolean().nullish(),
});
const outMembershipResponseV1MemberStateActive = z.looseObject({
	type: z.string().nullish(),
	subscribedAt: z.string().nullish(),
	freeTrialEndsAt: z.string().nullish(),
});
const outMembershipResponseV1MemberStateExpiring = z.looseObject({
	type: z.string().nullish(),
	subscribedAt: z.string().nullish(),
	expiresAt: z.string().nullish(),
	freeTrialEndsAt: z.string().nullish(),
});
const outMembershipResponseV1MemberStateNone = z.looseObject({
	type: z.string().nullish(),
});
const outMembershipResponseV1MemberStatePastDue = z.looseObject({
	type: z.string().nullish(),
	subscribedAt: z.string().nullish(),
	previousPeriodEnd: z.string().nullish(),
});
const outMembershipResponseV1MemberStateFormer = z.looseObject({
	type: z.string().nullish(),
	subscribedAt: z.string().nullish(),
	expiredAt: z.string().nullish(),
});
const outMembershipResponseV1MemberBadgesBadge = z.looseObject({
	id: reference.nullish(),
	emojiIcon: z.string().nullish(),
	icon: z
		.union([
			z.looseObject({
				type: z.string().nullish(),
				emojiIcon: z.string().nullish(),
			}),
			z.looseObject({ type: z.string().nullish(), url: z.string().nullish() }),
		])
		.nullish(),
	text: z.string().nullish(),
	textColor: z.string().nullish(),
	backgroundColor: z.string().nullish(),
	borderColor: z.string().nullish(),
	assignedAt: z.string().nullish(),
	minimal: z.boolean().nullish(),
});
const outMembershipResponseV1MemberAddressesShipping = z.looseObject({
	name: z.string().nullish(),
	address1: z.string().nullish(),
	address2: z.string().nullish(),
	city: z.string().nullish(),
	state: z.string().nullish(),
	zip: z.string().nullish(),
	country: z.string().nullish(),
	phone: z.string().nullish(),
	vatId: reference.nullish(),
});
const outMembershipResponseV1MemberCreatorNotes = z.looseObject({
	note: z.string().nullish(),
});
const outMembershipResponseV1Member = z.looseObject({
	id: reference.nullish(),
	nickname: z.string().nullish(),
	email: z.string().nullish(),
	avatarUrl: z.string().nullish(),
	tier: outMembershipResponseV1MemberTier.nullish(),
	state: z
		.union([
			outMembershipResponseV1MemberStateActive,
			outMembershipResponseV1MemberStateExpiring,
			outMembershipResponseV1MemberStateNone,
			outMembershipResponseV1MemberStatePastDue,
			outMembershipResponseV1MemberStateFormer,
		])
		.nullish(),
	joinedAt: z.string().nullish(),
	accountOrigin: z.string().nullish(),
	shadowBanned: z.boolean().nullish(),
	conversationId: reference.nullish(),
	cancelRequest: z
		.union([
			z.looseObject({
				type: z.string().nullish(),
				subscriptionCurrentPeriodEnd: z.string().nullish(),
			}),
			z.looseObject({
				type: z.string().nullish(),
				reason: z.string().nullish(),
			}),
		])
		.nullish(),
	badges: z.array(outMembershipResponseV1MemberBadgesBadge).nullish(),
	wantsToReceiveBenefits: z.boolean().nullish(),
	shippingAddress: outMembershipResponseV1MemberAddressesShipping.nullish(),
	creatorNotes: outMembershipResponseV1MemberCreatorNotes.nullish(),
	analyticsTags: z.array(z.string()).nullish(),
	fakeSubscription: z.looseObject({ since: z.string().nullish() }).nullish(),
});
const outMembershipResponseV1Pagination = z.looseObject({
	pages: numeric.nullish(),
	limit: numeric.nullish(),
	page: numeric.nullish(),
	total: numeric.nullish(),
});
const outMembershipResponseV1Members = z.looseObject({
	members: z.array(outMembershipResponseV1Member).nullish(),
	pagination: outMembershipResponseV1Pagination.nullish(),
});
const outMembershipResponseV2TiersPaid = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	position: numeric.nullish(),
	status: z.string().nullish(),
	image: z
		.looseObject({
			url: z.string().nullish(),
			thumbnailUrl: z.string().nullish(),
		})
		.nullish(),
	statistics: z.looseObject({ membersCount: numeric.nullish() }).nullish(),
	pricesAutomaticallyConverted: z.boolean().nullish(),
	askForShippingAddress: z.boolean().nullish(),
	variants: z
		.looseObject({
			monthly: z
				.looseObject({
					amounts: z
						.looseObject({
							usd: z
								.looseObject({
									amount: numeric.nullish(),
									locked: z.boolean().nullish(),
									setAt: z.string().nullish(),
								})
								.nullish(),
							eur: z
								.looseObject({
									amount: numeric.nullish(),
									locked: z.boolean().nullish(),
									setAt: z.string().nullish(),
								})
								.nullish(),
							gbp: z
								.looseObject({
									amount: numeric.nullish(),
									locked: z.boolean().nullish(),
									setAt: z.string().nullish(),
								})
								.nullish(),
							cad: z
								.looseObject({
									amount: numeric.nullish(),
									locked: z.boolean().nullish(),
									setAt: z.string().nullish(),
								})
								.nullish(),
							aud: z
								.looseObject({
									amount: numeric.nullish(),
									locked: z.boolean().nullish(),
									setAt: z.string().nullish(),
								})
								.nullish(),
							nzd: z
								.looseObject({
									amount: numeric.nullish(),
									locked: z.boolean().nullish(),
									setAt: z.string().nullish(),
								})
								.nullish(),
							sek: z
								.looseObject({
									amount: numeric.nullish(),
									locked: z.boolean().nullish(),
									setAt: z.string().nullish(),
								})
								.nullish(),
							nok: z
								.looseObject({
									amount: z.json().nullish(),
									locked: z.boolean().nullish(),
									setAt: z.string().nullish(),
								})
								.nullish(),
							dkk: z
								.looseObject({
									amount: numeric.nullish(),
									locked: z.boolean().nullish(),
									setAt: z.string().nullish(),
								})
								.nullish(),
							pln: z
								.looseObject({
									amount: numeric.nullish(),
									locked: z.boolean().nullish(),
									setAt: z.string().nullish(),
								})
								.nullish(),
							jpy: z
								.looseObject({
									amount: numeric.nullish(),
									locked: z.boolean().nullish(),
									setAt: z.string().nullish(),
								})
								.nullish(),
							myr: z
								.looseObject({
									amount: numeric.nullish(),
									locked: z.boolean().nullish(),
									setAt: z.string().nullish(),
								})
								.nullish(),
							sgd: z
								.looseObject({
									amount: numeric.nullish(),
									locked: z.boolean().nullish(),
									setAt: z.string().nullish(),
								})
								.nullish(),
							mxn: z
								.looseObject({
									amount: numeric.nullish(),
									locked: z.boolean().nullish(),
									setAt: z.string().nullish(),
								})
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			annual: z
				.looseObject({
					amounts: z
						.looseObject({
							usd: z
								.looseObject({
									amount: numeric.nullish(),
									locked: z.boolean().nullish(),
									setAt: z.string().nullish(),
								})
								.nullish(),
							eur: z
								.looseObject({
									amount: numeric.nullish(),
									locked: z.boolean().nullish(),
									setAt: z.string().nullish(),
								})
								.nullish(),
							gbp: z
								.looseObject({
									amount: numeric.nullish(),
									locked: z.boolean().nullish(),
									setAt: z.string().nullish(),
								})
								.nullish(),
							cad: z
								.looseObject({
									amount: numeric.nullish(),
									locked: z.boolean().nullish(),
									setAt: z.string().nullish(),
								})
								.nullish(),
							aud: z
								.looseObject({
									amount: numeric.nullish(),
									locked: z.boolean().nullish(),
									setAt: z.string().nullish(),
								})
								.nullish(),
							nzd: z
								.looseObject({
									amount: numeric.nullish(),
									locked: z.boolean().nullish(),
									setAt: z.string().nullish(),
								})
								.nullish(),
							sek: z
								.looseObject({
									amount: numeric.nullish(),
									locked: z.boolean().nullish(),
									setAt: z.string().nullish(),
								})
								.nullish(),
							nok: z
								.looseObject({
									amount: z.json().nullish(),
									locked: z.boolean().nullish(),
									setAt: z.string().nullish(),
								})
								.nullish(),
							dkk: z
								.looseObject({
									amount: numeric.nullish(),
									locked: z.boolean().nullish(),
									setAt: z.string().nullish(),
								})
								.nullish(),
							pln: z
								.looseObject({
									amount: numeric.nullish(),
									locked: z.boolean().nullish(),
									setAt: z.string().nullish(),
								})
								.nullish(),
							jpy: z
								.looseObject({
									amount: numeric.nullish(),
									locked: z.boolean().nullish(),
									setAt: z.string().nullish(),
								})
								.nullish(),
							myr: z
								.looseObject({
									amount: numeric.nullish(),
									locked: z.boolean().nullish(),
									setAt: z.string().nullish(),
								})
								.nullish(),
							sgd: z
								.looseObject({
									amount: numeric.nullish(),
									locked: z.boolean().nullish(),
									setAt: z.string().nullish(),
								})
								.nullish(),
							mxn: z
								.looseObject({
									amount: numeric.nullish(),
									locked: z.boolean().nullish(),
									setAt: z.string().nullish(),
								})
								.nullish(),
						})
						.nullish(),
					constantDiscountPercentageOff: numeric.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	discount: z
		.looseObject({
			percentOff: z
				.looseObject({ monthly: numeric.nullish(), annual: numeric.nullish() })
				.nullish(),
			timeLimited: z
				.looseObject({
					startTime: z.string().nullish(),
					endTime: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	freeTrial: z.boolean().nullish(),
	mobileWlaEnabled: z.boolean().nullish(),
});
const outMembershipResponseV2TiersPaidCollection = z.looseObject({
	tiers: z.array(outMembershipResponseV2TiersPaid).nullish(),
});
const outMembershipResponseCommonId = z.looseObject({
	id: reference.nullish(),
});
const outMembershipResponseV1FeedPostNotificationEnabled = z.looseObject({
	type: z.string().nullish(),
});
const outMembershipResponseV1FeedPostNotificationDisabled = z.looseObject({
	type: z.string().nullish(),
});
const outMembershipResponseV1FeedPostStatuses = z.looseObject({
	resources: z.string().nullish(),
	post: z.string().nullish(),
	schedule: z.string().nullish(),
});
const outMembershipResponseV1FeedPostComments = z.looseObject({
	count: numeric.nullish(),
});
const outMembershipResponseV1FeedPostLikes = z.looseObject({
	count: numeric.nullish(),
});
const outMembershipResponseV1FeedPostPurchaseData = z.looseObject({
	purchasesCount: numeric.nullish(),
});
const outMembershipResponseV1FeedPostFileResource = z.looseObject({
	type: z.string().nullish(),
	resourceId: reference.nullish(),
	filename: z.string().nullish(),
	contentType: z.string().nullish(),
	byteSize: numeric.nullish(),
	position: numeric.nullish(),
	downloadsCount: numeric.nullish(),
});
const outMembershipResponseV1FeedPostText = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	title: z.string().nullish(),
	description: z.string().nullish(),
	preview: z.string().nullish(),
	liveAt: z.string().nullish(),
	path: z.string().nullish(),
	access: z
		.looseObject({
			tiers: z.array(outMembershipResponseCommonId).nullish(),
			type: z.string().nullish(),
			price: numeric.nullish(),
		})
		.nullish(),
	notifications: z
		.union([
			outMembershipResponseV1FeedPostNotificationEnabled,
			outMembershipResponseV1FeedPostNotificationDisabled,
		])
		.nullish(),
	tags: z.array(outMembershipResponseCommonId).nullish(),
	statuses: outMembershipResponseV1FeedPostStatuses.nullish(),
	comments: outMembershipResponseV1FeedPostComments.nullish(),
	likes: outMembershipResponseV1FeedPostLikes.nullish(),
	purchaseData: outMembershipResponseV1FeedPostPurchaseData.nullish(),
	fileResources: z.array(outMembershipResponseV1FeedPostFileResource).nullish(),
	replacesPost: z.looseObject({ id: reference.nullish() }).nullish(),
	pinnedAt: z.string().nullish(),
	displayOnFeed: z.boolean().nullish(),
});
const outMembershipResponseV1FeedPostPollOption = z.looseObject({
	title: z.string().nullish(),
	votes: z
		.looseObject({ amount: numeric.nullish(), percentage: numeric.nullish() })
		.nullish(),
});
const outMembershipResponseV1FeedPostPoll = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	title: z.string().nullish(),
	description: z.string().nullish(),
	preview: z.string().nullish(),
	liveAt: z.string().nullish(),
	finishedAt: z.string().nullish(),
	path: z.string().nullish(),
	access: z
		.looseObject({
			tiers: z.array(outMembershipResponseCommonId).nullish(),
			type: z.string().nullish(),
			price: numeric.nullish(),
		})
		.nullish(),
	notifications: z
		.union([
			outMembershipResponseV1FeedPostNotificationEnabled,
			outMembershipResponseV1FeedPostNotificationDisabled,
		])
		.nullish(),
	tags: z.array(outMembershipResponseCommonId).nullish(),
	statuses: outMembershipResponseV1FeedPostStatuses.nullish(),
	options: z.array(outMembershipResponseV1FeedPostPollOption).nullish(),
	votesAmount: numeric.nullish(),
	comments: outMembershipResponseV1FeedPostComments.nullish(),
	likes: outMembershipResponseV1FeedPostLikes.nullish(),
	purchaseData: outMembershipResponseV1FeedPostPurchaseData.nullish(),
	fileResources: z.array(outMembershipResponseV1FeedPostFileResource).nullish(),
	replacesPost: z.looseObject({ id: reference.nullish() }).nullish(),
	pinnedAt: z.string().nullish(),
	displayOnFeed: z.boolean().nullish(),
});
const outMembershipResponseV1FeedPostImageCustom = z.looseObject({
	type: z.string().nullish(),
	thumbnailUrl: z.string().nullish(),
	url: z.string().nullish(),
});
const outMembershipResponseV1FeedPostAudio = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	title: z.string().nullish(),
	description: z.string().nullish(),
	preview: z.string().nullish(),
	liveAt: z.string().nullish(),
	path: z.string().nullish(),
	access: z
		.looseObject({
			tiers: z.array(outMembershipResponseCommonId).nullish(),
			type: z.string().nullish(),
			price: numeric.nullish(),
		})
		.nullish(),
	notifications: z
		.union([
			outMembershipResponseV1FeedPostNotificationEnabled,
			outMembershipResponseV1FeedPostNotificationDisabled,
		])
		.nullish(),
	tags: z.array(outMembershipResponseCommonId).nullish(),
	mediaUrl: z.string().nullish(),
	image: outMembershipResponseV1FeedPostImageCustom.nullish(),
	statuses: outMembershipResponseV1FeedPostStatuses.nullish(),
	comments: outMembershipResponseV1FeedPostComments.nullish(),
	likes: outMembershipResponseV1FeedPostLikes.nullish(),
	purchaseData: outMembershipResponseV1FeedPostPurchaseData.nullish(),
	fileResources: z.array(outMembershipResponseV1FeedPostFileResource).nullish(),
	replacesPost: z.looseObject({ id: reference.nullish() }).nullish(),
	pinnedAt: z.string().nullish(),
	displayOnFeed: z.boolean().nullish(),
	previewClip: z
		.looseObject({
			startSeconds: numeric.nullish(),
			endSeconds: numeric.nullish(),
			status: z.string().nullish(),
		})
		.nullish(),
});
const outMembershipResponseV1FeedPostImageMux = z.looseObject({
	type: z.string().nullish(),
	thumbnailUrl: z.string().nullish(),
	url: z.string().nullish(),
});
const outMembershipResponseV1FeedPostImageNone = z.looseObject({
	type: z.string().nullish(),
});
const outMembershipResponseV1FeedPostVideo = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	title: z.string().nullish(),
	description: z.string().nullish(),
	preview: z.string().nullish(),
	liveAt: z.string().nullish(),
	path: z.string().nullish(),
	access: z
		.looseObject({
			tiers: z.array(outMembershipResponseCommonId).nullish(),
			type: z.string().nullish(),
			price: numeric.nullish(),
		})
		.nullish(),
	notifications: z
		.union([
			outMembershipResponseV1FeedPostNotificationEnabled,
			outMembershipResponseV1FeedPostNotificationDisabled,
		])
		.nullish(),
	tags: z.array(outMembershipResponseCommonId).nullish(),
	mediaUrl: z.string().nullish(),
	storyboardUrl: z.string().nullish(),
	image: z
		.union([
			outMembershipResponseV1FeedPostImageCustom,
			outMembershipResponseV1FeedPostImageMux,
			outMembershipResponseV1FeedPostImageNone,
		])
		.nullish(),
	statuses: outMembershipResponseV1FeedPostStatuses.nullish(),
	comments: outMembershipResponseV1FeedPostComments.nullish(),
	likes: outMembershipResponseV1FeedPostLikes.nullish(),
	purchaseData: outMembershipResponseV1FeedPostPurchaseData.nullish(),
	customSubtitles: z
		.looseObject({
			filename: z.string().nullish(),
			uploadedAt: z.string().nullish(),
		})
		.nullish(),
	autoGeneratedSubtitles: z
		.looseObject({ url: z.string().nullish() })
		.nullish(),
	countryRestrictions: z.array(z.string()).nullish(),
	fileResources: z.array(outMembershipResponseV1FeedPostFileResource).nullish(),
	replacesPost: z.looseObject({ id: reference.nullish() }).nullish(),
	pinnedAt: z.string().nullish(),
	displayOnFeed: z.boolean().nullish(),
	previewClip: z
		.looseObject({
			startSeconds: numeric.nullish(),
			endSeconds: numeric.nullish(),
			status: z.string().nullish(),
		})
		.nullish(),
	updatedAt: z.string().nullish(),
});
const outMembershipResponseV1FeedPostComponentsVideoEmbedYoutube =
	z.looseObject({
		type: z.string().nullish(),
		videoId: reference.nullish(),
		url: z.string().nullish(),
	});
const outMembershipResponseV1FeedPostComponentsVideoEmbedStreamable =
	z.looseObject({
		type: z.string().nullish(),
		videoId: reference.nullish(),
		url: z.string().nullish(),
	});
const outMembershipResponseV1FeedPostComponentsVideoEmbedVimeo = z.looseObject({
	type: z.string().nullish(),
	videoId: reference.nullish(),
	url: z.string().nullish(),
});
const outMembershipResponseV1FeedPostVideoEmbed = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	title: z.string().nullish(),
	description: z.string().nullish(),
	preview: z.string().nullish(),
	liveAt: z.string().nullish(),
	path: z.string().nullish(),
	access: z
		.looseObject({
			tiers: z.array(outMembershipResponseCommonId).nullish(),
			type: z.string().nullish(),
			price: numeric.nullish(),
		})
		.nullish(),
	notifications: z
		.union([
			outMembershipResponseV1FeedPostNotificationEnabled,
			outMembershipResponseV1FeedPostNotificationDisabled,
		])
		.nullish(),
	tags: z.array(outMembershipResponseCommonId).nullish(),
	embed: z
		.union([
			outMembershipResponseV1FeedPostComponentsVideoEmbedYoutube,
			outMembershipResponseV1FeedPostComponentsVideoEmbedStreamable,
			outMembershipResponseV1FeedPostComponentsVideoEmbedVimeo,
		])
		.nullish(),
	image: z
		.union([
			outMembershipResponseV1FeedPostImageCustom,
			outMembershipResponseV1FeedPostImageNone,
		])
		.nullish(),
	statuses: outMembershipResponseV1FeedPostStatuses.nullish(),
	comments: outMembershipResponseV1FeedPostComments.nullish(),
	likes: outMembershipResponseV1FeedPostLikes.nullish(),
	purchaseData: outMembershipResponseV1FeedPostPurchaseData.nullish(),
	fileResources: z.array(outMembershipResponseV1FeedPostFileResource).nullish(),
	replacesPost: z.looseObject({ id: reference.nullish() }).nullish(),
	pinnedAt: z.string().nullish(),
	displayOnFeed: z.boolean().nullish(),
	updatedAt: z.string().nullish(),
});
const outMembershipResponseV1FeedPostImageResourceWithPosition = z.looseObject({
	type: z.string().nullish(),
	resourceId: reference.nullish(),
	position: numeric.nullish(),
});
const outMembershipResponseV1FeedPostImage = z.looseObject({
	id: reference.nullish(),
	type: z.string().nullish(),
	title: z.string().nullish(),
	description: z.string().nullish(),
	preview: z.string().nullish(),
	liveAt: z.string().nullish(),
	path: z.string().nullish(),
	access: z
		.looseObject({
			tiers: z.array(outMembershipResponseCommonId).nullish(),
			type: z.string().nullish(),
			price: numeric.nullish(),
		})
		.nullish(),
	notifications: z
		.union([
			outMembershipResponseV1FeedPostNotificationEnabled,
			outMembershipResponseV1FeedPostNotificationDisabled,
		])
		.nullish(),
	tags: z.array(outMembershipResponseCommonId).nullish(),
	imageResources: z
		.array(outMembershipResponseV1FeedPostImageResourceWithPosition)
		.nullish(),
	image: outMembershipResponseV1FeedPostImageCustom.nullish(),
	statuses: outMembershipResponseV1FeedPostStatuses.nullish(),
	comments: outMembershipResponseV1FeedPostComments.nullish(),
	likes: outMembershipResponseV1FeedPostLikes.nullish(),
	purchaseData: outMembershipResponseV1FeedPostPurchaseData.nullish(),
	fileResources: z.array(outMembershipResponseV1FeedPostFileResource).nullish(),
	replacesPost: z.looseObject({ id: reference.nullish() }).nullish(),
	pinnedAt: z.string().nullish(),
	displayOnFeed: z.boolean().nullish(),
});
const inMembershipRequestCommonId = z.strictObject({ id: identifier });
const outMembershipResponseV1FeedPostTextCreate = z.looseObject({
	type: z.string().nullish(),
	action: z.string().nullish(),
	postId: reference.nullish(),
});
const outMembershipResponseV1FeedPostTextUpdate = z.looseObject({
	type: z.string().nullish(),
	action: z.string().nullish(),
	postId: reference.nullish(),
});
const outMembershipResponseV1FeedPostPollCreate = z.looseObject({
	type: z.string().nullish(),
	action: z.string().nullish(),
	postId: reference.nullish(),
});
const outMembershipResponseV1FeedPostPollUpdate = z.looseObject({
	type: z.string().nullish(),
	action: z.string().nullish(),
	postId: reference.nullish(),
});
const outMembershipResponseV1FeedPostVideoEmbedCreate = z.looseObject({
	type: z.string().nullish(),
	action: z.string().nullish(),
	imageDirectUploadData: z
		.looseObject({
			uploadUrl: z.string().nullish(),
			headers: z
				.looseObject({
					'content-MD5': z.string().nullish(),
					'content-Disposition': z.string().nullish(),
					'cache-Control': z.string().nullish(),
					'x-goog-content-length-range': z.string().nullish(),
				})
				.nullish(),
			signedId: reference.nullish(),
		})
		.nullish(),
	postId: reference.nullish(),
});
const outMembershipResponseV1FeedPostVideoEmbedUpdate = z.looseObject({
	type: z.string().nullish(),
	action: z.string().nullish(),
	imageDirectUploadData: z
		.looseObject({
			uploadUrl: z.string().nullish(),
			headers: z
				.looseObject({
					'content-MD5': z.string().nullish(),
					'content-Disposition': z.string().nullish(),
					'cache-Control': z.string().nullish(),
					'x-goog-content-length-range': z.string().nullish(),
				})
				.nullish(),
			signedId: reference.nullish(),
		})
		.nullish(),
	postId: reference.nullish(),
});
const outMembershipResponseV2PostAudioCreate = z.looseObject({
	type: z.string().nullish(),
	action: z.string().nullish(),
	postId: reference.nullish(),
	audioDirectUploadData: z
		.looseObject({ uploadUrl: z.string().nullish() })
		.nullish(),
});
const outMembershipResponseV2PostAudioUpdate = z.looseObject({
	type: z.string().nullish(),
	action: z.string().nullish(),
	postId: reference.nullish(),
	audioDirectUploadData: z
		.looseObject({ uploadUrl: z.string().nullish() })
		.nullish(),
});
const outMembershipResponseV2PostVideoCreate = z.looseObject({
	type: z.string().nullish(),
	action: z.string().nullish(),
	postId: reference.nullish(),
	videoDirectUploadData: z
		.looseObject({ uploadUrl: z.string().nullish() })
		.nullish(),
});
const outMembershipResponseV2PostVideoUpdate = z.looseObject({
	type: z.string().nullish(),
	action: z.string().nullish(),
	postId: reference.nullish(),
	videoDirectUploadData: z
		.looseObject({ uploadUrl: z.string().nullish() })
		.nullish(),
});
const outMembershipResponseV1TagPostWithPosts = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	postsCount: numeric.nullish(),
	thumbnail: z.looseObject({ url: z.string().nullish() }).nullish(),
});
const outMembershipResponseV1TagPosts = z.looseObject({
	tags: z.array(outMembershipResponseV1TagPostWithPosts).nullish(),
	pagination: outMembershipResponseV1Pagination.nullish(),
});
const outMembershipResponseV1TagPostWithPostsIds = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	postsIds: z.array(numeric).nullish(),
	thumbnail: z.looseObject({ url: z.string().nullish() }).nullish(),
});
const outMembershipResponseV2SeriesPost = z.looseObject({
	id: reference.nullish(),
	title: z.string().nullish(),
	description: z.string().nullish(),
	postsType: z.string().nullish(),
	coverImage: z.looseObject({ url: z.string().nullish() }).nullish(),
	thumbnail: z.looseObject({ url: z.string().nullish() }).nullish(),
	episodesCount: numeric.nullish(),
	postsIds: z.array(numeric).nullish(),
});
const outMembershipResponseV2Pagination = z.looseObject({
	pages: numeric.nullish(),
	limit: numeric.nullish(),
	page: numeric.nullish(),
	total: numeric.nullish(),
});
const outMembershipResponseV2SeriesPosts = z.looseObject({
	series: z.array(outMembershipResponseV2SeriesPost).nullish(),
	pagination: outMembershipResponseV2Pagination.nullish(),
});

export const fourthwallEndpointInputSchemas = {
	'shop.get': z.strictObject({}),
	'shop.getContactInfo': z.strictObject({}),
	'shop.getProSubscription': z.strictObject({}),
	'shop.getPublicToken': z.strictObject({}),
	'dns.get': z.strictObject({}),
	'dns.validate': z.strictObject({}),
	'products.list': z.strictObject({
		page: z.number().int().optional(),
		size: z.number().int().optional(),
		search: z.string().optional(),
	}),
	'products.get': z.strictObject({ productId: segment }),
	'products.getInventory': z.strictObject({ productId: segment }),
	'products.create': z.strictObject({
		body: z.union([
			z.strictObject({
				type: z.literal('design'),
				productTemplateId: identifier.optional(),
				regions: z.array(inProductDesignRegionV1).optional(),
				colors: z.array(z.string()).optional(),
				sizes: z.array(z.string()).optional(),
				name: z.string().optional(),
				description: z.string().optional(),
				profitMargin: z.number().optional(),
				publishOnCreate: z.literal(false),
			}),
			z.strictObject({
				type: z.literal('digital'),
				name: z.string(),
				description: z.string(),
				price: z.number(),
				publishOnCreate: z.literal(false),
			}),
			z.strictObject({
				type: z.literal('customization'),
				customizationId: identifier,
				name: z.string().optional(),
				description: z.string().optional(),
				profitMargin: z.number().optional(),
				publishOnCreate: z.literal(false),
			}),
		]),
	}),
	'products.createAndPublish': z.strictObject({
		body: z.union([
			z.strictObject({
				type: z.literal('design'),
				productTemplateId: identifier.optional(),
				regions: z.array(inProductDesignRegionV1).optional(),
				colors: z.array(z.string()).optional(),
				sizes: z.array(z.string()).optional(),
				name: z.string().optional(),
				description: z.string().optional(),
				profitMargin: z.number().optional(),
				publishOnCreate: z.literal(true),
			}),
			z.strictObject({
				type: z.literal('digital'),
				name: z.string(),
				description: z.string(),
				price: z.number(),
				publishOnCreate: z.literal(true),
			}),
			z.strictObject({
				type: z.literal('customization'),
				customizationId: identifier,
				name: z.string().optional(),
				description: z.string().optional(),
				profitMargin: z.number().optional(),
				publishOnCreate: z.literal(true),
			}),
		]),
	}),
	'products.setState': z.strictObject({
		productId: segment,
		body: inUpdateProductStateV1Request,
	}),
	'products.setAvailability': z.strictObject({
		productId: segment,
		body: inOpenApiProductEndpointUpdateOfferAvailabilityV1Request,
	}),
	'products.archive': z.strictObject({ productId: segment }),
	'products.addImages': z.strictObject({
		productId: segment,
		body: inAttachProductImagesRequestV1,
	}),
	'products.removeImages': z.strictObject({
		productId: segment,
		body: inRemoveProductImagesRequestV1,
	}),
	'products.removeDigitalFile': z.strictObject({
		productId: segment,
		body: inOpenApiDigitalProductEndpointRemoveDigitalFileRequestV1,
	}),
	'productTemplates.list': z.strictObject({ page: segment }),
	'productTemplates.get': z.strictObject({ productId: segment }),
	'productTemplates.search': z.strictObject({ query: segment, page: segment }),
	'productTemplates.searchFamilies': z.strictObject({
		query: segment,
		page: segment,
	}),
	'productTemplates.listByCategory': z.strictObject({
		category: segment,
		page: segment,
	}),
	'customizations.create': z.strictObject({
		body: inCreateCustomizationRequestV1,
	}),
	'collections.list': z.strictObject({
		page: z.number().int().optional(),
		size: z.number().int().optional(),
		search: z.string().optional(),
	}),
	'collections.get': z.strictObject({ collectionIdOrSlug: segment }),
	'collections.listProducts': z.strictObject({
		collectionId: segment,
		page: z.number().int().optional(),
		size: z.number().int().optional(),
		status: z
			.enum(['PUBLIC', 'AVAILABLE', 'SOLD_OUT', 'HIDDEN', 'ARCHIVED'])
			.optional(),
	}),
	'collections.create': z.strictObject({ body: inCreateCollectionV1Request }),
	'collections.update': z.strictObject({
		collectionId: segment,
		body: z.strictObject({
			name: z.string().optional(),
			description: z.string().optional(),
		}),
	}),
	'collections.setProducts': z.strictObject({
		collectionId: segment,
		body: inUpdateCollectionProductsV1Request,
	}),
	'collections.setAvailability': z.strictObject({
		collectionId: segment,
		body: inUpdateCollectionAvailabilityV1Request,
	}),
	'orders.list': z.strictObject({
		page: z.number().int().optional(),
		size: z.number().int().optional(),
		email: z.string().optional(),
		createdAfter: z.string().optional(),
		createdBefore: z.string().optional(),
		updatedAfter: z.string().optional(),
		updatedBefore: z.string().optional(),
		status: z
			.array(
				z.enum([
					'CONFIRMED',
					'PARTIALLY_IN_PRODUCTION',
					'IN_PRODUCTION',
					'PARTIALLY_SHIPPED',
					'SHIPPED',
					'PARTIALLY_DELIVERED',
					'DELIVERED',
					'CANCELLED',
					'COMPLETED',
				]),
			)
			.optional(),
	}),
	'orders.get': z.strictObject({ orderId: segment }),
	'orders.getByFriendlyId': z.strictObject({ friendlyId: segment }),
	'orders.markDownloaded': z.strictObject({
		orderId: segment,
		body: inOpenApiOrderEndpointMarkDownloadAsDownloadedRequest,
	}),
	'orders.markDownloadedByFriendlyId': z.strictObject({
		friendlyId: segment,
		body: inOpenApiOrderEndpointMarkDownloadAsDownloadedRequest,
	}),
	'fulfillments.create': z.strictObject({ body: inFulfillmentRequest }),
	'carts.create': z.strictObject({ body: inCreateCartRequestV1 }),
	'carts.get': z.strictObject({ cartId: segment }),
	'externalOrders.list': z.strictObject({
		page: z.number().int().optional(),
		size: z.number().int().optional(),
		externalSource: z.string().optional(),
		externalOrderId: identifier.optional(),
		status: z.array(z.string()).optional(),
		createdAfter: z.string().optional(),
		createdBefore: z.string().optional(),
	}),
	'externalOrders.get': z.strictObject({
		externalSource: segment,
		externalOrderId: segment,
	}),
	'externalOrders.preview': z.strictObject({
		body: inValidateExternalOrderRequest,
	}),
	'externalOrders.create': z.strictObject({
		body: inCreateExternalOrderRequest,
	}),
	'externalOrders.previewCancel': z.strictObject({
		externalSource: segment,
		externalOrderId: segment,
	}),
	'externalOrders.cancel': z.strictObject({
		externalSource: segment,
		externalOrderId: segment,
		body: inCancelExternalOrderRequest,
	}),
	'promotions.list': z.strictObject({
		page: z.number().int().optional(),
		size: z.number().int().optional(),
		codes: z.array(z.string()).optional(),
	}),
	'promotions.get': z.strictObject({ promotionId: segment }),
	'promotions.create': z.strictObject({
		body: z.union([
			inMEMBERSHIPSMULTI,
			inMEMBERSHIPSSINGLE,
			inSHOPMULTI,
			inSHOPSINGLE,
		]),
	}),
	'promotions.update': z.strictObject({
		promotionId: segment,
		body: inOpenApiUpdatePromotionRequest,
	}),
	'donations.list': z.strictObject({
		page: z.number().int().optional(),
		size: z.number().int().optional(),
	}),
	'donations.get': z.strictObject({ donationId: segment }),
	'thankYous.listContributions': z.strictObject({
		page: z.number().int().optional(),
		size: z.number().int().optional(),
		state: z
			.array(z.enum(['WAITING', 'SKIPPED', 'SENT', 'CANCELLED']))
			.optional(),
		search: z.string().optional(),
		minValue: z.number().optional(),
		containsMsg: z.boolean().optional(),
	}),
	'thankYous.get': z.strictObject({ thankYouId: segment }),
	'mailingList.list': z.strictObject({
		page: z.number().int().optional(),
		size: z.number().int().optional(),
	}),
	'gifting.getConfig': z.strictObject({}),
	'gifting.setConfig': z.strictObject({ body: inUpdateGiftingConfigXRequest }),
	'gifting.createCheckout': z.strictObject({
		body: inCreateGiftingCheckoutV1Request,
	}),
	'gifting.getDraw': z.strictObject({ id: segment }),
	'gifting.finishDraw': z.strictObject({
		id: segment,
		body: inDrawFinishedRequest,
	}),
	'gifting.getPurchase': z.strictObject({ giftPurchaseId: segment }),
	'streaming.get': z.strictObject({}),
	'streaming.start': z.strictObject({ body: inStreamingStartedRequest }),
	'streaming.end': z.strictObject({ body: inStreamingEndedRequest }),
	'giveaways.create': z.strictObject({
		body: inOpenApiGiveawayEndpointCreateGiveawayXRequest,
	}),
	'giveaways.finish': z.strictObject({
		id: segment,
		body: inOpenApiGiveawayEndpointFinishGiveawayRequest,
	}),
	'giveaways.setCheckoutOffer': z.strictObject({
		body: inOpenApiGiveawayEndpointCreateGiveawayCheckoutXRequest,
	}),
	'giveaways.disableCheckoutOffer': z.strictObject({}),
	'giveawayLinks.list': z.strictObject({}),
	'giveawayLinks.get': z.strictObject({ packageId: segment }),
	'giveawayLinks.create': z.strictObject({
		body: inCreateGiveawayLinksV1Request,
	}),
	'samples.getBalance': z.strictObject({}),
	'samples.createCheckout': z.strictObject({ body: inSampleCheckoutRequestV1 }),
	'reports.list': z.strictObject({}),
	'reports.get': z.strictObject({
		reportId: segment,
		from: z.string(),
		to: z.string(),
		aggregationTimezone: z.string(),
		aggregationPrecision: z.enum([
			'hour',
			'day',
			'week',
			'month',
			'quarter',
			'year',
			'DAY',
		]),
	}),
	'webhooks.list': z.strictObject({}),
	'webhooks.get': z.strictObject({ webhookConfigurationId: segment }),
	'webhooks.create': z.strictObject({
		body: z.strictObject({
			url: callback,
			allowedTypes: z.array(eventType).min(1),
		}),
	}),
	'webhooks.update': z.strictObject({
		webhookConfigurationId: segment,
		body: z.strictObject({
			url: callback,
			allowedTypes: z.array(eventType).min(1),
		}),
	}),
	'webhooks.delete': z.strictObject({ webhookConfigurationId: segment }),
	'webhookEvents.list': z.strictObject({
		type: z
			.array(
				z.enum([
					'ORDER_PLACED',
					'ORDER_UPDATED',
					'GIFT_PURCHASE',
					'PRODUCT_CREATED',
					'PRODUCT_UPDATED',
					'DONATION',
					'SUBSCRIPTION_PURCHASED',
					'SUBSCRIPTION_EXPIRED',
					'SUBSCRIPTION_CHANGED',
					'NEWSLETTER_SUBSCRIBED',
					'THANK_YOU_SENT',
					'GIFT_DRAW_STARTED',
					'GIFT_DRAW_ENDED',
					'PROMOTION_CREATED',
					'PROMOTION_UPDATED',
					'PROMOTION_STATUS_CHANGED',
					'PLATFORM_APP_DISCONNECTED',
					'MEMBERSHIP_POST_UPSERTED',
					'MEMBERSHIP_SERIES_UPSERTED',
					'MEMBERSHIP_SERIES_DELETED',
					'MEMBERSHIP_TAG_CREATED',
					'MEMBERSHIP_TAG_UPDATED',
					'MEMBERSHIP_TAG_DELETED',
					'MEMBERSHIP_TIER_UPSERTED',
					'MEMBERSHIP_TIER_DELETED',
					'COLLECTION_UPDATED',
					'CART_ABANDONED_1H',
					'CART_ABANDONED_24H',
					'CART_ABANDONED_72H',
				]),
			)
			.optional(),
		page: z.number().int().optional(),
		size: z.number().int().optional(),
	}),
	'webhookEvents.get': z.strictObject({ webhookEventId: segment }),
	'members.list': z.strictObject({
		page: z.number().int().optional(),
		limit: z.number().int().optional(),
		search_query: z.string().optional(),
		tier_ids: z.array(z.number().int().nullable()).optional(),
		intervals: z.array(z.enum(['Month', 'Year']).nullable()).optional(),
		states: z
			.array(
				z
					.enum([
						'Active',
						'Expiring',
						'Former',
						'PastDue',
						'None',
						'FreeTrial',
					])
					.nullable(),
			)
			.optional(),
		member_ids: z.array(z.number().int().nullable()).optional(),
		gifted_by_others: z.boolean().optional(),
	}),
	'members.get': z.strictObject({ id: segment }),
	'members.setAnalyticsTags': z.strictObject({
		member_id: segment,
		body: z.strictObject({ tags: z.array(z.string()) }),
	}),
	'tiers.list': z.strictObject({}),
	'tiers.get': z.strictObject({ id: segment }),
	'tiers.create': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			description: z.string(),
			imageResourceId: identifier.optional(),
			pricesAutomaticallyConverted: z.boolean().optional(),
			askForShippingAddress: z.boolean().optional(),
			monthlyAmounts: z.strictObject({
				usd: z.number().int(),
				eur: z.number().int(),
				gbp: z.number().int(),
				cad: z.number().int(),
				aud: z.number().int(),
				nzd: z.number().int(),
				sek: z.number().int(),
				nok: z.number().int(),
				dkk: z.number().int(),
				pln: z.number().int(),
				jpy: z.number().int(),
				myr: z.number().int(),
				sgd: z.number().int(),
				mxn: z.number().int(),
			}),
			discount: z
				.strictObject({
					percentOff: z.strictObject({
						monthly: z.number().int(),
						annual: z.number().int().optional(),
					}),
					timeLimited: z
						.strictObject({ startDate: z.string(), endDate: z.string() })
						.optional(),
				})
				.optional(),
			freeTrial: z.boolean().optional(),
		}),
	}),
	'tiers.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			name: z.string(),
			description: z.string(),
			imageResource: z.union([
				z.strictObject({ type: z.enum(['New']), id: identifier }),
				z.strictObject({ type: z.enum(['Remove']) }),
				z.strictObject({ type: z.enum(['Keep']) }),
			]),
			pricesAutomaticallyConverted: z.boolean().optional(),
			askForShippingAddress: z.boolean().optional(),
			monthlyAmounts: z.strictObject({
				usd: z.number().int(),
				eur: z.number().int(),
				gbp: z.number().int(),
				cad: z.number().int(),
				aud: z.number().int(),
				nzd: z.number().int(),
				sek: z.number().int(),
				nok: z.number().int(),
				dkk: z.number().int(),
				pln: z.number().int(),
				jpy: z.number().int(),
				myr: z.number().int(),
				sgd: z.number().int(),
				mxn: z.number().int(),
			}),
			discount: z
				.strictObject({
					percentOff: z.strictObject({
						monthly: z.number().int(),
						annual: z.number().int().optional(),
					}),
					timeLimited: z
						.strictObject({ startDate: z.string(), endDate: z.string() })
						.optional(),
				})
				.optional(),
			freeTrial: z.boolean().optional(),
		}),
	}),
	'posts.list': z.strictObject({
		page: z.number().int().optional(),
		limit: z.number().int().optional(),
		search_query: z.string().optional(),
		types: z
			.array(z.enum(['Text', 'Poll', 'Image', 'Audio', 'Video']).nullable())
			.optional(),
		ids: z.array(z.number().int().nullable()).optional(),
		state: z.enum(['Published', 'Scheduled', 'All', 'Draft']),
		tags_ids: z.array(z.number().int().nullable()).optional(),
	}),
	'posts.get': z.strictObject({ id: segment }),
	'posts.draftText': z.strictObject({
		body: z.strictObject({
			attributes: z.strictObject({
				core: z.strictObject({
					title: z.string(),
					description: z.string().optional(),
					preview: z.string().nullable().optional(),
					liveAt: z.string().optional(),
					draft: z.literal(true),
					tags: z.array(z.string()).optional(),
					displayOnFeed: z.boolean().optional(),
				}),
			}),
			access: z.strictObject({
				type: z.enum([
					'MembersOnly',
					'Plans',
					'Public',
					'FreeMembers',
					'FreeAndPaidMembers',
					'Paid',
					'PaidAndPaidMembers',
					'PaidAndTiers',
				]),
				tiers: z.array(inMembershipRequestCommonId).optional(),
				price: z.number().int().optional(),
			}),
			fileResources: z
				.array(z.strictObject({ id: identifier, position: z.number().int() }))
				.optional(),
			notifications: z.strictObject({ enabled: z.literal(false) }),
			replacePostId: identifier.optional(),
		}),
	}),
	'posts.createText': z.strictObject({
		body: z.strictObject({
			attributes: z.strictObject({
				core: z.strictObject({
					title: z.string(),
					description: z.string().optional(),
					preview: z.string().nullable().optional(),
					liveAt: z.string().optional(),
					draft: z.boolean().optional(),
					tags: z.array(z.string()).optional(),
					displayOnFeed: z.boolean().optional(),
				}),
			}),
			access: z.strictObject({
				type: z.enum([
					'MembersOnly',
					'Plans',
					'Public',
					'FreeMembers',
					'FreeAndPaidMembers',
					'Paid',
					'PaidAndPaidMembers',
					'PaidAndTiers',
				]),
				tiers: z.array(inMembershipRequestCommonId).optional(),
				price: z.number().int().optional(),
			}),
			fileResources: z
				.array(z.strictObject({ id: identifier, position: z.number().int() }))
				.optional(),
			notifications: z.strictObject({ enabled: z.boolean() }),
			replacePostId: identifier.optional(),
		}),
	}),
	'posts.updateText': z.strictObject({
		id: segment,
		body: z.strictObject({
			attributes: z.strictObject({
				core: z.strictObject({
					title: z.string(),
					description: z.string().optional(),
					preview: z.string().nullable().optional(),
					liveAt: z.string().optional(),
					draft: z.boolean().optional(),
					tags: z.array(z.string()).optional(),
					displayOnFeed: z.boolean().optional(),
				}),
			}),
			access: z.strictObject({
				type: z.enum([
					'MembersOnly',
					'Plans',
					'Public',
					'FreeMembers',
					'FreeAndPaidMembers',
					'Paid',
					'PaidAndPaidMembers',
					'PaidAndTiers',
				]),
				tiers: z.array(inMembershipRequestCommonId).optional(),
				price: z.number().int().optional(),
			}),
			fileResources: z
				.array(z.strictObject({ id: identifier, position: z.number().int() }))
				.optional(),
			notifications: z.strictObject({ enabled: z.boolean() }),
		}),
	}),
	'posts.draftPoll': z.strictObject({
		body: z.strictObject({
			attributes: z.strictObject({
				core: z.strictObject({
					title: z.string(),
					description: z.string().optional(),
					preview: z.string().nullable().optional(),
					liveAt: z.string().optional(),
					draft: z.literal(true),
					tags: z.array(z.string()).optional(),
					displayOnFeed: z.boolean().optional(),
				}),
			}),
			access: z.strictObject({
				type: z.enum([
					'MembersOnly',
					'Plans',
					'Public',
					'FreeMembers',
					'FreeAndPaidMembers',
					'Paid',
					'PaidAndPaidMembers',
					'PaidAndTiers',
				]),
				tiers: z.array(inMembershipRequestCommonId).optional(),
				price: z.number().int().optional(),
			}),
			fileResources: z
				.array(z.strictObject({ id: identifier, position: z.number().int() }))
				.optional(),
			notifications: z.strictObject({ enabled: z.literal(false) }),
			options: z.array(z.string()),
			poll_length: z.strictObject({
				days: z.number().int(),
				hours: z.number().int(),
				minutes: z.number().int(),
			}),
			replacePostId: identifier.optional(),
		}),
	}),
	'posts.createPoll': z.strictObject({
		body: z.strictObject({
			attributes: z.strictObject({
				core: z.strictObject({
					title: z.string(),
					description: z.string().optional(),
					preview: z.string().nullable().optional(),
					liveAt: z.string().optional(),
					draft: z.boolean().optional(),
					tags: z.array(z.string()).optional(),
					displayOnFeed: z.boolean().optional(),
				}),
			}),
			access: z.strictObject({
				type: z.enum([
					'MembersOnly',
					'Plans',
					'Public',
					'FreeMembers',
					'FreeAndPaidMembers',
					'Paid',
					'PaidAndPaidMembers',
					'PaidAndTiers',
				]),
				tiers: z.array(inMembershipRequestCommonId).optional(),
				price: z.number().int().optional(),
			}),
			fileResources: z
				.array(z.strictObject({ id: identifier, position: z.number().int() }))
				.optional(),
			notifications: z.strictObject({ enabled: z.boolean() }),
			options: z.array(z.string()),
			poll_length: z.strictObject({
				days: z.number().int(),
				hours: z.number().int(),
				minutes: z.number().int(),
			}),
			replacePostId: identifier.optional(),
		}),
	}),
	'posts.updatePoll': z.strictObject({
		id: segment,
		body: z.strictObject({
			attributes: z.strictObject({
				core: z.strictObject({
					title: z.string(),
					description: z.string().optional(),
					preview: z.string().nullable().optional(),
					liveAt: z.string().optional(),
					draft: z.boolean().optional(),
					tags: z.array(z.string()).optional(),
					displayOnFeed: z.boolean().optional(),
				}),
			}),
			access: z.strictObject({
				type: z.enum([
					'MembersOnly',
					'Plans',
					'Public',
					'FreeMembers',
					'FreeAndPaidMembers',
					'Paid',
					'PaidAndPaidMembers',
					'PaidAndTiers',
				]),
				tiers: z.array(inMembershipRequestCommonId).optional(),
				price: z.number().int().optional(),
			}),
			fileResources: z
				.array(z.strictObject({ id: identifier, position: z.number().int() }))
				.optional(),
			notifications: z.strictObject({ enabled: z.boolean() }),
			options: z.array(z.string()).optional(),
			poll_length: z
				.strictObject({
					days: z.number().int(),
					hours: z.number().int(),
					minutes: z.number().int(),
				})
				.optional(),
		}),
	}),
	'posts.draftImage': z.strictObject({
		body: z.strictObject({
			post: z.strictObject({
				title: z.string(),
				description: z.string().optional(),
				preview: z.string().nullable().optional(),
				liveAt: z.string().optional(),
				draft: z.literal(true),
				tags: z.array(z.string()).optional(),
				displayOnFeed: z.boolean().optional(),
			}),
			imageResources: z.array(
				z.strictObject({ id: identifier, position: z.number().int() }),
			),
			access: z.strictObject({
				type: z.enum([
					'MembersOnly',
					'Plans',
					'Public',
					'FreeMembers',
					'FreeAndPaidMembers',
					'Paid',
					'PaidAndPaidMembers',
					'PaidAndTiers',
				]),
				tiers: z.array(inMembershipRequestCommonId).optional(),
				price: z.number().int().optional(),
			}),
			fileResources: z
				.array(z.strictObject({ id: identifier, position: z.number().int() }))
				.optional(),
			notifications: z.strictObject({ enabled: z.literal(false) }),
			replacePostId: identifier.optional(),
		}),
	}),
	'posts.createImage': z.strictObject({
		body: z.strictObject({
			post: z.strictObject({
				title: z.string(),
				description: z.string().optional(),
				preview: z.string().nullable().optional(),
				liveAt: z.string().optional(),
				draft: z.boolean().optional(),
				tags: z.array(z.string()).optional(),
				displayOnFeed: z.boolean().optional(),
			}),
			imageResources: z.array(
				z.strictObject({ id: identifier, position: z.number().int() }),
			),
			access: z.strictObject({
				type: z.enum([
					'MembersOnly',
					'Plans',
					'Public',
					'FreeMembers',
					'FreeAndPaidMembers',
					'Paid',
					'PaidAndPaidMembers',
					'PaidAndTiers',
				]),
				tiers: z.array(inMembershipRequestCommonId).optional(),
				price: z.number().int().optional(),
			}),
			fileResources: z
				.array(z.strictObject({ id: identifier, position: z.number().int() }))
				.optional(),
			notifications: z.strictObject({ enabled: z.boolean() }),
			replacePostId: identifier.optional(),
		}),
	}),
	'posts.updateImage': z.strictObject({
		id: segment,
		body: z.strictObject({
			post: z.strictObject({
				title: z.string(),
				description: z.string().optional(),
				preview: z.string().nullable().optional(),
				liveAt: z.string().optional(),
				draft: z.boolean().optional(),
				tags: z.array(z.string()).optional(),
				displayOnFeed: z.boolean().optional(),
			}),
			imageResources: z.array(
				z.strictObject({ id: identifier, position: z.number().int() }),
			),
			access: z.strictObject({
				type: z.enum([
					'MembersOnly',
					'Plans',
					'Public',
					'FreeMembers',
					'FreeAndPaidMembers',
					'Paid',
					'PaidAndPaidMembers',
					'PaidAndTiers',
				]),
				tiers: z.array(inMembershipRequestCommonId).optional(),
				price: z.number().int().optional(),
			}),
			fileResources: z
				.array(z.strictObject({ id: identifier, position: z.number().int() }))
				.optional(),
			notifications: z.strictObject({ enabled: z.boolean() }),
		}),
	}),
	'posts.draftVideoEmbed': z.strictObject({
		body: z.strictObject({
			attributes: z.strictObject({
				core: z.strictObject({
					title: z.string(),
					description: z.string().optional(),
					preview: z.string().nullable().optional(),
					liveAt: z.string().optional(),
					draft: z.literal(true),
					tags: z.array(z.string()).optional(),
					displayOnFeed: z.boolean().optional(),
				}),
				series: z.array(inMembershipRequestCommonId).optional(),
			}),
			access: z.strictObject({
				type: z.enum([
					'MembersOnly',
					'Plans',
					'Public',
					'FreeMembers',
					'FreeAndPaidMembers',
					'Paid',
					'PaidAndPaidMembers',
					'PaidAndTiers',
				]),
				tiers: z.array(inMembershipRequestCommonId).optional(),
				price: z.number().int().optional(),
			}),
			embed: z.strictObject({ url: z.string() }),
			fileResources: z
				.array(z.strictObject({ id: identifier, position: z.number().int() }))
				.optional(),
			notifications: z.strictObject({ enabled: z.literal(false) }),
			imageDirectUploadData: z
				.strictObject({ byteSize: z.number().int(), checksum: z.string() })
				.optional(),
			replacePostId: identifier.optional(),
		}),
	}),
	'posts.createVideoEmbed': z.strictObject({
		body: z.strictObject({
			attributes: z.strictObject({
				core: z.strictObject({
					title: z.string(),
					description: z.string().optional(),
					preview: z.string().nullable().optional(),
					liveAt: z.string().optional(),
					draft: z.boolean().optional(),
					tags: z.array(z.string()).optional(),
					displayOnFeed: z.boolean().optional(),
				}),
				series: z.array(inMembershipRequestCommonId).optional(),
			}),
			access: z.strictObject({
				type: z.enum([
					'MembersOnly',
					'Plans',
					'Public',
					'FreeMembers',
					'FreeAndPaidMembers',
					'Paid',
					'PaidAndPaidMembers',
					'PaidAndTiers',
				]),
				tiers: z.array(inMembershipRequestCommonId).optional(),
				price: z.number().int().optional(),
			}),
			embed: z.strictObject({ url: z.string() }),
			fileResources: z
				.array(z.strictObject({ id: identifier, position: z.number().int() }))
				.optional(),
			notifications: z.strictObject({ enabled: z.boolean() }),
			imageDirectUploadData: z
				.strictObject({ byteSize: z.number().int(), checksum: z.string() })
				.optional(),
			replacePostId: identifier.optional(),
		}),
	}),
	'posts.updateVideoEmbed': z.strictObject({
		id: segment,
		body: z.strictObject({
			attributes: z.strictObject({
				core: z.strictObject({
					title: z.string(),
					description: z.string().optional(),
					preview: z.string().nullable().optional(),
					liveAt: z.string().optional(),
					draft: z.boolean().optional(),
					tags: z.array(z.string()).optional(),
					displayOnFeed: z.boolean().optional(),
				}),
				series: z.array(inMembershipRequestCommonId).optional(),
			}),
			access: z.strictObject({
				type: z.enum([
					'MembersOnly',
					'Plans',
					'Public',
					'FreeMembers',
					'FreeAndPaidMembers',
					'Paid',
					'PaidAndPaidMembers',
					'PaidAndTiers',
				]),
				tiers: z.array(inMembershipRequestCommonId).optional(),
				price: z.number().int().optional(),
			}),
			embed: z.strictObject({ url: z.string() }).optional(),
			fileResources: z
				.array(z.strictObject({ id: identifier, position: z.number().int() }))
				.optional(),
			notifications: z.strictObject({ enabled: z.boolean() }),
			imageDirectUploadData: z
				.strictObject({ byteSize: z.number().int(), checksum: z.string() })
				.optional(),
			remove_thumbnail: z.boolean().optional(),
		}),
	}),
	'posts.draftAudio': z.strictObject({
		body: z.strictObject({
			post: z.strictObject({
				title: z.string(),
				description: z.string().optional(),
				preview: z.string().nullable().optional(),
				liveAt: z.string().optional(),
				draft: z.literal(true),
				tags: z.array(z.string()).optional(),
				displayOnFeed: z.boolean().optional(),
				previewClip: z
					.strictObject({
						startSeconds: z.number().int(),
						endSeconds: z.number().int(),
					})
					.nullable()
					.optional(),
				series: z.array(z.record(z.string(), z.json())).optional(),
			}),
			access: z.strictObject({
				type: z.enum([
					'MembersOnly',
					'Plans',
					'Public',
					'FreeMembers',
					'FreeAndPaidMembers',
					'Paid',
					'PaidAndPaidMembers',
					'PaidAndTiers',
				]),
				tiers: z.array(inMembershipRequestCommonId).optional(),
				price: z.number().int().optional(),
			}),
			fileResources: z
				.array(z.strictObject({ id: identifier, position: z.number().int() }))
				.optional(),
			notifications: z.strictObject({ enabled: z.literal(false) }),
			imageResourceId: identifier,
			mediaUrl: z.string().optional(),
			skipMediaUrlVerification: z.boolean().optional(),
			replacePostId: identifier.optional(),
		}),
	}),
	'posts.createAudio': z.strictObject({
		body: z.strictObject({
			post: z.strictObject({
				title: z.string(),
				description: z.string().optional(),
				preview: z.string().nullable().optional(),
				liveAt: z.string().optional(),
				draft: z.boolean().optional(),
				tags: z.array(z.string()).optional(),
				displayOnFeed: z.boolean().optional(),
				previewClip: z
					.strictObject({
						startSeconds: z.number().int(),
						endSeconds: z.number().int(),
					})
					.nullable()
					.optional(),
				series: z.array(z.record(z.string(), z.json())).optional(),
			}),
			access: z.strictObject({
				type: z.enum([
					'MembersOnly',
					'Plans',
					'Public',
					'FreeMembers',
					'FreeAndPaidMembers',
					'Paid',
					'PaidAndPaidMembers',
					'PaidAndTiers',
				]),
				tiers: z.array(inMembershipRequestCommonId).optional(),
				price: z.number().int().optional(),
			}),
			fileResources: z
				.array(z.strictObject({ id: identifier, position: z.number().int() }))
				.optional(),
			notifications: z.strictObject({ enabled: z.boolean() }),
			imageResourceId: identifier,
			mediaUrl: z.string().optional(),
			skipMediaUrlVerification: z.boolean().optional(),
			replacePostId: identifier.optional(),
		}),
	}),
	'posts.updateAudio': z.strictObject({
		id: segment,
		body: z.strictObject({
			post: z.strictObject({
				title: z.string(),
				description: z.string().optional(),
				preview: z.string().nullable().optional(),
				liveAt: z.string().optional(),
				draft: z.boolean().optional(),
				tags: z.array(z.string()).optional(),
				displayOnFeed: z.boolean().optional(),
				previewClip: z
					.strictObject({
						startSeconds: z.number().int(),
						endSeconds: z.number().int(),
					})
					.nullable()
					.optional(),
				series: z.array(z.record(z.string(), z.json())).optional(),
			}),
			access: z.strictObject({
				type: z.enum([
					'MembersOnly',
					'Plans',
					'Public',
					'FreeMembers',
					'FreeAndPaidMembers',
					'Paid',
					'PaidAndPaidMembers',
					'PaidAndTiers',
				]),
				tiers: z.array(inMembershipRequestCommonId).optional(),
				price: z.number().int().optional(),
			}),
			fileResources: z
				.array(z.strictObject({ id: identifier, position: z.number().int() }))
				.optional(),
			notifications: z.strictObject({ enabled: z.boolean() }),
			imageResource: z.union([
				z.strictObject({ type: z.enum(['New']), id: identifier }),
				z.strictObject({ type: z.enum(['Keep']) }),
			]),
			newMediaDirectUpload: z.boolean().optional(),
			mediaUrl: z.string().optional(),
		}),
	}),
	'posts.draftVideo': z.strictObject({
		body: z.strictObject({
			post: z.strictObject({
				title: z.string(),
				description: z.string().optional(),
				preview: z.string().nullable().optional(),
				liveAt: z.string().optional(),
				draft: z.literal(true),
				tags: z.array(z.string()).optional(),
				displayOnFeed: z.boolean().optional(),
				previewClip: z
					.strictObject({
						startSeconds: z.number().int(),
						endSeconds: z.number().int(),
					})
					.nullable()
					.optional(),
				series: z.array(z.record(z.string(), z.json())).optional(),
				countryRestrictions: z.array(z.string()).optional(),
			}),
			access: z.strictObject({
				type: z.enum([
					'MembersOnly',
					'Plans',
					'Public',
					'FreeMembers',
					'FreeAndPaidMembers',
					'Paid',
					'PaidAndPaidMembers',
					'PaidAndTiers',
				]),
				tiers: z.array(inMembershipRequestCommonId).optional(),
				price: z.number().int().optional(),
			}),
			fileResources: z
				.array(z.strictObject({ id: identifier, position: z.number().int() }))
				.optional(),
			notifications: z.strictObject({ enabled: z.literal(false) }),
			imageResourceId: identifier.optional(),
			subtitlesResourceId: identifier.optional(),
			mediaUrl: z.string().optional(),
			replacePostId: identifier.optional(),
		}),
	}),
	'posts.createVideo': z.strictObject({
		body: z.strictObject({
			post: z.strictObject({
				title: z.string(),
				description: z.string().optional(),
				preview: z.string().nullable().optional(),
				liveAt: z.string().optional(),
				draft: z.boolean().optional(),
				tags: z.array(z.string()).optional(),
				displayOnFeed: z.boolean().optional(),
				previewClip: z
					.strictObject({
						startSeconds: z.number().int(),
						endSeconds: z.number().int(),
					})
					.nullable()
					.optional(),
				series: z.array(z.record(z.string(), z.json())).optional(),
				countryRestrictions: z.array(z.string()).optional(),
			}),
			access: z.strictObject({
				type: z.enum([
					'MembersOnly',
					'Plans',
					'Public',
					'FreeMembers',
					'FreeAndPaidMembers',
					'Paid',
					'PaidAndPaidMembers',
					'PaidAndTiers',
				]),
				tiers: z.array(inMembershipRequestCommonId).optional(),
				price: z.number().int().optional(),
			}),
			fileResources: z
				.array(z.strictObject({ id: identifier, position: z.number().int() }))
				.optional(),
			notifications: z.strictObject({ enabled: z.boolean() }),
			imageResourceId: identifier.optional(),
			subtitlesResourceId: identifier.optional(),
			mediaUrl: z.string().optional(),
			replacePostId: identifier.optional(),
		}),
	}),
	'posts.updateVideo': z.strictObject({
		id: segment,
		body: z.strictObject({
			post: z.strictObject({
				title: z.string(),
				description: z.string().optional(),
				preview: z.string().nullable().optional(),
				liveAt: z.string().optional(),
				draft: z.boolean().optional(),
				tags: z.array(z.string()).optional(),
				displayOnFeed: z.boolean().optional(),
				previewClip: z
					.strictObject({
						startSeconds: z.number().int(),
						endSeconds: z.number().int(),
					})
					.nullable()
					.optional(),
				series: z.array(z.record(z.string(), z.json())).optional(),
				countryRestrictions: z.array(z.string()).optional(),
			}),
			access: z.strictObject({
				type: z.enum([
					'MembersOnly',
					'Plans',
					'Public',
					'FreeMembers',
					'FreeAndPaidMembers',
					'Paid',
					'PaidAndPaidMembers',
					'PaidAndTiers',
				]),
				tiers: z.array(inMembershipRequestCommonId).optional(),
				price: z.number().int().optional(),
			}),
			fileResources: z
				.array(z.strictObject({ id: identifier, position: z.number().int() }))
				.optional(),
			notifications: z.strictObject({ enabled: z.boolean() }),
			imageResource: z.union([
				z.strictObject({ type: z.enum(['New']), id: identifier }),
				z.strictObject({ type: z.enum(['Keep']) }),
				z.strictObject({ type: z.enum(['Remove']) }),
			]),
			subtitlesResource: z.union([
				z.strictObject({ type: z.enum(['New']), id: identifier }),
				z.strictObject({ type: z.enum(['Keep']) }),
				z.strictObject({ type: z.enum(['Remove']) }),
			]),
			newMediaDirectUpload: z.boolean().optional(),
			mediaUrl: z.string().optional(),
		}),
	}),
	'posts.pin': z.strictObject({ post_id: segment }),
	'posts.unpin': z.strictObject({ post_id: segment }),
	'posts.delete': z.strictObject({ id: segment }),
	'postTags.list': z.strictObject({
		page: z.number().int().optional(),
		limit: z.number().int().optional(),
		field: z.string().optional(),
		name: z.string().optional(),
		ids: z.array(z.number().int()).optional(),
	}),
	'postTags.get': z.strictObject({ id: segment }),
	'postTags.create': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			postsIds: z.array(z.number().int()).optional(),
			thumbnailResourceId: identifier.optional(),
		}),
	}),
	'postTags.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			name: z.string(),
			postsIds: z.array(z.number().int()).optional(),
			thumbnailResource: z
				.union([
					z.strictObject({ type: z.enum(['New']), id: identifier }),
					z.strictObject({ type: z.enum(['Remove']) }),
					z.strictObject({ type: z.enum(['Keep']) }),
				])
				.optional(),
		}),
	}),
	'postTags.delete': z.strictObject({ id: segment }),
	'postSeries.list': z.strictObject({
		page: z.number().int(),
		limit: z.number().int(),
		postsType: z.enum(['video', 'audio']).optional(),
	}),
	'postSeries.get': z.strictObject({ id: segment }),
	'postSeries.create': z.strictObject({
		body: z.strictObject({
			title: z.string(),
			postsType: z.enum(['video', 'audio']),
			description: z.string(),
			coverImageResourceId: identifier.optional(),
			thumbnailResourceId: identifier.optional(),
			postsIds: z.array(z.number().int()).optional(),
		}),
	}),
	'postSeries.update': z.strictObject({
		id: segment,
		body: z.strictObject({
			title: z.string(),
			description: z.string(),
			coverImageResource: z.union([
				z.strictObject({ type: z.enum(['New']), id: identifier }),
				z.strictObject({ type: z.enum(['Remove']) }),
				z.strictObject({ type: z.enum(['Keep']) }),
			]),
			thumbnailResource: z.union([
				z.strictObject({ type: z.enum(['New']), id: identifier }),
				z.strictObject({ type: z.enum(['Remove']) }),
				z.strictObject({ type: z.enum(['Keep']) }),
			]),
			postsIds: z.array(z.number().int()).optional(),
		}),
	}),
	'postSeries.delete': z.strictObject({ id: segment }),
};
export const fourthwallEndpointOutputSchemas = {
	'shop.get': outShopV1,
	'shop.getContactInfo': outContactInfoV1,
	'shop.getProSubscription': outProSubscriptionV1,
	'shop.getPublicToken': outOpenApiShopEndpointPublicTokenResponse,
	'dns.get': outDnsStatusV1,
	'dns.validate': outDnsStatusV1,
	'products.list': z.looseObject({
		results: z.array(outOfferAbstractV1OfferFullV1),
		total: numeric.nullish(),
		page: numeric.nullish(),
		size: numeric.nullish(),
		totalPages: numeric.nullish(),
	}),
	'products.get': outOfferAbstractV1OfferFullV1,
	'products.getInventory': z.looseObject({
		results: z.array(outStockV1),
		total: numeric.nullish(),
		page: numeric.nullish(),
		size: numeric.nullish(),
		totalPages: numeric.nullish(),
	}),
	'products.create': outCreateProductResponseV1,
	'products.createAndPublish': outCreateProductResponseV1,
	'products.setState': outOfferAbstractV1OfferFullV1,
	'products.setAvailability': outOfferAbstractV1OfferFullV1,
	'products.archive': z.null(),
	'products.addImages': outOfferAbstractV1OfferFullV1,
	'products.removeImages': outOfferAbstractV1OfferFullV1,
	'products.removeDigitalFile': outOfferAbstractV1OfferFullV1,
	'productTemplates.list': z.looseObject({
		results: z.array(outProductTemplateSummaryV1),
		total: numeric.nullish(),
	}),
	'productTemplates.get': outProductTemplateV1,
	'productTemplates.search': z.looseObject({
		results: z.array(outProductTemplateSummaryV1),
		total: numeric.nullish(),
	}),
	'productTemplates.searchFamilies': z.looseObject({
		results: z.array(outProductTemplateGroupedSummaryV1),
		total: numeric.nullish(),
	}),
	'productTemplates.listByCategory': z.looseObject({
		results: z.array(outProductTemplateSummaryV1),
		total: numeric.nullish(),
	}),
	'customizations.create': outCreateCustomizationResponseV1,
	'collections.list': z.looseObject({
		results: z.array(outCollectionSlimV1),
		total: numeric.nullish(),
		page: numeric.nullish(),
		size: numeric.nullish(),
		totalPages: numeric.nullish(),
	}),
	'collections.get': outCollectionV1,
	'collections.listProducts': z.looseObject({
		results: z.array(outOfferAbstractV1OfferFullV1),
		total: numeric.nullish(),
		page: numeric.nullish(),
		size: numeric.nullish(),
		totalPages: numeric.nullish(),
	}),
	'collections.create': outCollectionV1,
	'collections.update': outCollectionV1,
	'collections.setProducts': outCollectionV1,
	'collections.setAvailability': outCollectionV1,
	'orders.list': z.looseObject({
		results: z.array(outOrderV1),
		total: numeric.nullish(),
		page: numeric.nullish(),
		size: numeric.nullish(),
		totalPages: numeric.nullish(),
	}),
	'orders.get': outOrderV1,
	'orders.getByFriendlyId': outOrderV1,
	'orders.markDownloaded': z.union([z.null(), z.looseObject({})]),
	'orders.markDownloadedByFriendlyId': z.union([z.null(), z.looseObject({})]),
	'fulfillments.create': outFulfillmentResponse,
	'carts.create': z.looseObject({
		id: reference.nullish(),
		items: z.array(outCartV1CartItemV1),
		metadata: z.record(z.string(), z.string()).nullish(),
	}),
	'carts.get': z.looseObject({
		id: reference.nullish(),
		items: z.array(outCartV1CartItemV1),
		metadata: z.record(z.string(), z.string()).nullish(),
	}),
	'externalOrders.list': z.looseObject({
		results: z.array(outExternalOrderV1),
		total: numeric.nullish(),
		page: numeric.nullish(),
		size: numeric.nullish(),
		totalPages: numeric.nullish(),
	}),
	'externalOrders.get': z.looseObject({
		orderId: reference.nullish(),
		externalOrderId: reference.nullish(),
		externalSource: z.string().nullish(),
		friendlyId: reference.nullish(),
		status: z.string().nullish(),
		items: z.array(outExternalOrderItemV1),
		shippingAddress: outExternalOrderAddressV1.nullish(),
		costs: outExternalOrderCostsV1.nullish(),
		createdAt: z.string().nullish(),
		updatedAt: z.string().nullish(),
	}),
	'externalOrders.preview': outValidateExternalOrderResponse,
	'externalOrders.create': z.looseObject({
		orderId: reference.nullish(),
		externalOrderId: reference.nullish(),
		externalSource: z.string().nullish(),
		friendlyId: reference.nullish(),
		status: z.string().nullish(),
		items: z.array(outExternalOrderItemV1),
		shippingAddress: outExternalOrderAddressV1.nullish(),
		costs: outExternalOrderCostsV1.nullish(),
		createdAt: z.string().nullish(),
		updatedAt: z.string().nullish(),
	}),
	'externalOrders.previewCancel': outExternalOrderCancellationSummaryV1,
	'externalOrders.cancel': outCancelExternalOrderResponseV1,
	'promotions.list': z.looseObject({
		results: z.array(
			z.union([
				outAutoApplyingShopPromotionV1,
				outMultiMembershipsPromotionV1,
				outMultiShopPromotionV1,
				outSingleMembershipsPromotionV1,
				outSingleShopPromotionV1,
			]),
		),
		total: numeric.nullish(),
		page: numeric.nullish(),
		size: numeric.nullish(),
		totalPages: numeric.nullish(),
	}),
	'promotions.get': z.union([
		outAutoApplyingShopPromotionV1,
		outMultiMembershipsPromotionV1,
		outMultiShopPromotionV1,
		outSingleMembershipsPromotionV1,
		outSingleShopPromotionV1,
	]),
	'promotions.create': z.union([
		outAutoApplyingShopPromotionV1,
		outMultiMembershipsPromotionV1,
		outMultiShopPromotionV1,
		outSingleMembershipsPromotionV1,
		outSingleShopPromotionV1,
	]),
	'promotions.update': z.union([
		outAutoApplyingShopPromotionV1,
		outMultiMembershipsPromotionV1,
		outMultiShopPromotionV1,
		outSingleMembershipsPromotionV1,
		outSingleShopPromotionV1,
	]),
	'donations.list': z.looseObject({
		results: z.array(outDonationV1),
		total: numeric.nullish(),
		page: numeric.nullish(),
		size: numeric.nullish(),
		totalPages: numeric.nullish(),
	}),
	'donations.get': outDonationV1,
	'thankYous.listContributions': z.looseObject({
		results: z.array(outKudosOrderV1),
		total: numeric.nullish(),
		page: numeric.nullish(),
		size: numeric.nullish(),
		totalPages: numeric.nullish(),
	}),
	'thankYous.get': outThankYouV1,
	'mailingList.list': z.looseObject({
		results: z.array(outMailingListEntryV1),
		total: numeric.nullish(),
		page: numeric.nullish(),
		size: numeric.nullish(),
		totalPages: numeric.nullish(),
	}),
	'gifting.getConfig': outGiftingConfigXResponse,
	'gifting.setConfig': outGiftingConfigXResponse,
	'gifting.createCheckout': outGiftingCheckoutV1,
	'gifting.getDraw': outGiftDraftV1,
	'gifting.finishDraw': outGiftDraftV1,
	'gifting.getPurchase': outGiftPurchaseV1,
	'streaming.get': outStreamingStatusV1,
	'streaming.start': outStreamingStatusV1,
	'streaming.end': outStreamingStatusV1,
	'giveaways.create': outOpenApiGiveawayEndpointCreateGiveawayXResponse,
	'giveaways.finish': outOpenApiGiveawayEndpointCreateGiveawayXResponse,
	'giveaways.setCheckoutOffer': z.union([z.null(), z.looseObject({})]),
	'giveaways.disableCheckoutOffer': z.union([z.null(), z.looseObject({})]),
	'giveawayLinks.list': outGiveawayPackagesV1,
	'giveawayLinks.get': outGiveawayLinksV1,
	'giveawayLinks.create': outGiveawayLinksV1,
	'samples.getBalance': outSampleBalanceV1,
	'samples.createCheckout': outSampleCheckoutResponseV1,
	'reports.list': z.array(outReportDefinitionV1),
	'reports.get': outReportDataV1,
	'webhooks.list': z.looseObject({
		results: z.array(outWebhookConfigurationV1),
		total: numeric.nullish(),
		page: numeric.nullish(),
		size: numeric.nullish(),
		totalPages: numeric.nullish(),
	}),
	'webhooks.get': outWebhookConfigurationV1,
	'webhooks.create': outWebhookConfigurationV1,
	'webhooks.update': outWebhookConfigurationV1,
	'webhooks.delete': z.union([z.null(), z.looseObject({})]),
	'webhookEvents.list': z.looseObject({
		results: z.array(outWebhookEventV1),
		total: numeric.nullish(),
		page: numeric.nullish(),
		size: numeric.nullish(),
		totalPages: numeric.nullish(),
	}),
	'webhookEvents.get': outWebhookEventV1,
	'members.list': outMembershipResponseV1Members,
	'members.get': outMembershipResponseV1Member,
	'members.setAnalyticsTags': z.null(),
	'tiers.list': outMembershipResponseV2TiersPaidCollection,
	'tiers.get': outMembershipResponseV2TiersPaid,
	'tiers.create': outMembershipResponseCommonId,
	'tiers.update': z.null(),
	'posts.list': z.looseObject({
		posts: z
			.array(
				z.union([
					outMembershipResponseV1FeedPostText,
					outMembershipResponseV1FeedPostPoll,
					outMembershipResponseV1FeedPostAudio,
					outMembershipResponseV1FeedPostVideo,
					outMembershipResponseV1FeedPostVideoEmbed,
					outMembershipResponseV1FeedPostImage,
				]),
			)
			.nullish(),
		pagination: outMembershipResponseV1Pagination.nullish(),
	}),
	'posts.get': z.union([
		outMembershipResponseV1FeedPostText,
		outMembershipResponseV1FeedPostPoll,
		outMembershipResponseV1FeedPostAudio,
		outMembershipResponseV1FeedPostVideo,
		outMembershipResponseV1FeedPostVideoEmbed,
		outMembershipResponseV1FeedPostImage,
	]),
	'posts.draftText': outMembershipResponseV1FeedPostTextCreate,
	'posts.createText': outMembershipResponseV1FeedPostTextCreate,
	'posts.updateText': outMembershipResponseV1FeedPostTextUpdate,
	'posts.draftPoll': outMembershipResponseV1FeedPostPollCreate,
	'posts.createPoll': outMembershipResponseV1FeedPostPollCreate,
	'posts.updatePoll': outMembershipResponseV1FeedPostPollUpdate,
	'posts.draftImage': outMembershipResponseCommonId,
	'posts.createImage': outMembershipResponseCommonId,
	'posts.updateImage': z.null(),
	'posts.draftVideoEmbed': outMembershipResponseV1FeedPostVideoEmbedCreate,
	'posts.createVideoEmbed': outMembershipResponseV1FeedPostVideoEmbedCreate,
	'posts.updateVideoEmbed': outMembershipResponseV1FeedPostVideoEmbedUpdate,
	'posts.draftAudio': outMembershipResponseV2PostAudioCreate,
	'posts.createAudio': outMembershipResponseV2PostAudioCreate,
	'posts.updateAudio': outMembershipResponseV2PostAudioUpdate,
	'posts.draftVideo': outMembershipResponseV2PostVideoCreate,
	'posts.createVideo': outMembershipResponseV2PostVideoCreate,
	'posts.updateVideo': outMembershipResponseV2PostVideoUpdate,
	'posts.pin': z.null(),
	'posts.unpin': z.null(),
	'posts.delete': z.null(),
	'postTags.list': outMembershipResponseV1TagPosts,
	'postTags.get': outMembershipResponseV1TagPostWithPostsIds,
	'postTags.create': outMembershipResponseCommonId,
	'postTags.update': z.null(),
	'postTags.delete': z.null(),
	'postSeries.list': outMembershipResponseV2SeriesPosts,
	'postSeries.get': outMembershipResponseV2SeriesPost,
	'postSeries.create': outMembershipResponseCommonId,
	'postSeries.update': z.null(),
	'postSeries.delete': z.null(),
};
