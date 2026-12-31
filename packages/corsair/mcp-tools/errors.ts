/** What kind of failure it was, in place of the vendor's own words. */
export type McpFailure =
	| 'not_found'
	| 'not_allowed'
	| 'plan'
	| 'rate_limited'
	| 'bad_input'
	| 'tool_gone'
	| 'refused'
	| 'bad_reply'
	| 'redirected'
	| 'may_have_run'
	| 'hidden_value';

/**
 * A failure of an MCP tool call that is not an HTTP status: an error inside a
 * 200 reply, a reply that isn't MCP, or a change whose outcome is unknown.
 *
 * The message is always Corsair's: a vendor's error text can quote the note, the
 * query or the address it was given. HTTP failures stay core's `ApiError`, whose
 * `status` and `retryAfter` drive the 429 handler and the renewal after a 401.
 * `body.message` repeats the message for hosts that read a provider's reason there.
 */
export class McpToolAPIError extends Error {
	readonly kind: McpFailure;
	readonly tool: string;
	/** The JSON-RPC error code, when the server sent one. */
	readonly code?: string;
	readonly body: { message: string };
	/** The change may have been made, so core must not send the call again. */
	readonly outcomeUnknown: boolean;

	constructor(
		message: string,
		detail: {
			kind: McpFailure;
			tool: string;
			code?: number;
			outcomeUnknown?: boolean;
		},
	) {
		super(message);
		Object.setPrototypeOf(this, new.target.prototype);
		this.name = 'McpToolAPIError';
		this.kind = detail.kind;
		this.tool = detail.tool;
		if (detail.code !== undefined) this.code = String(detail.code);
		this.body = { message };
		this.outcomeUnknown =
			detail.outcomeUnknown ?? detail.kind === 'may_have_run';
	}
}

// First match wins, so the narrow ones come first.
const KINDS: readonly [McpFailure, RegExp][] = [
	[
		'tool_gone',
		/\b(?:unknown tool|tool\s+["'`]?[\w./-]+["'`]?\s+(?:was |is )?(?:not found|unknown|disabled|does not exist))/i,
	],
	['rate_limited', /\brate.?limit|too many requests|\bthrottl/i],
	[
		'plan',
		/\b(?:upgrade|paid plan|your plan|plan does|(?:active|paid|valid|your) subscription|subscription (?:required|expired|does|is (?:required|inactive|not active))|insufficient (?:credits?|funds|balance)|out of credits|quota)\b/i,
	],
	[
		'not_found',
		/\bnot[ _-]?found\b|\b(?:does not|doesn['’]t) exist\b|\bno such\b|\b(?:could not|couldn['’]t|cannot|can['’]t) find\b|\bno \w+ found\b/i,
	],
	[
		'not_allowed',
		/\b(?:permissions?|forbidden|unauthori[sz]ed|access denied|no access|do(?:es)? not have access|do(?:es)?n['’]t have\b.{0,20}\baccess)\b/i,
	],
	[
		'bad_input',
		/\b(?:invalid|validation|unrecogni[sz]ed|malformed|expected|required|must be|missing)\b/i,
	],
	// After bad_input: "additional properties are not allowed" is about an argument.
	['not_allowed', /\bnot (?:allowed|permitted)\b/i],
];

const SAYS: Record<McpFailure, string> = {
	not_found: "couldn't find something this call names",
	not_allowed: 'says the signed-in account may not do this',
	plan: "says the account's plan or balance doesn't cover this",
	rate_limited: 'is limiting how often it can be called; wait a minute',
	bad_input: 'refused an argument of this call',
	tool_gone: 'no longer offers this tool',
	refused: 'refused this call without a reason Corsair can pass on',
	bad_reply: 'sent a reply Corsair could not read',
	redirected:
		'moved to another address, and Corsair does not send a sign-in on',
	hidden_value:
		'was not called: an argument holds a value Corsair hid in an earlier reply; leave it out or ask for the real one',
	may_have_run: 'did not confirm this change, and it may have been made',
};

/**
 * The error for a failure the server reported in words. Of those words only the
 * kind is kept, and which of the tool's own arguments they name.
 */
export function toolFailure(input: {
	appName: string;
	tool: string;
	/** The vendor's text: read here, never passed on. */
	said?: string;
	code?: number;
	/** The tool's argument names. */
	argumentNames: readonly string[];
	/** A change had started when it failed, so part of it may have been made. */
	midway?: boolean;
}): McpToolAPIError {
	const said = input.said ?? '';
	const kind =
		KINDS.find(([, pattern]) => pattern.test(said))?.[0] ??
		(input.code === -32602 ? 'bad_input' : 'refused');
	const named =
		kind === 'tool_gone'
			? []
			: input.argumentNames.filter((name) => mentions(said, name));
	return failure(input.appName, input.tool, kind, {
		named,
		code: input.code,
		// These two are said before a tool does anything.
		outcomeUnknown:
			input.midway && kind !== 'rate_limited' && kind !== 'tool_gone',
	});
}

export function failure(
	appName: string,
	tool: string,
	kind: McpFailure,
	detail: {
		named?: readonly string[];
		code?: number;
		outcomeUnknown?: boolean;
	} = {},
): McpToolAPIError {
	const check = detail.named?.length
		? `. It names: ${detail.named.slice(0, 5).join(', ')}`
		: '';
	const next = kind === 'may_have_run' ? '. Look before you run it again' : '';
	return new McpToolAPIError(
		`${appName} ${SAYS[kind]} (${tool})${check}${next}.`,
		{ kind, tool, code: detail.code, outcomeUnknown: detail.outcomeUnknown },
	);
}

// An argument called `query` or `title` is also an ordinary word, so one of
// those counts only where the text sets it apart as a name.
function mentions(text: string, name: string): boolean {
	const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
	const distinctive = /[A-Z_-]/.test(name.slice(1));
	return new RegExp(
		distinctive
			? `(?<![\\w-])${escaped}(?![\\w-])`
			: `["'\`]${escaped}["'\`]|\\bat ${escaped}(?![\\w-])`,
	).test(text);
}
