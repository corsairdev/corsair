// Generated from Builderio's OpenAPI spec (https://www.builder.io/c/docs/api-intro,
// fetched 2026-12-11); builderio-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type BuilderioJsonValue =
	| null
	| boolean
	| number
	| string
	| BuilderioJsonValue[]
	| { [key: string]: BuilderioJsonValue | undefined };

export const BUILDERIO_OPERATION_IDS = [
	'assets.deleteByUrl',
	'assets.upload',
	'entries.create',
	'entries.delete',
	'entries.list',
	'entries.replace',
	'entries.update',
] as const;

export type BuilderioOperationId = (typeof BUILDERIO_OPERATION_IDS)[number];

export type BuilderioOperationInputs = {
	'assets.deleteByUrl': {
		url: string;
	};
	'assets.upload': {
		name?: string;
		altText?: string;
		title?: string;
		folder?: string;
		url?: string;
		/** The file to upload. */
		file?: FileInput;
	};
	'entries.create': {
		model: string;
		triggerWebhooks?: boolean;
		name?: string;
		published?: 'draft' | 'published' | 'archived';
		data?: Record<string, BuilderioJsonValue>;
		query?: Array<{
			property: string;
			operator: string;
			value: BuilderioJsonValue;
		}>;
	};
	'entries.delete': {
		model: string;
		entryId: string;
		triggerWebhooks?: boolean;
	};
	'entries.list': {
		model: string;
		limit?: number;
		offset?: number;
		query?: Record<string, BuilderioJsonValue>;
		userAttributes?: Record<string, BuilderioJsonValue>;
		sort?: Record<string, -1 | 1>;
		enrich?: boolean;
		includeMediaTypes?: boolean;
		omitHiddenLayers?: boolean;
		noTargeting?: boolean;
		includeRefs?: boolean;
		excludeExpired?: boolean;
		excludeScheduled?: boolean;
		includeUnpublished?: boolean;
		cachebust?: boolean;
		noTraverse?: boolean;
		cacheSeconds?: number;
		staleCacheSeconds?: number;
		fields?: string;
		omit?: string;
		locale?: string;
	};
	'entries.replace': {
		model: string;
		entryId: string;
		triggerWebhooks?: boolean;
		name?: string;
		published?: 'draft' | 'published' | 'archived';
		data?: Record<string, BuilderioJsonValue>;
		query?: Array<{
			property: string;
			operator: string;
			value: BuilderioJsonValue;
		}>;
	};
	'entries.update': {
		model: string;
		entryId: string;
		triggerWebhooks?: boolean;
		name?: string;
		published?: 'draft' | 'published' | 'archived';
		data?: Record<string, BuilderioJsonValue>;
		query?: Array<{
			property: string;
			operator: string;
			value: BuilderioJsonValue;
		}>;
	};
};

type DocumentedOutputs = {
	'assets.deleteByUrl': {
		url?: string | null;
		id?: string | null;
		name?: string | null;
		message?: string | null;
		success?: boolean | null;
	};
	'assets.upload': {
		url?: string | null;
		id?: string | null;
		name?: string | null;
		message?: string | null;
		success?: boolean | null;
	};
	'entries.create': {
		id?: string | null;
		name?: string | null;
		published?: string | null;
		modelId?: string | null;
		data?: Record<string, BuilderioJsonValue> | null;
		query?: Array<Record<string, BuilderioJsonValue>> | null;
	};
	'entries.delete': {
		message?: string | null;
	};
	'entries.list': {
		results?: Array<{
			id?: string | null;
			name?: string | null;
			published?: string | null;
			modelId?: string | null;
			data?: Record<string, BuilderioJsonValue> | null;
			query?: Array<Record<string, BuilderioJsonValue>> | null;
		}> | null;
	};
	'entries.replace': {
		id?: string | null;
		name?: string | null;
		published?: string | null;
		modelId?: string | null;
		data?: Record<string, BuilderioJsonValue> | null;
		query?: Array<Record<string, BuilderioJsonValue>> | null;
	};
	'entries.update': {
		id?: string | null;
		name?: string | null;
		published?: string | null;
		modelId?: string | null;
		data?: Record<string, BuilderioJsonValue> | null;
		query?: Array<Record<string, BuilderioJsonValue>> | null;
	};
};

export type BuilderioAcknowledgement = {
	ok: true;
	status: number;
	response?: BuilderioJsonValue;
};

export type BuilderioOperationOutputs = {
	[Id in BuilderioOperationId]:
		| DocumentedOutputs[Id]
		| BuilderioAcknowledgement;
};
