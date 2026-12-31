# @corsair-dev/jumpseller

Run a Jumpseller store: products, variants, stock, categories, orders, shipments, appointments, customers, price lists, promotions, pages, menus, taxes and shipping.

## Install

```bash
pnpm add @corsair-dev/jumpseller
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `appointments.get` | `jumpseller.api.appointments.get` | `read` | Get one appointment. |
| `appointments.list` | `jumpseller.api.appointments.list` | `read` | List appointments, latest first, or filter them by status, product, customer and date. |
| `appointments.update` | `jumpseller.api.appointments.update` | `destructive` | Confirm, cancel, complete or move an appointment, or answer a booking request. accepted emails the customer a link to pay. rejected cancels the order and emails the customer too. A new time needs an appointment that is booked, or becomes booked with this call. |
| `attachments.count` | `jumpseller.api.attachments.count` | `read` | Count the files attached to a product. |
| `attachments.create` | `jumpseller.api.attachments.create` | `destructive` | Attach a file to a product from a public address, up to 100 MB. Customers see it at once. |
| `attachments.delete` | `jumpseller.api.attachments.delete` | `destructive` | Delete a file attached to a product. |
| `attachments.get` | `jumpseller.api.attachments.get` | `read` | Get one attached file. |
| `attachments.list` | `jumpseller.api.attachments.list` | `read` | List the files attached to a product. Whoever has the address of one can open it. The reference names no paging for it, so exactly 50 records can mean that there are more. |
| `carts.get` | `jumpseller.api.carts.get` | `read` | Get an open cart by its cart id, which orders.get returns as cart_id when fields asks for it. The order number is another id. |
| `categories.count` | `jumpseller.api.categories.count` | `read` | Count all categories. |
| `categories.create` | `jumpseller.api.categories.create` | `destructive` | Create a category. Customers see it at once. Its web address is made from the name. |
| `categories.delete` | `jumpseller.api.categories.delete` | `destructive` | Delete a category. A tax and a promotion can be tied to it, and Jumpseller does not say what becomes of them: a tax without a category can apply to every product. Look at taxes.list and promotions.list first. |
| `categories.get` | `jumpseller.api.categories.get` | `read` | Get one category. |
| `categories.list` | `jumpseller.api.categories.list` | `read` | List all categories with the ids of their products. The reference names no paging for it, so exactly 50 records can mean that there are more. |
| `categories.setDisplay` | `jumpseller.api.categories.setDisplay` | `destructive` | Change the place, web address, template, order or filters of a category. Customers see it at once. Links to the old web address can stop working. |
| `categories.update` | `jumpseller.api.categories.update` | `write` | Change the name, description or search engine texts of a category. They change in the store at once. Scripts and frames are refused in them. |
| `checkoutFields.create` | `jumpseller.api.checkoutFields.create` | `destructive` | Add a field to the checkout. A required one stops customers who leave it empty. |
| `checkoutFields.delete` | `jumpseller.api.checkoutFields.delete` | `destructive` | Delete a field of the checkout. |
| `checkoutFields.get` | `jumpseller.api.checkoutFields.get` | `read` | Get one extra field of the checkout. |
| `checkoutFields.list` | `jumpseller.api.checkoutFields.list` | `read` | List the extra fields of the checkout. |
| `checkoutFields.update` | `jumpseller.api.checkoutFields.update` | `destructive` | Change a field of the checkout. Only the fields you send change, and custom_field_select_options replaces all options. |
| `countries.get` | `jumpseller.api.countries.get` | `read` | Get one country. |
| `countries.getRegion` | `jumpseller.api.countries.getRegion` | `read` | Get one region. |
| `countries.list` | `jumpseller.api.countries.list` | `read` | List countries with their codes. The reference names no paging for it, so exactly 50 records can mean that there are more. |
| `countries.listMunicipalities` | `jumpseller.api.countries.listMunicipalities` | `read` | List the municipalities of a region with their codes. The reference names no paging for it, so exactly 50 records can mean that there are more. |
| `countries.listRegions` | `jumpseller.api.countries.listRegions` | `read` | List the regions of a country with their codes. The reference names no paging for it, so exactly 50 records can mean that there are more. |
| `customerCategories.addCustomers` | `jumpseller.api.customerCategories.addCustomers` | `destructive` | Put customers in a category, by id or email address. They can get other prices and promotions by it. Those who are in it already, or are not found, are ignored without a message. |
| `customerCategories.create` | `jumpseller.api.customerCategories.create` | `write` | Create a customer category. |
| `customerCategories.delete` | `jumpseller.api.customerCategories.delete` | `destructive` | Delete a customer category. A price list without a category applies to everyone, so the price lists and promotions are read first, and the category stays while one of them uses it. |
| `customerCategories.get` | `jumpseller.api.customerCategories.get` | `read` | Get one customer category. |
| `customerCategories.list` | `jumpseller.api.customerCategories.list` | `read` | List customer categories. |
| `customerCategories.listCustomers` | `jumpseller.api.customerCategories.listCustomers` | `read` | List the customers in a category. |
| `customerCategories.removeCustomer` | `jumpseller.api.customerCategories.removeCustomer` | `destructive` | Take a customer out of a category. They can lose its prices and promotions. |
| `customerCategories.rename` | `jumpseller.api.customerCategories.rename` | `write` | Rename a customer category. |
| `customerFields.add` | `jumpseller.api.customerFields.add` | `write` | Give a customer a value for a field from checkoutFields.list. A customer has one value for each field. |
| `customerFields.count` | `jumpseller.api.customerFields.count` | `read` | Count the extra field values of a customer. |
| `customerFields.delete` | `jumpseller.api.customerFields.delete` | `destructive` | Delete an extra field value of a customer. |
| `customerFields.get` | `jumpseller.api.customerFields.get` | `read` | Get one extra field value of a customer. |
| `customerFields.list` | `jumpseller.api.customerFields.list` | `read` | List the extra field values of a customer. The reference names no paging for it, so exactly 50 records can mean that there are more. |
| `customerFields.update` | `jumpseller.api.customerFields.update` | `write` | Change an extra field value of a customer. |
| `customers.count` | `jumpseller.api.customers.count` | `read` | Count all customers. |
| `customers.create` | `jumpseller.api.customers.create` | `destructive` | Create a customer with an account in the store. Jumpseller emails them to activate it. |
| `customers.delete` | `jumpseller.api.customers.delete` | `destructive` | Delete a customer for good. Jumpseller cannot bring them back. |
| `customers.get` | `jumpseller.api.customers.get` | `read` | Get one customer. |
| `customers.getByEmail` | `jumpseller.api.customers.getByEmail` | `read` | Get one customer by email address. |
| `customers.list` | `jumpseller.api.customers.list` | `read` | List customers. |
| `customers.search` | `jumpseller.api.customers.search` | `read` | Search customers by text. |
| `customers.setAccount` | `jumpseller.api.customers.setAccount` | `destructive` | Change the email address, status, marketing consent, billing address or categories of a customer, or give them a store account. Only the fields you send change, and customer_category replaces all categories. Their categories decide which prices and promotions they get. |
| `customers.update` | `jumpseller.api.customers.update` | `write` | Change the phone number, language or default shipping address of a customer. Only the fields you send change. |
| `customFieldOptions.create` | `jumpseller.api.customFieldOptions.create` | `write` | Add an option to a custom field. |
| `customFieldOptions.delete` | `jumpseller.api.customFieldOptions.delete` | `destructive` | Delete an option of a custom field. |
| `customFieldOptions.get` | `jumpseller.api.customFieldOptions.get` | `read` | Get one option of a custom field. |
| `customFieldOptions.list` | `jumpseller.api.customFieldOptions.list` | `read` | List the options of a custom field of the type selection. |
| `customFieldOptions.rename` | `jumpseller.api.customFieldOptions.rename` | `write` | Rename an option of a custom field. |
| `customFields.create` | `jumpseller.api.customFields.create` | `write` | Create a custom field for products. |
| `customFields.delete` | `jumpseller.api.customFields.delete` | `destructive` | Delete a custom field. |
| `customFields.get` | `jumpseller.api.customFields.get` | `read` | Get one custom field. |
| `customFields.list` | `jumpseller.api.customFields.list` | `read` | List the custom fields products can have. |
| `customFields.replace` | `jumpseller.api.customFields.replace` | `destructive` | Change a custom field. Its label, type and visibility are all overwritten, and for a selection values replaces the options. |
| `digitalFiles.count` | `jumpseller.api.digitalFiles.count` | `read` | Count the files of a digital product. |
| `digitalFiles.create` | `jumpseller.api.digitalFiles.create` | `destructive` | Add a file or an outside link to a digital product. Buyers get it. |
| `digitalFiles.delete` | `jumpseller.api.digitalFiles.delete` | `destructive` | Delete a file or an outside link of a digital product. The two are numbered apart, so external has to say which of them the id belongs to. |
| `digitalFiles.get` | `jumpseller.api.digitalFiles.get` | `read` | Get one file of a digital product. Of its private link only the server is shown. |
| `digitalFiles.list` | `jumpseller.api.digitalFiles.list` | `read` | List the files buyers of a digital product get. Of their private links only the server is shown. The reference names no paging for it, so exactly 50 records can mean that there are more. |
| `documents.create` | `jumpseller.api.documents.create` | `destructive` | Add an invoice, credit note, receipt or other document to an order, by its address. |
| `documents.delete` | `jumpseller.api.documents.delete` | `destructive` | Delete a document from an order. |
| `documents.list` | `jumpseller.api.documents.list` | `read` | List the documents of all orders, such as invoices. |
| `documents.listByOrder` | `jumpseller.api.documents.listByOrder` | `read` | List the documents of one order. The reference names no paging for it, so exactly 50 records can mean that there are more. |
| `documents.update` | `jumpseller.api.documents.update` | `destructive` | Change a document of an order. Give at least one field to change. |
| `fulfillments.count` | `jumpseller.api.fulfillments.count` | `read` | Count all shipments. |
| `fulfillments.create` | `jumpseller.api.fulfillments.create` | `destructive` | Ship an order. Every type but manual books a shipment with that carrier, which can cost money. send_email decides whether the customer gets the shipping email. |
| `fulfillments.get` | `jumpseller.api.fulfillments.get` | `read` | Get one shipment. |
| `fulfillments.getLabel` | `jumpseller.api.fulfillments.getLabel` | `read` | Get a link to the shipping label. It works for 24 hours, for anyone who has it. |
| `fulfillments.getRates` | `jumpseller.api.fulfillments.getRates` | `read` | Get what the carriers would charge for a shipment. Nothing is booked. |
| `fulfillments.getRateSettings` | `jumpseller.api.fulfillments.getRateSettings` | `read` | Get the extra settings each carrier takes for a shipment. |
| `fulfillments.list` | `jumpseller.api.fulfillments.list` | `read` | List shipments with their orders. Links to labels are hidden: fulfillments.getLabel gives one. |
| `fulfillments.listByOrder` | `jumpseller.api.fulfillments.listByOrder` | `read` | List the shipments of an order. |
| `fulfillments.search` | `jumpseller.api.fulfillments.search` | `read` | Search shipments by tracking number, order id, status, carrier, date or place. |
| `fulfillments.update` | `jumpseller.api.fulfillments.update` | `destructive` | Change the status or tracking of a shipment. It can email the customer that the order is in preparation, shipped or ready for pickup, and after delivered a request for a review. |
| `images.count` | `jumpseller.api.images.count` | `read` | Count the images of a product. |
| `images.create` | `jumpseller.api.images.create` | `destructive` | Add an image to a product from a public address. Customers see it at once. |
| `images.delete` | `jumpseller.api.images.delete` | `destructive` | Delete an image of a product. |
| `images.get` | `jumpseller.api.images.get` | `read` | Get one image of a product. |
| `images.list` | `jumpseller.api.images.list` | `read` | List the images of a product. The reference names no paging for it, so exactly 50 records can mean that there are more. |
| `images.setPosition` | `jumpseller.api.images.setPosition` | `write` | Move an image to another position among the images of a product. |
| `locations.create` | `jumpseller.api.locations.create` | `destructive` | Add a location, such as a shop or warehouse. As a pickup point customers can choose it, and as a stock origin its stock is sold. |
| `locations.delete` | `jumpseller.api.locations.delete` | `destructive` | Delete a location. Its stock moves to the other stock origins, after this call has answered. |
| `locations.get` | `jumpseller.api.locations.get` | `read` | Get one location. |
| `locations.list` | `jumpseller.api.locations.list` | `read` | List the locations of the store. The reference names no paging for it, so exactly 50 records can mean that there are more. |
| `locations.replace` | `jumpseller.api.locations.replace` | `destructive` | Replace the details of a location. Everything but is_stock_origin, latitude and longitude is overwritten, so send all of it. locations.get does not show description and instructions. |
| `menus.get` | `jumpseller.api.menus.get` | `read` | Get one menu with its items. |
| `menus.list` | `jumpseller.api.menus.list` | `read` | List the menus of the active theme with their items. |
| `menus.update` | `jumpseller.api.menus.update` | `destructive` | Rename a menu or replace its items. Customers see it at once. items is the whole menu: read it first, because items you leave out are deleted, and an empty list clears the menu. |
| `options.count` | `jumpseller.api.options.count` | `read` | Count the options of a product. |
| `options.create` | `jumpseller.api.options.create` | `destructive` | Add an option to a product. An option of the store with the same name is used again. Customers see it at once. |
| `options.delete` | `jumpseller.api.options.delete` | `destructive` | Delete an option of a product. |
| `options.get` | `jumpseller.api.options.get` | `read` | Get one option of a product. |
| `options.list` | `jumpseller.api.options.list` | `read` | List the options of a product, such as size or color. The reference names no paging for it, so exactly 50 records can mean that there are more. |
| `options.update` | `jumpseller.api.options.update` | `destructive` | Change the name, position, type or extra price of an option. Customers see it at once. |
| `optionValues.count` | `jumpseller.api.optionValues.count` | `read` | Count the values of an option. |
| `optionValues.create` | `jumpseller.api.optionValues.create` | `destructive` | Add a value to an option. Customers see it at once. |
| `optionValues.delete` | `jumpseller.api.optionValues.delete` | `destructive` | Delete a value of an option. |
| `optionValues.get` | `jumpseller.api.optionValues.get` | `read` | Get one value of an option, with the variants that have it. |
| `optionValues.list` | `jumpseller.api.optionValues.list` | `read` | List the values of an option, such as S, M and L. The reference names no paging for it, so exactly 50 records can mean that there are more. |
| `optionValues.update` | `jumpseller.api.optionValues.update` | `destructive` | Change a value of an option. Customers see it at once. |
| `orders.addHistory` | `jumpseller.api.orders.addHistory` | `write` | Add a line to the history of an order. |
| `orders.count` | `jumpseller.api.orders.count` | `read` | Count all orders. |
| `orders.create` | `jumpseller.api.orders.create` | `destructive` | Create an order for an existing customer, at the prices you give. Promotions are not applied. Paid counts as money received. After an unclear answer look for it with orders.getByPaymentNotification before you try again, because a second call makes a second order. Jumpseller emails the customer, and this call cannot prevent it: Created sends a link and a code to pay, Paid sends the receipt, with the download link of a digital product. |
| `orders.get` | `jumpseller.api.orders.get` | `read` | Get one order with its products, customer, addresses, payment and shipment. Links that open the checkout are hidden: orders.getLinks gives them. |
| `orders.getByPaymentNotification` | `jumpseller.api.orders.getByPaymentNotification` | `read` | Get the order with a payment notification id, such as the transaction id of a payment provider. |
| `orders.getLinks` | `jumpseller.api.orders.getLinks` | `destructive` | Get the checkout, cart recovery, duplicate and review links of an order. Whoever has a link opens that order without signing in, so give it only to the customer. |
| `orders.list` | `jumpseller.api.orders.list` | `read` | List orders, or filter them by payment status, shipment and date. Links that open the checkout are hidden: orders.getLinks gives them. |
| `orders.listAfter` | `jumpseller.api.orders.listAfter` | `read` | List the orders with an id higher than the given one. 0 starts at the first. |
| `orders.listByCustomer` | `jumpseller.api.orders.listByCustomer` | `read` | List the orders of a customer, newest first, without abandoned carts. |
| `orders.listByCustomerAndStatus` | `jumpseller.api.orders.listByCustomerAndStatus` | `read` | List the orders of a customer with a status. |
| `orders.listByStatus` | `jumpseller.api.orders.listByStatus` | `read` | List the orders with a status. |
| `orders.listHistory` | `jumpseller.api.orders.listHistory` | `read` | List the history of an order. The reference names no paging for it, so exactly 50 records can mean that there are more. |
| `orders.listShippingRates` | `jumpseller.api.orders.listShippingRates` | `read` | Get what the shipping methods of one type cost for an order or cart, as the checkout shows it. |
| `orders.search` | `jumpseller.api.orders.search` | `read` | Search orders by id, customer email, name, address or tax id. A store has 100 searches an hour. A text of less than 3 characters is ignored, so the reply then holds every order. |
| `orders.setShipment` | `jumpseller.api.orders.setShipment` | `destructive` | Set the shipment status and tracking of an order. Every status can email the customer: that the order is in preparation, shipped or ready for pickup, and after delivered a request for a review. |
| `orders.setStatus` | `jumpseller.api.orders.setStatus` | `destructive` | Set the payment status of an order. It can email the customer. Paid counts as money received, and sends the download link of a digital product. Canceled puts the stock back, which can email customers who asked for it. No money goes back: this API has no refunds. |
| `orders.update` | `jumpseller.api.orders.update` | `write` | Change the additional information or additional fields of an order. |
| `pageImages.count` | `jumpseller.api.pageImages.count` | `read` | Count the images of a page. |
| `pageImages.create` | `jumpseller.api.pageImages.create` | `destructive` | Add an image to a page from a public address. A page has one image. |
| `pageImages.delete` | `jumpseller.api.pageImages.delete` | `destructive` | Delete the image of a page. |
| `pageImages.get` | `jumpseller.api.pageImages.get` | `read` | Get the image of a page. |
| `pageImages.list` | `jumpseller.api.pageImages.list` | `read` | List the image of a page. The reference names no paging for it, so exactly 50 records can mean that there are more. |
| `pageImages.update` | `jumpseller.api.pageImages.update` | `destructive` | Replace the image of a page. |
| `pages.count` | `jumpseller.api.pages.count` | `read` | Count all pages. |
| `pages.create` | `jumpseller.api.pages.create` | `destructive` | Create a page. A public one is in the store at once, and a script in its text runs in the browser of every visitor. |
| `pages.createDraft` | `jumpseller.api.pages.createDraft` | `write` | Create a page as a draft. Publish it later with pages.setDisplay. Scripts and frames are refused here: pages.create takes them. |
| `pages.delete` | `jumpseller.api.pages.delete` | `destructive` | Delete a page. |
| `pages.get` | `jumpseller.api.pages.get` | `read` | Get one page. |
| `pages.list` | `jumpseller.api.pages.list` | `read` | List pages with their text. |
| `pages.setDisplay` | `jumpseller.api.pages.setDisplay` | `destructive` | Publish or hide a page, or change its web address, template or categories. categories replaces the whole list. Without a status the one the page has is read first and sent along, so give it when others work on the page too. |
| `pages.update` | `jumpseller.api.pages.update` | `destructive` | Change the title, text or search engine texts of a page. On a public page they change at once, and a script in the text runs in the browser of every visitor. The status the page has is read first and sent along, so a change of it at the same moment can be undone. |
| `paymentMethods.create` | `jumpseller.api.paymentMethods.create` | `destructive` | Add an outside payment method to the checkout. Customers are sent to its address to pay. |
| `paymentMethods.get` | `jumpseller.api.paymentMethods.get` | `read` | Get one payment method. |
| `paymentMethods.list` | `jumpseller.api.paymentMethods.list` | `read` | List payment methods. The reference names no paging for it, so exactly 50 records can mean that there are more. |
| `paymentMethods.update` | `jumpseller.api.paymentMethods.update` | `destructive` | Change an outside payment method that was made with the API. Its address and keys decide where customers pay. Only the fields you send change. |
| `priceLists.create` | `jumpseller.api.priceLists.create` | `destructive` | Create a price list. A public one applies in the store. This API cannot add prices to it. |
| `priceLists.delete` | `jumpseller.api.priceLists.delete` | `destructive` | Delete a price list and all its prices. |
| `priceLists.get` | `jumpseller.api.priceLists.get` | `read` | Get one price list. |
| `priceLists.list` | `jumpseller.api.priceLists.list` | `read` | List price lists. |
| `priceLists.listPrices` | `jumpseller.api.priceLists.listPrices` | `read` | List the prices in a price list. The reply is empty while the list is not active, also when it holds prices. |
| `priceLists.update` | `jumpseller.api.priceLists.update` | `destructive` | Change the name, status or customer category of a price list. It decides who pays which prices. Without a status the one the list has is read first and sent along, because Jumpseller names public as the default. |
| `productFields.add` | `jumpseller.api.productFields.add` | `write` | Give a product a value for a custom field from customFields.list. The store can show it on the product page. |
| `productFields.count` | `jumpseller.api.productFields.count` | `read` | Count the custom field values of a product. |
| `productFields.delete` | `jumpseller.api.productFields.delete` | `destructive` | Delete a custom field value of a product. |
| `productFields.list` | `jumpseller.api.productFields.list` | `read` | List the custom field values of a product. |
| `productFields.update` | `jumpseller.api.productFields.update` | `write` | Change a custom field value of a product. The store can show it on the product page. |
| `products.count` | `jumpseller.api.products.count` | `read` | Count all products. |
| `products.countByCategory` | `jumpseller.api.products.countByCategory` | `read` | Count the products of a category. |
| `products.countByStatus` | `jumpseller.api.products.countByStatus` | `read` | Count the products with a status. |
| `products.create` | `jumpseller.api.products.create` | `destructive` | Create a product. Customers see it at once. Use status disabled, or products.createHidden, to prepare one first. |
| `products.createHidden` | `jumpseller.api.products.createHidden` | `write` | Create a product with the status disabled, so the store does not show it. Publish it later with products.setSelling. Scripts and frames are refused in its texts. |
| `products.delete` | `jumpseller.api.products.delete` | `destructive` | Delete a product. |
| `products.get` | `jumpseller.api.products.get` | `read` | Get one product with its variants, images, prices, stock and custom fields. |
| `products.list` | `jumpseller.api.products.list` | `read` | List products with their variants, images, prices and stock, or get up to 100 of them by id. |
| `products.listAfter` | `jumpseller.api.products.listAfter` | `read` | List the products with an id higher than the given one. |
| `products.listByCategory` | `jumpseller.api.products.listByCategory` | `read` | List the products of a category. |
| `products.listByStatus` | `jumpseller.api.products.listByStatus` | `read` | List the products with a status. |
| `products.listTimeslots` | `jumpseller.api.products.listTimeslots` | `read` | List the free times of an appointment product, over at most 31 days. |
| `products.search` | `jumpseller.api.products.search` | `read` | Search products by text, status and categories. |
| `products.setSelling` | `jumpseller.api.products.setSelling` | `destructive` | Change the price, stock, status, categories, variants, type or web address of a product. Customers see it at once. categories replaces the whole list. New stock can email customers who asked for it. Without a status the one the product has is read first and sent along, so give it when others work on the product too. Jumpseller does not say what happens to other fields you leave out. Its reference names defaults for some, such as stock 100 and shipping_required true: check the reply. |
| `products.update` | `jumpseller.api.products.update` | `write` | Change the texts, codes, size, weight or cost of a product. They change in the store at once. Scripts and frames are refused in them. For prices, stock, status, categories, variants and the web address use products.setSelling. The status the product has is read first and sent along, so a change of it at the same moment can be undone. Jumpseller does not say what happens to other fields you leave out. Its reference names defaults for some, such as stock 100, weight 1 and shipping_required true, though its own example sends only a few: check the reply. |
| `promotions.create` | `jumpseller.api.promotions.create` | `destructive` | Create a promotion. It is on at once unless enabled is false. The plan must be Pro or higher. |
| `promotions.delete` | `jumpseller.api.promotions.delete` | `destructive` | Delete a promotion with its coupons. |
| `promotions.get` | `jumpseller.api.promotions.get` | `read` | Get one promotion with its coupons. The plan must be Pro or higher. |
| `promotions.list` | `jumpseller.api.promotions.list` | `read` | List promotions with their coupons. The plan must be Pro or higher. |
| `promotions.replace` | `jumpseller.api.promotions.replace` | `destructive` | Change a promotion. Jumpseller removes all coupons and clears the products, categories, condition and use limit that are not sent, so this call asks for each of them: read the promotion first and send back what should stay. promotions.get does not show lasts, or the customer_limit of a coupon. |
| `reviews.get` | `jumpseller.api.reviews.get` | `read` | Get one review. |
| `reviews.list` | `jumpseller.api.reviews.list` | `read` | List the reviews of all products. |
| `reviews.listByProduct` | `jumpseller.api.reviews.listByProduct` | `read` | List the reviews of one product. |
| `scripts.create` | `jumpseller.api.scripts.create` | `destructive` | Add a script to the pages of the store. It runs in the browser of every visitor, so it can read what they type. It belongs to an app, and takes the place of a script this app has on the same template and element. |
| `scripts.delete` | `jumpseller.api.scripts.delete` | `destructive` | Remove a script from the store. |
| `scripts.list` | `jumpseller.api.scripts.list` | `read` | List the scripts apps have added to the store. The reference names no paging for it, so exactly 50 records can mean that there are more. |
| `scripts.listByApp` | `jumpseller.api.scripts.listByApp` | `read` | List the scripts of one app, by the code of the app. The reference names no paging for it, so exactly 50 records can mean that there are more. |
| `shippingMethods.create` | `jumpseller.api.shippingMethods.create` | `destructive` | Add a shipping method to the checkout. external asks your address for rates, and needs callback_url, fetch_services_url, state and city. tables uses the rates you give in tables. |
| `shippingMethods.delete` | `jumpseller.api.shippingMethods.delete` | `destructive` | Delete a shipping method. Customers can no longer choose it. |
| `shippingMethods.get` | `jumpseller.api.shippingMethods.get` | `read` | Get one shipping method. Of its addresses only the server is shown, and its token is left out. |
| `shippingMethods.list` | `jumpseller.api.shippingMethods.list` | `read` | List shipping methods with their tables or services. Of their addresses only the server is shown, and their tokens are left out. The reference names no paging for it, so exactly 50 records can mean that there are more. |
| `shippingMethods.update` | `jumpseller.api.shippingMethods.update` | `destructive` | Change a shipping method of the kind external or tables. It decides what customers pay for shipping. tables replaces every table. |
| `stock.list` | `jumpseller.api.stock.list` | `read` | Get the stock of products at locations. Combinations that do not exist are left out. The reference names no paging for it, so exactly 50 records can mean that there are more. |
| `stock.set` | `jumpseller.api.stock.set` | `destructive` | Set the stock of a product or variant at a location. It decides what customers can buy, and new stock can email customers who asked for it. |
| `store.getInfo` | `jumpseller.api.store.getInfo` | `read` | Get the name, address, currency, timezone, plan and settings of the store. The signing token of its webhooks is left out. |
| `store.listLanguages` | `jumpseller.api.store.listLanguages` | `read` | List the languages of the store. |
| `taxes.create` | `jumpseller.api.taxes.create` | `destructive` | Add a tax or fee. Customers pay it from the next checkout on. |
| `taxes.delete` | `jumpseller.api.taxes.delete` | `destructive` | Delete a tax or fee. |
| `taxes.get` | `jumpseller.api.taxes.get` | `read` | Get one tax. |
| `taxes.getSettings` | `jumpseller.api.taxes.getSettings` | `read` | Get how the store applies taxes. |
| `taxes.list` | `jumpseller.api.taxes.list` | `read` | List taxes. The reference names no paging for it, so exactly 50 records can mean that there are more. |
| `taxes.update` | `jumpseller.api.taxes.update` | `destructive` | Change a tax or fee. Jumpseller does not say what happens to fields you leave out: check the reply. |
| `variants.count` | `jumpseller.api.variants.count` | `read` | Count the variants of a product. |
| `variants.create` | `jumpseller.api.variants.create` | `destructive` | Add a variant to a product, by the option values that make it. Options and values that do not exist are created. Customers see it at once. |
| `variants.get` | `jumpseller.api.variants.get` | `read` | Get one variant. |
| `variants.list` | `jumpseller.api.variants.list` | `read` | List the variants of a product, with prices and stock. The reference names no paging for it, so exactly 50 records can mean that there are more. |
| `variants.update` | `jumpseller.api.variants.update` | `destructive` | Change the price, stock, codes, weight or image of a variant. Customers see it at once. New stock can email customers who asked for it. |
| `webhooks.create` | `jumpseller.api.webhooks.create` | `destructive` | Send one kind of event to an address. The events hold orders and customer details. |
| `webhooks.delete` | `jumpseller.api.webhooks.delete` | `destructive` | Delete a webhook. Its address gets no more events. |
| `webhooks.get` | `jumpseller.api.webhooks.get` | `read` | Get one webhook. Of its address only the server is shown. |
| `webhooks.list` | `jumpseller.api.webhooks.list` | `read` | List up to 100 webhooks. Of their addresses only the server is shown. |
| `webhooks.update` | `jumpseller.api.webhooks.update` | `destructive` | Change a webhook, or pause it with enabled false. event is always needed. |

## Auth

In the Jumpseller Admin Panel, open Account > Preferences. The card API and MCP shows your login. Click Show token and confirm your password to see the auth token. The token can do what that account can do in the store.

## Webhooks

Handles 19 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/jumpseller

## License

Apache-2.0
