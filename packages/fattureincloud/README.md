# @corsair-dev/fattureincloud

Manage invoices, e-invoices, expenses, receipts, clients, suppliers, products, payments and taxes in Fatture in Cloud, and get signed events.

## Install

```bash
pnpm add @corsair-dev/fattureincloud
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `archive.create` | `fattureincloud.api.archive.create` | `write` | Add a document to the archive. Upload its file with archive.uploadAttachment first. |
| `archive.delete` | `fattureincloud.api.archive.delete` | `destructive` | Delete an archive document and its file. |
| `archive.get` | `fattureincloud.api.archive.get` | `read` | Read one archive document with a temporary link to its file. |
| `archive.list` | `fattureincloud.api.archive.list` | `read` | List documents in the archive. Raise page up to last_page. |
| `archive.update` | `fattureincloud.api.archive.update` | `write` | Edit an archive document. Read it first and send the whole record: Fatture in Cloud does not say what happens to fields you leave out. |
| `archive.uploadAttachment` | `fattureincloud.api.archive.uploadAttachment` | `write` | Upload a file up to 25 MB (PNG, JPG, GIF, PDF, ZIP, XLS, XLSX, DOC or DOCX). It is attached once you pass the returned attachment_token to archive.create or archive.update. |
| `bin.deleteIssuedDocument` | `fattureincloud.api.bin.deleteIssuedDocument` | `destructive` | Delete a document from the bin for good. It cannot be recovered. |
| `bin.deleteReceivedDocument` | `fattureincloud.api.bin.deleteReceivedDocument` | `destructive` | Delete a document from the bin for good. It cannot be recovered. |
| `bin.getIssuedDocument` | `fattureincloud.api.bin.getIssuedDocument` | `read` | Read an issued document in the bin. |
| `bin.getReceivedDocument` | `fattureincloud.api.bin.getReceivedDocument` | `read` | Read a received document in the bin. |
| `bin.listIssuedDocuments` | `fattureincloud.api.bin.listIssuedDocuments` | `read` | List issued documents in the bin. |
| `bin.listReceivedDocuments` | `fattureincloud.api.bin.listReceivedDocuments` | `read` | List received documents in the bin. |
| `bin.recoverIssuedDocument` | `fattureincloud.api.bin.recoverIssuedDocument` | `write` | Move an issued document out of the bin. |
| `bin.recoverReceivedDocument` | `fattureincloud.api.bin.recoverReceivedDocument` | `write` | Move a received document out of the bin. |
| `cashbook.create` | `fattureincloud.api.cashbook.create` | `write` | Record money in or out in the cashbook. No money moves. |
| `cashbook.delete` | `fattureincloud.api.cashbook.delete` | `destructive` | Delete a cashbook entry. |
| `cashbook.get` | `fattureincloud.api.cashbook.get` | `read` | Read one cashbook entry. |
| `cashbook.list` | `fattureincloud.api.cashbook.list` | `read` | List money in and out between two dates. |
| `cashbook.update` | `fattureincloud.api.cashbook.update` | `write` | Edit a cashbook entry. Read it first and send the whole record: Fatture in Cloud does not say what happens to fields you leave out. |
| `clients.create` | `fattureincloud.api.clients.create` | `write` | Add a client. |
| `clients.delete` | `fattureincloud.api.clients.delete` | `destructive` | Delete a client. |
| `clients.get` | `fattureincloud.api.clients.get` | `read` | Read one client with its tax, address and payment details. |
| `clients.getCreateInfo` | `fattureincloud.api.clients.getCreateInfo` | `read` | Read the lists and defaults you need before you add a client. |
| `clients.list` | `fattureincloud.api.clients.list` | `read` | List clients. Filter with q, for example "name contains 'Rossi'". Raise page up to last_page. |
| `clients.update` | `fattureincloud.api.clients.update` | `write` | Edit a client. Read it first and send the whole record: Fatture in Cloud does not say what happens to fields you leave out. |
| `company.get` | `fattureincloud.api.company.get` | `read` | Read the plan, limits, functions and access level of a company. |
| `company.getPlanUsage` | `fattureincloud.api.company.getPlanUsage` | `read` | Count how many clients, suppliers, products or documents a company has used from its plan limit. |
| `company.getTaxProfile` | `fattureincloud.api.company.getTaxProfile` | `read` | Read the tax profile of a company: activity, regime and default VAT settings. |
| `eInvoices.getRejectionReason` | `fattureincloud.api.eInvoices.getRejectionReason` | `read` | Read why the Italian tax authority (SDI) rejected an e-invoice, and how to fix it. |
| `eInvoices.getXml` | `fattureincloud.api.eInvoices.getXml` | `read` | Download the XML of an e-invoice as a file. Set include_attachment to keep the attached files inside it. |
| `eInvoices.send` | `fattureincloud.api.eInvoices.send` | `destructive` | Send an e-invoice to the Italian tax authority (SDI). It cannot be taken back. Check it with eInvoices.verifyXml first, or set dry_run to test without sending. |
| `eInvoices.verifyXml` | `fattureincloud.api.eInvoices.verifyXml` | `read` | Check that the XML of an e-invoice is complete and valid before you send it. |
| `emails.list` | `fattureincloud.api.emails.list` | `read` | List the emails the account sent, with their delivery state. Raise page up to last_page. |
| `f24.create` | `fattureincloud.api.f24.create` | `write` | Record an F24 tax payment in the account. No money moves. |
| `f24.delete` | `fattureincloud.api.f24.delete` | `destructive` | Delete an F24 tax payment. |
| `f24.deleteAttachment` | `fattureincloud.api.f24.deleteAttachment` | `destructive` | Delete the file attached to an F24 tax payment. |
| `f24.get` | `fattureincloud.api.f24.get` | `read` | Read one F24 tax payment. |
| `f24.list` | `fattureincloud.api.f24.list` | `read` | List F24 tax payments. Raise page up to last_page. |
| `f24.update` | `fattureincloud.api.f24.update` | `write` | Edit an F24 tax payment. Read it first and send the whole record: Fatture in Cloud does not say what happens to fields you leave out. |
| `f24.uploadAttachment` | `fattureincloud.api.f24.uploadAttachment` | `write` | Upload a file up to 25 MB (PNG, JPG, GIF, PDF, ZIP, XLS, XLSX, DOC or DOCX). It is attached once you pass the returned attachment_token to f24.create or f24.update. |
| `info.listArchiveCategories` | `fattureincloud.api.info.listArchiveCategories` | `read` | List the archive categories of a company. |
| `info.listCities` | `fattureincloud.api.info.listCities` | `read` | Find Italian cities and provinces by name or postal code. |
| `info.listCostCenters` | `fattureincloud.api.info.listCostCenters` | `read` | List the cost centers of a company. |
| `info.listCountries` | `fattureincloud.api.info.listCountries` | `read` | List the country names other operations accept. |
| `info.listCurrencies` | `fattureincloud.api.info.listCurrencies` | `read` | List currencies with their exchange rates. |
| `info.listDefaultTemplates` | `fattureincloud.api.info.listDefaultTemplates` | `read` | List the standard document templates. |
| `info.listDeliveryNoteReasons` | `fattureincloud.api.info.listDeliveryNoteReasons` | `read` | List the usual reasons for a delivery note. |
| `info.listDetailedCountries` | `fattureincloud.api.info.listDetailedCountries` | `read` | List countries with their ISO and tax codes. |
| `info.listExpenseCategories` | `fattureincloud.api.info.listExpenseCategories` | `read` | List the expense categories of a company. |
| `info.listLanguages` | `fattureincloud.api.info.listLanguages` | `read` | List the languages a document can use. |
| `info.listMeasures` | `fattureincloud.api.info.listMeasures` | `read` | List the units of measure you can put on an item. |
| `info.listProductCategories` | `fattureincloud.api.info.listProductCategories` | `read` | List the product categories of a company. |
| `info.listRevenueCenters` | `fattureincloud.api.info.listRevenueCenters` | `read` | List the revenue centers of a company. |
| `issuedDocuments.create` | `fattureincloud.api.issuedDocuments.create` | `write` | Create an invoice, quote, order, credit note or other document in the account. It is not emailed or sent to the tax authority. To turn a document into another and keep the original, or to join documents, pass the full reply of issuedDocuments.previewTransform or previewJoin. Without keep_copy the original can go, so that needs issuedDocuments.transform. |
| `issuedDocuments.delete` | `fattureincloud.api.issuedDocuments.delete` | `destructive` | Move an issued document to the bin. bin.recoverIssuedDocument can bring it back. |
| `issuedDocuments.deleteAttachment` | `fattureincloud.api.issuedDocuments.deleteAttachment` | `destructive` | Delete the file attached to an issued document. |
| `issuedDocuments.get` | `fattureincloud.api.issuedDocuments.get` | `read` | Read one issued document. Set fieldset to detailed for items and payments. |
| `issuedDocuments.getCreateInfo` | `fattureincloud.api.issuedDocuments.getCreateInfo` | `read` | Read the numbering, templates, VAT types and payment methods you need before you create a document of this type. |
| `issuedDocuments.getEmail` | `fattureincloud.api.issuedDocuments.getEmail` | `read` | Read the ready-made email for a document: recipient, senders, subject and text. |
| `issuedDocuments.list` | `fattureincloud.api.issuedDocuments.list` | `read` | List documents of one type, such as invoices, quotes, orders or credit notes. Filter with q, for example "date > '2026-01-01'". Raise page up to last_page. |
| `issuedDocuments.previewJoin` | `fattureincloud.api.issuedDocuments.previewJoin` | `read` | Prepare one invoice from several quotes, orders, work reports or delivery notes. Nothing is saved: pass the reply unchanged to issuedDocuments.create. |
| `issuedDocuments.previewTotals` | `fattureincloud.api.issuedDocuments.previewTotals` | `read` | Work out the totals of a document you have not saved. Use it before issuedDocuments.create so the payments match. |
| `issuedDocuments.previewTransform` | `fattureincloud.api.issuedDocuments.previewTransform` | `read` | Prepare a new document from an existing one, such as an invoice from a quote. Nothing is saved. Set transform_keep_copy to 1 to keep the original, and pass the full reply to issuedDocuments.create. Otherwise pass it to issuedDocuments.transform. |
| `issuedDocuments.previewUpdatedTotals` | `fattureincloud.api.issuedDocuments.previewUpdatedTotals` | `read` | Work out the totals a saved document would have with your changes. Nothing is saved. |
| `issuedDocuments.sendEmail` | `fattureincloud.api.issuedDocuments.sendEmail` | `destructive` | Email a document to the recipients. Take the sender and text from issuedDocuments.getEmail. |
| `issuedDocuments.transform` | `fattureincloud.api.issuedDocuments.transform` | `destructive` | Turn a document into another without keeping a copy of the original, such as a quote into an invoice. Pass the full reply of issuedDocuments.previewTransform. Fatture in Cloud does not say whether the original goes to the bin or for good. |
| `issuedDocuments.update` | `fattureincloud.api.issuedDocuments.update` | `destructive` | Change an issued document. The items and payments you send replace the saved ones. Read it first and send the whole record: Fatture in Cloud does not say what happens to fields you leave out. |
| `issuedDocuments.uploadAttachment` | `fattureincloud.api.issuedDocuments.uploadAttachment` | `write` | Upload a file up to 25 MB (PNG, JPG, GIF, PDF, ZIP, XLS, XLSX, DOC or DOCX). It is attached once you pass the returned attachment_token to issuedDocuments.create or issuedDocuments.update. |
| `paymentAccounts.create` | `fattureincloud.api.paymentAccounts.create` | `write` | Add a payment account. |
| `paymentAccounts.delete` | `fattureincloud.api.paymentAccounts.delete` | `destructive` | Delete a payment account. |
| `paymentAccounts.get` | `fattureincloud.api.paymentAccounts.get` | `read` | Read one payment account. |
| `paymentAccounts.list` | `fattureincloud.api.paymentAccounts.list` | `read` | List the payment accounts of a company. |
| `paymentAccounts.update` | `fattureincloud.api.paymentAccounts.update` | `write` | Edit a payment account. New documents use the change. Read it first and send the whole record: Fatture in Cloud does not say what happens to fields you leave out. |
| `paymentMethods.create` | `fattureincloud.api.paymentMethods.create` | `write` | Add a payment method. |
| `paymentMethods.delete` | `fattureincloud.api.paymentMethods.delete` | `destructive` | Delete a payment method. |
| `paymentMethods.get` | `fattureincloud.api.paymentMethods.get` | `read` | Read one payment method. |
| `paymentMethods.list` | `fattureincloud.api.paymentMethods.list` | `read` | List the payment methods of a company. |
| `paymentMethods.update` | `fattureincloud.api.paymentMethods.update` | `write` | Edit a payment method. New documents use the change. Read it first and send the whole record: Fatture in Cloud does not say what happens to fields you leave out. |
| `priceLists.list` | `fattureincloud.api.priceLists.list` | `read` | List the price lists of a company. |
| `priceLists.listItems` | `fattureincloud.api.priceLists.listItems` | `read` | List the products and prices in a price list. |
| `products.create` | `fattureincloud.api.products.create` | `write` | Add a product. |
| `products.delete` | `fattureincloud.api.products.delete` | `destructive` | Delete a product. |
| `products.get` | `fattureincloud.api.products.get` | `read` | Read one product with its prices, VAT type and stock. |
| `products.list` | `fattureincloud.api.products.list` | `read` | List products. Filter with q, for example "code = 'A1'". Raise page up to last_page. |
| `products.update` | `fattureincloud.api.products.update` | `write` | Edit a product. Read it first and send the whole record: Fatture in Cloud does not say what happens to fields you leave out. |
| `receipts.create` | `fattureincloud.api.receipts.create` | `write` | Record a receipt or the till total of a day. |
| `receipts.delete` | `fattureincloud.api.receipts.delete` | `destructive` | Delete a receipt. |
| `receipts.get` | `fattureincloud.api.receipts.get` | `read` | Read one receipt with its items. |
| `receipts.getCreateInfo` | `fattureincloud.api.receipts.getCreateInfo` | `read` | Read the numbering, categories and accounts you need before you record a receipt. |
| `receipts.getMonthlyTotals` | `fattureincloud.api.receipts.getMonthlyTotals` | `read` | Read the receipt totals of each month of a year. |
| `receipts.list` | `fattureincloud.api.receipts.list` | `read` | List receipts and till totals. Raise page up to last_page. |
| `receipts.update` | `fattureincloud.api.receipts.update` | `destructive` | Change a receipt. The items you send replace the saved ones. Read it first and send the whole record: Fatture in Cloud does not say what happens to fields you leave out. |
| `receivedDocuments.create` | `fattureincloud.api.receivedDocuments.create` | `write` | Record an expense, supplier credit note or delivery note you received. |
| `receivedDocuments.delete` | `fattureincloud.api.receivedDocuments.delete` | `destructive` | Move a received document to the bin. bin.recoverReceivedDocument can bring it back. |
| `receivedDocuments.deleteAttachment` | `fattureincloud.api.receivedDocuments.deleteAttachment` | `destructive` | Delete the file attached to a received document. |
| `receivedDocuments.get` | `fattureincloud.api.receivedDocuments.get` | `read` | Read one received document. Set fieldset to detailed for items and payments. |
| `receivedDocuments.getCreateInfo` | `fattureincloud.api.receivedDocuments.getCreateInfo` | `read` | Read the categories, accounts and VAT types you need before you record a document of this type. |
| `receivedDocuments.getPending` | `fattureincloud.api.receivedDocuments.getPending` | `read` | Read one document that is waiting to be recorded. |
| `receivedDocuments.list` | `fattureincloud.api.receivedDocuments.list` | `read` | List expenses, supplier credit notes or delivery notes you received. Filter with q, for example "date > '2026-01-01'". Raise page up to last_page. |
| `receivedDocuments.listPending` | `fattureincloud.api.receivedDocuments.listPending` | `read` | List documents that arrived but are not recorded yet, by where they came from: agyo for e-invoices, mail or browser. Raise page up to last_page. |
| `receivedDocuments.previewTotals` | `fattureincloud.api.receivedDocuments.previewTotals` | `read` | Work out the totals of a received document you have not saved. |
| `receivedDocuments.previewUpdatedTotals` | `fattureincloud.api.receivedDocuments.previewUpdatedTotals` | `read` | Work out the totals a saved received document would have with your changes. Nothing is saved. |
| `receivedDocuments.update` | `fattureincloud.api.receivedDocuments.update` | `destructive` | Change a received document. The items and payments you send replace the saved ones. Read it first and send the whole record: Fatture in Cloud does not say what happens to fields you leave out. |
| `receivedDocuments.uploadAttachment` | `fattureincloud.api.receivedDocuments.uploadAttachment` | `write` | Upload a file up to 25 MB (PNG, JPG, GIF, PDF, ZIP, XLS, XLSX, DOC or DOCX). It is attached once you pass the returned attachment_token to receivedDocuments.create or receivedDocuments.update. |
| `subscriptions.create` | `fattureincloud.api.subscriptions.create` | `destructive` | Send signed notices about changes in a company to an https address. They carry IDs only. Fatture in Cloud first sends a GET request with a challenge that this address must answer. |
| `subscriptions.delete` | `fattureincloud.api.subscriptions.delete` | `destructive` | Delete a webhook subscription, so its address stops getting notices. |
| `subscriptions.get` | `fattureincloud.api.subscriptions.get` | `read` | Read one webhook subscription. |
| `subscriptions.list` | `fattureincloud.api.subscriptions.list` | `read` | List webhook subscriptions made by this app. |
| `subscriptions.update` | `fattureincloud.api.subscriptions.update` | `destructive` | Change the address or event types of a webhook subscription. The types you send replace the saved ones. Fatture in Cloud first sends a GET request with a challenge that this address must answer. |
| `subscriptions.verify` | `fattureincloud.api.subscriptions.verify` | `destructive` | Ask Fatture in Cloud to send the challenge again, so an unverified webhook subscription can start. |
| `suppliers.create` | `fattureincloud.api.suppliers.create` | `write` | Add a supplier. |
| `suppliers.delete` | `fattureincloud.api.suppliers.delete` | `destructive` | Delete a supplier. |
| `suppliers.get` | `fattureincloud.api.suppliers.get` | `read` | Read one supplier with its tax, address and payment details. |
| `suppliers.list` | `fattureincloud.api.suppliers.list` | `read` | List suppliers. Filter with q, for example "name contains 'Rossi'". Raise page up to last_page. |
| `suppliers.update` | `fattureincloud.api.suppliers.update` | `write` | Edit a supplier. Read it first and send the whole record: Fatture in Cloud does not say what happens to fields you leave out. |
| `templates.get` | `fattureincloud.api.templates.get` | `read` | Read one template. |
| `templates.list` | `fattureincloud.api.templates.list` | `read` | List the standard and own templates of a company. |
| `user.get` | `fattureincloud.api.user.get` | `read` | Read the signed-in user. |
| `user.listCompanies` | `fattureincloud.api.user.listCompanies` | `read` | List the companies the signed-in user can open. Every other operation needs a company_id from here. |
| `vatTypes.create` | `fattureincloud.api.vatTypes.create` | `write` | Add a VAT type. |
| `vatTypes.delete` | `fattureincloud.api.vatTypes.delete` | `destructive` | Delete a VAT type. |
| `vatTypes.get` | `fattureincloud.api.vatTypes.get` | `read` | Read one VAT type. |
| `vatTypes.list` | `fattureincloud.api.vatTypes.list` | `read` | List the VAT types of a company. |
| `vatTypes.update` | `fattureincloud.api.vatTypes.update` | `write` | Edit a VAT type. New documents use the change. Read it first and send the whole record: Fatture in Cloud does not say what happens to fields you leave out. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 78 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/fattureincloud

## License

Apache-2.0
