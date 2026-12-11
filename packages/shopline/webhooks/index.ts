import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import { storeHandle, tryGetStoredKey } from '../client';
import type { ShoplineContext } from '../index';
import { protectShoplineWebhookOutput } from '../privacy';

const payload = z.looseObject({
	id: z.union([z.string(), z.number()]).nullish(),
});
const customerPayload = payload.extend({
	verified_email: z.boolean().nullish(),
});
type ShoplineEvent = z.infer<typeof payload>;

function header(
	headers: RawWebhookRequest['headers'],
	name: string,
): string | undefined {
	const value = Object.entries(headers).find(
		([key]) => key.toLowerCase() === name,
	)?.[1];
	return typeof value === 'string' && value.length ? value : undefined;
}

function topicOf(headers: RawWebhookRequest['headers']) {
	return header(headers, 'x-shopline-topic');
}

function shopOf(headers: RawWebhookRequest['headers']) {
	const domain = header(headers, 'x-shopline-shop-domain');
	return /^([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)\.myshopline\.com$/i
		.exec(domain ?? '')?.[1]
		?.toLowerCase();
}

export function shoplineWebhookMatcher({ headers }: RawWebhookRequest) {
	return topics.has(topicOf(headers) ?? '');
}

export function shoplineTenantMatch(request: RawWebhookRequest) {
	if (!shoplineWebhookMatcher(request)) return null;
	const externalId = shopOf(request.headers);
	return externalId ? { linkType: 'shop_handle', externalId } : null;
}

function verify(
	raw: string | undefined,
	signature: string | undefined,
	secret: string,
) {
	if (!raw || !secret || !signature || !/^[a-f\d]{64}$/i.test(signature))
		return false;
	const expected = createHmac('sha256', secret).update(raw).digest();
	return timingSafeEqual(expected, Buffer.from(signature, 'hex'));
}

function register(topic: string, description: string) {
	const topicPayload = topic === 'customers/update' ? customerPayload : payload;
	const handler: CorsairWebhook<ShoplineContext, ShoplineEvent, ShoplineEvent> =
		{
			match: ({ headers }) => topicOf(headers) === topic,
			handler: async (ctx, request) => {
				if (!request.hubVerified) {
					if (
						!verify(
							request.rawBody,
							header(request.headers, 'x-shopline-hmac-sha256'),
							ctx.key,
						)
					) {
						return {
							success: false,
							statusCode: 401,
							error: 'Invalid SHOPLINE webhook signature',
						};
					}
					const stored = await tryGetStoredKey(() =>
						ctx.keys?.get_shop_handle?.(),
					);
					const handle =
						stored ||
						((ctx.tenantId ?? 'default') === 'default'
							? ctx.options.shopHandle
							: undefined);
					if (!handle || storeHandle(handle) !== shopOf(request.headers)) {
						return {
							success: false,
							statusCode: 403,
							error: 'SHOPLINE webhook store does not match this account',
						};
					}
				}
				const parsed = topicPayload.safeParse(
					protectShoplineWebhookOutput(
						request.payload,
						topic.startsWith('gift_card/'),
					),
				);
				if (!parsed.success)
					return {
						success: false,
						statusCode: 400,
						error: 'Invalid SHOPLINE webhook payload',
					};
				return { success: true, data: parsed.data };
			},
		};
	return {
		handler,
		schema: { description, payload: topicPayload, response: topicPayload },
	};
}

const topics = new Set([
	'apps/installed_uninstalled',
	'appsubscription/create',
	'appsubscription/expiration',
	'appsubscription/paid',
	'others/update',
	'article/create',
	'article/delete',
	'article/update',
	'blogs/create',
	'blogs/delete',
	'blogs/update',
	'page/create',
	'page/delete',
	'page/update',
	'themes/create',
	'themes/delete',
	'themes/publish',
	'themes/update',
	'customers/create',
	'customers/delete',
	'customers/disable',
	'customers/update',
	'customers/enable',
	'customer_groups/create',
	'customer_groups/delete',
	'customer_groups/update',
	'customers_marketing_consent/update',
	'customers/redact',
	'app_wishlist/add',
	'app_wishlist/reminder_scheduled',
	'abandoned_order_attribution/create',
	'order_attribution/create',
	'discountcode/add',
	'discountcode/delete',
	'sales/create',
	'sales/delete',
	'sales/update',
	'pricerule/create',
	'pricerule/delete',
	'pricerule/update',
	'app_memberSystem_giftCard/challenged',
	'app_memberSystem_membershipLevels/challenged',
	'app_memberSystem_paidMembership/challenged',
	'app_memberSystem_points/update',
	'app_memberSystem_points/challenged',
	'app_memberSystem_shoppingCredit/challenged',
	'app_memberSystem_referral/challenged',
	'app_memberSystem_application/challenged',
	'subscribe/failure',
	'subscribe/success',
	'fulfillment_order/cancellation_request_submitted',
	'fulfillment_order/released',
	'draft_orders/create',
	'draft_orders/delete',
	'fulfillments/create',
	'fulfillment_order/location_changed',
	'fulfillment_order/cancellation_request_accepted',
	'fulfillment_order/cancellation_request_rejected',
	'fulfillment_order/create',
	'fulfillment_order/update',
	'fulfillment_order/rejected',
	'fulfillment_order/on_hold',
	'fulfillments/update',
	'orders/cancelled',
	'orders/create',
	'orders/edited',
	'orders/fulfilled',
	'orders/paid',
	'orders/partially_fulfilled',
	'order_transactions/create',
	'orders/updated',
	'orders/delete',
	'refunds/create',
	'refunds/update',
	'fulfillment_order/accepted',
	'fulfillment_order/submitted',
	'subscribe/cancelled',
	'subscribe/create',
	'subscribe/update',
	'company/create',
	'company/delete',
	'company/update',
	'company/status_changed',
	'company/action',
	'categories/create',
	'categories/delete',
	'collect/create',
	'collect/delete',
	'categories/update',
	'inventory_items/create',
	'inventory_items/delete',
	'gift_card/create',
	'gift_card/customer_changed',
	'gift_card/status_changed',
	'gift_card/update',
	'inventory_levels/disconnect',
	'inventory_levels/connect',
	'inventory_levels/update',
	'products/create',
	'products/delete',
	'products/status_changed',
	'products/update',
	'sellingplan/create',
	'sellingplan/delete',
	'sellingplan/update',
	'taxonomy_collection/create',
	'taxonomy_collection/delete',
	'taxonomy_collection/update',
	'inventory_items/update',
	'product_listings/remove',
	'collection_listings/add',
	'product_listings/add',
	'collection_listings/update',
	'collection_listings/remove',
	'product_listings/update',
	'payments/create',
	'payments/update',
	'merchants/redact',
	'merchants/update',
	'subscription/challenged',
	'subscription/status_changed',
	'carts/create',
	'carts/update',
	'checkouts/create',
	'checkouts/update',
	'company_credit/update',
	'checkout_payment/create',
	'logistics/create',
	'logistics/delete',
	'logistics/update',
	'return/create',
	'return_package/create',
	'return_package/update',
	'return/update',
	'checkout_payment/update',
]);
const appsInstalledUninstalled = register(
	'apps/installed_uninstalled',
	'Occurs whenever an app is installed or uninstalled in the store.',
);
const appsubscriptionCreate = register(
	'appsubscription/create',
	'Occurs whenever an app plan is activated. Trigger scenarios include: - New app plan subscription successful - App plan renewal after expiration when a new billing cycle begins',
);
const appsubscriptionExpiration = register(
	'appsubscription/expiration',
	"Occurs whenever a merchant's subscribed app plan expires.",
);
const appsubscriptionPaid = register(
	'appsubscription/paid',
	'Occurs whenever a merchant completes the payment process for the app plan subscription, whether successful, canceled, or failed.',
);
const othersUpdate = register(
	'others/update',
	'Occurs whenever the status of a [bulk query task](https://developer.shopline.com/docs/admin-rest-api/bulk-operations/create-a-bulk-query-task.md) or [bulk mutation task](https://developer.shopline.com/docs/admin-rest-api/bulk-operations/create-a-bulk-mutation-task.md) is updated.',
);
const articleCreate = register('article/create', 'Create blog posts');
const articleDelete = register('article/delete', 'Delete blog post');
const articleUpdate = register('article/update', 'Update blog post');
const blogsCreate = register('blogs/create', 'Create a blog collection');
const blogsDelete = register('blogs/delete', 'Delete blog collection');
const blogsUpdate = register('blogs/update', 'Update blog collection');
const pageCreate = register(
	'page/create',
	'Occurs whenever a custom page is created.',
);
const pageDelete = register(
	'page/delete',
	'Occurs whenever a custom page is deleted.',
);
const pageUpdate = register(
	'page/update',
	'Occurs whenever a custom page is updated.',
);
const themesCreate = register(
	'themes/create',
	'Occurs whenever a theme is created.',
);
const themesDelete = register(
	'themes/delete',
	'Occurs whenever a theme is deleted.',
);
const themesPublish = register(
	'themes/publish',
	'Occurs whenever a theme is successfully published.',
);
const themesUpdate = register(
	'themes/update',
	'Occurs whenever a theme is updated.',
);
const customersCreate = register(
	'customers/create',
	'Occurs whenever a customer is created.',
);
const customersDelete = register('customers/delete', 'Customer delete');
const customersDisable = register('customers/disable', 'Customer disable');
const customersUpdate = register('customers/update', 'Customer update');
const customersEnable = register('customers/enable', 'Customer enable');
const customerGroupsCreate = register(
	'customer_groups/create',
	'Customer group creation',
);
const customerGroupsDelete = register(
	'customer_groups/delete',
	'Customer group delete',
);
const customerGroupsUpdate = register(
	'customer_groups/update',
	'customer group update',
);
const customersMarketingConsentUpdate = register(
	'customers_marketing_consent/update',
	'Customer subscription',
);
const customersRedact = register(
	'customers/redact',
	'Data compliance mandatory subscription to webhook',
);
const appWishlistAdd = register(
	'app_wishlist/add',
	'Occurs whenever a logged-in customer adds a product to their wishlist. Learn more about the [Product added to the wishlist](https://help.shopline.com/hc/en-001/articles/49275201219481-Setting-Up-Wishlist-Event-Reporting-for-Klaviyo-Marketing-Automation) event.',
);
const appWishlistReminderScheduled = register(
	'app_wishlist/reminder_scheduled',
	'Occurs after a logged-in customer adds a product to their wishlist and the configured delay time has passed. Learn more about the [Scheduled reminder for wishlist product addition](https://help.shopline.com/hc/en-001/articles/49275201219481-Setting-Up-Wishlist-Event-Reporting-for-Klaviyo-Marketing-Automation) event.',
);
const abandonedOrderAttributionCreate = register(
	'abandoned_order_attribution/create',
	'The order abandonment message will be sent once the conversion information has been calculated. Please be aware that in some instances, due to a large volume of data or network delays, SHOPLINE may need to recalculate the attribution information for the abandoned order. Once the recalculation is finished, the abandoned order will be reissued/pushed again.',
);
const orderAttributionCreate = register(
	'order_attribution/create',
	'The order message is sent after the conversion information has been calculated. Please note that in rare cases, due to large data volumes or network delays, SHOPLINE may recalculate the order conversion attribution information. After recalculation, the order will be pushed again.',
);
const discountcodeAdd = register(
	'discountcode/add',
	'Occurs whenever a code is added to a price rule.',
);
const discountcodeDelete = register(
	'discountcode/delete',
	'DiscountCode delete incident',
);
const salesCreate = register(
	'sales/create',
	'Occurs whenever a flash sale campaign is created. Learn more about [Flash Sales](https://help.shopline.com/hc/en-001/articles/14201793257881-Flash-Sales).',
);
const salesDelete = register(
	'sales/delete',
	'Occurs whenever a flash sale campaign is deleted. Learn more about [Flash Sales](https://help.shopline.com/hc/en-001/articles/14201793257881-Flash-Sales).',
);
const salesUpdate = register(
	'sales/update',
	'Occurs whenever a flash sale campaign is updated. Learn more about [Flash Sales](https://help.shopline.com/hc/en-001/articles/14201793257881-Flash-Sales).',
);
const priceruleCreate = register(
	'pricerule/create',
	'Occurs whenever a price rule is created.',
);
const priceruleDelete = register(
	'pricerule/delete',
	'PriceRule delete incident',
);
const priceruleUpdate = register(
	'pricerule/update',
	'Occurs whenever a price rule is updated.',
);
const appMemberSystemGiftCardChallenged = register(
	'app_memberSystem_giftCard/challenged',
	'When the client changes the current gift card , inform the monitor to make a gift card information update for the customer .',
);
const appMemberSystemMembershipLevelsChallenged = register(
	'app_memberSystem_membershipLevels/challenged',
	"Occurs whenever a customer's membership level information changes. You can update the customer's membership level information upon receiving the webhook notification.",
);
const appMemberSystemPaidMembershipChallenged = register(
	'app_memberSystem_paidMembership/challenged',
	'When the current payment type changes , inform the monitor to process a paid member information update that corresponds to the customer .',
);
const appMemberSystemPointsUpdate = register(
	'app_memberSystem_points/update',
	'Occurs whenever the points name is updated. You can update the corresponding offline records upon receiving this webhook notification.',
);
const appMemberSystemPointsChallenged = register(
	'app_memberSystem_points/challenged',
	'Occurs whenever member points are changed.',
);
const appMemberSystemShoppingCreditChallenged = register(
	'app_memberSystem_shoppingCredit/challenged',
	"When the customer's current store credits change, inform the monitoring party to update the corresponding customer's store credits information.",
);
const appMemberSystemReferralChallenged = register(
	'app_memberSystem_referral/challenged',
	'Occurs whenever a referral succeeds. You can update the corresponding offline records upon receiving this webhook notification.',
);
const appMemberSystemApplicationChallenged = register(
	'app_memberSystem_application/challenged',
	'Occurs whenever the status of a feature toggle in the Member System is updated. You can update the corresponding offline records upon receiving this webhook notification.',
);
const subscribeFailure = register('subscribe/failure', 'Billing attempts fail');
const subscribeSuccess = register(
	'subscribe/success',
	'Billing attempts to succeed',
);
const fulfillmentOrderCancellationRequestSubmitted = register(
	'fulfillment_order/cancellation_request_submitted',
	'Submit a cancel request for the fulfillment order',
);
const fulfillmentOrderReleased = register(
	'fulfillment_order/released',
	'Fulfillment order released',
);
const draftOrdersCreate = register(
	'draft_orders/create',
	'Occurs whenever a draft order is created.',
);
const draftOrdersDelete = register(
	'draft_orders/delete',
	'Occurs whenever a draft order is deleted.',
);
const fulfillmentsCreate = register(
	'fulfillments/create',
	'Occurs whenever a fulfillment is successfully created.',
);
const fulfillmentOrderLocationChanged = register(
	'fulfillment_order/location_changed',
	'Location of change',
);
const fulfillmentOrderCancellationRequestAccepted = register(
	'fulfillment_order/cancellation_request_accepted',
	'Fulfillment order accepted for cancellation request',
);
const fulfillmentOrderCancellationRequestRejected = register(
	'fulfillment_order/cancellation_request_rejected',
	'Fulfillment order order refused to cancel request',
);
const fulfillmentOrderCreate = register(
	'fulfillment_order/create',
	'Activity creation of the fulfillment order',
);
const fulfillmentOrderUpdate = register(
	'fulfillment_order/update',
	'fulfillment order update',
);
const fulfillmentOrderRejected = register(
	'fulfillment_order/rejected',
	'Fulfillment order refused request',
);
const fulfillmentOrderOnHold = register(
	'fulfillment_order/on_hold',
	'Fulfillment order was on hold',
);
const fulfillmentsUpdate = register(
	'fulfillments/update',
	'Occurs whenever a fulfillment is updated.',
);
const ordersCancelled = register(
	'orders/cancelled',
	'Occurs whenever an order is cancelled.',
);
const ordersCreate = register(
	'orders/create',
	'Occurs whenever an order is created.',
);
const ordersEdited = register(
	'orders/edited',
	'Occurs whenever the products in an order are edited.',
);
const ordersFulfilled = register(
	'orders/fulfilled',
	'Occurs whenever all products in the order are shipped.',
);
const ordersPaid = register(
	'orders/paid',
	'Occurs whenever an order is paid successfully.',
);
const ordersPartiallyFulfilled = register(
	'orders/partially_fulfilled',
	'Occurs whenever some products in the order are shipped.',
);
const orderTransactionsCreate = register(
	'order_transactions/create',
	'Occurs whenever an order payment is created.',
);
const ordersUpdated = register(
	'orders/updated',
	'Occurs whenever an order is updated.',
);
const ordersDelete = register('orders/delete', 'Order delete');
const refundsCreate = register(
	'refunds/create',
	'Occurs whenever a refund is created, not related to the flow of funds.',
);
const refundsUpdate = register(
	'refunds/update',
	'Occurs whenever a refund is updated, not related to the flow of funds.',
);
const fulfillmentOrderAccepted = register(
	'fulfillment_order/accepted',
	'Fulfillment order accepted request',
);
const fulfillmentOrderSubmitted = register(
	'fulfillment_order/submitted',
	'Fulfillment order submitted request',
);
const subscribeCancelled = register(
	'subscribe/cancelled',
	'Subscription contract cancellation',
);
const subscribeCreate = register(
	'subscribe/create',
	'Subscription contract creation',
);
const subscribeUpdate = register(
	'subscribe/update',
	'Subscription contract update',
);
const companyCreate = register(
	'company/create',
	'Message to create a company location catalog.',
);
const companyDelete = register(
	'company/delete',
	'Message to delete a company location catalog.',
);
const companyUpdate = register(
	'company/update',
	'Message to update a company location catalog.',
);
const companyStatusChanged = register(
	'company/status_changed',
	'Update message for the published status of products in the catalog.',
);
const companyAction = register(
	'company/action',
	'Update message for the variant pricing rules in the catalog.',
);
const categoriesCreate = register(
	'categories/create',
	'Occurs whenever a collection is created.',
);
const categoriesDelete = register(
	'categories/delete',
	'Occurs whenever a collection is deleted.',
);
const collectCreate = register(
	'collect/create',
	'Occurs whenever the relationship between a product and a collection is created.',
);
const collectDelete = register(
	'collect/delete',
	'Occurs whenever the relationship between a product and a collection is deleted.',
);
const categoriesUpdate = register(
	'categories/update',
	'Occurs whenever a collection is updated.',
);
const inventoryItemsCreate = register(
	'inventory_items/create',
	'Occurs whenever a product variant is created and its corresponding inventory item is generated.',
);
const inventoryItemsDelete = register(
	'inventory_items/delete',
	'Occurs whenever an inventory item is deleted.',
);
const giftCardCreate = register(
	'gift_card/create',
	"Occurs whenever a gift card is created, sending the gift card's full configuration and basic properties.",
);
const giftCardCustomerChanged = register(
	'gift_card/customer_changed',
	'Occurs whenever the customer associated with a gift card changes.',
);
const giftCardStatusChanged = register(
	'gift_card/status_changed',
	"Occurs whenever the gift card is enabled or disabled, sending the gift card's status before and after the change.",
);
const giftCardUpdate = register(
	'gift_card/update',
	"Occurs whenever a gift card's core attributes are updated, sending the updated complete gift card information.",
);
const inventoryLevelsDisconnect = register(
	'inventory_levels/disconnect',
	'Occurs whenever an inventory level is disconnected from a location.',
);
const inventoryLevelsConnect = register(
	'inventory_levels/connect',
	'Occurs whenever an inventory level is connected to a location.',
);
const inventoryLevelsUpdate = register(
	'inventory_levels/update',
	'Occurs whenever the inventory level is updated, that is, whenever the inventory quantities change.',
);
const productsCreate = register(
	'products/create',
	'Occurs whenever a product is created.',
);
const productsDelete = register(
	'products/delete',
	'Occurs whenever a store product is deleted.',
);
const productsStatusChanged = register(
	'products/status_changed',
	'Occurs whenever the product status is changed.',
);
const productsUpdate = register(
	'products/update',
	'Occurs whenever a product is updated.',
);
const sellingplanCreate = register(
	'sellingplan/create',
	'Create a sales program group',
);
const sellingplanDelete = register(
	'sellingplan/delete',
	'Delete sales plan group',
);
const sellingplanUpdate = register(
	'sellingplan/update',
	'Update sales program group',
);
const taxonomyCollectionCreate = register(
	'taxonomy_collection/create',
	'Node creation',
);
const taxonomyCollectionDelete = register(
	'taxonomy_collection/delete',
	'Occurs whenever a taxonomy collection node is deleted.',
);
const taxonomyCollectionUpdate = register(
	'taxonomy_collection/update',
	'Occurs whenever a taxonomy collection node is updated.',
);
const inventoryItemsUpdate = register(
	'inventory_items/update',
	'Occurs whenever an inventory item is updated.',
);
const productListingsRemove = register(
	'product_listings/remove',
	'Remove Product from sales channels',
);
const collectionListingsAdd = register(
	'collection_listings/add',
	'Sales channel classification add notifications',
);
const productListingsAdd = register(
	'product_listings/add',
	'Occurs whenever a product is added to a sales channel.',
);
const collectionListingsUpdate = register(
	'collection_listings/update',
	'Sales channel classification change event',
);
const collectionListingsRemove = register(
	'collection_listings/remove',
	'Sales channel classification removal notification',
);
const productListingsUpdate = register(
	'product_listings/update',
	'Occurs whenever a product listed in a sales channel is updated.',
);
const paymentsCreate = register(
	'payments/create',
	'Occurs whenever a dispute is created.',
);
const paymentsUpdate = register(
	'payments/update',
	'Occurs whenever a dispute is updated.',
);
const merchantsRedact = register(
	'merchants/redact',
	'delete install uninstall relationship',
);
const merchantsUpdate = register(
	'merchants/update',
	'Occurs whenever the store information is updated.',
);
const subscriptionChallenged = register(
	'subscription/challenged',
	'Notice of changes in package status under the store',
);
const subscriptionStatusChanged = register(
	'subscription/status_changed',
	'Occurs whenever there is a change in the status of the store plan.',
);
const cartsCreate = register(
	'carts/create',
	'Occurs whenever a cart is created.',
);
const cartsUpdate = register(
	'carts/update',
	'Occurs whenever a cart is updated.',
);
const checkoutsCreate = register(
	'checkouts/create',
	'Occurs whenever a checkout page is created.',
);
const checkoutsUpdate = register(
	'checkouts/update',
	'Occurs whenever a checkout page is updated.',
);
const companyCreditUpdate = register(
	'company_credit/update',
	'Company credit update',
);
const checkoutPaymentCreate = register(
	'checkout_payment/create',
	'When the user starts payment at checkout , the event will be sent',
);
const logisticsCreate = register('logistics/create', 'Location created');
const logisticsDelete = register('logistics/delete', 'Location delete');
const logisticsUpdate = register('logistics/update', 'Location update');
const returnCreate = register(
	'return/create',
	'New returns will occur when the order is created , not associated with the flow of funds',
);
const returnPackageCreate = register(
	'return_package/create',
	'When a return shipment order is successfully created, you will receive a notification.',
);
const returnPackageUpdate = register(
	'return_package/update',
	'When the return information (tracking number, logistics service provider) on a return shipment order is updated, you will receive a notification.',
);
const returnUpdate = register(
	'return/update',
	'New returns will occur when the order is created , not associated with the flow of funds',
);
const checkoutPaymentUpdate = register(
	'checkout_payment/update',
	'When the status changes in the payment slip of checkout , an event will be sent',
);
export const shoplineWebhooks = {
	apps: { installedUninstalled: appsInstalledUninstalled.handler },
	appsubscription: {
		create: appsubscriptionCreate.handler,
		expiration: appsubscriptionExpiration.handler,
		paid: appsubscriptionPaid.handler,
	},
	others: { update: othersUpdate.handler },
	article: {
		create: articleCreate.handler,
		delete: articleDelete.handler,
		update: articleUpdate.handler,
	},
	blogs: {
		create: blogsCreate.handler,
		delete: blogsDelete.handler,
		update: blogsUpdate.handler,
	},
	page: {
		create: pageCreate.handler,
		delete: pageDelete.handler,
		update: pageUpdate.handler,
	},
	themes: {
		create: themesCreate.handler,
		delete: themesDelete.handler,
		publish: themesPublish.handler,
		update: themesUpdate.handler,
	},
	customers: {
		create: customersCreate.handler,
		delete: customersDelete.handler,
		disable: customersDisable.handler,
		update: customersUpdate.handler,
		enable: customersEnable.handler,
		redact: customersRedact.handler,
	},
	customerGroups: {
		create: customerGroupsCreate.handler,
		delete: customerGroupsDelete.handler,
		update: customerGroupsUpdate.handler,
	},
	customersMarketingConsent: {
		update: customersMarketingConsentUpdate.handler,
	},
	appWishlist: {
		add: appWishlistAdd.handler,
		reminderScheduled: appWishlistReminderScheduled.handler,
	},
	abandonedOrderAttribution: {
		create: abandonedOrderAttributionCreate.handler,
	},
	orderAttribution: { create: orderAttributionCreate.handler },
	discountcode: {
		add: discountcodeAdd.handler,
		delete: discountcodeDelete.handler,
	},
	sales: {
		create: salesCreate.handler,
		delete: salesDelete.handler,
		update: salesUpdate.handler,
	},
	pricerule: {
		create: priceruleCreate.handler,
		delete: priceruleDelete.handler,
		update: priceruleUpdate.handler,
	},
	appMemberSystemGiftCard: {
		challenged: appMemberSystemGiftCardChallenged.handler,
	},
	appMemberSystemMembershipLevels: {
		challenged: appMemberSystemMembershipLevelsChallenged.handler,
	},
	appMemberSystemPaidMembership: {
		challenged: appMemberSystemPaidMembershipChallenged.handler,
	},
	appMemberSystemPoints: {
		update: appMemberSystemPointsUpdate.handler,
		challenged: appMemberSystemPointsChallenged.handler,
	},
	appMemberSystemShoppingCredit: {
		challenged: appMemberSystemShoppingCreditChallenged.handler,
	},
	appMemberSystemReferral: {
		challenged: appMemberSystemReferralChallenged.handler,
	},
	appMemberSystemApplication: {
		challenged: appMemberSystemApplicationChallenged.handler,
	},
	subscribe: {
		failure: subscribeFailure.handler,
		success: subscribeSuccess.handler,
		cancelled: subscribeCancelled.handler,
		create: subscribeCreate.handler,
		update: subscribeUpdate.handler,
	},
	fulfillmentOrder: {
		cancellationRequestSubmitted:
			fulfillmentOrderCancellationRequestSubmitted.handler,
		released: fulfillmentOrderReleased.handler,
		locationChanged: fulfillmentOrderLocationChanged.handler,
		cancellationRequestAccepted:
			fulfillmentOrderCancellationRequestAccepted.handler,
		cancellationRequestRejected:
			fulfillmentOrderCancellationRequestRejected.handler,
		create: fulfillmentOrderCreate.handler,
		update: fulfillmentOrderUpdate.handler,
		rejected: fulfillmentOrderRejected.handler,
		onHold: fulfillmentOrderOnHold.handler,
		accepted: fulfillmentOrderAccepted.handler,
		submitted: fulfillmentOrderSubmitted.handler,
	},
	draftOrders: {
		create: draftOrdersCreate.handler,
		delete: draftOrdersDelete.handler,
	},
	fulfillments: {
		create: fulfillmentsCreate.handler,
		update: fulfillmentsUpdate.handler,
	},
	orders: {
		cancelled: ordersCancelled.handler,
		create: ordersCreate.handler,
		edited: ordersEdited.handler,
		fulfilled: ordersFulfilled.handler,
		paid: ordersPaid.handler,
		partiallyFulfilled: ordersPartiallyFulfilled.handler,
		updated: ordersUpdated.handler,
		delete: ordersDelete.handler,
	},
	orderTransactions: { create: orderTransactionsCreate.handler },
	refunds: { create: refundsCreate.handler, update: refundsUpdate.handler },
	company: {
		create: companyCreate.handler,
		delete: companyDelete.handler,
		update: companyUpdate.handler,
		statusChanged: companyStatusChanged.handler,
		action: companyAction.handler,
	},
	categories: {
		create: categoriesCreate.handler,
		delete: categoriesDelete.handler,
		update: categoriesUpdate.handler,
	},
	collect: { create: collectCreate.handler, delete: collectDelete.handler },
	inventoryItems: {
		create: inventoryItemsCreate.handler,
		delete: inventoryItemsDelete.handler,
		update: inventoryItemsUpdate.handler,
	},
	giftCard: {
		create: giftCardCreate.handler,
		customerChanged: giftCardCustomerChanged.handler,
		statusChanged: giftCardStatusChanged.handler,
		update: giftCardUpdate.handler,
	},
	inventoryLevels: {
		disconnect: inventoryLevelsDisconnect.handler,
		connect: inventoryLevelsConnect.handler,
		update: inventoryLevelsUpdate.handler,
	},
	products: {
		create: productsCreate.handler,
		delete: productsDelete.handler,
		statusChanged: productsStatusChanged.handler,
		update: productsUpdate.handler,
	},
	sellingplan: {
		create: sellingplanCreate.handler,
		delete: sellingplanDelete.handler,
		update: sellingplanUpdate.handler,
	},
	taxonomyCollection: {
		create: taxonomyCollectionCreate.handler,
		delete: taxonomyCollectionDelete.handler,
		update: taxonomyCollectionUpdate.handler,
	},
	productListings: {
		remove: productListingsRemove.handler,
		add: productListingsAdd.handler,
		update: productListingsUpdate.handler,
	},
	collectionListings: {
		add: collectionListingsAdd.handler,
		update: collectionListingsUpdate.handler,
		remove: collectionListingsRemove.handler,
	},
	payments: { create: paymentsCreate.handler, update: paymentsUpdate.handler },
	merchants: {
		redact: merchantsRedact.handler,
		update: merchantsUpdate.handler,
	},
	subscription: {
		challenged: subscriptionChallenged.handler,
		statusChanged: subscriptionStatusChanged.handler,
	},
	carts: { create: cartsCreate.handler, update: cartsUpdate.handler },
	checkouts: {
		create: checkoutsCreate.handler,
		update: checkoutsUpdate.handler,
	},
	companyCredit: { update: companyCreditUpdate.handler },
	checkoutPayment: {
		create: checkoutPaymentCreate.handler,
		update: checkoutPaymentUpdate.handler,
	},
	logistics: {
		create: logisticsCreate.handler,
		delete: logisticsDelete.handler,
		update: logisticsUpdate.handler,
	},
	return: { create: returnCreate.handler, update: returnUpdate.handler },
	returnPackage: {
		create: returnPackageCreate.handler,
		update: returnPackageUpdate.handler,
	},
};
export const shoplineWebhookSchemas = {
	'apps.installedUninstalled': appsInstalledUninstalled.schema,
	'appsubscription.create': appsubscriptionCreate.schema,
	'appsubscription.expiration': appsubscriptionExpiration.schema,
	'appsubscription.paid': appsubscriptionPaid.schema,
	'others.update': othersUpdate.schema,
	'article.create': articleCreate.schema,
	'article.delete': articleDelete.schema,
	'article.update': articleUpdate.schema,
	'blogs.create': blogsCreate.schema,
	'blogs.delete': blogsDelete.schema,
	'blogs.update': blogsUpdate.schema,
	'page.create': pageCreate.schema,
	'page.delete': pageDelete.schema,
	'page.update': pageUpdate.schema,
	'themes.create': themesCreate.schema,
	'themes.delete': themesDelete.schema,
	'themes.publish': themesPublish.schema,
	'themes.update': themesUpdate.schema,
	'customers.create': customersCreate.schema,
	'customers.delete': customersDelete.schema,
	'customers.disable': customersDisable.schema,
	'customers.update': customersUpdate.schema,
	'customers.enable': customersEnable.schema,
	'customerGroups.create': customerGroupsCreate.schema,
	'customerGroups.delete': customerGroupsDelete.schema,
	'customerGroups.update': customerGroupsUpdate.schema,
	'customersMarketingConsent.update': customersMarketingConsentUpdate.schema,
	'customers.redact': customersRedact.schema,
	'appWishlist.add': appWishlistAdd.schema,
	'appWishlist.reminderScheduled': appWishlistReminderScheduled.schema,
	'abandonedOrderAttribution.create': abandonedOrderAttributionCreate.schema,
	'orderAttribution.create': orderAttributionCreate.schema,
	'discountcode.add': discountcodeAdd.schema,
	'discountcode.delete': discountcodeDelete.schema,
	'sales.create': salesCreate.schema,
	'sales.delete': salesDelete.schema,
	'sales.update': salesUpdate.schema,
	'pricerule.create': priceruleCreate.schema,
	'pricerule.delete': priceruleDelete.schema,
	'pricerule.update': priceruleUpdate.schema,
	'appMemberSystemGiftCard.challenged':
		appMemberSystemGiftCardChallenged.schema,
	'appMemberSystemMembershipLevels.challenged':
		appMemberSystemMembershipLevelsChallenged.schema,
	'appMemberSystemPaidMembership.challenged':
		appMemberSystemPaidMembershipChallenged.schema,
	'appMemberSystemPoints.update': appMemberSystemPointsUpdate.schema,
	'appMemberSystemPoints.challenged': appMemberSystemPointsChallenged.schema,
	'appMemberSystemShoppingCredit.challenged':
		appMemberSystemShoppingCreditChallenged.schema,
	'appMemberSystemReferral.challenged':
		appMemberSystemReferralChallenged.schema,
	'appMemberSystemApplication.challenged':
		appMemberSystemApplicationChallenged.schema,
	'subscribe.failure': subscribeFailure.schema,
	'subscribe.success': subscribeSuccess.schema,
	'fulfillmentOrder.cancellationRequestSubmitted':
		fulfillmentOrderCancellationRequestSubmitted.schema,
	'fulfillmentOrder.released': fulfillmentOrderReleased.schema,
	'draftOrders.create': draftOrdersCreate.schema,
	'draftOrders.delete': draftOrdersDelete.schema,
	'fulfillments.create': fulfillmentsCreate.schema,
	'fulfillmentOrder.locationChanged': fulfillmentOrderLocationChanged.schema,
	'fulfillmentOrder.cancellationRequestAccepted':
		fulfillmentOrderCancellationRequestAccepted.schema,
	'fulfillmentOrder.cancellationRequestRejected':
		fulfillmentOrderCancellationRequestRejected.schema,
	'fulfillmentOrder.create': fulfillmentOrderCreate.schema,
	'fulfillmentOrder.update': fulfillmentOrderUpdate.schema,
	'fulfillmentOrder.rejected': fulfillmentOrderRejected.schema,
	'fulfillmentOrder.onHold': fulfillmentOrderOnHold.schema,
	'fulfillments.update': fulfillmentsUpdate.schema,
	'orders.cancelled': ordersCancelled.schema,
	'orders.create': ordersCreate.schema,
	'orders.edited': ordersEdited.schema,
	'orders.fulfilled': ordersFulfilled.schema,
	'orders.paid': ordersPaid.schema,
	'orders.partiallyFulfilled': ordersPartiallyFulfilled.schema,
	'orderTransactions.create': orderTransactionsCreate.schema,
	'orders.updated': ordersUpdated.schema,
	'orders.delete': ordersDelete.schema,
	'refunds.create': refundsCreate.schema,
	'refunds.update': refundsUpdate.schema,
	'fulfillmentOrder.accepted': fulfillmentOrderAccepted.schema,
	'fulfillmentOrder.submitted': fulfillmentOrderSubmitted.schema,
	'subscribe.cancelled': subscribeCancelled.schema,
	'subscribe.create': subscribeCreate.schema,
	'subscribe.update': subscribeUpdate.schema,
	'company.create': companyCreate.schema,
	'company.delete': companyDelete.schema,
	'company.update': companyUpdate.schema,
	'company.statusChanged': companyStatusChanged.schema,
	'company.action': companyAction.schema,
	'categories.create': categoriesCreate.schema,
	'categories.delete': categoriesDelete.schema,
	'collect.create': collectCreate.schema,
	'collect.delete': collectDelete.schema,
	'categories.update': categoriesUpdate.schema,
	'inventoryItems.create': inventoryItemsCreate.schema,
	'inventoryItems.delete': inventoryItemsDelete.schema,
	'giftCard.create': giftCardCreate.schema,
	'giftCard.customerChanged': giftCardCustomerChanged.schema,
	'giftCard.statusChanged': giftCardStatusChanged.schema,
	'giftCard.update': giftCardUpdate.schema,
	'inventoryLevels.disconnect': inventoryLevelsDisconnect.schema,
	'inventoryLevels.connect': inventoryLevelsConnect.schema,
	'inventoryLevels.update': inventoryLevelsUpdate.schema,
	'products.create': productsCreate.schema,
	'products.delete': productsDelete.schema,
	'products.statusChanged': productsStatusChanged.schema,
	'products.update': productsUpdate.schema,
	'sellingplan.create': sellingplanCreate.schema,
	'sellingplan.delete': sellingplanDelete.schema,
	'sellingplan.update': sellingplanUpdate.schema,
	'taxonomyCollection.create': taxonomyCollectionCreate.schema,
	'taxonomyCollection.delete': taxonomyCollectionDelete.schema,
	'taxonomyCollection.update': taxonomyCollectionUpdate.schema,
	'inventoryItems.update': inventoryItemsUpdate.schema,
	'productListings.remove': productListingsRemove.schema,
	'collectionListings.add': collectionListingsAdd.schema,
	'productListings.add': productListingsAdd.schema,
	'collectionListings.update': collectionListingsUpdate.schema,
	'collectionListings.remove': collectionListingsRemove.schema,
	'productListings.update': productListingsUpdate.schema,
	'payments.create': paymentsCreate.schema,
	'payments.update': paymentsUpdate.schema,
	'merchants.redact': merchantsRedact.schema,
	'merchants.update': merchantsUpdate.schema,
	'subscription.challenged': subscriptionChallenged.schema,
	'subscription.statusChanged': subscriptionStatusChanged.schema,
	'carts.create': cartsCreate.schema,
	'carts.update': cartsUpdate.schema,
	'checkouts.create': checkoutsCreate.schema,
	'checkouts.update': checkoutsUpdate.schema,
	'companyCredit.update': companyCreditUpdate.schema,
	'checkoutPayment.create': checkoutPaymentCreate.schema,
	'logistics.create': logisticsCreate.schema,
	'logistics.delete': logisticsDelete.schema,
	'logistics.update': logisticsUpdate.schema,
	'return.create': returnCreate.schema,
	'returnPackage.create': returnPackageCreate.schema,
	'returnPackage.update': returnPackageUpdate.schema,
	'return.update': returnUpdate.schema,
	'checkoutPayment.update': checkoutPaymentUpdate.schema,
};
