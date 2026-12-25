# @corsair-dev/axonaut

Run a small business in Axonaut: customers, quotes, orders, invoices, expenses, stock, projects and support tickets.

## Install

```bash
pnpm add @corsair-dev/axonaut
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `absences.list` | `axonaut.api.absences.list` | `read` | List who is absent, from today on unless you give dates. The reason is hidden when the user of this key may not see it. |
| `account.get` | `axonaut.api.account.get` | `read` | Get the user this key belongs to, their account and the API time used today. |
| `accountingCodes.create` | `axonaut.api.accountingCodes.create` | `write` | Add an accounting code. |
| `accountingCodes.list` | `axonaut.api.accountingCodes.list` | `read` | List accounting codes. |
| `addresses.create` | `axonaut.api.addresses.create` | `write` | Add an address to a company for invoices, deliveries or quotes. |
| `addresses.list` | `axonaut.api.addresses.list` | `read` | List the addresses of a company. |
| `addresses.remove` | `axonaut.api.addresses.remove` | `destructive` | Delete an address of a company. |
| `addresses.update` | `axonaut.api.addresses.update` | `destructive` | Change an address of a company. New invoices, quotes and delivery notes use it. |
| `bankAccounts.list` | `axonaut.api.bankAccounts.list` | `read` | List the bank accounts connected to Axonaut. |
| `bankTransactions.list` | `axonaut.api.bankTransactions.list` | `read` | List bank transactions by date, account or whether they were processed. |
| `companies.create` | `axonaut.api.companies.create` | `write` | Add a customer or prospect with its contacts. With isB2C true, send one contact in employees: Axonaut then replaces the name of the company with the name of that contact. Search first, because Axonaut documents no check for duplicates. Set bank details with companies.updateBilling and who gets invoices with contacts.setBillingContact. |
| `companies.get` | `axonaut.api.companies.get` | `read` | Get one company with its contacts, categories and custom fields. |
| `companies.getMandateLink` | `axonaut.api.companies.getMandateLink` | `read` | Get the link where a customer signs a SEPA direct debit mandate. Whoever has the link can open it. Needs an Axonaut Pro Account. |
| `companies.list` | `axonaut.api.companies.list` | `read` | List customers, prospects and suppliers. Search by name, place, SIRET, type or custom field. |
| `companies.listMandates` | `axonaut.api.companies.listMandates` | `read` | List the direct debit mandates of a customer. |
| `companies.remove` | `axonaut.api.companies.remove` | `destructive` | Delete a company. |
| `companies.replaceCategories` | `axonaut.api.companies.replaceCategories` | `destructive` | Set the exact list of categories of a company. Categories you leave out are removed, and an empty list removes them all. |
| `companies.update` | `axonaut.api.companies.update` | `write` | Change the notes, language, custom fields or manager of a company. Categories are added to the ones it has. For its name, address, bank and tax details, use companies.updateBilling. |
| `companies.updateBilling` | `axonaut.api.companies.updateBilling` | `destructive` | Change the name, address, bank account, SIRET, VAT number, accounting code or currency of a company. Direct debits and new invoices use them. |
| `companyCategories.create` | `axonaut.api.companyCategories.create` | `write` | Add a company category. |
| `companyCategories.list` | `axonaut.api.companyCategories.list` | `read` | List company categories. |
| `contacts.create` | `axonaut.api.contacts.create` | `write` | Add a contact to a company. To send them invoices, use contacts.setBillingContact afterwards. |
| `contacts.get` | `axonaut.api.contacts.get` | `read` | Get one contact. |
| `contacts.list` | `axonaut.api.contacts.list` | `read` | List contacts, which Axonaut calls employees, by name, email or phone. |
| `contacts.listByCompany` | `axonaut.api.contacts.listByCompany` | `read` | List the contacts of one company. |
| `contacts.remove` | `axonaut.api.contacts.remove` | `destructive` | Delete a contact. |
| `contacts.setBillingContact` | `axonaut.api.contacts.setBillingContact` | `destructive` | Choose whether a contact receives the invoices of their company. |
| `contacts.setEmail` | `axonaut.api.contacts.setEmail` | `destructive` | Change the email address of a contact. If the contact gets the invoices of the company, they go to the new address, also the ones Axonaut sends by itself. |
| `contacts.update` | `axonaut.api.contacts.update` | `write` | Change the name, phone or custom fields of a contact. For the email address, use contacts.setEmail. |
| `credits.getHistory` | `axonaut.api.credits.getHistory` | `read` | Get how the credits of the account were used in a period. |
| `customFields.list` | `axonaut.api.customFields.list` | `read` | List custom fields with their type and choices. |
| `deliveryNotes.create` | `axonaut.api.deliveryNotes.create` | `destructive` | Make a delivery note from an invoice, quote or order. The API can't delete it, and Axonaut doesn't say whether it changes your stock. |
| `deliveryNotes.download` | `axonaut.api.deliveryNotes.download` | `read` | Download a delivery note. |
| `deliveryNotes.get` | `axonaut.api.deliveryNotes.get` | `read` | Get one delivery note. |
| `deliveryNotes.list` | `axonaut.api.deliveryNotes.list` | `read` | List delivery notes. |
| `documents.create` | `axonaut.api.documents.create` | `write` | Add a document to a company as a link. The API takes no files. |
| `documents.download` | `axonaut.api.documents.download` | `read` | Download a document. |
| `documents.get` | `axonaut.api.documents.get` | `read` | Get the name and address of one document. |
| `documents.list` | `axonaut.api.documents.list` | `read` | List the documents of a company. |
| `documents.update` | `axonaut.api.documents.update` | `write` | Rename a document or change its link. |
| `events.create` | `axonaut.api.events.create` | `write` | Record a meeting, email, call, letter, text or note with a customer. It sends nothing. events.send does that. |
| `events.list` | `axonaut.api.events.list` | `read` | List what happened with customers: meetings, emails, calls, texts and notes. |
| `events.listByCompany` | `axonaut.api.events.listByCompany` | `read` | List the events of one company. |
| `events.send` | `axonaut.api.events.send` | `destructive` | Send a recorded event to its people by email. |
| `expensePayments.create` | `axonaut.api.expensePayments.create` | `destructive` | Record a payment of an expense that was already made. The API can't remove it. |
| `expensePayments.list` | `axonaut.api.expensePayments.list` | `read` | List payments made on expenses. |
| `expenses.create` | `axonaut.api.expenses.create` | `destructive` | Record an expense. The API can't delete it. |
| `expenses.get` | `axonaut.api.expenses.get` | `read` | Get one expense. |
| `expenses.list` | `axonaut.api.expenses.list` | `read` | List expenses by date or whether they are paid. Refused electronic invoices are left out unless you ask for them. |
| `expenses.update` | `axonaut.api.expenses.update` | `write` | Change the title, project or person of an expense. 0 or null removes the project or person. |
| `invoicePayments.create` | `axonaut.api.invoicePayments.create` | `destructive` | Record a payment on an invoice that was already made. The API can't remove it. |
| `invoicePayments.list` | `axonaut.api.invoicePayments.list` | `read` | List payments customers made, by invoice, company or date. |
| `invoices.create` | `axonaut.api.invoices.create` | `destructive` | Issue an invoice. It gets a legal number, and the API can't change or delete it. Its date can't be before the one of the last invoice. A line without id and internal_id makes a new product, also when its product_code exists. For a credit note, use negative quantities and the original invoice in origin_invoice_id, which goes to the e-invoicing platform. |
| `invoices.download` | `axonaut.api.invoices.download` | `read` | Download an invoice as a PDF. |
| `invoices.get` | `axonaut.api.invoices.get` | `read` | Get one invoice with its lines, payments and balance. |
| `invoices.list` | `axonaut.api.invoices.list` | `read` | List invoices by number, date, reference or whether they are paid. |
| `invoices.listByCompany` | `axonaut.api.invoices.listByCompany` | `read` | List the invoices of one company. |
| `journalEntries.get` | `axonaut.api.journalEntries.get` | `read` | Get one other accounting entry. |
| `journalEntries.list` | `axonaut.api.journalEntries.list` | `read` | List other accounting entries, which Axonaut calls diverse operations. |
| `languages.list` | `axonaut.api.languages.list` | `read` | List the languages Axonaut supports. |
| `opportunities.create` | `axonaut.api.opportunities.create` | `write` | Add an opportunity to a pipeline. The account's automations may message the customer. |
| `opportunities.get` | `axonaut.api.opportunities.get` | `read` | Get one opportunity. |
| `opportunities.list` | `axonaut.api.opportunities.list` | `read` | List sales opportunities. |
| `opportunities.listByCompany` | `axonaut.api.opportunities.listByCompany` | `read` | List the opportunities of one company. |
| `opportunities.markLost` | `axonaut.api.opportunities.markLost` | `write` | Record an opportunity as lost. The account's automations may message the customer. |
| `opportunities.markWon` | `axonaut.api.opportunities.markWon` | `write` | Record an opportunity as won. The account's automations may message the customer. |
| `opportunities.remove` | `axonaut.api.opportunities.remove` | `destructive` | Delete an opportunity. |
| `opportunities.update` | `axonaut.api.opportunities.update` | `write` | Change an opportunity or move it to another step. The account's automations may message the customer. |
| `orderForecasts.create` | `axonaut.api.orderForecasts.create` | `destructive` | Plan an invoice for an order, once or repeating. Every call makes a new one, so read orderForecasts.list first, also when you retry after an error. Without products it takes the lines of the quote. The date has to be after today. With generate_and_send_recurring_invoices 1, Axonaut sends it to the customer by itself. |
| `orderForecasts.get` | `axonaut.api.orderForecasts.get` | `read` | Get one planned invoice of an order. |
| `orderForecasts.list` | `axonaut.api.orderForecasts.list` | `read` | List the planned invoices of an order. |
| `orderForecasts.remove` | `axonaut.api.orderForecasts.remove` | `destructive` | Delete a planned invoice of an order. |
| `orderForecasts.update` | `axonaut.api.orderForecasts.update` | `destructive` | Change a planned invoice. products replaces its lines. A new date has to be after today. With generate_and_send_recurring_invoices 1, Axonaut sends it to the customer by itself. |
| `orderForms.create` | `axonaut.api.orderForms.create` | `write` | Make a purchase order form from a supplier order. It is not sent. |
| `orderForms.download` | `axonaut.api.orderForms.download` | `read` | Download a purchase order form as a PDF. |
| `orderForms.get` | `axonaut.api.orderForms.get` | `read` | Get one purchase order form. |
| `orderForms.list` | `axonaut.api.orderForms.list` | `read` | List purchase order forms by supplier, order, project or date. |
| `orderForms.markSent` | `axonaut.api.orderForms.markSent` | `destructive` | Record that an order form was sent to the supplier. It sends nothing, and the API can't undo it. |
| `orders.create` | `axonaut.api.orders.create` | `write` | Add an order that sends no invoices by itself and collects nothing by direct debit. For that, use orders.createRecurring. Accepting a quote already makes its order, so do not add another for it. The account's automations may message the customer. |
| `orders.createRecurring` | `axonaut.api.orders.createRecurring` | `destructive` | Add an order that can bill on a schedule. Accepting a quote already makes its order, so do not add another for it. With generate_and_send_recurring_invoices 1, Axonaut sends each invoice to the customer. If you leave out preauthorized_debit, Axonaut may turn on direct debit by itself, so send false to be sure it is off. |
| `orders.get` | `axonaut.api.orders.get` | `read` | Get one order with its lines and invoices. |
| `orders.list` | `axonaut.api.orders.list` | `read` | List orders, which Axonaut calls contracts, by ID or when they last changed. |
| `orders.listByCompany` | `axonaut.api.orders.listByCompany` | `read` | List the orders of one company. |
| `orders.remove` | `axonaut.api.orders.remove` | `destructive` | Delete an order. Its quotes go back to pending. Axonaut refuses this when the order has invoices, planned invoices, delivery notes or supplier orders. |
| `orders.update` | `axonaut.api.orders.update` | `write` | Change the name, notes, delivery dates, project, reference or custom fields of an order. For its period, addresses, debit or theme, use orders.updateBilling. The account's automations may message the customer. |
| `orders.updateBilling` | `axonaut.api.orders.updateBilling` | `destructive` | Change what the invoices of an order depend on: its start and end, addresses, theme, sales person and direct debit. preauthorized_debit true collects from the customer once they have an active mandate. |
| `payslips.list` | `axonaut.api.payslips.list` | `read` | List payslips. |
| `pipelines.create` | `axonaut.api.pipelines.create` | `write` | Add a sales pipeline with its steps. |
| `pipelines.list` | `axonaut.api.pipelines.list` | `read` | List sales pipelines with their steps. |
| `products.create` | `axonaut.api.products.create` | `write` | Add a product or service. |
| `products.get` | `axonaut.api.products.get` | `read` | Get one product or service. |
| `products.getStock` | `axonaut.api.products.getStock` | `read` | Get the stock of a product. |
| `products.list` | `axonaut.api.products.list` | `read` | List products and services by name or code. |
| `products.setStock` | `axonaut.api.products.setStock` | `destructive` | Set the stock of a product. The number replaces the one that is there. |
| `products.update` | `axonaut.api.products.update` | `write` | Change the name, description, codes, category, location or stock alert of a product. For its price, tax or whether it is on sale, use products.updatePricing. |
| `products.updatePricing` | `axonaut.api.products.updatePricing` | `destructive` | Change the price, tax, cost or accounting code of a product, or take it off sale with disabled. |
| `projects.create` | `axonaut.api.projects.create` | `write` | Add a project. |
| `projects.get` | `axonaut.api.projects.get` | `read` | Get one project. |
| `projects.list` | `axonaut.api.projects.list` | `read` | List projects by name, number or end date. |
| `projects.listTypes` | `axonaut.api.projects.listTypes` | `read` | List the kinds of project the account uses. |
| `projects.remove` | `axonaut.api.projects.remove` | `destructive` | Delete a project. |
| `projects.update` | `axonaut.api.projects.update` | `write` | Change a project. |
| `quotes.accept` | `axonaut.api.quotes.accept` | `destructive` | Record that the customer accepted a quote. Axonaut makes the order by itself and returns its contract_id. Bill that order with orderForecasts.create, and do not add another. The account's automations may message the customer. |
| `quotes.create` | `axonaut.api.quotes.create` | `write` | Write a quote. It is not sent. A line without id and internal_id makes a new product, also when its product_code exists. To let the customer pay it online, use quotes.update afterwards. |
| `quotes.get` | `axonaut.api.quotes.get` | `read` | Get one quote with its lines. |
| `quotes.list` | `axonaut.api.quotes.list` | `read` | List quotes, which Axonaut calls quotations, by status, customer, date or number. |
| `quotes.listByCompany` | `axonaut.api.quotes.listByCompany` | `read` | List the quotes of one company. |
| `quotes.refuse` | `axonaut.api.quotes.refuse` | `destructive` | Record that the customer refused a quote. An accepted quote can not be refused. The account's automations may message the customer. |
| `quotes.update` | `axonaut.api.quotes.update` | `destructive` | Change a pending quote, also one the customer already has. Axonaut resets that it was sent and its electronic signature and makes a new PDF, so send it to the customer again. It works only without an order, invoice or electronic signature. products replaces all lines and chapters. online_payment lets the customer pay it online, if the theme allows it. |
| `staff.get` | `axonaut.api.staff.get` | `read` | Get one person who works for you. |
| `staff.list` | `axonaut.api.staff.list` | `read` | List the people who work for you, which Axonaut calls workforces. |
| `staff.setHourlyCost` | `axonaut.api.staff.setHourlyCost` | `destructive` | Set what an hour of a person costs you. It changes the cost of the time on their projects. null clears it. |
| `supplierDeliveries.get` | `axonaut.api.supplierDeliveries.get` | `read` | Get one delivery from a supplier. |
| `supplierDeliveries.list` | `axonaut.api.supplierDeliveries.list` | `read` | List deliveries from suppliers. |
| `supplierDeliveries.receive` | `axonaut.api.supplierDeliveries.receive` | `destructive` | Record goods that arrived in a delivery. It counts towards your stock. |
| `supplierDeliveries.removeReceipt` | `axonaut.api.supplierDeliveries.removeReceipt` | `destructive` | Delete a receipt of goods from a delivery. |
| `supplierOrders.create` | `axonaut.api.supplierOrders.create` | `destructive` | Add an order with a supplier. If your account counts stock from supplier orders, this also makes the delivery. It repeats every month unless you send 0 as frequency_in_months. |
| `supplierOrders.get` | `axonaut.api.supplierOrders.get` | `read` | Get one supplier order. |
| `supplierOrders.list` | `axonaut.api.supplierOrders.list` | `read` | List supplier orders, which Axonaut calls supplier contracts. |
| `suppliers.create` | `axonaut.api.suppliers.create` | `write` | Add a supplier. |
| `suppliers.get` | `axonaut.api.suppliers.get` | `read` | Get one supplier. |
| `suppliers.list` | `axonaut.api.suppliers.list` | `read` | List suppliers. |
| `tasks.create` | `axonaut.api.tasks.create` | `write` | Add a task. |
| `tasks.get` | `axonaut.api.tasks.get` | `read` | Get one task. |
| `tasks.list` | `axonaut.api.tasks.list` | `read` | List tasks by project, company or title. |
| `tasks.listStatuses` | `axonaut.api.tasks.listStatuses` | `read` | List the task statuses the account uses. |
| `tasks.listTypes` | `axonaut.api.tasks.listTypes` | `read` | List the kinds of task the account uses. |
| `tasks.remove` | `axonaut.api.tasks.remove` | `destructive` | Delete a task. |
| `tasks.update` | `axonaut.api.tasks.update` | `write` | Change a task. priority is basse, normale, haute or urgente (low, normal, high, urgent). |
| `taxRates.list` | `axonaut.api.taxRates.list` | `read` | List tax rates with their IDs. |
| `themes.list` | `axonaut.api.themes.list` | `read` | List the document themes of the account. |
| `tickets.addComment` | `axonaut.api.tickets.addComment` | `destructive` | Add a comment to a ticket. Axonaut doesn't say who can see it, so expect the customer to. |
| `tickets.create` | `axonaut.api.tickets.create` | `write` | Open a support ticket for a customer. The account's automations may message the customer. |
| `tickets.get` | `axonaut.api.tickets.get` | `read` | Get one ticket with its comments. |
| `tickets.list` | `axonaut.api.tickets.list` | `read` | List support tickets. |
| `tickets.replaceTags` | `axonaut.api.tickets.replaceTags` | `destructive` | Set the exact tags of a ticket. Tags you leave out are removed, and an empty list removes them all. |
| `tickets.update` | `axonaut.api.tickets.update` | `write` | Change the title, priority, customer, project or person of a ticket, or close it. The account's automations may message the customer. |
| `timeEntries.create` | `axonaut.api.timeEntries.create` | `write` | Log time on a task, ticket or project. |
| `timeEntries.list` | `axonaut.api.timeEntries.list` | `read` | List logged time by person, task, ticket or date. |
| `timeEntries.listByTask` | `axonaut.api.timeEntries.listByTask` | `read` | List the time logged on a task. |
| `timeEntries.listByTicket` | `axonaut.api.timeEntries.listByTicket` | `read` | List the time logged on a ticket. |
| `timeEntries.remove` | `axonaut.api.timeEntries.remove` | `destructive` | Delete a time entry. |
| `timeEntries.update` | `axonaut.api.timeEntries.update` | `write` | Change a time entry. |
| `users.list` | `axonaut.api.users.list` | `read` | List the users of the account. |

## Auth

In Axonaut, open the wrench menu, then API. On the API v2 tab, click "Afficher votre clé API". The key has the rights of the user it belongs to.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/axonaut

## License

Apache-2.0
