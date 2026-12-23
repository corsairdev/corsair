export const filescomAccountFields = [
	'site_subdomain',
	'workspace_id',
	'webhook_signature',
] as const;

export type FilesComAuthOptions = {
	subdomain?: string;
	workspaceId?: number;
	webhookSecret?: string;
};

export type FilesComStoredKeys = {
	get_site_subdomain?: () => Promise<string | null | undefined>;
	get_workspace_id?: () => Promise<string | null | undefined>;
};

export function filesComSite(subdomain: string): string {
	const name = subdomain.trim().toLowerCase();
	if (!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(name)) {
		throw new Error('Enter the site subdomain from your Files.com hostname');
	}
	return name;
}

async function stored(
	get: (() => Promise<string | null | undefined>) | undefined,
) {
	try {
		return (await get?.()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) {
			return undefined;
		}
		throw error;
	}
}

export async function resolveFilesComTarget(
	ctx: {
		key: string;
		options: FilesComAuthOptions;
		keys?: FilesComStoredKeys;
		tenantId?: string;
	},
	_host?: string,
) {
	const options = ctx.tenantId && ctx.tenantId !== 'default' ? {} : ctx.options;
	const subdomain = filesComSite(
		options.subdomain ??
			(await stored(
				() => ctx.keys?.get_site_subdomain?.() ?? Promise.resolve(undefined),
			)) ??
			'app',
	);
	const workspace =
		options.workspaceId ??
		(await stored(
			() => ctx.keys?.get_workspace_id?.() ?? Promise.resolve(undefined),
		));
	if (workspace !== undefined && !/^\d+$/.test(String(workspace))) {
		throw new Error('Files.com workspace ID must be a non-negative integer');
	}
	const basic = Buffer.from(`${ctx.key}:`).toString('base64');
	return {
		base: `https://${subdomain}.files.com`,
		headers: {
			Authorization: `Basic ${basic}`,
			...(workspace === undefined
				? {}
				: { 'X-Files-Workspace-Id': String(workspace) }),
		},
		query: {},
		secrets: [ctx.key, basic],
	};
}

export async function checkFilesComStoredPairing(
	options: FilesComAuthOptions,
	keys?: FilesComStoredKeys,
): Promise<void> {
	if (!options.subdomain) return;
	const saved = await stored(
		() => keys?.get_site_subdomain?.() ?? Promise.resolve(undefined),
	);
	if (saved && filesComSite(saved) !== filesComSite(options.subdomain)) {
		throw new Error('The stored Files.com API key belongs to a different site');
	}
}
