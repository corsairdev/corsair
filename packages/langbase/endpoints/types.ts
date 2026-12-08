import { z } from 'zod';

const textMap = z.record(z.string(), z.string());
const message = z.object({
	role: z.string().min(1),
	content: z.string().min(1),
});

export const EmptyInput = z.object({});
export const HealthOutput = z.object({ ok: z.literal(true) });
export const ModelsOutput = z.object({ models: z.array(z.string()) });

export const CreatePipeInput = z.object({
	name: z.string().min(1),
	description: z.string().optional(),
	model: z.string().min(1).optional(),
	status: z.string().min(1).optional(),
});

export const PipeOutput = z.object({
	name: z.string().optional(),
	description: z.string().optional(),
	status: z.string().optional(),
	model: z.string().optional(),
});

export const PipeListOutput = z.object({ pipes: z.array(PipeOutput) });

export const GetPipeInput = z.object({
	owner_login: z.string().min(1),
	pipe_name: z.string().min(1),
});

export const UpdatePipeInput = z.object({
	pipe_name: z.string().min(1),
	description: z.string().optional(),
	model: z.string().min(1).optional(),
	status: z.string().min(1).optional(),
});

export const CreateMemoryInput = z.object({
	name: z.string().min(1),
	description: z.string().optional(),
});

export const MemoryOutput = z.object({
	name: z.string().optional(),
	description: z.string().optional(),
	owner_login: z.string().optional(),
});

export const MemoryListOutput = z.object({
	memories: z.array(MemoryOutput),
});

export const MemoryNameInput = z.object({
	memory_name: z.string().min(1),
});

export const DocumentListOutput = z.object({
	documents: z.array(
		z.object({
			name: z.string().optional(),
			status: z.string().optional(),
		}),
	),
});

export const CreateThreadInput = z.object({
	messages: z.array(message).optional(),
	metadata: textMap.optional(),
});

export const ThreadIdInput = z.object({
	thread_id: z.string().min(1),
});

export const UpdateThreadInput = ThreadIdInput.extend({
	metadata: textMap,
});

export const ThreadOutput = z.object({
	id: z.string().optional(),
	created_at: z.number().optional(),
	metadata: textMap,
});

export const SuccessOutput = z.object({ success: z.boolean() });

export const AppendMessagesInput = ThreadIdInput.extend({
	messages: z.array(message).min(1),
});

export const UpdateMessageInput = ThreadIdInput.extend({
	message_id: z.string().min(1),
	content: z.string().min(1).optional(),
	metadata: textMap.optional(),
});

export const MessageIdInput = ThreadIdInput.extend({
	message_id: z.string().min(1),
});

export const MessageListOutput = z.object({
	messages: z.array(
		z.object({
			id: z.string().optional(),
			role: z.string().optional(),
			content: z.string().optional(),
		}),
	),
});

export const ChunkInput = z.object({
	content: z.string().min(1),
	chunkMaxLength: z.number().int().positive().optional(),
	chunkOverlap: z.number().int().nonnegative().optional(),
});

export const ChunkOutput = z.object({ chunks: z.array(z.string()) });

export const TraceInput = z.object({
	primitiveId: z.string().min(1),
	primitiveName: z.string().min(1),
	limit: z.number().int().positive().optional(),
	offset: z.number().int().nonnegative().optional(),
	order: z.string().min(1).optional(),
});

export const TraceOutput = z.object({
	traces: z.array(z.object({ id: z.string().optional() })),
});

export const EndpointInputSchemas = {
	'health.get': EmptyInput,
	'models.list': EmptyInput,
	'pipes.list': EmptyInput,
	'pipes.get': GetPipeInput,
	'pipes.create': CreatePipeInput,
	'pipes.update': UpdatePipeInput,
	'memory.list': EmptyInput,
	'memory.create': CreateMemoryInput,
	'memory.delete': MemoryNameInput,
	'memory.documents': MemoryNameInput,
	'threads.create': CreateThreadInput,
	'threads.get': ThreadIdInput,
	'threads.update': UpdateThreadInput,
	'threads.delete': ThreadIdInput,
	'messages.list': ThreadIdInput,
	'messages.create': AppendMessagesInput,
	'messages.update': UpdateMessageInput,
	'messages.delete': MessageIdInput,
	'chunks.create': ChunkInput,
	'traces.list': TraceInput,
};

export const EndpointOutputSchemas = {
	'health.get': HealthOutput,
	'models.list': ModelsOutput,
	'pipes.list': PipeListOutput,
	'pipes.get': PipeOutput,
	'pipes.create': PipeOutput,
	'pipes.update': PipeOutput,
	'memory.list': MemoryListOutput,
	'memory.create': MemoryOutput,
	'memory.delete': SuccessOutput,
	'memory.documents': DocumentListOutput,
	'threads.create': ThreadOutput,
	'threads.get': ThreadOutput,
	'threads.update': ThreadOutput,
	'threads.delete': SuccessOutput,
	'messages.list': MessageListOutput,
	'messages.create': MessageListOutput,
	'messages.update': MessageListOutput,
	'messages.delete': SuccessOutput,
	'chunks.create': ChunkOutput,
	'traces.list': TraceOutput,
};
