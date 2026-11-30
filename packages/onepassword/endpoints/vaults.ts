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
import type { OnePasswordEndpointOutputs } from './types';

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
		{ name: input.name },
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
		input,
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

export const grantGroupAccess: OnePasswordEndpoints['vaultsGrantGroupAccess'] =
	async (ctx, input) => {
		requireServiceAccount(ctx.options.connectUrl, 'vaults.grantGroupAccess');
		const client = await getServiceAccountClient(ctx.key);
		await client.vaults.grantGroupPermissions(
			input.vaultId,
			input.groups.map((group) => ({
				groupId: group.groupId,
				permissions: toPermissionBits(group.permissions),
			})),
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
		await client.vaults.updateGroupPermissions(
			input.access.map((access) => ({
				vaultId: access.vaultId,
				groupId: access.groupId,
				permissions: toPermissionBits(access.permissions),
			})),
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
		await client.vaults.revokeGroupPermissions(input.vaultId, input.groupId);

		await logEventFromContext(
			ctx,
			'onepassword.vaults.revokeGroupAccess',
			input,
			'completed',
		);
		return { success: true };
	};
