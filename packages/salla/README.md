# @corsair-dev/salla

Manage products, stock, orders, customers, coupons, shipping and payments in a Salla store, and get signed store events.

## Install

```bash
pnpm add @corsair-dev/salla
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `advertisements.create` | `salla.api.advertisements.create` | `destructive` | Show a banner on store pages until its end date. |
| `advertisements.delete` | `salla.api.advertisements.delete` | `destructive` | Delete a banner. |
| `advertisements.get` | `salla.api.advertisements.get` | `read` | Read one banner. |
| `advertisements.list` | `salla.api.advertisements.list` | `read` | List the banners shown on store pages. |
| `advertisements.update` | `salla.api.advertisements.update` | `destructive` | Change a banner on store pages. |
| `affiliates.create` | `salla.api.affiliates.create` | `destructive` | Create an affiliate who earns commission on orders. |
| `affiliates.delete` | `salla.api.affiliates.delete` | `destructive` | Delete an affiliate. |
| `affiliates.get` | `salla.api.affiliates.get` | `read` | Read one affiliate with its commission. |
| `affiliates.list` | `salla.api.affiliates.list` | `read` | List marketing affiliates. |
| `affiliates.listLinks` | `salla.api.affiliates.listLinks` | `read` | List the links of an affiliate. |
| `affiliates.update` | `salla.api.affiliates.update` | `destructive` | Change an affiliate and its commission. |
| `branchAllocations.create` | `salla.api.branchAllocations.create` | `destructive` | Create a rule that chooses which branch and courier an order goes to. Only apps that Salla allows can do this. |
| `branchAllocations.delete` | `salla.api.branchAllocations.delete` | `destructive` | Delete a rule that chooses a branch. Only apps that Salla allows can do this. |
| `branchAllocations.get` | `salla.api.branchAllocations.get` | `read` | Read one rule that chooses a branch. Only apps that Salla allows can do this. |
| `branchAllocations.list` | `salla.api.branchAllocations.list` | `read` | List the rules that choose a branch for an order. Only apps that Salla allows can do this. |
| `branchAllocations.setStrategy` | `salla.api.branchAllocations.setStrategy` | `destructive` | Set how orders are given to branches and whose stock is used. Only apps that Salla allows can do this. |
| `branchAllocations.update` | `salla.api.branchAllocations.update` | `destructive` | Change a rule that chooses a branch. Only apps that Salla allows can do this. |
| `branches.create` | `salla.api.branches.create` | `destructive` | Create a branch or warehouse. It can become the default one, and shoppers can see it. |
| `branches.delete` | `salla.api.branches.delete` | `destructive` | Delete a branch. |
| `branches.get` | `salla.api.branches.get` | `read` | Read one branch. |
| `branches.list` | `salla.api.branches.list` | `read` | List store branches and warehouses. |
| `branches.update` | `salla.api.branches.update` | `destructive` | Change a branch: address, hours, status or whether it ships. |
| `brands.create` | `salla.api.brands.create` | `write` | Create a brand with a logo. |
| `brands.delete` | `salla.api.brands.delete` | `destructive` | Delete a brand. |
| `brands.get` | `salla.api.brands.get` | `read` | Read one brand. |
| `brands.list` | `salla.api.brands.list` | `read` | List brands. Filter by keyword. |
| `brands.update` | `salla.api.brands.update` | `write` | Edit a brand. Fields left out keep their values. |
| `carts.getAbandoned` | `salla.api.carts.getAbandoned` | `read` | Read one abandoned cart with its items and customer. |
| `carts.listAbandoned` | `salla.api.carts.listAbandoned` | `read` | List carts that shoppers left without paying. |
| `categories.create` | `salla.api.categories.create` | `write` | Create a hidden category. Show it with categories.update. |
| `categories.delete` | `salla.api.categories.delete` | `destructive` | Delete a category. |
| `categories.get` | `salla.api.categories.get` | `read` | Read one category. |
| `categories.list` | `salla.api.categories.list` | `read` | List categories. Filter by keyword or status. |
| `categories.listChildren` | `salla.api.categories.listChildren` | `read` | List the categories under a category. |
| `categories.listProducts` | `salla.api.categories.listProducts` | `read` | List the products of a category in their order. |
| `categories.search` | `salla.api.categories.search` | `read` | Find categories by name or by IDs. |
| `categories.update` | `salla.api.categories.update` | `destructive` | Change a category: name, status, parent and product order. Hiding it takes it off the store. |
| `countries.get` | `salla.api.countries.get` | `read` | Read one country. |
| `countries.list` | `salla.api.countries.list` | `read` | List countries with the IDs other operations need. |
| `countries.listCities` | `salla.api.countries.listCities` | `read` | List the cities of a country. |
| `countries.listDistricts` | `salla.api.countries.listDistricts` | `read` | List the districts of a city. |
| `coupons.create` | `salla.api.coupons.create` | `destructive` | Create a coupon, or a group of them, that shoppers can use right away. |
| `coupons.delete` | `salla.api.coupons.delete` | `destructive` | Delete a coupon. |
| `coupons.get` | `salla.api.coupons.get` | `read` | Read one coupon. |
| `coupons.getStatistics` | `salla.api.coupons.getStatistics` | `read` | Read how often a coupon was used in paid orders, and for how much. |
| `coupons.list` | `salla.api.coupons.list` | `read` | List coupons. Filter by keyword or date. |
| `coupons.listCodes` | `salla.api.coupons.listCodes` | `read` | List the codes in a coupon group. |
| `coupons.update` | `salla.api.coupons.update` | `destructive` | Change a coupon: amount, dates, limits or status. |
| `currencies.activate` | `salla.api.currencies.activate` | `destructive` | Turn currencies on or off for shoppers. |
| `currencies.list` | `salla.api.currencies.list` | `read` | List the currencies of the store. |
| `currencies.listAvailable` | `salla.api.currencies.listAvailable` | `read` | List all the currencies a store can use. |
| `customerGroups.addCustomers` | `salla.api.customerGroups.addCustomers` | `destructive` | Add customers to a group. They get its payment and shipping methods. |
| `customerGroups.create` | `salla.api.customerGroups.create` | `write` | Create a customer group with conditions for who belongs to it. Set its payment and shipping methods with customerGroups.update. |
| `customerGroups.delete` | `salla.api.customerGroups.delete` | `destructive` | Delete a customer group. Its customers stay. |
| `customerGroups.list` | `salla.api.customerGroups.list` | `read` | List customer groups. |
| `customerGroups.update` | `salla.api.customerGroups.update` | `destructive` | Change the name, conditions, payment methods or shipping of a customer group. This decides who belongs to it and how they can pay and get orders. |
| `customerGroups.updateDefault` | `salla.api.customerGroups.updateDefault` | `destructive` | Change the payment and shipping methods that customers in the default group can use. |
| `customers.ban` | `salla.api.customers.ban` | `destructive` | Stop a customer from placing orders. |
| `customers.create` | `salla.api.customers.create` | `write` | Add a customer. Put them in a group with customerGroups.addCustomers. |
| `customers.delete` | `salla.api.customers.delete` | `destructive` | Delete a customer. |
| `customers.get` | `salla.api.customers.get` | `read` | Read one customer. |
| `customers.importFile` | `salla.api.customers.importFile` | `destructive` | Add and change customers from an Excel file of up to 25 MB. Salla works through it in the background. |
| `customers.list` | `salla.api.customers.list` | `read` | List customers. Filter by keyword or date. Salla allows 500 customer calls in 10 minutes. |
| `customers.unban` | `salla.api.customers.unban` | `destructive` | Let a banned customer place orders again. |
| `customers.update` | `salla.api.customers.update` | `write` | Edit a customer. Fields left out keep their values. Use customerGroups.addCustomers for groups. |
| `customUrls.exportFile` | `salla.api.customUrls.exportFile` | `read` | Download the web addresses of store pages as an Excel file. Edit it and pass it to customUrls.importFile. |
| `customUrls.importFile` | `salla.api.customUrls.importFile` | `destructive` | Change the web addresses of store pages from the file customUrls.exportFile returns. Old links can break. |
| `deliveryPromises.get` | `salla.api.deliveryPromises.get` | `read` | Read one delivery promise. |
| `deliveryPromises.list` | `salla.api.deliveryPromises.list` | `read` | List the delivery times the store promises. |
| `deliveryPromises.update` | `salla.api.deliveryPromises.update` | `destructive` | Change a delivery time the store promises to shoppers. |
| `deliveryZones.create` | `salla.api.deliveryZones.create` | `destructive` | Add an area that a branch delivers to. Only apps that Salla allows can do this. |
| `deliveryZones.delete` | `salla.api.deliveryZones.delete` | `destructive` | Delete an area that a branch delivers to. Only apps that Salla allows can do this. |
| `deliveryZones.get` | `salla.api.deliveryZones.get` | `read` | Read one delivery area. Only apps that Salla allows can do this. |
| `deliveryZones.list` | `salla.api.deliveryZones.list` | `read` | List the areas each branch delivers to. Only apps that Salla allows can do this. |
| `deliveryZones.update` | `salla.api.deliveryZones.update` | `destructive` | Change an area that a branch delivers to. Only apps that Salla allows can do this. |
| `digital.addCodes` | `salla.api.digital.addCodes` | `destructive` | Add codes to a product that sells codes. Buyers get one each. |
| `digital.addFile` | `salla.api.digital.addFile` | `destructive` | Add a file of up to 25 MB that buyers of a digital product get. A downloaded file cannot be taken back. |
| `digital.deleteFile` | `salla.api.digital.deleteFile` | `destructive` | Delete a file from a digital product. |
| `dns.create` | `salla.api.dns.create` | `destructive` | Add a DNS record to the store domain. A wrong record can take the store or its email offline. |
| `dns.delete` | `salla.api.dns.delete` | `destructive` | Delete a DNS record of the store domain. This can take the store or its email offline. |
| `dns.list` | `salla.api.dns.list` | `read` | List the DNS records of the store domain. |
| `employees.list` | `salla.api.employees.list` | `read` | List store employees. |
| `exports.createTemplate` | `salla.api.exports.createTemplate` | `write` | Create a template for order or product exports. |
| `exports.deleteTemplate` | `salla.api.exports.deleteTemplate` | `destructive` | Delete an export template. |
| `exports.emailCustomers` | `salla.api.exports.emailCustomers` | `destructive` | Export customers to a file. Salla emails it to the store account. |
| `exports.emailOrders` | `salla.api.exports.emailOrders` | `destructive` | Export orders to a file. Salla emails it to the store account. |
| `exports.emailProducts` | `salla.api.exports.emailProducts` | `destructive` | Export products to a file. Salla emails it to the store account. |
| `exports.listColumns` | `salla.api.exports.listColumns` | `read` | List the columns an export template can have. |
| `exports.listLogs` | `salla.api.exports.listLogs` | `read` | List what employees did in the store. |
| `exports.listTemplates` | `salla.api.exports.listTemplates` | `read` | List export templates. |
| `exports.updateTemplate` | `salla.api.exports.updateTemplate` | `write` | Edit an export template. |
| `feedbacks.create` | `salla.api.feedbacks.create` | `destructive` | Store feedback for a customer. Only apps that Salla approves can do this. |
| `feedbacks.get` | `salla.api.feedbacks.get` | `read` | Read one piece of feedback. |
| `feedbacks.list` | `salla.api.feedbacks.list` | `read` | List feedback on products, shipping and the store, with questions. |
| `feedbacks.reply` | `salla.api.feedbacks.reply` | `destructive` | Reply to feedback in public. Only apps that Salla approves can do this. |
| `feedbacks.setPublished` | `salla.api.feedbacks.setPublished` | `destructive` | Show or hide feedback on the store. |
| `feedbacks.updateReply` | `salla.api.feedbacks.updateReply` | `destructive` | Change a public reply to feedback. Only apps that Salla approves can do this. |
| `invoices.create` | `salla.api.invoices.create` | `destructive` | Issue a tax invoice or credit note for an order. |
| `invoices.get` | `salla.api.invoices.get` | `read` | Read one invoice. |
| `invoices.list` | `salla.api.invoices.list` | `read` | List order invoices by date or order. |
| `invoices.print` | `salla.api.invoices.print` | `write` | Make a PDF of the invoice of an order and get its link. |
| `invoices.send` | `salla.api.invoices.send` | `destructive` | Email the invoice of an order to the customer. |
| `languages.add` | `salla.api.languages.add` | `write` | Add languages to the store. |
| `languages.list` | `salla.api.languages.list` | `read` | List the languages of the store. |
| `languages.update` | `salla.api.languages.update` | `destructive` | Turn a language on or off for shoppers, or change its order. |
| `loyalty.list` | `salla.api.loyalty.list` | `read` | List how the loyalty points of a customer changed. The store needs the Customer Loyalty app. |
| `loyalty.update` | `salla.api.loyalty.update` | `destructive` | Add or take away loyalty points, for some customers or all of them, with a message if you name a channel. The store needs the Customer Loyalty app. |
| `optionTemplates.create` | `salla.api.optionTemplates.create` | `write` | Create a template for product options. |
| `optionTemplates.delete` | `salla.api.optionTemplates.delete` | `destructive` | Delete an option template. |
| `optionTemplates.get` | `salla.api.optionTemplates.get` | `read` | Read one option template. |
| `optionTemplates.list` | `salla.api.optionTemplates.list` | `read` | List templates for product options. |
| `optionTemplates.update` | `salla.api.optionTemplates.update` | `write` | Edit a template for product options. |
| `orderAssignment.createRules` | `salla.api.orderAssignment.createRules` | `write` | Create rules that assign new orders to an employee. |
| `orderAssignment.get` | `salla.api.orderAssignment.get` | `read` | Read which employees an order is assigned to. |
| `orderAssignment.listRules` | `salla.api.orderAssignment.listRules` | `read` | List the rules that assign orders to employees. |
| `orderAssignment.updateRule` | `salla.api.orderAssignment.updateRule` | `write` | Change a rule that assigns orders to an employee. |
| `orderItems.attachDigital` | `salla.api.orderItems.attachDigital` | `destructive` | Give the buyer a digital code or file link for an order item. |
| `orderItems.create` | `salla.api.orderItems.create` | `destructive` | Add an item to an order. This changes its total. |
| `orderItems.delete` | `salla.api.orderItems.delete` | `destructive` | Remove an item from an order. This changes its total. |
| `orderItems.list` | `salla.api.orderItems.list` | `read` | List the items of an order. |
| `orderItems.update` | `salla.api.orderItems.update` | `destructive` | Change the quantity, price or options of an order item. This changes the total. |
| `orderOptions.create` | `salla.api.orderOptions.create` | `destructive` | Add an extra that shoppers can choose at checkout, with its price. |
| `orderOptions.delete` | `salla.api.orderOptions.delete` | `destructive` | Delete a checkout extra. |
| `orderOptions.get` | `salla.api.orderOptions.get` | `read` | Read one checkout extra. |
| `orderOptions.list` | `salla.api.orderOptions.list` | `read` | List the extras shoppers can add at checkout. |
| `orderOptions.update` | `salla.api.orderOptions.update` | `destructive` | Change a checkout extra, including its price. |
| `orders.addNote` | `salla.api.orders.addNote` | `write` | Add a note to the history of an order. |
| `orders.create` | `salla.api.orders.create` | `destructive` | Create an order for a customer. It uses stock, and the customer can get a message. |
| `orders.createDraft` | `salla.api.orders.createDraft` | `write` | Start an empty draft order. Fill it with orders.update and orderItems.create. |
| `orders.createExternal` | `salla.api.orders.createExternal` | `destructive` | Record an order that was placed outside Salla. The customer can get a message. |
| `orders.duplicate` | `salla.api.orders.duplicate` | `destructive` | Create a copy of an order. It uses stock. |
| `orders.get` | `salla.api.orders.get` | `read` | Read one order with its customer, amounts, payment and shipping. |
| `orders.list` | `salla.api.orders.list` | `read` | List orders. Filter by status, date, customer, product or branch. Read pages in order, from 1. |
| `orders.listHistory` | `salla.api.orders.listHistory` | `read` | List the status changes and notes of an order. |
| `orders.relocateStock` | `salla.api.orders.relocateStock` | `destructive` | Take the items of an order from another branch. |
| `orders.runAction` | `salla.api.orders.runAction` | `destructive` | Run one action on many orders, such as refund, cancel, delete, send an invoice or make shipping labels. |
| `orders.setStatus` | `salla.api.orders.setStatus` | `destructive` | Change the status of an order. The customer can get a message, and restore_items puts the items back in stock. |
| `orders.setStatusesFromFile` | `salla.api.orders.setStatusesFromFile` | `destructive` | Change the status of many orders from an xlsx file. Customers can get messages. |
| `orders.update` | `salla.api.orders.update` | `destructive` | Change the customer, address, delivery, payment or coupon of an order. |
| `orderStatuses.create` | `salla.api.orderStatuses.create` | `write` | Create your own order status with the message customers get. |
| `orderStatuses.get` | `salla.api.orderStatuses.get` | `read` | Read one order status. |
| `orderStatuses.list` | `salla.api.orderStatuses.list` | `read` | List order statuses and your own statuses under them. |
| `orderStatuses.sort` | `salla.api.orderStatuses.sort` | `write` | Change the order of statuses in the dashboard. |
| `orderStatuses.update` | `salla.api.orderStatuses.update` | `destructive` | Change one of your order statuses. New text goes to customers on the next status change. |
| `orderTags.assign` | `salla.api.orderTags.assign` | `write` | Put a tag on an order. |
| `orderTags.create` | `salla.api.orderTags.create` | `write` | Create an order tag. |
| `orderTags.delete` | `salla.api.orderTags.delete` | `destructive` | Delete an order tag and remove it from every order. |
| `orderTags.list` | `salla.api.orderTags.list` | `read` | List order tags, or the tags of one order. |
| `orderTags.unassign` | `salla.api.orderTags.unassign` | `write` | Take a tag off an order. |
| `orderTags.update` | `salla.api.orderTags.update` | `write` | Rename an order tag. |
| `payments.getBank` | `salla.api.payments.getBank` | `read` | Read one bank account that receives payments. |
| `payments.listBanks` | `salla.api.payments.listBanks` | `read` | List the bank accounts that receive payments. |
| `payments.listMethods` | `salla.api.payments.listMethods` | `read` | List the payment methods of the store. |
| `productMedia.addImage` | `salla.api.productMedia.addImage` | `destructive` | Add an image to a product. A product can have 10. A product that is set to sell appears in the store after its first image. |
| `productMedia.addImageBySku` | `salla.api.productMedia.addImageBySku` | `destructive` | Add an image to a product by its SKU. A product that is set to sell appears in the store after its first image. |
| `productMedia.addVideo` | `salla.api.productMedia.addVideo` | `write` | Add a YouTube video to a product. |
| `productMedia.addVideoBySku` | `salla.api.productMedia.addVideoBySku` | `write` | Add a YouTube video to a product by its SKU. |
| `productMedia.delete` | `salla.api.productMedia.delete` | `destructive` | Delete an image from a product. |
| `productMedia.updateImage` | `salla.api.productMedia.updateImage` | `destructive` | Replace a product image, its place or its text. products.get returns the image ID. |
| `productOptions.addValue` | `salla.api.productOptions.addValue` | `destructive` | Add a value to a product option. This creates a new variant. |
| `productOptions.create` | `salla.api.productOptions.create` | `destructive` | Add an option such as size or color to a product. New variants need a price before they can sell. |
| `productOptions.delete` | `salla.api.productOptions.delete` | `destructive` | Delete a product option with its values and variants. |
| `productOptions.deleteValue` | `salla.api.productOptions.deleteValue` | `destructive` | Delete an option value and its variants. |
| `productOptions.get` | `salla.api.productOptions.get` | `read` | Read one product option with its values. |
| `productOptions.getValue` | `salla.api.productOptions.getValue` | `read` | Read one value of a product option. |
| `productOptions.update` | `salla.api.productOptions.update` | `destructive` | Change a product option. New values create new variants. |
| `productOptions.updateValue` | `salla.api.productOptions.updateValue` | `destructive` | Change the name, price or stock of an option value. |
| `products.create` | `salla.api.products.create` | `write` | Create a hidden product. Add an image with productMedia.addImage, then put it on sale with products.setStatus. |
| `products.createAndSell` | `salla.api.products.createAndSell` | `destructive` | Create a product that goes on sale. It stays hidden until it has at least one image. |
| `products.delete` | `salla.api.products.delete` | `destructive` | Delete a product. |
| `products.deleteBySku` | `salla.api.products.deleteBySku` | `destructive` | Delete a product by its SKU. |
| `products.get` | `salla.api.products.get` | `read` | Read one product with its options, variants, images and stock. |
| `products.getBySku` | `salla.api.products.getBySku` | `read` | Read a product by its SKU. |
| `products.importFile` | `salla.api.products.importFile` | `destructive` | Add or change products, prices, stock, brands or categories from an Excel file of up to 25 MB. Salla works through it in the background, and shoppers see the result. |
| `products.list` | `salla.api.products.list` | `read` | List products. Filter by keyword, status, category or date. Set format to light for short rows. |
| `products.runAction` | `salla.api.products.runAction` | `destructive` | Run one action on many products: pricing, sales channels, features, copies or restore. Several products are handled in the background. |
| `products.setPriceBySku` | `salla.api.products.setPriceBySku` | `destructive` | Change the price of a product by its SKU. Shoppers see it right away. |
| `products.setPrices` | `salla.api.products.setPrices` | `destructive` | Change the prices of many products at once. Shoppers see them right away. |
| `products.setStatus` | `salla.api.products.setStatus` | `destructive` | Put a product on sale, hide it or mark it as sold out. |
| `products.update` | `salla.api.products.update` | `write` | Edit the texts, codes or weight of a product. Use products.updateSale for price, stock, status, categories and sales channels. |
| `products.updateBySku` | `salla.api.products.updateBySku` | `destructive` | Change a product by its SKU, including price, stock, status and categories. Shoppers see it right away. |
| `products.updateSale` | `salla.api.products.updateSale` | `destructive` | Change anything about a product, including price, stock, status, categories and sales channels. Shoppers see it right away, and lists you send replace the saved ones. |
| `productTags.create` | `salla.api.productTags.create` | `write` | Create a product tag. |
| `productTags.list` | `salla.api.productTags.list` | `read` | List product tags. |
| `reservations.list` | `salla.api.reservations.list` | `read` | List booked appointments between two dates. |
| `reviews.get` | `salla.api.reviews.get` | `read` | Read one review. |
| `reviews.list` | `salla.api.reviews.list` | `read` | List product, shipping and store reviews and questions. |
| `reviews.setPublished` | `salla.api.reviews.setPublished` | `destructive` | Show or hide a review on the store. |
| `scopes.get` | `salla.api.scopes.get` | `read` | Read one store scope. |
| `scopes.list` | `salla.api.scopes.list` | `read` | List the store scopes used to sell in several countries. |
| `seo.get` | `salla.api.seo.get` | `read` | Read the title, description and keywords search engines see. |
| `seo.update` | `salla.api.seo.update` | `write` | Edit the title, description and keywords that search engines see. |
| `seo.updateUrls` | `salla.api.seo.updateUrls` | `destructive` | Turn readable web addresses on or off, or rebuild the sitemap. Old links and search results can break. |
| `settings.get` | `salla.api.settings.get` | `read` | Read one store setting by its slug. |
| `settings.list` | `salla.api.settings.list` | `read` | List store settings for one part of the store, such as orders or products. |
| `settings.update` | `salla.api.settings.update` | `destructive` | Change one store setting. Shoppers can see the effect right away. |
| `settlements.create` | `salla.api.settlements.create` | `destructive` | Hold an amount from the wallet of the store for a settlement. Only dropshipping apps can do this. |
| `settlements.delete` | `salla.api.settlements.delete` | `destructive` | Delete an instant settlement. Only dropshipping apps can do this. |
| `settlements.get` | `salla.api.settlements.get` | `read` | Read one instant settlement. Only dropshipping apps can do this. |
| `settlements.list` | `salla.api.settlements.list` | `read` | List instant settlements. Only dropshipping apps can do this. |
| `settlements.update` | `salla.api.settlements.update` | `destructive` | Change the amount or status of an instant settlement. Only dropshipping apps can do this. |
| `shipments.cancel` | `salla.api.shipments.cancel` | `destructive` | Cancel a shipment with the courier. |
| `shipments.create` | `salla.api.shipments.create` | `destructive` | Create a shipment or a return with a courier. It can cost money. |
| `shipments.get` | `salla.api.shipments.get` | `read` | Read one shipment. |
| `shipments.list` | `salla.api.shipments.list` | `read` | List shipments. Filter by order, courier, status or date. |
| `shipments.requestLabel` | `salla.api.shipments.requestLabel` | `destructive` | Ask the courier for a shipping label. It can cost money. Only apps that Salla allows can do this. |
| `shipments.return` | `salla.api.shipments.return` | `destructive` | Send a shipment back. |
| `shipments.track` | `salla.api.shipments.track` | `read` | Read the tracking steps of a shipment. |
| `shipments.update` | `salla.api.shipments.update` | `destructive` | Change a shipment: status, tracking number or label. The customer can see it. |
| `shippingCompanies.create` | `salla.api.shippingCompanies.create` | `write` | Add your own shipping company. Give it zones with shippingZones.create. |
| `shippingCompanies.delete` | `salla.api.shippingCompanies.delete` | `destructive` | Delete your own shipping company. |
| `shippingCompanies.estimateRates` | `salla.api.shippingCompanies.estimateRates` | `read` | Compare what the shipping companies charge to an address. |
| `shippingCompanies.get` | `salla.api.shippingCompanies.get` | `read` | Read one shipping company. |
| `shippingCompanies.list` | `salla.api.shippingCompanies.list` | `read` | List the shipping companies of the store. |
| `shippingCompanies.listCities` | `salla.api.shippingCompanies.listCities` | `read` | List the cities that the shipping company of this app covers. |
| `shippingCompanies.listOptions` | `salla.api.shippingCompanies.listOptions` | `read` | List the choices a shipping company offers when you make a label. |
| `shippingCompanies.update` | `salla.api.shippingCompanies.update` | `write` | Rename your own shipping company. |
| `shippingCompanies.updateCities` | `salla.api.shippingCompanies.updateCities` | `destructive` | Add or change the cities that the shipping company of this app covers. |
| `shippingRoutes.create` | `salla.api.shippingRoutes.create` | `destructive` | Create a rule for the shipping choices at checkout. Only apps that Salla allows can do this. |
| `shippingRoutes.delete` | `salla.api.shippingRoutes.delete` | `destructive` | Delete a shipping route. Only apps that Salla allows can do this. |
| `shippingRoutes.get` | `salla.api.shippingRoutes.get` | `read` | Read one shipping route. Only apps that Salla allows can do this. |
| `shippingRoutes.list` | `salla.api.shippingRoutes.list` | `read` | List the rules that pick the shipping choices at checkout. Only apps that Salla allows can do this. |
| `shippingRoutes.update` | `salla.api.shippingRoutes.update` | `destructive` | Change a shipping route. Only apps that Salla allows can do this. |
| `shippingRoutes.updateDefault` | `salla.api.shippingRoutes.updateDefault` | `destructive` | Change the default shipping route. Only apps that Salla allows can do this. |
| `shippingZones.create` | `salla.api.shippingZones.create` | `destructive` | Add a shipping zone with its fees and cash on delivery. Shoppers can choose it at checkout. |
| `shippingZones.delete` | `salla.api.shippingZones.delete` | `destructive` | Delete a shipping zone. |
| `shippingZones.get` | `salla.api.shippingZones.get` | `read` | Read one shipping zone. |
| `shippingZones.list` | `salla.api.shippingZones.list` | `read` | List your own shipping zones with their fees. |
| `shippingZones.update` | `salla.api.shippingZones.update` | `destructive` | Change a shipping zone or its fees. |
| `specialOffers.create` | `salla.api.specialOffers.create` | `destructive` | Create a special offer that shoppers get during its dates. |
| `specialOffers.delete` | `salla.api.specialOffers.delete` | `destructive` | Delete a special offer. |
| `specialOffers.get` | `salla.api.specialOffers.get` | `read` | Read one special offer. |
| `specialOffers.list` | `salla.api.specialOffers.list` | `read` | List special offers. |
| `specialOffers.setStatus` | `salla.api.specialOffers.setStatus` | `destructive` | Turn a special offer on or off. |
| `specialOffers.update` | `salla.api.specialOffers.update` | `destructive` | Change a special offer. |
| `stock.list` | `salla.api.stock.list` | `read` | List the stock of products, for one branch if you give its ID. |
| `stock.listChanges` | `salla.api.stock.listChanges` | `read` | List past changes in stock. |
| `stock.listReasons` | `salla.api.stock.listReasons` | `read` | List the reasons you can give for a stock change. |
| `stock.update` | `salla.api.stock.update` | `destructive` | Set, raise or lower the stock of many products by ID or SKU. |
| `store.get` | `salla.api.store.get` | `read` | Read the store: name, plan, domain, currency and status. |
| `store.getUser` | `salla.api.store.getUser` | `read` | Read the person who signed in, with their store and role. |
| `subscriptions.cancel` | `salla.api.subscriptions.cancel` | `destructive` | Cancel a customer subscription now and stop its charges. Past orders stay. |
| `subscriptions.charge` | `salla.api.subscriptions.charge` | `destructive` | Charge a customer for their subscription now and create the order. |
| `subscriptions.updatePaymentMethod` | `salla.api.subscriptions.updatePaymentMethod` | `destructive` | Start a change of the payment method of a customer subscription. |
| `taxes.create` | `salla.api.taxes.create` | `destructive` | Add a tax that the store charges in a country. |
| `taxes.delete` | `salla.api.taxes.delete` | `destructive` | Delete a tax, so the store stops charging it. |
| `taxes.get` | `salla.api.taxes.get` | `read` | Read one tax. |
| `taxes.list` | `salla.api.taxes.list` | `read` | List taxes. |
| `taxes.update` | `salla.api.taxes.update` | `destructive` | Change a tax rate that the store charges. |
| `transactions.get` | `salla.api.transactions.get` | `read` | Read one transaction. |
| `transactions.list` | `salla.api.transactions.list` | `read` | List payment transactions. Filter by status, method, amount or order. |
| `transactions.print` | `salla.api.transactions.print` | `write` | Make a PDF of a transaction and get its link. |
| `transactions.refund` | `salla.api.transactions.refund` | `destructive` | Refund, void or reverse a payment, in full or in part. The store needs enough balance. |
| `variants.get` | `salla.api.variants.get` | `read` | Read one variant. |
| `variants.list` | `salla.api.variants.list` | `read` | List the variants of a product. |
| `variants.update` | `salla.api.variants.update` | `destructive` | Change the price, SKU, weight or stock of a variant. Shoppers see it right away. |
| `wallets.deposit` | `salla.api.wallets.deposit` | `destructive` | Put money in the store wallet of a customer, with a message if you name a channel. Only apps that Salla allows can do this. |
| `wallets.withdraw` | `salla.api.wallets.withdraw` | `destructive` | Take money out of the store wallet of a customer, with a message if you name a channel. Only apps that Salla allows can do this. |
| `webhooks.create` | `salla.api.webhooks.create` | `destructive` | Send one kind of store event to an https address. Events carry customer and order details. With a secret, Salla signs each one. |
| `webhooks.delete` | `salla.api.webhooks.delete` | `destructive` | Delete a webhook by its ID, so its address stops getting events. |
| `webhooks.list` | `salla.api.webhooks.list` | `read` | List the active webhooks of the store. Header values are hidden. |
| `webhooks.listEvents` | `salla.api.webhooks.listEvents` | `read` | List the events a webhook can get. |
| `webhooks.update` | `salla.api.webhooks.update` | `destructive` | Change the address, rule, headers or secret of a webhook. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 65 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/salla

## License

Apache-2.0
