import { logEventFromContext } from 'corsair/core';
import type { SpotifyRequestOptions } from '../client';
import { makeAuthenticatedSpotifyRequest } from '../client';
import type { SpotifyContext } from '../index';

/** One call to Spotify, noted in the event log as `spotify.<operation>`. */
export async function call<T>(
	ctx: SpotifyContext,
	operation: string,
	input: object,
	endpoint: string,
	options: SpotifyRequestOptions = {},
): Promise<T> {
	const { method = 'GET', ...rest } = options;
	const result = await makeAuthenticatedSpotifyRequest<T>(endpoint, ctx, {
		method,
		...rest,
	});
	await logEventFromContext(
		ctx,
		`spotify.${operation}`,
		{ ...input },
		'completed',
	);
	return result;
}

/** A change Spotify answers with no body, or with text that means nothing. */
export async function change(
	...args: Parameters<typeof call>
): Promise<{ success: true }> {
	await call(...args);
	return { success: true };
}

/** Keeps a copy in the local database. The call worked, so a failure here doesn't fail it. */
export async function keep<D, T extends D & { id: string }>(
	table:
		| { upsertByEntityId: (id: string, data: D) => Promise<unknown> }
		| undefined,
	record: T,
): Promise<T> {
	if (record?.id && table) {
		try {
			await table.upsertByEntityId(record.id, { ...record });
		} catch (error) {
			console.warn('Failed to save a Spotify record to the database:', error);
		}
	}
	return record;
}
