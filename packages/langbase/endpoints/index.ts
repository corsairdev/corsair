import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { LangbaseContext } from '..';
import {
	defined,
	langbaseRequest,
	pathId,
	projectChunks,
	projectDocuments,
	projectHealth,
	projectMemories,
	projectMemory,
	projectMessages,
	projectModels,
	projectPipe,
	projectPipes,
	projectSuccess,
	projectThread,
	projectTraces,
} from '../client';
import {
	AppendMessagesInput,
	ChunkInput,
	ChunkOutput,
	CreateMemoryInput,
	CreatePipeInput,
	CreateThreadInput,
	DocumentListOutput,
	EmptyInput,
	GetPipeInput,
	HealthOutput,
	MemoryListOutput,
	MemoryNameInput,
	MemoryOutput,
	MessageIdInput,
	MessageListOutput,
	ModelsOutput,
	PipeListOutput,
	PipeOutput,
	SuccessOutput,
	ThreadIdInput,
	ThreadOutput,
	TraceInput,
	TraceOutput,
	UpdateMessageInput,
	UpdatePipeInput,
	UpdateThreadInput,
} from './types';

type Endpoint<I extends z.ZodType, O extends z.ZodType> = CorsairEndpoint<
	LangbaseContext,
	z.input<I>,
	z.output<O>
>;

const getHealth: Endpoint<typeof EmptyInput, typeof HealthOutput> = async (
	ctx,
	raw,
) => {
	EmptyInput.parse(raw);
	await langbaseRequest({ method: 'GET', path: '/health', key: ctx.key });
	return HealthOutput.parse(projectHealth());
};

const listModels: Endpoint<typeof EmptyInput, typeof ModelsOutput> = async (
	ctx,
	raw,
) => {
	EmptyInput.parse(raw);
	const body = await langbaseRequest<unknown>({
		method: 'GET',
		path: '/v1/models',
		key: ctx.key,
	});
	return ModelsOutput.parse(projectModels(body));
};

const listPipes: Endpoint<typeof EmptyInput, typeof PipeListOutput> = async (
	ctx,
	raw,
) => {
	EmptyInput.parse(raw);
	const body = await langbaseRequest<unknown>({
		method: 'GET',
		path: '/v1/pipes',
		key: ctx.key,
	});
	return PipeListOutput.parse(projectPipes(body));
};

const getPipe: Endpoint<typeof GetPipeInput, typeof PipeOutput> = async (
	ctx,
	raw,
) => {
	const parsed = GetPipeInput.parse(raw);
	const body = await langbaseRequest<unknown>({
		method: 'GET',
		path: `/v1/pipes/${pathId(parsed.owner_login, 'owner_login')}/${pathId(parsed.pipe_name, 'pipe_name')}`,
		key: ctx.key,
	});
	return PipeOutput.parse(projectPipe(body));
};

const createPipe: Endpoint<typeof CreatePipeInput, typeof PipeOutput> = async (
	ctx,
	raw,
) => {
	const parsed = CreatePipeInput.parse(raw);
	const body = await langbaseRequest<unknown>({
		method: 'POST',
		path: '/v1/pipes',
		key: ctx.key,
		body: defined(parsed),
	});
	return PipeOutput.parse(projectPipe(body));
};

const updatePipe: Endpoint<typeof UpdatePipeInput, typeof PipeOutput> = async (
	ctx,
	raw,
) => {
	const parsed = UpdatePipeInput.parse(raw);
	const body = await langbaseRequest<unknown>({
		method: 'POST',
		path: `/v1/pipes/${pathId(parsed.pipe_name, 'pipe_name')}`,
		key: ctx.key,
		body: defined({
			description: parsed.description,
			model: parsed.model,
			status: parsed.status,
		}),
	});
	return PipeOutput.parse(projectPipe(body));
};

const listMemories: Endpoint<
	typeof EmptyInput,
	typeof MemoryListOutput
> = async (ctx, raw) => {
	EmptyInput.parse(raw);
	const body = await langbaseRequest<unknown>({
		method: 'GET',
		path: '/v1/memory',
		key: ctx.key,
	});
	return MemoryListOutput.parse(projectMemories(body));
};

const createMemory: Endpoint<
	typeof CreateMemoryInput,
	typeof MemoryOutput
> = async (ctx, raw) => {
	const parsed = CreateMemoryInput.parse(raw);
	const body = await langbaseRequest<unknown>({
		method: 'POST',
		path: '/v1/memory',
		key: ctx.key,
		body: defined(parsed),
	});
	return MemoryOutput.parse(projectMemory(body));
};

const deleteMemory: Endpoint<
	typeof MemoryNameInput,
	typeof SuccessOutput
> = async (ctx, raw) => {
	const parsed = MemoryNameInput.parse(raw);
	const body = await langbaseRequest<unknown>({
		method: 'DELETE',
		path: `/v1/memory/${pathId(parsed.memory_name, 'memory_name')}`,
		key: ctx.key,
	});
	return SuccessOutput.parse(projectSuccess(body));
};

const listDocuments: Endpoint<
	typeof MemoryNameInput,
	typeof DocumentListOutput
> = async (ctx, raw) => {
	const parsed = MemoryNameInput.parse(raw);
	const body = await langbaseRequest<unknown>({
		method: 'GET',
		path: `/v1/memory/${pathId(parsed.memory_name, 'memory_name')}/documents`,
		key: ctx.key,
	});
	return DocumentListOutput.parse(projectDocuments(body));
};

const createThread: Endpoint<
	typeof CreateThreadInput,
	typeof ThreadOutput
> = async (ctx, raw) => {
	const parsed = CreateThreadInput.parse(raw);
	const body = await langbaseRequest<unknown>({
		method: 'POST',
		path: '/v1/threads',
		key: ctx.key,
		body: defined(parsed),
	});
	return ThreadOutput.parse(projectThread(body));
};

const getThread: Endpoint<typeof ThreadIdInput, typeof ThreadOutput> = async (
	ctx,
	raw,
) => {
	const parsed = ThreadIdInput.parse(raw);
	const body = await langbaseRequest<unknown>({
		method: 'GET',
		path: `/v1/threads/${pathId(parsed.thread_id, 'thread_id')}`,
		key: ctx.key,
	});
	return ThreadOutput.parse(projectThread(body));
};

const updateThread: Endpoint<
	typeof UpdateThreadInput,
	typeof ThreadOutput
> = async (ctx, raw) => {
	const parsed = UpdateThreadInput.parse(raw);
	const body = await langbaseRequest<unknown>({
		method: 'POST',
		path: `/v1/threads/${pathId(parsed.thread_id, 'thread_id')}`,
		key: ctx.key,
		body: { metadata: parsed.metadata },
	});
	return ThreadOutput.parse(projectThread(body));
};

const deleteThread: Endpoint<
	typeof ThreadIdInput,
	typeof SuccessOutput
> = async (ctx, raw) => {
	const parsed = ThreadIdInput.parse(raw);
	const body = await langbaseRequest<unknown>({
		method: 'DELETE',
		path: `/v1/threads/${pathId(parsed.thread_id, 'thread_id')}`,
		key: ctx.key,
	});
	return SuccessOutput.parse(projectSuccess(body));
};

const listMessages: Endpoint<
	typeof ThreadIdInput,
	typeof MessageListOutput
> = async (ctx, raw) => {
	const parsed = ThreadIdInput.parse(raw);
	const body = await langbaseRequest<unknown>({
		method: 'GET',
		path: `/v1/threads/${pathId(parsed.thread_id, 'thread_id')}/messages`,
		key: ctx.key,
	});
	return MessageListOutput.parse(projectMessages(body));
};

const createMessages: Endpoint<
	typeof AppendMessagesInput,
	typeof MessageListOutput
> = async (ctx, raw) => {
	const parsed = AppendMessagesInput.parse(raw);
	const body = await langbaseRequest<unknown>({
		method: 'POST',
		path: `/v1/threads/${pathId(parsed.thread_id, 'thread_id')}/messages`,
		key: ctx.key,
		body: { messages: parsed.messages },
	});
	return MessageListOutput.parse(projectMessages(body));
};

const updateMessage: Endpoint<
	typeof UpdateMessageInput,
	typeof MessageListOutput
> = async (ctx, raw) => {
	const parsed = UpdateMessageInput.parse(raw);
	const body = await langbaseRequest<unknown>({
		method: 'POST',
		path: `/v1/threads/${pathId(parsed.thread_id, 'thread_id')}/messages/${pathId(parsed.message_id, 'message_id')}`,
		key: ctx.key,
		body: defined({ content: parsed.content, metadata: parsed.metadata }),
	});
	return MessageListOutput.parse(projectMessages(body));
};

const deleteMessage: Endpoint<
	typeof MessageIdInput,
	typeof SuccessOutput
> = async (ctx, raw) => {
	const parsed = MessageIdInput.parse(raw);
	const body = await langbaseRequest<unknown>({
		method: 'DELETE',
		path: `/v1/threads/${pathId(parsed.thread_id, 'thread_id')}/messages/${pathId(parsed.message_id, 'message_id')}`,
		key: ctx.key,
	});
	return SuccessOutput.parse(projectSuccess(body));
};

const createChunks: Endpoint<typeof ChunkInput, typeof ChunkOutput> = async (
	ctx,
	raw,
) => {
	const parsed = ChunkInput.parse(raw);
	const body = await langbaseRequest<unknown>({
		method: 'POST',
		path: '/v1/chunker',
		key: ctx.key,
		body: defined(parsed),
	});
	return ChunkOutput.parse(projectChunks(body));
};

const listTraces: Endpoint<typeof TraceInput, typeof TraceOutput> = async (
	ctx,
	raw,
) => {
	const parsed = TraceInput.parse(raw);
	const body = await langbaseRequest<unknown>({
		method: 'GET',
		path: '/v1/traces',
		key: ctx.key,
		query: {
			primitiveId: parsed.primitiveId,
			primitiveName: parsed.primitiveName,
			limit: parsed.limit,
			offset: parsed.offset,
			order: parsed.order,
		},
	});
	return TraceOutput.parse(projectTraces(body));
};

export const langbaseEndpointsNested = {
	health: { get: getHealth },
	models: { list: listModels },
	pipes: {
		list: listPipes,
		get: getPipe,
		create: createPipe,
		update: updatePipe,
	},
	memory: {
		list: listMemories,
		create: createMemory,
		delete: deleteMemory,
		documents: listDocuments,
	},
	threads: {
		create: createThread,
		get: getThread,
		update: updateThread,
		delete: deleteThread,
	},
	messages: {
		list: listMessages,
		create: createMessages,
		update: updateMessage,
		delete: deleteMessage,
	},
	chunks: { create: createChunks },
	traces: { list: listTraces },
} as const;
