# @corsair-dev/mercury

Manage a Mercury organization through 145 account and spend operations.

## Install

```bash
pnpm add @corsair-dev/mercury
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getTransaction` | `mercury.api.account.getTransaction` | `read` | Get transaction by ID. Mercury GET /api/v1/account/{accountId}/transaction/{transactionId}. |
| `account.listCards` | `mercury.api.account.listCards` | `read` | Get cards for account. Mercury GET /api/v1/account/{accountId}/cards. |
| `account.listStatements` | `mercury.api.account.listStatements` | `read` | Get account statements. Mercury GET /api/v1/account/{accountId}/statements. |
| `account.listTransactions` | `mercury.api.account.listTransactions` | `read` | List account transactions. Mercury GET /api/v1/account/{accountId}/transactions. |
| `accounts.list` | `mercury.api.accounts.list` | `read` | Get all accounts. Mercury GET /api/v1/accounts. |
| `ar.getAttachments` | `mercury.api.ar.getAttachments` | `read` | Get an invoice attachment. Mercury GET /api/v1/ar/attachments/{attachmentId}. |
| `ar.getCustomers` | `mercury.api.ar.getCustomers` | `read` | Get a customer. Mercury GET /api/v1/ar/customers/{customerId}. |
| `ar.getInvoices` | `mercury.api.ar.getInvoices` | `read` | Get an invoice. Mercury GET /api/v1/ar/invoices/{invoiceId}. |
| `ar.listCustomers` | `mercury.api.ar.listCustomers` | `read` | List all customers. Mercury GET /api/v1/ar/customers. |
| `ar.listInvoices` | `mercury.api.ar.listInvoices` | `read` | List all invoices. Mercury GET /api/v1/ar/invoices. |
| `ar.listInvoicesAttachments` | `mercury.api.ar.listInvoicesAttachments` | `read` | List invoice attachments. Mercury GET /api/v1/ar/invoices/{invoiceId}/attachments. |
| `ar.listInvoicesPayments` | `mercury.api.ar.listInvoicesPayments` | `read` | List invoice payments. Mercury GET /api/v1/ar/invoices/{invoiceId}/payments. |
| `ar.listInvoicesPdf` | `mercury.api.ar.listInvoicesPdf` | `read` | Download invoice PDF. Mercury GET /api/v1/ar/invoices/{invoiceId}/pdf. |
| `ar.listProducts` | `mercury.api.ar.listProducts` | `read` | List all products. Mercury GET /api/v1/ar/products. |
| `autoTransferRules.list` | `mercury.api.autoTransferRules.list` | `read` | Get all auto-transfer rules. Mercury GET /api/v1/auto-transfer-rules. |
| `books.createBills` | `mercury.api.books.createBills` | `write` | Create a bill (accounts payable). Mercury POST /api/v1/books/bills. |
| `books.createCloses` | `mercury.api.books.createCloses` | `destructive` | Close the books. Mercury POST /api/v1/books/closes. |
| `books.createInvoices` | `mercury.api.books.createInvoices` | `write` | Create an invoice (accounts receivable). Mercury POST /api/v1/books/invoices. |
| `books.createJournalEntries` | `mercury.api.books.createJournalEntries` | `write` | Create multiple journal entries. Mercury POST /api/v1/books/journal-entries. |
| `books.createLedgers` | `mercury.api.books.createLedgers` | `write` | Create ledgers (general ledger accounts). Mercury POST /api/v1/books/ledgers. |
| `books.createLineEntryPaymentApplications` | `mercury.api.books.createLineEntryPaymentApplications` | `write` | Match a transaction to bills or invoices. Mercury POST /api/v1/books/line-entry/{lineEntryId}/payment-applications. |
| `books.createPayrollRunsPayments` | `mercury.api.books.createPayrollRunsPayments` | `write` | Match a payment to payroll runs. Mercury POST /api/v1/books/payroll-runs/payments. |
| `books.createRules` | `mercury.api.books.createRules` | `write` | Create a categorization rule. Mercury POST /api/v1/books/rules. |
| `books.createTransactionsCategorize` | `mercury.api.books.createTransactionsCategorize` | `write` | Categorize or split transactions. Mercury POST /api/v1/books/transactions/categorize. |
| `books.deleteManyJournalEntries` | `mercury.api.books.deleteManyJournalEntries` | `destructive` | Delete multiple journal entries. Mercury DELETE /api/v1/books/journal-entries. |
| `books.deleteManyLedgers` | `mercury.api.books.deleteManyLedgers` | `destructive` | Delete ledgers (general ledger accounts). Mercury DELETE /api/v1/books/ledgers. |
| `books.deleteManyLineEntryPaymentApplications` | `mercury.api.books.deleteManyLineEntryPaymentApplications` | `destructive` | Unmatch a transaction from its bills, invoices, or payroll runs. Mercury DELETE /api/v1/books/line-entry/{lineEntryId}/payment-applications. |
| `books.deleteRule` | `mercury.api.books.deleteRule` | `destructive` | Delete a categorization rule. Mercury DELETE /api/v1/books/rule/{ruleId}. |
| `books.getBill` | `mercury.api.books.getBill` | `read` | Retrieve a bill (accounts payable). Mercury GET /api/v1/books/bill/{billId}. |
| `books.getInvoice` | `mercury.api.books.getInvoice` | `read` | Retrieve an invoice (accounts receivable). Mercury GET /api/v1/books/invoice/{invoiceId}. |
| `books.getJournalEntry` | `mercury.api.books.getJournalEntry` | `read` | Retrieve a journal entry. Mercury GET /api/v1/books/journal-entry/{journalEntryId}. |
| `books.getLedger` | `mercury.api.books.getLedger` | `read` | Retrieve a ledger (general ledger account). Mercury GET /api/v1/books/ledger/{ledgerId}. |
| `books.getPayrollRun` | `mercury.api.books.getPayrollRun` | `read` | Retrieve a payroll run. Mercury GET /api/v1/books/payroll-run/{payrollRunId}. |
| `books.getTransaction` | `mercury.api.books.getTransaction` | `read` | Retrieve a transaction. Mercury GET /api/v1/books/transaction/{transactionId}. |
| `books.listBills` | `mercury.api.books.listBills` | `read` | List bills (accounts payable). Mercury GET /api/v1/books/bills. |
| `books.listCloses` | `mercury.api.books.listCloses` | `read` | List close dates. Mercury GET /api/v1/books/closes. |
| `books.listInstances` | `mercury.api.books.listInstances` | `read` | List the Books instances you can act on. Mercury GET /api/v1/books/instances. |
| `books.listIntegrations` | `mercury.api.books.listIntegrations` | `read` | List integrations. Mercury GET /api/v1/books/integrations. |
| `books.listInvoices` | `mercury.api.books.listInvoices` | `read` | List invoices (accounts receivable). Mercury GET /api/v1/books/invoices. |
| `books.listJournalEntries` | `mercury.api.books.listJournalEntries` | `read` | List journal entries. Mercury GET /api/v1/books/journal-entries. |
| `books.listLedgerBalances` | `mercury.api.books.listLedgerBalances` | `read` | Retrieve ledger balances over a date range. Mercury GET /api/v1/books/ledger-balances. |
| `books.listLedgers` | `mercury.api.books.listLedgers` | `read` | List the live chart of accounts. Mercury GET /api/v1/books/ledgers. |
| `books.listLineEntries` | `mercury.api.books.listLineEntries` | `read` | List line entries (general ledger activity) across ledgers. Mercury GET /api/v1/books/line-entries. |
| `books.listPayrollRuns` | `mercury.api.books.listPayrollRuns` | `read` | List payroll runs. Mercury GET /api/v1/books/payroll-runs. |
| `books.listReportsBalanceSheet` | `mercury.api.books.listReportsBalanceSheet` | `read` | Retrieve a balance sheet. Mercury GET /api/v1/books/reports/balance-sheet. |
| `books.listReportsCashFlow` | `mercury.api.books.listReportsCashFlow` | `read` | Retrieve a cash flow report. Mercury GET /api/v1/books/reports/cash-flow. |
| `books.listReportsProfitAndLoss` | `mercury.api.books.listReportsProfitAndLoss` | `read` | Retrieve a profit and loss statement. Mercury GET /api/v1/books/reports/profit-and-loss. |
| `books.listRules` | `mercury.api.books.listRules` | `read` | List categorization rules. Mercury GET /api/v1/books/rules. |
| `books.listSourceAccounts` | `mercury.api.books.listSourceAccounts` | `read` | List source accounts (bank, card, and other transaction feeds). Mercury GET /api/v1/books/source-accounts. |
| `books.listTagGroups` | `mercury.api.books.listTagGroups` | `read` | List tag groups. Mercury GET /api/v1/books/tag-groups. |
| `books.listTags` | `mercury.api.books.listTags` | `read` | List tags. Mercury GET /api/v1/books/tags. |
| `books.listTransactions` | `mercury.api.books.listTransactions` | `read` | List a source account's transactions. Mercury GET /api/v1/books/transactions. |
| `books.listVendors` | `mercury.api.books.listVendors` | `read` | List vendors with their IDs. Mercury GET /api/v1/books/vendors. |
| `books.updateBill` | `mercury.api.books.updateBill` | `write` | Edit a bill (accounts payable). Mercury PATCH /api/v1/books/bill/{billId}. |
| `books.updateInvoice` | `mercury.api.books.updateInvoice` | `write` | Edit an invoice (accounts receivable). Mercury PATCH /api/v1/books/invoice/{invoiceId}. |
| `books.updateJournalEntries` | `mercury.api.books.updateJournalEntries` | `write` | Update multiple journal entries. Mercury PUT /api/v1/books/journal-entries. |
| `books.updateLedgers` | `mercury.api.books.updateLedgers` | `write` | Update ledgers (general ledger accounts). Mercury PUT /api/v1/books/ledgers. |
| `books.updateLedgersOpeningBalances` | `mercury.api.books.updateLedgersOpeningBalances` | `destructive` | Set or clear ledger opening balances. Mercury PUT /api/v1/books/ledgers/opening-balances. |
| `budgets.archive` | `mercury.api.budgets.archive` | `write` | Archive a budget. Mercury POST /api/v1/spend/budgets/{budgetId}/archive. |
| `budgets.assignTransaction` | `mercury.api.budgets.assignTransaction` | `write` | Assign a transaction to a budget. Mercury POST /api/v1/spend/budgets/{budgetId}/assign-transaction. |
| `budgets.create` | `mercury.api.budgets.create` | `write` | Create a budget. Mercury POST /api/v1/spend/budgets. |
| `budgets.update` | `mercury.api.budgets.update` | `write` | Update a budget. Mercury POST /api/v1/spend/budgets/{budgetId}. |
| `cards.cancel` | `mercury.api.cards.cancel` | `destructive` | Cancel a card. Mercury POST /api/v1/cards/{cardId}/cancel. |
| `cards.create` | `mercury.api.cards.create` | `destructive` | Create a card. Mercury POST /api/v1/cards. |
| `cards.freeze` | `mercury.api.cards.freeze` | `write` | Freeze a card. Mercury POST /api/v1/cards/{cardId}/freeze. |
| `cards.get` | `mercury.api.cards.get` | `read` | Get a card. Mercury GET /api/v1/cards/{cardId}. |
| `cards.list` | `mercury.api.cards.list` | `read` | List cards. Mercury GET /api/v1/cards. |
| `cards.listReveal` | `mercury.api.cards.listReveal` | `read` | Reveal card details. Mercury GET /api/v1/cards/{cardId}/reveal. |
| `cards.unfreeze` | `mercury.api.cards.unfreeze` | `write` | Unfreeze a card. Mercury POST /api/v1/cards/{cardId}/unfreeze. |
| `cards.update` | `mercury.api.cards.update` | `write` | Update a card. Mercury POST /api/v1/cards/{cardId}. |
| `categories.create` | `mercury.api.categories.create` | `write` | Create a new category. Mercury POST /api/v1/categories. |
| `categories.delete` | `mercury.api.categories.delete` | `destructive` | Delete a category. Mercury DELETE /api/v1/categories/{expenseCategoryId}. |
| `categories.list` | `mercury.api.categories.list` | `read` | List all categories. Mercury GET /api/v1/categories. |
| `categories.update` | `mercury.api.categories.update` | `write` | Edit a category. Mercury POST /api/v1/categories/{expenseCategoryId}. |
| `credit.list` | `mercury.api.credit.list` | `read` | List all credit accounts. Mercury GET /api/v1/credit. |
| `credit.listStatements` | `mercury.api.credit.listStatements` | `read` | Get credit account statements. Mercury GET /api/v1/credit/{accountId}/statements. |
| `customers.create` | `mercury.api.customers.create` | `write` | Create a customer. Mercury POST /api/v1/ar/customers. |
| `customers.delete` | `mercury.api.customers.delete` | `destructive` | Delete a customer. Mercury DELETE /api/v1/ar/customers/{customerId}. |
| `customers.update` | `mercury.api.customers.update` | `write` | Update a customer. Mercury POST /api/v1/ar/customers/{customerId}. |
| `events.get` | `mercury.api.events.get` | `read` | Get event by ID. Mercury GET /api/v1/events/{eventId}. |
| `events.list` | `mercury.api.events.list` | `read` | Get all events. Mercury GET /api/v1/events. |
| `invoices.cancel` | `mercury.api.invoices.cancel` | `destructive` | Cancel an invoice. Mercury POST /api/v1/ar/invoices/{invoiceId}/cancel. |
| `invoices.create` | `mercury.api.invoices.create` | `destructive` | Create an invoice. Mercury POST /api/v1/ar/invoices. |
| `invoices.update` | `mercury.api.invoices.update` | `write` | Update an invoice. Mercury POST /api/v1/ar/invoices/{invoiceId}. |
| `merchants.list` | `mercury.api.merchants.list` | `read` | List merchants. Mercury GET /api/v1/merchants. |
| `organization.list` | `mercury.api.organization.list` | `read` | Get organization information. Mercury GET /api/v1/organization. |
| `paymentRequests.create` | `mercury.api.paymentRequests.create` | `destructive` | Request to send money. Mercury POST /api/v1/account/{accountId}/request-send-money. |
| `products.create` | `mercury.api.products.create` | `write` | Create a product. Mercury POST /api/v1/ar/products. |
| `products.delete` | `mercury.api.products.delete` | `destructive` | Delete a product. Mercury DELETE /api/v1/ar/products/{productId}. |
| `recipient.get` | `mercury.api.recipient.get` | `read` | Get recipient by ID. Mercury GET /api/v1/recipient/{recipientId}. |
| `recipientInvites.create` | `mercury.api.recipientInvites.create` | `destructive` | Create a recipient invite. Mercury POST /api/v1/recipients/invites. |
| `recipientInvites.delete` | `mercury.api.recipientInvites.delete` | `destructive` | Delete a recipient invite. Mercury DELETE /api/v1/recipients/invites/{inviteId}. |
| `recipients.create` | `mercury.api.recipients.create` | `write` | Add a new recipient. Mercury POST /api/v1/recipients. |
| `recipients.delete` | `mercury.api.recipients.delete` | `destructive` | Delete a recipient. Mercury DELETE /api/v1/recipient/{recipientId}. |
| `recipients.getInvites` | `mercury.api.recipients.getInvites` | `read` | Get recipient invite by ID. Mercury GET /api/v1/recipients/invites/{inviteId}. |
| `recipients.list` | `mercury.api.recipients.list` | `read` | Get all recipients. Mercury GET /api/v1/recipients. |
| `recipients.listAttachments` | `mercury.api.recipients.listAttachments` | `read` | List all recipient attachments. Mercury GET /api/v1/recipients/attachments. |
| `recipients.listInvites` | `mercury.api.recipients.listInvites` | `read` | List recipient invites. Mercury GET /api/v1/recipients/invites. |
| `recipients.update` | `mercury.api.recipients.update` | `write` | Edit information about a specific recipient. Mercury POST /api/v1/recipient/{recipientId}. |
| `recipients.uploadAttachment` | `mercury.api.recipients.uploadAttachment` | `write` | Upload a recipient attachment. Mercury POST /api/v1/recipient/{recipientId}/attachments. |
| `reimbursements.approve` | `mercury.api.reimbursements.approve` | `destructive` | Approve a reimbursement. Mercury POST /api/v1/spend/reimbursements/{reimbursementId}/approve. |
| `reimbursements.cancel` | `mercury.api.reimbursements.cancel` | `write` | Cancel a reimbursement. Mercury POST /api/v1/spend/reimbursements/{reimbursementId}/cancel. |
| `reimbursements.create` | `mercury.api.reimbursements.create` | `write` | Create a reimbursement. Mercury POST /api/v1/spend/reimbursements. |
| `reimbursements.deny` | `mercury.api.reimbursements.deny` | `write` | Deny a reimbursement. Mercury POST /api/v1/spend/reimbursements/{reimbursementId}/deny. |
| `reimbursements.markPaid` | `mercury.api.reimbursements.markPaid` | `destructive` | Mark a reimbursement as paid outside Mercury. Mercury POST /api/v1/spend/reimbursements/{reimbursementId}/mark-paid. |
| `reimbursements.unmarkPaid` | `mercury.api.reimbursements.unmarkPaid` | `destructive` | Unmark a reimbursement as paid outside Mercury. Mercury POST /api/v1/spend/reimbursements/{reimbursementId}/unmark-paid. |
| `reimbursements.update` | `mercury.api.reimbursements.update` | `write` | Update a reimbursement. Mercury PUT /api/v1/spend/reimbursements/{reimbursementId}. |
| `requestSendMoney.get` | `mercury.api.requestSendMoney.get` | `read` | Get send money approval request by ID. Mercury GET /api/v1/request-send-money/{requestId}. |
| `requestSendMoney.list` | `mercury.api.requestSendMoney.list` | `read` | List send money approval requests. Mercury GET /api/v1/request-send-money. |
| `requestTransfer.get` | `mercury.api.requestTransfer.get` | `read` | Get transfer approval request by ID. Mercury GET /api/v1/request-transfer/{requestId}. |
| `requestTransfer.list` | `mercury.api.requestTransfer.list` | `read` | List transfer approval requests. Mercury GET /api/v1/request-transfer. |
| `safes.get` | `mercury.api.safes.get` | `read` | Get SAFE by ID. Mercury GET /api/v1/safes/{safeRequestId}. |
| `safes.list` | `mercury.api.safes.list` | `read` | Get all SAFEs. Mercury GET /api/v1/safes. |
| `safes.listDocument` | `mercury.api.safes.listDocument` | `read` | Download SAFE document. Mercury GET /api/v1/safes/{safeRequestId}/document. |
| `spend.createReceipts` | `mercury.api.spend.createReceipts` | `write` | Request a receipt upload URL. Mercury POST /api/v1/spend/receipts. |
| `spend.createReceiptsMatch` | `mercury.api.spend.createReceiptsMatch` | `write` | Match a receipt. Mercury POST /api/v1/spend/receipts/{receiptId}/match. |
| `spend.getBudgets` | `mercury.api.spend.getBudgets` | `read` | Get a budget. Mercury GET /api/v1/spend/budgets/{budgetId}. |
| `spend.getReceipts` | `mercury.api.spend.getReceipts` | `read` | Get a receipt. Mercury GET /api/v1/spend/receipts/{receiptId}. |
| `spend.getReimbursements` | `mercury.api.spend.getReimbursements` | `read` | Get a reimbursement. Mercury GET /api/v1/spend/reimbursements/{reimbursementId}. |
| `spend.listBudgets` | `mercury.api.spend.listBudgets` | `read` | List budgets. Mercury GET /api/v1/spend/budgets. |
| `spend.listBudgetsExpenditures` | `mercury.api.spend.listBudgetsExpenditures` | `read` | List a budget's expenditures. Mercury GET /api/v1/spend/budgets/{budgetId}/expenditures. |
| `spend.listBudgetsMembers` | `mercury.api.spend.listBudgetsMembers` | `read` | List a budget's members. Mercury GET /api/v1/spend/budgets/{budgetId}/members. |
| `spend.listReceipts` | `mercury.api.spend.listReceipts` | `read` | List receipts. Mercury GET /api/v1/spend/receipts. |
| `spend.listReimbursements` | `mercury.api.spend.listReimbursements` | `read` | List reimbursements. Mercury GET /api/v1/spend/reimbursements. |
| `statements.listPdf` | `mercury.api.statements.listPdf` | `read` | Download account statement PDF. Mercury GET /api/v1/statements/{statementId}/pdf. |
| `tasks.get` | `mercury.api.tasks.get` | `read` | Get an active task. Mercury GET /api/v1/tasks/{taskId}. |
| `tasks.list` | `mercury.api.tasks.list` | `read` | List tasks. Mercury GET /api/v1/tasks. |
| `transaction.get` | `mercury.api.transaction.get` | `read` | Get a transaction by ID. Mercury GET /api/v1/transaction/{transactionId}. |
| `transactions.list` | `mercury.api.transactions.list` | `read` | List all transactions. Mercury GET /api/v1/transactions. |
| `transactions.send` | `mercury.api.transactions.send` | `destructive` | Send money to a recipient. Mercury POST /api/v1/account/{accountId}/transactions. |
| `transactions.update` | `mercury.api.transactions.update` | `write` | Update transaction metadata. Mercury PATCH /api/v1/transaction/{transactionId}. |
| `transactions.uploadAttachment` | `mercury.api.transactions.uploadAttachment` | `write` | Upload a transaction attachment. Mercury POST /api/v1/transaction/{transactionId}/attachments. |
| `transferRequests.create` | `mercury.api.transferRequests.create` | `destructive` | Request to transfer money. Mercury POST /api/v1/request-transfer. |
| `transfers.create` | `mercury.api.transfers.create` | `destructive` | Create an internal transfer. Mercury POST /api/v1/transfer. |
| `treasury.list` | `mercury.api.treasury.list` | `read` | Get all treasury accounts. Mercury GET /api/v1/treasury. |
| `treasury.listStatements` | `mercury.api.treasury.listStatements` | `read` | Get treasury account statements. Mercury GET /api/v1/treasury/{treasuryId}/statements. |
| `treasury.listTransactions` | `mercury.api.treasury.listTransactions` | `read` | Get treasury transactions. Mercury GET /api/v1/treasury/{treasuryId}/transactions. |
| `users.get` | `mercury.api.users.get` | `read` | Get user by ID. Mercury GET /api/v1/users/{userId}. |
| `users.list` | `mercury.api.users.list` | `read` | Get all users. Mercury GET /api/v1/users. |
| `webhooks.create` | `mercury.api.webhooks.create` | `write` | Create a new webhook endpoint. Mercury POST /api/v1/webhooks. |
| `webhooks.delete` | `mercury.api.webhooks.delete` | `destructive` | Delete a webhook endpoint. Mercury DELETE /api/v1/webhooks/{webhookEndpointId}. |
| `webhooks.get` | `mercury.api.webhooks.get` | `read` | Get webhook endpoint by ID. Mercury GET /api/v1/webhooks/{webhookEndpointId}. |
| `webhooks.list` | `mercury.api.webhooks.list` | `read` | Get webhook endpoints. Mercury GET /api/v1/webhooks. |
| `webhooks.update` | `mercury.api.webhooks.update` | `write` | Update an existing webhook endpoint. Mercury POST /api/v1/webhooks/{webhookEndpointId}. |
| `webhooks.verify` | `mercury.api.webhooks.verify` | `write` | Verify a webhook endpoint. Mercury POST /api/v1/webhooks/{webhookEndpointId}/verify. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/mercury

## License

Apache-2.0
