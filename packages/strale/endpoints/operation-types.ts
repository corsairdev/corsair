// Generated from Strale's OpenAPI spec (https://api.strale.io/openapi.json,
// fetched 2026-12-12); strale-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type StraleJsonValue =
	| null
	| boolean
	| number
	| string
	| StraleJsonValue[]
	| { [key: string]: StraleJsonValue | undefined };

export const STRALE_OPERATION_IDS = [
	'account.delete',
	'apiKeys.list',
	'apiKeys.revoke',
	'apiKeys.update',
	'capabilities.execute',
	'capabilities.executeBatch',
	'capabilities.get',
	'capabilities.getHealth',
	'capabilities.getTrust',
	'capabilities.list',
	'capabilities.listLimitations',
	'capabilities.suggest',
	'capabilityTests.get',
	'capabilityTests.listHistory',
	'capabilityTests.listRuns',
	'capabilityTests.listSituations',
	'demandSignals.list',
	'demandSignals.listCategories',
	'dependencies.getHealth',
	'dependencies.listHistory',
	'platform.getFacts',
	'platform.getOnboardingReadiness',
	'platform.listEvents',
	'solutionTests.get',
	'solutionTests.listRuns',
	'solutions.get',
	'solutions.getTrust',
	'solutions.list',
	'solutions.listLimitations',
	'transactions.delete',
	'transactions.get',
	'transactions.list',
	'transactions.verify',
	'transactions.verifyIntegrity',
	'wallet.getBalance',
	'wallet.listTransactions',
	'web3Assurance.getBridgeConfig',
	'web3Assurance.getMethodology',
	'web3Assurance.getSourceQuality',
	'web3Assurance.getTrustIndex',
] as const;

export type StraleOperationId = (typeof STRALE_OPERATION_IDS)[number];

export type StraleCapability = {
	slug?: string | null;
	name?: string | null;
	description?: string | null;
	category?: string | null;
	/** Price in EUR cents (0 = free tier) */
	price_cents?: number | null;
	input_schema?: Record<string, StraleJsonValue> | null;
	output_schema?: Record<string, StraleJsonValue> | null;
	transparency_tag?: string | null;
	geography?: string | null;
	data_source?: string | null;
	is_free_tier?: boolean | null;
	/** Searchability tags */
	search_tags?: Array<string> | null;
	/** Test data freshness */
	freshness_level?: string | null;
	/** When this capability was last tested */
	last_tested_at?: string | null;
	/** Per-capability cost classification (Phase A0b, DEC-20260512-A). NULL means the capability has not yet been classified. */
	cost_class?: string | null;
	/** Timestamp of the most recent customer-initiated completed invocation. Excludes internal test runs. Used by clients to distinguish 'paid capability awaiting first customer call' from 'capability with genuine quality issues.' */
	last_customer_call_at?: string | null;
};

/** Response from POST /v1/do. Core execution data in `result`, trust metadata in `meta`. */
export type StraleDoResponse = {
	/** What the caller asked for — the execution result. */
	result?: {
		transaction_id?: string | null;
		status?: string | null;
		capability_used?: string | null;
		price_cents?: number | null;
		latency_ms?: number | null;
		/** Remaining wallet balance (authenticated only). */
		wallet_balance_cents?: number | null;
		output?: Record<string, StraleJsonValue> | null;
		provenance?: {
			source?: string | null;
			fetched_at?: string | null;
		} | null;
	} | null;
	/** Per-call audit trail. */
	meta?: {
		/** EU AI Act compliant audit trail. */
		audit?: Record<string, StraleJsonValue> | null;
	} | null;
	/** True for unauthenticated free-tier calls. Anonymous allowance: 300 calls per calendar month (UTC) per IP, with an hourly anti-abuse guard. Authenticated free tools have no wallet debit and retain normal rate limits. Monthly usage is returned as calls_this_month, monthly_limit and resets_at;… */
	free_tier?: boolean | null;
	/** Free-tier usage counter (unauthenticated only). */
	usage?: Record<string, StraleJsonValue> | null;
	/** Upgrade prompt with paid capability examples (free-tier only). */
	upgrade?: Record<string, StraleJsonValue> | null;
};

export type StraleSolution = {
	slug?: string | null;
	name?: string | null;
	description?: string | null;
	category?: string | null;
	price_cents?: number | null;
	step_count?: number | null;
	geography?: string | null;
	/** Data transparency category */
	transparency_tag?: string | null;
	/** Compliance frameworks covered */
	compliance_coverage?: Array<string> | null;
	/** Searchability tags */
	search_tags?: Array<string> | null;
	/** Step capability slugs */
	capabilities?: Array<string> | null;
	/** Unique data sources across steps */
	data_sources?: Array<string> | null;
	/** Worst step freshness */
	freshness_level?: string | null;
	/** Oldest step last-tested timestamp */
	last_tested_at?: string | null;
};

export type StraleOperationInputs = {
	'account.delete': Record<string, never>;
	'apiKeys.list': Record<string, never>;
	'apiKeys.revoke': {
		id: string;
	};
	'apiKeys.update': {
		id: string;
		/** Trimmed; 1–64 characters after trimming; control characters rejected before trimming. */
		label?: string;
		max_spend_per_hour_cents?: number | null;
		max_spend_total_cents?: number | null;
	};
	'capabilities.execute': {
		/** Direct capability slug to execute. */
		capability_slug:
			| 'bank-bic-lookup'
			| 'country-tax-rates'
			| 'currency-convert'
			| 'cz-bank-account-validate'
			| 'exchange-rate'
			| 'iban-to-bank'
			| 'iban-validate'
			| 'invoice-extract'
			| 'invoice-validate'
			| 'lei-lookup'
			| 'no-bankruptcy-check'
			| 'receipt-categorize'
			| 'swift-message-parse'
			| 'swift-validate'
			| 'tax-id-validate'
			| 'vat-validate';
		/** Capability-specific input fields. */
		inputs: Record<string, StraleJsonValue>;
		/** Maximum price willing to pay (EUR cents). Required for authenticated requests to paid capabilities. */
		max_price_cents: number;
		/** Execution budget for synchronous paid wallet calls, in seconds (default 30; effective minimum 5 and maximum 60). Positive values below 5, including fractional values from existing clients, are clamped to 5; values above 60 are clamped to 60. Starts immediately before execution, including… */
		timeout_seconds?: number;
		/** If true, returns matched capability without executing. */
		dry_run?: boolean;
		/** Optional public https URL that receives one signed POST when an async execution (HTTP 202) reaches a terminal state. Body: {event: job.completed|job.failed, transaction_id, status, capability_slug, completed_at, poll_url}; no output is sent, read it from poll_url. Headers: Strale-Signature… */
		callback_url?: string;
	};
	'capabilities.executeBatch': {
		capability_slug:
			| 'bank-bic-lookup'
			| 'country-tax-rates'
			| 'currency-convert'
			| 'cz-bank-account-validate'
			| 'exchange-rate'
			| 'iban-to-bank'
			| 'iban-validate'
			| 'invoice-extract'
			| 'invoice-validate'
			| 'lei-lookup'
			| 'no-bankruptcy-check'
			| 'receipt-categorize'
			| 'swift-message-parse'
			| 'swift-validate'
			| 'tax-id-validate'
			| 'vat-validate';
		/** One object of the tool's parameters per item, as `inputs` on POST /v1/do. */
		inputs: Array<Record<string, StraleJsonValue>>;
		/** The most the whole batch may cost, in EUR cents. */
		max_total_price_cents: number;
		/** Time budget per item in seconds; values are clamped to 5–60. */
		timeout_seconds?: number;
		/** Validate and quote without reserving or running anything. */
		dry_run?: boolean;
	};
	'capabilities.get': {
		slug: string;
	};
	'capabilities.getHealth': Record<string, never>;
	'capabilities.getTrust': {
		/** Comma-separated slugs (maximum 100). */
		slugs: string;
	};
	'capabilities.list': Record<string, never>;
	'capabilities.listLimitations': {
		slug: string;
	};
	'capabilities.suggest': {
		/** Search query; only the first 200 characters are considered. */
		q: string;
		limit?: number;
		/** Geography filter */
		geo?: string;
		type?: 'capability' | 'solution';
	};
	'capabilityTests.get': {
		slug: string;
	};
	'capabilityTests.listHistory': {
		slug: string;
	};
	'capabilityTests.listRuns': {
		slug: string;
	};
	'capabilityTests.listSituations': Record<string, never>;
	'demandSignals.list': Record<string, never>;
	'demandSignals.listCategories': Record<string, never>;
	'dependencies.getHealth': Record<string, never>;
	'dependencies.listHistory': Record<string, never>;
	'platform.getFacts': Record<string, never>;
	'platform.getOnboardingReadiness': Record<string, never>;
	'platform.listEvents': Record<string, never>;
	'solutionTests.get': {
		slug: string;
	};
	'solutionTests.listRuns': {
		slug: string;
	};
	'solutions.get': {
		slug: string;
	};
	'solutions.getTrust': {
		/** Comma-separated slugs (maximum 100). */
		slugs: string;
	};
	'solutions.list': {
		/** Filter by category slug */
		category?: string;
	};
	'solutions.listLimitations': {
		slug: string;
	};
	'transactions.delete': {
		id: string;
	};
	'transactions.get': {
		id: string;
	};
	'transactions.list': Record<string, never>;
	'transactions.verify': {
		transactionId: string;
		/** Max chain depth to verify (default 20, max 50). F-A-012: values >50 are clamped to 50. */
		depth?: number;
	};
	'transactions.verifyIntegrity': {
		id: string;
	};
	'wallet.getBalance': Record<string, never>;
	'wallet.listTransactions': Record<string, never>;
	'web3Assurance.getBridgeConfig': Record<string, never>;
	'web3Assurance.getMethodology': Record<string, never>;
	'web3Assurance.getSourceQuality': Record<string, never>;
	'web3Assurance.getTrustIndex': Record<string, never>;
};

export type StraleOperationOutputs = {
	'account.delete': Record<string, StraleJsonValue>;
	'apiKeys.list': {
		keys?: Array<{
			id?: string | null;
			key_prefix?: string | null;
			label?: string | null;
			max_spend_per_hour_cents?: number | null;
			max_spend_total_cents?: number | null;
			created_at?: string | null;
			revoked_at?: string | null;
			last_used_at?: string | null;
			spent_hour_cents?: number | null;
			spent_total_cents?: number | null;
		}> | null;
	};
	'apiKeys.revoke': {
		id?: string | null;
		key_prefix?: string | null;
		label?: string | null;
		max_spend_per_hour_cents?: number | null;
		max_spend_total_cents?: number | null;
		created_at?: string | null;
		revoked_at?: string | null;
		last_used_at?: string | null;
	};
	'apiKeys.update': {
		id?: string | null;
		key_prefix?: string | null;
		label?: string | null;
		max_spend_per_hour_cents?: number | null;
		max_spend_total_cents?: number | null;
		created_at?: string | null;
		revoked_at?: string | null;
		last_used_at?: string | null;
	};
	'capabilities.execute':
		| (
				| StraleDoResponse
				| {
						transaction_id?: string | null;
						status?: string | null;
						capability_used?: string | null;
						price_cents?: number | null;
						poll_url?: string | null;
				  }
		  )
		| {
				transaction_id?: string | null;
				status?: string | null;
				capability_used?: string | null;
				price_cents?: number | null;
				poll_url?: string | null;
		  };
	'capabilities.executeBatch': {
		batch_id?: string | null;
		status?: string | null;
		capability_used?: string | null;
		item_count?: number | null;
		succeeded?: number | null;
		failed?: number | null;
		not_run?: number | null;
		unit_price_cents?: number | null;
		quoted_total_cents?: number | null;
		charged_cents?: number | null;
		/** Held but not charged: quoted_total_cents − charged_cents. */
		released_cents?: number | null;
		wallet_balance_cents?: number | null;
		results?: Array<{
			index?: number | null;
			status?: string | null;
			transaction_id?: string | null;
			/** Charged for this item: the unit price if completed, else 0. */
			price_cents?: number | null;
			latency_ms?: number | null;
			/** The tool's output, as on POST /v1/do. */
			output?: StraleJsonValue | null;
			/** Source and fetch time, as on POST /v1/do. */
			provenance?: StraleJsonValue | null;
			error?: {
				error_code?: string | null;
				message?: string | null;
				retryable?: boolean | null;
				detail?: string | null;
			} | null;
		}> | null;
		meta?: {
			idempotency_replay?: boolean | null;
		} | null;
	};
	'capabilities.get': StraleCapability;
	'capabilities.getHealth': Record<string, StraleJsonValue>;
	'capabilities.getTrust': Record<string, StraleJsonValue>;
	'capabilities.list': {
		capabilities?: Array<StraleCapability> | null;
	};
	'capabilities.listLimitations': Record<string, StraleJsonValue>;
	'capabilities.suggest': {
		matches?: Array<{
			slug?: string | null;
			name?: string | null;
			type?: string | null;
			price_cents?: number | null;
			category?: string | null;
		}> | null;
	};
	'capabilityTests.get': Record<string, StraleJsonValue>;
	'capabilityTests.listHistory': Record<string, StraleJsonValue>;
	'capabilityTests.listRuns': Record<string, StraleJsonValue>;
	'capabilityTests.listSituations': Record<string, StraleJsonValue>;
	'demandSignals.list': Record<string, StraleJsonValue>;
	'demandSignals.listCategories': Record<string, StraleJsonValue>;
	'dependencies.getHealth': Record<string, StraleJsonValue>;
	'dependencies.listHistory': Record<string, StraleJsonValue>;
	'platform.getFacts': Record<string, StraleJsonValue>;
	'platform.getOnboardingReadiness': Record<string, StraleJsonValue>;
	'platform.listEvents': Record<string, StraleJsonValue>;
	'solutionTests.get': Record<string, StraleJsonValue>;
	'solutionTests.listRuns': Record<string, StraleJsonValue>;
	'solutions.get': StraleSolution;
	'solutions.getTrust': Record<string, StraleJsonValue>;
	'solutions.list': {
		solutions?: Array<StraleSolution> | null;
		total?: number | null;
	};
	'solutions.listLimitations': Record<string, StraleJsonValue>;
	'transactions.delete': Record<string, StraleJsonValue>;
	'transactions.get': {
		id?: string | null;
		status?: string | null;
		capability_slug?: string | null;
		output?: Record<string, StraleJsonValue> | null;
		error?: string | null;
		price_cents?: number | null;
		latency_ms?: number | null;
		provenance?: Record<string, StraleJsonValue> | null;
		transparency_marker?: string | null;
		data_jurisdiction?: string | null;
		created_at?: string | null;
		completed_at?: string | null;
		/** Present and true on unauth free-tier lookups; indicates body fields are redacted. */
		body_redacted?: boolean | null;
		/** Present when an async execution produced files. Each url is signed, needs no API key, and expires an hour after this read; poll again for a fresh one. Files are deleted with the transaction's content (90 days, or on DELETE). */
		files?: Array<{
			file_id?: string | null;
			name?: string | null;
			content_type?: string | null;
			size_bytes?: number | null;
			sha256?: string | null;
			url?: string | null;
			url_expires_at?: string | null;
		}> | null;
		/** Present when the request set callback_url. state is pending, delivered or failed. */
		callback?: {
			state?: string | null;
			attempts?: number | null;
			next_attempt_at?: string | null;
			last_status_code?: number | null;
			delivered_at?: string | null;
		} | null;
		/** Human-readable explanation of why the body is redacted. */
		body_redacted_reason?: string | null;
	};
	'transactions.list': {
		transactions?: Array<{
			id?: string | null;
			status?: string | null;
			capability_slug?: string | null;
			price_cents?: number | null;
			latency_ms?: number | null;
			created_at?: string | null;
			completed_at?: string | null;
		}> | null;
	};
	'transactions.verify': {
		transaction_id?: string | null;
		/** True if hash is valid and chain has no broken links */
		verified?: boolean | null;
		/** True if recomputed hash matches stored hash */
		hash_valid?: boolean | null;
		chain?: {
			length?: number | null;
			verified_links?: number | null;
			broken_links?: number | null;
			reaches_genesis?: boolean | null;
			chain_start_date?: string | null;
			chain_end_date?: string | null;
			max_depth?: number | null;
			/** F-A-012: true when the chain walk stopped at max_depth before reaching genesis. False when the walk completed (reached genesis, hit a missing link, or the chain was shorter than max_depth). */
			truncated?: boolean | null;
			/** Human-readable reason string (e.g. 'max_depth_reached (N=50)') when truncated=true, otherwise null. */
			truncated_reason?: string | null;
		} | null;
		transaction_metadata?: {
			created_at?: string | null;
			capability_slug?: string | null;
			transparency_marker?: string | null;
			data_jurisdiction?: string | null;
			status?: string | null;
		} | null;
		methodology_url?: string | null;
	};
	'transactions.verifyIntegrity': Record<string, StraleJsonValue>;
	'wallet.getBalance': {
		/** Balance in EUR cents */
		balance_cents?: number | null;
		currency?: string | null;
	};
	'wallet.listTransactions': {
		transactions?: Array<{
			id?: string | null;
			amount_cents?: number | null;
			type?: string | null;
			description?: string | null;
			created_at?: string | null;
		}> | null;
	};
	'web3Assurance.getBridgeConfig': Record<string, StraleJsonValue>;
	'web3Assurance.getMethodology': Record<string, StraleJsonValue>;
	'web3Assurance.getSourceQuality': Record<string, StraleJsonValue>;
	'web3Assurance.getTrustIndex': Record<string, StraleJsonValue>;
};
