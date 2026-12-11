import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { MemContext } from '..';
import {
	defined,
	memRequest,
	pathId,
	projectCollection,
	projectCollections,
	projectDeleted,
	projectNote,
	projectNotes,
	projectSaved,
} from '../client';
import {
	CollectionIdInput,
	CollectionListInput,
	CollectionListOutput,
	CollectionRef,
	CreateCollectionInput,
	CreateNoteInput,
	NoteIdInput,
	NoteListInput,
	NoteListOutput,
	NoteOutput,
	NoteRef,
	SaveInput,
	SaveOutput,
	SearchInput,
	SuccessOutput,
} from './types';

type Endpoint<I extends z.ZodType, O extends z.ZodType> = CorsairEndpoint<
	MemContext,
	z.input<I>,
	z.output<O>
>;

const createCollection: Endpoint<
	typeof CreateCollectionInput,
	typeof CollectionRef
> = async (ctx, raw) => {
	const parsed = CreateCollectionInput.parse(raw);
	const body = await memRequest<unknown>({
		method: 'POST',
		path: '/v2/collections',
		key: ctx.key,
		body: defined(parsed),
	});
	return CollectionRef.parse(projectCollection(body));
};

const deleteCollection: Endpoint<
	typeof CollectionIdInput,
	typeof SuccessOutput
> = async (ctx, raw) => {
	const parsed = CollectionIdInput.parse(raw);
	await memRequest({
		method: 'DELETE',
		path: `/v2/collections/${pathId(parsed.collection_id, 'collection_id')}`,
		key: ctx.key,
	});
	return SuccessOutput.parse(projectDeleted());
};

const getCollection: Endpoint<
	typeof CollectionIdInput,
	typeof CollectionRef
> = async (ctx, raw) => {
	const parsed = CollectionIdInput.parse(raw);
	const body = await memRequest<unknown>({
		method: 'GET',
		path: `/v2/collections/${pathId(parsed.collection_id, 'collection_id')}`,
		key: ctx.key,
	});
	return CollectionRef.parse(projectCollection(body));
};

const listCollections: Endpoint<
	typeof CollectionListInput,
	typeof CollectionListOutput
> = async (ctx, raw) => {
	const parsed = CollectionListInput.parse(raw);
	const body = await memRequest<unknown>({
		method: 'GET',
		path: '/v2/collections',
		key: ctx.key,
		query: {
			limit: parsed.limit,
			page: parsed.page,
			order_by: parsed.order_by,
		},
	});
	return CollectionListOutput.parse(projectCollections(body));
};

const searchCollections: Endpoint<
	typeof SearchInput,
	typeof CollectionListOutput
> = async (ctx, raw) => {
	const parsed = SearchInput.parse(raw);
	const body = await memRequest<unknown>({
		method: 'POST',
		path: '/v2/collections/search',
		key: ctx.key,
		query: {
			limit: parsed.limit,
			offset: parsed.offset,
			snapshot_id: parsed.snapshot_id,
		},
		body: { query: parsed.query },
	});
	return CollectionListOutput.parse(projectCollections(body));
};

const createNote: Endpoint<typeof CreateNoteInput, typeof NoteRef> = async (
	ctx,
	raw,
) => {
	const parsed = CreateNoteInput.parse(raw);
	const body = await memRequest<unknown>({
		method: 'POST',
		path: '/v2/notes',
		key: ctx.key,
		body: defined({
			content: parsed.content,
			collection_ids: parsed.collection_ids,
		}),
	});
	return NoteRef.parse(projectNotes({ notes: [body] }, false).notes[0] ?? {});
};

const deleteNote: Endpoint<typeof NoteIdInput, typeof SuccessOutput> = async (
	ctx,
	raw,
) => {
	const parsed = NoteIdInput.parse(raw);
	await memRequest({
		method: 'DELETE',
		path: `/v2/notes/${pathId(parsed.note_id, 'note_id')}`,
		key: ctx.key,
	});
	return SuccessOutput.parse(projectDeleted());
};

const getNote: Endpoint<typeof NoteIdInput, typeof NoteOutput> = async (
	ctx,
	raw,
) => {
	const parsed = NoteIdInput.parse(raw);
	const body = await memRequest<unknown>({
		method: 'GET',
		path: `/v2/notes/${pathId(parsed.note_id, 'note_id')}`,
		key: ctx.key,
	});
	return NoteOutput.parse(projectNote(body));
};

const listNotes: Endpoint<typeof NoteListInput, typeof NoteListOutput> = async (
	ctx,
	raw,
) => {
	const parsed = NoteListInput.parse(raw);
	const body = await memRequest<unknown>({
		method: 'GET',
		path: '/v2/notes',
		key: ctx.key,
		query: {
			limit: parsed.limit,
			page: parsed.page,
			order_by: parsed.order_by,
			collection_id: parsed.collection_id,
		},
	});
	return NoteListOutput.parse(projectNotes(body, false));
};

const searchNotes: Endpoint<typeof SearchInput, typeof NoteListOutput> = async (
	ctx,
	raw,
) => {
	const parsed = SearchInput.parse(raw);
	const body = await memRequest<unknown>({
		method: 'POST',
		path: '/v2/notes/search',
		key: ctx.key,
		query: {
			limit: parsed.limit,
			offset: parsed.offset,
			snapshot_id: parsed.snapshot_id,
		},
		body: { query: parsed.query },
	});
	return NoteListOutput.parse(projectNotes(body, false));
};

const saveContent: Endpoint<typeof SaveInput, typeof SaveOutput> = async (
	ctx,
	raw,
) => {
	const parsed = SaveInput.parse(raw);
	const body = await memRequest<unknown>({
		method: 'POST',
		path: '/v2/mem-it',
		key: ctx.key,
		body: defined({
			input: parsed.input,
			instructions: parsed.instructions,
		}),
	});
	return SaveOutput.parse(projectSaved(body));
};

export const memEndpointsNested = {
	collections: {
		create: createCollection,
		delete: deleteCollection,
		get: getCollection,
		list: listCollections,
		search: searchCollections,
	},
	notes: {
		create: createNote,
		delete: deleteNote,
		get: getNote,
		list: listNotes,
		search: searchNotes,
	},
	content: { save: saveContent },
} as const;
