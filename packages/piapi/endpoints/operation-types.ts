// Generated from Piapi's OpenAPI spec (https://piapi.ai/docs/unified-api-schema,
// fetched 2026-12-12); piapi-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type PiapiJsonValue =
	| null
	| boolean
	| number
	| string
	| PiapiJsonValue[]
	| { [key: string]: PiapiJsonValue | undefined };

export const PIAPI_OPERATION_IDS = [
	'account.get',
	'tasks.create',
	'tasks.get',
	'tasks.listActive',
] as const;

export type PiapiOperationId = (typeof PIAPI_OPERATION_IDS)[number];

export type PiapiOperationInputs = {
	'account.get': Record<string, never>;
	'tasks.create': {
		model: string;
		task_type: string;
		input: Record<string, PiapiJsonValue>;
		config?: {
			/** Use the provider’s public or account-backed service mode for models that support it. */
			service_mode?: 'public' | 'private';
		};
		/** Send updates to the webhook configured on the connection. */
		notify?: boolean;
	};
	'tasks.get': {
		task_id: string;
	};
	'tasks.listActive': Record<string, never>;
};

export type PiapiOperationOutputs = {
	'account.get': {
		account_name?: string | null;
		account_id?: string | null;
		remaining_credits?: number | null;
		equivalent_in_usd?: number | null;
	};
	'tasks.create':
		| {
				code?: number | null;
				data?: {
					task_id?: string | null;
					task_type?: string | null;
					model?: string | null;
					status?: string | null;
					output?: Record<string, PiapiJsonValue> | null;
					meta?: Record<string, PiapiJsonValue> | null;
					detail?: Record<string, PiapiJsonValue> | null;
					error?: Record<string, PiapiJsonValue> | null;
				} | null;
				message?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'tasks.get':
		| {
				code?: number | null;
				data?: {
					task_id?: string | null;
					task_type?: string | null;
					model?: string | null;
					status?: string | null;
					output?: Record<string, PiapiJsonValue> | null;
					meta?: Record<string, PiapiJsonValue> | null;
					detail?: Record<string, PiapiJsonValue> | null;
					error?: Record<string, PiapiJsonValue> | null;
				} | null;
				message?: string | null;
		  }
		| {
				task_id?: string | null;
				task_type?: string | null;
				model?: string | null;
				status?: string | null;
				output?: Record<string, PiapiJsonValue> | null;
				meta?: Record<string, PiapiJsonValue> | null;
				detail?: Record<string, PiapiJsonValue> | null;
				error?: Record<string, PiapiJsonValue> | null;
		  };
	'tasks.listActive':
		| {
				tasks?: Array<{
					task_id?: string | null;
					task_type?: string | null;
					model?: string | null;
					status?: string | null;
					output?: Record<string, PiapiJsonValue> | null;
					meta?: Record<string, PiapiJsonValue> | null;
					detail?: Record<string, PiapiJsonValue> | null;
					error?: Record<string, PiapiJsonValue> | null;
				}> | null;
				data?: Array<{
					task_id?: string | null;
					task_type?: string | null;
					model?: string | null;
					status?: string | null;
					output?: Record<string, PiapiJsonValue> | null;
					meta?: Record<string, PiapiJsonValue> | null;
					detail?: Record<string, PiapiJsonValue> | null;
					error?: Record<string, PiapiJsonValue> | null;
				}> | null;
		  }
		| Array<{
				task_id?: string | null;
				task_type?: string | null;
				model?: string | null;
				status?: string | null;
				output?: Record<string, PiapiJsonValue> | null;
				meta?: Record<string, PiapiJsonValue> | null;
				detail?: Record<string, PiapiJsonValue> | null;
				error?: Record<string, PiapiJsonValue> | null;
		  }>;
};
