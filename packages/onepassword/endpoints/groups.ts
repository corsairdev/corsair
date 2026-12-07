import { logEventFromContext } from 'corsair/core';
import type { OnePasswordEndpoints } from '..';
import {
	getServiceAccountClient,
	requireServiceAccount,
	toPermissionNames,
} from '../sdk-client';

// The SDK reads one group by id; it can't list groups. Group ids also show up
// in vaults.getAccess.
export const get: OnePasswordEndpoints['groupsGet'] = async (ctx, input) => {
	requireServiceAccount(ctx.options.connectUrl, 'groups.get');
	const client = await getServiceAccountClient(ctx.key);
	const group = await client.groups.get(input.id, {
		vaultPermissions: input.includeVaultAccess ?? false,
	});

	await logEventFromContext(ctx, 'onepassword.groups.get', input, 'completed');
	return {
		id: group.id,
		name: group.title,
		description: group.description || undefined,
		type: String(group.groupType),
		state: String(group.state),
		...(group.vaultAccess
			? {
					vaultAccess: group.vaultAccess.map((access) => ({
						vaultId: access.vaultUuid,
						permissions: access.permissions,
						permissionNames: toPermissionNames(access.permissions),
					})),
				}
			: {}),
	};
};
