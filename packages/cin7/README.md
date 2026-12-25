# @corsair-dev/cin7

Run inventory in Cin7 Core: products, stock, sales, purchases, production, customers, suppliers and accounts.

## Install

```bash
pnpm add @corsair-dev/cin7
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `cin7.api.account.get` | `read` | Read the company: currency, time zone, units, lock date and defaults. |
| `accounts.create` | `cin7.api.accounts.create` | `destructive` | Add an account of the chart of accounts. |
| `accounts.delete` | `cin7.api.accounts.delete` | `destructive` | Delete an account of the chart of accounts. |
| `accounts.list` | `cin7.api.accounts.list` | `read` | List the chart of accounts. |
| `accounts.update` | `cin7.api.accounts.update` | `destructive` | Change an account of the chart of accounts. Cin7 does not say whether fields you leave out stay, so read the record first. |
| `advancedPurchaseJournals.delete` | `cin7.api.advancedPurchaseJournals.delete` | `destructive` | Delete the manual journals of an advanced purchase. |
| `advancedPurchaseJournals.get` | `cin7.api.advancedPurchaseJournals.get` | `read` | Read the manual journals of an advanced purchase. |
| `advancedPurchaseJournals.save` | `cin7.api.advancedPurchaseJournals.save` | `destructive` | Write the manual journals of an advanced purchase and authorise them if you like. Authorised ones are booked. It takes the place of the journals that are there, booked ones included. Lines you send replace the lines it has, so send all of them. |
| `advancedPurchaseJournals.saveDraft` | `cin7.api.advancedPurchaseJournals.saveDraft` | `destructive` | Write the manual journals of an advanced purchase as a draft. It takes the place of the journals that are there, booked ones included. Lines you send replace the lines it has, so send all of them. |
| `advancedPurchasePayments.create` | `cin7.api.advancedPurchasePayments.create` | `destructive` | Record a payment, refund or prepayment of an advanced purchase. |
| `advancedPurchasePayments.delete` | `cin7.api.advancedPurchasePayments.delete` | `destructive` | Delete a recorded payment of an advanced purchase, with what it was used for unless DeleteAllocation is false. |
| `advancedPurchasePayments.list` | `cin7.api.advancedPurchasePayments.list` | `read` | Read the payments, refunds and prepayments of an advanced purchase. |
| `advancedPurchasePayments.update` | `cin7.api.advancedPurchasePayments.update` | `destructive` | Change a recorded payment of an advanced purchase. A prepayment cannot be changed. |
| `advancedPurchases.create` | `cin7.api.advancedPurchases.create` | `write` | Start an advanced purchase from a supplier. It has no lines yet. |
| `advancedPurchases.get` | `cin7.api.advancedPurchases.get` | `read` | Read an advanced purchase, which can have several receipts and invoices. |
| `advancedPurchases.getCreditNotes` | `cin7.api.advancedPurchases.getCreditNotes` | `read` | Read the credit notes of an advanced purchase. |
| `advancedPurchases.getInvoices` | `cin7.api.advancedPurchases.getInvoices` | `read` | Read the invoices of an advanced purchase. |
| `advancedPurchases.getPutAway` | `cin7.api.advancedPurchases.getPutAway` | `read` | Read where received goods were put. |
| `advancedPurchases.getReceipts` | `cin7.api.advancedPurchases.getReceipts` | `read` | Read the goods received for an advanced purchase. |
| `advancedPurchases.saveCreditNote` | `cin7.api.advancedPurchases.saveCreditNote` | `destructive` | Write the credit note of an advanced purchase and authorise it if you like. An authorised credit note is booked and can take goods out of stock. It overwrites the lines and the additional charges that are there, so send all of them. |
| `advancedPurchases.saveCreditNoteDraft` | `cin7.api.advancedPurchases.saveCreditNoteDraft` | `write` | Write the credit note of an advanced purchase as a draft. It overwrites the lines and the additional charges that are there, so send all of them. |
| `advancedPurchases.saveInvoice` | `cin7.api.advancedPurchases.saveInvoice` | `destructive` | Write the invoice of an advanced purchase and authorise it if you like. An authorised invoice is booked and due. It overwrites the lines and the additional charges that are there, so send all of them. |
| `advancedPurchases.saveInvoiceDraft` | `cin7.api.advancedPurchases.saveInvoiceDraft` | `write` | Write the invoice of an advanced purchase as a draft. It overwrites the lines and the additional charges that are there, so send all of them. |
| `advancedPurchases.savePutAway` | `cin7.api.advancedPurchases.savePutAway` | `destructive` | Write where received goods go and authorise it if you like, which moves the stock. It only adds lines. One with the same product, location, batch and expiry date as a line that is there is an error. To authorise what is there, send the status AUTHORISED with an empty list of lines. |
| `advancedPurchases.savePutAwayDraft` | `cin7.api.advancedPurchases.savePutAwayDraft` | `write` | Write where received goods go as a draft. It only adds lines. One with the same product, location, batch and expiry date as a line that is there is an error. advancedPurchases.savePutAway authorises what is there. |
| `advancedPurchases.saveReceipt` | `cin7.api.advancedPurchases.saveReceipt` | `destructive` | Write the goods received for an advanced purchase and authorise it if you like. Authorised goods are added to stock. It only adds lines. One with the same product, location, batch and expiry date as a line that is there is an error. To authorise what is there, send the status AUTHORISED with an empty list of lines. advancedPurchases.updateReceipt changes lines. |
| `advancedPurchases.saveReceiptDraft` | `cin7.api.advancedPurchases.saveReceiptDraft` | `write` | Write the goods received for an advanced purchase as a draft. It only adds lines. One with the same product, location, batch and expiry date as a line that is there is an error. advancedPurchases.saveReceipt authorises what is there. advancedPurchases.updateReceipt changes lines. |
| `advancedPurchases.undo` | `cin7.api.advancedPurchases.undo` | `destructive` | Undo an advanced purchase with everything in it. Cin7 does not say what happens to stock and accounts, so read it again afterwards. |
| `advancedPurchases.update` | `cin7.api.advancedPurchases.update` | `destructive` | Change the supplier, terms, address or location of an advanced purchase. Cin7 does not say whether fields you leave out stay, so read the record first. Its status, lines, documents and payments have operations of their own, and are left out if you send them here. |
| `advancedPurchases.updateReceipt` | `cin7.api.advancedPurchases.updateReceipt` | `destructive` | Change the goods received for an advanced purchase, or authorise them. Authorised goods are added to stock. |
| `advancedPurchases.void` | `cin7.api.advancedPurchases.void` | `destructive` | Void an advanced purchase with everything in it. Cin7 does not say what happens to stock and accounts, so read it again afterwards. |
| `assemblies.create` | `cin7.api.assemblies.create` | `destructive` | Write an assembly of finished goods. With the status COMPLETED, materials leave stock and the finished goods come in. |
| `assemblies.createDraft` | `cin7.api.assemblies.createDraft` | `write` | Write an assembly of finished goods as a draft. |
| `assemblies.get` | `cin7.api.assemblies.get` | `read` | Read an assembly of finished goods with its lines. |
| `assemblies.getOrder` | `cin7.api.assemblies.getOrder` | `read` | Read the material list of an assembly. |
| `assemblies.getPick` | `cin7.api.assemblies.getPick` | `read` | Read what was picked for an assembly. |
| `assemblies.list` | `cin7.api.assemblies.list` | `read` | List assemblies of finished goods. |
| `assemblies.saveOrder` | `cin7.api.assemblies.saveOrder` | `destructive` | Write the material list of an assembly and authorise it if you like. Lines you send replace the lines it has, so send all of them. |
| `assemblies.saveOrderDraft` | `cin7.api.assemblies.saveOrderDraft` | `write` | Write the material list of an assembly as a draft. Lines you send replace the lines it has, so send all of them. |
| `assemblies.savePick` | `cin7.api.assemblies.savePick` | `destructive` | Pick the materials of an assembly or complete it, which changes stock. Lines you send replace the lines it has, so send all of them. |
| `assemblies.undo` | `cin7.api.assemblies.undo` | `destructive` | Undo an assembly of finished goods. Cin7 does not say what happens to stock and accounts, so read it again afterwards. |
| `assemblies.update` | `cin7.api.assemblies.update` | `destructive` | Change an assembly before it is authorised: its product, location, quantity, accounts and dates. ID is its TaskID. assemblies.saveOrder writes its materials and assemblies.savePick completes it. |
| `assemblies.void` | `cin7.api.assemblies.void` | `destructive` | Void an assembly of finished goods. Cin7 does not say what happens to stock and accounts, so read it again afterwards. |
| `attributeSets.create` | `cin7.api.attributeSets.create` | `write` | Add a set of extra product fields. |
| `attributeSets.delete` | `cin7.api.attributeSets.delete` | `destructive` | Delete a set of extra product fields. |
| `attributeSets.list` | `cin7.api.attributeSets.list` | `read` | List the sets of extra product fields. |
| `attributeSets.update` | `cin7.api.attributeSets.update` | `destructive` | Change a set of extra product fields. Cin7 does not say whether fields you leave out stay, so read the record first. |
| `bankAccounts.list` | `cin7.api.bankAccounts.list` | `read` | List the bank accounts. |
| `bankTransfers.create` | `cin7.api.bankTransfers.create` | `destructive` | Record a transfer between your bank accounts. A completed record is booked. |
| `bankTransfers.createDraft` | `cin7.api.bankTransfers.createDraft` | `write` | Record a transfer between your bank accounts as a draft. |
| `bankTransfers.get` | `cin7.api.bankTransfers.get` | `read` | Read a record of a transfer between your bank accounts. |
| `bankTransfers.undo` | `cin7.api.bankTransfers.undo` | `destructive` | Undo a record of a transfer between your bank accounts. Cin7 does not say what happens to stock and accounts, so read it again afterwards. |
| `bankTransfers.update` | `cin7.api.bankTransfers.update` | `destructive` | Change a record of a transfer between your bank accounts, or complete it so it is booked. Lines you send replace the lines it has, so send all of them. |
| `bankTransfers.void` | `cin7.api.bankTransfers.void` | `destructive` | Void a record of a transfer between your bank accounts. Cin7 does not say what happens to stock and accounts, so read it again afterwards. |
| `brands.create` | `cin7.api.brands.create` | `write` | Add a brand. |
| `brands.delete` | `cin7.api.brands.delete` | `destructive` | Delete a brand. |
| `brands.list` | `cin7.api.brands.list` | `read` | List brands. |
| `brands.update` | `cin7.api.brands.update` | `write` | Change a brand. |
| `carriers.create` | `cin7.api.carriers.create` | `write` | Add a carrier. |
| `carriers.delete` | `cin7.api.carriers.delete` | `destructive` | Delete a carrier. |
| `carriers.list` | `cin7.api.carriers.list` | `read` | List carriers. |
| `carriers.update` | `cin7.api.carriers.update` | `destructive` | Change a carrier. Cin7 does not say whether fields you leave out stay, so read the record first. |
| `categories.create` | `cin7.api.categories.create` | `write` | Add a product category. |
| `categories.delete` | `cin7.api.categories.delete` | `destructive` | Delete a product category. |
| `categories.list` | `cin7.api.categories.list` | `read` | List product categories. |
| `categories.update` | `cin7.api.categories.update` | `write` | Change a product category. |
| `companyAddresses.create` | `cin7.api.companyAddresses.create` | `write` | Add an address of your company. |
| `companyAddresses.delete` | `cin7.api.companyAddresses.delete` | `destructive` | Delete an address of your company. |
| `companyAddresses.list` | `cin7.api.companyAddresses.list` | `read` | List the addresses of your company. |
| `companyAddresses.update` | `cin7.api.companyAddresses.update` | `destructive` | Change an address of your company. Cin7 does not say whether fields you leave out stay, so read the record first. |
| `companyContacts.create` | `cin7.api.companyContacts.create` | `write` | Add a contact person of your company. |
| `companyContacts.delete` | `cin7.api.companyContacts.delete` | `destructive` | Delete a contact person of your company. |
| `companyContacts.list` | `cin7.api.companyContacts.list` | `read` | List the contact persons of your company. |
| `companyContacts.update` | `cin7.api.companyContacts.update` | `destructive` | Change a contact person of your company. Cin7 does not say whether fields you leave out stay, so read the record first. |
| `crmTaskCategories.create` | `cin7.api.crmTaskCategories.create` | `write` | Add a category of CRM tasks. |
| `crmTaskCategories.delete` | `cin7.api.crmTaskCategories.delete` | `destructive` | Delete a category of CRM tasks. |
| `crmTaskCategories.list` | `cin7.api.crmTaskCategories.list` | `read` | List the categories of CRM tasks. |
| `crmTaskCategories.update` | `cin7.api.crmTaskCategories.update` | `destructive` | Change a category of CRM tasks. Cin7 does not say whether fields you leave out stay, so read the record first. |
| `crmTasks.create` | `cin7.api.crmTasks.create` | `write` | Add a CRM task. |
| `crmTasks.list` | `cin7.api.crmTasks.list` | `read` | List CRM tasks. |
| `crmTasks.update` | `cin7.api.crmTasks.update` | `destructive` | Change a CRM task. Cin7 does not say whether fields you leave out stay, so read the record first. |
| `crmWorkflows.create` | `cin7.api.crmWorkflows.create` | `write` | Add a CRM workflow. |
| `crmWorkflows.list` | `cin7.api.crmWorkflows.list` | `read` | List CRM workflows. |
| `crmWorkflows.start` | `cin7.api.crmWorkflows.start` | `destructive` | Start a CRM workflow for a customer, lead or opportunity, which creates its tasks. |
| `crmWorkflows.update` | `cin7.api.crmWorkflows.update` | `destructive` | Change a CRM workflow. Cin7 does not say whether fields you leave out stay, so read the record first. |
| `customers.create` | `cin7.api.customers.create` | `write` | Add a customer. |
| `customers.deleteTemplate` | `cin7.api.customers.deleteTemplate` | `destructive` | Take a default document template off a customer. |
| `customers.list` | `cin7.api.customers.list` | `read` | List customers with their addresses, contacts and terms. Filter by ID, name, or the part of a contact. |
| `customers.listCredits` | `cin7.api.customers.listCredits` | `read` | List the credit that customers still have, or have used. |
| `customers.listTemplates` | `cin7.api.customers.listTemplates` | `read` | List the document templates set for customers. |
| `customers.setTemplate` | `cin7.api.customers.setTemplate` | `write` | Set a default document template for a customer. |
| `customers.update` | `cin7.api.customers.update` | `destructive` | Change any field of a customer, including discount, credit limit, price tier, tax and whether it is active. New sales use them. Cin7 does not say whether fields you leave out stay, so read the record first. |
| `customPrices.create` | `cin7.api.customPrices.create` | `destructive` | Give customers their own prices for products. |
| `customPrices.delete` | `cin7.api.customPrices.delete` | `destructive` | Delete the price that a customer has for a product. |
| `customPrices.update` | `cin7.api.customPrices.update` | `destructive` | Change the prices that customers have for products. |
| `deals.create` | `cin7.api.deals.create` | `destructive` | Add a product deal, such as buy two and get one free. Sales in its period use it. |
| `deals.list` | `cin7.api.deals.list` | `read` | List product deals. |
| `deals.update` | `cin7.api.deals.update` | `destructive` | Change a product deal, such as buy two and get one free. Sales in its period use it. Cin7 does not say whether fields you leave out stay, so read the record first. |
| `disassemblies.create` | `cin7.api.disassemblies.create` | `destructive` | Write a disassembly of a product into its parts. With the status COMPLETED, the product leaves stock and its parts come in. |
| `disassemblies.createDraft` | `cin7.api.disassemblies.createDraft` | `write` | Write a disassembly of a product into its parts as a draft. |
| `disassemblies.get` | `cin7.api.disassemblies.get` | `read` | Read a disassembly of a product into its parts with its lines. |
| `disassemblies.getOrder` | `cin7.api.disassemblies.getOrder` | `read` | Read the parts of a disassembly. |
| `disassemblies.list` | `cin7.api.disassemblies.list` | `read` | List disassemblies. |
| `disassemblies.saveOrder` | `cin7.api.disassemblies.saveOrder` | `destructive` | Write the parts of a disassembly, start it or complete it, which changes stock. Lines you send replace the lines it has, so send all of them. |
| `disassemblies.undo` | `cin7.api.disassemblies.undo` | `destructive` | Undo a disassembly of a product into its parts. Cin7 does not say what happens to stock and accounts, so read it again afterwards. |
| `disassemblies.void` | `cin7.api.disassemblies.void` | `destructive` | Void a disassembly of a product into its parts. Cin7 does not say what happens to stock and accounts, so read it again afterwards. |
| `discounts.create` | `cin7.api.discounts.create` | `destructive` | Add a product discount. Sales in its period use it. |
| `discounts.list` | `cin7.api.discounts.list` | `read` | List product discounts. |
| `discounts.update` | `cin7.api.discounts.update` | `destructive` | Change a product discount. Sales in its period use it. Cin7 does not say whether fields you leave out stay, so read the record first. |
| `factoryCalendars.create` | `cin7.api.factoryCalendars.create` | `write` | Set up the working days of a year. |
| `factoryCalendars.get` | `cin7.api.factoryCalendars.get` | `read` | Read the working days of a year. |
| `factoryCalendars.update` | `cin7.api.factoryCalendars.update` | `destructive` | Change the working days of a year. The days you send replace the old ones, and production is planned around them. |
| `fixedAssetTypes.create` | `cin7.api.fixedAssetTypes.create` | `write` | Add a type of fixed asset. |
| `fixedAssetTypes.list` | `cin7.api.fixedAssetTypes.list` | `read` | List the types of fixed assets. |
| `fixedAssetTypes.update` | `cin7.api.fixedAssetTypes.update` | `destructive` | Change a type of fixed asset. Cin7 does not say whether fields you leave out stay, so read the record first. |
| `fulfilments.create` | `cin7.api.fulfilments.create` | `destructive` | Start a fulfilment for an authorised order. A second one turns a Simple Sale into an Advanced Sale. |
| `fulfilments.getPack` | `cin7.api.fulfilments.getPack` | `read` | Read the packing of a fulfilment. |
| `fulfilments.getPick` | `cin7.api.fulfilments.getPick` | `read` | Read the picking of a fulfilment. |
| `fulfilments.getShipment` | `cin7.api.fulfilments.getShipment` | `read` | Read the shipment of a fulfilment. |
| `fulfilments.list` | `cin7.api.fulfilments.list` | `read` | Read the fulfilments of a sale with picking, packing and shipping. |
| `fulfilments.savePack` | `cin7.api.fulfilments.savePack` | `destructive` | Write the packing list of a fulfilment and authorise it if you like. Authorised packing is ready to ship. Lines you send replace the lines it has, so send all of them. |
| `fulfilments.savePackDraft` | `cin7.api.fulfilments.savePackDraft` | `write` | Write the packing list of a fulfilment as a draft. Lines you send replace the lines it has, so send all of them. |
| `fulfilments.savePick` | `cin7.api.fulfilments.savePick` | `destructive` | Write the pick list of a fulfilment and authorise it if you like. Authorised picking takes the goods out of stock. Lines you send replace the lines it has, so send all of them. |
| `fulfilments.savePickDraft` | `cin7.api.fulfilments.savePickDraft` | `write` | Write the pick list of a fulfilment as a draft. Lines you send replace the lines it has, so send all of them. |
| `fulfilments.saveShipment` | `cin7.api.fulfilments.saveShipment` | `destructive` | Write the shipment of a fulfilment and authorise it if you like. An authorised shipment counts as sent. Lines you send replace the lines it has, so send all of them. |
| `fulfilments.saveShipmentDraft` | `cin7.api.fulfilments.saveShipmentDraft` | `write` | Write the shipment of a fulfilment as a draft. Lines you send replace the lines it has, so send all of them. |
| `fulfilments.undo` | `cin7.api.fulfilments.undo` | `destructive` | Undo a fulfilment of an advanced sale. Cin7 does not say what happens to stock and accounts, so read it again afterwards. |
| `fulfilments.updatePack` | `cin7.api.fulfilments.updatePack` | `destructive` | Change the packing list of a fulfilment, or authorise it. Authorised packing is ready to ship. |
| `fulfilments.updatePick` | `cin7.api.fulfilments.updatePick` | `destructive` | Change the pick list of a fulfilment, or authorise it. Authorised picking takes the goods out of stock. |
| `fulfilments.updateShipment` | `cin7.api.fulfilments.updateShipment` | `destructive` | Change the shipment of a fulfilment, or authorise it. An authorised shipment counts as sent. |
| `fulfilments.void` | `cin7.api.fulfilments.void` | `destructive` | Void a fulfilment of an advanced sale. Cin7 does not say what happens to stock and accounts, so read it again afterwards. |
| `journals.create` | `cin7.api.journals.create` | `destructive` | Write a journal. A completed one is booked. |
| `journals.createDraft` | `cin7.api.journals.createDraft` | `write` | Write a journal as a draft. |
| `journals.list` | `cin7.api.journals.list` | `read` | List journals, or read one by TaskID. |
| `journals.undo` | `cin7.api.journals.undo` | `destructive` | Undo a journal. Cin7 does not say what happens to stock and accounts, so read it again afterwards. |
| `journals.update` | `cin7.api.journals.update` | `destructive` | Change a journal, or complete it so it is booked. Lines you send replace the lines it has, so send all of them. |
| `journals.void` | `cin7.api.journals.void` | `destructive` | Void a journal. Cin7 does not say what happens to stock and accounts, so read it again afterwards. |
| `leads.create` | `cin7.api.leads.create` | `write` | Add a lead. |
| `leads.list` | `cin7.api.leads.list` | `read` | List leads. |
| `leads.update` | `cin7.api.leads.update` | `destructive` | Change a lead. Cin7 does not say whether fields you leave out stay, so read the record first. |
| `locations.create` | `cin7.api.locations.create` | `write` | Add a location or a bin. Bins can be added and deleted, but not changed. locations.update makes it the default. |
| `locations.delete` | `cin7.api.locations.delete` | `destructive` | Delete a location or a bin. |
| `locations.list` | `cin7.api.locations.list` | `read` | List locations with their bins. |
| `locations.update` | `cin7.api.locations.update` | `destructive` | Change a location or a bin. Bins can be added and deleted, but not changed. Cin7 does not say whether fields you leave out stay, so read the record first. |
| `moneyTasks.create` | `cin7.api.moneyTasks.create` | `destructive` | Record money spent or received. A completed record is booked. |
| `moneyTasks.createDraft` | `cin7.api.moneyTasks.createDraft` | `write` | Record money spent or received as a draft. |
| `moneyTasks.get` | `cin7.api.moneyTasks.get` | `read` | Read a record of money spent or received. |
| `moneyTasks.list` | `cin7.api.moneyTasks.list` | `read` | List money spent, money received and bank transfers. |
| `moneyTasks.undo` | `cin7.api.moneyTasks.undo` | `destructive` | Undo a record of money spent or received. Cin7 does not say what happens to stock and accounts, so read it again afterwards. |
| `moneyTasks.update` | `cin7.api.moneyTasks.update` | `destructive` | Change a record of money spent or received, or complete it so it is booked. Lines you send replace the lines it has, so send all of them. |
| `moneyTasks.void` | `cin7.api.moneyTasks.void` | `destructive` | Void a record of money spent or received. Cin7 does not say what happens to stock and accounts, so read it again afterwards. |
| `opportunities.create` | `cin7.api.opportunities.create` | `write` | Add a sales opportunity. |
| `opportunities.list` | `cin7.api.opportunities.list` | `read` | List sales opportunities. |
| `opportunities.undo` | `cin7.api.opportunities.undo` | `destructive` | Undo a sales opportunity. Cin7 does not say what happens to stock and accounts, so read it again afterwards. |
| `opportunities.update` | `cin7.api.opportunities.update` | `destructive` | Change a sales opportunity. Cin7 does not say whether fields you leave out stay, so read the record first. |
| `opportunities.void` | `cin7.api.opportunities.void` | `destructive` | Void a sales opportunity. Cin7 does not say what happens to stock and accounts, so read it again afterwards. |
| `paymentTerms.create` | `cin7.api.paymentTerms.create` | `write` | Add a payment term. paymentTerms.update makes it the default. |
| `paymentTerms.delete` | `cin7.api.paymentTerms.delete` | `destructive` | Delete a payment term. |
| `paymentTerms.list` | `cin7.api.paymentTerms.list` | `read` | List payment terms. |
| `paymentTerms.update` | `cin7.api.paymentTerms.update` | `destructive` | Change a payment term. Cin7 does not say whether fields you leave out stay, so read the record first. |
| `priceTiers.list` | `cin7.api.priceTiers.list` | `read` | List the names of the price tiers. |
| `productFamilies.attachFile` | `cin7.api.productFamilies.attachFile` | `write` | Add an image or a file to a product family. |
| `productFamilies.create` | `cin7.api.productFamilies.create` | `write` | Add a product family. |
| `productFamilies.deleteAttachment` | `cin7.api.productFamilies.deleteAttachment` | `destructive` | Delete an image or file of a product family. |
| `productFamilies.list` | `cin7.api.productFamilies.list` | `read` | List product families, which hold the variants of a product. |
| `productFamilies.listAttachments` | `cin7.api.productFamilies.listAttachments` | `read` | List the images and files of a product family. |
| `productFamilies.update` | `cin7.api.productFamilies.update` | `destructive` | Change a product family, including its prices and costing. Products you send are added or changed, and none are taken out. |
| `productionBoms.create` | `cin7.api.productionBoms.create` | `write` | Write down how a product or a product family is made. This does not replace what is there. With IsDefault, new production orders use this one. |
| `productionBoms.delete` | `cin7.api.productionBoms.delete` | `destructive` | Delete how a product is made. Cin7 asks for both the product and the product family. |
| `productionBoms.get` | `cin7.api.productionBoms.get` | `read` | Read how a product is made: operations, materials and times. Cin7 asks for both the product and the product family. |
| `productionBoms.update` | `cin7.api.productionBoms.update` | `destructive` | Change how a product is made. Send it whole. |
| `productionOrders.attachFile` | `cin7.api.productionOrders.attachFile` | `write` | Add an image or a file to a production order. |
| `productionOrders.authorise` | `cin7.api.productionOrders.authorise` | `destructive` | Authorise a production order and plan its capacity. |
| `productionOrders.create` | `cin7.api.productionOrders.create` | `write` | Write a production order. |
| `productionOrders.deleteAttachment` | `cin7.api.productionOrders.deleteAttachment` | `destructive` | Delete a file of a production order. |
| `productionOrders.get` | `cin7.api.productionOrders.get` | `read` | Read a production order with its operations and materials. |
| `productionOrders.getReferenceData` | `cin7.api.productionOrders.getReferenceData` | `read` | Read the lists that production orders refer to. |
| `productionOrders.list` | `cin7.api.productionOrders.list` | `read` | List production orders by status, location or date. |
| `productionOrders.listAttachments` | `cin7.api.productionOrders.listAttachments` | `read` | List the files of a production order. |
| `productionOrders.markAttachment` | `cin7.api.productionOrders.markAttachment` | `write` | Mark a file of a production order as processed or not. |
| `productionOrders.release` | `cin7.api.productionOrders.release` | `destructive` | Release a production order to the floor. |
| `productionOrders.undo` | `cin7.api.productionOrders.undo` | `destructive` | Undo a production order. |
| `productionOrders.update` | `cin7.api.productionOrders.update` | `write` | Change a production order that is still a draft or planned. Few fields can change. |
| `productionOrders.void` | `cin7.api.productionOrders.void` | `destructive` | Void a production order. |
| `productionResources.create` | `cin7.api.productionResources.create` | `write` | Add a production resource. |
| `productionResources.delete` | `cin7.api.productionResources.delete` | `destructive` | Delete a production resource. |
| `productionResources.get` | `cin7.api.productionResources.get` | `read` | Read one production resource with capacity and costs. |
| `productionResources.list` | `cin7.api.productionResources.list` | `read` | List machines and people that production uses. |
| `productionResources.update` | `cin7.api.productionResources.update` | `destructive` | Change a production resource. Its capacities, costs and remarks can only be added or deleted. Cin7 sets a switch to false when it is left out, so give all of them. |
| `productionRuns.complete` | `cin7.api.productionRuns.complete` | `destructive` | Complete a run. |
| `productionRuns.completeOperation` | `cin7.api.productionRuns.completeOperation` | `destructive` | Complete an operation of a run. |
| `productionRuns.create` | `cin7.api.productionRuns.create` | `destructive` | Start new runs of a production order. |
| `productionRuns.list` | `cin7.api.productionRuns.list` | `read` | Read the runs of a production order. |
| `productionRuns.resumeOperation` | `cin7.api.productionRuns.resumeOperation` | `destructive` | Go on with a paused operation of a run. |
| `productionRuns.saveJournals` | `cin7.api.productionRuns.saveJournals` | `destructive` | Write the manual journals of a run, which adds costs to it. |
| `productionRuns.startOperation` | `cin7.api.productionRuns.startOperation` | `destructive` | Start an operation of a run. InputProducts can name the quantities and batches it uses. |
| `productionRuns.suspendOperation` | `cin7.api.productionRuns.suspendOperation` | `destructive` | Pause an operation of a run. |
| `productionRuns.undo` | `cin7.api.productionRuns.undo` | `destructive` | Undo a run. |
| `productionRuns.update` | `cin7.api.productionRuns.update` | `destructive` | Change the quantity of a run. |
| `productionRuns.void` | `cin7.api.productionRuns.void` | `destructive` | Void a run. |
| `products.attachFile` | `cin7.api.products.attachFile` | `write` | Add an image or a file to a product. |
| `products.create` | `cin7.api.products.create` | `write` | Add a product. |
| `products.deleteAttachment` | `cin7.api.products.deleteAttachment` | `destructive` | Delete an image or file of a product. |
| `products.list` | `cin7.api.products.list` | `read` | List products, or find one by ID, name or SKU. Suppliers, materials, movements and prices come only when you ask for them. |
| `products.listAttachments` | `cin7.api.products.listAttachments` | `read` | List the images and files of a product with their links. |
| `products.listAvailability` | `cin7.api.products.listAvailability` | `read` | Read stock by product, location and batch: on hand, allocated, available and on order. |
| `products.update` | `cin7.api.products.update` | `destructive` | Change any field of a product, including prices, costing, accounts, materials, automatic assembly and whether it is active. Cin7 does not say whether fields you leave out stay, so read the record first. |
| `productSuppliers.create` | `cin7.api.productSuppliers.create` | `write` | Link suppliers to products. |
| `productSuppliers.delete` | `cin7.api.productSuppliers.delete` | `destructive` | Take a supplier off a product, with its options and reorder rules. |
| `productSuppliers.list` | `cin7.api.productSuppliers.list` | `read` | List who supplies a product, with price, lead time and reorder rules. |
| `productSuppliers.update` | `cin7.api.productSuppliers.update` | `destructive` | Change the prices, lead times or reorder rules that a supplier has for products. Cin7 does not say whether fields you leave out stay, so read the record first. |
| `purchaseCreditNotes.delete` | `cin7.api.purchaseCreditNotes.delete` | `destructive` | Delete a credit note of an advanced purchase. |
| `purchaseCreditNotes.list` | `cin7.api.purchaseCreditNotes.list` | `read` | List the credit notes of all purchases. |
| `purchaseInvoices.undo` | `cin7.api.purchaseInvoices.undo` | `destructive` | Undo an invoice of an advanced purchase. Cin7 does not say what happens to stock and accounts, so read it again afterwards. |
| `purchaseInvoices.void` | `cin7.api.purchaseInvoices.void` | `destructive` | Void an invoice of an advanced purchase. Cin7 does not say what happens to stock and accounts, so read it again afterwards. |
| `purchaseJournals.get` | `cin7.api.purchaseJournals.get` | `read` | Read the manual journals of a purchase. |
| `purchaseJournals.save` | `cin7.api.purchaseJournals.save` | `destructive` | Write the manual journals of a purchase and authorise them if you like. Authorised ones are booked. It takes the place of the journals that are there, booked ones included. Lines you send replace the lines it has, so send all of them. |
| `purchaseJournals.saveDraft` | `cin7.api.purchaseJournals.saveDraft` | `destructive` | Write the manual journals of a purchase as a draft. It takes the place of the journals that are there, booked ones included. Lines you send replace the lines it has, so send all of them. |
| `purchasePayments.create` | `cin7.api.purchasePayments.create` | `destructive` | Record a payment, refund or prepayment of a purchase. |
| `purchasePayments.delete` | `cin7.api.purchasePayments.delete` | `destructive` | Delete a recorded payment of a purchase, with what it was used for unless DeleteAllocation is false. |
| `purchasePayments.list` | `cin7.api.purchasePayments.list` | `read` | Read the payments, refunds and prepayments of a purchase. |
| `purchasePayments.update` | `cin7.api.purchasePayments.update` | `destructive` | Change a recorded payment of a purchase. A prepayment cannot be changed. |
| `purchaseReceipts.undo` | `cin7.api.purchaseReceipts.undo` | `destructive` | Undo a receipt of an advanced purchase. Cin7 does not say what happens to stock and accounts, so read it again afterwards. |
| `purchaseReceipts.void` | `cin7.api.purchaseReceipts.void` | `destructive` | Void a receipt of an advanced purchase. Cin7 does not say what happens to stock and accounts, so read it again afterwards. |
| `purchases.attachFile` | `cin7.api.purchases.attachFile` | `write` | Add an image or a file to a purchase. |
| `purchases.create` | `cin7.api.purchases.create` | `write` | Start a purchase from a supplier. It has no lines yet. |
| `purchases.deleteAttachment` | `cin7.api.purchases.deleteAttachment` | `destructive` | Delete a file of a purchase. |
| `purchases.get` | `cin7.api.purchases.get` | `read` | Read a purchase, with order, receipts, invoices and payments. |
| `purchases.getCreditNotes` | `cin7.api.purchases.getCreditNotes` | `read` | Read the credit notes of a purchase. |
| `purchases.getInvoices` | `cin7.api.purchases.getInvoices` | `read` | Read the invoices of a purchase. |
| `purchases.getOrder` | `cin7.api.purchases.getOrder` | `read` | Read the order of a purchase. |
| `purchases.getReceipts` | `cin7.api.purchases.getReceipts` | `read` | Read the goods received for a purchase. |
| `purchases.list` | `cin7.api.purchases.list` | `read` | List purchases with the status of order, receipt, invoice and payment. Search by number or supplier. |
| `purchases.listAttachments` | `cin7.api.purchases.listAttachments` | `read` | List the files of a purchase. |
| `purchases.saveCreditNote` | `cin7.api.purchases.saveCreditNote` | `destructive` | Write the credit note of a purchase and authorise it if you like. An authorised credit note is booked and can take goods out of stock. It overwrites the lines and the additional charges that are there, so send all of them. |
| `purchases.saveCreditNoteDraft` | `cin7.api.purchases.saveCreditNoteDraft` | `write` | Write the credit note of a purchase as a draft. It overwrites the lines and the additional charges that are there, so send all of them. |
| `purchases.saveInvoice` | `cin7.api.purchases.saveInvoice` | `destructive` | Write the invoice of a purchase and authorise it if you like. An authorised invoice is booked and due. It overwrites the lines and the additional charges that are there, so send all of them. |
| `purchases.saveInvoiceDraft` | `cin7.api.purchases.saveInvoiceDraft` | `write` | Write the invoice of a purchase as a draft. It overwrites the lines and the additional charges that are there, so send all of them. |
| `purchases.saveOrder` | `cin7.api.purchases.saveOrder` | `destructive` | Write the order of a purchase and authorise it if you like. It then counts as on order. It overwrites the lines and the additional charges that are there, so send all of them. |
| `purchases.saveOrderDraft` | `cin7.api.purchases.saveOrderDraft` | `write` | Write the order of a purchase as a draft. It overwrites the lines and the additional charges that are there, so send all of them. |
| `purchases.saveReceipt` | `cin7.api.purchases.saveReceipt` | `destructive` | Write the goods received for a purchase and authorise it if you like. Authorised goods are added to stock. It only adds lines. One with the same product, location, batch and expiry date as a line that is there is an error. To authorise what is there, send the status AUTHORISED with an empty list of lines. |
| `purchases.saveReceiptDraft` | `cin7.api.purchases.saveReceiptDraft` | `write` | Write the goods received for a purchase as a draft. It only adds lines. One with the same product, location, batch and expiry date as a line that is there is an error. purchases.saveReceipt authorises what is there. |
| `purchases.undo` | `cin7.api.purchases.undo` | `destructive` | Undo a purchase with everything in it. Cin7 does not say what happens to stock and accounts, so read it again afterwards. |
| `purchases.update` | `cin7.api.purchases.update` | `destructive` | Change the supplier, terms, address or location of a purchase. Cin7 does not say whether fields you leave out stay, so read the record first. Its status, lines, documents and payments have operations of their own, and are left out if you send them here. |
| `purchases.void` | `cin7.api.purchases.void` | `destructive` | Void a purchase with everything in it. Cin7 does not say what happens to stock and accounts, so read it again afterwards. |
| `saleCreditNotes.list` | `cin7.api.saleCreditNotes.list` | `read` | List the credit notes of all sales. |
| `saleCreditNotes.undo` | `cin7.api.saleCreditNotes.undo` | `destructive` | Undo a credit note of a sale. Cin7 does not say what happens to stock and accounts, so read it again afterwards. |
| `saleCreditNotes.void` | `cin7.api.saleCreditNotes.void` | `destructive` | Void a credit note of a sale. Cin7 does not say what happens to stock and accounts, so read it again afterwards. |
| `saleInvoices.undo` | `cin7.api.saleInvoices.undo` | `destructive` | Undo an invoice of an advanced sale. Cin7 does not say what happens to stock and accounts, so read it again afterwards. |
| `saleInvoices.void` | `cin7.api.saleInvoices.void` | `destructive` | Void an invoice of an advanced sale. Cin7 does not say what happens to stock and accounts, so read it again afterwards. |
| `saleJournals.get` | `cin7.api.saleJournals.get` | `read` | Read the manual journals of a sale. |
| `saleJournals.save` | `cin7.api.saleJournals.save` | `destructive` | Write the manual journals of a sale and authorise them if you like. Authorised ones are booked. It takes the place of the journals that are there, booked ones included. Lines you send replace the lines it has, so send all of them. |
| `saleJournals.saveDraft` | `cin7.api.saleJournals.saveDraft` | `destructive` | Write the manual journals of a sale as a draft. It takes the place of the journals that are there, booked ones included. Lines you send replace the lines it has, so send all of them. |
| `salePayments.create` | `cin7.api.salePayments.create` | `destructive` | Record a payment, refund or prepayment of a sale. |
| `salePayments.delete` | `cin7.api.salePayments.delete` | `destructive` | Delete a recorded payment of a sale, with what it was used for unless DeleteAllocation is false. |
| `salePayments.list` | `cin7.api.salePayments.list` | `read` | Read the payments, refunds and prepayments of a sale. |
| `salePayments.update` | `cin7.api.salePayments.update` | `destructive` | Change a recorded payment of a sale. A prepayment cannot be changed. |
| `sales.attachFile` | `cin7.api.sales.attachFile` | `write` | Add an image or a file to a sale. |
| `sales.create` | `cin7.api.sales.create` | `write` | Start a sale for a customer. It has no lines yet: add them with sales.saveQuoteDraft or sales.saveOrderDraft. |
| `sales.deleteAttachment` | `cin7.api.sales.deleteAttachment` | `destructive` | Delete a file of a sale. |
| `sales.get` | `cin7.api.sales.get` | `read` | Read a whole sale: quote, order, fulfilments, invoices, credit notes and payments. |
| `sales.getCreditNotes` | `cin7.api.sales.getCreditNotes` | `read` | Read the credit notes of a sale. |
| `sales.getInvoices` | `cin7.api.sales.getInvoices` | `read` | Read the invoices of a sale. |
| `sales.getOrder` | `cin7.api.sales.getOrder` | `read` | Read the order of a sale. |
| `sales.getQuote` | `cin7.api.sales.getQuote` | `read` | Read the quote of a sale. |
| `sales.list` | `cin7.api.sales.list` | `read` | List sales with the status of quote, order, picking, shipping, invoice and payment. Search by number or customer. |
| `sales.listAttachments` | `cin7.api.sales.listAttachments` | `read` | List the files of a sale. |
| `sales.saveCreditNote` | `cin7.api.sales.saveCreditNote` | `destructive` | Write a credit note of a sale and authorise it if you like. An authorised one counts: it is booked and can put goods back into stock. It overwrites the lines and the additional charges that are there, so send all of them. |
| `sales.saveCreditNoteDraft` | `cin7.api.sales.saveCreditNoteDraft` | `write` | Write a credit note of a sale as a draft. It overwrites the lines and the additional charges that are there, so send all of them. |
| `sales.saveInvoice` | `cin7.api.sales.saveInvoice` | `destructive` | Write an invoice of a sale and authorise it if you like. An authorised one counts: it is booked and due. It overwrites the lines and the additional charges that are there, so send all of them. |
| `sales.saveInvoiceDraft` | `cin7.api.sales.saveInvoiceDraft` | `write` | Write an invoice of a sale as a draft. It overwrites the lines and the additional charges that are there, so send all of them. |
| `sales.saveOrder` | `cin7.api.sales.saveOrder` | `destructive` | Write the order of a sale and authorise it if you like. An authorised one counts: it takes stock for the customer and AutoPickPackShipMode can pick, pack and ship it at once. It overwrites the lines and the additional charges that are there, so send all of them. |
| `sales.saveOrderDraft` | `cin7.api.sales.saveOrderDraft` | `write` | Write the order of a sale as a draft. It overwrites the lines and the additional charges that are there, so send all of them. |
| `sales.saveQuote` | `cin7.api.sales.saveQuote` | `destructive` | Write the quote of a sale and authorise it if you like. An authorised one counts: the order can start. It overwrites the lines and the additional charges that are there, so send all of them. |
| `sales.saveQuoteDraft` | `cin7.api.sales.saveQuoteDraft` | `write` | Write the quote of a sale as a draft. It overwrites the lines and the additional charges that are there, so send all of them. |
| `sales.undo` | `cin7.api.sales.undo` | `destructive` | Undo a sale with everything in it. Cin7 does not say what happens to stock and accounts, so read it again afterwards. |
| `sales.update` | `cin7.api.sales.update` | `destructive` | Change the customer, terms, prices, address or location of a sale. Cin7 does not say whether fields you leave out stay, so read the record first. Its status, lines, documents and payments have operations of their own, and are left out if you send them here. |
| `sales.updateInvoice` | `cin7.api.sales.updateInvoice` | `destructive` | Change a draft invoice of a sale, or authorise it. What you leave out stays, but an empty list of lines or additional charges deletes the stored ones. |
| `sales.void` | `cin7.api.sales.void` | `destructive` | Void a sale with everything in it. Cin7 does not say what happens to stock and accounts, so read it again afterwards. |
| `shipZones.create` | `cin7.api.shipZones.create` | `write` | Add a shipping zone. |
| `shipZones.delete` | `cin7.api.shipZones.delete` | `destructive` | Delete a shipping zone. |
| `shipZones.isEnabled` | `cin7.api.shipZones.isEnabled` | `read` | Read whether shipping zones are switched on. |
| `shipZones.list` | `cin7.api.shipZones.list` | `read` | List shipping zones. |
| `shipZones.setEnabled` | `cin7.api.shipZones.setEnabled` | `destructive` | Switch shipping zones on or off for all sales. |
| `shipZones.update` | `cin7.api.shipZones.update` | `destructive` | Change a shipping zone. Cin7 does not say whether fields you leave out stay, so read the record first. |
| `stockAdjustments.create` | `cin7.api.stockAdjustments.create` | `destructive` | Write a stock adjustment. With the status COMPLETED, stock changes. Quantity is the new available stock, or the new stock on hand with UpdateOnHand true. |
| `stockAdjustments.createDraft` | `cin7.api.stockAdjustments.createDraft` | `write` | Write a stock adjustment as a draft. Quantity is the new available stock, or the new stock on hand with UpdateOnHand true. |
| `stockAdjustments.get` | `cin7.api.stockAdjustments.get` | `read` | Read a stock adjustment with its lines. |
| `stockAdjustments.list` | `cin7.api.stockAdjustments.list` | `read` | List stock adjustments. |
| `stockAdjustments.undo` | `cin7.api.stockAdjustments.undo` | `destructive` | Undo a stock adjustment. Cin7 does not say what happens to stock and accounts, so read it again afterwards. |
| `stockAdjustments.update` | `cin7.api.stockAdjustments.update` | `destructive` | Change a stock adjustment, or complete it, and then stock changes. Lines you send replace the lines it has, so send all of them. Quantity is the new available stock, or the new stock on hand with UpdateOnHand true. stockAdjustments.get shows its lines as ExistingStockLines and NewStockLines. Send each one in Lines with its product, location, batch and expiry date, and with Quantity. For an existing line that is its Adjustment, the new stock on hand, so send UpdateOnHand true with it. |
| `stockAdjustments.void` | `cin7.api.stockAdjustments.void` | `destructive` | Void a stock adjustment. Cin7 does not say what happens to stock and accounts, so read it again afterwards. |
| `stockTakes.create` | `cin7.api.stockTakes.create` | `destructive` | Write a stock take. Cin7 starts it with the status IN PROGRESS. With the status COMPLETED, stock is set to what was counted. |
| `stockTakes.createDraft` | `cin7.api.stockTakes.createDraft` | `write` | Start a stock take. Cin7 says that a new one gets the status IN PROGRESS, so it may not stay a draft. Stock stays as it is until the stock take is completed. |
| `stockTakes.get` | `cin7.api.stockTakes.get` | `read` | Read a stock take with its lines. |
| `stockTakes.list` | `cin7.api.stockTakes.list` | `read` | List stock takes. |
| `stockTakes.undo` | `cin7.api.stockTakes.undo` | `destructive` | Undo a stock take. Cin7 does not say what happens to stock and accounts, so read it again afterwards. |
| `stockTakes.update` | `cin7.api.stockTakes.update` | `destructive` | Change a stock take, or complete it, and then stock is set to what was counted. Lines you send replace the lines it has, so send all of them. |
| `stockTakes.void` | `cin7.api.stockTakes.void` | `destructive` | Void a stock take. Cin7 does not say what happens to stock and accounts, so read it again afterwards. |
| `stockTransfers.create` | `cin7.api.stockTransfers.create` | `destructive` | Write a stock transfer between locations. With the status IN TRANSIT the goods leave the first location, and with COMPLETED they are in the second. |
| `stockTransfers.createDraft` | `cin7.api.stockTransfers.createDraft` | `write` | Write a stock transfer between locations as a draft. |
| `stockTransfers.get` | `cin7.api.stockTransfers.get` | `read` | Read a stock transfer between locations with its lines. |
| `stockTransfers.getOrder` | `cin7.api.stockTransfers.getOrder` | `read` | Read the order of a stock transfer. |
| `stockTransfers.list` | `cin7.api.stockTransfers.list` | `read` | List stock transfers. |
| `stockTransfers.saveOrder` | `cin7.api.stockTransfers.saveOrder` | `destructive` | Write the order of a stock transfer and authorise it if you like. Lines you send replace the lines it has, so send all of them. |
| `stockTransfers.saveOrderDraft` | `cin7.api.stockTransfers.saveOrderDraft` | `write` | Write the order of a stock transfer as a draft. Lines you send replace the lines it has, so send all of them. |
| `stockTransfers.undo` | `cin7.api.stockTransfers.undo` | `destructive` | Undo a stock transfer between locations. It goes back to a draft with its lines, and its stock movements are reversed. A transfer whose goods have been used can no longer be undone. |
| `stockTransfers.update` | `cin7.api.stockTransfers.update` | `destructive` | Change a stock transfer between locations. With the status IN TRANSIT the goods leave the first location, and with COMPLETED they are in the second. Lines you send replace the lines it has, so send all of them. |
| `stockTransfers.void` | `cin7.api.stockTransfers.void` | `destructive` | Void a stock transfer between locations for good. Its stock movements are reversed, and it cannot be opened again. |
| `suppliers.create` | `cin7.api.suppliers.create` | `write` | Add a supplier. |
| `suppliers.list` | `cin7.api.suppliers.list` | `read` | List suppliers with their addresses, contacts and terms. |
| `suppliers.listDeposits` | `cin7.api.suppliers.listDeposits` | `read` | List the deposits you have with suppliers. |
| `suppliers.update` | `cin7.api.suppliers.update` | `destructive` | Change any field of a supplier, including payment terms, tax, accounts and whether it is active. New purchases use them. Cin7 does not say whether fields you leave out stay, so read the record first. |
| `suspendReasons.delete` | `cin7.api.suspendReasons.delete` | `destructive` | Delete a reason for pausing production. |
| `suspendReasons.list` | `cin7.api.suspendReasons.list` | `read` | List the reasons for pausing production. |
| `taxes.create` | `cin7.api.taxes.create` | `write` | Add a tax rule. |
| `taxes.list` | `cin7.api.taxes.list` | `read` | List tax rules. |
| `taxes.update` | `cin7.api.taxes.update` | `destructive` | Change a tax rule. Cin7 does not say whether fields you leave out stay, so read the record first. |
| `templates.list` | `cin7.api.templates.list` | `read` | List the document templates. |
| `transactions.list` | `cin7.api.transactions.list` | `read` | List accounting transactions by date and account. |
| `units.create` | `cin7.api.units.create` | `write` | Add a unit of measure. |
| `units.delete` | `cin7.api.units.delete` | `destructive` | Delete a unit of measure. |
| `units.list` | `cin7.api.units.list` | `read` | List units of measure. |
| `units.update` | `cin7.api.units.update` | `write` | Change a unit of measure. |
| `webhooks.create` | `cin7.api.webhooks.create` | `destructive` | Send an event to an address of yours. Webhooks need the Automation module of Cin7 Core. If this waits for approval, the password, token and header values are stored with the request. |
| `webhooks.delete` | `cin7.api.webhooks.delete` | `destructive` | Delete a webhook. |
| `webhooks.list` | `cin7.api.webhooks.list` | `read` | List the webhooks with their type and address. Their passwords, tokens and header values are left out. |
| `webhooks.update` | `cin7.api.webhooks.update` | `destructive` | Change a webhook. Send its address, password, token and headers again, because webhooks.list does not show them. If this waits for approval, the password, token and header values are stored with the request. |
| `workCenters.create` | `cin7.api.workCenters.create` | `write` | Add a work center. |
| `workCenters.delete` | `cin7.api.workCenters.delete` | `destructive` | Delete a work center. |
| `workCenters.list` | `cin7.api.workCenters.list` | `read` | List work centers. |
| `workCenters.update` | `cin7.api.workCenters.update` | `destructive` | Change a work center. Locations that are not there yet are added. |
| `writeOffs.create` | `cin7.api.writeOffs.create` | `destructive` | Write an inventory write-off. With the status COMPLETED, the goods leave stock. |
| `writeOffs.createDraft` | `cin7.api.writeOffs.createDraft` | `write` | Write an inventory write-off as a draft. |
| `writeOffs.get` | `cin7.api.writeOffs.get` | `read` | Read an inventory write-off with its lines. |
| `writeOffs.list` | `cin7.api.writeOffs.list` | `read` | List inventory write-offs. |
| `writeOffs.undo` | `cin7.api.writeOffs.undo` | `destructive` | Undo an inventory write-off. It goes back to a draft with its lines, and its stock movements are reversed. |
| `writeOffs.update` | `cin7.api.writeOffs.update` | `destructive` | Change an inventory write-off, or complete it, and then the goods leave stock. Lines you send replace the lines it has, so send all of them. |
| `writeOffs.void` | `cin7.api.writeOffs.void` | `destructive` | Void an inventory write-off for good. Its stock movements are reversed, and it cannot be opened again. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/cin7

## License

Apache-2.0
