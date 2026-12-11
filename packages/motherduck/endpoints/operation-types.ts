// Generated from MotherDuck's OpenAPI spec (https://api.motherduck.com/docs/specs,
// fetched 2026-12-11); motherduck-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type MotherDuckJsonValue =
	| null
	| boolean
	| number
	| string
	| MotherDuckJsonValue[]
	| { [key: string]: MotherDuckJsonValue | undefined };

export const MOTHERDUCK_OPERATION_IDS = [
	'accounts.listActive',
	'dives.createEmbedSession',
	'ducklings.get',
	'ducklings.update',
	'tokens.create',
	'tokens.createShortLived',
	'tokens.list',
	'tokens.revoke',
	'users.createServiceAccount',
	'users.delete',
	'users.list',
] as const;

export type MotherDuckOperationId = (typeof MOTHERDUCK_OPERATION_IDS)[number];

export type MotherDuckOperationInputs = {
	'accounts.listActive': Record<string, never>;
	'dives.createEmbedSession': {
		dive_id: string;
		/** service account username within the organization to mint the embed session for; the service account must be able to read the Dive */
		username: string;
		/** optional name used to reuse the same read-scaling session across embed requests; ignored when `context` has a `name` */
		session_name?: string;
		/** deprecated alias for session_name; ignored when session_name is supplied or `context` has a `name` */
		session_hint?: string;
		/** Override the Dive's declared required resources for this embed session. When supplied, the Dive renders against this list in place of its source-declared REQUIRED_DATABASES. */
		required_resources?: Array<{
			url: string;
			alias?: string;
		}>;
		/** Seeds the embedded Dive's initial UI state. Each key is read by the corresponding `useDiveState` call inside the Dive. */
		initial_state?: Record<string, MotherDuckJsonValue>;
		/** optional Dive version to use for the embed session */
		version?: number;
		/** Key/value context the embed session's token carries, read by secure-view policies through session_context(key). Keys may contain letters, digits, '_' and '.', and are lowercased. At most 64 keys, and 4096 bytes of keys and values in total. The key `name` sets the session name in place of… */
		context?: Record<string, string>;
	};
	'ducklings.get': {
		/** user within the organization */
		username: string;
	};
	'ducklings.update': {
		/** user within the organization */
		username: string;
		config: {
			read_write: {
				instance_size: 'pulse' | 'standard' | 'jumbo' | 'mega' | 'giga';
				cooldown_seconds?: number;
			};
			read_scaling: {
				instance_size: 'pulse' | 'standard' | 'jumbo' | 'mega' | 'giga';
				flock_size: number;
				cooldown_seconds?: number;
			};
		};
	};
	'tokens.create': {
		/** user within the organization */
		username: string;
		/** token expiration in seconds */
		ttl?: number;
		name: string;
		/** free-form notes on the token's purpose */
		description?: string;
		token_type?: 'read_write' | 'read_scaling';
	};
	'tokens.createShortLived': {
		/** Type of the token. Required; only read_scaling is supported */
		token_type: 'read_scaling';
		context?: Record<string, string>;
	};
	'tokens.list': {
		/** user within the organization */
		username: string;
	};
	'tokens.revoke': {
		token_id: string;
		/** user within the organization */
		username: string;
	};
	'users.createServiceAccount': {
		/** username must be unique in an organization */
		username: string;
		/** free-form notes on the service account's purpose */
		description?: string;
	};
	'users.delete': {
		/** user within the organization to delete */
		username: string;
	};
	'users.list': {
		limit?: number;
		offset?: number;
		page_token?: string;
		is_service_account?: boolean;
		is_deprovisioned?: boolean;
	};
};

type DocumentedOutputs = {
	'accounts.listActive': {
		accounts?: Array<{
			username?: string | null;
			ducklings?: Array<{
				/** "rw" or "rs.N" where N identifies which read scaling replica */
				id?: string | null;
				/** "read_write" or "read_scaling" */
				type?: string | null;
				/** "active" or "cooldown" */
				status?: string | null;
			}> | null;
		}> | null;
	};
	'dives.createEmbedSession': {
		/** opaque dive embed session */
		session?: string | null;
	};
	'ducklings.get': {
		read_write?: {
			instance_size?: string | null;
			cooldown_seconds?: number | null;
		} | null;
		read_scaling?: {
			instance_size?: string | null;
			flock_size?: number | null;
			cooldown_seconds?: number | null;
		} | null;
	};
	'ducklings.update': {
		read_write?: {
			instance_size?: string | null;
			cooldown_seconds?: number | null;
		} | null;
		read_scaling?: {
			instance_size?: string | null;
			flock_size?: number | null;
			cooldown_seconds?: number | null;
		} | null;
	};
	'tokens.create': {
		/** access token */
		token?: string | null;
		id?: string | null;
		name?: string | null;
		/** free-form notes on the token's purpose */
		description?: string | null;
		/** Time token expires at */
		expire_at?: string | null;
		/** Time token was originally created */
		created_ts?: string | null;
		read_only?: boolean | null;
		token_type?: string | null;
	};
	'tokens.createShortLived': {
		/** Read scaling short-lived token */
		token?: string | null;
		/** Time the token expires */
		expire_at?: string | null;
	};
	'tokens.list': {
		tokens?: Array<{
			id?: string | null;
			name?: string | null;
			/** free-form notes on the token's purpose */
			description?: string | null;
			/** Time token expires at */
			expire_at?: string | null;
			/** Time token was originally created */
			created_ts?: string | null;
			read_only?: boolean | null;
			token_type?: string | null;
		}> | null;
	};
	'tokens.revoke': Record<string, MotherDuckJsonValue>;
	'users.createServiceAccount': {
		username?: string | null;
		description?: string | null;
	};
	'users.delete': {
		username?: string | null;
	};
	'users.list': {
		users?: Array<{
			id?: string | null;
			username?: string | null;
			is_service_account?: boolean | null;
			is_deprovisioned?: boolean | null;
			roles?: Array<string> | null;
		}> | null;
		total_count?: number | null;
		next_page_token?: string | null;
	};
};

export type MotherDuckAcknowledgement = {
	ok: true;
	status: number;
	response?: MotherDuckJsonValue;
};

export type MotherDuckOperationOutputs = {
	[Id in MotherDuckOperationId]: DocumentedOutputs[Id] extends { success: true }
		? DocumentedOutputs[Id]
		: DocumentedOutputs[Id] | MotherDuckAcknowledgement;
};
