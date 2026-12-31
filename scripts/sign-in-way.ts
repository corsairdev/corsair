import type { DocsApiEndpoint } from '../packages/corsair/core/inspect/index.ts';
import type { CorsairPlugin } from '../packages/corsair/core/plugins/index.ts';
import type { PluginConnect } from './plugin-connect.ts';

/**
 * The operations a plugin has only when it is connected with a sign-in, or
 * undefined for a plugin whose operations don't depend on that. Docs and the
 * catalog are made from the plugin as an API key leaves it.
 */
export async function signInOperations(
	plugin: CorsairPlugin,
	factory: (options: Record<string, unknown>) => CorsairPlugin,
	options: Record<string, unknown> = {},
): Promise<DocsApiEndpoint[] | undefined> {
	if (!plugin.lockedEndpoints) return undefined;
	// Made as a sign-in leaves it, its operations would be listed as the key's.
	if (plugin.lockedEndpoints.needs === 'api_key') {
		throw new Error(
			`${plugin.id} has to be built with an API key here: make api_key its default, or set it in plugin-docs.yaml`,
		);
	}
	// Loaded here: core's sources need tsx, which tests of these scripts run without.
	const { introspectPluginForDocs } = await import(
		'../packages/corsair/core/inspect/index.ts'
	);
	const signedIn = factory({ ...options, authType: 'managed' });
	const result = introspectPluginForDocs([signedIn], signedIn.id);
	if (!result.ok) throw new Error(result.error);
	return result.data.api;
}

/**
 * One list for the catalog: the key's operations, then the ones only a sign-in
 * has, which `sign_in_runs` names so that nobody is offered one of the other way.
 */
export function listBothWays<T extends { shortPath: string }>(
	key: T[],
	signIn: T[] | undefined,
	connect: PluginConnect | undefined,
): { api: T[]; connect: PluginConnect | undefined } {
	const known = new Set(key.map((e) => e.shortPath));
	const added = (signIn ?? []).filter((e) => !known.has(e.shortPath));
	if (added.length === 0) return { api: key, connect };
	// The key's operations never start with `mcp` (pickWay), unless it shares some.
	const shares = key.some((e) => e.shortPath.startsWith('mcp.'));
	const runs = shares ? added.map((e) => e.shortPath) : ['mcp.*'];
	return {
		api: [...key, ...added],
		connect: {
			...connect,
			sign_in_runs: [...(connect?.sign_in_runs ?? []), ...runs],
		},
	};
}
