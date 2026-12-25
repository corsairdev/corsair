import type { routes } from './endpoints/routes';

export type Document = {
	mutation?: boolean;
	field: string;
	/** The arguments of the field and their GraphQL types. Only the ones given are sent, so an older Saleor never sees a name it doesn't know. */
	args: Readonly<Record<string, string>>;
	/** A list inside the record. */
	inner?: { field: string; args: Readonly<Record<string, string>> };
	/** Variables the selection uses. */
	extra?: Readonly<Record<string, string>>;
	/** The argument, or the field of `input`, that holds a file. */
	file?: string;
	/** The parts of the result to read. */
	select?: string;
};

// Checked against the schemas of Saleor 3.21, 3.22, 3.23 and 3.24.
// https://github.com/saleor/saleor/blob/main/saleor/graphql/schema.graphql
const hook =
	'id name isActive targetUrl customHeaders subscriptionQuery asyncEvents{eventType name} syncEvents{eventType name} app{id name}';
const meta = 'key value';
const app = `id identifier name type isActive created version author homepageUrl aboutApp supportUrl appUrl manifestUrl permissions{code name} webhooks{${hook}} metadata{${meta}}`;
const country = 'code country';
const addr = `id firstName lastName companyName streetAddress1 streetAddress2 city cityArea postalCode country{${country}} countryArea phone`;
const channel = `id slug name isActive currencyCode defaultCountry{${country}} metadata{${meta}}`;
const page = 'hasNextPage endCursor';
const pListing =
	'id channel{id slug} isPublished publishedAt visibleInListings isAvailableForPurchase availableForPurchaseAt';
const productRow = `id name slug externalReference created updatedAt category{id name} productType{id name} thumbnail{url} channelListings{${pListing}}`;
const weight = 'unit value';
const attr =
	'attribute{id slug name inputType} values{id name slug value reference plainText boolean date dateTime file{url contentType}}';
const media = 'id alt type sortOrder url';
const product = `id name slug externalReference description seoTitle seoDescription created updatedAt weight{${weight}} category{id name slug} productType{id name slug} collections{id name slug} defaultVariant{id} taxClass{id name} attributes{${attr}} media{${media}} channelListings{${pListing}} metadata{${meta}}`;
const money = 'currency amount';
const vListing = `id channel{id slug currencyCode} price{${money}} costPrice{${money}} priorPrice{${money}} margin`;
const stock =
	'id quantity quantityAllocated quantityReserved warehouse{id name slug}';
const variantLine = `id name sku externalReference updatedAt trackInventory product{id name} channelListings{${vListing}} stocks{${stock}}`;
const variant = `id name sku externalReference created updatedAt trackInventory quantityLimitPerCustomer weight{${weight}} product{id name slug} attributes{${attr}} media{${media}} channelListings{${vListing}} stocks{${stock}} metadata{${meta}}`;
const variantRow = 'id name sku externalReference';
const pType = `id name slug kind isShippingRequired weight{${weight}} taxClass{id name} productAttributes{id slug name inputType} assignedVariantAttributes{variantSelection attribute{id slug name inputType}} metadata{${meta}}`;
const attrRow =
	'id slug name type inputType entityType unit externalReference withChoices';
const category = `id name slug description seoTitle seoDescription level updatedAt parent{id name slug} backgroundImage{url alt} metadata{${meta}}`;
const collection = `id name slug description seoTitle seoDescription backgroundImage{url alt} channelListings{id isPublished publishedAt channel{id slug}} metadata{${meta}}`;
const value =
	'id name slug value externalReference inputType reference plainText richText boolean date dateTime file{url contentType}';
const warehouse = `id name slug email externalReference isPrivate clickAndCollectOption address{${addr}} metadata{${meta}}`;
const taxed = 'currency gross{amount} net{amount} tax{amount}';
const orderRow = `id number created updatedAt status paymentStatus chargeStatus authorizeStatus origin userEmail user{id} channel{id slug} total{${taxed}} totalCharged{${money}} totalBalance{${money}} externalReference`;
const channelRef = 'id slug name currencyCode';
const line = `id productName variantName productSku productVariantId quantity quantityFulfilled quantityToFulfill isShippingRequired isGift taxRate unitPrice{${taxed}} undiscountedUnitPrice{${taxed}} unitDiscount{${money}} unitDiscountReason unitDiscountType unitDiscountValue totalPrice{${taxed}} variant{id sku}`;
const fulfillment = `id fulfillmentOrder status trackingNumber created warehouse{id name} lines{id quantity orderLine{id productName variantName productSku}} metadata{${meta}}`;
const discount = 'id type name valueType value reason';
const grant = `id createdAt updatedAt amount{${money}} reason shippingCostsIncluded status lines{id quantity reason orderLine{id productName}} transaction{id}`;
const invoice = 'id number status url createdAt updatedAt message';
const tx = `id name message pspReference createdAt modifiedAt actions externalUrl authorizedAmount{${money}} authorizePendingAmount{${money}} chargedAmount{${money}} chargePendingAmount{${money}} refundedAmount{${money}} refundPendingAmount{${money}} canceledAmount{${money}} cancelPendingAmount{${money}}`;
const orderFull = `id number created updatedAt status statusDisplay origin original externalReference checkoutId paymentStatus chargeStatus authorizeStatus isPaid userEmail user{id email firstName lastName} channel{${channelRef}} languageCodeEnum customerNote billingAddress{${addr}} shippingAddress{${addr}} shippingMethodName collectionPointName isShippingRequired weight{${weight}} lines{${line}} fulfillments{${fulfillment}} discounts{${discount}} voucherCode giftCards{id last4CodeChars} subtotal{${taxed}} shippingPrice{${taxed}} total{${taxed}} undiscountedTotal{${taxed}} totalAuthorized{${money}} totalCharged{${money}} totalCanceled{${money}} totalBalance{${money}} totalGrantedRefund{${money}} totalRefunded{${money}} grantedRefunds{${grant}} invoices{${invoice}} transactions{${tx}} actions canFinalize taxExemption displayGrossPrices metadata{${meta}}`;
const orderEvent =
	'id date type message email emailType amount quantity orderNumber invoiceNumber transactionReference user{id email} app{id name}';
const orderRef = `id number status paymentStatus total{${taxed}} totalBalance{${money}}`;
const txEvent = `id createdAt type pspReference message externalUrl amount{${money}}`;
const checkoutRow =
	'id created updatedAt email user{id} channel{id slug} quantity';
const cLine = `id quantity isGift requiresShipping unitPrice{${taxed}} undiscountedUnitPrice{${money}} totalPrice{${taxed}} variant{id name sku product{id name}}`;
const checkout = `id created updatedAt email user{id email} channel{${channelRef}} languageCode quantity isShippingRequired customerNote billingAddress{${addr}} shippingAddress{${addr}} lines{${cLine}} voucherCode discount{${money}} discountName giftCards{id last4CodeChars} chargeStatus authorizeStatus stockReservationExpires taxExemption metadata{${meta}}`;
const checkoutRef =
	'id email quantity voucherCode updatedAt lines{id quantity variant{id name sku}}';
const customerRow =
	'id email firstName lastName isActive isConfirmed isStaff dateJoined lastLogin externalReference';
const customer = `id email firstName lastName isActive isConfirmed isStaff dateJoined updatedAt lastLogin externalReference languageCode note defaultShippingAddress{id} defaultBillingAddress{id} addresses{${addr} isDefaultShippingAddress isDefaultBillingAddress} metadata{${meta}}`;
const gift = `id last4CodeChars isActive created lastUsedOn expiryDate createdByEmail initialBalance{${money}} currentBalance{${money}} boughtInChannel tags{id name} product{id name} metadata{${meta}}`;
const cType = `id name slug isDefault attributes{id slug name inputType} metadata{${meta}}`;
const giftEvent = `id date type message email orderId orderNumber tags oldTags expiryDate oldExpiryDate balance{initialBalance{${money}} currentBalance{${money}} oldInitialBalance{${money}} oldCurrentBalance{${money}}} user{id email} app{id name}`;
const voucher = `id name code type discountValueType usageLimit used startDate endDate applyOncePerOrder applyOncePerCustomer singleUse onlyForStaff minCheckoutItemsQuantity countries{${country}} channelListings{id channel{id slug} discountValue currency minSpent{${money}}} metadata{${meta}}`;
const rule =
	'id name description channels{id slug} rewardType rewardValueType rewardValue predicateType cataloguePredicate orderPredicate giftIds giftsLimit';
const promotion = `id name type description startDate endDate createdAt updatedAt rules{${rule}} metadata{${meta}}`;
const ship = `id name description type minimumDeliveryDays maximumDeliveryDays minimumOrderWeight{${weight}} maximumOrderWeight{${weight}} taxClass{id name} postalCodeRules{id start end inclusionType} channelListings{id channel{id slug} price{${money}} minimumOrderPrice{${money}} maximumOrderPrice{${money}}} metadata{${meta}}`;
const zone = `id name description default countries{${country}} channels{id slug} warehouses{id name} shippingMethods{${ship}} metadata{${meta}}`;
const rates = `country{${country}} rate taxClass{id name}`;
const taxClass = `id name countries{${rates}} metadata{${meta}}`;
const taxConf = `id channel{id slug} chargeTaxes taxCalculationStrategy taxAppId displayGrossPrices pricesEnteredWithTax countries{country{${country}} chargeTaxes taxCalculationStrategy taxAppId displayGrossPrices} metadata{${meta}}`;
const pageRow =
	'id title slug isPublished publishedAt created pageType{id name}';
const pageFull = `id title slug isPublished publishedAt created seoTitle seoDescription content pageType{id name slug} attributes{${attr}} metadata{${meta}}`;
const pageType = `id name slug attributes{id slug name inputType} metadata{${meta}}`;
const itemRef =
	'id name level url category{id name slug} collection{id name slug} page{id title slug}';
const menu = `id name slug items{${itemRef} children{${itemRef} children{${itemRef}}}} metadata{${meta}}`;
const item = `${itemRef} menu{id name} parent{id name} children{${itemRef}} metadata{${meta}}`;
const translatable =
	'... on ProductTranslatableContent{id productId name slug seoTitle seoDescription description translation(languageCode: $languageCode){id name slug seoTitle seoDescription description}} ... on CollectionTranslatableContent{id collectionId name slug seoTitle seoDescription description translation(languageCode: $languageCode){id name slug seoTitle seoDescription description}} ... on CategoryTranslatableContent{id categoryId name slug seoTitle seoDescription description translation(languageCode: $languageCode){id name slug seoTitle seoDescription description}} ... on AttributeTranslatableContent{id attributeId name translation(languageCode: $languageCode){id translatedName: name}} ... on AttributeValueTranslatableContent{id attributeValueId name richText plainText translation(languageCode: $languageCode){id translatedName: name richText plainText}} ... on ProductVariantTranslatableContent{id productVariantId name translation(languageCode: $languageCode){id translatedName: name}} ... on PageTranslatableContent{id pageId title slug seoTitle seoDescription content translation(languageCode: $languageCode){id title slug seoTitle seoDescription content}} ... on ShippingMethodTranslatableContent{id shippingMethodId name description translation(languageCode: $languageCode){id name description}} ... on VoucherTranslatableContent{id voucherId voucherName: name translation(languageCode: $languageCode){id name}} ... on MenuItemTranslatableContent{id menuItemId name translation(languageCode: $languageCode){id translatedName: name}} ... on PromotionTranslatableContent{id promotionId name description translation(languageCode: $languageCode){id name description}} ... on PromotionRuleTranslatableContent{id promotionRuleId ruleName: name description translation(languageCode: $languageCode){id name description}}';
const appRow =
	'id identifier name type isActive created version author homepageUrl';
const problem = 'id key message count isCritical createdAt updatedAt';
const config =
	'active channel{id slug} configuration{name value type label helpText}';
const plugin = `id name description globalConfiguration{${config}} channelConfigurations{${config}}`;

export const documents: Record<keyof typeof routes, Document> = {
	'apps.getCurrent': { field: 'app', args: {}, select: `${app}` },
	'shop.get': {
		field: 'shop',
		args: {},
		select: `id name description headerText domain{host url} defaultCountry{${country}} defaultWeightUnit channelCurrencies languages{code language} fulfillmentAutoApprove fulfillmentAllowUnpaid trackInventoryByDefault version`,
	},
	'shop.getSettings': {
		field: 'shop',
		args: {},
		select: `companyAddress{${addr}} defaultMailSenderName defaultMailSenderAddress customerSetPasswordUrl enableAccountConfirmationByEmail allowLoginWithoutConfirmation reserveStockDurationAnonymousUser reserveStockDurationAuthenticatedUser limitQuantityPerCheckout`,
	},
	'shop.listCountries': {
		field: 'shop',
		args: {},
		inner: { field: 'countries', args: { filter: 'CountryFilterInput' } },
		select: `${country}`,
	},
	'shop.updateSettings': {
		mutation: true,
		field: 'shopSettingsUpdate',
		args: { input: 'ShopSettingsInput!' },
		select:
			'shop{id name description headerText defaultWeightUnit fulfillmentAutoApprove fulfillmentAllowUnpaid trackInventoryByDefault} errors{field message code}',
	},
	'shop.setAddress': {
		mutation: true,
		field: 'shopAddressUpdate',
		args: { input: 'AddressInput' },
		select: `shop{companyAddress{${addr}}} errors{field message code}`,
	},
	'shop.getGiftCardSettings': {
		field: 'giftCardSettings',
		args: {},
		select: 'expiryType expiryPeriod{type amount}',
	},
	'shop.updateGiftCardSettings': {
		mutation: true,
		field: 'giftCardSettingsUpdate',
		args: { input: 'GiftCardSettingsUpdateInput!' },
		select:
			'giftCardSettings{expiryType expiryPeriod{type amount}} errors{field message code}',
	},
	'shop.getRefundSettings': {
		field: 'refundSettings',
		args: {},
		select: 'reasonReferenceType{id name}',
	},
	'shop.setRefundReasonType': {
		mutation: true,
		field: 'refundSettingsUpdate',
		args: { input: 'RefundSettingsUpdateInput!' },
		select:
			'refundSettings{reasonReferenceType{id name}} errors{field message code}',
	},
	'shop.clearRefundReasonType': {
		mutation: true,
		field: 'refundReasonReferenceClear',
		args: {},
		select:
			'refundSettings{reasonReferenceType{id name}} errors{field message code}',
	},
	'shop.getReturnSettings': {
		field: 'returnSettings',
		args: {},
		select: 'reasonReferenceType{id name}',
	},
	'shop.setReturnReasonType': {
		mutation: true,
		field: 'returnSettingsUpdate',
		args: { input: 'ReturnSettingsUpdateInput!' },
		select:
			'returnSettings{reasonReferenceType{id name}} errors{field message code}',
	},
	'shop.clearReturnReasonType': {
		mutation: true,
		field: 'returnReasonReferenceClear',
		args: {},
		select:
			'returnSettings{reasonReferenceType{id name}} errors{field message code}',
	},
	'shop.getAddressRules': {
		field: 'addressValidationRules',
		args: {
			countryCode: 'CountryCode!',
			countryArea: 'String',
			city: 'String',
			cityArea: 'String',
		},
		select:
			'countryCode countryName addressFormat allowedFields requiredFields countryAreaType countryAreaChoices{raw verbose} cityType cityChoices{raw verbose} cityAreaType cityAreaChoices{raw verbose} postalCodeType postalCodeExamples postalCodePrefix',
	},
	'channels.list': { field: 'channels', args: {}, select: `${channel}` },
	'channels.get': {
		field: 'channel',
		args: { id: 'ID', slug: 'String' },
		select: `${channel} countries{${country}} warehouses{id name slug}`,
	},
	'channels.getSettings': {
		field: 'channel',
		args: { id: 'ID', slug: 'String' },
		select:
			'id slug hasOrders stockSettings{allocationStrategy} orderSettings{automaticallyConfirmAllNewOrders automaticallyFulfillNonShippableGiftCard expireOrdersAfter markAsPaidStrategy deleteExpiredOrdersAfter allowUnpaidOrders includeDraftOrderInVoucherUsage} checkoutSettings{useLegacyErrorFlow automaticallyCompleteFullyPaidCheckouts} paymentSettings{defaultTransactionFlowStrategy}',
	},
	'channels.create': {
		mutation: true,
		field: 'channelCreate',
		args: { input: 'ChannelCreateInput!' },
		select: `channel{${channel}} errors{field message code}`,
	},
	'channels.update': {
		mutation: true,
		field: 'channelUpdate',
		args: { id: 'ID!', input: 'ChannelUpdateInput!' },
		select: `channel{${channel}} errors{field message code}`,
	},
	'channels.activate': {
		mutation: true,
		field: 'channelActivate',
		args: { id: 'ID!' },
		select: 'channel{id slug isActive} errors{field message code}',
	},
	'channels.deactivate': {
		mutation: true,
		field: 'channelDeactivate',
		args: { id: 'ID!' },
		select: 'channel{id slug isActive} errors{field message code}',
	},
	'channels.reorderWarehouses': {
		mutation: true,
		field: 'channelReorderWarehouses',
		args: { channelId: 'ID!', moves: '[ReorderInput!]!' },
		select: 'channel{id slug warehouses{id name}} errors{field message code}',
	},
	'channels.delete': {
		mutation: true,
		field: 'channelDelete',
		args: { id: 'ID!', input: 'ChannelDeleteInput' },
		select: 'channel{id slug} errors{field message code}',
	},
	'products.list': {
		field: 'products',
		args: {
			where: 'ProductWhereInput',
			sortBy: 'ProductOrder',
			search: 'String',
			channel: 'String',
			after: 'String',
			first: 'Int',
		},
		select: `totalCount pageInfo{${page}} edges {node{${productRow}}}`,
	},
	'products.get': {
		field: 'product',
		args: {
			id: 'ID',
			slug: 'String',
			slugLanguageCode: 'LanguageCodeEnum',
			externalReference: 'String',
			channel: 'String',
		},
		select: `${product}`,
	},
	'products.listVariants': {
		field: 'product',
		args: {
			id: 'ID',
			slug: 'String',
			slugLanguageCode: 'LanguageCodeEnum',
			externalReference: 'String',
			channel: 'String',
		},
		inner: {
			field: 'productVariants',
			args: {
				where: 'ProductVariantWhereInput',
				sortBy: 'ProductVariantSortingInput',
				after: 'String',
				first: 'Int',
			},
		},
		select: `totalCount pageInfo{${page}} edges {node{${variantLine}}}`,
	},
	'products.create': {
		mutation: true,
		field: 'productCreate',
		args: { input: 'ProductCreateInput!' },
		select: `product{${productRow}} errors{field message code}`,
	},
	'products.update': {
		mutation: true,
		field: 'productUpdate',
		args: { externalReference: 'String', id: 'ID', input: 'ProductInput!' },
		select: `product{${productRow}} errors{field message code}`,
	},
	'products.updateChannels': {
		mutation: true,
		field: 'productChannelListingUpdate',
		args: {
			externalReference: 'String',
			id: 'ID!',
			input: 'ProductChannelListingUpdateInput!',
		},
		select: `product{id name channelListings{${pListing}}} errors{field message code}`,
	},
	'products.delete': {
		mutation: true,
		field: 'productDelete',
		args: { externalReference: 'String', id: 'ID' },
		select: 'product{id name} errors{field message code}',
	},
	'products.bulkCreate': {
		mutation: true,
		field: 'productBulkCreate',
		args: {
			errorPolicy: 'ErrorPolicyEnum',
			products: '[ProductBulkCreateInput!]!',
		},
		select:
			'count results{product{id name slug} errors{path message code}} errors{path message code}',
	},
	'products.bulkDelete': {
		mutation: true,
		field: 'productBulkDelete',
		args: { ids: '[ID!]!' },
		select: 'count errors{field message code}',
	},
	'products.reorderVariants': {
		mutation: true,
		field: 'productVariantReorder',
		args: { moves: '[ReorderInput!]!', productId: 'ID!' },
		select: 'product{id name} errors{field message code}',
	},
	'products.setDefaultVariant': {
		mutation: true,
		field: 'productVariantSetDefault',
		args: { productId: 'ID!', variantId: 'ID!' },
		select: 'product{id name defaultVariant{id}} errors{field message code}',
	},
	'products.reorderAttributeValues': {
		mutation: true,
		field: 'productReorderAttributeValues',
		args: { attributeId: 'ID!', moves: '[ReorderInput!]!', productId: 'ID!' },
		select: 'product{id name} errors{field message code}',
	},
	'products.getPrivateMetadata': {
		field: 'product',
		args: {
			id: 'ID',
			slug: 'String',
			slugLanguageCode: 'LanguageCodeEnum',
			externalReference: 'String',
			channel: 'String',
		},
		select: `id privateMetadata{${meta}}`,
	},
	'variants.list': {
		field: 'productVariants',
		args: {
			ids: '[ID!]',
			channel: 'String',
			where: 'ProductVariantWhereInput',
			search: 'String',
			sortBy: 'ProductVariantSortingInput',
			after: 'String',
			first: 'Int',
		},
		select: `totalCount pageInfo{${page}} edges {node{${variantLine}}}`,
	},
	'variants.get': {
		field: 'productVariant',
		args: {
			id: 'ID',
			sku: 'String',
			externalReference: 'String',
			channel: 'String',
		},
		select: `${variant}`,
	},
	'variants.create': {
		mutation: true,
		field: 'productVariantCreate',
		args: { input: 'ProductVariantCreateInput!' },
		select: `productVariant{${variantRow}} errors{field message code}`,
	},
	'variants.update': {
		mutation: true,
		field: 'productVariantUpdate',
		args: {
			externalReference: 'String',
			id: 'ID',
			input: 'ProductVariantInput!',
			sku: 'String',
		},
		select: `productVariant{${variantRow}} errors{field message code}`,
	},
	'variants.setTrackInventory': {
		mutation: true,
		field: 'productVariantUpdate',
		args: {
			externalReference: 'String',
			id: 'ID',
			input: 'ProductVariantInput!',
			sku: 'String',
		},
		select: `productVariant{${variantRow} trackInventory} errors{field message code}`,
	},
	'variants.updateChannels': {
		mutation: true,
		field: 'productVariantChannelListingUpdate',
		args: {
			externalReference: 'String',
			id: 'ID',
			input: '[ProductVariantChannelListingAddInput!]!',
			sku: 'String',
		},
		select: `variant{id name channelListings{${vListing}}} errors{field message code}`,
	},
	'variants.setAvailability': {
		mutation: true,
		field: 'productVariantChannelListingAvailabilityUpdate',
		args: {
			externalReference: 'String',
			id: 'ID',
			input: '[ProductVariantChannelListingAvailabilityInput!]!',
			sku: 'String',
		},
		select: 'variant{id name} errors{field message code}',
	},
	'variants.delete': {
		mutation: true,
		field: 'productVariantDelete',
		args: { externalReference: 'String', id: 'ID', sku: 'String' },
		select: 'productVariant{id name} errors{field message code}',
	},
	'variants.bulkCreate': {
		mutation: true,
		field: 'productVariantBulkCreate',
		args: {
			errorPolicy: 'ErrorPolicyEnum',
			product: 'ID!',
			variants: '[ProductVariantBulkCreateInput!]!',
		},
		select:
			'count results{productVariant{id name sku} errors{field path message code}} errors{field message code}',
	},
	'variants.bulkUpdate': {
		mutation: true,
		field: 'productVariantBulkUpdate',
		args: {
			errorPolicy: 'ErrorPolicyEnum',
			product: 'ID!',
			variants: '[ProductVariantBulkUpdateInput!]!',
		},
		select:
			'count results{productVariant{id name sku} errors{field path message code}} errors{field path message code}',
	},
	'variants.bulkDelete': {
		mutation: true,
		field: 'productVariantBulkDelete',
		args: { ids: '[ID!]', skus: '[String!]' },
		select: 'count errors{field message code}',
	},
	'variants.reorderAttributeValues': {
		mutation: true,
		field: 'productVariantReorderAttributeValues',
		args: { attributeId: 'ID!', moves: '[ReorderInput!]!', variantId: 'ID!' },
		select: 'productVariant{id name} errors{field message code}',
	},
	'variants.addMedia': {
		mutation: true,
		field: 'variantMediaAssign',
		args: { mediaId: 'ID!', variantId: 'ID!' },
		select: `productVariant{id name media{${media}}} errors{field message code}`,
	},
	'variants.removeMedia': {
		mutation: true,
		field: 'variantMediaUnassign',
		args: { mediaId: 'ID!', variantId: 'ID!' },
		select: `productVariant{id name media{${media}}} errors{field message code}`,
	},
	'variants.getPrivateMetadata': {
		field: 'productVariant',
		args: {
			id: 'ID',
			sku: 'String',
			externalReference: 'String',
			channel: 'String',
		},
		select: `id privateMetadata{${meta}}`,
	},
	'stocks.list': {
		field: 'stocks',
		args: { filter: 'StockFilterInput', after: 'String', first: 'Int' },
		select: `totalCount pageInfo{${page}} edges {node{${stock} productVariant{id name sku product{id name}}}}`,
	},
	'stocks.get': {
		field: 'stock',
		args: { id: 'ID!' },
		select: `${stock} productVariant{id name sku product{id name}}`,
	},
	'stocks.create': {
		mutation: true,
		field: 'productVariantStocksCreate',
		args: {
			stocks: '[StockInput!]!',
			variantExternalReference: 'String',
			variantId: 'ID!',
		},
		select: `productVariant{id name sku stocks{${stock}}} errors{field message code}`,
	},
	'stocks.set': {
		mutation: true,
		field: 'productVariantStocksUpdate',
		args: {
			sku: 'String',
			stocks: '[StockInput!]!',
			variantExternalReference: 'String',
			variantId: 'ID',
		},
		select: `productVariant{id name sku stocks{${stock}}} errors{field message code}`,
	},
	'stocks.bulkSet': {
		mutation: true,
		field: 'stockBulkUpdate',
		args: {
			errorPolicy: 'ErrorPolicyEnum',
			stocks: '[StockBulkUpdateInput!]!',
		},
		select:
			'count results{stock{id quantity} errors{field message code}} errors{field message code}',
	},
	'stocks.delete': {
		mutation: true,
		field: 'productVariantStocksDelete',
		args: {
			sku: 'String',
			variantExternalReference: 'String',
			variantId: 'ID',
			warehouseIds: '[ID!]',
		},
		select: `productVariant{id name sku stocks{${stock}}} errors{field message code}`,
	},
	'media.create': {
		mutation: true,
		field: 'productMediaCreate',
		args: { input: 'ProductMediaCreateInput!' },
		file: 'image',
		select: `media{${media}} errors{field message code}`,
	},
	'media.update': {
		mutation: true,
		field: 'productMediaUpdate',
		args: {
			externalReference: 'String',
			id: 'ID!',
			input: 'ProductMediaUpdateInput!',
		},
		select: `media{${media}} errors{field message code}`,
	},
	'media.reorder': {
		mutation: true,
		field: 'productMediaReorder',
		args: { mediaIds: '[ID!]!', productId: 'ID!' },
		select: `media{${media}} errors{field message code}`,
	},
	'media.delete': {
		mutation: true,
		field: 'productMediaDelete',
		args: { externalReference: 'String', id: 'ID!' },
		select: 'media{id} product{id name} errors{field message code}',
	},
	'media.bulkDelete': {
		mutation: true,
		field: 'productMediaBulkDelete',
		args: { ids: '[ID!]!' },
		select: 'count errors{field message code}',
	},
	'productTypes.list': {
		field: 'productTypes',
		args: {
			filter: 'ProductTypeFilterInput',
			sortBy: 'ProductTypeSortingInput',
			after: 'String',
			first: 'Int',
		},
		select: `totalCount pageInfo{${page}} edges {node{${pType}}}`,
	},
	'productTypes.get': {
		field: 'productType',
		args: { id: 'ID!' },
		select: `${pType}`,
	},
	'productTypes.listAvailableAttributes': {
		field: 'productType',
		args: { id: 'ID!' },
		inner: {
			field: 'availableAttributes',
			args: {
				where: 'AttributeWhereInput',
				search: 'String',
				after: 'String',
				first: 'Int',
			},
		},
		select: `totalCount pageInfo{${page}} edges {node{${attrRow}}}`,
	},
	'productTypes.create': {
		mutation: true,
		field: 'productTypeCreate',
		args: { input: 'ProductTypeInput!' },
		select: `productType{${pType}} errors{field message code}`,
	},
	'productTypes.update': {
		mutation: true,
		field: 'productTypeUpdate',
		args: { id: 'ID!', input: 'ProductTypeInput!' },
		select: `productType{${pType}} errors{field message code}`,
	},
	'productTypes.assignAttributes': {
		mutation: true,
		field: 'productAttributeAssign',
		args: {
			operations: '[ProductAttributeAssignInput!]!',
			productTypeId: 'ID!',
		},
		select: `productType{${pType}} errors{field message code}`,
	},
	'productTypes.updateAttributes': {
		mutation: true,
		field: 'productAttributeAssignmentUpdate',
		args: {
			operations: '[ProductAttributeAssignmentUpdateInput!]!',
			productTypeId: 'ID!',
		},
		select: `productType{${pType}} errors{field message code}`,
	},
	'productTypes.unassignAttributes': {
		mutation: true,
		field: 'productAttributeUnassign',
		args: { attributeIds: '[ID!]!', productTypeId: 'ID!' },
		select: `productType{${pType}} errors{field message code}`,
	},
	'productTypes.reorderAttributes': {
		mutation: true,
		field: 'productTypeReorderAttributes',
		args: {
			moves: '[ReorderInput!]!',
			productTypeId: 'ID!',
			type: 'ProductAttributeType!',
		},
		select: 'productType{id name} errors{field message code}',
	},
	'productTypes.delete': {
		mutation: true,
		field: 'productTypeDelete',
		args: { id: 'ID!' },
		select: 'productType{id name} errors{field message code}',
	},
	'productTypes.bulkDelete': {
		mutation: true,
		field: 'productTypeBulkDelete',
		args: { ids: '[ID!]!' },
		select: 'count errors{field message code}',
	},
	'categories.list': {
		field: 'categories',
		args: {
			filter: 'CategoryFilterInput',
			where: 'CategoryWhereInput',
			sortBy: 'CategorySortingInput',
			level: 'Int',
			after: 'String',
			first: 'Int',
		},
		select: `totalCount pageInfo{${page}} edges {node{${category}}}`,
	},
	'categories.get': {
		field: 'category',
		args: {
			id: 'ID',
			slug: 'String',
			slugLanguageCode: 'LanguageCodeEnum',
			externalReference: 'String',
		},
		select: `${category}`,
	},
	'categories.listChildren': {
		field: 'category',
		args: {
			id: 'ID',
			slug: 'String',
			slugLanguageCode: 'LanguageCodeEnum',
			externalReference: 'String',
		},
		inner: { field: 'children', args: { after: 'String', first: 'Int' } },
		select: `totalCount pageInfo{${page}} edges {node{${category}}}`,
	},
	'categories.create': {
		mutation: true,
		field: 'categoryCreate',
		args: { input: 'CategoryInput!', parent: 'ID' },
		file: 'backgroundImage',
		select: `category{${category}} errors{field message code}`,
	},
	'categories.update': {
		mutation: true,
		field: 'categoryUpdate',
		args: { externalReference: 'String', id: 'ID!', input: 'CategoryInput!' },
		file: 'backgroundImage',
		select: `category{${category}} errors{field message code}`,
	},
	'categories.delete': {
		mutation: true,
		field: 'categoryDelete',
		args: { externalReference: 'String', id: 'ID!' },
		select: 'category{id name} errors{field message code}',
	},
	'categories.bulkDelete': {
		mutation: true,
		field: 'categoryBulkDelete',
		args: { ids: '[ID!]!' },
		select: 'count errors{field message code}',
	},
	'collections.list': {
		field: 'collections',
		args: {
			filter: 'CollectionFilterInput',
			where: 'CollectionWhereInput',
			sortBy: 'CollectionSortingInput',
			channel: 'String',
			after: 'String',
			first: 'Int',
		},
		select: `totalCount pageInfo{${page}} edges {node{${collection}}}`,
	},
	'collections.get': {
		field: 'collection',
		args: {
			id: 'ID',
			slug: 'String',
			slugLanguageCode: 'LanguageCodeEnum',
			externalReference: 'String',
			channel: 'String',
		},
		select: `${collection}`,
	},
	'collections.listProducts': {
		field: 'collection',
		args: {
			id: 'ID',
			slug: 'String',
			slugLanguageCode: 'LanguageCodeEnum',
			externalReference: 'String',
			channel: 'String',
		},
		inner: {
			field: 'products',
			args: {
				where: 'ProductWhereInput',
				search: 'String',
				sortBy: 'ProductOrder',
				after: 'String',
				first: 'Int',
			},
		},
		select: `totalCount pageInfo{${page}} edges {node{${productRow}}}`,
	},
	'collections.create': {
		mutation: true,
		field: 'collectionCreate',
		args: { input: 'CollectionCreateInput!' },
		file: 'backgroundImage',
		select: `collection{${collection}} errors{field message code}`,
	},
	'collections.update': {
		mutation: true,
		field: 'collectionUpdate',
		args: { externalReference: 'String', id: 'ID!', input: 'CollectionInput!' },
		file: 'backgroundImage',
		select: `collection{${collection}} errors{field message code}`,
	},
	'collections.updateChannels': {
		mutation: true,
		field: 'collectionChannelListingUpdate',
		args: {
			externalReference: 'String',
			id: 'ID!',
			input: 'CollectionChannelListingUpdateInput!',
		},
		select: `collection{${collection}} errors{field message code}`,
	},
	'collections.addProducts': {
		mutation: true,
		field: 'collectionAddProducts',
		args: {
			collectionExternalReference: 'String',
			collectionId: 'ID!',
			products: '[ID!]!',
		},
		select: 'collection{id name} errors{field message code}',
	},
	'collections.removeProducts': {
		mutation: true,
		field: 'collectionRemoveProducts',
		args: {
			collectionExternalReference: 'String',
			collectionId: 'ID!',
			products: '[ID!]!',
		},
		select: 'collection{id name} errors{field message code}',
	},
	'collections.reorderProducts': {
		mutation: true,
		field: 'collectionReorderProducts',
		args: {
			collectionExternalReference: 'String',
			collectionId: 'ID!',
			moves: '[MoveProductInput!]!',
		},
		select: 'collection{id name} errors{field message code}',
	},
	'collections.delete': {
		mutation: true,
		field: 'collectionDelete',
		args: { externalReference: 'String', id: 'ID!' },
		select: 'collection{id name} errors{field message code}',
	},
	'collections.bulkDelete': {
		mutation: true,
		field: 'collectionBulkDelete',
		args: { ids: '[ID!]!' },
		select: 'count errors{field message code}',
	},
	'attributes.list': {
		field: 'attributes',
		args: {
			where: 'AttributeWhereInput',
			search: 'String',
			sortBy: 'AttributeSortingInput',
			channel: 'String',
			after: 'String',
			first: 'Int',
		},
		select: `totalCount pageInfo{${page}} edges {node{${attrRow}}}`,
	},
	'attributes.get': {
		field: 'attribute',
		args: { id: 'ID', slug: 'String', externalReference: 'String' },
		select: `${attrRow} valueRequired visibleInStorefront metadata{${meta}}`,
	},
	'attributes.listValues': {
		field: 'attribute',
		args: { id: 'ID', slug: 'String', externalReference: 'String' },
		inner: {
			field: 'choices',
			args: {
				sortBy: 'AttributeChoicesSortingInput',
				where: 'AttributeValueWhereInput',
				search: 'String',
				after: 'String',
				first: 'Int',
			},
		},
		select: `totalCount pageInfo{${page}} edges {node{${value}}}`,
	},
	'attributes.create': {
		mutation: true,
		field: 'attributeCreate',
		args: { input: 'AttributeCreateInput!' },
		select: `attribute{${attrRow}} errors{field message code}`,
	},
	'attributes.update': {
		mutation: true,
		field: 'attributeUpdate',
		args: {
			externalReference: 'String',
			id: 'ID',
			input: 'AttributeUpdateInput!',
		},
		select: `attribute{${attrRow}} errors{field message code}`,
	},
	'attributes.reorderValues': {
		mutation: true,
		field: 'attributeReorderValues',
		args: { attributeId: 'ID!', moves: '[ReorderInput!]!' },
		select: `attribute{${attrRow}} errors{field message code}`,
	},
	'attributes.delete': {
		mutation: true,
		field: 'attributeDelete',
		args: { externalReference: 'String', id: 'ID' },
		select: 'attribute{id name} errors{field message code}',
	},
	'attributes.bulkCreate': {
		mutation: true,
		field: 'attributeBulkCreate',
		args: {
			attributes: '[AttributeCreateInput!]!',
			errorPolicy: 'ErrorPolicyEnum',
		},
		select:
			'count results{attribute{id slug name} errors{path message code}} errors{path message code}',
	},
	'attributes.bulkUpdate': {
		mutation: true,
		field: 'attributeBulkUpdate',
		args: {
			attributes: '[AttributeBulkUpdateInput!]!',
			errorPolicy: 'ErrorPolicyEnum',
		},
		select:
			'count results{attribute{id slug name} errors{path message code}} errors{path message code}',
	},
	'attributes.bulkDelete': {
		mutation: true,
		field: 'attributeBulkDelete',
		args: { ids: '[ID!]!' },
		select: 'count errors{field message code}',
	},
	'attributeValues.create': {
		mutation: true,
		field: 'attributeValueCreate',
		args: { attribute: 'ID!', input: 'AttributeValueCreateInput!' },
		select: `attributeValue{${value}} errors{field message code}`,
	},
	'attributeValues.update': {
		mutation: true,
		field: 'attributeValueUpdate',
		args: {
			externalReference: 'String',
			id: 'ID',
			input: 'AttributeValueUpdateInput!',
		},
		select: `attributeValue{${value}} errors{field message code}`,
	},
	'attributeValues.delete': {
		mutation: true,
		field: 'attributeValueDelete',
		args: { externalReference: 'String', id: 'ID' },
		select: 'attributeValue{id name} errors{field message code}',
	},
	'attributeValues.bulkDelete': {
		mutation: true,
		field: 'attributeValueBulkDelete',
		args: { ids: '[ID!]!' },
		select: 'count errors{field message code}',
	},
	'warehouses.list': {
		field: 'warehouses',
		args: {
			filter: 'WarehouseFilterInput',
			sortBy: 'WarehouseSortingInput',
			after: 'String',
			first: 'Int',
		},
		select: `totalCount pageInfo{${page}} edges {node{${warehouse}}}`,
	},
	'warehouses.get': {
		field: 'warehouse',
		args: { id: 'ID', externalReference: 'String' },
		select: `${warehouse}`,
	},
	'warehouses.listStocks': {
		field: 'warehouse',
		args: { id: 'ID', externalReference: 'String' },
		inner: { field: 'stocks', args: { after: 'String', first: 'Int' } },
		select: `totalCount pageInfo{${page}} edges {node{id quantity quantityAllocated quantityReserved productVariant{id name sku product{id name}}}}`,
	},
	'warehouses.create': {
		mutation: true,
		field: 'createWarehouse',
		args: { input: 'WarehouseCreateInput!' },
		select: `warehouse{${warehouse}} errors{field message code}`,
	},
	'warehouses.update': {
		mutation: true,
		field: 'updateWarehouse',
		args: {
			externalReference: 'String',
			id: 'ID',
			input: 'WarehouseUpdateInput!',
		},
		select: `warehouse{${warehouse}} errors{field message code}`,
	},
	'warehouses.setPickup': {
		mutation: true,
		field: 'updateWarehouse',
		args: {
			externalReference: 'String',
			id: 'ID',
			input: 'WarehouseUpdateInput!',
		},
		select: `warehouse{${warehouse}} errors{field message code}`,
	},
	'warehouses.assignShippingZones': {
		mutation: true,
		field: 'assignWarehouseShippingZone',
		args: { id: 'ID!', shippingZoneIds: '[ID!]!' },
		select: 'warehouse{id name} errors{field message code}',
	},
	'warehouses.unassignShippingZones': {
		mutation: true,
		field: 'unassignWarehouseShippingZone',
		args: { id: 'ID!', shippingZoneIds: '[ID!]!' },
		select: 'warehouse{id name} errors{field message code}',
	},
	'warehouses.delete': {
		mutation: true,
		field: 'deleteWarehouse',
		args: { id: 'ID!' },
		select: 'warehouse{id name} errors{field message code}',
	},
	'orders.list': {
		field: 'orders',
		args: {
			sortBy: 'OrderSortingInput',
			where: 'OrderWhereInput',
			channel: 'String',
			search: 'String',
			after: 'String',
			first: 'Int',
		},
		select: `totalCount pageInfo{${page}} edges {node{${orderRow}}}`,
	},
	'orders.get': {
		field: 'order',
		args: { id: 'ID', externalReference: 'String' },
		select: `${orderFull}`,
	},
	'orders.listEvents': {
		field: 'order',
		args: { id: 'ID', externalReference: 'String' },
		select: `id events{${orderEvent}}`,
	},
	'orders.getPrivateMetadata': {
		field: 'order',
		args: { id: 'ID', externalReference: 'String' },
		select: `id privateMetadata{${meta}}`,
	},
	'orders.update': {
		mutation: true,
		field: 'orderUpdate',
		args: { externalReference: 'String', id: 'ID', input: 'OrderUpdateInput!' },
		select: `order{${orderRow}} errors{field message code}`,
	},
	'orders.confirm': {
		mutation: true,
		field: 'orderConfirm',
		args: { id: 'ID!' },
		select: `order{${orderRef}} errors{field message code}`,
	},
	'orders.cancel': {
		mutation: true,
		field: 'orderCancel',
		args: { id: 'ID!' },
		select: `order{${orderRef}} errors{field message code}`,
	},
	'orders.bulkCancel': {
		mutation: true,
		field: 'orderBulkCancel',
		args: { ids: '[ID!]!' },
		select: 'count errors{field message code}',
	},
	'orders.markAsPaid': {
		mutation: true,
		field: 'orderMarkAsPaid',
		args: { id: 'ID!', transactionReference: 'String' },
		select: `order{${orderRef}} errors{field message code}`,
	},
	'orders.addNote': {
		mutation: true,
		field: 'orderNoteAdd',
		args: { order: 'ID!', input: 'OrderNoteInput!' },
		select: `event{${orderEvent}} errors{field message code}`,
	},
	'orders.updateNote': {
		mutation: true,
		field: 'orderNoteUpdate',
		args: { note: 'ID!', input: 'OrderNoteInput!' },
		select: `event{${orderEvent}} errors{field message code}`,
	},
	'orders.setShipping': {
		mutation: true,
		field: 'orderUpdateShipping',
		args: { order: 'ID!', input: 'OrderUpdateShippingInput!' },
		select: `order{${orderRef} shippingMethodName} errors{field message code}`,
	},
	'orders.addLines': {
		mutation: true,
		field: 'orderLinesCreate',
		args: { id: 'ID!', input: '[OrderLineCreateInput!]!' },
		select: `order{${orderRef}} orderLines{${line}} errors{field message code}`,
	},
	'orders.updateLine': {
		mutation: true,
		field: 'orderLineUpdate',
		args: { id: 'ID!', input: 'OrderLineInput!' },
		select: `order{${orderRef}} orderLine{${line}} errors{field message code}`,
	},
	'orders.deleteLine': {
		mutation: true,
		field: 'orderLineDelete',
		args: { id: 'ID!' },
		select: `order{${orderRef}} orderLine{id} errors{field message code}`,
	},
	'orders.addDiscount': {
		mutation: true,
		field: 'orderDiscountAdd',
		args: { input: 'OrderDiscountCommonInput!', orderId: 'ID!' },
		select: `order{${orderRef} discounts{${discount}}} errors{field message code}`,
	},
	'orders.updateDiscount': {
		mutation: true,
		field: 'orderDiscountUpdate',
		args: { discountId: 'ID!', input: 'OrderDiscountCommonInput!' },
		select: `order{${orderRef} discounts{${discount}}} errors{field message code}`,
	},
	'orders.deleteDiscount': {
		mutation: true,
		field: 'orderDiscountDelete',
		args: { discountId: 'ID!' },
		select: `order{${orderRef} discounts{${discount}}} errors{field message code}`,
	},
	'orders.setLineDiscount': {
		mutation: true,
		field: 'orderLineDiscountUpdate',
		args: { input: 'OrderDiscountCommonInput!', orderLineId: 'ID!' },
		select: `order{${orderRef}} orderLine{${line}} errors{field message code}`,
	},
	'orders.deleteLineDiscount': {
		mutation: true,
		field: 'orderLineDiscountRemove',
		args: { orderLineId: 'ID!' },
		select: `order{${orderRef}} orderLine{${line}} errors{field message code}`,
	},
	'orders.bulkCreate': {
		mutation: true,
		field: 'orderBulkCreate',
		args: {
			errorPolicy: 'ErrorPolicyEnum',
			orders: '[OrderBulkCreateInput!]!',
			stockUpdatePolicy: 'StockUpdatePolicyEnum',
		},
		select:
			'count results{order{id number externalReference} errors{path message code}} errors{path message code}',
	},
	'draftOrders.list': {
		field: 'draftOrders',
		args: {
			sortBy: 'OrderSortingInput',
			where: 'DraftOrderWhereInput',
			search: 'String',
			after: 'String',
			first: 'Int',
		},
		select: `totalCount pageInfo{${page}} edges {node{${orderRow}}}`,
	},
	'draftOrders.create': {
		mutation: true,
		field: 'draftOrderCreate',
		args: { input: 'DraftOrderCreateInput!' },
		select: `order{${orderRef}} errors{field message code}`,
	},
	'draftOrders.update': {
		mutation: true,
		field: 'draftOrderUpdate',
		args: { externalReference: 'String', id: 'ID', input: 'DraftOrderInput!' },
		select: `order{${orderRef}} errors{field message code}`,
	},
	'draftOrders.complete': {
		mutation: true,
		field: 'draftOrderComplete',
		args: { id: 'ID!' },
		select: `order{${orderRef}} errors{field message code}`,
	},
	'draftOrders.delete': {
		mutation: true,
		field: 'draftOrderDelete',
		args: { externalReference: 'String', id: 'ID' },
		select: 'order{id number} errors{field message code}',
	},
	'draftOrders.bulkDelete': {
		mutation: true,
		field: 'draftOrderBulkDelete',
		args: { ids: '[ID!]!' },
		select: 'count errors{field message code}',
	},
	'fulfillments.create': {
		mutation: true,
		field: 'orderFulfill',
		args: { input: 'OrderFulfillInput!', order: 'ID' },
		select: `fulfillments{${fulfillment}} order{${orderRef}} errors{field message code}`,
	},
	'fulfillments.approve': {
		mutation: true,
		field: 'orderFulfillmentApprove',
		args: {
			allowStockToBeExceeded: 'Boolean',
			id: 'ID!',
			notifyCustomer: 'Boolean!',
		},
		select: `fulfillment{${fulfillment}} order{${orderRef}} errors{field message code}`,
	},
	'fulfillments.setTracking': {
		mutation: true,
		field: 'orderFulfillmentUpdateTracking',
		args: { id: 'ID!', input: 'FulfillmentUpdateTrackingInput!' },
		select: `fulfillment{${fulfillment}} order{${orderRef}} errors{field message code}`,
	},
	'fulfillments.cancel': {
		mutation: true,
		field: 'orderFulfillmentCancel',
		args: { id: 'ID!', input: 'FulfillmentCancelInput' },
		select: `fulfillment{${fulfillment}} order{${orderRef}} errors{field message code}`,
	},
	'fulfillments.returnProducts': {
		mutation: true,
		field: 'orderFulfillmentReturnProducts',
		args: { input: 'OrderReturnProductsInput!', order: 'ID!' },
		select: `returnFulfillment{${fulfillment}} replaceFulfillment{${fulfillment}} order{${orderRef}} replaceOrder{${orderRef}} errors{field message code}`,
	},
	'refunds.create': {
		mutation: true,
		field: 'orderGrantRefundCreate',
		args: { id: 'ID!', input: 'OrderGrantRefundCreateInput!' },
		select: `grantedRefund{${grant}} order{${orderRef}} errors{field message code}`,
	},
	'refunds.update': {
		mutation: true,
		field: 'orderGrantRefundUpdate',
		args: { id: 'ID!', input: 'OrderGrantRefundUpdateInput!' },
		select: `grantedRefund{${grant}} order{${orderRef}} errors{field message code}`,
	},
	'refunds.send': {
		mutation: true,
		field: 'transactionRequestRefundForGrantedRefund',
		args: { grantedRefundId: 'ID!', id: 'ID', token: 'UUID' },
		select: `transaction{${tx} events{type createdAt amount{amount currency}}} errors{field message code}`,
	},
	'invoices.create': {
		mutation: true,
		field: 'invoiceCreate',
		args: { input: 'InvoiceCreateInput!', orderId: 'ID!' },
		select: `invoice{${invoice}} errors{field message code}`,
	},
	'invoices.request': {
		mutation: true,
		field: 'invoiceRequest',
		args: { number: 'String', orderId: 'ID!' },
		select: `invoice{${invoice}} order{id number} errors{field message code}`,
	},
	'invoices.update': {
		mutation: true,
		field: 'invoiceUpdate',
		args: { id: 'ID!', input: 'UpdateInvoiceInput!' },
		select: `invoice{${invoice}} errors{field message code}`,
	},
	'invoices.send': {
		mutation: true,
		field: 'invoiceSendNotification',
		args: { id: 'ID!' },
		select: `invoice{${invoice}} errors{field message code}`,
	},
	'invoices.requestDeletion': {
		mutation: true,
		field: 'invoiceRequestDelete',
		args: { id: 'ID!' },
		select: 'invoice{id number status} errors{field message code}',
	},
	'invoices.delete': {
		mutation: true,
		field: 'invoiceDelete',
		args: { id: 'ID!' },
		select: 'invoice{id number} errors{field message code}',
	},
	'transactions.list': {
		field: 'transactions',
		args: {
			where: 'TransactionWhereInput',
			sortBy: 'TransactionSortingInput',
			after: 'String',
			first: 'Int',
		},
		select: `totalCount pageInfo{${page}} edges {node{${tx} order{id number} checkout{id}}}`,
	},
	'transactions.get': {
		field: 'transaction',
		args: { id: 'ID', token: 'UUID' },
		select: `${tx} order{id number} checkout{id} events{${txEvent}}`,
	},
	'transactions.create': {
		mutation: true,
		field: 'transactionCreate',
		args: {
			id: 'ID!',
			transaction: 'TransactionCreateInput!',
			transactionEvent: 'TransactionEventInput',
		},
		select: `transaction{${tx}} errors{field message code}`,
	},
	'transactions.update': {
		mutation: true,
		field: 'transactionUpdate',
		args: {
			id: 'ID',
			token: 'UUID',
			transaction: 'TransactionUpdateInput',
			transactionEvent: 'TransactionEventInput',
		},
		select: `transaction{${tx}} errors{field message code}`,
	},
	'transactions.reportEvent': {
		mutation: true,
		field: 'transactionEventReport',
		args: {
			amount: 'PositiveDecimal',
			availableActions: '[TransactionActionEnum!]',
			externalUrl: 'String',
			id: 'ID',
			message: 'String',
			paymentMethodDetails: 'PaymentMethodDetailsInput',
			pspReference: 'String!',
			time: 'DateTime',
			token: 'UUID',
			transactionMetadata: '[MetadataInput!]',
			transactionPrivateMetadata: '[MetadataInput!]',
			type: 'TransactionEventTypeEnum!',
		},
		select: `alreadyProcessed transaction{${tx}} transactionEvent{${txEvent}} errors{field message code}`,
	},
	'transactions.requestAction': {
		mutation: true,
		field: 'transactionRequestAction',
		args: {
			actionType: 'TransactionActionEnum!',
			amount: 'PositiveDecimal',
			id: 'ID',
			refundReason: 'String',
			refundReasonReference: 'ID',
			token: 'UUID',
		},
		select: `transaction{${tx}} errors{field message code}`,
	},
	'checkouts.list': {
		field: 'checkouts',
		args: {
			sortBy: 'CheckoutSortingInput',
			filter: 'CheckoutFilterInput',
			channel: 'String',
			after: 'String',
			first: 'Int',
		},
		select: `totalCount pageInfo{${page}} edges {node{${checkoutRow}}}`,
	},
	'checkouts.get': {
		field: 'checkout',
		args: { id: 'ID' },
		select: `${checkout}`,
	},
	'checkouts.getTotals': {
		field: 'checkout',
		args: { id: 'ID' },
		select: `id subtotalPrice{${taxed}} shippingPrice{${taxed}} totalPrice{${taxed}} totalBalance{${money}}`,
	},
	'checkouts.listShippingMethods': {
		field: 'checkout',
		args: { id: 'ID' },
		select: `id shippingMethods{id name price{${money}} minimumDeliveryDays maximumDeliveryDays} availableCollectionPoints{id name address{${addr}}}`,
	},
	'checkouts.getPrivateMetadata': {
		field: 'checkout',
		args: { id: 'ID' },
		select: `id privateMetadata{${meta}}`,
	},
	'checkouts.create': {
		mutation: true,
		field: 'checkoutCreate',
		args: { input: 'CheckoutCreateInput!' },
		select: `checkout{${checkoutRef}} errors{field message code}`,
	},
	'checkouts.createFromOrder': {
		mutation: true,
		field: 'checkoutCreateFromOrder',
		args: { id: 'ID!' },
		select: `checkout{${checkoutRef}} unavailableVariants{message code variantId lineId} errors{field message code}`,
	},
	'checkouts.addLines': {
		mutation: true,
		field: 'checkoutLinesAdd',
		args: { id: 'ID', lines: '[CheckoutLineInput!]!' },
		select: `checkout{${checkoutRef}} errors{field message code}`,
	},
	'checkouts.updateLines': {
		mutation: true,
		field: 'checkoutLinesUpdate',
		args: { id: 'ID', lines: '[CheckoutLineUpdateInput!]!' },
		select: `checkout{${checkoutRef}} errors{field message code}`,
	},
	'checkouts.deleteLines': {
		mutation: true,
		field: 'checkoutLinesDelete',
		args: { id: 'ID', linesIds: '[ID!]!' },
		select: `checkout{${checkoutRef}} errors{field message code}`,
	},
	'checkouts.setEmail': {
		mutation: true,
		field: 'checkoutEmailUpdate',
		args: { email: 'String!', id: 'ID' },
		select: `checkout{${checkoutRef}} errors{field message code}`,
	},
	'checkouts.setShippingAddress': {
		mutation: true,
		field: 'checkoutShippingAddressUpdate',
		args: {
			id: 'ID',
			saveAddress: 'Boolean',
			shippingAddress: 'AddressInput!',
			validationRules: 'CheckoutAddressValidationRules',
		},
		select: `checkout{id shippingAddress{${addr}}} errors{field message code}`,
	},
	'checkouts.setBillingAddress': {
		mutation: true,
		field: 'checkoutBillingAddressUpdate',
		args: {
			billingAddress: 'AddressInput!',
			id: 'ID',
			saveAddress: 'Boolean',
			validationRules: 'CheckoutAddressValidationRules',
		},
		select: `checkout{id billingAddress{${addr}}} errors{field message code}`,
	},
	'checkouts.setDeliveryMethod': {
		mutation: true,
		field: 'checkoutDeliveryMethodUpdate',
		args: { deliveryMethodId: 'ID', id: 'ID' },
		select: `checkout{${checkoutRef}} errors{field message code}`,
	},
	'checkouts.setLanguage': {
		mutation: true,
		field: 'checkoutLanguageCodeUpdate',
		args: { id: 'ID', languageCode: 'LanguageCodeEnum!' },
		select: 'checkout{id languageCode} errors{field message code}',
	},
	'checkouts.setNote': {
		mutation: true,
		field: 'checkoutCustomerNoteUpdate',
		args: { customerNote: 'String!', id: 'ID!' },
		select: 'checkout{id customerNote} errors{field message code}',
	},
	'checkouts.attachCustomer': {
		mutation: true,
		field: 'checkoutCustomerAttach',
		args: { customerId: 'ID', id: 'ID' },
		select: 'checkout{id email user{id}} errors{field message code}',
	},
	'checkouts.detachCustomer': {
		mutation: true,
		field: 'checkoutCustomerDetach',
		args: { id: 'ID' },
		select: 'checkout{id email user{id}} errors{field message code}',
	},
	'checkouts.addPromoCode': {
		mutation: true,
		field: 'checkoutAddPromoCode',
		args: { id: 'ID', promoCode: 'String!' },
		select: `checkout{${checkoutRef}} errors{field message code}`,
	},
	'checkouts.removePromoCode': {
		mutation: true,
		field: 'checkoutRemovePromoCode',
		args: { id: 'ID', promoCode: 'String', promoCodeId: 'ID' },
		select: `checkout{${checkoutRef}} errors{field message code}`,
	},
	'checkouts.complete': {
		mutation: true,
		field: 'checkoutComplete',
		args: { id: 'ID', metadata: '[MetadataInput!]', redirectUrl: 'String' },
		select: `order{${orderRef}} confirmationNeeded errors{field message code}`,
	},
	'checkouts.createOrder': {
		mutation: true,
		field: 'orderCreateFromCheckout',
		args: {
			id: 'ID!',
			metadata: '[MetadataInput!]',
			privateMetadata: '[MetadataInput!]',
			removeCheckout: 'Boolean',
		},
		select: `order{${orderRef}} errors{field message code}`,
	},
	'checkouts.delete': {
		mutation: true,
		field: 'checkoutDelete',
		args: { id: 'ID!' },
		select: 'errors{field message code}',
	},
	'customers.list': {
		field: 'customers',
		args: {
			where: 'CustomerWhereInput',
			sortBy: 'UserSortingInput',
			search: 'String',
			after: 'String',
			first: 'Int',
		},
		select: `totalCount pageInfo{${page}} edges {node{${customerRow}}}`,
	},
	'customers.get': {
		field: 'user',
		args: { id: 'ID', email: 'String', externalReference: 'String' },
		select: `${customer}`,
	},
	'customers.listOrders': {
		field: 'user',
		args: { id: 'ID', email: 'String', externalReference: 'String' },
		inner: {
			field: 'orders',
			args: { where: 'CustomerOrderWhereInput', after: 'String', first: 'Int' },
		},
		select: `totalCount pageInfo{${page}} edges {node{${orderRow}}}`,
	},
	'customers.listGiftCards': {
		field: 'user',
		args: { id: 'ID', email: 'String', externalReference: 'String' },
		inner: { field: 'giftCards', args: { after: 'String', first: 'Int' } },
		select: `totalCount pageInfo{${page}} edges {node{${gift}}}`,
	},
	'customers.listEvents': {
		field: 'user',
		args: { id: 'ID', email: 'String', externalReference: 'String' },
		select: 'id events{id date type message count order{id number}}',
	},
	'customers.getPrivateMetadata': {
		field: 'user',
		args: { id: 'ID', email: 'String', externalReference: 'String' },
		select: `id privateMetadata{${meta}}`,
	},
	'customers.create': {
		mutation: true,
		field: 'customerCreate',
		args: { input: 'UserCreateInput!' },
		select: `user{${customerRow}} errors{field message code}`,
	},
	'customers.createAndInvite': {
		mutation: true,
		field: 'customerCreate',
		args: { input: 'UserCreateInput!' },
		select: `user{${customerRow}} errors{field message code}`,
	},
	'customers.update': {
		mutation: true,
		field: 'customerUpdate',
		args: { externalReference: 'String', id: 'ID', input: 'CustomerInput!' },
		select: `user{${customerRow}} errors{field message code}`,
	},
	'customers.updateAccess': {
		mutation: true,
		field: 'customerUpdate',
		args: { externalReference: 'String', id: 'ID', input: 'CustomerInput!' },
		select: `user{${customerRow}} errors{field message code}`,
	},
	'customers.bulkUpdate': {
		mutation: true,
		field: 'customerBulkUpdate',
		args: {
			customers: '[CustomerBulkUpdateInput!]!',
			errorPolicy: 'ErrorPolicyEnum',
		},
		select:
			'count results{customer{id email} errors{path message code}} errors{path message code}',
	},
	'customers.setActive': {
		mutation: true,
		field: 'userBulkSetActive',
		args: { ids: '[ID!]!', isActive: 'Boolean!' },
		select: 'count errors{field message code}',
	},
	'customers.delete': {
		mutation: true,
		field: 'customerDelete',
		args: { externalReference: 'String', id: 'ID' },
		select: 'user{id email} errors{field message code}',
	},
	'customers.bulkDelete': {
		mutation: true,
		field: 'customerBulkDelete',
		args: { ids: '[ID!]!' },
		select: 'count errors{field message code}',
	},
	'addresses.get': {
		field: 'address',
		args: { id: 'ID!' },
		select: `${addr} isDefaultShippingAddress isDefaultBillingAddress metadata{${meta}}`,
	},
	'addresses.create': {
		mutation: true,
		field: 'addressCreate',
		args: { input: 'AddressInput!', userId: 'ID!' },
		select: `address{${addr}} errors{field message code}`,
	},
	'addresses.update': {
		mutation: true,
		field: 'addressUpdate',
		args: { id: 'ID!', input: 'AddressInput!' },
		select: `address{${addr}} errors{field message code}`,
	},
	'addresses.setDefault': {
		mutation: true,
		field: 'addressSetDefault',
		args: { addressId: 'ID!', type: 'AddressTypeEnum!', userId: 'ID!' },
		select:
			'user{id defaultShippingAddress{id} defaultBillingAddress{id}} errors{field message code}',
	},
	'addresses.delete': {
		mutation: true,
		field: 'addressDelete',
		args: { id: 'ID!' },
		select: 'address{id} user{id} errors{field message code}',
	},
	'customerTypes.list': {
		field: 'customerTypes',
		args: {
			where: 'CustomerTypeWhereInput',
			search: 'String',
			sortBy: 'CustomerTypeSortingInput',
			after: 'String',
			first: 'Int',
		},
		select: `totalCount pageInfo{${page}} edges {node{${cType}}}`,
	},
	'customerTypes.get': {
		field: 'customerType',
		args: { id: 'ID!' },
		select: `${cType}`,
	},
	'customerTypes.create': {
		mutation: true,
		field: 'customerTypeCreate',
		args: { input: 'CustomerTypeCreateInput!' },
		select: `customerType{${cType}} errors{field message code}`,
	},
	'customerTypes.update': {
		mutation: true,
		field: 'customerTypeUpdate',
		args: { id: 'ID!', input: 'CustomerTypeUpdateInput!' },
		select: `customerType{${cType}} errors{field message code}`,
	},
	'customerTypes.assignAttributes': {
		mutation: true,
		field: 'customerTypeAssignAttributes',
		args: { attributeIds: '[ID!]!', customerTypeId: 'ID!' },
		select: `customerType{${cType}} errors{field message code}`,
	},
	'customerTypes.unassignAttributes': {
		mutation: true,
		field: 'customerTypeUnassignAttributes',
		args: { attributeIds: '[ID!]!', customerTypeId: 'ID!' },
		select: `customerType{${cType}} errors{field message code}`,
	},
	'customerTypes.reorderAttributes': {
		mutation: true,
		field: 'customerTypeReorderAttributes',
		args: { customerTypeId: 'ID!', moves: '[ReorderInput!]!' },
		select: `customerType{${cType}} errors{field message code}`,
	},
	'customerTypes.delete': {
		mutation: true,
		field: 'customerTypeDelete',
		args: { id: 'ID!' },
		select: 'customerType{id name} errors{field message code}',
	},
	'giftCards.list': {
		field: 'giftCards',
		args: {
			sortBy: 'GiftCardSortingInput',
			filter: 'GiftCardFilterInput',
			search: 'String',
			after: 'String',
			first: 'Int',
		},
		select: `totalCount pageInfo{${page}} edges {node{${gift}}}`,
	},
	'giftCards.get': {
		field: 'giftCard',
		args: { id: 'ID!' },
		select: `${gift} events{${giftEvent}}`,
	},
	'giftCards.listCurrencies': { field: 'giftCardCurrencies', args: {} },
	'giftCards.listTags': {
		field: 'giftCardTags',
		args: { filter: 'GiftCardTagFilterInput', after: 'String', first: 'Int' },
		select: `totalCount pageInfo{${page}} edges {node{id name}}`,
	},
	'giftCards.create': {
		mutation: true,
		field: 'giftCardCreate',
		args: { input: 'GiftCardCreateInput!' },
		select: `giftCard{${gift}} errors{field message code}`,
	},
	'giftCards.bulkCreate': {
		mutation: true,
		field: 'giftCardBulkCreate',
		args: { input: 'GiftCardBulkCreateInput!' },
		select: `count giftCards{id last4CodeChars isActive initialBalance{${money}}} errors{field message code}`,
	},
	'giftCards.update': {
		mutation: true,
		field: 'giftCardUpdate',
		args: { id: 'ID!', input: 'GiftCardUpdateInput!' },
		select: `giftCard{${gift}} errors{field message code}`,
	},
	'giftCards.adjustBalance': {
		mutation: true,
		field: 'giftCardBalanceAdjust',
		args: { amount: 'Decimal!', id: 'ID!' },
		select: `giftCard{${gift}} errors{field message code}`,
	},
	'giftCards.activate': {
		mutation: true,
		field: 'giftCardActivate',
		args: { id: 'ID!' },
		select: 'giftCard{id isActive} errors{field message code}',
	},
	'giftCards.deactivate': {
		mutation: true,
		field: 'giftCardDeactivate',
		args: { id: 'ID!' },
		select: 'giftCard{id isActive} errors{field message code}',
	},
	'giftCards.bulkActivate': {
		mutation: true,
		field: 'giftCardBulkActivate',
		args: { ids: '[ID!]!' },
		select: 'count errors{field message code}',
	},
	'giftCards.bulkDeactivate': {
		mutation: true,
		field: 'giftCardBulkDeactivate',
		args: { ids: '[ID!]!' },
		select: 'count errors{field message code}',
	},
	'giftCards.resend': {
		mutation: true,
		field: 'giftCardResend',
		args: { input: 'GiftCardResendInput!' },
		select: 'giftCard{id} errors{field message code}',
	},
	'giftCards.assignCustomer': {
		mutation: true,
		field: 'giftCardAssignUser',
		args: { id: 'ID!', userId: 'ID!' },
		select: 'giftCard{id} errors{field message code}',
	},
	'giftCards.unassignCustomer': {
		mutation: true,
		field: 'giftCardUnassignUser',
		args: { id: 'ID!' },
		select: 'giftCard{id} errors{field message code}',
	},
	'giftCards.addNote': {
		mutation: true,
		field: 'giftCardAddNote',
		args: { id: 'ID!', input: 'GiftCardAddNoteInput!' },
		select: `event{${giftEvent}} errors{field message code}`,
	},
	'giftCards.delete': {
		mutation: true,
		field: 'giftCardDelete',
		args: { id: 'ID!' },
		select: 'giftCard{id} errors{field message code}',
	},
	'giftCards.bulkDelete': {
		mutation: true,
		field: 'giftCardBulkDelete',
		args: { ids: '[ID!]!' },
		select: 'count errors{field message code}',
	},
	'vouchers.list': {
		field: 'vouchers',
		args: {
			filter: 'VoucherFilterInput',
			sortBy: 'VoucherSortingInput',
			channel: 'String',
			after: 'String',
			first: 'Int',
		},
		select: `totalCount pageInfo{${page}} edges {node{${voucher}}}`,
	},
	'vouchers.get': {
		field: 'voucher',
		args: { id: 'ID!', externalReference: 'String', channel: 'String' },
		select: `${voucher}`,
	},
	'vouchers.listCodes': {
		field: 'voucher',
		args: { id: 'ID!', externalReference: 'String', channel: 'String' },
		inner: { field: 'codes', args: { after: 'String', first: 'Int' } },
		select: `totalCount pageInfo{${page}} edges {node{id code used isActive createdAt}}`,
	},
	'vouchers.listProducts': {
		field: 'voucher',
		args: { id: 'ID!', externalReference: 'String', channel: 'String' },
		inner: { field: 'products', args: { after: 'String', first: 'Int' } },
		select: `totalCount pageInfo{${page}} edges {node{id name slug}}`,
	},
	'vouchers.listVariants': {
		field: 'voucher',
		args: { id: 'ID!', externalReference: 'String', channel: 'String' },
		inner: { field: 'variants', args: { after: 'String', first: 'Int' } },
		select: `totalCount pageInfo{${page}} edges {node{id name sku product{id name}}}`,
	},
	'vouchers.listCategories': {
		field: 'voucher',
		args: { id: 'ID!', externalReference: 'String', channel: 'String' },
		inner: { field: 'categories', args: { after: 'String', first: 'Int' } },
		select: `totalCount pageInfo{${page}} edges {node{id name slug}}`,
	},
	'vouchers.listCollections': {
		field: 'voucher',
		args: { id: 'ID!', externalReference: 'String', channel: 'String' },
		inner: { field: 'collections', args: { after: 'String', first: 'Int' } },
		select: `totalCount pageInfo{${page}} edges {node{id name slug}}`,
	},
	'vouchers.create': {
		mutation: true,
		field: 'voucherCreate',
		args: { input: 'VoucherInput!' },
		select: `voucher{${voucher}} errors{field message code}`,
	},
	'vouchers.update': {
		mutation: true,
		field: 'voucherUpdate',
		args: { externalReference: 'String', id: 'ID!', input: 'VoucherInput!' },
		select: `voucher{${voucher}} errors{field message code}`,
	},
	'vouchers.updateChannels': {
		mutation: true,
		field: 'voucherChannelListingUpdate',
		args: {
			externalReference: 'String',
			id: 'ID!',
			input: 'VoucherChannelListingInput!',
		},
		select: `voucher{${voucher}} errors{field message code}`,
	},
	'vouchers.addItems': {
		mutation: true,
		field: 'voucherCataloguesAdd',
		args: { externalReference: 'String', id: 'ID!', input: 'CatalogueInput!' },
		select: 'voucher{id name} errors{field message code}',
	},
	'vouchers.removeItems': {
		mutation: true,
		field: 'voucherCataloguesRemove',
		args: { externalReference: 'String', id: 'ID!', input: 'CatalogueInput!' },
		select: 'voucher{id name} errors{field message code}',
	},
	'vouchers.deleteCodes': {
		mutation: true,
		field: 'voucherCodeBulkDelete',
		args: { ids: '[ID!]!' },
		select: 'count errors{path message code}',
	},
	'vouchers.delete': {
		mutation: true,
		field: 'voucherDelete',
		args: { externalReference: 'String', id: 'ID!' },
		select: 'voucher{id name} errors{field message code}',
	},
	'vouchers.bulkDelete': {
		mutation: true,
		field: 'voucherBulkDelete',
		args: { ids: '[ID!]!' },
		select: 'count errors{field message code}',
	},
	'promotions.list': {
		field: 'promotions',
		args: {
			where: 'PromotionWhereInput',
			sortBy: 'PromotionSortingInput',
			after: 'String',
			first: 'Int',
		},
		select: `totalCount pageInfo{${page}} edges {node{${promotion}}}`,
	},
	'promotions.get': {
		field: 'promotion',
		args: { id: 'ID!', externalReference: 'String' },
		select: `${promotion}`,
	},
	'promotions.create': {
		mutation: true,
		field: 'promotionCreate',
		args: { input: 'PromotionCreateInput!' },
		select: `promotion{${promotion}} errors{field message code}`,
	},
	'promotions.update': {
		mutation: true,
		field: 'promotionUpdate',
		args: {
			externalReference: 'String',
			id: 'ID!',
			input: 'PromotionUpdateInput!',
		},
		select: `promotion{${promotion}} errors{field message code}`,
	},
	'promotions.delete': {
		mutation: true,
		field: 'promotionDelete',
		args: { externalReference: 'String', id: 'ID!' },
		select: 'promotion{id name} errors{field message code}',
	},
	'promotions.bulkDelete': {
		mutation: true,
		field: 'promotionBulkDelete',
		args: { ids: '[ID!]!' },
		select: 'count errors{field message code}',
	},
	'promotionRules.create': {
		mutation: true,
		field: 'promotionRuleCreate',
		args: { input: 'PromotionRuleCreateInput!' },
		select: `promotionRule{${rule}} errors{field message code}`,
	},
	'promotionRules.update': {
		mutation: true,
		field: 'promotionRuleUpdate',
		args: { id: 'ID!', input: 'PromotionRuleUpdateInput!' },
		select: `promotionRule{${rule}} errors{field message code}`,
	},
	'promotionRules.delete': {
		mutation: true,
		field: 'promotionRuleDelete',
		args: { id: 'ID!' },
		select: 'promotionRule{id name} errors{field message code}',
	},
	'shippingZones.list': {
		field: 'shippingZones',
		args: {
			filter: 'ShippingZoneFilterInput',
			channel: 'String',
			after: 'String',
			first: 'Int',
		},
		select: `totalCount pageInfo{${page}} edges {node{${zone}}}`,
	},
	'shippingZones.get': {
		field: 'shippingZone',
		args: { id: 'ID!', channel: 'String' },
		select: `${zone}`,
	},
	'shippingZones.create': {
		mutation: true,
		field: 'shippingZoneCreate',
		args: { input: 'ShippingZoneCreateInput!' },
		select: `shippingZone{${zone}} errors{field message code}`,
	},
	'shippingZones.update': {
		mutation: true,
		field: 'shippingZoneUpdate',
		args: { id: 'ID!', input: 'ShippingZoneUpdateInput!' },
		select: `shippingZone{${zone}} errors{field message code}`,
	},
	'shippingZones.delete': {
		mutation: true,
		field: 'shippingZoneDelete',
		args: { id: 'ID!' },
		select: 'shippingZone{id name} errors{field message code}',
	},
	'shippingZones.bulkDelete': {
		mutation: true,
		field: 'shippingZoneBulkDelete',
		args: { ids: '[ID!]!' },
		select: 'count errors{field message code}',
	},
	'shippingMethods.create': {
		mutation: true,
		field: 'shippingPriceCreate',
		args: { input: 'ShippingPriceInput!' },
		select: `shippingMethod{${ship}} errors{field message code}`,
	},
	'shippingMethods.update': {
		mutation: true,
		field: 'shippingPriceUpdate',
		args: { id: 'ID!', input: 'ShippingPriceInput!' },
		select: `shippingMethod{${ship}} errors{field message code}`,
	},
	'shippingMethods.updateChannels': {
		mutation: true,
		field: 'shippingMethodChannelListingUpdate',
		args: { id: 'ID!', input: 'ShippingMethodChannelListingInput!' },
		select: `shippingMethod{${ship}} errors{field message code}`,
	},
	'shippingMethods.excludeProducts': {
		mutation: true,
		field: 'shippingPriceExcludeProducts',
		args: { id: 'ID!', input: 'ShippingPriceExcludeProductsInput!' },
		select: 'shippingMethod{id name} errors{field message code}',
	},
	'shippingMethods.includeProducts': {
		mutation: true,
		field: 'shippingPriceRemoveProductFromExclude',
		args: { id: 'ID!', products: '[ID!]!' },
		select: 'shippingMethod{id name} errors{field message code}',
	},
	'shippingMethods.delete': {
		mutation: true,
		field: 'shippingPriceDelete',
		args: { id: 'ID!' },
		select: 'shippingMethod{id name} errors{field message code}',
	},
	'shippingMethods.bulkDelete': {
		mutation: true,
		field: 'shippingPriceBulkDelete',
		args: { ids: '[ID!]!' },
		select: 'count errors{field message code}',
	},
	'taxes.listClasses': {
		field: 'taxClasses',
		args: {
			sortBy: 'TaxClassSortingInput',
			filter: 'TaxClassFilterInput',
			after: 'String',
			first: 'Int',
		},
		select: `totalCount pageInfo{${page}} edges {node{${taxClass}}}`,
	},
	'taxes.getClass': {
		field: 'taxClass',
		args: { id: 'ID!' },
		select: `${taxClass}`,
	},
	'taxes.createClass': {
		mutation: true,
		field: 'taxClassCreate',
		args: { input: 'TaxClassCreateInput!' },
		select: `taxClass{${taxClass}} errors{field message code}`,
	},
	'taxes.updateClass': {
		mutation: true,
		field: 'taxClassUpdate',
		args: { id: 'ID!', input: 'TaxClassUpdateInput!' },
		select: `taxClass{${taxClass}} errors{field message code}`,
	},
	'taxes.deleteClass': {
		mutation: true,
		field: 'taxClassDelete',
		args: { id: 'ID!' },
		select: 'taxClass{id name} errors{field message code}',
	},
	'taxes.listCountries': {
		field: 'taxCountryConfigurations',
		args: {},
		select: `country{${country}} taxClassCountryRates{rate taxClass{id name}}`,
	},
	'taxes.getCountry': {
		field: 'taxCountryConfiguration',
		args: { countryCode: 'CountryCode!' },
		select: `country{${country}} taxClassCountryRates{rate taxClass{id name}}`,
	},
	'taxes.setCountryRates': {
		mutation: true,
		field: 'taxCountryConfigurationUpdate',
		args: {
			countryCode: 'CountryCode!',
			updateTaxClassRates: '[TaxClassRateInput!]!',
		},
		select: `taxCountryConfiguration{country{${country}} taxClassCountryRates{rate taxClass{id name}}} errors{field message code}`,
	},
	'taxes.deleteCountry': {
		mutation: true,
		field: 'taxCountryConfigurationDelete',
		args: { countryCode: 'CountryCode!' },
		select: `taxCountryConfiguration{country{${country}}} errors{field message code}`,
	},
	'taxes.listConfigurations': {
		field: 'taxConfigurations',
		args: {
			filter: 'TaxConfigurationFilterInput',
			after: 'String',
			first: 'Int',
		},
		select: `totalCount pageInfo{${page}} edges {node{${taxConf}}}`,
	},
	'taxes.getConfiguration': {
		field: 'taxConfiguration',
		args: { id: 'ID!' },
		select: `${taxConf}`,
	},
	'taxes.updateConfiguration': {
		mutation: true,
		field: 'taxConfigurationUpdate',
		args: { id: 'ID!', input: 'TaxConfigurationUpdateInput!' },
		select: `taxConfiguration{${taxConf}} errors{field message code}`,
	},
	'taxes.setExemption': {
		mutation: true,
		field: 'taxExemptionManage',
		args: { id: 'ID!', taxExemption: 'Boolean!' },
		select: `taxableObject{... on Order{id total{${taxed}}} ... on Checkout{id}} errors{field message code}`,
	},
	'pages.list': {
		field: 'pages',
		args: {
			sortBy: 'PageSortingInput',
			search: 'String',
			where: 'PageWhereInput',
			channel: 'String',
			after: 'String',
			first: 'Int',
		},
		select: `totalCount pageInfo{${page}} edges {node{${pageRow}}}`,
	},
	'pages.get': {
		field: 'page',
		args: {
			id: 'ID',
			slug: 'String',
			slugLanguageCode: 'LanguageCodeEnum',
			channel: 'String',
		},
		select: `${pageFull}`,
	},
	'pages.create': {
		mutation: true,
		field: 'pageCreate',
		args: { input: 'PageCreateInput!' },
		select: `page{${pageRow}} errors{field message code}`,
	},
	'pages.update': {
		mutation: true,
		field: 'pageUpdate',
		args: { id: 'ID!', input: 'PageInput!' },
		select: `page{${pageRow}} errors{field message code}`,
	},
	'pages.reorderAttributeValues': {
		mutation: true,
		field: 'pageReorderAttributeValues',
		args: { attributeId: 'ID!', moves: '[ReorderInput!]!', pageId: 'ID!' },
		select: 'page{id title} errors{field message code}',
	},
	'pages.setPublished': {
		mutation: true,
		field: 'pageBulkPublish',
		args: { ids: '[ID!]!', isPublished: 'Boolean!' },
		select: 'count errors{field message code}',
	},
	'pages.delete': {
		mutation: true,
		field: 'pageDelete',
		args: { id: 'ID!' },
		select: 'page{id title} errors{field message code}',
	},
	'pages.bulkDelete': {
		mutation: true,
		field: 'pageBulkDelete',
		args: { ids: '[ID!]!' },
		select: 'count errors{field message code}',
	},
	'pageTypes.list': {
		field: 'pageTypes',
		args: {
			sortBy: 'PageTypeSortingInput',
			filter: 'PageTypeFilterInput',
			after: 'String',
			first: 'Int',
		},
		select: `totalCount pageInfo{${page}} edges {node{${pageType}}}`,
	},
	'pageTypes.get': {
		field: 'pageType',
		args: { id: 'ID!' },
		select: `${pageType} hasPages`,
	},
	'pageTypes.listAvailableAttributes': {
		field: 'pageType',
		args: { id: 'ID!' },
		inner: {
			field: 'availableAttributes',
			args: {
				where: 'AttributeWhereInput',
				search: 'String',
				after: 'String',
				first: 'Int',
			},
		},
		select: `totalCount pageInfo{${page}} edges {node{${attrRow}}}`,
	},
	'pageTypes.create': {
		mutation: true,
		field: 'pageTypeCreate',
		args: { input: 'PageTypeCreateInput!' },
		select: `pageType{${pageType}} errors{field message code}`,
	},
	'pageTypes.update': {
		mutation: true,
		field: 'pageTypeUpdate',
		args: { id: 'ID', input: 'PageTypeUpdateInput!' },
		select: `pageType{${pageType}} errors{field message code}`,
	},
	'pageTypes.assignAttributes': {
		mutation: true,
		field: 'pageAttributeAssign',
		args: { attributeIds: '[ID!]!', pageTypeId: 'ID!' },
		select: `pageType{${pageType}} errors{field message code}`,
	},
	'pageTypes.unassignAttributes': {
		mutation: true,
		field: 'pageAttributeUnassign',
		args: { attributeIds: '[ID!]!', pageTypeId: 'ID!' },
		select: `pageType{${pageType}} errors{field message code}`,
	},
	'pageTypes.reorderAttributes': {
		mutation: true,
		field: 'pageTypeReorderAttributes',
		args: { moves: '[ReorderInput!]!', pageTypeId: 'ID!' },
		select: `pageType{${pageType}} errors{field message code}`,
	},
	'pageTypes.delete': {
		mutation: true,
		field: 'pageTypeDelete',
		args: { id: 'ID!' },
		select: 'pageType{id name} errors{field message code}',
	},
	'pageTypes.bulkDelete': {
		mutation: true,
		field: 'pageTypeBulkDelete',
		args: { ids: '[ID!]!' },
		select: 'count errors{field message code}',
	},
	'menus.list': {
		field: 'menus',
		args: {
			channel: 'String',
			sortBy: 'MenuSortingInput',
			filter: 'MenuFilterInput',
			after: 'String',
			first: 'Int',
		},
		select: `totalCount pageInfo{${page}} edges {node{id name slug}}`,
	},
	'menus.get': {
		field: 'menu',
		args: { channel: 'String', id: 'ID', name: 'String', slug: 'String' },
		select: `${menu}`,
	},
	'menus.create': {
		mutation: true,
		field: 'menuCreate',
		args: { input: 'MenuCreateInput!' },
		select: `menu{${menu}} errors{field message code}`,
	},
	'menus.update': {
		mutation: true,
		field: 'menuUpdate',
		args: { id: 'ID!', input: 'MenuInput!' },
		select: 'menu{id name slug} errors{field message code}',
	},
	'menus.assign': {
		mutation: true,
		field: 'assignNavigation',
		args: { menu: 'ID', navigationType: 'NavigationType!' },
		select: 'menu{id name slug} errors{field message code}',
	},
	'menus.delete': {
		mutation: true,
		field: 'menuDelete',
		args: { id: 'ID!' },
		select: 'menu{id name} errors{field message code}',
	},
	'menus.bulkDelete': {
		mutation: true,
		field: 'menuBulkDelete',
		args: { ids: '[ID!]!' },
		select: 'count errors{field message code}',
	},
	'menuItems.list': {
		field: 'menuItems',
		args: {
			channel: 'String',
			sortBy: 'MenuItemSortingInput',
			filter: 'MenuItemFilterInput',
			after: 'String',
			first: 'Int',
		},
		select: `totalCount pageInfo{${page}} edges {node{${itemRef} menu{id name}}}`,
	},
	'menuItems.get': {
		field: 'menuItem',
		args: { id: 'ID!', channel: 'String' },
		select: `${item}`,
	},
	'menuItems.create': {
		mutation: true,
		field: 'menuItemCreate',
		args: { input: 'MenuItemCreateInput!' },
		select: `menuItem{${item}} errors{field message code}`,
	},
	'menuItems.update': {
		mutation: true,
		field: 'menuItemUpdate',
		args: { id: 'ID!', input: 'MenuItemInput!' },
		select: `menuItem{${item}} errors{field message code}`,
	},
	'menuItems.move': {
		mutation: true,
		field: 'menuItemMove',
		args: { menu: 'ID!', moves: '[MenuItemMoveInput!]!' },
		select: `menu{${menu}} errors{field message code}`,
	},
	'menuItems.delete': {
		mutation: true,
		field: 'menuItemDelete',
		args: { id: 'ID!' },
		select: 'menuItem{id name} errors{field message code}',
	},
	'menuItems.bulkDelete': {
		mutation: true,
		field: 'menuItemBulkDelete',
		args: { ids: '[ID!]!' },
		select: 'count errors{field message code}',
	},
	'translations.list': {
		field: 'translations',
		args: { kind: 'TranslatableKinds!', after: 'String', first: 'Int' },
		extra: { languageCode: 'LanguageCodeEnum!' },
		select: `totalCount pageInfo{${page}} edges {node{${translatable}}}`,
	},
	'translations.get': {
		field: 'translation',
		args: { id: 'ID!', kind: 'TranslatableKinds!' },
		extra: { languageCode: 'LanguageCodeEnum!' },
		select: `${translatable}`,
	},
	'translations.updateProduct': {
		mutation: true,
		field: 'productTranslate',
		args: {
			externalReference: 'String',
			id: 'ID!',
			input: 'TranslationInput!',
			languageCode: 'LanguageCodeEnum!',
		},
		select: 'product{id name} errors{field message code}',
	},
	'translations.updateVariant': {
		mutation: true,
		field: 'productVariantTranslate',
		args: {
			externalReference: 'String',
			id: 'ID!',
			input: 'NameTranslationInput!',
			languageCode: 'LanguageCodeEnum!',
		},
		select: 'productVariant{id name} errors{field message code}',
	},
	'translations.updateMedia': {
		mutation: true,
		field: 'productMediaTranslate',
		args: {
			id: 'ID!',
			input: 'ProductMediaTranslationInput!',
			languageCode: 'LanguageCodeEnum!',
		},
		select: 'productMedia{id alt} errors{field message code}',
	},
	'translations.updateCategory': {
		mutation: true,
		field: 'categoryTranslate',
		args: {
			externalReference: 'String',
			id: 'ID!',
			input: 'TranslationInput!',
			languageCode: 'LanguageCodeEnum!',
		},
		select: 'category{id name} errors{field message code}',
	},
	'translations.updateCollection': {
		mutation: true,
		field: 'collectionTranslate',
		args: {
			externalReference: 'String',
			id: 'ID!',
			input: 'TranslationInput!',
			languageCode: 'LanguageCodeEnum!',
		},
		select: 'collection{id name} errors{field message code}',
	},
	'translations.updateAttribute': {
		mutation: true,
		field: 'attributeTranslate',
		args: {
			externalReference: 'String',
			id: 'ID!',
			input: 'NameTranslationInput!',
			languageCode: 'LanguageCodeEnum!',
		},
		select: 'attribute{id name} errors{field message code}',
	},
	'translations.updateAttributeValue': {
		mutation: true,
		field: 'attributeValueTranslate',
		args: {
			externalReference: 'String',
			id: 'ID!',
			input: 'AttributeValueTranslationInput!',
			languageCode: 'LanguageCodeEnum!',
		},
		select: 'attributeValue{id name} errors{field message code}',
	},
	'translations.updatePage': {
		mutation: true,
		field: 'pageTranslate',
		args: {
			id: 'ID!',
			input: 'PageTranslationInput!',
			languageCode: 'LanguageCodeEnum!',
		},
		select: 'page{id title} errors{field message code}',
	},
	'translations.updateMenuItem': {
		mutation: true,
		field: 'menuItemTranslate',
		args: {
			id: 'ID!',
			input: 'NameTranslationInput!',
			languageCode: 'LanguageCodeEnum!',
		},
		select: 'menuItem{id name} errors{field message code}',
	},
	'translations.updateShippingMethod': {
		mutation: true,
		field: 'shippingPriceTranslate',
		args: {
			id: 'ID!',
			input: 'ShippingPriceTranslationInput!',
			languageCode: 'LanguageCodeEnum!',
		},
		select: 'shippingMethod{id name} errors{field message code}',
	},
	'translations.updateVoucher': {
		mutation: true,
		field: 'voucherTranslate',
		args: {
			externalReference: 'String',
			id: 'ID!',
			input: 'NameTranslationInput!',
			languageCode: 'LanguageCodeEnum!',
		},
		select: 'voucher{id name} errors{field message code}',
	},
	'translations.updatePromotion': {
		mutation: true,
		field: 'promotionTranslate',
		args: {
			externalReference: 'String',
			id: 'ID!',
			input: 'PromotionTranslationInput!',
			languageCode: 'LanguageCodeEnum!',
		},
		select: 'promotion{id name} errors{field message code}',
	},
	'translations.updatePromotionRule': {
		mutation: true,
		field: 'promotionRuleTranslate',
		args: {
			id: 'ID!',
			input: 'PromotionRuleTranslationInput!',
			languageCode: 'LanguageCodeEnum!',
		},
		select: 'promotionRule{id name} errors{field message code}',
	},
	'translations.updateShop': {
		mutation: true,
		field: 'shopSettingsTranslate',
		args: {
			input: 'ShopSettingsTranslationInput!',
			languageCode: 'LanguageCodeEnum!',
		},
		select: 'shop{id name} errors{field message code}',
	},
	'translations.bulkUpdateProducts': {
		mutation: true,
		field: 'productBulkTranslate',
		args: {
			errorPolicy: 'ErrorPolicyEnum',
			translations: '[ProductBulkTranslateInput!]!',
		},
		select:
			'count results{translation{id name} errors{path message code}} errors{path message code}',
	},
	'translations.bulkUpdateVariants': {
		mutation: true,
		field: 'productVariantBulkTranslate',
		args: {
			errorPolicy: 'ErrorPolicyEnum',
			translations: '[ProductVariantBulkTranslateInput!]!',
		},
		select:
			'count results{translation{id name} errors{path message code}} errors{path message code}',
	},
	'translations.bulkUpdateAttributes': {
		mutation: true,
		field: 'attributeBulkTranslate',
		args: {
			errorPolicy: 'ErrorPolicyEnum',
			translations: '[AttributeBulkTranslateInput!]!',
		},
		select:
			'count results{translation{id name} errors{path message code}} errors{path message code}',
	},
	'translations.bulkUpdateAttributeValues': {
		mutation: true,
		field: 'attributeValueBulkTranslate',
		args: {
			errorPolicy: 'ErrorPolicyEnum',
			translations: '[AttributeValueBulkTranslateInput!]!',
		},
		select:
			'count results{translation{id name} errors{path message code}} errors{path message code}',
	},
	'metadata.update': {
		mutation: true,
		field: 'updateMetadata',
		args: {
			externalReference: 'String',
			id: 'ID!',
			input: '[MetadataInput!]!',
			type: 'ExternalReferenceTypeEnum',
		},
		select: `item{metadata{${meta}}} errors{field message code}`,
	},
	'metadata.delete': {
		mutation: true,
		field: 'deleteMetadata',
		args: {
			externalReference: 'String',
			id: 'ID!',
			keys: '[String!]!',
			type: 'ExternalReferenceTypeEnum',
		},
		select: `item{metadata{${meta}}} errors{field message code}`,
	},
	'metadata.updatePrivate': {
		mutation: true,
		field: 'updatePrivateMetadata',
		args: {
			externalReference: 'String',
			id: 'ID!',
			input: '[MetadataInput!]!',
			type: 'ExternalReferenceTypeEnum',
		},
		select: `item{privateMetadata{${meta}}} errors{field message code}`,
	},
	'metadata.deletePrivate': {
		mutation: true,
		field: 'deletePrivateMetadata',
		args: {
			externalReference: 'String',
			id: 'ID!',
			keys: '[String!]!',
			type: 'ExternalReferenceTypeEnum',
		},
		select: `item{privateMetadata{${meta}}} errors{field message code}`,
	},
	'files.upload': {
		mutation: true,
		field: 'fileUpload',
		args: { file: 'Upload!' },
		file: 'file',
		select: 'uploadedFile{url contentType} errors{field message code}',
	},
	'webhooks.get': { field: 'webhook', args: { id: 'ID!' }, select: `${hook}` },
	'webhooks.listDeliveries': {
		field: 'webhook',
		args: { id: 'ID!' },
		inner: {
			field: 'eventDeliveries',
			args: {
				sortBy: 'EventDeliverySortingInput',
				filter: 'EventDeliveryFilterInput',
				after: 'String',
				first: 'Int',
			},
		},
		select: `totalCount pageInfo{${page}} edges {node{id createdAt status eventType attempts(first: 5){edges {node{id createdAt status responseStatusCode duration}}}}}`,
	},
	'webhooks.getSamplePayload': {
		field: 'webhookSamplePayload',
		args: { eventType: 'WebhookSampleEventTypeEnum!' },
	},
	'webhooks.create': {
		mutation: true,
		field: 'webhookCreate',
		args: { input: 'WebhookCreateInput!' },
		select: `webhook{${hook}} errors{field message code}`,
	},
	'webhooks.update': {
		mutation: true,
		field: 'webhookUpdate',
		args: { id: 'ID!', identifier: 'String', input: 'WebhookUpdateInput!' },
		select: `webhook{${hook}} errors{field message code}`,
	},
	'webhooks.retryDelivery': {
		mutation: true,
		field: 'eventDeliveryRetry',
		args: { id: 'ID!' },
		select: 'delivery{id status eventType} errors{field message code}',
	},
	'webhooks.delete': {
		mutation: true,
		field: 'webhookDelete',
		args: { id: 'ID!', identifier: 'String' },
		select: 'webhook{id name} errors{field message code}',
	},
	'apps.list': {
		field: 'apps',
		args: {
			filter: 'AppFilterInput',
			sortBy: 'AppSortingInput',
			after: 'String',
			first: 'Int',
		},
		select: `totalCount pageInfo{${page}} edges {node{${appRow}}}`,
	},
	'apps.get': { field: 'app', args: { id: 'ID' }, select: `${app}` },
	'apps.listProblems': {
		field: 'app',
		args: { id: 'ID' },
		select: `id problems{${problem}}`,
	},
	'apps.listExtensions': {
		field: 'appExtensions',
		args: { filter: 'AppExtensionFilterInput', after: 'String', first: 'Int' },
		select: `totalCount pageInfo{${page}} edges {node{id label url mountName targetName app{id name}}}`,
	},
	'apps.listInstallations': {
		field: 'appsInstallations',
		args: {},
		select: 'id status appName message createdAt updatedAt',
	},
	'apps.retryInstallation': {
		mutation: true,
		field: 'appRetryInstall',
		args: { activateAfterInstallation: 'Boolean', id: 'ID!' },
		select: 'appInstallation{id status appName} errors{field message code}',
	},
	'apps.deleteFailedInstallation': {
		mutation: true,
		field: 'appDeleteFailedInstallation',
		args: { id: 'ID!' },
		select: 'appInstallation{id appName} errors{field message code}',
	},
	'apps.update': {
		mutation: true,
		field: 'appUpdate',
		args: { id: 'ID!', input: 'AppInput!' },
		select: `app{${app}} errors{field message code}`,
	},
	'apps.activate': {
		mutation: true,
		field: 'appActivate',
		args: { id: 'ID!' },
		select: 'app{id name isActive} errors{field message code}',
	},
	'apps.deactivate': {
		mutation: true,
		field: 'appDeactivate',
		args: { id: 'ID!' },
		select: 'app{id name isActive} errors{field message code}',
	},
	'apps.reenableSyncWebhooks': {
		mutation: true,
		field: 'appReenableSyncWebhooks',
		args: { appId: 'ID!' },
		select: 'app{id name isActive} errors{field message code}',
	},
	'apps.reportProblem': {
		mutation: true,
		field: 'appProblemCreate',
		args: { input: 'AppProblemCreateInput!' },
		select: `appProblem{${problem}} errors{field message code}`,
	},
	'apps.dismissProblems': {
		mutation: true,
		field: 'appProblemDismiss',
		args: { input: 'AppProblemDismissInput!' },
		select: 'errors{field message code}',
	},
	'apps.deleteToken': {
		mutation: true,
		field: 'appTokenDelete',
		args: { id: 'ID!' },
		select: 'appToken{id name} errors{field message code}',
	},
	'apps.delete': {
		mutation: true,
		field: 'appDelete',
		args: { id: 'ID!' },
		select: 'app{id name} errors{field message code}',
	},
	'plugins.list': {
		field: 'plugins',
		args: {
			filter: 'PluginFilterInput',
			sortBy: 'PluginSortingInput',
			after: 'String',
			first: 'Int',
		},
		select: `totalCount pageInfo{${page}} edges {node{${plugin}}}`,
	},
	'plugins.get': { field: 'plugin', args: { id: 'ID!' }, select: `${plugin}` },
	'plugins.update': {
		mutation: true,
		field: 'pluginUpdate',
		args: { channelId: 'ID', id: 'ID!', input: 'PluginUpdateInput!' },
		select: `plugin{${plugin}} errors{field message code}`,
	},
	'staffRecipients.create': {
		mutation: true,
		field: 'staffNotificationRecipientCreate',
		args: { input: 'StaffNotificationRecipientInput!' },
		select:
			'staffNotificationRecipient{id email active} errors{field message code}',
	},
	'staffRecipients.update': {
		mutation: true,
		field: 'staffNotificationRecipientUpdate',
		args: { id: 'ID!', input: 'StaffNotificationRecipientInput!' },
		select:
			'staffNotificationRecipient{id email active} errors{field message code}',
	},
	'staffRecipients.delete': {
		mutation: true,
		field: 'staffNotificationRecipientDelete',
		args: { id: 'ID!' },
		select: 'staffNotificationRecipient{id email} errors{field message code}',
	},
	'staffRecipients.list': {
		field: 'shop',
		args: {},
		inner: { field: 'staffNotificationRecipients', args: {} },
		select: 'id email active user{id email}',
	},
};
