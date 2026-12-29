import type { Route } from '../transport';

// https://docs.saleor.io/api-reference
export const routes = {
	'apps.getCurrent': {
		method: 'POST',
		path: '/graphql/',
		riskLevel: 'read',
		description:
			'Get the app this connection signs in as, with its permissions and webhooks.',
	},
	'shop.get': {
		method: 'POST',
		path: '/graphql/',
		riskLevel: 'read',
		description:
			'Get the shop: name, address, languages, currencies and fulfillment settings.',
	},
	'shop.getSettings': {
		method: 'POST',
		path: '/graphql/',
		riskLevel: 'read',
		description:
			'Get the settings of the shop for mail, sign-in and checkout. Needs MANAGE_SETTINGS.',
	},
	'shop.listCountries': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'List the countries and the codes Saleor uses for them.',
	},
	'shop.updateSettings': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change settings of the whole shop, such as who may sign in, the sender of its mail or automatic fulfillment. They apply at once. Settings left out stay.',
	},
	'shop.setAddress': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Replace the company address of the shop. Give the whole address, as parts left out are emptied.',
	},
	'shop.getGiftCardSettings': {
		method: 'POST',
		path: '/graphql/',
		riskLevel: 'read',
		description: 'Get how long new gift cards stay valid.',
	},
	'shop.updateGiftCardSettings': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change how long gift cards stay valid that are bought from now on. NEVER_EXPIRE clears the period.',
	},
	'shop.getRefundSettings': {
		method: 'POST',
		path: '/graphql/',
		riskLevel: 'read',
		description:
			'Get the page type that holds the reasons for refunds. Needs Saleor 3.22 or newer.',
	},
	'shop.setRefundReasonType': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Choose the page type whose pages are the reasons for refunds. Refunds then have to name one of them. Needs Saleor 3.22 or newer.',
	},
	'shop.clearRefundReasonType': {
		method: 'POST',
		path: '/graphql/',
		riskLevel: 'write',
		description:
			'Stop asking for a reason page at refunds. Needs Saleor 3.22 or newer.',
	},
	'shop.getReturnSettings': {
		method: 'POST',
		path: '/graphql/',
		riskLevel: 'read',
		description:
			'Get the page type that holds the reasons for returns. Needs Saleor 3.23 or newer.',
	},
	'shop.setReturnReasonType': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Choose the page type whose pages are the reasons for returns. Needs Saleor 3.23 or newer.',
	},
	'shop.clearReturnReasonType': {
		method: 'POST',
		path: '/graphql/',
		riskLevel: 'write',
		description:
			'Stop asking for a reason page at returns. Needs Saleor 3.23 or newer.',
	},
	'shop.getAddressRules': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description:
			'Get which fields an address needs in a country, and the names of its areas.',
	},
	'channels.list': {
		method: 'POST',
		path: '/graphql/',
		riskLevel: 'read',
		description:
			'List the sales channels of the shop. Prices, stock and publishing are per channel.',
	},
	'channels.get': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description:
			'Get a channel with its countries and warehouses. Give id or slug.',
	},
	'channels.getSettings': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description:
			'Get the order, checkout, stock and payment settings of a channel. Needs MANAGE_CHANNELS.',
	},
	'channels.create': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			"Create a channel. It sells nothing until products are listed in it. The currency can't be changed later.",
	},
	'channels.update': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a channel, its settings, warehouses or shipping zones. Orders and checkouts follow the new settings at once.',
	},
	'channels.activate': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Open a channel for sales.',
	},
	'channels.deactivate': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Close a channel: customers can no longer buy in it. Its data stays.',
	},
	'channels.reorderWarehouses': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change the order in which the warehouses of a channel give stock.',
	},
	'channels.delete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete a channel with its checkouts, prices and listings. When it has orders, input.channelId names the channel with the same currency that takes them. This can't be undone.",
	},
	'products.list': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description:
			'List products. Narrow with where and search. With channel, only what is listed there. where.updatedAt finds what changed.',
	},
	'products.get': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description:
			'Get a product with its attributes, media and channels. Give id, slug or externalReference.',
	},
	'products.listVariants': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description:
			'List the variants of a product with prices per channel and stock.',
	},
	'products.create': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			"Create a product. Customers don't see it until products.updateChannels publishes it, and it needs a variant with a price to be sold.",
	},
	'products.update': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change a product. A published product changes in the store at once. collections replaces the whole list, so an empty list takes it out of all of them. Attributes left out stay.',
	},
	'products.updateChannels': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Publish or hide a product per channel, with dates and variants. This shows in the store at once. removeChannels also deletes the prices of its variants there.',
	},
	'products.delete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete a product with its variants, media and prices, and take it out of draft orders. This can't be undone.",
	},
	'products.bulkCreate': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Create many products with their variants, prices, stock and media. A channel listing with isPublished shows a product to customers at once.',
	},
	'products.bulkDelete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete several products with their variants and media. This can't be undone.",
	},
	'products.reorderVariants': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description: 'Change the order of the variants of a product.',
	},
	'products.setDefaultVariant': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description: 'Choose the variant the store shows first.',
	},
	'products.reorderAttributeValues': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change the order of the values a product has for one attribute.',
	},
	'products.getPrivateMetadata': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description:
			'Get the private metadata of a product. Needs MANAGE_PRODUCTS.',
	},
	'variants.list': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description:
			'List variants of all products with prices and stock. Narrow with where, such as by sku.',
	},
	'variants.get': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description:
			'Get a variant with prices per channel, stock and attributes. Give id, sku or externalReference.',
	},
	'variants.create': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Add a variant to a product. It can be bought once variants.updateChannels gives it a price.',
	},
	'variants.update': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change a variant: name, SKU, weight, limits or attributes. The store shows it at once. Attributes left out stay. variants.setTrackInventory changes whether stock is counted.',
	},
	'variants.setTrackInventory': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Set whether the stock of a variant is counted. With false it can be ordered without limit, even when it is sold out.',
	},
	'variants.updateChannels': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Set the prices of a variant per channel. Customers pay the new price at once, and a price for a new channel puts it on sale there. costPrice and priorPrice can be cleared with null.',
	},
	'variants.setAvailability': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Turn the sale of a variant on or off per channel, without touching its price. Needs Saleor 3.23 or newer.',
	},
	'variants.delete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete a variant with its stock and prices, and take it out of draft orders. This can't be undone.",
	},
	'variants.bulkCreate': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add many variants to a product, with stock and prices. Prices count at once in a published product.',
	},
	'variants.bulkUpdate': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change many variants of a product, their stock and prices. Prices and stock count at once.',
	},
	'variants.bulkDelete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete several variants by ids or skus. SKUs that don't exist are passed over, so compare count. This can't be undone.",
	},
	'variants.reorderAttributeValues': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change the order of the values a variant has for one attribute.',
	},
	'variants.addMedia': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Show an image or video of the product with one of its variants.',
	},
	'variants.removeMedia': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Stop showing an image or video with a variant. The product keeps it.',
	},
	'variants.getPrivateMetadata': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description:
			'Get the private metadata of a variant. Needs MANAGE_PRODUCTS.',
	},
	'stocks.list': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description:
			'List stock per variant and warehouse. filter.quantity finds stock with exactly that quantity, and filter.search looks at product and variant names.',
	},
	'stocks.get': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'Get the stock of one variant in one warehouse.',
	},
	'stocks.create': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add stock of a variant in warehouses that have none yet. It can be sold at once.',
	},
	'stocks.set': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Set how much of a variant each warehouse has. The number replaces the old one and is not added to it. Warehouses left out stay.',
	},
	'stocks.bulkSet': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Set the quantity of many existing stocks, each by variant and warehouse. The numbers replace the old ones.',
	},
	'stocks.delete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete the stock of a variant in the warehouses given. Warehouses without stock are passed over.',
	},
	'media.create': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add an image, or a video or image by address, to a product. The store shows it at once. Give image or mediaUrl. Saleor fetches an address a little later.',
	},
	'media.update': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change the text that describes an image or video of a product.',
	},
	'media.reorder': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Put the images and videos of a product in order. Give the ids of all of them.',
	},
	'media.delete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description: "Delete an image or video of a product. This can't be undone.",
	},
	'media.bulkDelete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description: "Delete several images or videos. This can't be undone.",
	},
	'productTypes.list': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description:
			'List product types with the attributes their products and variants have.',
	},
	'productTypes.get': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'Get a product type.',
	},
	'productTypes.listAvailableAttributes': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'List attributes that can still be added to a product type.',
	},
	'productTypes.create': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Create a product type, which decides the attributes of its products.',
	},
	'productTypes.update': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a product type. productAttributes and variantAttributes replace the whole lists, and products lose the values of attributes that are left out.',
	},
	'productTypes.assignAttributes': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Add attributes to a product type, for its products or its variants.',
	},
	'productTypes.updateAttributes': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description: 'Choose whether customers pick a variant by an attribute.',
	},
	'productTypes.unassignAttributes': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Take attributes off a product type. Its products lose their values for them.',
	},
	'productTypes.reorderAttributes': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description: 'Change the order of the attributes of a product type.',
	},
	'productTypes.delete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete a product type with all its products. This can't be undone.",
	},
	'productTypes.bulkDelete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete several product types with all their products. This can't be undone.",
	},
	'categories.list': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'List categories. level 0 gives the top ones.',
	},
	'categories.get': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'Get a category. Give id or slug.',
	},
	'categories.listChildren': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'List the categories directly under a category.',
	},
	'categories.create': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Create a category, under parent when you give one. The store shows it at once.',
	},
	'categories.update': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change a category. backgroundImage replaces the image, and null removes it.',
	},
	'categories.delete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete a category with the categories under it. Their products stay but are hidden in every channel. This can't be undone.",
	},
	'categories.bulkDelete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete several categories with the ones under them, and hide their products. This can't be undone.",
	},
	'collections.list': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'List collections of products.',
	},
	'collections.get': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'Get a collection. Give id or slug.',
	},
	'collections.listProducts': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'List the products in a collection.',
	},
	'collections.create': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			"Create a collection. Customers don't see it until collections.updateChannels publishes it.",
	},
	'collections.update': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change a collection. backgroundImage replaces the image, and null removes it.',
	},
	'collections.updateChannels': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Publish or hide a collection per channel. The store shows this at once.',
	},
	'collections.addProducts': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add products to a collection. A published collection shows them at once, and promotions for it then count for them too.',
	},
	'collections.removeProducts': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Take products out of a collection. Products that are not in it are passed over.',
	},
	'collections.reorderProducts': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description: 'Move products up or down in a collection.',
	},
	'collections.delete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete a collection. Its products stay. This can't be undone.",
	},
	'collections.bulkDelete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete several collections. Their products stay. This can't be undone.",
	},
	'attributes.list': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'List attributes of products, variants and pages.',
	},
	'attributes.get': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'Get an attribute. Give id, slug or externalReference.',
	},
	'attributes.listValues': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'List the values of an attribute.',
	},
	'attributes.create': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			"Create an attribute, with its values if you like. The type and inputType can't be changed later.",
	},
	'attributes.update': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change an attribute. addValues adds values, and removeValues deletes values from every product and page that has them. referenceTypes replaces the whole list.',
	},
	'attributes.reorderValues': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description: 'Change the order of the values of an attribute.',
	},
	'attributes.delete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete an attribute, and its values from all products and pages. This can't be undone.",
	},
	'attributes.bulkCreate': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description: 'Create several attributes with their values.',
	},
	'attributes.bulkUpdate': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change several attributes. removeValues deletes values from every product and page that has them.',
	},
	'attributes.bulkDelete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete several attributes, and their values from all products and pages. This can't be undone.",
	},
	'attributeValues.create': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description: 'Add a value to an attribute.',
	},
	'attributeValues.update': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change a value of an attribute, for everything that has it. value clears a file, and fileUrl clears the value.',
	},
	'attributeValues.delete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete a value of an attribute from everything that has it. This can't be undone.",
	},
	'attributeValues.bulkDelete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete several values of attributes from everything that has them. This can't be undone.",
	},
	'warehouses.list': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'List warehouses.',
	},
	'warehouses.get': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'Get a warehouse. Give id or externalReference.',
	},
	'warehouses.listStocks': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'List the stock a warehouse has.',
	},
	'warehouses.create': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Create a warehouse. It serves customers once it is in a channel and a shipping zone.',
	},
	'warehouses.update': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change the name, email or address of a warehouse. Give the whole address: parts left out are emptied. Read it first with warehouses.get.',
	},
	'warehouses.setPickup': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			"Set whether customers can collect orders at a warehouse. DISABLED ends pickup there at once. A private warehouse can't offer LOCAL pickup, so give isPrivate false with it.",
	},
	'warehouses.assignShippingZones': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Let a warehouse deliver to shipping zones. Its stock can then be sold there at once.',
	},
	'warehouses.unassignShippingZones': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Stop a warehouse from delivering to shipping zones. Its stock is no longer sold there.',
	},
	'warehouses.delete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description: "Delete a warehouse with all its stock. This can't be undone.",
	},
	'orders.list': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description:
			'List orders, newest first unless you sort. Narrow with where, such as status, dates, customer or number. Draft orders are in draftOrders.list.',
	},
	'orders.get': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description:
			'Get an order or draft order with lines, payments, fulfillments and refunds. Give id or externalReference.',
	},
	'orders.listEvents': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description:
			'Get the history of an order: what happened, when and by whom, with the notes.',
	},
	'orders.getPrivateMetadata': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'Get the private metadata of an order.',
	},
	'orders.update': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the addresses, email or language of an order. A new shipping address changes where it goes. A new email moves the order to the account with that email, or takes it off its account. Give the whole address: parts left out are emptied. Read it first with orders.get.',
	},
	'orders.confirm': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Confirm an unconfirmed order. This collects an authorized payment and tells the customer. It can't be undone.",
	},
	'orders.cancel': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Cancel an order: its stock is released, gift cards bought with it are turned off, and the customer is told. Money is not paid back. This can't be undone.",
	},
	'orders.bulkCancel': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Cancel several orders: stock is released and the customers are told. Money is not paid back. This can't be undone.",
	},
	'orders.markAsPaid': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Record that an order was paid outside Saleor. No money moves, but the order can then be fulfilled.',
	},
	'orders.addNote': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description: 'Add a note for the team to an order.',
	},
	'orders.updateNote': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change a note on an order. The history keeps the earlier text.',
	},
	'orders.setShipping': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Choose the shipping method of an order that is not confirmed. The total changes with it. null takes it off, for draft orders.',
	},
	'orders.addLines': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add variants to a draft or unconfirmed order. The total changes.',
	},
	'orders.updateLine': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the quantity of a line in a draft or unconfirmed order. The total changes.',
	},
	'orders.deleteLine': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove a line from a draft or unconfirmed order. The total changes.',
	},
	'orders.addDiscount': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Give a discount on a draft or unconfirmed order. The customer pays less.',
	},
	'orders.updateDiscount': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a discount on a draft or unconfirmed order. A value of 0 leaves the old value, so use orders.deleteDiscount to take it off.',
	},
	'orders.deleteDiscount': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Take a discount off a draft or unconfirmed order. The customer pays more.',
	},
	'orders.setLineDiscount': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Give a discount on each piece of one line in a draft or unconfirmed order.',
	},
	'orders.deleteLineDiscount': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Take the discount off one line in a draft or unconfirmed order.',
	},
	'orders.bulkCreate': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Import orders from another system as they were, with payments and fulfillments. No mail goes out. stockUpdatePolicy decides about stock: UPDATE, used when left out, lowers it, and SKIP leaves it.',
	},
	'draftOrders.list': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'List draft orders. orders.get gives one in full.',
	},
	'draftOrders.create': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Create a draft order for a customer. Nothing is sold or sent until draftOrders.complete.',
	},
	'draftOrders.update': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change a draft order. Give the whole address: parts left out are emptied. Read it first with orders.get.',
	},
	'draftOrders.complete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Turn a draft order into a real order. This takes the stock and tells the customer. It can't be turned back.",
	},
	'draftOrders.delete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description: "Delete a draft order. This can't be undone.",
	},
	'draftOrders.bulkDelete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete several draft orders. When one of them is not a draft, none is deleted. This can't be undone.",
	},
	'fulfillments.create': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Record that items of an order were sent from warehouses. This takes the stock, unless the shop has fulfillmentAutoApprove off: then it waits for fulfillments.approve. With notifyCustomer the customer gets an email. Codes of digital gift cards in it are mailed either way.',
	},
	'fulfillments.approve': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Approve a fulfillment that waits for it. This takes the stock. With notifyCustomer the customer gets an email. Codes of digital gift cards in it are mailed either way.',
	},
	'fulfillments.setTracking': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Set the tracking number of a fulfillment. An empty text clears it. With notifyCustomer the customer gets an email.',
	},
	'fulfillments.cancel': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Cancel a fulfillment and put its items back in the stock of a warehouse. This can't be undone.",
	},
	'fulfillments.returnProducts': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Record that items came back. replace makes a draft order with new ones. No money moves, refunds.create and refunds.send do that, and stock is not raised. It can't be undone.",
	},
	'refunds.create': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Grant a refund on an order, by amount or by lines. This records it and moves no money: refunds.send pays it out. Without amount it is the sum of the lines given, plus the shipping costs when grantRefundForShipping is set, and never more than what is left on the transaction you name. That sum can be 0, such as for free shipping, and Saleor reads a refund of 0 as the whole charge, so refunds.send refuses it.',
	},
	'refunds.update': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Change a granted refund that was not paid out.',
	},
	'refunds.send': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Pay out a granted refund: the payment app is asked to send the money back to the customer. Saleor reads a refund of 0 as the whole charge, so the refund is looked up on the order right before, and 0 is refused. That needs MANAGE_ORDERS. It is a check at that moment: Saleor pays what the refund says when the request arrives, so nobody should change it meanwhile. The newest REFUND_REQUEST in events is the amount that was asked for, and more than was checked is an error. The money may still be on its way. Check transactions.get for a success or failure event before telling anyone it was paid. grantedRefunds.status in orders.get says it as well. It can't be undone.",
	},
	'invoices.create': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Add an invoice that you made elsewhere to an order, by number and address of the file.',
	},
	'invoices.request': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Ask the invoice app of the shop to make an invoice for an order.',
	},
	'invoices.update': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description: 'Change the number or address of an invoice.',
	},
	'invoices.send': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Email an invoice to the customer.',
	},
	'invoices.requestDeletion': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Ask the invoice app of the shop to delete an invoice.',
	},
	'invoices.delete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description: "Delete an invoice from an order. This can't be undone.",
	},
	'transactions.list': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description:
			'List payments recorded as transactions, of orders and checkouts. Needs Saleor 3.22 or newer.',
	},
	'transactions.get': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description:
			'Get a transaction with everything that happened to it. Give the id from an order, checkout or list.',
	},
	'transactions.create': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Record a payment on an order or checkout that was made in another system. No money moves, but it can mark an order as paid and complete a checkout. When this makes an order fully paid, Saleor mails the customer a payment confirmation, and in some channels the codes of digital gift cards. A recorded refund is mailed too.',
	},
	'transactions.update': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Correct a recorded transaction. No money moves, but the order can become paid or unpaid. When this makes an order fully paid, Saleor mails the customer a payment confirmation, and in some channels the codes of digital gift cards. A recorded refund is mailed too.',
	},
	'transactions.reportEvent': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Record what a payment provider reported about a transaction, such as a charge that went through. This changes the paid amounts. When this makes an order fully paid, Saleor mails the customer a payment confirmation, and in some channels the codes of digital gift cards. A recorded refund is mailed too.',
	},
	'transactions.requestAction': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Ask the payment app to charge, refund or cancel an amount. CHARGE takes money from the customer and REFUND sends it back. More than what is open is lowered to it. The reply only says that it was asked. Check transactions.get for a success or failure event before telling anyone it was paid. It can't be undone.",
	},
	'checkouts.list': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'List checkouts, which are carts that were not ordered yet.',
	},
	'checkouts.get': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'Get a checkout with its lines, addresses and discounts.',
	},
	'checkouts.getTotals': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description:
			'Get what a checkout costs now. Saleor may ask the tax app of the shop to calculate it.',
	},
	'checkouts.listShippingMethods': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description:
			'List how a checkout can be delivered, with prices. It needs a shipping address first. Saleor may ask the shipping apps of the shop.',
	},
	'checkouts.getPrivateMetadata': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'Get the private metadata of a checkout.',
	},
	'checkouts.create': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Create a checkout with variants, as a customer would fill a cart. Nothing is sold until checkouts.complete.',
	},
	'checkouts.createFromOrder': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Create a checkout with the items of an earlier order, to order them again.',
	},
	'checkouts.addLines': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Add variants to a checkout. A variant that is in it already gets more pieces.',
	},
	'checkouts.updateLines': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Set the quantity of lines in a checkout, or their price. 0 removes a line.',
	},
	'checkouts.deleteLines': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description: 'Remove lines from a checkout.',
	},
	'checkouts.setEmail': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Set the email address of a checkout, which gets the order mail.',
	},
	'checkouts.setShippingAddress': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			"Set the shipping address of a checkout. saveAddress also keeps it in the customer's account.",
	},
	'checkouts.setBillingAddress': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			"Set the billing address of a checkout. saveAddress also keeps it in the customer's account.",
	},
	'checkouts.setDeliveryMethod': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Choose how a checkout is delivered, by the id from checkouts.listShippingMethods or a collection point. null clears the choice.',
	},
	'checkouts.setLanguage': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description: 'Set the language of a checkout and of the order mail.',
	},
	'checkouts.setNote': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			"Set the customer's note on a checkout. It replaces the old one.",
	},
	'checkouts.attachCustomer': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description: 'Link a checkout to a customer. Its email becomes theirs.',
	},
	'checkouts.detachCustomer': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description: 'Unlink a checkout from its customer.',
	},
	'checkouts.addPromoCode': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description: 'Use a voucher code or a gift card code in a checkout.',
	},
	'checkouts.removePromoCode': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Take a voucher or gift card off a checkout. Give promoCode, or promoCodeId with the id of a gift card on it.',
	},
	'checkouts.complete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Turn a checkout into an order. This takes the stock, uses its vouchers and gift cards and tells the customer. A checkout that is completed already gives the same order. A payment of the older kind is charged by this call. When order is null and confirmationNeeded is true, the customer still has to confirm the payment and there is no order yet. It can't be undone.",
	},
	'checkouts.createOrder': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Turn a checkout into an order without waiting for payment. This takes the stock and tells the customer. The checkout is removed unless removeCheckout is false. It can't be undone.",
	},
	'checkouts.delete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete a checkout. One with payments is refused. This can't be undone. Needs Saleor 3.23 or newer.",
	},
	'customers.list': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description:
			'List customers. Narrow with where or search by name and email.',
	},
	'customers.get': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description:
			'Get a customer with addresses. Give id, email or externalReference.',
	},
	'customers.listOrders': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'List the orders of a customer.',
	},
	'customers.listGiftCards': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'List the gift cards of a customer. The codes are not shown.',
	},
	'customers.listEvents': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'Get the history of a customer.',
	},
	'customers.getPrivateMetadata': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'Get the private metadata of a customer. Needs MANAGE_USERS.',
	},
	'customers.create': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Create a customer. No mail goes out: customers.createAndInvite lets them set a password.',
	},
	'customers.createAndInvite': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Create a customer and email them a link to set a password. The link opens redirectUrl, which has to be an address the shop allows.',
	},
	'customers.update': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change the name, note, language or addresses of a customer. Give the whole address: parts left out are emptied. Read it first with customers.get.',
	},
	'customers.updateAccess': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the email a customer signs in with, or let them in or keep them out. A new or confirmed email also gives them the orders and gift cards of that email.',
	},
	'customers.bulkUpdate': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change several customers. A new email or isConfirmed gives them the orders and gift cards of that email, and isActive false keeps them out. Give the whole address: parts left out are emptied. Read it first with customers.get.',
	},
	'customers.setActive': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Let customers sign in, or keep them out. Saleor takes the ids of staff accounts here too.',
	},
	'customers.delete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete a customer and turn off their gift cards. Their orders stay. This can't be undone.",
	},
	'customers.bulkDelete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete several customers and turn off their gift cards. Their orders stay. This can't be undone.",
	},
	'addresses.get': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'Get an address of a customer.',
	},
	'addresses.create': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Add an address to a customer. At 100 addresses the oldest one makes room.',
	},
	'addresses.update': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change an address of a customer. Give the whole address: parts left out are emptied. Read it first with addresses.get. Orders keep the address they were placed with.',
	},
	'addresses.setDefault': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description: 'Make an address the default for billing or shipping.',
	},
	'addresses.delete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description: "Delete an address of a customer. This can't be undone.",
	},
	'customerTypes.list': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description:
			'List customer types and the attributes their customers have. Needs Saleor 3.23 or newer.',
	},
	'customerTypes.get': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'Get a customer type. Needs Saleor 3.23 or newer.',
	},
	'customerTypes.create': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Create a customer type. isDefault makes it the type of new customers. Needs Saleor 3.23 or newer.',
	},
	'customerTypes.update': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change a customer type. isDefault makes it the type of new customers. Needs Saleor 3.23 or newer.',
	},
	'customerTypes.assignAttributes': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Add attributes to a customer type. Needs Saleor 3.23 or newer.',
	},
	'customerTypes.unassignAttributes': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Take attributes off a customer type. Its customers lose their values for them. Needs Saleor 3.23 or newer.',
	},
	'customerTypes.reorderAttributes': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change the order of the attributes of a customer type. Needs Saleor 3.23 or newer.',
	},
	'customerTypes.delete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete a customer type. Its customers move to the default type, which can't be deleted. This can't be undone. Needs Saleor 3.23 or newer.",
	},
	'giftCards.list': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description:
			'List gift cards. The codes are not shown, only their last four characters.',
	},
	'giftCards.get': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description:
			'Get a gift card with its history. The code is not shown, only its last four characters.',
	},
	'giftCards.listCurrencies': {
		method: 'POST',
		path: '/graphql/',
		riskLevel: 'read',
		description: 'List the currencies gift cards were made in.',
	},
	'giftCards.listTags': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'List the tags of gift cards.',
	},
	'giftCards.create': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Create a gift card, which is worth money at once when isActive is true. With userEmail it is emailed to that person, and channel is needed. The code is shown in the Dashboard only.',
	},
	'giftCards.bulkCreate': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Create several gift cards with the same value. They are worth money at once when isActive is true. No mail goes out, and the codes are shown in the Dashboard only.',
	},
	'giftCards.update': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the tags, expiry date or value of a gift card. balanceAmount sets both the first and the current balance, whatever was spent.',
	},
	'giftCards.adjustBalance': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add to or take from the balance of a gift card. A negative amount takes, down to 0 at most. Needs Saleor 3.23 or newer.',
	},
	'giftCards.activate': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Turn a gift card on, so it can be spent.',
	},
	'giftCards.deactivate': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description: "Turn a gift card off, so it can't be spent.",
	},
	'giftCards.bulkActivate': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Turn several gift cards on.',
	},
	'giftCards.bulkDeactivate': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Turn several gift cards off.',
	},
	'giftCards.resend': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Email a gift card with its code, to its owner or to another address in email.',
	},
	'giftCards.assignCustomer': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Give a gift card to a customer. Needs Saleor 3.23 or newer.',
	},
	'giftCards.unassignCustomer': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Take a gift card away from its customer. Needs Saleor 3.23 or newer.',
	},
	'giftCards.addNote': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description: 'Add a note for the team to a gift card.',
	},
	'giftCards.delete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete a gift card with what is left on it. This can't be undone.",
	},
	'giftCards.bulkDelete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete several gift cards with what is left on them. This can't be undone.",
	},
	'vouchers.list': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'List vouchers. filter.status finds the active ones.',
	},
	'vouchers.get': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'Get a voucher. Give id or externalReference.',
	},
	'vouchers.listCodes': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'List the codes of a voucher and how often each was used.',
	},
	'vouchers.listProducts': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'List the products a voucher is for.',
	},
	'vouchers.listVariants': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'List the variants a voucher is for.',
	},
	'vouchers.listCategories': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'List the categories a voucher is for.',
	},
	'vouchers.listCollections': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'List the collections a voucher is for.',
	},
	'vouchers.create': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Create a voucher with one or more codes. It gives no discount until vouchers.updateChannels sets one for a channel. An empty code makes a random one.',
	},
	'vouchers.update': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			"Change a voucher, or add codes to it. The new terms count at once. Products, categories, collections and countries replace the old lists. usageLimit and singleUse can't be changed once it was used.",
	},
	'vouchers.updateChannels': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Set the discount of a voucher per channel. Customers can use it at once, from its start date. removeChannels ends it there.',
	},
	'vouchers.addItems': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Make a voucher count for more products, variants, categories or collections.',
	},
	'vouchers.removeItems': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Stop a voucher from counting for some products, variants, categories or collections.',
	},
	'vouchers.deleteCodes': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete codes of vouchers by the ids from vouchers.listCodes. Ids that don't exist are passed over, so compare count. This can't be undone.",
	},
	'vouchers.delete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description: "Delete a voucher with its codes. This can't be undone.",
	},
	'vouchers.bulkDelete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete several vouchers with their codes. This can't be undone.",
	},
	'promotions.list': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'List promotions with their rules.',
	},
	'promotions.get': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'Get a promotion with its rules.',
	},
	'promotions.create': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Create a promotion, with rules if you like. It lowers prices in the store from its start date, and at once when that is left out.',
	},
	'promotions.update': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the name or dates of a promotion. Prices in the store follow at once.',
	},
	'promotions.delete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete a promotion with its rules. Prices go back at once. This can't be undone.",
	},
	'promotions.bulkDelete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete several promotions with their rules. Prices go back at once. This can't be undone.",
	},
	'promotionRules.create': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add a rule to a promotion: what it is for, in which channels, and the discount or gift. Prices follow at once while the promotion runs.',
	},
	'promotionRules.update': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a rule of a promotion. cataloguePredicate and orderPredicate replace the whole condition. Prices follow at once while the promotion runs.',
	},
	'promotionRules.delete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete a rule of a promotion. Prices go back at once. This can't be undone.",
	},
	'shippingZones.list': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'List shipping zones with their methods and prices.',
	},
	'shippingZones.get': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description:
			'Get a shipping zone with its methods, warehouses and channels.',
	},
	'shippingZones.create': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Create a shipping zone for countries. default makes it the zone for all countries no other zone has.',
	},
	'shippingZones.update': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a shipping zone. Checkouts follow at once. countries replaces the whole list. removeChannels also deletes the shipping prices there. default has to be given, as Saleor turns it off when it is left out.',
	},
	'shippingZones.delete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete a shipping zone with its methods. Customers there can no longer order. This can't be undone.",
	},
	'shippingZones.bulkDelete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete several shipping zones with their methods. This can't be undone.",
	},
	'shippingMethods.create': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Create a shipping method in a zone. Customers see it once shippingMethods.updateChannels gives it a price.',
	},
	'shippingMethods.update': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a shipping method: name, delivery days, weights or postal codes. Checkouts follow at once.',
	},
	'shippingMethods.updateChannels': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Set the price of a shipping method per channel, and the order values it is for. Customers pay it at once. removeChannels ends it there.',
	},
	'shippingMethods.excludeProducts': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Keep products from being sent with a shipping method.',
	},
	'shippingMethods.includeProducts': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Let products be sent with a shipping method again.',
	},
	'shippingMethods.delete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description: "Delete a shipping method. This can't be undone.",
	},
	'shippingMethods.bulkDelete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description: "Delete several shipping methods. This can't be undone.",
	},
	'taxes.listClasses': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'List tax classes with their rate per country.',
	},
	'taxes.getClass': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'Get a tax class with its rate per country.',
	},
	'taxes.createClass': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Create a tax class with rates per country. It counts for products that get it.',
	},
	'taxes.updateClass': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the name or rates of a tax class. A rate of null removes it for that country. Prices follow at once, and countries left out stay.',
	},
	'taxes.deleteClass': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete a tax class. Products that have it lose it. This can't be undone.",
	},
	'taxes.listCountries': {
		method: 'POST',
		path: '/graphql/',
		riskLevel: 'read',
		description: 'List the tax rates per country.',
	},
	'taxes.getCountry': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'Get the tax rates of a country.',
	},
	'taxes.setCountryRates': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Set the tax rates of a country per tax class. A line without taxClassId sets the default rate. A rate of null removes it. Prices follow at once.',
	},
	'taxes.deleteCountry': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description: "Delete all tax rates of a country. This can't be undone.",
	},
	'taxes.listConfigurations': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'List how each channel calculates tax.',
	},
	'taxes.getConfiguration': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description:
			'Get how a channel calculates tax, with the exceptions per country.',
	},
	'taxes.updateConfiguration': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change how a channel calculates tax. This counts at once. In updateCountriesConfiguration give every field of a country, as the calculation or app is cleared when left out.',
	},
	'taxes.setExemption': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Free an order or checkout from tax, or charge tax again.',
	},
	'pages.list': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'List content pages.',
	},
	'pages.get': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'Get a page with its content and attributes. Give id or slug.',
	},
	'pages.create': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			"Create a page. Customers don't see it until pages.setPublished publishes it.",
	},
	'pages.update': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change a page. A published page changes in the store at once. Attributes left out stay.',
	},
	'pages.reorderAttributeValues': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description: 'Change the order of the values a page has for one attribute.',
	},
	'pages.setPublished': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Publish or hide several pages in the store.',
	},
	'pages.delete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description: "Delete a page. This can't be undone.",
	},
	'pages.bulkDelete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description: "Delete several pages. This can't be undone.",
	},
	'pageTypes.list': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'List page types with the attributes their pages have.',
	},
	'pageTypes.get': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'Get a page type, and whether it has pages.',
	},
	'pageTypes.listAvailableAttributes': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'List attributes that can still be added to a page type.',
	},
	'pageTypes.create': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description: 'Create a page type.',
	},
	'pageTypes.update': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a page type. removeAttributes also deletes their values from its pages.',
	},
	'pageTypes.assignAttributes': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description: 'Add attributes to a page type.',
	},
	'pageTypes.unassignAttributes': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Take attributes off a page type. Its pages lose their values for them.',
	},
	'pageTypes.reorderAttributes': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description: 'Change the order of the attributes of a page type.',
	},
	'pageTypes.delete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description: "Delete a page type with all its pages. This can't be undone.",
	},
	'pageTypes.bulkDelete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete several page types with all their pages. This can't be undone.",
	},
	'menus.list': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'List the menus of the store.',
	},
	'menus.get': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description:
			'Get a menu with its items, three levels deep. Give id, name or slug.',
	},
	'menus.create': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Create a menu, with items if you like. The store shows it once menus.assign places it.',
	},
	'menus.update': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change the name or slug of a menu. A store that finds the menu by its slug loses it when the slug changes.',
	},
	'menus.assign': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Make a menu the main or second navigation of the store. null leaves the place empty.',
	},
	'menus.delete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description: "Delete a menu with its items. This can't be undone.",
	},
	'menus.bulkDelete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description: "Delete several menus with their items. This can't be undone.",
	},
	'menuItems.list': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'List the items of all menus.',
	},
	'menuItems.get': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'Get a menu item with the items under it.',
	},
	'menuItems.create': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add an item to a menu, linked to a category, collection, page or address. The store shows it at once.',
	},
	'menuItems.update': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Change a menu item. Give the one place it links to again, as Saleor clears the link when it is left out. url null leaves it without a link.',
	},
	'menuItems.move': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Move items within a menu, up, down or under another item. parentId left out moves an item to the top level.',
	},
	'menuItems.delete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete a menu item with the items under it. This can't be undone.",
	},
	'menuItems.bulkDelete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete several menu items with the items under them. This can't be undone.",
	},
	'translations.list': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description:
			'List the texts of one kind that can be translated, with their translation in languageCode.',
	},
	'translations.get': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description:
			'Get the texts of one item that can be translated, with their translation in languageCode.',
	},
	'translations.updateProduct': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Translate the texts of a product. Texts left out stay, and null clears one. The store shows it at once.',
	},
	'translations.updateVariant': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description: 'Translate the name of a variant. null clears it.',
	},
	'translations.updateMedia': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Translate the text that describes an image of a product. null clears it. Needs Saleor 3.23 or newer.',
	},
	'translations.updateCategory': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Translate the texts of a category. Texts left out stay, and null clears one.',
	},
	'translations.updateCollection': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Translate the texts of a collection. Texts left out stay, and null clears one.',
	},
	'translations.updateAttribute': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description: 'Translate the name of an attribute. null clears it.',
	},
	'translations.updateAttributeValue': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Translate a value of an attribute. Texts left out stay, and null clears one.',
	},
	'translations.updatePage': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Translate the texts of a page. Texts left out stay, and null clears one.',
	},
	'translations.updateMenuItem': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description: 'Translate the name of a menu item. null clears it.',
	},
	'translations.updateShippingMethod': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Translate the texts of a shipping method. Texts left out stay, and null clears one.',
	},
	'translations.updateVoucher': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description: 'Translate the name of a voucher. null clears it.',
	},
	'translations.updatePromotion': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Translate the texts of a promotion. Texts left out stay, and null clears one.',
	},
	'translations.updatePromotionRule': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Translate the texts of a promotion rule. Texts left out stay, and null clears one.',
	},
	'translations.updateShop': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Translate the description and header text of the shop. Texts left out stay, and null clears one.',
	},
	'translations.bulkUpdateProducts': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Translate the texts of many products, each in its own language.',
	},
	'translations.bulkUpdateVariants': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Translate the names of many variants, each in its own language.',
	},
	'translations.bulkUpdateAttributes': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Translate the names of many attributes, each in its own language.',
	},
	'translations.bulkUpdateAttributeValues': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Translate many values of attributes, each in its own language.',
	},
	'metadata.update': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Set public metadata on any record by its id. Keys left out stay. Anyone who can read the record in the store can read it, so keep secrets out.',
	},
	'metadata.delete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete keys from the public metadata of a record. Apps that read them may need them.',
	},
	'metadata.updatePrivate': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Set private metadata on any record by its id. Keys left out stay. Only staff and apps with the permission for the record can read it.',
	},
	'metadata.deletePrivate': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete keys from the private metadata of a record. Apps that read them may need them.',
	},
	'files.upload': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		files: ['file'],
		riskLevel: 'write',
		description:
			'Upload a file, to use its url as the value of a file attribute. The address is public: anyone who has it can open the file.',
	},
	'webhooks.get': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description:
			'Get a webhook. The query values of its address and its headers are not shown.',
	},
	'webhooks.listDeliveries': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description:
			"List what a webhook sent lately and how the receiver answered. Each delivery has its newest 5 attempts, and older ones can't be read here.",
	},
	'webhooks.getSamplePayload': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description:
			'Get an example of what Saleor sends for an event, made from a real record of the shop, as JSON text.',
	},
	'webhooks.create': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Create a webhook: Saleor then sends records of the shop to targetUrl. Without app it belongs to this app.',
	},
	'webhooks.update': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a webhook, or turn it on or off. asyncEvents and syncEvents replace all its events, so give both lists in full. To stop deliveries set isActive to false, as empty lists change nothing.',
	},
	'webhooks.retryDelivery': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Send a webhook delivery again. The receiver may act on it a second time.',
	},
	'webhooks.delete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete a webhook. The receiver gets nothing more. This can't be undone.",
	},
	'apps.list': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description: 'List the apps installed in the shop. Needs MANAGE_APPS.',
	},
	'apps.get': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description:
			'Get an app with its permissions and webhooks. Another app than this one needs MANAGE_APPS.',
	},
	'apps.listProblems': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description:
			'List the problems an app reported. Without id, those of this app. Needs Saleor 3.22 or newer.',
	},
	'apps.listExtensions': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description:
			'List what apps add to the Dashboard. Needs Saleor 3.22 or newer.',
	},
	'apps.listInstallations': {
		method: 'POST',
		path: '/graphql/',
		riskLevel: 'read',
		description: 'List app installations that are running or failed.',
	},
	'apps.retryInstallation': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Try a failed app installation again. The app gets access to the shop when it works.',
	},
	'apps.deleteFailedInstallation': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description: 'Clear a failed app installation from the list.',
	},
	'apps.update': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the name or permissions of an app. permissions replaces the whole list, so an app loses what is left out.',
	},
	'apps.activate': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Turn an app on. Its webhooks and access work again.',
	},
	'apps.deactivate': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Turn an app off. Its access and webhooks stop, and with a payment or tax app also what it does in checkouts.',
	},
	'apps.reenableSyncWebhooks': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Let Saleor call an app again after it stopped because the app failed too often.',
	},
	'apps.reportProblem': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Report a problem of this app, which staff then sees in the Dashboard. The same key counts up one problem. Needs Saleor 3.22 or newer.',
	},
	'apps.dismissProblems': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'write',
		description:
			'Mark problems of this app as solved, by ids or keys. Needs Saleor 3.22 or newer.',
	},
	'apps.deleteToken': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete an access token of an app. What uses it loses access at once, this connection too when it is its own. This can't be undone.",
	},
	'apps.delete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete an app with its tokens and webhooks. Deleting this app ends this connection. This can't be undone.",
	},
	'plugins.list': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description:
			'List the plugins of the server and their settings. Secret settings are not shown.',
	},
	'plugins.get': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'read',
		description:
			'Get a plugin and its settings. Secret settings are not shown.',
	},
	'plugins.update': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Turn a plugin on or off, or change its settings, for a channel or for the whole shop. This can change payments, tax or mail at once. Settings left out stay.',
	},
	'staffRecipients.create': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add someone to the people who get an email for every new order.',
	},
	'staffRecipients.update': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change who gets the email for new orders, or turn it on or off.',
	},
	'staffRecipients.delete': {
		method: 'POST',
		path: '/graphql/',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Stop someone from getting the email for new orders.',
	},
	'staffRecipients.list': {
		method: 'POST',
		path: '/graphql/',
		riskLevel: 'read',
		description:
			'List who gets an email for every new order. Needs MANAGE_SETTINGS.',
	},
} as const satisfies Record<string, Route>;
