// Generated from eBay's OpenAPI spec (https://developer.ebay.com/develop/api/sell/fulfillment_api,
// fetched 2026-12-08); ebay-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type EbayJsonValue =
	| null
	| boolean
	| number
	| string
	| EbayJsonValue[]
	| { [key: string]: EbayJsonValue | undefined };

export const EBAY_OPERATION_IDS = [
	'adCampaign.bulkCreateAdsByInventoryReference',
	'adCampaign.bulkCreateAdsByListingId',
	'adCampaign.bulkCreateKeyword',
	'adCampaign.bulkDeleteAdsByInventoryReference',
	'adCampaign.bulkDeleteAdsByListingId',
	'adCampaign.bulkUpdateAdsBidByInventoryReference',
	'adCampaign.bulkUpdateAdsBidByListingId',
	'adCampaign.bulkUpdateAdsStatus',
	'adCampaign.bulkUpdateAdsStatusByListingId',
	'adCampaign.bulkUpdateKeyword',
	'adCampaign.cloneCampaign',
	'adCampaign.create',
	'adCampaign.createAdByListingId',
	'adCampaign.createAdGroup',
	'adCampaign.createAdsByInventoryReference',
	'adCampaign.createKeyword',
	'adCampaign.delete',
	'adCampaign.deleteAd',
	'adCampaign.deleteAdsByInventoryReference',
	'adCampaign.endCampaign',
	'adCampaign.findCampaignByAdReference',
	'adCampaign.get',
	'adCampaign.getAd',
	'adCampaign.getAdGroup',
	'adCampaign.getAdGroups',
	'adCampaign.getAds',
	'adCampaign.getAdsByInventoryReference',
	'adCampaign.getCampaignByName',
	'adCampaign.getKeyword',
	'adCampaign.getKeywords',
	'adCampaign.list',
	'adCampaign.pauseCampaign',
	'adCampaign.resumeCampaign',
	'adCampaign.suggestBids',
	'adCampaign.suggestBudget',
	'adCampaign.suggestItems',
	'adCampaign.suggestKeywords',
	'adCampaign.suggestMaxCpc',
	'adCampaign.updateAdGroup',
	'adCampaign.updateAdRateStrategy',
	'adCampaign.updateBid',
	'adCampaign.updateBiddingStrategy',
	'adCampaign.updateCampaignBudget',
	'adCampaign.updateCampaignIdentification',
	'adCampaign.updateKeyword',
	'adReport.get',
	'adReportMetadata.get',
	'adReportTask.create',
	'adReportTask.delete',
	'adReportTask.get',
	'adReportTask.list',
	'advertisingEligibility.get',
	'bulkCreateNegativeKeyword.bulkCreateNegativeKeyword',
	'bulkCreateOffer.bulkCreateOffer',
	'bulkCreateOrReplaceInventoryItem.bulkCreateOrReplaceInventoryItem',
	'bulkCreateOrReplaceSalesTax.bulkCreateOrReplaceSalesTax',
	'bulkGetInventoryItem.bulkGetInventoryItem',
	'bulkMigrateListing.bulkMigrateListing',
	'bulkPublishOffer.bulkPublishOffer',
	'bulkUpdateNegativeKeyword.bulkUpdateNegativeKeyword',
	'bulkUpdatePriceQuantity.bulkUpdatePriceQuantity',
	'compatibilities.getCompatibilitiesBySpecification',
	'compatibilities.getCompatibilityPropertyNames',
	'compatibilities.getCompatibilityPropertyValues',
	'compatibilities.getMultiCompatibilityPropertyValues',
	'compatibilities.getProductCompatibilities',
	'config.get',
	'config.update',
	'country.getSalesTaxJurisdictions',
	'customPolicy.create',
	'customPolicy.get',
	'customPolicy.list',
	'customPolicy.update',
	'customerServiceMetric.get',
	'destination.create',
	'destination.delete',
	'destination.get',
	'destination.list',
	'destination.update',
	'emailCampaign.create',
	'emailCampaign.delete',
	'emailCampaign.get',
	'emailCampaign.getAudiences',
	'emailCampaign.getEmailPreview',
	'emailCampaign.getEmailReport',
	'emailCampaign.list',
	'emailCampaign.update',
	'fulfillmentPolicy.create',
	'fulfillmentPolicy.delete',
	'fulfillmentPolicy.get',
	'fulfillmentPolicy.getFulfillmentPolicyByName',
	'fulfillmentPolicy.list',
	'fulfillmentPolicy.update',
	'inventoryItem.create',
	'inventoryItem.createOrReplaceProductCompatibility',
	'inventoryItem.delete',
	'inventoryItem.deleteProductCompatibility',
	'inventoryItem.get',
	'inventoryItem.getProductCompatibility',
	'inventoryItem.list',
	'inventoryItemGroup.create',
	'inventoryItemGroup.delete',
	'inventoryItemGroup.get',
	'itemPriceMarkdown.create',
	'itemPriceMarkdown.delete',
	'itemPriceMarkdown.get',
	'itemPriceMarkdown.update',
	'itemPromotion.create',
	'itemPromotion.delete',
	'itemPromotion.get',
	'itemPromotion.update',
	'kyc.get',
	'listing.createOrReplaceSkuLocationMapping',
	'listing.deleteSkuLocationMapping',
	'listing.getSkuLocationMapping',
	'location.create',
	'location.delete',
	'location.disableInventoryLocation',
	'location.enableInventoryLocation',
	'location.get',
	'location.list',
	'location.updateInventoryLocation',
	'marketing.getReportMetadataForReportType',
	'marketplace.getAutomotivePartsCompatibilityPolicies',
	'marketplace.getCategoryPolicies',
	'marketplace.getClassifiedAdPolicies',
	'marketplace.getCurrencies',
	'marketplace.getExtendedProducerResponsibilityPolicies',
	'marketplace.getHazardousMaterialsLabels',
	'marketplace.getItemConditionPolicies',
	'marketplace.getListingStructurePolicies',
	'marketplace.getListingTypePolicies',
	'marketplace.getMotorsListingPolicies',
	'marketplace.getNegotiatedPricePolicies',
	'marketplace.getProductSafetyLabels',
	'marketplace.getRegulatoryPolicies',
	'marketplace.getReturnPolicies',
	'marketplace.getShippingPolicies',
	'marketplace.getSiteVisibilityPolicies',
	'negativeKeyword.create',
	'negativeKeyword.get',
	'negativeKeyword.list',
	'negativeKeyword.update',
	'notification.getSubscription',
	'offer.create',
	'offer.delete',
	'offer.get',
	'offer.getListingFees',
	'offer.list',
	'offer.publishOffer',
	'offer.publishOfferByInventoryItemGroup',
	'offer.update',
	'offer.withdrawOffer',
	'offer.withdrawOfferByInventoryItemGroup',
	'orders.createShippingFulfillment',
	'orders.get',
	'orders.getShippingFulfillment',
	'orders.getShippingFulfillments',
	'orders.issueRefund',
	'orders.list',
	'paymentDispute.acceptPaymentDispute',
	'paymentDispute.addEvidence',
	'paymentDispute.contestPaymentDispute',
	'paymentDispute.fetchEvidenceContent',
	'paymentDispute.get',
	'paymentDispute.getActivities',
	'paymentDispute.updateEvidence',
	'paymentDispute.uploadEvidenceFile',
	'paymentDisputeSummary.list',
	'paymentPolicy.create',
	'paymentPolicy.delete',
	'paymentPolicy.get',
	'paymentPolicy.getPaymentPolicyByName',
	'paymentPolicy.list',
	'paymentPolicy.update',
	'paymentsProgram.get',
	'paymentsProgram.getPaymentsProgramOnboarding',
	'privilege.list',
	'program.getOptedInPrograms',
	'program.optInToProgram',
	'program.optOutOfProgram',
	'promotion.getListingSet',
	'promotion.list',
	'promotion.pausePromotion',
	'promotion.resumePromotion',
	'promotionReport.list',
	'promotionSummaryReport.get',
	'rateTable.list',
	'returnPolicy.create',
	'returnPolicy.delete',
	'returnPolicy.get',
	'returnPolicy.getReturnPolicyByName',
	'returnPolicy.list',
	'returnPolicy.update',
	'salesTax.create',
	'salesTax.delete',
	'salesTax.get',
	'salesTax.list',
	'sellerStandardsProfile.findSellerStandardsProfiles',
	'sellerStandardsProfile.get',
	'shipping.getExcludeShippingLocations',
	'shipping.getHandlingTimes',
	'shipping.getShippingCarriers',
	'shipping.getShippingLocations',
	'shipping.getShippingServices',
	'subscription.create',
	'subscription.createSubscriptionFilter',
	'subscription.delete',
	'subscription.deleteSubscriptionFilter',
	'subscription.disableSubscription',
	'subscription.enableSubscription',
	'subscription.get',
	'subscription.getSubscriptionFilter',
	'subscription.list',
	'subscription.testSubscription',
	'subscription.update',
	'trafficReport.get',
] as const;

export type EbayOperationId = (typeof EBAY_OPERATION_IDS)[number];

/** A complex type that describes the value of a monetary amount as represented by a global currency. When passing in an amount in a request payload, both <b>currency</b> and <b>value</b> fields are required, and both fields are also always returned for an amount in a response field. */
export type EbayAccountAmountInput = {
	/** The base currency applied to the <b>value</b> field to establish a monetary amount. <br><br>The currency is represented as a 3-letter <a href="https://www.iso.org/iso-4217-currency-codes.html " title="https://www.iso.org " target="_blank">ISO 4217</a> currency code. For example, the code for the… */
	currency?: string;
	/** The monetary amount in the specified <b>currency</b>. */
	value?: string;
};

/** The category type discerns whether the policy applies to motor vehicle listings, or to any other items except motor vehicle listings. <br><br>Each business policy can be associated with either or both categories ('MOTORS_VEHICLES' and 'ALL_EXCLUDING_MOTORS_VEHICLES'); however, return business… */
export type EbayAccountCategoryTypeInput = {
	/** <span class="tablenote"><strong>Note:</strong> This field has been deprecated and is no longer used.<ul><li>Do not include this field in any <b>create</b> or <b>update</b> method.</li><li>This field may be returned within the payload of a <b>get</b> method, but it can be ignored.</li></ul></span> */
	default?: boolean;
	/** The category type to which the policy applies (motor vehicles or non-motor vehicles). <br><br><span class="tablenote"><strong>Note:</strong> The <code>MOTORS_VEHICLES</code> category type is not valid for return policies. eBay flows do not support the return of motor vehicles.</span> For… */
	name?: string;
};

/** This type is used to specify/indicate that an initial deposit is required for a motor vehicle listing. */
export type EbayAccountDepositInput = {
	/** This value indicates the initial deposit amount required from the buyer in order to purchase a motor vehicle. This value can be as high as $2,000.00 if immediate payment is not required, and up to $500.00 if immediate payment is required.<br><br><b>Max</b>: <code>2000.0</code> */
	amount?: EbayAccountAmountInput;
	/** This value indicates the number of hours that the buyer has (after they commit to buy) to pay the initial deposit on a motor vehicle. Valid <b>dueIn</b> times are 24, 48, and 72 hours. <code>HOUR</code> is set as the <b>unit</b> value, and <code>24</code>, <code>48</code> or <code>72</code> are… */
	dueIn?: EbayAccountTimeDurationInput;
	/** This array is no longer applicable and should not be used since eBay now manages the electronic payment options available to buyers to pay the deposit. */
	paymentMethods?: Array<EbayAccountPaymentMethodInput>;
};

/** This type defines the fields for a seller's international return policy. Sellers have the ability to set separate domestic and international return policies, but if an international return policy is not set, the same return policy settings specified for the domestic return policy are also used… */
export type EbayAccountInternationalReturnOverrideTypeInput = {
	/** This field sets/indicates if the seller offers replacement items to the buyer in the case of an international return. The buyer must be willing to accept a replacement item; otherwise, the seller will need to issue a refund for a return. For implementation help, refer to <a… */
	returnMethod?: string;
	/** This container indicates the number of calendar days that the buyer has to return an item. The return period begins when the item is marked "delivered" at the buyer's specified ship-to location. <br><br>You must set the value to one that's accepted by the marketplace and category where the item… */
	returnPeriod?: EbayAccountTimeDurationInput;
	/** If set to <code>true</code>, the seller accepts international returns. If set to <code>false</code>, the seller does not accept international returns. <br><br>This field is conditionally required if the seller chooses to have a separate international return policy. */
	returnsAccepted?: boolean;
	/** This field indicates who is responsible for paying for the shipping charges for returned items. The field can be set to either <code>BUYER</code> or <code>SELLER</code>. <br><br>Depending on the return policy and specifics of the return, either the buyer or the seller can be responsible for the… */
	returnShippingCostPayer?: string;
};

/** This type is used by the <b>paymentMethods</b> container, which is used by the seller to specify one or more offline payment methods. <br><br> <span class="tablenote"><b>Note</b>: eBay now controls all electronic payment methods available for a marketplace, so a seller will no longer use this… */
export type EbayAccountPaymentMethodInput = {
	/** <span class="tablenote"><b>Note</b>: This array is no longer applicable and should not be used. eBay now controls all electronic payment methods available for a marketplace, and a seller never has to specify any electronic payment methods, including any credit card brands accepted. </span> */
	brands?: Array<string>;
	/** This array is only applicable for listings supporting offline payment methods. See the <b>PaymentMethodTypeEnum</b> type for supported offline payment method enum values. If offline payments are enabled for the policy, provide at least one offline payment method.</p> For implementation help,… */
	paymentMethodType?: string;
	/** <span class="tablenote"><b>Note</b>: This container is no longer applicable and should not be used. eBay now controls all electronic payment methods available for a marketplace, and a seller never has to specify any electronic payment methods, including PayPal. </span> */
	recipientAccountReference?: EbayAccountRecipientAccountReferenceInput;
};

/** <span class="tablenote"><b>Note</b>: This type is no longer applicable. eBay now controls all electronic payment methods available for a marketplace, and a seller never has to specify any electronic payment methods.</span> */
export type EbayAccountRecipientAccountReferenceInput = {
	/** <span class="tablenote"><b>Note</b>: DO NOT USE THIS FIELD. eBay now controls all electronic payment methods available for a marketplace, and a seller never has to specify any electronic payment methods.</span> */
	referenceId?: string;
	/** <span class="tablenote"><b>Note</b>: DO NOT USE THIS FIELD. eBay now controls all electronic payment methods available for a marketplace, and a seller never has to specify any electronic payment methods.</span> For implementation help, refer to <a… */
	referenceType?: string;
};

/** This type is used to define specific shipping regions. There are four 'levels' of shipping regions, including large geographical regions (like 'Asia', 'Europe', or 'Middle East'), individual countries, US states or Canadian provinces, and special locations/domestic regions within a country (like… */
export type EbayAccountRegionInput = {
	/** A string that indicates the name of a region, as defined by eBay. A "region" can be either a 'world region' (e.g., the "Middle East" or "Southeast Asia"), a country (represented with a two-letter country code), a state or province (represented with a two-letter code), or a special domestic… */
	regionName?: string;
	/** Reserved for future use. <!--The region's type, which can be one of the following: 'COUNTRY', 'COUNTRY_REGION', 'STATE_OR_PROVINCE', 'WORLD_REGION', or 'WORLDWIDE'.--> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/ba:RegionTypeEnum'>eBay API… */
	regionType?: string;
};

/** This type consists of the <b>regionIncluded</b> and <b>regionExcluded</b> arrays, which indicate the areas to where the seller does and doesn't ship. */
export type EbayAccountRegionSetInput = {
	/** An array of one or more <b>regionName</b> values that specify the areas to where a seller does not ship. A <b>regionExcluded</b> list should only be set in the top-level <b>shipToLocations</b> container and not within the <b>shippingServices.shipToLocations</b> container used to specify which… */
	regionExcluded?: Array<EbayAccountRegionInput>;
	/** An array of one or more <b>regionName</b> fields that specify the areas to where a seller ships. <br>Each eBay marketplace supports its own set of allowable shipping locations.<br> <br><span class="tablenote"><b>Note: </b> The <b>regionIncluded</b> array is not applicable for motor vehicle… */
	regionIncluded?: Array<EbayAccountRegionInput>;
};

export type EbayAccountSalesTaxInputInput = {
	/** This parameter specifies the two-letter <a href="https://www.iso.org/iso-3166-country-codes.html " title="https://www.iso.org " target="_blank">ISO 3166</a> code of the country for which a sales-tax table entry is to be created or updated.<br><br><span class="tablenote"><b>Note:</b> Sales-tax… */
	countryCode?: string;
	/** This parameter specifies the ID of the tax jurisdiction for which a sales-tax table entry is to be created or updated.<br><br>Valid jurisdiction IDs can be retrieved using the <a href="/api-docs/sell/metadata/resources/country/methods/getSalesTaxJurisdictions" target="_blank… */
	salesTaxJurisdictionId?: string;
	/** This parameter specifies the sales tax rate for the specified <b>salesTaxJurisdictionId</b>. When applicable to an order, this sales tax rate will be applied to the sales price. The <b>shippingAndHandlingTaxed</b> value indicates whether or not sales tax is also applied to shipping and handling… */
	salesTaxPercentage?: string;
	/** This parameter is set to <code>true</code> if the seller wishes to apply sales tax to shipping and handling charges and not just the total sales price of an order. Otherwise, this parameter's value should be set to <code>false</code>. */
	shippingAndHandlingTaxed?: boolean;
};

/** This type is used by the <b>shippingOptions</b> array, which is used to provide detailed information on the domestic and international shipping options available for the policy. A separate <b>ShippingOption</b> object covers domestic shipping service options and international shipping service… */
export type EbayAccountShippingOptionInput = {
	/** This field defines whether the shipping cost model is <code>FLAT_RATE</code> (the same rate for all buyers, or buyers within a region if shipping rate tables are used) or <code>CALCULATED</code> (the shipping rate varies by the ship-to location and size and weight of the package). <br><br>This… */
	costType?: string;
	/** This field has been deprecated. <br><br>Shipping insurance is offered only via a shipping carrier's shipping services and is no longer available via eBay shipping policies. */
	insuranceFee?: EbayAccountAmountInput;
	/** This field has been deprecated. <br><br>Shipping insurance is offered only via a shipping carrier's shipping services and is no longer available via eBay shipping policies. */
	insuranceOffered?: boolean;
	/** This field is used to indicate if the corresponding shipping service options (under <b>shippingServices</b> array) are domestic or international shipping service options. This field is conditionally required if any shipping service options are specified (domestic and/or international). For… */
	optionType?: string;
	/** This container is used if the seller adds handling charges to domestic and/or international shipments. <br><br>Sellers can not specify any domestic handling charges if they offered 'free shipping' in the policy.<br><br>This container will only be returned if set for the policy. */
	packageHandlingCost?: EbayAccountAmountInput;
	/** This field is used if the seller wants to associate a domestic or international shipping rate table to the fulfillment business policy. The <a href="/api-docs/sell/account/resources/rate_table/methods/getRateTables">getRateTables</a> method can be used to retrieve shipping rate table… */
	rateTableId?: string;
	/** This field is the unique identifier of a seller's domestic or international shipping discount profile. If a buyer satisfies the requirements of the discount rule, this buyer will receive a shipping discount for the order. <br><br>The seller can create and manage shipping discount profiles using… */
	shippingDiscountProfileId?: string;
	/** This boolean indicates whether or not the seller has set up a promotional shipping discount that will be available to buyers who satisfy the requirements of the shipping discount rule. <br><br>The seller can create and manage shipping promotional discounts using (Get/Set)… */
	shippingPromotionOffered?: boolean;
	/** This array consists of the domestic or international shipping services options that are defined for the policy. The shipping service options defined under this array should match what is set in the corresponding <b>shippingOptions.optionType</b> field (which controls whether domestic or… */
	shippingServices?: Array<EbayAccountShippingServiceInput>;
};

/** This type is used by the <b>shippingServices</b> array, an array that provides details about every domestic and international shipping service option that is defined for the policy. */
export type EbayAccountShippingServiceInput = {
	/** This container is used by the seller to cover the use case when a single buyer purchases multiple quantities of the same line item. This cost cannot exceed the corresponding <b>shippingCost</b> value. A seller will generally set this field when he/she wants to pass on a shipping discount to the… */
	additionalShippingCost?: EbayAccountAmountInput;
	/** This field should be included and set to <code>true</code> for a motor vehicle listing if it will be the buyer's responsibility to pick up the purchased motor vehicle after full payment is made. <br><br>This field is only applicable to motor vehicle listings. In the majority of motor vehicle… */
	buyerResponsibleForPickup?: boolean;
	/** This field should be included and set to <code>true</code> for a motor vehicle listing if it will be the buyer's responsibility to arrange for shipment of a motor vehicle. <br><br>This field is only applicable to motor vehicle listings. In the majority of motor vehicle listings, the seller does… */
	buyerResponsibleForShipping?: boolean;
	/** This field is included and set to <code>true</code> if the seller offers a free domestic shipping option to the buyer. <br><br>This field can only be included and set to <code>true</code> for the first domestic shipping service option specified in the <b>shippingServices</b> array (it is ignored… */
	freeShipping?: boolean;
	/** This field sets/indicates the shipping carrier, such as <code>USPS</code>, <code>FedEx</code>, or <code>UPS</code>. Although this field uses the <b>string</b> type, the seller must pass in a pre-defined enumeration value here. <br><br>For a full list of shipping carrier enum values for a… */
	shippingCarrierCode?: string;
	/** This container is used to set the shipping cost to ship one item using the corresponding shipping service option. This container is conditionally required if the seller is using flat-rate shipping and is not using a domestic or international shipping rate table. <br><br>This container is not… */
	shippingCost?: EbayAccountAmountInput;
	/** This field sets/indicates the domestic or international shipping service option, such as <code>USPSPriority</code>, <code>FedEx2Day</code>, or <code>UPS3rdDay</code>. Although this field uses the <b>string</b> type, the seller must pass in a pre-defined enumeration value here. <br><br>For a full… */
	shippingServiceCode?: string;
	/** This container is used to set the ship-to locations applicable to the corresponding shipping service option. Although the <b>regionExcluded</b> container is defined for <b>RegionSet</b> type and could technically be used here, it is recommened that only the <b>regionIncluded</b> container be… */
	shipToLocations?: EbayAccountRegionSetInput;
	/** The integer value set in this field controls the order of the corresponding domestic or international shipping service option in the View Item and Checkout pages. <br><br>If the <b>sortOrder</b> field is not supplied, the order of domestic and international shipping service options is determined… */
	sortOrder?: number;
	/** <span class="tablenote"> <strong>Note:</strong> DO NOT USE THIS FIELD. Shipping surcharges for domestic shipping service options can no longer be set with fulfillment business policies, except through shipping rate tables. <br><br>To do this, a seller would set up a surcharge-based shipping rate… */
	surcharge?: EbayAccountAmountInput;
};

/** A type used to specify a period of time using a specified time-measurement unit. Payment, return, and fulfillment business policies all use this type to specify time windows.<br><br>Whenever a container that uses this type is used in a request, both of these fields are required. Similarly,… */
export type EbayAccountTimeDurationInput = {
	/** These enum values represent the time measurement unit, such as <code>DAY</code>. A span of time is defined when you apply the value specified in the <b>value</b> field to the value specified for <b>unit</b>. <br><br>See <b>TimeDurationUnitEnum</b> for a complete list of possible time-measurement… */
	unit?: string;
	/** An integer that represents an amount of time, as measured by the time-measurement unit specified in the <b>unit</b> field. */
	value?: number;
};

/** This type is used to store the unique identifier of an evidence file. Evidence files are used by seller to contest a payment dispute. */
export type EbayFulfillmentFileEvidenceInput = {
	/** This field is used to identify the evidence file to be uploaded to the evidence set.<br><br> This file is created with the <a href="/api-docs/sell/fulfillment/resources/payment_dispute/methods/uploadEvidenceFile" target="_blank ">uploadEvidenceFile</a> method and can be retrieved using the <a… */
	fileId?: string;
};

/** Type defining the <b>legacyReference</b> container. This container is needed if the seller is issuing a refund for an individual order line item, and wishes to use an item ID and transaction ID to identify the order line item. */
export type EbayFulfillmentLegacyReferenceInput = {
	/** The unique identifier of a listing.<br><br> This value can be found in the <a href="/devzone/xml/docs/reference/ebay/getorders.html#Response.OrderArray.Order.TransactionArray.Transaction" target="_blank">Transaction</a> container in the response of the <a… */
	legacyItemId?: string;
	/** The unique identifier of a sale/transaction in legacy/Trading API format. A 'transaction ID' is created once a buyer purchases a 'Buy It Now' item or if an auction listing ends with a winning bidder.<br><br> This value can be found in the <a… */
	legacyTransactionId?: string;
};

/** This type identifies the line item and quantity of that line item that comprises one fulfillment, such as a shipping package. */
export type EbayFulfillmentLineItemReferenceInput = {
	/** This is the unique identifier of the eBay order line item that is part of the shipping fulfillment.<br><br>Line item Ids can be found in the lineItems.<b>lineItemId</b> field of the <a href="/api-docs/sell/fulfillment/resources/order/methods/getOrders" target="_blank">getOrders</a> response. */
	lineItemId?: string;
	/** This is the number of lineItems associated with the <a href="#request.trackingNumber">trackingNumber</a> specified by the seller. This must be a whole number greater than zero (0).<br><br><b>Default:</b> 1 */
	quantity?: number;
};

/** This type is used by the <strong>lineItems</strong> array that is used to identify one or more line items in the order with the payment dispute. */
export type EbayFulfillmentOrderLineItemsInput = {
	/** The unique identifier of the eBay listing associated with the order. */
	itemId?: string;
	/** The unique identifier of the line item within the order. */
	lineItemId?: string;
};

/** This type is used by the <strong>returnAddress</strong field that is used by the payment dispute methods. If a buyer is returning the item (under payment dispute) to the seller, a primary phone number for the seller must be provided. */
export type EbayFulfillmentPhoneInput = {
	/** The two-letter, <a href="https://www.iso.org/iso-3166-country-codes.html " target="_blank">ISO 3166</a> code associated with the seller's phone number. This field is needed if the buyer is located in a different country than the seller. It is also OK to provide if the buyer and seller are both… */
	countryCode?: string;
	/** The seller's primary phone number associated with the return address. When this number is provided in a <strong>contestPaymentDispute</strong> or <strong>contestPaymentDispute</strong> method, it is provided as one continuous numeric string, including the area code. So, if the phone number's… */
	number?: string;
};

/** This type is used if the seller is issuing a refund for one or more individual order line items in a multiple line item order. Otherwise, the seller just uses the <b>orderLevelRefundAmount</b> container to specify the amount of the refund for the entire order. */
export type EbayFulfillmentRefundItemInput = {
	/** This container is used to specify the amount of the refund for the corresponding order line item. If a seller wants to issue a refund for an entire order, the seller would use the <b>orderLevelRefundAmount</b> container instead. */
	refundAmount?: EbayFulfillmentSimpleAmountInput;
	/** The unique identifier of an order line item. This identifier is created once a buyer purchases a 'Buy It Now' item or if an auction listing ends with a winning bidder.<br><br>Either this field or the <b>legacyReference</b> container is needed to identify an individual order line item that will… */
	lineItemId?: string;
	/** This container is needed if the seller is issuing a refund for an individual order line item, and wishes to use an item ID/transaction ID pair to identify the order line item.<br><br>Either this container or the <b>lineItemId</b> field is needed to identify an individual order line item that… */
	legacyReference?: EbayFulfillmentLegacyReferenceInput;
};

/** This type is used by the payment dispute methods, and is relevant if the buyer will be returning the item to the seller. */
export type EbayFulfillmentReturnAddressInput = {
	/** The first line of the street address. */
	addressLine1?: string;
	/** The second line of the street address. This line is not always necessarily, but is often used for apartment number or suite number, or other relevant information that can not fit on the first line. */
	addressLine2?: string;
	/** The city of the return address. */
	city?: string;
	/** The country's two-letter, ISO 3166-1 country code. See the enumeration type for a country's value. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/ba:CountryCodeEnum'>eBay API documentation</a> */
	country?: string;
	/** The county of the return address. Counties are not applicable to all countries. */
	county?: string;
	/** The full name of return address owner. */
	fullName?: string;
	/** The postal code of the return address. */
	postalCode?: string;
	/** This container shows the seller's primary phone number associated with the return address. */
	primaryPhone?: EbayFulfillmentPhoneInput;
	/** The state or province of the return address. */
	stateOrProvince?: string;
};

/** This type defines the monetary value of the payment dispute, and the currency used. */
export type EbayFulfillmentSimpleAmountInput = {
	/** A three-letter ISO 4217 code (such as <code>USD</code> for US site) that indicates the currency of the amount in the <strong>value</strong> field. Both the <strong>value</strong> and <strong>currency</strong> fields are always returned with the <strong>amount</strong> container. For… */
	currency?: string;
	/** The monetary amount of the payment dispute. Both the <strong>value</strong> and <strong>currency</strong> fields are always returned with the <strong>amount</strong> container. */
	value?: string;
};

/** This type is used to define the physical address of an inventory location. */
export type EbayInventoryAddressInput = {
	/** The first line of a street address. This field is required for store and fulfillment center locations. A street address is not required for warehouse locations.<br><br>This field will be returned if defined for an inventory location. <br><br><b>Max length</b>: 128 */
	addressLine1?: string;
	/** The second line of a street address. This field can be used for additional address information, such as a suite or apartment number. <br><br>This field will be returned if defined for an inventory location. <br><br><b>Max length</b>: 128 */
	addressLine2?: string;
	/** The city in which the inventory location resides. This field is required for store and fulfillment center locations. For warehouse locations, this field is conditionally required as part of a <strong>city</strong> and <strong>stateOrProvince</strong> pair if a <strong>postalCode</strong> is not… */
	city?: string;
	/** The country in which the address resides, represented as two-letter <a href="https://www.iso.org/iso-3166-country-codes.html " title="https://www.iso.org " target="_blank">ISO 3166</a> country code. For example, <code>US</code> represents the United States, and <code>DE</code> represents… */
	country?: string;
	/** The county in which the address resides.<br><br>This field is returned if defined for an inventory location. */
	county?: string;
	/** The postal/zip code of the address. eBay uses postal codes to surface In-Store Pickup items within the vicinity of a buyer's location, and it also uses postal codes (origin and destination) to estimate shipping costs when the seller uses calculated shipping. This field is required for store and… */
	postalCode?: string;
	/** The state/province in which the inventory location resides. This field is required for store and fulfillment center locations. For warehouse locations, this field is conditionally required as part of a <strong>city</strong> and <strong>stateOrProvince</strong> pair if a… */
	stateOrProvince?: string;
};

/** This type is used to express a dollar value and the applicable currency. */
export type EbayInventoryAmountInput = {
	/** A three-digit string value representing the type of currency being used. Both the <strong>value</strong> and <strong>currency</strong> fields are required/always returned when expressing prices. <br><br>See the <a href="/api-docs/sell/inventory/types/ba:CurrencyCodeEnum"… */
	currency?: string;
	/** A string representation of a dollar value expressed in the currency specified in the <strong>currency</strong> field. Both the <strong>value</strong> and <strong>currency</strong> fields are required/always returned when expressing prices. */
	value?: string;
};

/** This type is used to specify the quantity of the inventory item that is available for purchase if the item will be shipped to the buyer, and the quantity of the inventory item that is available for In-Store Pickup at one or more of the merchant's physical stores. In-Store Pickup is only… */
export type EbayInventoryAvailabilityInput = {
	/** This container consists of an array of one or more of the merchant's physical store locations where the inventory item is available for In-Store Pickup orders. The merchant's location, the quantity available, and the fulfillment time (how soon the item will be ready for pickup after the order… */
	pickupAtLocationAvailability?: Array<EbayInventoryPickupAtLocationAvailabilityInput>;
	/** This container specifies the quantity of the inventory item that are available for purchase across one or more eBay marketplaces. */
	shipToLocationAvailability?: EbayInventoryShipToLocationAvailabilityInput;
};

/** This type is used to set the available quantity of the inventory item at one or more warehouse locations. */
export type EbayInventoryAvailabilityDistributionInput = {
	/** This container is used to indicate the expected fulfillment time if the inventory item is shipped from the warehouse location identified in the corresponding <strong>merchantLocationKey</strong> field. The fulfillment time is the estimated number of business days after purchase that the buyer… */
	fulfillmentTime?: EbayInventoryTimeDurationInput;
	/** The unique identifier of an inventory location where quantity is available for the inventory item. This field is conditionally required to identify the inventory location that has quantity of the inventory item.<br><br>Use the <a… */
	merchantLocationKey?: string;
	/** The integer value passed into this field indicates the quantity of the inventory item that is available at this inventory location. This field is conditionally required. */
	quantity?: number;
};

/** This type is used by the <strong>bestOfferTerms</strong> container, which is used if the seller would like to support the Best Offer feature on their listing. */
export type EbayInventoryBestOfferInput = {
	/** This is the price at which Best Offers are automatically accepted. If a buyer submits a Best Offer that is equal to or above this value, the offer is automatically accepted on behalf of the seller. This field is only applicable if the <strong>bestOfferEnabled</strong> value is set to… */
	autoAcceptPrice?: EbayInventoryAmountInput;
	/** This is the price at which Best Offers are automatically declined. If a buyer submits a Best Offer that is equal to or below this value, the offer is automatically declined on behalf of the seller. This field is only applicable if the <strong>bestOfferEnabled</strong> value is set to… */
	autoDeclinePrice?: EbayInventoryAmountInput;
	/** This field indicates whether or not the Best Offer feature is enabled for the listing. A seller can enable the Best Offer feature for a listing as long as the category supports the Best Offer feature.<br><br>The seller includes this field and sets its value to <code>true</code> to enable Best… */
	bestOfferEnabled?: boolean;
};

/** This type is used to identify the charitable organization associated with the listing, and the percentage of the sale proceeds that the charitable organization will receive for each sale generated by the listing. <br><br>In order to receive a percentage of the sales proceeds, the charitable… */
export type EbayInventoryCharityInput = {
	/** The eBay-assigned unique identifier of the charitable organization that will receive a percentage of the sales proceeds. The charitable organization must be reqistered with the PayPal Giving Fund in order to receive sales proceeds through eBay listings.<br><br>This field is conditionally… */
	charityId?: string;
	/** This field is the percentage of the purchase price that the charitable organization (identified in the <strong>charityId</strong> field) will receive for each sale that the listing generates. This field is conditionally required if a seller is planning on donating a percentage of the sale… */
	donationPercentage?: string;
};

/** This type is used to specify/indicate the motor vehicles that are compatible with the corresponding inventory item. */
export type EbayInventoryCompatibleProductInput = {
	/** This container consists of an array of motor vehicles that are compatible with the motor vehicle part or accessory specified by the SKU value in the call URI. Each motor vehicle is defined through a separate set of name/value pairs. In the <strong>name</strong> field, the vehicle aspect (such as… */
	compatibilityProperties?: Array<EbayInventoryNameValueListInput>;
	/** This field is used by the seller to input any notes pertaining to the compatible vehicle list being defined. The seller might use this field to specify the placement of the part on a vehicle or other applicable information.<br><br>This field will only be returned if specified by the… */
	notes?: string;
	/** <div class="msgbox_important"><p class="msgbox_importantInDiv" data-mc-autonum="&lt;b&gt;&lt;span style=&quot;color: #dd1e31;&quot; class=&quot;mcFormatColor&quot;&gt;Important! &lt;/span&gt;&lt;/b&gt;"><span class="autonumber"><span><b><span style="color: #dd1e31;"… */
	productFamilyProperties?: EbayInventoryProductFamilyPropertiesInput;
	/** This container is used in a <strong>createOrReplaceProductCompatibility</strong> call to identify a motor vehicle that is compatible with the inventory item. The user specifies either an eBay Product ID (ePID) or K-Type value to identify a vehicle, and if the motor vehicle is found in the eBay… */
	productIdentifier?: EbayInventoryProductIdentifierInput;
};

/** This type is used by the seller to provide additional information about the condition of an item in a structured format. */
export type EbayInventoryConditionDescriptorInput = {
	/** This string provides additional information about a condition descriptor. Open text is passed in this field.<br><br>In the case of trading cards and coins, this field houses the optional <b>Certification Number</b> condition descriptor for graded items.<br><br><b>Max Length:</b> 30 characters */
	additionalInfo?: string;
	/** This string provides the name of a condition descriptor. A numeric ID is passed in this field. This numeric ID maps to the name of a condition descriptor. Condition descriptor name-value pairs provide more information about an item's condition in a structured way. <br><br>To retrieve all… */
	name?: string;
	/** This array provides the value(s) associated with a condition descriptor. One or more numeric IDs is passed in this field. Commas are used as delimiters between successive name/value pairs. These numeric IDs map to the values associated with a condition descriptor name. Condition descriptor… */
	values?: Array<string>;
};

/** This type specifies custom product compliance and/or take-back policies that apply to a specified country. */
export type EbayInventoryCountryPolicyInput = {
	/** The two-letter <a href="https://www.iso.org/iso-3166-country-codes.html " target="_blank">ISO 3166-1</a> country code identifying the country to which the policy or policies specified in the corresponding policyIds array will apply. For implementation help, refer to <a… */
	country?: string;
	/** An array of custom policy identifiers that apply to the country specified by <a href="#request.listingPolicies.regionalProductCompliancePolicies.countryPolicies.country">listingPolicies.regionalTakeBackPolicies.countryPolicies.country</a>.<br><br>Product compliance and take-back policy… */
	policyIds?: Array<string>;
};

/** This type is used to specify the dimensions (and the unit used to measure those dimensions) of a shipping package. The <strong>dimensions</strong> container is conditionally required if the seller will be offering calculated shipping rates to determine shipping cost. See the <a… */
export type EbayInventoryDimensionInput = {
	/** The actual height (in the measurement unit specified in the <strong>unit</strong> field) of the shipping package. All fields of the <strong>dimensions</strong> container are required if package dimensions are specified. <br><br>If a shipping package measured 21.5 inches in length, 15.0 inches in… */
	height?: number;
	/** The actual length (in the measurement unit specified in the <strong>unit</strong> field) of the shipping package. All fields of the <strong>dimensions</strong> container are required if package dimensions are specified. <br><br>If a shipping package measured 21.5 inches in length, 15.0 inches in… */
	length?: number;
	/** The unit of measurement used to specify the dimensions of a shipping package. All fields of the <strong>dimensions</strong> container are required if package dimensions are specified. If the English system of measurement is being used, the applicable values for dimension units are… */
	unit?: string;
	/** The actual width (in the measurement unit specified in the <strong>unit</strong> field) of the shipping package. All fields of the <strong>dimensions</strong> container are required if package dimensions are specified.<br><br>If a shipping package measured 21.5 inches in length, 15.0 inches in… */
	width?: number;
};

/** This type provides an array of one or more regulatory documents associated with a listing for Regulatory Compliance. */
export type EbayInventoryDocumentInput = {
	/** The unique identifier of a regulatory document associated with the listing.<br><br>This value can be found in the response of the <a href="/api-docs/commerce/media/resources/document/methods/createDocument" target="_blank">createDocument</a> method of the Media API. */
	documentId?: string;
};

/** This type provides details of an offer, and is used by the base request payload of the <strong>createOffer</strong> and <strong>bulkCreateOffer</strong> methods. */
export type EbayInventoryEbayOfferDetailsWithKeysInput = {
	/** This integer value sets the quantity of the inventory item (specified by the <strong>sku</strong> value) that will be available for purchase by buyers shopping on the eBay site specified in the <strong>marketplaceId</strong> field. Quantity must be set to <code>1</code> or more in order for the… */
	availableQuantity?: number;
	/** The unique identifier of the eBay category that the product will be listed under. This field is not immediately required upon creating an offer, but will be required before publishing the offer. <br><br>Sellers can use the <a… */
	categoryId?: string;
	/** This container is used if the seller wishes to select a charitable organization that will receive a percentage of sale proceeds for each sale generated by the eBay listing. This container consists of the <strong>charityId</strong> field to identify the charitable organization, and the… */
	charity?: EbayInventoryCharityInput;
	/** This container is used to provide the eco-participation fee for a product.<br><br>Use the <a href="/api-docs/sell/metadata/resources/marketplace/methods/getExtendedProducerResponsibilityPolicies" >getExtendedProducerResponsibilityPolicies</a> method of the <strong>Sell Metadata API</strong> to… */
	extendedProducerResponsibility?: EbayInventoryExtendedProducerResponsibilityInput;
	/** This enumerated value indicates the listing format of the offer. <br><br>Supported values are <code>FIXED_PRICE</code> and <code>AUCTION</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/inventory/types/slr:FormatTypeEnum'>eBay API documentation</a> */
	format?: string;
	/** This field is included and set to <code>true</code> if the seller wishes to create a private listing. <br><br>Sellers may want to use this option when they believe that a listing's potential bidders/buyers would not want their obfuscated user IDs (and feedback scores) exposed to other users. */
	hideBuyerDetails?: boolean;
	/** This field indicates whether or not eBay product catalog details are applied to a listing. A value of <code>true</code> indicates the listing corresponds to the eBay product associated with the provided product identifier. The product identifier is provided in… */
	includeCatalogProductDetails?: boolean;
	/** The text in this field is (published offers), or will become (unpublished offers) the description of the eBay listing. This field is not immediately required for an unpublished offer, but will be required before publishing the offer. Note that if the <strong>listingDescription</strong> field was… */
	listingDescription?: string;
	/** This field indicates the number of days that the listing will be active. For fixed-price listings, this value must be set to <code>GTC</code>, but auction listings support different listing durations.<br><br>The GTC (Good 'Til Cancelled) listings are automatically renewed each calendar month… */
	listingDuration?: string;
	/** This container sets listing policies that will be used to construct the listing. Listing policies include business policies, custom listing policies, and fields that override shipping costs, enable eBay Plus eligibility, or enable the Best Offer feature. This container is not initially required… */
	listingPolicies?: EbayInventoryListingPoliciesInput;
	/** This field can be used if the seller wants to specify a time in the future that the listing will become active on eBay. The timestamp supplied in this field should be in UTC format, and it should be far enough in the future so that the seller will have enough time to publish the listing with the… */
	listingStartDate?: string;
	/** This field is only applicable if the listing is a lot listing. A lot listing is a listing that has multiple quantity of the same item, such as four identical tires being sold as a single offer, or it can be a mixed lot of similar items, such as used clothing items or an assortment of baseball… */
	lotSize?: number;
	/** This enumeration value is the unique identifier of the eBay site for which the offer will be made available. See <strong>MarketplaceEnum</strong> for the list of supported enumeration values. This field is required. For implementation help, refer to <a… */
	marketplaceId?: string;
	/** The unique identifier of a merchant's inventory location (where the inventory item in the offer is located).<br><br>To get more information about inventory locations, the <a href="/api-docs/sell/inventory/resources/location/methods/getInventoryLocations" target="_blank">getInventoryLocations</a>… */
	merchantLocationKey?: string;
	/** This container shows the listing price for the product offer, and if applicable, the settings for the Minimum Advertised Price and Strikethrough Pricing features. The Minimum Advertised Price feature is only available on the US site. Strikethrough Pricing is available on the US, eBay Motors, UK,… */
	pricingSummary?: EbayInventoryPricingSummaryInput;
	/** This field is only applicable and set if the seller wishes to set a restriction on the purchase quantity per seller. If this field is set by the seller for the offer, then each distinct buyer may purchase up to, but not exceed the quantity specified for this field. So, if this field's value is… */
	quantityLimitPerBuyer?: number;
	/** This container is used by the seller to provide regulatory information. */
	regulatory?: EbayInventoryRegulatoryInput;
	/** The unique identifier for a secondary category. This field is applicable if the seller decides to list the item under two categories. Sellers can use the <a href="/api-docs/commerce/taxonomy/resources/category_tree/methods/getCategorySuggestions" target="_blank">getCategorySuggestions</a> method… */
	secondaryCategoryId?: string;
	/** The seller-defined SKU value of the product that will be listed on the eBay site (specified in the <strong>marketplaceId</strong> field). Only one offer (in unpublished or published state) may exist for each <strong>sku</strong>/<strong>marketplaceId</strong>/<strong>format</strong> combination.… */
	sku?: string;
	/** This container is used if the seller would like to place the inventory item into one or two eBay store categories that the seller has set up for their eBay store. The string value(s) passed in to this container will be the full path(s) to the eBay store categories, as shown below:<br>… */
	storeCategoryNames?: Array<string>;
	/** This container is applicable and used only if a sales-tax table, a Value-Added Tax (VAT) rate, or a tax exception category code will be applied to the offer. Only Business Sellers can apply VAT to their listings. It is possible that the <strong>applyTax</strong> field will be included with a… */
	tax?: EbayInventoryTaxInput;
};

/** This type provides information about the energy efficiency for certain durable goods.<br><br><div class="msgbox_important"><p class="msgbox_importantInDiv" data-mc-autonum="&lt;b&gt;&lt;span style=&quot;color: #dd1e31;&quot; class=&quot;mcFormatColor&quot;&gt;Important!… */
export type EbayInventoryEnergyEfficiencyLabelInput = {
	/** A brief verbal summary of the information included on the Energy Efficiency Label for an item.<br><br>For example, <i>On a scale of A to G the rating is E.</i> */
	imageDescription?: string;
	/** The URL to the Energy Efficiency Label image that is applicable to an item. */
	imageURL?: string;
	/** The URL to the Product Information Sheet that provides complete manufacturer-provided efficiency information about an item. */
	productInformationSheet?: string;
};

/** This type provides IDs for the producer or importer related to the new item, packaging, added documentation, or an eco-participation fee. In some markets, such as in France, this may be the importer of the item. */
export type EbayInventoryExtendedProducerResponsibilityInput = {
	/** This is the fee paid for new items to the eco-organization (for example, "eco-organisme" in France). It is a contribution to the financing of the elimination of the item responsibly.<br><br><span class="tablenote"><b>Note:</b> <code>0</code> should not be used as a default… */
	ecoParticipationFee?: EbayInventoryAmountInput;
	/** <span class="tablenote"><b>Note:</b> <b>THIS FIELD IS DEPRECATED AND NO LONGER SUPPORTED.</b> For sellers selling on the eBay France Marketplace, Extended Producer Responsibility ID fields are no longer set at the listing level. Instead, sellers must provide these IDs for each applicable… */
	producerProductId?: string;
	/** <span class="tablenote"><b>Note:</b> <b>THIS FIELD IS DEPRECATED AND NO LONGER SUPPORTED.</b> For sellers selling on the eBay France Marketplace, Extended Producer Responsibility ID fields are no longer set at the listing level. Instead, sellers must provide these IDs for each applicable… */
	productDocumentationId?: string;
	/** <span class="tablenote"><b>Note:</b> <b>THIS FIELD IS DEPRECATED AND NO LONGER SUPPORTED.</b> For sellers selling on the eBay France Marketplace, Extended Producer Responsibility ID fields are no longer set at the listing level. Instead, sellers must provide these IDs for each applicable… */
	productPackageId?: string;
	/** <span class="tablenote"><b>Note:</b> <b>THIS FIELD IS DEPRECATED AND NO LONGER SUPPORTED.</b> For sellers selling on the eBay France Marketplace, Extended Producer Responsibility ID fields are no longer set at the listing level. Instead, sellers must provide these IDs for each applicable… */
	shipmentPackageId?: string;
};

/** This type is used to provide shipping specification details, such as the weekly cut-off schedule for order handling and cut-off override(s), for a fulfillment center location. */
export type EbayInventoryFulfillmentCenterSpecificationsInput = {
	/** <span class="tablenote"><b>Note:</b> This container only applies to listings with same-day handling.</span><br>This container specifies cut-off time(s) for order handling (and optionally cut-off overrides) at a fulfillment center location.<br><br>For example, if the cut-off time for order… */
	sameDayShippingCutOffTimes?: EbayInventorySameDayShippingCutOffTimesInput;
};

/** This type is used to express the Global Positioning System (GPS) latitude and longitude coordinates of an inventory location. */
export type EbayInventoryGeoCoordinatesInput = {
	/** The latitude (North-South) component of the geographic coordinate. This field is required if a <strong>geoCoordinates</strong> container is used.<br><br>This field is returned if geographical coordinates are set for the location.<br><br><b>Example:</b> <code>33.089805</code> */
	latitude?: number;
	/** The longitude (East-West) component of the geographic coordinate. This field is required if a <strong>geoCoordinates</strong> container is used.<br><br>This field is returned if geographical coordinates are set for the location.<br><br><b>Example:</b> <code>-88.709822</code> */
	longitude?: number;
};

/** The seller-defined Stock-Keeping Unit (SKU) of each inventory item that the user wants to retrieve is passed in the request of the <strong>bulkGetInventoryItem</strong> method. */
export type EbayInventoryGetInventoryItemInput = {
	/** An array of SKU values are passed in under the <strong>sku</strong> container to retrieve up to 25 inventory item records.<br><br>Use the <a href="/api-docs/sell/inventory/resources/inventory_item/methods/getInventoryItems" target="_blank ">getInventoryItems</a> method to retrieve SKU values. */
	sku?: string;
};

/** This container is used by the seller to provide hazardous material information for the listing.<br><br>The <b>statements</b> element is required to complete the hazmat section of a listing.<br><br>The following elements are… */
export type EbayInventoryHazmatInput = {
	/** This field is used by the seller to provide component information for the listing. For example, component information can provide the specific material of Hazmat concern.<br><br><b>Max length:</b> 120 */
	component?: string;
	/** An array of comma-separated string values listing applicable pictogram code(s) for Hazard Pictogram(s).<br><br>If your product contains hazardous substances or mixtures, please select the values corresponding to the hazard pictograms that are stated on your product's Safety Data Sheet. The… */
	pictograms?: Array<string>;
	/** This field sets the signal word for hazardous materials in the listing.<br><br>If your product contains hazardous substances or mixtures, please select a value corresponding to the signal word that is stated on your product's Safety Data Sheet. The selected hazard information will be displayed… */
	signalWord?: string;
	/** An array of comma-separated string values specifying applicable statement code(s) for hazard statement(s) for the listing.<br><br>If your product contains hazardous substances or mixtures, please select the values corresponding to the hazard statements that are stated on your product's Safety… */
	statements?: Array<string>;
};

/** This type is used by the <strong>intervals</strong> container to define the opening and closing times of a store location's working day. Local time (in Military format) is used, with the following format: <code>hh:mm:ss</code>. */
export type EbayInventoryIntervalInput = {
	/** The <strong>close</strong> value is actually the time that the store location closes. Local time (in Military format) is used. So, if a store closed at 8 PM local time, the <strong>close</strong> time would look like the following: <code>20:00:00</code>. This field is conditionally required if… */
	close?: string;
	/** The <strong>open</strong> value is actually the time that the store opens. Local time (in Military format) is used. So, if a store opens at 9 AM local time, the <strong>open</strong> time would look like the following: <code>09:00:00</code>. This field is conditionally required if the… */
	open?: string;
};

/** This type is used to define/modify each inventory item record that is being created and/or updated with the <strong>bulkCreateOrReplaceInventoryItem</strong> method. Up to 25 inventory item records can be created and/or updated with one call. */
export type EbayInventoryInventoryItemWithSkuLocaleInput = {
	/** This container is used to specify the quantity of the inventory item that are available for purchase. <br><br>Availability data must also be passed if an inventory item is being updated and availability data already exists for that inventory item.<br><br>Since an inventory item must have… */
	availability?: EbayInventoryAvailabilityInput;
	/** This enumeration value indicates the condition of the item. Supported item condition values will vary by eBay site and category. To see which item condition values that a particular eBay category supports, use the <a… */
	condition?: string;
	/** This string field is used by the seller to more clearly describe the condition of a used inventory item, or an inventory item whose <strong>condition</strong> value is not <code>NEW</code>, <code>LIKE_NEW</code>, <code>NEW_OTHER</code>, or <code>NEW_WITH_DEFECTS</code>.<br><br>The… */
	conditionDescription?: string;
	/** This container is used by the seller to provide additional information about the condition of an item in a structured format. Condition descriptors are name-value attributes that can be either closed set or open text inputs.<br><br>For trading card and coin listings in applicable categories,… */
	conditionDescriptors?: Array<EbayInventoryConditionDescriptorInput>;
	/** This request parameter sets the natural language that was provided in the field values of the request payload (i.e., en_AU, en_GB or de_DE). For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/inventory/types/slr:LocaleEnum'>eBay API documentation</a> */
	locale?: string;
	/** This container is used if the seller is offering one or more calculated shipping options for the inventory item, or if the seller is offering flat-rate shipping but is including a shipping surcharge based on the item's weight. This container is used to specify the dimensions and weight of a… */
	packageWeightAndSize?: EbayInventoryPackageWeightAndSizeInput;
	/** This container is used to define the product details, such as product title, product description, product identifiers (eBay Product ID, GTIN, or Brand/MPN pair), product aspects/item specifics, and product images. Note that an eBay Product ID (ePID) or a Global Trade Item Number (GTIN) value can… */
	product?: EbayInventoryProductInput;
	/** This is the seller-defined SKU value of the product that will be listed on the eBay site (specified in the <strong>marketplaceId</strong> field). Only one offer (in unpublished or published state) may exist for each <strong>sku</strong>/<strong>marketplaceId</strong>/<strong>format</strong>… */
	sku?: string;
};

/** This type is used to identify business policies including payment, return, and fulfillment policies, as well as to identify custom policies. These policies are, or will be, associated with the listing. Every published offer must have a payment, return, and fulfillment business policy associated… */
export type EbayInventoryListingPoliciesInput = {
	/** This container is used if the seller would like to support the Best Offer feature on their listing. To enable the Best Offer feature, the seller will have to set the <strong>bestOfferEnabled</strong> field to <code>true</code>, and the seller also has the option of setting 'auto-accept' and… */
	bestOfferTerms?: EbayInventoryBestOfferInput;
	/** This field is included in an offer and set to <code>true</code> if a Top-Rated seller is opted in to the eBay Plus program. With the eBay Plus program, qualified sellers must commit to next-day delivery of the item, and the buyers must have an eBay Plus subscription to be eligible to receive the… */
	eBayPlusIfEligible?: boolean;
	/** This unique identifier indicates the fulfillment business policy that will be used once an offer is published and converted to an eBay listing. This fulfillment business policy will set all fulfillment-related settings for the eBay listing.<br><br>Business policies are not immediately required… */
	fulfillmentPolicyId?: string;
	/** This unique identifier indicates the payment business policy that will be used once an offer is published and converted to an eBay listing. This payment business policy will set all payment-related settings for the eBay listing.<br><br>Business policies are not immediately required for offers,… */
	paymentPolicyId?: string;
	/** This field contains the array of unique identifiers indicating the seller-created <i>global</i> product compliance policies that will be used once an offer is published and converted to a listing.<br><br>Product compliance policies provide buyers with important information and disclosures about… */
	productCompliancePolicyIds?: Array<string>;
	/** A comma-delimited list of unique identifiers indicating the seller-created <i>country-specific</i> product compliance policies that that will be used once an offer is published and converted to a listing.<br><br>Product compliance policies provide buyers with important information and… */
	regionalProductCompliancePolicies?: EbayInventoryRegionalProductCompliancePoliciesInput;
	/** The list of unique identifiers indicating the seller-created <i>country-specific</i> take-back policies that will be used once an offer is published and converted to a listing. The law in some countries may require sellers to take back a used product when the buyer buys a new… */
	regionalTakeBackPolicies?: EbayInventoryRegionalTakeBackPoliciesInput;
	/** This unique identifier indicates the return business policy that will be used once an offer is published and converted to an eBay listing. This return business policy will set all return policy settings for the eBay listing.<br><br><span class="tablenote"><b>Note:</b> As a part of Digital… */
	returnPolicyId?: string;
	/** This container is used if the seller wishes to override the shipping costs or surcharge for one or more domestic or international shipping service options defined in the fulfillment listing policy. To override the costs of a specific domestic or international shipping service option, the seller… */
	shippingCostOverrides?: Array<EbayInventoryShippingCostOverrideInput>;
	/** This unique identifier indicates the seller-created <i>global</i> take-back policy that will be used once an offer is published and converted to a listing.<br><br>One (1) global take-back policy may be specified <i>per offer</i>.<br><span class="tablenote"><b>Note:</b> For countries that support… */
	takeBackPolicyId?: string;
};

/** This type provides the unique identifier of an inventory location that is associated with a SKU within a listing. */
export type EbayInventoryLocationAvailabilityDetailsInput = {
	/** The unique identifier of a seller’s fulfillment center location where inventory is available for the item or item variation.<br><br><span class="tablenote"><b>Note:</b> When creating a location mapping using the <b>createOrReplaceSkuLocationMapping</b> method, the value entered in this field… */
	merchantLocationKey?: string;
};

/** This type is used by the <b>createInventoryLocation</b> call to provide an full or partial address of an inventory location. */
export type EbayInventoryLocationDetailsInput = {
	/** This required container sets the physical address of an inventory location. Except in the case store or fulfillment center location, a full address is not a requirement when setting up a location. For warehouse locations, the fields required in this container are either of the following… */
	address?: EbayInventoryAddressInput;
	/** This container is used to set the Global Positioning System (GPS) latitude and longitude coordinates for the inventory location.<br><br>Geographical coordinates are required for the location of In-Store Pickup inventory. */
	geoCoordinates?: EbayInventoryGeoCoordinatesInput;
};

/** This type provides name and contact information about the manufacturer of the item. */
export type EbayInventoryManufacturerInput = {
	/** The first line of the product manufacturer's street address.<br><br><b>Max length</b>: 180 characters */
	addressLine1?: string;
	/** The second line of the product manufacturer's street address. This field is not always used, but can be used for secondary address information such as 'Suite Number' or 'Apt Number'.<br><br><b>Max length</b>: 180 characters */
	addressLine2?: string;
	/** The city of the product manufacturer's street address.<br><br><b>Max length</b>: 64 characters */
	city?: string;
	/** The company name of the product manufacturer.<br><br><b>Max length</b>: 100 characters */
	companyName?: string;
	/** The contact URL of the product manufacturer.<br><br><b>Max length</b>: 250 characters */
	contactUrl?: string;
	/** This defines the list of valid country codes, adapted from http://www.iso.org/iso/country_codes, ISO 3166-1 country code. List elements take the following form to identify a two-letter code with a short name in English, a three-digit code, and a three-letter code: For example, the entry for… */
	country?: string;
	/** The product manufacturer's business email address.<br><br><b>Max length</b>: 180 characters */
	email?: string;
	/** The product manufacturer's business phone number.<br><br><b>Max length</b>: 64 characters */
	phone?: string;
	/** The postal code of the product manufacturer's street address.<br><br><b>Max length</b>: 9 characters */
	postalCode?: string;
	/** The state or province of the product manufacturer's street address.<br><br><b>Max length</b>: 64 characters */
	stateOrProvince?: string;
};

/** This type is used to specify one to five eBay listings that will be migrated to the new Inventory model. */
export type EbayInventoryMigrateListingInput = {
	/** The unique identifier of the eBay listing to migrate to the new Inventory model. In the Trading API, this field is known as the <strong>ItemID</strong>.<br><br>Up to five unique eBay listings may be specified here in separate <strong>listingId</strong> fields. The seller should make sure that… */
	listingId?: string;
};

/** This type is used by the <strong>compatibilityProperties</strong> container to identify a motor vehicle using name/value pairs. */
export type EbayInventoryNameValueListInput = {
	/** This string value identifies the motor vehicle aspect, such as 'make', 'model', 'year', 'trim', and 'engine'. Typically, the make, model, and year of the motor vehicle are always required, with the trim and engine being necessary sometimes, but it will be dependent on the part or accessory, and… */
	name?: string;
	/** This string value identifies the motor vehicle aspect specified in the corresponding <strong>name</strong> field. For example, if the <strong>name</strong> field is 'make', this field may be 'Toyota', or if the <strong>name</strong> field is 'model', this field may be 'Camry'.<br><br>The <a… */
	value?: string;
};

/** This type is used by the <strong>getListingFees</strong> call to indicate the unpublished offer(s) for which expected listing fees will be retrieved. The user passes in one or more <strong>offerId</strong> values (a maximum of 250). See the <a href="https://pages.ebay.com/help/sell/fees.html "… */
export type EbayInventoryOfferKeyWithIdInput = {
	/** The unique identifier of an unpublished offer for which expected listing fees will be retrieved. One to 250 <strong>offerId</strong> values can be passed in to the <strong>offers</strong> container for one <strong>getListingFees</strong> call. <br><br>Use the <a… */
	offerId?: string;
};

/** This type is used by the <strong>offers</strong> container in a <strong>Bulk Update Price and Quantity</strong> call to update the current price and/or quantity of one or more offers associated with a specific inventory item. */
export type EbayInventoryOfferPriceQuantityInput = {
	/** This field is used if the seller wants to modify the current quantity of the inventory item that will be available for purchase in the offer (identified by the corresponding <strong>offerId</strong> value).<br><br>This value represents the quantity of the item that is available in the… */
	availableQuantity?: number;
	/** This field is the unique identifier of the offer. If an <strong>offers</strong> container is used to update one or more offers associated to a specific inventory item, the <strong>offerId</strong> value is required in order to identify the offer to update with a modified price and/or… */
	offerId?: string;
	/** This container is used if the seller wants to modify the current price of the inventory item. The dollar value set here will be the new price of the inventory item in the offer (identified by the corresponding <strong>offerId</strong> value). Either the <strong>availableQuantity</strong> field… */
	price?: EbayInventoryAmountInput;
};

/** This type is used to express the regular operating hours of a merchant's store or fulfillment center during the days of the week. */
export type EbayInventoryOperatingHoursInput = {
	/** A <strong>dayOfWeekEnum</strong> value is required for each day of the week that the store location has regular operating hours. <br><br>This field is returned if operating hours are defined for the store location. For implementation help, refer to <a… */
	dayOfWeekEnum?: string;
	/** This container is used to define the opening and closing times of a store location's working day (defined in the <strong>dayOfWeekEnum</strong> field). An <strong>intervals</strong> container is needed for each day of the week that the store location is open. If a store location closes for lunch… */
	intervals?: Array<EbayInventoryIntervalInput>;
};

/** This type defines the override dates for cut-off times. This allows sellers to set special hours for their inventory location and specify different cut-off times on these days. */
export type EbayInventoryOverridesInput = {
	/** This field is used to override the cut-off time(s) specified in the <b>weeklySchedule</b> container. If an order is placed after this time in the specified date or date range, it will be handled by the seller on the following day.<br><br><b>Format:</b> <code>00:00</code> */
	cutOffTime?: string;
	/** The end date of the cut-off time override in <a href="https://www.iso.org/iso-8601-date-and-time-format.html " title="https://www.iso.org " target="_blank">ISO 8601</a> format, which is based on the 24-hour Coordinated Universal Time (UTC) clock.<br><br><span class="tablenote"><b>Note:</b> If… */
	endDate?: string;
	/** The start date of the cut-off time override in <a href="https://www.iso.org/iso-8601-date-and-time-format.html " title="https://www.iso.org " target="_blank">ISO 8601</a> format, which is based on the 24-hour Coordinated Universal Time (UTC) clock.<br><br><span class="tablenote"><b>Note:</b> If… */
	startDate?: string;
};

/** This type is used to indicate the package type, weight, and dimensions of the shipping package. Package weight and dimensions are required when calculated shipping rates are used, and weight alone is required when flat-rate shipping is used, but with a weight surcharge. See the <a… */
export type EbayInventoryPackageWeightAndSizeInput = {
	/** This container is used to indicate the length, width, and height of the shipping package that will be used to ship the inventory item. The dimensions of a shipping package are needed when calculated shipping is used.<br><br>This container will be returned if package dimensions are set for the… */
	dimensions?: EbayInventoryDimensionInput;
	/** This enumeration value indicates the type of shipping package used to ship the inventory item. The supported values for this field can be found in the <a href="/api-docs/sell/inventory/types/slr:PackageTypeEnum" target="_blank">PackageTypeEnum</a> type.<br><br>This field will be returned if the… */
	packageType?: string;
	/** A value of <code>true</code> indicates that the package is irregular and cannot go through the stamping machine at the shipping service office. This field applies to calculated shipping only. Irregular packages require special or fragile handling. */
	shippingIrregular?: boolean;
	/** This container is used to specify the weight of the shipping package that will be used to ship the inventory item. The weight of a shipping package are needed when calculated shipping is used, or if flat-rate shipping rates are used, but with a weight surcharge.<br><br>This field will be… */
	weight?: EbayInventoryWeightInput;
};

/** This type is used to specify/indicate the quantity of the inventory item that is available for an In-Store Pickup order at the merchant's physical store (specified by the <strong>merchantLocationKey</strong> field). */
export type EbayInventoryPickupAtLocationAvailabilityInput = {
	/** The enumeration value in this field indicates the availability status of the inventory item at the merchant's physical store specified by the <strong>pickupAtLocationAvailability.merchantLocationKey</strong> field. This field is required if the <strong>pickupAtLocationAvailability</strong>… */
	availabilityType?: string;
	/** This container is used to indicate how soon an In-Store Pickup order will be available for pickup by the buyer after the order takes place. This container is required if the <strong>pickupAtLocationAvailability</strong> container is used, and is always returned with the… */
	fulfillmentTime?: EbayInventoryTimeDurationInput;
	/** The unique identifier of a merchant's store where the In-Store Pickup inventory item is currently located, or where inventory will be sent to. If the merchant's store is currently awaiting for inventory, the <strong>availabilityType</strong> value should be <code>SHIP_TO_STORE</code>. This field… */
	merchantLocationKey?: string;
	/** This integer value indicates the quantity of the inventory item that is available for In-Store Pickup at the store identified by the <strong>merchantLocationKey</strong> value. The value of <strong>quantity</strong> should be an integer value greater than <code>0</code>, unless the inventory… */
	quantity?: number;
};

/** This type is used to update the total "ship-to-home" quantity for one or more inventory items and/or to update the price and/or quantity of one or more specific offers associated with one or more inventory items. */
export type EbayInventoryPriceQuantityInput = {
	/** This container is needed if the seller is updating the price and/or quantity of one or more published offers, and a successful call will actually update the active eBay listing with the revised price and/or available quantity.<br><br>This call is not designed to work with unpublished offers. For… */
	offers?: Array<EbayInventoryOfferPriceQuantityInput>;
	/** This container is needed if the seller is updating the total 'ship-to-home' quantity for the corresponding inventory item (specified in the <strong>sku</strong> field). A successful call will update the inventory item record associated with the <strong>sku</strong> value. */
	shipToLocationAvailability?: EbayInventoryShipToLocationAvailabilityInput;
	/** This is the seller-defined SKU value of the inventory item whose total 'ship-to-home' quantity will be updated. This field is only required when the seller is updating the total quantity of an inventory item using the <strong>shipToLocationAvailability</strong> container. If the seller is… */
	sku?: string;
};

/** This type is used to specify the listing price for the product and settings for the Minimum Advertised Price and Strikethrough Pricing features. The <strong>price</strong> field must be supplied before an offer is published, but a seller may create an offer without supplying a price initially.… */
export type EbayInventoryPricingSummaryInput = {
	/** This field indicates the lowest price at which the seller is willing to sell an item through an auction listing. Note that setting a Reserve Price will incur a listing fee of $5 or 7.5% of the Reserve Price, whichever is greater. The minimum fee is $5.<br><br><span… */
	auctionReservePrice?: EbayInventoryAmountInput;
	/** This field indicates the minimum bidding price for the auction. The bidding starts at this price.<br><br><span class="tablenote"><b>Note:</b> If the <b>auctionReservePrice</b> is also specified, the value of <b>auctionStartPrice</b> must be lower than the value of <b>auctionReservePrice</b>.</span> */
	auctionStartPrice?: EbayInventoryAmountInput;
	/** This container is needed if the Minimum Advertised Price (MAP) feature will be used in the offer. Minimum Advertised Price (MAP) is an agreement between suppliers (or manufacturers (OEM)) and the retailers (sellers) stipulating the lowest price an item is allowed to be advertised at. Sellers can… */
	minimumAdvertisedPrice?: EbayInventoryAmountInput;
	/** This field is needed if the Strikethrough Pricing (STP) feature will be used in the offer. This field indicates that the product was sold for the price in the <strong>originalRetailPrice</strong> field on an eBay site, or sold for that price by a third-party retailer. When using the… */
	originallySoldForRetailPriceOn?: string;
	/** This container is needed if the Strikethrough Pricing (STP) feature will be used in the offer. The dollar value passed into this field indicates the original retail price set by the manufacturer (OEM). eBay does not maintain or validate the value supplied here by the seller. The dollar value in… */
	originalRetailPrice?: EbayInventoryAmountInput;
	/** This is the listing price of the product. A listing price must be specified before publishing an offer, but it is possible to create an offer without a price.<br><br>For published offers, this container will always be returned, but for unpublished offers, this container will only be returned if… */
	price?: EbayInventoryAmountInput;
	/** This field is needed if the Minimum Advertised Price (MAP) feature will be used in the offer. This field is only applicable if an eligible US seller is using the Minimum Advertised Price (MAP) feature and a <strong>minimumAdvertisedPrice</strong> has been specified. The value set in this field… */
	pricingVisibility?: string;
};

/** This type is used to define the product details, such as a title, a product description, product aspects/item specifics, and links to images for the product. Optionally, in a <strong>createOrReplaceInventoryItem</strong> call, a seller can pass in an eBay Product Identifier (ePID) or a Global… */
export type EbayInventoryProductInput = {
	/** This is a collection of item specifics (aka product aspects) name-value pairs that provide more information about the product and might make it easier for buyers to find. To view required/recommended product aspects/item specifics names (and corresponding values) for a specific eBay category,… */
	aspects?: string;
	/** The brand of the product. This field is often paired with the <strong>mpn</strong> field to identify a specific product by Manufacturer Part Number. This field is conditionally required if the eBay category requires a Manufacturer Part Number (MPN) value. If eBay is able to find a product match… */
	brand?: string;
	/** The description of the product. The description of an existing inventory item can be added or modified with a <strong>createOrReplaceInventoryItem</strong> call. The description of an inventory item is automatically populated if the seller specifies an eBay Product ID (ePID) or a Global Trade… */
	description?: string;
	/** The European Article Number/International Article Number (EAN) for the product. Although an ePID value is preferred when trying to find a product match in the eBay Catalog, this field can also be used in an attempt to find a product match in the eBay Catalog. If a product match is found in the… */
	ean?: Array<string>;
	/** The eBay Product Identifier (ePID) for the product. This field can be used to directly identify an eBay Catalog product. Based on its specified ePID value, eBay will search for the product in the eBay Catalog, and if a match is found, the inventory item is automatically populated with available… */
	epid?: string;
	/** An array of one or more links to images for the product. URLs must use the "HTTPS" protocol. Images can be self-hosted by the seller, or sellers can use the <a href="/Devzone/XML/docs/Reference/eBay/UploadSiteHostedPictures.html " target="_blank">UploadSiteHostedPictures</a> call of the Trading… */
	imageUrls?: Array<string>;
	/** The International Standard Book Number (ISBN) value for the product. Although an ePID value is preferred when trying to find a product match in the eBay Catalog, this field can also be used in an attempt to find a product match in the eBay Catalog. If a product match is found in the eBay… */
	isbn?: Array<string>;
	/** The Manufacturer Part Number (MPN) of a product. This field is paired with the <strong>brand</strong> field to identify a product. Some eBay categories require MPN values. The <a href="/api-docs/commerce/taxonomy/resources/category_tree/methods/getItemAspectsForCategory"… */
	mpn?: string;
	/** A subtitle is an optional listing feature that allows the seller to provide more information about the product, possibly including keywords that may assist with search results. An additional listing fee will be charged to the seller if a subtitle is used. For more information on using listing… */
	subtitle?: string;
	/** The title of an inventory item can be added or modified with a <strong>createOrReplaceInventoryItem</strong> call. Although not immediately required, a title will be needed before an offer with the inventory item is published. The title of an inventory item is automatically populated if the… */
	title?: string;
	/** The Universal Product Code (UPC) value for the product. Although an ePID value is preferred when trying to find a product match in the eBay Catalog, this field can also be used in an attempt to find a product match in the eBay Catalog. If a product match is found in the eBay Catalog, the… */
	upc?: Array<string>;
	/** An array of one or more <b>videoId</b> values for the product. A video ID is a unique identifier that is automatically created by eBay when a seller successfully uploads a video to eBay using the <a href="/api-docs/commerce/media/resources/video/methods/uploadVideo "… */
	videoIds?: Array<string>;
};

/** This type is used to specify the details of a motor vehicle that is compatible with the inventory item specified through the SKU value in the call URI. */
export type EbayInventoryProductFamilyPropertiesInput = {
	/** <div class="msgbox_important"><p class="msgbox_importantInDiv" data-mc-autonum="&lt;b&gt;&lt;span style=&quot;color: #dd1e31;&quot; class=&quot;mcFormatColor&quot;&gt;Important! &lt;/span&gt;&lt;/b&gt;"><span class="autonumber"><span><b><span style="color: #dd1e31;"… */
	engine?: string;
	/** <div class="msgbox_important"><p class="msgbox_importantInDiv" data-mc-autonum="&lt;b&gt;&lt;span style=&quot;color: #dd1e31;&quot; class=&quot;mcFormatColor&quot;&gt;Important! &lt;/span&gt;&lt;/b&gt;"><span class="autonumber"><span><b><span style="color: #dd1e31;"… */
	make?: string;
	/** <div class="msgbox_important"><p class="msgbox_importantInDiv" data-mc-autonum="&lt;b&gt;&lt;span style=&quot;color: #dd1e31;&quot; class=&quot;mcFormatColor&quot;&gt;Important! &lt;/span&gt;&lt;/b&gt;"><span class="autonumber"><span><b><span style="color: #dd1e31;"… */
	model?: string;
	/** <div class="msgbox_important"><p class="msgbox_importantInDiv" data-mc-autonum="&lt;b&gt;&lt;span style=&quot;color: #dd1e31;&quot; class=&quot;mcFormatColor&quot;&gt;Important! &lt;/span&gt;&lt;/b&gt;"><span class="autonumber"><span><b><span style="color: #dd1e31;"… */
	trim?: string;
	/** <div class="msgbox_important"><p class="msgbox_importantInDiv" data-mc-autonum="&lt;b&gt;&lt;span style=&quot;color: #dd1e31;&quot; class=&quot;mcFormatColor&quot;&gt;Important! &lt;/span&gt;&lt;/b&gt;"><span class="autonumber"><span><b><span style="color: #dd1e31;"… */
	year?: string;
};

/** This type is used to identify a motor vehicle that is compatible with the corresponding inventory item (the SKU that is passed in as part of the call URI). The motor vehicle can be identified through an eBay Product ID or a K-Type value. The <strong>gtin</strong> field (for inputting Global… */
export type EbayInventoryProductIdentifierInput = {
	/** This field can be used if the seller already knows the eBay catalog product ID (ePID) associated with the motor vehicle that is to be added to the compatible product list. If this eBay catalog product ID is found in the eBay product catalog, the motor vehicle properties (e.g. make, model, year,… */
	epid?: string;
	/** This field can be used if the seller knows the Global Trade Item Number for the motor vehicle that is to be added to the compatible product list. If this GTIN value is found in the eBay product catalog, the motor vehicle properties (e.g. make, model, year, engine, and trim will automatically get… */
	gtin?: string;
	/** This field can be used if the seller knows the K Type Number for the motor vehicle that is to be added to the compatible product list. If this K Type value is found in the eBay product catalog, the motor vehicle properties (e.g. make, model, year, engine, and trim) will automatically get picked… */
	ktype?: string;
};

/** This type is used to define the <b>pictograms</b> and <b>statement</b> containers, and the optional <b>component</b> field, that provide product safety and compliance related information. */
export type EbayInventoryProductSafetyInput = {
	/** This field is used by the seller to provide product safety component information for the listing. For example, component information can include specific warnings related to product safety, such as 'Tipping hazard'. <br><br><span class="tablenote"><b>Note:</b> Component information can only be… */
	component?: string;
	/** An array of comma-separated string values used to provide product safety pictogram(s) for the listing.<br><br>If your product shows universal product safety or compliance symbols, please select the values corresponding to the product safety pictograms for display in the product safety section of… */
	pictograms?: Array<string>;
	/** An array of comma-separated string values used to provide product safety statement(s) for the listing.<br><br>If your product shows universal product safety or compliance warnings, please select the values corresponding to the product safety statements for display in the product safety section… */
	statements?: Array<string>;
};

/** This type lists regional product compliance policies to be used by an offer when it is published and converted to a listing. */
export type EbayInventoryRegionalProductCompliancePoliciesInput = {
	/** The array of country-specific product compliance policies to be used by an offer when it is published and converted to a listing. */
	countryPolicies?: Array<EbayInventoryCountryPolicyInput>;
};

/** This type lists regional take-back policies to be used by an offer when it is published and converted to a listing. */
export type EbayInventoryRegionalTakeBackPoliciesInput = {
	/** The array of country-specific take-back policies to be used by an offer when it is published and converted to a listing. */
	countryPolicies?: Array<EbayInventoryCountryPolicyInput>;
};

/** Type defining regulatory information that the seller is required to disclose. */
export type EbayInventoryRegulatoryInput = {
	/** This container provides a collection of regulatory documents associated with the listing.<br><br>For information on removing one or more files from a listing using the <a href= "/api-docs/sell/inventory/resources/offer/methods/updateOffer" target="_blank">updateOffer</a> method, see <a href=… */
	documents?: Array<EbayInventoryDocumentInput>;
	/** This container provides information about the energy efficiency for certain durable goods.<br><br><span class="tablenote"><b>Note:</b> This container can be used to provide European energy efficiency (EEK) information for listings in the <b>Tyres</b> and <b>Appliance</b> categories for sellers… */
	energyEfficiencyLabel?: EbayInventoryEnergyEfficiencyLabelInput;
	/** This container is used by the seller to provide hazardous material information for the listing.<br><br>The <b>statements</b> element is required to complete the Hazmat section of a listing.<br><br>The following elements are… */
	hazmat?: EbayInventoryHazmatInput;
	/** This container provides information about the manufacturer of the item.<br><br><span class="tablenote"><b>Note:</b> As a part of General Product Safety Regulation (GPSR) requirements effective on December 13th, 2024, sellers operating in, or shipping to, EU-based countries or Northern Ireland… */
	manufacturer?: EbayInventoryManufacturerInput;
	/** This container is used to provide product safety information for the listing. One of the following elements is required to complete the Product Safety section for a listing: <b>pictograms</b> or <b>statements</b>. The <b>component</b> element is optional.<br><br><span… */
	productSafety?: EbayInventoryProductSafetyInput;
	/** This field represents the repair index for the listing.<br><br>The repair index identifies the manufacturer's repair score for a product (i.e., how easy is it to repair the product.) This field is a floating point value between 0.0 (i.e., difficult to repair,) and 10.0 (i.e., easily… */
	repairScore?: number;
	/** This container provides information about the EU-based Responsible Persons or entities associated with the listing.<br><br>A maximum of 5 EU Responsible Persons are supported.<br><br><span class="tablenote"><b>Note:</b> As a part of General Product Safety Regulation (GPSR) requirements effective… */
	responsiblePersons?: Array<EbayInventoryResponsiblePersonInput>;
};

/** This type provides information, such as name and contact details, for an EU-based Responsible Person or entity, associated with the product. */
export type EbayInventoryResponsiblePersonInput = {
	/** The first line of the Responsible Person's street address.<br><br><b>Max length</b>: 180 characters */
	addressLine1?: string;
	/** The second line of the Responsible Person's address. This field is not always used, but can be used for secondary address information such as 'Suite Number' or 'Apt Number'.<br><br><b>Max length</b>: 180 characters */
	addressLine2?: string;
	/** The city of the Responsible Person's street address.<br><br><b>Max length</b>: 64 characters */
	city?: string;
	/** The name of the Responsible Person or entity.<br><br><b>Max length</b>: 100 characters */
	companyName?: string;
	/** The contact URL of the Responsible Person or entity.<br><br><b>Max length</b>: 250 characters */
	contactUrl?: string;
	/** This defines the list of valid country codes, adapted from http://www.iso.org/iso/country_codes, ISO 3166-1 country code. List elements take the following form to identify a two-letter code with a short name in English, a three-digit code, and a three-letter code: For example, the entry for… */
	country?: string;
	/** The Responsible Person's email address.<br><br><b>Max length</b>: 180 characters */
	email?: string;
	/** The Responsible Person's business phone number.<br><br><b>Max length</b>: 64 characters */
	phone?: string;
	/** The postal code of the Responsible Person's street address.<br><br><b>Max length</b>: 9 characters */
	postalCode?: string;
	/** The state of province of the Responsible Person's street address.<br><br><b>Max length</b>: 64 characters */
	stateOrProvince?: string;
	/** The type(s) associated with the Responsible Person or entity.<br><br><span class="tablenote"><b>Note:</b> Currently, the only supported value is <code>EUResponsiblePerson</code>.</span> */
	types?: Array<string>;
};

/** This type is used by the <b>createInventoryLocation</b> call to specify cut-off time(s) for an inventory location, as well as any overrides for these times. */
export type EbayInventorySameDayShippingCutOffTimesInput = {
	/** This container can be used to override the existing cut-off time(s), specified in the <b>weeklySchedule</b> container, for a specific date or date range. */
	overrides?: Array<EbayInventoryOverridesInput>;
	/** This container is used to specify the weekly schedule for shipping and handling cut-off times. A cut-off time is required for each business day that the fulfillment center operates. Any orders made after the specified <b>cutOffTime</b> on the specified day(s) of the week will be handled on the… */
	weeklySchedule?: Array<EbayInventoryWeeklyScheduleInput>;
};

/** This type is used to specify the total 'ship-to-home' quantity of the inventory item that will be available for purchase through one or more published offers. */
export type EbayInventoryShipToLocationAvailabilityInput = {
	/** This container is used to set the available quantity of the inventory item at one or more warehouse locations.<br><br>This container will be returned if available quantity is set for one or more inventory locations. */
	availabilityDistributions?: Array<EbayInventoryAvailabilityDistributionInput>;
	/** This container is used to set the total 'ship-to-home' quantity of the inventory item that will be available for purchase through one or more published offers.<br><br>This field represents the total quantity of the item that is available for sale across all marketplaces. To update the available… */
	quantity?: number;
};

/** This type is used if the seller wants to override the shipping costs or surcharge associated with a specific domestic or international shipping service option defined in the fulfillment listing policy that is being applied toward the offer. The shipping-related costs that can be overridden… */
export type EbayInventoryShippingCostOverrideInput = {
	/** The dollar value passed into this field will override the additional shipping cost that is currently set for the applicable shipping service option. The "Additional shipping cost" is the cost to ship each additional identical product to the buyer using the corresponding shipping service. The… */
	additionalShippingCost?: EbayInventoryAmountInput;
	/** The integer value input into this field, along with the <strong>shippingServiceType</strong> value, sets which domestic or international shipping service option in the fulfillment policy will be modified with updated shipping costs. Specifically, the… */
	priority?: number;
	/** The dollar value passed into this field will override the shipping cost that is currently set for the applicable shipping service option. This value will be the cost to ship one item to the buyer using the corresponding shipping service. The shipping service option in the fulfillment policy to… */
	shippingCost?: EbayInventoryAmountInput;
	/** This enumerated value indicates whether the shipping service specified in the <strong>priority</strong> field is a domestic or an international shipping service option. To override the shipping costs for a specific domestic shipping service in the fulfillment listing policy, this field should be… */
	shippingServiceType?: string;
	/** <span class="tablenote"> <strong>Note:</strong> DO NOT USE THIS FIELD. Shipping surcharges for shipping service options can no longer be set with fulfillment business policies. To set a shipping surcharge for a shipping service option, only the <b>Shipping rate tables</b> tool in My eBay can be… */
	surcharge?: EbayInventoryAmountInput;
};

/** This type is used to express the special operating hours of a store location on a specific date. A <strong>specialHours</strong> container is needed when the store's opening hours on a specific date are different than the normal operating hours on that particular day of the week. */
export type EbayInventorySpecialHoursInput = {
	/** A <strong>date</strong> value is required for each specific date that the store location has special operating hours or is closed for that date. <br><br>The timestamp is formatted as an <a href="https://www.iso.org/iso-8601-date-and-time-format.html " title="https://www.iso.org "… */
	date?: string;
	/** This array is used to set the operating hours for the date specified in the corresponding <strong>date</strong> field. These special operating hours on this specific date will override the normal operating hours for that day of the week that is specified through the… */
	intervals?: Array<EbayInventoryIntervalInput>;
};

/** This type is used to specify product aspects for which variations within an inventory item group vary, and the order in which they appear in the listing. For example, t-shirts in an inventory item group may be available in multiple sizes and colors. */
export type EbayInventorySpecificationInput = {
	/** This is the name of product variation aspect. Typically, for clothing, typical aspect names are <code>"Size"</code> and <code>"Color"</code>. Product variation aspects are not required immediately upon creating an inventory item group, but these aspects will be required before a… */
	name?: string;
	/** This is an array of values pertaining to the corresponding product variation aspect (specified in the <strong>name</strong> field). Below is a sample of how these values will appear under a <strong>specifications</strong> container: <br> <pre><code>"specifications": [{<br> "name": "Size",<br>… */
	values?: Array<string>;
};

/** This type is used to enable the use of a sales-tax table, to pass in a tax exception category code, or to specify a VAT percentage.<br><br><span class="tablenote"><b>Note:</b> Sales-tax tables are available only for the US and Canada marketplaces.</span> */
export type EbayInventoryTaxInput = {
	/** When set to <code>true</code>, the seller's account-level sales-tax table will be used to calculate sales tax for an order.<br><br><span class="tablenote"><b>Note:</b> Sales-tax tables are available only for the US and Canada marketplaces.</span><br><div class="msgbox_important"><p… */
	applyTax?: boolean;
	/** The tax exception category code. If this field is used, sales tax will also apply to a service/fee, and not just the item price. This is to be used only by sellers who have opted into sales tax being calculated by a sales tax calculation vendor. If you are interested in becoming a tax… */
	thirdPartyTaxCategory?: string;
	/** This value is the Value Add Tax (VAT) rate for the item, if any. When a VAT percentage is specified, the item's VAT information appears on the listing's View Item page. In addition, the seller can choose to print an invoice that includes the item's net price, VAT percent, VAT amount, and total… */
	vatPercentage?: number;
};

/** This type is used to indicate the fulfillment time for an In-Store Pickup order, or for an order than will be shipped to the buyer. */
export type EbayInventoryTimeDurationInput = {
	/** This enumeration value indicates the time unit used to specify the fulfillment time, such as <code>BUSINESS_DAY</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/inventory/types/slr:TimeDurationUnitEnum'>eBay API documentation</a> */
	unit?: string;
	/** The integer value in this field, along with the time unit in the <strong>unit</strong> field, will indicate the fulfillment time.<br><br>For standard orders that will be shipped, this value will indicate the expected fulfillment time if the inventory item is shipped from the inventory location.… */
	value?: number;
};

/** This type is used to specify the product aspect(s) where individual items of the group vary, as well as a list of the available variations of those aspects. */
export type EbayInventoryVariesByInput = {
	/** This container is used if the seller wants to include multiple images to demonstrate how variations within a multiple-variation listing differ. In this string field, the seller will specify the product aspect where the variations of the inventory item group vary, such as color. If… */
	aspectsImageVariesBy?: Array<string>;
	/** This container consists of an array of one or more product aspects where each variation differs, and values for each of those product aspects. This container is not immediately required, but will be required before the first offer of the inventory item group is published. <br><br>If a product… */
	specifications?: Array<EbayInventorySpecificationInput>;
};

/** This type describes the weekly schedule for cut-off times. */
export type EbayInventoryWeeklyScheduleInput = {
	/** This field specifies the cut-off times (in 24-hour format) for the business day(s) specified in the <b>dayOfWeekEnum</b> array.<br><br>Cut-off times default to the time zone of the specified address if the <b>timeZoneId</b> is not provided.<br><br><span class="tablenote"><b>Note:</b> If cut-off… */
	cutOffTime?: string;
	/** This comma-separated array defines the days of week for which the specified <b>cutOffTime</b> is used. */
	dayOfWeekEnum?: Array<string>;
};

/** This type is used to specify the weight (and the unit used to measure that weight) of a shipping package. The <strong>weight</strong> container is conditionally required if the seller will be offering calculated shipping rates to determine shipping cost, or is using flat-rate costs, but charging… */
export type EbayInventoryWeightInput = {
	/** The unit of measurement used to specify the weight of a shipping package. Both the <strong>unit</strong> and <strong>value</strong> fields are required if the <strong>weight</strong> container is used. If the English system of measurement is being used, the applicable values for weight units are… */
	unit?: string;
	/** The actual weight (in the measurement unit specified in the <strong>unit</strong> field) of the shipping package. Both the <strong>unit</strong> and <strong>value</strong> fields are required if the <strong>weight</strong> container is used. If a shipping package weighed 20.5 ounces, the… */
	value?: number;
};

/** A complex type that describes the value of a monetary amount as represented by a global currency. */
export type EbayMarketingAmountInput = {
	/** The base currency applied to the <b>value</b> field to establish a monetary amount. <br><br>The currency is represented as a 3-letter <a href="https://www.iso.org/iso-4217-currency-codes.html " title="https://www.iso.org " target="_blank">ISO 4217</a> currency code. For example, the code for the… */
	currency?: string;
	/** The monetary amount in the specified <b>currency</b>. <br><br><i>Required in</i> the <b>amount</b> type. */
	value?: string;
};

/** This type indicates the bidding preferences of a Smart Targeting campaign.<br><br><span class="tablenote"><b>Note:</b> This type is only supported for CPC funding model campaigns with on-site channels.</span> */
export type EbayMarketingBidPreferenceInput = {
	/** The maximum amount for which the eBay suggested bid can be adjusted. This value represents the most a seller is willing to pay for each click on their ad. The adjusted bid will never exceed this amount.<br><br>This field is required for smart targeting campaigns.<br><br><span… */
	maxCpc?: EbayMarketingMaxCpcInput;
};

/** A container for the budget details of a Promoted Listings campaign that uses the Cost Per Click (CPC) funding model.<br /><br /><span class="tablenote"><b>Note:</b> This container will only be returned for campaigns using the CPC funding model; it does not apply to the Cost Per Sale (CPS)… */
export type EbayMarketingBudgetRequestInput = {
	/** The allocated budget amount for a CPC Promoted Listings campaign. Both the <b>currency</b> and <b>value</b> must be specified. */
	amount?: EbayMarketingAmountInput;
};

/** A container for the details of a Promoted Listings campaign that uses the Cost Per Click (CPC) funding model. */
export type EbayMarketingCampaignBudgetRequestInput = {
	/** The daily budget limit for a CPC Promoted Listings campaign.<br><br>When running an offsite campaign, eBay may spend more or less than the seller's daily budget to capitalize on interested buyers, but will not exceed 2x the daily budget. The average over the course of the campaign will not… */
	daily?: EbayMarketingBudgetRequestInput;
};

/** This type defines the fields for specifying the criterion (selection rule) settings of an ad campaign. If you populate the campaignCriterion object in your <b>createCampaign</b> request, ads for the campaign are created by rule for the listings that meet the criteria you specify, and these ads… */
export type EbayMarketingCampaignCriterionInput = {
	/** A field used to indicate whether listings shall be automatically added to, or removed from, a Promoted Listings campaign based on the rules that have been configured for the campaign.<br /><br />If set to <code>true</code>, eBay adds all listings matching the campaign criterion to the campaign,… */
	autoSelectFutureInventory?: boolean;
	/** This enum defines the criterion (selection rule) types. Currently, the only criterion type supported is <code>INVENTORY_PARTITION</code>, and you must specify this value if you manage your items with the Inventory API and you want to include items based on their inventory reference IDs.… */
	criterionType?: string;
	/** This container shows all of the rules/inclusion filters used to add listings to the campaign. For information on using the contained fields, see <a href= "/api-docs/sell/static/marketing/using-the-selectionrules-container.html#Campaign ">Promoted Listing campaigns</a>. */
	selectionRules?: Array<EbayMarketingSelectionRuleInput>;
};

/** This container defines a coded coupon discount. It is required if the discount type is CODED_COUPON. */
export type EbayMarketingCouponConfigurationInput = {
	/** A unique code that buyers can use during checkout to receive a discount. The code must be unique across eBay. <br><br>The code must be from 8-15 alphanumeric characters and can contain no more than two dashes ( - ).<br><br>This is required when the discount type is CODED_COUPON. */
	couponCode?: string;
	/** This indicates the type of Coded Coupon discount, and is required when the discount type is <b>CODED_COUPON</b>.<br><br>Supported types:<ul><li><b>PRIVATE_SINGLE_SELLER_COUPON:</b> Anyone can use and share the coupon code, but it isn't posted on eBay.</li><li><b>PUBLIC_SINGLE_SELLER_COUPON:</b>… */
	couponType?: string;
	/** This sets the limit on the number of times a buyer can use this coupon. The range of values is 1-10. If no value is provided, a buyer can use the coupon an unlimited number of times. */
	maxCouponRedemptionPerUser?: number;
};

/** This type defines the fields for the create ad request. */
export type EbayMarketingCreateAdRequestInput = {
	/** A unique eBay-assigned identifier for an ad group in a campaign that uses the Cost Per Click (CPC) funding model.<br><br>Use the <a href="/api-docs/sell/marketing/resources/adgroup/methods/getAdGroups">getAdGroups</a> method to retrieve the ad group IDs for a seller.<br><br><span… */
	adGroupId?: string;
	/** The user-defined <b>bid percentage</b> (also known as the <i>ad rate</i>) sets the level that eBay increases the visibility in search results for the associated listing. The higher the <b>bidPercentage</b> value, the more eBay promotes the listing.<br><br><i>Required if</i> the campaign's… */
	bidPercentage?: string;
	/** A unique identifier of an eBay listing. */
	listingId?: string;
};

/** This type defines the fields needed to create ads by inventory reference ID request. */
export type EbayMarketingCreateAdsByInventoryReferenceRequestInput = {
	/** <span class="tablenote"><b>Note:</b> This field is not currently in use. Ad groups are only applicable to priority strategy ad campaigns that use the Cost Per Click (CPC) funding model. See <a href="/api-docs/sell/static/marketing/pl-overview.html#funding-model">Funding Models</a> in the… */
	adGroupId?: string;
	/** The user-defined <b>bid percentage</b> (also known as the <i>ad rate</i>) sets the level that eBay increases the visibility in search results for the associated listing. The higher the <b>bidPercentage</b> value, the more eBay promotes the listing.<br /><br /><i>Required if</i> the campaign's… */
	bidPercentage?: string;
	/** The unique identifier of a single-item listing or a multi-variation listing.<br><br>To create an ad for a single-item listing, set the <b>inventoryReferenceType</b> value to <code>INVENTORY_ITEM</code> and specify an item ID or a SKU (if the SKU is defined in the listing).<br><br>To create an ad… */
	inventoryReferenceId?: string;
	/** This enumerated value indicates the type of item the <b>inventoryReferenceId</b> references.<br><br>The item can be either an <code>INVENTORY_ITEM</code> or an <code>INVENTORY_ITEM_GROUP</code>. For implementation help, refer to <a… */
	inventoryReferenceType?: string;
};

/** A type that defines the fields for the <b>CreateKeyword</b> request. */
export type EbayMarketingCreateKeywordRequestInput = {
	/** This <b>adGroupId</b> is created when an ad group is first created and associated with a campaign. This is the ad group that the corresponding keyword will be added to. This ad group must be a part of the campaign that is specified in the call URI. Use the <a… */
	adGroupId?: string;
	/** This container is used to set the maximum bid for the keyword. Each time a listing is retrieved in search results using this keyword and clicked on, the seller will be charged, at most, this amount. Each click goes toward the daily budget set up for the CPC campaign. If the bid is not provided,… */
	bid?: EbayMarketingAmountInput;
	/** The text of the keyword. Keywords are not case sensitive and compound words can be used without additional encoding (for example, tennis ball).<br><br><b>Maximum number of characters:</b> 100<br><br><b>Maximum number of words:</b> 10 */
	keywordText?: string;
	/** A field that defines the match type for the keyword.<br /><br /><b>Valid Values:</b><ul><li><code>BROAD</code></li><li><code>EXACT</code></li><li><code>PHRASE</code></li></ul> For implementation help, refer to <a… */
	matchType?: string;
};

/** A type that defines the fields for the <b>CreateNegativeKeyword</b> request. */
export type EbayMarketingCreateNegativeKeywordRequestInput = {
	/** This adGroupId is created when an ad group is first created and associated with a campaign. This is the ad group to which the corresponding negative keyword will be added.<br /><br />Use the <a href="/api-docs/sell/marketing/resources/adgroup/methods/getAdGroups">getAdGroups</a> method to… */
	adGroupId?: string;
	/** This path parameter specifies the unique eBay-assigned identifier of the ad campaign associated with the set of negative keywords being created. <br><br> Use the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns" target="_blank">getCampaigns</a> method to retrieve… */
	campaignId?: string;
	/** A field that defines the match type for the negative keyword.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> Broad matching of negative keywords is not currently supported.</span><br /><b>Valid… */
	negativeKeywordMatchType?: string;
	/** The negative keyword text. */
	negativeKeywordText?: string;
};

/** This type defines the fields used in a delete-ad request. */
export type EbayMarketingDeleteAdRequestInput = {
	/** A unique eBay-assigned identifier for a listing that is generated when the listing is created. <p class="tablenote"><b>Note:</b> This request accepts both listing IDs, as generated by the Inventory API, and an item IDs, as used in the eBay Traditional API set (e.g., the Trading and Finding… */
	listingId?: string;
};

/** This type defines the fields needed to delete an ad by its inventory reference ID. You must always supply both <b>inventory_reference_id</b> and <b>inventory_reference_type</b>. */
export type EbayMarketingDeleteAdsByInventoryReferenceRequestInput = {
	/** The unique identifier of a single-item listing or a multi-variation listing.<br><br>To create an ad for a single-item listing, set the <b>inventoryReferenceType</b> value to <code>INVENTORY_ITEM</code> and specify an item ID or a SKU (if the SKU is defined in the listing).<br><br>To create an ad… */
	inventoryReferenceId?: string;
	/** This enumerated value indicates the type of item the <b>inventoryReferenceId</b> references.<br><br>The item can be either an <code>INVENTORY_ITEM</code> or an <code>INVENTORY_ITEM_GROUP</code>. For implementation help, refer to <a… */
	inventoryReferenceType?: string;
};

/** This type defines the annotation and dimension key used by the report. For information on how to set these values, see <a href="/api-docs/sell/static/marketing/pl-reports.html">Promoted Listings reporting</a>. */
export type EbayMarketingDimensionInput = {
	/** A list of annotations associated with the dimension of the report. */
	annotationKeys?: Array<string>;
	/** The name of the dimension on which the report is based. <p>A dimension is an attribute to which the report data applies.</p> */
	dimensionKey?: string;
};

/** This container defines the discount as either a monetary amount or a percentage of the sales price. <p class="tablenote"><b>Important!:</b> You must populate one and only one of the fields in this container: <ul><li><b>amountOffItem</b></li> <li><b>amountOffOrder</b></li>… */
export type EbayMarketingDiscountBenefitInput = {
	/** The monetary amount that is discounted off an item (or items) when the discount criteria is met. <br><br>For <b>threshold discounts</b>, where the buyer triggers the discount, the valid values for this field are: <br><code> &nbsp; 5, 6, 7, 8, 9, 10, 15, 20, 25, <br> &nbsp; 30, 35, 40, 45, 50,… */
	amountOffItem?: EbayMarketingAmountInput;
	/** Used for threshold discounts, this is the monetary amount that is discounted off an order when the discount criteria is met. Because this field is valid only for orders, it's not a valid combination to use with markdown discounts. <br><br><b>Valid values</b> for the associated… */
	amountOffOrder?: EbayMarketingAmountInput;
	/** The percentage applied to the sales price that is discounted off the discounted item (or items) when the discount criteria is met. <br><br>Valid integer values for percentage off: &nbsp;&nbsp;<b>Min:</b> <code>5</code> &nbsp;&nbsp;<b>Max:</b> <code>80</code> */
	percentageOffItem?: string;
	/** Used for threshold discounts, this is the percentage of the order price that is discounted off the order when the discount criteria is met. This field is not value for markdown discounts. <br><br>Valid integer values for ORDER_DISCOUNT discounts: &nbsp;&nbsp;<b>Min:</b> <code>5</code>… */
	percentageOffOrder?: string;
};

/** This complex type defines a discount as being either a monetary amount or a percentage of a sales price that's subtracted from the price of an item or order. <p>Set the amount of the discount and the rules that govern when the discount triggers using the <b>discountBenefit</b> and… */
export type EbayMarketingDiscountRuleInput = {
	/** This container defines the discount as either a monetary amount or a percentage of the sales price. <p><b>Note:</b> When configuring discount benefits, populate just one of the following fields in the <b>discountBenefit</b> container:</p> <ul><li><b>amountOffItem</b></li>… */
	discountBenefit?: EbayMarketingDiscountBenefitInput;
	/** This container defines the criteria for when the discounts trigger, such as the minimum quantity that the buyer must purchase before the discount kicks in. The discount is applied each time the criteria defined by this container is met. <p>When configuring the rules that govern when the… */
	discountSpecification?: EbayMarketingDiscountSpecificationInput;
	/** The limit on how much a buyer can save using a <code>CODED_COUPON</code> discount type. Permitted values are 1-1000. Supported currency codes include USD, GBP, EUR, and AUD. <p class="tablenote"><b>Note:</b> The Currency Code for 'maxDiscountAmount' must be the same as the Currency Code for… */
	maxDiscountAmount?: EbayMarketingAmountInput;
	/** This field indicates the order in which the <b>discountRules</b> are presented. The value specified for this field must equal the associated <b>minQuantity</b> value. <br><br><i>Required if </i> you are creating a volume pricing discount. */
	ruleOrder?: number;
};

/** This container defines the criteria for when the discounts trigger, such as the minimum quantity the buyer must purchase before the discount kicks in. The discount is applied each time the criteria defined by this container is met. <p><b>Note:</b> When configuring the rules that govern when the… */
export type EbayMarketingDiscountSpecificationInput = {
	/** The monetary amount that must be spent on discounted items before the discount is applied. <br><br><b>Valid values</b> for the associated <code>forEachAmount.</code><b>value</b> field: <br><code> &nbsp; 5, 10, 15, 20, 25, 30, 35, 40, 45, 49, <br> &nbsp; 50, 55, 59, 60, 65, 69, 70, 75, 79, 80,… */
	forEachAmount?: EbayMarketingAmountInput;
	/** The number of items that must be purchased in order to qualify for the discount. <br><br><b>Valid values:</b> <br><code> &nbsp; 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, <br> &nbsp; 12, 13, 14, 15, 16, 17, 18, 19 <br> &nbsp; 20, 25, 50, 75, 100</code> */
	forEachQuantity?: number;
	/** Known as the "threshold amount", the minimum dollar amount that needs to be spent on discounted items in order to qualify for the discount. <br><br><b>Valid values</b> for the associated <code>minAmount.</code><b>value</b> field: <br><code> &nbsp; 5, 10, 15, 20, 25, 30, 35, 40, 45, 49, <br>… */
	minAmount?: EbayMarketingAmountInput;
	/** The minimum quantity of discounted items that needs to be bought in order to qualify for the discount. <br><br><b>Valid values:</b> <br><code> &nbsp; 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, <br> &nbsp; 12, 13, 14, 15, 16, 17, 18, 19 <br> &nbsp; 20, 25, 50, 75, 100</code> */
	minQuantity?: number;
	/** Use this field to configure "Buy One Get One" (or <b>BOGO</b>) discounts. <br><br>You must couple this field with <b>forEachQuantity</b> and an <b>amountOffItem</b> or <b>percentOffItem</b> field to configure your BOGO discount. This field is not valid with order-based discounts. <br><br>The… */
	numberOfDiscountedItems?: number;
};

/** A type that defines the ad rate details for a general strategy ad campaign. */
export type EbayMarketingDynamicAdRatePreferenceInput = {
	/** The percentage above or below (-) the eBay suggested ad rate that a seller is willing to pay.<br /><br />This specifies the maximum and minimum values to which an ad rate can be dynamically adjusted. */
	adRateAdjustmentPercent?: string;
	/** The maximum value (specified as a percentage) to which the eBay suggested ad rate can be adjusted. The adjusted ad rate will never exceed this percentage. */
	adRateCapPercent?: string;
};

/** This type defines how the Promoted Listings fee is calculated for a Promoted Listings ad campaign. */
export type EbayMarketingFundingStrategyInput = {
	/** This field is used to set the ad rate strategy for a Cost Per Sale (CPS) campaign.<br><br>The default value for this field is <code>FIXED</code>. If this field is omitted, the default value will be used.<br><br><span class="tablenote"><b>Note:</b> This field is not applicable for Cost Per Click… */
	adRateStrategy?: string;
	/** Indicates the bidding strategy for an onsite Cost Per Click (CPC) campaign that uses manual targeting.<br><br><span class="tablenote"><b>Note:</b> This field is not applicable for smart targeting campaigns.</span><br>Valid values are:<ul><li><code>FIXED</code><br><br>When using a fixed bidding… */
	biddingStrategy?: string;
	/** The user-defined <b>bid percentage</b> (also known as the <i>ad rate</i>) sets the level that eBay increases the visibility in search results for the associated listing. The higher the <b>bidPercentage</b> value, the more eBay promotes the listing. <br><br>The value specified here is also used… */
	bidPercentage?: string;
	/** This container indicates the bidding preferences of the campaign, such as the maximum CPC amount.<br><br><span class="tablenote"><b>Note:</b> This container is only applicable for smart targeting campaigns.</span><br>This container is required if the user wants to create a Smart Targeting campaign. */
	bidPreferences?: Array<EbayMarketingBidPreferenceInput>;
	/** A field that indicates whether a single, user-defined bid percentage (also known as the <i>ad rate</i>) should be used, or whether eBay should automatically adjust listings to maintain the daily suggested bid percentage.<br /><br /><span class="tablenote"><span… */
	dynamicAdRatePreferences?: Array<EbayMarketingDynamicAdRatePreferenceInput>;
	/** Indicates the model that eBay uses to calculate the Promoted Listings fee. <p>For a description of the funding model types, refer to <b>FundingModelTypeEnum</b>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:FundingModelEnum'>eBay API… */
	fundingModel?: string;
};

/** This type defines either the selections rules or the list of listing IDs for the discount. The "listing IDs" are are either the seller's item IDs or the eBay listing IDs. */
export type EbayMarketingInventoryCriterionInput = {
	/** Indicates how the items to be discounted are selected. You can include inventory by ID, using rules, or globally include all your inventory. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:InventoryCriterionEnum'>eBay API documentation</a> */
	inventoryCriterionType?: string;
	/** An array of containers for the seller's inventory reference IDs (also known as an "SKU" or "custom label") to be added to the discount.<br><p class="tablenote"><b>Note:</b> The request can have either <b>inventoryItems</b> or <b>listingIds</b>, but not both.</p><br><b>Maximum:</b> 2000 parent… */
	inventoryItems?: Array<EbayMarketingInventoryItemInput>;
	/** An array of eBay listing IDs to be discounted. <br><p class="tablenote"><b>Note:</b> The request can have either <b>inventoryItems</b> or <b>listingIds</b>, but not both.</p> <br><b>Required:</b> All listings being discounted must offer an electronic payment method.<br><br><b>Maximum:</b> 2000… */
	listingIds?: Array<string>;
	/** This container defines a set of inventory selection rules for a discount. <br><br>When defining rule criteria, you must limit item exclusions to 100 IDs when you choose from live inventory. <br><br>Required if <b>InventoryCriterionEnum</b> is set to <code>INVENTORY_BY_RULE</code> or… */
	ruleCriteria?: EbayMarketingRuleCriteriaInput;
};

/** This type defines the fields for the seller inventory reference IDs (also known as an "SKU" or "custom label"). */
export type EbayMarketingInventoryItemInput = {
	/** The unique identifier of a single-item listing or a multi-variation listing.<br><br>To create an ad for a single-item listing, set the <b>inventoryReferenceType</b> value to <code>INVENTORY_ITEM</code> and specify and item ID or a SKU (if the SKU is defined in the listing)<br><br>To create an ad… */
	inventoryReferenceId?: string;
};

/** This complex type is used to identify an item that is managed by the Inventory API. The type defines the fields contained in an inventory reference ID. */
export type EbayMarketingInventoryReferenceInput = {
	/** The unique identifier of a single-item listing or a multi-variation listing.<br><br>To create an ad for a single-item listing, set the <b>inventoryReferenceType</b> value to <code>INVENTORY_ITEM</code> and specify an item ID or a SKU (if the SKU is defined in the listing).<br><br>To create an ad… */
	inventoryReferenceId?: string;
	/** Indicates the type of item indicated by the <b>inventoryReferenceId</b>.<br><br>This value can be set to either <code>INVENTORY_ITEM</code> or <code>INVENTORY_ITEM_GROUP</code>.<br><br><i>Required if </i> if you supply an <b>inventoryReferenceId</b>. For implementation help, refer to <a… */
	inventoryReferenceType?: string;
};

/** A type that defines the fields used by the <b>Keyword</b> method. */
export type EbayMarketingKeywordRequestInput = {
	/** The text of the keyword. Keywords are not case sensitive and compound words can be used without additional encoding (for example, tennis ball).<br><br>You can use the <a href="/api-docs/sell/marketing/resources/keyword/methods/getKeywords">getKeywords</a> method to retrieve keyword values… */
	keywordText?: string;
	/** A field that defines the match type for the keyword.<br /><br /><b>Valid Values:</b><ul><li><code>BROAD</code></li><li><code>EXACT</code></li><li><code>PHRASE</code></li></ul> For implementation help, refer to <a… */
	matchType?: string;
};

export type EbayMarketingMaxCpcInput = {
	/** The allocated maximum CPC amount for a smart targeting campaign.<br><br>Both the <b>currency</b> and <b>amount</b> must be specified when allocating the Max CPC. */
	amount?: EbayMarketingAmountInput;
};

/** The price range. */
export type EbayMarketingPriceRangeInput = {
	/** Specifies the currency of the listings in an email campaign using one of the three-digit codes of the <a href="/api-docs/sell/marketing/types/ba:CurrencyCodeEnum" target="_blank">CurrencyCodeEnum</a> type. */
	currency?: string;
	/** The listings selected will be greater than or equal to this value. The value entered must be given in number format, such as 20.00.<br><br>Either <code>gte</code>, <code>lte</code>, or both must contain a value if the seller wishes to use a price range. */
	gte?: number;
	/** The listings selected will be less than or equal to this value. The value entered must be given in number format, such as 100.00.<br><br>Either <code>gte</code>, <code>lte</code>, or both must contain a value if the seller wishes to use a price range. */
	lte?: number;
};

/** This type defines the fields for a set of inventory selection rules. <br><br><b>Required:</b> When <b>inventoryCriterionType</b> is set to <code>INVENTORY_BY_RULE</code> or <code>INVENTORY_ANY</code>. */
export type EbayMarketingRuleCriteriaInput = {
	/** A list of seller inventory reference IDs to exclude from the discount.<br><p class="tablenote"><b>Note:</b> The request can have either <b>excludeInventoryItems</b> or <b>excludeListingIds</b> but not both.</p> <b>Maximum:</b> 100 parent items<br><br><b>Maximum SKU or custom label length:</b> 50… */
	excludeInventoryItems?: Array<EbayMarketingInventoryItemInput>;
	/** A list of eBay listing IDs to exclude from the discount. <br><br><p class="tablenote"><b>Note:</b> The request can have either <b>excludeInventoryItems</b> or <b>excludeListingIds</b> but not both.</p> <b>Maximum:</b> 100 parent items <br><b>Maximum SKU or custom label length:</b> 50 characters */
	excludeListingIds?: Array<string>;
	/** A list of SKUs to remove from a markdown discount. The listed SKUs are 'marked up' to their standard price after being part of the markdown discount. */
	markupInventoryItems?: Array<EbayMarketingInventoryItemInput>;
	/** A list of listing IDs to remove from a markdown discount. The listed items are 'marked up' to their standard price after being part of the markdown discount. */
	markupListingIds?: Array<string>;
	/** The container for the rules that select the items to be discounted. <br><br><i>Required if </i> <b>inventoryCriterionType</b> is set to <code>INVENTORY_BY_RULE</code>. <br><br>For information on using the contained fields, see <a href=… */
	selectionRules?: Array<EbayMarketingSelectionRuleInput>;
};

/** This type defines the fields that describe the discounts applied to a set of inventory items and the order in which the selection rules are applied. */
export type EbayMarketingSelectedInventoryDiscountInput = {
	/** This container defines the discount as either a monetary amount or a percentage applied to the sales price. */
	discountBenefit?: EbayMarketingDiscountBenefitInput;
	/** A unique, eBay-generated ID that you can use to identify the discount. This field is ignored in POST and PUT operations. */
	discountId?: string;
	/** A container that defines either the listing IDs or the selection rules that specify the items to include in the discount. Listing IDs can be either eBay listing IDs or a list of the seller's inventory reference IDs (know as SKUs or custom labels). See the <b>selectionRules</b> container for the… */
	inventoryCriterion?: EbayMarketingInventoryCriterionInput;
	/** For markdown discounts, this field is reserved for future use. <!--This field specifies the precedence of this set of inventory criteria, which is taken into account if an item is selected for multiple discounts by different sets of criteria. The criteria with the highest priority (lowest… */
	ruleOrder?: number;
};

/** This type defines all rules/inclusion filters used to add listings to campaigns or discounts. Use of the specific fields is different for campaigns or discounts. See <a href= "/api-docs/sell/static/marketing/using-the-selectionrules-container.html ">Using the selectionRules container</a>. */
export type EbayMarketingSelectionRuleInput = {
	/** An array of product brands. For more details, see <a href="/api-docs/sell/static/marketing/using-the-selectionrules-container.html ">Using the selectionRules container</a>. */
	brands?: Array<string>;
	/** This field contains an array of the associated category ID(s).<br><br>For <a href= "/api-docs/sell/static/marketing/using-the-selectionrules-container.html#Promotio ">Item discounts</a>, a single-item array containing the category ID associated with the discounts. Required when used in an Item… */
	categoryIds?: Array<string>;
	/** This enumerated value indicates if the category ID for the item is an identifier for eBay categories or for a seller's eBay store categories. <br><br>For <a href= "/api-docs/sell/static/marketing/using-the-selectionrules-container.html#Campaign ">Promoted Listing campaigns</a>, this field… */
	categoryScope?: string;
	/** A comma-separated list of unique identifiers for the conditions of listings to be included<br><br>For <a href= "/api-docs/sell/static/marketing/using-the-selectionrules-container.html#Campaign ">Promoted Listing campaigns</a>, refer to <a href=… */
	listingConditionIds?: Array<string>;
	/** This container sets the maximum price threshold. For more details, see <a href= "/api-docs/sell/marketing/resources/using-the-selectionrules-container.html ">Using the selectionRules container</a>. */
	maxPrice?: EbayMarketingAmountInput;
	/** This container sets the minimum price threshold. For more details, see <a href= "/api-docs/sell/marketing/resources/using-the-selectionrules-container.html ">Using the selectionRules container</a>. */
	minPrice?: EbayMarketingAmountInput;
};

/** A type that contains the fields for the <b>UpdateAdStatusByListingId</b> request. */
export type EbayMarketingUpdateAdStatusByListingIdRequestInput = {
	/** A unique eBay-assigned ID for an ad group in a campaign that uses the Cost Per Click (CPC) funding model.<br /><br />Use the <a href="/api-docs/sell/marketing/resources/adgroup/methods/getAdGroups">getAdGroups</a> method to retrieve the ad group IDs for a seller. */
	adGroupId?: string;
	/** An enumeration value representing the current status of the ad.<br /><br /><b>Valid Values:</b><ul><li><code>ACTIVE</code></li><li><code>PAUSED</code></li><li><code>ARCHIVED</code></li></ul> For implementation help, refer to <a… */
	adStatus?: string;
	/** A unique eBay-assigned identifier for a listing that is generated when the listing is created.<br /><br /><span class="tablenote"><b>Note:</b> This field accepts both listing IDs (as generated by the Inventory API), and item IDs (as used in the eBay Traditional API set, such as the Trading and… */
	listingId?: string;
};

/** A type that contains the fields for the <b>UpdateAdStatus</b> request. */
export type EbayMarketingUpdateAdStatusRequestInput = {
	/** A unique eBay-assigned identifier for an ad that belongs to the specified campaign.<br><br> Use the <a href="/api-docs/sell/marketing/resources/ad/methods/getAds">getAds</a> method to retrieve ad IDs. */
	adId?: string;
	/** An enumeration value representing the status you wish to update the specified ad to.<br /><br /><b>Valid Values:</b><ul><li><code>ACTIVE</code></li><li><code>PAUSED</code></li><li><code>ARCHIVED</code></li></ul> For implementation help, refer to <a… */
	adStatus?: string;
};

/** A type that contains the fields for the <b>UpdateKeywordByKeywordId</b> request. */
export type EbayMarketingUpdateKeywordByKeywordIdRequestInput = {
	/** This container is used to set or change the bid percentage for the keyword. Each time a listing is retrieved in search results using this keyword and clicked on, the seller will be charged this amount. Each click goes toward the daily budget set up for the Cost Per Click (CPC) campaign. */
	bid?: EbayMarketingAmountInput;
	/** This field is used to identify the keyword to be updated. The <a href="/api-docs/sell/marketing/resources/keyword/methods/getKeyword">getKeyword</a> method can be used to retrieve keywordId values. */
	keywordId?: string;
	/** Include this field if you wish to change the status of the keyword. The status value specified here must be different than the keyword's current status. To confirm the current status of a keyword, you can use the <a… */
	keywordStatus?: string;
};

/** A type that defines the fields used to update a negative keyword. */
export type EbayMarketingUpdateNegativeKeywordIdRequestInput = {
	/** A unique eBay-assigned ID for a negative keyword. This keyword ID will be generated for each successfully created negative keyword.<br><br>Use the <a href="/api-docs/sell/marketing/resources/negative_keyword/methods/getNegativeKeywords" target="_blank">getNegativeKeywords</a> method to retrieve… */
	negativeKeywordId?: string;
	/** A field that defines the status of the negative keyword.<br><br>See <a href="/api-docs/sell/marketing/types/pls:NegativeKeywordStatusEnum" target="_blank">NegativeKeywordStatusEnum</a> for supported values. For implementation help, refer to <a… */
	negativeKeywordStatus?: string;
};

/** This type defines the booleans used to determine if a product is excluded from eBay selling and/or review. */
export type EbayMetadataDisabledProductFilterInput = {
	/** Specifies whether to filter out products excluded for eBay reviews.<br><br>If set to <code>true</code>, items excluded from eBay reviews are not returned. */
	excludeForEbayReviews?: boolean;
	/** Specifies whether to filter out products excluded for eBay selling.<br><br>If set to <code>true</code>, items excluded from eBay selling are not returned. */
	excludeForEbaySelling?: boolean;
};

/** This type defines the fields used to control the pagination of the result set. */
export type EbayMetadataPaginationInputInput = {
	/** The max number of items, from the current result set, returned on a single page.<br><br><span class="tablenote"><b>Note:</b> For <b>getProductCompatibilities</b>, the max value is 100. If no <b>limit</b> is specified, this field defaults to the max value.</span> */
	limit?: number;
	/** The number of items that will be skipped in the result set before returning the first item in the paginated response.<br><br>Combine <b>offset</b> with <b>limit</b> to control the items returned in the response. For example, if you supply an offset of 10 and a limit of 20, the first page of the… */
	offset?: number;
};

/** This type defines the supported product identifiers. */
export type EbayMetadataProductIdentifierInput = {
	/** The EAN of the item, if applicable. EAN is the European Article Number, a barcode standard for retail product labeling primarily used outside of North America. */
	ean?: string;
	/** The ePID (eBay Product Identifier) of the item, if applicable. ePID is a unique identifier used by eBay to track products in its catalog.<br><br>Use the <a href="/api-docs/commerce/catalog/resources/product/methods/getProduct" target="_blank ">getProduct</a> method of the Catalog API to retrieve… */
	epid?: string;
	/** The ISBN of the item, if applicable. ISBN is the International Standard Book Number, a unique identifier for books. */
	isbn?: string;
	/** The product ID of the item, if applicable. The product ID is a general term for a unique identifier assigned to a product. */
	productId?: string;
	/** The UPC of the item, if applicable. UPC stands for Universal Product Code, a unique identifier for products, primarily in North America. */
	upc?: string;
};

/** This type is used to define the available compatibility property filters. */
export type EbayMetadataPropertyFilterInnerInput = {
	/** The name of the property being described.<br><br>For example, typical vehicle property names are 'Make', 'Model', 'Year', 'Engine', and 'Trim', but will vary based on the eBay marketplace and the eBay category. Use the <a… */
	propertyName?: string;
	/** The value for the property specified in the <b>properyName</b> field.<br><br>For example, if the <b>propertyName</b> is <code>Make</code>, then the <b>propertyValue</b> will be the specific make of the vehicle, such as <code>Toyota</code>. Use the <a… */
	propertyValue?: string;
	/** The unit of measurement of the property being described, if applicable. */
	unitOfMeasurement?: string;
	/** The URL associated with the property being described, if applicable. */
	url?: string;
};

/** This type is used to provide the sort order of compatibility properties returned in the response. */
export type EbayMetadataSortOrderInnerInput = {
	/** This container is used to define the property to be used in the sorting. */
	sortOrder?: EbayMetadataSortOrderPropertiesInput;
	/** The priority of the specified sort order provided.<br><br>For example, when a property is assigned <code>Sort1</code>, its values are sorted first. Values for the property assigned <code>Sort2</code> are sorted second, and so on.<br><br><b>Valid… */
	sortPriority?: string;
};

/** This type is used to define the property to be used in sorting. */
export type EbayMetadataSortOrderPropertiesInput = {
	/** Defines the order of the sort.<br><br><b>Valid values</b>:<ul><li><code>Ascending</code></li><li><code>Descending</code></li></ul> */
	order?: string;
	/** The name of the searchable property to be used for sorting.<br><br>For example, typical vehicle property names are 'Make', 'Model', 'Year', 'Engine', and 'Trim', but will vary based on the eBay marketplace and the eBay category. */
	propertyName?: string;
};

/** A type that contains information about the delivery configuration. */
export type EbayNotificationDeliveryConfigInput = {
	/** The endpoint for this destination.<br><br><span class="tablenote"><b>Note:</b> The provided endpoint URL should use the HTTPS protocol, and it should not contain an internal IP address or <code>localhost</code> in its path.</span> */
	endpoint?: string;
	/** The verification token associated with this endpoint.<br><br><span class="tablenote"><b>Note:</b> The provided verification token must be between 32 and 80 characters. Allowed characters include alphanumeric characters, underscores (<code>_</code>), and hyphens (<code>-</code>); no other… */
	verificationToken?: string;
};

/** A type that describes the details of the subscription payload. */
export type EbayNotificationSubscriptionPayloadDetailInput = {
	/** The supported delivery protocol of the notification topic.<br><br><span class="tablenote"><b>Note:</b> <code>HTTPS</code> is currently the only supported delivery protocol of all notification topics. </span> For implementation help, refer to <a… */
	deliveryProtocol?: string;
	/** The supported data format of the payload.<br><br><span class="tablenote"><b>Note:</b> JSON is currently the only supported format for all notification topics.</span> For implementation help, refer to <a… */
	format?: string;
	/** The supported schema version for the notification topic. See the <b>supportedPayloads.schemaVersion</b> field for the topic in <b>getTopics</b> or <b>getTopic</b> response. */
	schemaVersion?: string;
};

/** A complex type that describes the value of a monetary amount as represented by a global currency. When passing in an amount in a request payload, both <b>currency</b> and <b>value</b> fields are required, and both fields are also always returned for an amount in a response field. */
export type EbayAccountAmount = {
	/** The base currency applied to the <b>value</b> field to establish a monetary amount. <br><br>The currency is represented as a 3-letter <a href="https://www.iso.org/iso-4217-currency-codes.html " title="https://www.iso.org " target="_blank">ISO 4217</a> currency code. For example, the code for the… */
	currency?: string | null;
	/** The monetary amount in the specified <b>currency</b>. */
	value?: string | null;
};

/** The category type discerns whether the policy applies to motor vehicle listings, or to any other items except motor vehicle listings. <br><br>Each business policy can be associated with either or both categories ('MOTORS_VEHICLES' and 'ALL_EXCLUDING_MOTORS_VEHICLES'); however, return business… */
export type EbayAccountCategoryType = {
	/** <span class="tablenote"><strong>Note:</strong> This field has been deprecated and is no longer used.<ul><li>Do not include this field in any <b>create</b> or <b>update</b> method.</li><li>This field may be returned within the payload of a <b>get</b> method, but it can be ignored.</li></ul></span> */
	default?: boolean | null;
	/** The category type to which the policy applies (motor vehicles or non-motor vehicles). <br><br><span class="tablenote"><strong>Note:</strong> The <code>MOTORS_VEHICLES</code> category type is not valid for return policies. eBay flows do not support the return of motor vehicles.</span> For… */
	name?: string | null;
};

/** The response payload for requests that return a list of custom policies. */
export type EbayAccountCompactCustomPolicyResponse = {
	/** The unique custom policy identifier for the policy being returned.<br><br><span class="tablenote"><strong>Note:</strong> This value is automatically assigned by the system when the policy is created.</span> */
	customPolicyId?: string | null;
	/** Customer-facing label shown on View Item pages for items to which the policy applies. This seller-defined string is displayed as a system-generated hyperlink pointing to the seller's policy information.<br><br><b>Max length:</b> 65 */
	label?: string | null;
	/** The seller-defined name for the custom policy. Names must be unique for policies assigned to the same seller and policy type.<br><br><span class="tablenote"><strong>Note:</strong> This field is visible only to the seller. </span><br><b>Max length:</b> 65 */
	name?: string | null;
	/** Specifies the type of Custom Policy being returned. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/api:CustomPolicyTypeEnum'>eBay API documentation</a> */
	policyType?: string | null;
};

/** This container defines a seller's custom policy identified by policy ID for the selected eBay marketplace. A successful call returns the requested policy information. */
export type EbayAccountCustomPolicy = {
	/** The unique custom policy identifier for a policy. */
	customPolicyId?: string | null;
	/** Contains the seller's policy and policy terms. Buyers access this information from the View Item page for items to which the policy has been applied.<br><br><b>Max length:</b> 15,000 */
	description?: string | null;
	/** Customer-facing label shown on View Item pages for items to which the policy applies. This seller-defined string is displayed as a system-generated hyperlink pointing to the seller's policy information.<br><br><b>Max length:</b> 65 */
	label?: string | null;
	/** The seller-defined name for the custom policy. Names must be unique for policies assigned to the same seller and policy type.<br><br><span class="tablenote"><strong>Note:</strong> This field is visible only to the seller. </span><br><b>Max length:</b> 65 */
	name?: string | null;
	/** Specifies the type of Custom Policy being returned. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/api:CustomPolicyTypeEnum'>eBay API documentation</a> */
	policyType?: string | null;
};

export type EbayAccountCustomPolicyResponse = {
	/** This array contains the custom policies that match the input criteria. */
	customPolicies?: Array<EbayAccountCompactCustomPolicyResponse> | null;
	/** <i>This field is for future use.</i> */
	href?: string | null;
	/** <i>This field is for future use.</i> */
	limit?: number | null;
	/** <i>This field is for future use.</i> */
	next?: string | null;
	/** <i>This field is for future use.</i> */
	offset?: number | null;
	/** <i>This field is for future use.</i> */
	prev?: string | null;
	/** <i>This field is for future use.</i> */
	total?: number | null;
};

/** This type is used to specify/indicate that an initial deposit is required for a motor vehicle listing. */
export type EbayAccountDeposit = {
	/** This value indicates the initial deposit amount required from the buyer in order to purchase a motor vehicle. This value can be as high as $2,000.00 if immediate payment is not required, and up to $500.00 if immediate payment is required.<br><br><b>Max</b>: <code>2000.0</code> */
	amount?: EbayAccountAmount | null;
	/** This value indicates the number of hours that the buyer has (after they commit to buy) to pay the initial deposit on a motor vehicle. Valid <b>dueIn</b> times are 24, 48, and 72 hours. <code>HOUR</code> is set as the <b>unit</b> value, and <code>24</code>, <code>48</code> or <code>72</code> are… */
	dueIn?: EbayAccountTimeDuration | null;
	/** This array is no longer applicable and should not be used since eBay now manages the electronic payment options available to buyers to pay the deposit. */
	paymentMethods?: Array<EbayAccountPaymentMethod> | null;
};

/** A container that defines the elements of error and warning messages. */
export type EbayAccountError = {
	/** The category type for this error or warning. It is a string that can have one of three values:<ul><li><code>Application</code>: Indicates an exception or error occurred in the application code or at runtime. Examples include catching an exception in a service's business logic, system failures,… */
	category?: string | null;
	/** Name of the domain ,or primary system, of the service or application where the error occurred. */
	domain?: string | null;
	/** A positive integer that uniquely identifies the specific error condition that occurred. Your application can use error codes as identifiers in your customized error-handling algorithms. */
	errorId?: number | null;
	/** Identifies specific request elements associated with the error, if any. inputRefId's response is format specific. For JSON, use <i>JSONPath</i> notation. */
	inputRefIds?: Array<string> | null;
	/** A more detailed explanation of the error than given in the <code>message</code> error field. */
	longMessage?: string | null;
	/** Information on how to correct the problem, in the end user's terms and language where applicable. Its value is at most 50 characters long. If applicable, the value is localized in the end user's requested locale. */
	message?: string | null;
	/** Identifies specific response elements associated with the error, if any. Path format is the same as <code>inputRefId</code>. */
	outputRefIds?: Array<string> | null;
	/** This optional list of name/value pairs that contain context-specific <code>ErrorParameter</code> objects, with each item in the list being a parameter (or input field name) that caused an error condition. Each <code>ErrorParameter</code> object consists of two fields, a <code>name</code> and a… */
	parameters?: Array<EbayAccountErrorParameter> | null;
	/** If present, indicates the subsystem in which the error occurred. */
	subdomain?: string | null;
};

/** A complex type that indicates a parameter that caused an error and the value of the parameter which caused the error. */
export type EbayAccountErrorParameter = {
	/** Name of the parameter that caused the error. */
	name?: string | null;
	/** The value of the parameter that caused the error. */
	value?: string | null;
};

/** This type is used by the <b>fulfillmentPolicy</b> response container, a container which defines a seller's fulfillment policy for a specific marketplace. */
export type EbayAccountFulfillmentPolicy = {
	/** This container indicates whether the fulfillment policy applies to motor vehicle listings, or if it applies to non-motor vehicle listings. */
	categoryTypes?: Array<EbayAccountCategoryType> | null;
	/** A seller-defined description of the fulfillment policy. This description is only for the seller's use, and is not exposed on any eBay pages. This field is returned if set for the policy. <br><br><b>Max length</b>: 250 */
	description?: string | null;
	/** If returned as <code>true</code>, the seller offers freight shipping. Freight shipping can be used for large items over 150 lbs. */
	freightShipping?: boolean | null;
	/** A unique eBay-assigned ID for the fulfillment policy. This ID is generated when the policy is created. */
	fulfillmentPolicyId?: string | null;
	/** <span class="tablenote"><b>Note</b>: This field is only applicable for the eBay United Kingdom marketplace (<code>EBAY_GB</code>).</span><br>If returned as <code>true</code>, eBay's Global Shipping Program will be used by the seller to ship items to international locations.<br><br>eBay… */
	globalShipping?: boolean | null;
	/** Specifies the maximum number of business days the seller commits to for preparing and shipping an order after receiving a cleared payment for the order. This time does not include the transit time it takes the shipping carrier to deliver the order. <p>If only local pickup or freight shipping is… */
	handlingTime?: EbayAccountTimeDuration | null;
	/** If returned as <code>true</code>, local pickup is available for this policy. */
	localPickup?: boolean | null;
	/** The ID of the eBay marketplace to which this fulfillment policy applies. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/ba:MarketplaceIdEnum'>eBay API documentation</a> */
	marketplaceId?: string | null;
	/** A seller-defined name for this fulfillment policy. Names must be unique for policies assigned to the same marketplace. <br><br><b>Max length</b>: 64 */
	name?: string | null;
	/** If returned as <code>true</code>, the seller offers the "Click and Collect" option. <br><br>Currently, "Click and Collect" is available only to large retail merchants the eBay AU, UK, DE, FR, and IT marketplaces. */
	pickupDropOff?: boolean | null;
	/** This array is used to provide detailed information on the domestic and international shipping options available for the policy. A separate <b>ShippingOption</b> object covers domestic shipping service options and international shipping service options (if the seller ships to international… */
	shippingOptions?: Array<EbayAccountShippingOption> | null;
	/** This container consists of the <b>regionIncluded</b> and <b>regionExcluded</b> containers, which define the geographical regions/countries/states or provinces/domestic regions where the seller does and doesn't ship to with this fulfillment policy. */
	shipToLocations?: EbayAccountRegionSet | null;
};

/** The response payload for the <b>getFulfillmentPolicies</b> method.<br><br><span class="tablenote"><b>Note</b>: Pagination has not yet been enabled for <b>getFulfillmentPolicies</b>, so all of the pagination-related fields are for future use.</span> */
export type EbayAccountFulfillmentPolicyResponse = {
	/** A list of all of the seller's fulfillment policies defined for the specified marketplace. This array will be returned as empty if no fulfillment policies are defined for the specified marketplace. */
	fulfillmentPolicies?: Array<EbayAccountFulfillmentPolicy> | null;
	/** This field is for future use. */
	href?: string | null;
	/** This field is for future use. */
	limit?: number | null;
	/** This field is for future use. */
	next?: string | null;
	/** This field is for future use. */
	offset?: number | null;
	/** This field is for future use. */
	prev?: string | null;
	/** The total number of fulfillment policies retrieved in the result set. <br><br>If no fulfillment policies are defined for the specified marketplace, this field is returned with a value of <code>0</code>. */
	total?: number | null;
};

/** This type defines the fields for a seller's international return policy. Sellers have the ability to set separate domestic and international return policies, but if an international return policy is not set, the same return policy settings specified for the domestic return policy are also used… */
export type EbayAccountInternationalReturnOverrideType = {
	/** This field sets/indicates if the seller offers replacement items to the buyer in the case of an international return. The buyer must be willing to accept a replacement item; otherwise, the seller will need to issue a refund for a return. For implementation help, refer to <a… */
	returnMethod?: string | null;
	/** This container indicates the number of calendar days that the buyer has to return an item. The return period begins when the item is marked "delivered" at the buyer's specified ship-to location. <br><br>You must set the value to one that's accepted by the marketplace and category where the item… */
	returnPeriod?: EbayAccountTimeDuration | null;
	/** If set to <code>true</code>, the seller accepts international returns. If set to <code>false</code>, the seller does not accept international returns. <br><br>This field is conditionally required if the seller chooses to have a separate international return policy. */
	returnsAccepted?: boolean | null;
	/** This field indicates who is responsible for paying for the shipping charges for returned items. The field can be set to either <code>BUYER</code> or <code>SELLER</code>. <br><br>Depending on the return policy and specifics of the return, either the buyer or the seller can be responsible for the… */
	returnShippingCostPayer?: string | null;
};

/** This type is used to provide details about any KYC check that is applicable to the managed payments seller. */
export type EbayAccountKycCheck = {
	/** The enumeration value returned in this field categorizes the type of details needed for the KYC check. More information about the check is shown in the <b>detailMessage</b> and other applicable, corresponding fields. For implementation help, refer to <a… */
	dataRequired?: string | null;
	/** The timestamp in this field indicates the date by which the seller should resolve the KYC requirement.<br><br>The timestamp in this field uses the UTC date and time format described in the <a href="https://www.iso.org/iso-8601-date-and-time-format.html" target="_blank">ISO 8601 Standard</a>. See… */
	dueDate?: string | null;
	/** If applicable and available, a URL will be returned in this field, and the link will take the seller to an eBay page where they can provide the requested information. */
	remedyUrl?: string | null;
	/** This field gives a short summary of what is required from the seller. An example might be, '<code>Upload bank document now.</code>'. The <b>detailMessage</b> field will often provide more details on what is required of the seller. */
	alert?: string | null;
	/** This field gives a detailed message about what is required from the seller. An example might be, '<code>Please upload a bank document by 2020-08-01 to get your account back in good standing.</code>'. */
	detailMessage?: string | null;
};

/** This is the base response type of the <b>getKYC</b> method. */
export type EbayAccountKycResponse = {
	/** This array contains one or more KYC checks required from a managed payments seller. The seller may need to provide more documentation and/or information about themselves, their company, or the bank account they are using for seller payouts.<br/><br/>If no KYC checks are currently required from… */
	kycChecks?: Array<EbayAccountKycCheck> | null;
};

/** This type is used by the <b>paymentMethods</b> container, which is used by the seller to specify one or more offline payment methods. <br><br> <span class="tablenote"><b>Note</b>: eBay now controls all electronic payment methods available for a marketplace, so a seller will no longer use this… */
export type EbayAccountPaymentMethod = {
	/** <span class="tablenote"><b>Note</b>: This array is no longer applicable and should not be used. eBay now controls all electronic payment methods available for a marketplace, and a seller never has to specify any electronic payment methods, including any credit card brands accepted. </span> */
	brands?: Array<string> | null;
	/** This array is only applicable for listings supporting offline payment methods. See the <b>PaymentMethodTypeEnum</b> type for supported offline payment method enum values. If offline payments are enabled for the policy, provide at least one offline payment method.</p> For implementation help,… */
	paymentMethodType?: string | null;
	/** <span class="tablenote"><b>Note</b>: This container is no longer applicable and should not be used. eBay now controls all electronic payment methods available for a marketplace, and a seller never has to specify any electronic payment methods, including PayPal. </span> */
	recipientAccountReference?: EbayAccountRecipientAccountReference | null;
};

/** This type is used by the <b>paymentPolicy</b> response container, a container which defines a seller's payment business policy for a specific marketplace. */
export type EbayAccountPaymentPolicy = {
	/** This container indicates whether the payment policy applies to motor vehicle listings, or if it applies to non-motor vehicle listings. */
	categoryTypes?: Array<EbayAccountCategoryType> | null;
	/** This container is applicable only if the <b>categoryTypes.name</b> field is set to <code>MOTORS_VEHICLES</code>, and is only returned if the seller requires an initial deposit on motor vehicles.<br><br>The container shows the amount due for the deposit and when it is due (within 1-3 days after… */
	deposit?: EbayAccountDeposit | null;
	/** A seller-defined description of the payment policy. This description is only for the seller's use, and is not exposed on any eBay pages. <br><br><b>Max length</b>: 250 */
	description?: string | null;
	/** This container applies to motor vehicles listings only and indicates when a final payment for the vehicle is due. This value is always returned if <b>categoryTypes</b> is set to <code>MOTORS_VEHICLES</code>. <br><br>This container indicates the number of days that a buyer has to make their full… */
	fullPaymentDueIn?: EbayAccountTimeDuration | null;
	/** If this field is returned as <code>true</code>, immediate payment is required from the buyer for: <ul><li>A fixed-price item</li><li>An auction item where the buyer uses the 'Buy it Now' option</li><li>A deposit for a motor vehicle listing</li></ul><br>It is possible for the seller to set this… */
	immediatePay?: boolean | null;
	/** The ID of the eBay marketplace to which the payment business policy applies. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/ba:MarketplaceIdEnum'>eBay API documentation</a> */
	marketplaceId?: string | null;
	/** A seller-defined name for this payment policy. Names must be unique for policies assigned to the same marketplace. <br><br><b>Max length</b>: 64 */
	name?: string | null;
	/** Although this field may be returned for some older payment business policies, payment instructions are no longer supported by payment business policies. If this field is returned, it can be ignored and these payment instructions will not appear in any listings that use the corresponding business… */
	paymentInstructions?: string | null;
	/** This container is returned to show the payment methods that are accepted for the payment business policy. <br><br>Sellers do not have to specify any electronic payment methods for listings, so this array will often be returned empty unless the payment business policy is intended for motor… */
	paymentMethods?: Array<EbayAccountPaymentMethod> | null;
	/** A unique eBay-assigned ID for a payment business policy. This ID is generated when the policy is created. */
	paymentPolicyId?: string | null;
};

/** The response payload for the <b>getPaymentPolicies</b> method. <br><br><span class="tablenote"><b>Note</b>: Pagination has not yet been enabled for <b>getPaymentPolicies</b>, so all of the pagination-related fields are for future use.</span> */
export type EbayAccountPaymentPolicyResponse = {
	/** This field is for future use. */
	href?: string | null;
	/** This field is for future use. */
	limit?: number | null;
	/** This field is for future use. */
	next?: string | null;
	/** This field is for future use. */
	offset?: number | null;
	/** A list of all of the seller's payment business policies defined for the specified marketplace. This array will be returned as empty if no payment business policies are defined for the specified marketplace. */
	paymentPolicies?: Array<EbayAccountPaymentPolicy> | null;
	/** This field is for future use. */
	prev?: string | null;
	/** The total number of payment business policies retrieved in the result set. <br><br>If no payment business policies are defined for the specified marketplace, this field is returned with a value of <code>0</code>. */
	total?: number | null;
};

/** Type used by the payments program onboarding response */
export type EbayAccountPaymentsProgramOnboardingResponse = {
	/** This enumeration value indicates the eligibility of payment onboarding for the registered site. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/api:PaymentsProgramOnboardingStatus'>eBay API documentation</a> */
	onboardingStatus?: string | null;
	/** An array of the active process steps for payment onboarding and the status of each step. This array includes the step <strong>name</strong>, step <strong>status</strong>, and a <strong>webUrl</strong> to the <code>IN_PROGRESS</code> step. The step names are returned in sequential order. */
	steps?: Array<EbayAccountPaymentsProgramOnboardingSteps> | null;
};

/** The payments program onboarding steps, status, and link. */
export type EbayAccountPaymentsProgramOnboardingSteps = {
	/** The name of the step in the steps array. Over time, these names are subject to change as processes change. The output sample contains example step names. Review an actual call response for updated step names. */
	name?: string | null;
	/** This enumeration value indicates the status of the associated step. <p> <span class="tablenote"><strong>Note:</strong> Only one step can be <code>IN_PROGRESS</code> at a time.</span></p> For implementation help, refer to <a… */
	status?: string | null;
	/** This URL provides access to the <code>IN_PROGRESS</code> step. */
	webUrl?: string | null;
};

/** The response object containing the sellers status with regards to the specified payment program. */
export type EbayAccountPaymentsProgramResponse = {
	/** The ID of the eBay marketplace to which the payment program applies. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/ba:MarketplaceIdEnum'>eBay API documentation</a> */
	marketplaceId?: string | null;
	/** This parameter specifies the payment program whose status is returned by the call. <br><br>Currently the only supported payments program is <code>EBAY_PAYMENTS</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/api:PaymentsProgramType'>eBay… */
	paymentsProgramType?: string | null;
	/** The enumeration value returned in this field indicates whether or not the seller's account is enabled for the payments program. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/api:PaymentsProgramStatus'>eBay API documentation</a> */
	status?: string | null;
	/** If returned as <code>true</code>, the seller was at one point opted-in to the associated payment program, but they later opted out of the program. A value of <code>false</code> indicates the seller never opted-in to the program or if they did opt-in to the program, they never opted-out of it.… */
	wasPreviouslyOptedIn?: boolean | null;
};

/** The seller program to opt in to when part of an <b>optInToProgram</b> request, or out of when part of an <b>optOutOfProgram</b> request. */
export type EbayAccountProgram = {
	/** The seller program to opt in to when part of an <b>optInToProgram</b> request, or out of when part of an <b>optOutOfProgram</b> request. When returned in an <b>getOptedInPrograms</b> response, a separate <b>programType</b> field is returned for each seller program that the seller is opted in to.… */
	programType?: string | null;
};

/** The base response type of the <b>getOptedInPrograms</b> method. */
export type EbayAccountPrograms = {
	/** An array of seller programs that the seller's account is opted in to. An empty array is returned if the seller is not opted in to any of the seller programs. */
	programs?: Array<EbayAccountProgram> | null;
};

/** This type is used to provide details about each shipping rate table that is returned in the <b>getRateTables</b> response. */
export type EbayAccountRateTable = {
	/** A two-letter <a href="https://www.iso.org/iso-3166-country-codes.html " title="https://www.iso.org " target="_blank">ISO 3166</a> country code representing the eBay marketplace where the shipping rate table is defined. For implementation help, refer to <a… */
	countryCode?: string | null;
	/** This enumeration value returned here indicates whether the shipping rate table is a domestic or international shipping rate table. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/api:ShippingOptionTypeEnum'>eBay API documentation</a> */
	locality?: string | null;
	/** The seller-defined name for the shipping rate table. */
	name?: string | null;
	/** A unique eBay-assigned ID for a seller's shipping rate table. These <b>rateTableId</b> values are used to associate shipping rate tables to fulfillment business policies or directly to listings through an add/revise/relist call in the Trading API. */
	rateTableId?: string | null;
};

/** This type is the base response of the <b>getRateTables</b> method. */
export type EbayAccountRateTableResponse = {
	/** An array of all shipping rate tables defined for a marketplace (or all marketplaces if no <b>country_code</b> query parameter is used). This array will be returned as empty if the seller has no defined shipping rate tables for the specified marketplace. */
	rateTables?: Array<EbayAccountRateTable> | null;
};

/** <span class="tablenote"><b>Note</b>: This type is no longer applicable. eBay now controls all electronic payment methods available for a marketplace, and a seller never has to specify any electronic payment methods.</span> */
export type EbayAccountRecipientAccountReference = {
	/** <span class="tablenote"><b>Note</b>: DO NOT USE THIS FIELD. eBay now controls all electronic payment methods available for a marketplace, and a seller never has to specify any electronic payment methods.</span> */
	referenceId?: string | null;
	/** <span class="tablenote"><b>Note</b>: DO NOT USE THIS FIELD. eBay now controls all electronic payment methods available for a marketplace, and a seller never has to specify any electronic payment methods.</span> For implementation help, refer to <a… */
	referenceType?: string | null;
};

/** This type is used to define specific shipping regions. There are four 'levels' of shipping regions, including large geographical regions (like 'Asia', 'Europe', or 'Middle East'), individual countries, US states or Canadian provinces, and special locations/domestic regions within a country (like… */
export type EbayAccountRegion = {
	/** A string that indicates the name of a region, as defined by eBay. A "region" can be either a 'world region' (e.g., the "Middle East" or "Southeast Asia"), a country (represented with a two-letter country code), a state or province (represented with a two-letter code), or a special domestic… */
	regionName?: string | null;
	/** Reserved for future use. <!--The region's type, which can be one of the following: 'COUNTRY', 'COUNTRY_REGION', 'STATE_OR_PROVINCE', 'WORLD_REGION', or 'WORLDWIDE'.--> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/ba:RegionTypeEnum'>eBay API… */
	regionType?: string | null;
};

/** This type consists of the <b>regionIncluded</b> and <b>regionExcluded</b> arrays, which indicate the areas to where the seller does and doesn't ship. */
export type EbayAccountRegionSet = {
	/** An array of one or more <b>regionName</b> values that specify the areas to where a seller does not ship. A <b>regionExcluded</b> list should only be set in the top-level <b>shipToLocations</b> container and not within the <b>shippingServices.shipToLocations</b> container used to specify which… */
	regionExcluded?: Array<EbayAccountRegion> | null;
	/** An array of one or more <b>regionName</b> fields that specify the areas to where a seller ships. <br>Each eBay marketplace supports its own set of allowable shipping locations.<br> <br><span class="tablenote"><b>Note: </b> The <b>regionIncluded</b> array is not applicable for motor vehicle… */
	regionIncluded?: Array<EbayAccountRegion> | null;
};

/** This type is used by the <b>returnPolicy</b> response container, a container which defines a seller's return business policy for a specific marketplace. */
export type EbayAccountReturnPolicy = {
	/** This container indicates which category group that the return policy applies to.<br><br><span class="tablenote"><b>Note</b>: Return business policies are not applicable to motor vehicle listings, so the <b>categoryTypes.name</b> value will always be <code>ALL_EXCLUDING_MOTORS_VEHICLES</code> for… */
	categoryTypes?: Array<EbayAccountCategoryType> | null;
	/** A seller-defined description of the return business policy. This description is only for the seller's use, and is not exposed on any eBay pages. <br><br><b>Max length</b>: 250 */
	description?: string | null;
	/** <p class="tablenote"><span style="color: #dd1e31;"><b>Important!</b></span> This field is deprecated, since eBay no longer supports extended holiday returns. Any value supplied in this field is neither read nor returned.</p> */
	extendedHolidayReturnsOffered?: boolean | null;
	/** This container shows the seller's international return policy settings. This container is only returned if the seller has set a separate international return policy for the business policy. International return policies are optional, even if the seller ships to international locations. If a… */
	internationalOverride?: EbayAccountInternationalReturnOverrideType | null;
	/** The ID of the eBay marketplace to which this return business policy applies. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/ba:MarketplaceIdEnum'>eBay API documentation</a> */
	marketplaceId?: string | null;
	/** A seller-defined name for this return business policy. Names must be unique for policies assigned to the same marketplace.<br><br><b>Max length:</b> 64 */
	name?: string | null;
	/** This field indicates the refund method offered by the seller. Its value will be <code>MONEY_BACK</code> unless the seller is enabled for <b>Buy online, Pickup in Store</b> or <b>Click and Collect</b>, and then it might be <code>MERCHANDISE_CREDIT</code>. Getting their money back for returned… */
	refundMethod?: string | null;
	/** <p class="tablenote"><span style="color: #dd1e31;"><b>Important!</b></span> This field is deprecated, since eBay no longer allows sellers to charge a restocking fee for buyer remorse returns. If this field is included, it is ignored and it is no longer returned.</p> */
	restockingFeePercentage?: string | null;
	/** This text-based field provides more details on seller-specified return instructions. This field is only returned if set for the return business policy.<br><p class="tablenote"><span style="color: #dd1e31;"><b>Important!</b></span> This field is no longer supported on many eBay marketplaces. To… */
	returnInstructions?: string | null;
	/** This field is only returned if the seller is willing to offer a replacement item as an alternative to 'Money Back'. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/api:ReturnMethodEnum'>eBay API documentation</a> */
	returnMethod?: string | null;
	/** This container indicates the number of calendar days that the buyer has to return an item. The return period begins when the item is marked "delivered" at the buyer's specified ship-to location. <br><br>Most categories support 30-day and 60-day return periods.<br><br><span… */
	returnPeriod?: EbayAccountTimeDuration | null;
	/** A unique eBay-assigned ID for a return business policy. This ID is generated when the policy is created. */
	returnPolicyId?: string | null;
	/** If this field is returned as <code>true</code>, the seller accepts returns. If set to <code>false</code>, the seller does not accept returns.<br><br><span class="tablenote"><strong>Note:</strong> Top-Rated sellers must accept item returns and the <b>handlingTime</b> should be set to zero days or… */
	returnsAccepted?: boolean | null;
	/** This field indicates who is responsible for paying for the shipping charges for returned items. The field can be set to either <code>BUYER</code> or <code>SELLER</code>. <br><br>Depending on the return policy and specifics of the return, either the buyer or the seller can be responsible for the… */
	returnShippingCostPayer?: string | null;
};

/** The response payload for the <b>getReturnPolicies</b> method. <br><br><span class="tablenote"><b>Note</b>: Pagination has not yet been enabled for <b>getReturnPolicies</b>, so all of the pagination-related fields are for future use.</span> */
export type EbayAccountReturnPolicyResponse = {
	/** This field is for future use. */
	href?: string | null;
	/** This field is for future use. */
	limit?: number | null;
	/** This field is for future use. */
	next?: string | null;
	/** This field is for future use. */
	offset?: number | null;
	/** This field is for future use. */
	prev?: string | null;
	/** A list of all of the seller's return business policies defined for the specified marketplace. This array will be returned as empty if no return business policies are defined for the specified marketplace. */
	returnPolicies?: Array<EbayAccountReturnPolicy> | null;
	/** The total number of return business policies retrieved in the result set. <br><br>If no return business policies are defined for the specified marketplace, this field is returned with a value of <code>0</code>. */
	total?: number | null;
};

/** This type is used to provide sales tax settings for a specific tax jurisdiction. */
export type EbayAccountSalesTax = {
	/** The country code enumeration value identifies the country to which this sales tax rate applies.<br><br><span class="tablenote"><b>Note:</b> Sales-tax tables are available only for the US and Canada marketplaces. Therefore, the only supported values… */
	countryCode?: string | null;
	/** A unique ID that identifies the sales tax jurisdiction to which the sales tax rate applies.<br><br><span class="tablenote"><b>Note:</b> When the returned <code>countryCode</code> is <code>US</code>, the only supported return values for <code>salesTaxJurisdictionId</code>… */
	salesTaxJurisdictionId?: string | null;
	/** The sales tax rate that will be applied to sales price. The <b>shippingAndHandlingTaxed</b> value will indicate whether or not sales tax is also applied to shipping and handling charges<br><br>Although it is a string, a percentage value is returned here, such as <code>7.75</code> */
	salesTaxPercentage?: string | null;
	/** If returned as <code>true</code>, sales tax is also applied to shipping and handling charges, and not just the total sales price of the order. */
	shippingAndHandlingTaxed?: boolean | null;
};

/** This type is used by the root response of the <b>getSalesTaxes</b> method. */
export type EbayAccountSalesTaxes = {
	/** An array of one or more sales-tax rate entries for a specified country.<br><br>If no sales-tax rate entries are set up, no response payload is returned, but an HTTP status code of <code>204 No Content</code> is returned. */
	salesTaxes?: Array<EbayAccountSalesTax> | null;
};

/** The base response of the <b>getAdvertisingEligibility</b> method that contains the seller eligibility information for one or more advertising programs. */
export type EbayAccountSellerEligibilityMultiProgramResponse = {
	/** An array of response fields that define the seller eligibility for eBay advertising programs. */
	advertisingEligibility?: Array<EbayAccountSellerEligibilityResponse> | null;
};

/** A type that is used to provide the seller's eligibility status for an eBay advertising program. */
export type EbayAccountSellerEligibilityResponse = {
	/** The eBay advertising program for which a seller may be eligible. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/plser:AdvertisingProgramEnum'>eBay API documentation</a> */
	programType?: string | null;
	/** The reason why a seller is ineligible for the specified eBay advertising program.<br /><br />This field is only returned if the seller is ineligible for the eBay advertising program. For implementation help, refer to <a… */
	reason?: string | null;
	/** The seller eligibility status for the specified eBay advertising program. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/cmlib:SellerEligibilityEnum'>eBay API documentation</a> */
	status?: string | null;
};

/** Type used by the <b>sellingLimit</b> container, a container that lists the monthly cap for the quantity of items sold and total sales amount allowed for the seller's account. */
export type EbayAccountSellingLimit = {
	/** This container shows the monthly cap for total sales amount allowed for the seller's account. This container may not be returned if a seller does not have a monthly cap for total sales amount. */
	amount?: EbayAccountAmount | null;
	/** This field shows the monthly cap for total quantity sold allowed for the seller's account. This field may not be returned if a seller does not have a monthly cap for total quantity sold. */
	quantity?: number | null;
};

/** This type is used by the base response of the <b>getPrivileges</b> method. */
export type EbayAccountSellingPrivileges = {
	/** If this field is returned as <code>true</code>, the seller's registration is completed. If this field is returned as <code>false</code>, the registration process is not complete. */
	sellerRegistrationCompleted?: boolean | null;
	/** This container lists the monthly cap for the quantity of items sold and total sales amount allowed for the seller's account. This container may not be returned if a seller does not have a monthly cap for total quantity sold and total sales amount. <p><span class="tablenote"><span… */
	sellingLimit?: EbayAccountSellingLimit | null;
};

/** Complex type that that gets populated with a response containing a fulfillment policy. */
export type EbayAccountSetFulfillmentPolicyResponse = {
	/** This container indicates whether the fulfillment business policy applies to motor vehicle listings, or if it applies to non-motor vehicle listings. */
	categoryTypes?: Array<EbayAccountCategoryType> | null;
	/** A seller-defined description of the fulfillment policy. This description is only for the seller's use, and is not exposed on any eBay pages. This field is returned if set for the policy. <br><br><b>Max length</b>: 250 */
	description?: string | null;
	/** If returned as <code>true</code>, the seller offers freight shipping. Freight shipping can be used for large items over 150 lbs. */
	freightShipping?: boolean | null;
	/** A unique eBay-assigned ID for a fulfillment business policy. This ID is generated when the policy is created. */
	fulfillmentPolicyId?: string | null;
	/** <span class="tablenote"><b>Note</b>: This field is only applicable for the eBay United Kingdom marketplace (<code>EBAY_GB</code>).</span><br>This field is included and set to <code>true</code> if the seller wants to use the Global Shipping Program for international shipments. See the <a… */
	globalShipping?: boolean | null;
	/** Specifies the maximum number of business days the seller commits to for preparing and shipping an order after receiving a cleared payment for the order. This time does not include the transit time it takes the shipping carrier to deliver the order. <p>If only local pickup or freight shipping is… */
	handlingTime?: EbayAccountTimeDuration | null;
	/** If returned as <code>true</code>, local pickup is available for items using this policy. */
	localPickup?: boolean | null;
	/** The ID of the eBay marketplace to which this fulfillment business policy applies. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/ba:MarketplaceIdEnum'>eBay API documentation</a> */
	marketplaceId?: string | null;
	/** A seller-defined name for this fulfillment business policy. <br><br><b>Max length</b>: 64 */
	name?: string | null;
	/** If returned as <code>true</code>, the seller offers the "Click and Collect" option. <br><br>Currently, "Click and Collect" is available only to large retail merchants the eBay AU, UK, DE, FR, and IT marketplaces. */
	pickupDropOff?: boolean | null;
	/** This array is used to provide detailed information on the domestic and international shipping options available for the policy. A separate <b>ShippingOption</b> object covers domestic shipping service options and international shipping service options (if the seller ships to international… */
	shippingOptions?: Array<EbayAccountShippingOption> | null;
	/** This container consists of the <b>regionIncluded</b> and <b>regionExcluded</b> containers, which define the geographical regions/countries/states or provinces/domestic regions where the seller does and doesn't ship to with this fulfillment policy. */
	shipToLocations?: EbayAccountRegionSet | null;
	/** An array of one or more errors or warnings that were generated during the processing of the request. If there were no issues with the request, this array will return empty. */
	warnings?: Array<EbayAccountError> | null;
};

/** Complex type that that gets populated with a response containing a payment policy. */
export type EbayAccountSetPaymentPolicyResponse = {
	/** This container indicates whether the payment business policy applies to motor vehicle listings, or if it applies to non-motor vehicle listings. */
	categoryTypes?: Array<EbayAccountCategoryType> | null;
	/** This container is only returned if the seller just created or updated a motor vehicles payment business policy and requires buyers to pay an initial deposit after they commit to buying a motor vehicle. */
	deposit?: EbayAccountDeposit | null;
	/** A seller-defined description of the payment business policy. This description is only for the seller's use, and is not exposed on any eBay pages. This field is returned if set for the policy. <br><br><b>Max length</b>: 250 */
	description?: string | null;
	/** The number of days (after the buyer commits to buy) that a buyer has to pay the remaining balance of a motor vehicle transaction. Sellers can set this value to 3, 7, 10, or 14 days.<p class="tablenote"><b>Note:</b> This value is always returned if <b>categoryTypes</b> is set to… */
	fullPaymentDueIn?: EbayAccountTimeDuration | null;
	/** The value returned in this field will reflect the value set by the seller in the <b>immediatePay</b> request field. A value of <code>true</code> indicates that immediate payment is required from the buyer for: <ul><li>A fixed-price item</li><li>An auction item where the buyer is using the 'Buy… */
	immediatePay?: boolean | null;
	/** The ID of the eBay marketplace to which this payment business policy applies. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/ba:MarketplaceIdEnum'>eBay API documentation</a> */
	marketplaceId?: string | null;
	/** A seller-defined name for this payment business policy. Names must be unique for policies assigned to the same marketplace.<br><br><b>Max length:</b> 64 */
	name?: string | null;
	/** <p class="tablenote"><b>Note:</b> NO LONGER SUPPORTED. Although this field may be returned for some older payment business policies, payment instructions are no longer supported by payment business policies. If this field is returned, it can be ignored and these payment instructions will not… */
	paymentInstructions?: string | null;
	/** This array shows the available payment methods that the seller has set for the payment business policy.<br><br>Sellers do not have to specify any electronic payment methods for listings, so this array will often be returned empty unless the payment business policy is intended for motor vehicle… */
	paymentMethods?: Array<EbayAccountPaymentMethod> | null;
	/** A unique eBay-assigned ID for a payment business policy. This ID is generated when the policy is created. */
	paymentPolicyId?: string | null;
	/** An array of one or more errors or warnings that were generated during the processing of the request. If there were no issues with the request, this array will return empty. */
	warnings?: Array<EbayAccountError> | null;
};

/** A complex type that is populated with a response containing a return policies. */
export type EbayAccountSetReturnPolicyResponse = {
	/** This field always returns <code>ALL_EXCLUDING_MOTORS_VEHICLES</code> for return business policies, since return business policies are not applicable to motor vehicle listings. */
	categoryTypes?: Array<EbayAccountCategoryType> | null;
	/** A seller-defined description of the return business policy. This description is only for the seller's use, and is not exposed on any eBay pages. This field is returned if set for the policy. <br><br><b>Max length</b>: 250 */
	description?: string | null;
	/** <p class="tablenote"><span style="color: #dd1e31;"><b>Important!</b></span> This field is deprecated, since eBay no longer supports extended holiday returns. This field should no longer be returned.</p> */
	extendedHolidayReturnsOffered?: boolean | null;
	/** This container is used by the seller to specify a separate international return policy, and will only be returned if the seller has set a separate return policy for international orders. If a separate international return policy is not defined by a seller, all of the domestic return policy… */
	internationalOverride?: EbayAccountInternationalReturnOverrideType | null;
	/** The ID of the eBay marketplace to which this return business policy applies. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/ba:MarketplaceIdEnum'>eBay API documentation</a> */
	marketplaceId?: string | null;
	/** A seller-defined name for this return business policy. Names must be unique for policies assigned to the same marketplace.<br><br><b>Max length:</b> 64 */
	name?: string | null;
	/** If a seller indicates that they will accept buyer returns, this value will be <code>MONEY_BACK</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/api:RefundMethodEnum'>eBay API documentation</a> */
	refundMethod?: string | null;
	/** <p class="tablenote"><span style="color: #dd1e31;"><b>Important!</b></span> This field is deprecated, since eBay no longer allows sellers to charge a restocking fee for buyer remorse returns.</p> */
	restockingFeePercentage?: string | null;
	/** This text-based field provides more details on seller-specified return instructions. <br><p class="tablenote"><span style="color: #dd1e31;"><b>Important!</b></span> This field is no longer supported on many eBay marketplaces. To see if a marketplace and eBay category does support this field,… */
	returnInstructions?: string | null;
	/** This field will be returned if the seller is willing and able to offer a replacement item as an alternative to 'Money Back'. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/api:ReturnMethodEnum'>eBay API documentation</a> */
	returnMethod?: string | null;
	/** This container specifies the amount of days that the buyer has to return the item after receiving it. The return period begins when the item is marked "delivered" at the buyer's specified ship-to location. This container will be returned unless the business policy states that the seller does not… */
	returnPeriod?: EbayAccountTimeDuration | null;
	/** A unique eBay-assigned ID for a return business policy. This ID is generated when the policy is created. */
	returnPolicyId?: string | null;
	/** If set to <code>true</code>, the seller accepts returns. If set to <code>false</code>, this field indicates that the seller does not accept returns. */
	returnsAccepted?: boolean | null;
	/** This field indicates who is responsible for paying for the shipping charges for returned items. The field can be set to either <code>BUYER</code> or <code>SELLER</code>. <p><span class="tablenote"><span style="color:#004680"><strong>Note: </strong>Eligible Parts & Accessories (P&A) listings… */
	returnShippingCostPayer?: string | null;
	/** An array of one or more errors or warnings that were generated during the processing of the request. If there were no issues with the request, this array will return empty. */
	warnings?: Array<EbayAccountError> | null;
};

/** This type is used by the <b>shippingOptions</b> array, which is used to provide detailed information on the domestic and international shipping options available for the policy. A separate <b>ShippingOption</b> object covers domestic shipping service options and international shipping service… */
export type EbayAccountShippingOption = {
	/** This field defines whether the shipping cost model is <code>FLAT_RATE</code> (the same rate for all buyers, or buyers within a region if shipping rate tables are used) or <code>CALCULATED</code> (the shipping rate varies by the ship-to location and size and weight of the package). <br><br>This… */
	costType?: string | null;
	/** This field has been deprecated. <br><br>Shipping insurance is offered only via a shipping carrier's shipping services and is no longer available via eBay shipping policies. */
	insuranceFee?: EbayAccountAmount | null;
	/** This field has been deprecated. <br><br>Shipping insurance is offered only via a shipping carrier's shipping services and is no longer available via eBay shipping policies. */
	insuranceOffered?: boolean | null;
	/** This field is used to indicate if the corresponding shipping service options (under <b>shippingServices</b> array) are domestic or international shipping service options. This field is conditionally required if any shipping service options are specified (domestic and/or international). For… */
	optionType?: string | null;
	/** This container is used if the seller adds handling charges to domestic and/or international shipments. <br><br>Sellers can not specify any domestic handling charges if they offered 'free shipping' in the policy.<br><br>This container will only be returned if set for the policy. */
	packageHandlingCost?: EbayAccountAmount | null;
	/** This field is used if the seller wants to associate a domestic or international shipping rate table to the fulfillment business policy. The <a href="/api-docs/sell/account/resources/rate_table/methods/getRateTables">getRateTables</a> method can be used to retrieve shipping rate table… */
	rateTableId?: string | null;
	/** This field is the unique identifier of a seller's domestic or international shipping discount profile. If a buyer satisfies the requirements of the discount rule, this buyer will receive a shipping discount for the order. <br><br>The seller can create and manage shipping discount profiles using… */
	shippingDiscountProfileId?: string | null;
	/** This boolean indicates whether or not the seller has set up a promotional shipping discount that will be available to buyers who satisfy the requirements of the shipping discount rule. <br><br>The seller can create and manage shipping promotional discounts using (Get/Set)… */
	shippingPromotionOffered?: boolean | null;
	/** This array consists of the domestic or international shipping services options that are defined for the policy. The shipping service options defined under this array should match what is set in the corresponding <b>shippingOptions.optionType</b> field (which controls whether domestic or… */
	shippingServices?: Array<EbayAccountShippingService> | null;
};

/** This type is used by the <b>shippingServices</b> array, an array that provides details about every domestic and international shipping service option that is defined for the policy. */
export type EbayAccountShippingService = {
	/** This container is used by the seller to cover the use case when a single buyer purchases multiple quantities of the same line item. This cost cannot exceed the corresponding <b>shippingCost</b> value. A seller will generally set this field when he/she wants to pass on a shipping discount to the… */
	additionalShippingCost?: EbayAccountAmount | null;
	/** This field should be included and set to <code>true</code> for a motor vehicle listing if it will be the buyer's responsibility to pick up the purchased motor vehicle after full payment is made. <br><br>This field is only applicable to motor vehicle listings. In the majority of motor vehicle… */
	buyerResponsibleForPickup?: boolean | null;
	/** This field should be included and set to <code>true</code> for a motor vehicle listing if it will be the buyer's responsibility to arrange for shipment of a motor vehicle. <br><br>This field is only applicable to motor vehicle listings. In the majority of motor vehicle listings, the seller does… */
	buyerResponsibleForShipping?: boolean | null;
	/** This field is included and set to <code>true</code> if the seller offers a free domestic shipping option to the buyer. <br><br>This field can only be included and set to <code>true</code> for the first domestic shipping service option specified in the <b>shippingServices</b> array (it is ignored… */
	freeShipping?: boolean | null;
	/** This field sets/indicates the shipping carrier, such as <code>USPS</code>, <code>FedEx</code>, or <code>UPS</code>. Although this field uses the <b>string</b> type, the seller must pass in a pre-defined enumeration value here. <br><br>For a full list of shipping carrier enum values for a… */
	shippingCarrierCode?: string | null;
	/** This container is used to set the shipping cost to ship one item using the corresponding shipping service option. This container is conditionally required if the seller is using flat-rate shipping and is not using a domestic or international shipping rate table. <br><br>This container is not… */
	shippingCost?: EbayAccountAmount | null;
	/** This field sets/indicates the domestic or international shipping service option, such as <code>USPSPriority</code>, <code>FedEx2Day</code>, or <code>UPS3rdDay</code>. Although this field uses the <b>string</b> type, the seller must pass in a pre-defined enumeration value here. <br><br>For a full… */
	shippingServiceCode?: string | null;
	/** This container is used to set the ship-to locations applicable to the corresponding shipping service option. Although the <b>regionExcluded</b> container is defined for <b>RegionSet</b> type and could technically be used here, it is recommened that only the <b>regionIncluded</b> container be… */
	shipToLocations?: EbayAccountRegionSet | null;
	/** The integer value set in this field controls the order of the corresponding domestic or international shipping service option in the View Item and Checkout pages. <br><br>If the <b>sortOrder</b> field is not supplied, the order of domestic and international shipping service options is determined… */
	sortOrder?: number | null;
	/** <span class="tablenote"> <strong>Note:</strong> DO NOT USE THIS FIELD. Shipping surcharges for domestic shipping service options can no longer be set with fulfillment business policies, except through shipping rate tables. <br><br>To do this, a seller would set up a surcharge-based shipping rate… */
	surcharge?: EbayAccountAmount | null;
};

/** This type is used by the <strong>getSubscription</strong> response container, which defines the subscription types and levels for the seller account. */
export type EbayAccountSubscription = {
	/** The marketplace with which the subscription is associated. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/ba:MarketplaceIdEnum'>eBay API documentation</a> */
	marketplaceId?: string | null;
	/** The subscription ID. */
	subscriptionId?: string | null;
	/** The subscription level. For example, subscription levels for an eBay store include Starter, Basic, Featured, Anchor, and Enterprise levels. */
	subscriptionLevel?: string | null;
	/** The kind of entity with which the subscription is associated, such as an eBay store. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/api:SubscriptionTypeEnum'>eBay API documentation</a> */
	subscriptionType?: string | null;
	/** The term of the subscription plan (typically in months). */
	term?: EbayAccountTimeDuration | null;
};

/** This type is used by the response payload for the <b>getSubscription</b> method.<br><br><span class="tablenote"><b>Note</b>: Pagination has not yet been enabled for <b>getSubscription</b>, so all of the pagination-related fields are for future use.</span> */
export type EbayAccountSubscriptionResponse = {
	/** This field is for future use. */
	href?: string | null;
	/** This field is for future use. */
	limit?: number | null;
	/** This field is for future use. */
	next?: string | null;
	/** An array of subscriptions associated with the seller account. */
	subscriptions?: Array<EbayAccountSubscription> | null;
	/** The total number of subscriptions displayed on the current page of results. */
	total?: number | null;
};

/** A type used to specify a period of time using a specified time-measurement unit. Payment, return, and fulfillment business policies all use this type to specify time windows.<br><br>Whenever a container that uses this type is used in a request, both of these fields are required. Similarly,… */
export type EbayAccountTimeDuration = {
	/** These enum values represent the time measurement unit, such as <code>DAY</code>. A span of time is defined when you apply the value specified in the <b>value</b> field to the value specified for <b>unit</b>. <br><br>See <b>TimeDurationUnitEnum</b> for a complete list of possible time-measurement… */
	unit?: string | null;
	/** An integer that represents an amount of time, as measured by the time-measurement unit specified in the <b>unit</b> field. */
	value?: number | null;
};

/** This container stores the array of sales-tax table entries that have been created or updated. */
export type EbayAccountUpdatedSalesTaxEntry = {
	/** The two-letter <a href="https://www.iso.org/iso-3166-country-codes.html " title="https://www.iso.org " target="_blank">ISO 3166</a> code of the country associated with the sales-tax table entry. */
	countryCode?: string | null;
	/** The ID of the tax jurisdiction associated with the sales-tax table entry. */
	jurisdictionId?: string | null;
	/** The HTTP status code for the call.<br><br><span class="tablenote"><b>Note:</b> The system returns one HTTP status code regardless of the number of sales-tax table entries provided. Therefore, the same HTTP <code>statusCode</code> will be listed for all sales-tax table entries returned in the… */
	statusCode?: number | null;
};

/** This type is used to return the list of new and updated sales-tax table entries. */
export type EbayAccountUpdatedSalesTaxResponse = {
	/** The array of new and updated sales-tax table entries. */
	updatedSalesTaxEntries?: Array<EbayAccountUpdatedSalesTaxEntry> | null;
};

/** This complex type defines the fields that comprise the benchmark against which the seller's performance is compared. The comparison determines the seller's rating for the metric. */
export type EbayAnalyticsBenchmarkMetadata = {
	/** This field returns the average value for the group, as defined by the specified <b>basis</b>. <br><br>When the benchmark <b>basis</b> is set to <code>PEER_BENCHMARK</code>, the value returned in this field is the benchmark value to which the seller's metric <b>value</b> is compared to determine… */
	average?: string | null;
};

/** A complex type that describes a program cycle. */
export type EbayAnalyticsCycle = {
	/** The cycle type, either <code>CURRENT</code> or <code>PROJECTED</code>. <br><br><code>CURRENT</code> means the profile's metrics values are from the most recent official eBay monthly standards evaluation. <code>PROJECTED</code> means the profile values were determined when the profile was… */
	cycleType?: string | null;
	/** The date and time at which the standard compliance values were determined for the profile. <br><br>The time stamp is formatted as an <a href="https://www.iso.org/iso-8601-date-and-time-format.html" target="_blank">ISO 8601</a> string, which is based on the 24-hour Universal Coordinated Time… */
	evaluationDate?: string | null;
	/** The month in which the currently effective seller level was computed. <br><br>The value is always formatted as <code>YYYY-MM</code>. If the cycle is <code>CURRENT</code>, this value is the month and year the of the last eBay compliance evaluation. If this is for a <code>PROJECTED</code> cycle,… */
	evaluationMonth?: string | null;
};

/** A complex type that defines a dimension key and metrics in a traffic report. */
export type EbayAnalyticsDefinition = {
	/** Indicates the data type of the returned dimension. For example, if the <b>dimension</b> is <code>day</code>, the data type is <code>DATE</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/analytics/types/ssp:DataTypeEnum'>eBay API documentation</a> */
	dataType?: string | null;
	/** The value the <b>dimension</b> or <b>metric</b> parameter as submitted in the request. */
	key?: string | null;
	/** The localized name of the metric or dimension (translated into the language specified in the <b>Accept-Language</b> HTTP request header). For example, if <b>Accept-Language</b> is set to <code>de-DE</code>, the value "day" in the <b>dimension</b> container is returned as "tag", and a metric of… */
	localizedName?: string | null;
};

/** The fields in this complex type define the dimension, or attributes, by which the associated customer service metric and benchmark data is measured. <br><br>The value of <b>dimensionKey</b> gets set according to the configuration of the input request. The <b>name</b> and <b>value</b> pair… */
export type EbayAnalyticsDimension = {
	/** <b>dimensionKey</b> defines the basis against which the seller's customer service metric is measured. <br><br>The value of this field gets set according to the value of the <b>customer_service_metric_type</b> input parameter. The following input configurations return the responses shown:… */
	dimensionKey?: string | null;
	/** The dimension name returned in this field depends on the <b>dimensionKey</b>: <ul><li>If <b>dimensionKey</b> is set to <code>SHIPPING_REGION</code>, this field is set to one of following values, which represent established shipping corridors: <ul><li><code>Domestic</code></li>… */
	name?: string | null;
	/** The value returned in this field depends on the <b>dimensionKey</b>. <br><br>If <b>dimensionKey</b> equals <code>LISTING_CATEGORY</code>, the value returned in this field is the category ID of the primary (L1) category in which the items being rated were listed. <br><br>If <b>dimensionKey</b>… */
	value?: string | null;
};

/** This complex type defines a the customer service metrics and seller benchmark performance related to a given dimension. */
export type EbayAnalyticsDimensionMetric = {
	/** This type defines the "dimension," or attributes, against which the associated customer service metric values and benchmark ratings are based. <br><br>The <b>dimensionKey</b> value is set according to the <b>customer_service_metric_type</b> request parameter and the values in the associated… */
	dimension?: EbayAnalyticsDimension | null;
	/** This is a list of <b>Metric</b> elements where each element contains data and information related to the transactions grouped by the associated <b>dimension</b>. */
	metrics?: Array<EbayAnalyticsMetric> | null;
};

/** This complex type defines of a piece of data that is grouped by the associated <b>basis</b>. It contains the <b>name</b> for the data set and its associated <b>value</b>. */
export type EbayAnalyticsDistribution = {
	/** The name of a distribution in which the seller is active. */
	name?: string | null;
	/** This field contains the number of transactions the seller had in the distribution (identified by the associated <b>name</b> field) during the metric <b>evaluationCycle</b>. */
	value?: string | null;
};

/** Type that defines the fields that can be returned in an error. */
export type EbayAnalyticsError = {
	/** Identifies whether the error was in the REQUEST or happened when running the APPLICATION. */
	category?: string | null;
	/** The primary system where the error occurred. This is relevant for application errors. For Analytics errors, it always has the value <code>API_ANALYTICS</code>. */
	domain?: string | null;
	/** A positive integer that uniquely identifies the specific error condition that occurred. Your application can use error codes as identifiers in your customized error-handling algorithms. Traffic report error IDs range from 50001 to 50500. */
	errorId?: number | null;
	/** Identifies specific request elements associated with the error, if any. inputRefId's response is format specific. For JSON, use <i>JSONPath</i> notation. */
	inputRefIds?: Array<string> | null;
	/** A more detailed explanation of the error than given in the <code>message</code> error field. */
	longMessage?: string | null;
	/** Information on how to correct the problem, in the end user's terms and language where applicable. Its value is at most 50 characters long. If applicable, the value is localized in the end user's requested locale. */
	message?: string | null;
	/** Identifies specific response elements associated with the error, if any. Path format is the same as <code>inputRefId</code>. */
	outputRefIds?: Array<string> | null;
	/** This optional list of name/value pairs that contain context-specific <code>ErrorParameter</code> objects, with each item in the list being a parameter (or input field name) that caused an error condition. Each <code>ErrorParameter</code> object consists of two fields, a <code>name</code> and a… */
	parameters?: Array<EbayAnalyticsErrorParameter> | null;
	/** If present, indicates which subsystem in which the error occurred. */
	subdomain?: string | null;
};

/** A complex type that defines an error and error message. */
export type EbayAnalyticsErrorParameter = {
	/** Name of the entity that threw the error. */
	name?: string | null;
	/** A description of the error. */
	value?: string | null;
};

/** This complex type describes the start and end dates of the of the time period over which the associated benchmark is computed. <br><br>All timestamps are based on Mountain Standard Time (MST). <br><br>The timestamp is formatted as an <a… */
export type EbayAnalyticsEvaluationCycle = {
	/** End date and time of the transaction lookback range. All timestamps are based on Mountain Standard Time (MST). <br><br>The timestamp is formatted as an <a href="https://www.iso.org/iso-8601-date-and-time-format.html" title="https://www.iso.org" target="_blank">ISO 8601</a> string, which is based… */
	endDate?: string | null;
	/** The ISO-8601 date and time at which the seller was evaluated for this customer service metric rating. */
	evaluationDate?: string | null;
	/** This field specifies the transaction <i>lookback period</i> used for the evaluation. <br><br>The <b>evaluation_type</b> value specified in the request is returned in this field. There are two possible values: <ul><li><code>CURRENT</code> &ndash; A monthly evaluation that occurs on the 20th of… */
	evaluationType?: string | null;
	/** The start date and time of the transaction lookback range. All timestamps are based on Mountain Standard Time (MST). <br><br>The timestamp is formatted as an <a href="https://www.iso.org/iso-8601-date-and-time-format.html" title="https://www.iso.org" target="_blank">ISO 8601</a> string, which is… */
	startDate?: string | null;
};

/** The response container for a list of seller profiles. */
export type EbayAnalyticsFindSellerStandardsProfilesResponse = {
	/** A list of the seller's standards profiles. <br><br>A "standards profile" is a set of eBay seller standards categories and the values related to the associated seller. <br><br>Profiles are distinguished by a combination of cycle and program values. The "program" value specifies the region to… */
	standardsProfiles?: Array<EbayAnalyticsStandardsProfile> | null;
};

/** This complex data type defines the response data that is returned from a request to <b>getCustomerServiceMetric</b>. <br><br>The <b>dimensionMetrics</b> object contains the details of the dimension being measured and the calculated customer service metric values. <br><br>The… */
export type EbayAnalyticsGetCustomerServiceMetricResponse = {
	/** This container provides a seller's customer service <b>metric</b> performance for a given <b>dimension</b>. <br><br>In the <b>getCustomerServiceMetric</b> request, specify values for the following request parameters to control the returned dimension and the associated metric values: <ul><li>… */
	dimensionMetrics?: Array<EbayAnalyticsDimensionMetric> | null;
	/** This complex type defines the evaluation type (<code>CURRENT</code> or <code>PROJECTED</code>) and the transaction lookback period used to calculate the seller's customer service metric. */
	evaluationCycle?: EbayAnalyticsEvaluationCycle | null;
	/** The eBay marketplace ID of the marketplace upon which the customer service metric evaluation is based. <br><br>The <b>customer_service_metric</b> resource supports a limited set of marketplaces. For a complete list of the supported marketplaces, please see the <a… */
	marketplaceId?: string | null;
};

/** Type that defines the headers for the dimension keys and metrics returned in the report. */
export type EbayAnalyticsHeader = {
	/** A list of the dimension or metric keys returned in the report. The values for each are is returned in the associated <b>key</b> fields. */
	dimensionKeys?: Array<EbayAnalyticsDefinition> | null;
	/** The list of metrics returned in the report. The values for each are is returned in the associated <b>key</b> fields. */
	metrics?: Array<EbayAnalyticsDefinition> | null;
};

/** Type the defines the metadata information of the report. This includes the headers and the individual metadata records. */
export type EbayAnalyticsMetadata = {
	/** The container that returns the <b>dimensionKeys</b> and <b>metrics</b> headers for the report. */
	metadataHeader?: EbayAnalyticsMetadataHeader | null;
	/** A list of the individual report records. */
	metadataRecords?: Array<EbayAnalyticsMetadataRecord> | null;
};

/** Type that defines the metadata header fields. */
export type EbayAnalyticsMetadataHeader = {
	/** The key value used for the report. <br><br>For example: <code>"key": "LISTING_ID"</code> */
	key?: string | null;
	/** The list of dimension key values used for the report header. Each list element contains the key name, its data type, and its localized name. <br><br>For example: <p><code>"metadataKeys": [<br>&nbsp;&nbsp;"key": "LISTING_TITLE",<br>&nbsp;&nbsp;"localizedName": "Listing… */
	metadataKeys?: Array<EbayAnalyticsDefinition> | null;
};

/** A complex type that defines the data records returned in the report. */
export type EbayAnalyticsMetadataRecord = {
	/** A list of data in a row returned in the traffic report. The data in each of the cells match the labels in headers of the report. */
	metadataValues?: Array<EbayAnalyticsValue> | null;
	/** The value of the key on which the report is based. <br><br>For example, if the key is the listing ID, the value of this container could be: <br><br><code>"value": {<br>&nbsp;&nbsp;"value": "142133954229",<br>&nbsp;&nbsp;"applicable": true<br>}</code> */
	value?: EbayAnalyticsValue | null;
};

/** This complex data type defines the details of the customer service metric and benchmark data related to the associated <b>dimension</b>. */
export type EbayAnalyticsMetric = {
	/** This complex type defines a set of benchmark data, which includes the <b>average</b> rating for the group included in the benchmark evaluation and the seller's calculated customer service metric rating for the benchmark. <br><br>This container is returned only if the associated <b>metricKey</b>… */
	benchmark?: EbayAnalyticsMetricBenchmark | null;
	/** Returned when <b>metricKey</b> equals <code>COUNT</code>, this field returns an array of seller data where each set of data is grouped according by an overarching <b>basis</b>. <br><br>When the seller distribution is returned, the numeric value of the associated <b>value</b> container equals the… */
	distributions?: Array<EbayAnalyticsMetricDistribution> | null;
	/** This field indicates the customer service metric being returned in the associated <b>metrics</b> container. The field is set as follows: <ul><li><code>TRANSACTION_COUNT</code> &ndash; When set to this value, the associated <b>value</b> field returns the number of transactions completed in the… */
	metricKey?: string | null;
	/** This field is set to the seller's numeric rating for the associated <b>metricKey</b> for the given <b>dimension</b> during the <b>evaluationCycle</b>. <br><br>To determine the seller's rating for this metric, the value of this field is compared to the average metric value of the group. */
	value?: string | null;
};

/** This complex type defines the benchmark data, which includes the <b>average</b> value of the metric for the group (the benchmark) and the seller's overall <b>rating</b> when compared to the benchmark. */
export type EbayAnalyticsMetricBenchmark = {
	/** If this field is present, it indicates that the rating given to the seller was "adjusted" for one reason or another. <br><br>If eBay determines that the normal rating of a seller is impacted by circumstances beyond their control, they can issue an override to adjust the rating given to the… */
	adjustment?: string | null;
	/** This field returns the "basis" by which the benchmark is calculated for the customer service metric type. <br><br>Currently, the only supported basis is <code>PEER_BENCHMARK</code>. For implementation help, refer to <a… */
	basis?: string | null;
	/** This field contains the benchmark data. */
	metadata?: EbayAnalyticsBenchmarkMetadata | null;
	/** This field returns seller's rating for the customer service metric. <br><br>The rating is set to a value that equals the relative deviation between the seller's metric value and the benchmark value for the customer service metric. <br><br>Deviation values range from <code>LOW</code> to… */
	rating?: string | null;
};

/** This complex data type describes the metric distribution by basis. */
export type EbayAnalyticsMetricDistribution = {
	/** This field returns the basis, or the method, by which the metric rating is calculated. */
	basis?: string | null;
	/** This field returns a list of name/value pairs, where the <b>name</b> indicates the distribution being rated and the <b>value</b> indicates the count of seller transactions that meet the distribution criteria. */
	data?: Array<EbayAnalyticsDistribution> | null;
};

/** Type that defines the fields of the individual record of the report. */
export type EbayAnalyticsRecord = {
	/** A list where each element contains either the string <code>DAY</code> (if the <b>dimension</b> is <code>DAY</code>), or the listing ID for which the record's metric data is computed. A second array member, <b>applicable</b>, is always <code>true</code> for dimension values. */
	dimensionValues?: Array<EbayAnalyticsValue> | null;
	/** A list where each element contains a <b>value</b> field that indicates the record's value for the metric. Each element also contains an <b>applicable</b> field that indicates the veracity of the computed <b>value</b>. <br><br>Note that there are no metric names or IDs associated with the values… */
	metricValues?: Array<EbayAnalyticsValue> | null;
};

/** The complex type that defines that defines the report. */
export type EbayAnalyticsReport = {
	/** A complex type containing the header of the report and the type of data containted in the rows of the report. */
	dimensionMetadata?: Array<EbayAnalyticsMetadata> | null;
	/** <br><br>The time stamp is formatted as an <a href="https://www.iso.org/iso-8601-date-and-time-format.html" target="_blank">ISO 8601</a> string, which is based on the 24-hour Universal Coordinated Time (UTC) clock. <br><br>If you specify an end date that is beyond the <a… */
	endDate?: string | null;
	/** A complex type containing the header for the report. */
	header?: EbayAnalyticsHeader | null;
	/** The date and time, in ISO 8601 format, that indicates the last time the data returned in the report was updated. */
	lastUpdatedDate?: string | null;
	/** A complex type containing the individual data records for the traffic report. */
	records?: Array<EbayAnalyticsRecord> | null;
	/** The start date of the date range used to calculate the report, in ISO 8601 format. */
	startDate?: string | null;
	/** An array of any process errors or warnings that were generated during the processing of the call processing. */
	warnings?: Array<EbayAnalyticsError> | null;
};

/** A complex type that defines a seller profile. */
export type EbayAnalyticsStandardsProfile = {
	/** A complex type that specifies the profile's evaluation cycle (<code>CURRENT</code> or <code>PROJECTED</code>), the date the evaluation was calculated, and the month to which the evaluation pertains. <br><br>Each program has at least one cycle, but a program can include both cycle types. */
	cycle?: EbayAnalyticsCycle | null;
	/** If set to <code>true</code>, this flag indicates this is the default program for the seller. <br><br>Except for sellers in China, a seller's default program is the marketplace where they registered with eBay. Seller's in China select their default program when they register. */
	defaultProgram?: boolean | null;
	/** Specifies how the overall seller level was calculated. <br><br>In the event of special circumstances (as determined by eBay), eBay may override the calculated seller level. In general, such overrides protect a seller's level. The usual value for both cycle types is "Seller level generated by… */
	evaluationReason?: string | null;
	/** A list of the metrics upon which a seller's profile is evaluated. <br><br>Each program's applicable metrics and requirements are listed at <a href="http://www.sps.ebay.com/sd/sdrequirements" target="_blank">eBay Top Rated seller program standards</a>. */
	metrics?: Array<EbayAnalyticsMetric> | null;
	/** Indicates the program used to generate the profile data. Values can be <code>PROGRAM_DE</code>, <code>PROGRAM_UK</code>, <code>PROGRAM_US</code>, or <code>PROGRAM_GLOBAL</code>. For implementation help, refer to <a… */
	program?: string | null;
	/** The overall standards level of the seller, one of <code>TOP_RATED</code>, <code>ABOVE_STANDARD</code>, or <code>BELOW_STANDARD</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/analytics/types/ssp:StandardsLevelEnum'>eBay API documentation</a> */
	standardsLevel?: string | null;
};

/** A complex type that contains a value, plus the veracity of that value. */
export type EbayAnalyticsValue = {
	/** If set to <code>true</code>, this flag indicates the value in the <b>value</b> field is valid as computed. <br><br>A value of <code>false</code> indicates one or more of the values used to calculate the value was invalid. The occurrence of this is a rare, however consider this case: suppose a… */
	applicable?: boolean | null;
	/** The value of the report data. */
	value?: Record<string, EbayJsonValue> | null;
};

/** This type is used by the response payload of the <strong>addEvidence</strong> method. Its only field is an unique identifier of an evidence set. */
export type EbayFulfillmentAddEvidencePaymentDisputeResponse = {
	/** The value returned in this field is the unique identifier of the newly-created evidence set. Upon a successful call, this value is automatically genererated. This new evidence set for the payment dispute includes the evidence file(s) that were passed in to the <strong>fileId</strong> array in… */
	evidenceId?: string | null;
};

/** This type contains the details of a geographical address. */
export type EbayFulfillmentAddress = {
	/** The first line of the street address.<br><br><span class="tablenote"><strong>Note:</strong> <b>addressLine1</b> will not be returned for any order that is more than 90 days old.</span> */
	addressLine1?: string | null;
	/** The second line of the street address. This field can be used for additional address information, such as a suite or apartment number. This field will be returned if defined for the shipping address.<br><br><span class="tablenote"><strong>Note:</strong> <b>addressLine2</b> will not be returned… */
	addressLine2?: string | null;
	/** The city of the shipping destination. */
	city?: string | null;
	/** The country of the shipping destination, represented as a two-letter ISO 3166-1 alpha-2 country code. For example, <code>US</code> represents the United States, and <code>DE</code> represents Germany. For implementation help, refer to <a… */
	countryCode?: string | null;
	/** The county of the shipping destination. Counties typically, but not always, contain multiple cities or towns. This field is returned if known/available. */
	county?: string | null;
	/** The postal code of the shipping destination. Usually referred to as Zip codes in the US. Most countries have postal codes, but not all. The postal code will be returned if applicable. */
	postalCode?: string | null;
	/** The state or province of the shipping destination. Most countries have states or provinces, but not all. The state or province will be returned if applicable. */
	stateOrProvince?: string | null;
};

/** This type defines the monetary value of an amount. It can provide the amount in both the currency used on the eBay site where an item is being offered and the conversion of that value into another currency, if applicable. */
export type EbayFulfillmentAmount = {
	/** A three-letter ISO 4217 code that indicates the currency of the amount in the <b>convertedFromValue</b> field. This value is required or returned only if currency conversion/localization is required, and represents the pre-conversion currency. For implementation help, refer to <a… */
	convertedFromCurrency?: string | null;
	/** The monetary amount before any conversion is performed, in the currency specified by the <b>convertedFromCurrency</b> field. This value is required or returned only if currency conversion/localization is required. The <b>value</b> field contains the converted amount of this value, in the… */
	convertedFromValue?: string | null;
	/** A three-letter ISO 4217 code that indicates the currency of the amount in the <b>value</b> field. If currency conversion/localization is required, this is the post-conversion currency of the amount in the <b>value</b> field.<br><br><b>Default:</b> The default currency of the eBay marketplace… */
	currency?: string | null;
	/** The monetary amount, in the currency specified by the <b>currency</b> field. If currency conversion/localization is required, this value is the converted amount, and the <b>convertedFromValue</b> field contains the amount in the original currency. <br><br><i>Required in</i> the <b>amount</b> type. */
	value?: string | null;
};

/** This type contains information about a sales promotion that is applied to a line item. */
export type EbayFulfillmentAppliedPromotion = {
	/** A description of the applied sales promotion. */
	description?: string | null;
	/** The monetary amount of the sales promotion. */
	discountAmount?: EbayFulfillmentAmount | null;
	/** An eBay-generated unique identifier of the sales promotion.<br><br> Multiple types of sales promotions are available to eBay Store owners, including order size/volume discounts, shipping discounts, special coupons, and price markdowns. Sales promotions can be managed through the Marketing tab of… */
	promotionId?: string | null;
};

/** This type contains information used by the installation provider concerning appointment details selected by the buyer */
export type EbayFulfillmentAppointmentDetails = {
	/** The date and time the appointment ends, formatted as an <a href="https://www.iso.org/iso-8601-date-and-time-format.html " title="https://www.iso.org " target="_blank">ISO 8601</a> string, which is based on the 24-hour Coordinated Universal Time (UTC) clock. Required for tire installation.… */
	appointmentEndTime?: string | null;
	/** The date and time the appointment begins, formatted as an <a href="https://www.iso.org/iso-8601-date-and-time-format.html " title="https://www.iso.org " target="_blank">ISO 8601</a> string, which is based on the 24-hour Coordinated Universal Time (UTC) clock. <br><br><b>Format:</b>… */
	appointmentStartTime?: string | null;
	/** The status of the appointment. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/sel:AppointmentStatusEnum'>eBay API documentation</a> */
	appointmentStatus?: string | null;
	/** The type of appointment. MACRO appointments only have a start time (not bounded with end time). TIME_SLOT appointments have a period (both start time and end time). Required for tire installation. For implementation help, refer to <a… */
	appointmentType?: string | null;
	/** Appointment window for MACRO appointments. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/sel:AppointmentWindowEnum'>eBay API documentation</a> */
	appointmentWindow?: string | null;
	/** Service provider date of the appointment (no time stamp). Returned only for MACRO appointment types. */
	serviceProviderAppointmentDate?: string | null;
};

/** This type contains information about the order's buyer. */
export type EbayFulfillmentBuyer = {
	/** Buyer's contact information that includes the buyer's name, email, phone number, and address. */
	buyerRegistrationAddress?: EbayFulfillmentExtendedContact | null;
	/** This container consists of address information that can be used by sellers for tax purpose.<br><br><span class="tablenote"><strong>Note:</strong> When using the eBay vault program, if an item is shipped to a vault, the tax address will be the vault address.</span> */
	taxAddress?: EbayFulfillmentTaxAddress | null;
	/** This container consists of taxpayer identification information for buyers from Italy, Spain, or Guatemala. It is currently only returned for orders occurring on the eBay Italy or eBay Spain marketplaces.<br><br><span class="tablenote"><strong>Note:</strong> Currently, the… */
	taxIdentifier?: EbayFulfillmentTaxIdentifier | null;
	/** The buyer's eBay user ID. */
	username?: string | null;
};

/** This type contains information about a buyer request to cancel an order. */
export type EbayFulfillmentCancelRequest = {
	/** The date and time that the order cancellation was completed, if applicable. This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. This field is not returned until the cancellation request has actually been approved by the… */
	cancelCompletedDate?: string | null;
	/** This string value indicates the party who made the initial cancellation request. Typically, either the 'Buyer' or 'Seller'. If a cancellation request has been made, this field should be returned. */
	cancelInitiator?: string | null;
	/** The reason why the <b>cancelInitiator</b> initiated the cancellation request. Cancellation reasons for a buyer might include 'order placed by mistake' or 'order won't arrive in time'. For a seller, a typical cancellation reason is 'out of stock'. If a cancellation request has been made, this… */
	cancelReason?: string | null;
	/** The date and time that the order cancellation was requested. This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. This field is returned for each cancellation request.<br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code>… */
	cancelRequestedDate?: string | null;
	/** The unique identifier of the order cancellation request. This field is returned for each cancellation request. */
	cancelRequestId?: string | null;
	/** The current stage or condition of the cancellation request. This field is returned for each cancellation request. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/sel:CancelRequestStateEnum'>eBay API documentation</a> */
	cancelRequestState?: string | null;
};

/** This type contains information about any requests that have been made to cancel an order. */
export type EbayFulfillmentCancelStatus = {
	/** The date and time the order was cancelled, if applicable. This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. <br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code> <br><b>Example:</b> <code>2015-08-04T19:09:02.768Z</code> */
	cancelledDate?: string | null;
	/** This array contains details of one or more buyer requests to cancel the order. <br><br><b>For the getOrders call:</b> This array is returned but is always empty.<br><b>For the getOrder call:</b> This array is returned fully populated with information about any cancellation requests. */
	cancelRequests?: Array<EbayFulfillmentCancelRequest> | null;
	/** The state of the order with regard to cancellation. This field is always returned, and if there are no cancellation requests, a value of <code>NONE_REQUESTED</code> is returned. For implementation help, refer to <a… */
	cancelState?: string | null;
};

/** This type is used to display the charge type and the amount of the charge against the buyer. */
export type EbayFulfillmentCharge = {
	/** This container shows the amount and currency of the charge. */
	amount?: EbayFulfillmentAmount | null;
	/** This field shows the type of buyer charge <br> <br> <span class="tablenote"> <strong> Note: </strong> Currently, the only supported charge type is BUYER_PROTECTION. </span> For implementation help, refer to <a… */
	chargeType?: string | null;
};

/** This type contains a breakdown of all costs associated with the fulfillment of a line item. */
export type EbayFulfillmentDeliveryCost = {
	/** The amount of any shipping discount that has been applied to the line item. This container is returned only if a shipping discount applies to the line item. */
	discountAmount?: EbayFulfillmentAmount | null;
	/** The amount of any handing cost that has been applied to the line item. This container is returned only if a handling cost applies to the line item. */
	handlingCost?: EbayFulfillmentAmount | null;
	/** The amount of any import charges applied to international shipping of the line item. This container is only returned if import charges apply to the line item. */
	importCharges?: EbayFulfillmentAmount | null;
	/** The total cost of shipping all units of the line item. This container is always returned even when the shipping cost is free, in which case the <b>value</b> field will show <code>0.0</code> (dollars). */
	shippingCost?: EbayFulfillmentAmount | null;
	/** This field shows the fee due to eBay's international shipping provider for a line item that is being shipped through the Global Shipping Program.<br><br>This container is only returned for line items being shipped internationally through the Global Shipping Program, which is currently only… */
	shippingIntermediationFee?: EbayFulfillmentAmount | null;
};

/** This type defines the monetary value of an amount. It can provide the amount in both the currency used on the eBay site where an item is being offered and the conversion of that value into another currency, if applicable. */
export type EbayFulfillmentDisputeAmount = {
	/** The three-letter <a href="https://www.iso.org/iso-4217-currency-codes.html " target="_blank">ISO 4217</a> code representing the currency of the amount in the <b> convertedFromValue</b> field. This value is the pre-conversion currency.<br><br>This field is only returned if/when currency… */
	convertedFromCurrency?: string | null;
	/** The monetary amount before any conversion is performed, in the currency specified by the <b> convertedFromCurrency</b> field. This value is the pre-conversion amount. The <b> value</b> field contains the converted amount of this value, in the currency specified by the <b> currency</b>… */
	convertedFromValue?: string | null;
	/** A three-letter ISO 4217 code that indicates the currency of the amount in the <b>value</b> field. This field is always returned with any container using <b>Amount</b> type. <br><br><b>Default</b>: The currency of the authenticated user's country. For implementation help, refer to <a… */
	currency?: string | null;
	/** The exchange rate used for the monetary conversion. This field shows the exchange rate used to convert the dollar value in the <b>value</b> field from the dollar value in the <b>convertedFromValue</b> field.<br><br>This field is only returned if/when currency conversion was applied by eBay. */
	exchangeRate?: string | null;
	/** The monetary amount, in the currency specified by the <b>currency</b> field. This field is always returned with any container using <b>Amount</b> type. */
	value?: string | null;
};

/** This type is used by the <strong>evidence</strong> array that is returned in the <strong>getPaymentDispute</strong> response if one or more evidential documents are associated with the payment dispute. */
export type EbayFulfillmentDisputeEvidence = {
	/** Unique identifier of the evidential file set. Potentially, each evidential file set can have more than one file, that is why there is this file set identifier, and then an identifier for each file within this file set. */
	evidenceId?: string | null;
	/** This enumeration value shows the type of evidential file provided. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/api:EvidenceTypeEnum'>eBay API documentation</a> */
	evidenceType?: string | null;
	/** This array shows the name, ID, file type, and upload date for each provided file. */
	files?: Array<EbayFulfillmentFileInfo> | null;
	/** This array shows one or more order line items associated with the evidential document that has been provided. */
	lineItems?: Array<EbayFulfillmentOrderLineItems> | null;
	/** The timestamp in this field shows the date/time when the seller provided a requested evidential document to eBay. <br><br>The timestamps returned here use the ISO-8601 24-hour date and time format, and the time zone used is Universal Coordinated Time (UTC), also known as Greenwich Mean Time… */
	providedDate?: string | null;
	/** The timestamp in this field shows the date/time when eBay requested the evidential document from the seller in response to a payment dispute. <br><br>The timestamps returned here use the ISO-8601 24-hour date and time format, and the time zone used is Universal Coordinated Time (UTC), also known… */
	requestDate?: string | null;
	/** The timestamp in this field shows the date/time when the seller was expected to provide a requested evidential document to eBay. <br><br>The timestamps returned here use the ISO-8601 24-hour date and time format, and the time zone used is Universal Coordinated Time (UTC), also known as Greenwich… */
	respondByDate?: string | null;
	/** This array shows the shipping carrier and shipment tracking number associated with each shipment package of the order. This array is returned under the <strong>evidence</strong> container if the seller has provided shipment tracking information as evidence to support… */
	shipmentTracking?: Array<EbayFulfillmentTrackingInfo> | null;
};

/** This type defines the base response payload of the <strong>getPaymentDisputeSummaries</strong> method. Each payment dispute that matches the input criteria is returned under the <strong>paymentDisputeSummaries</strong> array. */
export type EbayFulfillmentDisputeSummaryResponse = {
	/** The URI of the <strong>getPaymentDisputeSummaries</strong> call request that produced the current page of the result set. */
	href?: string | null;
	/** This value shows the maximum number of payment disputes that will appear on one page of the result set. The <strong>limit</strong> value can be passed in as a query parameter in the request, or if it is not used, it defaults to <code>200</code>. If the value in the <strong>total</strong> field… */
	limit?: number | null;
	/** The <strong>getPaymentDisputeSummaries</strong> call URI to use if you wish to view the next page of the result set. For example, the following URI returns records 11 thru 20 from the collection of payment disputes:<br><br><code>path/payment_dispute_summary?limit=10&offset=10</code><br><br>This… */
	next?: string | null;
	/** This integer value indicates the number of payment disputes skipped before listing the first payment dispute from the result set. The <strong>offset</strong> value can be passed in as a query parameter in the request, or if it is not used, it defaults to <code>0</code> and the first payment… */
	offset?: number | null;
	/** Each payment dispute that matches the input criteria is returned under this array. If no payment disputes are found, an empty array is returned. */
	paymentDisputeSummaries?: Array<EbayFulfillmentPaymentDisputeSummary> | null;
	/** The <strong>getPaymentDisputeSummaries</strong> call URI to use if you wish to view the previous page of the result set. For example, the following URI returns records 1 thru 10 from the collection of payment… */
	prev?: string | null;
	/** This integer value is the total number of payment disputes that matched the input criteria. If the total number of entries exceeds the value that was set for <strong>limit</strong> in the request payload, you will have to make multiple API calls to see all pages of the results set. This field is… */
	total?: number | null;
};

/** This type contains information about the type and amount of tax that eBay will collect and remit to the state, province, country, or other taxing authority in the buyer's location, as required by that taxing authority.<br><br>'Collect and Remit' tax includes:<ul><li>US state-mandated sales… */
export type EbayFulfillmentEbayCollectAndRemitTax = {
	/** The monetary amount of the 'Collect and Remit' tax. This currently includes:<br><ul><li>US state-mandated sales tax</li><li>Federal and Provincial Sales Tax in Canada</li><li>'Goods and Services' tax in Canada, Australia, New Zealand, and Jersey</li><li>VAT collected for the UK, EU countries,… */
	amount?: EbayFulfillmentAmount | null;
	/** This container field describes the line-item level VAT tax details.<br> */
	ebayReference?: EbayFulfillmentEbayTaxReference | null;
	/** The type of tax and fees that eBay will collect and remit to the taxing or fee authority. See the <strong>TaxTypeEnum</strong> type definition for more information about each tax or fee type. For implementation help, refer to <a… */
	taxType?: string | null;
	/** This field indicates the collection method used to collect the 'Collect and Remit' tax for the order. This field is always returned for orders subject to 'Collect and Remit' tax, and its value is always <code>NET</code>.<br><br><span class="tablenote"><strong>Note:</strong> Although the… */
	collectionMethod?: string | null;
};

/** This type contains the breakdown of costs that are collected by eBay from the buyer. */
export type EbayFulfillmentEbayCollectedCharges = {
	/** This container consists of costs related to eBay Shipping collected by eBay from the buyer of this order. */
	ebayShipping?: EbayFulfillmentAmount | null;
	/** This array shows any charges that eBay collects from the buyer.<br><br><span class="tablenote"><strong> Note: </strong> Currently, the only supported charge type is BUYER_PROTECTION.</span> */
	charges?: Array<EbayFulfillmentCharge> | null;
};

/** This type is used to provide details about an order line item being fulfilled by eBay or an eBay fulfillment partner. */
export type EbayFulfillmentEbayFulfillmentProgram = {
	/** The value returned in this field indicates the party that is handling fulfillment of the order line item. <br><br>Valid value: <code>EBAY</code> */
	fulfilledBy?: string | null;
};

/** This type is used to provide details about an order line item being managed through eBay International Shipping. */
export type EbayFulfillmentEbayInternationalShipping = {
	/** The value returned in this field indicates the party that is responsible for managing returns of the order line item.<br><br>Valid value: <code>EBAY</code> */
	returnsManagedBy?: string | null;
};

/** This type contains information about the management of the shipping for the order. */
export type EbayFulfillmentEbayShipping = {
	/** This field contains the shipping label provider. If <code>EBAY</code>, this order is managed by eBay shipping and a free shipping label by eBay is downloadable by the seller via the eBay website. */
	shippingLabelProvidedBy?: string | null;
};

/** This type describes the VAT tax details. The eBay VAT tax type and the eBay VAT identifier number will be returned if a VAT tax is applicable for the order.<br> */
export type EbayFulfillmentEbayTaxReference = {
	/** This field value is returned to indicate the VAT tax type, which will vary by country/region. This string value will be one of the following:<ul><li><code>ABN</code>: if this string is returned, the ID in the <strong>value</strong> field is an Australia tax ID</li><li><code>DDG</code>: if this… */
	name?: string | null;
	/** The value returned in this field is the VAT identifier number (VATIN), which will vary by country/region. This field will be returned if VAT tax is applicable for the order. The <strong>name</strong> field indicates the VAT tax type, which will vary by country/region:… */
	value?: string | null;
};

export type EbayFulfillmentEbayVaultProgram = {
	/** This field specifies how an eBay vault order will be fulfilled. Supported options are:<ul><li><b>Seller to Vault</b>: the order will be shipped by the seller to an authenticator.</li><li><b>Vault to Vault</b>: the order will be shipped from an eBay vault to the buyer's vault.</li><li><b>Vault to… */
	fulfillmentType?: string | null;
};

/** This type contains a error or warning related to a call request. */
export type EbayFulfillmentError = {
	/** The context or source of this error or warning. */
	category?: string | null;
	/** The name of the domain containing the service or application. For example, <code>sell</code> is a domain. */
	domain?: string | null;
	/** A positive integer that uniquely identifies the specific error condition that occurred. Your application can use these values as error code identifiers in your customized error-handling algorithms. */
	errorId?: number | null;
	/** A list of one or more specific request elements (if any) associated with the error or warning. The format of these strings depends on the request payload format. For JSON, use JSONPath notation. */
	inputRefIds?: Array<string> | null;
	/** An expanded version of the <b>message</b> field. <br><br><b>Maximum length:</b> 200 characters */
	longMessage?: string | null;
	/** A message about the error or warning which is device agnostic and readable by end users and application developers. It explains what the error or warning is, and how to fix it (in a general sense). If applicable, the value is localized to the end user's requested locale. <br><br><b>Maximum… */
	message?: string | null;
	/** A list of one or more specific response elements (if any) associated with the error or warning. The format of these strings depends on the request payload format. For JSON, use JSONPath notation. */
	outputRefIds?: Array<string> | null;
	/** Contains a list of name-value pairs that provide additional information concerning this error or warning. Each item in the list is an input parameter that contributed to the error or warning condition. */
	parameters?: Array<EbayFulfillmentErrorParameter> | null;
	/** The name of the domain's subsystem or subdivision. For example, <code>fulfillment</code> is a subdomain in the <code>sell</code> domain. */
	subdomain?: string | null;
};

/** This type contains the name and value of an input parameter that contributed to a specific error or warning condition. */
export type EbayFulfillmentErrorParameter = {
	/** This is the name of input field that caused an issue with the call request. */
	name?: string | null;
	/** This is the actual value that was passed in for the element specified in the <strong>name</strong> field. */
	value?: string | null;
};

/** This type is used by the <strong>evidenceRequests</strong> array that is returned in the <strong>getPaymentDispute</strong> response if one or more evidential documents are being requested to help resolve the payment dispute. */
export type EbayFulfillmentEvidenceRequest = {
	/** Unique identifier of the evidential file set. Potentially, each evidential file set can have more than one file, that is why there is this file set identifier, and then an identifier for each file within this file set. */
	evidenceId?: string | null;
	/** This enumeration value shows the type of evidential document provided. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/api:EvidenceTypeEnum'>eBay API documentation</a> */
	evidenceType?: string | null;
	/** This array shows one or more order line items associated with the evidential document that has been provided. */
	lineItems?: Array<EbayFulfillmentOrderLineItems> | null;
	/** The timestamp in this field shows the date/time when eBay requested the evidential document from the seller in response to a payment dispute. <br><br>The timestamps returned here use the ISO-8601 24-hour date and time format, and the time zone used is Universal Coordinated Time (UTC), also known… */
	requestDate?: string | null;
	/** The timestamp in this field shows the date/time when the seller is expected to provide a requested evidential document to eBay. <br><br>The timestamps returned here use the ISO-8601 24-hour date and time format, and the time zone used is Universal Coordinated Time (UTC), also known as Greenwich… */
	respondByDate?: string | null;
};

/** This type contains shipping and contact information for a buyer or an eBay shipping partner. */
export type EbayFulfillmentExtendedContact = {
	/** The company name associated with the buyer or eBay shipping partner. This field is only returned if defined/applicable to the buyer or eBay shipping partner. */
	companyName?: string | null;
	/** This container shows the shipping address of the buyer or eBay shipping partner. */
	contactAddress?: EbayFulfillmentAddress | null;
	/** This field contains the email address of the buyer. This address will be returned for up to 14 days from order creation. If an order is more than 14 days old, no address is returned.<br><br><span class="tablenote"> <strong>Note:</strong> If returned, this field contains the email address of the… */
	email?: string | null;
	/** The full name of the buyer or eBay shipping partner.<br><br><span class="tablenote"><strong>Note:</strong> The <b>fullName</b> will not be returned for any order that is more than 90 days old.</span> */
	fullName?: string | null;
	/** The primary telephone number of the buyer or eBay shipping partner.<br><br><span class="tablenote"><strong>Note:</strong> The <b>primaryPhone</b> will not be returned for any order that is more than 90 days old.</span> */
	primaryPhone?: EbayFulfillmentPhoneNumber | null;
};

/** This type is used to store the unique identifier of an evidence file. Evidence files are used by seller to contest a payment dispute. */
export type EbayFulfillmentFileEvidence = {
	/** This field is used to identify the evidence file to be uploaded to the evidence set.<br><br> This file is created with the <a href="/api-docs/sell/fulfillment/resources/payment_dispute/methods/uploadEvidenceFile" target="_blank ">uploadEvidenceFile</a> method and can be retrieved using the <a… */
	fileId?: string | null;
};

/** This type is used by the <strong>files</strong> array, which shows the name, ID, file type, and upload date for each provided evidential file. */
export type EbayFulfillmentFileInfo = {
	/** The unique identifier of the evidence file. */
	fileId?: string | null;
	/** The type of file uploaded. Supported file extensions are .JPEG, .JPG, and .PNG., and maximum file size allowed is 1.5 MB. */
	fileType?: string | null;
	/** The seller-provided name of the evidence file. */
	name?: string | null;
	/** The timestamp in this field shows the date/time when the seller uploaded the evidential document to eBay. <br><br>The timestamps returned here use the ISO-8601 24-hour date and time format, and the time zone used is Universal Coordinated Time (UTC), also known as Greenwich Mean Time (GMT), or… */
	uploadedDate?: string | null;
};

/** This type contains a set of specifications for processing a fulfillment of an order, including the type of fulfillment, shipping carrier and service, addressing details, and estimated delivery window. These instructions are derived from the buyer's and seller's eBay account preferences, the… */
export type EbayFulfillmentFulfillmentStartInstruction = {
	/** This container provides information used by the installation provider concerning appointment details selected by the buyer. */
	appointment?: EbayFulfillmentAppointmentDetails | null;
	/** This field is only returned if its value is <code>true</code> and indicates that the fulfillment will be shipped via eBay's Global Shipping Program, eBay International Shipping, or the Authenticity Guarantee service program. <br><br>For more information, see the <a… */
	ebaySupportedFulfillment?: boolean | null;
	/** This container is only returned if the value of <b>ebaySupportedFulfillment</b> field is <code>true</code>. <br><br>This is the final destination address for a Global Shipping Program shipment or an eBay International Shipping shipment, which is usually the recipient's home. Sellers should not… */
	finalDestinationAddress?: EbayFulfillmentAddress | null;
	/** The enumeration value returned in this field indicates the method of fulfillment that will be used to deliver this set of line items (this package) to the buyer. This field will have a value of <code>SHIP_TO</code> if the <b>ebaySupportedFulfillment</b> field is returned with a value of… */
	fulfillmentInstructionsType?: string | null;
	/** This is the estimated latest date that the fulfillment will be completed. This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. This field is not returned ifthe value of the <b>fulfillmentInstructionsType</b> field is <code>DIGITAL</code> or… */
	maxEstimatedDeliveryDate?: string | null;
	/** This is the estimated earliest date that the fulfillment will be completed. This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. This field is not returned if the value of the <b>fulfillmentInstructionsType</b> field is <code>DIGITAL</code> or… */
	minEstimatedDeliveryDate?: string | null;
	/** This container is only returned for In-Store Pickup orders, and it indicates the specific merchant's store where the buyer will pick up the order. The In-Store Pickup feature is supported in the US, Canada, UK, Germany, and Australia marketplaces. */
	pickupStep?: EbayFulfillmentPickupStep | null;
	/** This container consists of shipping information for this fulfillment, including the shipping carrier, the shipping service option, and the shipment destination. This container is not returned if the value of the <b>fulfillmentInstructionsType</b> field is <code>DIGITAL</code>, or for In-Store… */
	shippingStep?: EbayFulfillmentShippingStep | null;
};

/** This type contains information about a digital gift card line item that was purchased as a gift and sent to the recipient by email.<br><br><span class="tablenote"><strong>Note:</strong> <b>GiftDetails</b> will not be returned for any order that is more than 90 days old.</span> */
export type EbayFulfillmentGiftDetails = {
	/** This field contains the gift message from the buyer to the gift recipient. This field is only returned if the buyer of the gift included a message for the gift.<br><br><span class="tablenote"><strong>Note:</strong> The <b>message</b> will not be returned for any order that is more than 90 days… */
	message?: string | null;
	/** The email address of the gift recipient. The seller will send the digital gift card to this email address.<br><br><span class="tablenote"><strong>Note:</strong> The <b>recipientEmail</b> will not be returned for any order that is more than 90 days old.</span> */
	recipientEmail?: string | null;
	/** The name of the buyer, which will appear on the email that is sent to the gift recipient.<br><br><span class="tablenote"><strong>Note:</strong> The <b>senderName</b> will not be returned for any order that is more than 90 days old.</span> */
	senderName?: string | null;
};

/** This container is returned if the buyer is returning one or more line items in an order that is associated with the payment dispute, and that buyer has provided return shipping tracking information and/or a note about the return. */
export type EbayFulfillmentInfoFromBuyer = {
	/** When the value of this field is <code>true</code> it indicates that the buyer's note regarding the payment dispute (i.e., the <b>buyerProvided.note</b> field,) is on hold. When this is the case, the <b>buyerProvided.note</b> field will not be returned.<br><br>When the value of this field is… */
	contentOnHold?: boolean | null;
	/** This field shows any note that was left by the buyer in regard to the dispute. */
	note?: string | null;
	/** This array shows shipment tracking information for one or more shipping packages being returned to the buyer after a payment dispute. */
	returnShipmentTracking?: Array<EbayFulfillmentTrackingInfo> | null;
};

/** This type describes the physical location of an order. */
export type EbayFulfillmentItemLocation = {
	/** The two-letter <a href="https://www.iso.org/iso-3166-country-codes.html " title="https://www.iso.org " target="_blank">ISO 3166</a> code representing the country of the address. For implementation help, refer to <a… */
	countryCode?: string | null;
	/** Indicates the geographical location of the item (along with the values in the <strong>countryCode</strong> and <b>postalCode</b> fields).<br><br><span class="tablenote"><b>Note:</b> If the item is shipped from a fulfillment center location through the Multi-Warehouse Program, this field will… */
	location?: string | null;
	/** The postal code of the address. */
	postalCode?: string | null;
};

/** This type contains the details of each line item in an order. */
export type EbayFulfillmentLineItem = {
	/** This array contains information about one or more sales promotions or discounts applied to the line item. It is always returned, but will be returned as an empty array if no special sales promotions or discounts apply to the order line item. */
	appliedPromotions?: Array<EbayFulfillmentAppliedPromotion> | null;
	/** This array is only returned for a Parts & Accessory item, and identifies the buyer's motor vehicle that is compatible with the part or accessory. */
	compatibilityProperties?: Array<EbayFulfillmentProperty> | null;
	/** This container consists of a breakdown of all costs associated with the fulfillment of the line item. */
	deliveryCost?: EbayFulfillmentDeliveryCost | null;
	/** The cost of the line item after applying any discounts. This container is only returned if the order line item was discounted through a promotion. */
	discountedLineItemCost?: EbayFulfillmentAmount | null;
	/** This container will be returned if the order line item is subject to a 'Collect and Remit' tax that eBay will collect and remit to the proper taxing authority on the buyer's behalf.<br><br>'Collect and Remit' tax includes:<ul><li>US state-mandated sales tax</li><li>Federal and Provincial Sales… */
	ebayCollectAndRemitTaxes?: Array<EbayFulfillmentEbayCollectAndRemitTax> | null;
	/** This container consists of a breakdown of costs that are collected by eBay from the buyer for this order. <br><br><span class="tablenote"><strong>Note:</strong> Currently, this container is returned only if eBay is directly charging the buyer for eBay shipping.</span> */
	ebayCollectedCharges?: EbayFulfillmentEbayCollectedCharges | null;
	/** This container consists of information that is needed by the seller to send a digital gift card to the buyer, or recipient of the digital gift card. This container is only returned and applicable for digital gift card line items. */
	giftDetails?: EbayFulfillmentGiftDetails | null;
	/** This container field describes the physical location of the order line item.<br><br><span class="tablenote"><b>Note:</b> If the item is shipped from a fulfillment center location through the Multi-Warehouse Program, this container will return the location details of the fulfillment center… */
	itemLocation?: EbayFulfillmentItemLocation | null;
	/** The eBay-generated legacy listing item ID of the listing. Note that the unique identifier of a listing in REST-based APIs is called the <strong>listingId</strong> instead. */
	legacyItemId?: string | null;
	/** The unique identifier of a single variation within a multiple-variation listing. This field is only returned if the line item purchased was from a multiple-variation listing. */
	legacyVariationId?: string | null;
	/** The selling price of the line item before applying any discounts. The value of this field is calculated by multiplying the single unit price by the number of units purchased (value of the <b>quantity</b> field). */
	lineItemCost?: EbayFulfillmentAmount | null;
	/** This container consists of information related to shipping dates and expectations, including the 'ship-by date' and expected delivery windows that are based on the seller's stated handling time and the shipping service option that will be used. These fields provide guidance on making sure… */
	lineItemFulfillmentInstructions?: EbayFulfillmentLineItemFulfillmentInstructions | null;
	/** This enumeration value indicates the current fulfillment status of the line item. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/sel:LineItemFulfillmentStatusEnum'>eBay API documentation</a> */
	lineItemFulfillmentStatus?: string | null;
	/** This is the unique identifier of an eBay order line item. This field is created as soon as there is a commitment to buy from the seller. */
	lineItemId?: string | null;
	/** An array of one or more line items related to the corresponding order, but not a part of that order. Details include the order ID, line item ID, and title of the linked line item, the seller of that item, item specifics, estimated delivery times, and shipment tracking (if available). */
	linkedOrderLineItems?: Array<EbayFulfillmentLinkedOrderLineItem> | null;
	/** The unique identifier of the eBay marketplace where the line item was listed. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/ba:MarketplaceIdEnum'>eBay API documentation</a> */
	listingMarketplaceId?: string | null;
	/** Contains information about the eBay programs, if any, under which the line item was listed. */
	properties?: EbayFulfillmentLineItemProperties | null;
	/** The unique identifier of the eBay marketplace where the line item was listed. Often, the <strong>listingMarketplaceId</strong> and the <strong>purchaseMarketplaceId</strong> identifier are the same, but there are occasions when an item will surface on multiple eBay marketplaces. For… */
	purchaseMarketplaceId?: string | null;
	/** The number of units of the line item in the order. These are represented as a group by a single <b>lineItemId</b>. */
	quantity?: number | null;
	/** This array is always returned, but is returned as an empty array unless the seller has submitted a partial or full refund to the buyer for the order. If a refund has occurred, the refund amount and refund date will be shown for each refund. */
	refunds?: Array<EbayFulfillmentLineItemRefund> | null;
	/** Seller-defined Stock-Keeping Unit (SKU). This inventory identifier must be unique within the seller's eBay inventory. SKUs are optional when listing in the legacy/Trading API system, but SKUs are required when listing items through the Inventory API model. */
	sku?: string | null;
	/** The eBay listing type of the line item. The most common listing types are <code>AUCTION</code> and <code>FIXED_PRICE</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/sel:SoldFormatEnum'>eBay API documentation</a> */
	soldFormat?: string | null;
	/** Contains a list of taxes applied to the line item, if any. This array is always returned, but will be returned as empty if no taxes are applicable to the line item. */
	taxes?: Array<EbayFulfillmentTax> | null;
	/** The title of the listing.<br><br><span class="tablenote"><b>Note:</b> The Item ID value for the listing will be returned in this field instead of the actual title if this particular listing is on-hold due to an eBay policy violation.</span> */
	title?: string | null;
	/** This is the total price that the buyer must pay for the line item after all costs (item cost, delivery cost, taxes,) are added, minus any discounts and/or promotions.<br><br><span class="tablenote"><strong>Note:</strong> For orders that are subject to 'eBay Collect and Remit' tax, the 'Collect… */
	total?: EbayFulfillmentAmount | null;
	/** An array of aspect name-value pairs that identifies the specific variation of a multi-variation listing. This array can contain multiple name-value pairs, such as <code>color:blue</code> and <code>size:large</code>, and will only be returned for orders created from a multiple-variation listing. */
	variationAspects?: Array<EbayFulfillmentNameValuePair> | null;
};

/** This type contains the specifications for processing the fulfillment of a line item, including the handling window and the delivery window. These fields provide guidance for <i>eBay Guaranteed Delivery</i> as well as for non-guaranteed delivery. */
export type EbayFulfillmentLineItemFulfillmentInstructions = {
	/** Although this field is still returned, it can be ignored since eBay Guaranteed Delivery is no longer a supported feature on any marketplace. This field may get removed from the schema in the future. */
	guaranteedDelivery?: boolean | null;
	/** The estimated latest date and time that the buyer can expect to receive the line item based on the seller's stated handling time and the transit times of the available shipping service options. The seller must pay extra attention to this date, as a failure to deliver by this date/time can result… */
	maxEstimatedDeliveryDate?: string | null;
	/** The estimated earliest date and time that the buyer can expect to receive the line item based on the seller's stated handling time and the transit times of the available shipping service options.<br><br><span class="tablenote"><strong>Note:</strong> This timestamp is in ISO 8601 format, which… */
	minEstimatedDeliveryDate?: string | null;
	/** The latest date and time by which the seller should ship line item in order to meet the expected delivery window. This timestamp will be set by eBay based on time of purchase and the seller's stated handling time. The seller must pay extra attention to this date, as a failure to physically ship… */
	shipByDate?: string | null;
};

/** This type contains information about the eBay programs under which a line item was listed and sold. */
export type EbayFulfillmentLineItemProperties = {
	/** A value of <code>true</code> indicates that the line item is covered by eBay's Buyer Protection program. */
	buyerProtection?: boolean | null;
	/** This field is only returned if <code>true</code> and indicates that the purchase occurred by the buyer and seller mutually agreeing on a Best Offer amount. The Best Offer feature can be set up for any listing type, but if this feature is set up for an auction listing, it will no longer be… */
	fromBestOffer?: boolean | null;
	/** This field is only returned if <code>true</code> and indicates that the line item was sold as a result of a seller's ad campaign. */
	soldViaAdCampaign?: boolean | null;
};

/** This type identifies the line item and quantity of that line item that comprises one fulfillment, such as a shipping package. */
export type EbayFulfillmentLineItemReference = {
	/** This is the unique identifier of the eBay order line item that is part of the shipping fulfillment.<br><br>Line item Ids can be found in the lineItems.<b>lineItemId</b> field of the <a href="/api-docs/sell/fulfillment/resources/order/methods/getOrders" target="_blank">getOrders</a> response. */
	lineItemId?: string | null;
	/** This is the number of lineItems associated with the <a href="#request.trackingNumber">trackingNumber</a> specified by the seller. This must be a whole number greater than zero (0).<br><br><b>Default:</b> 1 */
	quantity?: number | null;
};

/** This type contains refund information for a line item. */
export type EbayFulfillmentLineItemRefund = {
	/** This field shows the refund amount for a line item. This field is only returned if the buyer is due a refund for the line item.<br><br><span class="tablenote"><b>Note:</b> The refund amount shown is the seller's <i><b>net amount</b></i> received from the sale/transaction. eBay-collected tax will… */
	amount?: EbayFulfillmentAmount | null;
	/** The date and time that the refund was issued for the line item. This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. This field is not returned until the refund has been issued. <br><br><b>Format:</b>… */
	refundDate?: string | null;
	/** Unique identifier of a refund that was initiated for an order's line item through the <b>issueRefund</b> method. If the <b>issueRefund</b> method was used to issue a refund at the order level, this identifier is returned at the order level instead (<b>paymentSummary.refunds.refundId</b>… */
	refundId?: string | null;
	/** This field is reserved for internal or future use. */
	refundReferenceId?: string | null;
};

/** This type contains data on a line item that is related to, but not a part of the order. */
export type EbayFulfillmentLinkedOrderLineItem = {
	/** This array contains the complete set of items aspects for the linked line item. For example:<br><pre>"lineItemAspects": [<br> {<br> "name": "Tire Type",<br> "value": "All Season"<br> },<br><br> ...<br> <br> {<br> "name": "Car Type",<br> "value": "Performance"<br> }<br>]</pre><span… */
	lineItemAspects?: Array<EbayFulfillmentNameValuePair> | null;
	/** The unique identifier of the linked order line item. */
	lineItemId?: string | null;
	/** The end of the date range in which the linked line item is expected to be delivered to the shipping address. */
	maxEstimatedDeliveryDate?: string | null;
	/** The beginning of the date range in which the linked line item is expected to be delivered to the shipping address. */
	minEstimatedDeliveryDate?: string | null;
	/** The unique identifier of the order to which the linked line item belongs. */
	orderId?: string | null;
	/** The eBay user ID of the seller who sold the linked line item. For example, the user ID of the tire seller. */
	sellerId?: string | null;
	/** An array containing any shipment tracking information available for the linked line item. */
	shipments?: Array<EbayFulfillmentTrackingInfo> | null;
	/** The listing title of the linked line item.<br><br><span class="tablenote"><b>Note:</b> The Item ID value for the listing will be returned in this field instead of the actual title if this particular listing is on-hold due to an eBay policy violation.</span> */
	title?: string | null;
};

/** This type is used to provide details about one or more monetary transactions that occur as part of a payment dispute. */
export type EbayFulfillmentMonetaryTransaction = {
	/** This timestamp indicates when the monetary transaction occurred. A date is returned for all monetary transactions.<br><br> The following format is used: <code>YYYY-MM-DDTHH:MM:SS.SSSZ</code>. For example, <code>2015-08-04T19:09:02.768Z</code>. */
	date?: string | null;
	/** This enumeration value indicates whether the monetary transaction is a charge or a credit to the seller. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/api:MonetaryTransactionTypeEnum'>eBay API documentation</a> */
	type?: string | null;
	/** This enumeration value indicates the reason for the monetary transaction. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/api:MonetaryTransactionReasonEnum'>eBay API documentation</a> */
	reason?: string | null;
	/** The amount involved in the monetary transaction. For active cross-border trade orders, the currency conversion and <b>exchangeRate</b> fields will be displayed as well. */
	amount?: EbayFulfillmentDisputeAmount | null;
};

/** This type contains the name-value specifics of a multi-variation listing (<b>variationAspects</b>) or the name-value specifics for all item aspects of a linked line item (<b>linkedOrderLineItems</b>). */
export type EbayFulfillmentNameValuePair = {
	/** The text representing the name of the aspect for the name-value pair. For example, <code>color</code>, or <code>Tire Type</code>. */
	name?: string | null;
	/** The value of the aspect for the name-value pair. For example, <code>red</code>, or <code>All Season</code>. */
	value?: string | null;
};

/** This type contains the details of an order, including information about the buyer, order history, shipping fulfillments, line items, costs, payments, and order fulfillment status. */
export type EbayFulfillmentOrder = {
	/** This container consists of information about the order's buyer. At this time, only the buyer's eBay user ID is returned, but it's possible that more buyer information can be added to this container in the future. */
	buyer?: EbayFulfillmentBuyer | null;
	/** This field contains any comments that the buyer left for the seller about the order during checkout process. This field is only returned if a buyer left comments at checkout time. */
	buyerCheckoutNotes?: string | null;
	/** This container consists of order cancellation information if a cancel request has been made. This container is always returned, and if no cancel request has been made, the <strong>cancelState</strong> field is returned with a value of <code>NONE_REQUESTED</code>, and an empty… */
	cancelStatus?: EbayFulfillmentCancelStatus | null;
	/** The date and time that the order was created. This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. <br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code> <br><b>Example:</b> <code>2015-08-04T19:09:02.768Z</code> */
	creationDate?: string | null;
	/** This field is only returned if <code>true</code>, and indicates that eBay will collect tax (US state-mandated sales tax, Federal and Provincial Sales Tax in Canada, 'Goods and Services' tax in Canada, Australia, and New Zealand, and VAT collected for UK and EU countries,) for at least one line… */
	ebayCollectAndRemitTax?: boolean | null;
	/** This array contains a list of one or more <strong>getShippingFulfillment</strong> call URIs that can be used to retrieve shipping fulfillments that have been set up for the order. */
	fulfillmentHrefs?: Array<string> | null;
	/** This container consists of a set of specifications for fulfilling the order, including the type of fulfillment, shipping carrier and service, shipping address, and estimated delivery window. These instructions are derived from the buyer's and seller's eBay account preferences, the listing… */
	fulfillmentStartInstructions?: Array<EbayFulfillmentFulfillmentStartInstruction> | null;
	/** The date and time that the order was last modified. This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. <br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code> <br><b>Example:</b> <code>2015-08-04T19:09:02.768Z</code> */
	lastModifiedDate?: string | null;
	/** This array contains the details for all line items that comprise the order. */
	lineItems?: Array<EbayFulfillmentLineItem> | null;
	/** The degree to which fulfillment of the order is complete. See the <strong>OrderFulfillmentStatus</strong> type definition for more information about each possible fulfillment state. For implementation help, refer to <a… */
	orderFulfillmentStatus?: string | null;
	/** The unique identifier of the order. This field is always returned. */
	orderId?: string | null;
	/** The enumeration value returned in this field indicates the current payment status of an order, or in case of a refund request, the current status of the refund. See the <strong>OrderPaymentStatusEnum</strong> type definition for more information about each possible payment/refund state. For… */
	orderPaymentStatus?: string | null;
	/** This container consists of detailed payment information for the order, including buyer payment for the order, refund information (if applicable), and seller payment holds (if applicable). */
	paymentSummary?: EbayFulfillmentPaymentSummary | null;
	/** This container consists of a summary of cumulative costs and charges for all line items of an order, including item price, price adjustments, sales taxes, delivery costs, and order discounts. */
	pricingSummary?: EbayFulfillmentPricingSummary | null;
	/** This container is returned for orders that are eligible for eBay's Authenticity Guarantee service. The seller ships Authenticity Guarantee service items to the authentication partner instead of the buyer. The authenticator address is found in the… */
	program?: EbayFulfillmentProgram | null;
	/** An eBay-generated identifier that is used to identify and manage orders through the Selling Manager and Selling Manager Pro tools. This order identifier can also be found on the Orders grid page and in the Sales Record pages in Seller Hub. A <strong>salesRecordReference</strong> number is only… */
	salesRecordReference?: string | null;
	/** The unique eBay user ID of the seller who sold the order. */
	sellerId?: string | null;
	/** This is the cumulative base amount used to calculate the final value fees for each order. The final value fees are deducted from the seller payout associated with the order. Final value fees are calculated as a percentage of order cost (item cost + shipping cost) and the percentage rate can vary… */
	totalFeeBasisAmount?: EbayFulfillmentAmount | null;
	/** This is the cumulative fees accrued for the order and deducted from the seller payout. */
	totalMarketplaceFee?: EbayFulfillmentAmount | null;
};

/** This type is used by the <strong>lineItems</strong> array that is used to identify one or more line items in the order with the payment dispute. */
export type EbayFulfillmentOrderLineItems = {
	/** The unique identifier of the eBay listing associated with the order. */
	itemId?: string | null;
	/** The unique identifier of the line item within the order. */
	lineItemId?: string | null;
};

/** This type contains information about a refund issued for an order. This does not include line item level refunds. */
export type EbayFulfillmentOrderRefund = {
	/** This field shows the refund amount for an order. This container is always returned for each refund.<br><br><span class="tablenote"><b>Note:</b> The refund amount shown is the seller's <i><b>net amount</b></i> received from the sale/transaction. eBay-collected tax will not be included in this… */
	amount?: EbayFulfillmentAmount | null;
	/** The date and time that the refund was issued. This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. This field is not returned until the refund has been issued. <br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code>… */
	refundDate?: string | null;
	/** Unique identifier of a refund that was initiated for an order through the <b>issueRefund</b> method. If the <b>issueRefund</b> method was used to issue one or more refunds at the line item level, these refund identifiers are returned at the line item level instead… */
	refundId?: string | null;
	/** The eBay-generated unique identifier for the refund. This field is not returned until the refund has been issued. */
	refundReferenceId?: string | null;
	/** This enumeration value indicates the current status of the refund to the buyer. This container is always returned for each refund. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/sel:RefundStatusEnum'>eBay API documentation</a> */
	refundStatus?: string | null;
};

/** This type contains the specifications for the collection of orders that match the search or filter criteria of a <b>getOrders</b> call. The collection is grouped into a result set, and based on the query parameters that are set (including the <strong>limit</strong> and <strong>offset</strong>… */
export type EbayFulfillmentOrderSearchPagedCollection = {
	/** The URI of the <b>getOrders</b> call request that produced the current page of the result set. */
	href?: string | null;
	/** The maximum number of orders returned per page of the result set. The <strong>limit</strong> value can be passed in as a query parameter, or if omitted, its value defaults to <code>50</code>. <br><br><span class="tablenote"><strong>Note:</strong> If this is the last or only page of the result… */
	limit?: number | null;
	/** The <b>getOrders</b> call URI to use if you wish to view the next page of the result set. For example, the following URI returns records 41 thru 50 from the collection of orders: <br><br><code><i>path</i>/order?limit=10&offset=40 </code><br><br>This field is only returned if there is a next page… */
	next?: string | null;
	/** The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter. <p class="tablenote"><strong>Note: </strong>The items in a paginated result set use a zero-based list where the first item in the… */
	offset?: number | null;
	/** This array contains one or more orders that are part of the current result set, that is controlled by the input criteria. The details of each order include information about the buyer, order history, shipping fulfillments, line items, costs, payments, and order fulfillment status. <br><br>By… */
	orders?: Array<EbayFulfillmentOrder> | null;
	/** The <b>getOrders</b> call URI for the previous result set. For example, the following URI returns orders 21 thru 30 from the collection of orders: <br><br><code><i>path</i>/order?limit=10&offset=20</code><br><br>This field is only returned if there is a previous page of results to view based on… */
	prev?: string | null;
	/** The total number of orders in the results set based on the current input criteria.<br><br><span class="tablenote"><strong>Note:</strong> If no orders are found, this field is returned with a value of <code>0</code>.</span> */
	total?: number | null;
	/** This array is returned if one or more errors or warnings occur with the call request. */
	warnings?: Array<EbayFulfillmentError> | null;
};

/** This type is used to provide details about the seller payments for an order. */
export type EbayFulfillmentPayment = {
	/** The amount that seller receives for the order via the payment method mentioned in <strong>Payment.paymentMethod</strong>.<br><br><span class="tablenote"><strong>Note:</strong> For orders that are subject to 'eBay Collect and Remit' tax, which includes US state-mandated sales tax, Federal and… */
	amount?: EbayFulfillmentAmount | null;
	/** The date and time that the payment was received by the seller. This field will not be returned if buyer has yet to pay for the order. This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. <br><br><b>Format:</b>… */
	paymentDate?: string | null;
	/** This container is only returned if eBay is temporarily holding the seller's funds for the order. If a payment hold has been placed on the order, this container includes the reason for the payment hold, the expected release date of the funds into the seller's account, the current state of the… */
	paymentHolds?: Array<EbayFulfillmentPaymentHold> | null;
	/** The payment method used to pay for the order. See the <strong>PaymentMethodTypeEnum</strong> type for more information on the payment methods. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/sel:PaymentMethodTypeEnum'>eBay API documentation</a> */
	paymentMethod?: string | null;
	/** This field is only returned if payment has been made by the buyer, and the <strong>paymentMethod</strong> is <code>ESCROW</code>. This field contains a special ID for ESCROW. */
	paymentReferenceId?: string | null;
	/** The enumeration value returned in this field indicates the status of the payment for the order. See the <strong>PaymentStatusEnum</strong> type definition for more information on the possible payment states. For implementation help, refer to <a… */
	paymentStatus?: string | null;
};

/** This type is used by the base response of the <strong>getPaymentDispute</strong> method. The <strong>getPaymentDispute</strong> method retrieves detailed information on a specific payment dispute. */
export type EbayFulfillmentPaymentDispute = {
	/** This container shows the dollar value associated with the payment dispute in the currency used by the seller's marketplace. */
	amount?: EbayFulfillmentSimpleAmount | null;
	/** The value(s) returned in this array indicate the choices that the seller has when responding to the payment dispute. Once the seller has responded to the payment dispute, this field will no longer be shown, and instead, the <strong>sellerResponse</strong> field will show the decision that the… */
	availableChoices?: Array<string> | null;
	/** This container is returned if the buyer is returning one or more line items in an order that is associated with the payment dispute, and that buyer has provided return shipping tracking information and/or a note about the return. */
	buyerProvided?: EbayFulfillmentInfoFromBuyer | null;
	/** This is the eBay user ID of the buyer that initiated the payment dispute. */
	buyerUsername?: string | null;
	/** The timestamp in this field shows the date/time when the payment dispute was closed, so this field is only returned for payment disputes in the <code>CLOSED</code> state.<br><br>The timestamps returned here use the ISO-8601 24-hour date and time format, and the time zone used is Universal… */
	closedDate?: string | null;
	/** This container shows any evidence that has been provided by the seller to contest the payment dispute. Evidence may include shipment tracking information, proof of authentication documentation, image(s) to proof that an item is as described, or financial documentation/invoice.<br><br>This… */
	evidence?: Array<EbayFulfillmentDisputeEvidence> | null;
	/** This container is returned if one or more evidence documents are being requested from the seller. */
	evidenceRequests?: Array<EbayFulfillmentEvidenceRequest> | null;
	/** This array is used to identify one or more order line items associated with the payment dispute. There will always be at least one <b>itemId</b>/<b>lineItemId</b> pair returned in this array. */
	lineItems?: Array<EbayFulfillmentOrderLineItems> | null;
	/** This array provide details about one or more monetary transactions that occur as part of a payment dispute. This array is only returned once one or more monetary transacations occur with a payment dispute. */
	monetaryTransactions?: Array<EbayFulfillmentMonetaryTransaction> | null;
	/** This field shows information that the seller provides about the dispute, such as the basis for the dispute, any relevant evidence, tracking numbers, and so forth.<br><br>This field is limited to 1000 characters. */
	note?: string | null;
	/** The timestamp in this field shows the date/time when the payment dispute was opened. This field is returned for payment disputes in all states.<br><br>The timestamps returned here use the ISO-8601 24-hour date and time format, and the time zone used is Universal Coordinated Time (UTC), also… */
	openDate?: string | null;
	/** This is the unique identifier of the order involved in the payment dispute. */
	orderId?: string | null;
	/** This is the unique identifier of the payment dispute. This is the same identifier that is passed in to the call URI. This identifier is automatically created by eBay once the payment dispute comes into the eBay system. */
	paymentDisputeId?: string | null;
	/** The enumeration value in this field gives the current status of the payment dispute. The status of a payment dispute partially determines other fields that are returned in the response. For implementation help, refer to <a… */
	paymentDisputeStatus?: string | null;
	/** The enumeration value in this field gives the reason why the buyer initiated the payment dispute. See <strong>DisputeReasonEnum</strong> type for a description of the supported reasons that buyers can give for initiating a payment dispute. For implementation help, refer to <a… */
	reason?: string | null;
	/** This container gives details about a payment dispute that has been resolved. This container is only returned for resolved/closed payment disputes. */
	resolution?: EbayFulfillmentPaymentDisputeOutcomeDetail | null;
	/** The timestamp in this field shows the date/time when the seller must response to a payment dispute, so this field is only returned for payment disputes in the <code>ACTION_NEEDED</code> state. For payment disputes that currently require action by the seller, that same seller should look at the… */
	respondByDate?: string | null;
	/** This container gives the address where the order will be returned to. This container is returned if the seller is accepting the payment dispute and will issue a refund to the buyer once the item is returned to this address. */
	returnAddress?: EbayFulfillmentReturnAddress | null;
	/** This integer value indicates the revision number of the payment dispute. Each time an action is taken against a payment dispute, this integer value increases by 1. */
	revision?: number | null;
	/** The enumeration value returned in this field indicates how the seller has responded to the payment dispute. The seller has the option of accepting the payment dispute and agreeing to issue a refund, accepting the payment dispute and agreeing to issue a refund as long as the buyer returns the… */
	sellerResponse?: string | null;
};

/** This type is used by each recorded activity on a payment dispute, from creation to resolution. */
export type EbayFulfillmentPaymentDisputeActivity = {
	/** The timestamp in this field shows the date/time of the payment dispute activity.<br><br>The timestamps returned here use the ISO-8601 24-hour date and time format, and the time zone used is Universal Coordinated Time (UTC), also known as Greenwich Mean Time (GMT), or Zulu. The ISO-8601 format… */
	activityDate?: string | null;
	/** This enumeration value indicates the type of activity that occured on the payment dispute. For example, a value of <code>DISPUTE_OPENED</code> is returned when a payment disute is first created, a value indicating the seller's decision on the dispute, such as <code>SELLER_CONTEST</code>, is… */
	activityType?: string | null;
	/** This enumeration value indicates the actor that performed the action. Possible values include the <code>BUYER</code>, <code>SELLER</code>, <code>CS_AGENT</code> (eBay customer service), or <code>SYSTEM</code>. For implementation help, refer to <a… */
	actor?: string | null;
};

/** This type is used by the base response of the <strong>getActivities</strong> method, and includes a log of all activities of a payment dispute, from creation to resolution. */
export type EbayFulfillmentPaymentDisputeActivityHistory = {
	/** This array holds all activities of a payment dispute, from creation to resolution. For each activity, the activity type, the actor, and a timestamp is shown. The <strong>getActivities</strong> response is dynamic, and grows with each recorded activity. */
	activity?: Array<EbayFulfillmentPaymentDisputeActivity> | null;
};

/** This type is used by the <strong>resolution</strong> container that is returned for payment disputes that have been resolved. */
export type EbayFulfillmentPaymentDisputeOutcomeDetail = {
	/** This container will show the dollar value of any fees associated with the payment dispute. This container is only returned if there are fees associated with the payment dispute. */
	fees?: EbayFulfillmentSimpleAmount | null;
	/** This container shows the amount of money that the seller is protected against in a payment dispute under eBay's seller protection policy. */
	protectedAmount?: EbayFulfillmentSimpleAmount | null;
	/** This enumeration value indicates if the seller is fully protected, partially protected, or not protected by eBay for the payment dispute. This field is always returned once the payment dispute is resolved. For implementation help, refer to <a… */
	protectionStatus?: string | null;
	/** The enumeration value returned in this field indicates the outcome of the payment dispute for the seller. This field is always returned once the payment dispute is resolved. For implementation help, refer to <a… */
	reasonForClosure?: string | null;
	/** This container shows the dollar amount being recouped from the seller. This container is empty if the seller wins the payment dispute or if the seller is fully protected by eBay's seller protection policy. */
	recoupAmount?: EbayFulfillmentSimpleAmount | null;
	/** This container shows the amount of money in selling fee credits due back to the seller after a payment dispute is settled. */
	totalFeeCredit?: EbayFulfillmentSimpleAmount | null;
};

/** This type is used by each payment dispute that is returned with the <strong>getPaymentDisputeSummaries</strong> method. */
export type EbayFulfillmentPaymentDisputeSummary = {
	/** This container shows the dollar value associated with the payment dispute in the currency used by the seller's marketplace. This container is returned for all payment disputes returned in the response. */
	amount?: EbayFulfillmentSimpleAmount | null;
	/** This is the buyer's eBay user ID. This field is returned for all payment disputes returned in the response. */
	buyerUsername?: string | null;
	/** The timestamp in this field shows the date/time when the payment dispute was closed, so this field is only returned for payment disputes in the <code>CLOSED</code> state.<br><br>The timestamps returned here use the ISO-8601 24-hour date and time format, and the time zone used is Universal… */
	closedDate?: string | null;
	/** The timestamp in this field shows the date/time when the payment dispute was opened. This field is returned for payment disputes in all states.<br><br>The timestamps returned here use the ISO-8601 24-hour date and time format, and the time zone used is Universal Coordinated Time (UTC), also… */
	openDate?: string | null;
	/** This is the unique identifier of the order involved in the payment dispute. */
	orderId?: string | null;
	/** This is the unique identifier of the payment dispute. This identifier is automatically created by eBay once the payment dispute comes into the eBay system. This identifier is passed in at the end of the <strong>getPaymentDispute</strong> call URI to retrieve a specific payment dispute. The… */
	paymentDisputeId?: string | null;
	/** The enumeration value in this field gives the current status of the payment dispute. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/api:DisputeStateEnum'>eBay API documentation</a> */
	paymentDisputeStatus?: string | null;
	/** The enumeration value in this field gives the reason why the buyer initiated the payment dispute. See <strong>DisputeReasonEnum</strong> type for a description of the supported reasons that buyers can give for initiating a payment dispute. For implementation help, refer to <a… */
	reason?: string | null;
	/** The timestamp in this field shows the date/time when the seller must response to a payment dispute, so this field is only returned for payment disputes in the <code>ACTION_NEEDED</code> state. For payment disputes that require action by the seller, that same seller must call… */
	respondByDate?: string | null;
};

/** This type contains information about a hold placed on a payment to a seller for an order, including the reason why the buyer's payment for the order is being held, the expected release date of the funds into the seller's account, the current state of the hold, and the actual release date if the… */
export type EbayFulfillmentPaymentHold = {
	/** The date and time that the payment being held is expected to be released to the seller. This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. This field will be returned if known by eBay. <br><br><b>Format:</b>… */
	expectedReleaseDate?: string | null;
	/** The monetary amount of the payment being held. This field is always returned with the <strong>paymentHolds</strong> array. */
	holdAmount?: EbayFulfillmentAmount | null;
	/** The reason that the payment is being held. A seller's payment may be held for a number of reasons, including when the seller is new, the seller's level is below standard, or if a return case or 'Significantly not as described' case is pending against the seller. This field is always returned… */
	holdReason?: string | null;
	/** The current stage or condition of the hold. This field is always returned with the <strong>paymentHolds</strong> array.<br><br><b>Applicable… */
	holdState?: string | null;
	/** The date and time that the payment being held was actually released to the seller. This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. This field is not returned until the seller's payment is actually released into the seller's… */
	releaseDate?: string | null;
	/** A list of one or more possible actions that the seller can take to expedite the release of the payment hold. */
	sellerActionsToRelease?: Array<EbayFulfillmentSellerActionsToRelease> | null;
};

/** This type contains information about the various monetary exchanges that apply to the net balance due for the order. */
export type EbayFulfillmentPaymentSummary = {
	/** This array consists of payment information for the order, including payment status, payment method, payment amount, and payment date. This array is always returned, although some of the fields under this container will not be returned until payment has been made. */
	payments?: Array<EbayFulfillmentPayment> | null;
	/** This array is always returned, but is returned as an empty array unless the seller has submitted a partial or full refund to the buyer for the order. If a refund has occurred, the refund amount and refund date will be shown for each refund. */
	refunds?: Array<EbayFulfillmentOrderRefund> | null;
	/** This is the total price that the seller receives for the entire order after all costs (item cost, delivery cost, taxes) are added for all line items, minus any discounts and/or promotions for any of the line items. Note that this value is subject to change before payment is actually made by the… */
	totalDueSeller?: EbayFulfillmentAmount | null;
};

/** This type is used by the <strong>returnAddress</strong field that is used by the payment dispute methods. If a buyer is returning the item (under payment dispute) to the seller, a primary phone number for the seller must be provided. */
export type EbayFulfillmentPhone = {
	/** The two-letter, <a href="https://www.iso.org/iso-3166-country-codes.html " target="_blank">ISO 3166</a> code associated with the seller's phone number. This field is needed if the buyer is located in a different country than the seller. It is also OK to provide if the buyer and seller are both… */
	countryCode?: string | null;
	/** The seller's primary phone number associated with the return address. When this number is provided in a <strong>contestPaymentDispute</strong> or <strong>contestPaymentDispute</strong> method, it is provided as one continuous numeric string, including the area code. So, if the phone number's… */
	number?: string | null;
};

/** This type contains a string field representing a telephone number. */
export type EbayFulfillmentPhoneNumber = {
	/** The primary telephone number for the shipping recipient. */
	phoneNumber?: string | null;
};

/** This type is used to indicate the merchant's store where the buyer will pickup their In-Store Pickup order. The <b>pickupStep</b> container is only returned for In-Store Pickup orders. The In-Store Pickup feature is supported in the US, Canada, UK, Germany, and Australia marketplaces. */
export type EbayFulfillmentPickupStep = {
	/** A merchant-defined unique identifier of the merchant's store where the buyer will pick up their In-Store Pickup order.<br><br> This field is always returned with the <b>pickupStep</b> container. */
	merchantLocationKey?: string | null;
};

/** This type is used to provide the status and outcome of an order line item going through the Authenticity Guarantee verification process. */
export type EbayFulfillmentPostSaleAuthenticationProgram = {
	/** This field indicates the result of the authenticity verification inspection on an order line item. This field is not returned when the status value of the order line item is <code>PENDING</code> or <code>PASSED</code>. The possible values returned here are <code>NOT_AUTHENTIC</code>,… */
	outcomeReason?: string | null;
	/** The value in this field indicates whether the order line item has passed or failed the authenticity verification inspection, or if the inspection and/or results are still pending. The possible values returned here are <code>PENDING</code>, <code>PASSED</code>, <code>FAILED</code>, or… */
	status?: string | null;
};

/** This type contains a summary of cumulative costs and charges for all line items of an order, including item price, price adjustments, sales taxes, delivery costs, and order discounts. */
export type EbayFulfillmentPricingSummary = {
	/** This container shows the total amount of any adjustments that were applied to the cost of the item(s) in the order. This amount does not include shipping, discounts, fixed fees, or taxes.<br><br>This container is only returned if price adjustments were made to the order after the initial… */
	adjustment?: EbayFulfillmentAmount | null;
	/** This container shows the total cost of delivering the order to the buyer, before any shipping/delivery discount is applied. */
	deliveryCost?: EbayFulfillmentAmount | null;
	/** This container shows the total amount of delivery discounts (including shipping discounts) that apply to the order. This should be a negative real number.<br><br>This container is only returned if delivery discounts are being applied to the order. */
	deliveryDiscount?: EbayFulfillmentAmount | null;
	/** This container shows the total amount of any special fees applied to the order, such as a tire recycling fee or an electronic waste fee. <br><br>This container is returned if special fees are being applied to the order and if the <b>fieldGroups</b> is set to <code>TAX_BREAKDOWN</code>. */
	fee?: EbayFulfillmentAmount | null;
	/** This container shows the total amount of all item price discounts (including promotions) that apply to the order and reduce its cost to the buyer. This should be a negative real number. <br><br>This container is only returned if special discounts are being applied to the order. */
	priceDiscount?: EbayFulfillmentAmount | null;
	/** This container shows the cumulative costs of of all units of all line items in the order, before any discount is applied. */
	priceSubtotal?: EbayFulfillmentAmount | null;
	/** This container shows the total amount of tax for the order. To calculate the tax percentage rate, divide this value by the value of the <b>total</b> field. <br><br>This container is only returned if any type of tax (sales tax, tax on shipping, tax on handling, import tax, etc.) is applied to the… */
	tax?: EbayFulfillmentAmount | null;
	/** The total cost of the order after adding all line item costs, delivery costs, sales tax, and special fees, and then subtracting all special discounts and price adjustments.<br><br><span class="tablenote"><strong>Note:</strong> For orders that are subject to 'eBay Collect and Remit' tax, the… */
	total?: EbayFulfillmentAmount | null;
};

/** This type is returned for order line items eligible for the Authenticity Guarantee service and/or for order line items fulfilled by the eBay Fulfillment program or eBay shipping. */
export type EbayFulfillmentProgram = {
	/** This field is returned when the third-party authenticator performs the authentication verification inspection on the order line item. Different values will be returned based on whether the item passed or failed the authentication verification inspection. */
	authenticityVerification?: EbayFulfillmentPostSaleAuthenticationProgram | null;
	/** This container is returned only if the order is an eBay shipping order. It consists of a field that indicates the provider of a shipping label for this order. */
	ebayShipping?: EbayFulfillmentEbayShipping | null;
	/** This field provides information about the eBay vault program that has been selected for an order. This is returned only for those items that are eligible for the eBay Vault Program. */
	ebayVault?: EbayFulfillmentEbayVaultProgram | null;
	/** This container is returned if the order is being fulfilled through eBay International Shipping. */
	ebayInternationalShipping?: EbayFulfillmentEbayInternationalShipping | null;
	/** This field provides details about an order line item being handled by eBay fulfillment. It is only returned for paid orders being fulfilled by eBay or an eBay fulfillment partner. */
	fulfillmentProgram?: EbayFulfillmentEbayFulfillmentProgram | null;
};

/** This type defines the property name and value for an order. */
export type EbayFulfillmentProperty = {
	/** The display name of the motor vehicle aspect. This is the localized name of the compatibility property. */
	propertyDisplayName?: string | null;
	/** The name of the motor vehicle aspect.<br><br>For example, typical vehicle property names are 'Make', 'Model', 'Year', 'Engine', and 'Trim', but will vary based on the eBay marketplace and the eBay category. */
	propertyName?: string | null;
	/** The value of the property specified in the <b>propertyName</b> field.<br><br>For example, if the <b>propertyName</b> is <code>Make</code>, then the <b>propertyValue</b> will be the specific make of the vehicle, such as <code>Toyota</code>. */
	propertyValue?: string | null;
};

/** This is the base type of the <b>issueRefund</b> response payload. As long as the <b>issueRefund</b> method does not trigger an error, a response payload will be returned. */
export type EbayFulfillmentRefund = {
	/** The unique identifier of the order refund. This value is returned unless the refund operation fails (<b>refundStatus</b> value shows <code>FAILED</code>). This identifier can be used to track the status of the refund through a <b>getOrder</b> or <b>getOrders</b> call. For order-level refunds,… */
	refundId?: string | null;
	/** The value returned in this field indicates the success or failure of the refund operation. A successful <b>issueRefund</b> operation should result in a value of <code>PENDING</code>. A failed <b>issueRefund</b> operation should result in a value of <code>FAILED</code>, and an HTTP status code… */
	refundStatus?: string | null;
};

/** This type is used by the payment dispute methods, and is relevant if the buyer will be returning the item to the seller. */
export type EbayFulfillmentReturnAddress = {
	/** The first line of the street address. */
	addressLine1?: string | null;
	/** The second line of the street address. This line is not always necessarily, but is often used for apartment number or suite number, or other relevant information that can not fit on the first line. */
	addressLine2?: string | null;
	/** The city of the return address. */
	city?: string | null;
	/** The country's two-letter, ISO 3166-1 country code. See the enumeration type for a country's value. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/ba:CountryCodeEnum'>eBay API documentation</a> */
	country?: string | null;
	/** The county of the return address. Counties are not applicable to all countries. */
	county?: string | null;
	/** The full name of return address owner. */
	fullName?: string | null;
	/** The postal code of the return address. */
	postalCode?: string | null;
	/** This container shows the seller's primary phone number associated with the return address. */
	primaryPhone?: EbayFulfillmentPhone | null;
	/** The state or province of the return address. */
	stateOrProvince?: string | null;
};

/** This type is used to state possible action(s) that a seller can take to release a payment hold placed against an order. */
export type EbayFulfillmentSellerActionsToRelease = {
	/** A possible action that the seller can take to expedite the release of a payment hold. A <strong>sellerActionToRelease</strong> field is returned for each possible action that a seller may take. Possible actions may include providing shipping/tracking information, issuing a refund, providing… */
	sellerActionToRelease?: string | null;
};

/** This type contains the complete details of an existing fulfillment for an order. */
export type EbayFulfillmentShippingFulfillment = {
	/** The unique identifier of the fulfillment; for example, <code>9405509699937003457459</code>. This eBay-generated value is created with a successful <b>createShippingFulfillment</b> call. */
	fulfillmentId?: string | null;
	/** This array contains a list of one or more line items (and purchased quantity) to which the fulfillment applies. */
	lineItems?: Array<EbayFulfillmentLineItemReference> | null;
	/** The tracking number provided by the shipping carrier for the package shipped in this fulfillment. This field is returned if available. */
	shipmentTrackingNumber?: string | null;
	/** The date and time that the fulfillment package was shipped. This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. This field should only be returned if the package has been shipped.<br><br><b>Format:</b>… */
	shippedDate?: string | null;
	/** The eBay code identifying the shipping carrier for this fulfillment. This field is returned if available. <br><br><span class="tablenote"><strong>Note:</strong> The Trading API's <b>ShippingCarrierCodeType</b> enumeration type contains the most current list of eBay shipping carrier codes and the… */
	shippingCarrierCode?: string | null;
};

/** This type contains the specifications for the entire collection of shipping fulfillments that are associated with the order specified by a <b>getShippingFulfillments</b> call. The <b>fulfillments</b> container returns an array of all the fulfillments in the collection. */
export type EbayFulfillmentShippingFulfillmentPagedCollection = {
	/** This array contains one or more fulfillments required for the order that was specified in method endpoint. */
	fulfillments?: Array<EbayFulfillmentShippingFulfillment> | null;
	/** The total number of fulfillments in the specified order.<br><br><span class="tablenote"><strong>Note:</strong> If no fulfillments are found for the order, this field is returned with a value of <code>0</code>.</span> */
	total?: number | null;
	/** This array is only returned if one or more errors or warnings occur with the call request. */
	warnings?: Array<EbayFulfillmentError> | null;
};

/** This type contains shipping information for a fulfillment, including the shipping carrier, the shipping service option, the shipment destination, and the Global Shipping Program reference ID. */
export type EbayFulfillmentShippingStep = {
	/** The unique identifier of the shipping carrier being used to ship the line item. <br><br><span class="tablenote"><strong>Note:</strong> The Trading API's <a href="https://developer.ebay.com/devzone/XML/docs/Reference/eBay/GeteBayDetails.html " target="_blank">GeteBayDetails</a> call can be used… */
	shippingCarrierCode?: string | null;
	/** The unique identifier of the shipping service option being used to ship the line item.<br><br><span class="tablenote"><strong>Note:</strong> Use the Trading API's <a href="/devzone/XML/docs/Reference/eBay/GeteBayDetails.html " target="_blank">GeteBayDetails</a> call to retrieve the latest… */
	shippingServiceCode?: string | null;
	/** This container consists of shipping and contact information about the individual or organization to whom the fulfillment package will be shipped.<br><span class="tablenote"><strong>Note:</strong> When <b>FulfillmentInstructionsType</b> is <code>FULFILLED_BY_EBAY</code>, there will be no… */
	shipTo?: EbayFulfillmentExtendedContact | null;
	/** This is the unique identifer of the Global Shipping Program (GSP) shipment. This field is only returned if the line item is being shipped via GSP (the value of the <b>fulfillmentStartInstructions.ebaySupportedFulfillment</b> field will be <code>true</code>. The international shipping provider… */
	shipToReferenceId?: string | null;
};

/** This type defines the monetary value of the payment dispute, and the currency used. */
export type EbayFulfillmentSimpleAmount = {
	/** A three-letter ISO 4217 code (such as <code>USD</code> for US site) that indicates the currency of the amount in the <strong>value</strong> field. Both the <strong>value</strong> and <strong>currency</strong> fields are always returned with the <strong>amount</strong> container. For… */
	currency?: string | null;
	/** The monetary amount of the payment dispute. Both the <strong>value</strong> and <strong>currency</strong> fields are always returned with the <strong>amount</strong> container. */
	value?: string | null;
};

/** This type contains information about any sales tax applied to a line item. */
export type EbayFulfillmentTax = {
	/** The monetary amount of the tax. The <strong>taxes</strong> array is always returned for each line item in the order, but this <strong>amount</strong> will only be returned when the line item is subject to any type of sales tax. */
	amount?: EbayFulfillmentAmount | null;
	/** Tax type. This field is only available when <strong>fieldGroups</strong> is set to <code>TAX_BREAKDOWN</code>. If the order has fees, a breakdown of the fees is also provided. For implementation help, refer to <a… */
	taxType?: string | null;
};

/** This container consists of address information that can be used by sellers for tax purpose. */
export type EbayFulfillmentTaxAddress = {
	/** The city name that can be used by sellers for tax purpose. */
	city?: string | null;
	/** The country code that can be used by sellers for tax purpose, represented as a two-letter ISO 3166-1 alpha-2 country code. For example, <strong>US</strong> represents the United States, and <strong>DE</strong> represents Germany. For implementation help, refer to <a… */
	countryCode?: string | null;
	/** The postal code that can be used by sellers for tax purpose. Usually referred to as Zip codes in the US. */
	postalCode?: string | null;
	/** The state name that can be used by sellers for tax purpose. */
	stateOrProvince?: string | null;
};

/** This type is used by the <strong>taxIdentifier</strong> container that is returned in <strong>getOrder</strong>. The <strong>taxIdentifier</strong> container consists of taxpayer identification information for buyers from Italy, Spain, or Guatemala. It is currently only returned for orders… */
export type EbayFulfillmentTaxIdentifier = {
	/** This value is the unique tax ID associated with the buyer. The type of tax identification is shown in the <strong>taxIdentifierType</strong> field. */
	taxpayerId?: string | null;
	/** This enumeration value indicates the type of tax identification being used for the buyer. The different tax types are defined in the <strong>TaxIdentifierTypeEnum</strong> type. For implementation help, refer to <a… */
	taxIdentifierType?: string | null;
	/** This two-letter code indicates the country that issued the buyer's tax ID. The country that the two-letter code represents can be found in the <strong>CountryCodeEnum</strong> type, or in the <a href="https://www.iso.org/iso-3166-country-codes.html ">ISO 3166</a> standard. For implementation… */
	issuingCountry?: string | null;
};

/** This type is used for seller provided shipment tracking information. */
export type EbayFulfillmentTrackingInfo = {
	/** This string value represents the shipment tracking number of the package. */
	shipmentTrackingNumber?: string | null;
	/** This string value represents the shipping carrier used to ship the package. */
	shippingCarrierCode?: string | null;
};

/** This type is used to define the physical address of an inventory location. */
export type EbayInventoryAddress = {
	/** The first line of a street address. This field is required for store and fulfillment center locations. A street address is not required for warehouse locations.<br><br>This field will be returned if defined for an inventory location. <br><br><b>Max length</b>: 128 */
	addressLine1?: string | null;
	/** The second line of a street address. This field can be used for additional address information, such as a suite or apartment number. <br><br>This field will be returned if defined for an inventory location. <br><br><b>Max length</b>: 128 */
	addressLine2?: string | null;
	/** The city in which the inventory location resides. This field is required for store and fulfillment center locations. For warehouse locations, this field is conditionally required as part of a <strong>city</strong> and <strong>stateOrProvince</strong> pair if a <strong>postalCode</strong> is not… */
	city?: string | null;
	/** The country in which the address resides, represented as two-letter <a href="https://www.iso.org/iso-3166-country-codes.html " title="https://www.iso.org " target="_blank">ISO 3166</a> country code. For example, <code>US</code> represents the United States, and <code>DE</code> represents… */
	country?: string | null;
	/** The county in which the address resides.<br><br>This field is returned if defined for an inventory location. */
	county?: string | null;
	/** The postal/zip code of the address. eBay uses postal codes to surface In-Store Pickup items within the vicinity of a buyer's location, and it also uses postal codes (origin and destination) to estimate shipping costs when the seller uses calculated shipping. This field is required for store and… */
	postalCode?: string | null;
	/** The state/province in which the inventory location resides. This field is required for store and fulfillment center locations. For warehouse locations, this field is conditionally required as part of a <strong>city</strong> and <strong>stateOrProvince</strong> pair if a… */
	stateOrProvince?: string | null;
};

/** This type is used to express a dollar value and the applicable currency. */
export type EbayInventoryAmount = {
	/** A three-digit string value representing the type of currency being used. Both the <strong>value</strong> and <strong>currency</strong> fields are required/always returned when expressing prices. <br><br>See the <a href="/api-docs/sell/inventory/types/ba:CurrencyCodeEnum"… */
	currency?: string | null;
	/** A string representation of a dollar value expressed in the currency specified in the <strong>currency</strong> field. Both the <strong>value</strong> and <strong>currency</strong> fields are required/always returned when expressing prices. */
	value?: string | null;
};

/** This type is used to set the available quantity of the inventory item at one or more warehouse locations. */
export type EbayInventoryAvailabilityDistribution = {
	/** This container is used to indicate the expected fulfillment time if the inventory item is shipped from the warehouse location identified in the corresponding <strong>merchantLocationKey</strong> field. The fulfillment time is the estimated number of business days after purchase that the buyer… */
	fulfillmentTime?: EbayInventoryTimeDuration | null;
	/** The unique identifier of an inventory location where quantity is available for the inventory item. This field is conditionally required to identify the inventory location that has quantity of the inventory item.<br><br>Use the <a… */
	merchantLocationKey?: string | null;
	/** The integer value passed into this field indicates the quantity of the inventory item that is available at this inventory location. This field is conditionally required. */
	quantity?: number | null;
};

/** This type is used to specify the quantity of the inventory items that are available for purchase if the items will be shipped to the buyer, and the quantity of the inventory items that are available for In-Store Pickup at one or more of the merchant's physical stores.<br><br>In-Store Pickup is… */
export type EbayInventoryAvailabilityWithAll = {
	/** This container consists of an array of one or more of the merchant's physical stores where the inventory item is available for in-store pickup.<br><br>The store ID, the quantity available, and the fulfillment time (how soon the item will be ready for pickup after the order occurs) are all… */
	pickupAtLocationAvailability?: Array<EbayInventoryPickupAtLocationAvailability> | null;
	/** This container specifies the quantity of the inventory items that are available for a standard purchase, where the item is shipped to the buyer. */
	shipToLocationAvailability?: EbayInventoryShipToLocationAvailabilityWithAll | null;
};

/** This is the base response of the <strong>createOrReplaceInventoryItem</strong>, <strong>createOrReplaceInventoryItemGroup</strong>, and <strong>createOrReplaceProductCompatibility</strong> calls. A response payload will only be returned for these three calls if one or more errors or warnings… */
export type EbayInventoryBaseResponse = {
	/** This container will be returned in a call response payload if one or more warnings or errors are triggered when an Inventory API call is made. This container will contain detailed information about the error or warning. */
	warnings?: Array<EbayInventoryError> | null;
};

/** This type is used by the <strong>bestOfferTerms</strong> container, which is used if the seller would like to support the Best Offer feature on their listing. */
export type EbayInventoryBestOffer = {
	/** This is the price at which Best Offers are automatically accepted. If a buyer submits a Best Offer that is equal to or above this value, the offer is automatically accepted on behalf of the seller. This field is only applicable if the <strong>bestOfferEnabled</strong> value is set to… */
	autoAcceptPrice?: EbayInventoryAmount | null;
	/** This is the price at which Best Offers are automatically declined. If a buyer submits a Best Offer that is equal to or below this value, the offer is automatically declined on behalf of the seller. This field is only applicable if the <strong>bestOfferEnabled</strong> value is set to… */
	autoDeclinePrice?: EbayInventoryAmount | null;
	/** This field indicates whether or not the Best Offer feature is enabled for the listing. A seller can enable the Best Offer feature for a listing as long as the category supports the Best Offer feature.<br><br>The seller includes this field and sets its value to <code>true</code> to enable Best… */
	bestOfferEnabled?: boolean | null;
};

/** This type is used by the base response of the <strong>bulkGetInventoryItem</strong> method. */
export type EbayInventoryBulkGetInventoryItemResponse = {
	/** This is the base container of the <strong>bulkGetInventoryItem</strong> response. The results of each attempted inventory item retrieval is captured under this container. */
	responses?: Array<EbayInventoryGetInventoryItemResponse> | null;
};

/** This type is used by the base response of the <strong>bulkCreateOrReplaceInventoryItem</strong> method. */
export type EbayInventoryBulkInventoryItemResponse = {
	/** This is the base container of the <strong>bulkCreateOrReplaceInventoryItem</strong> response. The results of each attempted inventory item creation/update is captured under this container. */
	responses?: Array<EbayInventoryInventoryItemResponse> | null;
};

/** This type is used by the response payload of the <strong>bulkMigrateListings</strong> call. */
export type EbayInventoryBulkMigrateListingResponse = {
	/** This is the base container of the response payload of the <strong>bulkMigrateListings</strong> call. The results of each attempted listing migration is captured under this container. */
	responses?: Array<EbayInventoryMigrateListingResponse> | null;
};

/** This type is used by the base response of the <strong>bulkCreateOffer</strong> method. */
export type EbayInventoryBulkOfferResponse = {
	responses?: Array<EbayInventoryOfferSkuResponse> | null;
};

/** This type is use by the base response payload of the <strong>bulkUpdatePriceQuantity</strong> call. The <strong>bulkUpdatePriceQuantity</strong> call response will return an HTTP status code, offer ID, and SKU value for each offer/inventory item being updated, as well as an… */
export type EbayInventoryBulkPriceQuantityResponse = {
	/** This container will return an HTTP status code, offer ID, and SKU value for each offer/inventory item being updated, as well as an <strong>errors</strong> and/or <strong>warnings</strong> container if any errors or warnings are triggered while trying to update those offers/inventory items. */
	responses?: Array<EbayInventoryPriceQuantityResponse> | null;
};

/** This type is used by the base response of the <strong>bulkPublishOffer</strong> method. */
export type EbayInventoryBulkPublishResponse = {
	/** A node is returned under the <strong>responses</strong> container to indicate the success or failure of each offer that the seller was attempting to publish. */
	responses?: Array<EbayInventoryOfferResponseWithListingId> | null;
};

/** This type is used to identify the charitable organization associated with the listing, and the percentage of the sale proceeds that the charitable organization will receive for each sale generated by the listing. <br><br>In order to receive a percentage of the sales proceeds, the charitable… */
export type EbayInventoryCharity = {
	/** The eBay-assigned unique identifier of the charitable organization that will receive a percentage of the sales proceeds. The charitable organization must be reqistered with the PayPal Giving Fund in order to receive sales proceeds through eBay listings.<br><br>This field is conditionally… */
	charityId?: string | null;
	/** This field is the percentage of the purchase price that the charitable organization (identified in the <strong>charityId</strong> field) will receive for each sale that the listing generates. This field is conditionally required if a seller is planning on donating a percentage of the sale… */
	donationPercentage?: string | null;
};

/** This type is used by the <strong>createOrReplaceProductCompatibility</strong> call to associate compatible vehicles to an inventory item. This type is also the base response of the <strong>getProductCompatibility</strong> call. */
export type EbayInventoryCompatibility = {
	/** This container consists of an array of motor vehicles (make, model, year, trim, engine) that are compatible with the motor vehicle part or accessory specified by the sku value. */
	compatibleProducts?: Array<EbayInventoryCompatibleProduct> | null;
	/** The seller-defined SKU value of the inventory item that will be associated with the compatible vehicles.<br><br><span class="tablenote"><b>Note:</b> This field is not applicable to the <strong>createOrReplaceProductCompatibility</strong> method, as the SKU value for the inventory item is passed… */
	sku?: string | null;
};

/** This type is used to specify/indicate the motor vehicles that are compatible with the corresponding inventory item. */
export type EbayInventoryCompatibleProduct = {
	/** This container consists of an array of motor vehicles that are compatible with the motor vehicle part or accessory specified by the SKU value in the call URI. Each motor vehicle is defined through a separate set of name/value pairs. In the <strong>name</strong> field, the vehicle aspect (such as… */
	compatibilityProperties?: Array<EbayInventoryNameValueList> | null;
	/** This field is used by the seller to input any notes pertaining to the compatible vehicle list being defined. The seller might use this field to specify the placement of the part on a vehicle or other applicable information.<br><br>This field will only be returned if specified by the… */
	notes?: string | null;
	/** <div class="msgbox_important"><p class="msgbox_importantInDiv" data-mc-autonum="&lt;b&gt;&lt;span style=&quot;color: #dd1e31;&quot; class=&quot;mcFormatColor&quot;&gt;Important! &lt;/span&gt;&lt;/b&gt;"><span class="autonumber"><span><b><span style="color: #dd1e31;"… */
	productFamilyProperties?: EbayInventoryProductFamilyProperties | null;
	/** This container is used in a <strong>createOrReplaceProductCompatibility</strong> call to identify a motor vehicle that is compatible with the inventory item. The user specifies either an eBay Product ID (ePID) or K-Type value to identify a vehicle, and if the motor vehicle is found in the eBay… */
	productIdentifier?: EbayInventoryProductIdentifier | null;
};

/** This type is used by the seller to provide additional information about the condition of an item in a structured format. */
export type EbayInventoryConditionDescriptor = {
	/** This string provides additional information about a condition descriptor. Open text is passed in this field.<br><br>In the case of trading cards and coins, this field houses the optional <b>Certification Number</b> condition descriptor for graded items.<br><br><b>Max Length:</b> 30 characters */
	additionalInfo?: string | null;
	/** This string provides the name of a condition descriptor. A numeric ID is passed in this field. This numeric ID maps to the name of a condition descriptor. Condition descriptor name-value pairs provide more information about an item's condition in a structured way. <br><br>To retrieve all… */
	name?: string | null;
	/** This array provides the value(s) associated with a condition descriptor. One or more numeric IDs is passed in this field. Commas are used as delimiters between successive name/value pairs. These numeric IDs map to the values associated with a condition descriptor name. Condition descriptor… */
	values?: Array<string> | null;
};

/** This type specifies custom product compliance and/or take-back policies that apply to a specified country. */
export type EbayInventoryCountryPolicy = {
	/** The two-letter <a href="https://www.iso.org/iso-3166-country-codes.html " target="_blank">ISO 3166-1</a> country code identifying the country to which the policy or policies specified in the corresponding policyIds array will apply. For implementation help, refer to <a… */
	country?: string | null;
	/** An array of custom policy identifiers that apply to the country specified by <a href="#request.listingPolicies.regionalProductCompliancePolicies.countryPolicies.country">listingPolicies.regionalTakeBackPolicies.countryPolicies.country</a>.<br><br>Product compliance and take-back policy… */
	policyIds?: Array<string> | null;
};

/** This type is used to specify the dimensions (and the unit used to measure those dimensions) of a shipping package. The <strong>dimensions</strong> container is conditionally required if the seller will be offering calculated shipping rates to determine shipping cost. See the <a… */
export type EbayInventoryDimension = {
	/** The actual height (in the measurement unit specified in the <strong>unit</strong> field) of the shipping package. All fields of the <strong>dimensions</strong> container are required if package dimensions are specified. <br><br>If a shipping package measured 21.5 inches in length, 15.0 inches in… */
	height?: number | null;
	/** The actual length (in the measurement unit specified in the <strong>unit</strong> field) of the shipping package. All fields of the <strong>dimensions</strong> container are required if package dimensions are specified. <br><br>If a shipping package measured 21.5 inches in length, 15.0 inches in… */
	length?: number | null;
	/** The unit of measurement used to specify the dimensions of a shipping package. All fields of the <strong>dimensions</strong> container are required if package dimensions are specified. If the English system of measurement is being used, the applicable values for dimension units are… */
	unit?: string | null;
	/** The actual width (in the measurement unit specified in the <strong>unit</strong> field) of the shipping package. All fields of the <strong>dimensions</strong> container are required if package dimensions are specified.<br><br>If a shipping package measured 21.5 inches in length, 15.0 inches in… */
	width?: number | null;
};

/** This type provides an array of one or more regulatory documents associated with a listing for Regulatory Compliance. */
export type EbayInventoryDocument = {
	/** The unique identifier of a regulatory document associated with the listing.<br><br>This value can be found in the response of the <a href="/api-docs/commerce/media/resources/document/methods/createDocument" target="_blank">createDocument</a> method of the Media API. */
	documentId?: string | null;
};

/** This type provides details of an offer, and is used by the response payloads of the <strong>getOffer</strong> and the <strong>getOffers</strong> calls. */
export type EbayInventoryEbayOfferDetailsWithAll = {
	/** This integer value indicates the quantity of the inventory item (specified by the <strong>sku</strong> value) that will be available for purchase by buyers shopping on the eBay site specified in the <strong>marketplaceId</strong> field. */
	availableQuantity?: number | null;
	/** The unique identifier of the primary eBay category that the inventory item is listed under. This field is always returned for published offers, but is only returned if set for unpublished offers. */
	categoryId?: string | null;
	/** This container is returned if a charitable organization will receive a percentage of sale proceeds for each sale generated by the listing. This container consists of the <strong>charityId</strong> field to identify the charitable organization, and the <strong>donationPercentage</strong> field… */
	charity?: EbayInventoryCharity | null;
	/** This container is used to provide the eco-participation fee for a product. Use the <a href="/api-docs/sell/metadata/resources/marketplace/methods/getExtendedProducerResponsibilityPolicies" >getExtendedProducerResponsibilityPolicies</a> method of the <strong>Sell Metadata API</strong> to retrieve… */
	extendedProducerResponsibility?: EbayInventoryExtendedProducerResponsibility | null;
	/** This enumerated value indicates the listing format of the offer. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/inventory/types/slr:FormatTypeEnum'>eBay API documentation</a> */
	format?: string | null;
	/** This field is returned as <code>true</code> if the private listing feature has been enabled for the offer. Sellers may want to use this feature when they believe that a listing's potential bidders/buyers would not want their obfuscated user IDs (and feedback scores) exposed to other users.… */
	hideBuyerDetails?: boolean | null;
	/** This field indicates whether or not eBay product catalog details are applied to a listing. A value of <code>true</code> indicates the listing corresponds to the eBay product associated with the provided product identifier. The product identifier is provided in… */
	includeCatalogProductDetails?: boolean | null;
	/** For published offers, this container is always returned in the <strong>getOffer</strong> and <strong>getOffers</strong> calls, and includes the eBay listing ID associated with the offer, the status of the listing, and the quantity sold through the listing. The <strong>listing</strong> container… */
	listing?: EbayInventoryListingDetails | null;
	/** The description of the eBay listing that is part of the unpublished or published offer. This field is always returned for published offers, but is only returned if set for unpublished offers.<br><br><strong>Max Length</strong>: 500000 (which includes HTML markup/tags) */
	listingDescription?: string | null;
	/** This field indicates the number of days that the listing will be active.<br><br>This field is returned for both auction and fixed-price listings; however, the value returned for fixed-price listings will always be <code>GTC</code>. The GTC (Good 'Til Cancelled) listings are automatically renewed… */
	listingDuration?: string | null;
	/** This container indicates the listing policies that are applied to the offer. Listing policies include business policies, custom listing policies, and fields that override shipping costs, enable eBay Plus eligibility, or enable the Best Offer feature.<br><br>It is required that the seller be… */
	listingPolicies?: EbayInventoryListingPolicies | null;
	/** This timestamp is the date/time (in UTC format) that the seller set for the scheduled listing. With the scheduled listing feature, the seller can set a time in the future that the listing will become active, instead of the listing becoming active immediately after a <strong>publishOffer</strong>… */
	listingStartDate?: string | null;
	/** This field is only applicable and returned if the listing is a lot listing. A lot listing is a listing that has multiple quantity of the same product. An example would be a set of four identical car tires. The integer value in this field is the number of identical items being sold through the… */
	lotSize?: number | null;
	/** This enumeration value is the unique identifier of the eBay site on which the offer is available, or will be made available. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/inventory/types/slr:MarketplaceEnum'>eBay API documentation</a> */
	marketplaceId?: string | null;
	/** The unique identifier of the inventory location. This identifier is set up by the merchant when the inventory location is first created with the <strong>createInventoryLocation</strong> call. Once this value is set for an inventory location, it can not be modified. To get more information about… */
	merchantLocationKey?: string | null;
	/** The unique identifier of the offer. This identifier is used in many offer-related calls, and it is also used in the <strong>bulkUpdatePriceQuantity</strong> call. */
	offerId?: string | null;
	/** This container shows the listing price for the product offer, and if applicable, the settings for the Minimum Advertised Price and Strikethrough Pricing features. The Minimum Advertised Price feature is only available on the US site. Strikethrough Pricing is available on the US, eBay Motors, UK,… */
	pricingSummary?: EbayInventoryPricingSummary | null;
	/** This field is only applicable and set if the seller wishes to set a restriction on the purchase quantity of an inventory item per seller. If this field is set by the seller for the offer, then each distinct buyer may purchase up to, but not exceed the quantity in this field. So, if this field's… */
	quantityLimitPerBuyer?: number | null;
	/** This container is used by the seller to provide regulatory information. */
	regulatory?: EbayInventoryRegulatory | null;
	/** The unique identifier for a secondary category. This field is applicable if the seller decides to list the item under two categories. Sellers can use the <a href="/api-docs/commerce/taxonomy/resources/category_tree/methods/getCategorySuggestions" target="_blank">getCategorySuggestions</a> method… */
	secondaryCategoryId?: string | null;
	/** This is the seller-defined SKU value of the product in the offer.<br><br><strong>Max Length</strong>: 50 <br> */
	sku?: string | null;
	/** The enumeration value in this field specifies the status of the offer - either <code>PUBLISHED</code> or <code>UNPUBLISHED</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/inventory/types/slr:OfferStatusEnum'>eBay API documentation</a> */
	status?: string | null;
	/** This container is returned if the seller chose to place the inventory item into one or two eBay store categories that the seller has set up for their eBay store. The string value(s) in this container will be the full path(s) to the eBay store categories, as shown below:<br>… */
	storeCategoryNames?: Array<string> | null;
	/** This container is only returned if a sales tax table, a Value-Added Tax (VAT) rate, and/or a tax exception category code was applied to the offer. Only Business Sellers can apply VAT to their listings. It is possible that the <strong>applyTax</strong> field will be included with a value of… */
	tax?: EbayInventoryTax | null;
};

/** This type provides information about the energy efficiency for certain durable goods.<br><br><div class="msgbox_important"><p class="msgbox_importantInDiv" data-mc-autonum="&lt;b&gt;&lt;span style=&quot;color: #dd1e31;&quot; class=&quot;mcFormatColor&quot;&gt;Important!… */
export type EbayInventoryEnergyEfficiencyLabel = {
	/** A brief verbal summary of the information included on the Energy Efficiency Label for an item.<br><br>For example, <i>On a scale of A to G the rating is E.</i> */
	imageDescription?: string | null;
	/** The URL to the Energy Efficiency Label image that is applicable to an item. */
	imageURL?: string | null;
	/** The URL to the Product Information Sheet that provides complete manufacturer-provided efficiency information about an item. */
	productInformationSheet?: string | null;
};

/** This type is used to express detailed information on errors and warnings that may occur with a call request. */
export type EbayInventoryError = {
	/** This string value indicates the error category. There are three categories of errors: request errors, application errors, and system errors. */
	category?: string | null;
	/** The name of the domain in which the error or warning occurred. */
	domain?: string | null;
	/** A unique code that identifies the particular error or warning that occurred. Your application can use error codes as identifiers in your customized error-handling algorithms. */
	errorId?: number | null;
	/** An array of one or more reference IDs which identify the specific request element(s) most closely associated to the error or warning, if any. */
	inputRefIds?: Array<string> | null;
	/** A detailed description of the condition that caused the error or warning, and information on what to do to correct the problem. */
	longMessage?: string | null;
	/** A description of the condition that caused the error or warning. */
	message?: string | null;
	/** An array of one or more reference IDs which identify the specific response element(s) most closely associated to the error or warning, if any. */
	outputRefIds?: Array<string> | null;
	/** Various warning and error messages return one or more variables that contain contextual information about the error or waring. This is often the field or value that triggered the error or warning. */
	parameters?: Array<EbayInventoryErrorParameter> | null;
	/** The name of the subdomain in which the error or warning occurred. */
	subdomain?: string | null;
};

/** This type is used to indicate the parameter field/value that caused an issue with the call request. */
export type EbayInventoryErrorParameter = {
	/** This type contains the name and value of an input parameter that contributed to a specific error or warning condition. */
	name?: string | null;
	/** This is the actual value that was passed in for the element specified in the <strong>name</strong> field. */
	value?: string | null;
};

/** This type provides IDs for the producer or importer related to the new item, packaging, added documentation, or an eco-participation fee. In some markets, such as in France, this may be the importer of the item. */
export type EbayInventoryExtendedProducerResponsibility = {
	/** This is the fee paid for new items to the eco-organization (for example, "eco-organisme" in France). It is a contribution to the financing of the elimination of the item responsibly.<br><br><span class="tablenote"><b>Note:</b> <code>0</code> should not be used as a default… */
	ecoParticipationFee?: EbayInventoryAmount | null;
	/** <span class="tablenote"><b>Note:</b> <b>THIS FIELD IS DEPRECATED AND NO LONGER SUPPORTED.</b> For sellers selling on the eBay France Marketplace, Extended Producer Responsibility ID fields are no longer set at the listing level. Instead, sellers must provide these IDs for each applicable… */
	producerProductId?: string | null;
	/** <span class="tablenote"><b>Note:</b> <b>THIS FIELD IS DEPRECATED AND NO LONGER SUPPORTED.</b> For sellers selling on the eBay France Marketplace, Extended Producer Responsibility ID fields are no longer set at the listing level. Instead, sellers must provide these IDs for each applicable… */
	productDocumentationId?: string | null;
	/** <span class="tablenote"><b>Note:</b> <b>THIS FIELD IS DEPRECATED AND NO LONGER SUPPORTED.</b> For sellers selling on the eBay France Marketplace, Extended Producer Responsibility ID fields are no longer set at the listing level. Instead, sellers must provide these IDs for each applicable… */
	productPackageId?: string | null;
	/** <span class="tablenote"><b>Note:</b> <b>THIS FIELD IS DEPRECATED AND NO LONGER SUPPORTED.</b> For sellers selling on the eBay France Marketplace, Extended Producer Responsibility ID fields are no longer set at the listing level. Instead, sellers must provide these IDs for each applicable… */
	shipmentPackageId?: string | null;
};

/** This type is used to express expected listing fees that the seller may incur for one or more unpublished offers, as well as any eBay-related promotional discounts being applied toward a specific fee. These fees are the expected cumulative fees per eBay marketplace (which is indicated in the… */
export type EbayInventoryFee = {
	/** This dollar value in this container is the actual dollar value of the listing fee type specified in the <strong>feeType</strong> field. */
	amount?: EbayInventoryAmount | null;
	/** The value returned in this field indicates the type of listing fee that the seller may incur if one or more unpublished offers (offers are specified in the call request) are published on the marketplace specified in the <strong>marketplaceId</strong> field. Applicable listing fees will often… */
	feeType?: string | null;
	/** The dollar value in this container indicates any eBay promotional discount applied toward the listing fee type specified in the <strong>feeType</strong> field. If there was no discount applied toward the fee, this container is still returned but its value is <code>0.0</code>. */
	promotionalDiscount?: EbayInventoryAmount | null;
};

/** This type is used to display the expected listing fees for each unpublished offer specified in the request of the <strong>getListingFees</strong> call. */
export type EbayInventoryFeeSummary = {
	/** This container is an array of listing fees that can be expected to be applied to an offer on the specified eBay marketplace (<strong>marketplaceId</strong> value). Many fee types will get returned even when they are <code>0.0</code>.<br><br>See the <a… */
	fees?: Array<EbayInventoryFee> | null;
	/** This is the unique identifier of the eBay site for which listing fees for the offer are applicable. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/inventory/types/slr:MarketplaceEnum'>eBay API documentation</a> */
	marketplaceId?: string | null;
	/** This container will contain an array of errors and/or warnings when a call is made, and errors and/or warnings occur. */
	warnings?: Array<EbayInventoryError> | null;
};

/** This type is used by the base response payload for the <strong>getListingFees</strong> call. */
export type EbayInventoryFeesSummaryResponse = {
	/** This container consists of an array of one or more listing fees that the seller can expect to pay for unpublished offers specified in the call request. Many fee types will get returned even when they are <code>0.0</code>. */
	feeSummaries?: Array<EbayInventoryFeeSummary> | null;
};

/** This type is used to indicate the quantities of the inventory items that are reserved for the different listing formats of the SKU offers. */
export type EbayInventoryFormatAllocation = {
	/** This integer value indicates the quantity of the inventory item that is reserved for the published auction format offers of the SKU. */
	auction?: number | null;
	/** This integer value indicates the quantity of the inventory item that is available for the fixed-price offers of the SKU. */
	fixedPrice?: number | null;
};

/** This type is used to provide shipping specification details, such as the weekly cut-off schedule for order handling and cut-off override(s), for a fulfillment center location. */
export type EbayInventoryFulfillmentCenterSpecifications = {
	/** <span class="tablenote"><b>Note:</b> This container only applies to listings with same-day handling.</span><br>This container specifies cut-off time(s) for order handling (and optionally cut-off overrides) at a fulfillment center location.<br><br>For example, if the cut-off time for order… */
	sameDayShippingCutOffTimes?: EbayInventorySameDayShippingCutOffTimes | null;
};

/** This type is used to express the Global Positioning System (GPS) latitude and longitude coordinates of an inventory location. */
export type EbayInventoryGeoCoordinates = {
	/** The latitude (North-South) component of the geographic coordinate. This field is required if a <strong>geoCoordinates</strong> container is used.<br><br>This field is returned if geographical coordinates are set for the location.<br><br><b>Example:</b> <code>33.089805</code> */
	latitude?: number | null;
	/** The longitude (East-West) component of the geographic coordinate. This field is required if a <strong>geoCoordinates</strong> container is used.<br><br>This field is returned if geographical coordinates are set for the location.<br><br><b>Example:</b> <code>-88.709822</code> */
	longitude?: number | null;
};

/** This type is used by the response of the <strong>bulkGetInventoryItem</strong> method to give the status of each inventory item record that the user tried to retrieve. */
export type EbayInventoryGetInventoryItemResponse = {
	/** This container will be returned if there were one or more errors associated with retrieving the inventory item record. */
	errors?: Array<EbayInventoryError> | null;
	/** This container consists of detailed information on the inventory item specified in the <strong>sku</strong> field. */
	inventoryItem?: EbayInventoryInventoryItemWithSkuLocaleGroupKeys | null;
	/** The seller-defined Stock-Keeping Unit (SKU) of the inventory item. The seller should have a unique SKU value for every product that they sell. */
	sku?: string | null;
	/** The HTTP status code returned in this field indicates the success or failure of retrieving the inventory item record for the inventory item specified in the <strong>sku</strong> field. See the <strong>HTTP status codes</strong> table to see which each status code indicates. */
	statusCode?: number | null;
	/** This container will be returned if there were one or more warnings associated with retrieving the inventory item record. */
	warnings?: Array<EbayInventoryError> | null;
};

/** This container is used by the seller to provide hazardous material information for the listing.<br><br>The <b>statements</b> element is required to complete the hazmat section of a listing.<br><br>The following elements are… */
export type EbayInventoryHazmat = {
	/** This field is used by the seller to provide component information for the listing. For example, component information can provide the specific material of Hazmat concern.<br><br><b>Max length:</b> 120 */
	component?: string | null;
	/** An array of comma-separated string values listing applicable pictogram code(s) for Hazard Pictogram(s).<br><br>If your product contains hazardous substances or mixtures, please select the values corresponding to the hazard pictograms that are stated on your product's Safety Data Sheet. The… */
	pictograms?: Array<string> | null;
	/** This field sets the signal word for hazardous materials in the listing.<br><br>If your product contains hazardous substances or mixtures, please select a value corresponding to the signal word that is stated on your product's Safety Data Sheet. The selected hazard information will be displayed… */
	signalWord?: string | null;
	/** An array of comma-separated string values specifying applicable statement code(s) for hazard statement(s) for the listing.<br><br>If your product contains hazardous substances or mixtures, please select the values corresponding to the hazard statements that are stated on your product's Safety… */
	statements?: Array<string> | null;
};

/** This type is used by the <strong>intervals</strong> container to define the opening and closing times of a store location's working day. Local time (in Military format) is used, with the following format: <code>hh:mm:ss</code>. */
export type EbayInventoryInterval = {
	/** The <strong>close</strong> value is actually the time that the store location closes. Local time (in Military format) is used. So, if a store closed at 8 PM local time, the <strong>close</strong> time would look like the following: <code>20:00:00</code>. This field is conditionally required if… */
	close?: string | null;
	/** The <strong>open</strong> value is actually the time that the store opens. Local time (in Military format) is used. So, if a store opens at 9 AM local time, the <strong>open</strong> time would look like the following: <code>09:00:00</code>. This field is conditionally required if the… */
	open?: string | null;
};

/** This type is used by the base request payload of the <strong>createOrReplaceInventoryItemGroup</strong> call and the base response payload of the <strong>getInventoryItemGroup</strong> call. */
export type EbayInventoryInventoryItemGroup = {
	/** This is a collection of item specifics (aka product aspects) name-value pairs that are shared by all product variations within the inventory item group. Common aspects for the inventory item group are not immediately required upon creating an inventory item group, but these aspects will be… */
	aspects?: string | null;
	/** The description of the inventory item group. This description should fully describe the product and the variations of the product that are available in the inventory item group, since this description will ultimately become the listing description once the first offer of the group is published.… */
	description?: string | null;
	/** An array of one or more links to images for the inventory item group. URLs must use the "HTTPS" protocol. Images can be self-hosted by the seller, or sellers can use the <a href="/Devzone/XML/docs/Reference/eBay/UploadSiteHostedPictures.html " target="_blank">UploadSiteHostedPictures</a> call of… */
	imageUrls?: Array<string> | null;
	/** This is the unique identifier of the inventory item group. This identifier is created by the seller when an inventory item group is created. <br><br><span class="tablenote"><b>Note:</b> This field is only applicable to the <strong>getInventoryItemGroup</strong> call and not to the… */
	inventoryItemGroupKey?: string | null;
	/** A subtitle is an optional listing feature that allows the seller to provide more information about the product, possibly including keywords that may assist with search results. An additional listing fee will be charged to the seller if a subtitle is used. For more information on using listing… */
	subtitle?: string | null;
	/** The title of the inventory item group. This title will ultimately become the listing title once the first offer of the group is published. This field is not initially required when first creating an inventory item group, but will be required before the first offer of the group is… */
	title?: string | null;
	/** This required container is used to assign individual inventory items to the inventory item group. Multiple SKU values are passed in to this container. If updating an existing inventory item group, the seller should make sure that all member SKU values are passed in, as long as the seller wants… */
	variantSKUs?: Array<string> | null;
	/** This container is used to specify product aspects for which variations within an inventory item group vary, and a complete list of all those variances. For example, t-shirts in an inventory item group may be available in multiple sizes and colors. If this is the case, <code>Color</code> and… */
	variesBy?: EbayInventoryVariesBy | null;
	/** An array of one or more <b>videoId</b> values for the inventory item group. A video ID is a unique identifier that is automatically created by eBay when a seller successfully uploads a video to eBay using the <a href="/api-docs/commerce/media/resources/video/methods/uploadVideo "… */
	videoIds?: Array<string> | null;
};

/** This type is used by the <strong>inventoryItems</strong> container that is returned in the response of the <strong>bulkMigrateListing</strong> call. Up to five <strong>sku</strong>/<strong>offerId</strong> pairs may be returned under the <strong>inventoryItems</strong> container, dependent on… */
export type EbayInventoryInventoryItemListing = {
	/** Upon a successful migration of a listing, eBay auto-generates this unique identifier, and this offer ID value will be used to retrieve and manage the newly-created offer object. This value will only be generated and returned if the eBay listing is migrated successfully. */
	offerId?: string | null;
	/** This is the seller-defined SKU value associated with the item(s) in a listing. This same SKU value will be used to retrieve and manage the newly-created inventory item object if the listing migration is successful. This SKU value will get returned even if the migration is not successful. */
	sku?: string | null;
};

/** This type is used by the response of the <strong>bulkCreateOrReplaceInventoryItem</strong> method to indicate the success or failure of creating and/or updating each inventory item record. The <strong>sku</strong> value in this type identifies each inventory item record. */
export type EbayInventoryInventoryItemResponse = {
	/** This container will be returned if there were one or more errors associated with the creation or update to the inventory item record. */
	errors?: Array<EbayInventoryError> | null;
	/** This field returns the natural language that was provided in the field values of the request payload (i.e., en_AU, en_GB or de_DE). For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/inventory/types/slr:LocaleEnum'>eBay API documentation</a> */
	locale?: string | null;
	/** The seller-defined Stock-Keeping Unit (SKU) of the inventory item. The seller should have a unique SKU value for every product that they sell. */
	sku?: string | null;
	/** The HTTP status code returned in this field indicates the success or failure of creating or updating the inventory item record for the inventory item indicated in the <strong>sku</strong> field. See the <strong>HTTP status codes</strong> table to see which each status code indicates. */
	statusCode?: number | null;
	/** This container will be returned if there were one or more warnings associated with the creation or update to the inventory item record. */
	warnings?: Array<EbayInventoryError> | null;
};

/** This type is used to provide details about each retrieved inventory item record. */
export type EbayInventoryInventoryItemWithSkuLocaleGroupKeys = {
	/** This container shows the quantity of the inventory item that is available for purchase if the item will be shipped to the buyer, and/or the quantity of the inventory item that is available for In-Store Pickup at one or more of the merchant's physical stores. */
	availability?: EbayInventoryAvailabilityWithAll | null;
	/** This enumeration value indicates the condition of the item. Supported item condition values will vary by eBay site and category. <br><br>Since the condition of an inventory item must be specified before being published in an offer, this field is always returned in the 'Get' calls for SKUs that… */
	condition?: string | null;
	/** This string field is used by the seller to more clearly describe the condition of used items, or items that are not 'Brand New', 'New with tags', or 'New in box'. The ConditionDescription field is available for all categories. If the ConditionDescription field is used with an item in a new… */
	conditionDescription?: string | null;
	/** This container is used by the seller to provide additional information about the condition of an item in a structured format. Condition descriptors are name-value attributes that can be either closed set or open text inputs.<br><br>For trading card and coin listings in applicable categories,… */
	conditionDescriptors?: Array<EbayInventoryConditionDescriptor> | null;
	/** This array is returned if the inventory item is associated with any inventory item group(s). The value(s) returned in this array are the unique identifier(s) of the inventory item's variation in a multiple-variation listing. This array is not returned if the inventory item is not associated with… */
	inventoryItemGroupKeys?: Array<string> | null;
	/** This field returns the natural language that was provided in the field values of the request payload (i.e., en_AU, en_GB or de_DE). For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/inventory/types/slr:LocaleEnum'>eBay API documentation</a> */
	locale?: string | null;
	/** This container is used to specify the dimensions and weight of a shipping package. */
	packageWeightAndSize?: EbayInventoryPackageWeightAndSize | null;
	/** This container is used in a <strong>createOrReplaceInventoryItem</strong> call to pass in a Global Trade Item Number (GTIN) or a Brand and Manufacturer Part Number (MPN) pair to identify a product to be matched with a product in the eBay catalog. If a match is found in the eBay product catalog,… */
	product?: EbayInventoryProduct | null;
	/** The seller-defined Stock-Keeping Unit (SKU) of the inventory item. The seller should have a unique SKU value for every product that they sell. */
	sku?: string | null;
};

export type EbayInventoryInventoryItemWithSkuLocaleGroupid = {
	/** This container is used to specify the quantity of the inventory item that are available for purchase if the item will be shipped to the buyer, and the quantity of the inventory item that are available for In-Store Pickup at one or more of the merchant's physical stores */
	availability?: EbayInventoryAvailabilityWithAll | null;
	/** This enumeration value indicates the condition of the item. Supported item condition values will vary by eBay site and category. <br><br>Since the condition of an inventory item must be specified before being published in an offer, this field is always returned in the 'Get' calls for SKUs that… */
	condition?: string | null;
	/** This string field is used by the seller to more clearly describe the condition of used items, or items that are not 'Brand New', 'New with tags', or 'New in box'. The ConditionDescription field is available for all categories. If the ConditionDescription field is used with an item in a new… */
	conditionDescription?: string | null;
	/** This container is used by the seller to provide additional information about the condition of an item in a structured format. Condition descriptors are name-value attributes that can be either closed set or open text inputs.<br><br>For trading card and coin listings in applicable categories,… */
	conditionDescriptors?: Array<EbayInventoryConditionDescriptor> | null;
	/** This array is returned if the inventory item is associated with any inventory item group(s). The value(s) returned in this array are the unique identifier(s) of the inventory item group(s). This array is not returned if the inventory item is not associated with any inventory item groups. */
	groupIds?: Array<string> | null;
	/** This array is returned if the inventory item is associated with any inventory item group(s). The value(s) returned in this array are the unique identifier(s) of the inventory item's variation in a multiple-variation listing. This array is not returned if the inventory item is not associated with… */
	inventoryItemGroupKeys?: Array<string> | null;
	/** This field returns the natural language that was provided in the field values of the request payload (i.e., en_AU, en_GB or de_DE). For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/inventory/types/slr:LocaleEnum'>eBay API documentation</a> */
	locale?: string | null;
	/** This container is used to specify the dimensions and weight of a shipping package. */
	packageWeightAndSize?: EbayInventoryPackageWeightAndSize | null;
	/** This container is used in a <strong>createOrReplaceInventoryItem</strong> call to pass in a Global Trade Item Number (GTIN) or a Brand and Manufacturer Part Number (MPN) pair to identify a product to be matched with a product in the eBay catalog. If a match is found in the eBay product catalog,… */
	product?: EbayInventoryProduct | null;
	/** The seller-defined Stock-Keeping Unit (SKU) of the inventory item. The seller should have a unique SKU value for every product that they sell. */
	sku?: string | null;
};

/** This type is used by the base response payload of <strong>getInventoryItems</strong> call. */
export type EbayInventoryInventoryItems = {
	/** This is the URL to the current page of inventory items. */
	href?: string | null;
	/** This container is an array of one or more inventory items, with detailed information on each inventory item. */
	inventoryItems?: Array<EbayInventoryInventoryItemWithSkuLocaleGroupid> | null;
	/** This integer value is the number of inventory items that will be displayed on each results page. */
	limit?: number | null;
	/** This is the URL to the next page of inventory items. This field will only be returned if there are additional inventory items to view. */
	next?: string | null;
	/** This is the URL to the previous page of inventory items. This field will only be returned if there are previous inventory items to view. */
	prev?: string | null;
	/** This integer value indicates the total number of pages of results that are available. This number will depend on the total number of inventory items available for viewing, and on the <strong>limit</strong> value. */
	size?: number | null;
	/** This integer value is the total number of inventory items that exist for the seller's account. Based on this number and on the <strong>limit</strong> value, the seller may have to toggle through multiple pages to view all inventory items. */
	total?: number | null;
};

/** This type is used by the base response of the <strong>getInventoryLocation</strong> and <strong>getInventoryLocations</strong> calls. These responses provide details about inventory location(s) defined for the merchant's account. */
export type EbayInventoryInventoryLocationResponse = {
	/** This container provides location details of an inventory location. The <strong>address</strong> container will always be returned, but it will not always have a complete street address. Except in the case of a store or fulfillment center location, a full address is not a requirement when setting… */
	location?: EbayInventoryLocation | null;
	/** This text field provides additional information about an inventory location. This field is returned if it is set for the location. */
	locationAdditionalInformation?: string | null;
	/** This text field is used by the merchant to provide special pickup instructions for the store location. This field can help create a pleasant and easy pickup experience for In-Store Pickup and Click and Collect orders. If this field was not set up through a… */
	locationInstructions?: string | null;
	/** This container defines the function of the inventory location. Typically, a location will serve as a store, warehouse, or fulfillment center, but in some cases, an inventory location may be more than one type. */
	locationTypes?: Array<string> | null;
	/** This text field shows the Website address (URL) associated with the inventory location. This field is returned if defined for the location. */
	locationWebUrl?: string | null;
	/** The unique identifier of the inventory location. This identifier is set up by the merchant when the location is first created with the <strong>createInventoryLocation</strong> call. */
	merchantLocationKey?: string | null;
	/** This field indicates whether the inventory location is enabled (inventory can be loaded to location) or disabled (inventory can not be loaded to location). The merchant can use the <strong>enableInventoryLocation</strong> call to enable a location in disabled status, or the… */
	merchantLocationStatus?: string | null;
	/** The name of the inventory location. This name should be a human-friendly name as it will be displayed in In-Store Pickup and Click and Collect listings. For store inventory locations, this field is not required for the <strong>createInventoryLocation</strong> call, but a store inventory location… */
	name?: string | null;
	/** This container shows the regular operating hours for a store location during the days of the week. A <strong>dayOfWeekEnum</strong> field and an <strong>intervals</strong> container is shown for each day of the week that the location is open. */
	operatingHours?: Array<EbayInventoryOperatingHours> | null;
	/** The phone number for an inventory location. This field will typically only be returned for store locations. */
	phone?: string | null;
	/** This container shows the special operating hours for a store or fulfillment center location on a specific date or dates. */
	specialHours?: Array<EbayInventorySpecialHours> | null;
	/** This field specifies the time zone of the inventory location being created. This value should be in Olson format (for example <code>America/Vancouver</code>). For supported values, see <a… */
	timeZoneId?: string | null;
	/** This container provides information about a fulfillment center's shipping specifications, such as the weekly cut-off time schedule for order handling and any cut-off time overrides.<br><br><span class="tablenote"><b>Note:</b> This field is only returned for fulfillment center locations.</span> */
	fulfillmentCenterSpecifications?: EbayInventoryFulfillmentCenterSpecifications | null;
};

/** This type is used by the <strong>listing</strong> container in the <strong>getOffer</strong> and <strong>getOffers</strong> calls to provide the eBay listing ID, the listing status, and quantity sold for the offer. The <strong>listing</strong> container is only returned for published offers, and… */
export type EbayInventoryListingDetails = {
	/** The unique identifier of the eBay listing that is associated with the published offer. */
	listingId?: string | null;
	/** Indicates if a listing is on hold due to an eBay policy violation.<br><p>If a listing is put on hold, users are unable to view the listing details, the listing is hidden from search, and all attempted purchases, offers, and bids for the listing are blocked. eBay, however, gives sellers the… */
	listingOnHold?: boolean | null;
	/** The enumeration value returned in this field indicates the status of the listing that is associated with the published offer. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/inventory/types/slr:ListingStatusEnum'>eBay API documentation</a> */
	listingStatus?: string | null;
	/** This integer value indicates the quantity of the product that has been sold for the published offer. */
	soldQuantity?: number | null;
};

/** This type is used to identify business policies including payment, return, and fulfillment policies, as well as to identify custom policies. These policies are, or will be, associated with the listing. Every published offer must have a payment, return, and fulfillment business policy associated… */
export type EbayInventoryListingPolicies = {
	/** This container is used if the seller would like to support the Best Offer feature on their listing. To enable the Best Offer feature, the seller will have to set the <strong>bestOfferEnabled</strong> field to <code>true</code>, and the seller also has the option of setting 'auto-accept' and… */
	bestOfferTerms?: EbayInventoryBestOffer | null;
	/** This field is included in an offer and set to <code>true</code> if a Top-Rated seller is opted in to the eBay Plus program. With the eBay Plus program, qualified sellers must commit to next-day delivery of the item, and the buyers must have an eBay Plus subscription to be eligible to receive the… */
	eBayPlusIfEligible?: boolean | null;
	/** This unique identifier indicates the fulfillment business policy that will be used once an offer is published and converted to an eBay listing. This fulfillment business policy will set all fulfillment-related settings for the eBay listing.<br><br>Business policies are not immediately required… */
	fulfillmentPolicyId?: string | null;
	/** This unique identifier indicates the payment business policy that will be used once an offer is published and converted to an eBay listing. This payment business policy will set all payment-related settings for the eBay listing.<br><br>Business policies are not immediately required for offers,… */
	paymentPolicyId?: string | null;
	/** This field contains the array of unique identifiers indicating the seller-created <i>global</i> product compliance policies that will be used once an offer is published and converted to a listing.<br><br>Product compliance policies provide buyers with important information and disclosures about… */
	productCompliancePolicyIds?: Array<string> | null;
	/** A comma-delimited list of unique identifiers indicating the seller-created <i>country-specific</i> product compliance policies that that will be used once an offer is published and converted to a listing.<br><br>Product compliance policies provide buyers with important information and… */
	regionalProductCompliancePolicies?: EbayInventoryRegionalProductCompliancePolicies | null;
	/** The list of unique identifiers indicating the seller-created <i>country-specific</i> take-back policies that will be used once an offer is published and converted to a listing. The law in some countries may require sellers to take back a used product when the buyer buys a new… */
	regionalTakeBackPolicies?: EbayInventoryRegionalTakeBackPolicies | null;
	/** This unique identifier indicates the return business policy that will be used once an offer is published and converted to an eBay listing. This return business policy will set all return policy settings for the eBay listing.<br><br><span class="tablenote"><b>Note:</b> As a part of Digital… */
	returnPolicyId?: string | null;
	/** This container is used if the seller wishes to override the shipping costs or surcharge for one or more domestic or international shipping service options defined in the fulfillment listing policy. To override the costs of a specific domestic or international shipping service option, the seller… */
	shippingCostOverrides?: Array<EbayInventoryShippingCostOverride> | null;
	/** This unique identifier indicates the seller-created <i>global</i> take-back policy that will be used once an offer is published and converted to a listing.<br><br>One (1) global take-back policy may be specified <i>per offer</i>.<br><span class="tablenote"><b>Note:</b> For countries that support… */
	takeBackPolicyId?: string | null;
};

/** A complex type that is used to provide the physical address of a location, and it geo-coordinates. */
export type EbayInventoryLocation = {
	/** The <strong>address</strong> container is always returned in <strong>getInventoryLocation</strong>/<strong>getInventoryLocations</strong> calls. Except in the case of a store or fulfillment center location, a full address is not a requirement when setting up an inventory location. */
	address?: EbayInventoryAddress | null;
	/** This container displays the Global Positioning System (GPS) latitude and longitude coordinates for the inventory location.<br><br>This container is only returned if the geo-coordinates are set for an inventory location. */
	geoCoordinates?: EbayInventoryGeoCoordinates | null;
	/** A unique eBay-assigned ID for the location. <br><br> <span class="tablenote"> <strong>Note:</strong> This field should not be confused with the seller-defined <b>merchantLocationKey</b> value. It is the <b>merchantLocationKey</b> value which is used to identify an inventory location when working… */
	locationId?: string | null;
};

/** This type provides the unique identifier of an inventory location that is associated with a SKU within a listing. */
export type EbayInventoryLocationAvailabilityDetails = {
	/** The unique identifier of a seller’s fulfillment center location where inventory is available for the item or item variation.<br><br><span class="tablenote"><b>Note:</b> When creating a location mapping using the <b>createOrReplaceSkuLocationMapping</b> method, the value entered in this field… */
	merchantLocationKey?: string | null;
};

/** This type provides an array of locations that are associated with a SKU within a listing. */
export type EbayInventoryLocationMapping = {
	/** This array represents a collection of fulfillment center locations mapped to a SKU.<br><br><span class="tablenote"><b>Note:</b> Only the first 50 locations mapped to a SKU will be considered when calculating estimated delivery dates. Sellers can set up more than 50 locations using this method,… */
	locations?: Array<EbayInventoryLocationAvailabilityDetails> | null;
};

/** This type is used by the base response payload for the <strong>getInventoryLocations</strong> call. */
export type EbayInventoryLocationResponse = {
	/** The URI of the current page of results from the result set. */
	href?: string | null;
	/** The number of items returned on a single page from the result set. */
	limit?: number | null;
	/** The URI for the following page of results. This value is returned only if there is an additional page of results to display from the result set. <br><br><b>Max length</b>: 2048 */
	next?: string | null;
	/** The number of results skipped in the result set before listing the first returned result. This value is set in the request with the <b>offset</b> query parameter. <p class="tablenote"><strong>Note: </strong>The items in a paginated result set use a zero-based list where the first item in the… */
	offset?: number | null;
	/** The URI for the preceding page of results. This value is returned only if there is a previous page of results to display from the result set. <br><br><b>Max length</b>: 2048 */
	prev?: string | null;
	/** The total number of items retrieved in the result set.<br><br>If no items are found, this field is returned with a value of <code>0</code>. */
	total?: number | null;
	/** An array of one or more of the merchant's inventory locations. */
	locations?: Array<EbayInventoryInventoryLocationResponse> | null;
};

/** This type provides name and contact information about the manufacturer of the item. */
export type EbayInventoryManufacturer = {
	/** The first line of the product manufacturer's street address.<br><br><b>Max length</b>: 180 characters */
	addressLine1?: string | null;
	/** The second line of the product manufacturer's street address. This field is not always used, but can be used for secondary address information such as 'Suite Number' or 'Apt Number'.<br><br><b>Max length</b>: 180 characters */
	addressLine2?: string | null;
	/** The city of the product manufacturer's street address.<br><br><b>Max length</b>: 64 characters */
	city?: string | null;
	/** The company name of the product manufacturer.<br><br><b>Max length</b>: 100 characters */
	companyName?: string | null;
	/** The contact URL of the product manufacturer.<br><br><b>Max length</b>: 250 characters */
	contactUrl?: string | null;
	/** This defines the list of valid country codes, adapted from http://www.iso.org/iso/country_codes, ISO 3166-1 country code. List elements take the following form to identify a two-letter code with a short name in English, a three-digit code, and a three-letter code: For example, the entry for… */
	country?: string | null;
	/** The product manufacturer's business email address.<br><br><b>Max length</b>: 180 characters */
	email?: string | null;
	/** The product manufacturer's business phone number.<br><br><b>Max length</b>: 64 characters */
	phone?: string | null;
	/** The postal code of the product manufacturer's street address.<br><br><b>Max length</b>: 9 characters */
	postalCode?: string | null;
	/** The state or province of the product manufacturer's street address.<br><br><b>Max length</b>: 64 characters */
	stateOrProvince?: string | null;
};

/** This type is used to display the results of each listing that the seller attempted to migrate. */
export type EbayInventoryMigrateListingResponse = {
	/** If one or more errors occur with the attempt to migrate the listing, this container will be returned with detailed information on each error. */
	errors?: Array<EbayInventoryError> | null;
	/** This field will only be returned for a multiple-variation listing that the seller attempted to migrate. Its value is auto-generated by eBay. For a multiple-variation listing that is successfully migrated to the new Inventory model, eBay automatically creates an inventory item group object for… */
	inventoryItemGroupKey?: string | null;
	/** This container exists of an array of SKU values and offer IDs. For single-variation listings, this will only be one SKU value and one offer ID (if listing was successfully migrated), but multiple SKU values and offer IDs will be returned for multiple-variation listings. */
	inventoryItems?: Array<EbayInventoryInventoryItemListing> | null;
	/** The unique identifier of the eBay listing that the seller attempted to migrate. */
	listingId?: string | null;
	/** This is the unique identifier of the eBay Marketplace where the listing resides. The value fo the eBay US site will be <code>EBAY_US</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/inventory/types/slr:MarketplaceEnum'>eBay API documentation</a> */
	marketplaceId?: string | null;
	/** This field is returned for each listing that the seller attempted to migrate. See the <strong>HTTP status codes</strong> table to see which each status code indicates. */
	statusCode?: number | null;
	/** If one or more warnings occur with the attempt to migrate the listing, this container will be returned with detailed information on each warning. It is possible that a listing can be successfully migrated even if a warning occurs. */
	warnings?: Array<EbayInventoryError> | null;
};

/** This type is used by the <strong>compatibilityProperties</strong> container to identify a motor vehicle using name/value pairs. */
export type EbayInventoryNameValueList = {
	/** This string value identifies the motor vehicle aspect, such as 'make', 'model', 'year', 'trim', and 'engine'. Typically, the make, model, and year of the motor vehicle are always required, with the trim and engine being necessary sometimes, but it will be dependent on the part or accessory, and… */
	name?: string | null;
	/** This string value identifies the motor vehicle aspect specified in the corresponding <strong>name</strong> field. For example, if the <strong>name</strong> field is 'make', this field may be 'Toyota', or if the <strong>name</strong> field is 'model', this field may be 'Camry'.<br><br>The <a… */
	value?: string | null;
};

/** This type is used by the response payload of the <strong>createOffer</strong> and <strong>updateOffer</strong> calls. The <strong>offerId</strong> field contains the unique identifier for the offer if the offer is successfully created by the <strong>createOffer</strong> call. The… */
export type EbayInventoryOfferResponse = {
	/** The unique identifier of the offer that was just created with a <strong>createOffer</strong> call. It is not returned if the <strong>createOffer</strong> call fails to create an offer. This identifier will be needed for many offer-related calls. <p> <span class="tablenote"><strong>Note:</strong>… */
	offerId?: string | null;
	/** This container will contain an array of errors and/or warnings when a call is made, and errors and/or warnings occur. */
	warnings?: Array<EbayInventoryError> | null;
};

/** This type is used to indicate the status of each offer that the user attempted to publish. If an offer is successfully published, an eBay listing ID (also known as an Item ID) is returned. If there is an issue publishing the offer and creating the new eBay listing, the information about why the… */
export type EbayInventoryOfferResponseWithListingId = {
	/** This container will be returned if there were one or more errors associated with publishing the offer. */
	errors?: Array<EbayInventoryError> | null;
	/** The unique identifier of the newly-created eBay listing. This field is only returned if the seller successfully published the offer and created the new eBay listing. */
	listingId?: string | null;
	/** The unique identifier of the offer that the seller published (or attempted to publish). */
	offerId?: string | null;
	/** The HTTP status code returned in this field indicates the success or failure of publishing the offer specified in the <strong>offerId</strong> field. See the <strong>HTTP status codes</strong> table to see which each status code indicates. */
	statusCode?: number | null;
	/** This container will be returned if there were one or more warnings associated with publishing the offer. */
	warnings?: Array<EbayInventoryError> | null;
};

/** This type is used by the <strong>bulkCreateOffer</strong> response to show the status of each offer that the seller attempted to create with the <strong>bulkCreateOffer</strong> method. For each offer that is created successfully, the returned <strong>statusCode</strong> value should be… */
export type EbayInventoryOfferSkuResponse = {
	/** This container will be returned at the offer level, and will contain one or more errors if any occurred with the attempted creation of the corresponding offer. */
	errors?: Array<EbayInventoryError> | null;
	/** This enumeration value indicates the listing format of the offer. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/inventory/types/slr:FormatTypeEnum'>eBay API documentation</a> */
	format?: string | null;
	/** This enumeration value is the unique identifier of the eBay marketplace for which the offer will be made available. This enumeration value should be the same for all offers since the <strong>bulkCreateOffer</strong> method can only be used to create offers for one eBay marketplace at a time. For… */
	marketplaceId?: string | null;
	/** The unique identifier of the newly-created offer. This identifier should be automatically created by eBay if the creation of the offer was successful. It is not returned if the creation of the offer was not successful. In which case, the user may want to scan the corresponding… */
	offerId?: string | null;
	/** The seller-defined Stock-Keeping Unit (SKU) of the inventory item. The <strong>sku</strong> value is required for each product offer that the seller is trying to create, and it is always returned to identified the product that is associated with the offer. */
	sku?: string | null;
	/** The integer value returned in this field is the http status code. If an offer is created successfully, the value returned in this field should be <code>200</code>. A user can view the <strong>HTTP status codes</strong> section for information on other status codes that may be returned with the… */
	statusCode?: number | null;
	/** This container will be returned at the offer level, and will contain one or more warnings if any occurred with the attempted creation of the corresponding offer. Note that it is possible that an offer can be created successfully even if one or more warnings are triggered. */
	warnings?: Array<EbayInventoryError> | null;
};

/** This type is used by the base response of the <strong>getOffers</strong> call, and it is an array of one or more of the seller's offers, along with pagination data. */
export type EbayInventoryOffers = {
	/** This is the URL to the current page of offers. */
	href?: string | null;
	/** This integer value is the number of offers that will be displayed on each results page. */
	limit?: number | null;
	/** This is the URL to the next page of offers. This field will only be returned if there are additional offers to view. */
	next?: string | null;
	/** This container is an array of one or more of the seller's offers for the SKU value that is passed in through the required <strong>sku</strong> query parameter.<br><br><span class="tablenote"> <strong>Note:</strong> Currently, the Inventory API does not support the same SKU across multiple eBay… */
	offers?: Array<EbayInventoryEbayOfferDetailsWithAll> | null;
	/** This is the URL to the previous page of offers. This field will only be returned if there are previous offers to view. */
	prev?: string | null;
	/** This integer value indicates the number of offers being displayed on the current page of results. This number will generally be the same as the <strong>limit</strong> value if there are additional pages of results to view. <br><br><span class="tablenote"><strong>Note:</strong> The same SKU can… */
	size?: number | null;
	/** This integer value is the total number of offers that exist for the specified SKU value. Based on this number and on the <strong>limit</strong> value, the seller may have to toggle through multiple pages to view all offers. <br><br><span class="tablenote"><strong>Note:</strong> The same SKU can… */
	total?: number | null;
};

/** This type is used to express the regular operating hours of a merchant's store or fulfillment center during the days of the week. */
export type EbayInventoryOperatingHours = {
	/** A <strong>dayOfWeekEnum</strong> value is required for each day of the week that the store location has regular operating hours. <br><br>This field is returned if operating hours are defined for the store location. For implementation help, refer to <a… */
	dayOfWeekEnum?: string | null;
	/** This container is used to define the opening and closing times of a store location's working day (defined in the <strong>dayOfWeekEnum</strong> field). An <strong>intervals</strong> container is needed for each day of the week that the store location is open. If a store location closes for lunch… */
	intervals?: Array<EbayInventoryInterval> | null;
};

/** This type defines the override dates for cut-off times. This allows sellers to set special hours for their inventory location and specify different cut-off times on these days. */
export type EbayInventoryOverrides = {
	/** This field is used to override the cut-off time(s) specified in the <b>weeklySchedule</b> container. If an order is placed after this time in the specified date or date range, it will be handled by the seller on the following day.<br><br><b>Format:</b> <code>00:00</code> */
	cutOffTime?: string | null;
	/** The end date of the cut-off time override in <a href="https://www.iso.org/iso-8601-date-and-time-format.html " title="https://www.iso.org " target="_blank">ISO 8601</a> format, which is based on the 24-hour Coordinated Universal Time (UTC) clock.<br><br><span class="tablenote"><b>Note:</b> If… */
	endDate?: string | null;
	/** The start date of the cut-off time override in <a href="https://www.iso.org/iso-8601-date-and-time-format.html " title="https://www.iso.org " target="_blank">ISO 8601</a> format, which is based on the 24-hour Coordinated Universal Time (UTC) clock.<br><br><span class="tablenote"><b>Note:</b> If… */
	startDate?: string | null;
};

/** This type is used to indicate the package type, weight, and dimensions of the shipping package. Package weight and dimensions are required when calculated shipping rates are used, and weight alone is required when flat-rate shipping is used, but with a weight surcharge. See the <a… */
export type EbayInventoryPackageWeightAndSize = {
	/** This container is used to indicate the length, width, and height of the shipping package that will be used to ship the inventory item. The dimensions of a shipping package are needed when calculated shipping is used.<br><br>This container will be returned if package dimensions are set for the… */
	dimensions?: EbayInventoryDimension | null;
	/** This enumeration value indicates the type of shipping package used to ship the inventory item. The supported values for this field can be found in the <a href="/api-docs/sell/inventory/types/slr:PackageTypeEnum" target="_blank">PackageTypeEnum</a> type.<br><br>This field will be returned if the… */
	packageType?: string | null;
	/** A value of <code>true</code> indicates that the package is irregular and cannot go through the stamping machine at the shipping service office. This field applies to calculated shipping only. Irregular packages require special or fragile handling. */
	shippingIrregular?: boolean | null;
	/** This container is used to specify the weight of the shipping package that will be used to ship the inventory item. The weight of a shipping package are needed when calculated shipping is used, or if flat-rate shipping rates are used, but with a weight surcharge.<br><br>This field will be… */
	weight?: EbayInventoryWeight | null;
};

/** This type is used to specify/indicate the quantity of the inventory item that is available for an In-Store Pickup order at the merchant's physical store (specified by the <strong>merchantLocationKey</strong> field). */
export type EbayInventoryPickupAtLocationAvailability = {
	/** The enumeration value in this field indicates the availability status of the inventory item at the merchant's physical store specified by the <strong>pickupAtLocationAvailability.merchantLocationKey</strong> field. This field is required if the <strong>pickupAtLocationAvailability</strong>… */
	availabilityType?: string | null;
	/** This container is used to indicate how soon an In-Store Pickup order will be available for pickup by the buyer after the order takes place. This container is required if the <strong>pickupAtLocationAvailability</strong> container is used, and is always returned with the… */
	fulfillmentTime?: EbayInventoryTimeDuration | null;
	/** The unique identifier of a merchant's store where the In-Store Pickup inventory item is currently located, or where inventory will be sent to. If the merchant's store is currently awaiting for inventory, the <strong>availabilityType</strong> value should be <code>SHIP_TO_STORE</code>. This field… */
	merchantLocationKey?: string | null;
	/** This integer value indicates the quantity of the inventory item that is available for In-Store Pickup at the store identified by the <strong>merchantLocationKey</strong> value. The value of <strong>quantity</strong> should be an integer value greater than <code>0</code>, unless the inventory… */
	quantity?: number | null;
};

/** This type is used to display the result for each offer and/or inventory item that the seller attempted to update with a <strong>bulkUpdatePriceQuantity</strong> call. If any errors or warnings occur, the error/warning data is returned at the offer/inventory item level. */
export type EbayInventoryPriceQuantityResponse = {
	/** This array will be returned if there were one or more errors associated with the update to the offer or inventory item record. */
	errors?: Array<EbayInventoryError> | null;
	/** The unique identifier of the offer that was updated. This field will not be returned in situations where the seller is only updating the total 'ship-to-home' quantity of an inventory item record. */
	offerId?: string | null;
	/** This is the seller-defined SKU value of the product. This field is returned whether the seller attempted to update an offer with the SKU value or just attempted to update the total 'ship-to-home' quantity of an inventory item record.<br><br><strong>Max Length</strong>: 50<br> */
	sku?: string | null;
	/** The value returned in this container will indicate the status of the attempt to update the price and/or quantity of the offer (specified in the corresponding <strong>offerId</strong> field) or the attempt to update the total 'ship-to-home' quantity of an inventory item (specified in the… */
	statusCode?: number | null;
	/** This array will be returned if there were one or more warnings associated with the update to the offer or inventory item record. */
	warnings?: Array<EbayInventoryError> | null;
};

/** This type is used to specify the listing price for the product and settings for the Minimum Advertised Price and Strikethrough Pricing features. The <strong>price</strong> field must be supplied before an offer is published, but a seller may create an offer without supplying a price initially.… */
export type EbayInventoryPricingSummary = {
	/** This field indicates the lowest price at which the seller is willing to sell an item through an auction listing. Note that setting a Reserve Price will incur a listing fee of $5 or 7.5% of the Reserve Price, whichever is greater. The minimum fee is $5.<br><br><span… */
	auctionReservePrice?: EbayInventoryAmount | null;
	/** This field indicates the minimum bidding price for the auction. The bidding starts at this price.<br><br><span class="tablenote"><b>Note:</b> If the <b>auctionReservePrice</b> is also specified, the value of <b>auctionStartPrice</b> must be lower than the value of <b>auctionReservePrice</b>.</span> */
	auctionStartPrice?: EbayInventoryAmount | null;
	/** This container is needed if the Minimum Advertised Price (MAP) feature will be used in the offer. Minimum Advertised Price (MAP) is an agreement between suppliers (or manufacturers (OEM)) and the retailers (sellers) stipulating the lowest price an item is allowed to be advertised at. Sellers can… */
	minimumAdvertisedPrice?: EbayInventoryAmount | null;
	/** This field is needed if the Strikethrough Pricing (STP) feature will be used in the offer. This field indicates that the product was sold for the price in the <strong>originalRetailPrice</strong> field on an eBay site, or sold for that price by a third-party retailer. When using the… */
	originallySoldForRetailPriceOn?: string | null;
	/** This container is needed if the Strikethrough Pricing (STP) feature will be used in the offer. The dollar value passed into this field indicates the original retail price set by the manufacturer (OEM). eBay does not maintain or validate the value supplied here by the seller. The dollar value in… */
	originalRetailPrice?: EbayInventoryAmount | null;
	/** This is the listing price of the product. A listing price must be specified before publishing an offer, but it is possible to create an offer without a price.<br><br>For published offers, this container will always be returned, but for unpublished offers, this container will only be returned if… */
	price?: EbayInventoryAmount | null;
	/** This field is needed if the Minimum Advertised Price (MAP) feature will be used in the offer. This field is only applicable if an eligible US seller is using the Minimum Advertised Price (MAP) feature and a <strong>minimumAdvertisedPrice</strong> has been specified. The value set in this field… */
	pricingVisibility?: string | null;
};

/** This type is used to define the product details, such as a title, a product description, product aspects/item specifics, and links to images for the product. Optionally, in a <strong>createOrReplaceInventoryItem</strong> call, a seller can pass in an eBay Product Identifier (ePID) or a Global… */
export type EbayInventoryProduct = {
	/** This is a collection of item specifics (aka product aspects) name-value pairs that provide more information about the product and might make it easier for buyers to find. To view required/recommended product aspects/item specifics names (and corresponding values) for a specific eBay category,… */
	aspects?: string | null;
	/** The brand of the product. This field is often paired with the <strong>mpn</strong> field to identify a specific product by Manufacturer Part Number. This field is conditionally required if the eBay category requires a Manufacturer Part Number (MPN) value. If eBay is able to find a product match… */
	brand?: string | null;
	/** The description of the product. The description of an existing inventory item can be added or modified with a <strong>createOrReplaceInventoryItem</strong> call. The description of an inventory item is automatically populated if the seller specifies an eBay Product ID (ePID) or a Global Trade… */
	description?: string | null;
	/** The European Article Number/International Article Number (EAN) for the product. Although an ePID value is preferred when trying to find a product match in the eBay Catalog, this field can also be used in an attempt to find a product match in the eBay Catalog. If a product match is found in the… */
	ean?: Array<string> | null;
	/** The eBay Product Identifier (ePID) for the product. This field can be used to directly identify an eBay Catalog product. Based on its specified ePID value, eBay will search for the product in the eBay Catalog, and if a match is found, the inventory item is automatically populated with available… */
	epid?: string | null;
	/** An array of one or more links to images for the product. URLs must use the "HTTPS" protocol. Images can be self-hosted by the seller, or sellers can use the <a href="/Devzone/XML/docs/Reference/eBay/UploadSiteHostedPictures.html " target="_blank">UploadSiteHostedPictures</a> call of the Trading… */
	imageUrls?: Array<string> | null;
	/** The International Standard Book Number (ISBN) value for the product. Although an ePID value is preferred when trying to find a product match in the eBay Catalog, this field can also be used in an attempt to find a product match in the eBay Catalog. If a product match is found in the eBay… */
	isbn?: Array<string> | null;
	/** The Manufacturer Part Number (MPN) of a product. This field is paired with the <strong>brand</strong> field to identify a product. Some eBay categories require MPN values. The <a href="/api-docs/commerce/taxonomy/resources/category_tree/methods/getItemAspectsForCategory"… */
	mpn?: string | null;
	/** A subtitle is an optional listing feature that allows the seller to provide more information about the product, possibly including keywords that may assist with search results. An additional listing fee will be charged to the seller if a subtitle is used. For more information on using listing… */
	subtitle?: string | null;
	/** The title of an inventory item can be added or modified with a <strong>createOrReplaceInventoryItem</strong> call. Although not immediately required, a title will be needed before an offer with the inventory item is published. The title of an inventory item is automatically populated if the… */
	title?: string | null;
	/** The Universal Product Code (UPC) value for the product. Although an ePID value is preferred when trying to find a product match in the eBay Catalog, this field can also be used in an attempt to find a product match in the eBay Catalog. If a product match is found in the eBay Catalog, the… */
	upc?: Array<string> | null;
	/** An array of one or more <b>videoId</b> values for the product. A video ID is a unique identifier that is automatically created by eBay when a seller successfully uploads a video to eBay using the <a href="/api-docs/commerce/media/resources/video/methods/uploadVideo "… */
	videoIds?: Array<string> | null;
};

/** This type is used to specify the details of a motor vehicle that is compatible with the inventory item specified through the SKU value in the call URI. */
export type EbayInventoryProductFamilyProperties = {
	/** <div class="msgbox_important"><p class="msgbox_importantInDiv" data-mc-autonum="&lt;b&gt;&lt;span style=&quot;color: #dd1e31;&quot; class=&quot;mcFormatColor&quot;&gt;Important! &lt;/span&gt;&lt;/b&gt;"><span class="autonumber"><span><b><span style="color: #dd1e31;"… */
	engine?: string | null;
	/** <div class="msgbox_important"><p class="msgbox_importantInDiv" data-mc-autonum="&lt;b&gt;&lt;span style=&quot;color: #dd1e31;&quot; class=&quot;mcFormatColor&quot;&gt;Important! &lt;/span&gt;&lt;/b&gt;"><span class="autonumber"><span><b><span style="color: #dd1e31;"… */
	make?: string | null;
	/** <div class="msgbox_important"><p class="msgbox_importantInDiv" data-mc-autonum="&lt;b&gt;&lt;span style=&quot;color: #dd1e31;&quot; class=&quot;mcFormatColor&quot;&gt;Important! &lt;/span&gt;&lt;/b&gt;"><span class="autonumber"><span><b><span style="color: #dd1e31;"… */
	model?: string | null;
	/** <div class="msgbox_important"><p class="msgbox_importantInDiv" data-mc-autonum="&lt;b&gt;&lt;span style=&quot;color: #dd1e31;&quot; class=&quot;mcFormatColor&quot;&gt;Important! &lt;/span&gt;&lt;/b&gt;"><span class="autonumber"><span><b><span style="color: #dd1e31;"… */
	trim?: string | null;
	/** <div class="msgbox_important"><p class="msgbox_importantInDiv" data-mc-autonum="&lt;b&gt;&lt;span style=&quot;color: #dd1e31;&quot; class=&quot;mcFormatColor&quot;&gt;Important! &lt;/span&gt;&lt;/b&gt;"><span class="autonumber"><span><b><span style="color: #dd1e31;"… */
	year?: string | null;
};

/** This type is used to identify a motor vehicle that is compatible with the corresponding inventory item (the SKU that is passed in as part of the call URI). The motor vehicle can be identified through an eBay Product ID or a K-Type value. The <strong>gtin</strong> field (for inputting Global… */
export type EbayInventoryProductIdentifier = {
	/** This field can be used if the seller already knows the eBay catalog product ID (ePID) associated with the motor vehicle that is to be added to the compatible product list. If this eBay catalog product ID is found in the eBay product catalog, the motor vehicle properties (e.g. make, model, year,… */
	epid?: string | null;
	/** This field can be used if the seller knows the Global Trade Item Number for the motor vehicle that is to be added to the compatible product list. If this GTIN value is found in the eBay product catalog, the motor vehicle properties (e.g. make, model, year, engine, and trim will automatically get… */
	gtin?: string | null;
	/** This field can be used if the seller knows the K Type Number for the motor vehicle that is to be added to the compatible product list. If this K Type value is found in the eBay product catalog, the motor vehicle properties (e.g. make, model, year, engine, and trim) will automatically get picked… */
	ktype?: string | null;
};

/** This type is used to define the <b>pictograms</b> and <b>statement</b> containers, and the optional <b>component</b> field, that provide product safety and compliance related information. */
export type EbayInventoryProductSafety = {
	/** This field is used by the seller to provide product safety component information for the listing. For example, component information can include specific warnings related to product safety, such as 'Tipping hazard'. <br><br><span class="tablenote"><b>Note:</b> Component information can only be… */
	component?: string | null;
	/** An array of comma-separated string values used to provide product safety pictogram(s) for the listing.<br><br>If your product shows universal product safety or compliance symbols, please select the values corresponding to the product safety pictograms for display in the product safety section of… */
	pictograms?: Array<string> | null;
	/** An array of comma-separated string values used to provide product safety statement(s) for the listing.<br><br>If your product shows universal product safety or compliance warnings, please select the values corresponding to the product safety statements for display in the product safety section… */
	statements?: Array<string> | null;
};

/** This type is used by the base response payload of the <strong>publishOffer</strong> and <strong>publishOfferByInventoryItemGroup</strong> calls. */
export type EbayInventoryPublishResponse = {
	/** The unique identifier of the newly created eBay listing. This field is returned if the single offer (if <strong>publishOffer</strong> call was used) or group of offers in an inventory item group (if <strong>publishOfferByInventoryItemGroup</strong> call was used) was successfully converted into… */
	listingId?: string | null;
	/** This container will contain an array of errors and/or warnings if any occur when a <strong>publishOffer</strong> or <strong>publishOfferByInventoryItemGroup</strong> call is made. */
	warnings?: Array<EbayInventoryError> | null;
};

/** This type lists regional product compliance policies to be used by an offer when it is published and converted to a listing. */
export type EbayInventoryRegionalProductCompliancePolicies = {
	/** The array of country-specific product compliance policies to be used by an offer when it is published and converted to a listing. */
	countryPolicies?: Array<EbayInventoryCountryPolicy> | null;
};

/** This type lists regional take-back policies to be used by an offer when it is published and converted to a listing. */
export type EbayInventoryRegionalTakeBackPolicies = {
	/** The array of country-specific take-back policies to be used by an offer when it is published and converted to a listing. */
	countryPolicies?: Array<EbayInventoryCountryPolicy> | null;
};

/** Type defining regulatory information that the seller is required to disclose. */
export type EbayInventoryRegulatory = {
	/** This container provides a collection of regulatory documents associated with the listing.<br><br>For information on removing one or more files from a listing using the <a href= "/api-docs/sell/inventory/resources/offer/methods/updateOffer" target="_blank">updateOffer</a> method, see <a href=… */
	documents?: Array<EbayInventoryDocument> | null;
	/** This container provides information about the energy efficiency for certain durable goods.<br><br><span class="tablenote"><b>Note:</b> This container can be used to provide European energy efficiency (EEK) information for listings in the <b>Tyres</b> and <b>Appliance</b> categories for sellers… */
	energyEfficiencyLabel?: EbayInventoryEnergyEfficiencyLabel | null;
	/** This container is used by the seller to provide hazardous material information for the listing.<br><br>The <b>statements</b> element is required to complete the Hazmat section of a listing.<br><br>The following elements are… */
	hazmat?: EbayInventoryHazmat | null;
	/** This container provides information about the manufacturer of the item.<br><br><span class="tablenote"><b>Note:</b> As a part of General Product Safety Regulation (GPSR) requirements effective on December 13th, 2024, sellers operating in, or shipping to, EU-based countries or Northern Ireland… */
	manufacturer?: EbayInventoryManufacturer | null;
	/** This container is used to provide product safety information for the listing. One of the following elements is required to complete the Product Safety section for a listing: <b>pictograms</b> or <b>statements</b>. The <b>component</b> element is optional.<br><br><span… */
	productSafety?: EbayInventoryProductSafety | null;
	/** This field represents the repair index for the listing.<br><br>The repair index identifies the manufacturer's repair score for a product (i.e., how easy is it to repair the product.) This field is a floating point value between 0.0 (i.e., difficult to repair,) and 10.0 (i.e., easily… */
	repairScore?: number | null;
	/** This container provides information about the EU-based Responsible Persons or entities associated with the listing.<br><br>A maximum of 5 EU Responsible Persons are supported.<br><br><span class="tablenote"><b>Note:</b> As a part of General Product Safety Regulation (GPSR) requirements effective… */
	responsiblePersons?: Array<EbayInventoryResponsiblePerson> | null;
};

/** This type provides information, such as name and contact details, for an EU-based Responsible Person or entity, associated with the product. */
export type EbayInventoryResponsiblePerson = {
	/** The first line of the Responsible Person's street address.<br><br><b>Max length</b>: 180 characters */
	addressLine1?: string | null;
	/** The second line of the Responsible Person's address. This field is not always used, but can be used for secondary address information such as 'Suite Number' or 'Apt Number'.<br><br><b>Max length</b>: 180 characters */
	addressLine2?: string | null;
	/** The city of the Responsible Person's street address.<br><br><b>Max length</b>: 64 characters */
	city?: string | null;
	/** The name of the Responsible Person or entity.<br><br><b>Max length</b>: 100 characters */
	companyName?: string | null;
	/** The contact URL of the Responsible Person or entity.<br><br><b>Max length</b>: 250 characters */
	contactUrl?: string | null;
	/** This defines the list of valid country codes, adapted from http://www.iso.org/iso/country_codes, ISO 3166-1 country code. List elements take the following form to identify a two-letter code with a short name in English, a three-digit code, and a three-letter code: For example, the entry for… */
	country?: string | null;
	/** The Responsible Person's email address.<br><br><b>Max length</b>: 180 characters */
	email?: string | null;
	/** The Responsible Person's business phone number.<br><br><b>Max length</b>: 64 characters */
	phone?: string | null;
	/** The postal code of the Responsible Person's street address.<br><br><b>Max length</b>: 9 characters */
	postalCode?: string | null;
	/** The state of province of the Responsible Person's street address.<br><br><b>Max length</b>: 64 characters */
	stateOrProvince?: string | null;
	/** The type(s) associated with the Responsible Person or entity.<br><br><span class="tablenote"><b>Note:</b> Currently, the only supported value is <code>EUResponsiblePerson</code>.</span> */
	types?: Array<string> | null;
};

/** This type is used by the <b>createInventoryLocation</b> call to specify cut-off time(s) for an inventory location, as well as any overrides for these times. */
export type EbayInventorySameDayShippingCutOffTimes = {
	/** This container can be used to override the existing cut-off time(s), specified in the <b>weeklySchedule</b> container, for a specific date or date range. */
	overrides?: Array<EbayInventoryOverrides> | null;
	/** This container is used to specify the weekly schedule for shipping and handling cut-off times. A cut-off time is required for each business day that the fulfillment center operates. Any orders made after the specified <b>cutOffTime</b> on the specified day(s) of the week will be handled on the… */
	weeklySchedule?: Array<EbayInventoryWeeklySchedule> | null;
};

/** This type is used to specify the total 'ship-to-home' quantity of the inventory items that will be available for purchase through one or more published offers. */
export type EbayInventoryShipToLocationAvailabilityWithAll = {
	/** This container is used to specify the quantity of the inventory item that is available for purchase, allocated by the offer types. */
	allocationByFormat?: EbayInventoryFormatAllocation | null;
	/** This container is used to set the available quantity of the inventory item at one or more warehouse locations.<br><br>This container will be returned if the available quantity is set for one or more inventory locations. */
	availabilityDistributions?: Array<EbayInventoryAvailabilityDistribution> | null;
	/** <div class="msgbox_important"><p class="msgbox_importantInDiv" data-mc-autonum="&lt;b&gt;&lt;span style=&quot;color: #dd1e31;&quot; class=&quot;mcFormatColor&quot;&gt;Important! &lt;/span&gt;&lt;/b&gt;"><span class="autonumber"><span><b><span style="color: #dd1e31;"… */
	quantity?: number | null;
};

/** This type is used if the seller wants to override the shipping costs or surcharge associated with a specific domestic or international shipping service option defined in the fulfillment listing policy that is being applied toward the offer. The shipping-related costs that can be overridden… */
export type EbayInventoryShippingCostOverride = {
	/** The dollar value passed into this field will override the additional shipping cost that is currently set for the applicable shipping service option. The "Additional shipping cost" is the cost to ship each additional identical product to the buyer using the corresponding shipping service. The… */
	additionalShippingCost?: EbayInventoryAmount | null;
	/** The integer value input into this field, along with the <strong>shippingServiceType</strong> value, sets which domestic or international shipping service option in the fulfillment policy will be modified with updated shipping costs. Specifically, the… */
	priority?: number | null;
	/** The dollar value passed into this field will override the shipping cost that is currently set for the applicable shipping service option. This value will be the cost to ship one item to the buyer using the corresponding shipping service. The shipping service option in the fulfillment policy to… */
	shippingCost?: EbayInventoryAmount | null;
	/** This enumerated value indicates whether the shipping service specified in the <strong>priority</strong> field is a domestic or an international shipping service option. To override the shipping costs for a specific domestic shipping service in the fulfillment listing policy, this field should be… */
	shippingServiceType?: string | null;
	/** <span class="tablenote"> <strong>Note:</strong> DO NOT USE THIS FIELD. Shipping surcharges for shipping service options can no longer be set with fulfillment business policies. To set a shipping surcharge for a shipping service option, only the <b>Shipping rate tables</b> tool in My eBay can be… */
	surcharge?: EbayInventoryAmount | null;
};

/** This type is used to express the special operating hours of a store location on a specific date. A <strong>specialHours</strong> container is needed when the store's opening hours on a specific date are different than the normal operating hours on that particular day of the week. */
export type EbayInventorySpecialHours = {
	/** A <strong>date</strong> value is required for each specific date that the store location has special operating hours or is closed for that date. <br><br>The timestamp is formatted as an <a href="https://www.iso.org/iso-8601-date-and-time-format.html " title="https://www.iso.org "… */
	date?: string | null;
	/** This array is used to set the operating hours for the date specified in the corresponding <strong>date</strong> field. These special operating hours on this specific date will override the normal operating hours for that day of the week that is specified through the… */
	intervals?: Array<EbayInventoryInterval> | null;
};

/** This type is used to specify product aspects for which variations within an inventory item group vary, and the order in which they appear in the listing. For example, t-shirts in an inventory item group may be available in multiple sizes and colors. */
export type EbayInventorySpecification = {
	/** This is the name of product variation aspect. Typically, for clothing, typical aspect names are <code>"Size"</code> and <code>"Color"</code>. Product variation aspects are not required immediately upon creating an inventory item group, but these aspects will be required before a… */
	name?: string | null;
	/** This is an array of values pertaining to the corresponding product variation aspect (specified in the <strong>name</strong> field). Below is a sample of how these values will appear under a <strong>specifications</strong> container: <br> <pre><code>"specifications": [{<br> "name": "Size",<br>… */
	values?: Array<string> | null;
};

/** This type is used to enable the use of a sales-tax table, to pass in a tax exception category code, or to specify a VAT percentage.<br><br><span class="tablenote"><b>Note:</b> Sales-tax tables are available only for the US and Canada marketplaces.</span> */
export type EbayInventoryTax = {
	/** When set to <code>true</code>, the seller's account-level sales-tax table will be used to calculate sales tax for an order.<br><br><span class="tablenote"><b>Note:</b> Sales-tax tables are available only for the US and Canada marketplaces.</span><br><div class="msgbox_important"><p… */
	applyTax?: boolean | null;
	/** The tax exception category code. If this field is used, sales tax will also apply to a service/fee, and not just the item price. This is to be used only by sellers who have opted into sales tax being calculated by a sales tax calculation vendor. If you are interested in becoming a tax… */
	thirdPartyTaxCategory?: string | null;
	/** This value is the Value Add Tax (VAT) rate for the item, if any. When a VAT percentage is specified, the item's VAT information appears on the listing's View Item page. In addition, the seller can choose to print an invoice that includes the item's net price, VAT percent, VAT amount, and total… */
	vatPercentage?: number | null;
};

/** This type is used to indicate the fulfillment time for an In-Store Pickup order, or for an order than will be shipped to the buyer. */
export type EbayInventoryTimeDuration = {
	/** This enumeration value indicates the time unit used to specify the fulfillment time, such as <code>BUSINESS_DAY</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/inventory/types/slr:TimeDurationUnitEnum'>eBay API documentation</a> */
	unit?: string | null;
	/** The integer value in this field, along with the time unit in the <strong>unit</strong> field, will indicate the fulfillment time.<br><br>For standard orders that will be shipped, this value will indicate the expected fulfillment time if the inventory item is shipped from the inventory location.… */
	value?: number | null;
};

/** This type is used to specify the product aspect(s) where individual items of the group vary, as well as a list of the available variations of those aspects. */
export type EbayInventoryVariesBy = {
	/** This container is used if the seller wants to include multiple images to demonstrate how variations within a multiple-variation listing differ. In this string field, the seller will specify the product aspect where the variations of the inventory item group vary, such as color. If… */
	aspectsImageVariesBy?: Array<string> | null;
	/** This container consists of an array of one or more product aspects where each variation differs, and values for each of those product aspects. This container is not immediately required, but will be required before the first offer of the inventory item group is published. <br><br>If a product… */
	specifications?: Array<EbayInventorySpecification> | null;
};

/** This type describes the weekly schedule for cut-off times. */
export type EbayInventoryWeeklySchedule = {
	/** This field specifies the cut-off times (in 24-hour format) for the business day(s) specified in the <b>dayOfWeekEnum</b> array.<br><br>Cut-off times default to the time zone of the specified address if the <b>timeZoneId</b> is not provided.<br><br><span class="tablenote"><b>Note:</b> If cut-off… */
	cutOffTime?: string | null;
	/** This comma-separated array defines the days of week for which the specified <b>cutOffTime</b> is used. */
	dayOfWeekEnum?: Array<string> | null;
};

/** This type is used to specify the weight (and the unit used to measure that weight) of a shipping package. The <strong>weight</strong> container is conditionally required if the seller will be offering calculated shipping rates to determine shipping cost, or is using flat-rate costs, but charging… */
export type EbayInventoryWeight = {
	/** The unit of measurement used to specify the weight of a shipping package. Both the <strong>unit</strong> and <strong>value</strong> fields are required if the <strong>weight</strong> container is used. If the English system of measurement is being used, the applicable values for weight units are… */
	unit?: string | null;
	/** The actual weight (in the measurement unit specified in the <strong>unit</strong> field) of the shipping package. Both the <strong>unit</strong> and <strong>value</strong> fields are required if the <strong>weight</strong> container is used. If a shipping package weighed 20.5 ounces, the… */
	value?: number | null;
};

/** The base response of the <strong>withdrawOffer</strong> call. */
export type EbayInventoryWithdrawResponse = {
	/** The unique identifier of the eBay listing associated with the offer that was withdrawn. This field will not be returned if the eBay listing was not successfully ended. */
	listingId?: string | null;
	/** This container will be returned if there were one or more warnings associated with the attempt to withdraw the offer. */
	warnings?: Array<EbayInventoryError> | null;
};

/** A type that defines the fields for an ad. */
export type EbayMarketingAd = {
	/** A unique eBay-assigned ID for an ad group in a campaign that uses the Cost Per Click (CPC) funding model. This ID is created after a successful <a href="/api-docs/sell/marketing/resources/adgroup/methods/createAdGroup">createAdGroup</a> call, and all ad groups must be associated with a CPC campaign. */
	adGroupId?: string | null;
	/** A unique eBay-assigned ID that is generated when the ad is created. */
	adId?: string | null;
	/** The current status of the CPC ad.<br /><br /><b>Valid Values:</b><ul><li><code>ACTIVE</code></li><li><code>PAUSED</code></li><li><code>ARCHIVED</code></li></ul><span class="tablenote"><b>Note:</b> This type only applies to the Cost Per Click (CPC) funding model; it does not apply to the Cost Per… */
	adStatus?: string | null;
	/** An array containing alert messages for the ad. */
	alerts?: Array<EbayMarketingAlert> | null;
	/** The user-defined <b>bid percentage</b> (also known as the <i>ad rate</i>) sets the level that eBay increases the visibility in search results for the associated listing. The higher the <b>bidPercentage</b> value, the more eBay promotes the listing. <br><br>The value specified here is also used… */
	bidPercentage?: string | null;
	/** An ID that identifies a single-item listing or multiple-variation listing that is managed with the <a href="/api-docs/sell/inventory/resources/methods" title="Inventory API Reference">Inventory API</a>. <p>The <i>inventory reference ID</i> is a seller-defined value that can be either an… */
	inventoryReferenceId?: string | null;
	/** The enumeration value returned here indicates the type of listing the inventoryReferenceId references. The value returned here will be <code>INVENTORY_ITEM</code> for a single-variation listing, or <code>INVENTORY_ITEM_GROUP</code> for a multiple-variation listing. <p>This field is only returned… */
	inventoryReferenceType?: string | null;
	/** A unique eBay-assigned ID that is generated when a listing is created. */
	listingId?: string | null;
};

/** A container for the details of an existing ad group.<br /><br />An ad group can be added to a campaign that uses the Cost Per Click (CPC) funding model. A campaign may have multiple ad groups. All listings that are promoted in the campaign are included in the ad group.<br /><br /><span… */
export type EbayMarketingAdGroup = {
	/** A unique eBay-assigned ID for an ad group in a campaign that uses the Cost Per Click (CPC) funding model. */
	adGroupId?: string | null;
	/** An enumeration value representing the current status of the ad group.<br /><br /><b>Valid Values:</b><ul><li><code>ACTIVE</code></li><li><code>PAUSED</code></li><li><code>ARCHIVED</code></li></ul> For implementation help, refer to <a… */
	adGroupStatus?: string | null;
	/** A bid amount that applies to all of the keywords in an ad group that do not have individual bids. For all keywords without individual bids, the default bid is the amount that the seller will pay per click for the listings in the ad group in the promoted listings campaign.<br><br><b>Valid… */
	defaultBid?: EbayMarketingAmount | null;
	/** The seller-defined name of the ad group. */
	name?: string | null;
};

/** A container for the details of a paged collection of ad groups.<br /><br /><span class="tablenote"><b>Note:</b> This type only applies to the Cost Per Click (CPC) funding model; it does not apply to the Cost Per Sale (CPS) funding model.</span> */
export type EbayMarketingAdGroupPagedCollectionResponse = {
	/** The details of existing ad groups, such as the name, ID, and status of the ad groups. */
	adGroups?: Array<EbayMarketingAdGroup> | null;
	/** The URI of the current page of results from the result set. */
	href?: string | null;
	/** The number of items returned on a single page from the result set. This value can be set in the request with the <b>limit</b> query parameter. */
	limit?: number | null;
	/** The call URI that can be used to retrieve the next page in the result set. This value is returned only if there is an additional page of results to display from the result set. */
	next?: string | null;
	/** The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter. <p><b>Default:</b> 0</p><br><span class="tablenote"><b>Note: </b>The items in a paginated result set use a zero-based list, where… */
	offset?: number | null;
	/** The call URI that can be used to retrieve the previous page in the result set. Basically, all of the request parameters will remain the same except the offset value, which will be decreased to retrieve the previous page of results. */
	prev?: string | null;
	/** The total number of items retrieved in the result set.<br /><br /><span class="tablenote"><b>Note: </b>If no items are found, this field is returned with a value of <code>0</code>.</span> */
	total?: number | null;
};

/** This type is a container for a list of ad IDs. */
export type EbayMarketingAdIds = {
	/** A list of ad IDs. Only one ad can be deleted per operation and only one adId value will be returned. */
	adIds?: Array<string> | null;
};

/** This type defines the fields that paginate the ads returned by the request. The entire <i>result set</i> consists of 0 or more sequenced <i>response pages</i>, where each page consists of 0 or more items from the complete result set. */
export type EbayMarketingAdPagedCollectionResponse = {
	/** The list of ads that matched the request criteria. */
	ads?: Array<EbayMarketingAd> | null;
	/** The URI of the current page of results from the result set. */
	href?: string | null;
	/** The number of items returned on a single page from the result set. This value can be set in the request with the <b>limit</b> query parameter.<p><b>Default</b>: <code>10</code> */
	limit?: number | null;
	/** The call URI that can be used to retrieve the next page in the result set. Basically, all of the request parameters will remain the same except the offset value, which will be increased to retrieve the next page of results. <br><br><b>Max length</b>: 2048 */
	next?: string | null;
	/** The number of results skipped in the result set before listing the first result on the current page. This value can be set in the request with the <b>offset</b> query parameter. If the <b>offset</b> value is not set, it defaults to zero.<p><b>Default</b>: <code>0</code></p><p… */
	offset?: number | null;
	/** The call URI that can be used to retrieve the previous page in the result set. Basically, all of the request parameters will remain the same except the offset value, which will be decreased to retrieve the previous page of results. <br><br><b>Max length</b>: 2048 */
	prev?: string | null;
	/** The total number of items retrieved in the result set. <br><br>If no items are found, this field is returned with a value of <code>0</code>. */
	total?: number | null;
};

/** This type defines the fields for an ad ID and its associated URL. */
export type EbayMarketingAdReference = {
	/** A unique eBay-assigned ID for an ad. This ID is generated when an ad is created. */
	adId?: string | null;
	/** The getAd URI of an ad. You can use this URI to retrieve the ad. */
	href?: string | null;
};

/** This type is a container for a list of ad IDs and their associated URIs. */
export type EbayMarketingAdReferences = {
	/** A list of ad IDs. An ad ID is generated for each successfully created ad. Only one ad can be created per operation. */
	ads?: Array<EbayMarketingAdReference> | null;
};

/** This type defines the fields returned in an ad response. */
export type EbayMarketingAdResponse = {
	/** A unique eBay-assigned ID for an ad group in a priority strategy campaign that uses the Cost Per Click (CPC) funding model.<span class="tablenote"><b>Note:</b> This field will always be returned for campaigns that use the CPC funding model. It will not be returned for campaigns that use the Cost… */
	adGroupId?: string | null;
	/** A unique eBay-assigned ID for an ad. This ID is generated when an ad is created.<span class="tablenote"><b>Note:</b>This field is only returned when an ad is successfully created for the corresponding listing.</span> */
	adId?: string | null;
	/** An array of errors associated with the request. */
	errors?: Array<EbayMarketingError> | null;
	/** The getAd URI that points to the ad.<span class="tablenote"><b>Note:</b>This field is only returned when an ad is successfully created for the corresponding listing.</span> */
	href?: string | null;
	/** A unique eBay-assigned ID for a listing that is generated when the listing is created. */
	listingId?: string | null;
	/** An HTTP status code indicating if the corresponding ad was successfully created or not. <code>200 Successful</code> should be returned for successfully created ads.<span class="tablenote"><b>Note:</b>A status code is returned for each ad that the seller creates, or attempts to create.</span> */
	statusCode?: number | null;
};

/** A type that contains the fields for the ad update response. */
export type EbayMarketingAdUpdateResponse = {
	/** A unique eBay-assigned ID that is generated when the ad is created. */
	adId?: string | null;
	/** A list of errors associated with the specified listing ID. */
	errors?: Array<EbayMarketingError> | null;
	/** The URI for the ad, which can be used to retrieve the ad. */
	href?: string | null;
	/** A unique eBay-assigned ID that is generated when the listing is created. */
	listingId?: string | null;
	/** An HTTP status code that indicates the response-status of the request. */
	statusCode?: number | null;
};

/** A type that contains the fields for the ad update status by listing ID response. */
export type EbayMarketingAdUpdateStatusByListingIdResponse = {
	/** A unique eBay-assigned ID for an ad group in a campaign that uses the Cost Per Click (CPC) funding model. */
	adGroupId?: string | null;
	/** A list of errors associated with the specified listing ID. */
	errors?: Array<EbayMarketingError> | null;
	/** The URI for the ad, which can be used to retrieve the ad. */
	href?: string | null;
	/** A unique eBay-assigned ID that is generated when the listing is created. */
	listingId?: string | null;
	/** An HTTP status code that indicates the response-status of the request. */
	statusCode?: number | null;
};

/** A type that contains the fields for the ad update status response. */
export type EbayMarketingAdUpdateStatusResponse = {
	/** A unique eBay-assigned ID that is generated when the ad is created. */
	adId?: string | null;
	/** A list of errors associated with the specified listing ID. */
	errors?: Array<EbayMarketingError> | null;
	/** The URI for the ad, which can be used to retrieve the ad. */
	href?: string | null;
	/** An HTTP status code that indicates the response-status of the request. */
	statusCode?: number | null;
};

/** A type that provides additional information for suggested keywords. */
export type EbayMarketingAdditionalInfo = {
	/** The type of additional information provided for the suggested keyword.<br /><br /><strong>Valid Value:</strong> <code>KEYWORD_INSIGHTS</code> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:AdditionalInfoEnum'>eBay API documentation</a> */
	infoType?: string | null;
	/** A list of additional data provided for the suggested keyword. */
	metrics?: Array<EbayMarketingAdditionalInfoData> | null;
};

/** A type that defines the data produced for additional information about suggested keywords. */
export type EbayMarketingAdditionalInfoData = {
	/** The metric used to provide additional information for the suggested keyword.<br /><br /><strong>Valid Values:</strong> <ul><li><code>ACTIVE_SELLER_COUNT</code></li><li><code>SEARCH_VOLUME</code></li></ul> For implementation help, refer to <a… */
	metricKey?: string | null;
	/** The data provided for the specified metric.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> All metric data is compiled for the marketplace associated with the specified campaign ID.</span> */
	value?: string | null;
};

/** This type defines the container for an array of ads. */
export type EbayMarketingAds = {
	/** A list of ad IDs. An ad ID is generated for each successfully created ad. */
	ads?: Array<EbayMarketingAd> | null;
};

/** A type that contains the alert message fields for the ad. */
export type EbayMarketingAlert = {
	/** The type of alert message. For example, an invalid bid percentage. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:AlertTypeEnum'>eBay API documentation</a> */
	alertType?: string | null;
	/** A description of the alert including dimensions and aspects. */
	details?: Array<EbayMarketingAlertDetails> | null;
};

/** A type that contains the alert detail fields. */
export type EbayMarketingAlertDetails = {
	/** The dimension information of the alert including keys and values. */
	dimension?: EbayMarketingAlertDimension | null;
	/** The aspect information of the alert including keys and values. */
	aspect?: EbayMarketingAspect | null;
};

/** A type that contains the dimension fields. */
export type EbayMarketingAlertDimension = {
	/** The key field of the applied dimension. For example, the marketplace Id. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:DimensionKeyEnum'>eBay API documentation</a> */
	key?: string | null;
	/** The value field of the applied dimension. For example, if the key is a <code>MARKETPLACE_ID</code>, the value would be from <a href='/api-docs/sell/marketing/types/ba:MarketplaceIdEnum'>MarketplaceIdEnum</a>. */
	value?: string | null;
};

/** A complex type that describes the value of a monetary amount as represented by a global currency. */
export type EbayMarketingAmount = {
	/** The base currency applied to the <b>value</b> field to establish a monetary amount. <br><br>The currency is represented as a 3-letter <a href="https://www.iso.org/iso-4217-currency-codes.html " title="https://www.iso.org " target="_blank">ISO 4217</a> currency code. For example, the code for the… */
	currency?: string | null;
	/** The monetary amount in the specified <b>currency</b>. <br><br><i>Required in</i> the <b>amount</b> type. */
	value?: string | null;
};

/** A type that contains the aspect fields. */
export type EbayMarketingAspect = {
	/** The type of the aspect. For example, <code>MINIMUM_REQUIRED</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:AspectKeyEnum'>eBay API documentation</a> */
	key?: string | null;
	/** The value of the aspect. For example, if the aspect is a percentage, a value of '2.0' would equal 2%. */
	value?: string | null;
};

/** This type defines the fields for any warning error messages. */
export type EbayMarketingBaseResponse = {
	/** The container for any warning error messages generated by the request. Warnings are not fatal in that they do not prevent the call from running and returning a response, but they should be reviewed to ensure your requests are returning the responses you expect. */
	warnings?: Array<EbayMarketingError> | null;
};

/** This type indicates the bidding preferences of a Smart Targeting campaign.<br><br><span class="tablenote"><b>Note:</b> This type is only supported for CPC funding model campaigns with on-site channels.</span> */
export type EbayMarketingBidPreference = {
	/** The maximum amount for which the eBay suggested bid can be adjusted. This value represents the most a seller is willing to pay for each click on their ad. The adjusted bid will never exceed this amount.<br><br>This field is required for smart targeting campaigns.<br><br><span… */
	maxCpc?: EbayMarketingMaxCpc | null;
};

/** A container for the budget details of a Promoted Listings campaign that uses the Cost Per Click (CPC) funding model.<br /><br /><span class="tablenote"><b>Note:</b> This container will only be returned for campaigns using the CPC funding model; it does not apply to the Cost Per Sale (CPS)… */
export type EbayMarketingBudget = {
	/** The allocated budget amount for a CPC Promoted Listings campaign. */
	amount?: EbayMarketingAmount | null;
	/** The budget status for a CPC Promoted Listings campaign. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:BudgetStatusEnum'>eBay API documentation</a> */
	budgetStatus?: string | null;
};

/** This type indicates the suggested daily keyword budget for an offsite campaign. */
export type EbayMarketingBudgetRecommendationResponse = {
	/** The allocated daily budget for the Cost Per Click (CPC) Promoted Listings campaign. */
	budget?: EbayMarketingCampaignBudget | null;
	/** The unique eBay-assigned ID for a campaign. This ID is generated when a campaign is created. */
	campaignId?: string | null;
	/** The channel for the campaign. This value indicates whether the campaign is an Onsite or Offsite advertising campaign.<br><br><b>Valid Values:</b><ul><li><code>ON_SITE</code></li><li><code>OFF_SITE</code></li></ul> */
	channels?: Array<string> | null;
};

/** This type defines the fields for the create ads in bulk response. */
export type EbayMarketingBulkAdResponse = {
	/** This array displays the list of ads that were successfully created. For any ads that were not created successfully, the errors array may provide more detail about why creation of one or more ads failed. */
	responses?: Array<EbayMarketingAdResponse> | null;
};

/** A type that defines the fields for updated ads in the bulk response. */
export type EbayMarketingBulkAdUpdateResponse = {
	/** A set of ad listings processed by the call. */
	responses?: Array<EbayMarketingAdUpdateResponse> | null;
};

/** A type that defines the fields for the updated ad status in the bulk response. */
export type EbayMarketingBulkAdUpdateStatusByListingIdResponse = {
	/** An array of processed ad listings in bulk. */
	responses?: Array<EbayMarketingAdUpdateStatusByListingIdResponse> | null;
};

/** A type that defines the fields for the updated ad status in the bulk response. */
export type EbayMarketingBulkAdUpdateStatusResponse = {
	/** An array of processed ad listings in bulk. */
	responses?: Array<EbayMarketingAdUpdateStatusResponse> | null;
};

/** This type defines the response fields used by the <b>bulkCreateAdsByInventoryReference</b> method. */
export type EbayMarketingBulkCreateAdsByInventoryReferenceResponse = {
	/** This array displays the list of ads that were successfully created. For any ads that were not created successfully, the errors array may provide more detail about why creation of one or more ads failed. */
	responses?: Array<EbayMarketingCreateAdsByInventoryReferenceResponse> | null;
};

/** A type that contains the response fields for the bulk request to create keywords. */
export type EbayMarketingBulkCreateKeywordResponse = {
	/** A list of keywords that have been processed by the request. */
	responses?: Array<EbayMarketingKeywordResponse> | null;
};

/** A type that contains the response fields for the bulk request to create negative keywords. */
export type EbayMarketingBulkCreateNegativeKeywordResponse = {
	/** A list of negative keywords that have been processed by the request. */
	responses?: Array<EbayMarketingNegativeKeywordResponse> | null;
};

/** This type defines a container that lists the ads that <b>bulkDeleteAdsByListingId</b> deleted. */
export type EbayMarketingBulkDeleteAdResponse = {
	/** An array of the ads that were deleted by the <b>bulkDeleteAdsByListingId</b> request, including information associated with each individual delete request. */
	responses?: Array<EbayMarketingDeleteAdResponse> | null;
};

/** This type defines a container that lists the ads that <b>bulkDeleteAdsByInventoryReference</b> deleted. */
export type EbayMarketingBulkDeleteAdsByInventoryReferenceResponse = {
	/** An array of the ads that were deleted by the <b>bulkDeleteAdsByInventoryReference</b> request, including information associated with each individual delete request. */
	responses?: Array<EbayMarketingDeleteAdsByInventoryReferenceResponse> | null;
};

/** A type that defines the fields for the <b>BulkUpdateAdStatusByInventoryReference</b> response. */
export type EbayMarketingBulkUpdateAdsByInventoryReferenceResponse = {
	/** A list of inventory references that were processed from the request. */
	responses?: Array<EbayMarketingUpdateAdsByInventoryReferenceResponse> | null;
};

/** A type that defines the fields for the <b>BulkUpdateKeyword</b> response. */
export type EbayMarketingBulkUpdateKeywordResponse = {
	/** A list of keywords that have been processed from the bulk request. */
	responses?: Array<EbayMarketingUpdateKeywordResponse> | null;
};

/** A type that defines the fields for the <b>BulkUpdateNegativeKeyword</b> response. */
export type EbayMarketingBulkUpdateNegativeKeywordResponse = {
	/** A list of negative keywords that have been processed from the bulk request. */
	responses?: Array<EbayMarketingUpdateNegativeKeywordResponse> | null;
};

/** This type defines the fields that describe an ad campaign. */
export type EbayMarketingCampaign = {
	/** This array contains alert messages for the campaign. */
	alerts?: Array<EbayMarketingAlert> | null;
	/** The allocated budget for the Cost Per Click (CPC) Promoted Listings campaign.<span class="tablenote"><b>Note:</b> This field will only be returned for campaigns using the CPC funding model; it does not apply to the Cost Per Sale (CPS) funding model.</span> */
	budget?: EbayMarketingCampaignBudget | null;
	/** The selection rules (criterion) used to select the listings for a campaign. If you populate the <b>campaignCriterion</b> object in your <b>createCampaign</b> request, ads for the campaign are created by rule for the listings that meet the criteria you specify, and these ads are associated with… */
	campaignCriterion?: EbayMarketingCampaignCriterion | null;
	/** A unique eBay-assigned ID for a campaign. This ID is generated when a campaign is created. */
	campaignId?: string | null;
	/** A seller-defined name for the campaign. This value must be unique for the seller. <p>You can use any alphanumeric characters in the name, except the less than (&lt;) or greater than (&gt;) characters.</p><b>Max length:</b> 80 characters */
	campaignName?: string | null;
	/** Indicates the status of the campaign, such as <code>RUNNING</code>, <code>PAUSED</code>, and <code>ENDED</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:CampaignStatusEnum'>eBay API documentation</a> */
	campaignStatus?: string | null;
	/** The targeting type of the campaign. This value indicates whether the campaign is a manual targeting or smart targeting ad campaign. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:CampaignTargetingTypeEnum'>eBay API documentation</a> */
	campaignTargetingType?: string | null;
	/** The channel for the campaign. This value indicates whether the campaign is an Onsite or Offsite advertising campaign. <br><br><b>Valid Values:</b><ul><li><code>ON_SITE</code></li><li><code>OFF_SITE</code></li></ul> */
	channels?: Array<string> | null;
	/** The date and time the campaign ends, in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). If this field is omitted, the campaign will have no defined end date, and will not end until the seller makes a decision to end the campaign with an <a… */
	endDate?: string | null;
	/** This container includes parameters that define an ad campaign funding strategy. The set of seller-configurable parameters depends on the selected <b>fundingModel</b> value.<br/><br/>Currently, the supported funding models are <code>COST_PER_SALE</code> (CPS) and <code>COST_PER_CLICK</code>… */
	fundingStrategy?: EbayMarketingFundingStrategy | null;
	/** The ID of the eBay marketplace where the campaign is hosted. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/ba:MarketplaceIdEnum'>eBay API documentation</a> */
	marketplaceId?: string | null;
	/** The date and time the campaign starts, in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). For display purposes, convert this time into the local time of the seller. <p>On the date specified, the service derives the keywords for each listing in the campaign, creates an ad for each listing, and… */
	startDate?: string | null;
};

/** This is the object for a single email campaign audience. */
export type EbayMarketingCampaignAudience = {
	/** This enum value indicates the audience type. For the complete list of audience types and their associated enum values, see <a href="/api-docs/sell/marketing/types/api:AudienceTypeEnum">AudienceTypeEnum</a>. For implementation help, refer to <a… */
	audienceType?: string | null;
	/** The unique code for an audience. */
	code?: string | null;
	/** The display name for an audience. */
	name?: string | null;
};

/** A type that defines the budget details for a Cost Per Click (CPC) Promoted Listings campaign. */
export type EbayMarketingCampaignBudget = {
	/** The daily budget limit for the Cost Per Click (CPC) Promoted Listings campaign.<br><br><i>Required if</i> the campaign's funding model is CPC.<br><br>This will be a dollar value. All clicks using the keywords defined for the campaign will go towards expending the daily budget. Once the daily… */
	daily?: EbayMarketingBudget | null;
};

/** This type defines the fields for specifying the criterion (selection rule) settings of an ad campaign. If you populate the campaignCriterion object in your <b>createCampaign</b> request, ads for the campaign are created by rule for the listings that meet the criteria you specify, and these ads… */
export type EbayMarketingCampaignCriterion = {
	/** A field used to indicate whether listings shall be automatically added to, or removed from, a Promoted Listings campaign based on the rules that have been configured for the campaign.<br /><br />If set to <code>true</code>, eBay adds all listings matching the campaign criterion to the campaign,… */
	autoSelectFutureInventory?: boolean | null;
	/** This enum defines the criterion (selection rule) types. Currently, the only criterion type supported is <code>INVENTORY_PARTITION</code>, and you must specify this value if you manage your items with the Inventory API and you want to include items based on their inventory reference IDs.… */
	criterionType?: string | null;
	/** This container shows all of the rules/inclusion filters used to add listings to the campaign. For information on using the contained fields, see <a href= "/api-docs/sell/static/marketing/using-the-selectionrules-container.html#Campaign ">Promoted Listing campaigns</a>. */
	selectionRules?: Array<EbayMarketingSelectionRule> | null;
};

/** email campaign instance body */
export type EbayMarketingCampaignDTO = {
	/** The audiences that the email campaign is being sent to. See <a href="/api-docs/sell/marketing/types/api:AudienceTypeEnum">AudienceTypeEnum</a> for a list of audience types. */
	audiences?: Array<EbayMarketingCampaignAudience> | null;
	/** The date and time that the email campaign was created, given in UTC format. */
	creationDate?: string | null;
	/** The unique eBay identifier for the email campaign assigned automatically when the email campaign is created. */
	emailCampaignId?: string | null;
	/** The email campaign status. See <a href="/api-docs/sell/marketing/types/api:EmailCampaignStatusEnum">EmailCampaignStatusEnum</a> for information on statuses. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/api:EmailCampaignStatusEnum'>eBay API… */
	emailCampaignStatus?: string | null;
	/** The email campaign type. See <a href="/api-docs/sell/marketing/types/api:CampaignTypeEnum">CampaignTypeEnum</a> for definitions of email campaign types. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/api:CampaignTypeEnum'>eBay API… */
	emailCampaignType?: string | null;
	/** The eBay marketplace where the email campaign is active. */
	marketplaceId?: string | null;
	/** The date and time the email campaign was last modified, given in UTC format. */
	modificationDate?: string | null;
	/** The date and time that the email campaign newsletter is scheduled to send, given in UTC format. */
	scheduleDate?: string | null;
	/** The schedule type used for sending the email campaign. See <a href="/api-docs/sell/marketing/types/api:ScheduleDateTypeEnum">ScheduleDateTypeEnum</a> for available schedule types. For implementation help, refer to <a… */
	scheduleDateType?: string | null;
	/** The date and time that the email campaign was last sent, given in UTC format. */
	sentDate?: string | null;
	/** The email campaign subject line.. */
	subject?: string | null;
};

/** This type defines the fields that paginate the campaigns returned by the request. The entire <i>result set</i> consists of 0 or more sequenced <i>response pages</i>, where each page consists of 0 or more items from the complete result set. */
export type EbayMarketingCampaignPagedCollectionResponse = {
	/** This array contains all of the seller's campaign that match the request criteria. */
	campaigns?: Array<EbayMarketingCampaign> | null;
	/** The URI of the current page of results from the result set. */
	href?: string | null;
	/** The number of items returned on a single page from the result set. This value can be set in the request with the <b>limit</b> query parameter. */
	limit?: number | null;
	/** The call URI that can be used to retrieve the next page in the result set. This value is returned only if there is an additional page of results to display from the result set. <br><br><b>Max length</b>: 2048 */
	next?: string | null;
	/** The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter. <p class="tablenote"><strong>Note: </strong>The items in a paginated result set use a zero-based list where the first item in the… */
	offset?: number | null;
	/** The call URI that can be used to retrieve the previous page in the result set. Basically, all of the request parameters will remain the same except the offset value, which will be decreased to retrieve the previous page of results. <br><br><b>Max length</b>: 2048 */
	prev?: string | null;
	/** The total number of campaigns retrieved in the result set. <br><br>If no campaigns are found, this field is returned with a value of <code>0</code>. */
	total?: number | null;
};

/** This type contains a list of campaigns. */
export type EbayMarketingCampaigns = {
	/** This is an array of one or campaigns that match the listing or inventory item group specified in the request. */
	campaigns?: Array<EbayMarketingCampaign> | null;
};

/** This container defines a coded coupon discount. It is required if the discount type is CODED_COUPON. */
export type EbayMarketingCouponConfiguration = {
	/** A unique code that buyers can use during checkout to receive a discount. The code must be unique across eBay. <br><br>The code must be from 8-15 alphanumeric characters and can contain no more than two dashes ( - ).<br><br>This is required when the discount type is CODED_COUPON. */
	couponCode?: string | null;
	/** This indicates the type of Coded Coupon discount, and is required when the discount type is <b>CODED_COUPON</b>.<br><br>Supported types:<ul><li><b>PRIVATE_SINGLE_SELLER_COUPON:</b> Anyone can use and share the coupon code, but it isn't posted on eBay.</li><li><b>PUBLIC_SINGLE_SELLER_COUPON:</b>… */
	couponType?: string | null;
	/** This sets the limit on the number of times a buyer can use this coupon. The range of values is 1-10. If no value is provided, a buyer can use the coupon an unlimited number of times. */
	maxCouponRedemptionPerUser?: number | null;
};

/** This type defines the fields returned when you create an ad by inventory reference ID. */
export type EbayMarketingCreateAdsByInventoryReferenceResponse = {
	/** A unique eBay-assigned ID for an ad group in a priority strategy campaign that uses the Cost Per Click (CPC) funding model.<span class="tablenote"><b>Note:</b> This field will always be returned for campaigns that use the CPC funding model. It will not be returned for campaigns that use the Cost… */
	adGroupId?: string | null;
	/** A list of ad IDs. An ad ID is generated for each successfully created ad. */
	ads?: Array<EbayMarketingAdReference> | null;
	/** An array of errors or warnings associated with the create-ads request. */
	errors?: Array<EbayMarketingError> | null;
	/** An ID that identifies a single-item listing or multiple-variation listing that is managed with the <a href="/api-docs/sell/inventory/resources/methods" title="Inventory API Reference">Inventory API</a>. <p>The <i>inventory reference ID</i> is a seller-defined value that can be either an… */
	inventoryReferenceId?: string | null;
	/** Indicates the type of item the <b>inventoryReferenceId</b> references. The item can be either an <code>INVENTORY_ITEM</code> or an <code>INVENTORY_ITEM_GROUP</code>. For implementation help, refer to <a… */
	inventoryReferenceType?: string | null;
	/** An HTTP status code that indicates the response-status of the request. Check this code to see if the ads were successfully created. */
	statusCode?: number | null;
};

export type EbayMarketingCreateEmailCampaignResponse = {
	/** The unique eBay-assigned identifier of the email campaign. It is generated automatically when the email campaign is created.<br><br>This value is returned unless there is an error. */
	emailCampaignId?: string | null;
	/** The status of the email campaign.<br><br><code>ACTIVE</code> is returned for email campaigns that have been successfully created but not been sent.<br><br><code>SENT</code> is returned for email campaigns that have already been sent.<br><br><code>ERROR</code> is returned when an email has not… */
	emailCampaignStatus?: string | null;
};

/** This type defines the fields returned in a delete-ad response. */
export type EbayMarketingDeleteAdResponse = {
	/** The unique identifier of the ad that was deleted, or the ad that the seller attempted to delete. */
	adId?: string | null;
	/** An array of the errors or warnings associated with the request. */
	errors?: Array<EbayMarketingError> | null;
	/** A unique eBay-assigned ID for a listing that is generated when the listing is created. */
	listingId?: string | null;
	/** An HTTP status code that indicates the response-status of the request. Check this code to see if the ad was successfully deleted.<span class="tablenote"><b>Note:</b>A status code is returned for each ad that the seller deletes, or attempts to delete.</span> */
	statusCode?: number | null;
};

/** This type defines the fields returned by request to delete a set of ads by inventory reference ID. */
export type EbayMarketingDeleteAdsByInventoryReferenceResponse = {
	/** The unique identifier of the ad that was deleted, or the ad that the seller attempted to delete.<span class="tablenote"><b>Note:</b>Although the field name is plural and it is an array, only one ad ID will be returned here since there can be only one ad per listing.</span> */
	adIds?: Array<string> | null;
	/** The container for the errors associated with the request. */
	errors?: Array<EbayMarketingError> | null;
	/** The inventory reference ID is a seller-defined SKU value for a single-item listing, or a seller-defined identifier for an inventory item group. Both of these values are defined when using the Inventory API, and an inventory item group is used to create a multiple-variation listing. */
	inventoryReferenceId?: string | null;
	/** The enumeration value returned here indicates if the ad was for a single-variation listing or a multiple-variation listing. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:InventoryReferenceTypeEnum'>eBay API documentation</a> */
	inventoryReferenceType?: string | null;
	/** An HTTP status code indicating if the corresponding ad was successfully deleted or not. <code>200 Successful</code> should be returned for successfully deleted ads. <span class="tablenote"><b>Note:</b>A status code is returned for each ad that the seller deletes, or attempts to delete.</span> */
	statusCode?: number | null;
};

export type EbayMarketingDeleteEmailCampaignResponse = {
	/** The unique eBay-assigned ID for the email campaign that is generated when the email campaign is created. */
	emailCampaignId?: string | null;
};

/** This type defines the annotation and dimension key used by the report. For information on how to set these values, see <a href="/api-docs/sell/static/marketing/pl-reports.html">Promoted Listings reporting</a>. */
export type EbayMarketingDimension = {
	/** A list of annotations associated with the dimension of the report. */
	annotationKeys?: Array<string> | null;
	/** The name of the dimension on which the report is based. <p>A dimension is an attribute to which the report data applies.</p> */
	dimensionKey?: string | null;
};

/** This type defines the annotation values associated with a dimension. Annotations are metadata of the dimension. For example, annotations for a listing ID could be <code>listing_title</code> or <code>listing_quantity_sold</code>. */
export type EbayMarketingDimensionKeyAnnotation = {
	/** An annotation key associated with the dimension. */
	annotationKey?: string | null;
	/** The data type of the annotation key value. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/plr:DataTypeEnum'>eBay API documentation</a> */
	dataType?: string | null;
};

/** This type defines the dimension used to create the report and the annotation keys associated with that dimension. */
export type EbayMarketingDimensionMetadata = {
	/** The data type of the dimension value used to create the report. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/plr:DataTypeEnum'>eBay API documentation</a> */
	dataType?: string | null;
	/** The name of the dimension used to create the report. */
	dimensionKey?: string | null;
	/** An list of annotation keys associated with the specified dimension of the report. */
	dimensionKeyAnnotations?: Array<EbayMarketingDimensionKeyAnnotation> | null;
};

/** This container defines the discount as either a monetary amount or a percentage of the sales price. <p class="tablenote"><b>Important!:</b> You must populate one and only one of the fields in this container: <ul><li><b>amountOffItem</b></li> <li><b>amountOffOrder</b></li>… */
export type EbayMarketingDiscountBenefit = {
	/** The monetary amount that is discounted off an item (or items) when the discount criteria is met. <br><br>For <b>threshold discounts</b>, where the buyer triggers the discount, the valid values for this field are: <br><code> &nbsp; 5, 6, 7, 8, 9, 10, 15, 20, 25, <br> &nbsp; 30, 35, 40, 45, 50,… */
	amountOffItem?: EbayMarketingAmount | null;
	/** Used for threshold discounts, this is the monetary amount that is discounted off an order when the discount criteria is met. Because this field is valid only for orders, it's not a valid combination to use with markdown discounts. <br><br><b>Valid values</b> for the associated… */
	amountOffOrder?: EbayMarketingAmount | null;
	/** The percentage applied to the sales price that is discounted off the discounted item (or items) when the discount criteria is met. <br><br>Valid integer values for percentage off: &nbsp;&nbsp;<b>Min:</b> <code>5</code> &nbsp;&nbsp;<b>Max:</b> <code>80</code> */
	percentageOffItem?: string | null;
	/** Used for threshold discounts, this is the percentage of the order price that is discounted off the order when the discount criteria is met. This field is not value for markdown discounts. <br><br>Valid integer values for ORDER_DISCOUNT discounts: &nbsp;&nbsp;<b>Min:</b> <code>5</code>… */
	percentageOffOrder?: string | null;
};

/** This complex type defines a discount as being either a monetary amount or a percentage of a sales price that's subtracted from the price of an item or order. <p>Set the amount of the discount and the rules that govern when the discount triggers using the <b>discountBenefit</b> and… */
export type EbayMarketingDiscountRule = {
	/** This container defines the discount as either a monetary amount or a percentage of the sales price. <p><b>Note:</b> When configuring discount benefits, populate just one of the following fields in the <b>discountBenefit</b> container:</p> <ul><li><b>amountOffItem</b></li>… */
	discountBenefit?: EbayMarketingDiscountBenefit | null;
	/** This container defines the criteria for when the discounts trigger, such as the minimum quantity that the buyer must purchase before the discount kicks in. The discount is applied each time the criteria defined by this container is met. <p>When configuring the rules that govern when the… */
	discountSpecification?: EbayMarketingDiscountSpecification | null;
	/** The limit on how much a buyer can save using a <code>CODED_COUPON</code> discount type. Permitted values are 1-1000. Supported currency codes include USD, GBP, EUR, and AUD. <p class="tablenote"><b>Note:</b> The Currency Code for 'maxDiscountAmount' must be the same as the Currency Code for… */
	maxDiscountAmount?: EbayMarketingAmount | null;
	/** This field indicates the order in which the <b>discountRules</b> are presented. The value specified for this field must equal the associated <b>minQuantity</b> value. <br><br><i>Required if </i> you are creating a volume pricing discount. */
	ruleOrder?: number | null;
};

/** This container defines the criteria for when the discounts trigger, such as the minimum quantity the buyer must purchase before the discount kicks in. The discount is applied each time the criteria defined by this container is met. <p><b>Note:</b> When configuring the rules that govern when the… */
export type EbayMarketingDiscountSpecification = {
	/** The monetary amount that must be spent on discounted items before the discount is applied. <br><br><b>Valid values</b> for the associated <code>forEachAmount.</code><b>value</b> field: <br><code> &nbsp; 5, 10, 15, 20, 25, 30, 35, 40, 45, 49, <br> &nbsp; 50, 55, 59, 60, 65, 69, 70, 75, 79, 80,… */
	forEachAmount?: EbayMarketingAmount | null;
	/** The number of items that must be purchased in order to qualify for the discount. <br><br><b>Valid values:</b> <br><code> &nbsp; 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, <br> &nbsp; 12, 13, 14, 15, 16, 17, 18, 19 <br> &nbsp; 20, 25, 50, 75, 100</code> */
	forEachQuantity?: number | null;
	/** Known as the "threshold amount", the minimum dollar amount that needs to be spent on discounted items in order to qualify for the discount. <br><br><b>Valid values</b> for the associated <code>minAmount.</code><b>value</b> field: <br><code> &nbsp; 5, 10, 15, 20, 25, 30, 35, 40, 45, 49, <br>… */
	minAmount?: EbayMarketingAmount | null;
	/** The minimum quantity of discounted items that needs to be bought in order to qualify for the discount. <br><br><b>Valid values:</b> <br><code> &nbsp; 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, <br> &nbsp; 12, 13, 14, 15, 16, 17, 18, 19 <br> &nbsp; 20, 25, 50, 75, 100</code> */
	minQuantity?: number | null;
	/** Use this field to configure "Buy One Get One" (or <b>BOGO</b>) discounts. <br><br>You must couple this field with <b>forEachQuantity</b> and an <b>amountOffItem</b> or <b>percentOffItem</b> field to configure your BOGO discount. This field is not valid with order-based discounts. <br><br>The… */
	numberOfDiscountedItems?: number | null;
};

/** A type that defines the ad rate details for a general strategy ad campaign. */
export type EbayMarketingDynamicAdRatePreference = {
	/** The percentage above or below (-) the eBay suggested ad rate that a seller is willing to pay.<br /><br />This specifies the maximum and minimum values to which an ad rate can be dynamically adjusted. */
	adRateAdjustmentPercent?: string | null;
	/** The maximum value (specified as a percentage) to which the eBay suggested ad rate can be adjusted. The adjusted ad rate will never exceed this percentage. */
	adRateCapPercent?: string | null;
};

/** A container that defines the elements of error and warning messages. */
export type EbayMarketingError = {
	/** The category type for this error or warning. It takes an ErrorCategory object which can have one of three values:<ul><li><code>Application</code>: Indicates an exception or error occurred in the application code or at runtime. Examples include catching an exception in a service's business logic,… */
	category?: string | null;
	/** Name of the domain containing the service or application. */
	domain?: string | null;
	/** A positive integer that uniquely identifies the specific error condition that occurred. Your application can use error codes as identifiers in your customized error-handling algorithms. */
	errorId?: number | null;
	/** Identifies specific request elements associated with the error, if any. inputRefId's response is format specific. For JSON, use <i>JSONPath</i> notation. */
	inputRefIds?: Array<string> | null;
	/** An expanded version of message that should be around 100-200 characters long, but is not required to be such. */
	longMessage?: string | null;
	/** An end user and app developer friendly device agnostic message. It explains what the error or warning is, and how to fix it (in a general sense). Its value is at most 50 characters long. If applicable, the value is localized in the end user's requested locale. */
	message?: string | null;
	/** Identifies specific response elements associated with the error, if any. Path format is the same as <code>inputRefId</code>. */
	outputRefIds?: Array<string> | null;
	/** This optional complex field type contains a list of one or more context-specific <code>ErrorParameter</code> objects, with each item in the list entry being a parameter (or input field name) that caused an error condition. Each <code>ErrorParameter</code> object consists of two fields, a… */
	parameters?: Array<EbayMarketingErrorParameter> | null;
	/** Name of the domain's subsystem or subdivision. For example, checkout is a subdomain in the buying domain. */
	subdomain?: string | null;
};

/** Container for a error parameter. */
export type EbayMarketingErrorParameter = {
	/** Name of the entity that threw the error. */
	name?: string | null;
	/** A description of the error. */
	value?: string | null;
};

/** This type defines how the Promoted Listings fee is calculated for a Promoted Listings ad campaign. */
export type EbayMarketingFundingStrategy = {
	/** This field is used to set the ad rate strategy for a Cost Per Sale (CPS) campaign.<br><br>The default value for this field is <code>FIXED</code>. If this field is omitted, the default value will be used.<br><br><span class="tablenote"><b>Note:</b> This field is not applicable for Cost Per Click… */
	adRateStrategy?: string | null;
	/** Indicates the bidding strategy for an onsite Cost Per Click (CPC) campaign that uses manual targeting.<br><br><span class="tablenote"><b>Note:</b> This field is not applicable for smart targeting campaigns.</span><br>Valid values are:<ul><li><code>FIXED</code><br><br>When using a fixed bidding… */
	biddingStrategy?: string | null;
	/** The user-defined <b>bid percentage</b> (also known as the <i>ad rate</i>) sets the level that eBay increases the visibility in search results for the associated listing. The higher the <b>bidPercentage</b> value, the more eBay promotes the listing. <br><br>The value specified here is also used… */
	bidPercentage?: string | null;
	/** This container indicates the bidding preferences of the campaign, such as the maximum CPC amount.<br><br><span class="tablenote"><b>Note:</b> This container is only applicable for smart targeting campaigns.</span><br>This container is required if the user wants to create a Smart Targeting campaign. */
	bidPreferences?: Array<EbayMarketingBidPreference> | null;
	/** A field that indicates whether a single, user-defined bid percentage (also known as the <i>ad rate</i>) should be used, or whether eBay should automatically adjust listings to maintain the daily suggested bid percentage.<br /><br /><span class="tablenote"><span… */
	dynamicAdRatePreferences?: Array<EbayMarketingDynamicAdRatePreference> | null;
	/** Indicates the model that eBay uses to calculate the Promoted Listings fee. <p>For a description of the funding model types, refer to <b>FundingModelTypeEnum</b>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:FundingModelEnum'>eBay API… */
	fundingModel?: string | null;
};

export type EbayMarketingGetEmailCampaignAudiencesResponse = {
	/** An array of audiences available for the specified email campaign type. If no audiences are available, the result will return an empty array. */
	audiences?: Array<EbayMarketingCampaignAudience> | null;
	/** The URL to the current page of store email campaign audiences. */
	href?: string | null;
	/** The value of the limit parameter submitted in the request, which is the maximum number of store email campaign audiences to return on a page from the result set. */
	limit?: number | null;
	/** The URI for the next page of results. This value is returned if there is an additional page of results to return from the result set. */
	next?: string | null;
	/** This value indicates the offset used for the current page of store email campaign audiences returned. */
	offset?: number | null;
	/** The URI for the previous page of results. This is returned if there is a previous page of results from the result set. */
	prev?: string | null;
	/** The total number of available audiences returned under the query conditions. */
	total?: number | null;
};

export type EbayMarketingGetEmailCampaignResponse = {
	/** An array of one or more audiences associated with the email campaign. */
	audiences?: Array<EbayMarketingCampaignAudience> | null;
	/** The unique identifier of an eBay category or an eBay store category. This field is returned if a seller has applied the email campaign to a specific category.<br><br>The <b>categoryType</b> value will indicate if the category ID is for an eBay category or an eBay store category. */
	categoryId?: string | null;
	/** The enumeration value returned here indicates if the <b>categoryId</b> value is the identifier of an eBay category or an eBay store category.<br><br>This field is returned if a seller has applied the email campaign to a specific category. For implementation help, refer to <a… */
	categoryType?: string | null;
	/** The date and time that the email campaign was created, given in UTC format. */
	creationDate?: string | null;
	/** The unique identifier of the email campaign. */
	emailCampaignId?: string | null;
	/** The email campaign status. See <a href="/api-docs/sell/marketing/types/api:EmailCampaignStatusEnum">EmailCampaignStatusEnum</a> for a list of valid statuses. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/api:EmailCampaignStatusEnum'>eBay API… */
	emailCampaignStatus?: string | null;
	/** The email campaign type. See <a href="/api-docs/sell/marketing/types/api:CampaignTypeEnum">CampaignTypeEnum</a> for valid email campaign types. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/api:CampaignTypeEnum'>eBay API documentation</a> */
	emailCampaignType?: string | null;
	/** The listing IDs of the items that were manually added to the email campaign.<br><br>Only listings added manually by the seller are returned. Returns a null array if no listings were added. */
	itemIds?: Array<string> | null;
	/** The mode used to select the items listed in the email campaign. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/api:ItemSelectModeEnum'>eBay API documentation</a> */
	itemSelectMode?: string | null;
	/** The eBay marketplace where the email campaign is active. See <a href="/api-docs/sell/marketing/types/ba:MarketplaceIdEnum">MarketplaceIdEnum</a> for a list of marketplace IDs. */
	marketplaceId?: string | null;
	/** The date and time the email campaign was last modified, given in UTC format. */
	modificationDate?: string | null;
	/** The body of the email campaign sent to the audience. */
	personalizedMessage?: string | null;
	/** The price range and currency set within the email campaign. This container will only return if a price range was set. */
	priceRange?: EbayMarketingPriceRange | null;
	/** The ID of the discount that was assigned to the email campaign. */
	promotionId?: string | null;
	/** Indicates whether the listings that the discount was applied to were selected manually or automatically.<br><br>This field will only return if a discount was applied. For implementation help, refer to <a… */
	promotionSelectMode?: string | null;
	/** The date and time that the email campaign newsletter is scheduled to send, given in UTC format. This field is only returned if the seller set the start of the email campaign to a date in the future. */
	scheduleDate?: string | null;
	/** The schedule type of the email campaign. See <a href="/api-docs/sell/marketing/types/api:ScheduleDateTypeEnum">ScheduleDateTypeEnum</a>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/api:ScheduleDateTypeEnum'>eBay API documentation</a> */
	scheduleDateType?: string | null;
	/** The date and time that the email campaign was sent, given in UTC format. */
	sentDate?: string | null;
	/** The sort rule is used to display the items in the email campaign. If no sort rule was selected, the default will be <code>NEWLY_LISTED</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/api:ItemSortEnum'>eBay API documentation</a> */
	sort?: string | null;
	/** The email campaign subject. */
	subject?: string | null;
};

export type EbayMarketingGetEmailCampaignsResponse = {
	/** A list of email campaigns that match the search criteria. */
	campaigns?: Array<EbayMarketingCampaignDTO> | null;
	/** The URL to the current page of store email campaigns. */
	href?: string | null;
	/** The value of the limit parameter submitted in the request, which is the maximum number of store email campaigns to return on a page from the result set. */
	limit?: number | null;
	/** The URI for the next page of results. This value is returned if there is an additional page of results to return from the result set. */
	next?: string | null;
	/** This value indicates the offset used for current page of store email campaigns being returned. */
	offset?: number | null;
	/** The URI for the previous page of results. This is returned if there is a previous page of results from the result set. */
	prev?: string | null;
	/** Total number of available results returned under the filter criteria submitted in the request. */
	total?: number | null;
};

export type EbayMarketingGetEmailPreviewResponse = {
	/** The raw HTML code of the email campaign contents. The client side can use this HTML output directly.<br><br>Because the contents of an email campaign are subject to change, these contents are a "snapshot" of the email campaign at a specific time and date, indicated by the <b>renderDate</b> field. */
	content?: string | null;
	/** The date and time when a "snapshot" of the email campaign contents contained in the <b>content</b> result was taken. Given in UTC format. */
	renderDate?: string | null;
};

export type EbayMarketingGetEmailReportResponse = {
	/** The number of item listing links clicked from the body of campaign emails for the time range specified by the query. */
	clickCount?: number | null;
	/** The total email opened count for all email campaigns from a seller for the time range specified by the query. */
	openCount?: number | null;
	/** A seller's total sale amount for the time range specified by the query. */
	totalSales?: EbayMarketingAmount | null;
};

/** This type defines either the selections rules or the list of listing IDs for the discount. The "listing IDs" are are either the seller's item IDs or the eBay listing IDs. */
export type EbayMarketingInventoryCriterion = {
	/** Indicates how the items to be discounted are selected. You can include inventory by ID, using rules, or globally include all your inventory. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:InventoryCriterionEnum'>eBay API documentation</a> */
	inventoryCriterionType?: string | null;
	/** An array of containers for the seller's inventory reference IDs (also known as an "SKU" or "custom label") to be added to the discount.<br><p class="tablenote"><b>Note:</b> The request can have either <b>inventoryItems</b> or <b>listingIds</b>, but not both.</p><br><b>Maximum:</b> 2000 parent… */
	inventoryItems?: Array<EbayMarketingInventoryItem> | null;
	/** An array of eBay listing IDs to be discounted. <br><p class="tablenote"><b>Note:</b> The request can have either <b>inventoryItems</b> or <b>listingIds</b>, but not both.</p> <br><b>Required:</b> All listings being discounted must offer an electronic payment method.<br><br><b>Maximum:</b> 2000… */
	listingIds?: Array<string> | null;
	/** This container defines a set of inventory selection rules for a discount. <br><br>When defining rule criteria, you must limit item exclusions to 100 IDs when you choose from live inventory. <br><br>Required if <b>InventoryCriterionEnum</b> is set to <code>INVENTORY_BY_RULE</code> or… */
	ruleCriteria?: EbayMarketingRuleCriteria | null;
};

/** This type defines the fields for the seller inventory reference IDs (also known as an "SKU" or "custom label"). */
export type EbayMarketingInventoryItem = {
	/** The unique identifier of a single-item listing or a multi-variation listing.<br><br>To create an ad for a single-item listing, set the <b>inventoryReferenceType</b> value to <code>INVENTORY_ITEM</code> and specify and item ID or a SKU (if the SKU is defined in the listing)<br><br>To create an ad… */
	inventoryReferenceId?: string | null;
};

/** This complex type is used to identify an item that is managed by the Inventory API. The type defines the fields contained in an inventory reference ID. */
export type EbayMarketingInventoryReference = {
	/** The unique identifier of a single-item listing or a multi-variation listing.<br><br>To create an ad for a single-item listing, set the <b>inventoryReferenceType</b> value to <code>INVENTORY_ITEM</code> and specify an item ID or a SKU (if the SKU is defined in the listing).<br><br>To create an ad… */
	inventoryReferenceId?: string | null;
	/** Indicates the type of item indicated by the <b>inventoryReferenceId</b>.<br><br>This value can be set to either <code>INVENTORY_ITEM</code> or <code>INVENTORY_ITEM_GROUP</code>.<br><br><i>Required if </i> if you supply an <b>inventoryReferenceId</b>. For implementation help, refer to <a… */
	inventoryReferenceType?: string | null;
};

/** A container for details regarding the basis for an item. */
export type EbayMarketingItemBasis = {
	/** The estimated value of the search impressions for items based on the provided dimensions. <br /><br /><b>Duration:</b> 17 days<br /><br /><b>Total slots:</b> 200 <br /><br /><b>Channel:</b> Dweb, Mweb, Native */
	estimatedValue?: number | null;
	/** The basis of the statistics. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:TargetingMetricsEnum'>eBay API documentation</a> */
	metric?: string | null;
};

/** This type defines the status of a markdown discount. */
export type EbayMarketingItemMarkdownStatus = {
	/** Indicates the state assigned to the markdown discount using one of the <b>status</b> values. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:ItemMarkdownStatusEnum'>eBay API documentation</a> */
	listingMarkdownStatus?: string | null;
	/** Identifies the date the last time the state of the discount changed. Both both markdown and markup events can trigger a status change. */
	statusChangedDate?: string | null;
	/** An eBay-assigned text string that describes the status of the discount. */
	statusMessage?: string | null;
};

/** This type defines the fields used to describe an item price markdown discount. */
export type EbayMarketingItemPriceMarkdown = {
	/** If set to <code>true</code>, free shipping is applied to the first shipping service specified for the item. The first domestic shipping option is set to "free shipping," regardless if the shipping <b>optionType</b> for that service is set to <code>FLAT_RATE</code>, <code>CALCULATED</code>, or… */
	applyFreeShipping?: boolean | null;
	/** If set to <code>true</code>, eBay will automatically add inventory items to the markdown discount if they meet the <b>selectedInventoryDiscounts</b> criteria specified for the markdown discount. <br><br><b>Default:</b> <code>false</code> */
	autoSelectFutureInventory?: boolean | null;
	/** If set to <code>true</code>, price increases (including removing the free shipping flag) are blocked and an error message is returned if a seller attempts to adjust the price of an item that's partaking in this markdown discount. If set to <code>false</code>, an item is dropped from the markdown… */
	blockPriceIncreaseInItemRevision?: boolean | null;
	/** This field is required if you are configuring an MARKDOWN_SALE discount. <br><br>This is the seller-defined "tag line" for the offer, such as "Save on designer shoes." A tag line appears under the "offer-type text" that is generated for the discount. The text is displayed on the offer tile that… */
	description?: string | null;
	/** The date and time the discount ends, in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). The value supplied for <b>endDate</b> must be at least 24 hours after the value supplied for the <b>startDate</b> of the markdown discount.<br><br>For display purposes, convert this time into the local time… */
	endDate?: string | null;
	/** The eBay marketplace ID of the site where the markdown discount is hosted. Markdown discounts are supported on all eBay marketplaces. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/ba:MarketplaceIdEnum'>eBay API documentation</a> */
	marketplaceId?: string | null;
	/** The seller-defined name or 'title' of the discount that the seller can use to identify a discount. This label is not displayed in end-user flows. <br><br><b>Maximum length:</b> 90 */
	name?: string | null;
	/** This field is ignored in markdown discounts. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:PromotionPriorityEnum'>eBay API documentation</a> */
	priority?: string | null;
	/** Required for CODED_COUPON, MARKDOWN_SALE, and ORDER_DISCOUNT discounts, populate this field with a URL that points to an image to be used with the discount. This image is displayed on the seller's <b>All Offers</b> page. The URL must point to either JPEG or PNG image and it must be a minimum of… */
	promotionImageUrl?: string | null;
	/** The current status of the discount. When creating a new discount, you must set this value to either <code>DRAFT</code> or <code>SCHEDULED</code>. <br><br>Note that you must set this value to <code>SCHEDULED</code> when you update a <b>RUNNING</b> discount. For implementation help, refer to <a… */
	promotionStatus?: string | null;
	/** A list that defines the sets of selected items for the markdown discount. */
	selectedInventoryDiscounts?: Array<EbayMarketingSelectedInventoryDiscount> | null;
	/** The date and time the discount starts in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). For display purposes, convert this time into the local time of the seller. */
	startDate?: string | null;
};

/** <span class="tablenote"><b>Note:</b> As of July 8th 2024, <i>promotions</i> are now being referred to as <i>discounts</i> on Seller Hub and eBay help pages. Sell Marketing API documentation has been updated to reflect this product name change, but note that no API interface changes have been… */
export type EbayMarketingItemPromotionResponse = {
	/** If set to <code>true</code>, the discount is applied only when the buyer purchases multiple quantities of a single item being discounted. Otherwise, the discount applies to multiple quantities of any items being discounted. Different variations of a multi-variation item are considered to be the… */
	applyDiscountToSingleItemOnly?: boolean | null;
	/** This sets the budget for the <code>CODED_COUPON</code> discount type. Supported values range from 100-1000000. Supported currency codes include USD, GBP, EUR, and AUD. <p class="tablenote"><b>Note:</b> The budget value for an active or paused discount can not be decreased.</p> <p… */
	budget?: EbayMarketingAmount | null;
	/** The configuration of a coded coupon discount. */
	couponConfiguration?: EbayMarketingCouponConfiguration | null;
	/** Required for CODED_COUPON discounts, this is the seller-defined "tag line" for the offer, such as "Save on designer shoes." The tag line appears under the "offer-type text" that is generated for the discount and is displayed under the offer tile that is shown on the seller's <b>All Offers</b>… */
	description?: string | null;
	/** A list containing the discount benefits (<b>discountRule</b>) and the rules that define when the benefit is applied (<b>discountSpecification</b>). */
	discountRules?: Array<EbayMarketingDiscountRule> | null;
	/** The date and time the discount ends in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). For display purposes, convert this time into the local time of the seller. */
	endDate?: string | null;
	/** Returns either an array of listing IDs or the selection rules used to specify the items being discounted. Listing IDs can be either eBay listing IDs or an array of seller's inventory reference IDs (know as SKUs or custom labels). See the <b>selectionRules</b> container for the rule criteria you… */
	inventoryCriterion?: EbayMarketingInventoryCriterion | null;
	/** The eBay marketplace ID of the site where the threshold discount is hosted. Threshold discounts are currently supported on a limited number of eBay marketplaces. <p><b>Valid values:</b></p> <ul class="compact"><li><code>EBAY_AU</code> = Australia</li> <li><code>EBAY_DE</code> = Germany</li>… */
	marketplaceId?: string | null;
	/** The seller-defined name or "title" of the discount that the seller can use to identify a discount. This label is not displayed in end-user flows. <br><br><b>Maximum length:</b> 90 */
	name?: string | null;
	/** Applicable for only <b>ORDER_DISCOUNT</b> discounts, this field indicates the precedence of the discount, which eBay uses to determine the position of a discount on the seller's <b>All Offers</b> page. If an item is associated with multiple discounts, the discount with the higher priority takes… */
	priority?: string | null;
	/** A unique eBay-assigned ID for the discount that's generated when the discount is created. */
	promotionId?: string | null;
	/** Required for CODED_COUPON, MARKDOWN_SALE, and ORDER_DISCOUNT discounts, and not applicable for <b>VOLUME_DISCOUNT</b> discounts, this field is a URL that points to an image for the discount. This image is displayed on the seller's <b>All Offers</b> page. The URL must point to either JPEG or PNG… */
	promotionImageUrl?: string | null;
	/** The current status of the discount. When creating a new discount, this value must be set to either <code>DRAFT</code> or <code>SCHEDULED</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:PromotionStatusEnum'>eBay API documentation</a> */
	promotionStatus?: string | null;
	/** Indicates the type of the discount, either <code>CODED_COUPON</code>, <code>MARKDOWN_SALE</code>, <code>ORDER_DISCOUNT</code>, or <code>VOLUME_DISCOUNT</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:PromotionTypeEnum'>eBay API… */
	promotionType?: string | null;
	/** The date and time the discount starts in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). For display purposes, convert this time into the local time of the seller. */
	startDate?: string | null;
};

/** This type defines the fields for a paginated result set of discounts. The response consists of 0 or more sequenced pages that are returned from the complete <i>result set</i>, where each page consists of 0 or more items. */
export type EbayMarketingItemsPagedCollection = {
	/** The URI of the current page of results from the result set. */
	href?: string | null;
	/** The number of items returned on a single page from the result set. This value can be set in the request with the <b>limit</b> query parameter. */
	limit?: number | null;
	/** An array of the listings associated with a discount. */
	listings?: Array<EbayMarketingListingDetail> | null;
	/** The URI for the following page of results. This value is returned only if there is an additional page of results to display from the result set. <br><br><b>Max length</b>: 2048 */
	next?: string | null;
	/** The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter. <p class="tablenote"><strong>Note: </strong>The items in a paginated result set use a zero-based list where the first item in the… */
	offset?: number | null;
	/** The URI for the preceding page of results. This value is returned only if there is a previous page of results to display from the result set. <br><br><b>Max length</b>: 2048 */
	prev?: string | null;
	/** The total number of items retrieved in the result set. <br><br>If no items are found, this field is returned with a value of <code>0</code>. */
	total?: number | null;
	/** A list of warnings that were generated by the request. Warning do not stop processing, but should be checked to ensure that the response contains the correct information. */
	warnings?: Array<EbayMarketingError> | null;
};

/** A type that contains the details for keywords that are associated with an ad group.<br /><br /><span class="tablenote"><b>Note:</b> This type only applies to the Cost Per Click (CPC) funding model; it does not apply to the Cost Per Sale (CPS) funding model.</span> */
export type EbayMarketingKeyword = {
	/** This field identifies the ad group that the keyword is associated with. */
	adGroupId?: string | null;
	/** The bid associated with the keyword. This container will not be returned if the keyword does not have a defined bid value. */
	bid?: EbayMarketingAmount | null;
	/** The unique identifier of a keyword. */
	keywordId?: string | null;
	/** The status of the keyword.<br /><br /><b>Valid Values:</b><ul><li><code>ACTIVE</code></li><li><code>PAUSED</code></li><li><code>ARCHIVED</code></li></ul> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:KeywordStatusEnum'>eBay API… */
	keywordStatus?: string | null;
	/** The text of the keyword. */
	keywordText?: string | null;
	/** A field that defines the match type for the keyword.<br /><br /><b>Valid Values:</b><ul><li><code>BROAD</code></li><li><code>EXACT</code></li><li><code>PHRASE</code></li></ul> For implementation help, refer to <a… */
	matchType?: string | null;
};

/** A type that defines the keywords of the paged collection. */
export type EbayMarketingKeywordPagedCollectionResponse = {
	/** The URI of the current page of results from the result set. */
	href?: string | null;
	/** This array contains all of the keywords that match the request criteria. Keywords will be sorted by adGroupId, regardless of whether you searched for keywords across the entire campaign, or if you searched for keywords within one or specific ad groups. */
	keywords?: Array<EbayMarketingKeyword> | null;
	/** The number of keywords returned on a single page from the result set. This value can be set in the request with the <b>limit</b> query parameter. */
	limit?: number | null;
	/** The call URI that can be used to retrieve the next page in the result set. This value is returned only if there is an additional page of results to display from the result set. <br><br><b>Max length</b>: 2048 */
	next?: string | null;
	/** The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter. <p class="tablenote"><strong>Note: </strong>The items in a paginated result set use a zero-based list where the first item in the… */
	offset?: number | null;
	/** The call URI that can be used to retrieve the previous page in the result set. Basically, all of the request parameters will remain the same except the offset value, which will be decreased to retrieve the previous page of results. <br><br><b>Max length</b>: 2048 */
	prev?: string | null;
	/** The total number of keywords retrieved in the result set. <br><br>If no keywords are found, this field is returned with a value of <code>0</code>. */
	total?: number | null;
};

/** A type that defines the response fields used by the <b>Keyword</b> method. */
export type EbayMarketingKeywordResponse = {
	/** The identifier of the ad group that the keyword was added to. */
	adGroupId?: string | null;
	/** This container will be returned if there is an issue creating the corresponding keyword and/or adding that keyword to the corresponding ad group. */
	errors?: Array<EbayMarketingError> | null;
	/** The getKeyword URI for the keyword, which is used to retrieve the keyword. This URI will be returned for each successfully created keyword. */
	href?: string | null;
	/** A unique eBay-assigned ID for a keyword that is generated for an ad group. This keyword ID will be generated for each successfully created keyword. */
	keywordId?: string | null;
	/** The text of the keyword. */
	keywordText?: string | null;
	/** A field that defines the match type for the keyword.<br /><br /><b>Valid Values:</b><ul><li><code>BROAD</code></li><li><code>EXACT</code></li><li><code>PHRASE</code></li></ul> For implementation help, refer to <a… */
	matchType?: string | null;
	/** An HTTP status code is returned for each keyword to indicate the success or failure of adding that keyword to the ad group. */
	statusCode?: number | null;
	/** List of warnings associated with this operation */
	warnings?: Array<EbayMarketingError> | null;
};

/** This type defines the fields that describe a listing that is in a discount. */
export type EbayMarketingListingDetail = {
	/** The container that returns the current price of the listing. */
	currentPrice?: EbayMarketingAmount | null;
	/** If set to <code>true</code>, the seller pays for the shipping (or that the item is marked for local pickup only) In this case, the listing does not have an associated shipping cost for the first listed domestic-shipping option (even if the first domestic-shipping option specifies a flat-rate or… */
	freeShipping?: boolean | null;
	/** The seller's inventory reference ID for a listing. Also known as the "SKU" or "custom label," an inventory reference ID is either the ID of the listing or, if the listing has variations (such as a shirt that's available in multiple sizes and colors), the ID of the parent listing. */
	inventoryReferenceId?: string | null;
	/** Indicates the type of the <b>inventoryReferenceId</b>, which can be either a single-SKU or a multi-SKU listing (<code>INVENTORY_ITEM</code> and <code>INVENTORY_ITEM_GROUP</code>, respectively). <br><br><b>Note:</b> This value is not currently returned in the response. */
	inventoryReferenceType?: string | null;
	/** The ID of the category that listing belongs to. The ID is a numeric and unique identifier for the category that is assigned by eBay. */
	listingCategoryId?: string | null;
	/** An eBay-assigned value that indicates condition of the associated item. For more information, see <a href="/api-docs/sell/static/metadata/condition-id-values.html">Item condition ID and name values</a>. */
	listingCondition?: string | null;
	/** The ID of the condition associated with the item. For more information, see <a href="/api-docs/sell/static/metadata/condition-id-values.html">Item condition ID and name values</a>.<br /><br /><span class="tablenote"><b>Note: </b> This value is not currently returned in the response.</span> */
	listingConditionId?: string | null;
	/** A unique eBay-assigned ID that is generated when the item is listed. */
	listingId?: string | null;
	/** A list of the status values assigned to the item and the date that each new status was assigned. */
	listingPromotionStatuses?: Array<EbayMarketingItemMarkdownStatus> | null;
	/** The number of items being sold in the listing. */
	quantity?: number | null;
	/** Store CategoryId (if any) that to which the listing belongs. This field is blank if there is no seller Store category ID. */
	storeCategoryId?: string | null;
	/** The seller-defined title of the listing that a seller can use to identify the item. This label is not displayed in end-user flows. */
	title?: string | null;
};

export type EbayMarketingMaxCpc = {
	/** The allocated maximum CPC amount for a smart targeting campaign.<br><br>Both the <b>currency</b> and <b>amount</b> must be specified when allocating the Max CPC. */
	amount?: EbayMarketingAmount | null;
};

/** This type defines the name and data type of a metric. */
export type EbayMarketingMetricMetadata = {
	/** The data type of the returned metric value. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/plr:DataTypeEnum'>eBay API documentation</a> */
	dataType?: string | null;
	/** The name of the metric. */
	metricKey?: string | null;
};

/** A type that defines the fields for a negative keyword. */
export type EbayMarketingNegativeKeyword = {
	/** An ad group ID that is generated when an ad group is first created and associated with a campaign.<br /><br /><span class="tablenote"><b>Note:</b> You can call the <a href="/api-docs/sell/marketing/resources/adgroup/methods/getAdGroups">getAdGroups</a> method to retrieve the ad group IDs for a… */
	adGroupId?: string | null;
	/** A unique eBay-assigned ID for a campaign. This ID is generated when a campaign is created. */
	campaignId?: string | null;
	/** A unique eBay-assigned ID for a negative keyword. This keyword ID will be generated for each successfully created negative keyword. */
	negativeKeywordId?: string | null;
	/** A field that defines the match type for the negative keyword.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> Broad matching of negative keywords is not currently supported.</span><br /><b>Valid… */
	negativeKeywordMatchType?: string | null;
	/** A field that defines the status of the negative keyword. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:NegativeKeywordStatusEnum'>eBay API documentation</a> */
	negativeKeywordStatus?: string | null;
	/** The text for the negative keyword. */
	negativeKeywordText?: string | null;
};

/** A type that defines the negative keywords, returned in a paged collection. */
export type EbayMarketingNegativeKeywordPagedCollectionResponse = {
	/** The URI of the current page of results from the result set. */
	href?: string | null;
	/** The number of items returned on a single page from the result set. This value can be set in the request with the <b>limit</b> query parameter. */
	limit?: number | null;
	/** A list of negative keywords returned in the paginated collection. */
	negativeKeywords?: Array<EbayMarketingNegativeKeyword> | null;
	/** The call URI that can be used to retrieve the next page in the result set. This value is returned only if there is an additional page of results to display from the result set. */
	next?: string | null;
	/** The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter.<br /><br /><b>Default:</b> <code>0</code><br /><br /><span class="tablenote"><b>Note: </b>The items in a paginated result set use… */
	offset?: number | null;
	/** The call URI that can be used to retrieve the previous page in the result set. Basically, all of the request parameters will remain the same except the offset value, which will be decreased to retrieve the previous page of results. */
	prev?: string | null;
	/** The total number of result sets in the paginated collection. */
	total?: number | null;
};

/** A type that defines the negative keyword response. */
export type EbayMarketingNegativeKeywordResponse = {
	/** A unique identifier for an ad group that is generated when an ad group is first created and associated with a campaign. */
	adGroupId?: string | null;
	/** A unique eBay-assigned ID for a campaign. This ID is generated when a campaign is created. */
	campaignId?: string | null;
	/** This container will be returned if there is an issue creating the corresponding negative keyword. */
	errors?: Array<EbayMarketingError> | null;
	/** The URI for the negative keyword, which is used to retrieve the negative keyword. This URI will be returned for each successfully created negative keyword. */
	href?: string | null;
	/** A unique eBay-assigned ID for a negative keyword. This negative keyword ID will be generated for each successfully created negative keyword. */
	negativeKeywordId?: string | null;
	/** The match type for the negative keyword.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> Broad matching of negative keywords is not currently supported.</span><br /><b>Valid Values:</b><ul><li><code>EXACT</code></li><li><code>PHRASE</code></li></ul>… */
	negativeKeywordMatchType?: string | null;
	/** The text for the negative keyword. */
	negativeKeywordText?: string | null;
	/** The status of the request to create a negative keyword. This field indicates whether the process was successful or not. */
	statusCode?: number | null;
};

/** The price range. */
export type EbayMarketingPriceRange = {
	/** Specifies the currency of the listings in an email campaign using one of the three-digit codes of the <a href="/api-docs/sell/marketing/types/ba:CurrencyCodeEnum" target="_blank">CurrencyCodeEnum</a> type. */
	currency?: string | null;
	/** The listings selected will be greater than or equal to this value. The value entered must be given in number format, such as 20.00.<br><br>Either <code>gte</code>, <code>lte</code>, or both must contain a value if the seller wishes to use a price range. */
	gte?: number | null;
	/** The listings selected will be less than or equal to this value. The value entered must be given in number format, such as 100.00.<br><br>Either <code>gte</code>, <code>lte</code>, or both must contain a value if the seller wishes to use a price range. */
	lte?: number | null;
};

/** <span class="tablenote"><b>Note:</b> As of July 8th 2024, <i>promotions</i> are now being referred to as <i>discounts</i> on Seller Hub and eBay help pages. Sell Marketing API documentation has been updated to reflect this product name change, but note that no API interface changes have been… */
export type EbayMarketingPromotionDetail = {
	/** A unique code that buyers can use during checkout to receive a discount. The code must be unique across eBay. */
	couponCode?: string | null;
	/** This is the seller-defined "tag line" for the offer, such as "Save on designer shoes." Tag lines appear under the "offer-type text" that is generated for a discount and displayed under the offer tile that is shown on the seller's <b>All Offers</b> page and on the discount's event page. <p… */
	description?: string | null;
	/** The date and time the discount ends in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). For display purposes, convert this time into the local time of the seller. */
	endDate?: string | null;
	/** The eBay marketplace ID of the site where the discount is hosted. Threshold discounts are supported on a select set of marketplaces while markdown discounts are supported on all eBay marketplaces. <p><b>Valid values for threshold discounts are as follows:</b></p> <ul… */
	marketplaceId?: string | null;
	/** The seller-defined name or "title" of the discount, such as "Buy 1 Get 1", that the seller can use to identify a discount. This label is not displayed in end-user flows. <br><br><b>Maximum length:</b> 90 */
	name?: string | null;
	/** Applicable for only <b>ORDER_DISCOUNT</b> discount, this field indicates the precedence of the discount, which is used to determine the position of a discount on the seller's <b>All Offers</b> page. If an item is associated with multiple discounts, the discount with the higher priority takes… */
	priority?: string | null;
	/** The URI of the discount details. */
	promotionHref?: string | null;
	/** A unique eBay-assigned ID for the discount that's generated when the discount is created. */
	promotionId?: string | null;
	/** Required for CODED_COUPON, MARKDOWN_SALE, and ORDER_DISCOUNT discount, and not applicable for <b>VOLUME_DISCOUNT</b> discounts, this field is a URL that points to an image for the discount. This image is displayed on the seller's <b>All Offers</b> page. The URL must point to either JPEG or PNG… */
	promotionImageUrl?: string | null;
	/** The current status of the discount. When creating a new discount, you must set this value to either <code>DRAFT</code> or <code>SCHEDULED</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:PromotionStatusEnum'>eBay API documentation</a> */
	promotionStatus?: string | null;
	/** Indicates type of the discount, either <code>CODED_COUPON</code>, <code>MARKDOWN_SALE</code>, <code>ORDER_DISCOUNT</code>, or <code>VOLUME_DISCOUNT</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:PromotionTypeEnum'>eBay API… */
	promotionType?: string | null;
	/** The date and time the discount starts in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). For display purposes, convert this time into the local time of the seller. */
	startDate?: string | null;
};

/** <span class="tablenote"><b>Note:</b> As of July 8th 2024, <i>promotions</i> are now being referred to as <i>discounts</i> on Seller Hub and eBay help pages. Sell Marketing API documentation has been updated to reflect this product name change, but note that no API interface changes have been… */
export type EbayMarketingPromotionReportDetail = {
	/** The <i>average item discount</i> is the average discount that has been applied to each item being discounted. This value is calculated as follows: <br><br><b>totalDiscount</b> / <b>itemsSoldQuantity</b> = <b>averageItemDiscount</b> */
	averageItemDiscount?: EbayMarketingAmount | null;
	/** The <i>average item revenue</i> is the average revenue that has been received for each item being discounted.. This value is calculated as follows: <br><br><b>totalSales</b> / <b>itemsSoldQuantity</b> = <b>averageItemRevenue</b> */
	averageItemRevenue?: EbayMarketingAmount | null;
	/** The <i>average order discount</i> is the average discount that has been applied to each order that has an active discount. This value is calculated as follows: <br><br><b>totalDiscount</b> / <b>numberOfOrdersSold</b> = <b>averageOrderDiscount</b> */
	averageOrderDiscount?: EbayMarketingAmount | null;
	/** The <i>average order revenue</i> is the average revenue that has been received for each order that has an active discount. This value is calculated as follows: <br><br><b>totalSales</b> / <b>numberOfOrdersSold</b> = <b>averageOrderRevenue</b> */
	averageOrderRevenue?: EbayMarketingAmount | null;
	/** The <i>average order size</i> is the average number of items that each order contained that have an active discount. This value is calculated as follows: <br><br><b>itemsSoldQuantity</b> / <b>numberOfOrdersSold</b> = <b>averageOrderSize</b> */
	averageOrderSize?: string | null;
	/** This is the monetary amount of items purchased that have been discounted where the threshold <i>wasn't met</i>, so the discount was not applied. <br><br>For example, suppose you're running a "Buy 1, get 1 at 50%" discount on $5 socks. One buyer purchased only one pair of socks, so they pay the… */
	baseSale?: EbayMarketingAmount | null;
	/** This is the quantity of items purchased in a threshold discount where the threshold <i>has been met</i> and the discount was applied. <br><br>For example, suppose you're running a "Buy 1, get 1 at 50%" discount on $5 socks. One buyer purchases two pairs of socks, so they pay $7.50 for both pairs… */
	itemsSoldQuantity?: number | null;
	/** This is the number of orders sold in a threshold discount where the threshold <i>has been met</i> and the discount was applied. <br><br>For example, suppose you're running a "Buy 1, get 1 at 50%" discount on $5 socks. One buyer purchases two pairs of socks, so they pay $7.50 for both pairs… */
	numberOfOrdersSold?: number | null;
	/** The <i>percentage sales lift</i> is the total dollar amount gained due to discounts. This value is calculated as follows: <br><br> <b>promotionSale</b> / <b>totalSale</b> = <b>percentageSalesLift</b> */
	percentageSalesLift?: string | null;
	/** The URI of the discount report. */
	promotionHref?: string | null;
	/** A unique eBay-assigned ID for the discount that's generated when the discount is created. */
	promotionId?: string | null;
	/** The unique eBay-assigned ID of the discount report that is generated when the report is created. */
	promotionReportId?: string | null;
	/** This is the monetary amount of the items sold in a threshold discount where the threshold <i>has been met</i> and the discount was applied. <br><br>For example, suppose you're running a "Buy 1, get 1 at 50%" discount on $5 socks. One buyer purchases two pairs of socks, so they pay $7.50 for both… */
	promotionSale?: EbayMarketingAmount | null;
	/** Indicates the type of the discount, either <code>CODED_COUPON</code>, <code>MARKDOWN_SALE</code>, <code>ORDER_DISCOUNT</code>, or <code>VOLUME_DISCOUNT</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:PromotionTypeEnum'>eBay API… */
	promotionType?: string | null;
	/** This is the monetary discount amount applied to the sale of items in a threshold discount where the threshold <i>has been met</i> and the discount was applied. <br><br>For example, suppose you're running a "Buy 1, get 1 at 50%" discount on $5 socks. One buyer purchases two pairs of socks, so… */
	totalDiscount?: EbayMarketingAmount | null;
	/** This is the total monetary sales amount of all items sold that were discounted. <br><br>For example, suppose you're running a "Buy 1, get 1 at 50%" discount on $5 socks. You make one sale where the buyer purchases only one pair of socks and they pay the full price of $5 (<b>baseSale</b>). You… */
	totalSale?: EbayMarketingAmount | null;
};

/** <span class="tablenote"><b>Note:</b> As of July 8th 2024, <i>promotions</i> are now being referred to as <i>discounts</i> on Seller Hub and eBay help pages. Sell Marketing API documentation has been updated to reflect this product name change, but note that no API interface changes have been… */
export type EbayMarketingPromotionsPagedCollection = {
	/** The URI of the current page of results from the result set. */
	href?: string | null;
	/** The number of items returned on a single page from the result set. This value can be set in the request with the <b>limit</b> query parameter. */
	limit?: number | null;
	/** The URI for the following page of results. This value is returned only if there is an additional page of results to display from the result set. <br><br><b>Max length</b>: 2048 */
	next?: string | null;
	/** The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter. <p class="tablenote"><strong>Note: </strong>The items in a paginated result set use a zero-based list where the first item in the… */
	offset?: number | null;
	/** The URI for the preceding page of results. This value is returned only if there is a previous page of results to display from the result set. <br><br><b>Max length</b>: 2048 */
	prev?: string | null;
	/** A list containing the details of each returned discount. This includes all the information about the discounts except for the listings that are discounted. */
	promotions?: Array<EbayMarketingPromotionDetail> | null;
	/** The total number of items retrieved in the result set. <br><br>If no items are found, this field is returned with a value of <code>0</code>. */
	total?: number | null;
};

/** <span class="tablenote"><b>Note:</b> As of July 8th 2024, <i>promotions</i> are now being referred to as <i>discounts</i> on Seller Hub and eBay help pages. Sell Marketing API documentation has been updated to reflect this product name change, but note that no API interface changes have been… */
export type EbayMarketingPromotionsReportPagedCollection = {
	/** The URI of the current page of results from the result set. */
	href?: string | null;
	/** The number of items returned on a single page from the result set. This value can be set in the request with the <b>limit</b> query parameter. */
	limit?: number | null;
	/** The URI for the following page of results. This value is returned only if there is an additional page of results to display from the result set. <br><br><b>Max length</b>: 2048 */
	next?: string | null;
	/** The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter. <p class="tablenote"><strong>Note: </strong>The items in a paginated result set use a zero-based list where the first item in the… */
	offset?: number | null;
	/** The URI for the preceding page of results. This value is returned only if there is a previous page of results to display from the result set. <br><br><b>Max length</b>: 2048 */
	prev?: string | null;
	/** A list of <b>promotionReports</b> contained in the paginated result set. */
	promotionReports?: Array<EbayMarketingPromotionReportDetail> | null;
	/** The total number of items retrieved in the result set. <br><br>If no items are found, this field is returned with a value of <code>0</code>. */
	total?: number | null;
};

/** A type that defines the data for a payment amount, such as the sale price. */
export type EbayMarketingProposedBid = {
	/** The base currency applied to the <b>value</b> field to establish a monetary amount. <br><br>The currency is represented as a 3-letter <a href="https://www.iso.org/iso-4217-currency-codes.html " title="https://www.iso.org " target="_blank">ISO 4217</a> currency code. For example, the code for the… */
	currency?: string | null;
	/** The end of the range specified for the bid. */
	rangeEnd?: string | null;
	/** The start of the range specified for the bid. */
	rangeStart?: string | null;
	/** The value of the proposed bid. */
	value?: string | null;
};

/** This type defines the fields included in the report. */
export type EbayMarketingReportMetadata = {
	/** A list containing the metadata for the dimension used in the report. */
	dimensionMetadata?: Array<EbayMarketingDimensionMetadata> | null;
	/** The maximum number of dimensions that can be requested for the specified report type. */
	maxNumberOfDimensionsToRequest?: number | null;
	/** The maximum number of metrics that can be requested for the specified report type. */
	maxNumberOfMetricsToRequest?: number | null;
	/** This field indicates whether a COST_PER_CLICK report type is related to an ON_SITE or OFF_SITE Promoted Listings campaign. This field is not returned for COST_PER_SALE report types since COST_PER_SALE campaigns are only available ON_SITE. For implementation help, refer to <a… */
	channel?: string | null;
	/** A list containing the metadata for the metrics in the report. */
	metricMetadata?: Array<EbayMarketingMetricMetadata> | null;
	/** The <b>report_type</b>, as specified in the request to create the report task.<br/><br/><span class="tablenote"><b>Note:</b> INVENTORY_PERFORMANCE_REPORT is not currently available; availability date is pending.</span> For implementation help, refer to <a… */
	reportType?: string | null;
};

/** This type defines the metadata used by the all report types. */
export type EbayMarketingReportMetadatas = {
	/** A list of the metadata for the associated report type. */
	reportMetadata?: Array<EbayMarketingReportMetadata> | null;
};

/** This type defines the fields in a report task. */
export type EbayMarketingReportTask = {
	/** A list of IDs for the campaigns that are included in the report. A campaign ID is a unique eBay-assigned identifier of the campaign that's generated when the campaign is created.<br /><br />Call <b>getCampaigns</b> to return the current campaign IDs for a seller. */
	campaignIds?: Array<string> | null;
	/** The channel for the advertising campaign that will be included in the report task. This value indicates whether the data included in the report task is for an Onsite or Offsite advertising campaign. */
	channels?: Array<string> | null;
	/** The date defining the start of the timespan covered by the report, formatted as an <a href="https://www.iso.org/iso-8601-date-and-time-format.html " title="https://www.iso.org " target="_blank">ISO 8601</a> timestamp. */
	dateFrom?: string | null;
	/** The date defining the end of the timespan covered by the report, formatted as an <a href="https://www.iso.org/iso-8601-date-and-time-format.html " title="https://www.iso.org " target="_blank">ISO 8601</a> timestamp. */
	dateTo?: string | null;
	/** A list containing the dimension in the report. */
	dimensions?: Array<EbayMarketingDimension> | null;
	/** The funding model for the campaign that shall be included in the report.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> The default funding model for Promoted Listings reports is <code>COST_PER_SALE</code>.</span><br /><br /><b>Valid… */
	fundingModels?: Array<string> | null;
	/** If supplied in the request, this field returns a list of the seller's inventory reference IDs included in the report. <p>Each item is referenced by a pair of <b>inventoryRefernceID</b> and <b>inventoryReferenceType</b> values, where an inventory reference ID can be either a seller-defined… */
	inventoryReferences?: Array<EbayMarketingInventoryReference> | null;
	/** If supplied in the request, this field returns a list of the listing IDs included in the report. A listing ID is an eBay-assigned ID that's generated when a listing is created. */
	listingIds?: Array<string> | null;
	/** The ID of the eBay marketplace used by the report task. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/ba:MarketplaceIdEnum'>eBay API documentation</a> */
	marketplaceId?: string | null;
	/** A list of metrics for the report task. */
	metricKeys?: Array<string> | null;
	/** The date after which the report is no longer be available. Reports are available for 30 days and you cannot download a report after it has expired. <br><br><b>Format (UTC): </b> yyyy-MM-ddThh:mm:ss.sssZ */
	reportExpirationDate?: string | null;
	/** Indicates the format of the report. Currently, only <code>TSV_GZIP</code> is supported. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/plr:ReportFormatEnum'>eBay API documentation</a> */
	reportFormat?: string | null;
	/** The URL of the generated report, which can be used to download the report once it has been generated. */
	reportHref?: string | null;
	/** A unique eBay-assigned ID for the report. */
	reportId?: string | null;
	/** An eBay-assigned name for the report that's created by the <b>createReportTask</b> call. This name is unique for the seller. */
	reportName?: string | null;
	/** The date the report task completed the report generation. <br><br><b>Format (UTC): </b> yyyy-MM-ddThh:mm:ss.sssZ */
	reportTaskCompletionDate?: string | null;
	/** The date the report task was created. <br><br><b>Format (UTC): </b> yyyy-MM-ddThh:mm:ss.sssZ */
	reportTaskCreationDate?: string | null;
	/** The date the report task is expected to complete the report generation. <br><br><b>Format (UTC): </b> yyyy-MM-ddThh:mm:ss.sssZ */
	reportTaskExpectedCompletionDate?: string | null;
	/** The unique eBay-assigned ID of the report task. This value is generated when the report task is created with a call to <b>createReportTask</b>. */
	reportTaskId?: string | null;
	/** Indicates the current state of the report task. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/plr:TaskStatusEnum'>eBay API documentation</a> */
	reportTaskStatus?: string | null;
	/** A status message with additional information about the report task. */
	reportTaskStatusMessage?: string | null;
	/** Indicates type of report associated with the report task.<br/><br/><span class="tablenote"><b>Note:</b> INVENTORY_PERFORMANCE_REPORT is not currently available; availability date is pending.</span> For implementation help, refer to <a… */
	reportType?: string | null;
};

/** This type defines the fields that paginate the reports tasks returned by the request. The entire <i>result set</i> consists of 0 or more sequenced <i>response pages</i>, where each page consists of 0 or more items from the complete result set. */
export type EbayMarketingReportTaskPagedCollection = {
	/** The URI of the current page of results from the result set. */
	href?: string | null;
	/** The number of items returned on a single page from the result set. This value can be set in the request with the <b>limit</b> query parameter. */
	limit?: number | null;
	/** The URI for the following page of results. This value is returned only if there is an additional page of results to display from the result set. <br><br><b>Max length</b>: 2048 */
	next?: string | null;
	/** The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> The items in a paginated result set… */
	offset?: number | null;
	/** The URI for the preceding page of results. This value is returned only if there is a previous page of results to display from the result set. <br><br><b>Max length</b>: 2048 */
	prev?: string | null;
	/** The total number of items retrieved in the result set. <br><br>If no items are found, this field is returned with a value of <code>0</code>. */
	total?: number | null;
	/** A list of report tasks contained on this page from the paginated response. */
	reportTasks?: Array<EbayMarketingReportTask> | null;
};

/** This type defines the fields for a set of inventory selection rules. <br><br><b>Required:</b> When <b>inventoryCriterionType</b> is set to <code>INVENTORY_BY_RULE</code> or <code>INVENTORY_ANY</code>. */
export type EbayMarketingRuleCriteria = {
	/** A list of seller inventory reference IDs to exclude from the discount.<br><p class="tablenote"><b>Note:</b> The request can have either <b>excludeInventoryItems</b> or <b>excludeListingIds</b> but not both.</p> <b>Maximum:</b> 100 parent items<br><br><b>Maximum SKU or custom label length:</b> 50… */
	excludeInventoryItems?: Array<EbayMarketingInventoryItem> | null;
	/** A list of eBay listing IDs to exclude from the discount. <br><br><p class="tablenote"><b>Note:</b> The request can have either <b>excludeInventoryItems</b> or <b>excludeListingIds</b> but not both.</p> <b>Maximum:</b> 100 parent items <br><b>Maximum SKU or custom label length:</b> 50 characters */
	excludeListingIds?: Array<string> | null;
	/** A list of SKUs to remove from a markdown discount. The listed SKUs are 'marked up' to their standard price after being part of the markdown discount. */
	markupInventoryItems?: Array<EbayMarketingInventoryItem> | null;
	/** A list of listing IDs to remove from a markdown discount. The listed items are 'marked up' to their standard price after being part of the markdown discount. */
	markupListingIds?: Array<string> | null;
	/** The container for the rules that select the items to be discounted. <br><br><i>Required if </i> <b>inventoryCriterionType</b> is set to <code>INVENTORY_BY_RULE</code>. <br><br>For information on using the contained fields, see <a href=… */
	selectionRules?: Array<EbayMarketingSelectionRule> | null;
};

/** This type defines the fields that describe the discounts applied to a set of inventory items and the order in which the selection rules are applied. */
export type EbayMarketingSelectedInventoryDiscount = {
	/** This container defines the discount as either a monetary amount or a percentage applied to the sales price. */
	discountBenefit?: EbayMarketingDiscountBenefit | null;
	/** A unique, eBay-generated ID that you can use to identify the discount. This field is ignored in POST and PUT operations. */
	discountId?: string | null;
	/** A container that defines either the listing IDs or the selection rules that specify the items to include in the discount. Listing IDs can be either eBay listing IDs or a list of the seller's inventory reference IDs (know as SKUs or custom labels). See the <b>selectionRules</b> container for the… */
	inventoryCriterion?: EbayMarketingInventoryCriterion | null;
	/** For markdown discounts, this field is reserved for future use. <!--This field specifies the precedence of this set of inventory criteria, which is taken into account if an item is selected for multiple discounts by different sets of criteria. The criteria with the highest priority (lowest… */
	ruleOrder?: number | null;
};

/** This type defines all rules/inclusion filters used to add listings to campaigns or discounts. Use of the specific fields is different for campaigns or discounts. See <a href= "/api-docs/sell/static/marketing/using-the-selectionrules-container.html ">Using the selectionRules container</a>. */
export type EbayMarketingSelectionRule = {
	/** An array of product brands. For more details, see <a href="/api-docs/sell/static/marketing/using-the-selectionrules-container.html ">Using the selectionRules container</a>. */
	brands?: Array<string> | null;
	/** This field contains an array of the associated category ID(s).<br><br>For <a href= "/api-docs/sell/static/marketing/using-the-selectionrules-container.html#Promotio ">Item discounts</a>, a single-item array containing the category ID associated with the discounts. Required when used in an Item… */
	categoryIds?: Array<string> | null;
	/** This enumerated value indicates if the category ID for the item is an identifier for eBay categories or for a seller's eBay store categories. <br><br>For <a href= "/api-docs/sell/static/marketing/using-the-selectionrules-container.html#Campaign ">Promoted Listing campaigns</a>, this field… */
	categoryScope?: string | null;
	/** A comma-separated list of unique identifiers for the conditions of listings to be included<br><br>For <a href= "/api-docs/sell/static/marketing/using-the-selectionrules-container.html#Campaign ">Promoted Listing campaigns</a>, refer to <a href=… */
	listingConditionIds?: Array<string> | null;
	/** This container sets the maximum price threshold. For more details, see <a href= "/api-docs/sell/marketing/resources/using-the-selectionrules-container.html ">Using the selectionRules container</a>. */
	maxPrice?: EbayMarketingAmount | null;
	/** This container sets the minimum price threshold. For more details, see <a href= "/api-docs/sell/marketing/resources/using-the-selectionrules-container.html ">Using the selectionRules container</a>. */
	minPrice?: EbayMarketingAmount | null;
};

/** This type defines the fields used in the <b>suggestBudget</b> response. */
export type EbayMarketingSuggestBudgetResponse = {
	/** The suggested allocated daily budget for an offsite campaign. */
	suggestedBudget?: Array<EbayMarketingBudgetRecommendationResponse> | null;
};

/** This type defines the fields used in the <b>suggestMaxCpc</b> response. */
export type EbayMarketingSuggestMaxCpcResponse = {
	/** The suggested <b>maxCpc</b> amount for the smart targeting campaign. */
	amount?: EbayMarketingAmount | null;
	/** The unique identifier of the marketplace where the listings are hosted. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/ba:MarketplaceIdEnum'>eBay API documentation</a> */
	marketplaceId?: string | null;
};

/** The suggested bid rate for the item. */
export type EbayMarketingSuggestedBids = {
	/** The text for the keyword. */
	keywordText?: string | null;
	/** A field that defines the match type for the keyword.<br /><br /><b>Valid Values:</b><ul><li><code>BROAD</code></li><li><code>EXACT</code></li><li><code>PHRASE</code></li></ul> For implementation help, refer to <a… */
	matchType?: string | null;
	/** The suggested bid associated with the keyword. */
	proposedBid?: EbayMarketingProposedBid | null;
};

/** The suggested keywords for the item. */
export type EbayMarketingSuggestedKeywords = {
	/** A container for the additional information and compiled insight data for suggested keywords. */
	additionalInfo?: Array<EbayMarketingAdditionalInfo> | null;
	/** The text for the keyword. */
	keywordText?: string | null;
	/** A field that defines the match type for the keyword.<br /><br /><b>Valid Values:</b><ul><li><code>BROAD</code></li><li><code>EXACT</code></li><li><code>PHRASE</code></li></ul> For implementation help, refer to <a… */
	matchType?: string | null;
};

/** This type defines the fields in an Discounts Manager Summary report. Reports are formatted in JSON. For more details, see <a href="/api-docs/sell/static/marketing/pm-summary-reports.html">Reading item discount Summary reports</a>. */
export type EbayMarketingSummaryReportResponse = {
	/** The total revenue from all the purchased items that were part of a discount but <i>did not trigger</i> a discount during the discount period. */
	baseSale?: EbayMarketingAmount | null;
	/** The date the report was generated. */
	lastUpdated?: string | null;
	/** The percentage of the total dollar amount gained due to discounts. This value is calculated as follows: <br><br><b>precentageSalesLift</b> = <b>promotionSale</b> / (<b>baseSale</b> + <b>promotionSale</b>) */
	percentageSalesLift?: string | null;
	/** The total revenue from all the purchased items that were part of a discount and their purchase <i>did trigger</i> a discount during the discount period. */
	promotionSale?: EbayMarketingAmount | null;
	/** Total dollar sales amount of all the seller's listings, current to the date the report was generated. */
	totalSale?: EbayMarketingAmount | null;
};

/** A type that defines the keywords of the paged collection. */
export type EbayMarketingTargetedAdsPagedCollection = {
	/** The URI of the current page of results from the result set. */
	href?: string | null;
	/** The number of items returned on a single page from the result set. This value can be set in the request with the <b>limit</b> query parameter. */
	limit?: number | null;
	/** The call URI that can be used to retrieve the next page in the result set. This value is returned only if there is an additional page of results to display from the result set. */
	next?: string | null;
	/** The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the <b>offset</b> query parameter. <p><b>Default:</b> 0</p><br><span class="tablenote"><b>Note: </b>The items in a paginated result set use a zero-based list, where… */
	offset?: number | null;
	/** The call URI that can be used to retrieve the previous page in the result set. Basically, all of the request parameters will remain the same except the offset value, which will be decreased to retrieve the previous page of results. */
	prev?: string | null;
	/** A list of suggested items in the paginated collection. */
	suggestedItems?: Array<EbayMarketingTargetingItems> | null;
	/** The total number of items retrieved in the result set.<br /><br /><span class="tablenote"><b>Note: </b>If no items are found, this field is returned with a value of <code>0</code>.</span> */
	total?: number | null;
};

/** A type that defines the keywords of the paged collection. */
export type EbayMarketingTargetedBidsPagedCollection = {
	/** A list of bids in the paginated collection. */
	suggestedBids?: Array<EbayMarketingSuggestedBids> | null;
};

/** A type that defines the keywords of the paged collection. */
export type EbayMarketingTargetedKeywordsPagedCollection = {
	/** A list of suggested keywords in the paged collection. <p> <span class="tablenote"><strong>Note:</strong> A relevancy check with items already present in the ad-group is performed even if item IDs associated with the ad-group are not explicitly passed in the request.</span></p> */
	suggestedKeywords?: Array<EbayMarketingSuggestedKeywords> | null;
};

/** A type that defines the targeted items. */
export type EbayMarketingTargetingItems = {
	/** The metrics and additional information for the items. */
	bases?: Array<EbayMarketingItemBasis> | null;
	/** The listing ID of the targeted item. */
	listingId?: string | null;
};

/** A type that contains the response fields used by the <b>UpdateAdsByInventoryReference</b> method. */
export type EbayMarketingUpdateAdsByInventoryReferenceResponse = {
	/** A list of ad IDs and links to retrieve them. */
	ads?: Array<EbayMarketingAdReference> | null;
	/** A container for all of the errors associated with the specified inventory reference ID. */
	errors?: Array<EbayMarketingError> | null;
	/** The reference ID associated with the ad. The reference ID could be a SKU number or Inventory Item Group, depending on value of <code>inventoryReferenceType</code>. */
	inventoryReferenceId?: string | null;
	/** The inventory reference type associated with the ad. The inventory reference type could be a SKU number or Inventory Item Group. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:InventoryReferenceTypeEnum'>eBay API documentation</a> */
	inventoryReferenceType?: string | null;
	/** An HTTP status code that indicates whether or not the CPS ad was successfully updated. */
	statusCode?: number | null;
};

export type EbayMarketingUpdateEmailCampaignResponse = {
	/** The unique eBay-assigned ID to the email campaign that is generated when the email campaign is created. */
	emailCampaignId?: string | null;
	/** The email campaign status. See <a href="/api-docs/sell/marketing/types/api:EmailCampaignStatusEnum">EmailCampaignStatusEnum</a> for a list of email campaign statuses and their descriptions. For implementation help, refer to <a… */
	emailCampaignStatus?: string | null;
};

/** A type that contains the fields for the <b>UpdateKeyword</b> response. */
export type EbayMarketingUpdateKeywordResponse = {
	/** This container will be returned if there are one or more issues associated with modifying the corresponding keyword. */
	errors?: Array<EbayMarketingError> | null;
	/** This field identifies the keyword that the seller updated, or attempted to update. */
	keywordId?: string | null;
	/** An HTTP status code is returned for each keyword to indicate the success or failure of updating that keyword. */
	statusCode?: number | null;
	/** List of warnings associated with this operation */
	warnings?: Array<EbayMarketingError> | null;
};

/** A type that contains the fields for the <b>UpdateNegativeKeyword</b> response. */
export type EbayMarketingUpdateNegativeKeywordResponse = {
	/** A container that will be returned if there are one or more issues associated with modifying the corresponding negative keyword. */
	errors?: Array<EbayMarketingError> | null;
	/** A unique eBay-assigned ID for a negative keyword. This keyword ID will be generated for each successfully created negative keyword. */
	negativeKeywordId?: string | null;
	/** An HTTP status code that indicates the success or failure of updating that negative keyword. */
	statusCode?: number | null;
};

/** The type that defines the fields for the currency and a monetary amount. */
export type EbayMetadataAmount = {
	/** The three-letter <a href="https://www.iso.org/iso-4217-currency-codes.html " target="_blank">ISO 4217</a> code representing the currency of the amount in the <b> value</b> field. <br /><br /><b>Restriction: </b> Only the currency of the marketplace is supported. For example, on the US… */
	currency?: string | null;
	/** The monetary amount, in the currency specified by the <b>currency</b> field. */
	value?: string | null;
};

export type EbayMetadataAutomotivePartsCompatibilityPolicy = {
	/** The category ID to which the automotive parts compatibility policies apply. */
	categoryId?: string | null;
	/** A value that indicates the root node of the category tree used for the response set. Each marketplace is based on a category tree whose root node is indicated by this unique category ID value. All category policy information returned by this call pertains to the categories included below this… */
	categoryTreeId?: string | null;
	/** Indicates whether the category supports parts compatibility by either <code>ASSEMBLY</code> or by <code>SPECIFICATION</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:CompatibilityTypeEnum'>eBay API documentation</a> */
	compatibilityBasedOn?: string | null;
	/** Indicates the compatibility classification of the part based on high-level vehicle types. */
	compatibleVehicleTypes?: Array<string> | null;
	/** Specifies the maximum number of compatible vehicle-applications allowed per item. */
	maxNumberOfCompatibleVehicles?: number | null;
};

export type EbayMetadataAutomotivePartsCompatibilityPolicyResponse = {
	/** A list of category IDs and the automotive parts compatibility policies for each of the listed categories. */
	automotivePartsCompatibilityPolicies?: Array<EbayMetadataAutomotivePartsCompatibilityPolicy> | null;
	/** A list of the warnings that were generated as a result of the request. This field is not returned if no warnings were generated by the request. */
	warnings?: Array<EbayMetadataError> | null;
};

/** This type contains applicable policy metadata for the leaf categories returned for the marketplace. */
export type EbayMetadataCategoryPolicy = {
	/** If this field is returned as <code>true</code>, the corresponding category supports immediate payment for listings. The immediate payment feature is applicable to fixed-price listings, to auction listings with the 'Buy It Now' option enabled, and for a motor vehicle listing that requires an… */
	autoPayEnabled?: boolean | null;
	/** If this field is returned as <code>true</code>, the corresponding category supports business-to-business (B2B) VAT listings. If this field is not present, the category does not have B2B VAT listings. This feature is applicable to the eBay Germany (DE), Austria (AT), and Switzerland (CH) sites… */
	b2bVatEnabled?: boolean | null;
	/** The unique identifier of the eBay leaf category for which metadata is being returned. */
	categoryId?: string | null;
	/** The unique identifier of the category tree. */
	categoryTreeId?: string | null;
	/** This enumerated value indicates whether or not European Article Numbers (EANs) are supported/required when listing products in the category. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:ProductIdentiferEnabledEnum'>eBay API documentation</a> */
	eanSupport?: string | null;
	/** If this field is returned as <code>true</code>, the corresponding category is no longer a valid eBay category on the site, and items may not be listed in this category. You can use the <a href="/api-docs/sell/taxonomy/resources/category_tree/methods/getExpiredCategories"… */
	expired?: boolean | null;
	/** If this field is returned as <code>true</code>, the category supports the listing of intangible goods or services. */
	intangibleEnabled?: boolean | null;
	/** This enumerated value indicates whether or not International Standard Book Numbers (ISBNs) are supported/required when listing products in the specified category. For implementation help, refer to <a… */
	isbnSupport?: string | null;
	/** If this field (Lot Size Disabled) is returned as <code>true</code>, the corresponding category does not support lot listings. A lot listing is a listing that features multiple related items that must be purchased by one buyer in one transaction. <p>This field is only returned when… */
	lsd?: boolean | null;
	/** Indicates the Minimum Reserve Price for an auction listing in this category. If there is no Minimum Reserve Price, a value of <code>0.0</code> is returned in this field. */
	minimumReservePrice?: number | null;
	/** This field (Override Reserve Price Allowed) is returned as <code>true</code> if the eBay marketplace's default policy is to allow reserve prices for auction listings, but the corresponding category does not allow a reserve price. <p><span class="tablenote"><span… */
	orpa?: boolean | null;
	/** If this field (Override Reduce Reserve Allowed) is returned as <code>true</code>, the seller can reduce or remove a reserve price that had already been reduced for an active auction listing. */
	orra?: boolean | null;
	/** An array that indicates the acceptable offline payment methods that can be used when listing an item for sale in the corresponding category. */
	paymentMethods?: Array<string> | null;
	/** If this field (Reduce Reserve Allowed) is <code>true</code>, the corresponding leaf category allows the seller to reduce an item's reserve price. If false, this field is not returned in the response and the corresponding leaf category on the site do not normally allow sellers to reduce an item's… */
	reduceReserveAllowed?: boolean | null;
	/** This field indicates whether reserve prices are allowed for auction listings in this category. This field returns as <code>true</code> when the category supports reserve prices, or <code>false</code> if the eBay marketplace does not permit reserve prices or the category override blocks reserve… */
	reservePriceAllowed?: boolean | null;
	/** This enumerated value indicates whether or not the category on the specified eBay site supports the use of Universal Product Codes (UPCs) to help create a listing. For implementation help, refer to <a… */
	upcSupport?: string | null;
	/** When returned as <code>true</code>, this boolean indicates that the leaf category for the specified site is designated by eBay as a value category. Value categories can be used as a secondary category for a listing at no extra charge. */
	valueCategory?: boolean | null;
	/** If this field is returned as <code>true</code>, the corresponding category is an eBay virtual category, a category in which items may not be listed.<p>This field is only returned when <code>true</code> (not returned when false).</p> */
	virtual?: boolean | null;
};

/** This type contains applicable policy metadata for the leaf categories returned for the marketplace. */
export type EbayMetadataCategoryPolicyResponse = {
	/** This array contains applicable policy metadata for the leaf categories returned for the marketplace specified in the path parameter <b>marketplace_id</b> and optionally limited by only those leaf category IDs specified in the query parameter <b>filter</b>. */
	categoryPolicies?: Array<EbayMetadataCategoryPolicy> | null;
	/** An array of the warnings that were generated as a result of the request. This field is not returned if no warnings were generated by the request. */
	warnings?: Array<EbayMetadataError> | null;
};

/** This type provides fields that contains applicable Classified Ad policy metadata for the leaf categories returned for the marketplace. */
export type EbayMetadataClassifiedAdPolicy = {
	/** This enumerated value indicates the type or status of available Classified Ad formats for this category. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:AdFormatEnabledEnum'>eBay API documentation</a> */
	adFormatEnabled?: string | null;
	/** The unique identifier of the eBay leaf category for which metadata is being returned. */
	categoryId?: string | null;
	/** The unique identifier of the category tree. */
	categoryTreeId?: string | null;
	/** Indicates whether the category supports the Best Offer Automatic Accept feature for Classified Ad listings. */
	classifiedAdAutoAcceptEnabled?: boolean | null;
	/** Indicates whether the category supports the Best Offer Automatic Reject feature for Classified Ad listings. */
	classifiedAdAutoDeclineEnabled?: boolean | null;
	/** This enumerated value indicates if Best Offer is enabled, disabled, or required for Classified Ad listings in this category. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:ClassifiedAdBestOfferEnabledEnum'>eBay API documentation</a> */
	classifiedAdBestOfferEnabled?: string | null;
	/** Indicates whether this category supports including a company name in the seller's contact information. This element is for <b>For Sale By Owner</b> listings. */
	classifiedAdCompanyNameEnabled?: boolean | null;
	/** Indicates whether this category supports including an address in the seller's contact information. This element is for <b>For Sale By Owner</b> listings. */
	classifiedAdContactByAddressEnabled?: boolean | null;
	/** Indicates whether most categories support including an email address in the seller's contact information. */
	classifiedAdContactByEmailEnabled?: boolean | null;
	/** Indicates whether most categories support including a phone number in the seller's contact information. */
	classifiedAdContactByPhoneEnabled?: boolean | null;
	/** Indicates whether counter offers are allowed on Best offers for the category. */
	classifiedAdCounterOfferEnabled?: boolean | null;
	/** This enumerated value indicates support for the payment method being displayed to the user for the category. Even if enabled, checkout may or may not be enabled. For implementation help, refer to <a… */
	classifiedAdPaymentMethodEnabled?: string | null;
	/** Indicates how many contact phone numbers can be specified in contact information for the category. This element is for <b>For Sale By Owner</b> listings. */
	classifiedAdPhoneCount?: number | null;
	/** Indicates if shipping methods can be specified and displayed in the <b>View Item</b> page for the category. */
	classifiedAdShippingMethodEnabled?: boolean | null;
	/** Indicates how many street addresses can be specified in contact information for the category. This element is for <b>For Sale By Owner</b> listings. */
	classifiedAdStreetCount?: number | null;
	/** Indicates whether this category supports seller-level contact information for Classified Ad listings. */
	sellerContactDetailsEnabled?: boolean | null;
};

/** This type contains applicable policy metadata for the leaf categories returned for the marketplace. */
export type EbayMetadataClassifiedAdPolicyResponse = {
	/** This array contains applicable policy metadata for the leaf categories returned for the marketplace specified in the path parameter <b>marketplace_id</b> and optionally limited by only those leaf category IDs specified in the query parameter <b>filter</b>. */
	classifiedAdPolicies?: Array<EbayMetadataClassifiedAdPolicy> | null;
	/** An array of the warnings that were generated as a result of the request. This field is not returned if no warnings were generated by the request. */
	warnings?: Array<EbayMetadataError> | null;
};

/** This type defines the property names and values that are compatible with the property name values specified in the request. */
export type EbayMetadataCompatibility = {
	/** This array returns a list of compatibility details associated with the specified property name(s). */
	compatibilityDetails?: Array<EbayMetadataCompatibilityDetails> | null;
};

/** This type defines the compatible property names and values associated with the product. */
export type EbayMetadataCompatibilityDetails = {
	/** The name of the property being described. */
	propertyName?: string | null;
	/** The value for the property specified in the <b>propertyName</b> field. */
	propertyValue?: string | null;
};

/** The type defining valid currencies for the marketplace. */
export type EbayMetadataCurrency = {
	/** The three-letter <a href="https://www.iso.org/iso-4217-currency-codes.html " target="_blank">ISO 4217</a> code returned. <br /><br /><b>Restriction: </b> Only the currency of the marketplace is supported. Examples: on the US marketplace, the only currency supported is the United States dollar,… */
	code?: string | null;
	/** The description of the returned three-letter code. For example, if the code is <code>USD</code>, the description returned would be <code>US Dollar</code>. */
	description?: string | null;
};

/** A container that defines the elements of error and warning messages. */
export type EbayMetadataError = {
	/** The category type for this error or warning. It takes an ErrorCategory object which can have one of three values:<ul><li><code>Application</code>: Indicates an exception or error occurred in the application code or at runtime. Examples include catching an exception in a service's business logic,… */
	category?: string | null;
	/** Name of the domain containing the service or application. */
	domain?: string | null;
	/** A positive integer that uniquely identifies the specific error condition that occurred. Your application can use error codes as identifiers in your customized error-handling algorithms. */
	errorId?: number | null;
	/** Identifies specific request elements associated with the error, if any. inputRefId's response is format specific. For JSON, use <i>JSONPath</i> notation. */
	inputRefIds?: Array<string> | null;
	/** An expanded version of message that should be around 100-200 characters long, but is not required to be such. */
	longMessage?: string | null;
	/** An end user and app developer friendly device agnostic message. It explains what the error or warning is, and how to fix it (in a general sense). Its value is at most 50 characters long. If applicable, the value is localized in the end user's requested locale. */
	message?: string | null;
	/** Identifies specific response elements associated with the error, if any. Path format is the same as <code>inputRefId</code>. */
	outputRefIds?: Array<string> | null;
	/** This optional complex field type contains a list of one or more context-specific <code>ErrorParameter</code> objects, with each item in the list entry being a parameter (or input field name) that caused an error condition. Each <code>ErrorParameter</code> object consists of two fields, a… */
	parameters?: Array<EbayMetadataErrorParameter> | null;
	/** Name of the domain's subsystem or subdivision. For example, checkout is a subdomain in the buying domain. */
	subdomain?: string | null;
};

/** Container for an error parameter. */
export type EbayMetadataErrorParameter = {
	/** Name of the entity that threw the error. */
	name?: string | null;
	/** A description of the error. */
	value?: string | null;
};

/** A type that defines the attributes of an Extended Producer Responsibility policy. */
export type EbayMetadataExtendedProducerResponsibility = {
	/** An indication of whether the attribute can be enabled for listing variations.<br><br>If the value is <code>true</code>, the attribute may be specified at the variation level. */
	enabledForVariations?: boolean | null;
	/** The name of the attribute included in the policy. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:ExtendedProducerResponsibilityEnum'>eBay API documentation</a> */
	name?: string | null;
	/** The usage guidelines for the attribute, in the specified marketplace. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:GenericUsageEnum'>eBay API documentation</a> */
	usage?: string | null;
};

/** A type that defines the Extended Producer Responsibility policy. */
export type EbayMetadataExtendedProducerResponsibilityPolicy = {
	/** The unique identifier for the category under which the policy applies. */
	categoryId?: string | null;
	/** The unique identifier for the category tree under which the policy applies. */
	categoryTreeId?: string | null;
	/** The details regarding the attributes included in the policy, such as their usage guidelines and whether they can be specified at the listing variation level. */
	supportedAttributes?: Array<EbayMetadataExtendedProducerResponsibility> | null;
};

/** A type that defines the response fields for the <b>getExtendedProducerResponsibilityPolicies</b> method. */
export type EbayMetadataExtendedProducerResponsibilityPolicyResponse = {
	/** An array of response fields detailing the Extended Producer Responsibility policies supported for the specified marketplace. */
	extendedProducerResponsibilities?: Array<EbayMetadataExtendedProducerResponsibilityPolicy> | null;
	/** A collection of warnings generated for the request. */
	warnings?: Array<EbayMetadataError> | null;
};

/** This type defines the response fields specifying the default currency for the marketplace. */
export type EbayMetadataGetCurrenciesResponse = {
	/** This field specifies the default currency used by the marketplace. */
	defaultCurrency?: EbayMetadataCurrency | null;
	/** The ID of the eBay marketplace to which the default currency applies. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/bas:MarketplaceIdEnum'>eBay API documentation</a> */
	marketplaceId?: string | null;
};

/** A type that describes hazard statements for hazardous materials labels */
export type EbayMetadataHazardStatement = {
	/** The identifier of the statement. For sample values, see <a href='/api-docs/sell/static/metadata/feature-regulatorhazmatcontainer.html#Hazard'>Hazard statement sample values</a>. */
	statementId?: string | null;
	/** The description of the statement localized to the default language of the marketplace. For sample values, see <a href='/api-docs/sell/static/metadata/feature-regulatorhazmatcontainer.html#Hazard'>Hazard statement sample values</a>. */
	statementDescription?: string | null;
};

/** A type that defines the response fields for the <b>getHazardousMaterialsLabels</b> method. */
export type EbayMetadataHazardousMaterialDetailsResponse = {
	/** This array contains available hazardous materials signal words for the specified marketplace. */
	signalWords?: Array<EbayMetadataSignalWord> | null;
	/** This array contains available hazardous materials hazard statements for the specified marketplace. */
	statements?: Array<EbayMetadataHazardStatement> | null;
	/** This array contains available hazardous materials hazard pictograms for the specified marketplace. */
	pictograms?: Array<EbayMetadataPictogram> | null;
};

/** <span class="tablenote"><b>Note: </b>In all eBay marketplaces, Condition ID 2000 now maps to an item condition of 'Certified Refurbished', and not 'Manufacturer Refurbished'. To list an item as 'Certified Refurbished', a seller must be pre-qualified by eBay for this feature. Any seller who is… */
export type EbayMetadataItemCondition = {
	/** The human-readable label for the condition (e.g., "New"). This value is typically localized for each site. <br><br>Note that the display name can vary by category. For example, the description for condition ID <code>1000</code> could be called "New: with Tags" in one category and "Brand New" in… */
	conditionDescription?: string | null;
	/** This array contains the possible condition descriptors and condition descriptor values applicable for the specified category. It also returns usage requirements, maximum length, cardinality, and help text.<br><br><span class="tablenote"><b>Note:</b> This array is only returned for categories… */
	conditionDescriptors?: Array<EbayMetadataItemConditionDescriptor> | null;
	/** A detailed description of the condition denoted by the <b>conditionID</b> and <b>conditionDescription</b>. */
	conditionHelpText?: string | null;
	/** The ID value of the selected item condition. For information on the supported condition ID values, see <a href='/api-docs/sell/static/metadata/condition-id-values.html'>Item condition ID and name values</a>. */
	conditionId?: string | null;
	/** The value returned in this field indicates if there are any usage restrictions or requirements for the corresponding item condition in the corresponding category.<br><br><span class="tablenote"><b>Note:</b> Currently, the only supported value is 'RESTRICTED', and this field will only be returned… */
	usage?: string | null;
};

/** This type is used to display the possible condition descriptors and condition values applicable for a specified category. It also returns usage requirements, maximum length, cardinality, and help text. */
export type EbayMetadataItemConditionDescriptor = {
	/** This container shows the constraints on a condition descriptor, such as the maximum length, default condition descriptor value ID, cardinality, mode, usage, and applicable descriptor IDs. */
	conditionDescriptorConstraint?: EbayMetadataItemConditionDescriptorConstraint | null;
	/** A description of the condition descriptor that directs a user to its condition descriptor values.<br><br> For example, the help text for <code>Card Condition</code> is <code>Select ungraded condition</code>. */
	conditionDescriptorHelpText?: string | null;
	/** The unique identification number of a condition descriptor associated with with a <b>conditionDescriptorName</b>. <br><br>For example, <code>40001</code> is the ID for <code>Card Condition</code>.<br><br>These IDs are used in the addItem family of calls of the <b>Trading API</b> to provide… */
	conditionDescriptorId?: string | null;
	/** The human-readable label for the condition descriptor associated with the <b>conditionDescriptorID</b>. <br><br>For example, <code>Card Condition</code> is the condition descriptor name for ID <code>40001</code> */
	conditionDescriptorName?: string | null;
	/** This array shows the possible values that map to the corresponding <b>conditionDescriptorName</b> values. Constraint information and help text are also shown for each value. <br><br>For example, The ID <code>40001</code> is ID for the condition descriptor <code>card condition</code>. The ID… */
	conditionDescriptorValues?: Array<EbayMetadataItemConditionDescriptorValue> | null;
};

/** This type specifies the constraints on a condition descriptor, such as the maximum length, default condition descriptor value ID, cardinality, mode, usage, and applicable descriptor IDs. */
export type EbayMetadataItemConditionDescriptorConstraint = {
	/** This array is returned if the corresponding condition descriptor requires that one or more other associated condition descriptors must also be specified in a listing. The condition descriptor IDs for the associated condition descriptors are returned here.<br><br>For example, the… */
	applicableToConditionDescriptorIds?: Array<string> | null;
	/** The value returned in this field indicates whether a condition descriptor can have a single value or multiple values. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:CardinalityEnum'>eBay API documentation</a> */
	cardinality?: string | null;
	/** The default condition descriptor value that will be set if there are multiple values. */
	defaultConditionDescriptorValueId?: string | null;
	/** The maximum characters allowed for a condition descriptor. This field is only returned/applicable for condition descriptors that allow free text for condition descriptor values. */
	maxLength?: number | null;
	/** The value returned in this field indicates whether the supported values for a condition descriptor are predefined or if the seller manually specified the value.<br><br><span class="tablenote"><b>Note:</b> <code>FREE_TEXT</code> is currently only applicable to the Certification Number condition… */
	mode?: string | null;
	/** This value indicates whether or not the condition descriptor is required for the item condition. Currently, this field is only returned if the condition descriptor is required for the item condition. For implementation help, refer to <a… */
	usage?: string | null;
};

/** This type displays the possible values for the corresponding condition descriptor, along with help text and constraint information. */
export type EbayMetadataItemConditionDescriptorValue = {
	/** Additional information about the the condition of the item that is not included in the <b>conditionDescriptorValueHelpText</b> field. */
	conditionDescriptorValueAdditionalHelpText?: Array<string> | null;
	/** The constraints on a condition descriptor value, such as which descriptor value IDs and Descriptor ID it is associated with. */
	conditionDescriptorValueConstraints?: Array<EbayMetadataItemConditionDescriptorValueConstraint> | null;
	/** A detailed description of the condition descriptor value. */
	conditionDescriptorValueHelpText?: string | null;
	/** The unique identification number of a condition descriptor value associated with the <b>conditionDescriptorValueName</b>. */
	conditionDescriptorValueId?: string | null;
	/** The human-readable label for the condition descriptor value associated with the <b>conditionDescriptorValueID</b>. */
	conditionDescriptorValueName?: string | null;
};

/** This type shows the constraints on a condition descriptor value, such as any associated condition descriptor ID and condition descriptor value IDs required for a listing. */
export type EbayMetadataItemConditionDescriptorValueConstraint = {
	/** This string is returned if the corresponding condition descriptor value requires an associated condition descriptor that must also be specified in a listing. The condition descriptor ID for the associated condition descriptors is returned here. */
	applicableToConditionDescriptorId?: string | null;
	/** This array is returned if the corresponding condition descriptor value is required for one or more associated condition descriptor values that must also be specified in a listing. The condition descriptor values IDs for the associated condition descriptor values are returned here. */
	applicableToConditionDescriptorValueIds?: Array<string> | null;
};

export type EbayMetadataItemConditionPolicy = {
	/** The category ID to which the item-condition policy applies. */
	categoryId?: string | null;
	/** A value that indicates the root node of the category tree used for the response set. Each marketplace is based on a category tree whose root node is indicated by this unique category ID value. All category policy information returned by this call pertains to the categories included below this… */
	categoryTreeId?: string | null;
	/** This flag denotes whether or not you must list the item condition in a listing for the specified category. If set to <code>true</code>, you must specify an item condition for the associated category. */
	itemConditionRequired?: boolean | null;
	/** The item-condition values allowed in the category.<br><br><span class="tablenote"><b>Note:</b> The ‘Seller Refurbished’ item condition (condition ID 2500) has been replaced by the 'Excellent - Refurbished', 'Very Good - Refurbished', and 'Good - Refurbished' item conditions in a select number of… */
	itemConditions?: Array<EbayMetadataItemCondition> | null;
};

export type EbayMetadataItemConditionPolicyResponse = {
	/** A list of category IDs and the policies for how to indicate an item's condition in each of the listed categories. */
	itemConditionPolicies?: Array<EbayMetadataItemConditionPolicy> | null;
	/** A list of the warnings that were generated as a result of the request. This field is not returned if no warnings were generated by the request. */
	warnings?: Array<EbayMetadataError> | null;
};

/** This type identifies the kind of listing and its duration periods. */
export type EbayMetadataListingDuration = {
	/** This array defines the supported time duration options available for the listing type. */
	durationValues?: Array<string> | null;
	/** The enumerated value returned in this field indicates the listing type for the duration value(s). For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:ListingTypeEnum'>eBay API documentation</a> */
	listingType?: string | null;
};

export type EbayMetadataListingStructurePolicy = {
	/** The category ID to which the listing-structure policy applies. */
	categoryId?: string | null;
	/** A value that indicates the root node of the category tree used for the response set. Each marketplace is based on a category tree whose root node is indicated by this unique category ID value. All category policy information returned by this call pertains to the categories included below this… */
	categoryTreeId?: string | null;
	/** This flag denotes whether or not the associated category supports listings with item variations. If set to <code>true</code>, the category does support item variations. */
	variationsSupported?: boolean | null;
};

export type EbayMetadataListingStructurePolicyResponse = {
	/** Returns a list of category IDs plus a flag indicating whether or not each listed category supports item variations. */
	listingStructurePolicies?: Array<EbayMetadataListingStructurePolicy> | null;
	/** A list of the warnings that were generated as a result of the request. This field is not returned if no warnings were generated by the request. */
	warnings?: Array<EbayMetadataError> | null;
};

/** This type contains the selling formats for eBay listings. */
export type EbayMetadataListingTypePoliciesResponse = {
	/** This array contains applicable policy metadata for the leaf categories returned for the marketplace specified in the path parameter <b>marketplace_id</b> and optionally limited by only those leaf category IDs specified in the query parameter <b>filter</b>. */
	listingTypePolicies?: Array<EbayMetadataListingTypePolicy> | null;
	/** An array of the warnings that were generated as a result of the request. This field is not returned if no warnings were generated by the request. */
	warnings?: Array<EbayMetadataError> | null;
};

/** This type contains the policies governing the listing type by category. */
export type EbayMetadataListingTypePolicy = {
	/** The unique identifier of the eBay leaf category for which metadata is being returned. */
	categoryId?: string | null;
	/** The unique identifier of the category tree. */
	categoryTreeId?: string | null;
	/** A <code>true</code> value in this field indicates that the leaf category supports the listing of items (such as gift cards) that can be delivered electronically via a download link or sent to a buyer's email address. */
	digitalGoodDeliveryEnabled?: boolean | null;
	/** An array of eBay listing types and the supported durations for the corresponding leaf category. If a specific eBay listing type does not appear for a leaf category, it indicates that the category does not support that listing type. */
	listingDurations?: Array<EbayMetadataListingDuration> | null;
	/** A true value in this field indicates that items listed in the category (specified in the <b>listingTypePolicies.categoryId</b> field) may be enabled with the 'Click and Collect' feature. With the 'Click and Collect' feature, a buyer can purchase certain items on an eBay site and collect them at… */
	pickupDropOffEnabled?: boolean | null;
};

/** This type contains the kind of distance and radius of the selling area for Local Market Vehicle listings. */
export type EbayMetadataLocalListingDistance = {
	/** This array indicates the radius (in miles) of the selling area for Local Market Vehicle listings. */
	distances?: Array<number> | null;
	/** This enumerated value indicates the type of local listing distances, such as non-subscription or regular, for items listed by sellers. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:DistanceType'>eBay API documentation</a> */
	distanceType?: string | null;
};

export type EbayMetadataMotorsListingPoliciesResponse = {
	/** This array contains applicable policy metadata for the leaf categories returned for the marketplace specified in the path parameter <b>marketplace_id</b> and optionally limited by only those leaf category IDs specified in the query parameter <b>filter</b>. */
	motorsListingPolicies?: Array<EbayMetadataMotorsListingPolicy> | null;
	/** An array of the warnings that were generated as a result of the request. This field is not returned if no warnings were generated by the request. */
	warnings?: Array<EbayMetadataError> | null;
};

export type EbayMetadataMotorsListingPolicy = {
	/** The unique identifier of the eBay leaf category for which metadata is being returned. */
	categoryId?: string | null;
	/** The unique identifier of the category tree. */
	categoryTreeId?: string | null;
	/** This field is returned as <code>true</code> if the corresponding category supports the use of a deposit/down payment on a motor vehicle listing. In an AddItem call, the seller can configure a down payment for a motor vehicle listing using the PaymentDetails container. */
	depositSupported?: boolean | null;
	/** Indicates whether or not eBay Motors Pro sellers can use classified ads in this category to sell their vehicles. This element is applicable for eBay Motors Pro users. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:AdFormatEnabledEnum'>eBay… */
	ebayMotorsProAdFormatEnabled?: string | null;
	/** Indicates whether or not the category supports the Best Offer Auto Accept feature for eBay Motors Pro listings. This element is for eBay Motors Pro users. */
	ebayMotorsProAutoAcceptEnabled?: boolean | null;
	/** Indicates whether or not the category allows auto-decline for Best Offers for eBay Motors Classified Ad listings. This element is for eBay Motors Pro users. */
	ebayMotorsProAutoDeclineEnabled?: boolean | null;
	/** This enumerated value indicates whether or not Best Offer features are supported for eBay Motors Classified Ad listings in this category. This element is for eBay Motors Pro users. For implementation help, refer to <a… */
	ebayMotorsProBestOfferEnabled?: string | null;
	/** Indicates whether this category supports including the company name in the seller's contact information. This element is for eBay Motors Pro users. */
	ebayMotorsProCompanyNameEnabled?: boolean | null;
	/** Indicates whether this category supports including the address in the seller's contact information. This element is for eBay Motors Pro users. */
	ebayMotorsProContactByAddressEnabled?: boolean | null;
	/** Indicates whether this category supports including an email address in the seller's contact information. This element is for eBay Motors Pro users. */
	ebayMotorsProContactByEmailEnabled?: boolean | null;
	/** Indicates whether this category supports including the telephone in the seller's contact information. This element is for eBay Motors Pro users. */
	ebayMotorsProContactByPhoneEnabled?: boolean | null;
	/** Indicates whether counter offers are allowed on Best Offers for this category in an eBay Motors Classified Ad listing. This element is for eBay Motors Pro users. */
	ebayMotorsProCounterOfferEnabled?: boolean | null;
	/** This enumerated value indicates whether this category supports that the payment method should be displayed to the user for this category in an eBay Motors Classified Ad listing. Even if enabled, checkout may or may not be enabled. This element is for eBay Motors Pro users. For implementation… */
	ebayMotorsProPaymentMethodCheckOutEnabled?: string | null;
	/** Indicates the number of phone numbers that can be included through contact information for this category. This element is for eBay Motors Pro users. */
	ebayMotorsProPhoneCount?: number | null;
	/** Indicates whether this category allows seller-level contact information for eBay Motors Classified Ad listings. A value of true means seller-level contact information is available for Classified Ad listings. This element is for eBay Motors Pro users. */
	ebayMotorsProSellerContactDetailsEnabled?: boolean | null;
	/** Indicates if shipping options should be displayed to the user for this category in an eBay Motors Classified Ad listing. This element is for eBay Motors Pro users. */
	ebayMotorsProShippingMethodEnabled?: boolean | null;
	/** This field indicates the number of street addresses allowed in contact information for this category. This element is for eBay Motors Pro users. */
	ebayMotorsProStreetCount?: number | null;
	/** If returned as <code>true</code>, this indicates the category supports the use of an eBay Product ID (e.g. ePID) to identify which motorcycles and/or scooters are compatible with a motor vehicle part or accessory. ePIDs can only be used to identify motorcycles and scooters on the Germany and UK… */
	epidSupported?: boolean | null;
	/** This field indicates whether or not the category supports the use of a K type to identify the cars and trucks compatible with a motor vehicle part or accessory. Only the AU, DE, ES, FR, IT, and UK marketplaces support the use of K types. See <a… */
	kTypeSupported?: boolean | null;
	/** This array shows the supported distances (in miles) for different types of Local Market subscription types in this category. Motor vehicle listings will be shown to buyers located within these proximities of the vehicle's location. */
	localListingDistances?: Array<EbayMetadataLocalListingDistance> | null;
	/** Specifies whether this category supports Motor Local Market Classified Ad listings. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:AdFormatEnabledEnum'>eBay API documentation</a> */
	localMarketAdFormatEnabled?: string | null;
	/** Specifies whether this category supports auto-accept for Best Offers for Motors Local Market Classified Ads. */
	localMarketAutoAcceptEnabled?: boolean | null;
	/** Specifies whether this category supports auto-decline for Best Offers for Motors Local Market Classified Ads. */
	localMarketAutoDeclineEnabled?: boolean | null;
	/** Indicates if Best Offer is enabled/required for Motors Local Market Classified Ad listings in this category. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:ClassifiedAdBestOfferEnabledEnum'>eBay API documentation</a> */
	localMarketBestOfferEnabled?: string | null;
	/** Indicates whether the category supports the seller's company name being specified when using Motors Local Market classified ads. */
	localMarketCompanyNameEnabled?: boolean | null;
	/** Indicates whether this category supports including the address in the seller's contact information. */
	localMarketContactByAddressEnabled?: boolean | null;
	/** Indicates whether the category supports including an email address in the seller's contact information. */
	localMarketContactByEmailEnabled?: boolean | null;
	/** Indicates whether this category supports including the telephone in the seller's contact information. */
	localMarketContactByPhoneEnabled?: boolean | null;
	/** Indicates whether counter offers are allowed on Best Offers for this category for Motors Local Market Classified Ad listings. */
	localMarketCounterOfferEnabled?: boolean | null;
	/** Indicates whether the category supports a seller creating a Motors Local Market listing without a subscription. This feature is only available to licensed vehicle dealers. */
	localMarketNonSubscription?: boolean | null;
	/** Indicates if the payment method should be displayed to the user for this category in an Motors Local Market Classified Ad listing. Even if enabled, checkout may or may not be enabled. For implementation help, refer to <a… */
	localMarketPaymentMethodCheckOutEnabled?: string | null;
	/** Indicates the number of phone numbers that can be included through contact information for this category. */
	localMarketPhoneCount?: number | null;
	/** Indicates whether the category supports the Premium level subscription Motors Local Market listings. This feature is only available to licensed vehicle dealers. */
	localMarketPremiumSubscription?: boolean | null;
	/** Indicates whether the category supports the Regular level subscription to Motors Local Market listings. This feature is only available to licensed vehicle dealers. */
	localMarketRegularSubscription?: boolean | null;
	/** Specifies the whether this category allows seller-level contact information for Motors Local Market Classified Ad listings. */
	localMarketSellerContactDetailsEnabled?: boolean | null;
	/** Indicates if shipping methods should be displayed to the user for this category in an Motors Local Market Classified Ad listing. Even if enabled, checkout may or may not be enabled. */
	localMarketShippingMethodEnabled?: boolean | null;
	/** Indicates whether the category supports the Speciality level subscription to Motors Local Market listings. This feature is only available to licensed vehicle dealers. */
	localMarketSpecialitySubscription?: boolean | null;
	/** Indicates which address option is enabled for the seller's contact information. */
	localMarketStreetCount?: number | null;
	/** Indicates the maximum number of compatible applications allowed per item when adding or revising items with compatibilities provided at the most detailed granularity. For example, in Car and Truck Parts on the US site, the most granular application would include Year, Make, Model, Trim, and Engine. */
	maxGranularFitmentCount?: number | null;
	/** Indicates the maximum number of compatible applications allowed per item when adding or revising items. This is relevant for specifying parts compatibility by application manually only. See <a href="/api-docs/user-guides/static/trading-user-guide/manually-specify-compatibility.html"… */
	maxItemCompatibility?: number | null;
	/** Indicates the minimum number of required compatible applications for listing items. A value of <code>0</code> indicates it is not mandatory to specify parts compatibilities when listing. */
	minItemCompatibility?: number | null;
	/** The value in this field indicates whether the category supports Motors Local Market listings if the seller does not have a vehicle subscription. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:GeographicExposureEnum'>eBay API documentation</a> */
	nonSubscription?: string | null;
	/** The value in this field indicates whether the category supports Motors Local Market listings if the seller has a Premium vehicle subscription. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:GeographicExposureEnum'>eBay API documentation</a> */
	premiumSubscription?: string | null;
	/** The value in this field indicates whether the category supports Motors Local Market listings if the seller has a Regular vehicle subscription. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:GeographicExposureEnum'>eBay API documentation</a> */
	regularSubscription?: string | null;
	/** This field is returned as <code>true</code> if the corresponding category supports the use of a seller-provided title for a motor vehicle listing on the US or Canada Motors marketplaces. A seller-provided title is a descriptive title, given by the seller, that appears below eBay's pre-filled… */
	sellerProvidedTitleSupported?: boolean | null;
	/** The value in this field indicates whether the category supports Motors Local Market listings if the seller has a Specialty vehicle subscription. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:GeographicExposureEnum'>eBay API documentation</a> */
	specialitySubscription?: string | null;
	/** Indicates if Vehicle Identification Number is supported. */
	vinSupported?: boolean | null;
	/** Indicates if Vehicle Registration Mark is supported. */
	vrmSupported?: boolean | null;
};

/** This type defines the response fields for the <b>getMultiCompatibilityPropertyValues</b> method. */
export type EbayMetadataMultiCompatibilityPropertyValuesResponse = {
	/** This container defines the compatibility details associated with the specified property name value(s). */
	compatibilities?: Array<EbayMetadataCompatibility> | null;
	/** The version number of the metadata. This version is upticked whenever there are compatibility name changes for the specified marketplace. */
	metadataVersion?: string | null;
};

export type EbayMetadataNegotiatedPricePolicy = {
	/** This flag denotes whether or not the category supports the setting of a price at which best offers are automatically accepted. If set to <code>true</code>, the category does support the setting of an automatic price for best-offers. */
	bestOfferAutoAcceptEnabled?: boolean | null;
	/** This flag denotes whether or not the category supports the setting of an auto-decline price for best offers. If set to <code>true</code>, the category does support the setting of an automatic-decline price for best-offers. */
	bestOfferAutoDeclineEnabled?: boolean | null;
	/** This flag denotes whether or not the category supports the setting for an automatic counter-offer on best offers. If set to <code>true</code>, the category does support the setting of an automatic counter-offer price for best-offers. */
	bestOfferCounterEnabled?: boolean | null;
	/** The category ID to which the negotiated-price policies apply. */
	categoryId?: string | null;
	/** A value that indicates the root node of the category tree used for the response set. Each marketplace is based on a category tree whose root node is indicated by this unique category ID value. All category policy information returned by this call pertains to the categories included below this… */
	categoryTreeId?: string | null;
};

export type EbayMetadataNegotiatedPricePolicyResponse = {
	/** A list of category IDs and the policies related to negotiated-price items for each of the listed categories. */
	negotiatedPricePolicies?: Array<EbayMetadataNegotiatedPricePolicy> | null;
	/** A list of the warnings that were generated as a result of the request. This field is not returned if no warnings were generated by the request. */
	warnings?: Array<EbayMetadataError> | null;
};

/** The packageLimits field is used to specify the physical constraints and measurement units of packages, ensuring compliance with various shipping requirements. */
export type EbayMetadataPackageLimits = {
	/** Unit of dimensional measurement, for example <code>INCH</code> or <code>CENTIMETER</code>. */
	dimensionUnit?: string | null;
	/** The maximum girth allowed for a package shipped through the corresponding shipping service, as measured in units of <a href="/api-docs/sell/metadata/resources/shipping:marketplace/methods/getShippingServices#response.shippingServices.packageLimits.dimensionUnit">dimensionUnit</a>. */
	maxGirth?: number | null;
	/** The maximum height allowed for a package shipped through the corresponding shipping service, as measured in units of <a href="/api-docs/sell/metadata/resources/shipping:marketplace/methods/getShippingServices#response.shippingServices.packageLimits.dimensionUnit">dimensionUnit</a>. */
	maxHeight?: number | null;
	/** The maximum length allowed for a package shipped through the corresponding shipping service, as measured in units of <a href="/api-docs/sell/metadata/resources/shipping:marketplace/methods/getShippingServices#response.shippingServices.packageLimits.dimensionUnit">dimensionUnit</a>. */
	maxLength?: number | null;
	/** The maximum weight allowed for a package shipped through the corresponding shipping service, as measured in units of <a href="/api-docs/sell/metadata/resources/shipping:marketplace/methods/getShippingServices#response.shippingServices.packageLimits.weightUnit">weightUnit</a>. */
	maxWeight?: number | null;
	/** The maximum width allowed for a package shipped through the corresponding shipping service, as measured in units of <a href="/api-docs/sell/metadata/resources/shipping:marketplace/methods/getShippingServices#response.shippingServices.packageLimits.dimensionUnit">dimensionUnit</a>. */
	maxWidth?: number | null;
	/** The minimum girth allowed for a package shipped through the corresponding shipping service, as measured in units of <a href="/api-docs/sell/metadata/resources/shipping:marketplace/methods/getShippingServices#response.shippingServices.packageLimits.dimensionUnit">dimensionUnit</a>. */
	minGirth?: number | null;
	/** The minimum height allowed for a package shipped through the corresponding shipping service, as measured in units of <a href="/api-docs/sell/metadata/resources/shipping:marketplace/methods/getShippingServices#response.shippingServices.packageLimits.dimensionUnit">dimensionUnit</a>. */
	minHeight?: number | null;
	/** The minimum length allowed for a package shipped through the corresponding shipping service, as measured in units of <a href="/api-docs/sell/metadata/resources/shipping:marketplace/methods/getShippingServices#response.shippingServices.packageLimits.dimensionUnit">dimensionUnit</a>. */
	minLength?: number | null;
	/** The minimum weight allowed for a package shipped through the corresponding shipping service, as measured in units of <a href="/api-docs/sell/metadata/resources/shipping:marketplace/methods/getShippingServices#response.shippingServices.packageLimits.weightUnit">weightUnit</a>. */
	minWeight?: number | null;
	/** The minimum width allowed for a package shipped through the corresponding shipping service, as measured in units of <a href="/api-docs/sell/metadata/resources/shipping:marketplace/methods/getShippingServices#response.shippingServices.packageLimits.dimensionUnit">dimensionUnit</a>. */
	minWidth?: number | null;
	/** Unit of weight measurement, for example <code>KILOGRAM</code> or <code>OUNCE</code>. */
	weightUnit?: string | null;
};

/** This type defines the pagination settings for a result set. */
export type EbayMetadataPagination = {
	/** The number of results showing on the current page of results. */
	count?: number | null;
	/** The max number of entries that can be returned on a single page. */
	limit?: number | null;
	/** The number of items that will be skipped in the result set before returning the first item in the paginated response. */
	offset?: number | null;
	/** The total number of results in a result set. */
	total?: number | null;
};

/** A type that describes pictograms for hazardous materials labels. */
export type EbayMetadataPictogram = {
	/** The identifier of the pictogram. For sample values, see <a href='/api-docs/sell/static/metadata/feature-regulatorhazmatcontainer.html#Pictogra'>Pictogram sample values</a>. */
	pictogramId?: string | null;
	/** The description of the pictogram localized to the default language of the marketplace. For sample values, see <a href='/api-docs/sell/static/metadata/feature-regulatorhazmatcontainer.html#Pictogra'>Pictogram sample values</a>. */
	pictogramDescription?: string | null;
	/** The URL of the pictogram. */
	pictogramUrl?: string | null;
};

/** This type defines the response fields for the <b>getProductCompatibilities</b> method. */
export type EbayMetadataProductResponse = {
	/** This container provides compatibility details for the specified product. */
	compatibilityDetails?: Array<EbayMetadataProductResponseCompatibilityDetails> | null;
	/** This container returns the pagination settings for the result set. */
	pagination?: EbayMetadataPagination | null;
};

/** This type defines the compatibility details for a product. */
export type EbayMetadataProductResponseCompatibilityDetails = {
	/** This array returns additional comments about the corresponding product in the form of name-value pairs. */
	noteDetails?: Array<EbayMetadataPropertyFilterInner> | null;
	/** This array returns details about the product in the form of name-value pairs. */
	productDetails?: Array<EbayMetadataPropertyValues> | null;
};

/** A type that describes pictograms for product safety labels. */
export type EbayMetadataProductSafetyLabelPictogram = {
	/** The description of the pictogram localized to the default language of the marketplace. */
	pictogramDescription?: string | null;
	/** The identifier of the pictogram. */
	pictogramId?: string | null;
	/** The URL of the pictogram. */
	pictogramUrl?: string | null;
};

/** A type that describes statements for product safety labels. */
export type EbayMetadataProductSafetyLabelStatement = {
	/** The description of the statement localized to the default language of the marketplace. */
	statementDescription?: string | null;
	/** The identifier of the statement. */
	statementId?: string | null;
};

/** A type that defines the response fields for the <b>getProductSafetyLabels</b> method. */
export type EbayMetadataProductSafetyLabelsResponse = {
	/** This array contains a list of pictograms of product safety labels for the specified marketplace. */
	pictograms?: Array<EbayMetadataProductSafetyLabelPictogram> | null;
	/** This array contains available product safety labels statements for the specified marketplace. */
	statements?: Array<EbayMetadataProductSafetyLabelStatement> | null;
};

/** This type is used to define the available compatibility property filters. */
export type EbayMetadataPropertyFilterInner = {
	/** The name of the property being described.<br><br>For example, typical vehicle property names are 'Make', 'Model', 'Year', 'Engine', and 'Trim', but will vary based on the eBay marketplace and the eBay category. Use the <a… */
	propertyName?: string | null;
	/** The value for the property specified in the <b>properyName</b> field.<br><br>For example, if the <b>propertyName</b> is <code>Make</code>, then the <b>propertyValue</b> will be the specific make of the vehicle, such as <code>Toyota</code>. Use the <a… */
	propertyValue?: string | null;
	/** The unit of measurement of the property being described, if applicable. */
	unitOfMeasurement?: string | null;
	/** The URL associated with the property being described, if applicable. */
	url?: string | null;
};

/** This type defines the fields returned in the <b>getCompatibilityPropertyNames</b> method. */
export type EbayMetadataPropertyNamesResponse = {
	/** The unique identifier of the eBay category specified in the request. */
	categoryId?: string | null;
	/** This array contains all of the properties for the specified category. */
	properties?: Array<EbayMetadataPropertyNamesResponseProperties> | null;
};

/** This type defines the properties and dataset for a specified category. */
export type EbayMetadataPropertyNamesResponseProperties = {
	/** This field defines the types of properties are returned for the specified catalog-enabled category.<br><br><b>Valid values:</b><ul><li><code>DisplayableProductDetails</code>: Properties for use in a user interface to describe products.</li><li><code>DisplayableSearchResults</code>: Properties… */
	dataset?: string | null;
	/** This array specifies the names of the properties associated with the specified category in the specified marketplace.<br><br>For example, typical vehicle property names are 'Make', 'Model', 'Year', 'Engine', and 'Trim', but will vary based on the eBay marketplace and the eBay category. */
	propertyNames?: Array<EbayMetadataPropertyNamesResponsePropertyNames> | null;
};

/** This type defines the property name metadata. */
export type EbayMetadataPropertyNamesResponsePropertyNameMetadata = {
	/** The numeric value indicating the ordering position of the property. */
	displaySequence?: number | null;
};

/** This type defines the fields associated with a property name. */
export type EbayMetadataPropertyNamesResponsePropertyNames = {
	/** The display name of a property. This is the localized name of the compatible property. */
	propertyDisplayName?: string | null;
	/** The canonical name of a property. This value is used as part of the name-value pairs used to specify compatibility. */
	propertyName?: string | null;
	/** The metadata for a property. */
	propertyNameMetadata?: EbayMetadataPropertyNamesResponsePropertyNameMetadata | null;
};

/** This type defines the name-value pair associated with a property value. */
export type EbayMetadataPropertyValues = {
	/** The name of the property.<br><br>For example, typical vehicle property names are 'Make', 'Model', 'Year', 'Engine', and 'Trim', but will vary based on the eBay marketplace and the eBay category. */
	propertyName?: string | null;
	/** The value for the property specified in the <b>properyName</b> field.<br><br>For example, if the <b>propertyName</b> is <code>make</code>, then the <b>propertyValue</b> will be the specific make of the vehicle, such as <code>Toyota</code>. */
	propertyValue?: string | null;
};

/** This type defines the response fields used in the <b>getCompatibilityPropertyValues</b> method. */
export type EbayMetadataPropertyValuesResponse = {
	/** The version number of the metadata. This version is upticked whenever there are compatibility name changes for the specified marketplace. */
	metadataVersion?: string | null;
	/** The name of the property specified in the request. */
	propertyName?: string | null;
	/** This array specifies the property values associated with the specified <b>propertyName</b>, in the specified category. */
	propertyValues?: Array<string> | null;
};

/** A type that defines the attributes of a regulatory policy. */
export type EbayMetadataRegulatoryAttribute = {
	/** A unique value identifying a specific regulatory attribute. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:RegulatoryAttributeEnum'>eBay API documentation</a> */
	name?: string | null;
	/** The enumeration value in this field indicates whether the corresponding attribute is recommended or required for the corresponding leaf category. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/metadata/types/sel:GenericUsageEnum'>eBay API documentation</a> */
	usage?: string | null;
};

/** A type that defines the regulatory policy. */
export type EbayMetadataRegulatoryPolicy = {
	/** The unique identifier of the leaf category to which the corresponding policies pertain. */
	categoryId?: string | null;
	/** The unique identifier of the category tree, which reflects the specified marketplace. */
	categoryTreeId?: string | null;
	/** A list of supported regulatory attributes for this marketplace. */
	supportedAttributes?: Array<EbayMetadataRegulatoryAttribute> | null;
};

/** A type that defines the response fields for the <b>getRegulatoryPolicies</b> method. */
export type EbayMetadataRegulatoryPolicyResponse = {
	/** A list of eBay policies that define whether or not you must include required regulatory information for leaf categories on the given marketplace. */
	regulatoryPolicies?: Array<EbayMetadataRegulatoryPolicy> | null;
	/** A list of the warnings that were generated as a result of the request. This field is not returned if no warnings were generated by the request. */
	warnings?: Array<EbayMetadataError> | null;
};

export type EbayMetadataReturnPolicy = {
	/** The category ID to which the return policies apply. */
	categoryId?: string | null;
	/** A value that indicates the root node of the category tree used for the response set. Each marketplace is based on a category tree whose root node is indicated by this unique category ID value. All category policy information returned by this call pertains to the categories included below this… */
	categoryTreeId?: string | null;
	/** This complex type defines the category policies related to domestic item returns. */
	domestic?: EbayMetadataReturnPolicyDetails | null;
	/** This complex type defines the category policies related to international item returns. */
	international?: EbayMetadataReturnPolicyDetails | null;
	/** If set to <code>true</code>, this flag indicates that you must specify a return policy for items listed in the associated category. <br><br>Note that not accepting returns (setting <b>returnsAcceptedEnabled</b> to <code>false</code>) is a valid return policy. */
	required?: boolean | null;
};

/** This container defines the category policies that relate to domestic and international return policies (the return shipping is made via a domestic or an international shipping service, respectively). */
export type EbayMetadataReturnPolicyDetails = {
	/** If set to <code>true</code>, this flag indicates you can supply a detailed return policy description within your return policy (for example, by populating the <b>returnInstructions</b> field in the Account API's <b>createReturnPolicy</b>). User-supplied return policy details are allowed only in… */
	policyDescriptionEnabled?: boolean | null;
	/** A list of refund methods allowed for the associated category.<br/><br/><span class="tablenote"><strong>Note:</strong> Depending on the API used to setup your return policy, available refund methods are defined differently.<ul><li><b>Account v1 API</b><br/>When using the <a… */
	refundMethods?: Array<string> | null;
	/** A list of return methods allowed for the associated category.<br/><br/><span class="tablenote"><strong>Note:</strong> Depending on the API used to setup your return policy, available return methods are defined differently.<ul><li><b>Account v1 API</b><br/>When using <a… */
	returnMethods?: Array<string> | null;
	/** A list of return periods allowed for the associated category.<br/><br/><span class="tablenote"><strong>Note:</strong> Depending on the API used to setup your return policy, return periods are defined differently.<ul><li><b>Account v1 API</b><br/>When using <a… */
	returnPeriods?: Array<EbayMetadataTimeDuration> | null;
	/** A value of <code>true</code> in this field indicates that return policies are applicable to the corresponding leaf category.<br/><br/><span class="tablenote"><strong>Note:</strong> Depending on the API used to setup your return policy, whether or not you accept returns is configured as… */
	returnsAcceptanceEnabled?: boolean | null;
	/** A list of allowed values for who pays for the return shipping cost.<br><br>Note that for SNAD returns, the seller is always responsible for the return shipping cost.<br/><br/><span class="tablenote"><strong>Note:</strong> Depending on the API used to setup your return policy, specifiying that… */
	returnShippingCostPayers?: Array<string> | null;
};

export type EbayMetadataReturnPolicyResponse = {
	/** A list of elements, where each contains a category ID and a flag that indicates whether or not listings in that category require a return policy. */
	returnPolicies?: Array<EbayMetadataReturnPolicy> | null;
	/** A list of the warnings that were generated as a result of the request. This field is not returned if no warnings were generated by the request. */
	warnings?: Array<EbayMetadataError> | null;
};

/** A unique ID for a sales tax jurisdiction. */
export type EbayMetadataSalesTaxJurisdiction = {
	/** The unique ID for a sales-tax jurisdiction.<br><br><div class="msgbox_important"><p class="msgbox_importantInDiv" data-mc-autonum="&lt;b&gt;&lt;span style=&quot;color: #dd1e31;&quot; class=&quot;mcFormatColor&quot;&gt;Important! &lt;/span&gt;&lt;/b&gt;"><span class="autonumber"><span><b><span… */
	salesTaxJurisdictionId?: string | null;
};

/** This complex type contains a list of sales-tax jurisdictions. */
export type EbayMetadataSalesTaxJurisdictions = {
	/** A list of sales-tax jurisdictions. */
	salesTaxJurisdictions?: Array<EbayMetadataSalesTaxJurisdiction> | null;
};

/** This type provides applicable shipping carrier metadata for the marketplace. */
export type EbayMetadataShippingCarrier = {
	/** The localized description of the shipping carrier, such as <code>UPS</code>, <code>FedEx</code>, and <code>USPS</code>. */
	description?: string | null;
	/** An enumerated value describing the shipping carrier returned, for example, <code>UPS</code>, <code>FedEx</code>, and <code>USPS</code>. These values are needed when providing shipment tracking information for each specific shipping carrier. */
	shippingCarrier?: string | null;
};

/** This type provides applicable shipping carrier metadata for returned for the marketplace. */
export type EbayMetadataShippingCarrierResponse = {
	/** A list of shipping carriers available for the marketplace. */
	shippingCarriers?: Array<EbayMetadataShippingCarrier> | null;
};

/** This type provides applicable locations or region codes to be excluded set by the seller. */
export type EbayMetadataShippingExcludeLocation = {
	/** The localized location name. */
	description?: string | null;
	/** The location or region to be excluded. Countries are returned through <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank">ISO 3166 codes</a>. This field may also include continents and other larger geographical regions (for example, the Middle East, Southeast Asia), as well… */
	location?: string | null;
	/** The region of the excluded shipping area specified, such as:<br><ul><li><code>Africa</code> </li> <li><code>Americas</code> </li> <li><code>Asia</code> </li> <li><code>Central America and Caribbean</code> </li> <li><code>Europe</code> </li> <li><code>Middle East</code> </li> <li><code>North… */
	region?: string | null;
};

/** This type provides applicable locations or region codes to be excluded. */
export type EbayMetadataShippingExcludeLocationResponse = {
	/** The complete list of geographical regions, countries, domestic areas, and special locations for the specified eBay marketplace that the seller has designated as excluded shipping locations. */
	excludeShippingLocations?: Array<EbayMetadataShippingExcludeLocation> | null;
};

/** This type provides applicable shipping handling time metadata. */
export type EbayMetadataShippingHandlingTime = {
	/** The localized description of the maximum handling time. */
	description?: string | null;
	/** This field is only returned if its value is <code>true</code>. If returned, it indicates that the corresponding handling time is considered extended handling for the marketplace. Extended handling times may be used for freight shipping, but should generally be avoided if possible, as they might… */
	extendedHandling?: boolean | null;
	/** The integer value returned in this field indicates the maximum number of business days that the eBay site allows as a seller's handling time measured from when the buyer pays for the order. For example, if the <b>maxHandlingTime</b> value is set to 1 and a buyer pays for the order on a… */
	maxHandlingTime?: number | null;
};

/** This type provides applicable shipping handling times returned for the specified marketplace. */
export type EbayMetadataShippingHandlingTimeResponse = {
	/** A list of supported handling times for the marketplace. */
	handlingTimes?: Array<EbayMetadataShippingHandlingTime> | null;
};

/** This type provides applicable shipping location metadata. */
export type EbayMetadataShippingLocation = {
	/** The localized location name. */
	description?: string | null;
	/** The name or abbreviation of the shipping location or region. Countries are returned through <a href="https://www.iso.org/iso-3166-country-codes.html" target="_blank">ISO 3166 codes</a>. This field may also include continents and other larger geographical regions (for example, the Middle East,… */
	shippingLocation?: string | null;
};

/** This type provides applicable shipping location metadata returned. */
export type EbayMetadataShippingLocationResponse = {
	/** The complete list of geographical regions, countries, domestic areas, and special locations for the specified eBay marketplace that can be set as shipping locations. */
	shippingLocations?: Array<EbayMetadataShippingLocation> | null;
};

/** This type provides fields applicable for shipping policy metadata for the leaf categories returned for the marketplace. */
export type EbayMetadataShippingPoliciesResponse = {
	/** This array contains applicable policy metadata for the leaf categories returned for the marketplace specified in the path parameter <b>marketplace_id</b> and optionally limited by only those leaf category IDs specified in the query parameter <b>filter</b>. */
	shippingPolicies?: Array<EbayMetadataShippingPolicy> | null;
	/** An array of the warnings that were generated as a result of the request. This field is not returned if no warnings were generated by the request. */
	warnings?: Array<EbayMetadataError> | null;
};

export type EbayMetadataShippingPolicy = {
	/** The unique identifier of the eBay leaf category for which metadata is being returned. */
	categoryId?: string | null;
	/** The unique identifier of the category tree. */
	categoryTreeId?: string | null;
	/** Indicates if the Global Shipping Program (GSP) is supported for the category. <p><span class="tablenote"><span style="color:#004680"><strong>Note: </strong>GSP is only supported by the eBay UK marketplace (<code>EBAY_GB</code>).</span></p> */
	globalShippingEnabled?: boolean | null;
	/** Returns the applicable max cap per shipping cost for shipping service group1. */
	group1MaxFlatShippingCost?: EbayMetadataAmount | null;
	/** Returns the applicable max cap per shipping cost for shipping service group2. */
	group2MaxFlatShippingCost?: EbayMetadataAmount | null;
	/** Returns the applicable max cap per shipping cost for shipping service group3. */
	group3MaxFlatShippingCost?: EbayMetadataAmount | null;
	/** Indicates if a seller's stated handling time is enabled for a category. A handling time is generally needed for items that are shipped to the buyer, but not necessarily applicable to freight shipping or local pickup. */
	handlingTimeEnabled?: boolean | null;
	/** The maximum cost the seller can charge for the first domestic flat-rate shipping service. Mutually exclusive with the GroupNMaxFlatShippingCost elements. */
	maxFlatShippingCost?: EbayMetadataAmount | null;
	/** Indicates whether the category requires sellers to specify shipping details at listing time. */
	shippingTermsRequired?: boolean | null;
};

/** This type provides applicable shipping service metadata. */
export type EbayMetadataShippingService = {
	/** This field returns the localized name of the shipping service. */
	description?: string | null;
	/** A value of <code>true</code> indicates that the shipping service is international. An international shipping service option is required if an item is being shipped from one country (origin) to another (destination). */
	internationalService?: boolean | null;
	/** This value indicates the maximum number of business days that it takes the <b>shippingCarrier</b> to ship an item using the corresponding <b>shippingService</b>. */
	maxShippingTime?: number | null;
	/** This value indicates the minimum number of business days that it takes the <b>shippingCarrier</b> to ship an item using the corresponding <b>shippingService</b>. */
	minShippingTime?: number | null;
	/** This container provides name-value pairs that specify physical constraints and measurement units of packages for the <b>shippingCarrier</b> and the corresponding <b>shippingService</b>. An empty container is returned if the shipping service does not have any package limits defined. */
	packageLimits?: EbayMetadataPackageLimits | null;
	/** The code for the shipping carrier returned, for example, <code>UPS</code>, <code>FedEx</code>, and <code>USPS</code>. */
	shippingCarrier?: string | null;
	/** The shipping category of the shipping service including: <code>ECONOMY</code>, <code>STANDARD</code>, <code>EXPEDITED</code>, <code>ONE_DAY</code>, <code>PICKUP</code>, and other similar categories. */
	shippingCategory?: string | null;
	/** A list of shipping cost types that this shipping service option supports. For example, <code>FLAT_RATE</code>, <code>CALCULATED</code>, and <code>FREIGHT</code>. */
	shippingCostTypes?: Array<string> | null;
	/** The name of the shipping service. The shipping service named here can only be used in listings or in business policies if <b>validForSellingFlow</b> is <code>true</code>. The value returned in this field is used in listing APIs and business policies to set the shipping service. */
	shippingService?: string | null;
	/** A value of <code>true</code> indicates that the <b>shippingService</b> can be set as an available shipping service in the listing or through the fulfillment business policy. */
	validForSellingFlow?: boolean | null;
};

/** This type provides applicable shipping service metadata returned. */
export type EbayMetadataShippingServiceResponse = {
	/** A complete list of shipping service options that can be used on the marketplace for shipping items. */
	shippingServices?: Array<EbayMetadataShippingService> | null;
};

/** A type that describes signal words for hazardous materials labels. */
export type EbayMetadataSignalWord = {
	/** The identifier of the signal word. For more information, see <a href='/api-docs/sell/static/metadata/feature-regulatorhazmatcontainer.html#Signal'>Signal word information</a>. */
	signalWordId?: string | null;
	/** The description of the signal word localized to the default language of the marketplace. For more information, see <a href='/api-docs/sell/static/metadata/feature-regulatorhazmatcontainer.html#Signal'>Signal word information</a>. */
	signalWordDescription?: string | null;
};

/** A type that contains eBay international site visibility policy metadata fields. */
export type EbayMetadataSiteVisibilityPoliciesResponse = {
	/** This array contains applicable policy metadata for the leaf categories returned for the marketplace specified in the path parameter <b>marketplace_id</b> and optionally limited by only those leaf category IDs specified in the query parameter <b>filter</b>. */
	siteVisibilityPolicies?: Array<EbayMetadataSiteVisibilityPolicy> | null;
	/** An array of the warnings that were generated as a result of the request. This field is not returned if no warnings were generated by the request. */
	warnings?: Array<EbayMetadataError> | null;
};

/** A type that contains eBay international cross border trade policy metadata fields. */
export type EbayMetadataSiteVisibilityPolicy = {
	/** The unique identifier of the eBay leaf category for which metadata is being returned. */
	categoryId?: string | null;
	/** The unique identifier of the category tree. */
	categoryTreeId?: string | null;
	/** If <code>true</code>, the category supports specifying that listings of a seller on the UK marketplace can pass in Australia as a value in a <CrossBorderTrade> field to expose that item on the eBay Australia site (ebay.com.au). For more information, see <a… */
	crossBorderTradeAustraliaEnabled?: boolean | null;
	/** If <code>true</code>, the category supports specifying that listings of a seller on the US or Canada merketplaces can pass in UK as a value in a <CrossBorderTrade> field to expose that item on the eBay UK (ebay.co.uk) and eBay IE (ebay.ie) sites. For more information, see <a… */
	crossBorderTradeGBEnabled?: boolean | null;
	/** If <code>true</code>, the category supports specifying that listings of a seller on the US or Canada merketplaces can pass in North America as a value in a <CrossBorderTrade> field to expose that item on the eBay US (ebay.com) and eBay Canada (ebay.ca) sites (English). For more information, see… */
	crossBorderTradeNorthAmericaEnabled?: boolean | null;
};

/** This type defines the fields used in the <b>getCompatibilitiesBySpecification</b> response. */
export type EbayMetadataSpecificationResponse = {
	/** This container returns the list of all compatible application name-value pairs for the given filter criteria. */
	compatibilityDetails?: Array<EbayMetadataCompatibility> | null;
	/** <div class="msgbox_important"><p class="msgbox_importantInDiv" data-mc-autonum="&lt;b&gt;&lt;span style=&quot;color: #dd1e31;&quot; class=&quot;mcFormatColor&quot;&gt;Important! &lt;/span&gt;&lt;/b&gt;"><span class="autonumber"><span><b><span style="color: #dd1e31;"… */
	pagination?: EbayMetadataPagination | null;
};

/** A complex type that specifies a period of time using a specified time-measurement unit. */
export type EbayMetadataTimeDuration = {
	/** A time-measurement unit that specifies a singular period of time. <br><br>A span of time is defined when you apply the value specified in the <b>value</b> field to the value specified for <b>unit</b>. <br><br>Time-measurement units can be YEAR, MONTH, DAY, and so on. See… */
	unit?: string | null;
	/** An integer that represents an amount of time, as measured by the time-measurement unit specified in the <b>unit</b> field. */
	value?: number | null;
};

/** The type that defines the fields for the <b>alertEmail</b> field. */
export type EbayNotificationConfig = {
	/** This field is used to add or modify an email address that will be used for Notification API alerts associated with the application. <b>getConfig</b> can be used to get the email address currently being used for alerts. */
	alertEmail?: string | null;
};

/** A type that contains information about the delivery configuration. */
export type EbayNotificationDeliveryConfig = {
	/** The endpoint for this destination.<br><br><span class="tablenote"><b>Note:</b> The provided endpoint URL should use the HTTPS protocol, and it should not contain an internal IP address or <code>localhost</code> in its path.</span> */
	endpoint?: string | null;
	/** The verification token associated with this endpoint.<br><br><span class="tablenote"><b>Note:</b> The provided verification token must be between 32 and 80 characters. Allowed characters include alphanumeric characters, underscores (<code>_</code>), and hyphens (<code>-</code>); no other… */
	verificationToken?: string | null;
};

/** A type that contains information about the destination. */
export type EbayNotificationDestination = {
	/** The configuration associated with this destination. */
	deliveryConfig?: EbayNotificationDeliveryConfig | null;
	/** The unique identifier for the destination. */
	destinationId?: string | null;
	/** The name associated with this destination. */
	name?: string | null;
	/** The status for this destination.<br><br><span class="tablenote"><b>Note:</b> The <b>MARKED_DOWN</b> value is set by eBay systems and cannot be used in a create or update call by applications.</span><br><br><b>Valid… */
	status?: string | null;
};

/** A type that contains information about the destination search response. */
export type EbayNotificationDestinationSearchResponse = {
	/** An array that contains the destination details. */
	destinations?: Array<EbayNotificationDestination> | null;
	/** The path to the call URI that produced the current page of results. */
	href?: string | null;
	/** The number of records to show in the current response.<br><br><b>Default:</b> 20 */
	limit?: number | null;
	/** The URL to access the next set of results. This field includes a <strong>continuation_token</strong>. No <b>prev</b> field is returned, but this value is persistent during the session so that you can use it to return to the next page.<br><br>This field is not returned if fewer records than… */
	next?: string | null;
	/** The total number of matches for the search criteria. */
	total?: number | null;
};

/** A type that describes the subscription. */
export type EbayNotificationSubscription = {
	/** The creation date for this subscription. */
	creationDate?: string | null;
	/** The unique identifier for the destination associated with this subscription. */
	destinationId?: string | null;
	/** The unique identifier for the filter associated with this subscription. */
	filterId?: string | null;
	/** The payload associated with this subscription. */
	payload?: EbayNotificationSubscriptionPayloadDetail | null;
	/** The status of this subscription. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/commerce/notification/types/api:SubscriptionStatusEnum'>eBay API documentation</a> */
	status?: string | null;
	/** The unique identifier for the subscription. */
	subscriptionId?: string | null;
	/** The unique identifier for the topic associated with this subscription. */
	topicId?: string | null;
};

export type EbayNotificationSubscriptionFilter = {
	/** The creation date for this subscription filter. */
	creationDate?: string | null;
	/** The unique identifier for this subscription filter. */
	filterId?: string | null;
	/** The content of this subscription filter as a valid <a href="https://json-schema.org " target="_blank">JSON Schema Core document</a> (version 2020-12 or later). The <strong>filterSchema</strong> provided must describe the subscription's notification payload such that it supplies valid criteria to… */
	filterSchema?: { [key: string]: Record<string, EbayJsonValue> } | null;
	/** The status of this subscription filter. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/commerce/notification/types/api:SubscriptionFilterStatus'>eBay API documentation</a> */
	filterStatus?: string | null;
	/** The unique identifier for the subscription. */
	subscriptionId?: string | null;
};

/** A type that describes the details of the subscription payload. */
export type EbayNotificationSubscriptionPayloadDetail = {
	/** The supported delivery protocol of the notification topic.<br><br><span class="tablenote"><b>Note:</b> <code>HTTPS</code> is currently the only supported delivery protocol of all notification topics. </span> For implementation help, refer to <a… */
	deliveryProtocol?: string | null;
	/** The supported data format of the payload.<br><br><span class="tablenote"><b>Note:</b> JSON is currently the only supported format for all notification topics.</span> For implementation help, refer to <a… */
	format?: string | null;
	/** The supported schema version for the notification topic. See the <b>supportedPayloads.schemaVersion</b> field for the topic in <b>getTopics</b> or <b>getTopic</b> response. */
	schemaVersion?: string | null;
};

/** A type that describes the details of the subscription search response. */
export type EbayNotificationSubscriptionSearchResponse = {
	/** The path to the call URI that produced the current page of results. */
	href?: string | null;
	/** The value of the limit parameter submitted in the request, which is the maximum number of items to return per page, from the result set. A result set is the complete set of results returned by the method.<br><br><span class="tablenote"><b>Note:</b> Though this parameter is not required to be… */
	limit?: number | null;
	/** The URL to access the next set of results. This field includes a <strong>continuation_token</strong>. No <b>prev</b> field is returned, but this value is persistent during the session so that you can use it to return to the next page.<br><br>This field is not returned if fewer records than… */
	next?: string | null;
	/** The subscriptions that match the search criteria. */
	subscriptions?: Array<EbayNotificationSubscription> | null;
	/** The total number of matches for the search criteria. */
	total?: number | null;
};

export type EbayOperationInputs = {
	'adCampaign.bulkCreateAdsByInventoryReference': {
		/** This path parameter specifies the unique eBay-assigned identifier of the ad campaign for which to associated the ads being created.<br><br> Use the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns" target="_blank">getCampaigns</a> method to retrieve campaign IDs. */
		campaign_id: string;
		/** A list of inventory reference ID and inventory reference type pairs, and the bid percentage, which the call uses to create ads in bulk. */
		requests?: Array<EbayMarketingCreateAdsByInventoryReferenceRequestInput>;
	};
	'adCampaign.bulkCreateAdsByListingId': {
		/** This path parameter specifies the unique eBay-assigned identifier of the ad campaign for which to associated the ads being created.<br><br> Use the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns" target="_blank">getCampaigns</a> method to retrieve campaign IDs. */
		campaign_id: string;
		/** An array of listing IDs and their associated bid percentages, which the request uses to create ads in bulk. This request accepts both listing IDs, as generated by the Inventory API, and an item IDs, as used in the eBay Traditional API set (e.g., the Trading and Finding APIs). <br><br><b>Maximum:… */
		requests?: Array<EbayMarketingCreateAdRequestInput>;
	};
	'adCampaign.bulkCreateKeyword': {
		/** This path parameter specifies the unique eBay-assigned identifier of the ad campaign for which a set of keywords is being created.<br><br> Use the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns" target="_blank">getCampaigns</a> method to retrieve campaign IDs. */
		campaign_id: string;
		/** This array is used to pass in multiple keywords for one or more ad groups that belong to a campaign that uses the Cost Per Click (CPC) funding model. Up to {max value} keywords can be created with one call. */
		requests?: Array<EbayMarketingCreateKeywordRequestInput>;
	};
	'adCampaign.bulkDeleteAdsByInventoryReference': {
		/** This path parameter specifies the unique eBay-assigned identifier of the ad campaign for which to delete a set of ads.<br><br> Use the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns" target="_blank">getCampaigns</a> method to retrieve campaign IDs. */
		campaign_id: string;
		/** A list of inventory referenceID and inventory reference type pairs that specify the set of ads to remove in bulk. */
		requests?: Array<EbayMarketingDeleteAdsByInventoryReferenceRequestInput>;
	};
	'adCampaign.bulkDeleteAdsByListingId': {
		/** This path parameter specifies the eBay-assigned identifier of the ad campaign for which to delete a set of ads.<br><br> Use the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns" target="_blank">getCampaigns</a> method to retrieve campaign IDs. */
		campaign_id: string;
		/** An array of the listing IDs that identify the ads to remove. */
		requests?: Array<EbayMarketingDeleteAdRequestInput>;
	};
	'adCampaign.bulkUpdateAdsBidByInventoryReference': {
		/** This path parameter specifies the unique eBay-assigned identifier of the ad campaign for which to update the bid percentage for a set of ads.<br><br> Use the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns" target="_blank">getCampaigns</a> method to retrieve campaign IDs. */
		campaign_id: string;
		/** A list of inventory reference ID and inventory reference type pairs, and the bid percentage, which the call uses to create ads in bulk. */
		requests?: Array<EbayMarketingCreateAdsByInventoryReferenceRequestInput>;
	};
	'adCampaign.bulkUpdateAdsBidByListingId': {
		/** This path parameter specifies the unique eBay-assigned identifier of the ad campaign for which to update the bid percentage for a set of ads.<br><br> Use the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns" target="_blank">getCampaigns</a> method to retrieve campaign IDs. */
		campaign_id: string;
		/** An array of listing IDs and their associated bid percentages, which the request uses to create ads in bulk. This request accepts both listing IDs, as generated by the Inventory API, and an item IDs, as used in the eBay Traditional API set (e.g., the Trading and Finding APIs). <br><br><b>Maximum:… */
		requests?: Array<EbayMarketingCreateAdRequestInput>;
	};
	'adCampaign.bulkUpdateAdsStatus': {
		/** This path parameter specifies the unique eBay-assigned identifier of the ad campaign associated with the ad statuses being updated.<br><br> Use the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns" target="_blank">getCampaigns</a> method to retrieve campaign IDs. */
		campaign_id: string;
		/** An array of listing IDs and bid percentages. */
		requests?: Array<EbayMarketingUpdateAdStatusRequestInput>;
	};
	'adCampaign.bulkUpdateAdsStatusByListingId': {
		/** This path parameter specifies the unique eBay-assigned identifier of the ad campaign associated with the ads being updated.<br><br> Use the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns" target="_blank">getCampaigns</a> method to retrieve campaign IDs. */
		campaign_id: string;
		/** An array of listing IDs and bid percentages. */
		requests?: Array<EbayMarketingUpdateAdStatusByListingIdRequestInput>;
	};
	'adCampaign.bulkUpdateKeyword': {
		/** This path parameter specifies the unique eBay-assigned identifier of the ad campaign for which a set of keywords is being updated. <br><br> Use the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns" target="_blank">getCampaigns</a> method to retrieve campaign IDs. */
		campaign_id: string;
		/** Use this array to update the bid values and/or statuses of one or more existing keywords. */
		requests?: Array<EbayMarketingUpdateKeywordByKeywordIdRequestInput>;
	};
	'adCampaign.cloneCampaign': {
		/** This path parameter specifies the unique eBay-assigned identifier of the ad campaign being cloned.<br><br> Use the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns" target="_blank">getCampaigns</a> method to retrieve campaign IDs. */
		campaign_id: string;
		/** A seller-defined name for the newly-cloned campaign. This value must be unique for the seller.<br><br>You can use any alphanumeric characters in the name, except the less than (&lt;) or greater than (&gt;) characters.<br><br><b>Max length: </b>80 characters */
		campaignName?: string;
		/** The date and time the campaign ends, in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). If this field is omitted, the campaign will have no defined end date, and will not end until the seller makes a decision to end the campaign with an <a… */
		endDate?: string;
		/** This container includes parameters that define an ad campaign funding strategy. The set of seller-configurable parameters depends on the selected <b>fundingModel</b> value. */
		fundingStrategy?: EbayMarketingFundingStrategyInput;
		/** The date and time the cloned campaign starts, in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). For display purposes, convert this time into the local time of the seller. <p>On the date specified, the service derives the keywords for each listing in the campaign, creates an ad for each listing,… */
		startDate?: string;
	};
	'adCampaign.create': {
		/** The allocated daily budget for the Cost Per Click (CPC) Promoted Listings campaign.<br><br><i>Required if</i> the campaign funding model is CPC. */
		budget?: EbayMarketingCampaignBudgetRequestInput;
		/** This container is used if the seller wishes to create one or more rules for a rules-based campaign. If you populate the <b>campaignCriterion</b> object in your <b>createCampaign</b> request, ads for the campaign are created by rule for the listings that meet the criteria you specify, and these… */
		campaignCriterion?: EbayMarketingCampaignCriterionInput;
		/** A seller-defined name for the campaign. This value must be unique for the seller. <p>You can use any alphanumeric characters in the name, except the less than (&lt;) or greater than (&gt;) characters.</p><b>Max length:</b> 80 characters */
		campaignName?: string;
		/** The targeting type of the campaign. This value indicates whether the campaign is a manual targeting or smart targeting campaign.<br><br>If not value is specified, this field will default to <code>MANUAL</code>.<br><br><span class="tablenote"><b>Note:</b> This feature is only supported for… */
		campaignTargetingType?: string;
		/** The channel for the campaign. This value indicates whether the advertising campaign is an Onsite or Offsite.<br><br>If no value is entered, this field will default to <code>ON_SITE</code>. Multiple channels are not supported. <br><br><span class="tablenote"><b>Note:</b> <b>Channels</b> is only… */
		channels?: Array<string>;
		/** The date and time the campaign ends, in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). If this field is omitted, the campaign will have no defined end date, and will not end until the seller makes a decision to end the campaign with an <a… */
		endDate?: string;
		/** This container includes parameters that define an ad campaign funding strategy. The set of seller-configurable parameters depends on the selected <b>fundingModel</b> value. */
		fundingStrategy?: EbayMarketingFundingStrategyInput;
		/** The ID of the eBay marketplace where the campaign is hosted. See the <b>MarketplaceIdEnum</b> type to get the appropriate enumeration value for the listing marketplace. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/ba:MarketplaceIdEnum'>eBay… */
		marketplaceId?: string;
		/** The date and time the campaign starts, in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). For display purposes, convert this time into the local time of the seller. <p>On the date specified, the service derives the keywords for each listing in the campaign, creates an ad for each listing, and… */
		startDate?: string;
	};
	'adCampaign.createAdByListingId': {
		/** This path parameter specifies the unique eBay-assigned identifier of the ad campaign for which to associate the newly created ad.<br><br> Use the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns" target="_blank">getCampaigns</a> method to retrieve campaign IDs. */
		campaign_id: string;
		/** A unique eBay-assigned identifier for an ad group in a campaign that uses the Cost Per Click (CPC) funding model.<br><br>Use the <a href="/api-docs/sell/marketing/resources/adgroup/methods/getAdGroups">getAdGroups</a> method to retrieve the ad group IDs for a seller.<br><br><span… */
		adGroupId?: string;
		/** The user-defined <b>bid percentage</b> (also known as the <i>ad rate</i>) sets the level that eBay increases the visibility in search results for the associated listing. The higher the <b>bidPercentage</b> value, the more eBay promotes the listing.<br><br><i>Required if</i> the campaign's… */
		bidPercentage?: string;
		/** A unique identifier of an eBay listing. */
		listingId?: string;
	};
	'adCampaign.createAdGroup': {
		/** This path parameter specifies the unique eBay-assigned identifier of the ad campaign to associate with the ad group being created.<br><br> Use the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns" target="_blank">getCampaigns</a> method to retrieve campaign IDs. */
		campaign_id: string;
		/** A bid amount that applies to all of the keywords in an ad group that do not have individual bids. */
		defaultBid?: EbayMarketingAmountInput;
		/** The seller-defined name of the ad group. */
		name?: string;
	};
	'adCampaign.createAdsByInventoryReference': {
		/** This path parameter specifies the unique eBay-assigned identifier of the ad campaign for which to associate the newly created ads.<br><br> Use the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns" target="_blank">getCampaigns</a> method to retrieve campaign IDs */
		campaign_id: string;
		/** <span class="tablenote"><b>Note:</b> This field is not currently in use. Ad groups are only applicable to priority strategy ad campaigns that use the Cost Per Click (CPC) funding model. See <a href="/api-docs/sell/static/marketing/pl-overview.html#funding-model">Funding Models</a> in the… */
		adGroupId?: string;
		/** The user-defined <b>bid percentage</b> (also known as the <i>ad rate</i>) sets the level that eBay increases the visibility in search results for the associated listing. The higher the <b>bidPercentage</b> value, the more eBay promotes the listing.<br /><br /><i>Required if</i> the campaign's… */
		bidPercentage?: string;
		/** The unique identifier of a single-item listing or a multi-variation listing.<br><br>To create an ad for a single-item listing, set the <b>inventoryReferenceType</b> value to <code>INVENTORY_ITEM</code> and specify an item ID or a SKU (if the SKU is defined in the listing).<br><br>To create an ad… */
		inventoryReferenceId?: string;
		/** This enumerated value indicates the type of item the <b>inventoryReferenceId</b> references.<br><br>The item can be either an <code>INVENTORY_ITEM</code> or an <code>INVENTORY_ITEM_GROUP</code>. For implementation help, refer to <a… */
		inventoryReferenceType?: string;
	};
	'adCampaign.createKeyword': {
		/** This path parameter specifies the unique eBay-assigned identifier of the ad campaign for which a keyword is being created. <br><br> Use the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns" target="_blank">getCampaigns</a> method to retrieve campaign IDs. */
		campaign_id: string;
		/** This <b>adGroupId</b> is created when an ad group is first created and associated with a campaign. This is the ad group that the corresponding keyword will be added to. This ad group must be a part of the campaign that is specified in the call URI. Use the <a… */
		adGroupId?: string;
		/** This container is used to set the maximum bid for the keyword. Each time a listing is retrieved in search results using this keyword and clicked on, the seller will be charged, at most, this amount. Each click goes toward the daily budget set up for the CPC campaign. If the bid is not provided,… */
		bid?: EbayMarketingAmountInput;
		/** The text of the keyword. Keywords are not case sensitive and compound words can be used without additional encoding (for example, tennis ball).<br><br><b>Maximum number of characters:</b> 100<br><br><b>Maximum number of words:</b> 10 */
		keywordText?: string;
		/** A field that defines the match type for the keyword.<br /><br /><b>Valid Values:</b><ul><li><code>BROAD</code></li><li><code>EXACT</code></li><li><code>PHRASE</code></li></ul> For implementation help, refer to <a… */
		matchType?: string;
	};
	'adCampaign.delete': {
		/** This path parameter specifies the unique eBay-assigned identifier of the ad campaign being deleted.<br><br> Use the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns" target="_blank">getCampaigns</a> method to retrieve campaign IDs. */
		campaign_id: string;
	};
	'adCampaign.deleteAd': {
		/** This path parameter specifies the unique identifier of the ad being deleted.<br><br> Use the <a href="/api-docs/sell/marketing/resources/ad/methods/getAds" target="_blank">getAds</a> method to retrieve ad IDs. */
		ad_id: string;
		/** This path parameter specifies the unique eBay-assigned identifier of the ad campaign associated with the ad being deleted.<br><br> Use the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns" target="_blank">getCampaigns</a> method to retrieve campaign IDs. */
		campaign_id: string;
	};
	'adCampaign.deleteAdsByInventoryReference': {
		/** This path parameter specifies the unique eBay-assigned identifier of the ad campaign associated with the ads being deleted.<br><br> Use the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns" target="_blank">getCampaigns</a> method to retrieve campaign IDs. */
		campaign_id: string;
		/** The unique identifier of a single-item listing or a multi-variation listing.<br><br>To create an ad for a single-item listing, set the <b>inventoryReferenceType</b> value to <code>INVENTORY_ITEM</code> and specify an item ID or a SKU (if the SKU is defined in the listing).<br><br>To create an ad… */
		inventoryReferenceId?: string;
		/** This enumerated value indicates the type of item the <b>inventoryReferenceId</b> references.<br><br>The item can be either an <code>INVENTORY_ITEM</code> or an <code>INVENTORY_ITEM_GROUP</code>. For implementation help, refer to <a… */
		inventoryReferenceType?: string;
	};
	'adCampaign.endCampaign': {
		/** This path parameter specifies the unique eBay-assigned identifier of the <code>RUNNING</code> or <code>PAUSED</code> ad campaign that is being ended.<br><br> Use the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns" target="_blank">getCampaigns</a> method to retrieve… */
		campaign_id: string;
	};
	'adCampaign.findCampaignByAdReference': {
		/** This query parameter specifies the unique identifier of a single-item listing or a multi-variation listing associated with the campaign being retrieved.<br><br>To retrieve an campaign for a single-item listing, set the <b>inventoryReferenceType</b> value to <code>INVENTORY_ITEM</code> and… */
		inventory_reference_id?: string;
		/** This query parameter specifies the type of the seller's inventory reference ID, which is a listing or group of items.<br><br>See <a href="/api-docs/sell/marketing/types/pls:InventoryReferenceTypeEnum" target="_blank">InventoryReferenceTypeEnum</a> for supported values.<br><br><span… */
		inventory_reference_type?: string;
		/** This query parameter specifies the unique identifier of the eBay listing associated with the ad being used to retrieve the campaign.<br /><br />eBay <i>listing IDs</i> are generated by either the <a href="/Devzone/XML/docs/Reference/eBay/index.html" title="Trading API Reference">Trading API</a>… */
		listing_id?: string;
	};
	'adCampaign.get': {
		/** This path parameter specifies the unique eBay-assigned identifier of the ad campaign being retrieved.<br><br> Use the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns" target="_blank">getCampaigns</a> method to retrieve campaign IDs. */
		campaign_id: string;
	};
	'adCampaign.getAd': {
		/** This path parameter specifies the unique identifier of the ad being retrieved.<br><br> Use the <a href="/api-docs/sell/marketing/resources/ad/methods/getAds" target="_blank">getAds</a> method to retrieve ad IDs. */
		ad_id: string;
		/** This path parameter specifies the unique eBay-assigned identifier of the ad campaign associated with the ad being retrieved.<br><br> Use the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns" target="_blank">getCampaigns</a> method to retrieve campaign IDs. */
		campaign_id: string;
	};
	'adCampaign.getAdGroup': {
		/** This path parameter specifies the unique identifier of the ad group being retrieved.<br><br> Use the <a href="/api-docs/sell/marketing/resources/ad_group/methods/getAdGroups" target="_blank">getAdGroups</a> method to retrieve ad group IDs. */
		ad_group_id: string;
		/** This path parameter specifies the unique eBay-assigned identifier of the ad campaign associated with the ad group being retrieved.<br><br> Use the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns" target="_blank">getCampaigns</a> method to retrieve campaign IDs. */
		campaign_id: string;
	};
	'adCampaign.getAdGroups': {
		/** A comma-separated list of ad group statuses. The results will be filtered to only include the given statuses of the ad group.<br><br> See <a href="/api-docs/sell/marketing/types/pls:AdGroupStatusEnum" target="_blank">AdGroupStatusEnum</a> for supported values. */
		ad_group_status?: string;
		/** This path parameter specifies the unique eBay-assigned identifier of the ad campaign associated with the ad groups being retrieved.<br><br> Use the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns" target="_blank">getCampaigns</a> method to retrieve campaign IDs. */
		campaign_id: string;
		/** The number of results, from the current result set, to be returned in a single page. */
		limit?: string;
		/** The number of results that will be skipped in the result set. This is used with the <b>limit</b> field to control the pagination of the output.<br /><br />For example, if the <b>offset</b> is set to <code>0</code> and the <b>limit</b> is set to <code>10</code>, the method will retrieve items 1… */
		offset?: string;
	};
	'adCampaign.getAds': {
		/** A comma-separated list of ad group IDs. The results will be filtered to only include active ads for these ad groups.<br><br>Use the <a href="/api-docs/sell/marketing/resources/adgroup/methods/getAdGroups" target="_blank">getAdGroups</a> method to retrieve the ad group ID for the ad group.<br… */
		ad_group_ids?: string;
		/** A comma-separated list of ad statuses. The results will be filtered to only include the given statuses of the ad. If none are provided, all ads are returned.<br><br>See <a href="/api-docs/sell/marketing/types/pls:AdStatusEnum" target="_blank">AdStatusEnum</a> for supported values. */
		ad_status?: string;
		/** This path parameter specifies the unique eBay-assigned identifier of the ad campaign associated with the ads being retrieved.<br><br> Use the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns" target="_blank">getCampaigns</a> method to retrieve campaign IDs. */
		campaign_id: string;
		/** Specifies the maximum number of ads to return on a page in the paginated response.<br><br><b>Default: </b>10 <br><br><b>Maximum:</b> 500 */
		limit?: string;
		/** A comma-separated list of listing IDs. <br><br><span class="tablenote"><b>Note:</b> The response includes only active ads. The results do not include listing IDs that are excluded by other conditions.</span> */
		listing_ids?: string;
		/** Specifies the number of ads to skip in the result set before returning the first ad in the paginated response. <p>Combine <b>offset</b> with the <b>limit</b> query parameter to control the items returned in the response. For example, if you supply an <b>offset</b> of <code>0</code> and a… */
		offset?: string;
	};
	'adCampaign.getAdsByInventoryReference': {
		/** This path parameter specifies the unique eBay-assigned identifier of the ad campaign associated with the ads being retrieved.<br><br> Use the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns" target="_blank">getCampaigns</a> method to retrieve campaign IDs. */
		campaign_id: string;
		/** This query parameter specifies the unique identifier of a single-item listing or a multi-variation listing.<br><br>To retrieve an ad for a single-item listing, set the <b>inventoryReferenceType</b> value to <code>INVENTORY_ITEM</code> and specify an item ID or a SKU (if the SKU is defined in the… */
		inventory_reference_id: string;
		/** This query parameter specifies the type of the item the <b>inventory_reference_id</b> references.<br><br>See <a href="/api-docs/sell/marketing/types/pls:InventoryReferenceTypeEnum" target="_blank">InventoryReferenceType</a> for supported values. */
		inventory_reference_type: string;
	};
	'adCampaign.getCampaignByName': {
		/** This query parameter specifies name of the campaign being retrieved.<br><br> Use the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns" target="_blank">getCampaigns</a> method to retrieve a list of a seller's campaign names. */
		campaign_name: string;
	};
	'adCampaign.getKeyword': {
		/** This path parameter specifies the unique eBay-assigned identifier of the ad campaign associated with the keyword being retrieved. <br><br> Use the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns" target="_blank">getCampaigns</a> method to retrieve campaign IDs. */
		campaign_id: string;
		/** This path parameter specifies the unique identifier of the keyword being retrieved.<br><br> Use the <a href="/api-docs/sell/marketing/resources/keyword/methods/getKeywords" target="_blank">getKeywords</a> method to retrieve keyword IDs. */
		keyword_id: string;
	};
	'adCampaign.getKeywords': {
		/** A comma-separated list of ad group IDs. This query parameter is used if the seller wants to retrieve keywords from one or more specific ad groups. If this query parameter is not used, all keywords that are part of the CPC campaign are returned.<br><br>Use the <a… */
		ad_group_ids?: string;
		/** This path parameter specifies the unique eBay-assigned identifier of the ad campaign associated with the keyword(s) being retrieved. <br><br> Use the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns" target="_blank">getCampaigns</a> method to retrieve campaign IDs. */
		campaign_id: string;
		/** A comma-separated list of keyword statuses. The results will be filtered to only include the given statuses of the keyword. If none are provided, all keywords are returned.<br><br>See <a href="/api-docs/sell/marketing/types/pls:KeywordStatusEnum" target="_blank">KeywordStatusEnum</a> for… */
		keyword_status?: string;
		/** <p>Specifies the maximum number of results to return on a page in the paginated response.</p> <b>Default: </b>10 <br><b>Maximum: </b> 500 */
		limit?: string;
		/** Specifies the number of results to skip in the result set before returning the first report in the paginated response. <p>Combine <b>offset</b> with the <b>limit</b> query parameter to control the items returned in the response. For example, if you supply an <b>offset</b> of <code>0</code> and a… */
		offset?: string;
	};
	'adCampaign.list': {
		/** This query parameter specifies the name of the campaign being retrieved. The results are filtered to include only the campaign by the specified name.<br><br> Use the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns" target="_blank">getCampaigns</a> method to retrieve a… */
		campaign_name?: string;
		/** This query parameter specifies the status of the campaign(s) being retrieved.<br><br><span class="tablenote"><b>Note:</b> The results might not include all the campaigns with this status if other filters exclude them.</span><br><b>Valid values:</b> See <a… */
		campaign_status?: string;
		/** This query parameter specifies the targeting type of the campaign(s) to be retrieved.<br><br>The results will be filtered to only include campaigns with the specified targeting type. If not specified, all campaigns matching other filter parameters will be returned. The results might not include… */
		campaign_targeting_types?: string;
		/** This query parameter specifies the channel for the campaign(s) being retrieved.<br><br>The results will be filtered to only include campaigns with the specified channel. If not specified, all campaigns matching other filter parameters will be returned. The results might not include these… */
		channels?: string;
		/** This query parameter specifies the range of a campaign's end date. The results are filtered to include only campaigns with an end date that is within specified range. <br><br><b>Valid format (UTC)</b>: <ul><li><code> yyyy-MM-ddThh:mm:ssZ..yyyy-MM-ddThh:mm:ssZ </code> (campaign ends within this… */
		end_date_range?: string;
		/** This query parameter specifies the funding strategy for the campaign(s) being retrieved.<br /><br />The results will be filtered to only include campaigns with the specified funding model. If not specified, all campaigns matching the other filter parameters will be returned. The results might… */
		funding_strategy?: string;
		/** <p>This query parameter specifies the maximum number of campaigns to return on a page in the paginated response.</p> <b>Default: </b>10<br><br><b>Maximum: </b> 500 */
		limit?: string;
		/** This query parameter specifies the number of campaigns to skip in the result set before returning the first report in the paginated response.<br><br>Combine <b>offset</b> with the <b>limit</b> query parameter to control the items returned in the response. For example, if you supply an… */
		offset?: string;
		/** This query parameter specifies the range of a campaign's start date in which to filter the results. The results are filtered to include only campaigns with a start date that is equal to this date or is within specified range.<br><br><b>Valid format (UTC): </b>… */
		start_date_range?: string;
	};
	'adCampaign.pauseCampaign': {
		/** This path parameter specifies the unique eBay-assigned identifier of the <code>RUNNING</code> ad campaign being paused.<br><br> Use the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns" target="_blank">getCampaigns</a> method to retrieve campaign IDs. */
		campaign_id: string;
	};
	'adCampaign.resumeCampaign': {
		/** This path parameter specifies the unique eBay-assigned identifier of the paused ad campaign that is being resumed.<br><br> Use the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns" target="_blank">getCampaigns</a> method to retrieve campaign IDs. */
		campaign_id: string;
	};
	'adCampaign.suggestBids': {
		/** This path parameter specifies the unique identifier of the ad group containing the keywords for which the bid suggestions will be provided.<br><br> Use the <a href="/api-docs/sell/marketing/resources/ad_group/methods/getAdGroups" target="_blank">getAdGroups</a> method to retrieve ad group IDs. */
		ad_group_id: string;
		/** This path parameter specifies the unique eBay-assigned identifier of the ad campaign associated with the keywords for which bid suggestions will be provided.<br><br> Use the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns" target="_blank">getCampaigns</a> method to… */
		campaign_id: string;
		/** An array of keywords for which bids will be required. <br /><br /><b>Maximum number of keywords: </b>500 */
		keywords?: Array<EbayMarketingKeywordRequestInput>;
	};
	'adCampaign.suggestBudget': {
		/** This header identifies the seller's eBay marketplace.<br><br><span class="tablenote"><b>Note:</b> If a marketplace ID value is not provided, the default value of <code>EBAY_US</code> is used.</span><br>See <a href="/api-docs/sell/marketing/types/ba:MarketplaceIdEnum" target="_blank… */
		'x-ebay-c-marketplace-id'?: string;
	};
	'adCampaign.suggestItems': {
		/** This path parameter specifies the unique eBay-assigned identifier of the ad campaign for which suggestions are being provided.<br><br> Use the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns" target="_blank">getCampaigns</a> method to retrieve campaign IDs. */
		campaign_id: string;
		/** Specifies the category ID that is used to limit the results. This refers to an exact leaf category (the lowest level in that category and has no children). This field can have one category ID, or a comma-separated list of IDs. To return all category IDs, set to <code>null</code>.<br><br>Use the… */
		category_ids?: string;
		/** Specifies the maximum number of campaigns to return on a page in the paginated response. If no value is specified, the default value is used. <br /><br /><b>Default: </b>10 <br /><br /><b>Minimum: </b> 1<br /><br /><b>Maximum: </b> 1000 */
		limit?: string;
		/** Specifies the number of campaigns to skip in the result set before returning the first report in the paginated response.<br><br>Combine <b>offset</b> with the <b>limit</b> query parameter to control the items returned in the response. For example, if you supply an <b>offset</b> of <code>0</code>… */
		offset?: string;
	};
	'adCampaign.suggestKeywords': {
		/** This path parameter specifies the unique identifier of the ad group for which the keyword suggestions will be provided.<br><br> Use the <a href="/api-docs/sell/marketing/resources/ad_group/methods/getAdGroups" target="_blank">getAdGroups</a> method to retrieve ad group IDs. */
		ad_group_id: string;
		/** This path parameter specifies the unique eBay-assigned identifier of the ad campaign for which keyword suggestions will be provided.<br><br> Use the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns" target="_blank">getCampaigns</a> method to retrieve campaign IDs. */
		campaign_id: string;
		/** A field used to indicate whether additional information and insight data shall be provided for suggested keywords.<br><br>Use this array to retrieve keyword insights, including active seller count and search volume.<br /><br /><strong>Valid Value:</strong> <code>KEYWORD_INSIGHTS</code> */
		additionalInfo?: Array<string>;
		/** A field used to indicate that the keywords already selected by sellers for the specified listing IDs should be filtered out of the response, and only new and unique keyword recommendations shall be returned.<br /><br /><strong>Valid Value:</strong> <code>ADOPTED_KEYWORDS</code> */
		exclusions?: Array<string>;
		/** A set of comma-separated listing IDs for the specific listings you wish to retrieve suggested keywords. <br /><br /><b>Maximum number of listings requested: </b>300 */
		listingIds?: Array<string>;
		/** A field that defines the match type for the keyword.<br /><br /><b>Valid Values:</b><ul><li><code>BROAD</code></li><li><code>EXACT</code></li><li><code>PHRASE</code></li></ul> For implementation help, refer to <a… */
		matchType?: string;
	};
	'adCampaign.suggestMaxCpc': {
		/** A comma delimited array of listing Ids the seller plans to associate with the smart targeting campaign for which the <b>maxCpc</b> will be suggested. */
		listingIds?: Array<string>;
		/** The unique identifier of the marketplace where the listings are hosted. See <a href="/api-docs/sell/marketing/types/api:MarketplaceIdEnum" target="_blank ">MarketplaceIdEnum</a> for supported values. For implementation help, refer to <a… */
		marketplaceId?: string;
	};
	'adCampaign.updateAdGroup': {
		/** This path parameter specifies the unique identifier of the ad group that is being updated.<br><br> Use the <a href="/api-docs/sell/marketing/resources/ad_group/methods/getAdGroups" target="_blank">getAdGroups</a> method to retrieve ad group IDs. */
		ad_group_id: string;
		/** This path parameter specifies the unique eBay-assigned identifier of the ad campaign for which the ad group is being updated.<br><br> Use the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns" target="_blank">getCampaigns</a> method to retrieve campaign IDs. */
		campaign_id: string;
		/** An enumeration value representing the current status of the ad group.<p>If the status of the ad is currently <code>ACTIVE</code>, you can change status to <code>PAUSED</code> or <code>ARCHIVED</code>. If ad group is currently in <code>PAUSED</code> status, you can change the status back to… */
		adGroupStatus?: string;
		/** A bid amount that applies to all of the keywords in an ad group that do not have individual bids. */
		defaultBid?: EbayMarketingAmountInput;
		/** The updated name for the specified ad group. */
		name?: string;
	};
	'adCampaign.updateAdRateStrategy': {
		/** This path parameter specifies the unique eBay-assigned identifier of the ad campaign for which the ad rate strategy is being updated.<br><br> Use the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns" target="_blank">getCampaigns</a> method to retrieve campaign IDs. */
		campaign_id: string;
		/** This field is used to change the current ad rate strategy for a Cost Per Sale (CPS) campaign. It is not needed if the ad rate strategy is not being changed for the campaign.<br><br><span class="tablenote"><b>Note:</b> This field is not applicable for offsite campaigns.</span> For implementation… */
		adRateStrategy?: string;
		/** The user-defined <b>bid percentage</b> (also known as the <i>ad rate</i>) sets the level that eBay increases the visibility in search results for the associated listing. The higher the <b>bidPercentage</b> value, the more eBay promotes the listing. <br><br>The value specified here is also used… */
		bidPercentage?: string;
		/** A field that indicates whether a single, user-defined bid percentage (also known as the <i>ad rate</i>) should be used, or whether eBay should automatically adjust listings to maintain the daily suggested bid percentage.<br /><br /><span class="tablenote"><span… */
		dynamicAdRatePreferences?: Array<EbayMarketingDynamicAdRatePreferenceInput>;
	};
	'adCampaign.updateBid': {
		/** This path parameter specifies the unique identifier of the ad for which the bid percentage is being updated.<br><br> Use the <a href="/api-docs/sell/marketing/resources/ad/methods/getAds" target="_blank">getAds</a> method to retrieve ad IDs. */
		ad_id: string;
		/** This path parameter specifies the unique eBay-assigned identifier of the ad campaign associated with the ad being updated.<br><br> Use the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns" target="_blank">getCampaigns</a> method to retrieve campaign IDs. */
		campaign_id: string;
		/** The updated <b>bid percentage</b> value for the specified ad in the specified campaign. The bid percentage (also known as the <i>ad rate</i>) is a user-defined value which sets the level that eBay increases the visibility in search results for the associated listing. The higher the… */
		bidPercentage?: string;
	};
	'adCampaign.updateBiddingStrategy': {
		/** This path parameter specifies the unique eBay-assigned identifier of the ad campaign for which the keyword bidding strategy is being updated.<br><br> Use the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns" target="_blank">getCampaigns</a> method to retrieve campaign IDs. */
		campaign_id: string;
		/** The new bidding strategy for the specified Cost Per Click (CPC) campaign. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:BiddingStrategyEnum'>eBay API documentation</a> */
		biddingStrategy?: string;
		/** This container indicates the bidding preferences of the campaign, such as the maximum CPC amount.<br><br><span class="tablenote"><b>Note:</b> This container is only applicable for smart targeting campaigns.</span><br>This container is required if the user wants to create a Smart Targeting campaign. */
		bidPreferences?: Array<EbayMarketingBidPreferenceInput>;
	};
	'adCampaign.updateCampaignBudget': {
		/** This path parameter specifies the unique eBay-assigned identifier of the ad campaign for which the budget is being updated.<br><br> Use the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns" target="_blank">getCampaigns</a> method to retrieve campaign IDs. */
		campaign_id: string;
		/** The daily budget limit for the Cost Per Click (CPC) Promoted Listings campaign. This will be a dollar value. All clicks using the keywords defined for the campaign will go towards expending the daily budget. Once the daily budget is exceeded for the campaign, all Promoted Listings under the… */
		daily?: EbayMarketingBudgetRequestInput;
	};
	'adCampaign.updateCampaignIdentification': {
		/** This path parameter specifies the unique eBay-assigned identifier of the ad campaign being updated.<br><br> Use the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns" target="_blank">getCampaigns</a> method to retrieve campaign IDs. */
		campaign_id: string;
		/** The new seller-defined name for the campaign. This value must be unique for the seller. <p>If you don't want to change the name of the campaign, specify the current campaign name in this field.<p>You can use any alphanumeric characters in the name, except the less than (&lt;) or greater than… */
		campaignName?: string;
		/** The date and time the campaign ends, in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). If this field is omitted, the campaign will have no defined end date, and will not end until the seller makes a decision to end the campaign with an <a… */
		endDate?: string | null;
		/** The new start date for the campaign, in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>).<p>If the campaign status is <code>RUNNING</code> or <code>PAUSED</code>, the <b>startDate</b> must be specified and must be the actual start date of the campaign, even if you are only changing the… */
		startDate?: string;
	};
	'adCampaign.updateKeyword': {
		/** This path parameter specifies the unique eBay-assigned identifier of the ad campaign associated with the keyword being updated. <br><br> Use the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns" target="_blank">getCampaigns</a> method to retrieve campaign IDs. */
		campaign_id: string;
		/** This path parameter specifies the unique identifier of the keyword being updated.<br><br> Use the <a href="/api-docs/sell/marketing/resources/keyword/methods/getKeywords" target="_blank">getKeywords</a> method to retrieve keyword IDs. */
		keyword_id: string;
		/** This container is used to set or change the bid for the keyword. Each time a listing is retrieved in search results using this keyword and clicked on, the seller will be charged this amount. Each click goes toward the daily budget set up for the CPC campaign. If the bid is not provided, then the… */
		bid?: EbayMarketingAmountInput;
		/** Include this field if you wish to change the status of the keyword. The status value specified here must be different than the keyword's current status. To confirm the current status of a keyword, you can use the <a… */
		keywordStatus?: string;
	};
	'adReport.get': {
		/** This path parameter specifies the unique ID of the Promoted Listings report being retrieved.<br><br>Use the <a href="/api-docs/sell/marketing/resources/ad_report_task/methods/getReportTasks">getReportTasks</a> method to retrieve report IDs. */
		report_id: string;
	};
	'adReportMetadata.get': {
		/** This query parameter is used only if the user wants to see report metadata for a specific funding model. Refer to the <a href="/api-docs/sell/marketing/types/pls:FundingModelEnum">FundingModelEnum</a> type for supported values. */
		funding_model?: string;
		/** This query parameter is used only if the user wants to see COST_PER_CLICK report metadata for a specific channel. Refer to the <a href="/api-docs/sell/marketing/types/pls:ChannelEnum">ChannelEnum</a> type for supported values.<br><br><span class="tablenote"><b>Note:</b> The channel parameter is… */
		channel?: string;
	};
	'adReportTask.create': {
		/** A list of additional records that shall be included in the report, such as non-performing data.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> Additional records are only applicable to Promoted Listings priority strategy campaigns that use the Cost… */
		additionalRecords?: Array<string>;
		/** A list of campaign IDs to be included in the report task. Use the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns" target="_blank">getCampaigns</a> method to retrieve a list of the current campaign IDs for a seller.<br /><br />For general campaign strategy sellers, this… */
		campaignIds?: Array<string>;
		/** The channel for the advertising campaign that will be included in the report task. This value indicates whether the data included in the report task is for an Onsite or Offsite advertising campaign.<br><br>If no value is entered, this field will default to <code>ON_SITE</code>. Multiple channels… */
		channels?: Array<string>;
		/** The date defining the start of the timespan covered by the report.<br /><br />Format the timestamp as an <a href="https://www.iso.org/iso-8601-date-and-time-format.html" title="https://www.iso.org" target="_blank">ISO 8601</a> string, which is based on the 24-hour Coordinated Universal Time… */
		dateFrom?: string;
		/** The date defining the end of the timespan covered by the report.<br /><br />As with the <b>dateFrom</b> field, format the timestamp as an <a href="https://www.iso.org/iso-8601-date-and-time-format.html" title="https://www.iso.org" target="_blank">ISO 8601</a> string.<br /><br /><span… */
		dateTo?: string;
		/** The list of the dimensions applied to the report. <p>A dimension is an attribute to which the report data applies. For example, if you set <b>dimensionKey</b> to <code>campaign_id</code> in a Campaign Performance Report, the data will apply to the entire ad campaign. For information on the… */
		dimensions?: Array<EbayMarketingDimensionInput>;
		/** The funding model for the campaign that shall be included in the report.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> The default funding model for Promoted Listings reports is <code>COST_PER_SALE</code>.</span><br /><br /><span… */
		fundingModels?: Array<string>;
		/** You can use this field to supply an array of items to include in the report if you manage your inventory with the <a href="/api-docs/sell/inventory/resources/methods">Inventory API</a>. <br><br>This field is mutually exclusive with the <b>listingIds</b> field; if you populate this field, <i>do… */
		inventoryReferences?: Array<EbayMarketingInventoryReferenceInput>;
		/** Use this field to supply an array of eBay listing IDs you want to include in the report.<br><br><span class="tablenote"><span style="color:#FF0000"><strong>Important:</strong></span> This field is mutually exclusive with the <b>inventoryReferences</b> field; if you populate this field, <i>do… */
		listingIds?: Array<string>;
		/** The unique identifier for the eBay marketplace on which the report is based. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/ba:MarketplaceIdEnum'>eBay API documentation</a> */
		marketplaceId?: string;
		/** The list of metrics to be included in the report. <p>Metrics are the quantitative measurements compiled into the report and the data returned is based on the specified dimension of the report. For example, if the dimension is <code>campaign</code>, the metrics for <b>number of sales</b> would be… */
		metricKeys?: Array<string>;
		/** The file format of the report. Currently, the only supported format is <code>TSV_GZIP</code>, which is a gzip file with tab separated values. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/plr:ReportFormatEnum'>eBay API documentation</a> */
		reportFormat?: string;
		/** The type of report to be generated, such as <code>ACCOUNT_PERFORMANCE_REPORT</code> or <code>CAMPAIGN_PERFORMANCE_REPORT</code>.<br/><br/><span class="tablenote"><b>Note:</b> INVENTORY_PERFORMANCE_REPORT is not currently available; availability date is pending.</span><br /><br /><b>Maximum:</b>… */
		reportType?: string;
	};
	'adReportTask.delete': {
		/** This path parameter specifies the unique identifier of the report task being deleted.<br><br> Use the <a href="/api-docs/sell/marketing/resources/ad_report_task/methods/getReportTasks" target="_blank">getReportTasks</a> method to retrieve report task Ids. */
		report_task_id: string;
	};
	'adReportTask.get': {
		/** This path parameter specifies the unique identifier of the report task being retrieved.<br><br> Use the <a href="/api-docs/sell/marketing/resources/ad_report_task/methods/getReportTasks" target="_blank">getReportTasks</a> method to retrieve report task Ids. */
		report_task_id: string;
	};
	'adReportTask.list': {
		/** Specifies the maximum number of report tasks to return on a page in the paginated response.<br><br><b>Default:</b> 10<br><b>Maximum:</b> 500 */
		limit?: string;
		/** Specifies the number of report tasks to skip in the result set before returning the first report in the paginated response. <p>Combine <b>offset</b> with the <b>limit</b> query parameter to control the reports returned in the response. For example, if you supply an <b>offset</b> of… */
		offset?: string;
		/** This query parameter filters the returned report tasks by their status. Supply a comma-separated list of the report statuses you want returned. The results are filtered to include only the report statuses you specify.<br /><br /><span class="tablenote"><span… */
		report_task_statuses?: string;
	};
	'advertisingEligibility.get': {
		/** A comma-separated list of eBay advertising programs for which eligibility status will be returned.<br><br> See the <a href="/api-docs/sell/account/types/plser:AdvertisingProgramEnum" target="_blank"> AdvertisingProgramEnum</a> type for a list of supported values.<br><br>If no programs are… */
		program_types?: string;
		/** The unique identifier of the eBay marketplace for which the seller eligibility status shall be checked. This header is required or the call will fail.<br><br>See the <a href="/api-docs/sell/account/types/ba:MarketplaceIdEnum " target="_blank ">MarketplaceIdEnum</a> type for the supported… */
		'x-ebay-c-marketplace-id'?: string;
	};
	'bulkCreateNegativeKeyword.bulkCreateNegativeKeyword': {
		/** This array is used to pass in multiple negative keywords for one or more ad groups that belong to a campaign that uses the Cost Per Click (CPC) funding model. */
		requests?: Array<EbayMarketingCreateNegativeKeywordRequestInput>;
	};
	'bulkCreateOffer.bulkCreateOffer': {
		/** This header sets the natural language that will be used in the field values of the request payload. For example, the value passed in this header should be <code>en-US</code> for English or <code>de-DE</code> for German.<br><br>For more information on the Content-Language header, refer to <a… */
		'content-language'?: string;
		/** The details of each offer that is being created is passed in under this container. Up to 25 offers can be created with one <strong>bulkCreateOffer</strong> call. */
		requests?: Array<EbayInventoryEbayOfferDetailsWithKeysInput>;
	};
	'bulkCreateOrReplaceInventoryItem.bulkCreateOrReplaceInventoryItem': {
		/** This header sets the natural language that will be used in the field values of the request payload. For example, the value passed in this header should be <code>en-US</code> for English or <code>de-DE</code> for German.<br><br>For more information on the Content-Language header, refer to <a… */
		'content-language'?: string;
		/** The details of each inventory item that is being created or updated is passed in under this container. Up to 25 inventory item records can be created and/or updated with one <strong>bulkCreateOrReplaceInventoryItem</strong> call. */
		requests?: Array<EbayInventoryInventoryItemWithSkuLocaleInput>;
	};
	'bulkCreateOrReplaceSalesTax.bulkCreateOrReplaceSalesTax': {
		/** The array of sales-tax table entries to be created or updated. */
		salesTaxInputList?: Array<EbayAccountSalesTaxInputInput>;
	};
	'bulkGetInventoryItem.bulkGetInventoryItem': {
		/** The seller passes in multiple SKU values under this container to retrieve multiple inventory item records. Up to 25 inventory item records can be retrieved at one time. */
		requests?: Array<EbayInventoryGetInventoryItemInput>;
	};
	'bulkMigrateListing.bulkMigrateListing': {
		/** This is the base container of the <strong>bulkMigrateListings</strong> request payload. One to five eBay listings will be included under this container. */
		requests?: Array<EbayInventoryMigrateListingInput>;
	};
	'bulkPublishOffer.bulkPublishOffer': {
		/** This container is used to pass in an array of offers to publish. Up to 25 offers can be published with one <strong>bulkPublishOffer</strong> method. */
		requests?: Array<EbayInventoryOfferKeyWithIdInput>;
	};
	'bulkUpdateNegativeKeyword.bulkUpdateNegativeKeyword': {
		/** An array to update the statuses of one or more existing negative keywords. */
		requests?: Array<EbayMarketingUpdateNegativeKeywordIdRequestInput>;
	};
	'bulkUpdatePriceQuantity.bulkUpdatePriceQuantity': {
		/** This container is used by the seller to update the total 'ship-to-home' quantity of one or more inventory items (up to 25) and/or to update the price and/or quantity of one or more specific published offers. */
		requests?: Array<EbayInventoryPriceQuantityInput>;
	};
	'compatibilities.getCompatibilitiesBySpecification': {
		/** This header identifies the seller's eBay marketplace.<br><br>See <a href="/api-docs/sell/metadata/overview.html#requirements" target="_blank ">Metadata API requirements and restrictions</a> for supported values. */
		'x-ebay-c-marketplace-id'?: string;
		/** The unique identifier of the eBay leaf category for which compatibility details are being retrieved. This category must be a valid eBay category on the specified eBay marketplace, and the category must support parts compatibility for cars, trucks, or motorcycles.<br><br>Use the <a… */
		categoryId?: string;
		/** This comma-delimited array can be used to restrict the number of compatible application name-value pairs returned in the response by specifying the properties that the seller wishes to be included in the response.<br><br>Only compatible applications with the specified properties will be… */
		compatibilityPropertyFilters?: Array<EbayMetadataPropertyFilterInnerInput>;
		/** This field can be used to define the type of properties that will be returned in the response.<br><br> For example, if you specify <code>Searchable</code>, the compatibility details will contain properties that can be used to search for products, such as make or model.<br><br><span… */
		dataset?: string;
		/** This comma-delimited array can be used to define the specific property name(s) that will be returned in the response.<br><br>For example, if you specify <code>Engine</code>, the result set will only contain engines that are compatible with the input criteria.<br><br><span… */
		datasetPropertyName?: Array<string>;
		/** This boolean can be used to specify that the compatibilities returned in the response are to be defined by an exact match on the input value of specification properties.<br><br>By default, an expanded compatibility match is done when it applies, such as for Load Index, where a compatible vehicle… */
		exactMatch?: boolean;
		/** <div class="msgbox_important"><p class="msgbox_importantInDiv" data-mc-autonum="&lt;b&gt;&lt;span style=&quot;color: #dd1e31;&quot; class=&quot;mcFormatColor&quot;&gt;Important! &lt;/span&gt;&lt;/b&gt;"><span class="autonumber"><span><b><span style="color: #dd1e31;"… */
		paginationInput?: EbayMetadataPaginationInputInput;
		/** This array specifies the sorting order of the compatibility properties. Any of the searchable properties can be used to specify search order. Up to 5 levels of sort order may be specified.<br><br><span class="tablenote"><b>Note:</b> If no sort order is specified through this field, the default… */
		sortOrders?: Array<EbayMetadataSortOrderInnerInput>;
		/** This array defines the specifications of the part, in the form of name-value pairs, for which compatible applications will be retrieved. */
		specifications?: Array<EbayMetadataPropertyFilterInnerInput>;
	};
	'compatibilities.getCompatibilityPropertyNames': {
		/** This header identifies the seller's eBay marketplace.<br><br>See <a href="/api-docs/sell/metadata/overview.html#requirements" target="_blank ">Metadata API requirements and restrictions</a> for supported values. */
		'x-ebay-c-marketplace-id'?: string;
		/** The unique identifier of the eBay leaf category for which to retrieve compatibility property names. This category must be a valid eBay category on the specified eBay marketplace, and the category must support parts compatibility.<br><br>Use the <a… */
		categoryId?: string;
		/** This array defines the properties that will be returned for the compatibility-enabled category.<br><br> For example, if you specify <code>Searchable</code>, the compatibility details will contain properties that can be used to search for products, such as make or model.<br><br><b>Valid… */
		dataset?: Array<string>;
	};
	'compatibilities.getCompatibilityPropertyValues': {
		/** This header identifies the seller's eBay marketplace.<br><br>See <a href="/api-docs/sell/metadata/overview.html#requirements" target="_blank ">Metadata API requirements and restrictions</a> for supported values. */
		'x-ebay-c-marketplace-id'?: string;
		/** The unique identifier of the eBay leaf category for which to retrieve compatibility property values. This category must be a valid eBay category on the specified eBay marketplace, and the category must support parts compatibility.<br><br>Use the <a… */
		categoryId?: string;
		/** This array can be used to specify the compatibility properties used limit the result set. Only values associated with the specified name-value pairs will be returned in the response.<br><br>For example, if the <b>propertyName</b> is set to <code>Make</code> and the <b>propertyValue</b> is set to… */
		propertyFilters?: Array<EbayMetadataPropertyFilterInnerInput>;
		/** This field specifies the name of the property for which to retrieve associated property values.<br><br>For example, typical vehicle property names are 'Make', 'Model', 'Year', 'Engine', and 'Trim', but will vary based on the eBay marketplace and the eBay category. Use the <a… */
		propertyName?: string;
		/** This field specifies the sort order for the property values in the result set.<br><br><b>Valid values:</b><ul><li><code>Ascending</code></li><li>Descending</li></ul><span class="tablenote"><b>Note:</b> If no search order is specified, values are sorted in ascending order.</span> */
		sortOrder?: string;
	};
	'compatibilities.getMultiCompatibilityPropertyValues': {
		/** This header identifies the seller's eBay marketplace.<br><br>See <a href="/api-docs/sell/metadata/overview.html#requirements" target="_blank ">Metadata API requirements and restrictions</a> for supported values. */
		'x-ebay-c-marketplace-id'?: string;
		/** The unique identifier of the eBay leaf category for which to retrieve property values.<br><br>Use the <a href="/api-docs/sell/metadata/resources/marketplace/methods/getAutomotivePartsCompatibilityPolicies" target="_blank ">getAutomotivePartsCompatibilityPolicies</a> method to retrieve a list of… */
		categoryId?: string;
		/** This array can be used to specify the compatibility properties used to limit the result set. Only values associated with the specified name-value pairs will be returned in the response.<br><br>For example, if the <b>propertyName</b> is set to <code>Year</code> and the <b>propertyValue</b> is set… */
		propertyFilters?: Array<EbayMetadataPropertyFilterInnerInput>;
		/** This comma-delimited array specifies the names of the properties for which to retrieve associated property values.<br><br>For example, typical vehicle property names are 'Make', 'Model', 'Year', 'Engine', and 'Trim', but will vary based on the eBay marketplace and the eBay category. */
		propertyNames?: Array<string>;
	};
	'compatibilities.getProductCompatibilities': {
		/** This header identifies the seller's eBay marketplace.<br><br>See <a href="/api-docs/sell/metadata/overview.html#requirements" target="_blank ">Metadata API requirements and restrictions</a> for supported values. */
		'x-ebay-c-marketplace-id'?: string;
		/** This array is used to filter the properties of an application, such as a vehicle's make or model, that will be returned in the response.<br><br>Application property filters are specified as name-value pairs. Only products compatible with these name-value pairs will be returned. */
		applicationPropertyFilters?: Array<EbayMetadataPropertyFilterInnerInput>;
		/** This array defines the type of properties that are returned for the catalog-enabled category.<br><br>For example, if you specify <code>Searchable</code>, the compatibility details will contain properties that can be used to search for products, such as make or model.<br><br><span… */
		dataset?: Array<string>;
		/** This comma-delimted array can be used to define the specific property name(s) that will be returned in the response.<br><br>For example, if you specify <code>Engine</code>, the result set will only contain engines that are compatible with the input criteria.<br><br><span… */
		datasetPropertyName?: Array<string>;
		/** This container can be used to specify whether or not to filter out products which are disabled for selling on eBay and/or disabled for product review. */
		disabledProductFilter?: EbayMetadataDisabledProductFilterInput;
		/** This container controls the pagination of the result set. */
		paginationInput?: EbayMetadataPaginationInputInput;
		/** This container is used to provide unique identifier for the product. The product identifier consists of an identifier type and value, and are unique across all sites. */
		productIdentifier?: EbayMetadataProductIdentifierInput;
		/** This array controls the sort order of compatibility properties. */
		sortOrders?: Array<EbayMetadataSortOrderInnerInput>;
	};
	'config.get': Record<string, never>;
	'config.update': {
		/** This field is used to add or modify an email address that will be used for Notification API alerts associated with the application. <b>getConfig</b> can be used to get the email address currently being used for alerts. */
		alertEmail?: string;
	};
	'country.getSalesTaxJurisdictions': {
		/** This path parameter specifies the two-letter <a href="https://www.iso.org/iso-3166-country-codes.html " title="https://www.iso.org " target="_blank">ISO 3166</a> country code for the country whose jurisdictions you want to retrieve.<br><br><span class="tablenote"><b>Note:</b> Sales-tax tables… */
		countryCode: string;
	};
	'customPolicy.create': {
		/** Contains the seller's policy and policy terms.<br><br><b>Max length:</b> 15,000 */
		description?: string;
		/** Customer-facing label shown on View Item pages for items to which the policy applies. This seller-defined string is displayed as a system-generated hyperlink pointing to the seller's policy information.<br><br><b>Max length:</b> 65 */
		label?: string;
		/** The seller-defined name for the custom policy. Names must be unique for policies assigned to the same seller and policy type.<br><br><span class="tablenote"><strong>Note:</strong> This field is visible only to the seller. </span><br><b>Max length:</b> 65 */
		name?: string;
		/** Specifies the type of custom policy being created. <br><br>Two Custom Policy types are supported: <ul><li>Product Compliance (PRODUCT_COMPLIANCE)</li> <li>Takeback (TAKE_BACK)</li></ul> For implementation help, refer to <a… */
		policyType?: string;
	};
	'customPolicy.get': {
		/** This path parameter is the unique identifier of the custom policy to retrieve.<br><br> This ID can be retrieved for a custom policy by using the <a href="/api-docs/sell/account/resources/custom_policy/methods/getCustomPolicies" target="_blank ">getCustomPolicies</a> method. */
		custom_policy_id: string;
	};
	'customPolicy.list': {
		/** This query parameter specifies the type of custom policies to be returned.<br><br>Multiple policy types may be requested in a single call by providing a comma-delimited set of all policy types to be returned.<br><br><span class="tablenote"><strong>Note:</strong> Omitting this query parameter… */
		policy_types?: string;
	};
	'customPolicy.update': {
		/** This path parameter is the unique identifier of the custom policy to update.<br><br><span class="tablenote"><b>Note:</b> A list of custom policies defined for a seller's account that includes this ID can be retrieved by calling the <a… */
		custom_policy_id: string;
		/** Contains the seller specified policy and policy terms.<br><br><span class="tablenote"><strong>Note:</strong> Always supply this field. If this field is not specified, any previous value is removed. Call the <a… */
		description?: string;
		/** Customer-facing label shown on View Item pages for items to which the policy applies. This seller-defined string is displayed as a system-generated hyperlink pointing to seller specified policy information.<br><br><span class="tablenote"><strong>Note:</strong> Always supply this field. If this… */
		label?: string;
		/** The seller-defined name for the custom policy. Names must be unique for policies assigned to the same seller and policy type.<br><br><span class="tablenote"><strong>Note:</strong> This field is visible only to the seller. </span><br><br><span class="tablenote"><strong>Note:</strong> Always… */
		name?: string;
	};
	'customerServiceMetric.get': {
		/** Use this path parameter to specify the type of customer service metrics and benchmark data you want returned for the seller. Supported types are:<br> <ul><li><code>ITEM_NOT_AS_DESCRIBED</code></li><li><code>ITEM_NOT_RECEIVED</code></li></ul> */
		customer_service_metric_type: string;
		/** Use this query parameter to specify the Marketplace ID to evaluate for the customer service metrics and benchmark data. <br><br>For the list of supported marketplaces, see <a href="/api-docs/sell/analytics/static/overview.html#requirements" title="Analytics API Overview"… */
		evaluation_marketplace_id: string;
		/** Use this path parameter to specify the evaluation period to use for the performance metrics. See <a href="/api-docs/sell/analytics/types/api:EvaluationTypeEnum" target="_blank"> EvaluationTypeEnum</a> for more information on the supported values. */
		evaluation_type: string;
	};
	'destination.create': {
		/** This container is used to specify the destination endpoint and verification token associated with this endpoint. */
		deliveryConfig?: EbayNotificationDeliveryConfigInput;
		/** The seller-specified name for the destination endpoint. */
		name?: string;
		/** This field sets the status for the destination endpoint as <code>ENABLED</code> or <code>DISABLED</code>.<br><br><span class="tablenote"><b>Note:</b> The <b>MARKED_DOWN</b> value is set by eBay systems and cannot be used in a create or update call by applications.</span> For implementation help,… */
		status?: string;
	};
	'destination.delete': {
		/** The unique identifier of the destination to delete. Only disabled or marked down destinations can be deleted, and enabled destinations cannot be deleted. Use <b>getDestination</b> or <b>getDestinations</b> to see the current status of a destination. */
		destination_id: string;
	};
	'destination.get': {
		/** The unique identifier of the destination to retrieve. Use <b>getDestinations</b> to retrieve destination IDs. */
		destination_id: string;
	};
	'destination.list': {
		/** This string value can be used to return the next page in the result set. The string to use here is returned in the <b>next</b> field of the current page of results. */
		continuation_token?: string;
		/** The maximum number of destinations to return per page from the result set.<br><br><b>Min:</b> 10<br><br><b>Max:</b> 100<br><br><b>Default:</b> 20 */
		limit?: string;
	};
	'destination.update': {
		/** The unique identifier for the destination. */
		destination_id: string;
		/** This container is used to specify the destination endpoint and verification token associated with this endpoint. */
		deliveryConfig?: EbayNotificationDeliveryConfigInput;
		/** The seller-specified name for the destination endpoint. */
		name?: string;
		/** This field sets the status for the destination endpoint as <code>ENABLED</code> or <code>DISABLED</code>.<br><br><span class="tablenote"><b>Note:</b> The <b>MARKED_DOWN</b> value is set by eBay systems and cannot be used in a create or update call by applications.</span> For implementation help,… */
		status?: string;
	};
	'emailCampaign.create': {
		/** The eBay marketplace that the email campaign interfaces with.<br><br>eBay marketplaces correspond to geographical regions or large submarkets of regions. For example, <code>EBAY-US</code> corresponds to the United States market.<br><br>See <a… */
		'x-ebay-c-marketplace-id'?: string;
		/** An array of audience codes for the audiences of the email campaign. At least one audience code is required. There is no upper limit to the number of audience codes.<br><br>To retrieve seller audiences, call <a href="/api-docs/sell/marketing/resources/email_campaign/methods/getAudiences"… */
		audienceCodes?: Array<string>;
		/** The unique identifier of either an eBay category or a store category.<br><br>This field is used if a seller wants to apply an email campaign to a specific eBay category or store category. The <b>categoryType</b> determines whether the <b>categoryId</b> value is an eBay category or store… */
		categoryId?: string;
		/** This field must be set when applying an email campaign to a specific eBay category or store category. The enumeration value used indicates which type of category the <b>categoryId</b> belongs to. For implementation help, refer to <a… */
		categoryType?: string;
		/** The email campaign type of the email campaign being created. There are six <a href="/api-docs/sell/marketing/types/api:CampaignTypeEnum">email campaigns</a> that a user can create:<ul><li><code>WELCOME</code> - an email sent automatically to new subscribers.</li><li><code>ITEM_SHOWCASE</code> -… */
		emailCampaignType?: string;
		/** An array of unique identifiers for the listings displayed in an email campaign. Used if the seller wishes to select the eBay listings in the email campaign rather than have eBay automatically select them. <br><br>Call <a… */
		itemIds?: Array<string>;
		/** Determines whether listings featured in an email campaign are selected by the seller or by eBay.<br><br>If <b>itemSelectMode</b> is set to <code>AUTO</code>, eBay automatically choses listings based on values set for <b>sort</b>, <b>categoryType</b>, <b>categoryId</b>, and… */
		itemSelectMode?: string;
		/** The body of the email campaign. Accepts HTML and CSS.<br><br><b>Max length:</b> 1000 */
		personalizedMessage?: string;
		/** This container is used if the seller wants to apply the email campaign to listings based on a price range.<br><br>The <b>priceRange</b> container consists of the <b>currency</b>, <b>gte</b>, and <b>lte</b> fields.<br><br> "gte" stands for "greater than or equal to" and "lte" stands for "less… */
		priceRange?: EbayMarketingPriceRangeInput;
		/** The unique identifier of the discount used for an email campaign if the <b>emailCampaignType</b> is set to <code>COUPON</code>, <code>SALE_EVENT</code>, or <code>ORDER_DISCOUNT</code>. <b>promotionSelectModeEnum</b> must set to <code>MANUAL</code> if a discount is selected.<br><br>Call <a… */
		promotionId?: string;
		/** The selection mode for the discount used if the <b>emailCampaignType</b> is set to <code>COUPON</code>, <code>SALE_EVENT</code>, or <code>ORDER_DISCOUNT</code>.<br><br>If <b>promotionSelectModeEnum</b> is set to <code>AUTO</code>, eBay will choose the discount to include in the email campaign.… */
		promotionSelectModeEnum?: string;
		/** The date and time that the email campaign newsletter will be sent, given in UTC format. Example: 2023-05-20T03:13:35Z<br><br>This field should be used if the seller wishes to send the email campaign on a future date. If no <b>scheduleDate</b> is set, the email campaign will send once it is… */
		scheduleDate?: string;
		/** The sort rule is used to display the listings featured in the email campaign.<br><br>Sort rules are only used if <b>itemSelectMode</b> is set to <code>AUTO</code>. If <b>itemSelectMode</b> is <code>MANUAL</code>, listings are displayed in the order in which they are listed in the <b>itemIds</b>… */
		sort?: string;
		/** The subject line of the email campaign.<br><br><b>Max length:</b> 70 */
		subject?: string;
	};
	'emailCampaign.delete': {
		/** This path parameter specifies the unique eBay-assigned identifier for the email campaign being deleted.<br /><br /> You can retrieve the email campaign IDs for a specified seller using the <a href="/api-docs/sell/marketing/resources/email_campaign/methods/getEmailCampaigns">getEmailCampaigns</a>… */
		email_campaign_id: string;
	};
	'emailCampaign.get': {
		/** This path parameter specifies the unique eBay-assigned identifier of the email campaign being retrieved.<br><br>Use the <a href="/api-docs/sell/marketing/resources/campaign/methods/getEmailCampaigns">getEmailCampaigns</a> method to retrieve a list of email campaign IDs for a seller. */
		email_campaign_id: string;
	};
	'emailCampaign.getAudiences': {
		/** The email campaign type to search against.<br><br>See <a href="/api-docs/sell/marketing/types/api:CampaignTypeEnum" target="_blank">CampaignTypeEnum</a> for the full list of available email campaign types and associated enum values. */
		emailCampaignType: string;
		/** The maximum number of audience groups returned per page in the results set.<br><br><b>Min value</b>: 1<br><br><b>Max value</b>: 200<br><br><b>Default value</b>: 100 */
		limit?: string;
		/** The number of results to skip in a pagination query. This value cannot be less than 0.<br><br><b>Default value</b>: 0 */
		offset?: string;
	};
	'emailCampaign.getEmailPreview': {
		/** This path parameter specifies the unique eBay assigned identifier for the email campaign associated with the preview being retrieved.<br><br>Use the <a href="/api-docs/sell/marketing/resources/campaign/methods/getEmailCampaigns" target="_blank">getEmailCampaigns</a> method to retrieve a list of… */
		email_campaign_id: string;
	};
	'emailCampaign.getEmailReport': {
		/** The end date for the report, given in UTC format. The maximum date range for a report retrieved by this method is one year. */
		endDate: string;
		/** The start date for the report, given in UTC format. The maximum date range for a report retrieved by this method is one year. */
		startDate: string;
	};
	'emailCampaign.list': {
		/** The maximum number of email campaigns returned in a page.<br><br><b>Min value</b>: 1<br><br><b>Max value</b>: 200 */
		limit?: string;
		/** The number of results to skip in a pagination query. This value cannot be less than zero.<br><br><b>Default value</b>: 0 */
		offset?: string;
		/** This field contains filter criteria for the results returned. Filter by <a href="/api-docs/sell/marketing/types/api:CampaignTypeEnum">email campaign type</a>, <a href="/api-docs/sell/marketing/types/api:EmailCampaignStatusEnum">email campaign status</a>, and <a… */
		q?: string;
		/** The criteria for sorting email campaign results. See <a href="/api-docs/sell/marketing/types/api:ItemSortEnum" target="_blank">ItemSortEnum</a> for sorting options and their enum values.<br><br><b>Default</b>: <code>NEWLY_LISTED</code> */
		sort?: string;
	};
	'emailCampaign.update': {
		/** This path parameter specifies the unique eBay assigned identifier for the email campaign being updated.<br><br>Use the <a href="/api-docs/sell/marketing/resources/campaign/methods/getEmailCampaigns" target="_blank">getEmailCampaigns</a> method to retrieve a list of email campaign IDs for a seller. */
		email_campaign_id: string;
		/** An array of audience codes for the audiences of the email campaign. At least one audience code is required. There is no limit to the number of audience codes that may be entered.<br><br><b>Example: </b> if the current email campaign contains <code>"audienceCodes": "code1", "code2"</code> and the… */
		audienceCodes?: Array<string>;
		/** The unique identifier of either an eBay category or a store category.<br><br>This field is used if a seller wants to apply an email campaign to a specific eBay category or store category. The <b>categoryType</b> determines whether the <b>categoryId</b> value is an eBay category or store… */
		categoryId?: string;
		/** This field must be set when applying an email campaign to a specific eBay category or store category. The enumeration value used indicates which type of category the <b>categoryId</b> belongs to. For implementation help, refer to <a… */
		categoryType?: string;
		/** An array of unique identifiers for the listings displayed in an email campaign. Used if the seller wishes to select the eBay listings in the email campaign rather than have eBay automatically select them.<br><br>Call <a… */
		itemIds?: Array<string>;
		/** Determines whether listings featured in an email campaign are selected by the seller or by eBay.<br><br>If <b>itemSelectMode</b> is set to <code>AUTO</code>, eBay automatically choses listings based on values set for <b>sort</b>, <b>categoryType</b>, <b>categoryId</b>, and… */
		itemSelectMode?: string;
		/** The body of the email campaign. Accepts HTML and CSS. The maximum length is 1000 characters */
		personalizedMessage?: string;
		/** This container is used if the seller wants to apply the email campaign to listings based on a price range.<br><br>The <b>priceRange</b> container consists of the <b>currency</b>, <b>gte</b>, and <b>lte</b> fields.<br><br>"gte" stands for "greater than or equal to" and "lte" stands for "less than… */
		priceRange?: EbayMarketingPriceRangeInput;
		/** The ID of the discount used for an email campaign if the <b>emailCampaignType</b> is set to <code>COUPON</code>, <code>SALE_EVENT</code>, or <code>ORDER_DISCOUNT</code>, and <b>promotionSelectModeEnum</b> is set to <code>MANUAL</code>.<br><br>To find a discount, call <a… */
		promotionId?: string;
		/** The selection mode for the discount used. If set to <code>AUTO</code>, eBay will choose the discount to include in the email campaign. If set to <code>MANUAL</code>, the seller must specify the discount in the <b>promotionId</b> field.<br><br>This field is required if the… */
		promotionSelectModeEnum?: string;
		/** The date and time that the email campaign newsletter will be sent, given in UTC format. Example: 2023-05-20T03:13:35Z<br><br>This field should be used if the seller wishes to send the email campaign on a future date. If no <b>scheduleDate</b> is set, the email campaign will send once it is… */
		scheduleDate?: string;
		/** The sort rule is used to display the listings featured in the email campaign.<br><br>Sort rules are only used if <b>itemSelectMode</b> is set to <code>AUTO</code>. If <b>itemSelectMode</b> is <code>MANUAL</code>, listings are displayed in the order in which they are listed in the <b>itemIds</b>… */
		sort?: string;
		/** The email campaign subject. The maximum length is 70 characters. */
		subject?: string;
	};
	'fulfillmentPolicy.create': {
		/** This container is used to specify whether the fulfillment business policy applies to motor vehicle listings, or if it applies to non-motor vehicle listings. */
		categoryTypes?: Array<EbayAccountCategoryTypeInput>;
		/** A seller-defined description of the fulfillment policy. This description is only for the seller's use, and is not exposed on any eBay pages. <br><br><b>Max length</b>: 250 */
		description?: string;
		/** This field is included and set to <code>true</code> if freight shipping is available for the item. Freight shipping can be used for large items over 150 lbs.<br><br><b>Default</b>: false */
		freightShipping?: boolean;
		/** <span class="tablenote"><b>Note</b>: This field is only applicable for the eBay United Kingdom marketplace (<code>EBAY_GB</code>).</span><br>This field is included and set to <code>true</code> if the seller wants to use the Global Shipping Program for international shipments. See the <a… */
		globalShipping?: boolean;
		/** This container is used to specify the maximum number of business days the seller commits to for preparing and shipping an order after receiving a cleared payment for the order. This time does not include the transit time it takes the shipping carrier to deliver the order.<br><br>Valid values can… */
		handlingTime?: EbayAccountTimeDurationInput;
		/** This field should be included and set to <code>true</code> if local pickup is one of the fulfillment options available to the buyer. It is possible for the seller to make local pickup and some shipping service options available to the buyer.<br><br>With local pickup, the buyer and seller make… */
		localPickup?: boolean;
		/** The ID of the eBay marketplace to which this fulfillment policy applies. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/ba:MarketplaceIdEnum'>eBay API documentation</a> */
		marketplaceId?: string;
		/** A seller-defined name for this fulfillment policy. Names must be unique for policies assigned to the same marketplace. <br><br><b>Max length</b>: 64 */
		name?: string;
		/** This field should be included and set to <code>true</code> if the seller offers the "Click and Collect" feature for an item. <p>To enable "Click and Collect" on a listing, a seller must be eligible for Click and Collect. Currently, Click and Collect is available to only large retail merchants… */
		pickupDropOff?: boolean;
		/** This array is used to provide detailed information on the domestic and international shipping options available for the policy. <br><br>A separate <b>ShippingOption</b> object is required for domestic shipping service options and for international shipping service options (if the seller ships to… */
		shippingOptions?: Array<EbayAccountShippingOptionInput>;
		/** This container consists of the <b>regionIncluded</b> and <b>regionExcluded</b> arrays, which are used to define the geographical regions/countries/states or provinces/domestic regions that a seller does and does not ship to for the associated fulfillment policy. Note that this container can be… */
		shipToLocations?: EbayAccountRegionSetInput;
	};
	'fulfillmentPolicy.delete': {
		/** This path parameter specifies the ID of the fulfillment policy to delete.<br><br> This ID can be retrieved for a fulfillment policy by using the <a href="/api-docs/sell/account/resources/fulfillment_policy/methods/getFulfillmentPolicies" target="_blank ">getFulfillmentPolicies</a> method. */
		fulfillmentPolicyId: string;
	};
	'fulfillmentPolicy.get': {
		/** This path parameter specifies the ID of the fulfillment policy you want to retrieve.<br><br> This ID can be retrieved for a fulfillment policy by using the <a href="/api-docs/sell/account/resources/fulfillment_policy/methods/getFulfillmentPolicies" target="_blank ">getFulfillmentPolicies</a> method. */
		fulfillmentPolicyId: string;
	};
	'fulfillmentPolicy.getFulfillmentPolicyByName': {
		/** Get the correct policies for a marketplace that supports multiple locales using the <code>Content-Language</code> request header. For example, get the policies for the French locale of the Canadian marketplace by specifying <code>fr-CA</code> for the <code>Content-Language</code> header.… */
		'content-language'?: string;
		/** This query parameter specifies the eBay marketplace of the policy you want to retrieve. For implementation help, refer to eBay API documentation at https://developer.ebay.com/api-docs/sell/account/types/ba:MarketplaceIdEnum */
		marketplace_id: string;
		/** This query parameter specifies the seller-defined name of the fulfillment policy you want to retrieve.<br><br>This value can be retrieved for a fulfillment policy by using the <a href="/api-docs/sell/account/resources/fulfillment_policy/methods/getFulfillmentPolicies" target="_blank… */
		name: string;
	};
	'fulfillmentPolicy.list': {
		/** Get the correct policies for a marketplace that supports multiple locales using the <code>Content-Language</code> request header. For example, get the policies for the French locale of the Canadian marketplace by specifying <code>fr-CA</code> for the <code>Content-Language</code> header.… */
		'content-language'?: string;
		/** This query parameter specifies the eBay marketplace of the policies you want to retrieve. For implementation help, refer to eBay API documentation at https://developer.ebay.com/api-docs/sell/account/types/ba:MarketplaceIdEnum */
		marketplace_id: string;
	};
	'fulfillmentPolicy.update': {
		/** This path parameter specifies the ID of the fulfillment policy you want to update.<br><br>This ID can be retrieved for a specific fulfillment policy by using the <a href="/api-docs/sell/account/resources/fulfillment_policy/methods/getFulfillmentPolicies" target="_blank… */
		fulfillmentPolicyId: string;
		/** This container is used to specify whether the fulfillment business policy applies to motor vehicle listings, or if it applies to non-motor vehicle listings. */
		categoryTypes?: Array<EbayAccountCategoryTypeInput>;
		/** A seller-defined description of the fulfillment policy. This description is only for the seller's use, and is not exposed on any eBay pages. <br><br><b>Max length</b>: 250 */
		description?: string;
		/** This field is included and set to <code>true</code> if freight shipping is available for the item. Freight shipping can be used for large items over 150 lbs.<br><br><b>Default</b>: false */
		freightShipping?: boolean;
		/** <span class="tablenote"><b>Note</b>: This field is only applicable for the eBay United Kingdom marketplace (<code>EBAY_GB</code>).</span><br>This field is included and set to <code>true</code> if the seller wants to use the Global Shipping Program for international shipments. See the <a… */
		globalShipping?: boolean;
		/** This container is used to specify the maximum number of business days the seller commits to for preparing and shipping an order after receiving a cleared payment for the order. This time does not include the transit time it takes the shipping carrier to deliver the order.<br><br>Valid values can… */
		handlingTime?: EbayAccountTimeDurationInput;
		/** This field should be included and set to <code>true</code> if local pickup is one of the fulfillment options available to the buyer. It is possible for the seller to make local pickup and some shipping service options available to the buyer.<br><br>With local pickup, the buyer and seller make… */
		localPickup?: boolean;
		/** The ID of the eBay marketplace to which this fulfillment policy applies. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/ba:MarketplaceIdEnum'>eBay API documentation</a> */
		marketplaceId?: string;
		/** A seller-defined name for this fulfillment policy. Names must be unique for policies assigned to the same marketplace. <br><br><b>Max length</b>: 64 */
		name?: string;
		/** This field should be included and set to <code>true</code> if the seller offers the "Click and Collect" feature for an item. <p>To enable "Click and Collect" on a listing, a seller must be eligible for Click and Collect. Currently, Click and Collect is available to only large retail merchants… */
		pickupDropOff?: boolean;
		/** This array is used to provide detailed information on the domestic and international shipping options available for the policy. <br><br>A separate <b>ShippingOption</b> object is required for domestic shipping service options and for international shipping service options (if the seller ships to… */
		shippingOptions?: Array<EbayAccountShippingOptionInput>;
		/** This container consists of the <b>regionIncluded</b> and <b>regionExcluded</b> arrays, which are used to define the geographical regions/countries/states or provinces/domestic regions that a seller does and does not ship to for the associated fulfillment policy. Note that this container can be… */
		shipToLocations?: EbayAccountRegionSetInput;
	};
	'inventoryItem.create': {
		/** This header sets the natural language that will be used in the field values of the request payload. For example, the value passed in this header should be <code>en-US</code> for English or <code>de-DE</code> for German.<br><br>For more information on the Content-Language header, refer to <a… */
		'content-language'?: string;
		/** This path parameter specifies the seller-defined SKU value for the inventory item being created or updated. SKU values must be unique across the seller's inventory. <br><br><strong>Max length</strong>: 50 */
		sku: string;
		/** This container is used to specify the quantity of the inventory item that are available for purchase. <br><br> This container is optional up until the seller is ready to publish an offer with the SKU, at which time it becomes required. Availability data must also be passed if an inventory item… */
		availability?: EbayInventoryAvailabilityInput;
		/** This enumeration value indicates the condition of the item. Supported item condition values will vary by eBay site and category. To see which item condition values that a particular eBay category supports, use the <a… */
		condition?: string;
		/** This string field is used by the seller to more clearly describe the condition of a used inventory item, or an inventory item whose <strong>condition</strong> value is not <code>NEW</code>, <code>LIKE_NEW</code>, <code>NEW_OTHER</code>, or <code>NEW_WITH_DEFECTS</code>.<br><br>The… */
		conditionDescription?: string;
		/** This container is used by the seller to provide additional information about the condition of an item in a structured format. Condition descriptors are name-value attributes that can be either closed set or open text inputs.<br><br>For trading card and coin listings in applicable categories,… */
		conditionDescriptors?: Array<EbayInventoryConditionDescriptorInput>;
		/** This container is used if the seller is offering one or more calculated shipping options for the inventory item, or if the seller is offering flat-rate shipping but is including a shipping surcharge based on the item's weight. This container is used to specify the dimensions and weight of a… */
		packageWeightAndSize?: EbayInventoryPackageWeightAndSizeInput;
		/** This container is used to define the product details, such as product title, product description, product identifiers (eBay Product ID, GTIN, or Brand/MPN pair), product aspects/item specifics, and product images. Note that an eBay Product ID (ePID) or a Global Trade Item Number (GTIN) value can… */
		product?: EbayInventoryProductInput;
	};
	'inventoryItem.createOrReplaceProductCompatibility': {
		/** This header sets the natural language that will be used in the field values of the request payload. For example, the value passed in this header should be <code>en-US</code> for English or <code>de-DE</code> for German.<br><br>For more information on the Content-Language header, refer to <a… */
		'content-language'?: string;
		/** This path parameter specifies the SKU (stock keeping unit) of the inventory item associated with the compatibility list being created.<br><br>Use the <a href="/api-docs/sell/inventory/resources/inventory_item/methods/getInventoryItems" target="_blank ">getInventoryItems</a> method to retrieve… */
		sku: string;
		/** This container consists of an array of motor vehicles (make, model, year, trim, engine) that are compatible with the motor vehicle part or accessory specified by the sku value. */
		compatibleProducts?: Array<EbayInventoryCompatibleProductInput>;
	};
	'inventoryItem.delete': {
		/** This path parameter specifies the seller-defined SKU value of the product whose inventory item record you wish to delete.<br><br>Use the <a href="/api-docs/sell/inventory/resources/inventory_item/methods/getInventoryItems" target="_blank ">getInventoryItems</a> method to retrieve SKU… */
		sku: string;
	};
	'inventoryItem.deleteProductCompatibility': {
		/** This path parameter specifies the SKU (stock keeping unit) of the inventory item that is associated with the product compatibility list that is being deleted.<br><br>Use the <a href="/api-docs/sell/inventory/resources/inventory_item/methods/getInventoryItems" target="_blank… */
		sku: string;
	};
	'inventoryItem.get': {
		/** This path parameter specifies the seller-defined SKU value of the product whose inventory item record you wish to retrieve.<br><br>Use the <a href="/api-docs/sell/inventory/resources/inventory_item/methods/getInventoryItems" target="_blank ">getInventoryItems</a> method to retrieve SKU… */
		sku: string;
	};
	'inventoryItem.getProductCompatibility': {
		/** This path parameter specifies the SKU (stock keeping unit) of the inventory item associated with the product compatibility list being retrieved.<br><br>Use the <a href="/api-docs/sell/inventory/resources/inventory_item/methods/getInventoryItems" target="_blank ">getInventoryItems</a> method to… */
		sku: string;
	};
	'inventoryItem.list': {
		/** The value passed in this query parameter sets the maximum number of records to return per page of data. Although this field is a string, the value passed in this field should be an integer from <code>1</code> to <code>200</code>.<br><br><strong>Min:</strong> 1<br><br><strong>Max:</strong>… */
		limit?: string;
		/** The value passed in this query parameter sets the page number to retrieve. The first page of records has a value of <code>0</code>, the second page of records has a value of <code>1</code>, and so on. If this query parameter is not set, its value defaults to <code>0</code>, and the first page of… */
		offset?: string;
	};
	'inventoryItemGroup.create': {
		/** This header sets the natural language that will be used in the field values of the request payload. For example, the value passed in this header should be <code>en-US</code> for English or <code>de-DE</code> for German.<br><br>For more information on the Content-Language header, refer to <a… */
		'content-language'?: string;
		/** This path parameter specifies the unique identifier of the inventory item group being created or updated. This identifier is defined by the seller.<br><br>This value cannot be changed once it is set.<br><br><b>Max Length:</b> 50 */
		inventoryItemGroupKey: string;
		/** This is a collection of item specifics (aka product aspects) name-value pairs that are shared by all product variations within the inventory item group. Common aspects for the inventory item group are not immediately required upon creating an inventory item group, but these aspects will be… */
		aspects?: string;
		/** The description of the inventory item group. This description should fully describe the product and the variations of the product that are available in the inventory item group, since this description will ultimately become the listing description once the first offer of the group is published.… */
		description?: string;
		/** An array of one or more links to images for the inventory item group. URLs must use the "HTTPS" protocol. Images can be self-hosted by the seller, or sellers can use the <a href="/Devzone/XML/docs/Reference/eBay/UploadSiteHostedPictures.html " target="_blank">UploadSiteHostedPictures</a> call of… */
		imageUrls?: Array<string>;
		/** A subtitle is an optional listing feature that allows the seller to provide more information about the product, possibly including keywords that may assist with search results. An additional listing fee will be charged to the seller if a subtitle is used. For more information on using listing… */
		subtitle?: string;
		/** The title of the inventory item group. This title will ultimately become the listing title once the first offer of the group is published. This field is not initially required when first creating an inventory item group, but will be required before the first offer of the group is… */
		title?: string;
		/** This required container is used to assign individual inventory items to the inventory item group. Multiple SKU values are passed in to this container. If updating an existing inventory item group, the seller should make sure that all member SKU values are passed in, as long as the seller wants… */
		variantSKUs?: Array<string>;
		/** This container is used to specify product aspects for which variations within an inventory item group vary, and a complete list of all those variances. For example, t-shirts in an inventory item group may be available in multiple sizes and colors. If this is the case, <code>Color</code> and… */
		variesBy?: EbayInventoryVariesByInput;
		/** An array of one or more <b>videoId</b> values for the inventory item group. A video ID is a unique identifier that is automatically created by eBay when a seller successfully uploads a video to eBay using the <a href="/api-docs/commerce/media/resources/video/methods/uploadVideo "… */
		videoIds?: Array<string>;
	};
	'inventoryItemGroup.delete': {
		/** This path parameter specifies the unique identifier of the inventory item group being deleted. This value is assigned by the seller when an inventory item group is created. */
		inventoryItemGroupKey: string;
	};
	'inventoryItemGroup.get': {
		/** This path parameter specifies the unique identifier of the inventory item group being retrieved. This value is assigned by the seller when an inventory item group is created. */
		inventoryItemGroupKey: string;
	};
	'itemPriceMarkdown.create': {
		/** If set to <code>true</code>, free shipping is applied to the first shipping service specified for the item. The first domestic shipping option is set to "free shipping," regardless if the shipping <b>optionType</b> for that service is set to <code>FLAT_RATE</code>, <code>CALCULATED</code>, or… */
		applyFreeShipping?: boolean;
		/** If set to <code>true</code>, eBay will automatically add inventory items to the markdown discount if they meet the <b>selectedInventoryDiscounts</b> criteria specified for the markdown discount. <br><br><b>Default:</b> <code>false</code> */
		autoSelectFutureInventory?: boolean;
		/** If set to <code>true</code>, price increases (including removing the free shipping flag) are blocked and an error message is returned if a seller attempts to adjust the price of an item that's partaking in this markdown discount. If set to <code>false</code>, an item is dropped from the markdown… */
		blockPriceIncreaseInItemRevision?: boolean;
		/** This field is required if you are configuring an MARKDOWN_SALE discount. <br><br>This is the seller-defined "tag line" for the offer, such as "Save on designer shoes." A tag line appears under the "offer-type text" that is generated for the discount. The text is displayed on the offer tile that… */
		description?: string;
		/** The date and time the discount ends, in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). The value supplied for <b>endDate</b> must be at least 24 hours after the value supplied for the <b>startDate</b> of the markdown discount.<br><br>For display purposes, convert this time into the local time… */
		endDate?: string;
		/** The eBay marketplace ID of the site where the markdown discount is hosted. Markdown discounts are supported on all eBay marketplaces. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/ba:MarketplaceIdEnum'>eBay API documentation</a> */
		marketplaceId?: string;
		/** The seller-defined name or 'title' of the discount that the seller can use to identify a discount. This label is not displayed in end-user flows. <br><br><b>Maximum length:</b> 90 */
		name?: string;
		/** This field is ignored in markdown discounts. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:PromotionPriorityEnum'>eBay API documentation</a> */
		priority?: string;
		/** Required for CODED_COUPON, MARKDOWN_SALE, and ORDER_DISCOUNT discounts, populate this field with a URL that points to an image to be used with the discount. This image is displayed on the seller's <b>All Offers</b> page. The URL must point to either JPEG or PNG image and it must be a minimum of… */
		promotionImageUrl?: string;
		/** The current status of the discount. When creating a new discount, you must set this value to either <code>DRAFT</code> or <code>SCHEDULED</code>. <br><br>Note that you must set this value to <code>SCHEDULED</code> when you update a <b>RUNNING</b> discount. For implementation help, refer to <a… */
		promotionStatus?: string;
		/** A list that defines the sets of selected items for the markdown discount. */
		selectedInventoryDiscounts?: Array<EbayMarketingSelectedInventoryDiscountInput>;
		/** The date and time the discount starts in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). For display purposes, convert this time into the local time of the seller. */
		startDate?: string;
	};
	'itemPriceMarkdown.delete': {
		/** This path parameter takes a concatenation of the ID of the discount you want to delete plus the marketplace ID on which the discount is hosted. Concatenate the two values by separating them with an "at sign" (<b>@</b>). <br><br>The ID of the discount (<b>promotionId</b>) is a unique… */
		promotion_id: string;
	};
	'itemPriceMarkdown.get': {
		/** This path parameter takes a concatenation of the ID of the discount you want to retrieve plus the marketplace ID on which the discount is hosted. Concatenate the two values by separating them with an "at sign" (<b>@</b>). <br><br>The ID of the discount (<b>promotionId</b>) is a unique… */
		promotion_id: string;
	};
	'itemPriceMarkdown.update': {
		/** This path parameter takes a concatenation of the ID of the discount you want to update plus the marketplace ID on which the discount is hosted. Concatenate the two values by separating them with an "at sign" (<b>@</b>). <br><br>The ID of the discount (<b>promotionId</b>) is a unique… */
		promotion_id: string;
		/** If set to <code>true</code>, free shipping is applied to the first shipping service specified for the item. The first domestic shipping option is set to "free shipping," regardless if the shipping <b>optionType</b> for that service is set to <code>FLAT_RATE</code>, <code>CALCULATED</code>, or… */
		applyFreeShipping?: boolean;
		/** If set to <code>true</code>, eBay will automatically add inventory items to the markdown discount if they meet the <b>selectedInventoryDiscounts</b> criteria specified for the markdown discount. <br><br><b>Default:</b> <code>false</code> */
		autoSelectFutureInventory?: boolean;
		/** If set to <code>true</code>, price increases (including removing the free shipping flag) are blocked and an error message is returned if a seller attempts to adjust the price of an item that's partaking in this markdown discount. If set to <code>false</code>, an item is dropped from the markdown… */
		blockPriceIncreaseInItemRevision?: boolean;
		/** This field is required if you are configuring an MARKDOWN_SALE discount. <br><br>This is the seller-defined "tag line" for the offer, such as "Save on designer shoes." A tag line appears under the "offer-type text" that is generated for the discount. The text is displayed on the offer tile that… */
		description?: string;
		/** The date and time the discount ends, in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). The value supplied for <b>endDate</b> must be at least 24 hours after the value supplied for the <b>startDate</b> of the markdown discount.<br><br>For display purposes, convert this time into the local time… */
		endDate?: string;
		/** The eBay marketplace ID of the site where the markdown discount is hosted. Markdown discounts are supported on all eBay marketplaces. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/ba:MarketplaceIdEnum'>eBay API documentation</a> */
		marketplaceId?: string;
		/** The seller-defined name or 'title' of the discount that the seller can use to identify a discount. This label is not displayed in end-user flows. <br><br><b>Maximum length:</b> 90 */
		name?: string;
		/** This field is ignored in markdown discounts. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/sme:PromotionPriorityEnum'>eBay API documentation</a> */
		priority?: string;
		/** Required for CODED_COUPON, MARKDOWN_SALE, and ORDER_DISCOUNT discounts, populate this field with a URL that points to an image to be used with the discount. This image is displayed on the seller's <b>All Offers</b> page. The URL must point to either JPEG or PNG image and it must be a minimum of… */
		promotionImageUrl?: string;
		/** The current status of the discount. When creating a new discount, you must set this value to either <code>DRAFT</code> or <code>SCHEDULED</code>. <br><br>Note that you must set this value to <code>SCHEDULED</code> when you update a <b>RUNNING</b> discount. For implementation help, refer to <a… */
		promotionStatus?: string;
		/** A list that defines the sets of selected items for the markdown discount. */
		selectedInventoryDiscounts?: Array<EbayMarketingSelectedInventoryDiscountInput>;
		/** The date and time the discount starts in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). For display purposes, convert this time into the local time of the seller. */
		startDate?: string;
	};
	'itemPromotion.create': {
		/** This flag is relevant in only when <b>promotionType</b> is set to <code>VOLUME_DISCOUNT</code>. For details on volume pricing discounts, see <a href="/api-docs/sell/static/marketing/pm-volume-discounts.html">Configuring volume pricing discounts</a>. <br><br>If set to <code>true</code>, the… */
		applyDiscountToSingleItemOnly?: boolean;
		/** This sets the budget for the <code>CODED_COUPON</code> discount type. Supported values range from 100-1000000. Supported currency codes include USD, GBP, EUR, and AUD. <p class="tablenote"><b>Note:</b> The budget value for an active or paused discount can not be decreased.</p> <p… */
		budget?: EbayMarketingAmountInput;
		/** The configuration of a coded coupon discount. */
		couponConfiguration?: EbayMarketingCouponConfigurationInput;
		/** This is the seller-defined "tag line" for the offer, such as "Save on designer shoes." <br><br>The tag line appears under the "offer-type text" that is generated for the discount and is displayed on the offer tile that's shown on the seller's <b>All Offers</b> page, and on the event page for the… */
		description?: string;
		/** This container defines a discount using the following two required fields: <ul><li><b>discountBenefit</b> &ndash; Defines a discount as either a monetary amount or a percentage that is subtracted from the sales price of an item, a set of items, or an order.</li> <li><b>discountSpecification</b>… */
		discountRules?: Array<EbayMarketingDiscountRuleInput>;
		/** The date and time the discount ends in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). For display purposes, convert this time into the local time of the seller. */
		endDate?: string;
		/** A container that defines either the listing IDs or the selection rules that specify the items to be discounted. Listing IDs can be either eBay listing IDs or a list of the seller's inventory reference IDs (know as SKUs or custom labels). See the <b>selectionRules</b> container for the rule… */
		inventoryCriterion?: EbayMarketingInventoryCriterionInput;
		/** The eBay marketplace ID of the site where the threshold discount is hosted. Threshold discounts are currently supported on a limited number of eBay marketplaces. <p><b>Valid values:</b></p> <ul><li><code>EBAY_AU</code> = Australia</li> <li><code>EBAY_DE</code> = Germany</li>… */
		marketplaceId?: string;
		/** The seller-defined name or "title" of the discount that the seller can use to identify a discounts. This label is not displayed in end-user flows. <br><br><b>Maximum length:</b> 90 */
		name?: string;
		/** Applicable for only <b>ORDER_DISCOUNT</b> discounts, this field indicates the precedence of the discounts, which is used to determine the position of a discount on the seller's <b>All Offers</b> page. If an item is associated with multiple discounts, the discount with the higher priority takes… */
		priority?: string;
		/** Required for CODED_COUPON, MARKDOWN_SALE, and ORDER_DISCOUNT discounts, and not valid for VOLUME_DISCOUNT discounts. <br><br>Populate this field with a URL that points to an image to be used with the discount. This image is displayed on the seller's <b>All Offers</b> page. The URL must point to… */
		promotionImageUrl?: string;
		/** The current status of the discount. When creating a new discount, this value must be set to either <code>DRAFT</code> or <code>SCHEDULED</code>. <br><br>Note that you must set this value to <code>SCHEDULED</code> when you update a <b>RUNNING</b> discount. For implementation help, refer to <a… */
		promotionStatus?: string;
		/** Use this field to specify the type of the discount you are creating. <p>The supported types are:</p> <ul><li><code>CODED_COUPON</code> &ndash; A coupon code discount set with <b>createItemPromotion</b>.</li> <li><code>MARKDOWN_SALE</code> &ndash; A markdown discount set with… */
		promotionType?: string;
		/** The date and time the discount starts in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). For display purposes, convert this time into the local time of the seller. */
		startDate?: string;
	};
	'itemPromotion.delete': {
		/** This path parameter takes a concatenation of the ID of the discount you want to delete plus the marketplace ID on which the discount is hosted. Concatenate the two values by separating them with an "at sign" (<b>@</b>). <br><br>The ID of the discount (<b>promotionId</b>) is a unique… */
		promotion_id: string;
	};
	'itemPromotion.get': {
		/** This path parameter takes a concatenation of the ID of the discount you want to retrieve plus the marketplace ID on which the discount is hosted. Concatenate the two values by separating them with an "at sign" (<b>@</b>). <br><br>The ID of the discount (<b>promotionId</b>) is a unique… */
		promotion_id: string;
	};
	'itemPromotion.update': {
		/** This path parameter takes a concatenation of the ID of the discount you want to update plus the marketplace ID on which the discount is hosted. Concatenate the two values by separating them with an "at sign" (<b>@</b>). <br><br>The ID of the discount (<b>promotionId</bte>) is a unique… */
		promotion_id: string;
		/** This flag is relevant in only when <b>promotionType</b> is set to <code>VOLUME_DISCOUNT</code>. For details on volume pricing discounts, see <a href="/api-docs/sell/static/marketing/pm-volume-discounts.html">Configuring volume pricing discounts</a>. <br><br>If set to <code>true</code>, the… */
		applyDiscountToSingleItemOnly?: boolean;
		/** This sets the budget for the <code>CODED_COUPON</code> discount type. Supported values range from 100-1000000. Supported currency codes include USD, GBP, EUR, and AUD. <p class="tablenote"><b>Note:</b> The budget value for an active or paused discount can not be decreased.</p> <p… */
		budget?: EbayMarketingAmountInput;
		/** The configuration of a coded coupon discount. */
		couponConfiguration?: EbayMarketingCouponConfigurationInput;
		/** This is the seller-defined "tag line" for the offer, such as "Save on designer shoes." <br><br>The tag line appears under the "offer-type text" that is generated for the discount and is displayed on the offer tile that's shown on the seller's <b>All Offers</b> page, and on the event page for the… */
		description?: string;
		/** This container defines a discount using the following two required fields: <ul><li><b>discountBenefit</b> &ndash; Defines a discount as either a monetary amount or a percentage that is subtracted from the sales price of an item, a set of items, or an order.</li> <li><b>discountSpecification</b>… */
		discountRules?: Array<EbayMarketingDiscountRuleInput>;
		/** The date and time the discount ends in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). For display purposes, convert this time into the local time of the seller. */
		endDate?: string;
		/** A container that defines either the listing IDs or the selection rules that specify the items to be discounted. Listing IDs can be either eBay listing IDs or a list of the seller's inventory reference IDs (know as SKUs or custom labels). See the <b>selectionRules</b> container for the rule… */
		inventoryCriterion?: EbayMarketingInventoryCriterionInput;
		/** The eBay marketplace ID of the site where the threshold discount is hosted. Threshold discounts are currently supported on a limited number of eBay marketplaces. <p><b>Valid values:</b></p> <ul><li><code>EBAY_AU</code> = Australia</li> <li><code>EBAY_DE</code> = Germany</li>… */
		marketplaceId?: string;
		/** The seller-defined name or "title" of the discount that the seller can use to identify a discounts. This label is not displayed in end-user flows. <br><br><b>Maximum length:</b> 90 */
		name?: string;
		/** Applicable for only <b>ORDER_DISCOUNT</b> discounts, this field indicates the precedence of the discounts, which is used to determine the position of a discount on the seller's <b>All Offers</b> page. If an item is associated with multiple discounts, the discount with the higher priority takes… */
		priority?: string;
		/** Required for CODED_COUPON, MARKDOWN_SALE, and ORDER_DISCOUNT discounts, and not valid for VOLUME_DISCOUNT discounts. <br><br>Populate this field with a URL that points to an image to be used with the discount. This image is displayed on the seller's <b>All Offers</b> page. The URL must point to… */
		promotionImageUrl?: string;
		/** The current status of the discount. When creating a new discount, this value must be set to either <code>DRAFT</code> or <code>SCHEDULED</code>. <br><br>Note that you must set this value to <code>SCHEDULED</code> when you update a <b>RUNNING</b> discount. For implementation help, refer to <a… */
		promotionStatus?: string;
		/** Use this field to specify the type of the discount you are creating. <p>The supported types are:</p> <ul><li><code>CODED_COUPON</code> &ndash; A coupon code discount set with <b>createItemPromotion</b>.</li> <li><code>MARKDOWN_SALE</code> &ndash; A markdown discount set with… */
		promotionType?: string;
		/** The date and time the discount starts in UTC format (<code>yyyy-MM-ddThh:mm:ssZ</code>). For display purposes, convert this time into the local time of the seller. */
		startDate?: string;
	};
	'kyc.get': Record<string, never>;
	'listing.createOrReplaceSkuLocationMapping': {
		/** This path parameter specifies the unique identifier of the listing for which multiple fulfillment center locations will be mapped to a SKU within that listing.<br><br>Use the <a href="/api-docs/sell/inventory/resources/offer/methods/getOffers" target="_blank ">getOffers</a> method of the… */
		listingId: string;
		/** This path parameter specifies the seller-defined SKU value of the item/variation for which multiple fulfillment center locations will be mapped. This SKU value must be defined in the listing specified in <b>listingId</b> parameter.<br><br>Use the <a… */
		sku: string;
		/** This array represents a collection of fulfillment center locations mapped to a SKU.<br><br><span class="tablenote"><b>Note:</b> Only the first 50 locations mapped to a SKU will be considered when calculating estimated delivery dates. Sellers can set up more than 50 locations using this method,… */
		locations?: Array<EbayInventoryLocationAvailabilityDetailsInput>;
	};
	'listing.deleteSkuLocationMapping': {
		/** This path parameter specifies the unique identifier of the listing that the SKU belongs to for which all mapped locations will be removed.<br><br>Use the <a href="/api-docs/sell/inventory/resources/offer/methods/getOffers" target="_blank ">getOffers</a> method of the <b>Inventory API</b> or the… */
		listingId: string;
		/** This path parameter specifies the seller-defined SKU value of the item/variation for which location mappings will be removed. This SKU value must be defined in the listing specified in <b>listingId</b> parameter<br><br>Use the <a href="/api-docs/sell/inventory/resources/offer/methods/getOffers"… */
		sku: string;
	};
	'listing.getSkuLocationMapping': {
		/** This path parameter specifies the unique identifier of the listing that the SKU belongs to for which all mapped locations will be retrieved.<br><br>Use the <a href="/api-docs/sell/inventory/resources/offer/methods/getOffers" target="_blank ">getOffers</a> method of the <b>Inventory API</b> or… */
		listingId: string;
		/** This path parameter specifies the seller-defined SKU value of the item/variation for which location mappings will be retrieved. This SKU value must be defined in the listing specified in <b>listingId</b> parameter<br><br>Use the <a… */
		sku: string;
	};
	'location.create': {
		/** This path parameter specifies the unique, seller-defined key (ID) for an inventory location.<br><br><b>Max length</b>: 36 */
		merchantLocationKey: string;
		/** This required container is used to set the physical address and geographical coordinates of a warehouse, store, or fulfillment center inventory location. A warehouse location only requires the postal code and country OR city, province/state, and country, and does not require a full street… */
		location?: EbayInventoryLocationDetailsInput;
		/** This text field is used by the merchant to provide additional information about an inventory location. <br><br><b>Max length</b>: 256 */
		locationAdditionalInformation?: string;
		/** This text field is generally used by the merchant to provide special pickup instructions for a store inventory location. Although this field is optional, it is recommended that merchants provide this field to create a pleasant and easy pickup experience for In-Store Pickup and Click and Collect… */
		locationInstructions?: string;
		/** This container is used to define the function of the inventory location. Typically, an inventory location will serve as a store, warehouse, or fulfillment center, but in some cases, an inventory location may be more than one type.<br><br>For In-Store Pickup inventory, set <b>StoreTypeEnum</b> to… */
		locationTypes?: Array<string>;
		/** This text field is used by the merchant to provide the Website address (URL) associated with the inventory location. <br><br><b>Max length</b>: 512 */
		locationWebUrl?: string;
		/** This field is used to indicate whether the inventory location will be enabled (inventory can be loaded to location) or disabled (inventory can not be loaded to location). If this field is omitted, a successful <strong>createInventoryLocation</strong> call will automatically enable the location.… */
		merchantLocationStatus?: string;
		/** The seller-defined name of the inventory location. This name should be a human-friendly name as it will be displayed in In-Store Pickup and Click and Collect listings. A name is not required for warehouse locations. For store locations, this field is not immediately required, but will be… */
		name?: string;
		/** This container is used to express the regular operating hours for a store location during each day of the week. A <strong>dayOfWeekEnum</strong> field and an <strong>intervals</strong> container will be needed for each day of the week that the store location is open.<br><br>Although not… */
		operatingHours?: Array<EbayInventoryOperatingHoursInput>;
		/** This field is used to specify the phone number for an inventory location.<br><br><b>Max length</b>: 36 */
		phone?: string;
		/** This container is used to express the special operating hours for a store inventory location on a specific date, such as a holiday. The special hours specified for the specific date will override the normal operating hours for that particular day of the week. */
		specialHours?: Array<EbayInventorySpecialHoursInput>;
		/** This field specifies the time zone of the inventory location being created. This value should be in Olson format (for example <code>America/Vancouver</code>). For supported values, see <a… */
		timeZoneId?: string;
		/** This container is used to specify information about a fulfillment center's shipping specifications, such as the weekly cut-off time schedule for order handling and any cut-off time overrides.<br><br><span class="tablenote"><b>Note:</b> This container is required if one of the… */
		fulfillmentCenterSpecifications?: EbayInventoryFulfillmentCenterSpecificationsInput;
	};
	'location.delete': {
		/** This path parameter specifies the unique merchant-defined key (ID) for the inventory location that is to be deleted.<br><br>Use the <a href="/api-docs/sell/inventory/resources/location/methods/getInventoryLocations">getInventoryLocations</a> method to retrieve merchant location… */
		merchantLocationKey: string;
	};
	'location.disableInventoryLocation': {
		/** This path parameter specifies the unique merchant-defined key (ID) for an inventory location that is to be disabled. <br><br>Use the <a href="/api-docs/sell/inventory/resources/location/methods/getInventoryLocations">getInventoryLocations</a> method to retrieve merchant location… */
		merchantLocationKey: string;
	};
	'location.enableInventoryLocation': {
		/** This path parameter specifies unique merchant-defined key (ID) for a <code>disabled</code> inventory location that is to be enabled.<br><br>Use the <a href="/api-docs/sell/inventory/resources/location/methods/getInventoryLocations">getInventoryLocations</a> method to retrieve merchant location… */
		merchantLocationKey: string;
	};
	'location.get': {
		/** This path parameter specifies the unique merchant-defined key (ID) for an inventory location that is being retrieved. <br><br>Use the <a href="/api-docs/sell/inventory/resources/location/methods/getInventoryLocations">getInventoryLocations</a> method to retrieve merchant location keys.… */
		merchantLocationKey: string;
	};
	'location.list': {
		/** The value passed in this query parameter sets the maximum number of records to return per page of data. Although this field is a string, the value passed in this field should be a positive integer value. If this query parameter is not set, up to 100 records will be returned on each page of… */
		limit?: string;
		/** Specifies the number of locations to skip in the result set before returning the first location in the paginated response. <p>Combine <b>offset</b> with the <b>limit</b> query parameter to control the items returned in the response. For example, if you supply an <b>offset</b> of <code>0</code>… */
		offset?: string;
	};
	'location.updateInventoryLocation': {
		/** This path parameter specifies the unique merchant-defined key (ID) for an inventory location that is to be updated. <br><br>Use the <a href="/api-docs/sell/inventory/resources/location/methods/getInventoryLocations">getInventoryLocations</a> method to retrieve merchant location keys.… */
		merchantLocationKey: string;
		/** This container is used to add any addition physical address and geographical coordinate information for a warehouse, store, or fulfillment center inventory location.<br><br><span class="tablenote"><b>Note:</b> For warehouse and store inventory locations, address fields can be updated any number… */
		location?: EbayInventoryLocationDetailsInput;
		/** This text field is used by the merchant to provide/update additional information about an inventory location. Whatever text is passed in this field will replace the current text string defined for this field. If the text will not change, the same text should be passed in once again.… */
		locationAdditionalInformation?: string;
		/** This text field is generally used by the merchant to provide/update special pickup instructions for a store inventory location. Although this field is optional, it is recommended that merchants provide this field to create a pleasant and easy pickup experience for In-Store Pickup and Click and… */
		locationInstructions?: string;
		/** This container is used to update the location type(s) associated with an inventory location. */
		locationTypes?: Array<string>;
		/** This text field is used by the merchant to provide/update the Website address (URL) associated with the inventory location. The URL that is passed in this field will replace any other URL that may be defined for this field. <br><br><b>Max length</b>: 512 */
		locationWebUrl?: string;
		/** This text field is used by the merchant to update the name of the inventory location. This name should be a human-friendly name as it will be in In-Store Pickup and Click and Collect listings. A name is not required for warehouse locations. For store locations, this field is not immediately… */
		name?: string;
		/** This container is used to provide/update the regular operating hours for a store location during the days of the week. A <strong>dayOfWeekEnum</strong> field and an <strong>intervals</strong> container will be needed for each day of the week that the location is open. Note that if operating… */
		operatingHours?: Array<EbayInventoryOperatingHoursInput>;
		/** This text field is used by the merchant to provide/update the phone number for the inventory location. The phone number that is passed in this field will replace any other phone number that may be defined for this field. <br><br><b>Max length</b>: 36 */
		phone?: string;
		/** This container is used to provide/update the special operating hours for a store location on a specific date, such as a holiday. The special hours specified for the specific date will override the normal operating hours for that particular day of the week. If special hours have already been set… */
		specialHours?: Array<EbayInventorySpecialHoursInput>;
		/** This field is used to provide/update the time zone of the inventory location being created. This value should be in Olson format (for example <code>America/Vancouver</code>). For supported values, see <a… */
		timeZoneId?: string;
		/** This container is used to update information about a fulfillment center's shipping specifications, such as the weekly cut-off time schedule for order handling and any cut-off overrides. */
		fulfillmentCenterSpecifications?: EbayInventoryFulfillmentCenterSpecificationsInput;
	};
	'marketing.getReportMetadataForReportType': {
		/** This path parameter specifies the name of the report type whose metadata you want to retrieve.<br /><br />For details about available report types and their descriptions, refer to the <a href="/api-docs/sell/marketing/types/plr:ReportTypeEnum" target="_blank">ReportTypeEnum</a>. */
		report_type: string;
		/** The funding model used in the report. The funding model must be compatible with the report type specified in the path parameter. Refer to the <a href="/api-docs/sell/marketing/types/pls:FundingModelEnum">FundingModelEnum</a> type for supported values. */
		funding_model?: string;
		/** The channel used in the report. The channel must be compatible with the report type specified in the path parameter. Refer to the <a href="/api-docs/sell/marketing/types/pls:ChannelEnum">ChannelEnum</a> type for supported values. <br><br><span class="tablenote"><b>Note:</b> The channel parameter… */
		channel?: string;
	};
	'marketplace.getAutomotivePartsCompatibilityPolicies': {
		/** This query parameter limits the response by returning policy information for only the selected sections of the category tree. Supply <b>categoryId</b> values for the sections of the tree you want returned. Use the <a href="/api-docs/commerce/taxonomy/overview.html" target="_blank ">Taxonomy… */
		filter?: string;
		/** This path parameter specifies the eBay marketplace for which policy information is retrieved. <br><br><span class="tablenote"><b>Note: </b>Only the following eBay marketplaces support automotive parts compatibility: <ul> <li>EBAY_MOTORS_US</li> <li>EBAY_AU</li> <li>EBAY_CA</li> <li>EBAY_DE</li>… */
		marketplace_id: string;
		/** This header indicates the compression-encoding algorithms the client accepts for the response. This value should be set to <code>gzip</code>. <br><br> For more information, refer to <a href="/api-docs/static/rest-request-components.html#HTTP" target="_blank ">HTTP request headers</a>. */
		'accept-encoding'?: string;
	};
	'marketplace.getCategoryPolicies': {
		/** This query parameter limits the response by only returning metadata for the specified leaf categories. Supply the <b>categoryId</b> for one or more leaf categories. You can verify if a category is a leaf category by using the <a href="/api-docs/commerce/taxonomy/overview.html" target="_blank… */
		filter?: string;
		/** This path parameter specifies the eBay marketplace for which policy information is retrieved.<br><br>See <a href="/api-docs/static/rest-request-components.html#marketpl" target="_blank">HTTP Request Headers</a> for a list of supported eBay marketplace ID values. */
		marketplace_id: string;
		/** This header is required to retrieve metadata for the French Canada, French Belgium, and Dutch Belgium marketplaces.<br><br>Follow the instructions below to retrieve metadata for these three marketplaces:<ul><li><b>French Belgium</b>: Set the <b>marketplace_id</b> path parameter value to… */
		'accept-language'?: string;
	};
	'marketplace.getClassifiedAdPolicies': {
		/** This query parameter limits the response by only returning metadata for the specified leaf categories. Supply the <b>categoryId</b> for one or more leaf categories. You can verify if a category is a leaf category by using the <a href="/api-docs/commerce/taxonomy/overview.html" target="_blank… */
		filter?: string;
		/** This path parameter specifies the eBay marketplace for which policy information is retrieved.<br><br>See <a href="/api-docs/sell/metadata/types/bas:MarketplaceIdEnum" target="_blank">MarketplaceIdEnum</a> for a list of supported eBay marketplace ID values. */
		marketplace_id: string;
		/** This header is required to retrieve metadata for the French Canada, French Belgium, and Dutch Belgium marketplaces.<br><br>Follow the instructions below to retrieve metadata for these three marketplaces:<ul><li><b>French Belgium</b>: Set the <b>marketplace_id</b> path parameter value to… */
		'accept-language'?: string;
	};
	'marketplace.getCurrencies': {
		/** This path parameter specifies the eBay marketplace for which currency information is retrieved.<br><br>See the <a href="/api-docs/sell/metadata/types/bas:MarketplaceIdEnum" target="_blank">MarketplaceIdEnum</a> type for a list of supported eBay marketplace ID values. */
		marketplace_id: string;
		/** This header is required to retrieve metadata for the French Canada and French Belgium marketplaces.<br><br>Follow the instructions below to retrieve metadata for these marketplaces:<ul><li><b>French Belgium</b>: Set the <b>marketplace_id</b> path parameter value to <code>EBAY_BE</code>, and… */
		'accept-language'?: string;
	};
	'marketplace.getExtendedProducerResponsibilityPolicies': {
		/** A query parameter that can be used to limit the response by returning policy information for only the selected sections of the category tree. Supply <b>categoryId</b> values for the sections of the tree that should be returned.<br><br>When a <b>categoryId</b> value is specified, the returned… */
		filter?: string;
		/** This path parameter specifies the eBay marketplace for which policy information shall be retrieved.<br><br>See <a href="/api-docs/static/rest-request-components.html#marketpl" target="_blank">HTTP Request Headers</a> for a list of supported eBay marketplace ID values. */
		marketplace_id: string;
		/** This header indicates the compression-encoding algorithms the client accepts for the response. This value should be set to <code>gzip</code>. <br><br> For more information, refer to <a href="/api-docs/static/rest-request-components.html#HTTP" target="_blank ">HTTP request headers</a>. */
		'accept-encoding'?: string;
		/** This header is required to retrieve metadata for the French Canada, French Belgium, and Dutch Belgium marketplaces.<br><br>Follow the instructions below to retrieve metadata for these three marketplaces:<ul><li><b>French Belgium</b>: Set the <b>marketplace_id</b> path parameter value to… */
		'accept-language'?: string;
	};
	'marketplace.getHazardousMaterialsLabels': {
		/** This path parameter specifies the eBay marketplace for which hazardous materials label information shall be retrieved.<br><br>See <a href="/api-docs/static/rest-request-components.html#marketpl" target="_blank">HTTP Request Headers</a> for a list of supported eBay marketplace ID values. */
		marketplace_id: string;
		/** This header is required to retrieve metadata for the French Canada, French Belgium, and Dutch Belgium marketplaces.<br><br>Follow the instructions below to retrieve metadata for these three marketplaces:<ul><li><b>French Belgium</b>: Set the <b>marketplace_id</b> path parameter value to… */
		'accept-language'?: string;
	};
	'marketplace.getItemConditionPolicies': {
		/** This query parameter limits the response by returning policy information for only the selected sections of the category tree. Supply <b>categoryId</b> values for the sections of the tree you want returned. <br><br>When you specify a <b>categoryId</b> value, the returned category tree includes… */
		filter?: string;
		/** This path parameter specifies the eBay marketplace for which policy information is retrieved.<br><br>See <a href="/api-docs/static/rest-request-components.html#marketpl" target="_blank">HTTP Request Headers</a> for a list of supported eBay marketplace ID values. */
		marketplace_id: string;
		/** This header indicates the compression-encoding algorithms the client accepts for the response. This value should be set to <code>gzip</code>. <br><br> For more information, refer to <a href="/api-docs/static/rest-request-components.html#HTTP" target="_blank ">HTTP request headers</a>. */
		'accept-encoding'?: string;
		/** This header is required to retrieve metadata for the French Canada, French Belgium, and Dutch Belgium marketplaces.<br><br>Follow the instructions below to retrieve metadata for these three marketplaces:<ul><li><b>French Belgium</b>: Set the <b>marketplace_id</b> path parameter value to… */
		'accept-language'?: string;
	};
	'marketplace.getListingStructurePolicies': {
		/** This query parameter limits the response by returning policy information for only the selected sections of the category tree. Supply <b>categoryId</b> values for the sections of the tree you want returned. <br><br>When you specify a <b>categoryId</b> value, the returned category tree includes… */
		filter?: string;
		/** This path parameter specifies the eBay marketplace for which policy information is retrieved. <br><br>See <a href="/api-docs/static/rest-request-components.html#marketpl" target="_blank">HTTP Request Headers</a> for a list of supported eBay marketplace ID values. */
		marketplace_id: string;
		/** This header indicates the compression-encoding algorithms the client accepts for the response. This value should be set to <code>gzip</code>. <br><br> For more information, refer to <a href="/api-docs/static/rest-request-components.html#HTTP" target="_blank ">HTTP request headers</a>. */
		'accept-encoding'?: string;
		/** This header is required to retrieve metadata for the French Canada, French Belgium, and Dutch Belgium marketplaces.<br><br>Follow the instructions below to retrieve metadata for these three marketplaces:<ul><li><b>French Belgium</b>: Set the <b>marketplace_id</b> path parameter value to… */
		'accept-language'?: string;
	};
	'marketplace.getListingTypePolicies': {
		/** This query parameter limits the response by only returning metadata for the specified leaf categories. Supply the <b>categoryId</b> for one or more leaf categories. You can verify if a category is a leaf category by using the <a href="/api-docs/commerce/taxonomy/overview.html" target="_blank… */
		filter?: string;
		/** This path parameter specifies the eBay marketplace for which policy information is retrieved.<br><br>See <a href="/api-docs/static/rest-request-components.html#marketpl" target="_blank">HTTP Request Headers</a> for a list of supported eBay marketplace ID values. */
		marketplace_id: string;
		/** This header is required to retrieve metadata for the French Canada, French Belgium, and Dutch Belgium marketplaces.<br><br>Follow the instructions below to retrieve metadata for these three marketplaces:<ul><li><b>French Belgium</b>: Set the <b>marketplace_id</b> path parameter value to… */
		'accept-language'?: string;
	};
	'marketplace.getMotorsListingPolicies': {
		/** This query parameter limits the response by only returning metadata for the specified leaf categories. Supply the <b>categoryId</b> for one or more leaf categories. You can verify if a category is a leaf category by using the <a href="/api-docs/commerce/taxonomy/overview.html" target="_blank… */
		filter?: string;
		/** This path parameter specifies the eBay marketplace for which policy information is retrieved.<br><br>See <a href="/api-docs/static/rest-request-components.html#marketpl" target="_blank">HTTP Request Headers</a> for a list of supported eBay marketplace ID values. */
		marketplace_id: string;
		/** This header is required to retrieve metadata for the French Canada, French Belgium, and Dutch Belgium marketplaces.<br><br>Follow the instructions below to retrieve metadata for these three marketplaces:<ul><li><b>French Belgium</b>: Set the <b>marketplace_id</b> path parameter value to… */
		'accept-language'?: string;
	};
	'marketplace.getNegotiatedPricePolicies': {
		/** This query parameter limits the response by returning policy information for only the selected sections of the category tree. Supply <b>categoryId</b> values for the sections of the tree you want returned. <br><br>When you specify a <b>categoryId</b> value, the returned category tree includes… */
		filter?: string;
		/** This path parameter specifies the eBay marketplace for which policy information is retrieved.<br><br>See <a href="/api-docs/static/rest-request-components.html#marketpl" target="_blank">HTTP Request Headers</a> for a list of supported eBay marketplace ID values. */
		marketplace_id: string;
		/** This header indicates the compression-encoding algorithms the client accepts for the response. This value should be set to <code>gzip</code>. <br><br> For more information, refer to <a href="/api-docs/static/rest-request-components.html#HTTP" target="_blank ">HTTP request headers</a>. */
		'accept-encoding'?: string;
		/** This header is required to retrieve metadata for the French Canada, French Belgium, and Dutch Belgium marketplaces.<br><br>Follow the instructions below to retrieve metadata for these three marketplaces:<ul><li><b>French Belgium</b>: Set the <b>marketplace_id</b> path parameter value to… */
		'accept-language'?: string;
	};
	'marketplace.getProductSafetyLabels': {
		/** This path parameter specifies the eBay marketplace for which policy information is retrieved.<br><br>See <a href="/api-docs/static/rest-request-components.html#marketpl" target="_blank">HTTP Request Headers</a> for a list of supported eBay marketplace ID values. See the following note for… */
		marketplace_id: string;
	};
	'marketplace.getRegulatoryPolicies': {
		/** A query parameter that can be used to limit the response by returning policy information for only the selected sections of the category tree. Supply <b>categoryId</b> values for the sections of the tree that should be returned.<br><br>Pass in the <b>categoryId</b> values using a URL-encoded,… */
		filter?: string;
		/** This path parameter specifies the eBay marketplace for which policy information shall be retrieved.<br><br>See <a href="/api-docs/static/rest-request-components.html#marketpl" target="_blank">HTTP Request Headers</a> for a list of supported eBay marketplace ID values.<span… */
		marketplace_id: string;
		/** This header is required to retrieve metadata for the French Canada, French Belgium, and Dutch Belgium marketplaces.<br><br>Follow the instructions below to retrieve metadata for these three marketplaces:<ul><li><b>French Belgium</b>: Set the <b>marketplace_id</b> path parameter value to… */
		'accept-language'?: string;
	};
	'marketplace.getReturnPolicies': {
		/** This query parameter limits the response by returning policy information for only the selected sections of the category tree. Supply <b>categoryId</b> values for the sections of the tree you want returned. <br><br>When you specify a <b>categoryId</b> value, the returned category tree includes… */
		filter?: string;
		/** This path parameter specifies the eBay marketplace for which policy information is retrieved.<br><br>See <a href="/api-docs/static/rest-request-components.html#marketpl" target="_blank">HTTP Request Headers</a> for a list of supported eBay marketplace ID values. */
		marketplace_id: string;
		/** This header indicates the compression-encoding algorithms the client accepts for the response. This value should be set to <code>gzip</code>. <br><br> For more information, refer to <a href="/api-docs/static/rest-request-components.html#HTTP" target="_blank ">HTTP request headers</a>. */
		'accept-encoding'?: string;
		/** This header is required to retrieve metadata for the French Canada, French Belgium, and Dutch Belgium marketplaces.<br><br>Follow the instructions below to retrieve metadata for these three marketplaces:<ul><li><b>French Belgium</b>: Set the <b>marketplace_id</b> path parameter value to… */
		'accept-language'?: string;
	};
	'marketplace.getShippingPolicies': {
		/** This query parameter limits the response by only returning metadata for the specified leaf categories. Supply the <b>categoryId</b> for one or more leaf categories. You can verify if a category is a leaf category by using the <a href="/api-docs/commerce/taxonomy/overview.html" target="_blank… */
		filter?: string;
		/** This path parameter specifies the eBay marketplace for which policy information is retrieved.<br><br>See <a href="/api-docs/static/rest-request-components.html#marketpl" target="_blank">HTTP Request Headers</a> for a list of supported eBay marketplace ID values. */
		marketplace_id: string;
		/** This header is required to retrieve metadata for the French Canada, French Belgium, and Dutch Belgium marketplaces.<br><br>Follow the instructions below to retrieve metadata for these three marketplaces:<ul><li><b>French Belgium</b>: Set the <b>marketplace_id</b> path parameter value to… */
		'accept-language'?: string;
	};
	'marketplace.getSiteVisibilityPolicies': {
		/** This query parameter limits the response by only returning metadata for the specified leaf categories. Supply the <b>categoryId</b> for one or more leaf categories. You can verify if a category is a leaf category by using the <a href="/api-docs/commerce/taxonomy/overview.html" target="_blank… */
		filter?: string;
		/** This path parameter specifies the eBay marketplace for which policy information is retrieved.<br><br>See <a href="/api-docs/static/rest-request-components.html#marketpl" target="_blank">HTTP Request Headers</a> for a list of supported eBay marketplace ID values. */
		marketplace_id: string;
		/** This header is required to retrieve metadata for the French Canada, French Belgium, and Dutch Belgium marketplaces.<br><br>Follow the instructions below to retrieve metadata for these three marketplaces:<ul><li><b>French Belgium</b>: Set the <b>marketplace_id</b> path parameter value to… */
		'accept-language'?: string;
	};
	'negativeKeyword.create': {
		/** This adGroupId is created when an ad group is first created and associated with a campaign. This is the ad group to which the corresponding negative keyword will be added.<br /><br />Use the <a href="/api-docs/sell/marketing/resources/adgroup/methods/getAdGroups">getAdGroups</a> method to… */
		adGroupId?: string;
		/** This path parameter specifies the unique eBay-assigned identifier of the ad campaign associated with the set of negative keywords being created. <br><br> Use the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns" target="_blank">getCampaigns</a> method to retrieve… */
		campaignId?: string;
		/** A field that defines the match type for the negative keyword.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> Broad matching of negative keywords is not currently supported.</span><br /><b>Valid… */
		negativeKeywordMatchType?: string;
		/** The negative keyword text. */
		negativeKeywordText?: string;
	};
	'negativeKeyword.get': {
		/** This path parameter specifies the unique identifier for the negative keyword being retrieved.<br /><br />Use the <a href="/api-docs/sell/marketing/resources/negative_keyword/methods/getNegativeKeywords" target="_blank "> getNegativeKeywords</a> method to retrieve negative keyword IDs. */
		negative_keyword_id: string;
	};
	'negativeKeyword.list': {
		/** A comma-separated list of ad group IDs.<br /><br />This query parameter is used if the seller wants to retrieve the negative keywords from one or more specific ad groups. The results might not include these ad group IDs if other search conditions exclude them.<br /><br />Use the <a… */
		ad_group_ids?: string;
		/** This path parameter specifies the unique eBay-assigned identifier of the ad campaign associated with the negative keywords being retrieved.<br /><br />This query parameter is used if the seller wants to retrieve the negative keywords from a specific campaign. The results might not include these… */
		campaign_ids?: string;
		/** The number of results, from the current result set, to be returned in a single page. */
		limit?: string;
		/** A comma-separated list of negative keyword statuses.<br /><br />This query parameter is used if the seller wants to filter the search results based on one or more negative keyword statuses.<br><br> See <a href="/api-docs/sell/marketing/types/pls:NegativeKeywordStatusEnum"… */
		negative_keyword_status?: string;
		/** The number of results that will be skipped in the result set. This is used with the <b>limit</b> field to control the pagination of the output.<br /><br />For example, if the <b>offset</b> is set to <code>0</code> and the <b>limit</b> is set to <code>10</code>, the method will retrieve items 1… */
		offset?: string;
	};
	'negativeKeyword.update': {
		/** The unique identifier for the negative keyword.<br /><br />This value is returned in the <b>Location</b> response header from the <a href="/api-docs/sell/marketing/resources/negative_keyword/methods/createNegativeKeyword">createNegativeKeyword</a> method. */
		negative_keyword_id: string;
		/** A field that defines the status of the negative keyword. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:NegativeKeywordStatusEnum'>eBay API documentation</a> */
		negativeKeywordStatus?: string;
	};
	'notification.getSubscription': {
		/** The unique identifier of the subscription to retrieve. Use <b>getSubscriptions</b> to retrieve subscription IDs. */
		subscription_id: string;
	};
	'offer.create': {
		/** This header sets the natural language that will be used in the field values of the request payload. For example, the value passed in this header should be <code>en-US</code> for English or <code>de-DE</code> for German.<br><br>For more information on the Content-Language header, refer to <a… */
		'content-language'?: string;
		/** This integer value sets the quantity of the inventory item (specified by the <strong>sku</strong> value) that will be available for purchase by buyers shopping on the eBay site specified in the <strong>marketplaceId</strong> field. Quantity must be set to <code>1</code> or more in order for the… */
		availableQuantity?: number;
		/** The unique identifier of the eBay category that the product will be listed under. This field is not immediately required upon creating an offer, but will be required before publishing the offer. <br><br>Sellers can use the <a… */
		categoryId?: string;
		/** This container is used if the seller wishes to select a charitable organization that will receive a percentage of sale proceeds for each sale generated by the eBay listing. This container consists of the <strong>charityId</strong> field to identify the charitable organization, and the… */
		charity?: EbayInventoryCharityInput;
		/** This container is used to provide the eco-participation fee for a product.<br><br>Use the <a href="/api-docs/sell/metadata/resources/marketplace/methods/getExtendedProducerResponsibilityPolicies" >getExtendedProducerResponsibilityPolicies</a> method of the <strong>Sell Metadata API</strong> to… */
		extendedProducerResponsibility?: EbayInventoryExtendedProducerResponsibilityInput;
		/** This enumerated value indicates the listing format of the offer. <br><br>Supported values are <code>FIXED_PRICE</code> and <code>AUCTION</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/inventory/types/slr:FormatTypeEnum'>eBay API documentation</a> */
		format?: string;
		/** This field is included and set to <code>true</code> if the seller wishes to create a private listing. <br><br>Sellers may want to use this option when they believe that a listing's potential bidders/buyers would not want their obfuscated user IDs (and feedback scores) exposed to other users. */
		hideBuyerDetails?: boolean;
		/** This field indicates whether or not eBay product catalog details are applied to a listing. A value of <code>true</code> indicates the listing corresponds to the eBay product associated with the provided product identifier. The product identifier is provided in… */
		includeCatalogProductDetails?: boolean;
		/** The text in this field is (published offers), or will become (unpublished offers) the description of the eBay listing. This field is not immediately required for an unpublished offer, but will be required before publishing the offer. Note that if the <strong>listingDescription</strong> field was… */
		listingDescription?: string;
		/** This field indicates the number of days that the listing will be active. For fixed-price listings, this value must be set to <code>GTC</code>, but auction listings support different listing durations.<br><br>The GTC (Good 'Til Cancelled) listings are automatically renewed each calendar month… */
		listingDuration?: string;
		/** This container sets listing policies that will be used to construct the listing. Listing policies include business policies, custom listing policies, and fields that override shipping costs, enable eBay Plus eligibility, or enable the Best Offer feature. This container is not initially required… */
		listingPolicies?: EbayInventoryListingPoliciesInput;
		/** This field can be used if the seller wants to specify a time in the future that the listing will become active on eBay. The timestamp supplied in this field should be in UTC format, and it should be far enough in the future so that the seller will have enough time to publish the listing with the… */
		listingStartDate?: string;
		/** This field is only applicable if the listing is a lot listing. A lot listing is a listing that has multiple quantity of the same item, such as four identical tires being sold as a single offer, or it can be a mixed lot of similar items, such as used clothing items or an assortment of baseball… */
		lotSize?: number;
		/** This enumeration value is the unique identifier of the eBay site for which the offer will be made available. See <strong>MarketplaceEnum</strong> for the list of supported enumeration values. This field is required. For implementation help, refer to <a… */
		marketplaceId?: string;
		/** The unique identifier of a merchant's inventory location (where the inventory item in the offer is located).<br><br>To get more information about inventory locations, the <a href="/api-docs/sell/inventory/resources/location/methods/getInventoryLocations" target="_blank">getInventoryLocations</a>… */
		merchantLocationKey?: string;
		/** This container shows the listing price for the product offer, and if applicable, the settings for the Minimum Advertised Price and Strikethrough Pricing features. The Minimum Advertised Price feature is only available on the US site. Strikethrough Pricing is available on the US, eBay Motors, UK,… */
		pricingSummary?: EbayInventoryPricingSummaryInput;
		/** This field is only applicable and set if the seller wishes to set a restriction on the purchase quantity per seller. If this field is set by the seller for the offer, then each distinct buyer may purchase up to, but not exceed the quantity specified for this field. So, if this field's value is… */
		quantityLimitPerBuyer?: number;
		/** This container is used by the seller to provide regulatory information. */
		regulatory?: EbayInventoryRegulatoryInput;
		/** The unique identifier for a secondary category. This field is applicable if the seller decides to list the item under two categories. Sellers can use the <a href="/api-docs/commerce/taxonomy/resources/category_tree/methods/getCategorySuggestions" target="_blank">getCategorySuggestions</a> method… */
		secondaryCategoryId?: string;
		/** The seller-defined SKU value of the product that will be listed on the eBay site (specified in the <strong>marketplaceId</strong> field). Only one offer (in unpublished or published state) may exist for each <strong>sku</strong>/<strong>marketplaceId</strong>/<strong>format</strong> combination.… */
		sku?: string;
		/** This container is used if the seller would like to place the inventory item into one or two eBay store categories that the seller has set up for their eBay store. The string value(s) passed in to this container will be the full path(s) to the eBay store categories, as shown below:<br>… */
		storeCategoryNames?: Array<string>;
		/** This container is applicable and used only if a sales-tax table, a Value-Added Tax (VAT) rate, or a tax exception category code will be applied to the offer. Only Business Sellers can apply VAT to their listings. It is possible that the <strong>applyTax</strong> field will be included with a… */
		tax?: EbayInventoryTaxInput;
	};
	'offer.delete': {
		/** This path parameter specifies the unique identifier of the offer being deleted.<br><br>Use the <a href="/api-docs/sell/inventory/resources/offer/methods/getOffers">getOffers</a> method to retrieve offer IDs. */
		offerId: string;
	};
	'offer.get': {
		/** This path parameter specifies the unique identifier of the offer that is to be retrieved.<br><br>Use the <a href="/api-docs/sell/inventory/resources/offer/methods/getOffers">getOffers</a> method to retrieve offer IDs. */
		offerId: string;
	};
	'offer.getListingFees': {
		/** This container is used to identify one or more (up to 250) unpublished offers for which expected listing fees will be retrieved. The user passes one or more <strong>offerId</strong> values (maximum of 250) in to this container to identify the unpublished offers in which to retrieve expected… */
		offers?: Array<EbayInventoryOfferKeyWithIdInput>;
	};
	'offer.list': {
		/** This enumeration value sets the listing format for the offers being retrieved. This query parameter will be passed in if the seller only wants to see offers in a specified listing format, such as <code>FIXED_PRICE</code>. */
		format?: string;
		/** The value passed in this query parameter sets the maximum number of records to return per page of data. Although this field is a string, the value passed in this field should be a positive integer value. If this query parameter is not set, up to 100 records will be returned on each page of results. */
		limit?: string;
		/** The unique identifier of the eBay marketplace. This query parameter will be passed in if the seller only wants to see the product's offers on a specific eBay marketplace.<br><br><span class="tablenote"><strong>Note:</strong> At this time, the same SKU value can not be offered across multiple… */
		marketplace_id?: string;
		/** The value passed in this query parameter sets the page number to retrieve. Although this field is a string, the value passed in this field should be a integer value equal to or greater than <code>0</code>. The first page of records has a value of <code>0</code>, the second page of records has a… */
		offset?: string;
		/** The seller-defined SKU value is passed in as a query parameter. All offers associated with this product are returned in the response. <br><br><span class="tablenote"><strong>Note:</strong> The same SKU can be offered through an auction and a fixed-price listing concurrently. If this is the case,… */
		sku?: string;
	};
	'offer.publishOffer': {
		/** This path parameter specifies the unique identifier of the offer that is to be published.<br><br>Use the <a href="/api-docs/sell/inventory/resources/offer/methods/getOffers">getOffers</a> method to retrieve offer IDs. */
		offerId: string;
	};
	'offer.publishOfferByInventoryItemGroup': {
		/** This is the unique identifier of the inventory item group. All unpublished offers associated with this inventory item group will be published as a multiple-variation listing if the <strong>publishByInventoryItemGroup</strong> call is successful. The <strong>inventoryItemGroupKey</strong>… */
		inventoryItemGroupKey?: string;
		/** This is the unique identifier of the eBay site on which the multiple-variation listing will be published. The <strong>marketplaceId</strong> enumeration values are found in <strong>MarketplaceEnum</strong>. For implementation help, refer to <a… */
		marketplaceId?: string;
	};
	'offer.update': {
		/** This header sets the natural language that will be used in the field values of the request payload. For example, the value passed in this header should be <code>en-US</code> for English or <code>de-DE</code> for German.<br><br>For more information on the Content-Language header, refer to <a… */
		'content-language'?: string;
		/** This path parameter specifies the unique identifier of the offer being updated.<br><br>Use the <a href="/api-docs/sell/inventory/resources/offer/methods/getOffers">getOffers</a> method to retrieve offer IDs. */
		offerId: string;
		/** This integer value sets the quantity of the inventory item that will be available through the offer. Quantity must be set to <code>1</code> or more in order for the inventory item to be purchasable. This value should not be more than the quantity that is specified for the inventory item record.… */
		availableQuantity?: number;
		/** The unique identifier of the eBay category that the inventory item is/will be listed under. This field is not immediately required for an unpublished offer, but will be required before publishing the offer. Sellers can use the <a… */
		categoryId?: string;
		/** This container is used if the seller wishes to update a published or unpublished offer with a charitable organization that will receive a percentage of sale proceeds for each sale generated by the eBay listing. This container consists of the <strong>charityId</strong> field to identify the… */
		charity?: EbayInventoryCharityInput;
		/** This container is used to provide the eco-participation fee for a product. Use the <a href="/api-docs/sell/metadata/resources/marketplace/methods/getExtendedProducerResponsibilityPolicies" >getExtendedProducerResponsibilityPolicies</a> method of the <strong>Sell Metadata API</strong> to retrieve… */
		extendedProducerResponsibility?: EbayInventoryExtendedProducerResponsibilityInput;
		/** This field is included and set to <code>true</code> if the seller wishes to update a published or unpublished offer with the private listing feature. Alternatively, the seller could also remove the private listing feature (if already set for a published or unpublished offer) by including this… */
		hideBuyerDetails?: boolean;
		/** This field indicates whether or not eBay product catalog details are applied to a listing. A value of <code>true</code> indicates the listing corresponds to the eBay product associated with the provided product identifier. The product identifier is provided in… */
		includeCatalogProductDetails?: boolean;
		/** The text in this field is (published offers), or will become (unpublished offers) the description of the eBay listing. This field is not immediately required for an unpublished offer, but will be required before publishing the offer. Note that if the <strong>listingDescription</strong> field was… */
		listingDescription?: string;
		/** This field indicates the number of days that the listing will be active. For fixed-price listings, this value must be set to <code>GTC</code>, but auction listings support different listing durations.<br><br>The GTC (Good 'Til Cancelled) listings are automatically renewed each calendar month… */
		listingDuration?: string;
		/** This container sets listing policies that will be used to construct the listing. Listing policies include business policies, custom listing policies, and fields that override shipping costs, enable eBay Plus eligibility, or enable the Best Offer feature. This container is not initially required… */
		listingPolicies?: EbayInventoryListingPoliciesInput;
		/** This field can be used with an unpublished offer if the seller wants to specify a time in the future that the listing will become active on eBay. The timestamp supplied in this field should be in UTC format, and it should be far enough in the future so that the seller will have enough time to… */
		listingStartDate?: string;
		/** This field is only applicable if the listing is a lot listing. A lot listing is a listing that has multiple quantity of the same item, such as four identical tires being sold as a single offer, or it can be a mixed lot of similar items, such as used clothing items or an assortment of baseball… */
		lotSize?: number;
		/** The unique identifier of a merchant's inventory location (where the inventory item in the offer is located).<br><br>To get more information about inventory locations, the <a href="/api-docs/sell/inventory/resources/location/methods/getInventoryLocations" target="_blank">getInventoryLocations</a>… */
		merchantLocationKey?: string;
		/** This container shows the listing price for the product offer, and if applicable, the settings for the Minimum Advertised Price and Strikethrough Pricing features. The Minimum Advertised Price feature is only available on the US site. Strikethrough Pricing is available on the US, eBay Motors, UK,… */
		pricingSummary?: EbayInventoryPricingSummaryInput;
		/** This field is only applicable and set if the seller wishes to set a restriction on the purchase quantity per seller. If this field is set by the seller for the offer, then each distinct buyer may purchase up to, but not exceeding the quantity specified for this field. So, if this field's value… */
		quantityLimitPerBuyer?: number;
		/** This container is used by the seller to provide regulatory information. */
		regulatory?: EbayInventoryRegulatoryInput;
		/** The unique identifier for a secondary category. This field is applicable if the seller decides to list the item under two categories. Sellers can use the <a href="/api-docs/commerce/taxonomy/resources/category_tree/methods/getCategorySuggestions" target="_blank">getCategorySuggestions</a> method… */
		secondaryCategoryId?: string;
		/** This container is used if the seller would like to place the inventory item into one or two store categories that the seller has set up for their eBay store. The string value(s) passed in to this container will be the full path(s) to the store categories, as shown below:<br>… */
		storeCategoryNames?: Array<string>;
		/** This container is only applicable and used if a sales tax table, a Value-Added Tax (VAT) rate, or a tax exception category code will be applied to the offer. Only Business Sellers can apply VAT to their listings. It is possible that the <strong>applyTax</strong> field will be included with a… */
		tax?: EbayInventoryTaxInput;
	};
	'offer.withdrawOffer': {
		/** This path parameter specifies the unique identifier of the offer that is to be withdrawn.<br><br>Use the <a href="/api-docs/sell/inventory/resources/offer/methods/getOffers">getOffers</a> method to retrieve offer IDs. */
		offerId: string;
	};
	'offer.withdrawOfferByInventoryItemGroup': {
		/** This is the unique identifier of the inventory item group. This identifier is automatically generated by eBay once an inventory item group is created.<br><br>To retrieve an <strong>inventoryItemGroupKey</strong> value, you can use the <a… */
		inventoryItemGroupKey?: string;
		/** This is the unique identifier of the eBay site for which the offer will be made available. See <b>MarketplaceEnum</b> for supported values. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/inventory/types/slr:MarketplaceEnum'>eBay API documentation</a> */
		marketplaceId?: string;
	};
	'orders.createShippingFulfillment': {
		/** This path parameter is used to specify the unique identifier of the order associated with the shipping fulfillment being created.<br><br> Use the <a href="/api-docs/sell/fulfillment/resources/order/methods/getOrders" target="_blank ">getOrders</a> method to retrieve order IDs. */
		orderId: string;
		/** This array contains a list of or more line items and the quantity that will be shipped in the same package. */
		lineItems?: Array<EbayFulfillmentLineItemReferenceInput>;
		/** This is the actual date and time that the fulfillment package was shipped. This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. The seller should use the actual date/time that the package was shipped, but if this field is omitted, it will default… */
		shippedDate?: string;
		/** The unique identifier of the shipping carrier being used to ship the line item(s). Technically, the <strong>shippingCarrierCode</strong> and <strong>trackingNumber</strong> fields are optional, but generally these fields will be provided if the shipping carrier and tracking number are known.… */
		shippingCarrierCode?: string;
		/** The tracking number provided by the shipping carrier for this fulfillment. The seller should be careful that this tracking number is accurate since the buyer will use this tracking number to track shipment, and eBay has no way to verify the accuracy of this number.<br><br>This field and the… */
		trackingNumber?: string;
	};
	'orders.get': {
		/** This parameter lets you control what is returned in the response.<br><br><span class="tablenote"><b>Note:</b> The only presently supported value is <code>TAX_BREAKDOWN</code>. This field group adds addition fields to the response that return a breakdown of taxes and fees.</span> */
		fieldGroups?: string;
		/** This path parameter is used to specify the unique identifier of the order being retrieved.<br><br> Use the <a href="/api-docs/sell/fulfillment/resources/order/methods/getOrders" target="_blank ">getOrders</a> method to retrieve order IDs. Order ID values are also shown in My eBay/Seller… */
		orderId: string;
	};
	'orders.getShippingFulfillment': {
		/** This path parameter is used to specify the unique identifier of the shipping fulfillment being retrieved.<br><br>Use the <a href="/api-docs/sell/fulfillment/resources/order/shipping_fulfillment/methods/getShippingFulfillments" target="_blank ">getShippingFulfillments</a> method to retrieved… */
		fulfillmentId: string;
		/** This path parameter is used to specify the unique identifier of the order associated with the shipping fulfillment being retrieved.<br><br> Use the <a href="/api-docs/sell/fulfillment/resources/order/methods/getOrders" target="_blank ">getOrders</a> method to retrieve order IDs. Order ID values… */
		orderId: string;
	};
	'orders.getShippingFulfillments': {
		/** This path parameter is used to specify the unique identifier of the order associated with the shipping fulfillments being retrieved.<br><br>Use the <a href="/api-docs/sell/fulfillment/resources/order/methods/getOrders" target="_blank ">getOrders</a> method to retrieve order IDs. Order ID values… */
		orderId: string;
	};
	'orders.issueRefund': {
		/** This path parameter is used to specify the unique identifier of the order associated with a refund.<br><br>Use the <a href="/api-docs/sell/fulfillment/resources/order/methods/getOrders" target="_blank ">getOrders</a> method to retrieve order IDs. */
		order_id: string;
		/** The enumeration value passed into this field indicates the reason for the refund. One of the defined enumeration values in the <b>ReasonForRefundEnum</b> type must be used.<br><br>This field is required, and it is highly recommended that sellers use the correct refund reason, especially in the… */
		reasonForRefund?: string;
		/** This free-text field allows the seller to clarify why the refund is being issued to the buyer.<br><br><b>Max Length</b>: 100 */
		comment?: string;
		/** The <b>refundItems</b> array is only required if the seller is issuing a refund for one or more individual order line items in a multiple line item order. Otherwise, the seller just uses the <b>orderLevelRefundAmount</b> container to specify the amount of the refund for the entire order. */
		refundItems?: Array<EbayFulfillmentRefundItemInput>;
		/** This container is used to specify the amount of the refund for the entire order. If a seller wants to issue a refund for an individual line item within a multiple line item order, the seller would use the <b>refundItems</b> array instead. */
		orderLevelRefundAmount?: EbayFulfillmentSimpleAmountInput;
	};
	'orders.list': {
		/** This parameter lets you control what is returned in the response.<br><br><span class="tablenote"><b>Note:</b> The only presently supported value is <code>TAX_BREAKDOWN</code>. This field group adds addition fields to the response that return a breakdown of taxes and fees.</span> */
		fieldGroups?: string;
		/** One or more comma-separated criteria for narrowing down the collection of orders returned by this call. These criteria correspond to specific fields in the response payload. Multiple filter criteria combine to further restrict the results. <br><br><span class="tablenote"><strong>Note:</strong>… */
		filter?: string;
		/** The number of orders to return per page of the result set. Use this parameter in conjunction with the <b>offset</b> parameter to control the pagination of the output. <br><br>For example, if <b>offset</b> is set to <code>10</code> and <b>limit</b> is set to <code>10</code>, the call retrieves… */
		limit?: string;
		/** Specifies the number of orders to skip in the result set before returning the first order in the paginated response. <p>Combine <b>offset</b> with the <b>limit</b> query parameter to control the items returned in the response. For example, if you supply an <b>offset</b> of <code>0</code> and a… */
		offset?: string;
		/** A comma-separated list of the unique identifiers of the orders to retrieve (maximum 50). If one or more order ID values are specified through the <b>orderIds</b> query parameter, all other query parameters will be ignored.<br><br><span class="tablenote"><strong>Note:</strong> <b>getOrders</b>… */
		orderIds?: string;
	};
	'paymentDispute.acceptPaymentDispute': {
		/** This parameter is used to specify the unique identifier of the payment dispute being accepted. <br><br> Use the <a href="/api-docs/sell/fulfillment/resources/payment_dispute/methods/getPaymentDisputeSummaries" target="_blank ">getPaymentDisputeSummaries</a> method to retrieve payment dispute IDs. */
		payment_dispute_id: string;
		/** This container is used if the seller wishes to provide a return address to the buyer. This container should be used if the seller is requesting that the buyer return the item. */
		returnAddress?: EbayFulfillmentReturnAddressInput;
		/** This integer value indicates the revision number of the payment dispute. This field is required. The current <strong>revision</strong> number for a payment dispute can be retrieved with the <strong>getPaymentDispute</strong> method. Each time an action is taken against a payment dispute, this… */
		revision?: number;
	};
	'paymentDispute.addEvidence': {
		/** This parameter is used to specify the unique identifier of the contested payment dispute for which the seller wishes to add evidence files. <br><br> Use the <a href="/api-docs/sell/fulfillment/resources/payment_dispute/methods/getPaymentDisputeSummaries" target="_blank… */
		payment_dispute_id: string;
		/** This field is used to indicate the type of evidence being provided through one or more evidence files. All evidence files (if more than one) should be associated with the evidence type passed in this field.<br><br>See the <a href="/api-docs/sell/fulfillment/types/api:EvidenceTypeEnum"… */
		evidenceType?: string;
		/** This array is used to specify one or more evidence files that will become part of a new evidence set associated with a payment dispute. At least one evidence file must be specified in the <strong>files</strong> array. */
		files?: Array<EbayFulfillmentFileEvidenceInput>;
		/** This array identifies the order line item(s) for which the evidence file(s) will be applicable.<br><Br>These values are returned under the <strong>evidenceRequests.lineItems</strong> array in the <a href="/api-docs/sell/fulfillment/resources/payment_dispute/methods/getPaymentDispute"… */
		lineItems?: Array<EbayFulfillmentOrderLineItemsInput>;
	};
	'paymentDispute.contestPaymentDispute': {
		/** This parameter is used to specify the unique identifier of the payment dispute being contested. <br><br> Use the <a href="/api-docs/sell/fulfillment/resources/payment_dispute/methods/getPaymentDisputeSummaries" target="_blank ">getPaymentDisputeSummaries</a> method to retrieve payment dispute IDs. */
		payment_dispute_id: string;
		/** This field shows information that the seller provides about the dispute, such as the basis for the dispute, any relevant evidence, tracking numbers, and so forth.<br><br><b>Max Length:</b> 1000 characters. */
		note?: string;
		/** This container is needed if the seller is requesting that the buyer return the item. If this container is used, all relevant fields must be included, including <strong>fullName</strong> and <strong>primaryPhone</strong>.<br><br><span class="tablenote"><b>Note:</b> If the <a href… */
		returnAddress?: EbayFulfillmentReturnAddressInput;
		/** This integer value indicates the revision number of the payment dispute. This field is required. The current <strong>revision</strong> number for a payment dispute can be retrieved with the <strong>getPaymentDispute</strong> method. Each time an action is taken against a payment dispute, this… */
		revision?: number;
	};
	'paymentDispute.fetchEvidenceContent': {
		/** This path parameter is used to specify the unique identifier of the payment dispute associated with the evidence file being retrieved.<br><br> Use the <a href="/api-docs/sell/fulfillment/resources/payment_dispute/methods/getPaymentDisputeSummaries" target="_blank ">getPaymentDisputeSummaries</a>… */
		payment_dispute_id: string;
		/** This query parameter is used to specify the unique identifier of the evidential file set.<br><br>The identifier of an evidential file set for a payment dispute is returned under the <strong>evidence</strong> array in the <a… */
		evidence_id: string;
		/** This query parameter is used to specify the unique identifier of an evidential file. This file must belong to the evidential file set identified through the <strong>evidence_id</strong> query parameter.<br><br>The identifier of each evidential file is returned under the… */
		file_id: string;
	};
	'paymentDispute.get': {
		/** This parameter is used to specify the unique identifier of the payment dispute being retrieved.<br><br> Use the <a href="/api-docs/sell/fulfillment/resources/payment_dispute/methods/getPaymentDisputeSummaries" target="_blank ">getPaymentDisputeSummaries</a> method to retrieve payment dispute IDs. */
		payment_dispute_id: string;
	};
	'paymentDispute.getActivities': {
		/** This parameter is used to specify the unique identifier of the payment dispute associated with the activity log being retrieved.<br><br> Use the <a href="/api-docs/sell/fulfillment/resources/payment_dispute/methods/getPaymentDisputeSummaries" target="_blank ">getPaymentDisputeSummaries</a>… */
		payment_dispute_id: string;
	};
	'paymentDispute.updateEvidence': {
		/** This parameter is used to specify the unique identifier of the contested payment dispute for which the user plans to update the evidence set.<br><br> Use the <a href="/api-docs/sell/fulfillment/resources/payment_dispute/methods/getPaymentDisputeSummaries" target="_blank… */
		payment_dispute_id: string;
		/** The unique identifier of the evidence set that is being updated with new evidence files.<br><br> This ID is returned under the <strong>evidence</strong> array in the <a href="/api-docs/sell/fulfillment/resources/payment_dispute/methods/getPaymentDispute" target="_blank ">getPaymentDispute</a>… */
		evidenceId?: string;
		/** This field is used to indicate the type of evidence being provided through one or more evidence files. All evidence files (if more than one) should be associated with the evidence type passed in this field.<br><br>See the <a href="/api-docs/sell/fulfillment/types/api:EvidenceTypeEnum"… */
		evidenceType?: string;
		/** This array is used to specify one or more evidence files that will be added to the evidence set associated with a payment dispute. At least one evidence file must be specified in the <strong>files</strong> array.<br><br> The unique identifier of an evidence file is returned in the response… */
		files?: Array<EbayFulfillmentFileEvidenceInput>;
		/** This required array identifies the order line item(s) for which the evidence file(s) will be applicable. <br><Br>These values are returned under the <strong>evidenceRequests.lineItems</strong> array in the <a href="/api-docs/sell/fulfillment/resources/payment_dispute/methods/getPaymentDispute"… */
		lineItems?: Array<EbayFulfillmentOrderLineItemsInput>;
	};
	'paymentDispute.uploadEvidenceFile': {
		/** This parameter is used to specify the unique identifier of the contested payment dispute for which the user intends to upload an evidence file.<br><br> Use the <a href="/api-docs/sell/fulfillment/resources/payment_dispute/methods/getPaymentDisputeSummaries" target="_blank… */
		payment_dispute_id: string;
	};
	'paymentDisputeSummary.list': {
		/** This filter is used if the seller wishes to retrieve one or more payment disputes filed against a specific order. It is possible that there can be more than one dispute filed against an order if the order has multiple line items. If this filter is used, any other filters are ignored.<br><br>Use… */
		order_id?: string;
		/** This filter is used if the seller wishes to retrieve one or more payment disputes opened by a specific buyer. The string that is passed in to this query parameter is the eBay user ID of the buyer. */
		buyer_username?: string;
		/** The <b>open_date_from</b> and/or <b>open_date_to</b> date filters are used if the seller wishes to retrieve payment disputes opened within a specific date range. A maximum date range that may be set with the <b>open_date_from</b> and/or <b>open_date_to</b> filters is 90 days. These date filters… */
		open_date_from?: string;
		/** The <b>open_date_from</b> and/or <b>open_date_to</b> date filters are used if the seller wishes to retrieve payment disputes opened within a specific date range. A maximum date range that may be set with the <b>open_date_from</b> and/or <b>open_date_to</b> filters is 90 days. These date filters… */
		open_date_to?: string;
		/** This filter is used if the seller wishes to only retrieve payment disputes in one or more specific states. To filter by more than one status value, a separate <b>payment_dispute_status</b> filter must be used for each value, as shown… */
		payment_dispute_status?: string;
		/** The value passed in this query parameter sets the maximum number of payment disputes to return per page of data. The value passed in this field should be an integer from 1 to 200. If this query parameter is not set, up to 200 records will be returned on each page of results.<br><br><b>Min</b>:… */
		limit?: string;
		/** This field is used to specify the number of records to skip in the result set before returning the first payment dispute in the paginated response. A zero-based index is used, so if you set the <b>offset</b> value to <code>0</code> (default value), the first payment dispute in the result set… */
		offset?: string;
	};
	'paymentPolicy.create': {
		/** This container is used to specify whether the payment business policy applies to motor vehicle listings, or if it applies to non-motor vehicle listings. */
		categoryTypes?: Array<EbayAccountCategoryTypeInput>;
		/** This container is used if the seller wants to require an initial deposit on a motor vehicle listing. In this container, the seller sets the deposit amount and the due date for the deposit.<br><br>Because eBay controls all electronic payment methods, sellers do not need to specify a payment… */
		deposit?: EbayAccountDepositInput;
		/** A seller-defined description of the payment business policy. This description is only for the seller's use, and is not exposed on any eBay pages. <br><br><b>Max length</b>: 250 */
		description?: string;
		/** This container is used to specify the number of days that a buyer has to make their full payment to the seller and close the remaining balance on a motor vehicle transaction. This container must be specified for motor vehicles listings. <br><br>The period starts when the buyer commits to buy.… */
		fullPaymentDueIn?: EbayAccountTimeDurationInput;
		/** This field should be included and set to <code>true</code> if the seller wants to require immediate payment from the buyer for: <ul><li>A fixed-price item</li><li>An auction item where the buyer is using the 'Buy it Now' option</li><li>A deposit for a motor vehicle… */
		immediatePay?: boolean;
		/** The ID of the eBay marketplace to which this payment business policy applies. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/ba:MarketplaceIdEnum'>eBay API documentation</a> */
		marketplaceId?: string;
		/** A seller-defined name for this payment business policy. Names must be unique for policies assigned to the same marketplace.<br><br><b>Max length:</b> 64 */
		name?: string;
		/** <p class="tablenote"><b>Note:</b> DO NOT USE THIS FIELD. Payment instructions are no longer supported by payment business policies.</p>A free-form string field that allows sellers to add detailed payment instructions to their listings. */
		paymentInstructions?: string;
		/** <p class="tablenote"><b>Note:</b> This field applies only when the seller needs to specify one or more offline payment methods. eBay now manages the electronic payment options available to buyers to pay for the item.</p>This array is used to specify one or more offline payment methods that will… */
		paymentMethods?: Array<EbayAccountPaymentMethodInput>;
	};
	'paymentPolicy.delete': {
		/** This path parameter specifies the unique identifier of the payment policy you want to delete.<br><br> This ID can be retrieved for a payment policy by using the <a href="/api-docs/sell/account/resources/payment_policy/methods/getPaymentPolicies" target="_blank ">getPaymentPolices</a> method. */
		payment_policy_id: string;
	};
	'paymentPolicy.get': {
		/** This path parameter specifies the ID of the payment policy you want to retrieve. <br><br> This ID can be retrieved for a payment policy by using the <a href="/api-docs/sell/account/resources/payment_policy/methods/getPaymentPolicies" target="_blank ">getPaymentPolices</a> method. */
		payment_policy_id: string;
	};
	'paymentPolicy.getPaymentPolicyByName': {
		/** Get the correct policy for a marketplace that supports multiple locales using the <code>Content-Language</code> request header. For example, get a policy for the French locale of the Canadian marketplace by specifying <code>fr-CA</code> for the <code>Content-Language</code> header. Likewise,… */
		'content-language'?: string;
		/** This query parameter specifies the eBay marketplace of the policy you want to retrieve. For implementation help, refer to eBay API documentation at https://developer.ebay.com/api-docs/sell/account/types/ba:MarketplaceIdEnum */
		marketplace_id: string;
		/** This query parameter specifies the seller-defined name of the payment policy you want to retrieve.<br><br> This value can be retrieved for a payment policy by using the <a href="/api-docs/sell/account/resources/payment_policy/methods/getPaymentPolicies" target="_blank ">getPaymentPolicies</a>… */
		name: string;
	};
	'paymentPolicy.list': {
		/** This query parameter specifies the eBay marketplace of the policies you want to retrieve. For implementation help, refer to eBay API documentation at https://developer.ebay.com/api-docs/sell/account/types/ba:MarketplaceIdEnum */
		marketplace_id: string;
		/** Get the correct policies for a marketplace that supports multiple locales using the <code>Content-Language</code> request header. For example, get the policies for the French locale of the Canadian marketplace by specifying <code>fr-CA</code> for the <code>Content-Language</code> header.… */
		'content-language'?: string;
	};
	'paymentPolicy.update': {
		/** This path parameter specifies the ID of the payment policy you want to update. <br><br> This ID can be retrieved for a payment policy by using the <a href="/api-docs/sell/account/resources/payment_policy/methods/getPaymentPolicies" target="_blank ">getPaymentPolices</a> method. */
		payment_policy_id: string;
		/** This container is used to specify whether the payment business policy applies to motor vehicle listings, or if it applies to non-motor vehicle listings. */
		categoryTypes?: Array<EbayAccountCategoryTypeInput>;
		/** This container is used if the seller wants to require an initial deposit on a motor vehicle listing. In this container, the seller sets the deposit amount and the due date for the deposit.<br><br>Because eBay controls all electronic payment methods, sellers do not need to specify a payment… */
		deposit?: EbayAccountDepositInput;
		/** A seller-defined description of the payment business policy. This description is only for the seller's use, and is not exposed on any eBay pages. <br><br><b>Max length</b>: 250 */
		description?: string;
		/** This container is used to specify the number of days that a buyer has to make their full payment to the seller and close the remaining balance on a motor vehicle transaction. This container must be specified for motor vehicles listings. <br><br>The period starts when the buyer commits to buy.… */
		fullPaymentDueIn?: EbayAccountTimeDurationInput;
		/** This field should be included and set to <code>true</code> if the seller wants to require immediate payment from the buyer for: <ul><li>A fixed-price item</li><li>An auction item where the buyer is using the 'Buy it Now' option</li><li>A deposit for a motor vehicle… */
		immediatePay?: boolean;
		/** The ID of the eBay marketplace to which this payment business policy applies. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/ba:MarketplaceIdEnum'>eBay API documentation</a> */
		marketplaceId?: string;
		/** A seller-defined name for this payment business policy. Names must be unique for policies assigned to the same marketplace.<br><br><b>Max length:</b> 64 */
		name?: string;
		/** <p class="tablenote"><b>Note:</b> DO NOT USE THIS FIELD. Payment instructions are no longer supported by payment business policies.</p>A free-form string field that allows sellers to add detailed payment instructions to their listings. */
		paymentInstructions?: string;
		/** <p class="tablenote"><b>Note:</b> This field applies only when the seller needs to specify one or more offline payment methods. eBay now manages the electronic payment options available to buyers to pay for the item.</p>This array is used to specify one or more offline payment methods that will… */
		paymentMethods?: Array<EbayAccountPaymentMethodInput>;
	};
	'paymentsProgram.get': {
		/** This path parameter specifies the eBay marketplace of the payments program for which you want to retrieve the seller's status. */
		marketplace_id: string;
		/** This path parameter specifies the payments program whose status is returned by the call. */
		payments_program_type: string;
	};
	'paymentsProgram.getPaymentsProgramOnboarding': {
		/** The eBay marketplace ID associated with the onboarding status to retrieve. */
		marketplace_id: string;
		/** The type of payments program whose status is returned by the method. */
		payments_program_type: string;
	};
	'privilege.list': Record<string, never>;
	'program.getOptedInPrograms': Record<string, never>;
	'program.optInToProgram': {
		/** The seller program to opt in to when part of an <b>optInToProgram</b> request, or out of when part of an <b>optOutOfProgram</b> request. When returned in an <b>getOptedInPrograms</b> response, a separate <b>programType</b> field is returned for each seller program that the seller is opted in to.… */
		programType?: string;
	};
	'program.optOutOfProgram': {
		/** The seller program to opt in to when part of an <b>optInToProgram</b> request, or out of when part of an <b>optOutOfProgram</b> request. When returned in an <b>getOptedInPrograms</b> response, a separate <b>programType</b> field is returned for each seller program that the seller is opted in to.… */
		programType?: string;
	};
	'promotion.getListingSet': {
		/** Specifies the maximum number of discounts returned on a page from the result set. <br><br><b>Default:</b> 200<br><b>Maximum:</b> 200 */
		limit?: string;
		/** Specifies the number of discounts to skip in the result set before returning the first discount in the paginated response. <p>Combine <b>offset</b> with the <b>limit</b> query parameter to control the items returned in the response. For example, if you supply an <b>offset</b> of <code>0</code>… */
		offset?: string;
		/** This path parameter takes a concatenation of the ID of the discount associated with the listing set plus the marketplace ID on which the discount is hosted. Concatenate the two values by separating them with an "at sign" (<b>@</b>). <br><br>The ID of the discount (<b>promotionId</b>) is a unique… */
		promotion_id: string;
		/** Reserved for future use. */
		q?: string;
		/** Specifies the order in which to sort the associated listings in the response. If you precede the supplied value with a dash, the response is sorted in reverse order. <br><br><b>Example:</b> <br>&nbsp;&nbsp;&nbsp;<code>sort=PRICE</code> - Sorts the associated listings by their current price in… */
		sort?: string;
		/** This query parameter applies only to markdown discounts. It filters the response based on the indicated status of the discount.<br><br><span class="tablenote"><b>Note:</b> Currently, the only supported value for this parameter is <code>MARKED_DOWN</code>, which indicates active markdown… */
		status?: string;
	};
	'promotion.list': {
		/** Specifies the maximum number of discounts returned on a page from the result set. <br><br><b>Default:</b> 200 <br><b>Maximum:</b> 200 */
		limit?: string;
		/** This parameter specifies eBay marketplace ID of the site where the discount is hosted.<br><br>See <a href="/api-docs/sell/marketing/types/ba:MarketplaceIdEnum">MarketplaceIdEnum</a> for supported Marketplace ID values. */
		marketplace_id: string;
		/** Specifies the number of discounts to skip in the result set before returning the first discount in the paginated response. <p>Combine <b>offset</b> with the <b>limit</b> query parameter to control the items returned in the response. For example, if you supply an <b>offset</b> of <code>0</code>… */
		offset?: string;
		/** This parameter specifies the discount state by which you want to filter the results. The response contains only those discounts that match the state you specify. <br><br>See <a href="/api-docs/sell/marketing/types/sme:PromotionStatusEnum" target="_blank">PromotionStatusEnum</a> for supported… */
		promotion_status?: string;
		/** This parameter specifies the campaign discounts type by which you want to filter the results.<br><br>See <a href="/api-docs/sell/marketing/types/sme:PromotionTypeEnum" target="_blank">PromotionTypeEnum</a> for supported values. */
		promotion_type?: string;
		/** A string consisting of one or more <i>keywords</i>. eBay filters the response by returning only the discounts that contain the supplied keywords in the title. <br><br><b>Example:</b> "iPhone" or "Harry Potter." <br><br>Commas that separate keywords are ignored. For example, a keyword string of… */
		q?: string;
		/** Specifies the order for how to sort the response. If you precede the supplied value with a dash, the response is sorted in reverse order. <br><br><b>Example:</b> <br>&nbsp;&nbsp;&nbsp;<code>sort=END_DATE</code> &nbsp; Sorts the discounts in the response by their end dates in ascending order… */
		sort?: string;
	};
	'promotion.pausePromotion': {
		/** This path parameter takes a concatenation of the ID of the active discount being paused plus the marketplace ID on which the discount is hosted. Concatenate the two values by separating them with an "at sign" (<b>@</b>). <br><br>The ID of the discount (<b>promotionId</b>) is a unique… */
		promotion_id: string;
	};
	'promotion.resumePromotion': {
		/** This path parameter takes a concatenation of the ID of the paused discount being resumed with the listing set plus the marketplace ID on which the discount is hosted. Concatenate the two values by separating them with an "at sign" (<b>@</b>). <br><br>The ID of the discount (<b>promotionId</b>)… */
		promotion_id: string;
	};
	'promotionReport.list': {
		/** Specifies the maximum number of discounts returned on a page from the result set. <br><br><b>Default:</b> 200 <br><b>Maximum:</b> 200 */
		limit?: string;
		/** This parameter specifies the eBay marketplace ID of the site for which you want the discounts report.<br><br>See <a href="/api-docs/sell/marketing/types/ba:MarketplaceIdEnum">MarketplaceIdEnum</a> for supported Marketplace ID values. */
		marketplace_id: string;
		/** Specifies the number of discounts to skip in the result set before returning the first discount in the paginated response. <p>Combine <b>offset</b> with the <b>limit</b> query parameter to control the items returned in the response. For example, if you supply an <b>offset</b> of <code>0</code>… */
		offset?: string;
		/** This parameter specifies the discount state by which you want to filter the results. <br><br>See <a href="/api-docs/sell/marketing/types/sme:PromotionStatusEnum" target="_blank">PromotionStatusEnum</a> for supported values.<br><br><b>Maximum number of input values:</b> 1 */
		promotion_status?: string;
		/** This parameter specifies the campaign discount type by which you want to filter the results.<br><br>See <a href="/api-docs/sell/marketing/types/sme:PromotionTypeEnum" target="_blank">PromotionTypeEnum</a> for supported values. */
		promotion_type?: string;
		/** A string consisting of one or more <i>keywords</i>. eBay filters the response by returning only the discounts that contain the supplied keywords in the discount title. <br><br><b>Example:</b> "iPhone" or "Harry Potter." <br><br>Commas that separate keywords are ignored. For example, a keyword… */
		q?: string;
	};
	'promotionSummaryReport.get': {
		/** This parameter specifies the eBay marketplace ID of the site for which you want a discount summary report.<br><br>See <a href="/api-docs/sell/marketing/types/ba:MarketplaceIdEnum">MarketplaceIdEnum</a> for supported Marketplace ID values. */
		marketplace_id: string;
	};
	'rateTable.list': {
		/** This query parameter specifies the two-letter <a href="https://www.iso.org/iso-3166-country-codes.html " title="https://www.iso.org " target="_blank">ISO 3166</a> code of country for which you want shipping rate table information. If you do not specify a country code, the request returns all of… */
		country_code?: string;
	};
	'returnPolicy.create': {
		/** This container indicates which category group that the return policy applies to.<br><br><span class="tablenote"><b>Note</b>: Return business policies are not applicable to motor vehicle listings, so the <b>categoryTypes.name</b> value must be set to <code>ALL_EXCLUDING_MOTORS_VEHICLES</code> for… */
		categoryTypes?: Array<EbayAccountCategoryTypeInput>;
		/** A seller-defined description of the return business policy. This description is only for the seller's use, and is not exposed on any eBay pages. <br><br><b>Max length</b>: 250 */
		description?: string;
		/** <p class="tablenote"><span style="color: #dd1e31;"><b>Important!</b></span> This field is deprecated, since eBay no longer supports extended holiday returns. Any value supplied in this field is neither read nor returned.</p> */
		extendedHolidayReturnsOffered?: boolean;
		/** This container is used by the seller to specify a separate international return policy. If a separate international return policy is not defined by a seller, all of the domestic return policy settings will also apply to international orders. */
		internationalOverride?: EbayAccountInternationalReturnOverrideTypeInput;
		/** The ID of the eBay marketplace to which this return business policy applies. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/ba:MarketplaceIdEnum'>eBay API documentation</a> */
		marketplaceId?: string;
		/** A seller-defined name for this return business policy. Names must be unique for policies assigned to the same marketplace. <br><br><b>Max length</b>: 64 */
		name?: string;
		/** This field sets the refund method to use for returned items. Its value defaults to <code>MONEY_BACK</code> if omitted, so this field is only needed for <b>Buy online, Pickup in Store</b> or <b>Click and Collect</b> items where the seller is willing to offer merchandise credit as an additional… */
		refundMethod?: string;
		/** <p class="tablenote"><span style="color: #dd1e31;"><b>Important!</b></span> This field is deprecated, since eBay no longer allows sellers to charge a restocking fee for buyer remorse returns. If this field is included, it is ignored.</p> */
		restockingFeePercentage?: string;
		/** This text-based field provides more details on seller-specified return instructions. <br><p class="tablenote"><span style="color: #dd1e31;"><b>Important!</b></span> This field is no longer supported on many eBay marketplaces. To see if a marketplace and eBay category does support this field,… */
		returnInstructions?: string;
		/** This field can be used if the seller is willing and able to offer a replacement item as an alternative to 'Money Back'. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/api:ReturnMethodEnum'>eBay API documentation</a> */
		returnMethod?: string;
		/** This container is used to specify the number of days that the buyer has to return an item. The return period begins when the item is marked "delivered" at the buyer's specified ship-to location. <br><br>You must set the value to one that's accepted by the marketplace and category where the item… */
		returnPeriod?: EbayAccountTimeDurationInput;
		/** If set to <code>true</code>, the seller accepts returns. If set to <code>false</code>, the seller does not accept returns.<br><p><span class="tablenote"><strong>Note:</strong>Top-Rated sellers must accept item returns and the <b>handlingTime</b> should be set to zero days or one day for a… */
		returnsAccepted?: boolean;
		/** This field indicates who is responsible for paying for the shipping charges for returned items. The field can be set to either <code>BUYER</code> or <code>SELLER</code>. <p><span class="tablenote"><span style="color:#004680"><strong>Note: </strong>Eligible Parts & Accessories (P&A) listings… */
		returnShippingCostPayer?: string;
	};
	'returnPolicy.delete': {
		/** This path parameter specifies the unique identifier of the return policy you want to delete.<br><br> This ID can be retrieved for a return policy by using the <a href="/api-docs/sell/account/resources/return_policy/methods/getReturnPolicies" target="_blank ">getReturnPolicies</a> method. */
		return_policy_id: string;
	};
	'returnPolicy.get': {
		/** This path parameter specifies the unique identifier of the return policy you want to retrieve. <br><br> This ID can be retrieved for a return policy by using the <a href="/api-docs/sell/account/resources/return_policy/methods/getReturnPolicies" target="_blank ">getReturnPolicies</a> method. */
		return_policy_id: string;
	};
	'returnPolicy.getReturnPolicyByName': {
		/** Get the correct policy for a marketplace that supports multiple locales using the <code>Content-Language</code> request header. For example, get a policy for the French locale of the Canadian marketplace by specifying <code>fr-CA</code> for the <code>Content-Language</code> header. Likewise,… */
		'content-language'?: string;
		/** This query parameter specifies the ID of the eBay marketplace of the policy you want to retrieve. For implementation help, refer to eBay API documentation at https://developer.ebay.com/api-docs/sell/account/types/ba:MarketplaceIdEnum */
		marketplace_id: string;
		/** This query parameter specifies the seller-defined name of the return policy you want to retrieve.<br><br> This value can be retrieved for a return policy by using the <a href="/api-docs/sell/account/resources/return_policy/methods/getReturnPolicies" target="_blank ">getReturnPolicies</a> method. */
		name: string;
	};
	'returnPolicy.list': {
		/** Get the correct policies for a marketplace that supports multiple locales using the <code>Content-Language</code> request header. For example, get the policies for the French locale of the Canadian marketplace by specifying <code>fr-CA</code> for the <code>Content-Language</code> header.… */
		'content-language'?: string;
		/** This query parameter specifies the ID of the eBay marketplace of the policies you want to retrieve. For implementation help, refer to eBay API documentation at https://developer.ebay.com/api-docs/sell/account/types/ba:MarketplaceIdEnum */
		marketplace_id: string;
	};
	'returnPolicy.update': {
		/** This path parameter specifies the ID of the return policy you want to update. <br><br> This ID can be retrieved for a return policy by using the <a href="/api-docs/sell/account/resources/return_policy/methods/getReturnPolicies" target="_blank ">getReturnPolicies</a> method. */
		return_policy_id: string;
		/** This container indicates which category group that the return policy applies to.<br><br><span class="tablenote"><b>Note</b>: Return business policies are not applicable to motor vehicle listings, so the <b>categoryTypes.name</b> value must be set to <code>ALL_EXCLUDING_MOTORS_VEHICLES</code> for… */
		categoryTypes?: Array<EbayAccountCategoryTypeInput>;
		/** A seller-defined description of the return business policy. This description is only for the seller's use, and is not exposed on any eBay pages. <br><br><b>Max length</b>: 250 */
		description?: string;
		/** <p class="tablenote"><span style="color: #dd1e31;"><b>Important!</b></span> This field is deprecated, since eBay no longer supports extended holiday returns. Any value supplied in this field is neither read nor returned.</p> */
		extendedHolidayReturnsOffered?: boolean;
		/** This container is used by the seller to specify a separate international return policy. If a separate international return policy is not defined by a seller, all of the domestic return policy settings will also apply to international orders. */
		internationalOverride?: EbayAccountInternationalReturnOverrideTypeInput;
		/** The ID of the eBay marketplace to which this return business policy applies. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/ba:MarketplaceIdEnum'>eBay API documentation</a> */
		marketplaceId?: string;
		/** A seller-defined name for this return business policy. Names must be unique for policies assigned to the same marketplace. <br><br><b>Max length</b>: 64 */
		name?: string;
		/** This field sets the refund method to use for returned items. Its value defaults to <code>MONEY_BACK</code> if omitted, so this field is only needed for <b>Buy online, Pickup in Store</b> or <b>Click and Collect</b> items where the seller is willing to offer merchandise credit as an additional… */
		refundMethod?: string;
		/** <p class="tablenote"><span style="color: #dd1e31;"><b>Important!</b></span> This field is deprecated, since eBay no longer allows sellers to charge a restocking fee for buyer remorse returns. If this field is included, it is ignored.</p> */
		restockingFeePercentage?: string;
		/** This text-based field provides more details on seller-specified return instructions. <br><p class="tablenote"><span style="color: #dd1e31;"><b>Important!</b></span> This field is no longer supported on many eBay marketplaces. To see if a marketplace and eBay category does support this field,… */
		returnInstructions?: string;
		/** This field can be used if the seller is willing and able to offer a replacement item as an alternative to 'Money Back'. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/account/types/api:ReturnMethodEnum'>eBay API documentation</a> */
		returnMethod?: string;
		/** This container is used to specify the number of days that the buyer has to return an item. The return period begins when the item is marked "delivered" at the buyer's specified ship-to location. <br><br>You must set the value to one that's accepted by the marketplace and category where the item… */
		returnPeriod?: EbayAccountTimeDurationInput;
		/** If set to <code>true</code>, the seller accepts returns. If set to <code>false</code>, the seller does not accept returns.<br><p><span class="tablenote"><strong>Note:</strong>Top-Rated sellers must accept item returns and the <b>handlingTime</b> should be set to zero days or one day for a… */
		returnsAccepted?: boolean;
		/** This field indicates who is responsible for paying for the shipping charges for returned items. The field can be set to either <code>BUYER</code> or <code>SELLER</code>. <p><span class="tablenote"><span style="color:#004680"><strong>Note: </strong>Eligible Parts & Accessories (P&A) listings… */
		returnShippingCostPayer?: string;
	};
	'salesTax.create': {
		/** This path parameter specifies the two-letter <a href="https://www.iso.org/iso-3166-country-codes.html " title="https://www.iso.org " target="_blank">ISO 3166</a> code for the country for which you want to create a sales tax table entry.<br><br><span class="tablenote"><b>Note:</b> Sales-tax… */
		countryCode: string;
		/** This path parameter specifies the ID of the tax jurisdiction for the table entry to be created.<br><br>Valid jurisdiction IDs can be retrieved using the <a href="/api-docs/sell/metadata/resources/country/methods/getSalesTaxJurisdictions" target="_blank ">getSalesTaxJurisdiction</a> method of the… */
		jurisdictionId: string;
		/** This field is used to set the sales tax rate for the tax jurisdiction set in the call URI. When applicable to an order, this sales tax rate will be applied to sales price. The <b>shippingAndHandlingTaxed</b> value will indicate whether or not sales tax is also applied to shipping and handling… */
		salesTaxPercentage?: string;
		/** This field is set to <code>true</code> if the seller wishes to apply sales tax to shipping and handling charges, and not just the total sales price of the order. Otherwise, this field's value should be set to <code>false</code>. */
		shippingAndHandlingTaxed?: boolean;
	};
	'salesTax.delete': {
		/** This path parameter specifies the two-letter <a href="https://www.iso.org/iso-3166-country-codes.html " title="https://www.iso.org " target="_blank">ISO 3166</a> code for the country whose sales tax table entry you want to delete.<br><br><span class="tablenote"><b>Note:</b> Sales-tax tables are… */
		countryCode: string;
		/** This path parameter specifies the ID of the sales tax jurisdiction whose table entry you want to delete.<br><br>Valid jurisdiction IDs can be retrieved using the <a href="/api-docs/sell/metadata/resources/country/methods/getSalesTaxJurisdictions" target="_blank ">getSalesTaxJurisdiction</a>… */
		jurisdictionId: string;
	};
	'salesTax.get': {
		/** This path parameter specifies the two-letter <a href="https://www.iso.org/iso-3166-country-codes.html " title="https://www.iso.org " target="_blank">ISO 3166</a> code for the country whose sales tax table you want to retrieve.<br><br><span class="tablenote"><b>Note:</b> Sales-tax tables are… */
		countryCode: string;
		/** This path parameter specifies the ID of the sales tax jurisdiction for the tax table entry to be retrieved.<br><br>Valid jurisdiction IDs can be retrieved using the <a href="/api-docs/sell/metadata/resources/country/methods/getSalesTaxJurisdictions" target="_blank ">getSalesTaxJurisdiction</a>… */
		jurisdictionId: string;
	};
	'salesTax.list': {
		/** This path parameter specifies the two-letter <a href="https://www.iso.org/iso-3166-country-codes.html " title="https://www.iso.org " target="_blank">ISO 3166</a> code for the country whose tax table you want to retrieve.<br><br><span class="tablenote"><b>Note:</b> Sales-tax tables are available… */
		country_code: string;
	};
	'sellerStandardsProfile.findSellerStandardsProfiles': Record<string, never>;
	'sellerStandardsProfile.get': {
		/** This path parameter is used to specify the cycle for which metrics and metadata will be retrieved.<br><br>See <a href="/api-docs/sell/analytics/types/ssp:CycleTypeEnum" target="_blank">CycleTypeEnum</a> for a list of supported values. */
		cycle: string;
		/** This path parameter is used to specify the seller standards program for which metrics and metadata will be retrieved. <br><br>See <a href="/api-docs/sell/analytics/types/ssp:ProgramEnum" target="_blank">ProgramEnum</a> for a list of supported values. */
		program: string;
	};
	'shipping.getExcludeShippingLocations': {
		/** This header is required to retrieve metadata for the French Canada, French Belgium, and Dutch Belgium marketplaces.<br><br>Follow the instructions below to retrieve metadata for these three marketplaces:<ul><li><b>French Belgium</b>: Set the <b>marketplace_id</b> path parameter value to… */
		'accept-language'?: string;
		/** This path parameter specifies the eBay marketplace for which excluded shipping locations information is retrieved.<br><br>See <a href="/api-docs/sell/metadata/types/bas:MarketplaceIdEnum" target="_blank">MarketplaceIdEnum</a> for supported eBay marketplace ID values. <p><span… */
		marketplace_id: string;
	};
	'shipping.getHandlingTimes': {
		/** This header is required to retrieve metadata for the French Canada, French Belgium, and Dutch Belgium marketplaces.<br><br>Follow the instructions below to retrieve metadata for these three marketplaces:<ul><li><b>French Belgium</b>: Set the <b>marketplace_id</b> path parameter value to… */
		'accept-language'?: string;
		/** This path parameter specifies the eBay marketplace for which handling times information is retrieved.<br><br>See <a href="/api-docs/sell/metadata/types/bas:MarketplaceIdEnum" target="_blank">MarketplaceIdEnum</a> for supported eBay marketplace ID values. <p><span class="tablenote"><span… */
		marketplace_id: string;
	};
	'shipping.getShippingCarriers': {
		/** This header is required to retrieve metadata for the French Canada, French Belgium, and Dutch Belgium marketplaces.<br><br>Follow the instructions below to retrieve metadata for these three marketplaces:<ul><li><b>French Belgium</b>: Set the <b>marketplace_id</b> path parameter value to… */
		'accept-language'?: string;
		/** This path parameter specifies the eBay marketplace for which shipping carriers information is retrieved.<br><br>See <a href="/api-docs/sell/metadata/types/bas:MarketplaceIdEnum" target="_blank">MarketplaceIdEnum</a> for supported eBay marketplace ID values. <p><span class="tablenote"><span… */
		marketplace_id: string;
	};
	'shipping.getShippingLocations': {
		/** This header is required to retrieve metadata for the French Canada, French Belgium, and Dutch Belgium marketplaces.<br><br>Follow the instructions below to retrieve metadata for these three marketplaces:<ul><li><b>French Belgium</b>: Set the <b>marketplace_id</b> path parameter value to… */
		'accept-language'?: string;
		/** This path parameter specifies the eBay marketplace for which shipping locations information is retrieved.<br><br>See <a href="/api-docs/sell/metadata/types/bas:MarketplaceIdEnum" target="_blank">MarketplaceIdEnum</a> for supported eBay marketplace ID values. <p><span class="tablenote"><span… */
		marketplace_id: string;
	};
	'shipping.getShippingServices': {
		/** This header is required to retrieve metadata for the French Canada, French Belgium, and Dutch Belgium marketplaces.<br><br>Follow the instructions below to retrieve metadata for these three marketplaces:<ul><li><b>French Belgium</b>: Set the <b>marketplace_id</b> path parameter value to… */
		'accept-language'?: string;
		/** This path parameter specifies the eBay marketplace for which shipping services information is retrieved.<br><br>See <a href="/api-docs/sell/metadata/types/bas:MarketplaceIdEnum" target="_blank">MarketplaceIdEnum</a> for supported eBay marketplace ID values. <p><span class="tablenote"><span… */
		marketplace_id: string;
	};
	'subscription.create': {
		/** The unique identifier of the destination endpoint that will receive notifications associated with this subscription. Use the <b>getDestinations</b> method to retrieve destination IDs. */
		destinationId?: string;
		/** The payload associated with the notification topic. Use <b>getTopics</b> or <b>getTopic</b> to get the supported payload for the topic. */
		payload?: EbayNotificationSubscriptionPayloadDetailInput;
		/** Set the status of the subscription to <code>ENABLED</code> or <code>DISABLED</code>. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/commerce/notification/types/api:SubscriptionStatusEnum'>eBay API documentation</a> */
		status?: string;
		/** The unique identifier of the notification topic to subscribe to. Use <b>getTopics</b> to get topic IDs. */
		topicId?: string;
	};
	'subscription.createSubscriptionFilter': {
		/** The unique identifier of the subscription for which a filter will be created. */
		subscription_id: string;
		/** The content of a subscription filter as a valid <a href="https://json-schema.org " target="_blank">JSON Schema Core document</a> (version 2020-12 or later). The <strong>filterSchema</strong> provided must describe the subscription's notification payload such that it supplies valid criteria to… */
		filterSchema?: { [key: string]: Record<string, EbayJsonValue> };
	};
	'subscription.delete': {
		/** The unique identifier of the subscription to delete. Use <b>getSubscriptions</b> to retrieve subscription IDs. */
		subscription_id: string;
	};
	'subscription.deleteSubscriptionFilter': {
		/** The unique identifier of the subscription filter to delete. Filter ID values, if configured for a subscription, will be shown in the <b>subscriptions.filterId</b> field in <b>getSubscription</b> and <b>getSubscription</b> responses. The filter ID value is also returned in the Location response… */
		filter_id: string;
		/** The unique identifier of the subscription associated with the filter to delete. Use <b>getSubscriptions</b> to retrieve subscription IDs. */
		subscription_id: string;
	};
	'subscription.disableSubscription': {
		/** The unique identifier of an enabled subscription that will be disabled. Use <b>getSubscriptions</b> to retrieve subscription IDs. */
		subscription_id: string;
	};
	'subscription.enableSubscription': {
		/** The unique identifier of a disabled subscription that will be enabled. Use <b>getSubscriptions</b> to retrieve subscription IDs. */
		subscription_id: string;
	};
	'subscription.get': {
		/** This field is for future use. */
		limit?: string;
		/** This field is for future use. */
		continuation_token?: string;
	};
	'subscription.getSubscriptionFilter': {
		/** The unique identifier of the subscription filter. Filter ID values, if configured for a subscription, will be shown in the <b>subscriptions.filterId</b> field in <b>getSubscription</b> and <b>getSubscription</b> responses. The filter ID value is also returned in the Location response header when… */
		filter_id: string;
		/** The unique identifier of the subscription associated with the filter. Use <b>getSubscriptions</b> to retrieve subscription IDs. */
		subscription_id: string;
	};
	'subscription.list': {
		/** This string value can be used to return the next page in the result set. The string to use here is returned in the next field of the current page of results. */
		continuation_token?: string;
		/** The maximum number of subscriptions to return per page from the result set.<br><br><b>Min:</b> 10<br><br><b>Max:</b> 100<br><br><b>Default:</b> 20 */
		limit?: string;
	};
	'subscription.testSubscription': {
		/** The unique identifier of the subscription to test. Use <b>getSubscriptions</b> to retrieve subscription IDs. */
		subscription_id: string;
	};
	'subscription.update': {
		/** The unique identifier for the subscription to update. Use <b>getSubscriptions</b> to retrieve subscription IDs. */
		subscription_id: string;
		/** The unique identifier of the destination endpoint that will receive notifications associated with this subscription. Use <b>getDestinations</b> to retrieve destination IDs. */
		destinationId?: string;
		/** The payload associated with this subscription. */
		payload?: EbayNotificationSubscriptionPayloadDetailInput;
		/** Set the status of the subscription being updated to ENABLED or DISABLED. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/commerce/notification/types/api:SubscriptionStatusEnum'>eBay API documentation</a> */
		status?: string;
	};
	'trafficReport.get': {
		/** This query parameter specifies the <i>dimension</i>, or "attribute," that is applied to the report <b>metric</b>. <br><br><b>Valid values:</b> <code>DAY</code> or <code>LISTING</code> <br><br><b>Examples</b> <ul><li>If you specify <code>dimension=DAY</code> and… */
		dimension?: string;
		/** This query parameter refines the information returned in the traffic report. <br><p><span class="tablenote"><b>Note: </b> URL encode all the values you supply in the <b>filter</b> parameter. See <b>URL encoding query parameter values</b> as described in <a… */
		filter?: string;
		/** <a name="metrics"></a>This query parameter specifies the metrics you want covered in the report. <br><p><span class="tablenote"><b>Note: </b> Unlike names for parameters and enumerated values, metric values are not case sensitive.</span></p><b>Valid values:</b><ul> <li><a… */
		metric?: string;
		/** This query parameter sorts the report on the specified metric. <br><br>You can only specify a single metric in the sort parameter and the specified metric must be included in the configuration of the report's <a href="#metrics">metric</a> parameter. <br><br>Sorting is helpful when you want to… */
		sort?: string;
	};
};

export type EbayOperationOutputs = {
	'adCampaign.bulkCreateAdsByInventoryReference':
		| EbayMarketingBulkCreateAdsByInventoryReferenceResponse
		| EbayMarketingError;
	'adCampaign.bulkCreateAdsByListingId':
		| EbayMarketingBulkAdResponse
		| EbayMarketingError;
	'adCampaign.bulkCreateKeyword':
		| EbayMarketingBulkCreateKeywordResponse
		| EbayMarketingError;
	'adCampaign.bulkDeleteAdsByInventoryReference':
		| EbayMarketingBulkDeleteAdsByInventoryReferenceResponse
		| EbayMarketingError;
	'adCampaign.bulkDeleteAdsByListingId':
		| EbayMarketingBulkDeleteAdResponse
		| EbayMarketingError;
	'adCampaign.bulkUpdateAdsBidByInventoryReference':
		| EbayMarketingBulkUpdateAdsByInventoryReferenceResponse
		| EbayMarketingError;
	'adCampaign.bulkUpdateAdsBidByListingId':
		| EbayMarketingBulkAdUpdateResponse
		| EbayMarketingError;
	'adCampaign.bulkUpdateAdsStatus':
		| EbayMarketingBulkAdUpdateStatusResponse
		| EbayMarketingError;
	'adCampaign.bulkUpdateAdsStatusByListingId':
		| EbayMarketingBulkAdUpdateStatusByListingIdResponse
		| EbayMarketingError;
	'adCampaign.bulkUpdateKeyword':
		| EbayMarketingBulkUpdateKeywordResponse
		| EbayMarketingError;
	'adCampaign.cloneCampaign': Record<string, EbayJsonValue> & {
		/** URL of the created eBay resource. */
		location?: string | null;
	};
	'adCampaign.create': Record<string, EbayJsonValue> & {
		/** URL of the created eBay resource. */
		location?: string | null;
	};
	'adCampaign.createAdByListingId': Record<string, EbayJsonValue> & {
		/** URL of the created eBay resource. */
		location?: string | null;
	};
	'adCampaign.createAdGroup': Record<string, EbayJsonValue> & {
		/** URL of the created eBay resource. */
		location?: string | null;
	};
	'adCampaign.createAdsByInventoryReference': EbayMarketingAdReferences;
	'adCampaign.createKeyword': Record<string, EbayJsonValue> & {
		/** URL of the created eBay resource. */
		location?: string | null;
	};
	'adCampaign.delete':
		| EbayMarketingError
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'adCampaign.deleteAd':
		| EbayMarketingError
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'adCampaign.deleteAdsByInventoryReference': EbayMarketingAdIds;
	'adCampaign.endCampaign':
		| EbayMarketingError
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'adCampaign.findCampaignByAdReference': EbayMarketingCampaigns;
	'adCampaign.get': EbayMarketingCampaign;
	'adCampaign.getAd': EbayMarketingAd;
	'adCampaign.getAdGroup': EbayMarketingAdGroup;
	'adCampaign.getAdGroups': EbayMarketingAdGroupPagedCollectionResponse;
	'adCampaign.getAds': EbayMarketingAdPagedCollectionResponse;
	'adCampaign.getAdsByInventoryReference': EbayMarketingAds;
	'adCampaign.getCampaignByName': EbayMarketingCampaign;
	'adCampaign.getKeyword': EbayMarketingKeyword;
	'adCampaign.getKeywords': EbayMarketingKeywordPagedCollectionResponse;
	'adCampaign.list': EbayMarketingCampaignPagedCollectionResponse;
	'adCampaign.pauseCampaign':
		| EbayMarketingError
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'adCampaign.resumeCampaign':
		| EbayMarketingError
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'adCampaign.suggestBids': EbayMarketingTargetedBidsPagedCollection;
	'adCampaign.suggestBudget': EbayMarketingSuggestBudgetResponse;
	'adCampaign.suggestItems': EbayMarketingTargetedAdsPagedCollection;
	'adCampaign.suggestKeywords': EbayMarketingTargetedKeywordsPagedCollection;
	'adCampaign.suggestMaxCpc': EbayMarketingSuggestMaxCpcResponse;
	'adCampaign.updateAdGroup':
		| EbayMarketingError
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'adCampaign.updateAdRateStrategy':
		| EbayMarketingError
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'adCampaign.updateBid':
		| EbayMarketingError
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'adCampaign.updateBiddingStrategy':
		| EbayMarketingError
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'adCampaign.updateCampaignBudget':
		| (Record<string, EbayJsonValue> | EbayMarketingError)
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'adCampaign.updateCampaignIdentification':
		| EbayMarketingError
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'adCampaign.updateKeyword':
		| (EbayMarketingUpdateKeywordResponse | EbayMarketingError)
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'adReport.get': FileOutput;
	'adReportMetadata.get': EbayMarketingReportMetadatas;
	'adReportTask.create': EbayMarketingError;
	'adReportTask.delete':
		| EbayMarketingError
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'adReportTask.get': EbayMarketingReportTask;
	'adReportTask.list': EbayMarketingReportTaskPagedCollection;
	'advertisingEligibility.get': EbayAccountSellerEligibilityMultiProgramResponse;
	'bulkCreateNegativeKeyword.bulkCreateNegativeKeyword':
		| EbayMarketingBulkCreateNegativeKeywordResponse
		| EbayMarketingError;
	'bulkCreateOffer.bulkCreateOffer':
		| EbayInventoryBulkOfferResponse
		| EbayInventoryError;
	'bulkCreateOrReplaceInventoryItem.bulkCreateOrReplaceInventoryItem':
		| EbayInventoryBulkInventoryItemResponse
		| EbayInventoryError;
	'bulkCreateOrReplaceSalesTax.bulkCreateOrReplaceSalesTax':
		| EbayAccountUpdatedSalesTaxResponse
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'bulkGetInventoryItem.bulkGetInventoryItem':
		| EbayInventoryBulkGetInventoryItemResponse
		| EbayInventoryError;
	'bulkMigrateListing.bulkMigrateListing':
		| EbayInventoryBulkMigrateListingResponse
		| EbayInventoryError;
	'bulkPublishOffer.bulkPublishOffer':
		| EbayInventoryBulkPublishResponse
		| EbayInventoryError;
	'bulkUpdateNegativeKeyword.bulkUpdateNegativeKeyword':
		| EbayMarketingBulkUpdateNegativeKeywordResponse
		| EbayMarketingError;
	'bulkUpdatePriceQuantity.bulkUpdatePriceQuantity':
		| EbayInventoryBulkPriceQuantityResponse
		| EbayInventoryError;
	'compatibilities.getCompatibilitiesBySpecification':
		| EbayMetadataSpecificationResponse
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'compatibilities.getCompatibilityPropertyNames':
		| EbayMetadataPropertyNamesResponse
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'compatibilities.getCompatibilityPropertyValues':
		| EbayMetadataPropertyValuesResponse
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'compatibilities.getMultiCompatibilityPropertyValues':
		| EbayMetadataMultiCompatibilityPropertyValuesResponse
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'compatibilities.getProductCompatibilities':
		| EbayMetadataProductResponse
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'config.get': EbayNotificationConfig;
	'config.update': {
		/** eBay accepted the call; it answered with no body. */
		success: true;
	};
	'country.getSalesTaxJurisdictions': EbayMetadataSalesTaxJurisdictions;
	'customPolicy.create': Record<string, EbayJsonValue> & {
		/** URL of the created eBay resource. */
		location?: string | null;
	};
	'customPolicy.get': EbayAccountCustomPolicy;
	'customPolicy.list': EbayAccountCustomPolicyResponse;
	'customPolicy.update': {
		/** eBay accepted the call; it answered with no body. */
		success: true;
	};
	'customerServiceMetric.get': EbayAnalyticsGetCustomerServiceMetricResponse;
	'destination.create': Record<string, EbayJsonValue> & {
		/** URL of the created eBay resource. */
		location?: string | null;
	};
	'destination.delete': {
		/** eBay accepted the call; it answered with no body. */
		success: true;
	};
	'destination.get': EbayNotificationDestination;
	'destination.list': EbayNotificationDestinationSearchResponse;
	'destination.update': {
		/** eBay accepted the call; it answered with no body. */
		success: true;
	};
	'emailCampaign.create': EbayMarketingCreateEmailCampaignResponse;
	'emailCampaign.delete': EbayMarketingDeleteEmailCampaignResponse;
	'emailCampaign.get': EbayMarketingGetEmailCampaignResponse;
	'emailCampaign.getAudiences': EbayMarketingGetEmailCampaignAudiencesResponse;
	'emailCampaign.getEmailPreview': EbayMarketingGetEmailPreviewResponse;
	'emailCampaign.getEmailReport': EbayMarketingGetEmailReportResponse;
	'emailCampaign.list': EbayMarketingGetEmailCampaignsResponse;
	'emailCampaign.update': EbayMarketingUpdateEmailCampaignResponse;
	'fulfillmentPolicy.create': EbayAccountSetFulfillmentPolicyResponse & {
		/** URL of the created eBay resource. */
		location?: string | null;
	};
	'fulfillmentPolicy.delete': {
		/** eBay accepted the call; it answered with no body. */
		success: true;
	};
	'fulfillmentPolicy.get': EbayAccountFulfillmentPolicy;
	'fulfillmentPolicy.getFulfillmentPolicyByName': EbayAccountFulfillmentPolicy;
	'fulfillmentPolicy.list': EbayAccountFulfillmentPolicyResponse;
	'fulfillmentPolicy.update': EbayAccountSetFulfillmentPolicyResponse;
	'inventoryItem.create':
		| (EbayInventoryBaseResponse | EbayInventoryError)
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'inventoryItem.createOrReplaceProductCompatibility':
		| (EbayInventoryBaseResponse | EbayInventoryError)
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'inventoryItem.delete':
		| EbayInventoryError
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'inventoryItem.deleteProductCompatibility':
		| EbayInventoryError
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'inventoryItem.get': EbayInventoryInventoryItemWithSkuLocaleGroupid;
	'inventoryItem.getProductCompatibility': EbayInventoryCompatibility;
	'inventoryItem.list': EbayInventoryInventoryItems;
	'inventoryItemGroup.create':
		| (EbayInventoryBaseResponse | EbayInventoryError)
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'inventoryItemGroup.delete':
		| EbayInventoryError
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'inventoryItemGroup.get': EbayInventoryInventoryItemGroup;
	'itemPriceMarkdown.create': Record<string, EbayJsonValue> & {
		/** URL of the created eBay resource. */
		location?: string | null;
	};
	'itemPriceMarkdown.delete':
		| EbayMarketingError
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'itemPriceMarkdown.get': EbayMarketingItemPriceMarkdown;
	'itemPriceMarkdown.update':
		| (Record<string, EbayJsonValue> | EbayMarketingError)
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'itemPromotion.create': EbayMarketingBaseResponse & {
		/** URL of the created eBay resource. */
		location?: string | null;
	};
	'itemPromotion.delete':
		| EbayMarketingError
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'itemPromotion.get': EbayMarketingItemPromotionResponse;
	'itemPromotion.update':
		| (EbayMarketingBaseResponse | EbayMarketingError)
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'kyc.get':
		| EbayAccountKycResponse
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'listing.createOrReplaceSkuLocationMapping':
		| EbayInventoryError
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'listing.deleteSkuLocationMapping':
		| EbayInventoryError
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'listing.getSkuLocationMapping': EbayInventoryLocationMapping;
	'location.create':
		| EbayInventoryError
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'location.delete':
		| EbayInventoryError
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'location.disableInventoryLocation': Record<string, EbayJsonValue>;
	'location.enableInventoryLocation': Record<string, EbayJsonValue>;
	'location.get': EbayInventoryInventoryLocationResponse;
	'location.list': EbayInventoryLocationResponse;
	'location.updateInventoryLocation':
		| EbayInventoryError
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'marketing.getReportMetadataForReportType': EbayMarketingReportMetadata;
	'marketplace.getAutomotivePartsCompatibilityPolicies':
		| EbayMetadataAutomotivePartsCompatibilityPolicyResponse
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'marketplace.getCategoryPolicies':
		| EbayMetadataCategoryPolicyResponse
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'marketplace.getClassifiedAdPolicies':
		| EbayMetadataClassifiedAdPolicyResponse
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'marketplace.getCurrencies':
		| EbayMetadataGetCurrenciesResponse
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'marketplace.getExtendedProducerResponsibilityPolicies':
		| EbayMetadataExtendedProducerResponsibilityPolicyResponse
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'marketplace.getHazardousMaterialsLabels':
		| EbayMetadataHazardousMaterialDetailsResponse
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'marketplace.getItemConditionPolicies':
		| EbayMetadataItemConditionPolicyResponse
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'marketplace.getListingStructurePolicies':
		| EbayMetadataListingStructurePolicyResponse
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'marketplace.getListingTypePolicies':
		| EbayMetadataListingTypePoliciesResponse
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'marketplace.getMotorsListingPolicies':
		| EbayMetadataMotorsListingPoliciesResponse
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'marketplace.getNegotiatedPricePolicies':
		| EbayMetadataNegotiatedPricePolicyResponse
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'marketplace.getProductSafetyLabels':
		| EbayMetadataProductSafetyLabelsResponse
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'marketplace.getRegulatoryPolicies':
		| EbayMetadataRegulatoryPolicyResponse
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'marketplace.getReturnPolicies':
		| EbayMetadataReturnPolicyResponse
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'marketplace.getShippingPolicies':
		| EbayMetadataShippingPoliciesResponse
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'marketplace.getSiteVisibilityPolicies':
		| EbayMetadataSiteVisibilityPoliciesResponse
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'negativeKeyword.create': Record<string, EbayJsonValue> & {
		/** URL of the created eBay resource. */
		location?: string | null;
	};
	'negativeKeyword.get': EbayMarketingNegativeKeyword;
	'negativeKeyword.list': EbayMarketingNegativeKeywordPagedCollectionResponse;
	'negativeKeyword.update':
		| EbayMarketingError
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'notification.getSubscription': EbayNotificationSubscription;
	'offer.create': EbayInventoryOfferResponse;
	'offer.delete':
		| EbayInventoryError
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'offer.get': EbayInventoryEbayOfferDetailsWithAll;
	'offer.getListingFees': EbayInventoryFeesSummaryResponse;
	'offer.list': EbayInventoryOffers;
	'offer.publishOffer': EbayInventoryPublishResponse;
	'offer.publishOfferByInventoryItemGroup': EbayInventoryPublishResponse;
	'offer.update':
		| (EbayInventoryOfferResponse | EbayInventoryError)
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'offer.withdrawOffer': EbayInventoryWithdrawResponse;
	'offer.withdrawOfferByInventoryItemGroup':
		| EbayInventoryError
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'orders.createShippingFulfillment': Record<string, EbayJsonValue> & {
		/** URL of the created eBay resource. */
		location?: string | null;
	};
	'orders.get': EbayFulfillmentOrder;
	'orders.getShippingFulfillment': EbayFulfillmentShippingFulfillment;
	'orders.getShippingFulfillments': EbayFulfillmentShippingFulfillmentPagedCollection;
	'orders.issueRefund': EbayFulfillmentRefund;
	'orders.list': EbayFulfillmentOrderSearchPagedCollection;
	'paymentDispute.acceptPaymentDispute': {
		/** eBay accepted the call; it answered with no body. */
		success: true;
	};
	'paymentDispute.addEvidence': EbayFulfillmentAddEvidencePaymentDisputeResponse;
	'paymentDispute.contestPaymentDispute': {
		/** eBay accepted the call; it answered with no body. */
		success: true;
	};
	'paymentDispute.fetchEvidenceContent': FileOutput;
	'paymentDispute.get': EbayFulfillmentPaymentDispute;
	'paymentDispute.getActivities': EbayFulfillmentPaymentDisputeActivityHistory;
	'paymentDispute.updateEvidence': {
		/** eBay accepted the call; it answered with no body. */
		success: true;
	};
	'paymentDispute.uploadEvidenceFile': EbayFulfillmentFileEvidence;
	'paymentDisputeSummary.list': EbayFulfillmentDisputeSummaryResponse;
	'paymentPolicy.create': EbayAccountSetPaymentPolicyResponse & {
		/** URL of the created eBay resource. */
		location?: string | null;
	};
	'paymentPolicy.delete': {
		/** eBay accepted the call; it answered with no body. */
		success: true;
	};
	'paymentPolicy.get': EbayAccountPaymentPolicy;
	'paymentPolicy.getPaymentPolicyByName': EbayAccountPaymentPolicy;
	'paymentPolicy.list': EbayAccountPaymentPolicyResponse;
	'paymentPolicy.update': EbayAccountSetPaymentPolicyResponse;
	'paymentsProgram.get': EbayAccountPaymentsProgramResponse;
	'paymentsProgram.getPaymentsProgramOnboarding': EbayAccountPaymentsProgramOnboardingResponse;
	'privilege.list': EbayAccountSellingPrivileges;
	'program.getOptedInPrograms': EbayAccountPrograms;
	'program.optInToProgram': Record<string, EbayJsonValue>;
	'program.optOutOfProgram': Record<string, EbayJsonValue>;
	'promotion.getListingSet': EbayMarketingItemsPagedCollection;
	'promotion.list': EbayMarketingPromotionsPagedCollection;
	'promotion.pausePromotion':
		| EbayMarketingError
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'promotion.resumePromotion':
		| EbayMarketingError
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'promotionReport.list': EbayMarketingPromotionsReportPagedCollection;
	'promotionSummaryReport.get': EbayMarketingSummaryReportResponse;
	'rateTable.list': EbayAccountRateTableResponse;
	'returnPolicy.create': EbayAccountSetReturnPolicyResponse & {
		/** URL of the created eBay resource. */
		location?: string | null;
	};
	'returnPolicy.delete': {
		/** eBay accepted the call; it answered with no body. */
		success: true;
	};
	'returnPolicy.get': EbayAccountReturnPolicy;
	'returnPolicy.getReturnPolicyByName': EbayAccountReturnPolicy;
	'returnPolicy.list': EbayAccountReturnPolicyResponse;
	'returnPolicy.update': EbayAccountSetReturnPolicyResponse;
	'salesTax.create': {
		/** eBay accepted the call; it answered with no body. */
		success: true;
	};
	'salesTax.delete': {
		/** eBay accepted the call; it answered with no body. */
		success: true;
	};
	'salesTax.get':
		| EbayAccountSalesTax
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'salesTax.list': EbayAccountSalesTaxes;
	'sellerStandardsProfile.findSellerStandardsProfiles': EbayAnalyticsFindSellerStandardsProfilesResponse;
	'sellerStandardsProfile.get':
		| EbayAnalyticsStandardsProfile
		| {
				/** eBay accepted the call; it answered with no body. */ success: true;
		  };
	'shipping.getExcludeShippingLocations': EbayMetadataShippingExcludeLocationResponse;
	'shipping.getHandlingTimes': EbayMetadataShippingHandlingTimeResponse;
	'shipping.getShippingCarriers': EbayMetadataShippingCarrierResponse;
	'shipping.getShippingLocations': EbayMetadataShippingLocationResponse;
	'shipping.getShippingServices': EbayMetadataShippingServiceResponse;
	'subscription.create': Record<string, EbayJsonValue> & {
		/** URL of the created eBay resource. */
		location?: string | null;
	};
	'subscription.createSubscriptionFilter': Record<string, EbayJsonValue> & {
		/** URL of the created eBay resource. */
		location?: string | null;
	};
	'subscription.delete': {
		/** eBay accepted the call; it answered with no body. */
		success: true;
	};
	'subscription.deleteSubscriptionFilter': {
		/** eBay accepted the call; it answered with no body. */
		success: true;
	};
	'subscription.disableSubscription': {
		/** eBay accepted the call; it answered with no body. */
		success: true;
	};
	'subscription.enableSubscription': {
		/** eBay accepted the call; it answered with no body. */
		success: true;
	};
	'subscription.get': EbayAccountSubscriptionResponse;
	'subscription.getSubscriptionFilter': EbayNotificationSubscriptionFilter;
	'subscription.list': EbayNotificationSubscriptionSearchResponse;
	'subscription.testSubscription': {
		/** eBay accepted the call; it answered with no body. */
		success: true;
	};
	'subscription.update': {
		/** eBay accepted the call; it answered with no body. */
		success: true;
	};
	'trafficReport.get': EbayAnalyticsReport;
};
