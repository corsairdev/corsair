import type { Route } from '../transport';

// https://jumpseller.com/support/api/
export const routes = {
	'store.getInfo': {
		method: 'GET',
		path: '/store/info.json',
		query: ['fields'],
		riskLevel: 'read',
		description:
			'Get the name, address, currency, timezone, plan and settings of the store. The signing token of its webhooks is left out.',
	},
	'store.listLanguages': {
		method: 'GET',
		path: '/store/languages.json',
		riskLevel: 'read',
		description: 'List the languages of the store.',
	},
	'webhooks.list': {
		method: 'GET',
		path: '/hooks.json',
		riskLevel: 'read',
		description:
			'List up to 100 webhooks. Of their addresses only the server is shown.',
	},
	'webhooks.create': {
		method: 'POST',
		path: '/hooks.json',
		body: 'json',
		wrap: 'hook',
		riskLevel: 'destructive',
		description:
			'Send one kind of event to an address. The events hold orders and customer details.',
	},
	'webhooks.get': {
		method: 'GET',
		path: '/hooks/{id}.json',
		riskLevel: 'read',
		description: 'Get one webhook. Of its address only the server is shown.',
	},
	'webhooks.update': {
		method: 'PUT',
		path: '/hooks/{id}.json',
		body: 'json',
		wrap: 'hook',
		riskLevel: 'destructive',
		description:
			'Change a webhook, or pause it with enabled false. event is always needed.',
	},
	'webhooks.delete': {
		method: 'DELETE',
		path: '/hooks/{id}.json',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a webhook. Its address gets no more events.',
	},
	'scripts.list': {
		method: 'GET',
		path: '/jsapps.json',
		riskLevel: 'read',
		description:
			'List the scripts apps have added to the store. The reference names no paging for it, so exactly 50 records can mean that there are more.',
	},
	'scripts.create': {
		method: 'POST',
		path: '/jsapps.json',
		body: 'json',
		wrap: 'app',
		riskLevel: 'destructive',
		description:
			'Add a script to the pages of the store. It runs in the browser of every visitor, so it can read what they type. It belongs to an app, and takes the place of a script this app has on the same template and element.',
	},
	'scripts.listByApp': {
		method: 'GET',
		path: '/jsapps/{id}.json',
		riskLevel: 'read',
		description:
			'List the scripts of one app, by the code of the app. The reference names no paging for it, so exactly 50 records can mean that there are more.',
	},
	'scripts.delete': {
		method: 'DELETE',
		path: '/jsapps/{id}.json',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a script from the store.',
	},
	'products.list': {
		method: 'GET',
		path: '/products.json',
		query: ['limit', 'page', 'locale', 'ids', 'fields'],
		riskLevel: 'read',
		description:
			'List products with their variants, images, prices and stock, or get up to 100 of them by id.',
	},
	'products.create': {
		method: 'POST',
		path: '/products.json',
		query: ['locale'],
		body: 'json',
		wrap: 'product',
		riskLevel: 'destructive',
		description:
			'Create a product. Customers see it at once. Use status disabled, or products.createHidden, to prepare one first.',
	},
	'products.createHidden': {
		method: 'POST',
		path: '/products.json',
		query: ['locale'],
		body: 'json',
		wrap: 'product',
		fixed: { status: 'disabled' },
		riskLevel: 'write',
		description:
			'Create a product with the status disabled, so the store does not show it. Publish it later with products.setSelling. Scripts and frames are refused in its texts.',
	},
	'products.count': {
		method: 'GET',
		path: '/products/count.json',
		riskLevel: 'read',
		description: 'Count all products.',
	},
	'products.listAfter': {
		method: 'GET',
		path: '/products/after/{id}.json',
		query: ['locale', 'fields', 'limit', 'page'],
		riskLevel: 'read',
		description: 'List the products with an id higher than the given one.',
	},
	'products.listByStatus': {
		method: 'GET',
		path: '/products/status/{status}.json',
		query: ['locale', 'fields', 'limit', 'page'],
		riskLevel: 'read',
		description: 'List the products with a status.',
	},
	'products.listByCategory': {
		method: 'GET',
		path: '/products/category/{category_id}.json',
		query: ['locale', 'fields', 'limit', 'page'],
		riskLevel: 'read',
		description: 'List the products of a category.',
	},
	'products.countByStatus': {
		method: 'GET',
		path: '/products/status/{status}/count.json',
		query: ['locale'],
		riskLevel: 'read',
		description: 'Count the products with a status.',
	},
	'products.countByCategory': {
		method: 'GET',
		path: '/products/category/{category_id}/count.json',
		query: ['locale'],
		riskLevel: 'read',
		description: 'Count the products of a category.',
	},
	'reviews.listByProduct': {
		method: 'GET',
		path: '/products/{product_id}/reviews.json',
		query: ['limit', 'page'],
		riskLevel: 'read',
		description: 'List the reviews of one product.',
	},
	'products.listTimeslots': {
		method: 'GET',
		path: '/products/{product_id}/appointment_timeslots.json',
		query: ['start_date', 'end_date'],
		riskLevel: 'read',
		description:
			'List the free times of an appointment product, over at most 31 days.',
	},
	'reviews.get': {
		method: 'GET',
		path: '/products/reviews/{review_id}.json',
		riskLevel: 'read',
		description: 'Get one review.',
	},
	'reviews.list': {
		method: 'GET',
		path: '/products/reviews.json',
		query: ['limit', 'page'],
		riskLevel: 'read',
		description: 'List the reviews of all products.',
	},
	'products.get': {
		method: 'GET',
		path: '/products/{id}.json',
		query: ['locale', 'fields'],
		riskLevel: 'read',
		description:
			'Get one product with its variants, images, prices, stock and custom fields.',
	},
	'products.update': {
		method: 'PUT',
		path: '/products/{id}.json',
		query: ['locale'],
		body: 'json',
		wrap: 'product',
		riskLevel: 'write',
		description:
			'Change the texts, codes, size, weight or cost of a product. They change in the store at once. Scripts and frames are refused in them. For prices, stock, status, categories, variants and the web address use products.setSelling. The status the product has is read first and sent along, so a change of it at the same moment can be undone. Jumpseller does not say what happens to other fields you leave out. Its reference names defaults for some, such as stock 100, weight 1 and shipping_required true, though its own example sends only a few: check the reply.',
	},
	'products.setSelling': {
		method: 'PUT',
		path: '/products/{id}.json',
		body: 'json',
		wrap: 'product',
		riskLevel: 'destructive',
		description:
			'Change the price, stock, status, categories, variants, type or web address of a product. Customers see it at once. categories replaces the whole list. New stock can email customers who asked for it. Without a status the one the product has is read first and sent along, so give it when others work on the product too. Jumpseller does not say what happens to other fields you leave out. Its reference names defaults for some, such as stock 100 and shipping_required true: check the reply.',
	},
	'products.delete': {
		method: 'DELETE',
		path: '/products/{id}.json',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a product.',
	},
	'products.search': {
		method: 'GET',
		path: '/products/search.json',
		query: [
			'locale',
			'query',
			'fields',
			'status',
			'categories',
			'order',
			'limit',
			'page',
		],
		riskLevel: 'read',
		description: 'Search products by text, status and categories.',
	},
	'options.list': {
		method: 'GET',
		path: '/products/{product_id}/options.json',
		riskLevel: 'read',
		description:
			'List the options of a product, such as size or color. The reference names no paging for it, so exactly 50 records can mean that there are more.',
	},
	'options.create': {
		method: 'POST',
		path: '/products/{product_id}/options.json',
		body: 'json',
		wrap: 'option',
		riskLevel: 'destructive',
		description:
			'Add an option to a product. An option of the store with the same name is used again. Customers see it at once.',
	},
	'options.count': {
		method: 'GET',
		path: '/products/{product_id}/options/count.json',
		riskLevel: 'read',
		description: 'Count the options of a product.',
	},
	'options.get': {
		method: 'GET',
		path: '/products/{product_id}/options/{option_id}.json',
		riskLevel: 'read',
		description: 'Get one option of a product.',
	},
	'options.update': {
		method: 'PUT',
		path: '/products/{product_id}/options/{option_id}.json',
		body: 'json',
		wrap: 'option',
		riskLevel: 'destructive',
		description:
			'Change the name, position, type or extra price of an option. Customers see it at once.',
	},
	'options.delete': {
		method: 'DELETE',
		path: '/products/{product_id}/options/{option_id}.json',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an option of a product.',
	},
	'optionValues.list': {
		method: 'GET',
		path: '/products/{product_id}/options/{option_id}/values.json',
		riskLevel: 'read',
		description:
			'List the values of an option, such as S, M and L. The reference names no paging for it, so exactly 50 records can mean that there are more.',
	},
	'optionValues.create': {
		method: 'POST',
		path: '/products/{product_id}/options/{option_id}/values.json',
		body: 'json',
		wrap: 'value',
		riskLevel: 'destructive',
		description: 'Add a value to an option. Customers see it at once.',
	},
	'optionValues.count': {
		method: 'GET',
		path: '/products/{product_id}/options/{option_id}/values/count.json',
		riskLevel: 'read',
		description: 'Count the values of an option.',
	},
	'optionValues.get': {
		method: 'GET',
		path: '/products/{product_id}/options/{option_id}/values/{value_id}.json',
		riskLevel: 'read',
		description: 'Get one value of an option, with the variants that have it.',
	},
	'optionValues.update': {
		method: 'PUT',
		path: '/products/{product_id}/options/{option_id}/values/{value_id}.json',
		body: 'json',
		wrap: 'value',
		riskLevel: 'destructive',
		description: 'Change a value of an option. Customers see it at once.',
	},
	'optionValues.delete': {
		method: 'DELETE',
		path: '/products/{product_id}/options/{option_id}/values/{value_id}.json',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a value of an option.',
	},
	'variants.get': {
		method: 'GET',
		path: '/products/{product_id}/variants/{variant_id}.json',
		query: ['fields'],
		riskLevel: 'read',
		description: 'Get one variant.',
	},
	'variants.update': {
		method: 'PUT',
		path: '/products/{product_id}/variants/{variant_id}.json',
		body: 'json',
		wrap: 'variant',
		riskLevel: 'destructive',
		description:
			'Change the price, stock, codes, weight or image of a variant. Customers see it at once. New stock can email customers who asked for it.',
	},
	'variants.list': {
		method: 'GET',
		path: '/products/{product_id}/variants.json',
		query: ['fields'],
		riskLevel: 'read',
		description:
			'List the variants of a product, with prices and stock. The reference names no paging for it, so exactly 50 records can mean that there are more.',
	},
	'variants.create': {
		method: 'POST',
		path: '/products/{product_id}/variants.json',
		body: 'json',
		wrap: 'variant',
		riskLevel: 'destructive',
		description:
			'Add a variant to a product, by the option values that make it. Options and values that do not exist are created. Customers see it at once.',
	},
	'variants.count': {
		method: 'GET',
		path: '/products/{product_id}/variants/count.json',
		riskLevel: 'read',
		description: 'Count the variants of a product.',
	},
	'images.list': {
		method: 'GET',
		path: '/products/{product_id}/images.json',
		riskLevel: 'read',
		description:
			'List the images of a product. The reference names no paging for it, so exactly 50 records can mean that there are more.',
	},
	'images.create': {
		method: 'POST',
		path: '/products/{product_id}/images.json',
		body: 'json',
		wrap: 'image',
		riskLevel: 'destructive',
		description:
			'Add an image to a product from a public address. Customers see it at once.',
	},
	'images.count': {
		method: 'GET',
		path: '/products/{product_id}/images/count.json',
		riskLevel: 'read',
		description: 'Count the images of a product.',
	},
	'images.get': {
		method: 'GET',
		path: '/products/{product_id}/images/{image_id}.json',
		riskLevel: 'read',
		description: 'Get one image of a product.',
	},
	'images.setPosition': {
		method: 'PUT',
		path: '/products/{product_id}/images/{image_id}.json',
		query: ['position'],
		riskLevel: 'write',
		description:
			'Move an image to another position among the images of a product.',
	},
	'images.delete': {
		method: 'DELETE',
		path: '/products/{product_id}/images/{image_id}.json',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an image of a product.',
	},
	'attachments.list': {
		method: 'GET',
		path: '/products/{product_id}/attachments.json',
		riskLevel: 'read',
		description:
			'List the files attached to a product. Whoever has the address of one can open it. The reference names no paging for it, so exactly 50 records can mean that there are more.',
	},
	'attachments.create': {
		method: 'POST',
		path: '/products/{product_id}/attachments.json',
		body: 'json',
		wrap: 'attachment',
		riskLevel: 'destructive',
		description:
			'Attach a file to a product from a public address, up to 100 MB. Customers see it at once.',
	},
	'attachments.count': {
		method: 'GET',
		path: '/products/{product_id}/attachments/count.json',
		riskLevel: 'read',
		description: 'Count the files attached to a product.',
	},
	'attachments.get': {
		method: 'GET',
		path: '/products/{product_id}/attachments/{attachment_id}.json',
		riskLevel: 'read',
		description: 'Get one attached file.',
	},
	'attachments.delete': {
		method: 'DELETE',
		path: '/products/{product_id}/attachments/{attachment_id}.json',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a file attached to a product.',
	},
	'digitalFiles.list': {
		method: 'GET',
		path: '/products/{product_id}/digital_products.json',
		riskLevel: 'read',
		description:
			'List the files buyers of a digital product get. Of their private links only the server is shown. The reference names no paging for it, so exactly 50 records can mean that there are more.',
	},
	'digitalFiles.create': {
		method: 'POST',
		path: '/products/{product_id}/digital_products.json',
		body: 'json',
		wrap: 'digital_product',
		riskLevel: 'destructive',
		description:
			'Add a file or an outside link to a digital product. Buyers get it.',
	},
	'digitalFiles.count': {
		method: 'GET',
		path: '/products/{product_id}/digital_products/count.json',
		riskLevel: 'read',
		description: 'Count the files of a digital product.',
	},
	'digitalFiles.get': {
		method: 'GET',
		path: '/products/{product_id}/digital_products/{digital_product_id}.json',
		query: ['external'],
		riskLevel: 'read',
		description:
			'Get one file of a digital product. Of its private link only the server is shown.',
	},
	'digitalFiles.delete': {
		method: 'DELETE',
		path: '/products/{product_id}/digital_products/{digital_product_id}.json',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a file or an outside link of a digital product. The two are numbered apart, so external has to say which of them the id belongs to.',
	},
	'productFields.list': {
		method: 'GET',
		path: '/products/{product_id}/fields.json',
		riskLevel: 'read',
		description: 'List the custom field values of a product.',
	},
	'productFields.add': {
		method: 'POST',
		path: '/products/{product_id}/fields.json',
		body: 'json',
		wrap: 'field',
		riskLevel: 'write',
		description:
			'Give a product a value for a custom field from customFields.list. The store can show it on the product page.',
	},
	'productFields.count': {
		method: 'GET',
		path: '/products/{product_id}/fields/count.json',
		riskLevel: 'read',
		description: 'Count the custom field values of a product.',
	},
	'categories.list': {
		method: 'GET',
		path: '/categories.json',
		query: ['fields'],
		riskLevel: 'read',
		description:
			'List all categories with the ids of their products. The reference names no paging for it, so exactly 50 records can mean that there are more.',
	},
	'categories.create': {
		method: 'POST',
		path: '/categories.json',
		body: 'json',
		wrap: 'category',
		riskLevel: 'destructive',
		description:
			'Create a category. Customers see it at once. Its web address is made from the name.',
	},
	'categories.count': {
		method: 'GET',
		path: '/categories/count.json',
		riskLevel: 'read',
		description: 'Count all categories.',
	},
	'categories.get': {
		method: 'GET',
		path: '/categories/{id}.json',
		query: ['fields'],
		riskLevel: 'read',
		description: 'Get one category.',
	},
	'categories.update': {
		method: 'PUT',
		path: '/categories/{id}.json',
		body: 'json',
		wrap: 'category',
		riskLevel: 'write',
		description:
			'Change the name, description or search engine texts of a category. They change in the store at once. Scripts and frames are refused in them.',
	},
	'categories.setDisplay': {
		method: 'PUT',
		path: '/categories/{id}.json',
		body: 'json',
		wrap: 'category',
		riskLevel: 'destructive',
		description:
			'Change the place, web address, template, order or filters of a category. Customers see it at once. Links to the old web address can stop working.',
	},
	'categories.delete': {
		method: 'DELETE',
		path: '/categories/{id}.json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a category. A tax and a promotion can be tied to it, and Jumpseller does not say what becomes of them: a tax without a category can apply to every product. Look at taxes.list and promotions.list first.',
	},
	'orders.list': {
		method: 'GET',
		path: '/orders.json',
		query: [
			'locale',
			'status_filters',
			'fulfillment_filters',
			'dateFilter',
			'initialDate',
			'finalDate',
			'fields',
			'limit',
			'page',
		],
		riskLevel: 'read',
		description:
			'List orders, or filter them by payment status, shipment and date. Links that open the checkout are hidden: orders.getLinks gives them.',
	},
	'orders.create': {
		method: 'POST',
		path: '/orders.json',
		query: ['locale'],
		body: 'json',
		wrap: 'order',
		riskLevel: 'destructive',
		description:
			'Create an order for an existing customer, at the prices you give. Promotions are not applied. Paid counts as money received. After an unclear answer look for it with orders.getByPaymentNotification before you try again, because a second call makes a second order. Jumpseller emails the customer, and this call cannot prevent it: Created sends a link and a code to pay, Paid sends the receipt, with the download link of a digital product.',
	},
	'orders.count': {
		method: 'GET',
		path: '/orders/count.json',
		riskLevel: 'read',
		description: 'Count all orders.',
	},
	'orders.listByStatus': {
		method: 'GET',
		path: '/orders/status/{status}.json',
		query: ['fields', 'limit', 'page'],
		riskLevel: 'read',
		description: 'List the orders with a status.',
	},
	'orders.get': {
		method: 'GET',
		path: '/orders/{id}.json',
		query: ['fields', 'locale'],
		riskLevel: 'read',
		description:
			'Get one order with its products, customer, addresses, payment and shipment. Links that open the checkout are hidden: orders.getLinks gives them.',
	},
	'orders.getLinks': {
		method: 'GET',
		path: '/orders/{id}.json',
		riskLevel: 'destructive',
		description:
			'Get the checkout, cart recovery, duplicate and review links of an order. Whoever has a link opens that order without signing in, so give it only to the customer.',
	},
	'orders.update': {
		method: 'PUT',
		path: '/orders/{id}.json',
		body: 'json',
		wrap: 'order',
		riskLevel: 'write',
		description:
			'Change the additional information or additional fields of an order.',
	},
	'orders.setStatus': {
		method: 'PUT',
		path: '/orders/{id}.json',
		body: 'json',
		wrap: 'order',
		riskLevel: 'destructive',
		description:
			'Set the payment status of an order. It can email the customer. Paid counts as money received, and sends the download link of a digital product. Canceled puts the stock back, which can email customers who asked for it. No money goes back: this API has no refunds.',
	},
	'orders.setShipment': {
		method: 'PUT',
		path: '/orders/{id}.json',
		body: 'json',
		wrap: 'order',
		riskLevel: 'destructive',
		description:
			'Set the shipment status and tracking of an order. Every status can email the customer: that the order is in preparation, shipped or ready for pickup, and after delivered a request for a review.',
	},
	'appointments.list': {
		method: 'GET',
		path: '/appointments.json',
		query: [
			'limit',
			'page',
			'fields',
			'status',
			'product_id',
			'customer_id',
			'start_date',
			'end_date',
		],
		riskLevel: 'read',
		description:
			'List appointments, latest first, or filter them by status, product, customer and date.',
	},
	'appointments.get': {
		method: 'GET',
		path: '/appointments/{id}.json',
		query: ['fields'],
		riskLevel: 'read',
		description: 'Get one appointment.',
	},
	'appointments.update': {
		method: 'PUT',
		path: '/appointments/{id}.json',
		body: 'json',
		wrap: 'appointment',
		riskLevel: 'destructive',
		description:
			'Confirm, cancel, complete or move an appointment, or answer a booking request. accepted emails the customer a link to pay. rejected cancels the order and emails the customer too. A new time needs an appointment that is booked, or becomes booked with this call.',
	},
	'orders.search': {
		method: 'GET',
		path: '/orders/search.json',
		query: [
			'locale',
			'query',
			'status_filters',
			'fulfillment_filters',
			'dateFilter',
			'initialDate',
			'finalDate',
			'fields',
			'limit',
			'page',
		],
		riskLevel: 'read',
		description:
			'Search orders by id, customer email, name, address or tax id. A store has 100 searches an hour. A text of less than 3 characters is ignored, so the reply then holds every order.',
	},
	'orders.listAfter': {
		method: 'GET',
		path: '/orders/after/{id}.json',
		query: ['fields', 'limit', 'page'],
		riskLevel: 'read',
		description:
			'List the orders with an id higher than the given one. 0 starts at the first.',
	},
	'orders.listHistory': {
		method: 'GET',
		path: '/orders/{order_id}/history.json',
		riskLevel: 'read',
		description:
			'List the history of an order. The reference names no paging for it, so exactly 50 records can mean that there are more.',
	},
	'orders.addHistory': {
		method: 'POST',
		path: '/orders/{order_id}/history.json',
		body: 'json',
		wrap: 'order_history',
		riskLevel: 'write',
		description: 'Add a line to the history of an order.',
	},
	'documents.listByOrder': {
		method: 'GET',
		path: '/orders/{order_id}/documents.json',
		riskLevel: 'read',
		description:
			'List the documents of one order. The reference names no paging for it, so exactly 50 records can mean that there are more.',
	},
	'documents.create': {
		method: 'POST',
		path: '/orders/{order_id}/documents.json',
		body: 'json',
		wrap: 'document',
		riskLevel: 'destructive',
		description:
			'Add an invoice, credit note, receipt or other document to an order, by its address.',
	},
	'documents.update': {
		method: 'PUT',
		path: '/orders/{order_id}/documents/{document_public_id}.json',
		body: 'json',
		wrap: 'document',
		riskLevel: 'destructive',
		description:
			'Change a document of an order. Give at least one field to change.',
	},
	'documents.delete': {
		method: 'DELETE',
		path: '/orders/{order_id}/documents/{document_public_id}.json',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a document from an order.',
	},
	'fulfillments.count': {
		method: 'GET',
		path: '/fulfillments/count.json',
		riskLevel: 'read',
		description: 'Count all shipments.',
	},
	'fulfillments.getRates': {
		method: 'POST',
		path: '/fulfillments/rates.json',
		query: ['include_errors'],
		body: 'json',
		wrap: 'rates',
		mixed: true,
		riskLevel: 'read',
		description:
			'Get what the carriers would charge for a shipment. Nothing is booked.',
	},
	'fulfillments.getRateSettings': {
		method: 'POST',
		path: '/fulfillments/rates/settings.json',
		body: 'json',
		wrap: 'rates',
		riskLevel: 'read',
		description: 'Get the extra settings each carrier takes for a shipment.',
	},
	'fulfillments.list': {
		method: 'GET',
		path: '/fulfillments.json',
		query: ['limit', 'page'],
		riskLevel: 'read',
		description:
			'List shipments with their orders. Links to labels are hidden: fulfillments.getLabel gives one.',
	},
	'fulfillments.create': {
		method: 'POST',
		path: '/fulfillments.json',
		body: 'json',
		wrap: 'fulfillment',
		riskLevel: 'destructive',
		description:
			'Ship an order. Every type but manual books a shipment with that carrier, which can cost money. send_email decides whether the customer gets the shipping email.',
	},
	'fulfillments.getLabel': {
		method: 'GET',
		path: '/fulfillments/{fulfillment_id}/label.json',
		riskLevel: 'read',
		description:
			'Get a link to the shipping label. It works for 24 hours, for anyone who has it.',
	},
	'fulfillments.get': {
		method: 'GET',
		path: '/fulfillments/{id}.json',
		riskLevel: 'read',
		description: 'Get one shipment.',
	},
	'fulfillments.update': {
		method: 'PUT',
		path: '/fulfillments/{id}.json',
		body: 'json',
		wrap: 'fulfillment',
		riskLevel: 'destructive',
		description:
			'Change the status or tracking of a shipment. It can email the customer that the order is in preparation, shipped or ready for pickup, and after delivered a request for a review.',
	},
	'fulfillments.listByOrder': {
		method: 'GET',
		path: '/order/{order_id}/fulfillments.json',
		query: ['limit', 'page'],
		riskLevel: 'read',
		description: 'List the shipments of an order.',
	},
	'menus.list': {
		method: 'GET',
		path: '/menus.json',
		riskLevel: 'read',
		description: 'List the menus of the active theme with their items.',
	},
	'menus.get': {
		method: 'GET',
		path: '/menus/{code}.json',
		riskLevel: 'read',
		description: 'Get one menu with its items.',
	},
	'menus.update': {
		method: 'PUT',
		path: '/menus/{code}.json',
		body: 'json',
		wrap: 'menu',
		riskLevel: 'destructive',
		description:
			'Rename a menu or replace its items. Customers see it at once. items is the whole menu: read it first, because items you leave out are deleted, and an empty list clears the menu.',
	},
	'pages.list': {
		method: 'GET',
		path: '/pages.json',
		query: ['limit', 'page'],
		riskLevel: 'read',
		description: 'List pages with their text.',
	},
	'pages.create': {
		method: 'POST',
		path: '/pages.json',
		body: 'json',
		wrap: 'page',
		riskLevel: 'destructive',
		description:
			'Create a page. A public one is in the store at once, and a script in its text runs in the browser of every visitor.',
	},
	'pages.createDraft': {
		method: 'POST',
		path: '/pages.json',
		body: 'json',
		wrap: 'page',
		fixed: { status: 'draft' },
		riskLevel: 'write',
		description:
			'Create a page as a draft. Publish it later with pages.setDisplay. Scripts and frames are refused here: pages.create takes them.',
	},
	'pages.count': {
		method: 'GET',
		path: '/pages/count.json',
		riskLevel: 'read',
		description: 'Count all pages.',
	},
	'pages.get': {
		method: 'GET',
		path: '/pages/{id}.json',
		riskLevel: 'read',
		description: 'Get one page.',
	},
	'pages.update': {
		method: 'PUT',
		path: '/pages/{id}.json',
		body: 'json',
		wrap: 'page',
		riskLevel: 'destructive',
		description:
			'Change the title, text or search engine texts of a page. On a public page they change at once, and a script in the text runs in the browser of every visitor. The status the page has is read first and sent along, so a change of it at the same moment can be undone.',
	},
	'pages.setDisplay': {
		method: 'PUT',
		path: '/pages/{id}.json',
		body: 'json',
		wrap: 'page',
		riskLevel: 'destructive',
		description:
			'Publish or hide a page, or change its web address, template or categories. categories replaces the whole list. Without a status the one the page has is read first and sent along, so give it when others work on the page too.',
	},
	'pages.delete': {
		method: 'DELETE',
		path: '/pages/{id}.json',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a page.',
	},
	'pageImages.list': {
		method: 'GET',
		path: '/pages/{page_id}/images.json',
		riskLevel: 'read',
		description:
			'List the image of a page. The reference names no paging for it, so exactly 50 records can mean that there are more.',
	},
	'pageImages.create': {
		method: 'POST',
		path: '/pages/{page_id}/images.json',
		body: 'json',
		wrap: 'image',
		riskLevel: 'destructive',
		description:
			'Add an image to a page from a public address. A page has one image.',
	},
	'pageImages.count': {
		method: 'GET',
		path: '/pages/{page_id}/images/count.json',
		riskLevel: 'read',
		description: 'Count the images of a page.',
	},
	'pageImages.get': {
		method: 'GET',
		path: '/pages/{page_id}/images/{image_id}.json',
		riskLevel: 'read',
		description: 'Get the image of a page.',
	},
	'pageImages.update': {
		method: 'PUT',
		path: '/pages/{page_id}/images/{image_id}.json',
		body: 'json',
		wrap: 'image',
		riskLevel: 'destructive',
		description: 'Replace the image of a page.',
	},
	'pageImages.delete': {
		method: 'DELETE',
		path: '/pages/{page_id}/images/{image_id}.json',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete the image of a page.',
	},
	'customers.list': {
		method: 'GET',
		path: '/customers.json',
		query: ['limit', 'page'],
		riskLevel: 'read',
		description: 'List customers.',
	},
	'customers.create': {
		method: 'POST',
		path: '/customers.json',
		body: 'json',
		wrap: 'customer',
		riskLevel: 'destructive',
		description:
			'Create a customer with an account in the store. Jumpseller emails them to activate it.',
	},
	'customers.count': {
		method: 'GET',
		path: '/customers/count.json',
		riskLevel: 'read',
		description: 'Count all customers.',
	},
	'customers.getByEmail': {
		method: 'GET',
		path: '/customers/email/{email}.json',
		riskLevel: 'read',
		description: 'Get one customer by email address.',
	},
	'orders.listByCustomer': {
		method: 'GET',
		path: '/customers/{customer_id}/orders.json',
		query: ['fields', 'limit', 'page'],
		riskLevel: 'read',
		description:
			'List the orders of a customer, newest first, without abandoned carts.',
	},
	'orders.listByCustomerAndStatus': {
		method: 'GET',
		path: '/customers/{customer_id}/orders/status/{status}.json',
		query: ['fields', 'limit', 'page'],
		phrases: ['status'],
		riskLevel: 'read',
		description: 'List the orders of a customer with a status.',
	},
	'customers.get': {
		method: 'GET',
		path: '/customers/{id}.json',
		riskLevel: 'read',
		description: 'Get one customer.',
	},
	'customers.update': {
		method: 'PUT',
		path: '/customers/{id}.json',
		body: 'json',
		wrap: 'customer',
		riskLevel: 'write',
		description:
			'Change the phone number, language or default shipping address of a customer. Only the fields you send change.',
	},
	'customers.setAccount': {
		method: 'PUT',
		path: '/customers/{id}.json',
		body: 'json',
		wrap: 'customer',
		riskLevel: 'destructive',
		description:
			'Change the email address, status, marketing consent, billing address or categories of a customer, or give them a store account. Only the fields you send change, and customer_category replaces all categories. Their categories decide which prices and promotions they get.',
	},
	'customers.delete': {
		method: 'DELETE',
		path: '/customers/{id}.json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a customer for good. Jumpseller cannot bring them back.',
	},
	'customers.search': {
		method: 'GET',
		path: '/customers/search.json',
		query: ['query', 'order', 'limit', 'page'],
		riskLevel: 'read',
		description: 'Search customers by text.',
	},
	'customerCategories.list': {
		method: 'GET',
		path: '/customer_categories.json',
		query: ['limit', 'page'],
		riskLevel: 'read',
		description: 'List customer categories.',
	},
	'customerCategories.create': {
		method: 'POST',
		path: '/customer_categories.json',
		body: 'json',
		wrap: 'customer_category',
		riskLevel: 'write',
		description: 'Create a customer category.',
	},
	'customerCategories.get': {
		method: 'GET',
		path: '/customer_categories/{id}.json',
		riskLevel: 'read',
		description: 'Get one customer category.',
	},
	'customerCategories.rename': {
		method: 'PUT',
		path: '/customer_categories/{id}.json',
		body: 'json',
		wrap: 'customer_category',
		riskLevel: 'write',
		description: 'Rename a customer category.',
	},
	'customerCategories.delete': {
		method: 'DELETE',
		path: '/customer_categories/{id}.json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a customer category. A price list without a category applies to everyone, so the price lists and promotions are read first, and the category stays while one of them uses it.',
	},
	'customerCategories.listCustomers': {
		method: 'GET',
		path: '/customer_categories/{customer_category_id}/customers.json',
		query: ['limit', 'page'],
		riskLevel: 'read',
		description: 'List the customers in a category.',
	},
	'customerCategories.addCustomers': {
		method: 'POST',
		path: '/customer_categories/{customer_category_id}/customers.json',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Put customers in a category, by id or email address. They can get other prices and promotions by it. Those who are in it already, or are not found, are ignored without a message.',
	},
	'customerCategories.removeCustomer': {
		method: 'DELETE',
		path: '/customer_categories/{customer_category_id}/customers/{customer_id}.json',
		riskLevel: 'destructive',
		description:
			'Take a customer out of a category. They can lose its prices and promotions.',
	},
	'priceLists.list': {
		method: 'GET',
		path: '/price_lists.json',
		query: ['limit', 'page'],
		riskLevel: 'read',
		description: 'List price lists.',
	},
	'priceLists.create': {
		method: 'POST',
		path: '/price_lists.json',
		body: 'json',
		wrap: 'price_list',
		riskLevel: 'destructive',
		description:
			'Create a price list. A public one applies in the store. This API cannot add prices to it.',
	},
	'priceLists.get': {
		method: 'GET',
		path: '/price_lists/{id}.json',
		riskLevel: 'read',
		description: 'Get one price list.',
	},
	'priceLists.update': {
		method: 'PUT',
		path: '/price_lists/{id}.json',
		body: 'json',
		wrap: 'price_list',
		riskLevel: 'destructive',
		description:
			'Change the name, status or customer category of a price list. It decides who pays which prices. Without a status the one the list has is read first and sent along, because Jumpseller names public as the default.',
	},
	'priceLists.delete': {
		method: 'DELETE',
		path: '/price_lists/{id}.json',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a price list and all its prices.',
	},
	'priceLists.listPrices': {
		method: 'GET',
		path: '/price_lists/{price_list_id}/prices.json',
		query: ['limit', 'page'],
		riskLevel: 'read',
		description:
			'List the prices in a price list. The reply is empty while the list is not active, also when it holds prices.',
	},
	'customerFields.list': {
		method: 'GET',
		path: '/customers/{customer_id}/fields.json',
		riskLevel: 'read',
		description:
			'List the extra field values of a customer. The reference names no paging for it, so exactly 50 records can mean that there are more.',
	},
	'customerFields.add': {
		method: 'POST',
		path: '/customers/{customer_id}/fields.json',
		body: 'json',
		wrap: 'customer_additional_field',
		riskLevel: 'write',
		description:
			'Give a customer a value for a field from checkoutFields.list. A customer has one value for each field.',
	},
	'customerFields.get': {
		method: 'GET',
		path: '/customers/{customer_id}/fields/{field_id}.json',
		riskLevel: 'read',
		description: 'Get one extra field value of a customer.',
	},
	'customerFields.update': {
		method: 'PUT',
		path: '/customers/{customer_id}/fields/{field_id}.json',
		body: 'json',
		wrap: 'customer_additional_field',
		riskLevel: 'write',
		description: 'Change an extra field value of a customer.',
	},
	'customerFields.delete': {
		method: 'DELETE',
		path: '/customers/{customer_id}/fields/{field_id}.json',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an extra field value of a customer.',
	},
	'promotions.list': {
		method: 'GET',
		path: '/promotions.json',
		query: ['limit', 'page'],
		riskLevel: 'read',
		description:
			'List promotions with their coupons. The plan must be Pro or higher.',
	},
	'promotions.create': {
		method: 'POST',
		path: '/promotions.json',
		body: 'json',
		wrap: 'promotion',
		riskLevel: 'destructive',
		description:
			'Create a promotion. It is on at once unless enabled is false. The plan must be Pro or higher.',
	},
	'promotions.get': {
		method: 'GET',
		path: '/promotions/{id}.json',
		riskLevel: 'read',
		description:
			'Get one promotion with its coupons. The plan must be Pro or higher.',
	},
	'promotions.replace': {
		method: 'PUT',
		path: '/promotions/{id}.json',
		body: 'json',
		wrap: 'promotion',
		riskLevel: 'destructive',
		description:
			'Change a promotion. Jumpseller removes all coupons and clears the products, categories, condition and use limit that are not sent, so this call asks for each of them: read the promotion first and send back what should stay. promotions.get does not show lasts, or the customer_limit of a coupon.',
	},
	'promotions.delete': {
		method: 'DELETE',
		path: '/promotions/{id}.json',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a promotion with its coupons.',
	},
	'paymentMethods.list': {
		method: 'GET',
		path: '/payment_methods.json',
		riskLevel: 'read',
		description:
			'List payment methods. The reference names no paging for it, so exactly 50 records can mean that there are more.',
	},
	'paymentMethods.create': {
		method: 'POST',
		path: '/payment_methods.json',
		body: 'json',
		wrap: 'payment_method',
		riskLevel: 'destructive',
		description:
			'Add an outside payment method to the checkout. Customers are sent to its address to pay.',
	},
	'paymentMethods.get': {
		method: 'GET',
		path: '/payment_methods/{id}.json',
		riskLevel: 'read',
		description: 'Get one payment method.',
	},
	'paymentMethods.update': {
		method: 'PUT',
		path: '/payment_methods/{id}.json',
		body: 'json',
		wrap: 'payment_method',
		riskLevel: 'destructive',
		description:
			'Change an outside payment method that was made with the API. Its address and keys decide where customers pay. Only the fields you send change.',
	},
	'shippingMethods.list': {
		method: 'GET',
		path: '/shipping_methods.json',
		query: ['enabled'],
		riskLevel: 'read',
		description:
			'List shipping methods with their tables or services. Of their addresses only the server is shown, and their tokens are left out. The reference names no paging for it, so exactly 50 records can mean that there are more.',
	},
	'shippingMethods.create': {
		method: 'POST',
		path: '/shipping_methods.json',
		body: 'json',
		wrap: 'shipping_method',
		riskLevel: 'destructive',
		description:
			'Add a shipping method to the checkout. external asks your address for rates, and needs callback_url, fetch_services_url, state and city. tables uses the rates you give in tables.',
	},
	'shippingMethods.get': {
		method: 'GET',
		path: '/shipping_methods/{id}.json',
		riskLevel: 'read',
		description:
			'Get one shipping method. Of its addresses only the server is shown, and its token is left out.',
	},
	'shippingMethods.update': {
		method: 'PUT',
		path: '/shipping_methods/{id}.json',
		body: 'json',
		wrap: 'shipping_method',
		riskLevel: 'destructive',
		description:
			'Change a shipping method of the kind external or tables. It decides what customers pay for shipping. tables replaces every table.',
	},
	'shippingMethods.delete': {
		method: 'DELETE',
		path: '/shipping_methods/{id}.json',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a shipping method. Customers can no longer choose it.',
	},
	'locations.list': {
		method: 'GET',
		path: '/locations.json',
		riskLevel: 'read',
		description:
			'List the locations of the store. The reference names no paging for it, so exactly 50 records can mean that there are more.',
	},
	'locations.create': {
		method: 'POST',
		path: '/locations.json',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add a location, such as a shop or warehouse. As a pickup point customers can choose it, and as a stock origin its stock is sold.',
	},
	'locations.get': {
		method: 'GET',
		path: '/locations/{id}.json',
		riskLevel: 'read',
		description: 'Get one location.',
	},
	'locations.replace': {
		method: 'PUT',
		path: '/locations/{id}.json',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Replace the details of a location. Everything but is_stock_origin, latitude and longitude is overwritten, so send all of it. locations.get does not show description and instructions.',
	},
	'locations.delete': {
		method: 'DELETE',
		path: '/locations/{id}.json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a location. Its stock moves to the other stock origins, after this call has answered.',
	},
	'customFields.list': {
		method: 'GET',
		path: '/custom_fields.json',
		riskLevel: 'read',
		description: 'List the custom fields products can have.',
	},
	'customFields.create': {
		method: 'POST',
		path: '/custom_fields.json',
		body: 'json',
		wrap: 'custom_field',
		riskLevel: 'write',
		description: 'Create a custom field for products.',
	},
	'customFields.get': {
		method: 'GET',
		path: '/custom_fields/{id}.json',
		riskLevel: 'read',
		description: 'Get one custom field.',
	},
	'customFields.replace': {
		method: 'PUT',
		path: '/custom_fields/{id}.json',
		body: 'json',
		wrap: 'custom_field',
		riskLevel: 'destructive',
		description:
			'Change a custom field. Its label, type and visibility are all overwritten, and for a selection values replaces the options.',
	},
	'customFields.delete': {
		method: 'DELETE',
		path: '/custom_fields/{id}.json',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a custom field.',
	},
	'customFieldOptions.list': {
		method: 'GET',
		path: '/custom_fields/{custom_field_id}/select_options.json',
		riskLevel: 'read',
		description: 'List the options of a custom field of the type selection.',
	},
	'customFieldOptions.create': {
		method: 'POST',
		path: '/custom_fields/{custom_field_id}/select_options.json',
		body: 'json',
		wrap: 'custom_field_select_option',
		riskLevel: 'write',
		description: 'Add an option to a custom field.',
	},
	'customFieldOptions.get': {
		method: 'GET',
		path: '/custom_fields/{custom_field_id}/select_options/{custom_field_select_option_id}.json',
		riskLevel: 'read',
		description: 'Get one option of a custom field.',
	},
	'customFieldOptions.rename': {
		method: 'PUT',
		path: '/custom_fields/{custom_field_id}/select_options/{custom_field_select_option_id}.json',
		body: 'json',
		wrap: 'custom_field_select_option',
		riskLevel: 'write',
		description: 'Rename an option of a custom field.',
	},
	'customFieldOptions.delete': {
		method: 'DELETE',
		path: '/custom_fields/{custom_field_id}/select_options/{custom_field_select_option_id}.json',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an option of a custom field.',
	},
	'checkoutFields.list': {
		method: 'GET',
		path: '/checkout_custom_fields.json',
		query: ['limit', 'page'],
		riskLevel: 'read',
		description: 'List the extra fields of the checkout.',
	},
	'checkoutFields.create': {
		method: 'POST',
		path: '/checkout_custom_fields.json',
		body: 'json',
		wrap: 'checkout_custom_field',
		riskLevel: 'destructive',
		description:
			'Add a field to the checkout. A required one stops customers who leave it empty.',
	},
	'checkoutFields.get': {
		method: 'GET',
		path: '/checkout_custom_fields/{id}.json',
		riskLevel: 'read',
		description: 'Get one extra field of the checkout.',
	},
	'checkoutFields.update': {
		method: 'PUT',
		path: '/checkout_custom_fields/{id}.json',
		body: 'json',
		wrap: 'checkout_custom_field',
		riskLevel: 'destructive',
		description:
			'Change a field of the checkout. Only the fields you send change, and custom_field_select_options replaces all options.',
	},
	'checkoutFields.delete': {
		method: 'DELETE',
		path: '/checkout_custom_fields/{id}.json',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a field of the checkout.',
	},
	'countries.list': {
		method: 'GET',
		path: '/countries.json',
		riskLevel: 'read',
		description:
			'List countries with their codes. The reference names no paging for it, so exactly 50 records can mean that there are more.',
	},
	'countries.get': {
		method: 'GET',
		path: '/countries/{country_code}.json',
		riskLevel: 'read',
		description: 'Get one country.',
	},
	'countries.listRegions': {
		method: 'GET',
		path: '/countries/{country_code}/regions.json',
		riskLevel: 'read',
		description:
			'List the regions of a country with their codes. The reference names no paging for it, so exactly 50 records can mean that there are more.',
	},
	'countries.listMunicipalities': {
		method: 'GET',
		path: '/countries/{country_code}/regions/{region_code}/municipalities.json',
		riskLevel: 'read',
		description:
			'List the municipalities of a region with their codes. The reference names no paging for it, so exactly 50 records can mean that there are more.',
	},
	'countries.getRegion': {
		method: 'GET',
		path: '/countries/{country_code}/regions/{region_code}.json',
		riskLevel: 'read',
		description: 'Get one region.',
	},
	'taxes.list': {
		method: 'GET',
		path: '/taxes.json',
		riskLevel: 'read',
		description:
			'List taxes. The reference names no paging for it, so exactly 50 records can mean that there are more.',
	},
	'taxes.create': {
		method: 'POST',
		path: '/taxes.json',
		body: 'json',
		wrap: 'tax',
		riskLevel: 'destructive',
		description:
			'Add a tax or fee. Customers pay it from the next checkout on.',
	},
	'taxes.get': {
		method: 'GET',
		path: '/taxes/{id}.json',
		riskLevel: 'read',
		description: 'Get one tax.',
	},
	'taxes.update': {
		method: 'PUT',
		path: '/taxes/{id}.json',
		body: 'json',
		wrap: 'tax',
		riskLevel: 'destructive',
		description:
			'Change a tax or fee. Jumpseller does not say what happens to fields you leave out: check the reply.',
	},
	'taxes.delete': {
		method: 'DELETE',
		path: '/taxes/{id}.json',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a tax or fee.',
	},
	'carts.get': {
		method: 'GET',
		path: '/carts/{id}.json',
		query: ['locale'],
		riskLevel: 'read',
		description:
			'Get an open cart by its cart id, which orders.get returns as cart_id when fields asks for it. The order number is another id.',
	},
	'documents.list': {
		method: 'GET',
		path: '/order_documents.json',
		query: ['limit', 'page'],
		riskLevel: 'read',
		description: 'List the documents of all orders, such as invoices.',
	},
	'stock.list': {
		method: 'GET',
		path: '/products_locations.json',
		query: ['location_ids', 'product_ids', 'variant_ids'],
		comma: ['location_ids', 'product_ids', 'variant_ids'],
		riskLevel: 'read',
		description:
			'Get the stock of products at locations. Combinations that do not exist are left out. The reference names no paging for it, so exactly 50 records can mean that there are more.',
	},
	'stock.set': {
		method: 'PUT',
		path: '/products_locations.json',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Set the stock of a product or variant at a location. It decides what customers can buy, and new stock can email customers who asked for it.',
	},
	'orders.getByPaymentNotification': {
		method: 'GET',
		path: '/orders/payment_notifications/{payment_notification_id}.json',
		query: ['fields', 'locale'],
		riskLevel: 'read',
		description:
			'Get the order with a payment notification id, such as the transaction id of a payment provider.',
	},
	'fulfillments.search': {
		method: 'GET',
		path: '/fulfillments/search.json',
		query: [
			'query',
			'status_filters',
			'fulfillment_type_filter',
			'tracking_company_filter',
			'dateFilter',
			'initialDate',
			'finalDate',
			'lat',
			'lon',
			'radius',
			'filter_empty_addresses',
			'limit',
			'page',
		],
		riskLevel: 'read',
		description:
			'Search shipments by tracking number, order id, status, carrier, date or place.',
	},
	'taxes.getSettings': {
		method: 'GET',
		path: '/taxes/settings.json',
		riskLevel: 'read',
		description: 'Get how the store applies taxes.',
	},
	'productFields.update': {
		method: 'PUT',
		path: '/products/{product_id}/fields/{field_id}.json',
		body: 'json',
		wrap: 'field',
		riskLevel: 'write',
		description:
			'Change a custom field value of a product. The store can show it on the product page.',
	},
	'productFields.delete': {
		method: 'DELETE',
		path: '/products/{product_id}/fields/{field_id}.json',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a custom field value of a product.',
	},
	'customerFields.count': {
		method: 'GET',
		path: '/customers/{customer_id}/fields/count.json',
		riskLevel: 'read',
		description: 'Count the extra field values of a customer.',
	},
	'orders.listShippingRates': {
		method: 'GET',
		path: '/rates.json',
		query: ['id', 'type'],
		riskLevel: 'read',
		description:
			'Get what the shipping methods of one type cost for an order or cart, as the checkout shows it.',
	},
} as const satisfies Record<string, Route>;
