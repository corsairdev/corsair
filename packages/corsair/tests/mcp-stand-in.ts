import { createHash } from 'node:crypto';

/**
 * A stand-in for a remote MCP server that keeps no session, for plugin tests.
 * It answers as Google documents its Workspace servers: the request must carry
 * the protocol version and the client's capabilities, arguments are checked
 * against the tool's published schema, and a call that needs the person's
 * approval comes back `input_required` with a state bound to its arguments.
 */
// unknown: published JSON Schemas and tool payloads, read field by field.
type Json = Record<string, unknown>;
type Schema = {
	type?: string;
	properties?: Record<string, Schema>;
	required?: string[];
	items?: Schema;
	enum?: unknown[];
	$ref?: string;
	$defs?: Record<string, Schema>;
	/** Keywords the check doesn't read (format, readOnly, …). */
	[keyword: string]: unknown;
};
export type StandInTools = Record<string, { input: Schema; output: Schema }>;

export type StandInCall = {
	tool: string;
	args: Json;
	/** The person's choice, on the call that carries one. */
	choice?: string;
};

export type StandInAnswer =
	| { result: Json }
	| {
			ask: { message: string; question: string; choices?: string[] };
			result: Json;
	  }
	| {
			error: {
				text: string;
				/** Google's structured error, which not every account gets. */
				code?: number;
				status?: string;
				reason?: string;
			};
	  }
	| { http: { status: number; body?: string; retryAfter?: string } };

const DEFAULT_CHOICES = [
	'ALLOW_ONCE',
	'ALLOW_AUDIENCE_ALWAYS',
	'ALLOW_TOOL_ALWAYS',
	'DENY_ONCE',
];

const LABELS: Record<string, string> = {
	ALLOW_ONCE: 'Allow once',
	ALLOW_AUDIENCE_ALWAYS: 'Always allow for these recipients',
	ALLOW_TOOL_ALWAYS: 'Always allow this tool',
	DENY_ONCE: "Don't allow",
};

const hash = (value: unknown) =>
	createHash('sha256').update(JSON.stringify(value)).digest('hex').slice(0, 24);

/** The first thing wrong with `value`, or null. Unknown fields are wrong: Google refuses them. */
export function schemaProblem(
	value: unknown,
	schema: Schema,
	root: Schema = schema,
	at = '',
): string | null {
	if (schema.$ref) {
		const name = schema.$ref.split('/').at(-1) as string;
		return schemaProblem(value, root.$defs?.[name] ?? {}, root, at);
	}
	const kind = Array.isArray(value)
		? 'array'
		: value === null
			? 'null'
			: typeof value;
	const wanted = schema.type === 'integer' ? 'number' : schema.type;
	if (wanted && kind !== wanted)
		return `${at || 'value'} is ${kind}, not ${schema.type}`;
	if (schema.type === 'integer' && !Number.isInteger(value))
		return `${at} is not a whole number`;
	if (schema.enum && !schema.enum.includes(value))
		return `${at} is not one of ${schema.enum.join(', ')}`;
	if (kind === 'array' && schema.items) {
		for (const [i, item] of (value as unknown[]).entries()) {
			const problem = schemaProblem(item, schema.items, root, `${at}[${i}]`);
			if (problem) return problem;
		}
	}
	if (kind === 'object' && schema.properties) {
		const fields = value as Json;
		for (const name of schema.required ?? []) {
			if (fields[name] === undefined) return `${at}.${name} is required`;
		}
		for (const [name, field] of Object.entries(fields)) {
			const known = schema.properties[name];
			if (!known) return `${at}.${name} is not a field`;
			const problem = schemaProblem(field, known, root, `${at}.${name}`);
			if (problem) return problem;
		}
	}
	return null;
}

export function createMcpStandIn(
	tools: StandInTools,
	handle: (call: StandInCall) => StandInAnswer | Promise<StandInAnswer>,
	options: {
		token?: string;
		/** Answer as an event stream, cut into chunks of this many bytes. */
		stream?: { chunkBytes: number };
	} = {},
) {
	const calls: StandInCall[] = [];
	const token = options.token ?? 'good-token';

	const json = (
		status: number,
		body: unknown,
		headers: Record<string, string> = {},
	) =>
		new Response(JSON.stringify(body), {
			status,
			headers: { 'content-type': 'application/json', ...headers },
		});

	const reply = (id: unknown, body: Json) => {
		const message = { jsonrpc: '2.0', id, ...body };
		if (!options.stream) return json(200, message);
		const { chunkBytes } = options.stream;
		// A progress note first, as a server may send one before the answer.
		const bytes = new TextEncoder().encode(
			`event: message\ndata: {"jsonrpc":"2.0","method":"notifications/progress"}\n\nevent: message\ndata: ${JSON.stringify(message)}\n\n`,
		);
		let at = 0;
		const stream = new ReadableStream<Uint8Array>({
			pull(controller) {
				// Left open after the last byte: a client must not wait for the end.
				if (at >= bytes.length) return;
				controller.enqueue(bytes.slice(at, at + chunkBytes));
				at += chunkBytes;
			},
		});
		return new Response(stream, {
			headers: { 'content-type': 'text/event-stream' },
		});
	};
	const failed = (
		id: unknown,
		error: Extract<StandInAnswer, { error: unknown }>['error'],
	) =>
		reply(id, {
			result: {
				resultType: 'complete',
				isError: true,
				content: [{ type: 'text', text: error.text }],
				...(error.code
					? {
							_meta: {
								'google.com/error': {
									code: error.code,
									message: error.text,
									status: error.status,
									details: error.reason
										? [{ reason: error.reason, domain: 'mcp.googleapis.com' }]
										: [],
								},
							},
						}
					: {}),
			},
		});

	const standIn = async (
		_url: string | URL | Request,
		init?: RequestInit,
	): Promise<Response> => {
		const headers = new Headers(init?.headers);
		if (headers.get('authorization') !== `Bearer ${token}`) {
			return json(401, {
				error: {
					code: 401,
					message: 'Request had invalid authentication credentials.',
				},
			});
		}
		const { id, method, params } = JSON.parse(String(init?.body)) as {
			id: unknown;
			method: string;
			params: {
				name: string;
				arguments: Json;
				requestState?: string;
				inputResponses?: Record<
					string,
					{ action: string; content?: Record<string, string> }
				>;
				_meta?: Record<string, unknown>;
			};
		};
		const refuse = (message: string) =>
			reply(id, { error: { code: -32602, message } });
		const version = params._meta?.['io.modelcontextprotocol/protocolVersion'];
		if (
			method !== 'tools/call' ||
			version !== '2026-07-28' ||
			headers.get('mcp-protocol-version') !== version ||
			!headers.get('accept')?.includes('text/event-stream')
		) {
			return refuse('Not a stateless tools/call');
		}
		const tool = tools[params.name];
		if (!tool) return refuse(`Unknown tool: ${params.name}`);
		const problem = schemaProblem(params.arguments, tool.input);
		if (problem) return refuse(`Invalid arguments: ${problem}`);

		const choice = params.inputResponses?.approval_choice?.content;
		const call: StandInCall = {
			tool: params.name,
			args: params.arguments,
			...(choice ? { choice: choice.approval_choice } : {}),
		};
		calls.push(call);
		const answer = await handle(call);
		if ('http' in answer) {
			return new Response(answer.http.body ?? '', {
				status: answer.http.status,
				headers: answer.http.retryAfter
					? { 'retry-after': answer.http.retryAfter }
					: {},
			});
		}
		if ('error' in answer) return failed(id, answer.error);
		if ('ask' in answer) {
			const capabilities = params._meta?.[
				'io.modelcontextprotocol/clientCapabilities'
			] as { elicitation?: unknown } | undefined;
			if (!capabilities?.elicitation) {
				return reply(id, {
					error: { code: -32021, message: 'This client does not support it.' },
				});
			}
			const state = JSON.stringify({ requestBinding: hash(params.arguments) });
			if (!call.choice || params.requestState !== state) {
				const choices = answer.ask.choices ?? DEFAULT_CHOICES;
				return reply(id, {
					result: {
						resultType: 'input_required',
						inputRequests: {
							approval_choice: {
								method: 'elicitation/create',
								params: {
									mode: 'form',
									message: answer.ask.message,
									requestedSchema: {
										type: 'object',
										required: ['approval_choice'],
										properties: {
											approval_choice: {
												type: 'string',
												title: answer.ask.question,
												enum: choices,
												enumNames: choices.map((c) => LABELS[c] ?? c),
											},
										},
									},
								},
							},
						},
						requestState: state,
					},
				});
			}
			if (call.choice.startsWith('DENY')) {
				return failed(id, {
					text: 'Action canceled. The user declined the confirmation request.',
					code: 400,
					status: 'FAILED_PRECONDITION',
					reason: 'UserDeniedAction',
				});
			}
		}
		// As it goes over the wire: fields that aren't set are not there.
		const result = JSON.parse(JSON.stringify(answer.result)) as Json;
		const wrong = schemaProblem(result, tool.output);
		if (wrong) throw new Error(`Stand-in answer for ${params.name}: ${wrong}`);
		return reply(id, {
			result: {
				resultType: 'complete',
				content: [{ type: 'text', text: JSON.stringify(result) }],
				structuredContent: result,
			},
		});
	};

	return { fetch: standIn as typeof fetch, calls };
}
