// Generated from Commerce Layer's real-time webhooks table (docs.commercelayer.io/core/real-time-webhooks):
// each resource type with webhook topics, its Corsair group, its payload schema and its topics.
export const COMMERCELAYER_WEBHOOK_RESOURCES = {
	addresses: {
		group: 'addresses',
		schema: 'addressResponse',
		topics: {
			tagged: 'One or more existing tags are associated with an address.',
		},
	},
	authorizations: {
		group: 'authorizations',
		schema: 'authorizationResponse',
		topics: {
			create: 'An authorization transaction is created.',
			succeeded: 'An authorization transaction has been successfully executed.',
			failed: 'An authorization transaction failed its execution.',
		},
	},
	avalara_accounts: {
		group: 'avalaraAccounts',
		schema: 'avalaraAccountResponse',
		topics: {
			invoice_committed: 'Invoice for Avalara account gets committed.',
			invoice_refunded: 'Invoice for Avalara account gets refunded.',
			invoice_commit_failed: 'Commit for Avalara account invoice failed.',
			invoice_refund_failed: 'Refund for Avalara account invoice failed.',
		},
	},
	bundles: {
		group: 'bundles',
		schema: 'bundleResponse',
		topics: {
			tagged: 'One or more existing tags are associated with a bundle.',
		},
	},
	buy_x_pay_y_promotions: {
		group: 'buyXPayYPromotions',
		schema: 'buyXPayYPromotionResponse',
		topics: {
			create: 'A buy X pay Y promotion is created.',
			tagged:
				'One or more existing tags are associated with a buy X pay Y promotion.',
			destroy: 'An existing buy_x_pay_y_promotions object is deleted.',
		},
	},
	captures: {
		group: 'captures',
		schema: 'captureResponse',
		topics: {
			create: 'A capture transaction is created.',
			succeeded: 'A capture transaction has been successfully executed.',
			failed: 'A capture transaction failed its execution.',
		},
	},
	cleanups: {
		group: 'cleanups',
		schema: 'cleanupResponse',
		topics: {
			create: 'A new cleanup is created.',
			start: 'An existing cleanup status is set to in_progress.',
			complete: 'An existing cleanup status is set to completed.',
			interrupt: 'An existing cleanup status is set to interrupted.',
			destroy: 'An existing clenups object is deleted.',
		},
	},
	coupons: {
		group: 'coupons',
		schema: 'couponResponse',
		topics: {
			tagged: 'One or more existing tags are associated with a coupon.',
		},
	},
	customer_addresses: {
		group: 'customerAddresses',
		schema: 'customerAddressResponse',
		topics: {
			create: 'A new customer address is created.',
			destroy: 'An existing customer_addresses object is deleted.',
		},
	},
	customer_password_resets: {
		group: 'customerPasswordResets',
		schema: 'customerPasswordResetResponse',
		topics: {
			create: 'A customer password reset process is initiated.',
			destroy: 'An existing customer_password_resets object is deleted.',
			reset_password: 'A customer password is reset.',
		},
	},
	customer_subscriptions: {
		group: 'customerSubscriptions',
		schema: 'customerSubscriptionResponse',
		topics: {
			create: 'A new customer subscription is created.',
			destroy: 'An existing customer_subscriptions object is deleted.',
		},
	},
	customers: {
		group: 'customers',
		schema: 'customerResponse',
		topics: {
			create: 'A new customer is created.',
			acquired: 'An existing customer status is set to acquired.',
			repeat: 'An existing customer status is set to repeat.',
			create_password: 'A new password for a customer is created.',
			metadata_update: 'An existing customer metatdata are updated.',
			tagged: 'One or more existing tags are associated with a customer.',
			destroy: 'An existing customers object is deleted.',
			anonymization_started:
				'A customer anonymization request has been taken over.',
			anonymization_completed:
				'A customer anonymization process has been successfully completed.',
			anonymization_failed: 'A customer anonymization process failed.',
			anonymization_cancelled:
				'An ongoing customer anonymization process (not yet completed) has been cancelled.',
		},
	},
	exports: {
		group: 'exports',
		schema: 'exportResponse',
		topics: {
			create: 'A new export is created.',
			start: 'An existing export status is set to in_progress.',
			complete: 'An existing export status is set to completed.',
			interrupt: 'An existing export status is set to interrupted.',
			destroy: 'An existing exports object is deleted.',
		},
	},
	external_promotions: {
		group: 'externalPromotions',
		schema: 'externalPromotionResponse',
		topics: {
			create: 'An external promotion is created.',
			tagged:
				'One or more existing tags are associated with an external promotion.',
			destroy: 'An existing external_promotions object is deleted.',
			failed: 'An existing external promotion failed to apply.',
		},
	},
	fixed_amount_promotions: {
		group: 'fixedAmountPromotions',
		schema: 'fixedAmountPromotionResponse',
		topics: {
			create: 'A fixed amount promotion is created.',
			tagged:
				'One or more existing tags are associated with a fixed amount promotion.',
			destroy: 'An existing fixed_amount_promotions object is deleted.',
		},
	},
	fixed_price_promotions: {
		group: 'fixedPricePromotions',
		schema: 'fixedPricePromotionResponse',
		topics: {
			create: 'A fixed price promotion is created.',
			tagged:
				'One or more existing tags are associated with a fixed price promotion.',
			destroy: 'An existing fixed_price_promotions object is deleted.',
		},
	},
	flex_promotions: {
		group: 'flexPromotions',
		schema: 'flexPromotionResponse',
		topics: {
			create: 'A flex promotion is created.',
			tagged: 'One or more existing tags are associated with a flex promotion.',
			destroy: 'An existing flex_promotions object is deleted.',
		},
	},
	free_gift_promotions: {
		group: 'freeGiftPromotions',
		schema: 'freeGiftPromotionResponse',
		topics: {
			create: 'A free gift promotion is created.',
			tagged:
				'One or more existing tags are associated with a free gift promotion.',
			destroy: 'An existing free_gift_promotions object is deleted.',
		},
	},
	free_shipping_promotions: {
		group: 'freeShippingPromotions',
		schema: 'freeShippingPromotionResponse',
		topics: {
			create: 'A free shipping promotion is created.',
			tagged:
				'One or more existing tags are associated with a free shipping promotion.',
			destroy: 'An existing free_shipping_promotions object is deleted.',
		},
	},
	gift_cards: {
		group: 'giftCards',
		schema: 'giftCardResponse',
		topics: {
			create: 'A new gift card is created.',
			purchase: 'An existing gift card is purchased.',
			activate: 'An existing gift card status is set to active.',
			deactivate: 'An active gift card status is set to inactive.',
			redeem: 'An existing gift card status is set to redeemed.',
			use: 'A gift card is used to pay for an order.',
			tagged: 'One or more existing tags are associated with a gift card.',
			destroy: 'An existing gift_cards object is deleted.',
		},
	},
	imports: {
		group: 'imports',
		schema: 'importResponse',
		topics: {
			create: 'A new import is created.',
			start: 'An existing import status is set to in_progress.',
			complete: 'An existing import status is set to completed.',
			interrupt: 'An existing import status is set to interrupted.',
			destroy: 'An existing imports object is deleted.',
		},
	},
	in_stock_subscriptions: {
		group: 'inStockSubscriptions',
		schema: 'inStockSubscriptionResponse',
		topics: {
			create: 'A new in-stock subscription is created.',
			activate: 'An existing in-stock subscription status is set to active.',
			deactivate:
				'An existing in-stock subscription status is set to inactive.',
			notify: 'An existing in-stock subscription status is set to notified.',
			destroy: 'An existing in_stock_subscriptions object is deleted.',
		},
	},
	line_item_options: {
		group: 'lineItemOptions',
		schema: 'lineItemOptionResponse',
		topics: {
			tagged:
				'One or more existing tags are associated with a line item option.',
		},
	},
	line_items: {
		group: 'lineItems',
		schema: 'lineItemResponse',
		topics: {
			tagged: 'One or more existing tags are associated with a line item.',
		},
	},
	order_copies: {
		group: 'orderCopies',
		schema: 'orderCopyResponse',
		topics: {
			create: 'A new order copy is created.',
			destroy: 'An existing orders order_copies object is deleted.',
			start: 'An existing order copy started.',
			fail: 'An existing order copy failed.',
			complete: 'An existing order copy has been completed.',
		},
	},
	order_subscriptions: {
		group: 'orderSubscriptions',
		schema: 'orderSubscriptionResponse',
		topics: {
			create: 'A new order subscription is created.',
			destroy: 'An existing orders order_subscriptions object is deleted.',
			activate: 'An existing order subscription has been activated.',
			deactivate: 'An existing order subscription has been deactivated.',
			pending: 'An existing order subscription status is set to pending.',
			cancel: 'An existing order subscription has been cancelled.',
			last_run_failed:
				'The last run of an existing order subscription has failed.',
			last_run_succeeded:
				'The last run of an existing order subscription has succeeded.',
			renewal:
				'An existing order subscription is going to be renewed within the specified renewal alert period.',
		},
	},
	orders: {
		group: 'orders',
		schema: 'orderResponse',
		topics: {
			create: 'A new order is created.',
			draft: 'An existing order status is set to draft.',
			pending: 'An existing order status is set to pending.',
			placing: 'An existing order status is set to placing.',
			place: 'An existing order status is set to placed.',
			start_editing:
				'An existing order status is moved from placed to editing.',
			stop_editing:
				'An existing order status is moved back from editing to placed.',
			approve: 'An existing order status is set to approved.',
			cancel: 'An existing order status is set to cancelled.',
			authorize:
				'An existing order payment status is set to authorized or partially_authorized (in the latter case, multiple events are fired until the authorization balance is zero).',
			void: 'An existing order payment status is set to voided or partially_voided (in the latter case, multiple events are fired until the void balance is zero).',
			pay: 'An existing order payment status is set to paid or partially_paid (in the latter case, multiple events are fired until the capture balance is zero).',
			refund:
				'An existing order payment status is set to refunded or partially_refunded (in the latter case, multiple events are fired until the refund balance is zero).',
			start_fulfilling:
				'An existing order fulfillment status is set to in_progress.',
			cancel_fulfilling:
				'An existing order with fulfillment status in_progress is cancelled.',
			fulfill: 'An existing order fulfillment status is set to fulfilled.',
			rebuild_shipments: "An existing order's shipments are rebuilt.",
			create_subscriptions:
				'An order subscription automatic generation from line items with frequency is triggered.',
			cancel_subscriptions:
				'An order subscription automatic cancellation due to the related source order cancellation has started.',
			tagged: 'One or more existing tags are associated with an order.',
			tax_calculation_failed: 'Tax calculation failed for an existing order.',
			destroy: 'An existing orders object is deleted.',
		},
	},
	parcels: {
		group: 'parcels',
		schema: 'parcelResponse',
		topics: {
			create: 'A new parcel is created.',
			destroy: 'An existing orders parcels object is deleted.',
			pre_transit: 'An existing parcel tracking status is set to pre_transit.',
			in_transit: 'An existing parcel tracking status is set to in_transit.',
			out_for_delivery:
				'An existing parcel tracking status is set to out_for_delivery.',
			delivered: 'An existing parcel tracking status is set to delivered.',
			shipped: 'An existing parcel tracking status is set to shipped.',
			available_for_pickup:
				'An existing parcel tracking status is set to available_for_pickup.',
			booked: 'An existing parcel tracking status is set to booked.',
			return_to_sender:
				'An existing parcel tracking status is set to return_to_sender.',
			cancelled: 'An existing parcel tracking status is set to cancelled.',
			failure: 'An existing parcel tracking status is set to failure.',
		},
	},
	percentage_discount_promotions: {
		group: 'percentageDiscountPromotions',
		schema: 'percentageDiscountPromotionResponse',
		topics: {
			create: 'A new percentage discount promotion is created.',
			tagged:
				'One or more existing tags are associated with a percentage discount promotion.',
			destroy: 'An existing percentage_discount_promotions object is deleted.',
		},
	},
	price_frequency_tiers: {
		group: 'priceFrequencyTiers',
		schema: 'priceFrequencyTierResponse',
		topics: {
			create: 'A new price frequency tier is created.',
			destroy: 'An existing price_frequency_tiers object is deleted.',
		},
	},
	price_list_schedulers: {
		group: 'priceListSchedulers',
		schema: 'priceListSchedulerResponse',
		topics: {
			activated: 'An existing price list scheduler has become active.',
			expired: 'A previously active price list scheduler has expired.',
		},
	},
	price_volume_tiers: {
		group: 'priceVolumeTiers',
		schema: 'priceVolumeTierResponse',
		topics: {
			create: 'A new price volume tier is created.',
			destroy: 'An existing price_volume_tiers object is deleted.',
		},
	},
	promotions: {
		group: 'promotions',
		schema: 'promotionResponse',
		topics: {
			create: 'A new promotion is created (regardless of the type).',
			tagged:
				'One or more existing tags are associated with a promotion (regardless of the type).',
			destroy: 'An existing promotions object is deleted.',
		},
	},
	recurring_order_copies: {
		group: 'recurringOrderCopies',
		schema: 'recurringOrderCopyResponse',
		topics: {
			create: 'A new recurring order copy is created.',
			destroy: 'An existing orders recurring_order_copies object is deleted.',
			start: 'An existing recurring order copy started.',
			fail: 'An existing recurring order copy failed.',
			complete: 'An existing recurring order copy has been completed.',
		},
	},
	refunds: {
		group: 'refunds',
		schema: 'refundResponse',
		topics: {
			create: 'A refund transaction is created.',
			succeeded: 'A refund transaction has been successfully executed.',
			failed: 'A refund transaction failed its execution.',
		},
	},
	returns: {
		group: 'returns',
		schema: 'returnResponse',
		topics: {
			create: 'A new return is created.',
			cancel: 'An existing return status is set to cancelled.',
			request: 'An existing return status is set to requested.',
			pending: 'An existing return status is set to pending.',
			approve: 'An existing return status is set to approved.',
			reject: 'An existing return status is set to rejected.',
			ship: 'An existing return status is set to shipped.',
			receive: 'An existing return status is set to received.',
			refund: 'An existing return status is set to refunded.',
			restock: "An existing return's line items are restocked.",
			tagged: 'One or more existing tags are associated with a return.',
			destroy: 'An existing returns object is deleted.',
		},
	},
	shipments: {
		group: 'shipments',
		schema: 'shipmentResponse',
		topics: {
			tagged: 'One or more existing tags are associated with a shipment.',
			upcoming: 'An existing shipment status is set to upcoming.',
			cancel: 'An existing shipment status is set to cancelled.',
			on_hold: 'An existing shipment status is set to on_hold.',
			picking: 'An existing shipment status is set to picking.',
			packing: 'An existing shipment status is set to packing.',
			ready_to_ship: 'An existing shipment status is set to ready_to_ship.',
			ship: 'An existing shipment status is set to shipped.',
			deliver: 'An existing shipment status is set to delivered.',
		},
	},
	shipping_weight_tiers: {
		group: 'shippingWeightTiers',
		schema: 'shippingWeightTierResponse',
		topics: {
			create: 'A new shipping weight tier is created.',
			destroy: 'An existing shipping_weight_tiers object is deleted.',
		},
	},
	sku_options: {
		group: 'skuOptions',
		schema: 'skuOptionResponse',
		topics: {
			tagged: 'One or more existing tags are associated with an SKU option.',
		},
	},
	skus: {
		group: 'skus',
		schema: 'skuResponse',
		topics: {
			tagged: 'One or more existing tags are associated with an SKU.',
		},
	},
	stock_transfers: {
		group: 'stockTransfers',
		schema: 'stockTransferResponse',
		topics: {
			create: 'A new stock transfer is created.',
			upcoming: 'An existing stock transfer status is set to upcoming.',
			picking: 'An existing stock transfer status is set to picking.',
			in_transit: 'An existing stock transfer status is set to in_transit.',
			complete: 'An existing stock transfer status is set to completed.',
			cancel: 'An existing stock transfer status is set to cancelled',
			on_hold: 'An existing stock transfer status is set to on_hold.',
			destroy: 'An existing stock_transfers object is deleted',
		},
	},
	transactions: {
		group: 'transactions',
		schema: 'transactionResponse',
		topics: {
			create: 'A new transaction is created (regardless of the type).',
			refused:
				'A successful transaction has been refused by the payment gateway (i.e. the transaction succeeded attribute has changed from true to false).',
		},
	},
	voids: {
		group: 'voids',
		schema: 'voidResponse',
		topics: {
			create: 'A void transaction is created.',
			succeeded: 'A void transaction has been successfully executed.',
			failed: 'A void transaction failed its execution.',
		},
	},
} as const;
