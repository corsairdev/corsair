import type { ZodTypeAny, z } from 'zod';
import type { AuthTypes } from '../core/constants';
import type { CorsairEndpoint } from '../core/endpoints';
import type { LockedEndpoints } from '../core/endpoints/locked';
import type { EndpointMetaEntry, EndpointRiskLevel } from '../core/plugins';
import { logEventFromContext } from '../plugins/utils/events';
import type { McpServer } from './client';
import { callMcpTool } from './client';
import { failure } from './errors';
import type { McpToolOutput } from './reply';
import { carriesMask, McpToolOutputSchema } from './reply';

/** One tool, as scripts/mcp-tools/generate.ts writes it. */
export type McpTool = {
	/** The vendor's name for it. */
	tool: string;
	riskLevel: EndpointRiskLevel;
	irreversible?: boolean;
	description: string;
	input: ZodTypeAny;
	/** Set when the vendor says what the tool's `data` is. Shown, not enforced. */
	output?: ZodTypeAny;
};

export type McpToolTable = Readonly<Record<string, McpTool>>;

/** What an operation reads from the context core gives it. */
export type McpToolContext = Parameters<typeof logEventFromContext>[0] & {
	key: string;
	endpoints: never;
};

type ToolEndpoints<T extends McpToolTable> = {
	readonly [K in keyof T]: CorsairEndpoint<
		McpToolContext,
		z.input<T[K]['input']>,
		McpToolOutput
	>;
};

type ToolPath<T extends McpToolTable> = `mcp.${keyof T & string}`;

/** The parts of a plugin that depend on how the app is connected. */
// unknown: a tree of endpoints, each with its own types; core walks it.
export type OperationSet = {
	endpoints: Record<string, unknown>;
	endpointMeta: Readonly<Record<string, EndpointMetaEntry>>;
	endpointSchemas: Readonly<
		Record<string, { input?: ZodTypeAny; output?: ZodTypeAny }>
	>;
};

export type McpOperations<T extends McpToolTable> = {
	endpoints: { readonly mcp: ToolEndpoints<T> };
	endpointMeta: Record<ToolPath<T>, EndpointMetaEntry>;
	endpointSchemas: Record<
		ToolPath<T>,
		{ input: ZodTypeAny; output: ZodTypeAny }
	>;
};

// Event history names the operation. Of the arguments only a page's size and
// place are kept: the rest is the user's content.
// unknown: each tool has its own arguments, and only numbers are kept.
function pagingOnly(args: Record<string, unknown>): Record<string, unknown> {
	return Object.fromEntries(
		Object.entries(args).filter(
			([key, value]) =>
				typeof value === 'number' &&
				/^(?:limit|offset|page|first|per_?page|page_?size|hitsPerPage)$/i.test(
					key,
				),
		),
	);
}

/**
 * A tool table as plugin operations named `mcp.<name>`. Each one checks its
 * input, runs the tool with the connection's token, and records the event.
 */
export function mcpOperations<const T extends McpToolTable>(
	server: McpServer & { plugin: string },
	tools: T,
): McpOperations<T> {
	if (new URL(server.url).protocol !== 'https:') {
		throw new Error(`${server.plugin}: the MCP server's address must be https`);
	}
	const endpoints: Record<string, CorsairEndpoint> = {};
	const endpointMeta: Record<string, EndpointMetaEntry> = {};
	const endpointSchemas: Record<
		string,
		{ input: ZodTypeAny; output: ZodTypeAny }
	> = {};
	for (const [name, tool] of Object.entries(tools)) {
		const path = `mcp.${name}`;
		// An input that is a union of objects has no one shape to read.
		const { shape } = tool.input as { shape?: Record<string, unknown> };
		// unknown: the tool's schema checks the input on the next line.
		endpoints[name] = async (ctx: McpToolContext, input: unknown) => {
			const args = tool.input.parse(input ?? {}) as Record<string, unknown>;
			if (tool.riskLevel !== 'read' && carriesMask(args)) {
				throw failure(server.appName, tool.tool, 'hidden_value');
			}
			const { _refreshAuth } = ctx as { _refreshAuth?: () => Promise<string> };
			const result = await callMcpTool(server, {
				tool: tool.tool,
				args,
				token: ctx.key,
				readOnly: tool.riskLevel === 'read',
				...(shape ? { argumentNames: Object.keys(shape) } : {}),
				...(typeof _refreshAuth === 'function' ? { renew: _refreshAuth } : {}),
			});
			await logEventFromContext(
				ctx,
				`${server.plugin}.${path}`,
				pagingOnly(args),
				'completed',
			);
			return result;
		};
		endpointMeta[path] = {
			riskLevel: tool.riskLevel,
			...(tool.irreversible ? { irreversible: true } : {}),
			description: tool.description,
		};
		endpointSchemas[path] = {
			input: tool.input,
			output: tool.output
				? McpToolOutputSchema.extend({ data: tool.output })
				: McpToolOutputSchema,
		};
	}
	// The loop fills one entry per key of `tools`, which is what the mapped
	// types say; TypeScript can't follow it through Object.entries.
	return {
		endpoints: { mcp: endpoints },
		endpointMeta,
		endpointSchemas,
	} as unknown as McpOperations<T>;
}

/** The type that goes with the auth type in a plugin's options: `SignIn` for `managed`, else `Key`. */
export type WayOf<Options, Key, SignIn> = Options extends {
	authType: 'managed';
}
	? SignIn
	: Key;

// unknown: as in OperationSet, a node is a group or a function of its own type.
/** The dot-notation path of every operation in a tree of endpoints. */
function pathsOf(tree: Record<string, unknown>, prefix = ''): string[] {
	return Object.entries(tree).flatMap(([name, node]) => {
		if (typeof node === 'function') return [`${prefix}${name}`];
		return node && typeof node === 'object'
			? pathsOf(node as Record<string, unknown>, `${prefix}${name}.`)
			: [];
	});
}

/**
 * The operations a connection can run, and the ones only the other way has. A
 * sign-in is `managed`; any other auth type gets the key's operations, as before
 * the plugin had two ways.
 */
export function pickWay(
	authType: AuthTypes | undefined,
	ways: {
		appName: string;
		key: OperationSet;
		signIn: OperationSet;
	},
): OperationSet & { lockedEndpoints: LockedEndpoints } {
	// `mcp` is the sign-in's group: a name both sets have would mean two things.
	if (Object.hasOwn(ways.key.endpoints, 'mcp')) {
		throw new Error(`${ways.appName}: 'mcp' is reserved for MCP tools`);
	}
	const signedIn = authType === 'managed';
	const [here, other] = signedIn
		? [ways.signIn, ways.key]
		: [ways.key, ways.signIn];
	// From the endpoints, since a plugin may leave some out of its metadata.
	const available = new Set(pathsOf(here.endpoints));
	return {
		endpoints: here.endpoints,
		endpointMeta: here.endpointMeta,
		endpointSchemas: here.endpointSchemas,
		lockedEndpoints: {
			appName: ways.appName,
			needs: signedIn ? 'api_key' : 'sign_in',
			paths: pathsOf(other.endpoints).filter((path) => !available.has(path)),
		},
	};
}
