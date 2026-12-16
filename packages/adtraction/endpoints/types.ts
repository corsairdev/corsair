import type { z } from 'zod';
import { endpointSchemas } from './catalog';
export const EndpointInputSchemas = {
	'commissions.listTypes': endpointSchemas['commissions.listTypes'].input,
	'productFeeds.list': endpointSchemas['productFeeds.list'].input,
	'productFeeds.listInfo': endpointSchemas['productFeeds.listInfo'].input,
	'programs.search': endpointSchemas['programs.search'].input,
	'advertiserChannels.list': endpointSchemas['advertiserChannels.list'].input,
	'advertiserChannels.update':
		endpointSchemas['advertiserChannels.update'].input,
	'markets.list': endpointSchemas['markets.list'].input,
	'partnerChannels.list': endpointSchemas['partnerChannels.list'].input,
	'currencies.list': endpointSchemas['currencies.list'].input,
	'applications.list': endpointSchemas['applications.list'].input,
	'programs.list': endpointSchemas['programs.list'].input,
	'programCategories.list': endpointSchemas['programCategories.list'].input,
	'programs.listDirectory': endpointSchemas['programs.listDirectory'].input,
	'programs.listNew': endpointSchemas['programs.listNew'].input,
	'products.search': endpointSchemas['products.search'].input,
	'offers.list': endpointSchemas['offers.list'].input,
	'partnerClicks.list': endpointSchemas['partnerClicks.list'].input,
	'partnerTransactions.list': endpointSchemas['partnerTransactions.list'].input,
	'partnerAdjustments.list': endpointSchemas['partnerAdjustments.list'].input,
	'partnerTransactions.listByPayment':
		endpointSchemas['partnerTransactions.listByPayment'].input,
	'partnerTransactions.listWithGclid':
		endpointSchemas['partnerTransactions.listWithGclid'].input,
	'partnerTransactions.downloadGclid':
		endpointSchemas['partnerTransactions.downloadGclid'].input,
	'partnerTransactions.listRecent':
		endpointSchemas['partnerTransactions.listRecent'].input,
	'claims.submit': endpointSchemas['claims.submit'].input,
	'partnerStatistics.get': endpointSchemas['partnerStatistics.get'].input,
	'partnerStatistics.listByAd':
		endpointSchemas['partnerStatistics.listByAd'].input,
	'partnerStatistics.listByChannel':
		endpointSchemas['partnerStatistics.listByChannel'].input,
	'partnerStatistics.listByDay':
		endpointSchemas['partnerStatistics.listByDay'].input,
	'partnerStatistics.getByEpi':
		endpointSchemas['partnerStatistics.getByEpi'].input,
	'partnerStatistics.listByProgram':
		endpointSchemas['partnerStatistics.listByProgram'].input,
	'commissions.getByType': endpointSchemas['commissions.getByType'].input,
	'commissions.getByPaymentStatus':
		endpointSchemas['commissions.getByPaymentStatus'].input,
	'commissions.getByTransactionStatus':
		endpointSchemas['commissions.getByTransactionStatus'].input,
	'balances.get': endpointSchemas['balances.get'].input,
	'payments.list': endpointSchemas['payments.list'].input,
	'payments.downloadSpecification':
		endpointSchemas['payments.downloadSpecification'].input,
	'trackingErrors.list': endpointSchemas['trackingErrors.list'].input,
	'trackingLinks.create': endpointSchemas['trackingLinks.create'].input,
	'advertiserAccount.get': endpointSchemas['advertiserAccount.get'].input,
	'advertiserClicks.list': endpointSchemas['advertiserClicks.list'].input,
	'advertiserTransactions.list':
		endpointSchemas['advertiserTransactions.list'].input,
	'advertiserTransactions.update':
		endpointSchemas['advertiserTransactions.update'].input,
	'advertiserAdjustments.list':
		endpointSchemas['advertiserAdjustments.list'].input,
	'advertiserSegments.list': endpointSchemas['advertiserSegments.list'].input,
	'advertiserCoupons.create': endpointSchemas['advertiserCoupons.create'].input,
	'advertiserStatistics.get': endpointSchemas['advertiserStatistics.get'].input,
	'advertiserStatistics.listByAd':
		endpointSchemas['advertiserStatistics.listByAd'].input,
	'advertiserStatistics.listByChannel':
		endpointSchemas['advertiserStatistics.listByChannel'].input,
	'advertiserStatistics.listByDay':
		endpointSchemas['advertiserStatistics.listByDay'].input,
	'advertiserStatistics.listBySegment':
		endpointSchemas['advertiserStatistics.listBySegment'].input,
	'publicProducts.search': endpointSchemas['publicProducts.search'].input,
	'exclusiveCoupons.get': endpointSchemas['exclusiveCoupons.get'].input,
	'publicTrackingLinks.create':
		endpointSchemas['publicTrackingLinks.create'].input,
};
export const EndpointOutputSchemas = {
	'commissions.listTypes': endpointSchemas['commissions.listTypes'].output,
	'productFeeds.list': endpointSchemas['productFeeds.list'].output,
	'productFeeds.listInfo': endpointSchemas['productFeeds.listInfo'].output,
	'programs.search': endpointSchemas['programs.search'].output,
	'advertiserChannels.list': endpointSchemas['advertiserChannels.list'].output,
	'advertiserChannels.update':
		endpointSchemas['advertiserChannels.update'].output,
	'markets.list': endpointSchemas['markets.list'].output,
	'partnerChannels.list': endpointSchemas['partnerChannels.list'].output,
	'currencies.list': endpointSchemas['currencies.list'].output,
	'applications.list': endpointSchemas['applications.list'].output,
	'programs.list': endpointSchemas['programs.list'].output,
	'programCategories.list': endpointSchemas['programCategories.list'].output,
	'programs.listDirectory': endpointSchemas['programs.listDirectory'].output,
	'programs.listNew': endpointSchemas['programs.listNew'].output,
	'products.search': endpointSchemas['products.search'].output,
	'offers.list': endpointSchemas['offers.list'].output,
	'partnerClicks.list': endpointSchemas['partnerClicks.list'].output,
	'partnerTransactions.list':
		endpointSchemas['partnerTransactions.list'].output,
	'partnerAdjustments.list': endpointSchemas['partnerAdjustments.list'].output,
	'partnerTransactions.listByPayment':
		endpointSchemas['partnerTransactions.listByPayment'].output,
	'partnerTransactions.listWithGclid':
		endpointSchemas['partnerTransactions.listWithGclid'].output,
	'partnerTransactions.downloadGclid':
		endpointSchemas['partnerTransactions.downloadGclid'].output,
	'partnerTransactions.listRecent':
		endpointSchemas['partnerTransactions.listRecent'].output,
	'claims.submit': endpointSchemas['claims.submit'].output,
	'partnerStatistics.get': endpointSchemas['partnerStatistics.get'].output,
	'partnerStatistics.listByAd':
		endpointSchemas['partnerStatistics.listByAd'].output,
	'partnerStatistics.listByChannel':
		endpointSchemas['partnerStatistics.listByChannel'].output,
	'partnerStatistics.listByDay':
		endpointSchemas['partnerStatistics.listByDay'].output,
	'partnerStatistics.getByEpi':
		endpointSchemas['partnerStatistics.getByEpi'].output,
	'partnerStatistics.listByProgram':
		endpointSchemas['partnerStatistics.listByProgram'].output,
	'commissions.getByType': endpointSchemas['commissions.getByType'].output,
	'commissions.getByPaymentStatus':
		endpointSchemas['commissions.getByPaymentStatus'].output,
	'commissions.getByTransactionStatus':
		endpointSchemas['commissions.getByTransactionStatus'].output,
	'balances.get': endpointSchemas['balances.get'].output,
	'payments.list': endpointSchemas['payments.list'].output,
	'payments.downloadSpecification':
		endpointSchemas['payments.downloadSpecification'].output,
	'trackingErrors.list': endpointSchemas['trackingErrors.list'].output,
	'trackingLinks.create': endpointSchemas['trackingLinks.create'].output,
	'advertiserAccount.get': endpointSchemas['advertiserAccount.get'].output,
	'advertiserClicks.list': endpointSchemas['advertiserClicks.list'].output,
	'advertiserTransactions.list':
		endpointSchemas['advertiserTransactions.list'].output,
	'advertiserTransactions.update':
		endpointSchemas['advertiserTransactions.update'].output,
	'advertiserAdjustments.list':
		endpointSchemas['advertiserAdjustments.list'].output,
	'advertiserSegments.list': endpointSchemas['advertiserSegments.list'].output,
	'advertiserCoupons.create':
		endpointSchemas['advertiserCoupons.create'].output,
	'advertiserStatistics.get':
		endpointSchemas['advertiserStatistics.get'].output,
	'advertiserStatistics.listByAd':
		endpointSchemas['advertiserStatistics.listByAd'].output,
	'advertiserStatistics.listByChannel':
		endpointSchemas['advertiserStatistics.listByChannel'].output,
	'advertiserStatistics.listByDay':
		endpointSchemas['advertiserStatistics.listByDay'].output,
	'advertiserStatistics.listBySegment':
		endpointSchemas['advertiserStatistics.listBySegment'].output,
	'publicProducts.search': endpointSchemas['publicProducts.search'].output,
	'exclusiveCoupons.get': endpointSchemas['exclusiveCoupons.get'].output,
	'publicTrackingLinks.create':
		endpointSchemas['publicTrackingLinks.create'].output,
};
export type AdtractionOperationId = keyof typeof EndpointInputSchemas;
export type AdtractionEndpointInputs = {
	[K in AdtractionOperationId]: z.input<(typeof EndpointInputSchemas)[K]>;
};
export type AdtractionEndpointOutputs = {
	[K in AdtractionOperationId]: z.output<(typeof EndpointOutputSchemas)[K]>;
};
