import { createHash } from 'node:crypto';
import { AuthMissingError } from 'corsair/core';
import { ApiError, FileInputSchema, resolveFileInput } from 'corsair/http';
import { z } from 'zod';

export type Request = { tool: string; args: object };
const endpoint = 'https://mcp.evernote.com/mcp';
const version = '2025-06-18';
const warning = ' Check the outcome before retrying.';
// The negotiated protocol selects either JSON or SSE. Tools supply different result objects.
const envelope = z.object({
	jsonrpc: z.literal('2.0'),
	id: z.number(),
	result: z.unknown().optional(),
	error: z.object({ code: z.number().int() }).optional(),
});
async function frame(res: Response, id: number) {
	const reader = res.body?.pipeThrough(new TextDecoderStream()).getReader();
	if (!reader) throw new Error('Missing MCP result');
	const stream = res.headers.get('content-type')?.includes('text/event-stream');
	const fragments: string[] = [];
	let tail = '',
		size = 0;
	try {
		while (true) {
			const { value, done } = await reader.read();
			size += value?.length ?? 0;
			if (size > 16 * 1024 * 1024)
				throw new RangeError('Evernote response too large');
			if (!stream) {
				fragments.push(value ?? '');
				if (done) break;
				continue;
			}
			// Only a delimiter split across chunks needs a second scan.
			const chunk = tail + (value ?? '');
			const separator = /\r?\n\r?\n/g;
			let cursor = 0;
			for (const boundary of chunk.matchAll(separator)) {
				fragments.push(chunk.slice(cursor, boundary.index));
				cursor = boundary.index + boundary[0].length;
				const block = fragments.join('');
				fragments.length = 0;
				const data = block
					.split(/\r?\n/)
					.filter((l) => l.startsWith('data:'))
					.map((l) => l.slice(5).trimStart())
					.join('\n');
				if (!data) continue;
				const parsed = envelope.safeParse(JSON.parse(data));
				if (parsed.success && parsed.data.id === id) return parsed.data;
			}
			if (done) throw new Error('No matching MCP result');
			const split = Math.max(cursor, chunk.length - 3);
			if (split > cursor) fragments.push(chunk.slice(cursor, split));
			tail = chunk.slice(split);
		}
		const parsed = envelope.parse(JSON.parse(fragments.join('')));
		if (parsed.id !== id) throw new Error('Mismatched MCP result');
		return parsed;
	} finally {
		void reader.cancel().catch(() => {});
	}
}
function session(access: string) {
	const headers: Record<string, string> = {
		Authorization: 'Bearer ' + access,
		Accept: 'application/json, text/event-stream',
		'Content-Type': 'application/json',
	};
	let seq = 0;
	async function rpc(method: string, params: object, changing = false) {
		const id = method === 'notifications/initialized' ? undefined : ++seq;
		const hint = changing ? warning : '';
		try {
			const res = await fetch(endpoint, {
				method: 'POST',
				redirect: 'error',
				headers: { ...headers },
				body: JSON.stringify({ jsonrpc: '2.0', id, method, params }),
				signal: AbortSignal.timeout(60000),
			});
			if (!res.ok) {
				void res.body?.cancel().catch(() => {});
				const wait = res.headers.get('retry-after');
				const ms =
					wait && /^\d+$/.test(wait)
						? Number(wait) * 1000
						: Date.parse(wait ?? '') - Date.now();
				throw new ApiError(
					{ url: '/mcp', method: 'POST' },
					{
						url: '/mcp',
						ok: false,
						status: res.status,
						statusText: 'Request failed',
						body: undefined,
					},
					'Evernote HTTP ' +
						res.status +
						'.' +
						(res.status >= 500 || res.status === 408 ? hint : ''),
					{ retryAfter: Number.isFinite(ms) ? Math.max(0, ms) : undefined },
				);
			}
			if (id === undefined) {
				await res.body?.cancel();
				return;
			}
			const reply = await frame(res, id);
			if (reply.error)
				throw new RpcError(
					'Evernote MCP error ' + reply.error.code + '.' + hint,
				);
			if (method === 'initialize') {
				const { protocolVersion } = z
					.object({
						protocolVersion: z.enum(['2025-03-26', '2025-06-18', '2025-11-25']),
					})
					.parse(reply.result);
				headers['MCP-Protocol-Version'] = protocolVersion;
				const sid = res.headers.get('mcp-session-id');
				if (sid) {
					if (!/^[!-~]+$/.test(sid)) throw new Error('Invalid session');
					headers['Mcp-Session-Id'] = sid;
				}
			}
			if (
				z.object({ isError: z.literal(true) }).safeParse(reply.result).success
			)
				throw new RpcError(toolError(reply.result, hint));
			return reply.result;
		} catch (error) {
			if (error instanceof ApiError || error instanceof RpcError) throw error;
			throw new Error(
				(error instanceof RangeError
					? 'Evernote response too large.'
					: 'No valid Evernote MCP reply.') + hint,
			);
		}
	}
	return rpc;
}
class RpcError extends Error {}
// The RPC envelope permits arbitrary tool results. Narrow the untrusted payload here.
// Match documented reasons only. MCP text can contain private note fragments.
function toolError(result: unknown, hint: string) {
	const parsed = z
		.object({ content: z.array(z.object({ text: z.string().optional() })) })
		.safeParse(result);
	const reason = parsed.success
		? parsed.data.content.map((c) => c.text).join(' ')
		: '';
	if (
		/ambiguous|multiple matches|more than once|found twice|not unique/i.test(
			reason,
		)
	)
		return 'Evernote found multiple matches. Provide a unique text anchor.';
	if (
		/(?:find|text|anchor|match).{0,32}not found|no matching text/i.test(reason)
	)
		return 'Evernote could not find the specified text.';
	if (/invalid ENML|malformed ENML|ENML.{0,30}invalid/i.test(reason))
		return 'Evernote rejected the ENML markup.';
	if (
		/paid plan|plan required|upgrade your plan|subscription required/i.test(
			reason,
		)
	)
		return 'Evernote requires a supported paid plan.';
	return 'Evernote rejected the tool request.' + hint;
}
function storage(url: string) {
	const target = new URL(url);
	if (
		target.protocol !== 'https:' ||
		target.username ||
		target.password ||
		target.port ||
		!(
			target.hostname === 'storage.googleapis.com' ||
			target.hostname.endsWith('.storage.googleapis.com')
		)
	)
		throw new Error('Unexpected upload host');
	return target;
}
async function upload(args: object, rpc: ReturnType<typeof session>) {
	const { file, noteId, ...metadata } = z
		.object({
			noteId: z.string(),
			file: FileInputSchema,
			filename: z.string().optional(),
			mimeType: z.string().optional(),
			width: z.number().optional(),
			height: z.number().optional(),
			sourceUrl: z.string().optional(),
		})
		.parse(args);
	const resolved = await resolveFileInput(file, {
		maxBytes: 200 * 1024 * 1024,
	});
	const info = {
		noteId,
		hash: createHash('md5').update(resolved.bytes).digest('hex'),
		sizeBytes: resolved.bytes.length,
	};
	const started = await rpc(
		'tools/call',
		{ name: 'start_attachment_upload', arguments: info },
		true,
	);
	try {
		const result = z
			.object({
				structuredContent: z.object({
					uploadUrl: z.string().nullish(),
					alreadyUploaded: z.boolean(),
				}),
			})
			.parse(started).structuredContent;
		if (!result.alreadyUploaded) {
			const start = await fetch(storage(result.uploadUrl ?? ''), {
				method: 'POST',
				redirect: 'error',
				headers: {
					'x-goog-resumable': 'start',
					'x-upload-content-length': String(info.sizeBytes),
					'Content-Length': '0',
				},
				signal: AbortSignal.timeout(30000),
			});
			if (start.status !== 201) throw new Error();
			const transferred = await fetch(
				storage(start.headers.get('location') ?? ''),
				{
					method: 'PUT',
					redirect: 'error',
					headers: {
						'Content-Type': 'application/octet-stream',
						'Content-Length': String(info.sizeBytes),
					},
					body: Buffer.from(resolved.bytes),
					signal: AbortSignal.timeout(180000),
				},
			);
			if (!transferred.ok) throw new Error();
		}
	} catch {
		throw new Error('Evernote attachment transfer failed.' + warning);
	}
	return rpc(
		'tools/call',
		{
			name: 'finalize_attachment',
			arguments: {
				...info,
				filename: resolved.filename,
				mimeType: resolved.contentType,
				...metadata,
			},
		},
		true,
	);
}
async function connect(key: string) {
	if (!/^[!-~]+$/.test(key)) throw new AuthMissingError('evernote', 'oauth_2');
	const rpc = session(key);
	await rpc('initialize', {
		protocolVersion: version,
		capabilities: {},
		clientInfo: { name: 'corsair', version: '1.0.0' },
	});
	await rpc('notifications/initialized', {});
	return rpc;
}
export async function request(
	key: string,
	{ tool, args }: Request,
	changing: boolean,
	refresh?: () => Promise<string>,
) {
	// Core retries read-only operations. For a write, renew at most once and
	// retry the rejected RPC only, never a completed upload or earlier tool.
	let remaining = changing ? refresh : undefined;
	// Fetch and stream readers may reject with any value. Narrow to an HTTP failure before refreshing.
	async function reconnect(error: unknown) {
		if (!remaining || !(error instanceof ApiError) || error.status !== 401)
			throw error;
		const renew = remaining;
		remaining = undefined;
		return connect(await renew());
	}
	let send = await connect(key).catch(reconnect);
	const rpc: ReturnType<typeof session> = async (method, params, mutation) => {
		try {
			return await send(method, params, mutation);
		} catch (error) {
			send = await reconnect(error);
			return send(method, params, mutation);
		}
	};
	if (tool === 'finalize_attachment') return upload(args, rpc);
	return rpc('tools/call', { name: tool, arguments: args }, changing);
}
