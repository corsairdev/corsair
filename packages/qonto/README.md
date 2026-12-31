# @corsair-dev/qonto

Business banking with Qonto: accounts, transactions, transfers, cards, invoices, quotes, clients, suppliers and cash flow.

## Install

```bash
pnpm add @corsair-dev/qonto
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `attachments.get` | `qonto.api.attachments.get` | `read` | Read an attachment with a link to its file. Each link opens the file for anyone for 30 minutes, so pass it on with care. |
| `attachments.upload` | `qonto.api.attachments.upload` | `write` | Upload a PDF, JPEG or PNG. Transfers, requests and supplier invoices take the ID this returns. With an idempotency_key of the last 30 minutes Qonto answers with the ID of the earlier file. The plugin cannot notice that, because the reply is only an ID: attachments.get shows its file. A lost reply leaves no ID to look at. Uploading the file again then stores it twice, and nothing uses the one whose ID nobody has. |
| `bankAccounts.close` | `qonto.api.bankAccounts.close` | `destructive` | Close a business account for good. Its balance has to be zero and nothing may be pending. The main account cannot be closed. Qonto may ask the person to confirm it first: the reply then says sca_required and what to do next. The reply can still show the old state: read it again. |
| `bankAccounts.create` | `qonto.api.bankAccounts.create` | `destructive` | Open another business account with its own IBAN. The price plan decides how many are possible. Qonto answers a used idempotency_key with its first reply for 30 minutes. After that the same key does it again, so look at bankAccounts.list first. The plugin compares what that reply shows with your request. |
| `bankAccounts.downloadIbanCertificate` | `qonto.api.bankAccounts.downloadIbanCertificate` | `read` | Download the IBAN certificate of a business account as a PDF. The account has to be active and the company checks done. |
| `bankAccounts.get` | `qonto.api.bankAccounts.get` | `read` | Read one business account with its balance. |
| `bankAccounts.list` | `qonto.api.bankAccounts.list` | `read` | List the business accounts with their balances. People who are not owner or admin may see only some fields. |
| `bankAccounts.rename` | `qonto.api.bankAccounts.rename` | `write` | Rename a business account. |
| `beneficiaries.create` | `qonto.api.beneficiaries.create` | `destructive` | Save someone who can receive SEPA transfers. They are not trusted, so a transfer to them has to be confirmed. Only a person can trust someone, in the Qonto app. Qonto answers a used idempotency_key with its first reply for 30 minutes. After that the same key does it again, so look at beneficiaries.list first. The plugin compares what that reply shows with your request. |
| `beneficiaries.delete` | `qonto.api.beneficiaries.delete` | `destructive` | Delete a SEPA beneficiary. |
| `beneficiaries.get` | `qonto.api.beneficiaries.get` | `read` | Read one SEPA beneficiary. |
| `beneficiaries.list` | `qonto.api.beneficiaries.list` | `read` | List the saved SEPA beneficiaries. |
| `beneficiaries.untrust` | `qonto.api.beneficiaries.untrust` | `destructive` | Stop trusting up to 400 beneficiaries. Transfers to them have to be confirmed again. |
| `beneficiaries.update` | `qonto.api.beneficiaries.update` | `destructive` | Change the name, email or tag of a SEPA beneficiary. The IBAN stays. |
| `bulkTransfers.create` | `qonto.api.bulkTransfers.create` | `destructive` | Send up to 400 SEPA transfers in one go. Run payees.verifyMany first. Qonto works on them afterwards: read the outcome with bulkTransfers.get, since single transfers can fail. Qonto may ask the person to confirm it first: the reply then says sca_required and what to do next. When all beneficiaries are trusted, Qonto asks nobody, and this approval is the only check. Only settled means paid: read each one with sepaTransfers.get. Qonto answers a used idempotency_key with its first reply for 30 minutes. After that the same key pays again, so look at bulkTransfers.list first. The plugin compares what that reply shows with your request, but not the account, the payees, the amounts and the days, which it does not show. For a new batch give each transfer a new client_transfer_id: an earlier reply shows by it. To repeat the same batch, or to go on after a confirmation, keep the ids and the key as they were. |
| `bulkTransfers.get` | `qonto.api.bulkTransfers.get` | `read` | Read how far a bulk transfer is, with the result of each transfer in it. |
| `bulkTransfers.list` | `qonto.api.bulkTransfers.list` | `read` | List the bulk transfers. |
| `cards.create` | `qonto.api.cards.create` | `destructive` | Order a card. Limits are in whole EUR. card_level says which kind: standard, plus or metal are plastic or metal cards that are shipped and can cost money. Qonto may ask the person to confirm it first: the reply then says sca_required and what to do next. Qonto answers a used idempotency_key with its first reply for 30 minutes. After that the same key does it again, so look at cards.list first. The plugin compares what that reply shows with your request, but not the address and the switch of the monthly limit, which it does not show. Qonto calls this a beta. |
| `cards.createMany` | `qonto.api.cards.createMany` | `destructive` | Order up to 50 cards in one go. The reply has a card or an error for each, in the same order. There is no idempotency_key here: sending it again orders every card again, so look at cards.list first. Qonto may ask the person to confirm it first: the reply then says sca_required and what to do next. Qonto calls this a beta. |
| `cards.discard` | `qonto.api.cards.discard` | `destructive` | Block a card for good. |
| `cards.list` | `qonto.api.cards.list` | `read` | List the cards the signed-in person may see, with their limits and what was spent. Only the last digits show. Qonto calls this a beta. |
| `cards.listAppearances` | `qonto.api.cards.listAppearances` | `read` | List the card designs. Qonto calls this a beta. |
| `cards.lock` | `qonto.api.cards.lock` | `destructive` | Lock a card. It stops working until cards.unlock. |
| `cards.rename` | `qonto.api.cards.rename` | `write` | Change the nickname of a card. Only for owners and admins. |
| `cards.reportLost` | `qonto.api.cards.reportLost` | `destructive` | Report a plastic or metal card as lost. It is blocked for good. |
| `cards.reportStolen` | `qonto.api.cards.reportStolen` | `destructive` | Report a plastic or metal card as stolen. It is blocked for good. |
| `cards.unlock` | `qonto.api.cards.unlock` | `destructive` | Unlock a card, so it works again. Only for owners and admins. |
| `cards.updateLimits` | `qonto.api.cards.updateLimits` | `destructive` | Change how much a card can spend, in whole EUR. The card changes at once. Qonto may ask the person to confirm it first: the reply then says sca_required and what to do next. |
| `cards.updateOptions` | `qonto.api.cards.updateOptions` | `destructive` | Say whether a card can take out cash, pay contactless, pay online and pay outside France. Send all four. The card changes at once. |
| `cards.updateRestrictions` | `qonto.api.cards.updateRestrictions` | `destructive` | Say on which days and in which kinds of shops a card works. An empty categories list allows every kind. The card changes at once. |
| `cashFlowCategories.assign` | `qonto.api.cashFlowCategories.assign` | `write` | Put up to 100 transactions in a cash flow category. It replaces the category they have. A category with subcategories needs one of those. |
| `cashFlowCategories.create` | `qonto.api.cashFlowCategories.create` | `write` | Create a cash flow category. |
| `cashFlowCategories.createSubcategory` | `qonto.api.cashFlowCategories.createSubcategory` | `write` | Create a subcategory. |
| `cashFlowCategories.delete` | `qonto.api.cashFlowCategories.delete` | `destructive` | Delete a cash flow category with its subcategories. It is refused while transactions use it. |
| `cashFlowCategories.list` | `qonto.api.cashFlowCategories.list` | `read` | List the cash flow categories with their subcategories. |
| `cashFlowCategories.unassign` | `qonto.api.cashFlowCategories.unassign` | `write` | Take up to 100 transactions out of their cash flow category. |
| `cashFlowCategories.update` | `qonto.api.cashFlowCategories.update` | `write` | Rename a cash flow category, or change its direction. Default categories cannot be changed. |
| `cashFlowScenarios.create` | `qonto.api.cashFlowScenarios.create` | `write` | Create a cash flow scenario. It starts with a copy of the targets of its parent. |
| `cashFlowScenarios.delete` | `qonto.api.cashFlowScenarios.delete` | `destructive` | Delete a cash flow scenario with all of its targets. |
| `cashFlowScenarios.list` | `qonto.api.cashFlowScenarios.list` | `read` | List the cash flow scenarios. |
| `cashFlowScenarios.update` | `qonto.api.cashFlowScenarios.update` | `write` | Change the name or color of a cash flow scenario. |
| `cashFlowTargets.delete` | `qonto.api.cashFlowTargets.delete` | `destructive` | Delete the planned amount of one category in one month. Without scenario_id it is the one of the main scenario. |
| `cashFlowTargets.list` | `qonto.api.cashFlowTargets.list` | `read` | List the amounts planned for each category and month. |
| `cashFlowTargets.set` | `qonto.api.cashFlowTargets.set` | `write` | Save planned amounts by category and month. An amount that is there already for that month is replaced. If one entry is wrong, none is saved. |
| `clientInvoices.cancel` | `qonto.api.clientInvoices.cancel` | `destructive` | Cancel an unpaid invoice that was made in Qonto. A direct debit goes on: stop it with directDebitSubscriptions.cancel. The reply can still show the old state: read it again. |
| `clientInvoices.createDraft` | `qonto.api.clientInvoices.createDraft` | `write` | Create a client invoice as a draft. clientInvoices.finalize issues it. In manual numbering you also send the number. |
| `clientInvoices.delete` | `qonto.api.clientInvoices.delete` | `destructive` | Delete a draft or an imported invoice. |
| `clientInvoices.finalize` | `qonto.api.clientInvoices.finalize` | `destructive` | Issue a draft invoice. It can only be canceled or credited afterwards. Italy: it goes to the tax exchange (SdI) unless report_einvoicing is false. With a direct debit mandate Qonto debits the client shortly after. That also needs the scope sepa_direct_debit.write. |
| `clientInvoices.get` | `qonto.api.clientInvoices.get` | `read` | Read one client invoice. Links that open without a sign-in are left out. See clientInvoices.revealUrl. |
| `clientInvoices.getUpload` | `qonto.api.clientInvoices.getUpload` | `read` | Read a file that was uploaded for an invoice or a quote. |
| `clientInvoices.importFiles` | `qonto.api.clientInvoices.importFiles` | `write` | Import 1 to 5 client invoices that were issued somewhere else, as files. Importing a file again makes a second invoice. If one file is refused, none is imported. Not for Italian companies. |
| `clientInvoices.issue` | `qonto.api.clientInvoices.issue` | `destructive` | Create a client invoice and issue it. An issued invoice can only be canceled or credited. To email it, use clientInvoices.send. Italy: it goes to the tax exchange (SdI) unless report_einvoicing is false. payment_methods.direct_debit makes Qonto debit the client's bank account shortly after. That also needs the scope sepa_direct_debit.write. In manual numbering you also send the number. |
| `clientInvoices.list` | `qonto.api.clientInvoices.list` | `read` | List the client invoices. Imported ones are left out unless exclude_imported is false. Links that open without a sign-in are left out. |
| `clientInvoices.markAsPaid` | `qonto.api.clientInvoices.markAsPaid` | `write` | Mark an invoice as paid, today unless you give paid_at. clientInvoices.unmarkAsPaid undoes it. A direct debit goes on: stop it with directDebitSubscriptions.cancel. The reply can still show the old state: read it again. |
| `clientInvoices.revealUrl` | `qonto.api.clientInvoices.revealUrl` | `destructive` | Read one client invoice with its public link. Anyone with the link can open the invoice for 180 days. |
| `clientInvoices.send` | `qonto.api.clientInvoices.send` | `destructive` | Email an invoice to the people in send_to. The signed-in person gets a copy unless copy_to_self is false. |
| `clientInvoices.sendByEinvoice` | `qonto.api.clientInvoices.sendByEinvoice` | `destructive` | Send an invoice over the e-invoicing network. The client has to be reachable there: clients.get shows e_invoicing_reachable. Qonto accepts it first and sends it later: read einvoicing_lifecycle_events on the invoice for the outcome. Files that go with the invoice are not sent. |
| `clientInvoices.unmarkAsPaid` | `qonto.api.clientInvoices.unmarkAsPaid` | `write` | Set a paid invoice back to unpaid. |
| `clientInvoices.updateDraft` | `qonto.api.clientInvoices.updateDraft` | `write` | Change a draft invoice. Send only what changes. items is one list: send every item you want to keep. |
| `clientInvoices.uploadFile` | `qonto.api.clientInvoices.uploadFile` | `write` | Upload a PDF to go with a client invoice or a quote. Pass the ID as upload_id when you create or update one. |
| `clients.create` | `qonto.api.clients.create` | `write` | Create a client. Qonto does not check for doubles, so look with clients.list first. An invoice also needs currency, locale and billing_address. |
| `clients.delete` | `qonto.api.clients.delete` | `destructive` | Delete a client for good. Their recurring invoices are canceled. Invoices that were issued stay. |
| `clients.get` | `qonto.api.clients.get` | `read` | Read one client. |
| `clients.list` | `qonto.api.clients.list` | `read` | List the clients, or find them by name, email, VAT or tax number. The name also matches in part. |
| `clients.update` | `qonto.api.clients.update` | `write` | Change a client. Fields you leave out stay, also inside addresses and phone. null clears a field. |
| `creditNotes.create` | `qonto.api.creditNotes.create` | `destructive` | Issue a credit note for an invoice. Quantities are negative. When it covers the whole invoice, the invoice is canceled. In manual numbering you also send the number. |
| `creditNotes.download` | `qonto.api.creditNotes.download` | `read` | Download a credit note as a PDF. |
| `creditNotes.get` | `qonto.api.creditNotes.get` | `read` | Read one credit note. Links that open without a sign-in are left out. |
| `creditNotes.list` | `qonto.api.creditNotes.list` | `read` | List the credit notes. Links that open without a sign-in are left out. |
| `creditNotes.send` | `qonto.api.creditNotes.send` | `destructive` | Email a credit note to the people in send_to. The signed-in person gets a copy unless copy_to_self is false. |
| `directDebitCollections.get` | `qonto.api.directDebitCollections.get` | `read` | Read one collection with its status. |
| `directDebitCollections.list` | `qonto.api.directDebitCollections.list` | `read` | List the single collections of the direct debits with their status. |
| `directDebitMandates.cancel` | `qonto.api.directDebitMandates.cancel` | `destructive` | Cancel a mandate. The client cannot be debited with it any more. The reply can still show the old state: read it again. |
| `directDebitMandates.create` | `qonto.api.directDebitMandates.create` | `destructive` | Ask a client for permission to debit their account by SEPA. The reply has the link to sign it, and send_mandate_signature_email emails it to them. It debits nothing and plans nothing: payment_info is only shown to the client when they sign. Use directDebitSubscriptions.create to collect. |
| `directDebitMandates.get` | `qonto.api.directDebitMandates.get` | `read` | Read one mandate. The link to sign it is left out: see directDebitMandates.revealSignUrl. |
| `directDebitMandates.list` | `qonto.api.directDebitMandates.list` | `read` | List the SEPA direct debit mandates of the clients. Links that open without a sign-in are left out. |
| `directDebitMandates.revealSignUrl` | `qonto.api.directDebitMandates.revealSignUrl` | `destructive` | Read one mandate with the link to sign it. Whoever has the link can sign for the client. |
| `directDebitSubscriptions.cancel` | `qonto.api.directDebitSubscriptions.cancel` | `destructive` | Stop a planned direct debit. Collections that are at the bank of the client already still go through. The reply can still show the old state: read it again. |
| `directDebitSubscriptions.create` | `qonto.api.directDebitSubscriptions.create` | `destructive` | Debit a client once or again and again by SEPA. Without direct_debit_mandate_id Qonto makes a new mandate that the client has to sign first. schedule_total_collection_count is required: null collects without an end. |
| `directDebitSubscriptions.get` | `qonto.api.directDebitSubscriptions.get` | `read` | Read one planned direct debit. The link to sign its mandate is left out: see directDebitMandates.revealSignUrl. |
| `directDebitSubscriptions.list` | `qonto.api.directDebitSubscriptions.list` | `read` | List the planned SEPA direct debits. Links that open without a sign-in are left out. |
| `eInvoicing.getSettings` | `qonto.api.eInvoicing.getSettings` | `read` | Read whether the company can send and receive e-invoices. |
| `internalTransfers.create` | `qonto.api.internalTransfers.create` | `destructive` | Move money between two business accounts of the company. The reply always says pending. Only a transaction with the status completed means that it went through: look for it with transactions.list. Qonto answers a used idempotency_key with its first reply for 30 minutes. After that the same key pays again, so look at transactions.list first. The plugin compares what that reply shows with your request, but not the two accounts, which it does not show. |
| `international.createBeneficiary` | `qonto.api.international.createBeneficiary` | `destructive` | Save someone outside SEPA who can receive money. Get the fields from international.getBeneficiaryRequirements. The reply can bring a new quote: use that one for the transfer. Qonto calls this a beta. |
| `international.createQuote` | `qonto.api.international.createQuote` | `write` | Get the rate and the fees for a transfer outside SEPA. No money moves. Qonto calls this a beta. |
| `international.createTransfer` | `qonto.api.international.createTransfer` | `destructive` | Send money outside SEPA with a quote. When the quote has run out, Qonto takes a new one by itself, and the rate and the fees may differ. So look at expired_at in the reply of international.createQuote, and make a new quote when it is over or close: the confirmation can take 15 minutes. When the company needs a second person for this amount, it is refused and has to be sent in the Qonto app. Qonto may ask the person to confirm it first: the reply then says sca_required and what to do next. Only settled means paid. Read it again with international.getTransfer. Qonto answers a used idempotency_key with its first reply for 30 minutes. After that the same key pays again, so look at international.listTransfers first. The plugin compares what that reply shows with your request, but not the quote, the account of the payee, the details and the attachments, which it does not show. One of the two amounts may differ, because a new quote can change it. Qonto calls this a beta. |
| `international.deleteBeneficiary` | `qonto.api.international.deleteBeneficiary` | `destructive` | Delete a beneficiary outside SEPA. |
| `international.getBeneficiaryRequirements` | `qonto.api.international.getBeneficiaryRequirements` | `read` | Read which details a beneficiary outside SEPA needs for a quote. Call it again after you fill in some, since more can follow. Qonto calls this a beta. |
| `international.getEligibility` | `qonto.api.international.getEligibility` | `read` | Read whether the company can send money outside SEPA. |
| `international.getTransfer` | `qonto.api.international.getTransfer` | `read` | Read one transfer outside SEPA with its status. |
| `international.getTransferRequirements` | `qonto.api.international.getTransferRequirements` | `read` | Read which details a transfer outside SEPA needs. Nothing is sent. Qonto calls this a beta. |
| `international.listBeneficiaries` | `qonto.api.international.listBeneficiaries` | `read` | List the saved beneficiaries outside SEPA for a currency. |
| `international.listCurrencies` | `qonto.api.international.listCurrencies` | `read` | List the currencies you can send to from a currency. |
| `international.listTransfers` | `qonto.api.international.listTransfers` | `read` | List the transfers outside SEPA with their status. |
| `international.updateBeneficiary` | `qonto.api.international.updateBeneficiary` | `destructive` | Replace the account details of a beneficiary outside SEPA. Send all of them. The reply can bring a new quote: use that one for the transfer. Qonto calls this a beta. |
| `invoicingSettings.get` | `qonto.api.invoicingSettings.get` | `read` | Read how invoices, credit notes and quotes are numbered. |
| `invoicingSettings.update` | `qonto.api.invoicingSettings.update` | `destructive` | Change how every later invoice, credit note and quote is numbered, or whether invoices show the expected payment date. In manual mode you send each number yourself. |
| `labels.get` | `qonto.api.labels.get` | `read` | Read one label. |
| `labels.list` | `qonto.api.labels.list` | `read` | List the labels that sort transactions. |
| `memberships.getMine` | `qonto.api.memberships.getMine` | `read` | Read who is signed in and their role. |
| `memberships.invite` | `qonto.api.memberships.invite` | `destructive` | Invite someone to the company account. Qonto emails them, and they get access when they accept. |
| `memberships.list` | `qonto.api.memberships.list` | `read` | List the members of the company with their role and team. |
| `organization.get` | `qonto.api.organization.get` | `read` | Read the company with its bank accounts and their balances. An IBAN with X in place of its digits is hidden until Qonto has verified the company. |
| `organization.getSubscription` | `qonto.api.organization.getSubscription` | `read` | Read the Qonto price plan of the company. |
| `organization.listMine` | `qonto.api.organization.listMine` | `read` | List the companies the signed-in person belongs to. |
| `payees.verify` | `qonto.api.payees.verify` | `read` | Check whether a name belongs to an IBAN, before a transfer. The reply has the proof_token that sepaTransfers.create needs, valid for 23 hours, also when the name does not match. When the bank of the payee does not answer, the match_result is NAME_NOT_CHECKED: the token works, but nobody checked the name. Qonto limits checks without a transfer after them. |
| `payees.verifyMany` | `qonto.api.payees.verifyMany` | `read` | Check up to 400 names and IBANs before a bulk transfer. The proof_token works only for exactly these IBANs. Read the result of each one: with an error_code the name was not checked. |
| `paymentLinks.create` | `qonto.api.paymentLinks.create` | `destructive` | Create a link that anyone can pay with, for items or for one invoice. Amounts are in EUR. |
| `paymentLinks.deactivate` | `qonto.api.paymentLinks.deactivate` | `destructive` | Switch a payment link off. Nobody can pay with it any more. The reply can still show the old state: read it again. |
| `paymentLinks.get` | `qonto.api.paymentLinks.get` | `read` | Read one payment link. |
| `paymentLinks.getStatus` | `qonto.api.paymentLinks.getStatus` | `read` | Read whether the company can use payment links. |
| `paymentLinks.list` | `qonto.api.paymentLinks.list` | `read` | List the payment links with their status. |
| `paymentLinks.listMethods` | `qonto.api.paymentLinks.listMethods` | `read` | List the payment methods a payment link can offer for an amount. |
| `paymentLinks.listPayments` | `qonto.api.paymentLinks.listPayments` | `read` | List the payments made with a payment link. |
| `products.create` | `qonto.api.products.create` | `write` | Create a product or service to use on invoices. |
| `products.delete` | `qonto.api.products.delete` | `destructive` | Delete a product for good. |
| `products.get` | `qonto.api.products.get` | `read` | Read one product. |
| `products.list` | `qonto.api.products.list` | `read` | List the products and services you invoice. |
| `quotes.create` | `qonto.api.quotes.create` | `write` | Create a quote. To email it, use quotes.send. In manual numbering you also send the number. |
| `quotes.delete` | `qonto.api.quotes.delete` | `destructive` | Delete a quote. |
| `quotes.get` | `qonto.api.quotes.get` | `read` | Read one quote. Links that open without a sign-in are left out. See quotes.revealUrl. |
| `quotes.list` | `qonto.api.quotes.list` | `read` | List the quotes. Links that open without a sign-in are left out. |
| `quotes.revealUrl` | `qonto.api.quotes.revealUrl` | `destructive` | Read one quote with its public link and the link to sign it. Whoever has the second one can sign for the client. |
| `quotes.send` | `qonto.api.quotes.send` | `destructive` | Email a quote to the people in send_to. The signed-in person gets a copy unless copy_to_self is false. |
| `quotes.update` | `qonto.api.quotes.update` | `write` | Change a quote. Send only what changes. items is one list: send every item you want to keep. |
| `recurringInvoices.cancel` | `qonto.api.recurringInvoices.cancel` | `destructive` | End a recurring invoice for good. Invoices that were made stay. The reply can still show the old state: read it again. |
| `recurringInvoices.create` | `qonto.api.recurringInvoices.create` | `destructive` | Plan invoices that repeat. With invoice_status unpaid each one is issued and emailed to the client by itself. When start_date is today, the first invoice is made at once. An invoice with a direct debit also needs the scope sepa_direct_debit.write. Invoices have to be numbered automatically. |
| `recurringInvoices.get` | `qonto.api.recurringInvoices.get` | `read` | Read one recurring invoice. |
| `recurringInvoices.list` | `qonto.api.recurringInvoices.list` | `read` | List the recurring invoices. |
| `recurringInvoices.reactivate` | `qonto.api.recurringInvoices.reactivate` | `destructive` | Start a paused recurring invoice again from its next date. With a mandate the direct debits start again too. |
| `recurringInvoices.replace` | `qonto.api.recurringInvoices.replace` | `destructive` | Replace a recurring invoice. Read it first and send all of it: fields you leave out are cleared. A direct debit stays when you leave it out, and null ends it. When start_date is today, the first invoice is made at once. An invoice with a direct debit also needs the scope sepa_direct_debit.write. |
| `recurringInvoices.suspend` | `qonto.api.recurringInvoices.suspend` | `destructive` | Pause a recurring invoice. The invoices of that time are not made later. The reply can still show the old state: read it again. |
| `recurringInvoices.validate` | `qonto.api.recurringInvoices.validate` | `read` | Check the fields of a recurring invoice. Nothing is saved, no invoice is made and no email is sent. |
| `recurringTransfers.cancel` | `qonto.api.recurringTransfers.cancel` | `destructive` | Stop a SEPA transfer that repeats. No more payments are made. |
| `recurringTransfers.create` | `qonto.api.recurringTransfers.create` | `destructive` | Set up a SEPA transfer that repeats. Run payees.verify first. A transfer of more than EUR 30,000 needs attachment_ids. Qonto may ask the person to confirm it first: the reply then says sca_required and what to do next. When the beneficiary is trusted, Qonto asks nobody, and this approval is the only check. Only settled means paid: read each payment with sepaTransfers.list. Qonto answers a used idempotency_key with its first reply for 30 minutes. After that the same key pays again, so look at recurringTransfers.list first. The plugin compares what that reply shows with your request, but not the attachments, which it does not show. |
| `recurringTransfers.get` | `qonto.api.recurringTransfers.get` | `read` | Read one SEPA transfer that repeats. |
| `recurringTransfers.list` | `qonto.api.recurringTransfers.list` | `read` | List the SEPA transfers that repeat. |
| `reminders.delete` | `qonto.api.reminders.delete` | `destructive` | Delete the payment reminders of a client. |
| `reminders.get` | `qonto.api.reminders.get` | `read` | Read the payment reminders of one client. |
| `reminders.list` | `qonto.api.reminders.list` | `read` | List the payment reminders that Qonto emails to clients by itself. |
| `reminders.replace` | `qonto.api.reminders.replace` | `destructive` | Replace the reminders of a client. Rules you leave out are removed. |
| `reminders.set` | `qonto.api.reminders.set` | `destructive` | Let Qonto email a client before, on or after the due date of each unpaid invoice. It replaces the reminders the client has. |
| `requests.createFlashCard` | `qonto.api.requests.createFlashCard` | `destructive` | Ask a colleague for a flash card: a card with a budget in EUR and a last day. Qonto calls this a beta. |
| `requests.createTransfer` | `qonto.api.requests.createTransfer` | `destructive` | Ask a colleague to approve a transfer. The money goes out once they do, in the Qonto app. This is also the way when sepaTransfers.create says a second person has to approve. Only settled means paid: read it with sepaTransfers.list. Qonto answers a used idempotency_key with its first reply for 30 minutes. After that the same key does it again, so look at requests.list first. The plugin compares what that reply shows with your request, but not the two IBANs, which it does not show. |
| `requests.createTransfers` | `qonto.api.requests.createTransfers` | `destructive` | Ask a colleague to approve up to 400 transfers in one request. Each one of EUR 30,000 or more needs attachment_ids. Only settled means paid: read each one with sepaTransfers.list. Qonto answers a used idempotency_key with its first reply for 30 minutes. After that the same key does it again, so look at requests.list first. The plugin compares what that reply shows with your request, but not the IBANs and the attachments, which it does not show. |
| `requests.createVirtualCard` | `qonto.api.requests.createVirtualCard` | `destructive` | Ask a colleague for a virtual card with a monthly limit in EUR. Qonto calls this a beta. |
| `requests.decline` | `qonto.api.requests.decline` | `destructive` | Decline a request, with a note that says why. Qonto answers a used idempotency_key with its first reply for 30 minutes. After that the same key does it again, so look at requests.list first. The plugin compares what that reply shows with your request. |
| `requests.list` | `qonto.api.requests.list` | `read` | List the requests for transfers and cards that wait for an approval or had one. A person approves them in the Qonto app. |
| `scaSessions.get` | `qonto.api.scaSessions.get` | `read` | Read whether the person has confirmed a payment or change in the Qonto app: waiting, allow or deny. deny can also mean that the 15 minutes of the token are over. Ask once a second at most. |
| `sepaTransfers.cancel` | `qonto.api.sepaTransfers.cancel` | `destructive` | Cancel a SEPA transfer that has not been processed yet. |
| `sepaTransfers.create` | `qonto.api.sepaTransfers.create` | `destructive` | Send money by SEPA transfer. Run payees.verify first. It goes out at once as an instant transfer unless you set scheduled_date. Above EUR 5,000, or 10,000 to a trusted payee, and above the limits of 24 hours it goes as a normal one. A transfer of more than EUR 30,000 needs attachment_ids. Qonto may ask the person to confirm it first: the reply then says sca_required and what to do next. When the beneficiary is trusted, Qonto asks nobody, and this approval is the only check. Only settled means paid. Read it again with sepaTransfers.get. Qonto answers a used idempotency_key with its first reply for 30 minutes. After that the same key pays again, so look at sepaTransfers.list first. The plugin compares what that reply shows with your request, but not the attachments, which it does not show. |
| `sepaTransfers.downloadProof` | `qonto.api.sepaTransfers.downloadProof` | `read` | Download the proof of a completed SEPA transfer as a PDF. |
| `sepaTransfers.get` | `qonto.api.sepaTransfers.get` | `read` | Read one SEPA transfer with its status. |
| `sepaTransfers.list` | `qonto.api.sepaTransfers.list` | `read` | List the SEPA transfers with their status. |
| `statements.get` | `qonto.api.statements.get` | `read` | Read one statement with a link to its file. Each link opens the file for anyone for 30 minutes, so pass it on with care. |
| `statements.list` | `qonto.api.statements.list` | `read` | List the monthly statements. Each link opens the file for anyone for 30 minutes, so pass it on with care. |
| `supplierInvoices.get` | `qonto.api.supplierInvoices.get` | `read` | Read one supplier invoice with its status, amounts and approvals. |
| `supplierInvoices.importFiles` | `qonto.api.supplierInvoices.importFiles` | `write` | Add up to 20 supplier invoices from files or from attachments that are uploaded already. The reply lists the invoices and, separately, the errors. With a used idempotency_key Qonto answers with the earlier invoice. The plugin compares the names of the files that the reply shows. It cannot tell a used key when only what is in a file changed, or when an attachment_id did. When a name does not fit, it says so after the import and does not return the reply. |
| `supplierInvoices.list` | `qonto.api.supplierInvoices.list` | `read` | List the supplier invoices, or search them. |
| `supplierInvoices.markAsPaid` | `qonto.api.supplierInvoices.markAsPaid` | `destructive` | Mark a supplier invoice as paid, today unless you give payment_date. No money moves. Undoing it sets it back to to_review, so approvals start again. The reply can still show the old state: read it again. |
| `supplierInvoices.reject` | `qonto.api.supplierInvoices.reject` | `destructive` | Reject a supplier invoice. A French e-invoice needs declined_reason_code. |
| `supplierInvoices.unmarkAsPaid` | `qonto.api.supplierInvoices.unmarkAsPaid` | `destructive` | Set a paid supplier invoice back to to_review. |
| `suppliers.create` | `qonto.api.suppliers.create` | `destructive` | Create a supplier. One with the same name and IBAN is returned instead of a second one. An IBAN you give here is saved, and most likely filled in when somebody pays an invoice of this supplier, so check it with the user. |
| `suppliers.get` | `qonto.api.suppliers.get` | `read` | Read one supplier. The IBAN and tax numbers are masked for people who may not see them. |
| `suppliers.replace` | `qonto.api.suppliers.replace` | `destructive` | Replace the details of a supplier, bank account included. Read it first and send all of it: fields you leave out are cleared, and a masked value is refused. |
| `suppliers.search` | `qonto.api.suppliers.search` | `read` | List the suppliers, or search them by name. Archived ones only show when you ask for that status. The IBAN and tax numbers are masked for people who may not see them. |
| `teams.create` | `qonto.api.teams.create` | `write` | Create a team. |
| `teams.list` | `qonto.api.teams.list` | `read` | List the teams. |
| `teams.rename` | `qonto.api.teams.rename` | `write` | Rename a team. |
| `terminals.createPayment` | `qonto.api.terminals.createPayment` | `destructive` | Ask for a card payment on a terminal, from EUR 0.10 to 100,000. The terminal has to be on and online. The answer comes before the payment: read it with terminals.getPayment. Qonto answers a used idempotency_key with its first reply for 30 minutes. After that the same key pays again. No operation lists the payments of a terminal, and terminals.getPayment needs the ID from the reply. When the reply is lost, ask a person to look at the terminal or in the Qonto app first. The plugin compares what that reply shows with your request. |
| `terminals.getPayment` | `qonto.api.terminals.getPayment` | `read` | Read a payment on a card terminal. |
| `terminals.list` | `qonto.api.terminals.list` | `read` | List the card terminals. |
| `transactions.get` | `qonto.api.transactions.get` | `read` | Read one transaction. Its labels, attachments and VAT come with it when you ask for them in includes. |
| `transactions.list` | `qonto.api.transactions.list` | `read` | List the transactions of one business account, newest settled first. Give bank_account_id or iban. |
| `transactions.listAttachments` | `qonto.api.transactions.listAttachments` | `read` | List the receipts and invoices attached to a transaction. Each link opens the file for anyone for 30 minutes, so pass it on with care. |
| `transactions.listChildren` | `qonto.api.transactions.listChildren` | `read` | List the fees and instalments that belong to a transaction. |
| `transactions.removeAllAttachments` | `qonto.api.transactions.removeAllAttachments` | `destructive` | Remove every attachment from a transaction. |
| `transactions.removeAttachment` | `qonto.api.transactions.removeAttachment` | `destructive` | Remove one attachment from a transaction. |
| `transactions.uploadAttachment` | `qonto.api.transactions.uploadAttachment` | `write` | Attach a receipt or an invoice to a transaction, as a PDF, JPEG or PNG. Qonto works on the file first, so it shows up a little later. The reply is empty, so nobody can see from it if an idempotency_key was used before. Before you upload a file again, wait a little and look at transactions.listAttachments. |
| `webhookSubscriptions.create` | `qonto.api.webhookSubscriptions.create` | `destructive` | Send events of the company to an address of yours. The reply shows the secret that signs them, this once. |
| `webhookSubscriptions.delete` | `qonto.api.webhookSubscriptions.delete` | `destructive` | Delete a webhook. Its events stop at once. |
| `webhookSubscriptions.get` | `qonto.api.webhookSubscriptions.get` | `read` | Read one webhook. Only the host of its address shows. |
| `webhookSubscriptions.list` | `qonto.api.webhookSubscriptions.list` | `read` | List the webhooks. Only the host of each address shows. |
| `webhookSubscriptions.replace` | `qonto.api.webhookSubscriptions.replace` | `destructive` | Replace the address and the events of a webhook. Events you leave out stop. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 49 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/qonto

## License

Apache-2.0
