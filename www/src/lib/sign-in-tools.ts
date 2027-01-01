import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import type { IntegrationDetailData } from '@/lib/integration-page.types';

let cached: Record<string, string[]> | null = null;

/**
 * The tools only an account that signed in runs, for an app whose key runs
 * only the others (`connect.sign_in_runs` in plugin-docs.yaml). Undefined for
 * every other app. The path is spelled out whole so the build packs only this
 * file (see vendor-links.ts and next.config.ts).
 */
export function signInTools(pluginId: string): string[] | undefined {
	if (!cached) {
		try {
			cached = JSON.parse(
				readFileSync(
					join(process.cwd(), '..', 'explorer', 'data', 'sign-in-tools.json'),
					'utf8',
				),
			) as Record<string, string[]>;
		} catch {
			cached = {};
		}
	}
	return Object.hasOwn(cached, pluginId) ? cached[pluginId] : undefined;
}

/**
 * Each tool with the way it needs. While the sign-in is off nobody can run its
 * tools, so they leave the page and its counts.
 */
export function markSignInTools(
	integration: IntegrationDetailData,
	tools: string[],
	{
		signInOn,
		needsKey,
	}: {
		signInOn: boolean;
		/** False where the other tools run on Corsair's own account. */
		needsKey: boolean;
	},
): IntegrationDetailData {
	const bySignIn = new Set(tools);
	if (!signInOn) {
		const operations = integration.operations
			.map((group) => ({
				...group,
				actions: group.actions.filter((action) => !bySignIn.has(action.id)),
			}))
			.filter((group) => group.actions.length > 0);
		const api = operations.reduce((n, group) => n + group.actions.length, 0);
		return {
			...integration,
			operations,
			counts: { ...integration.counts, api },
		};
	}
	return {
		...integration,
		operations: integration.operations.map((group) => ({
			...group,
			// A plugin files the tools of the vendor's MCP server under `mcp`.
			resourceLabel:
				group.resource === 'mcp' &&
				group.actions.every((action) => bySignIn.has(action.id))
					? 'Tools'
					: group.resourceLabel,
			actions: group.actions.map((action) => ({
				...action,
				needs: bySignIn.has(action.id)
					? 'sign_in'
					: needsKey
						? 'key'
						: undefined,
			})),
		})),
	};
}

/** The same rule for a card in the list, which has the count but not the tools. */
export function usableToolCount(
	pluginId: string,
	api: number,
	signInOn: boolean,
): number {
	return signInOn ? api : api - (signInTools(pluginId)?.length ?? 0);
}
