import { readFile } from 'node:fs/promises';
import path from 'node:path';

import type {
	IntegrationAuthType,
	IntegrationCatalogEntry,
} from '@/lib/integrations-catalog.types';

type CatalogFilePlugin = {
	id: string;
	displayName: string;
	description?: string;
	npmPackageName: string;
	authTypes: IntegrationAuthType[];
	defaultAuthType?: IntegrationAuthType;
	counts: { api: number; webhooks: number; db: number };
	deprecated?: true;
};

/**
 * The integrations list from the checked-in catalog, for when there is no
 * database (local runs, preview builds), as /start already does. Same shape
 * and order as the database list, without deprecated plugins.
 */
export async function catalogFileIntegrations(): Promise<
	IntegrationCatalogEntry[]
> {
	try {
		const file = path.join(
			process.cwd(),
			'..',
			'explorer',
			'data',
			'catalog.json',
		);
		const { plugins } = JSON.parse(await readFile(file, 'utf8')) as {
			plugins?: CatalogFilePlugin[];
		};
		return (plugins ?? [])
			.filter((p) => !p.deprecated)
			.map((p) => ({
				id: p.id,
				displayName: p.displayName,
				description: p.description ?? '',
				npmPackageName: p.npmPackageName,
				authTypes: p.authTypes,
				defaultAuthType: p.defaultAuthType ?? p.authTypes[0] ?? 'api_key',
				counts: p.counts,
				totalOperations: p.counts.api + p.counts.webhooks + p.counts.db,
			}))
			.sort((a, b) => a.displayName.localeCompare(b.displayName));
	} catch {
		return [];
	}
}
