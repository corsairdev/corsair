# @corsair-dev/evoliz

Do French invoicing and bookkeeping in Evoliz: clients, quotes, orders, invoices, credit notes, payments, reminders, suppliers, purchases, articles, banks, journals and electronic invoices.

## Install

```bash
pnpm add @corsair-dev/evoliz
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.create` | `evoliz.api.accounts.create` | `write` | Create an accounting account. |
| `accounts.delete` | `evoliz.api.accounts.delete` | `destructive` | Delete an accounting account. |
| `accounts.get` | `evoliz.api.accounts.get` | `read` | Get one accounting account. |
| `accounts.list` | `evoliz.api.accounts.list` | `read` | List accounting accounts. |
| `accounts.update` | `evoliz.api.accounts.update` | `write` | Change an accounting account. |
| `advances.addPayment` | `evoliz.api.advances.addPayment` | `write` | Record a payment you received on an advance. |
| `advances.credit` | `evoliz.api.advances.credit` | `destructive` | Cancel a whole advance with a credit note. transmit true sends it to the approved platform (Plateforme Agréée) and so to the buyer. Evoliz refuses when there are payments on it. A full credit note also marks the advance as deleted. Read transmission in the reply: when it failed, the document is final all the same. Use credits.transmit then, and do not credit again. |
| `advances.get` | `evoliz.api.advances.get` | `read` | Get one advance with its lines. |
| `advances.list` | `evoliz.api.advances.list` | `read` | List advances. Without period you only get the default period of the account: use period custom with date_min and date_max for anything else. |
| `advances.listElectronicAddresses` | `evoliz.api.advances.listElectronicAddresses` | `read` | List the electronic addresses the buyer of a definitive advance can receive it at. skip true means that none is needed. |
| `advances.listPayments` | `evoliz.api.advances.listPayments` | `read` | List the payments on an advance. |
| `advances.setElectronicAddress` | `evoliz.api.advances.setElectronicAddress` | `destructive` | Choose the electronic address an advance goes to. advances.transmit sends it. |
| `advances.transmit` | `evoliz.api.advances.transmit` | `destructive` | Send a definitive advance to the approved platform (Plateforme Agréée), which passes it to the buyer. already_emitted means that this was done before. It goes to the electronic address under addressing in advances.get, or else to the default one of the client. |
| `analyticAxes.get` | `evoliz.api.analyticAxes.get` | `read` | Get one analytic axis. |
| `analyticAxes.list` | `evoliz.api.analyticAxes.list` | `read` | List analytic axes. |
| `articles.create` | `evoliz.api.articles.create` | `write` | Create an article. |
| `articles.createMany` | `evoliz.api.articles.createMany` | `write` | Create up to 100 articles at once, each on its own. results in the reply says which were created and which were refused; do not send the created ones again. |
| `articles.get` | `evoliz.api.articles.get` | `read` | Get one article. |
| `articles.list` | `evoliz.api.articles.list` | `read` | List articles. |
| `articles.update` | `evoliz.api.articles.update` | `write` | Change an article. A new price counts for documents made from now on. |
| `banks.create` | `evoliz.api.banks.create` | `destructive` | Add a bank account of the company. Clients can see its details on documents. The first one becomes the main account. |
| `banks.get` | `evoliz.api.banks.get` | `read` | Get one bank account of the company. |
| `banks.getItem` | `evoliz.api.banks.getItem` | `read` | Get one line of a bank statement. |
| `banks.list` | `evoliz.api.banks.list` | `read` | List the bank accounts of the company. |
| `banks.listItems` | `evoliz.api.banks.listItems` | `read` | List the lines of bank statements. Without period you only get the default period of the account: use period custom with date_min and date_max for anything else. |
| `banks.setItemLocked` | `evoliz.api.banks.setItemLocked` | `destructive` | Lock a line of a bank statement in the books, or unlock it. |
| `banks.update` | `evoliz.api.banks.update` | `destructive` | Change a bank account of the company. Clients can see its details on documents and pay to it. |
| `cashRegisters.addEntry` | `evoliz.api.cashRegisters.addEntry` | `destructive` | Add the entry of a day to a cash register. Evoliz has no call to change or delete it. |
| `cashRegisters.get` | `evoliz.api.cashRegisters.get` | `read` | Get one cash register. |
| `cashRegisters.getEntry` | `evoliz.api.cashRegisters.getEntry` | `read` | Get one entry of a cash register. |
| `cashRegisters.list` | `evoliz.api.cashRegisters.list` | `read` | List cash registers. |
| `cashRegisters.listEntries` | `evoliz.api.cashRegisters.listEntries` | `read` | List the entries of a cash register. Without period you only get the default period of the account. |
| `clientAddresses.create` | `evoliz.api.clientAddresses.create` | `write` | Create an address of a client. |
| `clientAddresses.get` | `evoliz.api.clientAddresses.get` | `read` | Get one address of a client. |
| `clientAddresses.list` | `evoliz.api.clientAddresses.list` | `read` | List the addresses of clients. |
| `clientAddresses.update` | `evoliz.api.clientAddresses.update` | `write` | Change an address of a client. |
| `clientContacts.create` | `evoliz.api.clientContacts.create` | `write` | Create a contact for a client. The consent to marketing is recorded as "without"; clientContacts.setConsent changes it. |
| `clientContacts.get` | `evoliz.api.clientContacts.get` | `read` | Get one contact of a client. |
| `clientContacts.list` | `evoliz.api.clientContacts.list` | `read` | List the contacts of clients. |
| `clientContacts.setConsent` | `evoliz.api.clientContacts.setConsent` | `destructive` | Record whether a contact of a client agreed to marketing. Record only what the person said. |
| `clientContacts.update` | `evoliz.api.clientContacts.update` | `write` | Change a contact of a client. |
| `clients.create` | `evoliz.api.clients.create` | `write` | Create a client. A French business needs business_number, business_identification_number and vat_number before it can be invoiced. clients.setBilling adds bank details. |
| `clients.createMany` | `evoliz.api.clients.createMany` | `write` | Create up to 100 clients at once, each on its own. results in the reply says which were created and which were refused; do not send the created ones again. |
| `clients.get` | `evoliz.api.clients.get` | `read` | Get one client. |
| `clients.list` | `evoliz.api.clients.list` | `read` | List clients. |
| `clients.setBilling` | `evoliz.api.clients.setBilling` | `destructive` | Change the bank details of a client or the electronic address their invoices go to. |
| `clients.update` | `evoliz.api.clients.update` | `write` | Change the details of a client. With enabled false no new documents can be made for them. |
| `companies.get` | `evoliz.api.companies.get` | `read` | Get one company. |
| `companies.list` | `evoliz.api.companies.list` | `read` | List the companies you can work on. |
| `credits.create` | `evoliz.api.credits.create` | `write` | Create a draft credit note. Give amounts above 0, Evoliz turns them around. |
| `credits.delete` | `evoliz.api.credits.delete` | `destructive` | Delete a draft credit note. |
| `credits.finalize` | `evoliz.api.credits.finalize` | `destructive` | Make a draft credit note definitive. It gets its number and can no longer be changed. transmit true sends it to the approved platform (Plateforme Agréée) and so to the buyer. Read transmission in the reply: when it failed, the document is final all the same. Use credits.transmit then, and do not finalize again. |
| `credits.get` | `evoliz.api.credits.get` | `read` | Get one credit note with its lines. |
| `credits.list` | `evoliz.api.credits.list` | `read` | List credit notes. Without period you only get the default period of the account: use period custom with date_min and date_max for anything else. |
| `credits.listElectronicAddresses` | `evoliz.api.credits.listElectronicAddresses` | `read` | List the electronic addresses the buyer of a definitive credit note can receive it at. skip true means that none is needed. |
| `credits.replace` | `evoliz.api.credits.replace` | `destructive` | Replace a draft credit note. Send every value you want to keep: what you send takes the place of the whole document, lines included. From the get: a line takes unit_price_vat_exclude as unit_price, with prices_include_vat false, vat as vat_rate and total.rebate as rebate. A rebate is its percent as text, such as "10%", or else amount_vat_exclude. total.rebate is global_rebate, analytic.id is analyticid, client.contact.contactid is contactid, client.delivery_address.delivery_addressid is delivery_addressid. The get does not show include_sale_general_conditions: without include_sale_general_conditions the general conditions (CGV) drop off the PDF. business_process is its label. With electronic invoicing on, business_process has to be sent again. Amounts of a credit note come back below 0: send them above 0, Evoliz turns them around. Evoliz takes only article lines here, so replacing would drop text and subtotal lines: to keep them, make a new draft with credits.create and delete this one. |
| `credits.sendByEmail` | `evoliz.api.credits.sendByEmail` | `destructive` | Email a link to the credit note to people. Without attachment, the PDF is attached or not as the email settings of Evoliz say, and the same goes for its view and download links. |
| `credits.setElectronicAddress` | `evoliz.api.credits.setElectronicAddress` | `destructive` | Choose the electronic address a credit note goes to. credits.transmit sends it. |
| `credits.setTemplate` | `evoliz.api.credits.setTemplate` | `write` | Change the layout template of a credit note. Nothing else is changed. |
| `credits.transmit` | `evoliz.api.credits.transmit` | `destructive` | Send a definitive credit note to the approved platform (Plateforme Agréée), which passes it to the buyer. already_emitted means that this was done before. It goes to the electronic address under addressing in credits.get, or else to the default one of the client. |
| `deliveries.create` | `evoliz.api.deliveries.create` | `write` | Create a draft delivery note. |
| `deliveries.delete` | `evoliz.api.deliveries.delete` | `destructive` | Delete a draft delivery note. |
| `deliveries.get` | `evoliz.api.deliveries.get` | `read` | Get one delivery note with its lines. |
| `deliveries.invoice` | `evoliz.api.deliveries.invoice` | `write` | Make a draft invoice of a delivery note. |
| `deliveries.list` | `evoliz.api.deliveries.list` | `read` | List delivery notes. Without period you only get the default period of the account: use period custom with date_min and date_max for anything else. |
| `deliveries.replace` | `evoliz.api.deliveries.replace` | `destructive` | Replace a delivery note. Send every value you want to keep: what you send takes the place of the whole document, lines included. From the get: a line takes unit_price_vat_exclude as unit_price, with prices_include_vat false. analytic.id is analyticid, client.contact.contactid is contactid, client.delivery_address.delivery_addressid is delivery_addressid, total.number_packages is number_packages, shipping is shipping_info. The get does not show prices_include_vat, business_process or include_sale_general_conditions: without include_sale_general_conditions the general conditions (CGV) drop off the PDF. Left out, business_process stays as it is. Send the text lines too. Evoliz takes no subtotal lines here, so a note loses the ones it has. |
| `deliveries.sendByEmail` | `evoliz.api.deliveries.sendByEmail` | `destructive` | Email a link to the delivery note to people. Without attachment, the PDF is attached or not as the email settings of Evoliz say, and the same goes for its view and download links. |
| `deliveries.setTemplate` | `evoliz.api.deliveries.setTemplate` | `write` | Change the layout template of a delivery note. Nothing else is changed. Nothing is sent, although the address of this call ends in send. |
| `documentTemplates.get` | `evoliz.api.documentTemplates.get` | `read` | Get one layout template. |
| `documentTemplates.list` | `evoliz.api.documentTemplates.list` | `read` | List layout templates. |
| `events.get` | `evoliz.api.events.get` | `read` | Get one event of a document. |
| `events.list` | `evoliz.api.events.list` | `read` | List what happened to documents. Without period you only get the default period of the account: use period custom with date_min and date_max for anything else. |
| `files.addAttachment` | `evoliz.api.files.addAttachment` | `write` | Attach a file to a purchase, quote, invoice or client. |
| `files.getAttachment` | `evoliz.api.files.getAttachment` | `read` | Get one attachment. |
| `files.getDocument` | `evoliz.api.files.getDocument` | `read` | Get the accounting file of a document. |
| `files.listAttachments` | `evoliz.api.files.listAttachments` | `read` | List the attachments of a purchase, quote, invoice or client. |
| `files.listLinked` | `evoliz.api.files.listLinked` | `read` | List the documents that belong to a document, such as the invoice of a quote. |
| `inbox.list` | `evoliz.api.inbox.list` | `read` | List documents in the reception box, where invoices of suppliers arrive. |
| `inbox.listMine` | `evoliz.api.inbox.listMine` | `read` | List your own documents in the reception box. |
| `inbox.refuse` | `evoliz.api.inbox.refuse` | `destructive` | Refuse a document that came through the approved platform (Plateforme Agréée). The supplier is told, and it cannot be taken back. |
| `inbox.upload` | `evoliz.api.inbox.upload` | `write` | Put files with invoices of suppliers in the reception box. |
| `integrations.getInqom` | `evoliz.api.integrations.getInqom` | `read` | Get how Evoliz is connected to Inqom. |
| `invoices.addBonusPayment` | `evoliz.api.invoices.addBonusPayment` | `write` | Record the payment of a bonus (prime) on an invoice. |
| `invoices.addItems` | `evoliz.api.invoices.addItems` | `write` | Add lines to a draft progress invoice. |
| `invoices.addPayment` | `evoliz.api.invoices.addPayment` | `write` | Record a payment you received on an invoice, or settle it with a credit note: paytypeid 13 with creditid and no amount. |
| `invoices.create` | `evoliz.api.invoices.create` | `write` | Create a draft invoice. invoices.finalize makes it definitive. |
| `invoices.credit` | `evoliz.api.invoices.credit` | `destructive` | Cancel a whole invoice with a definitive credit note. transmit true sends it to the approved platform (Plateforme Agréée) and so to the buyer. Evoliz refuses when there are payments on it. A full credit note also marks the invoice as deleted. For a paid invoice use credits.create with invoice_ref and invoice_ref_date. Read transmission in the reply: when it failed, the document is final all the same. Use credits.transmit then, and do not credit again. |
| `invoices.creditPart` | `evoliz.api.invoices.creditPart` | `write` | Make a draft credit note for a part of an invoice. Give amounts above 0, Evoliz turns them around. |
| `invoices.delete` | `evoliz.api.invoices.delete` | `destructive` | Delete a draft invoice. |
| `invoices.deleteItem` | `evoliz.api.invoices.deleteItem` | `destructive` | Delete a line that was added to a draft progress invoice. |
| `invoices.finalize` | `evoliz.api.invoices.finalize` | `destructive` | Make a draft invoice definitive. It gets its number and can no longer be changed or deleted, only corrected with a credit note. transmit true sends it to the approved platform (Plateforme Agréée) and so to the buyer. auto_recovery_enabled true lets Evoliz send reminders to the client by itself. Read transmission in the reply: when it failed, the document is final all the same. Use invoices.transmit then, and do not finalize again. |
| `invoices.get` | `evoliz.api.invoices.get` | `read` | Get one invoice with its lines. |
| `invoices.list` | `evoliz.api.invoices.list` | `read` | List invoices. Without period you only get the default period of the account: use period custom with date_min and date_max for anything else. |
| `invoices.listBonusPayments` | `evoliz.api.invoices.listBonusPayments` | `read` | List the payments of bonuses (primes) on an invoice. |
| `invoices.listElectronicAddresses` | `evoliz.api.invoices.listElectronicAddresses` | `read` | List the electronic addresses the buyer of a definitive invoice can receive it at. skip true means that none is needed. |
| `invoices.listPayments` | `evoliz.api.invoices.listPayments` | `read` | List the payments on an invoice. |
| `invoices.replace` | `evoliz.api.invoices.replace` | `destructive` | Replace a draft invoice. Send every value you want to keep: what you send takes the place of the whole document, lines included. Another client also changes the electronic address. From the get: a line takes unit_price_vat_exclude as unit_price, with prices_include_vat false, vat as vat_rate and total.rebate as rebate. A rebate is its percent as text, such as "10%", or else amount_vat_exclude. total.rebate is global_rebate, analytic.id is analyticid, client.contact.contactid is contactid, client.delivery_address.delivery_addressid is delivery_addressid. The get does not show include_sale_general_conditions: without include_sale_general_conditions the general conditions (CGV) drop off the PDF. business_process is its label. With electronic invoicing on, business_process has to be sent again. Send the text and subtotal lines too. For a progress invoice use invoices.updateProgress. |
| `invoices.sendByEmail` | `evoliz.api.invoices.sendByEmail` | `destructive` | Email a link to the invoice to people. Without attachment, the PDF is attached or not as the email settings of Evoliz say, and the same goes for its view and download links. |
| `invoices.setElectronicAddress` | `evoliz.api.invoices.setElectronicAddress` | `destructive` | Choose the electronic address an invoice goes to. invoices.transmit sends it. |
| `invoices.setTemplate` | `evoliz.api.invoices.setTemplate` | `write` | Change the layout template of an invoice. Nothing else is changed. |
| `invoices.transmit` | `evoliz.api.invoices.transmit` | `destructive` | Send a definitive invoice to the approved platform (Plateforme Agréée), which passes it to the buyer. already_emitted means that this was done before. It goes to the electronic address under addressing in invoices.get, or else to the default one of the client. |
| `invoices.updateProgress` | `evoliz.api.invoices.updateProgress` | `destructive` | Change a draft progress invoice: how far each line is, bonuses and texts. |
| `journals.getBanks` | `evoliz.api.journals.getBanks` | `read` | Get the journal of the banks for a period. |
| `journals.getCash` | `evoliz.api.journals.getCash` | `read` | Get the journal of cash for a period. |
| `journals.getFec` | `evoliz.api.journals.getFec` | `read` | Get the FEC, the file of entries the French tax office asks for for a period. |
| `journals.getGeneralLedger` | `evoliz.api.journals.getGeneralLedger` | `read` | Get the general ledger for a period. |
| `journals.getMiscellaneous` | `evoliz.api.journals.getMiscellaneous` | `read` | Get the journal of other operations for a period. |
| `journals.getOpeningBalance` | `evoliz.api.journals.getOpeningBalance` | `read` | Get the journal of the opening balance for a period. |
| `journals.getPurchases` | `evoliz.api.journals.getPurchases` | `read` | Get the journal of purchases for a period. |
| `journals.getSales` | `evoliz.api.journals.getSales` | `read` | Get the journal of sales for a period. |
| `journals.getTrialBalance` | `evoliz.api.journals.getTrialBalance` | `read` | Get the trial balance for a period. |
| `payments.delete` | `evoliz.api.payments.delete` | `destructive` | Delete a payment. What is left to pay on its document goes up again. |
| `payments.get` | `evoliz.api.payments.get` | `read` | Get one payment. |
| `payments.list` | `evoliz.api.payments.list` | `read` | List payments. Without period you only get the default period of the account: use period custom with date_min and date_max for anything else. Look here before you record a payment. |
| `payments.notifyPlatform` | `evoliz.api.payments.notifyPlatform` | `destructive` | Tell the approved platform (Plateforme Agréée) that a payment on a transmitted invoice was received. |
| `prospectContacts.create` | `evoliz.api.prospectContacts.create` | `write` | Create a contact for a prospect. The consent to marketing is recorded as "without". |
| `prospectContacts.get` | `evoliz.api.prospectContacts.get` | `read` | Get one contact of a prospect. |
| `prospectContacts.list` | `evoliz.api.prospectContacts.list` | `read` | List the contacts of prospects. |
| `prospects.create` | `evoliz.api.prospects.create` | `write` | Create a prospect. |
| `prospects.get` | `evoliz.api.prospects.get` | `read` | Get one prospect. |
| `prospects.list` | `evoliz.api.prospects.list` | `read` | List prospects. |
| `prospects.makeClient` | `evoliz.api.prospects.makeClient` | `destructive` | Turn a prospect into a client. Their contacts and documents move along. |
| `purchaseAllocations.create` | `evoliz.api.purchaseAllocations.create` | `write` | Create an allocation (affectation) of purchases. |
| `purchaseAllocations.delete` | `evoliz.api.purchaseAllocations.delete` | `destructive` | Delete an allocation (affectation) of purchases. |
| `purchaseAllocations.get` | `evoliz.api.purchaseAllocations.get` | `read` | Get one allocation (affectation) of purchases. |
| `purchaseAllocations.list` | `evoliz.api.purchaseAllocations.list` | `read` | List allocations (affectations) of purchases. |
| `purchaseAllocations.update` | `evoliz.api.purchaseAllocations.update` | `write` | Change an allocation (affectation) of purchases. |
| `purchaseClassifications.create` | `evoliz.api.purchaseClassifications.create` | `write` | Create a purchase classification. |
| `purchaseClassifications.delete` | `evoliz.api.purchaseClassifications.delete` | `destructive` | Delete a purchase classification. |
| `purchaseClassifications.get` | `evoliz.api.purchaseClassifications.get` | `read` | Get one purchase classification. |
| `purchaseClassifications.list` | `evoliz.api.purchaseClassifications.list` | `read` | List purchase classifications. |
| `purchaseClassifications.update` | `evoliz.api.purchaseClassifications.update` | `write` | Change a purchase classification. |
| `purchases.create` | `evoliz.api.purchases.create` | `write` | Record a purchase from a supplier. Evoliz has no call to change or delete a purchase, so look for it first. |
| `purchases.get` | `evoliz.api.purchases.get` | `read` | Get one purchase with its lines. |
| `purchases.list` | `evoliz.api.purchases.list` | `read` | List purchases. Without period you only get the default period of the account: use period custom with date_min and date_max for anything else. |
| `purchases.refuse` | `evoliz.api.purchases.refuse` | `destructive` | Refuse a purchase that came through the approved platform (Plateforme Agréée). The supplier is told, and it cannot be taken back. |
| `purchases.setLocked` | `evoliz.api.purchases.setLocked` | `destructive` | Lock a purchase in the books, or unlock it. |
| `quotes.create` | `evoliz.api.quotes.create` | `write` | Create a quote for a client or a prospect. |
| `quotes.createAdvance` | `evoliz.api.quotes.createAdvance` | `destructive` | Ask for an advance on a quote. Evoliz has no call to delete one: advances.credit corrects it. |
| `quotes.delete` | `evoliz.api.quotes.delete` | `destructive` | Delete a quote that is not invoiced yet. |
| `quotes.get` | `evoliz.api.quotes.get` | `read` | Get one quote with its lines. |
| `quotes.invoice` | `evoliz.api.quotes.invoice` | `write` | Make a draft invoice of a quote. |
| `quotes.invoiceProgress` | `evoliz.api.quotes.invoiceProgress` | `write` | Make a draft progress invoice for a part of a quote. |
| `quotes.list` | `evoliz.api.quotes.list` | `read` | List quotes. Without period you only get the default period of the account: use period custom with date_min and date_max for anything else. |
| `quotes.replace` | `evoliz.api.quotes.replace` | `destructive` | Replace a quote. Send every value you want to keep: what you send takes the place of the whole document, lines included. From the get: a line takes unit_price_vat_exclude as unit_price, with prices_include_vat false, vat as vat_rate and total.rebate as rebate. A rebate is its percent as text, such as "10%", or else amount_vat_exclude. total.rebate is global_rebate, analytic.id is analyticid, client.contact.contactid is contactid. The get does not show prices_include_vat, business_process or include_sale_general_conditions: without include_sale_general_conditions the general conditions (CGV) drop off the PDF. Left out, business_process stays as it is. Send the text and subtotal lines too. |
| `quotes.sendByEmail` | `evoliz.api.quotes.sendByEmail` | `destructive` | Email a link to the quote to people. Without attachment, the PDF is attached or not as the email settings of Evoliz say, and the same goes for its view and download links. |
| `quotes.setTemplate` | `evoliz.api.quotes.setTemplate` | `write` | Change the layout template of a quote. Nothing else is changed. |
| `receipts.create` | `evoliz.api.receipts.create` | `destructive` | Create a goods receipt. It gets its number at once, Evoliz has no call to delete it, and articles go into stock when the account counts stock here. |
| `receipts.get` | `evoliz.api.receipts.get` | `read` | Get one goods receipt with its lines. |
| `receipts.list` | `evoliz.api.receipts.list` | `read` | List goods receipts. Without period you only get the default period of the account: use period custom with date_min and date_max for anything else. |
| `receipts.replace` | `evoliz.api.receipts.replace` | `destructive` | Replace a goods receipt. Send every value you want to keep: what you send takes the place of the whole document, lines included. From the get: a line takes unit_price_vat_exclude as unit_price, vat as vat_rate and total.rebate as rebate. A rebate is its percent as text, such as "10%", or else amount_vat_exclude. total.rebate is global_rebate, analytic.id is analyticid, supplier.contact.contactid is contactid. Send the text and subtotal lines too. Works until it becomes a purchase, and only in euros. |
| `receipts.setTemplate` | `evoliz.api.receipts.setTemplate` | `write` | Change the layout template of a goods receipt. Nothing else is changed. |
| `reminders.create` | `evoliz.api.reminders.create` | `write` | Write a payment reminder for an invoice. reminders.sendByEmail sends it. |
| `reminders.sendByEmail` | `evoliz.api.reminders.sendByEmail` | `destructive` | Email a payment reminder with the invoice to people. |
| `reports.getTurnover` | `evoliz.api.reports.getTurnover` | `read` | Get the turnover, of one client if you like. Each row of data has the years, and in them the months 1 to 12. |
| `reports.listOverdueBills` | `evoliz.api.reports.listOverdueBills` | `read` | List what the company still has to pay to suppliers. |
| `reports.listOverdueInvoices` | `evoliz.api.reports.listOverdueInvoices` | `read` | List what clients still have to pay. |
| `saleAllocations.create` | `evoliz.api.saleAllocations.create` | `write` | Create an allocation (affectation) of sales. |
| `saleAllocations.delete` | `evoliz.api.saleAllocations.delete` | `destructive` | Delete an allocation (affectation) of sales. |
| `saleAllocations.get` | `evoliz.api.saleAllocations.get` | `read` | Get one allocation (affectation) of sales. |
| `saleAllocations.list` | `evoliz.api.saleAllocations.list` | `read` | List allocations (affectations) of sales. |
| `saleAllocations.update` | `evoliz.api.saleAllocations.update` | `write` | Change an allocation (affectation) of sales. |
| `saleClassifications.create` | `evoliz.api.saleClassifications.create` | `write` | Create a sale classification. |
| `saleClassifications.delete` | `evoliz.api.saleClassifications.delete` | `destructive` | Delete a sale classification. |
| `saleClassifications.get` | `evoliz.api.saleClassifications.get` | `read` | Get one sale classification. |
| `saleClassifications.list` | `evoliz.api.saleClassifications.list` | `read` | List sale classifications. |
| `saleClassifications.update` | `evoliz.api.saleClassifications.update` | `write` | Change a sale classification. |
| `saleOrders.create` | `evoliz.api.saleOrders.create` | `write` | Create a sale order. It gets its number at once. Set business_process, or it cannot be invoiced. |
| `saleOrders.createAdvance` | `evoliz.api.saleOrders.createAdvance` | `destructive` | Ask for an advance on a sale order. Evoliz has no call to delete one: advances.credit corrects it. |
| `saleOrders.get` | `evoliz.api.saleOrders.get` | `read` | Get one sale order with its lines. |
| `saleOrders.invoice` | `evoliz.api.saleOrders.invoice` | `write` | Make a draft invoice of a sale order. |
| `saleOrders.invoiceProgress` | `evoliz.api.saleOrders.invoiceProgress` | `write` | Make a draft progress invoice for a part of a sale order. |
| `saleOrders.list` | `evoliz.api.saleOrders.list` | `read` | List sale orders. Without period you only get the default period of the account: use period custom with date_min and date_max for anything else. |
| `saleOrders.replace` | `evoliz.api.saleOrders.replace` | `destructive` | Replace a sale order. Send every value you want to keep: what you send takes the place of the whole document, lines included. From the get: a line takes unit_price_vat_exclude as unit_price, with prices_include_vat false, vat as vat_rate and total.rebate as rebate. A rebate is its percent as text, such as "10%", or else amount_vat_exclude. total.rebate is global_rebate, analytic.id is analyticid, client.contact.contactid is contactid. The get does not show prices_include_vat, business_process or include_sale_general_conditions: without include_sale_general_conditions the general conditions (CGV) drop off the PDF. Left out, business_process stays as it is. Send the text and subtotal lines too. |
| `saleOrders.setTemplate` | `evoliz.api.saleOrders.setTemplate` | `write` | Change the layout template of a sale order. Nothing else is changed. |
| `settings.addSaleConditions` | `evoliz.api.settings.addSaleConditions` | `write` | Add a PDF with general conditions of sale (CGV). settings.updateSaleConditions makes it the preferred one. |
| `settings.deleteSaleConditions` | `evoliz.api.settings.deleteSaleConditions` | `destructive` | Delete general conditions of sale (CGV). |
| `settings.disableVatRate` | `evoliz.api.settings.disableVatRate` | `destructive` | Switch off a VAT rate, so that new documents cannot use it. |
| `settings.enableVatRate` | `evoliz.api.settings.enableVatRate` | `write` | Switch on a VAT rate for the company. For one that is on already, another accountid takes the place of the one there. |
| `settings.getDocumentNumbers` | `evoliz.api.settings.getDocumentNumbers` | `read` | Get how a kind of document is numbered. |
| `settings.getFeatures` | `evoliz.api.settings.getFeatures` | `read` | Get which features are on, electronic invoicing among them. |
| `settings.getPaymentTerm` | `evoliz.api.settings.getPaymentTerm` | `read` | Get one payment term. |
| `settings.getPaymentType` | `evoliz.api.settings.getPaymentType` | `read` | Get one way to pay. |
| `settings.getPdf` | `evoliz.api.settings.getPdf` | `read` | Get the logo on documents. |
| `settings.getUnitCode` | `evoliz.api.settings.getUnitCode` | `read` | Get one unit. |
| `settings.getVatRate` | `evoliz.api.settings.getVatRate` | `read` | Get one VAT rate. |
| `settings.listAvailableVatRates` | `evoliz.api.settings.listAvailableVatRates` | `read` | List the VAT rates that can be switched on. |
| `settings.listPaymentTerms` | `evoliz.api.settings.listPaymentTerms` | `read` | List the payment terms, with their ids. |
| `settings.listPaymentTypes` | `evoliz.api.settings.listPaymentTypes` | `read` | List the ways to pay, with their ids. |
| `settings.listSaleConditions` | `evoliz.api.settings.listSaleConditions` | `read` | List the general conditions of sale (CGV). |
| `settings.listUnitCodes` | `evoliz.api.settings.listUnitCodes` | `read` | List the units articles can have. |
| `settings.listVatRates` | `evoliz.api.settings.listVatRates` | `read` | List the VAT rates of the company. |
| `settings.setDocumentNumbers` | `evoliz.api.settings.setDocumentNumbers` | `destructive` | Change how a kind of document is numbered from now on. |
| `settings.setPdfLogo` | `evoliz.api.settings.setPdfLogo` | `destructive` | Replace the logo on every document. |
| `settings.updateSaleConditions` | `evoliz.api.settings.updateSaleConditions` | `destructive` | Make general conditions of sale (CGV) the preferred ones, or switch them on or off. |
| `supplierContacts.create` | `evoliz.api.supplierContacts.create` | `write` | Create a contact for a supplier. The consent to marketing is recorded as "without"; supplierContacts.setConsent changes it. |
| `supplierContacts.get` | `evoliz.api.supplierContacts.get` | `read` | Get one contact of a supplier. |
| `supplierContacts.list` | `evoliz.api.supplierContacts.list` | `read` | List the contacts of suppliers. |
| `supplierContacts.setConsent` | `evoliz.api.supplierContacts.setConsent` | `destructive` | Record whether a contact of a supplier agreed to marketing. Record only what the person said. |
| `supplierContacts.update` | `evoliz.api.supplierContacts.update` | `write` | Change a contact of a supplier. |
| `supplierCredits.get` | `evoliz.api.supplierCredits.get` | `read` | Get one credit note of a supplier. |
| `supplierCredits.list` | `evoliz.api.supplierCredits.list` | `read` | List credit notes of suppliers. Without period you only get the default period of the account: use period custom with date_min and date_max for anything else. |
| `supplierCredits.refuse` | `evoliz.api.supplierCredits.refuse` | `destructive` | Refuse a credit note that came through the approved platform (Plateforme Agréée). The supplier is told, and it cannot be taken back. |
| `supplierCredits.setLocked` | `evoliz.api.supplierCredits.setLocked` | `destructive` | Lock a credit note of a supplier in the books, or unlock it. |
| `supplierOrders.create` | `evoliz.api.supplierOrders.create` | `destructive` | Create an order to a supplier. It gets its number at once, Evoliz has no call to delete it, and articles go into stock when the account counts stock here. |
| `supplierOrders.get` | `evoliz.api.supplierOrders.get` | `read` | Get one order to a supplier with its lines. |
| `supplierOrders.list` | `evoliz.api.supplierOrders.list` | `read` | List orders to a supplier. Without period you only get the default period of the account: use period custom with date_min and date_max for anything else. |
| `supplierOrders.replace` | `evoliz.api.supplierOrders.replace` | `destructive` | Replace an order to a supplier. Send every value you want to keep: what you send takes the place of the whole document, lines included. From the get: a line takes unit_price_vat_exclude as unit_price, vat as vat_rate and total.rebate as rebate. A rebate is its percent as text, such as "10%", or else amount_vat_exclude. total.rebate is global_rebate, analytic.id is analyticid, supplier.contact.contactid is contactid. Send the text and subtotal lines too. Works until the goods are received, and only in euros. |
| `supplierOrders.setTemplate` | `evoliz.api.supplierOrders.setTemplate` | `write` | Change the layout template of an order to a supplier. Nothing else is changed. |
| `suppliers.create` | `evoliz.api.suppliers.create` | `write` | Create a supplier. Bank details go in with suppliers.createWithBankDetails, and only then: Evoliz has no call to add them later. |
| `suppliers.createWithBankDetails` | `evoliz.api.suppliers.createWithBankDetails` | `destructive` | Create a supplier with the bank details you pay to. Check them with the supplier first: Evoliz has no call to change them later. |
| `suppliers.get` | `evoliz.api.suppliers.get` | `read` | Get one supplier. |
| `suppliers.list` | `evoliz.api.suppliers.list` | `read` | List suppliers. |
| `users.create` | `evoliz.api.users.create` | `destructive` | Create a user with full rights (admin). email_notification true emails them. |
| `users.get` | `evoliz.api.users.get` | `read` | Get one user. |
| `users.list` | `evoliz.api.users.list` | `read` | List the users of the company. |
| `users.setEnabled` | `evoliz.api.users.setEnabled` | `destructive` | Block a user or let them in again. Blocking also switches off their API keys, and those stay off. |

## Auth

In Evoliz, open Applications, then Available Connectors, and enable the Evoliz API connector. Create an API key there and copy the public key and the secret key. An accountant with several companies can also fill in the customer number of one: it stands below your name at the bottom left.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/evoliz

## License

Apache-2.0
