/**
 * Operations a plugin has, but not on this connection. An app can be connected
 * in two ways that reach different APIs: an API key calls its REST API, while a
 * sign-in may only work on its MCP server. The plugin's `endpoints` hold what
 * this connection can run; the rest are named here, so that asking for one says
 * which way of connecting has it instead of "no such operation".
 */
export type LockedEndpoints = {
	/** Dot-notation paths, as in `endpointMeta`. */
	paths: readonly string[];
	/** The way of connecting that has them. */
	needs: 'api_key' | 'sign_in';
	/** The app's name in the message, for example `Slite`. */
	appName: string;
};

const WAYS = {
	api_key: 'an API key',
	sign_in: 'a sign-in',
} as const;

export function lockedMessage(
	pluginId: string,
	path: string,
	{ needs, appName }: LockedEndpoints,
): string {
	const has = WAYS[needs === 'api_key' ? 'sign_in' : 'api_key'];
	return `${pluginId}.${path} works only when ${appName} is connected with ${WAYS[needs]}, and this connection uses ${has}. See what this connection can do with list_operations, or connect ${appName} with ${WAYS[needs]} instead, which replaces the current connection.`;
}

/** An operation this connection can't run, because the app was connected the other way. */
export class OperationLockedError extends Error {
	readonly pluginId: string;
	readonly operation: string;
	readonly needs: LockedEndpoints['needs'];

	constructor(pluginId: string, operation: string, locked: LockedEndpoints) {
		super(lockedMessage(pluginId, operation, locked));
		Object.setPrototypeOf(this, new.target.prototype);
		this.name = 'OperationLockedError';
		this.pluginId = pluginId;
		this.operation = operation;
		this.needs = locked.needs;
	}
}

// unknown: groups of any depth with functions at the ends, each typed for its
// own operation, so no one type fits a node. Each is checked before use.
/**
 * Puts a function that throws `OperationLockedError` on each locked path of a
 * bound tree. The properties are not enumerable, so nothing that lists the tree
 * offers them. A path the tree already has is left alone.
 */
export function bindLockedEndpoints(
	tree: Record<string, unknown>,
	pluginId: string,
	locked: LockedEndpoints | undefined,
): void {
	for (const path of locked?.paths ?? []) {
		const segments = path.split('.');
		const last = segments.pop();
		if (!last) continue;
		let node: Record<string, unknown> | undefined = tree;
		for (const segment of segments) {
			if (!Object.hasOwn(node, segment)) {
				Object.defineProperty(node, segment, { value: {}, enumerable: false });
			}
			const next: unknown = node[segment];
			if (!next || typeof next !== 'object') {
				node = undefined;
				break;
			}
			node = next as Record<string, unknown>;
		}
		if (!node || Object.hasOwn(node, last)) continue;
		Object.defineProperty(node, last, {
			value: async () => {
				throw new OperationLockedError(pluginId, path, locked!);
			},
			enumerable: false,
		});
	}
}
