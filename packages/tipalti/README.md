# @corsair-dev/tipalti

Work with Tipalti payees, invoices, payment and invoice batches, payments, payment terms, tax codes, GL accounts and custom fields (36 operations).

## Install

```bash
pnpm add @corsair-dev/tipalti
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `customFields.createValueOption` | `tipalti.api.customFields.createValueOption` | `write` | The create custom field value option action creates a new value option for a custom field using the provided request body data, and returns the newly created value option object. Required scope: tipalti.api.custom-field.write. |
| `customFields.get` | `tipalti.api.customFields.get` | `read` | The get custom field by ID action retrieves information about a specific custom field by using its given ID. Required scope: tipalti.api.custom-field.read. |
| `customFields.getValueOption` | `tipalti.api.customFields.getValueOption` | `read` | The get custom field value option by ID action retrieves information about a specific custom field value option by using its given ID. Required scope: tipalti.api.custom-field.read. |
| `customFields.list` | `tipalti.api.customFields.list` | `read` | The get list of custom fields action retrieves a list of custom fields according to specific search/ filtering criteria. If a filter is not specified, the API response will include all custom fields. Required scope: tipalti.api.custom-field.read. |
| `customFields.listValueOptions` | `tipalti.api.customFields.listValueOptions` | `read` | The get list of custom field value options action retrieves a list of custom field value options according to specific search/ filtering criteria. If a filter is not specified, the API response will include all custom field value options for the given custom field. Required scope: tipalti.api.custom-field.read. |
| `customFields.updateValueOption` | `tipalti.api.customFields.updateValueOption` | `write` | The update custom field value option action updates an existing value option for a custom field using the provided request body data, and returns the updated value option object. Required scope: tipalti.api.custom-field.write. |
| `glAccounts.get` | `tipalti.api.glAccounts.get` | `read` | Retrieves information about a specific GL account by using its given ID. Required scope: tipalti.api.gl-account.read. |
| `glAccounts.list` | `tipalti.api.glAccounts.list` | `read` | Retrieves a list of GL accounts according to specific search/filtering criteria. If a filter is not specified, the API response will include all GL accounts. Required scope: tipalti.api.gl-account.read. |
| `invoiceBatches.create` | `tipalti.api.invoiceBatches.create` | `destructive` | Initiates an asynchronous process for creating a batch of invoices. Important: Batches containing over 200 invoices or individual invoices exceeding 100 lines will return errors. Required scope: tipalti.api.invoice-batch.write. The invoices become payables that Tipalti payment runs pay once they are approved. Track the batch with invoiceBatches.get. |
| `invoiceBatches.get` | `tipalti.api.invoiceBatches.get` | `read` | Returns the processing status of the entire batch and the processing statuses of each invoice within the batch. Required scope: tipalti.api.invoice-batch.read. |
| `invoices.get` | `tipalti.api.invoices.get` | `read` | Retrieves information about a specific invoice by using its given ID. Required scope: tipalti.api.invoice.read. |
| `invoices.getLine` | `tipalti.api.invoices.getLine` | `read` | Retrieves information about a specific invoice line by using its given invoice line ID. Required scope: tipalti.api.invoice.read. |
| `invoices.list` | `tipalti.api.invoices.list` | `read` | Retrieves a list of invoices according to pre-defined search/filtering criteria. If a filter is not specified, the API response will include all invoices. Required scope: tipalti.api.invoice.read. |
| `invoices.listLines` | `tipalti.api.invoices.listLines` | `read` | Retrieves a list of invoice lines by using the invoice's given ID. Required scope: tipalti.api.invoice.read. |
| `payees.create` | `tipalti.api.payees.create` | `destructive` | The Create Payee action creates a new payee using the provided request body data, and returns the newly created payee information. Required scope: tipalti.api.payee.write. Bank account, routing, IBAN and VAT numbers in the answer are masked to their last 4 characters, and a date of birth is masked whole; a masked value sent back in a write is refused. |
| `payees.createInvitation` | `tipalti.api.payees.createInvitation` | `destructive` | The Create Supplier Hub invitation by payee ID creates a payee invitation to Supplier Hub using the provided payee ID. The API returns any info related to the payee's newly created Supplier Hub invitation. Required scope: tipalti.api.payee.write. |
| `payees.get` | `tipalti.api.payees.get` | `read` | The Get Payee by ID action retrieves information about a specific payee by using its given ID. Required scope: tipalti.api.payee.read. Bank account, routing, IBAN and VAT numbers in the answer are masked to their last 4 characters, and a date of birth is masked whole; a masked value sent back in a write is refused. |
| `payees.getInvitation` | `tipalti.api.payees.getInvitation` | `read` | The Get invitation to the Supplier Hub by payee ID retrieves a specific payee's invitation to the Supplier Hub. Required scope: tipalti.api.payee.read. |
| `payees.list` | `tipalti.api.payees.list` | `read` | The Get List of Payees action retrieves a list of payees according to specific search/ filtering criteria. If a filter is not specified, the API response will include all payees. Required scope: tipalti.api.payee.read. Bank account, routing, IBAN and VAT numbers in the answer are masked to their last 4 characters, and a date of birth is masked whole; a masked value sent back in a write is refused. |
| `payees.update` | `tipalti.api.payees.update` | `destructive` | Updates a specific payee based on the data provided in the request body, and returns the updated payee information. Note: If a parameter is omitted, the value will not be changed. If a parameter is null or empty, the value will be deleted. The following parameters can't be null or empty: entityType, status, contactInformation and customFieldValues. Required scope: tipalti.api.payee.write. `status` BLOCKED or SUSPENDED stops payments to the payee, ACTIVE allows them again, and `isAccountClosed: true` closes the account for good and can't be undone (Tipalti: closed accounts are uneditable), so the call needs approval. Bank account, routing, IBAN and VAT numbers in the answer are masked to their last 4 characters, and a date of birth is masked whole; a masked value sent back in a write is refused. |
| `payees.updatePaymentMethod` | `tipalti.api.payees.updatePaymentMethod` | `destructive` | Updates a specific payee's payment method based on the data provided in the request body, and returns the updated payee's payment method information. Required scope: tipalti.api.payee.write. Future payments to this payee go to the new account: a wrong or attacker's account receives them, so the call needs approval. Bank account, routing, IBAN and VAT numbers in the answer are masked to their last 4 characters, and a date of birth is masked whole; a masked value sent back in a write is refused. |
| `payerEntities.get` | `tipalti.api.payerEntities.get` | `read` | The Get payer entity action retrieves a specific payer entity's information by using its given ID. Required scope: tipalti.api.payer-entity.read. |
| `payerEntities.list` | `tipalti.api.payerEntities.list` | `read` | The Get list of payer entities action retrieves a list of payer entities according to specific search/filtering criteria. If a filter is not specified, the API response will include all payer entities. Required scope: tipalti.api.payer-entity.read. |
| `paymentBatches.create` | `tipalti.api.paymentBatches.create` | `destructive` | The Create payment batch action joins together a list of payments into a single request. Important: A payment batch with more than 5,000 instructions will return an error. Required scope: tipalti.api.payment-batch.write. Payments go out once the batch is approved in Tipalti (at once when the account auto-approves), to each payee's payment method on file. `isThresholdIgnored` overrides the payee's payment threshold and `isTaxValidationIgnored` overrides Tipalti's TIN check, so a payment goes out that those checks would hold. On a timeout, send the batch again with the same `refCode`s: Tipalti refuses a reused refCode (PYMTB-010008), so a retry can't pay twice. Track the batch with paymentBatches.get and paymentBatches.listInstructions. Each payment carries Tipalti's per-payment fees (and FX fees for a currency change), charged to the payer's account. |
| `paymentBatches.get` | `tipalti.api.paymentBatches.get` | `read` | The Get payment batch upload summary by ID action retrieves the payment batch's creation status by using its tracking batch ID. Upon successful batch creation, verify the status of each individual payment instruction within the batch via the 'Get payment instructions by ID' endpoint. Required scope: tipalti.api.payment-batch.read. |
| `paymentBatches.listInstructions` | `tipalti.api.paymentBatches.listInstructions` | `read` | The Get payment batch instructions by ID action retrieves information about all of the individual payment instructions in the batch, by using its tracking batch ID. Required scope: tipalti.api.payment-batch.read. |
| `payments.get` | `tipalti.api.payments.get` | `read` | The Get payment by ID action retrieves a specific payment's information by using its given ID. Required scope: tipalti.api.payment.read. |
| `payments.list` | `tipalti.api.payments.list` | `read` | The Get list of payments action retrieves a list of payments according to pre-defined search/filtering criteria. If a filter is not specified, the API response will include all payments. Required scope: tipalti.api.payment.read. |
| `paymentTerms.create` | `tipalti.api.paymentTerms.create` | `destructive` | Creates a new payment term. Required scope: tipalti.api.payment-term.write. `isDefault: true` makes it the term new invoices and payees get, so the call needs approval. |
| `paymentTerms.get` | `tipalti.api.paymentTerms.get` | `read` | Retrieves information about a specific payment term identified by its ID. Required scope: tipalti.api.payment-term.read. |
| `paymentTerms.list` | `tipalti.api.paymentTerms.list` | `read` | Retrieves a list of payment terms based on your search or filter selection. If no filter is applied, all payment terms are returned. Required scope: tipalti.api.payment-term.read. |
| `paymentTerms.update` | `tipalti.api.paymentTerms.update` | `destructive` | Partially updates an existing payment term with your requested changes, returning the updated details. Required scope: tipalti.api.payment-term.write. `days` moves the due date of every invoice on the term and `isDefault` changes the default term, so the call needs approval. |
| `taxCodes.create` | `tipalti.api.taxCodes.create` | `write` | Creates a new tax code and returns the tax code details. Required scope: tipalti.api.tax-code.write. |
| `taxCodes.get` | `tipalti.api.taxCodes.get` | `read` | Retrieves information about a specific tax code by using its given ID. Required scope: tipalti.api.tax-code.read. |
| `taxCodes.list` | `tipalti.api.taxCodes.list` | `read` | Retrieves a list of tax codes according to a specific search/filtering criteria. If a filter is not specified, the API response will include all tax codes. Required scope: tipalti.api.tax-code.read. |
| `taxCodes.update` | `tipalti.api.taxCodes.update` | `destructive` | Updates an existing tax code and returns the updated details. Required scope: tipalti.api.tax-code.write. `rate` and `isActive` change the tax on invoices that use the code, so the call needs approval. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 16 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/tipalti

## License

Apache-2.0
