import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import { API_BASE, callApi, queryString, toRecords } from '../client';
import type { SliteContext } from '../context';
import { RecordEntity } from '../schema/database';
import type { RecordsResult } from './types';
import {
	AccountMeInput,
	AskQuestionInput,
	GroupsSearchInput,
	NotesArchiveInput,
	NotesChildrenInput,
	NotesCreateInput,
	NotesDeleteInput,
	NotesFlagOutdatedInput,
	NotesGetInput,
	NotesListInput,
	NotesOwnerInput,
	NotesSearchInput,
	NotesTileInput,
	NotesUpdateInput,
	NotesVerifyInput,
	RecordsResultSchema,
	UsersSearchInput,
} from './types';

async function save(ctx: SliteContext, result: RecordsResult) {
	const table = ctx.database ? ctx.db.records : undefined;
	if (!table) return;
	for (const row of result.records) {
		const parsed = RecordEntity.safeParse(row);
		if (!parsed.success) continue;
		try {
			await table.upsertByEntityId(parsed.data.id, parsed.data);
		} catch {
			console.warn('Failed to save Slite record');
		}
	}
}

/** GET /ask */
export const askQuestion: CorsairEndpoint<
	SliteContext,
	z.infer<typeof AskQuestionInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = AskQuestionInput.parse(input);
	const url =
		'/ask' +
		queryString([
			['question', parsed.question],
			['parentNoteId', parsed.parentNoteId],
		]);
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'slite.ask.question',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** POST /notes */
export const notesCreate: CorsairEndpoint<
	SliteContext,
	z.infer<typeof NotesCreateInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = NotesCreateInput.parse(input);
	const url = '/notes';
	const payload = parsed.body;
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'POST', url, payload)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'slite.notes.create',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** DELETE /notes/{note_id} */
export const notesDelete: CorsairEndpoint<
	SliteContext,
	z.infer<typeof NotesDeleteInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = NotesDeleteInput.parse(input);
	const url = '/notes/' + encodeURIComponent(parsed.note_id);
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'DELETE', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'slite.notes.delete',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** PUT /notes/{note_id}/flag-as-outdated */
export const notesFlagOutdated: CorsairEndpoint<
	SliteContext,
	z.infer<typeof NotesFlagOutdatedInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = NotesFlagOutdatedInput.parse(input);
	const url =
		'/notes/' + encodeURIComponent(parsed.note_id) + '/flag-as-outdated';
	const payload = parsed.body;
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'PUT', url, payload)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'slite.notes.flagOutdated',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /notes/{note_id} */
export const notesGet: CorsairEndpoint<
	SliteContext,
	z.infer<typeof NotesGetInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = NotesGetInput.parse(input);
	const url =
		'/notes/' +
		encodeURIComponent(parsed.note_id) +
		queryString([['format', parsed.format]]);
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'slite.notes.get',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /notes/{note_id}/children */
export const notesChildren: CorsairEndpoint<
	SliteContext,
	z.infer<typeof NotesChildrenInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = NotesChildrenInput.parse(input);
	const url = '/notes/' + encodeURIComponent(parsed.note_id) + '/children';
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'slite.notes.children',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /me */
export const accountMe: CorsairEndpoint<
	SliteContext,
	z.infer<typeof AccountMeInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = AccountMeInput.parse(input);
	const url = '/me';
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'slite.account.me',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /notes */
export const notesList: CorsairEndpoint<
	SliteContext,
	z.infer<typeof NotesListInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = NotesListInput.parse(input);
	const url = '/notes' + queryString([['ownerId', parsed.ownerId]]);
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'slite.notes.list',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /groups */
export const groupsSearch: CorsairEndpoint<
	SliteContext,
	z.infer<typeof GroupsSearchInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = GroupsSearchInput.parse(input);
	const url = '/groups' + queryString([['query', parsed.query]]);
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'slite.groups.search',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /search-notes */
export const notesSearch: CorsairEndpoint<
	SliteContext,
	z.infer<typeof NotesSearchInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = NotesSearchInput.parse(input);
	const url = '/search-notes' + queryString([['query', parsed.query]]);
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'slite.notes.search',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /users */
export const usersSearch: CorsairEndpoint<
	SliteContext,
	z.infer<typeof UsersSearchInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = UsersSearchInput.parse(input);
	const url = '/users' + queryString([['query', parsed.query]]);
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'slite.users.search',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** PUT /notes/{note_id} */
export const notesUpdate: CorsairEndpoint<
	SliteContext,
	z.infer<typeof NotesUpdateInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = NotesUpdateInput.parse(input);
	const url = '/notes/' + encodeURIComponent(parsed.note_id);
	const payload = parsed.body;
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'PUT', url, payload)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'slite.notes.update',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** PUT /notes/{note_id}/archived */
export const notesArchive: CorsairEndpoint<
	SliteContext,
	z.infer<typeof NotesArchiveInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = NotesArchiveInput.parse(input);
	const url = '/notes/' + encodeURIComponent(parsed.note_id) + '/archived';
	const payload = parsed.body;
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'PUT', url, payload)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'slite.notes.archive',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** PUT /notes/{note_id}/owner */
export const notesOwner: CorsairEndpoint<
	SliteContext,
	z.infer<typeof NotesOwnerInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = NotesOwnerInput.parse(input);
	const url = '/notes/' + encodeURIComponent(parsed.note_id) + '/owner';
	const payload = parsed.body;
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'PUT', url, payload)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'slite.notes.owner',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** PUT /notes/{note_id}/tiles/{tile_id} */
export const notesTile: CorsairEndpoint<
	SliteContext,
	z.infer<typeof NotesTileInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = NotesTileInput.parse(input);
	const url =
		'/notes/' +
		encodeURIComponent(parsed.note_id) +
		'/tiles/' +
		encodeURIComponent(parsed.tile_id);
	const payload = parsed.body;
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'PUT', url, payload)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'slite.notes.tile',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** PUT /notes/{note_id}/verify */
export const notesVerify: CorsairEndpoint<
	SliteContext,
	z.infer<typeof NotesVerifyInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = NotesVerifyInput.parse(input);
	const url = '/notes/' + encodeURIComponent(parsed.note_id) + '/verify';
	const payload = parsed.body;
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'PUT', url, payload)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'slite.notes.verify',
		{ count: result.records.length },
		'completed',
	);
	return result;
};
