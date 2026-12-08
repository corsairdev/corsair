# @corsair-dev/plaid

Connect to Plaid to manage Items, retrieve financial data, and use Plaid products in the configured API environment.

## Install

```bash
pnpm add @corsair-dev/plaid
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.balance.get` | `plaid.api.accounts.balance.get` | `read` | Retrieve real-time balance data. |
| `accounts.get` | `plaid.api.accounts.get` | `read` | Retrieve accounts (POST /accounts/get). |
| `assetReport.auditCopy.create` | `plaid.api.assetReport.auditCopy.create` | `destructive` | Create Asset Report Audit Copy. |
| `assetReport.auditCopy.remove` | `plaid.api.assetReport.auditCopy.remove` | `destructive` | Remove Asset Report Audit Copy. |
| `assetReport.create` | `plaid.api.assetReport.create` | `destructive` | Create an Asset Report. |
| `assetReport.filter` | `plaid.api.assetReport.filter` | `read` | Filter Asset Report (POST /asset_report/filter). |
| `assetReport.get` | `plaid.api.assetReport.get` | `read` | Retrieve an Asset Report. |
| `assetReport.pdf.get` | `plaid.api.assetReport.pdf.get` | `read` | Retrieve a PDF Asset Report. |
| `assetReport.refresh` | `plaid.api.assetReport.refresh` | `destructive` | Refresh an Asset Report. |
| `assetReport.remove` | `plaid.api.assetReport.remove` | `destructive` | Delete an Asset Report. |
| `auth.get` | `plaid.api.auth.get` | `destructive` | Retrieve auth data (POST /auth/get). |
| `auth.verify` | `plaid.api.auth.verify` | `read` | Verify auth data (POST /auth/verify). |
| `bankTransfer.event.list` | `plaid.api.bankTransfer.event.list` | `read` | List bank transfer events. |
| `bankTransfer.event.sync` | `plaid.api.bankTransfer.event.sync` | `read` | Sync bank transfer events. |
| `beta.webhookEvents.list` | `plaid.api.beta.webhookEvents.list` | `read` | List webhook events (POST /beta/webhook_events/list). |
| `consent.events.get` | `plaid.api.consent.events.get` | `read` | List a historical log of item consent events. |
| `cra.checkReport.create` | `plaid.api.cra.checkReport.create` | `destructive` | Refresh or create a Consumer Report. |
| `cra.checkReportBaseReport.get` | `plaid.api.cra.checkReportBaseReport.get` | `read` | Retrieve a Base Report. |
| `cra.checkReportIncomeInsights.get` | `plaid.api.cra.checkReportIncomeInsights.get` | `read` | Retrieve income insights from your user's banks. |
| `cra.report.create` | `plaid.api.cra.report.create` | `destructive` | Generate an updated Consumer Report for your user. |
| `cra.report.get` | `plaid.api.cra.report.get` | `read` | Retrieve a Consumer Report for your user. |
| `cra.servicingSubscription.create` | `plaid.api.cra.servicingSubscription.create` | `destructive` | Create a CRA servicing subscription. |
| `cra.servicingSubscription.delete` | `plaid.api.cra.servicingSubscription.delete` | `destructive` | Delete a CRA servicing subscription. |
| `cra.servicingSubscription.get` | `plaid.api.cra.servicingSubscription.get` | `read` | Get a CRA servicing subscription. |
| `cra.servicingSubscription.list` | `plaid.api.cra.servicingSubscription.list` | `read` | List a user's CRA servicing subscriptions. |
| `cra.servicingSubscription.update` | `plaid.api.cra.servicingSubscription.update` | `write` | Update a CRA servicing subscription. |
| `credit.bankIncome.get` | `plaid.api.credit.bankIncome.get` | `read` | Retrieve information from the bank accounts used for income verification. |
| `credit.bankIncomePdf.get` | `plaid.api.credit.bankIncomePdf.get` | `read` | Retrieve information from the bank accounts used for income verification in PDF format. |
| `credit.bankStatementsUploads.get` | `plaid.api.credit.bankStatementsUploads.get` | `read` | Retrieve data for a user's uploaded bank statements. |
| `credit.employment.get` | `plaid.api.credit.employment.get` | `read` | Retrieve a summary of an individual's employment information. |
| `credit.payrollIncome.get` | `plaid.api.credit.payrollIncome.get` | `read` | Retrieve a user's payroll information. |
| `credit.payrollIncome.refresh` | `plaid.api.credit.payrollIncome.refresh` | `destructive` | Refresh a digital payroll income verification. |
| `credit.payrollIncomeParsingConfig.update` | `plaid.api.credit.payrollIncomeParsingConfig.update` | `write` | Update the parsing configuration for a document income verification. |
| `credit.payrollIncomeRiskSignals.get` | `plaid.api.credit.payrollIncomeRiskSignals.get` | `read` | Retrieve fraud insights for a user's manually uploaded document(s). |
| `credit.relay.create` | `plaid.api.credit.relay.create` | `destructive` | Create a relay token to share an Asset Report with a partner client. |
| `credit.relay.get` | `plaid.api.credit.relay.get` | `read` | Retrieve the reports associated with a relay token that was shared with you. |
| `credit.relay.refresh` | `plaid.api.credit.relay.refresh` | `destructive` | Refresh a report of a relay token. |
| `credit.relay.remove` | `plaid.api.credit.relay.remove` | `destructive` | Remove relay token (POST /credit/relay/remove). |
| `credit.sessions.get` | `plaid.api.credit.sessions.get` | `read` | Retrieve Link sessions for your user. |
| `dashboardUser.get` | `plaid.api.dashboardUser.get` | `read` | Retrieve a Dashboard user. |
| `dashboardUser.list` | `plaid.api.dashboardUser.list` | `read` | List Dashboard users. |
| `identity.documentsUploads.get` | `plaid.api.identity.documentsUploads.get` | `read` | Returns uploaded document identity. |
| `identity.get` | `plaid.api.identity.get` | `read` | Retrieve identity data. |
| `identity.listMatches` | `plaid.api.identity.listMatches` | `read` | List Link Identity Match attempts. |
| `identity.match` | `plaid.api.identity.match` | `read` | Retrieve identity match score. |
| `identityVerification.create` | `plaid.api.identityVerification.create` | `destructive` | Create a new Identity Verification. |
| `identityVerification.get` | `plaid.api.identityVerification.get` | `read` | Retrieve Identity Verification. |
| `identityVerification.list` | `plaid.api.identityVerification.list` | `read` | List Identity Verifications. |
| `identityVerification.retry` | `plaid.api.identityVerification.retry` | `destructive` | Retry an Identity Verification. |
| `institutions.getById` | `plaid.api.institutions.getById` | `read` | Get details of an institution. |
| `institutions.list` | `plaid.api.institutions.list` | `read` | Get details of all supported institutions. |
| `institutions.search` | `plaid.api.institutions.search` | `read` | Search institutions (POST /institutions/search). |
| `investments.auth.get` | `plaid.api.investments.auth.get` | `read` | Get data needed to authorize an investments transfer. |
| `investments.holdings.get` | `plaid.api.investments.holdings.get` | `read` | Get Investment holdings. |
| `investments.refresh` | `plaid.api.investments.refresh` | `destructive` | Refresh investment data. |
| `investments.transactions.get` | `plaid.api.investments.transactions.get` | `read` | Get investment transactions. |
| `item.accessToken.invalidate` | `plaid.api.item.accessToken.invalidate` | `destructive` | Invalidate access_token. |
| `item.get` | `plaid.api.item.get` | `read` | Retrieve an Item (POST /item/get). |
| `item.publicToken.exchange` | `plaid.api.item.publicToken.exchange` | `destructive` | Exchange public token for an access token. |
| `item.remove` | `plaid.api.item.remove` | `destructive` | Remove an Item (POST /item/remove). |
| `item.webhook.update` | `plaid.api.item.webhook.update` | `write` | Update Webhook URL (POST /item/webhook/update). |
| `liabilities.get` | `plaid.api.liabilities.get` | `read` | Retrieve Liabilities data. |
| `link.token.create` | `plaid.api.link.token.create` | `destructive` | Create Link Token (POST /link/token/create). |
| `link.token.get` | `plaid.api.link.token.get` | `destructive` | Get Link Token (POST /link/token/get). |
| `oauth.introspect` | `plaid.api.oauth.introspect` | `read` | Get metadata about an OAuth token. |
| `oauth.revoke` | `plaid.api.oauth.revoke` | `destructive` | Revoke an OAuth token. |
| `oauth.token` | `plaid.api.oauth.token` | `destructive` | Create or refresh an OAuth access token. |
| `paymentInitiation.consent.create` | `plaid.api.paymentInitiation.consent.create` | `destructive` | Create payment consent. |
| `paymentInitiation.consent.get` | `plaid.api.paymentInitiation.consent.get` | `read` | Get payment consent (POST /payment_initiation/consent/get). |
| `paymentInitiation.consent.revoke` | `plaid.api.paymentInitiation.consent.revoke` | `destructive` | Revoke payment consent. |
| `paymentInitiation.consentPayment.execute` | `plaid.api.paymentInitiation.consentPayment.execute` | `destructive` | Execute a single payment using consent. |
| `paymentInitiation.payment.create` | `plaid.api.paymentInitiation.payment.create` | `destructive` | Create a payment (POST /payment_initiation/payment/create). |
| `paymentInitiation.payment.get` | `plaid.api.paymentInitiation.payment.get` | `read` | Get payment details (POST /payment_initiation/payment/get). |
| `paymentInitiation.payment.list` | `plaid.api.paymentInitiation.payment.list` | `read` | List payments (POST /payment_initiation/payment/list). |
| `paymentInitiation.payment.reverse` | `plaid.api.paymentInitiation.payment.reverse` | `destructive` | Reverse an existing payment. |
| `paymentInitiation.recipient.create` | `plaid.api.paymentInitiation.recipient.create` | `destructive` | Create payment recipient. |
| `paymentInitiation.recipient.get` | `plaid.api.paymentInitiation.recipient.get` | `read` | Get payment recipient. |
| `paymentInitiation.recipient.list` | `plaid.api.paymentInitiation.recipient.list` | `read` | List payment recipients. |
| `processor.stripeBankAccountToken.create` | `plaid.api.processor.stripeBankAccountToken.create` | `destructive` | Create Stripe bank account token. |
| `processor.token.create` | `plaid.api.processor.token.create` | `destructive` | Create processor token. |
| `processor.tokenPermissions.get` | `plaid.api.processor.tokenPermissions.get` | `read` | Get a processor token's product permissions. |
| `processor.tokenPermissions.set` | `plaid.api.processor.tokenPermissions.set` | `destructive` | Control a processor's access to products. |
| `processor.tokenWebhook.update` | `plaid.api.processor.tokenWebhook.update` | `destructive` | Update a processor token's webhook URL. |
| `sandbox.craCashflowUpdates.update` | `plaid.api.sandbox.craCashflowUpdates.update` | `write` | Trigger an update for Cash Flow Updates. |
| `sandbox.craServicing.simulate` | `plaid.api.sandbox.craServicing.simulate` | `write` | Simulate a CRA Servicing report. |
| `sandbox.income.fireWebhook` | `plaid.api.sandbox.income.fireWebhook` | `destructive` | Manually fire an Income webhook. |
| `sandbox.item.fireWebhook` | `plaid.api.sandbox.item.fireWebhook` | `destructive` | Fire a test webhook (POST /sandbox/item/fire_webhook). |
| `sandbox.item.resetLogin` | `plaid.api.sandbox.item.resetLogin` | `destructive` | Force a Sandbox Item into an error state. |
| `sandbox.item.setVerificationStatus` | `plaid.api.sandbox.item.setVerificationStatus` | `read` | Set verification status for Sandbox account. |
| `sandbox.payment.simulate` | `plaid.api.sandbox.payment.simulate` | `write` | Simulate a payment event in Sandbox. |
| `sandbox.processorToken.create` | `plaid.api.sandbox.processorToken.create` | `destructive` | Create a test Item and processor token. |
| `sandbox.publicToken.create` | `plaid.api.sandbox.publicToken.create` | `destructive` | Create a test Item (POST /sandbox/public_token/create). |
| `sandbox.transactions.create` | `plaid.api.sandbox.transactions.create` | `write` | Create sandbox transactions. |
| `sandbox.transfer.fireWebhook` | `plaid.api.sandbox.transfer.fireWebhook` | `destructive` | Manually fire a Transfer webhook. |
| `sandbox.transfer.simulate` | `plaid.api.sandbox.transfer.simulate` | `write` | Simulate a transfer event in Sandbox. |
| `sandbox.transferLedger.simulateAvailable` | `plaid.api.sandbox.transferLedger.simulateAvailable` | `read` | Simulate converting pending balance to available balance. |
| `sandbox.transferLedgerDeposit.simulate` | `plaid.api.sandbox.transferLedgerDeposit.simulate` | `write` | Simulate a ledger deposit event in Sandbox. |
| `sandbox.transferLedgerWithdraw.simulate` | `plaid.api.sandbox.transferLedgerWithdraw.simulate` | `write` | Simulate a ledger withdraw event in Sandbox. |
| `sandbox.transferRefund.simulate` | `plaid.api.sandbox.transferRefund.simulate` | `write` | Simulate a refund event in Sandbox. |
| `sandbox.transferTestClock.advance` | `plaid.api.sandbox.transferTestClock.advance` | `read` | Advance a test clock. |
| `sandbox.transferTestClock.create` | `plaid.api.sandbox.transferTestClock.create` | `write` | Create a test clock (POST /sandbox/transfer/test_clock/create). |
| `sandbox.transferTestClock.get` | `plaid.api.sandbox.transferTestClock.get` | `read` | Get a test clock (POST /sandbox/transfer/test_clock/get). |
| `sandbox.transferTestClock.list` | `plaid.api.sandbox.transferTestClock.list` | `read` | List test clocks (POST /sandbox/transfer/test_clock/list). |
| `sandbox.user.fireWebhook` | `plaid.api.sandbox.user.fireWebhook` | `destructive` | Fire a test user webhook. |
| `sandbox.user.resetLogin` | `plaid.api.sandbox.user.resetLogin` | `destructive` | Force item(s) for a Sandbox User into an error state. |
| `session.token.create` | `plaid.api.session.token.create` | `destructive` | Create a Link token for Layer. |
| `signal.decision.report` | `plaid.api.signal.decision.report` | `write` | Report whether you initiated an ACH transaction. |
| `signal.evaluate` | `plaid.api.signal.evaluate` | `read` | Evaluate a planned ACH transaction. |
| `signal.prepare` | `plaid.api.signal.prepare` | `write` | Opt-in an Item to Signal Transaction Scores. |
| `signal.return.report` | `plaid.api.signal.return.report` | `write` | Report a return for an ACH transaction. |
| `statements.download` | `plaid.api.statements.download` | `read` | Retrieve a single statement. |
| `statements.list` | `plaid.api.statements.list` | `read` | Retrieve a list of all statements associated with an Item. |
| `statements.refresh` | `plaid.api.statements.refresh` | `destructive` | Refresh statements data. |
| `transactions.enrich` | `plaid.api.transactions.enrich` | `read` | Enrich locally-held transaction data. |
| `transactions.get` | `plaid.api.transactions.get` | `read` | Get transaction data. |
| `transactions.recurring.get` | `plaid.api.transactions.recurring.get` | `read` | Fetch recurring transaction streams. |
| `transactions.refresh` | `plaid.api.transactions.refresh` | `destructive` | Refresh transaction data. |
| `transactions.sync` | `plaid.api.transactions.sync` | `read` | Get incremental transaction updates on an Item. |
| `transfer.authorization.cancel` | `plaid.api.transfer.authorization.cancel` | `destructive` | Cancel a transfer authorization. |
| `transfer.authorization.create` | `plaid.api.transfer.authorization.create` | `destructive` | Create a transfer authorization. |
| `transfer.cancel` | `plaid.api.transfer.cancel` | `destructive` | Cancel a transfer (POST /transfer/cancel). |
| `transfer.capabilities.get` | `plaid.api.transfer.capabilities.get` | `read` | Get RTP eligibility information of a transfer. |
| `transfer.configuration.get` | `plaid.api.transfer.configuration.get` | `read` | Get transfer product configuration. |
| `transfer.create` | `plaid.api.transfer.create` | `destructive` | Create a transfer (POST /transfer/create). |
| `transfer.event.list` | `plaid.api.transfer.event.list` | `read` | List transfer events. |
| `transfer.event.sync` | `plaid.api.transfer.event.sync` | `read` | Sync transfer events. |
| `transfer.get` | `plaid.api.transfer.get` | `read` | Retrieve a transfer (POST /transfer/get). |
| `transfer.intent.create` | `plaid.api.transfer.intent.create` | `destructive` | Create a transfer intent object to invoke the Transfer UI. |
| `transfer.intent.get` | `plaid.api.transfer.intent.get` | `read` | Retrieve more information about a transfer intent. |
| `transfer.ledger.deposit` | `plaid.api.transfer.ledger.deposit` | `destructive` | Deposit funds into a Plaid Ledger balance. |
| `transfer.ledger.distribute` | `plaid.api.transfer.ledger.distribute` | `destructive` | Move available balance between ledgers. |
| `transfer.ledger.get` | `plaid.api.transfer.ledger.get` | `read` | Retrieve Plaid Ledger balance. |
| `transfer.ledger.withdraw` | `plaid.api.transfer.ledger.withdraw` | `destructive` | Withdraw funds from a Plaid Ledger balance. |
| `transfer.ledgerEvent.list` | `plaid.api.transfer.ledgerEvent.list` | `read` | List transfer ledger events. |
| `transfer.list` | `plaid.api.transfer.list` | `read` | List transfers (POST /transfer/list). |
| `transfer.metrics.get` | `plaid.api.transfer.metrics.get` | `read` | Get transfer product usage metrics. |
| `transfer.migrateAccount` | `plaid.api.transfer.migrateAccount` | `destructive` | Migrate account into Transfers. |
| `transfer.originator.get` | `plaid.api.transfer.originator.get` | `read` | Get status of an originator's onboarding. |
| `transfer.originator.list` | `plaid.api.transfer.originator.list` | `read` | Get status of all originators' onboarding. |
| `transfer.originatorFundingAccount.create` | `plaid.api.transfer.originatorFundingAccount.create` | `destructive` | Create a new funding account for an originator. |
| `transfer.platformOriginator.create` | `plaid.api.transfer.platformOriginator.create` | `destructive` | Create an originator for Transfer for Platforms customers. |
| `transfer.platformPerson.create` | `plaid.api.transfer.platformPerson.create` | `destructive` | Create a person associated with an originator. |
| `transfer.platformRequirement.submit` | `plaid.api.transfer.platformRequirement.submit` | `destructive` | Submit additional onboarding information on behalf of an originator. |
| `transfer.recurring.cancel` | `plaid.api.transfer.recurring.cancel` | `destructive` | Cancel a recurring transfer. |
| `transfer.recurring.create` | `plaid.api.transfer.recurring.create` | `destructive` | Create a recurring transfer. |
| `transfer.recurring.get` | `plaid.api.transfer.recurring.get` | `read` | Retrieve a recurring transfer. |
| `transfer.recurring.list` | `plaid.api.transfer.recurring.list` | `read` | List recurring transfers. |
| `transfer.refund.cancel` | `plaid.api.transfer.refund.cancel` | `destructive` | Cancel a refund (POST /transfer/refund/cancel). |
| `transfer.refund.create` | `plaid.api.transfer.refund.create` | `destructive` | Create a refund (POST /transfer/refund/create). |
| `transfer.refund.get` | `plaid.api.transfer.refund.get` | `read` | Retrieve a refund (POST /transfer/refund/get). |
| `transfer.sweep.get` | `plaid.api.transfer.sweep.get` | `read` | Retrieve a sweep (POST /transfer/sweep/get). |
| `transfer.sweep.list` | `plaid.api.transfer.sweep.list` | `read` | List sweeps (POST /transfer/sweep/list). |
| `user.create` | `plaid.api.user.create` | `write` | Create user (POST /user/create). |
| `user.get` | `plaid.api.user.get` | `read` | Retrieve user identity and information. |
| `user.items.associate` | `plaid.api.user.items.associate` | `write` | Associate Items to a User. |
| `user.items.get` | `plaid.api.user.items.get` | `read` | Get Items associated with a User. |
| `user.items.remove` | `plaid.api.user.items.remove` | `destructive` | Remove Items from a User. |
| `user.products.terminate` | `plaid.api.user.products.terminate` | `destructive` | Terminate products for a user. |
| `user.transferLimits.get` | `plaid.api.user.transferLimits.get` | `read` | Retrieve a user's transfer limits. |
| `user.update` | `plaid.api.user.update` | `write` | Update user information. |
| `userAccount.session.get` | `plaid.api.userAccount.session.get` | `read` | Retrieve User Account. |
| `wallet.create` | `plaid.api.wallet.create` | `destructive` | Create an e-wallet (POST /wallet/create). |
| `wallet.get` | `plaid.api.wallet.get` | `read` | Fetch an e-wallet (POST /wallet/get). |
| `wallet.list` | `plaid.api.wallet.list` | `read` | Fetch a list of e-wallets. |
| `wallet.transaction.execute` | `plaid.api.wallet.transaction.execute` | `destructive` | Execute a transaction using an e-wallet. |
| `wallet.transaction.get` | `plaid.api.wallet.transaction.get` | `read` | Fetch an e-wallet transaction. |
| `wallet.transaction.list` | `plaid.api.wallet.transaction.list` | `read` | List e-wallet transactions. |
| `watchlistScreening.entity.create` | `plaid.api.watchlistScreening.entity.create` | `write` | Create a watchlist screening for an entity. |
| `watchlistScreening.entity.get` | `plaid.api.watchlistScreening.entity.get` | `read` | Get an entity screening. |
| `watchlistScreening.entity.list` | `plaid.api.watchlistScreening.entity.list` | `read` | List entity watchlist screenings. |
| `watchlistScreening.entity.update` | `plaid.api.watchlistScreening.entity.update` | `write` | Update an entity screening. |
| `watchlistScreening.entityHistory.list` | `plaid.api.watchlistScreening.entityHistory.list` | `read` | List history for entity watchlist screenings. |
| `watchlistScreening.entityHit.list` | `plaid.api.watchlistScreening.entityHit.list` | `read` | List hits for entity watchlist screenings. |
| `watchlistScreening.entityProgram.get` | `plaid.api.watchlistScreening.entityProgram.get` | `read` | Get entity watchlist screening program. |
| `watchlistScreening.entityProgram.list` | `plaid.api.watchlistScreening.entityProgram.list` | `read` | List entity watchlist screening programs. |
| `watchlistScreening.entityReview.create` | `plaid.api.watchlistScreening.entityReview.create` | `write` | Create a review for an entity watchlist screening. |
| `watchlistScreening.entityReview.list` | `plaid.api.watchlistScreening.entityReview.list` | `read` | List reviews for entity watchlist screenings. |
| `watchlistScreening.individual.create` | `plaid.api.watchlistScreening.individual.create` | `write` | Create a watchlist screening for a person. |
| `watchlistScreening.individual.get` | `plaid.api.watchlistScreening.individual.get` | `read` | Retrieve an individual watchlist screening. |
| `watchlistScreening.individual.list` | `plaid.api.watchlistScreening.individual.list` | `read` | List Individual Watchlist Screenings. |
| `watchlistScreening.individual.update` | `plaid.api.watchlistScreening.individual.update` | `write` | Update individual watchlist screening. |
| `watchlistScreening.individualHistory.list` | `plaid.api.watchlistScreening.individualHistory.list` | `read` | List history for individual watchlist screenings. |
| `watchlistScreening.individualHit.list` | `plaid.api.watchlistScreening.individualHit.list` | `read` | List hits for individual watchlist screening. |
| `watchlistScreening.individualProgram.get` | `plaid.api.watchlistScreening.individualProgram.get` | `read` | Get individual watchlist screening program. |
| `watchlistScreening.individualProgram.list` | `plaid.api.watchlistScreening.individualProgram.list` | `read` | List individual watchlist screening programs. |
| `watchlistScreening.individualReview.create` | `plaid.api.watchlistScreening.individualReview.create` | `write` | Create a review for an individual watchlist screening. |
| `watchlistScreening.individualReview.list` | `plaid.api.watchlistScreening.individualReview.list` | `read` | List reviews for individual watchlist screenings. |
| `webhookVerificationKey.get` | `plaid.api.webhookVerificationKey.get` | `read` | Get webhook verification key. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/plaid

## License

Apache-2.0
