import { logEventFromContext } from 'corsair/core';
import { z } from 'zod';
import type { SpotifyRequestOptions } from '../client';
import { makeAuthenticatedSpotifyRequest, SpotifyAPIError } from '../client';
import type { SpotifyContext } from '../index';
import { lacks } from './reply';
import {
	SpotifyEndpointInputSchemas,
	SpotifyEndpointOutputSchemas,
} from './types';

type Key = keyof typeof SpotifyEndpointInputSchemas;

/** `albums.getMany` is `albumsGetMany` in the schemas. */
const keyOf = (operation: string) =>
	operation.replace(/\.(.)/, (_, letter: string) =>
		letter.toUpperCase(),
	) as Key;

// `never` and `unknown` because the tree holds 69 different signatures, which
// one type can't name. guarded() gives back the exact type it was given.
type Action = (ctx: never, input: never) => Promise<unknown>;

/** The action, with its input checked before it runs. */
function checked(operation: string, run: Action): Action {
	const schema = SpotifyEndpointInputSchemas[keyOf(operation)];
	return async (ctx, input) => {
		const result = schema.safeParse(input ?? {});
		if (!result.success) {
			const wrong = result.error.issues
				.slice(0, 3)
				.map(({ path, message }) => `${path.join('.')}: ${message}`);
			throw new SpotifyAPIError(wrong.join('. '));
		}
		return run(ctx, result.data as never);
	};
}

/**
 * The endpoint tree, with every input checked. Core reads the schemas to
 * describe an action, and doesn't run them.
 */
export function guarded<T extends Record<string, Record<string, Action>>>(
	tree: T,
): T {
	const groups = Object.entries<Record<string, Action>>(tree);
	return Object.fromEntries(
		groups.map(([group, actions]) => [
			group,
			Object.fromEntries(
				Object.entries(actions).map(([name, run]) => [
					name,
					checked(`${group}.${name}`, run),
				]),
			),
		]),
	) as T;
}

// What the event log may hold: which items, and how many. The rest is the
// person's own text, so only its field names go in.
const PLAIN = new Set(
	'id ids playlist_id uri uris tracks context_uri snapshot_id limit offset after before position position_ms range_start range_length insert_before market country include_groups type types time_range fields additional_types state play volume_percent public collaborative'.split(
		' ',
	),
);

function noted(input: object) {
	const fields = Object.entries(input).filter(([, value]) => value != null);
	const left = fields.filter(([name]) => !PLAIN.has(name));
	return {
		...Object.fromEntries(fields.filter(([name]) => PLAIN.has(name))),
		...(left.length > 0 && { also_given: left.map(([name]) => name) }),
	};
}

type CallOptions = SpotifyRequestOptions & {
	/** What Spotify sends, where the action returns something else. */
	reply?: z.ZodType;
	/** The caller asked for some fields only. */
	partly?: boolean;
};

/** Refuses an answer of Spotify's that has no usable value for what is named. */
export function refuseUnusable(missing: string[], method = 'GET') {
	if (missing.length === 0) return;
	// 502, because a change was made: core must not count it as refused.
	throw new SpotifyAPIError(
		`Spotify's answer has no usable ${missing.join(', ')}.${method === 'GET' ? '' : ' The change was made, so check before you repeat it.'}`,
		undefined,
		502,
	);
}

/** One call to Spotify, noted in the event log as `spotify.<operation>`. */
export async function call<T>(
	ctx: SpotifyContext,
	operation: string,
	input: object,
	endpoint: string,
	options: CallOptions = {},
): Promise<T> {
	const {
		method = 'GET',
		reply = SpotifyEndpointOutputSchemas[keyOf(operation)],
		partly,
		...rest
	} = options;
	const result = await makeAuthenticatedSpotifyRequest<T>(endpoint, ctx, {
		method,
		...rest,
	});
	await logEventFromContext(
		ctx,
		`spotify.${operation}`,
		noted(input),
		'completed',
	);
	refuseUnusable(lacks(reply, result, partly), method);
	return result;
}

/** A change Spotify answers with no body, or with text that means nothing. */
export async function change(
	ctx: SpotifyContext,
	operation: string,
	input: object,
	endpoint: string,
	options: SpotifyRequestOptions,
): Promise<{ success: true }> {
	await call(ctx, operation, input, endpoint, {
		...options,
		// Any answer will do, because nothing reads it.
		reply: z.unknown(),
	});
	return { success: true };
}

/** Keeps a copy in the local database. The call worked, so a failure here doesn't fail it. */
export async function keep<D, T extends D & { id: string }>(
	table:
		| {
				// `unknown` because the saved row isn't used, and its type differs per table.
				upsertByEntityId: (id: string, data: D) => Promise<unknown>;
		  }
		| undefined,
	record: T,
): Promise<T> {
	if (table) {
		try {
			await table.upsertByEntityId(record.id, { ...record });
		} catch {
			// The database's error can quote the record, so it is not logged.
			console.warn('Failed to save a Spotify record to the database');
		}
	}
	return record;
}
