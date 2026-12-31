import type { z } from 'zod';
import type { RizamoContext } from '../index';
import { RizamoAccount, RizamoPost, RizamoProfile } from '../schema/database';
import type { PostsGetResponse } from './types';

type Store<T> = {
	// unknown: the saved row, whose shape is the store's own. Nothing reads it here.
	upsertByEntityId: (entityId: string, data: T) => Promise<unknown>;
};

/** Keeps what an answer said. The call has already worked, so a store that fails never fails it. */
async function keep<Schema extends z.ZodType<{ id: string }>>(
	store: Store<z.infer<Schema>> | undefined,
	schema: Schema,
	// unknown: an answer of the API, checked here before it is stored.
	records: readonly unknown[],
	what: string,
): Promise<void> {
	if (!store) return;
	await Promise.all(
		records.map(async (record) => {
			const parsed = schema.safeParse(record);
			if (!parsed.success) {
				console.warn(`[RIZAMO] a ${what} was not stored: unexpected shape`);
				return;
			}
			try {
				await store.upsertByEntityId(parsed.data.id, parsed.data);
			} catch {
				console.warn(`[RIZAMO] ${what} ${parsed.data.id} was not stored`);
			}
		}),
	);
}

export const keepProfiles = (
	ctx: RizamoContext,
	profiles: readonly unknown[],
) => keep(ctx.db.profiles, RizamoProfile, profiles, 'profile');

export const keepAccounts = (
	ctx: RizamoContext,
	accounts: readonly unknown[],
) => keep(ctx.db.accounts, RizamoAccount, accounts, 'account');

/** Stores posts, and drops the deleted ones. */
export async function keepPosts(
	ctx: RizamoContext,
	posts: readonly PostsGetResponse[],
): Promise<void> {
	const live = posts.filter((post) => !post.deletedAt);
	const gone = posts.filter((post) => post.deletedAt);
	await keep(
		ctx.db.posts,
		RizamoPost,
		live.map((post) => ({
			...post,
			views: post.metrics?.views,
			engagements: post.metrics?.engagements,
		})),
		'post',
	);
	await Promise.all(
		gone.map(async ({ id }) => {
			try {
				await ctx.db.posts?.deleteByEntityId(id);
			} catch {
				console.warn(`[RIZAMO] post ${id} was not dropped from the store`);
			}
		}),
	);
}
