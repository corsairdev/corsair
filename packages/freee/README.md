# @corsair-dev/freee

Keep the books in freee Accounting: deals, bank lines, journals, partners, expenses, approvals and reports.

## Install

```bash
pnpm add @corsair-dev/freee
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `freee.api.account.get` | `read` | Read the user who signed in, with their companies. |
| `account.getCapabilities` | `freee.api.account.getCapabilities` | `read` | Read what the user may do in a company. |
| `accountItems.create` | `freee.api.accountItems.create` | `write` | Create an account. formOptions.get has the category and the group. tax_code has to be one of the 5 percent codes that taxes.list shows as available, also when another rate applies later. |
| `accountItems.get` | `freee.api.accountItems.get` | `read` | Read one account. |
| `accountItems.list` | `freee.api.accountItems.list` | `read` | List the accounts of the books, such as sales or travel costs. |
| `approvalRequests.decide` | `freee.api.approvalRequests.decide` | `destructive` | Approve or reject a request for approval, send it back to the applicant, or withdraw it. An approved one can be paid. target_step_id and target_round are current_step_id and current_round of the request. |
| `approvalRequests.get` | `freee.api.approvalRequests.get` | `read` | Read a request for approval with its approvals. |
| `approvalRequests.list` | `freee.api.approvalRequests.list` | `read` | List requests for approval. |
| `approvalRequests.listForms` | `freee.api.approvalRequests.listForms` | `read` | List the forms for requests for approval. |
| `approvalRoutes.get` | `freee.api.approvalRoutes.get` | `read` | Read one approval route with its steps. |
| `approvalRoutes.list` | `freee.api.approvalRoutes.list` | `read` | List the approval routes. approvalRoutes.get shows who has to approve. |
| `bankLines.bookAsPrivate` | `freee.api.bankLines.bookAsPrivate` | `destructive` | Book a line as a private payment of the owner, or of a director in a corporation. It changes the books, and with them the reports and the tax return. |
| `bankLines.create` | `freee.api.bankLines.create` | `destructive` | Add a line to an account by hand. If one of the automatic rules of the company fits, freee books it at once, and rule_matched is true. |
| `bankLines.createDeal` | `freee.api.bankLines.createDeal` | `destructive` | Book a line as a new deal. The amounts have to add up to the line. It changes the books, and with them the reports and the tax return. |
| `bankLines.delete` | `freee.api.bankLines.delete` | `destructive` | Delete a line. One that came from the bank cannot be fetched again. |
| `bankLines.get` | `freee.api.bankLines.get` | `read` | Read one line of an account. |
| `bankLines.ignore` | `freee.api.bankLines.ignore` | `destructive` | Ignore a line, so it is not booked. bankLines.reopen takes that back. |
| `bankLines.list` | `freee.api.bankLines.list` | `read` | List the lines of bank accounts and cards. An OAuth app that is used by many companies needs a permission from freee to read bank lines. |
| `bankLines.reopen` | `freee.api.bankLines.reopen` | `destructive` | Take back that a line was ignored or matched. It is open again, and what was booked from it changes. |
| `bankLines.settle` | `freee.api.bankLines.settle` | `destructive` | Match a line with open deals. The amounts have to add up to the line. The same request twice changes nothing more. It changes the books, and with them the reports and the tax return. |
| `companies.get` | `freee.api.companies.get` | `read` | Read one company with its fiscal years. |
| `companies.list` | `freee.api.companies.list` | `read` | List the companies this connection can see. Almost every other operation needs an ID from here. |
| `dealChanges.create` | `freee.api.dealChanges.create` | `destructive` | Add a change to a line of a deal, such as a discount or a fee, on its own date. freee calls this +更新 (renew). It changes the books, and with them the reports and the tax return. |
| `dealChanges.delete` | `freee.api.dealChanges.delete` | `destructive` | Delete a change of a deal. |
| `dealPayments.create` | `freee.api.dealPayments.create` | `destructive` | Book that a deal was paid. No money moves. It changes the books, and with them the reports and the tax return. |
| `dealPayments.delete` | `freee.api.dealPayments.delete` | `destructive` | Delete a booked payment. The deal is open again. |
| `dealPayments.update` | `freee.api.dealPayments.update` | `destructive` | Change a booked payment. It changes the books, and with them the reports and the tax return. |
| `deals.create` | `freee.api.deals.create` | `destructive` | Book income or an expense. Without payments it stays open as a receivable or payable. With payments freee books it as paid. It changes the books, and with them the reports and the tax return. |
| `deals.delete` | `freee.api.deals.delete` | `destructive` | Delete a deal from the books. |
| `deals.get` | `freee.api.deals.get` | `read` | Read one deal with its lines, payments and changes. |
| `deals.list` | `freee.api.deals.list` | `read` | List deals: income and expenses with what is still to be paid. Amounts are in yen. |
| `deals.update` | `freee.api.deals.update` | `destructive` | Change a deal. Lines that you leave out of details are deleted, so send every line you want to keep with its id. receipt_ids replaces the files. The type cannot change, and freee books the tax as included. It changes the books, and with them the reports and the tax return. |
| `expenses.createDraft` | `freee.api.expenses.createDraft` | `write` | Save an expense claim as a draft. The person sends it off in freee. |
| `expenses.decide` | `freee.api.expenses.decide` | `destructive` | Approve or reject an expense claim, send it back to the applicant, or withdraw it. An approved one can be paid. target_step_id and target_round are current_step_id and current_round of the request. |
| `expenses.delete` | `freee.api.expenses.delete` | `destructive` | Delete an expense claim that is a draft or was sent back. |
| `expenses.get` | `freee.api.expenses.get` | `read` | Read one expense claim with its lines and approvals. |
| `expenses.list` | `freee.api.expenses.list` | `read` | List expense claims. |
| `expenseTemplates.list` | `freee.api.expenseTemplates.list` | `read` | List the kinds of expenses people can claim. |
| `formOptions.get` | `freee.api.formOptions.get` | `read` | List the account categories and groups that accountItems.create asks for. |
| `items.create` | `freee.api.items.create` | `write` | Create an item, such as a product or a kind of cost. |
| `items.delete` | `freee.api.items.delete` | `destructive` | Delete the item. freee refuses while something in the books uses it. |
| `items.get` | `freee.api.items.get` | `read` | Read an item, such as a product or a kind of cost. |
| `items.list` | `freee.api.items.list` | `read` | List the items of a company. |
| `items.update` | `freee.api.items.update` | `write` | Change an item. freee clears shortcuts and code when they are left out, so send them as they are, or null. |
| `journals.search` | `freee.api.journals.search` | `read` | Search the journal, every entry behind the reports. Give a period or deal_ids. New entries can take a while to show. The lines have IDs: names come from accountItems.list and the other lists. |
| `manualJournals.create` | `freee.api.manualJournals.create` | `destructive` | Book a manual journal entry. Debit and credit have to be equal. It does not show in the receivable and payable reports: use deals.create for those. It changes the books, and with them the reports and the tax return. |
| `manualJournals.delete` | `freee.api.manualJournals.delete` | `destructive` | Delete a manual journal entry from the books. |
| `manualJournals.get` | `freee.api.manualJournals.get` | `read` | Read one manual journal entry. |
| `manualJournals.list` | `freee.api.manualJournals.list` | `read` | List manual journal entries. |
| `manualJournals.update` | `freee.api.manualJournals.update` | `destructive` | Change a manual journal entry. Lines that you leave out of details are deleted, so send every line you want to keep with its id. Say whether it is a closing entry: freee makes it a normal one when adjustment is left out. It changes the books, and with them the reports and the tax return. |
| `partners.create` | `freee.api.partners.create` | `write` | Create a partner. Their bank account has to be added in freee. |
| `partners.delete` | `freee.api.partners.delete` | `destructive` | Delete a partner for good. partners.update with available false only hides them. |
| `partners.get` | `freee.api.partners.get` | `read` | Read one partner. Their bank account is left out. |
| `partners.list` | `freee.api.partners.list` | `read` | List partners: customers and suppliers. Archived ones and bank accounts are left out. |
| `partners.update` | `freee.api.partners.update` | `write` | Change a partner. Fields you leave out stay. Send the country and who pays the transfer fee all the same: the reference says in one place that they stay and in another that they go back to JP and payer. |
| `paymentRequests.decide` | `freee.api.paymentRequests.decide` | `destructive` | Approve or reject a payment request, send it back to the applicant, or withdraw it. An approved one can be paid. target_step_id and target_round are current_step_id and current_round of the request. |
| `paymentRequests.get` | `freee.api.paymentRequests.get` | `read` | Read a payment request with its approvals. |
| `paymentRequests.list` | `freee.api.paymentRequests.list` | `read` | List payment requests. approved means approved and not booked yet, unsettled and settled are the ones with a deal. A page can hold fewer than limit although more follow: read on until one is empty. |
| `purchaseRequests.decide` | `freee.api.purchaseRequests.decide` | `destructive` | Send in, approve or reject a purchase request, or send it back to the applicant. |
| `purchaseRequests.get` | `freee.api.purchaseRequests.get` | `read` | Read a purchase request with its approvals. |
| `purchaseRequests.list` | `freee.api.purchaseRequests.list` | `read` | List purchase requests. |
| `receipts.delete` | `freee.api.receipts.delete` | `destructive` | Delete a file from the file box. Japanese law asks companies to keep receipts for years. |
| `receipts.download` | `freee.api.receipts.download` | `read` | Download a file from the file box as base64. |
| `receipts.get` | `freee.api.receipts.get` | `read` | Read the details of one file, not the file itself. |
| `receipts.list` | `freee.api.receipts.list` | `read` | List the receipts and invoices in the file box, by the day they were uploaded. |
| `receipts.update` | `freee.api.receipts.update` | `write` | Change the details of a file. Fields you leave out stay. |
| `receipts.upload` | `freee.api.receipts.upload` | `write` | Add a receipt or invoice to the file box, up to 64 64. freee reads the date and amount from it by itself. |
| `reports.compareBalanceSheet` | `freee.api.reports.compareBalanceSheet` | `read` | Read the balance sheet beside the year before. Give months or days, not both. If up_to_date in the reply is false, freee is still adding the numbers up: read it again later. Amounts are in yen. |
| `reports.compareProfitAndLoss` | `freee.api.reports.compareProfitAndLoss` | `read` | Read the profit and loss statement beside the year before. Give months or days, not both. If up_to_date in the reply is false, freee is still adding the numbers up: read it again later. Amounts are in yen. |
| `reports.getBalanceSheet` | `freee.api.reports.getBalanceSheet` | `read` | Read the balance sheet for a period of a fiscal year. Give months or days, not both. If up_to_date in the reply is false, freee is still adding the numbers up: read it again later. Amounts are in yen. |
| `reports.getBalanceSheetByMonth` | `freee.api.reports.getBalanceSheetByMonth` | `read` | Read the balance sheet month by month. A month can start on another day than the 1st, as the company closes its books. If up_to_date in the reply is false, freee is still adding the numbers up: read it again later. Amounts are in yen. |
| `reports.getProfitAndLoss` | `freee.api.reports.getProfitAndLoss` | `read` | Read the profit and loss statement for a period of a fiscal year. Give months or days, not both. If up_to_date in the reply is false, freee is still adding the numbers up: read it again later. Amounts are in yen. |
| `reports.getProfitAndLossByMonth` | `freee.api.reports.getProfitAndLossByMonth` | `read` | Read the profit and loss statement month by month. A month can start on another day than the 1st, as the company closes its books. If up_to_date in the reply is false, freee is still adding the numbers up: read it again later. Amounts are in yen. |
| `reports.getProfitAndLossBySection` | `freee.api.reports.getProfitAndLossBySection` | `read` | Read the profit and loss statement for each section. Give months or days, not both. If up_to_date in the reply is false, freee is still adding the numbers up: read it again later. Amounts are in yen. |
| `sections.create` | `freee.api.sections.create` | `write` | Create a section, such as a department. |
| `sections.delete` | `freee.api.sections.delete` | `destructive` | Delete the section. freee refuses while something in the books uses it. |
| `sections.get` | `freee.api.sections.get` | `read` | Read a section, such as a department. |
| `sections.list` | `freee.api.sections.list` | `read` | List the sections of a company. |
| `sections.update` | `freee.api.sections.update` | `write` | Change a section. freee clears shortcuts and code when they are left out, so send them as they are, or null. long_name and parent_id stay when they are left out. |
| `segmentTags.create` | `freee.api.segmentTags.create` | `write` | Create a tag in a segment. |
| `segmentTags.list` | `freee.api.segmentTags.list` | `read` | List the tags of a segment. |
| `tags.create` | `freee.api.tags.create` | `write` | Create a memo tag. |
| `tags.delete` | `freee.api.tags.delete` | `destructive` | Delete the memo tag. freee refuses while something in the books uses it. |
| `tags.get` | `freee.api.tags.get` | `read` | Read a memo tag. |
| `tags.list` | `freee.api.tags.list` | `read` | List the tags of a company. |
| `tags.update` | `freee.api.tags.update` | `write` | Change a memo tag. freee clears shortcuts when they are left out, so send them as they are, or null. |
| `taxes.list` | `freee.api.taxes.list` | `read` | List the tax codes a company can use. |
| `transfers.create` | `freee.api.transfers.create` | `destructive` | Book a transfer between own accounts, such as cash taken out of the bank. No money moves. It changes the books, and with them the reports and the tax return. |
| `transfers.delete` | `freee.api.transfers.delete` | `destructive` | Delete a transfer from the books. |
| `transfers.get` | `freee.api.transfers.get` | `read` | Read one transfer. |
| `transfers.list` | `freee.api.transfers.list` | `read` | List transfers between the own accounts of a company. |
| `users.list` | `freee.api.users.list` | `read` | List the users of a company. |
| `walletables.get` | `freee.api.walletables.get` | `read` | Read one bank account, card or cash account. |
| `walletables.list` | `freee.api.walletables.list` | `read` | List bank accounts, credit cards and cash accounts, with their balance in yen if you ask for it. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/freee

## License

Apache-2.0
