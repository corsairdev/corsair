import { z } from 'zod';
import { DATAVERSE_API_PATH } from './auth';
import { tryGetStoredKey } from './client';

/** What learning the organization id needs from the keyBuilder context. */
export type OrganizationLinkContext = {
	keys?: {
		get_organization_id?: () => Promise<string | null | undefined>;
		set_organization_id?: (value: string) => Promise<void>;
	};
};

const whoAmI = z.object({
	OrganizationId: z
		.string()
		.regex(
			/^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/,
		),
});

/** After a failed lookup, wait this long before trying again for that tenant. */
const RETRY_AFTER_FAILURE_MS = 10 * 60_000;

/** How many tenants are remembered; the oldest goes first. */
const MAX_TENANTS = 256;

/**
 * Webhook deliveries name the environment by `OrganizationId` only, so each
 * account stores its own as `organization_id` (the tenant link the webhooks
 * route by). The plugin learns it once per account, on the account's first
 * call, with WhoAmI (GET /api/data/v9.2/WhoAmI): that first call waits for
 * the lookup (5 s at most, usually well under a second), and later calls
 * don't. A failed lookup never fails the call: it is tried again ten minutes
 * later.
 */
export function createOrganizationLinker() {
	const pending = new Map<string, Promise<void>>();
	const failedAt = new Map<string, number>();
	return async function learn(
		tenant: string,
		ctx: OrganizationLinkContext,
		environmentOrigin: string,
		token: string,
	): Promise<void> {
		const keys = ctx.keys;
		if (!keys?.get_organization_id || !keys.set_organization_id) return;
		const known = await tryGetStoredKey(() => keys.get_organization_id?.());
		if (known) return;
		const failed = failedAt.get(tenant);
		if (failed !== undefined && Date.now() - failed < RETRY_AFTER_FAILURE_MS) {
			return;
		}
		const running = pending.get(tenant);
		if (running) return running;
		const lookup = (async () => {
			try {
				const response = await fetch(
					`${environmentOrigin}${DATAVERSE_API_PATH}/WhoAmI`,
					{
						headers: {
							accept: 'application/json',
							'OData-MaxVersion': '4.0',
							'OData-Version': '4.0',
							authorization: `Bearer ${token}`,
						},
						redirect: 'error',
						signal: AbortSignal.timeout(5_000),
					},
				);
				const parsed = whoAmI.safeParse(
					response.ok ? await response.json() : undefined,
				);
				if (!parsed.success) throw new Error('WhoAmI failed');
				await keys.set_organization_id?.(
					parsed.data.OrganizationId.toLowerCase(),
				);
				failedAt.delete(tenant);
			} catch {
				failedAt.delete(tenant);
				failedAt.set(tenant, Date.now());
				if (failedAt.size > MAX_TENANTS) {
					const oldest = failedAt.keys().next().value;
					if (oldest !== undefined) failedAt.delete(oldest);
				}
			} finally {
				pending.delete(tenant);
			}
		})();
		pending.set(tenant, lookup);
		return lookup;
	};
}
