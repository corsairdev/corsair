// Generated with endpoints/operation-types.ts from Strale's OpenAPI spec:
// one entry per operation in strale-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { straleSchemaEntry } from './openapi-schema';
import { createStraleOperation as op } from './operations';

export const straleEndpointsNested = {
	account: {
		delete: op('account.delete'),
	},
	apiKeys: {
		list: op('apiKeys.list'),
		revoke: op('apiKeys.revoke'),
		update: op('apiKeys.update'),
	},
	capabilities: {
		execute: op('capabilities.execute'),
		executeBatch: op('capabilities.executeBatch'),
		get: op('capabilities.get'),
		getHealth: op('capabilities.getHealth'),
		getTrust: op('capabilities.getTrust'),
		list: op('capabilities.list'),
		listLimitations: op('capabilities.listLimitations'),
		suggest: op('capabilities.suggest'),
	},
	capabilityTests: {
		get: op('capabilityTests.get'),
		listHistory: op('capabilityTests.listHistory'),
		listRuns: op('capabilityTests.listRuns'),
		listSituations: op('capabilityTests.listSituations'),
	},
	demandSignals: {
		list: op('demandSignals.list'),
		listCategories: op('demandSignals.listCategories'),
	},
	dependencies: {
		getHealth: op('dependencies.getHealth'),
		listHistory: op('dependencies.listHistory'),
	},
	platform: {
		getFacts: op('platform.getFacts'),
		getOnboardingReadiness: op('platform.getOnboardingReadiness'),
		listEvents: op('platform.listEvents'),
	},
	solutionTests: {
		get: op('solutionTests.get'),
		listRuns: op('solutionTests.listRuns'),
	},
	solutions: {
		get: op('solutions.get'),
		getTrust: op('solutions.getTrust'),
		list: op('solutions.list'),
		listLimitations: op('solutions.listLimitations'),
	},
	transactions: {
		delete: op('transactions.delete'),
		get: op('transactions.get'),
		list: op('transactions.list'),
		verify: op('transactions.verify'),
		verifyIntegrity: op('transactions.verifyIntegrity'),
	},
	wallet: {
		getBalance: op('wallet.getBalance'),
		listTransactions: op('wallet.listTransactions'),
	},
	web3Assurance: {
		getBridgeConfig: op('web3Assurance.getBridgeConfig'),
		getMethodology: op('web3Assurance.getMethodology'),
		getSourceQuality: op('web3Assurance.getSourceQuality'),
		getTrustIndex: op('web3Assurance.getTrustIndex'),
	},
} as const;

export const straleEndpointSchemas = {
	'account.delete': straleSchemaEntry('account.delete'),
	'apiKeys.list': straleSchemaEntry('apiKeys.list'),
	'apiKeys.revoke': straleSchemaEntry('apiKeys.revoke'),
	'apiKeys.update': straleSchemaEntry('apiKeys.update'),
	'capabilities.execute': straleSchemaEntry('capabilities.execute'),
	'capabilities.executeBatch': straleSchemaEntry('capabilities.executeBatch'),
	'capabilities.get': straleSchemaEntry('capabilities.get'),
	'capabilities.getHealth': straleSchemaEntry('capabilities.getHealth'),
	'capabilities.getTrust': straleSchemaEntry('capabilities.getTrust'),
	'capabilities.list': straleSchemaEntry('capabilities.list'),
	'capabilities.listLimitations': straleSchemaEntry(
		'capabilities.listLimitations',
	),
	'capabilities.suggest': straleSchemaEntry('capabilities.suggest'),
	'capabilityTests.get': straleSchemaEntry('capabilityTests.get'),
	'capabilityTests.listHistory': straleSchemaEntry(
		'capabilityTests.listHistory',
	),
	'capabilityTests.listRuns': straleSchemaEntry('capabilityTests.listRuns'),
	'capabilityTests.listSituations': straleSchemaEntry(
		'capabilityTests.listSituations',
	),
	'demandSignals.list': straleSchemaEntry('demandSignals.list'),
	'demandSignals.listCategories': straleSchemaEntry(
		'demandSignals.listCategories',
	),
	'dependencies.getHealth': straleSchemaEntry('dependencies.getHealth'),
	'dependencies.listHistory': straleSchemaEntry('dependencies.listHistory'),
	'platform.getFacts': straleSchemaEntry('platform.getFacts'),
	'platform.getOnboardingReadiness': straleSchemaEntry(
		'platform.getOnboardingReadiness',
	),
	'platform.listEvents': straleSchemaEntry('platform.listEvents'),
	'solutionTests.get': straleSchemaEntry('solutionTests.get'),
	'solutionTests.listRuns': straleSchemaEntry('solutionTests.listRuns'),
	'solutions.get': straleSchemaEntry('solutions.get'),
	'solutions.getTrust': straleSchemaEntry('solutions.getTrust'),
	'solutions.list': straleSchemaEntry('solutions.list'),
	'solutions.listLimitations': straleSchemaEntry('solutions.listLimitations'),
	'transactions.delete': straleSchemaEntry('transactions.delete'),
	'transactions.get': straleSchemaEntry('transactions.get'),
	'transactions.list': straleSchemaEntry('transactions.list'),
	'transactions.verify': straleSchemaEntry('transactions.verify'),
	'transactions.verifyIntegrity': straleSchemaEntry(
		'transactions.verifyIntegrity',
	),
	'wallet.getBalance': straleSchemaEntry('wallet.getBalance'),
	'wallet.listTransactions': straleSchemaEntry('wallet.listTransactions'),
	'web3Assurance.getBridgeConfig': straleSchemaEntry(
		'web3Assurance.getBridgeConfig',
	),
	'web3Assurance.getMethodology': straleSchemaEntry(
		'web3Assurance.getMethodology',
	),
	'web3Assurance.getSourceQuality': straleSchemaEntry(
		'web3Assurance.getSourceQuality',
	),
	'web3Assurance.getTrustIndex': straleSchemaEntry(
		'web3Assurance.getTrustIndex',
	),
} satisfies RequiredPluginEndpointSchemas<typeof straleEndpointsNested>;

export const straleEndpointMeta = {
	'account.delete': {
		riskLevel: 'destructive',
		description:
			'Primary key required. Irreversible: revokes all keys, clears customer content except legal holds, and forfeits the wallet balance. Processing records and integrity hashes are retained.',
	},
	'apiKeys.list': {
		riskLevel: 'read',
		description:
			'Primary key required. Bounded at 25 active (non-revoked) keys; revoked keys are excluded. Never includes plaintext keys or hashes. Spending is net ledger purchases, including open reservations, less refunds linked to the original purchase; the rolling hour uses purchase time. Last-used writes occur at most once per minute per key.',
	},
	'apiKeys.revoke': {
		riskLevel: 'destructive',
		description:
			'Primary key required. Idempotent. The primary key cannot be revoked through this API and remains usable/recoverable. A call already holding the wallet lock may finish first. Revoked keys return the same 401 as unknown keys.',
	},
	'apiKeys.update': {
		riskLevel: 'destructive',
		description:
			'Primary key required. Omitted fields stay unchanged; null removes a cap. Lowering below existing spending blocks subsequent paid calls. Revoked keys stay revoked.',
	},
	'capabilities.execute': {
		riskLevel: 'destructive',
		description:
			'Run one supported finance capability. The requested max_price_cents limits the cost to at most 2000 euro cents. For an asynchronous result, poll transactions.get with transaction_id.',
	},
	'capabilities.executeBatch': {
		riskLevel: 'destructive',
		description:
			'Run up to 100 queries using one supported finance capability. Set max_total_price_cents to cap the total charge at up to 10000 euro cents.',
	},
	'capabilities.get': {
		riskLevel: 'read',
		description:
			'Returns detailed information for a specific capability including its input/output schema, pricing, and which solutions include it.',
	},
	'capabilities.getHealth': {
		riskLevel: 'read',
		description:
			'Read capability health summary using the Strale API for the current catalog or connected account.',
	},
	'capabilities.getTrust': {
		riskLevel: 'read',
		description:
			'Read trust capabilities batch using the Strale API for the current catalog or connected account.',
	},
	'capabilities.list': {
		riskLevel: 'read',
		description:
			'Returns the full catalog of active capabilities with their pricing and input schemas. No authentication required.',
	},
	'capabilities.listLimitations': {
		riskLevel: 'read',
		description:
			'Read limitations capabilities for a slug using the Strale API for the current catalog or connected account.',
	},
	'capabilities.suggest': {
		riskLevel: 'read',
		description:
			'Fast keyword-based autocomplete for capability and solution names. Queries are truncated to the first 200 characters before matching.',
	},
	'capabilityTests.get': {
		riskLevel: 'read',
		description:
			'Read tests capabilities for a slug using the Strale API for the current catalog or connected account.',
	},
	'capabilityTests.listHistory': {
		riskLevel: 'read',
		description:
			'Read tests capabilities for a slug history using the Strale API for the current catalog or connected account.',
	},
	'capabilityTests.listRuns': {
		riskLevel: 'read',
		description:
			'Read tests capabilities for a slug runs using the Strale API for the current catalog or connected account.',
	},
	'capabilityTests.listSituations': {
		riskLevel: 'read',
		description:
			'Read tests situations using the Strale API for the current catalog or connected account.',
	},
	'demandSignals.list': {
		riskLevel: 'read',
		description:
			'Read unmet demand signals using the Strale API for the current catalog or connected account.',
	},
	'demandSignals.listCategories': {
		riskLevel: 'read',
		description:
			'Read demand signal categories using the Strale API for the current catalog or connected account.',
	},
	'dependencies.getHealth': {
		riskLevel: 'read',
		description:
			'Read tests dependency-health summary using the Strale API for the current catalog or connected account.',
	},
	'dependencies.listHistory': {
		riskLevel: 'read',
		description:
			'Read tests dependency-health history using the Strale API for the current catalog or connected account.',
	},
	'platform.getFacts': {
		riskLevel: 'read',
		description:
			'Read current platform facts using the Strale API for the current catalog or connected account.',
	},
	'platform.getOnboardingReadiness': {
		riskLevel: 'read',
		description:
			'Read onboarding readiness using the Strale API for the current catalog or connected account.',
	},
	'platform.listEvents': {
		riskLevel: 'read',
		description:
			'Read events using the Strale API for the current catalog or connected account.',
	},
	'solutionTests.get': {
		riskLevel: 'read',
		description:
			'Read tests solutions for a slug using the Strale API for the current catalog or connected account.',
	},
	'solutionTests.listRuns': {
		riskLevel: 'read',
		description:
			'Read tests solutions for a slug runs using the Strale API for the current catalog or connected account.',
	},
	'solutions.get': {
		riskLevel: 'read',
		description:
			'Returns detailed solution information including individual steps, input mapping, pricing breakdown, and related solutions.',
	},
	'solutions.getTrust': {
		riskLevel: 'read',
		description:
			'Read trust solutions batch using the Strale API for the current catalog or connected account.',
	},
	'solutions.list': {
		riskLevel: 'read',
		description:
			'Returns all active bundled solutions with pricing and step counts.',
	},
	'solutions.listLimitations': {
		riskLevel: 'read',
		description:
			'Read limitations solutions for a slug using the Strale API for the current catalog or connected account.',
	},
	'transactions.delete': {
		riskLevel: 'destructive',
		description:
			'Primary key required. Clears customer content and hides the transaction; integrity hashes remain. Legal holds prevent deletion.',
	},
	'transactions.get': {
		riskLevel: 'read',
		description:
			'Returns transaction detail. Authenticated callers receive the full body (output, provenance, audit trail). Unauthenticated callers looking up a free-tier transaction by UUID receive a redacted envelope with `body_redacted: true` and the body fields (input/output/error/provenance/audit_trail) absent. See F-A-005.',
	},
	'transactions.list': {
		riskLevel: 'read',
		description:
			'Returns history of capability executions for the authenticated user.',
	},
	'transactions.verify': {
		riskLevel: 'read',
		description:
			"Recompute a transaction's SHA-256 content hash and walk the recorded chain backward from it, up to a bounded depth. Public, no auth required.",
	},
	'transactions.verifyIntegrity': {
		riskLevel: 'read',
		description:
			'Verify a transaction integrity chain using the Strale API for the current catalog or connected account.',
	},
	'wallet.getBalance': {
		riskLevel: 'read',
		description:
			'Get wallet balance using the Strale API for the current catalog or connected account.',
	},
	'wallet.listTransactions': {
		riskLevel: 'read',
		description: 'Returns wallet top-up and credit history.',
	},
	'web3Assurance.getBridgeConfig': {
		riskLevel: 'read',
		description:
			'Read the bridge configuration index using the Strale API for the current catalog or connected account.',
	},
	'web3Assurance.getMethodology': {
		riskLevel: 'read',
		description:
			'Read Web3 assurance methodology using the Strale API for the current catalog or connected account.',
	},
	'web3Assurance.getSourceQuality': {
		riskLevel: 'read',
		description:
			'Read Web3 source quality using the Strale API for the current catalog or connected account.',
	},
	'web3Assurance.getTrustIndex': {
		riskLevel: 'read',
		description:
			'Read the Web3 trust index using the Strale API for the current catalog or connected account.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof straleEndpointsNested>;
