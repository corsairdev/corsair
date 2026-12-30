export const scopes = {
	appUninstalled: 'store/app/uninstalled',
	brandMetafieldCreated: 'store/brand/metafield/created',
	brandMetafieldDeleted: 'store/brand/metafield/deleted',
	brandMetafieldUpdated: 'store/brand/metafield/updated',
	cartAbandoned: 'store/cart/abandoned',
	cartConverted: 'store/cart/converted',
	cartCouponApplied: 'store/cart/couponApplied',
	cartCreated: 'store/cart/created',
	cartDeleted: 'store/cart/deleted',
	cartLineItemCreated: 'store/cart/lineItem/created',
	cartLineItemDeleted: 'store/cart/lineItem/deleted',
	cartLineItemUpdated: 'store/cart/lineItem/updated',
	cartMetafieldCreated: 'store/cart/metafield/created',
	cartMetafieldDeleted: 'store/cart/metafield/deleted',
	cartMetafieldUpdated: 'store/cart/metafield/updated',
	cartUpdated: 'store/cart/updated',
	categoryCreated: 'store/category/created',
	categoryDeleted: 'store/category/deleted',
	categoryMetafieldCreated: 'store/category/metafield/created',
	categoryMetafieldDeleted: 'store/category/metafield/deleted',
	categoryMetafieldUpdated: 'store/category/metafield/updated',
	categoryUpdated: 'store/category/updated',
	channelCreated: 'store/channel/created',
	channelMetafieldCreated: 'store/channel/metafield/created',
	channelMetafieldDeleted: 'store/channel/metafield/deleted',
	channelMetafieldUpdated: 'store/channel/metafield/updated',
	channelUpdated: 'store/channel/updated',
	channelIdCartAbandoned: 'store/channel/{channel_id}/cart/abandoned',
	channelIdCartConverted: 'store/channel/{channel_id}/cart/converted',
	channelIdCartCouponApplied: 'store/channel/{channel_id}/cart/couponApplied',
	channelIdCartCreated: 'store/channel/{channel_id}/cart/created',
	channelIdCartDeleted: 'store/channel/{channel_id}/cart/deleted',
	channelIdCartLineItemCreated:
		'store/channel/{channel_id}/cart/lineItem/created',
	channelIdCartLineItemDeleted:
		'store/channel/{channel_id}/cart/lineItem/deleted',
	channelIdCartLineItemUpdated:
		'store/channel/{channel_id}/cart/lineItem/updated',
	channelIdCartUpdated: 'store/channel/{channel_id}/cart/updated',
	channelIdCategoryCreated: 'store/channel/{channel_id}/category/created',
	channelIdCategoryDeleted: 'store/channel/{channel_id}/category/deleted',
	channelIdCategoryProductAssigned:
		'store/channel/{channel_id}/category/product/assigned',
	channelIdCategoryProductUnassigned:
		'store/channel/{channel_id}/category/product/unassigned',
	channelIdCategoryUpdated: 'store/channel/{channel_id}/category/updated',
	channelIdCategoryTreeUpdated:
		'store/channel/{channel_id}/categoryTree/updated',
	channelIdEmailTemplatesDeleted:
		'store/channel/{channel_id}/email/templates/deleted',
	channelIdEmailTemplatesUpdated:
		'store/channel/{channel_id}/email/templates/updated',
	channelIdNotificationsAbandonedCartUpdated:
		'store/channel/{channel_id}/notifications/abandonedCart/updated',
	channelIdNotificationsInventoryUpdated:
		'store/channel/{channel_id}/notifications/inventory/updated',
	channelIdNotificationsOrderUpdated:
		'store/channel/{channel_id}/notifications/order/updated',
	channelIdOrderArchived: 'store/channel/{channel_id}/order/archived',
	channelIdOrderCreated: 'store/channel/{channel_id}/order/created',
	channelIdOrderMessageCreated:
		'store/channel/{channel_id}/order/message/created',
	channelIdOrderRefundCreated:
		'store/channel/{channel_id}/order/refund/created',
	channelIdOrderStatusUpdated: 'store/channel/{channel_id}/order/statusUpdated',
	channelIdOrderUpdated: 'store/channel/{channel_id}/order/updated',
	channelIdPageCreated: 'store/channel/{channel_id}/page/created',
	channelIdPageUpdated: 'store/channel/{channel_id}/page/updated',
	channelIdProductAssigned: 'store/channel/{channel_id}/product/assigned',
	channelIdProductUnassigned: 'store/channel/{channel_id}/product/unassigned',
	channelIdScriptCreated: 'store/channel/{channel_id}/script/created',
	channelIdScriptUpdated: 'store/channel/{channel_id}/script/updated',
	channelIdSettingsCatalogUpdated:
		'store/channel/{channel_id}/settings/catalog/updated',
	channelIdSettingsCategoryUpdated:
		'store/channel/{channel_id}/settings/category/updated',
	channelIdSettingsCheckoutUpdated:
		'store/channel/{channel_id}/settings/checkout/updated',
	channelIdSettingsCurrencyUpdated:
		'store/channel/{channel_id}/settings/currency/updated',
	channelIdSettingsCustomerUpdated:
		'store/channel/{channel_id}/settings/customer/updated',
	channelIdSettingsEmailStatusDeleted:
		'store/channel/{channel_id}/settings/emailStatus/deleted',
	channelIdSettingsEmailStatusUpdated:
		'store/channel/{channel_id}/settings/emailStatus/updated',
	channelIdSettingsFaviconImageUpdated:
		'store/channel/{channel_id}/settings/favicon/image/updated',
	channelIdSettingsInventoryUpdated:
		'store/channel/{channel_id}/settings/inventory/updated',
	channelIdSettingsLocaleAdded:
		'store/channel/{channel_id}/settings/locale/added',
	channelIdSettingsLocaleDeleted:
		'store/channel/{channel_id}/settings/locale/deleted',
	channelIdSettingsLocaleUpdated:
		'store/channel/{channel_id}/settings/locale/updated',
	channelIdSettingsLogoImageUpdated:
		'store/channel/{channel_id}/settings/logo/image/updated',
	channelIdSettingsLogoUpdated:
		'store/channel/{channel_id}/settings/logo/updated',
	channelIdSettingsProductUpdated:
		'store/channel/{channel_id}/settings/product/updated',
	channelIdSettingsProfileUpdated:
		'store/channel/{channel_id}/settings/profile/updated',
	channelIdSettingsRobotsUpdated:
		'store/channel/{channel_id}/settings/robots/updated',
	channelIdSettingsRouteUpdated:
		'store/channel/{channel_id}/settings/route/updated',
	channelIdSettingsSearchUpdated:
		'store/channel/{channel_id}/settings/search/updated',
	channelIdSettingsSearchContextFiltersUpdated:
		'store/channel/{channel_id}/settings/searchContextFilters/updated',
	channelIdSettingsSecurityUpdated:
		'store/channel/{channel_id}/settings/security/updated',
	channelIdSettingsSeoUpdated:
		'store/channel/{channel_id}/settings/seo/updated',
	channelIdSettingsSiteCheckoutUrlDeleted:
		'store/channel/{channel_id}/settings/site/checkoutUrl/deleted',
	channelIdSettingsSiteCheckoutUrlUpdated:
		'store/channel/{channel_id}/settings/site/checkoutUrl/updated',
	channelIdSettingsSiteUpdated:
		'store/channel/{channel_id}/settings/site/updated',
	channelIdSocialMediaLinksUpdated:
		'store/channel/{channel_id}/socialMediaLinks/updated',
	channelIdThemeConfigurationActivated:
		'store/channel/{channel_id}/theme/configuration/activated',
	channelIdThemeConfigurationCreated:
		'store/channel/{channel_id}/theme/configuration/created',
	customerAddressCreated: 'store/customer/address/created',
	customerAddressDeleted: 'store/customer/address/deleted',
	customerAddressUpdated: 'store/customer/address/updated',
	customerChannelLoginAccessUpdated:
		'store/customer/channel/login/access/updated',
	customerCreated: 'store/customer/created',
	customerDeleted: 'store/customer/deleted',
	customerMetafieldCreated: 'store/customer/metafield/created',
	customerMetafieldDeleted: 'store/customer/metafield/deleted',
	customerMetafieldUpdated: 'store/customer/metafield/updated',
	customerPaymentInstrumentDefaultUpdated:
		'store/customer/payment/instrument/default/updated',
	customerUpdated: 'store/customer/updated',
	hookDeliveryException: 'store/hook/deliveryException',
	informationUpdated: 'store/information/updated',
	inventoryLocationCreated: 'store/inventory/location/created',
	inventoryLocationDeleted: 'store/inventory/location/deleted',
	inventoryLocationMetafieldCreated:
		'store/inventory/location/metafield/created',
	inventoryLocationMetafieldDeleted:
		'store/inventory/location/metafield/deleted',
	inventoryLocationMetafieldUpdated:
		'store/inventory/location/metafield/updated',
	inventoryLocationUpdated: 'store/inventory/location/updated',
	metafieldCreated: 'store/metafield/created',
	metafieldDeleted: 'store/metafield/deleted',
	metafieldUpdated: 'store/metafield/updated',
	modifierUpdated: 'store/modifier/updated',
	optionUpdated: 'store/option/updated',
	orderArchived: 'store/order/archived',
	orderCreated: 'store/order/created',
	orderMessageCreated: 'store/order/message/created',
	orderMetafieldCreated: 'store/order/metafield/created',
	orderMetafieldDeleted: 'store/order/metafield/deleted',
	orderMetafieldUpdated: 'store/order/metafield/updated',
	orderRefundCreated: 'store/order/refund/created',
	orderStatusUpdated: 'store/order/statusUpdated',
	orderTransactionCreated: 'store/order/transaction/created',
	orderTransactionUpdated: 'store/order/transaction/updated',
	orderUpdated: 'store/order/updated',
	priceListActivated: 'store/priceList/activated',
	priceListAssignmentUpdated: 'store/priceList/assignment/updated',
	priceListCreated: 'store/priceList/created',
	priceListDeactivated: 'store/priceList/deactivated',
	priceListRecordCreated: 'store/priceList/record/created',
	priceListRecordDeleted: 'store/priceList/record/deleted',
	priceListRecordUpdated: 'store/priceList/record/updated',
	priceListRecordsCreated: 'store/priceList/records/created',
	priceListRecordsDeleted: 'store/priceList/records/deleted',
	priceListRecordsUpdated: 'store/priceList/records/updated',
	priceListUpdated: 'store/priceList/updated',
	priceListsDeleted: 'store/priceLists/deleted',
	productCreated: 'store/product/created',
	productDeleted: 'store/product/deleted',
	productInventoryOrderUpdated: 'store/product/inventory/order/updated',
	productInventoryUpdated: 'store/product/inventory/updated',
	productMetafieldCreated: 'store/product/metafield/created',
	productMetafieldDeleted: 'store/product/metafield/deleted',
	productMetafieldUpdated: 'store/product/metafield/updated',
	productUpdated: 'store/product/updated',
	productVariantMetafieldCreated: 'store/product/variant/metafield/created',
	productVariantMetafieldDeleted: 'store/product/variant/metafield/deleted',
	productVariantMetafieldUpdated: 'store/product/variant/metafield/updated',
	redirectsUpdated: 'store/redirects/updated',
	shipmentCreated: 'store/shipment/created',
	shipmentDeleted: 'store/shipment/deleted',
	shipmentUpdated: 'store/shipment/updated',
	skuCreated: 'store/sku/created',
	skuDeleted: 'store/sku/deleted',
	skuInventoryOrderUpdated: 'store/sku/inventory/order/updated',
	skuInventoryUpdated: 'store/sku/inventory/updated',
	skuUpdated: 'store/sku/updated',
	storeMetafieldCreated: 'store/store/metafield/created',
	storeMetafieldDeleted: 'store/store/metafield/deleted',
	storeMetafieldUpdated: 'store/store/metafield/updated',
	subscriberCreated: 'store/subscriber/created',
	subscriberDeleted: 'store/subscriber/deleted',
	subscriberUpdated: 'store/subscriber/updated',
} as const;

export const dataFields = {
	appUninstalled: {},
	brandMetafieldCreated: {
		metafield_id: ['int'],
		namespace: ['str'],
		resource_id: ['str'],
	},
	brandMetafieldDeleted: {
		metafield_id: ['int'],
		namespace: ['str'],
		resource_id: ['str'],
	},
	brandMetafieldUpdated: {
		metafield_id: ['int'],
		namespace: ['str'],
		resource_id: ['str'],
	},
	cartAbandoned: {
		id: ['str'],
		token: ['str'],
		type: ['str'],
	},
	cartConverted: {
		id: ['str'],
		orderId: ['int'],
		type: ['str'],
	},
	cartCouponApplied: {
		couponId: ['int'],
		id: ['str'],
		type: ['str'],
	},
	cartCreated: {
		id: ['str'],
		type: ['str'],
	},
	cartDeleted: {
		couponId: ['int'],
		id: ['str'],
		orderId: ['int'],
		token: ['str'],
		type: ['str'],
	},
	cartLineItemCreated: {
		cartId: ['str'],
		id: ['str'],
		type: ['str'],
	},
	cartLineItemDeleted: {
		cartId: ['str'],
		id: ['str'],
		type: ['str'],
	},
	cartLineItemUpdated: {
		cartId: ['str'],
		id: ['str'],
		type: ['str'],
	},
	cartMetafieldCreated: {
		metafield_id: ['int'],
		namespace: ['str'],
		resource_id: ['str'],
	},
	cartMetafieldDeleted: {
		metafield_id: ['int'],
		namespace: ['str'],
		resource_id: ['str'],
	},
	cartMetafieldUpdated: {
		metafield_id: ['int'],
		namespace: ['str'],
		resource_id: ['str'],
	},
	cartUpdated: {
		couponId: ['int'],
		id: ['str'],
		orderId: ['int'],
		token: ['str'],
		type: ['str'],
	},
	categoryCreated: {
		id: ['int'],
		type: ['str'],
	},
	categoryDeleted: {
		id: ['int'],
		type: ['str'],
	},
	categoryMetafieldCreated: {
		metafield_id: ['int'],
		namespace: ['str'],
		resource_id: ['str'],
	},
	categoryMetafieldDeleted: {
		metafield_id: ['int'],
		namespace: ['str'],
		resource_id: ['str'],
	},
	categoryMetafieldUpdated: {
		metafield_id: ['int'],
		namespace: ['str'],
		resource_id: ['str'],
	},
	categoryUpdated: {
		id: ['int'],
		type: ['str'],
	},
	channelCreated: {
		id: ['int'],
		type: ['str'],
	},
	channelMetafieldCreated: {
		metafield_id: ['int'],
		namespace: ['str'],
		resource_id: ['str'],
	},
	channelMetafieldDeleted: {
		metafield_id: ['int'],
		namespace: ['str'],
		resource_id: ['str'],
	},
	channelMetafieldUpdated: {
		metafield_id: ['int'],
		namespace: ['str'],
		resource_id: ['str'],
	},
	channelUpdated: {
		id: ['int'],
		type: ['str'],
	},
	channelIdCartAbandoned: {
		cart_id: ['str'],
	},
	channelIdCartConverted: {
		cart_id: ['str'],
	},
	channelIdCartCouponApplied: {
		cart_id: ['str'],
	},
	channelIdCartCreated: {
		cart_id: ['str'],
	},
	channelIdCartDeleted: {
		cart_id: ['str'],
	},
	channelIdCartLineItemCreated: {
		cart_id: ['str'],
		cart_item_id: ['str'],
	},
	channelIdCartLineItemDeleted: {
		cart_id: ['str'],
		cart_item_id: ['str'],
	},
	channelIdCartLineItemUpdated: {
		cart_id: ['str'],
		cart_item_id: ['str'],
	},
	channelIdCartUpdated: {
		cart_id: ['str'],
	},
	channelIdCategoryCreated: {
		category_id: ['int'],
		tree_id: ['int'],
	},
	channelIdCategoryDeleted: {
		category_id: ['int'],
		tree_id: ['int'],
	},
	channelIdCategoryProductAssigned: {},
	channelIdCategoryProductUnassigned: {},
	channelIdCategoryUpdated: {
		category_id: ['int'],
		tree_id: ['int'],
	},
	channelIdCategoryTreeUpdated: {
		tree_id: ['int'],
	},
	channelIdEmailTemplatesDeleted: {},
	channelIdEmailTemplatesUpdated: {},
	channelIdNotificationsAbandonedCartUpdated: {},
	channelIdNotificationsInventoryUpdated: {},
	channelIdNotificationsOrderUpdated: {},
	channelIdOrderArchived: {
		order_id: ['int'],
	},
	channelIdOrderCreated: {
		order_id: ['int'],
	},
	channelIdOrderMessageCreated: {},
	channelIdOrderRefundCreated: {},
	channelIdOrderStatusUpdated: {
		order_id: ['int'],
	},
	channelIdOrderUpdated: {
		order_id: ['int'],
	},
	channelIdPageCreated: {
		page_id: ['int'],
	},
	channelIdPageUpdated: {
		page_id: ['int'],
	},
	channelIdProductAssigned: {
		product_id: ['int'],
	},
	channelIdProductUnassigned: {
		product_id: ['int'],
	},
	channelIdScriptCreated: {
		uuid: ['str'],
	},
	channelIdScriptUpdated: {
		uuid: ['str'],
	},
	channelIdSettingsCatalogUpdated: {},
	channelIdSettingsCategoryUpdated: {},
	channelIdSettingsCheckoutUpdated: {},
	channelIdSettingsCurrencyUpdated: {},
	channelIdSettingsCustomerUpdated: {},
	channelIdSettingsEmailStatusDeleted: {
		template_kind: ['str'],
	},
	channelIdSettingsEmailStatusUpdated: {
		template_kind: ['str'],
	},
	channelIdSettingsFaviconImageUpdated: {},
	channelIdSettingsInventoryUpdated: {},
	channelIdSettingsLocaleAdded: {},
	channelIdSettingsLocaleDeleted: {},
	channelIdSettingsLocaleUpdated: {},
	channelIdSettingsLogoImageUpdated: {},
	channelIdSettingsLogoUpdated: {},
	channelIdSettingsProductUpdated: {},
	channelIdSettingsProfileUpdated: {},
	channelIdSettingsRobotsUpdated: {},
	channelIdSettingsRouteUpdated: {
		site_id: ['int'],
	},
	channelIdSettingsSearchUpdated: {},
	channelIdSettingsSearchContextFiltersUpdated: {
		category_id: ['int'],
	},
	channelIdSettingsSecurityUpdated: {},
	channelIdSettingsSeoUpdated: {},
	channelIdSettingsSiteCheckoutUrlDeleted: {},
	channelIdSettingsSiteCheckoutUrlUpdated: {},
	channelIdSettingsSiteUpdated: {
		site_id: ['int'],
	},
	channelIdSocialMediaLinksUpdated: {},
	channelIdThemeConfigurationActivated: {
		configuration_id: ['str'],
		theme_id: ['str'],
		variation_id: ['str'],
		version_id: ['str'],
	},
	channelIdThemeConfigurationCreated: {
		configuration_id: ['str'],
		theme_id: ['str'],
		variation_id: ['str'],
		version_id: ['str'],
	},
	customerAddressCreated: {
		address: ['dict'],
		id: ['int'],
		type: ['str'],
	},
	customerAddressDeleted: {
		address: ['dict'],
		id: ['int'],
		type: ['str'],
	},
	customerAddressUpdated: {
		address: ['dict'],
		id: ['int'],
		type: ['str'],
	},
	customerChannelLoginAccessUpdated: {
		channel_ids: ['list'],
		customer_id: ['int'],
	},
	customerCreated: {
		channel_ids: ['list'],
		id: ['int'],
		origin_channel_id: ['int'],
		type: ['str'],
	},
	customerDeleted: {
		channel_ids: ['list'],
		id: ['int'],
		origin_channel_id: ['int'],
		type: ['str'],
	},
	customerMetafieldCreated: {
		metafield_id: ['int'],
		namespace: ['str'],
		resource_id: ['str'],
	},
	customerMetafieldDeleted: {
		metafield_id: ['int'],
		namespace: ['str'],
		resource_id: ['str'],
	},
	customerMetafieldUpdated: {
		metafield_id: ['int'],
		namespace: ['str'],
		resource_id: ['str'],
	},
	customerPaymentInstrumentDefaultUpdated: {},
	customerUpdated: {
		channel_ids: ['list'],
		id: ['int'],
		origin_channel_id: ['int'],
		type: ['str'],
	},
	hookDeliveryException: {
		error_code: ['int'],
		id: ['int'],
		message: ['str'],
		type: ['str'],
	},
	informationUpdated: {
		type: ['str'],
	},
	inventoryLocationCreated: {
		location_id: ['int'],
	},
	inventoryLocationDeleted: {
		location_id: ['int'],
	},
	inventoryLocationMetafieldCreated: {
		metafield_id: ['int'],
		namespace: ['str'],
		resource_id: ['str'],
	},
	inventoryLocationMetafieldDeleted: {
		metafield_id: ['int'],
		namespace: ['str'],
		resource_id: ['str'],
	},
	inventoryLocationMetafieldUpdated: {
		metafield_id: ['int'],
		namespace: ['str'],
		resource_id: ['str'],
	},
	inventoryLocationUpdated: {
		location_id: ['int'],
	},
	metafieldCreated: {
		metafield_id: ['int'],
		namespace: ['str'],
		resource_id: ['str'],
		resource_type: ['str'],
	},
	metafieldDeleted: {
		metafield_id: ['int'],
		namespace: ['str'],
		resource_id: ['str'],
		resource_type: ['str'],
	},
	metafieldUpdated: {
		metafield_id: ['int'],
		namespace: ['str'],
		resource_id: ['str'],
		resource_type: ['str'],
	},
	modifierUpdated: {
		affected_product_ids: ['list'],
		context: ['dict'],
		id: ['int'],
		type: ['str'],
	},
	optionUpdated: {
		affected_product_ids: ['list'],
		context: ['dict'],
		id: ['int'],
		type: ['str'],
	},
	orderArchived: {
		id: ['int'],
		status: ['dict'],
		type: ['str'],
	},
	orderCreated: {
		id: ['int'],
		type: ['str'],
	},
	orderMessageCreated: {
		id: ['int'],
		message: ['dict'],
		type: ['str'],
	},
	orderMetafieldCreated: {
		metafield_id: ['int'],
		namespace: ['str'],
		resource_id: ['str'],
	},
	orderMetafieldDeleted: {
		metafield_id: ['int'],
		namespace: ['str'],
		resource_id: ['str'],
	},
	orderMetafieldUpdated: {
		metafield_id: ['int'],
		namespace: ['str'],
		resource_id: ['str'],
	},
	orderRefundCreated: {
		id: ['int'],
		refund: ['dict'],
		type: ['str'],
	},
	orderStatusUpdated: {
		id: ['int'],
		status: ['dict'],
		type: ['str'],
	},
	orderTransactionCreated: {
		order_id: ['str'],
		platform_transaction_id: ['str'],
		provider_transaction_id: ['str'],
		result: ['dict'],
		transaction_id: ['str'],
		transaction_status: ['str'],
		transaction_type: ['str'],
		type: ['str'],
	},
	orderTransactionUpdated: {
		order_id: ['str'],
		platform_transaction_id: ['str'],
		provider_transaction_id: ['str'],
		result: ['dict'],
		transaction_id: ['str'],
		transaction_status: ['str'],
		transaction_type: ['str'],
		type: ['str'],
	},
	orderUpdated: {
		id: ['int'],
		status: ['dict'],
		type: ['str'],
	},
	priceListActivated: {
		price_list_id: ['int'],
	},
	priceListAssignmentUpdated: {
		channel_id: ['int'],
		customer_group_id: ['int'],
		price_list_id: ['int'],
	},
	priceListCreated: {
		price_list_id: ['int'],
	},
	priceListDeactivated: {
		price_list_id: ['int'],
	},
	priceListRecordCreated: {
		currency_code: ['str'],
		price_list_id: ['int'],
		variant_id: ['int'],
	},
	priceListRecordDeleted: {
		currency_code: ['str'],
		price_list_id: ['int'],
		variant_id: ['int'],
	},
	priceListRecordUpdated: {
		currency_code: ['str'],
		price_list_id: ['int'],
		variant_id: ['int'],
	},
	priceListRecordsCreated: {
		currency: ['str'],
		price_list_id: ['int'],
		variant_id: ['int'],
	},
	priceListRecordsDeleted: {
		currency: ['str'],
		price_list_id: ['int'],
		variant_id: ['int'],
	},
	priceListRecordsUpdated: {
		currency: ['str'],
		price_list_id: ['int'],
		variant_id: ['int'],
	},
	priceListUpdated: {
		price_list_id: ['int'],
	},
	priceListsDeleted: {
		price_list_ids: ['list'],
	},
	productCreated: {
		context: ['dict'],
		id: ['int'],
		properties: ['list'],
		type: ['str'],
	},
	productDeleted: {
		context: ['dict'],
		id: ['int'],
		properties: ['list'],
		type: ['str'],
	},
	productInventoryOrderUpdated: {},
	productInventoryUpdated: {
		id: ['int'],
		inventory: ['dict'],
		type: ['str'],
	},
	productMetafieldCreated: {
		metafield_id: ['int'],
		namespace: ['str'],
		resource_id: ['str'],
	},
	productMetafieldDeleted: {
		metafield_id: ['int'],
		namespace: ['str'],
		resource_id: ['str'],
	},
	productMetafieldUpdated: {
		metafield_id: ['int'],
		namespace: ['str'],
		resource_id: ['str'],
	},
	productUpdated: {
		context: ['dict'],
		id: ['int'],
		properties: ['list'],
		type: ['str'],
	},
	productVariantMetafieldCreated: {
		metafield_id: ['int'],
		namespace: ['str'],
		resource_id: ['str'],
	},
	productVariantMetafieldDeleted: {
		metafield_id: ['int'],
		namespace: ['str'],
		resource_id: ['str'],
	},
	productVariantMetafieldUpdated: {
		metafield_id: ['int'],
		namespace: ['str'],
		resource_id: ['str'],
	},
	redirectsUpdated: {
		from_path: ['str'],
		id: ['int'],
		site_id: ['int'],
		to: ['dict'],
	},
	shipmentCreated: {
		id: ['int'],
		orderId: ['int'],
		type: ['str'],
	},
	shipmentDeleted: {
		id: ['int'],
		orderId: ['int'],
		type: ['str'],
	},
	shipmentUpdated: {
		id: ['int'],
		orderId: ['int'],
		type: ['str'],
	},
	skuCreated: {
		id: ['int'],
		sku: ['dict'],
		type: ['str'],
	},
	skuDeleted: {
		id: ['int'],
		sku: ['dict'],
		type: ['str'],
	},
	skuInventoryOrderUpdated: {},
	skuInventoryUpdated: {
		id: ['int'],
		inventory: ['dict'],
		type: ['str'],
	},
	skuUpdated: {
		id: ['int'],
		sku: ['dict'],
		type: ['str'],
	},
	storeMetafieldCreated: {
		metafield_id: ['int'],
		namespace: ['str'],
		resource_id: ['str'],
	},
	storeMetafieldDeleted: {
		metafield_id: ['int'],
		namespace: ['str'],
		resource_id: ['str'],
	},
	storeMetafieldUpdated: {
		metafield_id: ['int'],
		namespace: ['str'],
		resource_id: ['str'],
	},
	subscriberCreated: {
		id: ['int'],
		type: ['str'],
	},
	subscriberDeleted: {
		id: ['int'],
		type: ['str'],
	},
	subscriberUpdated: {
		id: ['int'],
		type: ['str'],
	},
} as const;

export const arrayDataEvents = [
	'priceListAssignmentUpdated',
	'priceListRecordsCreated',
	'priceListRecordsDeleted',
	'priceListRecordsUpdated',
	'redirectsUpdated',
] as const;
