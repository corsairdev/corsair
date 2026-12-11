# @corsair-dev/fortnox

Manage Fortnox customers, suppliers, invoices, payments, orders and the general ledger.

## Install

```bash
pnpm add @corsair-dev/fortnox
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.create` | `fortnox.api.accounts.create` | `write` | The created account will be returned if everything succeeded, if there were any problems an error will be returned. |
| `accounts.delete` | `fortnox.api.accounts.delete` | `destructive` | Deletes the specified account in the users current year. |
| `accounts.get` | `fortnox.api.accounts.get` | `read` | Retrieves the details of an account. You need to supply the unique account number that was returned when the account was created or retrieved from the list of accounts. |
| `accounts.list` | `fortnox.api.accounts.list` | `read` | The accounts are returned sorted by account number with the lowest number appearing first. |
| `accounts.update` | `fortnox.api.accounts.update` | `write` | Updates the specified account with the values provided in the properties. Any property not provided will be left unchanged. Note that even though the account number is writeable you can&acute;t change the number of an existing account. |
| `articles.calculateBundlePrices` | `fortnox.api.articles.calculateBundlePrices` | `read` | Calculate the sales price allocation for rows in one or more article bundles without changing stock or prices. Optional adjustment rows absorb rounding differences. |
| `articles.create` | `fortnox.api.articles.create` | `write` | The created article will be returned if everything succeeded, if there were any problems an error will be returned. |
| `articles.delete` | `fortnox.api.articles.delete` | `destructive` | <p>Deletes the article permanently.</p> <p>You need to supply the unique article number that was returned when the article was created or retrieved from the list of articles.</p>. |
| `articles.get` | `fortnox.api.articles.get` | `read` | Retrieves the details of an article. You need to supply the unique article number that was returned when the article was created or retrieved from the list of articles. |
| `articles.list` | `fortnox.api.articles.list` | `read` | Retrieves a list of articles. The articles are returned sorted by article number with the lowest number appearing first. |
| `articles.update` | `fortnox.api.articles.update` | `write` | Updates the specified article with the values provided in the properties. Any property not provided will be left unchanged. You need to supply the unique article number that was returned when the article was created or retrieved from the list of articles. Note that even though the article number is writeable you can not change the number of an existing article. |
| `companyInformation.get` | `fortnox.api.companyInformation.get` | `read` | Retrieve a company information. |
| `costCenters.create` | `fortnox.api.costCenters.create` | `write` | Create a cost center. Use the Fortnox costCenters resource in the request. |
| `costCenters.delete` | `fortnox.api.costCenters.delete` | `destructive` | Remove a cost center. Use the Fortnox record identifier in the request. |
| `costCenters.get` | `fortnox.api.costCenters.get` | `read` | Retrieve a single cost center. Use the Fortnox record identifier in the request. |
| `costCenters.list` | `fortnox.api.costCenters.list` | `read` | The cost centers register can return a list of records or a single record. By specifying a Code in the URL, a single record will be returned. Not specifying a Code will return a list of records. |
| `costCenters.update` | `fortnox.api.costCenters.update` | `write` | Update a cost center. Use the Fortnox record identifier in the request. |
| `currencies.create` | `fortnox.api.currencies.create` | `write` | Create a currency. Use the Fortnox currencies resource in the request. |
| `currencies.delete` | `fortnox.api.currencies.delete` | `destructive` | Remove a currency. Use the Fortnox record identifier in the request. |
| `currencies.get` | `fortnox.api.currencies.get` | `read` | Retrieve a single currency. Use the Fortnox record identifier in the request. |
| `currencies.list` | `fortnox.api.currencies.list` | `read` | The currency register can return a list of records or a single record. By specifying a Code in the URL, a single record will be returned. Not specifying a Code will return a list of records. |
| `currencies.update` | `fortnox.api.currencies.update` | `write` | Update a currency. Use the Fortnox record identifier in the request. |
| `customers.create` | `fortnox.api.customers.create` | `destructive` | The created customer will be returned if everything succeeded, if there were any problems an error will be returned. |
| `customers.delete` | `fortnox.api.customers.delete` | `destructive` | Deletes the customer permanently. If everything succeeded the response will be of the type 204 \\u2013 No content and the response body will be empty. If there were any problems an error will be returned. You need to supply the unique customer number of the customer that you want to delete. |
| `customers.get` | `fortnox.api.customers.get` | `read` | You need to supply the unique customer number that was returned when the customer was created or retrieved from the list of customers. |
| `customers.list` | `fortnox.api.customers.list` | `read` | The customers are returned sorted by customer number with the lowest number appearing first. |
| `customers.update` | `fortnox.api.customers.update` | `destructive` | <p>The updated customer will be returned if everything succeeded, if there were any problems an error will be returned.</p> <p>You need to supply the unique customer number of the customer that you want to update.</p> <p>Only the properties provided in the request body will be updated, properties not provided will be left unchanged.</p>. |
| `financialYears.create` | `fortnox.api.financialYears.create` | `write` | Create a financial year. Use the Fortnox financialYears resource in the request. |
| `financialYears.get` | `fortnox.api.financialYears.get` | `read` | Retrieve a financial year. |
| `financialYears.list` | `fortnox.api.financialYears.list` | `read` | Add the query param to filter on specific date. |
| `invoicePayments.bookkeep` | `fortnox.api.invoicePayments.bookkeep` | `destructive` | Update an invoice payment. |
| `invoicePayments.create` | `fortnox.api.invoicePayments.create` | `destructive` | Create an invoice payment. Use the Fortnox invoicePayments resource in the request. |
| `invoicePayments.delete` | `fortnox.api.invoicePayments.delete` | `destructive` | Delete an invoice payment. |
| `invoicePayments.get` | `fortnox.api.invoicePayments.get` | `read` | Retrieve an invoice payment. |
| `invoicePayments.list` | `fortnox.api.invoicePayments.list` | `read` | Retrieve a list of invoice payments. Use the Fortnox invoicePayments resource in the request. |
| `invoicePayments.update` | `fortnox.api.invoicePayments.update` | `destructive` | Update an invoice payment. Use the Fortnox record identifier in the request. |
| `invoices.bookkeep` | `fortnox.api.invoices.bookkeep` | `destructive` | Bookkeep an invoice. Use the Fortnox record identifier in the request. |
| `invoices.cancel` | `fortnox.api.invoices.cancel` | `destructive` | Cancel an invoice. Use the Fortnox record identifier in the request. |
| `invoices.create` | `fortnox.api.invoices.create` | `destructive` | An endpoint for creating an invoice. While it is possible to create an invoice without rows, we encourage you to add them if you can. Omitted values in the payload will be supplied by Predefined values which can be edited in the Fortnox account settings. Note that Predefined values will always be overwritten by values provided through the API. Should you have EasyVat enabled, it is mandatory to provide an account in the request should you use a custom VAT rate. This endpoint can produce errors, some of which may only be relevant for EasyVat. Refer to the table below. <table> <caption>Errors that can be raised by this endpoint.</caption> <tr> <th>Error Code</th> <th>HTTP Code</th> <th>Description</th> <th>Solution</th> </tr> <tr> <td>2004167</td> <td>400</td> <td>An account must be provided when using a custom VAT rate and EasyVat has been enabled.</td> <td>Supply each row which has a custom VAT rate with an account.</td> </tr> </table> Note: The <b>EuQuarterlyReport</b> property will become obsolete at 2021-12-01. This property is currently used by the <b>Quarterly</b> report as one of the conditions that determine if an invoice should be included in the report or not. A new version of the <b>Quarterly</b> report is released at 2021-12-01. In the new report, this property will not be used when determining if an invoice should be included in the report or not, with one exception: if the invoice is created before 2021-12-01, and this property is false, the invoice will be excluded from the report. For invoices created 2021-12-01 and later, this property will have no effect. |
| `invoices.credit` | `fortnox.api.invoices.credit` | `destructive` | The created credit invoice will be referenced in the property CreditInvoiceReference. |
| `invoices.get` | `fortnox.api.invoices.get` | `read` | Retrieve a single invoice. Use the Fortnox record identifier in the request. |
| `invoices.list` | `fortnox.api.invoices.list` | `read` | Retrieve a list of invoices. Use the Fortnox invoices resource in the request. |
| `invoices.markSent` | `fortnox.api.invoices.markSent` | `destructive` | Use this endpoint to set invoice as sent, without generating an invoice. |
| `invoices.markWarehouseReady` | `fortnox.api.invoices.markWarehouseReady` | `destructive` | Used for marking a document as ready in the warehouse module. DeliveryState needs to be set to &quot;delivery&quot;. |
| `invoices.sendElectronic` | `fortnox.api.invoices.sendElectronic` | `destructive` | Send an invoice as e-print. Use the Fortnox record identifier in the request. |
| `invoices.sendEmail` | `fortnox.api.invoices.sendEmail` | `destructive` | You can use the properties in the EmailInformation to customize the e-mail message on each invoice. |
| `invoices.update` | `fortnox.api.invoices.update` | `destructive` | Note that there are two approaches for updating the rows on an invoice. If RowId is not specified on any row, the rows will be mapped and updated in the order in which they are set in the array. All rows that should remain on the invoice needs to be provided. If RowId is specified on one or more rows the following goes: Corresponding row with that id will be updated. The rows without RowId will be interpreted as new rows. If a row should not be updated but remain on the invoice then specify only RowId like { "RowId": 123 }, otherwise it will be removed. Note that new RowIds are generated for all rows every time an invoice is updated. Note: The <b>EuQuarterlyReport</b> property will become obsolete at 2021-12-01. This property is currently used by the <b>Quarterly</b> report as one of the conditions that determine if an invoice should be included in the report or not. A new version of the <b>Quarterly</b> report is released at 2021-12-01. In the new report, this property will not be used when determining if an invoice should be included in the report or not, with one exception: if the invoice is created before 2021-12-01, and this property is false, the invoice will be excluded from the report. For invoices created 2021-12-01 and later, this property will have no effect. |
| `offers.cancel` | `fortnox.api.offers.cancel` | `destructive` | Cancels given offer. Use the Fortnox record identifier in the request. |
| `offers.create` | `fortnox.api.offers.create` | `destructive` | An endpoint for creating an offer. Should you have EasyVat enabled, it is mandatory to provide an account in the request should you use a custom VAT rate. This endpoint can produce errors, some of which may only be relevant for EasyVat. Refer to the table below. <table> <caption>Errors that can be raised by this endpoint.</caption> <tr> <th>Error Code</th> <th>HTTP Code</th> <th>Description</th> <th>Solution</th> </tr> <tr> <td>2004167</td> <td>400</td> <td>An account must be provided when using a custom VAT rate and EasyVat has been enabled.</td> <td>Supply each row which has a custom VAT rate with an account.</td> </tr> </table>. |
| `offers.createInvoice` | `fortnox.api.offers.createInvoice` | `destructive` | Create invoice out of given offer. Use the Fortnox record identifier in the request. |
| `offers.createOrder` | `fortnox.api.offers.createOrder` | `destructive` | Create order out of given offer. Use the Fortnox record identifier in the request. |
| `offers.get` | `fortnox.api.offers.get` | `read` | Retrieve a single offer. Use the Fortnox record identifier in the request. |
| `offers.list` | `fortnox.api.offers.list` | `read` | Retrieve a list of offers. Use the Fortnox offers resource in the request. |
| `offers.markSent` | `fortnox.api.offers.markSent` | `destructive` | Use this endpoint to set offer as sent, without generating an offer. |
| `offers.sendEmail` | `fortnox.api.offers.sendEmail` | `destructive` | You can use the properties in the EmailInformation to customize the e-mail message on each offer. |
| `offers.update` | `fortnox.api.offers.update` | `destructive` | Note that there are two approaches for updating the rows on an offer. If RowId is not specified on any row, the rows will be mapped and updated in the order in which they are set in the array. All rows that should remain on the offer needs to be provided. If RowId is specified on one or more rows the following goes: Corresponding row with that id will be updated. The rows without RowId will be interpreted as new rows. If a row should not be updated but remain on the offer then specify only RowId like { "RowId": 123 }, otherwise it will be removed. Note that new RowIds are generated for all rows every time an offer is updated. |
| `orders.cancel` | `fortnox.api.orders.cancel` | `destructive` | Cancels given order. Use the Fortnox record identifier in the request. |
| `orders.create` | `fortnox.api.orders.create` | `destructive` | An endpoint for creating an order. Should you have EasyVat enabled, it is mandatory to provide an account in the request should you use a custom VAT rate. This endpoint can produce errors, some of which may only be relevant for EasyVat. Refer to the table below. <table> <caption>Errors that can be raised by this endpoint.</caption> <tr> <th>Error Code</th> <th>HTTP Code</th> <th>Description</th> <th>Solution</th> </tr> <tr> <td>2004167</td> <td>400</td> <td>An account must be provided when using a custom VAT rate and EasyVat has been enabled.</td> <td>Supply each row which has a custom VAT rate with an account.</td> </tr> </table>. |
| `orders.createInvoice` | `fortnox.api.orders.createInvoice` | `destructive` | Create invoice out of given order. Use the Fortnox record identifier in the request. |
| `orders.get` | `fortnox.api.orders.get` | `read` | Retrieve a single order. Use the Fortnox record identifier in the request. |
| `orders.list` | `fortnox.api.orders.list` | `read` | Retrieve a list of orders. Use the Fortnox orders resource in the request. |
| `orders.markSent` | `fortnox.api.orders.markSent` | `destructive` | Use this endpoint to set order as sent, without generating an order. |
| `orders.sendEmail` | `fortnox.api.orders.sendEmail` | `destructive` | You can use the properties in the EmailInformation to customize the e-mail message on each order. |
| `orders.update` | `fortnox.api.orders.update` | `destructive` | Note that there are two approaches for updating the rows on an order. If RowId is not specified on any row, the rows will be mapped and updated in the order in which they are set in the array. All rows that should remain on the order needs to be provided. If RowId is specified on one or more rows the following goes: Corresponding row with that id will be updated. The rows without RowId will be interpreted as new rows. If a row should not be updated but remain on the order then specify only RowId like { "RowId": 123 }, otherwise it will be removed. Note that new RowIds are generated for all rows every time an order is updated. |
| `projects.create` | `fortnox.api.projects.create` | `write` | Create a project. Use the Fortnox projects resource in the request. |
| `projects.delete` | `fortnox.api.projects.delete` | `destructive` | Remove a project. Use the Fortnox record identifier in the request. |
| `projects.get` | `fortnox.api.projects.get` | `read` | Retrieve a single project. Use the Fortnox record identifier in the request. |
| `projects.list` | `fortnox.api.projects.list` | `read` | The project register can return a list of records or a single record. By specifying a ProjectNumber in the URL, a single record will be returned. If no ProjectNumber is provided, a list of records will be returned. |
| `projects.update` | `fortnox.api.projects.update` | `write` | Update a project. Use the Fortnox record identifier in the request. |
| `supplierInvoicePayments.bookkeep` | `fortnox.api.supplierInvoicePayments.bookkeep` | `destructive` | Update a supplier invoice payment. |
| `supplierInvoicePayments.create` | `fortnox.api.supplierInvoicePayments.create` | `destructive` | Create a supplier invoice payment. Use the Fortnox supplierInvoicePayments resource in the request. |
| `supplierInvoicePayments.delete` | `fortnox.api.supplierInvoicePayments.delete` | `destructive` | Delete a supplier invoice payment. |
| `supplierInvoicePayments.get` | `fortnox.api.supplierInvoicePayments.get` | `read` | Retrieve a supplier invoice payment. |
| `supplierInvoicePayments.list` | `fortnox.api.supplierInvoicePayments.list` | `read` | Get supplier invoice payments. |
| `supplierInvoicePayments.update` | `fortnox.api.supplierInvoicePayments.update` | `destructive` | Update a supplier invoice payment. Use the Fortnox record identifier in the request. |
| `supplierInvoices.addComment` | `fortnox.api.supplierInvoices.addComment` | `destructive` | Add a comment to a supplier invoice. Use the Fortnox record identifier in the request. |
| `supplierInvoices.approveBookkeeping` | `fortnox.api.supplierInvoices.approveBookkeeping` | `destructive` | Update a supplier invoice. |
| `supplierInvoices.approvePayment` | `fortnox.api.supplierInvoices.approvePayment` | `destructive` | Update a supplier invoice. |
| `supplierInvoices.bookkeep` | `fortnox.api.supplierInvoices.bookkeep` | `destructive` | Update a supplier invoice. |
| `supplierInvoices.cancel` | `fortnox.api.supplierInvoices.cancel` | `destructive` | Update a supplier invoice. |
| `supplierInvoices.create` | `fortnox.api.supplierInvoices.create` | `destructive` | Create a supplier invoice. Use the Fortnox supplierInvoices resource in the request. |
| `supplierInvoices.credit` | `fortnox.api.supplierInvoices.credit` | `destructive` | The created credit invoice will be referenced in the property CreditReference. |
| `supplierInvoices.deleteComment` | `fortnox.api.supplierInvoices.deleteComment` | `destructive` | Delete a comment from a supplier invoice. Use the Fortnox record identifier in the request. |
| `supplierInvoices.get` | `fortnox.api.supplierInvoices.get` | `read` | Retrieve a supplier invoice. |
| `supplierInvoices.list` | `fortnox.api.supplierInvoices.list` | `read` | Retrieve a list of supplier invoices. Use the Fortnox supplierInvoices resource in the request. |
| `supplierInvoices.listComments` | `fortnox.api.supplierInvoices.listComments` | `read` | Retrieve comments for a supplier invoice. |
| `supplierInvoices.update` | `fortnox.api.supplierInvoices.update` | `destructive` | Update a supplier invoice. Use the Fortnox record identifier in the request. |
| `suppliers.create` | `fortnox.api.suppliers.create` | `destructive` | Create a supplier. Use the Fortnox suppliers resource in the request. |
| `suppliers.get` | `fortnox.api.suppliers.get` | `read` | Retrieve a single supplier. Use the Fortnox record identifier in the request. |
| `suppliers.list` | `fortnox.api.suppliers.list` | `read` | The supplier register can return a list of records or a single record. By specifying a SupplierNumber in the URL, a single record will be returned. Not specifying a SupplierNumber will return a list of records. |
| `suppliers.update` | `fortnox.api.suppliers.update` | `destructive` | Update a supplier. Use the Fortnox record identifier in the request. |
| `units.create` | `fortnox.api.units.create` | `write` | Create a unit. Use the Fortnox units resource in the request. |
| `units.delete` | `fortnox.api.units.delete` | `destructive` | Remove a unit. Use the Fortnox record identifier in the request. |
| `units.get` | `fortnox.api.units.get` | `read` | Retrieve a single unit. Use the Fortnox record identifier in the request. |
| `units.list` | `fortnox.api.units.list` | `read` | The units register can return a list of records or a single record. By specifying a Code in the URL, a single record will be returned. Not specifying a Code will return a list of records. |
| `units.update` | `fortnox.api.units.update` | `write` | Update a unit. Use the Fortnox record identifier in the request. |
| `vouchers.create` | `fortnox.api.vouchers.create` | `destructive` | The created voucher will be returned if everything succeeded, if there were any problems an error will be returned. If no query param is used the voucher will be created in the preselected financial year. Go to the financialyears endpoint to read on how to retreive the Financial year id. |
| `vouchers.get` | `fortnox.api.vouchers.get` | `read` | Retrieve a list of vouchers for a specific series. Use the Fortnox record identifier in the request. |
| `vouchers.list` | `fortnox.api.vouchers.list` | `read` | Note that vouchers have two keys, one for voucher series and one for voucher number. The financial year is also specified for each voucher, this is due to the same voucher series and number is used each year. To get a unique voucher you need the voucher series, the voucher number and the financial year. These properties will always be returned where ever vouchers is used. |

## Auth

Auth: OAuth 2.0. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/fortnox

## License

Apache-2.0
