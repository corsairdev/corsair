# @corsair-dev/repairdesk

Run a repair shop in RepairDesk: tickets with their lines, notes and timers, customers and their devices, stock with serials, trade-ins and special orders, invoices and payments, purchase orders, appointments, calls, texts and reports.

## Install

```bash
pnpm add @corsair-dev/repairdesk
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `appointments.create` | `repairdesk.api.appointments.create` | `destructive` | Book an appointment or create a lead for a customer. The store can have texts and emails set up that go to the customer by themselves. |
| `appointments.list` | `repairdesk.api.appointments.list` | `read` | List leads and appointments. |
| `appointments.listDeviceOptions` | `repairdesk.api.appointments.listDeviceOptions` | `read` | List the brands, models and problems that can be booked. |
| `appointments.listLocations` | `repairdesk.api.appointments.listLocations` | `read` | List the store locations. |
| `appointments.listRepairTypes` | `repairdesk.api.appointments.listRepairTypes` | `read` | List repair types. |
| `appointments.listServiceTypes` | `repairdesk.api.appointments.listServiceTypes` | `read` | List service types, such as mail in and pick up. |
| `appointments.listTimeSlots` | `repairdesk.api.appointments.listTimeSlots` | `read` | List the free booking slots of a day. |
| `assets.create` | `repairdesk.api.assets.create` | `write` | Add a device to a customer. |
| `assets.get` | `repairdesk.api.assets.get` | `read` | Get one device of a customer. |
| `assets.update` | `repairdesk.api.assets.update` | `destructive` | Change a device of a customer. Send every value you want to keep, because RepairDesk does not say what happens to those left out. |
| `calls.get` | `repairdesk.api.calls.get` | `read` | Get one call. |
| `calls.getTotals` | `repairdesk.api.calls.getTotals` | `read` | Get the totals of the calls that match a filter. |
| `calls.list` | `repairdesk.api.calls.list` | `read` | List calls. |
| `calls.listNotes` | `repairdesk.api.calls.listNotes` | `read` | List the notes of a call. |
| `customers.adjustLoyalty` | `repairdesk.api.customers.adjustLoyalty` | `destructive` | Add or remove loyalty points of a customer. They are worth money in the store. |
| `customers.adjustStoreCredit` | `repairdesk.api.customers.adjustStoreCredit` | `destructive` | Add or remove store credit of a customer. It is money the customer can spend. |
| `customers.create` | `repairdesk.api.customers.create` | `write` | Add a customer. Check with customers.search first. Consent to marketing is recorded with customers.update. |
| `customers.delete` | `repairdesk.api.customers.delete` | `destructive` | Delete a customer who has no ticket, invoice or estimate. |
| `customers.findAsset` | `repairdesk.api.customers.findAsset` | `read` | Find a device of a customer by IMEI or serial number. |
| `customers.findByEmail` | `repairdesk.api.customers.findByEmail` | `read` | Find a customer by email. |
| `customers.findByPhone` | `repairdesk.api.customers.findByPhone` | `read` | Find a customer by phone number. |
| `customers.get` | `repairdesk.api.customers.get` | `read` | Get one customer. |
| `customers.getGroup` | `repairdesk.api.customers.getGroup` | `read` | Get one customer group. |
| `customers.getLoyalty` | `repairdesk.api.customers.getLoyalty` | `read` | Get the loyalty points of a customer. |
| `customers.getStoreCredit` | `repairdesk.api.customers.getStoreCredit` | `read` | Get the store credit of a customer. |
| `customers.list` | `repairdesk.api.customers.list` | `read` | List or filter customers. |
| `customers.listAssets` | `repairdesk.api.customers.listAssets` | `read` | List the devices a customer owns. |
| `customers.listGroups` | `repairdesk.api.customers.listGroups` | `read` | List customer groups. |
| `customers.listReferralSources` | `repairdesk.api.customers.listReferralSources` | `read` | List where customers can come from. |
| `customers.search` | `repairdesk.api.customers.search` | `read` | Search customers by name, email or phone. |
| `customers.update` | `repairdesk.api.customers.update` | `destructive` | Change a customer, consent to marketing included. Send every value you want to keep, because RepairDesk does not say what happens to those left out. customers.get shows some under other names: group_id for cus_group_id, referred_by for refered_by, organization for orgonization, is_gdpr_compliant for gdpr_complianced, custom_fields for customer_custom_fields. Consent comes back as true or false and goes in as 1 or 0. It does not show marketing_call_consent, enable_loyalty, driving_licence, is_qbo or is_xero, so ask for those before you save. Record consent only when the customer gave it. |
| `devices.createBrand` | `repairdesk.api.devices.createBrand` | `write` | Add a brand. |
| `devices.createModel` | `repairdesk.api.devices.createModel` | `write` | Add a device model to a brand. |
| `devices.list` | `repairdesk.api.devices.list` | `read` | List device models by brand and type. |
| `devices.listCategories` | `repairdesk.api.devices.listCategories` | `read` | List repair categories with their brands and models. |
| `devices.listNetworks` | `repairdesk.api.devices.listNetworks` | `read` | List mobile networks. |
| `devices.listParts` | `repairdesk.api.devices.listParts` | `read` | List the parts for a device. |
| `employees.get` | `repairdesk.api.employees.get` | `read` | Get one employee. |
| `employees.getPayrollReport` | `repairdesk.api.employees.getPayrollReport` | `read` | Get the payroll of a month. |
| `employees.getShiftReport` | `repairdesk.api.employees.getShiftReport` | `read` | Get worked hours by shift. |
| `employees.list` | `repairdesk.api.employees.list` | `read` | List employees. |
| `employees.listHourlyRates` | `repairdesk.api.employees.listHourlyRates` | `read` | List the hourly rates of an employee. |
| `estimates.get` | `repairdesk.api.estimates.get` | `read` | Get one estimate. |
| `estimates.list` | `repairdesk.api.estimates.list` | `read` | List or filter estimates. |
| `estimates.listStatuses` | `repairdesk.api.estimates.listStatuses` | `read` | List estimate statuses. |
| `goodsReceived.export` | `repairdesk.api.goodsReceived.export` | `read` | Get goods received notes as an Excel file. |
| `goodsReceived.getFilters` | `repairdesk.api.goodsReceived.getFilters` | `read` | Get the values the filters for goods received notes take. |
| `goodsReceived.list` | `repairdesk.api.goodsReceived.list` | `read` | List goods received notes. |
| `inventory.getOptions` | `repairdesk.api.inventory.getOptions` | `read` | Get the conditions and physical locations of stock. |
| `inventory.listChanges` | `repairdesk.api.inventory.listChanges` | `read` | List changes of stock and trade-ins since a moment. |
| `inventory.listSuppliers` | `repairdesk.api.inventory.listSuppliers` | `read` | List suppliers. |
| `invoices.addPayment` | `repairdesk.api.invoices.addPayment` | `destructive` | Record a payment on an invoice. The amount counts as received. method is a name from invoices.listPaymentMethods. |
| `invoices.countImported` | `repairdesk.api.invoices.countImported` | `read` | Count how many of these order ids are invoices already. |
| `invoices.create` | `repairdesk.api.invoices.create` | `destructive` | Create an invoice for a customer. It counts in the books of the store. The store can have texts and emails set up that go to the customer by themselves. |
| `invoices.get` | `repairdesk.api.invoices.get` | `read` | Get one invoice. |
| `invoices.getDueAmount` | `repairdesk.api.invoices.getDueAmount` | `read` | Get what is still due on an invoice. |
| `invoices.getFilters` | `repairdesk.api.invoices.getFilters` | `read` | Get the values the invoice filters take. |
| `invoices.getTotals` | `repairdesk.api.invoices.getTotals` | `read` | Get the totals of the invoices that match a filter. |
| `invoices.list` | `repairdesk.api.invoices.list` | `read` | List or filter invoices. |
| `invoices.listDeleted` | `repairdesk.api.invoices.listDeleted` | `read` | List deleted invoices. |
| `invoices.listPaymentMethods` | `repairdesk.api.invoices.listPaymentMethods` | `read` | List payment methods. |
| `invoices.listTaxClasses` | `repairdesk.api.invoices.listTaxClasses` | `read` | List tax classes. |
| `invoices.restore` | `repairdesk.api.invoices.restore` | `write` | Take a deleted invoice out of the recycle bin. |
| `invoices.restoreMany` | `repairdesk.api.invoices.restoreMany` | `write` | Take several deleted invoices out of the recycle bin. |
| `products.adjustStock` | `repairdesk.api.products.adjustStock` | `destructive` | Adjust the stock and cost of a product in this store. |
| `products.create` | `repairdesk.api.products.create` | `write` | Add a product to the stock. |
| `products.delete` | `repairdesk.api.products.delete` | `destructive` | Delete a product from this store, or with all_stores from every store. products.restore brings back those of this store. |
| `products.get` | `repairdesk.api.products.get` | `read` | Get one product. |
| `products.getHistory` | `repairdesk.api.products.getHistory` | `read` | List the changes of a product. |
| `products.getStock` | `repairdesk.api.products.getStock` | `read` | Get the stock of a product in this store. |
| `products.getStockInStores` | `repairdesk.api.products.getStockInStores` | `read` | Get the stock of a product in every store. |
| `products.getTotals` | `repairdesk.api.products.getTotals` | `read` | Get the totals of the products that match a filter. |
| `products.getValuation` | `repairdesk.api.products.getValuation` | `read` | Get the valuation cost of a product. |
| `products.list` | `repairdesk.api.products.list` | `read` | List or filter products. |
| `products.listImages` | `repairdesk.api.products.listImages` | `read` | List the images of a product. |
| `products.listSupplierSkus` | `repairdesk.api.products.listSupplierSkus` | `read` | List the supplier SKUs of a product. |
| `products.restore` | `repairdesk.api.products.restore` | `write` | Restore deleted products of this store. |
| `products.search` | `repairdesk.api.products.search` | `read` | Search products by name, SKU or device. |
| `products.setField` | `repairdesk.api.products.setField` | `destructive` | Change one field of a product, such as its name, SKU or a price. model inventory is for the product, inv_idx for its stock and prices in this store. |
| `products.uploadImages` | `repairdesk.api.products.uploadImages` | `write` | Add images to a product: JPEG, PNG or GIF, up to 15 MB each. |
| `purchaseOrders.create` | `repairdesk.api.purchaseOrders.create` | `destructive` | Create a purchase order with a supplier. It counts as an order in the books of the store. |
| `purchaseOrders.createStatus` | `repairdesk.api.purchaseOrders.createStatus` | `write` | Add a purchase order status for the whole business. |
| `purchaseOrders.delete` | `repairdesk.api.purchaseOrders.delete` | `destructive` | Delete a purchase order with its lines for good. |
| `purchaseOrders.deleteStatus` | `repairdesk.api.purchaseOrders.deleteStatus` | `destructive` | Delete a purchase order status. |
| `purchaseOrders.get` | `repairdesk.api.purchaseOrders.get` | `read` | Get one purchase order. |
| `purchaseOrders.getTotals` | `repairdesk.api.purchaseOrders.getTotals` | `read` | Get the totals of the purchase orders that match a filter. |
| `purchaseOrders.list` | `repairdesk.api.purchaseOrders.list` | `read` | List or filter purchase orders. |
| `purchaseOrders.listOpenForSupplier` | `repairdesk.api.purchaseOrders.listOpenForSupplier` | `read` | List the open purchase orders of a supplier. |
| `purchaseOrders.listStatuses` | `repairdesk.api.purchaseOrders.listStatuses` | `read` | List purchase order statuses. |
| `purchaseOrders.setItems` | `repairdesk.api.purchaseOrders.setItems` | `destructive` | Set all lines of a purchase order. Send the id of a line to keep it; lines you leave out are removed. |
| `purchaseOrders.update` | `repairdesk.api.purchaseOrders.update` | `destructive` | Change a purchase order. Only what you send changes. status Cancelled cancels the order, and a new supplier_id sets the tax of the order again and can remove a second tax from its lines. For its lines use purchaseOrders.setItems. |
| `purchaseOrders.updateStatus` | `repairdesk.api.purchaseOrders.updateStatus` | `write` | Change the name or color of a purchase order status. |
| `reports.getAdjustment` | `repairdesk.api.reports.getAdjustment` | `read` | Get one stock adjustment. |
| `reports.getCashDrawer` | `repairdesk.api.reports.getCashDrawer` | `read` | Get the cash registers and the current shift. |
| `reports.getCustom` | `repairdesk.api.reports.getCustom` | `read` | Get the columns of a custom report. |
| `reports.getCustomTotals` | `repairdesk.api.reports.getCustomTotals` | `read` | Get the totals of a custom report. |
| `reports.getInventoryAgingTotals` | `repairdesk.api.reports.getInventoryAgingTotals` | `read` | Get the totals of the stock by age. |
| `reports.getInventoryTotals` | `repairdesk.api.reports.getInventoryTotals` | `read` | Get the totals of the stock. |
| `reports.getSalesSummary` | `repairdesk.api.reports.getSalesSummary` | `read` | Get the sales summary of a period. |
| `reports.listAdjustments` | `repairdesk.api.reports.listAdjustments` | `read` | List stock adjustments. |
| `reports.listCustom` | `repairdesk.api.reports.listCustom` | `read` | List custom reports. |
| `reports.listInventory` | `repairdesk.api.reports.listInventory` | `read` | List the stock with its value. |
| `reports.listInventoryAging` | `repairdesk.api.reports.listInventoryAging` | `read` | List how long stock has been there. |
| `reports.listSales` | `repairdesk.api.reports.listSales` | `read` | List the sales of a period by invoice. |
| `reports.listTransactions` | `repairdesk.api.reports.listTransactions` | `read` | List payments by the day they were made. |
| `reports.runCustom` | `repairdesk.api.reports.runCustom` | `read` | Get the rows of a custom report. |
| `serials.add` | `repairdesk.api.serials.add` | `write` | Add serial numbers to a product. Its stock goes up. |
| `serials.delete` | `repairdesk.api.serials.delete` | `destructive` | Delete a serial number. |
| `serials.deleteMany` | `repairdesk.api.serials.deleteMany` | `destructive` | Delete several serial numbers of a product. |
| `serials.getFilters` | `repairdesk.api.serials.getFilters` | `read` | Get the values the serials of a product can take. |
| `serials.getHistory` | `repairdesk.api.serials.getHistory` | `read` | List the changes of a serial. |
| `serials.list` | `repairdesk.api.serials.list` | `read` | List the serial numbers of a product. |
| `serials.resetSold` | `repairdesk.api.serials.resetSold` | `destructive` | Put sold serials back in stock. |
| `serials.returnLost` | `repairdesk.api.serials.returnLost` | `write` | Put a lost serial back in stock. |
| `serials.setField` | `repairdesk.api.serials.setField` | `destructive` | Change one field of a serial, such as its price or condition. |
| `serials.setRetailPrice` | `repairdesk.api.serials.setRetailPrice` | `destructive` | Set the retail price of every serial of a product that is in stock. |
| `services.addDevice` | `repairdesk.api.services.addDevice` | `write` | Offer a repair service for another model. |
| `services.create` | `repairdesk.api.services.create` | `destructive` | Create a repair service for one or several models. on_widget 1 shows it to everyone in the booking widget of the store. |
| `services.findForDevice` | `repairdesk.api.services.findForDevice` | `read` | Find the repair services for a device, with their prices. |
| `services.get` | `repairdesk.api.services.get` | `read` | Get one repair service. |
| `services.list` | `repairdesk.api.services.list` | `read` | List repair services. |
| `services.replace` | `repairdesk.api.services.replace` | `destructive` | Save a whole repair service. Fields you leave out are cleared, bundled parts and group prices included. services.get does not show customer_group_price or cost_price, so take them from the person: they cannot be read back. Models and suggested accessories you leave out stay. |
| `services.setParts` | `repairdesk.api.services.setParts` | `destructive` | Replace the parts bundled with a repair service. |
| `sms.getConversation` | `repairdesk.api.sms.getConversation` | `read` | Get one text conversation. |
| `sms.getUnread` | `repairdesk.api.sms.getUnread` | `read` | Count unread text conversations. |
| `sms.listConversations` | `repairdesk.api.sms.listConversations` | `read` | List text conversations. |
| `sms.listLogs` | `repairdesk.api.sms.listLogs` | `read` | List sent and received texts. |
| `sms.listMessages` | `repairdesk.api.sms.listMessages` | `read` | List the texts of a conversation. |
| `specialOrders.archive` | `repairdesk.api.specialOrders.archive` | `destructive` | Archive a special order. |
| `specialOrders.archiveMany` | `repairdesk.api.specialOrders.archiveMany` | `destructive` | Archive several special orders. |
| `specialOrders.delete` | `repairdesk.api.specialOrders.delete` | `destructive` | Delete a special order. |
| `specialOrders.getFilters` | `repairdesk.api.specialOrders.getFilters` | `read` | Get the statuses and suppliers of special orders. |
| `specialOrders.list` | `repairdesk.api.specialOrders.list` | `read` | List or filter special orders. |
| `specialOrders.markReceived` | `repairdesk.api.specialOrders.markReceived` | `write` | Record the day a special order arrived. |
| `subscriptions.get` | `repairdesk.api.subscriptions.get` | `read` | Get one subscription of a customer. |
| `tickets.addNote` | `repairdesk.api.tickets.addNote` | `write` | Add an internal or diagnostic note to a ticket. type 0 is internal, 1 is diagnostic. |
| `tickets.claimPartWarranty` | `repairdesk.api.tickets.claimPartWarranty` | `destructive` | Claim the warranty of a part used on a ticket line. Take part_id from the parts in tickets.getDetails; RepairDesk does not say whether it means their id or crossId. |
| `tickets.convertToInvoice` | `repairdesk.api.tickets.convertToInvoice` | `destructive` | Turn a ticket into an invoice. |
| `tickets.create` | `repairdesk.api.tickets.create` | `destructive` | Create a ticket for a customer, with a line for each device. summary.customer_id names the customer. The store can have texts and emails set up that go to the customer by themselves. |
| `tickets.deleteItem` | `repairdesk.api.tickets.deleteItem` | `destructive` | Remove a line from a ticket. |
| `tickets.deleteNote` | `repairdesk.api.tickets.deleteNote` | `destructive` | Delete a note of a ticket. |
| `tickets.deleteTimeLog` | `repairdesk.api.tickets.deleteTimeLog` | `destructive` | Delete a time log. |
| `tickets.get` | `repairdesk.api.tickets.get` | `read` | Get one ticket with its lines. tickets.getDetails also shows the parts, conditions and notes. |
| `tickets.getDetails` | `repairdesk.api.tickets.getDetails` | `read` | Get one ticket with its lines, parts, supplied items, conditions, notes and services. Read it before tickets.update, which takes some of these values in another form and says which. |
| `tickets.getHistory` | `repairdesk.api.tickets.getHistory` | `read` | List what happened to a ticket. |
| `tickets.getLinkedRecords` | `repairdesk.api.tickets.getLinkedRecords` | `read` | Get the invoices, estimates and other records linked to a ticket. |
| `tickets.list` | `repairdesk.api.tickets.list` | `read` | List or filter tickets. |
| `tickets.listBundles` | `repairdesk.api.tickets.listBundles` | `read` | List the bundles on a ticket line. |
| `tickets.listChanges` | `repairdesk.api.tickets.listChanges` | `read` | List ticket changes since a moment, for all tickets. |
| `tickets.listForCustomer` | `repairdesk.api.tickets.listForCustomer` | `read` | List the repairs of a customer. |
| `tickets.listMessages` | `repairdesk.api.tickets.listMessages` | `read` | List the emails and texts sent about a ticket. |
| `tickets.listMessageTemplates` | `repairdesk.api.tickets.listMessageTemplates` | `read` | List the email and text templates for tickets. |
| `tickets.listNotes` | `repairdesk.api.tickets.listNotes` | `read` | List the attachment notes of a ticket. |
| `tickets.listStatuses` | `repairdesk.api.tickets.listStatuses` | `read` | List the ticket statuses. |
| `tickets.listTags` | `repairdesk.api.tickets.listTags` | `read` | List the ticket tags. |
| `tickets.listTimeLogs` | `repairdesk.api.tickets.listTimeLogs` | `read` | List the time logged on a ticket line. |
| `tickets.logTime` | `repairdesk.api.tickets.logTime` | `write` | Log time on a ticket line. |
| `tickets.markMessagesRead` | `repairdesk.api.tickets.markMessagesRead` | `write` | Mark the messages of the customer on a ticket as read. |
| `tickets.sendEmail` | `repairdesk.api.tickets.sendEmail` | `destructive` | Email a customer from a ticket. The email shows in the activity of the ticket. |
| `tickets.sendSms` | `repairdesk.api.tickets.sendSms` | `destructive` | Text a customer from a ticket. The message shows in the activity of the ticket. |
| `tickets.setStatus` | `repairdesk.api.tickets.setStatus` | `destructive` | Move lines of a ticket to a status, from tickets.listStatuses. The store can have texts and emails set up that go to the customer by themselves. |
| `tickets.startTimer` | `repairdesk.api.tickets.startTimer` | `write` | Start the repair timer of a ticket line. |
| `tickets.stopTimer` | `repairdesk.api.tickets.stopTimer` | `write` | Stop the repair timer of a ticket line and log the time. |
| `tickets.update` | `repairdesk.api.tickets.update` | `destructive` | Save a ticket with its lines and totals. RepairDesk does not say what happens to values left out, so read tickets.getDetails first and send everything back. Some values have another form here: device is device.id of the reply, status is status.name, the id of a part is its crossId, and supplied is suplied. PreConditions, PostConditions and supplied take a name and a result for each item. When the reply gives only names, ask the person for the results, do not guess them. Give each line its id, or 0 to add a line, and each part its id, or null to add a part. An id that is not on the ticket is refused, because RepairDesk would add the line or part a second time, on the bill too. A changed status can send the customer a message. The store can have texts and emails set up that go to the customer by themselves. |
| `tickets.uploadAttachment` | `repairdesk.api.tickets.uploadAttachment` | `write` | Add a file to a ticket. It stays internal and does not show on the customer portal. |
| `tradeIns.checkSerial` | `repairdesk.api.tradeIns.checkSerial` | `read` | Check whether an IMEI or serial number is used once. |
| `tradeIns.convertToProduct` | `repairdesk.api.tradeIns.convertToProduct` | `destructive` | Turn a trade-in into stock. type 1 makes a new product with serial numbers and 3 one without; 2 and 4 add it to an existing product of that kind, which product_id names. |
| `tradeIns.create` | `repairdesk.api.tradeIns.create` | `destructive` | Record devices bought from a customer. It makes a purchase in the books of the store. |
| `tradeIns.createStatus` | `repairdesk.api.tradeIns.createStatus` | `write` | Add a trade-in status. |
| `tradeIns.delete` | `repairdesk.api.tradeIns.delete` | `destructive` | Delete a trade-in. |
| `tradeIns.deleteStatus` | `repairdesk.api.tradeIns.deleteStatus` | `destructive` | Delete a trade-in status that no trade-in has. |
| `tradeIns.getFilters` | `repairdesk.api.tradeIns.getFilters` | `read` | Get the statuses, sizes, colors and more of trade-ins. |
| `tradeIns.getTotals` | `repairdesk.api.tradeIns.getTotals` | `read` | Get the totals of the trade-ins that match a filter. |
| `tradeIns.list` | `repairdesk.api.tradeIns.list` | `read` | List or filter trade-ins. |
| `tradeIns.listStatuses` | `repairdesk.api.tradeIns.listStatuses` | `read` | List trade-in statuses. |
| `tradeIns.markInStock` | `repairdesk.api.tradeIns.markInStock` | `write` | Mark a trade-in as in stock. |
| `tradeIns.resetSold` | `repairdesk.api.tradeIns.resetSold` | `destructive` | Put a sold trade-in back in stock. |
| `tradeIns.resetSoldMany` | `repairdesk.api.tradeIns.resetSoldMany` | `destructive` | Put several sold trade-ins back in stock. |
| `tradeIns.setStatus` | `repairdesk.api.tradeIns.setStatus` | `write` | Set the status of a trade-in. |
| `tradeIns.update` | `repairdesk.api.tradeIns.update` | `destructive` | Change a trade-in. Send every value you want to keep, because RepairDesk does not say what happens to those left out. |
| `tradeIns.updateStatus` | `repairdesk.api.tradeIns.updateStatus` | `write` | Change a trade-in status you added. |
| `transfers.get` | `repairdesk.api.transfers.get` | `read` | Get one stock transfer. |
| `transfers.getTotals` | `repairdesk.api.transfers.getTotals` | `read` | Get the totals of the transfers that match a filter. |
| `transfers.list` | `repairdesk.api.transfers.list` | `read` | List stock transfers between stores. |
| `transfers.listStatuses` | `repairdesk.api.transfers.listStatuses` | `read` | List transfer statuses. |
| `variantAttributes.checkUse` | `repairdesk.api.variantAttributes.checkUse` | `read` | Check whether a value of an attribute is in use. |
| `variantAttributes.create` | `repairdesk.api.variantAttributes.create` | `write` | Create a variant attribute. |
| `variantAttributes.delete` | `repairdesk.api.variantAttributes.delete` | `destructive` | Delete a variant attribute. |
| `variantAttributes.list` | `repairdesk.api.variantAttributes.list` | `read` | List variant attributes, such as color. |
| `variantAttributes.replace` | `repairdesk.api.variantAttributes.replace` | `destructive` | Rename a variant attribute and replace its values. Values you leave out are removed. |
| `variants.create` | `repairdesk.api.variants.create` | `write` | Add a variant to a product. |
| `variants.createMany` | `repairdesk.api.variants.createMany` | `write` | Add several variants to a product. |
| `variants.getAveragePrices` | `repairdesk.api.variants.getAveragePrices` | `read` | Get the average prices of the variants of a product. |
| `variants.getFilters` | `repairdesk.api.variants.getFilters` | `read` | Get the attributes and suppliers for the variants of a product. |
| `variants.list` | `repairdesk.api.variants.list` | `read` | List the variants of a product. |
| `variants.moveSerials` | `repairdesk.api.variants.moveSerials` | `destructive` | Move serials of a product to its variants. |
| `variants.update` | `repairdesk.api.variants.update` | `destructive` | Change a variant with its stock and prices. in_stock sets the stock. |

## Auth

In RepairDesk, open Settings > Store > API Access > API Tokens and choose Generate API Token. Pick what it may view, update and delete. It works for one year unless you choose up to three. Give it at least the right to view tickets.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/repairdesk

## License

Apache-2.0
