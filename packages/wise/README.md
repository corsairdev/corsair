# @corsair-dev/wise

Manage a Wise account through 47 personal-token operations and receive signed webhooks.

## Install

```bash
pnpm add @corsair-dev/wise
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `activities.list` | `wise.api.activities.list` | `read` | List Activities for a Profile. Wise GET /profiles/{profileId}/activities. |
| `addresses.get` | `wise.api.addresses.get` | `read` | Retrieve an Address by ID. Wise GET /addresses/{addressId}. |
| `addresses.getRequirements` | `wise.api.addresses.getRequirements` | `read` | Get Address Requirements. Wise GET /address-requirements. |
| `addresses.list` | `wise.api.addresses.list` | `read` | List Addresses for a Profile. Wise GET /addresses. |
| `addresses.upsert` | `wise.api.addresses.upsert` | `write` | Create or Update an Address. Wise POST /addresses. |
| `addresses.validateRequirements` | `wise.api.addresses.validateRequirements` | `read` | Get Address Requirements (with context). Wise POST /address-requirements. |
| `balances.addExcessMoneyAccount` | `wise.api.balances.addExcessMoneyAccount` | `destructive` | Add an Excess Money Account. Wise POST /profiles/{profileId}/excess-money-account. |
| `balances.closeHoldLimitBreach` | `wise.api.balances.closeHoldLimitBreach` | `destructive` | Close a hold limit breach. Wise POST /profiles/{profileId}/balances/hold-limit-breach/{holdLimitBreachId}. |
| `balances.create` | `wise.api.balances.create` | `write` | Create a Balance Account. Wise POST /profiles/{profileId}/balances. |
| `balances.delete` | `wise.api.balances.delete` | `destructive` | Remove a Balance Account. Wise DELETE /profiles/{profileId}/balances/{balanceId}. |
| `balances.get` | `wise.api.balances.get` | `read` | Retrieve a Balance by ID. Wise GET /profiles/{profileId}/balances/{balanceId}. |
| `balances.getDepositLimits` | `wise.api.balances.getDepositLimits` | `read` | Retrieve Deposit Limits. Wise GET /profiles/{profileId}/balance-capacity. |
| `balances.getStatement` | `wise.api.balances.getStatement` | `read` | Get Balance Statement. Wise GET /profiles/{profileId}/balance-statements/{balanceId}/statement.json. |
| `balances.getTotalFunds` | `wise.api.balances.getTotalFunds` | `read` | Get Total Funds. Wise GET /profiles/{profileId}/total-funds/{currency}. |
| `balances.list` | `wise.api.balances.list` | `read` | List Balances for a Profile. Wise GET /profiles/{profileId}/balances. |
| `balances.listHoldLimitBreaches` | `wise.api.balances.listHoldLimitBreaches` | `read` | List hold limit breaches. Wise GET /profiles/{profileId}/balances/hold-limit-breach. |
| `balances.move` | `wise.api.balances.move` | `destructive` | Convert or Move Money Between Balances. Wise POST /profiles/{profileId}/balance-movements. |
| `bankAccountDetails.createOrder` | `wise.api.bankAccountDetails.createOrder` | `destructive` | Create bank account details order. Wise POST /profiles/{profileId}/account-details-orders. |
| `bankAccountDetails.listOrders` | `wise.api.bankAccountDetails.listOrders` | `read` | List bank account detail orders. Wise GET /profiles/{profileId}/account-details-orders. |
| `batchGroups.create` | `wise.api.batchGroups.create` | `write` | Create a batch group. Wise POST /profiles/{profileId}/batch-groups. |
| `batchGroups.createTransfer` | `wise.api.batchGroups.createTransfer` | `destructive` | Create a batch group transfer. Wise POST /profiles/{profileId}/batch-groups/{batchGroupId}/transfers. |
| `batchGroups.fund` | `wise.api.batchGroups.fund` | `destructive` | Fund a batch group via balance. Wise POST /profiles/{profileId}/batch-payments/{batchGroupId}/payments. |
| `batchGroups.get` | `wise.api.batchGroups.get` | `read` | Retrieve a batch group. Wise GET /profiles/{profileId}/batch-groups/{batchGroupId}. |
| `batchGroups.getPaymentInitiation` | `wise.api.batchGroups.getPaymentInitiation` | `read` | Retrieve a payment initiation. Wise GET /profiles/{profileId}/batch-groups/{batchGroupId}/payment-initiations/{paymentInitiationId}. |
| `batchGroups.update` | `wise.api.batchGroups.update` | `destructive` | Update batch group status. Wise PATCH /profiles/{profileId}/batch-groups/{batchGroupId}. |
| `currencies.list` | `wise.api.currencies.list` | `read` | Get all currencies allowed for transfers. Wise GET /currencies. |
| `profiles.createPersonal` | `wise.api.profiles.createPersonal` | `write` | Create a personal profile. Wise POST /profiles/personal-profile. |
| `profiles.get` | `wise.api.profiles.get` | `read` | Retrieve a profile by ID. Wise GET /profiles/{profileId}. |
| `profiles.list` | `wise.api.profiles.list` | `read` | List profiles for a user account. Wise GET /profiles. |
| `profiles.updateBusiness` | `wise.api.profiles.updateBusiness` | `write` | Update a business profile. Wise PUT /profiles/{profileId}/business-profile. |
| `profiles.updatePersonal` | `wise.api.profiles.updatePersonal` | `write` | Update a personal profile. Wise PUT /profiles/{profileId}/personal-profile. |
| `quotes.compare` | `wise.api.quotes.compare` | `read` | Request a comparison quote. Wise GET /comparisons. |
| `quotes.create` | `wise.api.quotes.create` | `read` | Create a quote (unauthenticated). Wise POST /quotes. |
| `quotes.createForProfile` | `wise.api.quotes.createForProfile` | `write` | Create a profile quote for a transfer. Wise POST /profiles/{profileId}/quotes. |
| `rates.list` | `wise.api.rates.list` | `read` | Retrieve current rates. Wise GET /rates. |
| `transfers.cancel` | `wise.api.transfers.cancel` | `destructive` | Cancel a transfer. Wise PUT /transfers/{transferId}/cancel. |
| `transfers.create` | `wise.api.transfers.create` | `destructive` | Create a transfer. Wise POST /transfers. |
| `transfers.fund` | `wise.api.transfers.fund` | `destructive` | Fund a Transfer. Wise POST /profiles/{profileId}/transfers/{transferId}/payments. |
| `transfers.get` | `wise.api.transfers.get` | `read` | Get a transfer by ID. Wise GET /transfers/{transferId}. |
| `transfers.getNoObjectionCertificate` | `wise.api.transfers.getNoObjectionCertificate` | `read` | Get a non objection certificate (INR). Wise GET /transfers/{transferId}/documents/noc. |
| `transfers.getPayoutInfo` | `wise.api.transfers.getPayoutInfo` | `read` | Get payout information. Wise GET /transfers/{transferId}/invoices/bankingpartner. |
| `transfers.getReceipt` | `wise.api.transfers.getReceipt` | `read` | Get a transfer receipt. Wise GET /transfers/{transferId}/receipt.pdf. |
| `transfers.getUsReceipt` | `wise.api.transfers.getUsReceipt` | `read` | Get a US combined disclosure receipt. Wise GET /transfers/{transferId}/us-combined-receipt.pdf. |
| `transfers.list` | `wise.api.transfers.list` | `read` | List transfers. Wise GET /transfers. |
| `transfers.listPayments` | `wise.api.transfers.listPayments` | `read` | List completed payments. Wise GET /transfers/{transferId}/payments. |
| `transfers.validateRequirements` | `wise.api.transfers.validateRequirements` | `read` | Validate transfer requirements. Wise POST /transfer-requirements. |
| `users.get` | `wise.api.users.get` | `read` | Retrieve a user by ID. Wise GET /users/{userId}. |
| `users.getCurrent` | `wise.api.users.getCurrent` | `read` | Retrieve current user by token. Wise GET /me. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/wise

## License

Apache-2.0
