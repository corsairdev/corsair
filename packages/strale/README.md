# @corsair-dev/strale

Run Strale finance checks and inspect the catalog, wallet, and transaction history.

## Install

```bash
pnpm add @corsair-dev/strale
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.delete` | `strale.api.account.delete` | `destructive` | Primary key required. Irreversible: revokes all keys, clears customer content except legal holds, and forfeits the wallet balance. Processing records and integrity hashes are retained. |
| `apiKeys.list` | `strale.api.apiKeys.list` | `read` | Primary key required. Bounded at 25 active (non-revoked) keys; revoked keys are excluded. Never includes plaintext keys or hashes. Spending is net ledger purchases, including open reservations, less refunds linked to the original purchase; the rolling hour uses purchase time. Last-used writes occur at most once per minute per key. |
| `apiKeys.revoke` | `strale.api.apiKeys.revoke` | `destructive` | Primary key required. Idempotent. The primary key cannot be revoked through this API and remains usable/recoverable. A call already holding the wallet lock may finish first. Revoked keys return the same 401 as unknown keys. |
| `apiKeys.update` | `strale.api.apiKeys.update` | `destructive` | Primary key required. Omitted fields stay unchanged; null removes a cap. Lowering below existing spending blocks subsequent paid calls. Revoked keys stay revoked. |
| `capabilities.execute` | `strale.api.capabilities.execute` | `destructive` | Run one supported finance capability. The requested max_price_cents limits the cost to at most 2000 euro cents. For an asynchronous result, poll transactions.get with transaction_id. |
| `capabilities.executeBatch` | `strale.api.capabilities.executeBatch` | `destructive` | Run up to 100 queries using one supported finance capability. Set max_total_price_cents to cap the total charge at up to 10000 euro cents. |
| `capabilities.get` | `strale.api.capabilities.get` | `read` | Returns detailed information for a specific capability including its input/output schema, pricing, and which solutions include it. |
| `capabilities.getHealth` | `strale.api.capabilities.getHealth` | `read` | Read capability health summary using the Strale API for the current catalog or connected account. |
| `capabilities.getTrust` | `strale.api.capabilities.getTrust` | `read` | Read trust capabilities batch using the Strale API for the current catalog or connected account. |
| `capabilities.list` | `strale.api.capabilities.list` | `read` | Returns the full catalog of active capabilities with their pricing and input schemas. No authentication required. |
| `capabilities.listLimitations` | `strale.api.capabilities.listLimitations` | `read` | Read limitations capabilities for a slug using the Strale API for the current catalog or connected account. |
| `capabilities.suggest` | `strale.api.capabilities.suggest` | `read` | Fast keyword-based autocomplete for capability and solution names. Queries are truncated to the first 200 characters before matching. |
| `capabilityTests.get` | `strale.api.capabilityTests.get` | `read` | Read tests capabilities for a slug using the Strale API for the current catalog or connected account. |
| `capabilityTests.listHistory` | `strale.api.capabilityTests.listHistory` | `read` | Read tests capabilities for a slug history using the Strale API for the current catalog or connected account. |
| `capabilityTests.listRuns` | `strale.api.capabilityTests.listRuns` | `read` | Read tests capabilities for a slug runs using the Strale API for the current catalog or connected account. |
| `capabilityTests.listSituations` | `strale.api.capabilityTests.listSituations` | `read` | Read tests situations using the Strale API for the current catalog or connected account. |
| `demandSignals.list` | `strale.api.demandSignals.list` | `read` | Read unmet demand signals using the Strale API for the current catalog or connected account. |
| `demandSignals.listCategories` | `strale.api.demandSignals.listCategories` | `read` | Read demand signal categories using the Strale API for the current catalog or connected account. |
| `dependencies.getHealth` | `strale.api.dependencies.getHealth` | `read` | Read tests dependency-health summary using the Strale API for the current catalog or connected account. |
| `dependencies.listHistory` | `strale.api.dependencies.listHistory` | `read` | Read tests dependency-health history using the Strale API for the current catalog or connected account. |
| `platform.getFacts` | `strale.api.platform.getFacts` | `read` | Read current platform facts using the Strale API for the current catalog or connected account. |
| `platform.getOnboardingReadiness` | `strale.api.platform.getOnboardingReadiness` | `read` | Read onboarding readiness using the Strale API for the current catalog or connected account. |
| `platform.listEvents` | `strale.api.platform.listEvents` | `read` | Read events using the Strale API for the current catalog or connected account. |
| `solutions.get` | `strale.api.solutions.get` | `read` | Returns detailed solution information including individual steps, input mapping, pricing breakdown, and related solutions. |
| `solutions.getTrust` | `strale.api.solutions.getTrust` | `read` | Read trust solutions batch using the Strale API for the current catalog or connected account. |
| `solutions.list` | `strale.api.solutions.list` | `read` | Returns all active bundled solutions with pricing and step counts. |
| `solutions.listLimitations` | `strale.api.solutions.listLimitations` | `read` | Read limitations solutions for a slug using the Strale API for the current catalog or connected account. |
| `solutionTests.get` | `strale.api.solutionTests.get` | `read` | Read tests solutions for a slug using the Strale API for the current catalog or connected account. |
| `solutionTests.listRuns` | `strale.api.solutionTests.listRuns` | `read` | Read tests solutions for a slug runs using the Strale API for the current catalog or connected account. |
| `transactions.delete` | `strale.api.transactions.delete` | `destructive` | Primary key required. Clears customer content and hides the transaction; integrity hashes remain. Legal holds prevent deletion. |
| `transactions.get` | `strale.api.transactions.get` | `read` | Returns transaction detail. Authenticated callers receive the full body (output, provenance, audit trail). Unauthenticated callers looking up a free-tier transaction by UUID receive a redacted envelope with `body_redacted: true` and the body fields (input/output/error/provenance/audit_trail) absent. See F-A-005. |
| `transactions.list` | `strale.api.transactions.list` | `read` | Returns history of capability executions for the authenticated user. |
| `transactions.verify` | `strale.api.transactions.verify` | `read` | Recompute a transaction's SHA-256 content hash and walk the recorded chain backward from it, up to a bounded depth. Public, no auth required. |
| `transactions.verifyIntegrity` | `strale.api.transactions.verifyIntegrity` | `read` | Verify a transaction integrity chain using the Strale API for the current catalog or connected account. |
| `wallet.getBalance` | `strale.api.wallet.getBalance` | `read` | Get wallet balance using the Strale API for the current catalog or connected account. |
| `wallet.listTransactions` | `strale.api.wallet.listTransactions` | `read` | Returns wallet top-up and credit history. |
| `web3Assurance.getBridgeConfig` | `strale.api.web3Assurance.getBridgeConfig` | `read` | Read the bridge configuration index using the Strale API for the current catalog or connected account. |
| `web3Assurance.getMethodology` | `strale.api.web3Assurance.getMethodology` | `read` | Read Web3 assurance methodology using the Strale API for the current catalog or connected account. |
| `web3Assurance.getSourceQuality` | `strale.api.web3Assurance.getSourceQuality` | `read` | Read Web3 source quality using the Strale API for the current catalog or connected account. |
| `web3Assurance.getTrustIndex` | `strale.api.web3Assurance.getTrustIndex` | `read` | Read the Web3 trust index using the Strale API for the current catalog or connected account. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 2 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/strale

## License

Apache-2.0
