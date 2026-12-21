import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { AdobeCommerceContext } from '../index';
import { routes } from './routes';
import {
	adobecommerceEndpointInputSchemas as inputs,
	adobecommerceEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<AdobeCommerceContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error('Invalid AdobeCommerce ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty AdobeCommerce ' +
					id +
					' response.' +
					(riskLevel === 'read' ? '' : ' Check the outcome before retrying.'),
			);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return output.data as Output<K>;
	};
}

// Project the same ID into the public schema and metadata maps.
const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	products: {
		list: operation('products.list'),
		postAll: operation('products.postAll'),
		postAttributesets: operation('products.postAttributesets'),
		postAttributesetsAttributes: operation(
			'products.postAttributesetsAttributes',
		),
		postAttributesetsGroups: operation('products.postAttributesetsGroups'),
		getAttributesetsGroupsList: operation(
			'products.getAttributesetsGroupsList',
		),
		deleteAttributesetsGroupsGroupId: operation(
			'products.deleteAttributesetsGroupsGroupId',
		),
		getAttributesetsSetsList: operation('products.getAttributesetsSetsList'),
		getAttributesetsAttributeSetId: operation(
			'products.getAttributesetsAttributeSetId',
		),
		deleteAttributesetsAttributeSetId: operation(
			'products.deleteAttributesetsAttributeSetId',
		),
		putAttributesetsAttributeSetId: operation(
			'products.putAttributesetsAttributeSetId',
		),
		getAttributesetsAttributeSetIdAttributes: operation(
			'products.getAttributesetsAttributeSetIdAttributes',
		),
		deleteAttributesetsAttributeSetIdAttributesAttributeCode: operation(
			'products.deleteAttributesetsAttributeSetIdAttributesAttributeCode',
		),
		putAttributesetsAttributeSetIdGroups: operation(
			'products.putAttributesetsAttributeSetIdGroups',
		),
		getAttributes: operation('products.getAttributes'),
		postAttributes: operation('products.postAttributes'),
		getAttributesTypes: operation('products.getAttributesTypes'),
		getAttributesAttributeCode: operation(
			'products.getAttributesAttributeCode',
		),
		putAttributesAttributeCode: operation(
			'products.putAttributesAttributeCode',
		),
		deleteAttributesAttributeCode: operation(
			'products.deleteAttributesAttributeCode',
		),
		getAttributesAttributeCodeIsfilterable: operation(
			'products.getAttributesAttributeCodeIsfilterable',
		),
		putAttributesAttributeCodeIsfilterableIsFilterable: operation(
			'products.putAttributesAttributeCodeIsfilterableIsFilterable',
		),
		getAttributesAttributeCodeOptions: operation(
			'products.getAttributesAttributeCodeOptions',
		),
		postAttributesAttributeCodeOptions: operation(
			'products.postAttributesAttributeCodeOptions',
		),
		deleteAttributesAttributeCodeOptionsOptionId: operation(
			'products.deleteAttributesAttributeCodeOptionsOptionId',
		),
		putAttributesAttributeCodeOptionsOptionId: operation(
			'products.putAttributesAttributeCodeOptionsOptionId',
		),
		postBaseprices: operation('products.postBaseprices'),
		postBasepricesinformation: operation('products.postBasepricesinformation'),
		postCost: operation('products.postCost'),
		postCostdelete: operation('products.postCostdelete'),
		postCostinformation: operation('products.postCostinformation'),
		getLinksTypes: operation('products.getLinksTypes'),
		getLinksTypeAttributes: operation('products.getLinksTypeAttributes'),
		postOptions: operation('products.postOptions'),
		getOptionsTypes: operation('products.getOptionsTypes'),
		putOptionsOptionId: operation('products.putOptionsOptionId'),
		postSpecialprice: operation('products.postSpecialprice'),
		postSpecialpricedelete: operation('products.postSpecialpricedelete'),
		postSpecialpriceinformation: operation(
			'products.postSpecialpriceinformation',
		),
		postTierprices: operation('products.postTierprices'),
		putTierprices: operation('products.putTierprices'),
		postTierpricesdelete: operation('products.postTierpricesdelete'),
		postTierpricesinformation: operation('products.postTierpricesinformation'),
		getTypes: operation('products.getTypes'),
		putProductSkuStockItemsItemId: operation(
			'products.putProductSkuStockItemsItemId',
		),
		putSku: operation('products.putSku'),
		deleteSku: operation('products.deleteSku'),
		getSku: operation('products.getSku'),
		getSkuGrouppricesCustomerGroupIdTiers: operation(
			'products.getSkuGrouppricesCustomerGroupIdTiers',
		),
		deleteSkuGrouppricesCustomerGroupIdTiersQty: operation(
			'products.deleteSkuGrouppricesCustomerGroupIdTiersQty',
		),
		postSkuGrouppricesCustomerGroupIdTiersQtyPricePrice: operation(
			'products.postSkuGrouppricesCustomerGroupIdTiersQtyPricePrice',
		),
		postSkuLinks: operation('products.postSkuLinks'),
		putSkuLinks: operation('products.putSkuLinks'),
		getSkuLinksType: operation('products.getSkuLinksType'),
		deleteSkuLinksTypeLinkedProductSku: operation(
			'products.deleteSkuLinksTypeLinkedProductSku',
		),
		getSkuOptions: operation('products.getSkuOptions'),
		getSkuOptionsOptionId: operation('products.getSkuOptionsOptionId'),
		deleteSkuOptionsOptionId: operation('products.deleteSkuOptionsOptionId'),
		postSkuWebsites: operation('products.postSkuWebsites'),
		putSkuWebsites: operation('products.putSkuWebsites'),
		deleteSkuWebsitesWebsiteId: operation(
			'products.deleteSkuWebsitesWebsiteId',
		),
	},
	addresses: { deleteAddressId: operation('addresses.deleteAddressId') },
	attributeMetadata: {
		getCustomer: operation('attributeMetadata.getCustomer'),
		getCustomerAttributeAttributeCode: operation(
			'attributeMetadata.getCustomerAttributeAttributeCode',
		),
		getCustomerCustom: operation('attributeMetadata.getCustomerCustom'),
		getCustomerFormFormCode: operation(
			'attributeMetadata.getCustomerFormFormCode',
		),
		getCustomerAddress: operation('attributeMetadata.getCustomerAddress'),
		getCustomerAddressAttributeAttributeCode: operation(
			'attributeMetadata.getCustomerAddressAttributeAttributeCode',
		),
		getCustomerAddressCustom: operation(
			'attributeMetadata.getCustomerAddressCustom',
		),
		getCustomerAddressFormFormCode: operation(
			'attributeMetadata.getCustomerAddressFormFormCode',
		),
	},
	bundleProducts: {
		postOptionsAdd: operation('bundleProducts.postOptionsAdd'),
		getOptionsTypes: operation('bundleProducts.getOptionsTypes'),
		putOptionsOptionId: operation('bundleProducts.putOptionsOptionId'),
		getProductSkuChildren: operation('bundleProducts.getProductSkuChildren'),
		putSkuLinksId: operation('bundleProducts.putSkuLinksId'),
		postSkuLinksOptionId: operation('bundleProducts.postSkuLinksOptionId'),
		getSkuOptionsAll: operation('bundleProducts.getSkuOptionsAll'),
		getSkuOptionsOptionId: operation('bundleProducts.getSkuOptionsOptionId'),
		deleteSkuOptionsOptionId: operation(
			'bundleProducts.deleteSkuOptionsOptionId',
		),
		deleteSkuOptionsOptionIdChildrenChildSku: operation(
			'bundleProducts.deleteSkuOptionsOptionIdChildrenChildSku',
		),
	},
	carts: {
		postAll: operation('carts.postAll'),
		getSearch: operation('carts.getSearch'),
		getCartId: operation('carts.getCartId'),
		putCartId: operation('carts.putCartId'),
		postCartIdBalanceApply: operation('carts.postCartIdBalanceApply'),
		deleteCartIdBalanceUnapply: operation('carts.deleteCartIdBalanceUnapply'),
		getCartIdBillingaddress: operation('carts.getCartIdBillingaddress'),
		postCartIdBillingaddress: operation('carts.postCartIdBillingaddress'),
		getCartIdCoupons: operation('carts.getCartIdCoupons'),
		deleteCartIdCoupons: operation('carts.deleteCartIdCoupons'),
		putCartIdCouponsCouponCode: operation('carts.putCartIdCouponsCouponCode'),
		postCartIdEstimateshippingmethods: operation(
			'carts.postCartIdEstimateshippingmethods',
		),
		postCartIdEstimateshippingmethodsbyaddressid: operation(
			'carts.postCartIdEstimateshippingmethodsbyaddressid',
		),
		getCartIdGiftmessage: operation('carts.getCartIdGiftmessage'),
		postCartIdGiftmessage: operation('carts.postCartIdGiftmessage'),
		getCartIdGiftmessageItemId: operation('carts.getCartIdGiftmessageItemId'),
		postCartIdGiftmessageItemId: operation('carts.postCartIdGiftmessageItemId'),
		getCartIdItems: operation('carts.getCartIdItems'),
		putCartIdItemsItemId: operation('carts.putCartIdItemsItemId'),
		deleteCartIdItemsItemId: operation('carts.deleteCartIdItemsItemId'),
		putCartIdOrder: operation('carts.putCartIdOrder'),
		postCartIdShippinginformation: operation(
			'carts.postCartIdShippinginformation',
		),
		getCartIdShippingmethods: operation('carts.getCartIdShippingmethods'),
		getCartIdTotals: operation('carts.getCartIdTotals'),
		postCartIdTotalsinformation: operation('carts.postCartIdTotalsinformation'),
		postQuoteIdItems: operation('carts.postQuoteIdItems'),
		getGetV2CartsCartIdCoupons: operation('carts.getGetV2CartsCartIdCoupons'),
	},
	categories: {
		postAll: operation('categories.postAll'),
		getAll: operation('categories.getAll'),
		getAttributes: operation('categories.getAttributes'),
		getAttributesAttributeCode: operation(
			'categories.getAttributesAttributeCode',
		),
		getAttributesAttributeCodeOptions: operation(
			'categories.getAttributesAttributeCodeOptions',
		),
		getList: operation('categories.getList'),
		deleteCategoryId: operation('categories.deleteCategoryId'),
		getCategoryId: operation('categories.getCategoryId'),
		putCategoryIdMove: operation('categories.putCategoryIdMove'),
		getCategoryIdProducts: operation('categories.getCategoryIdProducts'),
		postCategoryIdProducts: operation('categories.postCategoryIdProducts'),
		putCategoryIdProducts: operation('categories.putCategoryIdProducts'),
		deleteCategoryIdProductsSku: operation(
			'categories.deleteCategoryIdProductsSku',
		),
		putId: operation('categories.putId'),
	},
	cmsBlock: {
		postAll: operation('cmsBlock.postAll'),
		getSearch: operation('cmsBlock.getSearch'),
		getBlockId: operation('cmsBlock.getBlockId'),
		deleteBlockId: operation('cmsBlock.deleteBlockId'),
		putId: operation('cmsBlock.putId'),
	},
	cmsPage: {
		postAll: operation('cmsPage.postAll'),
		getSearch: operation('cmsPage.getSearch'),
		putId: operation('cmsPage.putId'),
		getPageId: operation('cmsPage.getPageId'),
		deletePageId: operation('cmsPage.deletePageId'),
	},
	company: {
		getAll: operation('company.getAll'),
		postAll: operation('company.postAll'),
		putAssignRoles: operation('company.putAssignRoles'),
		getRelations: operation('company.getRelations'),
		getRole: operation('company.getRole'),
		postRole: operation('company.postRole'),
		putRoleId: operation('company.putRoleId'),
		getRoleRoleId: operation('company.getRoleRoleId'),
		deleteRoleRoleId: operation('company.deleteRoleRoleId'),
		getRoleRoleIdUsers: operation('company.getRoleRoleIdUsers'),
		getCompanyId: operation('company.getCompanyId'),
		deleteCompanyId: operation('company.deleteCompanyId'),
		putCompanyId: operation('company.putCompanyId'),
	},
	companyCredits: {
		getAll: operation('companyCredits.getAll'),
		getCompanyCompanyId: operation('companyCredits.getCompanyCompanyId'),
		getHistory: operation('companyCredits.getHistory'),
		putHistoryHistoryId: operation('companyCredits.putHistoryHistoryId'),
		getCreditId: operation('companyCredits.getCreditId'),
		postCreditIdDecreaseBalance: operation(
			'companyCredits.postCreditIdDecreaseBalance',
		),
		postCreditIdIncreaseBalance: operation(
			'companyCredits.postCreditIdIncreaseBalance',
		),
		putId: operation('companyCredits.putId'),
	},
	configurableProducts: {
		putVariation: operation('configurableProducts.putVariation'),
		postSkuChild: operation('configurableProducts.postSkuChild'),
		getSkuChildren: operation('configurableProducts.getSkuChildren'),
		deleteSkuChildrenChildSku: operation(
			'configurableProducts.deleteSkuChildrenChildSku',
		),
		postSkuOptions: operation('configurableProducts.postSkuOptions'),
		getSkuOptionsAll: operation('configurableProducts.getSkuOptionsAll'),
		getSkuOptionsId: operation('configurableProducts.getSkuOptionsId'),
		putSkuOptionsId: operation('configurableProducts.putSkuOptionsId'),
		deleteSkuOptionsId: operation('configurableProducts.deleteSkuOptionsId'),
	},
	coupons: {
		postAll: operation('coupons.postAll'),
		postDeleteByCodes: operation('coupons.postDeleteByCodes'),
		postDeleteByIds: operation('coupons.postDeleteByIds'),
		postGenerate: operation('coupons.postGenerate'),
		getSearch: operation('coupons.getSearch'),
		getCouponId: operation('coupons.getCouponId'),
		putCouponId: operation('coupons.putCouponId'),
		deleteCouponId: operation('coupons.deleteCouponId'),
	},
	creditmemo: {
		postAll: operation('creditmemo.postAll'),
		postRefund: operation('creditmemo.postRefund'),
		putId: operation('creditmemo.putId'),
		getId: operation('creditmemo.getId'),
		getIdComments: operation('creditmemo.getIdComments'),
		postIdComments: operation('creditmemo.postIdComments'),
	},
	creditmemos: { getAll: operation('creditmemos.getAll') },
	customerGroups: {
		postAll: operation('customerGroups.postAll'),
		getDefault: operation('customerGroups.getDefault'),
		putDefaultId: operation('customerGroups.putDefaultId'),
		getDefaultStoreId: operation('customerGroups.getDefaultStoreId'),
		getSearch: operation('customerGroups.getSearch'),
		getId: operation('customerGroups.getId'),
		putId: operation('customerGroups.putId'),
		deleteId: operation('customerGroups.deleteId'),
		getIdPermissions: operation('customerGroups.getIdPermissions'),
	},
	customers: {
		postAll: operation('customers.postAll'),
		postActivate: operation('customers.postActivate'),
		getAddressesAddressId: operation('customers.getAddressesAddressId'),
		getCompanies: operation('customers.getCompanies'),
		postConfirm: operation('customers.postConfirm'),
		getSearch: operation('customers.getSearch'),
		putValidate: operation('customers.putValidate'),
		getCustomerId: operation('customers.getCustomerId'),
		putCustomerId: operation('customers.putCustomerId'),
		deleteCustomerId: operation('customers.deleteCustomerId'),
		getCustomerIdBalanceWebsiteId: operation(
			'customers.getCustomerIdBalanceWebsiteId',
		),
		getCustomerIdBillingAddress: operation(
			'customers.getCustomerIdBillingAddress',
		),
		postCustomerIdCarts: operation('customers.postCustomerIdCarts'),
		getCustomerIdCompanies: operation('customers.getCustomerIdCompanies'),
		getCustomerIdCompaniesCompanyId: operation(
			'customers.getCustomerIdCompaniesCompanyId',
		),
		getCustomerIdConfirm: operation('customers.getCustomerIdConfirm'),
		getCustomerIdPermissionsReadonly: operation(
			'customers.getCustomerIdPermissionsReadonly',
		),
		getCustomerIdShippingAddress: operation(
			'customers.getCustomerIdShippingAddress',
		),
	},
	directory: {
		getCountries: operation('directory.getCountries'),
		getCountriesCountryId: operation('directory.getCountriesCountryId'),
		getCurrency: operation('directory.getCurrency'),
	},
	eav: {
		postAttributesets: operation('eav.postAttributesets'),
		getAttributesetsList: operation('eav.getAttributesetsList'),
		getAttributesetsAttributeSetId: operation(
			'eav.getAttributesetsAttributeSetId',
		),
		deleteAttributesetsAttributeSetId: operation(
			'eav.deleteAttributesetsAttributeSetId',
		),
		putAttributesetsAttributeSetId: operation(
			'eav.putAttributesetsAttributeSetId',
		),
	},
	giftWrappings: {
		postAll: operation('giftWrappings.postAll'),
		getAll: operation('giftWrappings.getAll'),
		getId: operation('giftWrappings.getId'),
		deleteId: operation('giftWrappings.deleteId'),
		putWrappingId: operation('giftWrappings.putWrappingId'),
	},
	hierarchy: { getId: operation('hierarchy.getId') },
	inventory: {
		getAreproductsalableforrequestedqty: operation(
			'inventory.getAreproductsalableforrequestedqty',
		),
		getAreproductssalable: operation('inventory.getAreproductssalable'),
		postBulkproductsourceassign: operation(
			'inventory.postBulkproductsourceassign',
		),
		postBulkproductsourcetransfer: operation(
			'inventory.postBulkproductsourcetransfer',
		),
		postBulkproductsourceunassign: operation(
			'inventory.postBulkproductsourceunassign',
		),
		getDumpstockindexdataSalesChannelTypeSalesChannelCode: operation(
			'inventory.getDumpstockindexdataSalesChannelTypeSalesChannelCode',
		),
		getExportstocksalableqtySalesChannelTypeSalesChannelCode: operation(
			'inventory.getExportstocksalableqtySalesChannelTypeSalesChannelCode',
		),
		getGetdistance: operation('inventory.getGetdistance'),
		getGetdistanceprovidercode: operation(
			'inventory.getGetdistanceprovidercode',
		),
		getGetlatlngfromaddress: operation('inventory.getGetlatlngfromaddress'),
		getGetlatslngsfromaddress: operation('inventory.getGetlatslngsfromaddress'),
		getGetproductsalablequantitySkuStockId: operation(
			'inventory.getGetproductsalablequantitySkuStockId',
		),
		getGetsourcesassignedtostockorderedbypriorityStockId: operation(
			'inventory.getGetsourcesassignedtostockorderedbypriorityStockId',
		),
		getInstorepickupPickuplocations: operation(
			'inventory.getInstorepickupPickuplocations',
		),
		postInstorepickupPickuplocations: operation(
			'inventory.postInstorepickupPickuplocations',
		),
		getIsproductsalableforrequestedqtySkuStockIdRequestedQty: operation(
			'inventory.getIsproductsalableforrequestedqtySkuStockIdRequestedQty',
		),
		getIsproductsalableSkuStockId: operation(
			'inventory.getIsproductsalableSkuStockId',
		),
		getLowquantitynotificationSourceCodeSku: operation(
			'inventory.getLowquantitynotificationSourceCodeSku',
		),
		getSourceitems: operation('inventory.getSourceitems'),
		getSourceselectionalgorithmlist: operation(
			'inventory.getSourceselectionalgorithmlist',
		),
		postSourceselectionalgorithmresult: operation(
			'inventory.postSourceselectionalgorithmresult',
		),
		getSources: operation('inventory.getSources'),
		getSourcesSourceCode: operation('inventory.getSourcesSourceCode'),
		getStockresolverTypeCode: operation('inventory.getStockresolverTypeCode'),
		getStocksourcelinks: operation('inventory.getStocksourcelinks'),
		getStocks: operation('inventory.getStocks'),
		postStocks: operation('inventory.postStocks'),
		getStocksStockId: operation('inventory.getStocksStockId'),
		putStocksStockId: operation('inventory.putStocksStockId'),
	},
	invoice: { postInvoiceIdRefund: operation('invoice.postInvoiceIdRefund') },
	invoices: {
		getAll: operation('invoices.getAll'),
		postAll: operation('invoices.postAll'),
		postComments: operation('invoices.postComments'),
		getId: operation('invoices.getId'),
		postIdCapture: operation('invoices.postIdCapture'),
		getIdComments: operation('invoices.getIdComments'),
		postIdVoid: operation('invoices.postIdVoid'),
	},
	negotiableCarts: {
		getCartIdBillingaddress: operation(
			'negotiableCarts.getCartIdBillingaddress',
		),
		postCartIdBillingaddress: operation(
			'negotiableCarts.postCartIdBillingaddress',
		),
		deleteCartIdCoupons: operation('negotiableCarts.deleteCartIdCoupons'),
		putCartIdCouponsCouponCode: operation(
			'negotiableCarts.putCartIdCouponsCouponCode',
		),
		postCartIdEstimateshippingmethods: operation(
			'negotiableCarts.postCartIdEstimateshippingmethods',
		),
		postCartIdEstimateshippingmethodsbyaddressid: operation(
			'negotiableCarts.postCartIdEstimateshippingmethodsbyaddressid',
		),
		postCartIdShippinginformation: operation(
			'negotiableCarts.postCartIdShippinginformation',
		),
		getCartIdTotals: operation('negotiableCarts.getCartIdTotals'),
	},
	negotiableQuote: {
		getAttachmentContent: operation('negotiableQuote.getAttachmentContent'),
		postDecline: operation('negotiableQuote.postDecline'),
		postDraft: operation('negotiableQuote.postDraft'),
		postPricesUpdated: operation('negotiableQuote.postPricesUpdated'),
		postRequest: operation('negotiableQuote.postRequest'),
		postSubmitToCustomer: operation('negotiableQuote.postSubmitToCustomer'),
		postNegotiableQuoteIdDuplicate: operation(
			'negotiableQuote.postNegotiableQuoteIdDuplicate',
		),
		getQuoteIdComments: operation('negotiableQuote.getQuoteIdComments'),
		putQuoteIdShippingMethod: operation(
			'negotiableQuote.putQuoteIdShippingMethod',
		),
	},
	negotiableQuoteTemplate: {
		getAll: operation('negotiableQuoteTemplate.getAll'),
		postDraft: operation('negotiableQuoteTemplate.postDraft'),
		postGenerateQuote: operation('negotiableQuoteTemplate.postGenerateQuote'),
		getReferenceDocumentLink: operation(
			'negotiableQuoteTemplate.getReferenceDocumentLink',
		),
		getReferenceDocumentLinkLinkId: operation(
			'negotiableQuoteTemplate.getReferenceDocumentLinkLinkId',
		),
		postRequest: operation('negotiableQuoteTemplate.postRequest'),
		getTemplateId: operation('negotiableQuoteTemplate.getTemplateId'),
	},
	order: {
		postNotifyordersarereadyforpickup: operation(
			'order.postNotifyordersarereadyforpickup',
		),
		postOrderIdInvoice: operation('order.postOrderIdInvoice'),
		postOrderIdRefund: operation('order.postOrderIdRefund'),
		postOrderIdShip: operation('order.postOrderIdShip'),
	},
	orders: {
		getAll: operation('orders.getAll'),
		postAll: operation('orders.postAll'),
		putCreate: operation('orders.putCreate'),
		getItems: operation('orders.getItems'),
		getItemsId: operation('orders.getItemsId'),
		getId: operation('orders.getId'),
		postIdCancel: operation('orders.postIdCancel'),
		postIdComments: operation('orders.postIdComments'),
		getIdComments: operation('orders.getIdComments'),
		postIdHold: operation('orders.postIdHold'),
		getIdStatuses: operation('orders.getIdStatuses'),
		postIdUnhold: operation('orders.postIdUnhold'),
		putParentId: operation('orders.putParentId'),
	},
	productsRenderInfo: { getAll: operation('productsRenderInfo.getAll') },
	purchaseOrderCarts: {
		postCartIdBillingaddress: operation(
			'purchaseOrderCarts.postCartIdBillingaddress',
		),
		postCartIdEstimateshippingmethods: operation(
			'purchaseOrderCarts.postCartIdEstimateshippingmethods',
		),
		postCartIdEstimateshippingmethodsbyaddressid: operation(
			'purchaseOrderCarts.postCartIdEstimateshippingmethodsbyaddressid',
		),
		getCartIdTotals: operation('purchaseOrderCarts.getCartIdTotals'),
	},
	requisitionLists: {
		postRequisitionLists: operation('requisitionLists.postRequisitionLists'),
	},
	returns: {
		postAll: operation('returns.postAll'),
		getAll: operation('returns.getAll'),
		getId: operation('returns.getId'),
		deleteId: operation('returns.deleteId'),
		putId: operation('returns.putId'),
		postIdComments: operation('returns.postIdComments'),
		getIdComments: operation('returns.getIdComments'),
		getIdLabels: operation('returns.getIdLabels'),
		postIdTrackingnumbers: operation('returns.postIdTrackingnumbers'),
		getIdTrackingnumbers: operation('returns.getIdTrackingnumbers'),
		deleteIdTrackingnumbersTrackId: operation(
			'returns.deleteIdTrackingnumbersTrackId',
		),
	},
	returnsAttributeMetadata: {
		getAll: operation('returnsAttributeMetadata.getAll'),
		getCustom: operation('returnsAttributeMetadata.getCustom'),
		getFormFormCode: operation('returnsAttributeMetadata.getFormFormCode'),
		getAttributeCode: operation('returnsAttributeMetadata.getAttributeCode'),
	},
	salesRules: {
		postAll: operation('salesRules.postAll'),
		getSearch: operation('salesRules.getSearch'),
		getRuleId: operation('salesRules.getRuleId'),
		putRuleId: operation('salesRules.putRuleId'),
		deleteRuleId: operation('salesRules.deleteRuleId'),
	},
	search: { getAll: operation('search.getAll') },
	sharedCatalog: {
		postAll: operation('sharedCatalog.postAll'),
		getAll: operation('sharedCatalog.getAll'),
		putId: operation('sharedCatalog.putId'),
		postIdAssignCategories: operation('sharedCatalog.postIdAssignCategories'),
		postIdAssignProducts: operation('sharedCatalog.postIdAssignProducts'),
		getIdCategories: operation('sharedCatalog.getIdCategories'),
		getIdProducts: operation('sharedCatalog.getIdProducts'),
		postIdUnassignCategories: operation(
			'sharedCatalog.postIdUnassignCategories',
		),
		postIdUnassignProducts: operation('sharedCatalog.postIdUnassignProducts'),
		getSharedCatalogId: operation('sharedCatalog.getSharedCatalogId'),
		deleteSharedCatalogId: operation('sharedCatalog.deleteSharedCatalogId'),
		postSharedCatalogIdAssignCompanies: operation(
			'sharedCatalog.postSharedCatalogIdAssignCompanies',
		),
		getSharedCatalogIdCompanies: operation(
			'sharedCatalog.getSharedCatalogIdCompanies',
		),
		postSharedCatalogIdUnassignCompanies: operation(
			'sharedCatalog.postSharedCatalogIdUnassignCompanies',
		),
	},
	shipment: {
		postAll: operation('shipment.postAll'),
		postTrack: operation('shipment.postTrack'),
		deleteTrackId: operation('shipment.deleteTrackId'),
		getId: operation('shipment.getId'),
		getIdComments: operation('shipment.getIdComments'),
		postIdComments: operation('shipment.postIdComments'),
		getIdLabel: operation('shipment.getIdLabel'),
	},
	shipments: { getAll: operation('shipments.getAll') },
	stockItems: {
		getLowStock: operation('stockItems.getLowStock'),
		getProductSku: operation('stockItems.getProductSku'),
	},
	stockStatuses: { getProductSku: operation('stockStatuses.getProductSku') },
	store: {
		getStoreConfigs: operation('store.getStoreConfigs'),
		getStoreGroups: operation('store.getStoreGroups'),
		getStoreViews: operation('store.getStoreViews'),
		getWebsites: operation('store.getWebsites'),
	},
	taxClasses: {
		postAll: operation('taxClasses.postAll'),
		getSearch: operation('taxClasses.getSearch'),
		putClassId: operation('taxClasses.putClassId'),
		getTaxClassId: operation('taxClasses.getTaxClassId'),
		deleteTaxClassId: operation('taxClasses.deleteTaxClassId'),
	},
	taxRates: {
		postAll: operation('taxRates.postAll'),
		putAll: operation('taxRates.putAll'),
		getSearch: operation('taxRates.getSearch'),
		getRateId: operation('taxRates.getRateId'),
		deleteRateId: operation('taxRates.deleteRateId'),
	},
	taxRules: {
		postAll: operation('taxRules.postAll'),
		putAll: operation('taxRules.putAll'),
		getSearch: operation('taxRules.getSearch'),
		deleteRuleId: operation('taxRules.deleteRuleId'),
		getRuleId: operation('taxRules.getRuleId'),
	},
	team: {
		getAll: operation('team.getAll'),
		getTeamId: operation('team.getTeamId'),
		putTeamId: operation('team.putTeamId'),
	},
	transactions: {
		getAll: operation('transactions.getAll'),
		getId: operation('transactions.getId'),
	},
};
