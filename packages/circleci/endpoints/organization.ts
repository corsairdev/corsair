import { logEventFromContext } from 'corsair/core';
import type { CircleCIEndpoints } from '../index';
import { auditPayload } from './logging';
import { circleCIV3Call } from './shared';
import { OrganizationEntity, parseV3 } from './v3-entities';

/**
 * Reads an organization by id.
 *
 * v3 addresses an organization by UUID only, never by slug or name. Resolve
 * the id from `userListCollaborations` in this plugin first.
 */
export const get: CircleCIEndpoints['organizationGet'] = async (ctx, input) => {
	const { id, attributes } = parseV3(
		OrganizationEntity,
		await circleCIV3Call<unknown>(ctx, `orgs/${encodeURIComponent(input.id)}`),
		'an organization',
	);

	await logEventFromContext(
		ctx,
		'circleci.organization.get',
		auditPayload(input, ['id']),
		'completed',
	);
	return { id, name: attributes.name };
};
