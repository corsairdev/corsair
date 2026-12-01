import { logEventFromContext } from 'corsair/core';
import type { OnePasswordEndpoints } from '..';
import { makeOnePasswordRequest, OnePasswordAPIError } from '../client';
import {
	getServiceAccountClient,
	requireServiceAccount,
	toConnectVault,
	toPermissionBits,
	toPermissionNames,
} from '../sdk-client';
import type { OnePasswordEndpointOutputs, VaultPermission } from './types';

export const list: OnePasswordEndpoints['vaultsList'] = async (ctx, _input) => {
	let response: OnePasswordEndpointOutputs['vaultsList'];
	if (ctx.options.connectUrl) {
		response = await makeOnePasswordRequest<
			OnePasswordEndpointOutputs['vaultsList']
		>(ctx.options.connectUrl, 'v1/vaults', ctx.key, { method: 'GET' });
	} else {
		const client = await getServiceAccountClient(ctx.key);
		response = (await client.vaults.list()).map(toConnectVault);
	}

	await logEventFromContext(ctx, 'onepassword.vaults.list', {}, 'completed');
	return response;
};

export const get: OnePasswordEndpoints['vaultsGet'] = async (ctx, input) => {
	let response: OnePasswordEndpointOutputs['vaultsGet'];
	if (ctx.options.connectUrl) {
		response = await makeOnePasswordRequest<
			OnePasswordEndpointOutputs['vaultsGet']
		>(ctx.options.connectUrl, `v1/vaults/${input.id}`, ctx.key, {
			method: 'GET',
		});
	} else {
		const client = await getServiceAccountClient(ctx.key);
		response = toConnectVault(await client.vaults.getOverview(input.id));
	}

	await logEventFromContext(ctx, 'onepassword.vaults.get', input, 'completed');
	return response;
};

// ── Vault management (service account only) ──────────────────────────────────
// A service account can create vaults when it was made with that permission,
// and manages the vaults it created. Group access changes need the vault's
// manage permission.

export const create: OnePasswordEndpoints['vaultsCreate'] = async (
	ctx,
	input,
) => {
	requireServiceAccount(ctx.options.connectUrl, 'vaults.create');
	const client = await getServiceAccountClient(ctx.key);
	const vault = await client.vaults.create({
		title: input.name,
		...(input.description !== undefined
			? { description: input.description }
			: {}),
		...(input.allowAdminsAccess !== undefined
			? { allowAdminsAccess: input.allowAdminsAccess }
			: {}),
	});

	await logEventFromContext(
		ctx,
		'onepassword.vaults.create',
		// The name and description are the caller's text: the event keeps the id.
		{ id: vault.id },
		'completed',
	);
	return toConnectVault(vault);
};

export const update: OnePasswordEndpoints['vaultsUpdate'] = async (
	ctx,
	input,
) => {
	requireServiceAccount(ctx.options.connectUrl, 'vaults.update');
	if (input.name === undefined && input.description === undefined) {
		throw new OnePasswordAPIError(
			'vaults.update needs a new name or description.',
			'NOTHING_TO_UPDATE',
		);
	}
	const client = await getServiceAccountClient(ctx.key);
	const vault = await client.vaults.update(input.id, {
		...(input.name !== undefined ? { title: input.name } : {}),
		...(input.description !== undefined
			? { description: input.description }
			: {}),
	});

	await logEventFromContext(
		ctx,
		'onepassword.vaults.update',
		{
			id: input.id,
			changed: [
				...(input.name !== undefined ? ['name'] : []),
				...(input.description !== undefined ? ['description'] : []),
			],
		},
		'completed',
	);
	return toConnectVault(vault);
};

export const deleteVault: OnePasswordEndpoints['vaultsDelete'] = async (
	ctx,
	input,
) => {
	requireServiceAccount(ctx.options.connectUrl, 'vaults.delete');
	const client = await getServiceAccountClient(ctx.key);
	await client.vaults.delete(input.id);

	await logEventFromContext(
		ctx,
		'onepassword.vaults.delete',
		input,
		'completed',
	);
	return { success: true };
};

export const getAccess: OnePasswordEndpoints['vaultsGetAccess'] = async (
	ctx,
	input,
) => {
	requireServiceAccount(ctx.options.connectUrl, 'vaults.getAccess');
	const client = await getServiceAccountClient(ctx.key);
	const vault = await client.vaults.get(input.id, { accessors: true });

	await logEventFromContext(
		ctx,
		'onepassword.vaults.getAccess',
		input,
		'completed',
	);
	return {
		...toConnectVault(vault),
		activeItemCount: vault.activeItemCount,
		access: (vault.access ?? []).map((access) => ({
			accessorType: String(access.accessorType),
			accessorId: access.accessorUuid,
			permissions: access.permissions,
			permissionNames: toPermissionNames(access.permissions),
		})),
	};
};

/**
 * The SDK answers a refused permission change with a bare "bad request" (or,
 * revoking the owners group, "unexpected status code … 434").
 * RECOVER_VAULT (the recovery group's own access) is refused here first; the
 * other usual cause is a permission set 1Password doesn't accept.
 */
function groupPermissionBits(permissions: VaultPermission[]): number {
	if (permissions.includes('RECOVER_VAULT')) {
		throw new OnePasswordAPIError(
			"RECOVER_VAULT can't be granted or changed: it is the recovery group's own access to every vault.",
			'RECOVER_VAULT',
		);
	}
	return toPermissionBits(permissions);
}

async function explainPermissionError<T>(run: () => Promise<T>): Promise<T> {
	try {
		return await run();
	} catch (error) {
		if (
			error instanceof Error &&
			/bad request|unexpected status code/i.test(error.message)
		) {
			throw new OnePasswordAPIError(
				`${error.message}. 1Password refused this permission set: on 1Password Business each permission needs its dependencies (UPDATE_ITEMS needs READ_ITEMS and REVEAL_ITEM_PASSWORD, and so on); on 1Password Teams grant whole levels (view: READ_ITEMS, REVEAL_ITEM_PASSWORD, UPDATE_ITEM_HISTORY; edit adds the other item permissions; MANAGE_VAULT). The owners and recovery groups' access can't be removed or changed, and a service account can only change access to vaults it created.`,
				'PERMISSIONS_REFUSED',
			);
		}
		throw error;
	}
}

export const grantGroupAccess: OnePasswordEndpoints['vaultsGrantGroupAccess'] =
	async (ctx, input) => {
		requireServiceAccount(ctx.options.connectUrl, 'vaults.grantGroupAccess');
		const client = await getServiceAccountClient(ctx.key);
		const groups = input.groups.map((group) => ({
			groupId: group.groupId,
			permissions: groupPermissionBits(group.permissions),
		}));
		await explainPermissionError(() =>
			client.vaults.grantGroupPermissions(input.vaultId, groups),
		);

		await logEventFromContext(
			ctx,
			'onepassword.vaults.grantGroupAccess',
			input,
			'completed',
		);
		return { success: true };
	};

export const updateGroupAccess: OnePasswordEndpoints['vaultsUpdateGroupAccess'] =
	async (ctx, input) => {
		requireServiceAccount(ctx.options.connectUrl, 'vaults.updateGroupAccess');
		const client = await getServiceAccountClient(ctx.key);
		const access = input.access.map((entry) => ({
			vaultId: entry.vaultId,
			groupId: entry.groupId,
			permissions: groupPermissionBits(entry.permissions),
		}));
		await explainPermissionError(() =>
			client.vaults.updateGroupPermissions(access),
		);

		await logEventFromContext(
			ctx,
			'onepassword.vaults.updateGroupAccess',
			input,
			'completed',
		);
		return { success: true };
	};

export const revokeGroupAccess: OnePasswordEndpoints['vaultsRevokeGroupAccess'] =
	async (ctx, input) => {
		requireServiceAccount(ctx.options.connectUrl, 'vaults.revokeGroupAccess');
		const client = await getServiceAccountClient(ctx.key);
		await explainPermissionError(() =>
			client.vaults.revokeGroupPermissions(input.vaultId, input.groupId),
		);

		await logEventFromContext(
			ctx,
			'onepassword.vaults.revokeGroupAccess',
			input,
			'completed',
		);
		return { success: true };
	};
